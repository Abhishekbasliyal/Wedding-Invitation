import { motion } from "framer-motion";
import Marquee from "./Marquee";

const EASE = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 1, delay, ease: EASE },
});

const DAYS = [
    {
        day: "Monday, 18th January 2027",
        events: [
            { name: "Mandha Poojan", time: "11:00 A.M." },
            { name: "Sagai", time: "4:00 P.M." },
        ],
    },
    {
        day: "Tuesday, 19th January 2027",
        events: [
            { name: "Ghurchari", time: "4:00 P.M." },
            { name: "Wedding & Dinner", time: "6:00 P.M." },
        ],
    },
];

export default function Invite() {
    return (
        <section
            data-testid="invite-section"
            className="relative overflow-hidden bg-[#06332f] text-center"
        >
            {/* brocade texture */}
            <div
                className="absolute inset-0 opacity-60"
                style={{
                    backgroundImage: "url(/art/brocade.jpg)",
                    backgroundSize: "420px",
                }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,51,47,0.55),rgba(6,51,47,0.25)_40%,rgba(4,40,36,0.75))]" />
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#06332f] to-transparent" />

            <div className="relative z-10 px-6 py-24 sm:py-28">
                <motion.div {...fadeUp()} className="flex justify-center">
                    <img
                        src="/art/mandala.png"
                        alt=""
                        aria-hidden="true"
                        className="spin-slow w-40 opacity-80"
                    />
                </motion.div>

                <motion.p
                    {...fadeUp(0.08)}
                    className="mt-10 font-tiro text-xl sm:text-2xl text-[color:var(--gold-soft)]"
                >
                    ॐ श्री वीरभद्राय नमः
                </motion.p>
                <motion.p
                    {...fadeUp(0.14)}
                    className="mt-4 font-tiro text-sm sm:text-base leading-relaxed text-[color:var(--cream-dim)]"
                >
                    सर्वमंगलमांगल्ये शिवे सर्वार्थसाधिके।
                    <br />
                    शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥
                </motion.p>

                <motion.h2
                    {...fadeUp(0.2)}
                    className="mt-12 font-cinzel font-semibold text-5xl sm:text-7xl tracking-[0.18em] pl-[0.18em] text-[color:var(--cream)] [text-shadow:0_0_30px_rgba(217,164,65,0.3)]"
                >
                    INVITE
                </motion.h2>
                <motion.p
                    {...fadeUp(0.28)}
                    className="mt-4 font-cormorant italic text-lg sm:text-xl text-[color:var(--cream-dim)]"
                >
                    You to join us in the wedding celebrations of
                </motion.p>

                <motion.p
                    {...fadeUp(0.36)}
                    className="mt-8 font-cinzel text-4xl sm:text-5xl tracking-[0.1em] text-[color:var(--gold-soft)]"
                >
                    Abhishek
                </motion.p>
                <motion.p
                    {...fadeUp(0.42)}
                    className="my-1 font-cormorant italic text-2xl text-[color:var(--cream)]"
                >
                    &
                </motion.p>
                <motion.p
                    {...fadeUp(0.48)}
                    className="font-cinzel text-4xl sm:text-5xl tracking-[0.1em] text-[color:var(--gold-soft)]"
                >
                    Shreya
                </motion.p>

                <motion.div {...fadeUp(0.56)} className="mt-10 space-y-6">
                    <div>
                        <p className="font-cormorant text-base sm:text-lg text-[color:var(--cream)]">
                            Son of Mrs. Arti & Mr. Jagroshan Lal Sharma
                        </p>
                        <p className="mt-1 font-cormorant italic text-sm sm:text-base text-[color:var(--cream-dim)]">
                            Near NDS School, Shyampur, Rishikesh
                        </p>
                    </div>
                    <div>
                        <p className="font-cormorant text-base sm:text-lg text-[color:var(--cream)]">
                            Daughter of Mrs. Mamta Sharma w/o Late Mr. Nirmal Kant Sharma
                        </p>
                        <p className="mt-1 font-cormorant italic text-sm sm:text-base text-[color:var(--cream-dim)]">
                            Dehradun Road, Rishikesh
                        </p>
                    </div>
                </motion.div>

                {/* Memorable Moments */}
                <motion.p
                    {...fadeUp(0.62)}
                    className="mt-14 font-cormorant italic text-base sm:text-lg tracking-[0.25em] uppercase text-[color:var(--gold-soft)]"
                >
                    Memorable Moments
                </motion.p>

                <motion.div
                    {...fadeUp(0.68)}
                    data-testid="moments-card"
                    className="relative mx-auto mt-10 max-w-sm rounded-[28px] border border-[rgba(217,164,65,0.45)] bg-[rgba(246,234,210,0.06)] p-4 backdrop-blur-sm"
                >
                    <div className="relative">
                        <img
                            src="/art/blossoms.png"
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-8 -right-8 z-20 w-24 rotate-12 drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)]"
                        />
                        <img
                            src="/art/blossoms.png"
                            alt=""
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-8 -left-8 z-20 w-24 -rotate-[160deg] drop-shadow-[0_6px_14px_rgba(0,0,0,0.4)]"
                        />
                        <div className="overflow-hidden rounded-t-[180px] rounded-b-2xl border border-[rgba(217,164,65,0.35)]">
                            <img
                                src="/art/mehendi.png"
                                alt="Wedding celebrations artwork"
                                className="w-full"
                                data-testid="celebration-art"
                            />
                        </div>
                    </div>

                    <div className="px-2 pb-4 pt-6" data-testid="schedule">
                        {DAYS.map((d) => (
                            <div key={d.day} className="mb-6 last:mb-0">
                                <h3 className="font-cormorant italic text-lg text-[color:var(--gold-soft)]">
                                    {d.day}
                                </h3>
                                <div className="mt-3">
                                    {d.events.map((e) => (
                                        <div
                                            key={e.name}
                                            className="flex items-baseline justify-between gap-4 border-b border-[rgba(217,164,65,0.2)] py-2.5 last:border-b-0"
                                        >
                                            <span className="font-cinzel text-sm sm:text-base tracking-[0.12em] text-[color:var(--cream)]">
                                                {e.name}
                                            </span>
                                            <span className="font-cormorant text-base text-[color:var(--gold-soft)]">
                                                {e.time}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Venue */}
                <motion.div {...fadeUp(0.72)} className="mx-auto mt-14 max-w-sm">
                    <h3 className="font-cinzel text-xl sm:text-2xl tracking-[0.18em] pl-[0.18em] text-[color:var(--cream)]">
                        VENUE
                    </h3>
                    <p className="mt-3 font-cormorant text-lg text-[color:var(--gold-soft)]">
                        Anil Farm House
                    </p>
                    <p className="font-cormorant text-base text-[color:var(--cream-dim)]">
                        Shyampur, Rishikesh
                    </p>
                    <a
                        data-testid="venue-map-link"
                        href="https://www.google.com/maps/search/?api=1&query=Anil+Farm+House+Shyampur+Rishikesh"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block font-cormorant italic text-base text-[color:var(--gold-soft)] underline decoration-[rgba(217,164,65,0.6)] underline-offset-8 transition-colors hover:text-[color:var(--cream)]"
                    >
                        View on Map
                    </a>
                </motion.div>

                {/* Contact, RSVP & Compliments */}
                <motion.div {...fadeUp(0.78)} className="mx-auto mt-14 max-w-md">
                    <h3 className="font-cinzel text-lg sm:text-xl tracking-[0.18em] pl-[0.18em] text-[color:var(--cream)]">
                        CONTACT & R.S.V.P.
                    </h3>
                    <div className="mt-4 flex justify-center gap-8">
                        <a
                            data-testid="contact-phone-1"
                            href="tel:9760109735"
                            className="font-cormorant text-lg text-[color:var(--gold-soft)] transition-colors hover:text-[color:var(--cream)]"
                        >
                            9760109735
                        </a>
                        <a
                            data-testid="contact-phone-2"
                            href="tel:6396427866"
                            className="font-cormorant text-lg text-[color:var(--gold-soft)] transition-colors hover:text-[color:var(--cream)]"
                        >
                            6396427866
                        </a>
                    </div>
                    <p className="mt-4 font-cormorant text-base text-[color:var(--cream-dim)]">
                        R.S.V.P. — Bhardwaj Family
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
