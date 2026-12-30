/**
 * YUGMA 2027 / MEDHADRISHTI 3.0 — Extended Interactive Features
 * Countdown, Site Search, Live Events Dashboard + Preview Mode,
 * T-Shirt Size Picker, Tabbed Food Menu, 17 UN SDGs, & Team Registration.
 */

// 1. Live Countdown to July 24, 2027 09:00 IST
function initCountdown() {
  const target = new Date("2027-07-24T09:00:00+05:30").getTime();
  const dEl = document.getElementById("cdDays");
  const hEl = document.getElementById("cdHours");
  const mEl = document.getElementById("cdMins");
  const sEl = document.getElementById("cdSecs");
  if (!dEl || !hEl || !mEl || !sEl) return;

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const sec = Math.floor(diff / 1000);
    dEl.textContent = Math.floor(sec / 86400);
    hEl.textContent = String(Math.floor((sec % 86400) / 3600)).padStart(2, "0");
    mEl.textContent = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
    sEl.textContent = String(sec % 60).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

// 2. Header Site Search
function initSiteSearch() {
  const btn = document.getElementById("siteSearchBtn");
  const panel = document.getElementById("siteSearchPanel");
  const input = document.getElementById("siteSearchInput");
  const list = document.getElementById("siteSearchList");
  if (!btn || !panel || !input || !list) return;

  const INDEX = [
    ["Home & Countdown", "home countdown yugma medhadrishti 2027", "#home"],
    ["Live Events & Preview", "live events status updates feed announcements", "#live"],
    ["About & Other Hackathons", "about sih smart india iqoo hackathon", "#about"],
    ["Memories & Archive", "memories photos gallery archive yugma 1.0 2.0", "#memories"],
    ["Tracks: Cognitive Science & Object Recognition", "tracks domains cognitive science object recognition vision", "#domains"],
    ["UN SDG Themes & Rules", "themes sdg sustainable development goals categories team rules", "#themes"],
    ["Flagship AI Hackathon & Prizes", "hackathon prizes 40000 25000 15000 10000 certificates mentoring", "#hackathon"],
    ["T-Shirt & Food Menu", "tshirt shirt size food menu dinner snacks breakfast lunch veg jain", "#perks"],
    ["Register Your Team", "register registration sign up team form usn", "#register"],
    ["Team & Coordinators", "team patrons chairs organizers advisory web", "#team"],
    ["24-Hour Schedule & Timeline", "timeline schedule check-in code freeze demos", "#timeline"],
    ["FAQ & Contact", "faq questions contact email jnnce shivamogga", "#faq"],
  ];

  function renderResults() {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches = INDEX.filter((item) => {
      const hay = (item[0] + " " + item[1]).toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    list.innerHTML = "";
    if (!matches.length) {
      list.innerHTML = `<li style="padding:8px 10px;color:#52473b;font-size:0.86rem;">No match. Try "food", "prizes", "sdg", or "register".</li>`;
      return;
    }
    matches.forEach((m) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = m[2];
      a.textContent = m[0];
      a.addEventListener("click", closePanel);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function openPanel() {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    renderResults();
    input.focus();
  }
  function closePanel() {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  btn.addEventListener("click", () => (panel.hidden ? openPanel() : closePanel()));
  input.addEventListener("input", renderResults);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      list.querySelector("a")?.click();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      closePanel();
      btn.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) {
      closePanel();
    }
  });
}

// 3. Live Events & Preview Mode
function initLiveDashboard() {
  const badge = document.getElementById("liveBadge");
  const badgeText = document.getElementById("liveBadgeText");
  const nowTitle = document.getElementById("liveNowTitle");
  const nowDesc = document.getElementById("liveNowDesc");
  const progBar = document.getElementById("liveProgress");
  const progText = document.getElementById("liveProgressText");
  const upcomingEl = document.getElementById("liveUpcoming");
  const feedEl = document.getElementById("liveFeed");
  const pvCheck = document.getElementById("livePreviewCheck");
  const pvRangeWrap = document.getElementById("livePreviewRangeWrap");
  const pvSlider = document.getElementById("livePreviewSlider");
  const pvTimeText = document.getElementById("livePreviewTime");
  if (!badge || !nowTitle || !pvCheck) return;

  const tm = (s) => new Date("2027-07-" + s + ":00+05:30").getTime();
  const EVENTS = [
    ["24T09:00", "Check-in and T-shirts", "Collect your badge and T-shirt at the registration desk.", "m"],
    ["24T10:00", "Opening ceremony", "Problem statements and rules in the seminar hall.", "m"],
    ["24T11:00", "Hacking is on", "24 hours of building. Mentors are in the labs.", "m"],
    ["24T20:00", "Dinner", "Served in the cafeteria hall.", "x"],
    ["25T00:00", "Midnight snacks", "Tea, coffee and snacks at the lounge.", "x"],
    ["25T07:30", "Breakfast", "Hot breakfast to keep you going.", "x"],
    ["25T11:00", "Code freeze", "Submit your repository and demo link.", "m"],
    ["25T12:00", "Demos to judges", "Five minutes to present and three for questions.", "m"],
    ["25T14:00", "Lunch", "Celebrate with a full meal.", "x"],
    ["25T15:30", "Prize distribution", "Winners, runners-up and special awards.", "m"],
    ["25T16:30", "Event closes", "Thank you for building with us.", "m"],
  ].map((e) => ({ t: tm(e[0]), title: e[1], desc: e[2], type: e[3] }));

  const FEED = [
    ["24T09:00", "Check-in is open at the ISE Block. Collect your badge and T-shirt."],
    ["24T10:00", "Opening ceremony begins in the seminar hall. Problem statements are out."],
    ["24T11:00", "Hacking has begun. The 24-hour clock is running!"],
    ["24T13:00", "Mentors are available in all labs. Raise a hand if you need help."],
    ["24T20:00", "Dinner is served in the cafeteria hall."],
    ["25T00:00", "Midnight snacks are ready at the lounge."],
    ["25T07:30", "Good morning! Breakfast is served."],
    ["25T11:00", "Code freeze. Submit your repository and demo link now."],
    ["25T12:00", "Demos start in the seminar hall."],
    ["25T14:00", "Lunch is served."],
    ["25T15:30", "Prize distribution has started."],
    ["25T16:30", "That is a wrap. Thank you, teams!"],
  ].map((f) => ({ t: tm(f[0]), msg: f[1] }));

  const SA = EVENTS[0].t;
  const ST = EVENTS[2].t;
  const FR = EVENTS[6].t;
  const EN = EVENTS[EVENTS.length - 1].t;
  const BASE = SA - 3600000;

  let previewMode = false;
  let previewTime = BASE;

  const fmt = (t) =>
    new Date(t).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });

  const dur = (ms) => {
    let m = Math.max(0, Math.round(ms / 60000));
    const d = Math.floor(m / 1440);
    const h = Math.floor((m % 1440) / 60);
    m %= 60;
    return (d ? d + " d " : "") + (h ? h + " h " : "") + m + " min";
  };

  function render() {
    const now = previewMode ? previewTime : Date.now();
    let current = null;
    for (const ev of EVENTS) {
      if (ev.t <= now && ev.type === "m") current = ev;
    }

    if (now < SA) {
      badge.className = "live-badge is-pre";
      badgeText.textContent = "Coming soon";
      nowTitle.textContent = "Check-in opens soon";
      nowDesc.textContent = "The event starts in " + dur(SA - now) + ".";
    } else if (now >= EN) {
      badge.className = "live-badge is-end";
      badgeText.textContent = "Ended";
      nowTitle.textContent = "Thanks for joining!";
      nowDesc.textContent = "The event has finished. See you at the next edition.";
    } else {
      badge.className = "live-badge";
      badgeText.textContent = "Live now";
      nowTitle.textContent = current.title;
      nowDesc.textContent = current.desc;
    }

    const pct = Math.max(0, Math.min(1, (now - ST) / (FR - ST)));
    progBar.style.width = Math.round(pct * 100) + "%";
    progText.textContent =
      now < ST
        ? "Hacking starts " + fmt(ST) + " IST"
        : now >= FR
        ? "Hacking complete. Code freeze is done."
        : `Hacking is ${Math.round(pct * 100)}% done, ${dur(FR - now)} left`;

    const upcoming = EVENTS.filter((e) => e.t > now).slice(0, 4);
    upcomingEl.innerHTML = upcoming.length
      ? upcoming.map((e) => `<li><span>${e.title}</span><time>${fmt(e.t)}</time></li>`).join("")
      : `<li><span>Nothing else scheduled</span></li>`;

    const feedItems = FEED.filter((f) => f.t <= now).reverse();
    feedEl.innerHTML = feedItems.length
      ? feedItems.map((f) => `<li><time>${fmt(f.t)}</time>${f.msg}</li>`).join("")
      : `<li>Updates will appear here once the event begins.</li>`;
  }

  function updatePreview() {
    previewTime = BASE + Number(pvSlider.value) * 60000;
    pvTimeText.textContent = "Simulated time: " + fmt(previewTime) + " IST";
    render();
  }

  pvCheck.addEventListener("change", () => {
    previewMode = pvCheck.checked;
    pvRangeWrap.hidden = !previewMode;
    if (previewMode) updatePreview();
    else render();
  });
  pvSlider.addEventListener("input", updatePreview);

  render();
  setInterval(() => {
    if (!previewMode) render();
  }, 5000);
}

// 4. T-Shirt Picker & Tabbed Food Menu + Registration Form
function initPerksAndRegister() {
  const sizesEl = document.getElementById("shirtSizes");
  const noteEl = document.getElementById("shirtSizeNote");
  const regSizeSelect = document.getElementById("regShirt");
  const menuTabsEl = document.getElementById("foodTabs");
  const menuListEl = document.getElementById("foodMenuList");
  const regForm = document.getElementById("teamRegForm");
  const regMsg = document.getElementById("teamRegMsg");

  const SIZES = [
    ["S", "Chest 36 in"],
    ["M", "Chest 38 in"],
    ["L", "Chest 40 in"],
  ];
  let selectedSize = "M";

  if (regSizeSelect) {
    regSizeSelect.innerHTML = SIZES.map(
      (z) => `<option value="${z[0]}">${z[0]} (${z[1]})</option>`
    ).join("");
    regSizeSelect.value = selectedSize;
  }

  function renderSizes() {
    if (!sizesEl || !noteEl) return;
    sizesEl.innerHTML = "";
    SIZES.forEach((z) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.textContent = z[0];
      btn.setAttribute("aria-pressed", String(z[0] === selectedSize));
      btn.addEventListener("click", () => {
        selectedSize = z[0];
        if (regSizeSelect) regSizeSelect.value = selectedSize;
        renderSizes();
      });
      sizesEl.appendChild(btn);
    });
    const active = SIZES.find((z) => z[0] === selectedSize);
    noteEl.textContent = `Size ${selectedSize} fits ${active[1].toLowerCase()}. Unisex jersey fit.`;
  }

  if (regSizeSelect) {
    regSizeSelect.addEventListener("change", () => {
      selectedSize = regSizeSelect.value;
      renderSizes();
    });
  }
  renderSizes();

  const MENU = {
    "Dinner · Jul 24": [
      ["Veg biryani with raita", "Main", 0],
      ["Paneer butter masala with roti", "Main", 0],
      ["Chicken biryani", "Main", 1],
      ["Gulab jamun", "Dessert", 0],
    ],
    "Midnight snacks": [
      ["Tea and filter coffee", "Hot drinks", 0],
      ["Veg sandwiches", "Snack", 0],
      ["Egg puffs", "Snack", 1],
      ["Fruit and energy drinks", "Refresh", 0],
    ],
    "Breakfast · Jul 25": [
      ["Idli, vada and sambar", "South Indian", 0],
      ["Poha and upma", "Light", 0],
      ["Boiled eggs and omelette", "Protein", 1],
      ["Banana and milk", "Fresh", 0],
    ],
    "Lunch · Jul 25": [
      ["Full meals with rice, sambar and curries", "Thali", 0],
      ["Chicken curry meals", "Thali", 1],
      ["Curd rice and pickle", "Light", 0],
      ["Payasam", "Dessert", 0],
    ],
  };

  const tabs = Object.keys(MENU);
  let currentTab = tabs[0];

  function renderMenu() {
    if (!menuTabsEl || !menuListEl) return;
    menuTabsEl.innerHTML = "";
    tabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-btn";
      btn.textContent = tab;
      btn.setAttribute("aria-pressed", String(tab === currentTab));
      btn.addEventListener("click", () => {
        currentTab = tab;
        renderMenu();
      });
      menuTabsEl.appendChild(btn);
    });

    menuListEl.innerHTML = MENU[currentTab]
      .map(
        (item) => `
          <li>
            <div><b>${item[0]}</b><small>${item[1]}</small></div>
            <span class="diet-dot ${item[2] ? "is-nonveg" : ""}" title="${item[2] ? "Non-vegetarian" : "Vegetarian"}"></span>
          </li>
        `
      )
      .join("");
  }
  renderMenu();

  if (regForm && regMsg) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const tn = document.getElementById("regTeam").value.trim();
      const ln = document.getElementById("regLeader").value.trim();
      const em = document.getElementById("regEmail").value.trim();
      const us = document.getElementById("regUsn").value.trim();
      const fd = document.getElementById("regFood").value;
      if (!tn || !ln || !us || em.indexOf("@") < 1) {
        regMsg.style.color = "#fca5a5";
        regMsg.textContent = "Fill in every field and enter a valid email address.";
        return;
      }
      regMsg.style.color = "#86efac";
      regMsg.textContent = `You’re in, ${tn}! We’ll email ${em} with your check-in details. T-shirt size ${selectedSize}, ${fd.toLowerCase()} meals.`;
    });
  }
}

// 5. Render 17 UN Sustainable Development Goals (SDGs)
function initSdgs() {
  const container = document.getElementById("sdgGrid");
  if (!container) return;

  const SDGS = [
    ["No Poverty", "#E5243B", '<circle cx="10" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="20" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="30" cy="12" r="2.8" fill="currentColor" stroke="none"/><circle cx="40" cy="12" r="2.8" fill="currentColor" stroke="none"/><path d="M6 18h8v10h-2v9H8v-9H6zM16 18h8v10h-2v9h-4v-9h-2zM26 18h8v10h-2v9h-4v-9h-2zM36 18h8v10h-2v9h-4v-9h-2z" fill="currentColor" stroke="none"/>'],
    ["Zero Hunger", "#DDA63A", '<path d="M7 26h34c0 9-7 14-17 14S7 35 7 26z" fill="currentColor" stroke="none"/><path d="M16 20c-3-4 3-5 0-10M24 20c-3-4 3-5 0-10M32 20c-3-4 3-5 0-10"/>'],
    ["Good Health and Well-being", "#4C9F38", '<path d="M3 28h9l4-9 6 17 5-12 3 4h4"/><path d="M38 24l-7-7a4 4 0 015.6-5.6l1.4 1.4 1.4-1.4A4 4 0 0145 17z" fill="currentColor" stroke="none"/>'],
    ["Quality Education", "#C5192D", '<path d="M24 14c-4-3-11-4-17-2v25c6-2 13-1 17 2 4-3 11-4 17-2V12c-6-2-13-1-17 2zM24 14v25"/><path d="M11 18c3-1 6-1 9 0M11 24c3-1 6-1 9 0M28 18c3-1 6-1 9 0M28 24c3-1 6-1 9 0"/>'],
    ["Gender Equality", "#FF3A21", '<circle cx="24" cy="17" r="9"/><path d="M24 26v15M17 34h14M19 14h10M19 20h10"/>'],
    ["Clean Water and Sanitation", "#26BDE2", '<path d="M9 9h30l-4 26a4 4 0 01-4 4H17a4 4 0 01-4-4z"/><path d="M24 16c-5 6-6 8-6 11a6 6 0 0012 0c0-3-1-5-6-11z" fill="currentColor" stroke="none"/>'],
    ["Affordable and Clean Energy", "#FCC30B", '<circle cx="24" cy="24" r="8" fill="currentColor" stroke="none"/><path d="M24 5v7M24 36v7M5 24h7M36 24h7M10.5 10.5l5 5M32.5 32.5l5 5M10.5 37.5l5-5M32.5 15.5l5-5"/>', "#2a1f00"],
    ["Decent Work and Economic Growth", "#A21942", '<path d="M8 41V30M18 41V24M28 41V18M38 41V12" stroke-width="4.5"/><path d="M7 20l10-7 8 4 13-10M31 7h8v8"/>'],
    ["Industry, Innovation and Infrastructure", "#FD6925", '<path d="M24 5l10 5.5v11L24 27 14 21.5v-11zM14 10.5L24 16l10-5.5M24 16v11"/><path d="M9 30l8 4.5v9L9 39zM39 30l-8 4.5v9l8-4.5zM17 34.5l7 3.5 7-3.5"/>'],
    ["Reduced Inequalities", "#DD1367", '<path d="M24 4l8 9H16zM24 44l-8-9h16zM4 24l9-8v16zM44 24l-9-8v16z" fill="currentColor" stroke="none"/><path d="M18 20h12M18 28h12" stroke-width="3"/>'],
    ["Sustainable Cities and Communities", "#FD9D24", '<path d="M6 42V19h10v23M16 42V8h13v34M29 42V23h11v19M3 42h42M21 14h3M21 20h3M21 26h3M21 32h3M10 25h2M10 31h2M34 29h2M34 35h2"/>'],
    ["Responsible Consumption and Production", "#BF8B2E", '<path d="M24 24c-5-8-9-9-13-9a9 9 0 100 18c4 0 8-1 13-9zm0 0c5 8 9 9 13 9a9 9 0 100-18c-4 0-8 1-13 9z" stroke-width="3.6"/>'],
    ["Climate Action", "#3F7E44", '<path d="M3 24c6-10 14-15 21-15s15 5 21 15c-6 10-14 15-21 15S9 34 3 24z"/><circle cx="24" cy="24" r="8"/><circle cx="24" cy="24" r="3.4" fill="currentColor" stroke="none"/>'],
    ["Life Below Water", "#0A97D9", '<path d="M6 11c3-3 6 3 9 0s6 3 9 0 6 3 9 0 6 3 9 0"/><path d="M9 30c6-9 17-9 23 0-6 9-17 9-23 0zM32 30l8-7v14z"/><circle cx="16" cy="29" r="1.6" fill="currentColor" stroke="none"/><path d="M6 43c3-3 6 3 9 0s6 3 9 0 6 3 9 0 6 3 9 0"/>'],
    ["Life on Land", "#56C02B", '<path d="M24 41V27M14 27c-7 0-7-9 0-10 0-9 20-9 20 0 7 1 7 10 0 10zM24 22l-4-4M24 24l5-5M8 41h32"/>'],
    ["Peace, Justice and Strong Institutions", "#00689D", '<path d="M7 29c8 3 15-1 19-10 2 8 9 6 15 3-2 9-9 15-19 15-6 0-11-3-15-8zM36 21l6-2"/><path d="M8 42c8-3 16-3 24 0"/>'],
    ["Partnerships for the Goals", "#19486A", '<circle cx="24" cy="11" r="6"/><circle cx="35.5" cy="19.5" r="6"/><circle cx="31" cy="33" r="6"/><circle cx="17" cy="33" r="6"/><circle cx="12.5" cy="19.5" r="6"/>'],
  ];

  const tiles = SDGS.map(
    (s, i) => `
      <div class="sdg-tile" style="background:${s[1]};color:${s[3] || "#fff"}">
        <div class="sdg-tile__head"><b>${i + 1}</b><span>${s[0]}</span></div>
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s[2]}</svg>
      </div>
    `
  ).join("");

  const stops = SDGS.map(
    (s, i) => `${s[1]} ${((i * 100) / 17).toFixed(2)}% ${(((i + 1) * 100) / 17).toFixed(2)}%`
  ).join(",");

  container.innerHTML = tiles + `<div class="sdg-wheel" aria-hidden="true" style="background:conic-gradient(${stops})"></div>`;
}

initCountdown();
initSiteSearch();
initLiveDashboard();
initPerksAndRegister();
initSdgs();
