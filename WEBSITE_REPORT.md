# YUGMA 2027 — Version 3.0 Redesign & AI Chatbot Report

## 1. Overview
This package contains the updated **YUGMA 2027 — Version 3.0** website (`https://yugma-2027-v3.onrender.com`), redesigned with a warm **Creamish & Pure White** aesthetic, **YUGMA 2.0-inspired interactive motions**, and an integrated **Multilingual AI Chatbot** trained on all event data. All original event information, rosters, TBA placeholders, and links from `src/js/config.js` and `src/js/data.js` have been preserved intact.

---

## 2. Theme Redesign (Creamish & White Luxury Palette)
- **Files Modified / Added:**
  - `src/css/tokens.css` — Updated core design tokens to warm cream (`#faf6ee`, `#f3ecdf`), crisp pure white (`#ffffff`), high-contrast warm espresso typography (`#1c1712`, `#52473b`), and burnished gold/amber accents (`#b87a1e`, `#d49a3a`, `#8f5b10`).
  - `src/css/cream-theme.css` — Overrides dark-mode surfaces across the navbar, hero scrims, floating edition beacon, glass cards, hackathon showcase, timeline, FAQ accordion, modals, lightbox, and footer.
  - `index.html` — Updated `theme-color` meta tag to `#faf6ee` and linked `cream-theme.css` and `chatbot.css`.

---

## 3. Motion & Animation Enhancements (Inspired by YUGMA 2.0)
- **Interactive Constellation Particle Canvas (`src/js/main.js`):** Upgraded `initHeroParticles()` with warm gold/bronze particles that dynamically react to cursor movement (gentle repulsion + golden constellation lines connected to the pointer), echoing YUGMA 2.0's interactive `particles.js` feel.
- **Scroll-Triggered Zoom & Fade Reveals (`src/css/cream-theme.css`):** Smooth `translateY + scale` entrance animations (`.reveal` / `.reveal.is-visible`) with staggered delays across cards and sections.
- **3D Tilt & Magnetic Hover (`src/js/main.js`):** Added `initCardTiltMotion()` for subtle perspective tilt on domain, award, pillar, and metric cards, paired with golden cursor spotlight glows and floating hero beacon animation (`beaconFloat`).
- **Accessibility:** Respects `prefers-reduced-motion: reduce`.

---

## 4. Multilingual AI Chatbot (`src/js/chatbot.js` & `src/css/chatbot.css`)
- **Side-Mounted Launcher & Chat Panel:** Fixed bottom-right **AI Assistant** launcher button with animated pulse ring, opening a frosted cream-and-white chat panel.
- **Opening Greeting:** Displays **"Hai iam bot how can i help you"** immediately upon opening.
- **Trained Knowledge Base:** Imports `EVENT_CONFIG` (`src/js/config.js`) and all sections from `src/js/data.js` (About, Venue & JNNCE Campus Address, Timeline/Schedule, Registration & TBA Status, Hackathon Format & Prize Tiers, Innovation Domains, Patrons, Program Chairs, Organizers with phone numbers, Web Team, Technical Advisory Committee, Memories, and Contact Email `iseieeejnnce@gmail.com`).
- **Multilingual Support (Auto-Detection + Manual Selector):**
  - **English**
  - **Kannada** (`ಕನ್ನಡ` script + Romanized Kanglish)
  - **Tamil** (`தமிழ்` script + Romanized Tanglish)
  - **Hindi** (`हिन्दी` Devanagari script)
  - **Urdu** (`اردو` script + Roman Urdu)
  - **Telugu** (`తెలుగు` script)
  - **Malayalam** (`മലയാളം` script)

---

## 5. File Structure Included in ZIP
```text
yugma-2027/
├── index.html
├── WEBSITE_REPORT.md
├── assets/
│   └── images/
│       ├── hero-abstract.jpg
│       └── hackathon-abstract.jpg
└── src/
    ├── css/
    │   ├── tokens.css
    │   ├── styles.css
    │   ├── cream-theme.css
    │   └── chatbot.css
    └── js/
        ├── config.js
        ├── data.js
        ├── main.js
        └── chatbot.js
```

## 6. How to Run Locally or Deploy
- **Deploy:** Upload the contents of `yugma-2027/` directly to Render (Static Site), GitHub Pages, Netlify, or Vercel.
- **Local Preview:** Because `index.html` uses ES modules (`<script type="module">`), serve the folder over HTTP (for example `npx serve .` or VS Code Live Server) rather than opening `index.html` via `file://`.
