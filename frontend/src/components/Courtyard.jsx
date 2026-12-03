import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const LANTERNS = [
    { left: "6%", size: 22, dur: 17, delay: 0, blur: 1.5 },
    { left: "18%", size: 12, dur: 22, delay: 3, blur: 3 },
    { left: "34%", size: 30, dur: 14, delay: 1.5, blur: 0.5 },
    { left: "55%", size: 15, dur: 20, delay: 6, blur: 2.5 },
    { left: "72%", size: 26, dur: 15, delay: 4, blur: 1 },
    { left: "88%", size: 11, dur: 24, delay: 8, blur: 3.5 },
];

function DriftLanterns() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {LANTERNS.map((l, i) => (
                <motion.span
                    key={i}
                    className="absolute"
                    style={{
                        left: l.left,
                        width: l.size * 0.74,
                        height: l.size * 1.18,
                        filter: `blur(${l.blur}px)`,
                        borderRadius: "32% / 26%",
                        background:
                            "linear-gradient(180deg, #ffe6b0 0%, #ffb35e 45%, #ff8a3d 100%)",
                        boxShadow:
                            "0 0 26px 12px rgba(255,150,60,0.32), inset 0 0 10px 4px rgba(255,240,190,0.75)",
                    }}
                    initial={{ y: "115vh", opacity: 0 }}
                    animate={{ y: "-25vh", opacity: [0, 0.9, 0.9, 0] }}
                    transition={{
                        duration: l.dur,
                        delay: l.delay,
                        repeat: Infinity,
                        ease: "linear",
                        times: [0, 0.12, 0.85, 1],
                    }}
                />
            ))}
        </div>
    );
}

export default function Courtyard() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const fountainY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

    return (
        <section
            ref={ref}
            data-testid="courtyard-scene"
            className="relative overflow-hidden grain bg-[linear-gradient(180deg,#9c5f31_0%,#b4763d_30%,#8a6a3d_48%,#2e6b58_78%,#0a3f39_100%)]"
        >
            <DriftLanterns />

            <div className="relative z-10 flex flex-col items-center px-6 pt-24 pb-10 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="font-cormorant italic text-lg sm:text-xl tracking-[0.35em] uppercase text-[color:var(--cream)]"
                >
                    The Palace Courtyard
                </motion.p>
                <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-3 max-w-md font-cormorant text-base sm:text-lg text-[color:var(--cream-dim)]"
                >
                    where lanterns drift over still water, and the evening begins
                </motion.p>
            </div>

            <div className="relative z-10 flex justify-center">
                <motion.img
                    src="/art/fountain.png"
                    alt="Tiered terracotta fountain in a turquoise courtyard pool"
                    style={{ y: fountainY }}
                    className="w-[78vw] max-w-[460px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
                    data-testid="fountain-art"
                />
            </div>

            {/* teal pool floor transitioning to the blessings scene */}
            <div className="relative z-10 h-40" />
        </section>
    );
}
