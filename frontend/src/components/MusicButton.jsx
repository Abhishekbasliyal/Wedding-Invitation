import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause } from "lucide-react";

export default function MusicButton() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    const toggle = () => {
        const a = audioRef.current;
        if (!a) return;
        if (playing) {
            a.pause();
        } else {
            a.play().catch(() => {});
        }
    };

    return (
        <>
            <audio
                ref={audioRef}
                src="/audio/navrai-majhi.mp3"
                loop
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
            />
            <motion.button
                data-testid="audio-toggle"
                onClick={toggle}
                aria-label={playing ? "Pause music" : "Play music"}
                whileTap={{ scale: 0.88 }}
                className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(246,234,210,0.55)] bg-[radial-gradient(circle_at_32%_28%,#ff8a4c,#e2542a_55%,#a92c12)] shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_24px_rgba(226,84,42,0.45)]"
            >
                {playing && (
                    <motion.span
                        className="absolute inset-0 rounded-full border-2 border-[rgba(232,192,122,0.8)]"
                        animate={{ scale: [1, 1.45], opacity: [0.8, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    />
                )}
                {playing ? (
                    <Pause className="h-5 w-5 text-[#fdf3dd]" strokeWidth={2.2} />
                ) : (
                    <Music className="h-5 w-5 text-[#fdf3dd]" strokeWidth={2.2} />
                )}
            </motion.button>
        </>
    );
}
