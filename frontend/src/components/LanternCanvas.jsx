import { useEffect, useRef } from "react";
import { useMotionValue, useMotionValueEvent } from "framer-motion";

export default function LanternCanvas({ density = 14, className = "", style, progress }) {
    const ref = useRef(null);
    const progRef = useRef(0);
    const zero = useMotionValue(0);
    useMotionValueEvent(progress || zero, "change", (v) => {
        progRef.current = v;
    });

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let raf = 0;
        let w = 0;
        let h = 0;
        const lanterns = [];

        const resize = () => {
            const r = canvas.parentElement.getBoundingClientRect();
            w = r.width;
            h = r.height;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const spawn = (initial) => ({
            x: Math.random() * w,
            y: initial ? Math.random() * h : h + 80,
            s: 7 + Math.random() * 20,
            v: 0.25 + Math.random() * 0.65,
            drift: Math.random() * Math.PI * 2,
            flick: Math.random() * Math.PI * 2,
            hue: 24 + Math.random() * 16,
        });

        resize();
        for (let i = 0; i < density; i++) lanterns.push(spawn(true));

        const drawLantern = (l, drop, grow) => {
            const x = l.x;
            const y = l.y + drop;
            const s = l.s * grow;
            const bw = s * 0.74;
            const bh = s * 1.18;
            const hue = l.hue;
            const flick = l.flick;
            const glow = 0.4 + 0.12 * Math.sin(flick);

            // depth blur: small (far) lanterns are softer
            const blur = Math.max(0, (22 - s) / 9);
            ctx.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";

            // ambient warm glow
            const g = ctx.createRadialGradient(x, y, 0, x, y, s * 3.2);
            g.addColorStop(0, `hsla(${hue},95%,70%,${glow * 0.8})`);
            g.addColorStop(0.5, `hsla(${hue},90%,58%,${glow * 0.3})`);
            g.addColorStop(1, "hsla(20,90%,50%,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, s * 3.2, 0, Math.PI * 2);
            ctx.fill();

            // rectangular paper body with vertical warm gradient
            const body = ctx.createLinearGradient(x, y - bh / 2, x, y + bh / 2);
            body.addColorStop(0, `hsla(${hue + 10},100%,80%,0.96)`);
            body.addColorStop(0.5, `hsla(${hue},96%,64%,0.96)`);
            body.addColorStop(1, `hsla(${hue - 10},92%,50%,0.96)`);
            ctx.fillStyle = body;
            ctx.beginPath();
            ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, Math.min(bw, bh) * 0.3);
            ctx.fill();

            // top & bottom paper rims
            ctx.fillStyle = "rgba(96,34,10,0.5)";
            ctx.fillRect(x - bw / 2, y - bh / 2, bw, bh * 0.07);
            ctx.fillRect(x - bw / 2, y + bh / 2 - bh * 0.07, bw, bh * 0.07);

            // bright inner flame glow
            const flame = ctx.createRadialGradient(x, y + bh * 0.04, 0, x, y + bh * 0.04, bh * 0.42);
            flame.addColorStop(0, `hsla(52,100%,94%,${0.75 + 0.15 * Math.sin(flick * 1.7)})`);
            flame.addColorStop(0.45, "hsla(46,100%,76%,0.45)");
            flame.addColorStop(1, "hsla(40,100%,60%,0)");
            ctx.fillStyle = flame;
            ctx.beginPath();
            ctx.ellipse(x, y + bh * 0.04, bw * 0.44, bh * 0.4, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.filter = "none";
        };

        const draw = () => {
            ctx.clearRect(0, 0, w, h);
            // scroll progress drives lanterns downward + slightly bigger (front layer)
            const prog = progRef.current;
            const drop = prog * h * 0.5;
            const grow = 1 + prog * 0.5;
            for (const l of lanterns) {
                l.y -= l.v * (0.4 + l.s / 26);
                l.drift += 0.011;
                l.flick += 0.085;
                l.x += Math.sin(l.drift) * 0.32;
                if (l.y < -80) Object.assign(l, spawn(false));
                drawLantern(l, drop, grow);
            }
            raf = requestAnimationFrame(draw);
        };

        if (reduced) {
            for (const l of lanterns) drawLantern(l, 0, 1);
        } else {
            raf = requestAnimationFrame(draw);
        }

        window.addEventListener("resize", resize);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        };
    }, [density]);

    return <canvas ref={ref} className={className} style={style} aria-hidden="true" />;
}
