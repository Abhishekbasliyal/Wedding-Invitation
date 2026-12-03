import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LanternCanvas from "./LanternCanvas";

const EASE = [0.22, 1, 0.36, 1];

function MaskedLine({ children, delay, className }) {
    return (
        <div className="overflow-hidden">
            <motion.div
                className={className}
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.15, delay, ease: EASE }}
            >
                {children}
            </motion.div>
        </div>
    );
}

export default function SkyHero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const titleY = useTransform(scrollYProgress, [0.1, 0.5], [0, -240]);
    const titleOpacity = useTransform(scrollYProgress, [0.18, 0.46], [1, 0]);
    const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

    return (
        <section ref={ref} data-testid="hero-scene" className="relative h-[250vh]">
            <div className="sticky top-0 h-screen overflow-hidden grain bg-[radial-gradient(120%_90%_at_50%_-10%,#233272_0%,#131b4d_42%,#0a0f2e_78%,#0a0f2e_100%)]">
                {/* drifting paper lantern sky */}
                <LanternCanvas density={16} className="absolute inset-0 z-20" />

                {/* couple title */}
                <motion.div
                    style={{ y: titleY, opacity: titleOpacity }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
                    data-testid="hero-title"
                >
                    <MaskedLine
                        delay={0.15}
                        className="font-cormorant italic text-base sm:text-lg tracking-[0.45em] uppercase text-[color:var(--gold-soft)]"
                    >
                        The wedding of
                    </MaskedLine>
                    <MaskedLine
                        delay={0.35}
                        className="font-cinzel font-semibold text-[15vw] sm:text-[12vw] leading-[1.05] tracking-[0.08em] text-[color:var(--cream)] [text-shadow:0_0_40px_rgba(217,164,65,0.35)]"
                    >
                        ABHISHEK
                    </MaskedLine>
                    <MaskedLine
                        delay={0.6}
                        className="font-cormorant italic font-light text-xl sm:text-2xl tracking-[0.6em] pl-[0.6em] text-[color:var(--gold-soft)] my-1"
                    >
                        weds
                    </MaskedLine>
                    <MaskedLine
                        delay={0.8}
                        className="font-cinzel font-semibold text-[15vw] sm:text-[12vw] leading-[1.05] tracking-[0.08em] text-[color:var(--cream)] [text-shadow:0_0_40px_rgba(217,164,65,0.35)]"
                    >
                        SHREYA
                    </MaskedLine>
                    <MaskedLine
                        delay={1.05}
                        className="mt-6 font-cormorant text-sm sm:text-base tracking-[0.35em] uppercase text-[color:var(--cream-dim)]"
                    >
                        18 & 19 · 01 · 2027 — Rishikesh
                    </MaskedLine>
                </motion.div>

                {/* scroll hint */}
                <motion.div
                    style={{ opacity: hintOpacity }}
                    className="absolute bottom-6 inset-x-0 z-10 flex flex-col items-center gap-2 text-[color:var(--gold-soft)]"
                >
                    <span className="font-cormorant italic text-sm tracking-[0.3em] uppercase">
                        Scroll
                    </span>
                    <span className="hint-line block w-px h-10 bg-[color:var(--gold-soft)]" />
                </motion.div>
            </div>
        </section>
    );
}
