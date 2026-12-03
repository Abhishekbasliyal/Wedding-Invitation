export default function Marquee() {
    const items = ["Abhishek", "Shreya", "18 · 01 · 2027", "Rishikesh", "ॐ श्री वीरभद्राय नमः"];
    const strip = (hidden) => (
        <span className="inline-flex items-center" aria-hidden={hidden || undefined}>
            {items.map((t, i) => (
                <span key={i} className="inline-flex items-center">
                    <span className="font-cinzel text-sm sm:text-base tracking-[0.35em] uppercase text-[color:var(--gold-soft)] px-6">
                        {t}
                    </span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-[color:var(--gold)] opacity-70" />
                </span>
            ))}
        </span>
    );
    return (
        <div
            data-testid="marquee"
            className="relative overflow-hidden border-y border-[rgba(217,164,65,0.25)] py-4"
        >
            <div className="marquee-track">
                {strip(false)}
                {strip(true)}
            </div>
        </div>
    );
}
