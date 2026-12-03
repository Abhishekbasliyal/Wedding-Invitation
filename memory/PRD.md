PRD — Abhishek weds Shreya — Wedding Invitation Site
Original Problem Statement
Mobile-first vertical scrolling Indian wedding invitation website with smooth scroll-driven animations, custom artwork, and a floating audio play button bottom-right. Serif display (Cinzel + Cormorant Garamond). Sections: midnight-blue sky hero with paper sky lanterns and ABHISHEK / WEDS / SHREYA title; full-bleed sandstone Rajasthani palace (dome → couple's balcony → gate arches); courtyard with tiered terracotta fountain in turquoise pool; Ganesha invocation + family blessings; teal brocade invite with Memorable Moments schedule, venue, map link, contact/RSVP/compliments; persistent orange-red music button.

Real Card Details (user-supplied, 2026-12-03)
Groom: Abhishek — Mrs. Arti & Mr. Jagroshan Lal Sharma; grandparents Late Smt. Shakuntala Devi & Late Shri Somdutt Sharma; Near NDS School, Shyampur, Rishikesh.
Bride: Shreya — Mrs. Mamta Sharma w/o Late Mr. Nirmal Kant Sharma; Dehradun Road, Rishikesh.
Schedule "Memorable Moments": Mon 18 Jan 2027 — Mandha Poojan 11:00 A.M., Sagai 4:00 P.M.; Tue 19 Jan 2027 — Ghurchari 4:00 P.M., Wedding & Dinner 6:00 P.M.
Venue: Anil Farm House, Shyampur, Rishikesh (Google Maps link on page).
Contact: 9760109735, 6396427866 (tel links). R.S.V.P.: Sandeep Sharma, Aniket Bhardwaj.
Compliments: Mrs. Anita Sharma – Mr. Bablu Sharma & Bhardwaj Family.
Invocations: ॐ श्री वीरभद्राय नमः + सर्वमंगलमांगल्ये... (invite); श्री गणेशाय नमः + वक्रतुण्ड महाकाय... (blessings).
Architecture
Pure frontend (React 19 + craco, Tailwind, framer-motion v11, lenis 1.3). Backend untouched.
Artwork in /app/frontend/public/art (transparency keyed); audio /app/frontend/public/audio.
Implemented
2026-12-03 v1: hero sky + lantern canvas + masked title reveal, palace sticky reveal, courtyard, blessings, brocade invite + Mehendi card, music button.
2026-12-03 v3 (follow-up 2): blessings trimmed to grandparents only (parents remain in invite); compliments block removed; R.S.V.P. simplified to "Bhardwaj Family"; hero date now "18 & 19 · 01 · 2027 — Rishikesh"; palace-section lanterns are scroll-linked (drop + grow with progress via MotionValue); music button now plays "Ummachi Ummachi" (Amit Trivedi) via hidden YouTube IFrame player (start 28s) with automatic "Play the song" pill fallback that opens YouTube if the embed doesn't start. NOTE: preview sandbox (headless, bot-flagged UA) blocks YouTube streaming, so embedded playback could not be verified here — verified embed loads and fallback pill works.
2026-12-03 v6 (follow-up 5): replaced audio with the exact MP3 from the YouTube video's official MediaFire download link (192kbps, 31s, loops); music plays on tap (verified); palace lanterns render in front of the facade with scroll-linked motion.
2026-12-03 v2 (follow-up): palace made full-bleed w-full scroll scene (dome → arches, no box/clip, top veil blends into sky), hero/palace/courtyard gradient seams matched, lanterns redrawn as rectangular paper lanterns (warm gradient body, inner flame glow, depth blur) layered z-30 in front of palace and courtyard, all real family names, 4-event schedule, venue + Google Maps link, tel contact links, RSVP + compliments, Sanskrit invocations on blessings and invite, title/marquee/date updated (18·01·2027, Rishikesh).
Verification
Desktop 1440x900 and mobile 390x844: hero, palace dome/mid/low, courtyard, schedule, venue, RSVP; no horizontal overflow; audio toggles play (audio.paused === false).
Backlog
P1: RSVP form saving replies (backend + Mongo).
P2: Replace royalty-free track with the family's chosen song.
P2: Real couple photo in the palace arch if desired.