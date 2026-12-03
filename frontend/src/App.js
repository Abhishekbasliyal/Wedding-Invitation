import { Component, useEffect } from "react";
import Lenis from "lenis";
import SkyHero from "./components/SkyHero";
import PalaceSection from "./components/PalaceSection";
import Courtyard from "./components/Courtyard";
import Blessings from "./components/Blessings";
import Invite from "./components/Invite";
import MusicButton from "./components/MusicButton";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
        return { error };
    }
    render() {
        if (this.state.error) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-[#0a0f2e] p-8 text-center text-[#f6ead2]">
                    <p className="font-cormorant text-xl">
                        Something went wrong. Please refresh the page.
                    </p>
                </div>
            );
        }
        return this.props.children;
    }
}

function App() {
    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) return;
        const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
        let rafId;
        const loop = (t) => {
            lenis.raf(t);
            rafId = requestAnimationFrame(loop);
        };
        rafId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <main className="relative bg-[#0a0f2e] font-cormorant text-[color:var(--cream)]">
            <SkyHero />
            <PalaceSection />
            <Courtyard />
            <Blessings />
            <Invite />
            <MusicButton />
        </main>
    );
}

export default function AppWithBoundary() {
    return (
        <ErrorBoundary>
            <App />
        </ErrorBoundary>
    );
}
