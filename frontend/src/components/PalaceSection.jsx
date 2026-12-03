import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LanternCanvas from "./LanternCanvas";

export default function PalaceSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

    return (
        <section
            ref={ref}
            data-testid="palace-scene"
            className="relative overflow-hidden bg-[linear-gradient(180deg,#0a0f2e_0%,#131b4d_34%,#3a1e2a_66%,#7c4a2b_90%,#9c5f31_100%)]"
        >
            {/* warm dawn glow behind the sandstone */}
            <div className="absolute inset-0 bg-[radial-gradient(90%_55%_at_50%_72%,rgba(214,142,64,0.4),transparent_72%)]" />

            {/* full-bleed palace facade, dome to courtyard arches */}
            <motion.img
                src="/art/palace.png"
                alt="Rajasthani palace facade with the couple at the balcony"
                style={{ y, position: "relative" }}
                className="relative z-10 block w-full h-auto"
                data-testid="palace-art"
            />

            {/* soft top veil so the dome rises out of the deep blue sky */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[24%] bg-gradient-to-b from-[#0a0f2e] via-[rgba(10,15,46,0.35)] to-transparent" />

            {/* lanterns drift down and grow as you scroll, in front of the palace */}
            <div
                className="pointer-events-none absolute inset-0 h-full w-full"
                style={{ zIndex: 50 }}
            >
                <LanternCanvas
                    density={14}
                    className="absolute inset-0"
                    progress={scrollYProgress}
                />
            </div>

            {/* seamless base into the courtyard */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-b from-transparent to-[#9c5f31]" />
        </section>
    );
}
