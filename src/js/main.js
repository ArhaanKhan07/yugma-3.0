/**
 * YUGMA 2027 — Version 3.0
 * Main Interactive Application Module
 *
 * Drives all dynamic rendering from src/js/config.js and src/js/data.js,
 * plus navigation scroll-spy, particles, gallery lightbox & local photo
 * previewing, team category filters, FAQ accordion, and modals.
 */

import { EVENT_CONFIG } from "./config.js";
import {
  HERO_METRICS,
  ABOUT_CONTENT,
  GALLERY_ITEMS,
  DOMAINS,
  HACKATHON_FEATURES,
  HACKATHON_PRIZE_SLOTS,
  AWARDS_PLACEHOLDERS,
  TEAM_CATEGORIES,
  TIMELINE_PHASES,
  FAQ_ITEMS,
} from "./data.js";

/* --------------------------------------------------------------------------
 * Minimal crisp inline SVG icon registry (zero CDN dependency risk)
 * -------------------------------------------------------------------------- */
const ICONS = {
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"></rect><rect width="6" height="6" x="9" y="9" rx="1"></rect><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"></path></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"></path></svg>`,
  "scan-eye": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"></path><circle cx="12" cy="12" r="2"></circle><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"></path></svg>`,
  focus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"></path></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path></svg>`,
  network: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  "users-round": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 21a8 8 0 0 0-16 0"></path><circle cx="10" cy="8" r="5"></circle><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"></path></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`,
  ticket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M13 5v2M13 17v2M13 11v2"></path></svg>`,
  image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line></svg>`,
  expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" x2="14" y1="3" y2="10"></line><line x1="3" x2="10" y1="21" y2="14"></line></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>`,
};

const PREVIEW_STORAGE_KEY = "yugma2027_gallery_previews_v1";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let galleryState = GALLERY_ITEMS.map((item) => ({ ...item }));
let activeLightboxIndex = 0;
let pendingUploadIndex = null;
let activeTeamFilter = "all";
let toastTimer = null;

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
}

/* --------------------------------------------------------------------------
 * Hydrate Brand / Hero / About / Hackathon from Config & Data
 * -------------------------------------------------------------------------- */
function renderHeroAndAbout() {
  const dateBadge = document.getElementById("heroDateBadge");
  if (dateBadge) dateBadge.textContent = EVENT_CONFIG.schedule.dateDisplay;

  const venue = document.getElementById("heroVenue");
  if (venue) venue.textContent = EVENT_CONFIG.schedule.venueShort;

  const archiveLink = document.getElementById("heroArchiveLink");
  if (archiveLink) archiveLink.href = EVENT_CONFIG.brand.previousEditionUrl;

  const metricsEl = document.getElementById("heroMetrics");
  if (metricsEl) {
    metricsEl.innerHTML = HERO_METRICS.map(
      (m) => `
        <div class="metric-cell">
          <div class="metric-cell__val">${esc(m.value)}</div>
          <div class="metric-cell__label">${esc(m.label)}</div>
          <div class="metric-cell__note">${esc(m.note)}</div>
        </div>
      `
    ).join("");
  }

  document.getElementById("aboutEyebrow").textContent = ABOUT_CONTENT.eyebrow;
  document.getElementById("aboutHeadline").textContent = ABOUT_CONTENT.headline;
  document.getElementById("aboutLead").textContent = ABOUT_CONTENT.lead;
  document.getElementById("aboutParagraphs").innerHTML = ABOUT_CONTENT.paragraphs
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");

  document.getElementById("aboutPillars").innerHTML = ABOUT_CONTENT.pillars
    .map(
      (pillar, idx) => `
        <article class="glass-card pillar-card reveal reveal-delay-${Math.min(idx + 1, 3)}">
          <span class="pillar-card__index">${esc(pillar.index)}</span>
          <div>
            <h3 class="pillar-card__title">${esc(pillar.title)}</h3>
            <p class="pillar-card__desc">${esc(pillar.description)}</p>
          </div>
        </article>
      `
    )
    .join("");
}

/* --------------------------------------------------------------------------
 * Memories Gallery + Local Preview Upload + Lightbox
 * -------------------------------------------------------------------------- */
function loadSavedGalleryPreviews() {
  try {
    const raw = localStorage.getItem(PREVIEW_STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    galleryState = GALLERY_ITEMS.map((item) => ({
      ...item,
      src: item.src || saved[item.id] || "",
    }));
  } catch {
    // Ignore storage errors gracefully
  }
}

function saveGalleryPreview(id, dataUrl) {
  try {
    const raw = localStorage.getItem(PREVIEW_STORAGE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[id] = dataUrl;
    localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(map));
  } catch {
    showToast("Photo preview loaded for this session.");
  }
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  grid.innerHTML = galleryState
    .map((item, idx) => {
      const spanClass =
        item.aspect === "wide"
          ? "gallery-card--wide"
          : item.aspect === "tall"
          ? "gallery-card--tall"
          : "";

      const mediaHtml = item.src
        ? `<img src="${esc(item.src)}" alt="${esc(item.alt || item.title)}" class="gallery-card__img" loading="lazy" decoding="async" />`
        : `<div class="gallery-placeholder">
             <span class="gallery-placeholder__icon">${ICONS.image}</span>
             <span class="gallery-placeholder__slot">Archive Slot ${esc(item.slot)}</span>
             <span class="gallery-placeholder__hint">Official YUGMA Photography</span>
           </div>`;

      return `
        <article class="gallery-card ${spanClass} reveal is-visible" data-gallery-index="${idx}" tabindex="0" role="button" aria-label="Open ${esc(item.title)} in lightbox">
          <div class="gallery-card__media">${mediaHtml}</div>
          <span class="gallery-card__slot-badge">SLOT ${esc(item.slot)}</span>
          <div class="gallery-card__actions">
            <button type="button" class="icon-chip" data-open-lightbox="${idx}" title="Open fullscreen lightbox" aria-label="Expand slot ${esc(item.slot)}">
              ${ICONS.expand}
            </button>
          </div>
          <div class="gallery-card__overlay">
            <div>
              <div class="gallery-card__cat">${esc(item.category)}</div>
              <h3 class="gallery-card__title">${esc(item.title)}</h3>
            </div>
            <span class="pill">${esc(item.edition)}</span>
          </div>
        </article>
      `;
    })
    .join("");

  observeReveals(grid);
}

function updateLightboxContent() {
  const item = galleryState[activeLightboxIndex];
  if (!item) return;

  const content = document.getElementById("lightboxContent");
  document.getElementById("lightboxCat").textContent = `${item.category} • Slot ${item.slot}`;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxCaption").textContent = item.caption;

  if (item.src) {
    content.innerHTML = `<img src="${esc(item.src)}" alt="${esc(item.alt || item.title)}" />`;
  } else {
    content.innerHTML = `
      <div class="gallery-placeholder" style="position:relative;width:100%;height:100%;">
        <span class="gallery-placeholder__icon" style="width:62px;height:62px;">${ICONS.image}</span>
        <span class="gallery-placeholder__slot">Reserved Photo Slot ${esc(item.slot)}</span>
        <span class="gallery-placeholder__hint">Official YUGMA photography coming soon.</span>
      </div>
    `;
  }
}

function openLightbox(index) {
  activeLightboxIndex = (index + galleryState.length) % galleryState.length;
  updateLightboxContent();
  openModal("lightboxModal");
}

function bindGalleryEvents() {
  const grid = document.getElementById("galleryGrid");

  grid?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-gallery-index]");
    if (card) {
      openLightbox(Number(card.dataset.galleryIndex));
    }
  });

  grid?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-gallery-index]");
      if (card && e.target === card) {
        e.preventDefault();
        openLightbox(Number(card.dataset.galleryIndex));
      }
    }
  });

  document.getElementById("lightboxPrev")?.addEventListener("click", () => {
    activeLightboxIndex = (activeLightboxIndex - 1 + galleryState.length) % galleryState.length;
    updateLightboxContent();
  });

  document.getElementById("lightboxNext")?.addEventListener("click", () => {
    activeLightboxIndex = (activeLightboxIndex + 1) % galleryState.length;
    updateLightboxContent();
  });

  document.getElementById("resetGalleryBtn")?.addEventListener("click", () => {
    try {
      localStorage.removeItem(PREVIEW_STORAGE_KEY);
    } catch {
      // ignore
    }
    galleryState = GALLERY_ITEMS.map((item) => ({ ...item }));
    renderGallery();
    showToast("Gallery previews reset to default slots.");
  });
}

/* --------------------------------------------------------------------------
 * Domains
 * -------------------------------------------------------------------------- */
function renderDomains() {
  const grid = document.getElementById("domainsGrid");
  if (!grid) return;

  grid.innerHTML = DOMAINS.map(
    (dom, idx) => `
      <article class="glass-card domain-card ${dom.isPlaceholder ? "domain-card--placeholder" : ""} reveal reveal-delay-${idx % 2 === 0 ? 1 : 2}" data-accent="${esc(dom.accent)}">
        <div class="domain-card__top">
          <div class="domain-card__icon">${ICONS[dom.icon] || ICONS.sparkles}</div>
          <span class="pill pill--${esc(dom.accent)}">${esc(dom.status)}</span>
        </div>
        <div>
          <div class="domain-card__code">${esc(dom.code)}</div>
          <h3 class="domain-card__title">${esc(dom.title)}</h3>
          <p class="domain-card__subtitle">${esc(dom.subtitle)}</p>
        </div>
        <p class="domain-card__desc">${esc(dom.description)}</p>
        <div class="domain-card__footer">
          ${dom.highlights.map((h) => `<span class="pill">${esc(h)}</span>`).join("")}
        </div>
      </article>
    `
  ).join("");
}

/* --------------------------------------------------------------------------
 * Hackathon
 * -------------------------------------------------------------------------- */
function renderHackathon() {
  document.getElementById("prizePoolVal").textContent = EVENT_CONFIG.hackathon.prizePoolDisplay;
  document.getElementById("prizePoolNote").textContent = EVENT_CONFIG.hackathon.prizePoolLabel;

  const featuresEl = document.getElementById("hackathonFeatures");
  if (featuresEl) {
    featuresEl.innerHTML = HACKATHON_FEATURES.map(
      (f) => `
        <div class="hack-stat">
          <div class="hack-stat__icon">${ICONS[f.icon] || ICONS.sparkles}</div>
          <div class="hack-stat__label">${esc(f.label)}</div>
          <div class="hack-stat__val">${esc(f.value)}</div>
          <div class="hack-stat__note">${esc(f.note)}</div>
        </div>
      `
    ).join("");
  }

  const tiersEl = document.getElementById("prizeTiers");
  if (tiersEl) {
    tiersEl.innerHTML = HACKATHON_PRIZE_SLOTS.map(
      (t) => `
        <div class="prize-tier">
          <div class="prize-tier__top">
            <span class="prize-tier__rank">RANK ${esc(t.rank)}</span>
            <span class="pill pill--${esc(t.accent)}">Placeholder</span>
          </div>
          <div class="prize-tier__name">${esc(t.tier)}</div>
          <div class="prize-tier__amount">${esc(t.amount)}</div>
          <p class="prize-tier__note">${esc(t.trackLabel)}</p>
        </div>
      `
    ).join("");
  }
}

/* --------------------------------------------------------------------------
 * Awards & Winners Placeholders
 * -------------------------------------------------------------------------- */
function renderAwards() {
  const grid = document.getElementById("awardsGrid");
  if (!grid) return;

  grid.innerHTML = AWARDS_PLACEHOLDERS.map(
    (award, idx) => `
      <article class="glass-card award-card reveal reveal-delay-${idx % 2 === 0 ? 1 : 2}" data-accent="${esc(award.accent)}">
        <div class="award-card__top">
          <div class="award-card__trophy">${ICONS.trophy}</div>
          <span class="pill pill--${esc(award.accent)}">${esc(award.badge)}</span>
        </div>
        <div class="award-card__category">${esc(award.category)}</div>
        <h3 class="award-card__winner">${esc(award.winnerName)}</h3>
        <div class="award-card__meta">
          <span>${esc(award.teamName)}</span>
          <span>${esc(award.institution)}</span>
          <span>${esc(award.projectTitle)}</span>
        </div>
        <div style="display:grid;gap:0.45rem;margin-top:0.25rem;" aria-hidden="true">
          <div class="award-skeleton" style="width:72%;"></div>
          <div class="award-skeleton" style="width:46%;"></div>
        </div>
        <div class="award-card__footer">
          <span style="color:var(--text-muted);">Official Result</span>
          <span class="award-card__prize">${esc(award.prize)}</span>
        </div>
      </article>
    `
  ).join("");
}

/* --------------------------------------------------------------------------
 * Team Directory (with EXACTLY 8 Blank Technical Advisory Committee Slots)
 * -------------------------------------------------------------------------- */
function renderTeamFilters() {
  const filtersEl = document.getElementById("teamFilters");
  if (!filtersEl) return;

  const tabs = [
    { id: "all", label: "All Categories" },
    ...TEAM_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  ];

  filtersEl.innerHTML = tabs
    .map(
      (t) => `
        <button
          type="button"
          role="tab"
          aria-selected="${t.id === activeTeamFilter}"
          class="filter-tab ${t.id === activeTeamFilter ? "is-active" : ""}"
          data-team-filter="${esc(t.id)}"
        >${esc(t.label)}</button>
      `
    )
    .join("");
}

function renderTeamGroups() {
  const container = document.getElementById("teamGroups");
  if (!container) return;

  const visible =
    activeTeamFilter === "all"
      ? TEAM_CATEGORIES
      : TEAM_CATEGORIES.filter((c) => c.id === activeTeamFilter);

  container.innerHTML = visible
    .map((group) => {
      const gridModifier =
        group.id === "patrons"
          ? "team-grid--patrons"
          : group.id === "chairs"
          ? "team-grid--chairs"
          : group.id === "advisory" || group.id === "webdev"
          ? "team-grid--advisory"
          : "";

      const badgeLabel =
        group.id === "advisory"
          ? `${group.members.length} Blank Slots`
          : `${group.members.length} ${group.members.length === 1 ? "Member" : "Members"}`;

      const cards = group.members
        .map((m) => {
          if (m.isBlank) {
            return `
              <article class="glass-card profile-card profile-card--blank" aria-label="Technical Advisory Committee blank slot ${esc(m.slotNumber)}">
                <div class="profile-card__avatar">${esc(m.slotNumber)}</div>
                <span class="pill pill--tba">Slot ${esc(m.slotNumber)} • Blank</span>
                <div class="blank-line" aria-hidden="true"></div>
                <div class="blank-line blank-line--sm" aria-hidden="true"></div>
                <p class="profile-card__dept" style="font-size:0.78rem;color:var(--text-muted);margin-top:0.25rem;">Awaiting Official Profile</p>
                <span class="profile-card__note">Official Slot • TBA</span>
              </article>
            `;
          }

          const avatarContent = m.photoUrl
            ? `<img src="${esc(m.photoUrl)}" alt="${esc(m.name)}" loading="lazy" decoding="async" />`
            : esc(m.initials);

          const phoneHtml = m.phone
            ? `<a href="tel:${esc(m.phone.replace(/\s+/g, ""))}" class="profile-card__contact" aria-label="Call ${esc(m.name)}">
                 <span style="width:13px;height:13px;display:inline-flex;">${ICONS.phone}</span>
                 <span>${esc(m.phone)}</span>
               </a>`
            : "";

          return `
            <article class="glass-card profile-card">
              <div class="profile-card__avatar">${avatarContent}</div>
              <h4 class="profile-card__name">${esc(m.name)}</h4>
              <p class="profile-card__role">${esc(m.role)}</p>
              <p class="profile-card__dept">${esc(m.department)}</p>
              ${phoneHtml}
              <span class="profile-card__note">${esc(m.editionNote)}</span>
            </article>
          `;
        })
        .join("");

      return `
        <div class="team-group reveal is-visible" data-group-id="${esc(group.id)}">
          <div class="team-group__header">
            <div>
              <h3 class="team-group__title">${esc(group.title)}</h3>
              <p class="team-group__sub">${esc(group.subtitle)}</p>
            </div>
            <span class="pill ${group.id === "advisory" || group.id === "webdev" ? "pill--cyan" : "pill--violet"}">${esc(badgeLabel)}</span>
          </div>
          <div class="team-grid ${gridModifier}">${cards}</div>
        </div>
      `;
    })
    .join("");
}

function bindTeamFilters() {
  document.getElementById("teamFilters")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-team-filter]");
    if (!btn) return;
    activeTeamFilter = btn.dataset.teamFilter;
    renderTeamFilters();
    renderTeamGroups();
  });
}

/* --------------------------------------------------------------------------
 * Timeline
 * -------------------------------------------------------------------------- */
function renderTimeline() {
  const el = document.getElementById("timelineList");
  if (!el) return;

  el.innerHTML = TIMELINE_PHASES.map(
    (item) => `
      <article class="timeline-item reveal">
        <div class="timeline-node" aria-hidden="true">${esc(item.phase)}</div>
        <div class="glass-card timeline-card">
          <div class="timeline-card__top">
            <span class="pill ${item.status === "upcoming" ? "pill--violet" : "pill--cyan"}">${esc(item.tag)}</span>
            <span class="timeline-card__time">${esc(item.time)}</span>
          </div>
          <h3 class="timeline-card__title">${esc(item.title)}</h3>
          <p class="timeline-card__desc">${esc(item.description)}</p>
        </div>
      </article>
    `
  ).join("");
}

/* --------------------------------------------------------------------------
 * FAQ Accordion
 * -------------------------------------------------------------------------- */
function renderFaq() {
  const el = document.getElementById("faqList");
  if (!el) return;

  el.innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
      <div class="faq-item reveal ${idx === 0 ? "is-open" : ""}">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${idx === 0 ? "true" : "false"}"
          aria-controls="faq-panel-${idx}"
          id="faq-trigger-${idx}"
        >
          <span>${esc(item.question)}</span>
          <span class="faq-icon" aria-hidden="true">${ICONS.plus}</span>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-trigger-${idx}">
          <div class="faq-panel__inner">
            <div class="faq-panel__content">${esc(item.answer)}</div>
          </div>
        </div>
      </div>
    `
  ).join("");

  el.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const item = trigger.closest(".faq-item");
    const willOpen = !item.classList.contains("is-open");

    el.querySelectorAll(".faq-item").forEach((node) => {
      node.classList.remove("is-open");
      node.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
    });

    if (willOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
}

/* --------------------------------------------------------------------------
 * Contact Section
 * -------------------------------------------------------------------------- */
function renderContact() {
  const grid = document.getElementById("contactGrid");
  if (!grid) return;

  const socials = [
    { key: "instagram", label: "Instagram", icon: ICONS.instagram, url: EVENT_CONFIG.contact.social.instagram },
    { key: "linkedin", label: "LinkedIn", icon: ICONS.linkedin, url: EVENT_CONFIG.contact.social.linkedin },
    { key: "youtube", label: "YouTube", icon: ICONS.youtube, url: EVENT_CONFIG.contact.social.youtube },
    { key: "x", label: "X / Twitter", icon: ICONS.x, url: EVENT_CONFIG.contact.social.x },
  ];

  grid.innerHTML = `
    <article class="glass-card contact-card reveal">
      <div class="contact-card__icon">${ICONS.mail}</div>
      <span class="contact-card__label">Official Email</span>
      <div class="contact-card__value">${esc(EVENT_CONFIG.contact.email)}</div>
      <p class="contact-card__desc">Reach the Department of ISE &amp; IEEE CS Student Chapter desk for event queries, sponsorships, and collaboration.</p>
      <div class="contact-card__actions">
        <a href="mailto:${esc(EVENT_CONFIG.contact.email)}" class="btn btn--primary btn--sm">Send Email</a>
        <button type="button" class="btn btn--ghost btn--sm" id="copyEmailBtn">
          <span style="width:14px;height:14px;display:inline-flex;">${ICONS.copy}</span>
          <span>Copy</span>
        </button>
      </div>
    </article>

    <article class="glass-card contact-card reveal reveal-delay-1">
      <div class="contact-card__icon">${ICONS.mapPin}</div>
      <span class="contact-card__label">Festival Venue</span>
      <div class="contact-card__value">${esc(EVENT_CONFIG.brand.institutionShort)}, Shivamogga</div>
      <p class="contact-card__desc">${esc(EVENT_CONFIG.brand.institution)}, ${esc(EVENT_CONFIG.brand.campusAddress)}</p>
      <div class="contact-card__actions">
        <a href="${esc(EVENT_CONFIG.contact.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          <span>Open in Maps</span>
          <span style="width:14px;height:14px;display:inline-flex;">${ICONS.external}</span>
        </a>
      </div>
    </article>

    <article class="glass-card contact-card reveal reveal-delay-2">
      <div class="contact-card__icon">${ICONS.globe}</div>
      <span class="contact-card__label">Official Portals</span>
      <div class="contact-card__value">JNNCE &amp; Archives</div>
      <p class="contact-card__desc">Browse the college website or revisit the verified YUGMA 2.0 edition reference page.</p>
      <div class="contact-card__actions">
        <a href="${esc(EVENT_CONFIG.brand.previousEditionUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">YUGMA 2.0</a>
        <a href="${esc(EVENT_CONFIG.contact.websiteUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">jnnce.ac.in</a>
      </div>
    </article>

    <article class="glass-card contact-card contact-card--wide reveal">
      <div>
        <span class="contact-card__label">Social Channels</span>
        <div class="contact-card__value" style="margin-top:0.25rem;">Follow upcoming YUGMA 2027 announcements</div>
        <p class="contact-card__desc" style="margin-top:0.2rem;">Official social links are configured inside <code>src/js/config.js</code>.</p>
      </div>
      <div class="social-row">
        ${socials
          .map((s) =>
            s.url
              ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="social-btn">${s.icon}<span>${esc(s.label)}</span></a>`
              : `<button type="button" class="social-btn" data-social-pending="${esc(s.label)}">${s.icon}<span>${esc(s.label)} (TBA)</span></button>`
          )
          .join("")}
      </div>
    </article>
  `;

  document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.contact.email);
      showToast("Email copied to clipboard.");
    } catch {
      showToast(EVENT_CONFIG.contact.email);
    }
  });

  grid.querySelectorAll("[data-social-pending]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInfoModal(
        "Social Channel Pending",
        `${btn.dataset.socialPending} Link Coming Soon`,
        `The official YUGMA 2027 ${btn.dataset.socialPending} profile URL has not yet been added. Organizers can paste it inside src/js/config.js to activate this button.`
      );
    });
  });
}

/* --------------------------------------------------------------------------
 * Modals & Configurable Action Handlers
 * -------------------------------------------------------------------------- */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function openInfoModal(badge, title, body) {
  document.getElementById("infoModalBadge").textContent = badge;
  document.getElementById("infoModalTitle").textContent = title;
  document.getElementById("infoModalBody").textContent = body;
  openModal("infoModal");
}

function bindActionsAndModals() {
  document.addEventListener("click", (e) => {
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const action = actionBtn.dataset.action;
      if (action === "register") {
        if (EVENT_CONFIG.hackathon.registrationUrl) {
          window.open(EVENT_CONFIG.hackathon.registrationUrl, "_blank", "noopener,noreferrer");
        } else {
          openInfoModal(
            "Registration TBA",
            "YUGMA 2027 Registration Opens Soon",
            "The official YUGMA 2027 — Version 3.0 registration portal has not yet been released. Once live, add the URL to EVENT_CONFIG.hackathon.registrationUrl in src/js/config.js to link teams directly. For inquiries, email iseieeejnnce@gmail.com."
          );
        }
      } else if (action === "rulebook") {
        if (EVENT_CONFIG.hackathon.rulebookUrl) {
          window.open(EVENT_CONFIG.hackathon.rulebookUrl, "_blank", "noopener,noreferrer");
        } else {
          openInfoModal(
            "Document TBA",
            "Hackathon Rulebook Pending",
            "The official Version 3.0 rulebook PDF will be linked here upon release. Configure EVENT_CONFIG.hackathon.rulebookUrl in src/js/config.js."
          );
        }
      } else if (action === "brochure") {
        if (EVENT_CONFIG.hackathon.brochureUrl) {
          window.open(EVENT_CONFIG.hackathon.brochureUrl, "_blank", "noopener,noreferrer");
        } else {
          openInfoModal(
            "Document TBA",
            "Event Brochure Pending",
            "The official YUGMA 2027 brochure will be published here once finalized. Update EVENT_CONFIG.hackathon.brochureUrl in src/js/config.js."
          );
        }
      }
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains("modal-backdrop")) {
      closeModal(e.target.id);
    }
  });

  document.addEventListener("keydown", (e) => {
    const lightboxOpen = document.getElementById("lightboxModal")?.classList.contains("is-open");
    if (e.key === "Escape") {
      closeModal("infoModal");
      closeModal("lightboxModal");
      setMobileDrawerOpen(false);
    } else if (lightboxOpen && e.key === "ArrowLeft") {
      activeLightboxIndex = (activeLightboxIndex - 1 + galleryState.length) % galleryState.length;
      updateLightboxContent();
    } else if (lightboxOpen && e.key === "ArrowRight") {
      activeLightboxIndex = (activeLightboxIndex + 1) % galleryState.length;
      updateLightboxContent();
    }
  });
}

/* --------------------------------------------------------------------------
 * Navigation: Sticky Scroll, Progress Bar, Active Section Spy, Mobile Drawer
 * -------------------------------------------------------------------------- */
function setMobileDrawerOpen(open) {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  if (!toggle || !drawer) return;
  header?.classList.toggle("has-drawer-open", open);
  toggle.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  backdrop?.classList.toggle("is-open", open);
  backdrop?.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

function initNavigation() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll("[data-nav]")];

  toggle?.addEventListener("click", () => {
    const isOpen = drawer?.classList.contains("is-open");
    setMobileDrawerOpen(!isOpen);
  });

  drawer?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setMobileDrawerOpen(false));
  });

  document.getElementById("drawerBackdrop")?.addEventListener("click", () => {
    setMobileDrawerOpen(false);
  });

  function updateScroll() {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && max > 0) {
      progress.style.width = `${Math.min(100, (y / max) * 100)}%`;
    }
  }

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.nav === id);
          });
        });
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

/* --------------------------------------------------------------------------
 * Card Spotlight Glow Tracking
 * -------------------------------------------------------------------------- */
function initSpotlightCards() {
  if (prefersReducedMotion) return;
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".glass-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

/* --------------------------------------------------------------------------
 * Scroll Reveal Observer
 * -------------------------------------------------------------------------- */
let revealObserver = null;

function observeReveals(root = document) {
  const els = root.querySelectorAll(".reveal:not(.is-visible)");
  if (!els.length) return;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
  }
  els.forEach((el) => revealObserver.observe(el));
}

/* --------------------------------------------------------------------------
 * Interactive Hero Constellation Particle Canvas (Cream & Gold Theme + Yugma 2.0 Motion)
 * -------------------------------------------------------------------------- */
function initHeroParticles() {
  if (prefersReducedMotion) return;
  const canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(82, Math.max(36, Math.floor(width / 18)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.48,
      vy: (Math.random() - 0.5) * 0.48,
      r: Math.random() * 2.2 + 1.0,
      hue: Math.random() > 0.45 ? "184,122,30" : "29,78,216",
    }));
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );
  document.addEventListener(
    "mouseleave",
    () => {
      pointer.active = false;
    },
    { passive: true }
  );

  function step() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      if (pointer.active) {
        const mdx = p.x - pointer.x;
        const mdy = p.y - pointer.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < 18000 && mDistSq > 1) {
          const force = (1 - mDistSq / 18000) * 0.45;
          p.x += (mdx / Math.sqrt(mDistSq)) * force;
          p.y += (mdy / Math.sqrt(mDistSq)) * force;
        }
        if (mDistSq < 26000) {
          const pAlpha = (1 - mDistSq / 26000) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(184, 122, 30, ${pAlpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.55)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 18500) {
          const alpha = (1 - distSq / 18500) * 0.22;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(184, 122, 30, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(step);
  }

  resize();
  step();
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      step();
    }
  });
}

/* --------------------------------------------------------------------------
 * Subtle 3D Motion Tilt on Interactive Cards
 * -------------------------------------------------------------------------- */
function initCardTiltMotion() {
  if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
  const selector = ".domain-card, .award-card, .pillar-card, .metric-card";
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(selector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-6px)`;
  });
  document.addEventListener(
    "pointerout",
    (e) => {
      const card = e.target.closest(selector);
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    },
    true
  );
}

/* --------------------------------------------------------------------------
 * Bootstrap
 * -------------------------------------------------------------------------- */
function init() {
  renderHeroAndAbout();
  renderGallery();
  renderDomains();
  renderHackathon();
  renderAwards();
  renderTeamFilters();
  renderTeamGroups();
  renderTimeline();
  renderFaq();
  renderContact();

  bindGalleryEvents();
  bindTeamFilters();
  bindActionsAndModals();
  initNavigation();
  initSpotlightCards();
  initHeroParticles();
  initCardTiltMotion();
  observeReveals();
}

init();
