# YUGMA 2027 — Version 3.0 Redesign Report

## 1. Overview
This package contains the updated **YUGMA 2027 — Version 3.0** website (`https://yugma-2027-v3.onrender.com`), redesigned with a warm **Creamish & Pure White** aesthetic, **Deep Royal Blue & Black** content cards, and **YUGMA 2.0-inspired interactive motions**. All original event information, rosters, TBA placeholders, and links from `src/js/config.js` and `src/js/data.js` have been preserved intact.

---

## 2. Theme Redesign (Creamish & White Luxury Palette)
- **Files Modified / Added:**
  - `src/css/tokens.css` — Updated core design tokens to warm cream (`#faf6ee`, `#f3ecdf`), crisp pure white (`#ffffff`), high-contrast warm espresso typography (`#1c1712`, `#52473b`), and burnished gold/amber accents (`#b87a1e`, `#d49a3a`, `#8f5b10`).
  - `src/css/cream-theme.css` — Creamish-white canvas with Deep Royal Blue & Black content cards and crisp white typography.
  - `index.html` — Updated `theme-color` meta tag to `#faf6ee` and linked `cream-theme.css`.

---

## 3. Motion & Animation Enhancements (Inspired by YUGMA 2.0)
- **Interactive Constellation Particle Canvas (`src/js/main.js`):** Upgraded `initHeroParticles()` with warm gold/bronze particles that dynamically react to cursor movement (gentle repulsion + golden constellation lines connected to the pointer), echoing YUGMA 2.0's interactive `particles.js` feel.
- **Scroll-Triggered Zoom & Fade Reveals (`src/css/cream-theme.css`):** Smooth `translateY + scale` entrance animations (`.reveal` / `.reveal.is-visible`) with staggered delays across cards and sections.
- **3D Tilt & Magnetic Hover (`src/js/main.js`):** Added `initCardTiltMotion()` for subtle perspective tilt on domain, award, pillar, and metric cards, paired with golden cursor spotlight glows and floating hero beacon animation (`beaconFloat`).
- **Accessibility:** Respects `prefers-reduced-motion: reduce`.

---

## 4. File Structure Included in ZIP
```text
yugma-2027/
├── index.html
├── WEBSITE_REPORT.md
├── assets/
│   └── images/
│       ├── hero-abstract.jpg
│       ├── hackathon-abstract.jpg
│       ├── logos/
│       ├── memories/
│       └── team/
└── src/
    ├── css/
    │   ├── tokens.css
    │   ├── styles.css
    │   └── cream-theme.css
    └── js/
        ├── config.js
        ├── data.js
        └── main.js
```

## 5. How to Run Locally or Deploy
- **Deploy:** Upload the contents of `yugma-2027/` directly to Render (Static Site), GitHub Pages, Netlify, or Vercel.
- **Local Preview:** Because `index.html` uses ES modules (`<script type="module">`), serve the folder over HTTP (for example `npx serve .` or VS Code Live Server) rather than opening `index.html` via `file://`.
