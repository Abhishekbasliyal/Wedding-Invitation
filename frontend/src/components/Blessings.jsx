import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, delay, ease: EASE },
});

export default function Blessings() {
    return (
        <section
            data-testid="blessings-scene"
            className="relative overflow-hidden grain bg-[linear-gradient(180deg,#0a3f39_0%,#0a3f39_35%,#073731_70%,#06332f_100%)] px-6 py-24 sm:py-32 text-center"
        >
            <motion.p
                {...fadeUp()}
                className="font-tiro text-xl sm:text-2xl text-[color:var(--gold-soft)] tracking-wide"
            >
                श्री गणेशाय नमः
            </motion.p>

            <motion.div {...fadeUp(0.15)} className="mt-8 flex justify-center">
                <img
                    src="/art/ganesha.png"
                    alt="Lord Ganesha line art"
                    className="w-56 sm:w-72 drop-shadow-[0_0_35px_rgba(217,164,65,0.25)]"
                    data-testid="ganesha-art"
                />
            </motion.div>

            <motion.p
                {...fadeUp(0.25)}
                className="mt-10 font-tiro text-base sm:text-lg leading-relaxed text-[color:var(--cream-dim)]"
            >
                वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः।
                <br />
                निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
            </motion.p>

            <motion.p
                {...fadeUp(0.35)}
                className="mt-14 font-cormorant italic text-lg sm:text-xl text-[color:var(--cream-dim)]"
            >
                With the heavenly blessings of
            </motion.p>
            <motion.p
                {...fadeUp(0.5)}
                className="mt-3 font-cinzel text-lg sm:text-2xl tracking-[0.12em] text-[color:var(--cream)]"
            >
                Late Smt. Shakuntala Devi & Late Shri Somdutt Sharma
            </motion.p>
        </section>
    );
}
