/**
 * Unified rAF Scroll & Spring Physics Engine
 * Faithfully brings together:
 *  - SMA Arunika: Songket spring physics (k=130, d=17), Sticky Hero portal zoom,
 *    Surat Kepsek scroll tilt (-8.5° -> -0.8°), Opposite marquee (--pita),
 *    Damped pendulum lanyard swing, Denah Kampus walking student (getPointAtLength)
 *  - gapura® Bali: Continuous [data-ink] word interpolation, Scroll-scrubbed .tirai curtains,
 *    Hide-on-scroll header
 *  - Mirador: Smooth photo parallax ([data-parallax])
 */
import { KAMPUS_STOPS } from "../data/smekta.js?v=8";

export function initScrollMotions() {
  document.documentElement.classList.add("js-ready");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Header Hide-on-Scroll + Elevation
  const header = document.querySelector(".site-header");
  let lastY = window.scrollY;
  let scrollVel = 0;

  // 2. Renda Songket v2 Real Damped Spring (k=130, d=17 — FigCraft node/2974!)
  const songketSvg = document.querySelector(".songket-svg");
  const skKnots = songketSvg?.querySelector(".sk-knots");
  const skTeal = songketSvg?.querySelector(".sk-teal");
  const skMaroon = songketSvg?.querySelector(".sk-maroon");
  const skObs = songketSvg?.querySelector(".sk-obsidian");
  const skStitchGold = songketSvg?.querySelector(".sk-stitch-gold");
  const skStitchCream = songketSvg?.querySelector(".sk-stitch-cream");
  const skSeedsGold = songketSvg?.querySelector(".sk-seeds-gold");
  const skSeedsCream = songketSvg?.querySelector(".sk-seeds-cream");
  const skBeads = songketSvg?.querySelector(".sk-beads");
  const skBeadsGold = songketSvg?.querySelector(".sk-beads-gold");
  const skPtr = songketSvg?.querySelector(".sk-ptr");
  const navLinks = [...document.querySelectorAll(".site-nav .nav-link, .header-end .tombol")];
  const activeNav = document.querySelector('.site-nav .nav-link[aria-current="page"]') || navLinks[0];
  let hoveredNav = null;

  const makeSpring = (x, k, d) => ({
    x, v: 0, target: x,
    step(dt) {
      this.v += ((this.target - this.x) * k - this.v * d) * dt;
      this.x += this.v * dt;
      if (Math.abs(this.v) > 0.04 || Math.abs(this.target - this.x) > 0.04) return true;
      this.x = this.target;
      this.v = 0;
      return false;
    },
  });

  const ptrSpring = makeSpring(window.innerWidth * 0.5, 130, 17);
  const swaySpring = makeSpring(0, 90, 12);

  const getNavCenterX = (el) => {
    if (!el || !songketSvg || el.offsetParent === null) return (songketSvg?.clientWidth || window.innerWidth) * 0.5;
    const r = el.getBoundingClientRect();
    const sr = songketSvg.getBoundingClientRect();
    return r.left + r.width / 2 - sr.left;
  };

  if (activeNav) ptrSpring.x = ptrSpring.target = getNavCenterX(activeNav);
  navLinks.forEach((lk) => {
    lk.addEventListener("pointerenter", () => { hoveredNav = lk; kickLoop(); });
    lk.addEventListener("pointerleave", () => { hoveredNav = null; kickLoop(); });
    lk.addEventListener("focus", () => { hoveredNav = lk; kickLoop(); });
    lk.addEventListener("blur", () => { hoveredNav = null; kickLoop(); });
  });

  const drawSongket = () => {
    if (!songketSvg || !skTeal) return;
    const w = songketSvg.clientWidth || 1200;
    const step = 36;
    const n = Math.ceil(w / step);
    const ptr = ptrSpring.x;
    const sway = Math.max(-14, Math.min(14, swaySpring.x));

    let dKnots = "";
    let dTeal = "";
    let dMaroon = "";
    let dObs = "";
    let dStGold = "";
    let dStCream = "";
    let dSdGold = "";
    let dSdCream = "";
    let dBead = "";
    let dBeadGold = "";

    const pattern = [12, 18, 11, 17, 14, 19, 11, 16];

    for (let i = 0; i < n; i++) {
      const x0 = i * step;
      const cx = x0 + step * 0.5;
      const x1 = x0 + step;
      // Hem diamond embroidery knot every tooth
      dKnots += `M${cx.toFixed(1)} 1.1 L${(cx + 2.8).toFixed(1)} 2.8 L${cx.toFixed(1)} 4.5 L${(cx - 2.8).toFixed(1)} 2.8 Z `;

      const dist = Math.abs(cx - ptr);
      const lift = Math.max(0, 1 - dist / 95);
      const h = pattern[i % pattern.length] + lift * 9;
      const tipY = 5 + h;
      const tipX = cx + sway * (0.28 + lift * 0.72);
      const tri = `M${x0.toFixed(1)} 5 L${x1.toFixed(1)} 5 L${tipX.toFixed(1)} ${tipY.toFixed(1)} Z `;
      const st = `M${(x0 + 7).toFixed(1)} 5 L${(cx + sway * 0.16).toFixed(1)} ${(tipY - 5.5).toFixed(1)} L${(x1 - 7).toFixed(1)} 5 `;
      const sdY = 5 + h * 0.34;
      const sd = `M${cx.toFixed(1)} ${(sdY - 2.1).toFixed(1)} L${(cx + 2.1).toFixed(1)} ${sdY.toFixed(1)} L${cx.toFixed(1)} ${(sdY + 2.1).toFixed(1)} L${(cx - 2.1).toFixed(1)} ${sdY.toFixed(1)} Z `;
      const beadY = tipY + 1.2;
      const bead = `M${tipX.toFixed(1)} ${beadY.toFixed(1)} L${(tipX + 2.2).toFixed(1)} ${(beadY + 2.6).toFixed(1)} L${tipX.toFixed(1)} ${(beadY + 5.2).toFixed(1)} L${(tipX - 2.2).toFixed(1)} ${(beadY + 2.6).toFixed(1)} Z `;

      if (i % 3 === 0) {
        dMaroon += tri;
        dStGold += st;
        dSdGold += sd;
        dBeadGold += bead;
      } else if (i % 3 === 1) {
        dTeal += tri;
        dStCream += st;
        dSdCream += sd;
        dBead += bead;
      } else {
        dObs += tri;
        dStGold += st;
        dSdGold += sd;
        dBead += bead;
      }
    }

    if (skKnots) skKnots.setAttribute("d", dKnots);
    skTeal.setAttribute("d", dTeal);
    if (skMaroon) skMaroon.setAttribute("d", dMaroon);
    if (skObs) skObs.setAttribute("d", dObs);
    if (skStitchGold) skStitchGold.setAttribute("d", dStGold);
    if (skStitchCream) skStitchCream.setAttribute("d", dStCream);
    if (skSeedsGold) skSeedsGold.setAttribute("d", dSdGold);
    if (skSeedsCream) skSeedsCream.setAttribute("d", dSdCream);
    if (skBeads) skBeads.setAttribute("d", dBead);
    if (skBeadsGold) skBeadsGold.setAttribute("d", dBeadGold);
    if (skPtr) {
      const tilt = (-sway * 1.15).toFixed(2);
      skPtr.setAttribute("transform", `translate(${ptr.toFixed(1)}, 0) rotate(${tilt})`);
    }
  };

  // 3. Split H2 Rise Per Word
  for (const el of document.querySelectorAll("[data-split]")) {
    if (el.dataset.splitDone) continue;
    el.dataset.splitDone = "1";
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words
      .map((w, i) => `<span class="kt-wrap"><span class="kt" style="--i:${i}">${escapeHtml(w)}</span></span>`)
      .join(" ");
    el.setAttribute("data-reveal", "");
  }

  // 4. Ink Reveal Words (continuous opacity)
  const inkBlocks = [...document.querySelectorAll("[data-ink]")];
  for (const el of inkBlocks) {
    if (el.dataset.inkDone) continue;
    el.dataset.inkDone = "1";
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="iw">${escapeHtml(w)}</span>`).join(" ");
  }

  // 5. Mark janji-check stagger indexes
  document.querySelectorAll(".janji-list").forEach((list) => {
    list.querySelectorAll(".janji-check").forEach((ck, i) => ck.style.setProperty("--i", i));
  });

  // 6. Scroll-Scrubbed Nodes
  const heroTrack = document.querySelector(".hero-scroll-track");
  const heroSticky = document.querySelector(".hero-sticky");
  const heroFacade = document.querySelector("#hero-facade-layer");
  const heroPortalSlot = document.querySelector("#hero-portal-slot");
  const heroMasuk = document.querySelector("#hero-masuk");
  const suratList = [...document.querySelectorAll(".surat-kepsek")];
  const tiraiFigs = [...document.querySelectorAll(".momen-fig")];
  const pitaWraps = [...document.querySelectorAll(".pita-wrap")];
  const lanyards = [...document.querySelectorAll(".lanyard-pendulum, .lanyard-card")];
  const parallaxImgs = [...document.querySelectorAll("[data-parallax]")];
  const batikSections = [...document.querySelectorAll(".has-batik")];
  const ekskulSec = document.querySelector("#ekskul-home");
  const karcisCards = [...document.querySelectorAll(".karcis")];
  const nightStrip = document.querySelector(".night-strip");

  // Exact cubic-bezier(0.6, 0, 0.9, 0.6) evaluator (SMA Arunika .masuk portal curve!)
  const easeArunikaMasuk = (t) => {
    const x = Math.max(0, Math.min(1, t));
    // Newton solve for Bx(u) = x where P1=(0.6,0), P2=(0.9,0.6)
    let u = x;
    for (let i = 0; i < 6; i++) {
      const omt = 1 - u;
      const bx = 3 * omt * omt * u * 0.6 + 3 * omt * u * u * 0.9 + u * u * u - x;
      const dbx = 3 * omt * omt * 0.6 + 6 * omt * u * 0.3 + 3 * u * u * 0.1;
      if (Math.abs(dbx) < 1e-5) break;
      u = Math.max(0, Math.min(1, u - bx / dbx));
    }
    const omt = 1 - u;
    return 3 * omt * u * u * 0.6 + u * u * u;
  };

  // Measure center arch frame relative to .hero-sticky at scale=1 for sub-pixel clip-path alignment!
  let portalBase = null;
  const measurePortal = () => {
    if (!heroSticky || !heroPortalSlot || !heroFacade || window.innerWidth <= 900) {
      portalBase = null;
      return;
    }
    const prevT = heroFacade.style.transform;
    heroFacade.style.transform = "scale(1)";
    const sr = heroSticky.getBoundingClientRect();
    const pr = heroPortalSlot.getBoundingClientRect();
    heroFacade.style.transform = prevT;
    const pad = 5; // aligns cleanly inside the gold frame border!
    portalBase = {
      top: Math.max(0, pr.top - sr.top + pad),
      right: Math.max(0, sr.right - pr.right + pad),
      bottom: Math.max(0, sr.bottom - pr.bottom),
      left: Math.max(0, pr.left - sr.left + pad),
      rad: Math.max(60, (pr.width - pad * 2) * 0.5),
    };
  };
  measurePortal();

  // Tag fan-deal indexes on ekskul cards cleanly
  document.querySelectorAll(".ekskul-grid .flip-card").forEach((c, idx) => {
    c.style.setProperty("--fan-i", String(idx % 4));
  });

  // 7. Denah Kampus v3.4 — DUAL WALKERS (Opsi A + Opsi B) + 10 Scroll-Linked Stops!
  const denahRunway = document.querySelector("#denah-runway");
  const denahPath = document.querySelector("#denah-rute");
  const pejalan = document.querySelector("#pejalan");
  const denahRooms = [...document.querySelectorAll("[data-room]")];
  const kampusDots = [...document.querySelectorAll("[data-jump-stop]")];
  const kampusBadge = document.querySelector("#kampus-badge");
  const kampusTitle = document.querySelector("#kampus-title");
  const kampusDesc = document.querySelector("#kampus-desc");
  const kampusFrame = document.querySelector("#kampus-photo-frame");
  const kampusCard = document.querySelector("#kampus-showcase-card");
  let kampusStopsData = KAMPUS_STOPS || [];
  let activeStopIdx = -1;
  let pathLen = 0;
  let stopLengths = [];
  let lastPx = 223;
  let facing = 1;

  const kantinSvgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 360" role="img" aria-label="Ilustrasi sementara Kantin Sekolah SMKN 1 Tanjunganom">
    <rect width="540" height="360" fill="#f2e5dd"/>
    <rect x="0" y="254" width="540" height="106" fill="#efe5df"/>
    <rect x="64" y="132" width="412" height="176" fill="#faf7f0" stroke="#1a1416" stroke-width="3"/>
    <rect x="196" y="150" width="148" height="44" rx="5" fill="#1a1416"/>
    <line x1="214" y1="164" x2="326" y2="164" stroke="#f7c00b" stroke-width="3" stroke-linecap="round"/>
    <line x1="224" y1="178" x2="294" y2="178" stroke="#faf7f0" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
    <circle cx="316" cy="178" r="3" fill="#b81f2d"/>
    <line x1="138" y1="132" x2="138" y2="162" stroke="#1a1416" stroke-width="2.2"/>
    <path d="M122,174 A16,12 0 0 1 154,174 Z" fill="#f7c00b" stroke="#1a1416" stroke-width="2"/>
    <line x1="402" y1="132" x2="402" y2="162" stroke="#1a1416" stroke-width="2.2"/>
    <path d="M386,174 A16,12 0 0 1 418,174 Z" fill="#f7c00b" stroke="#1a1416" stroke-width="2"/>
    ${Array.from({ length: 9 }, (_, si) => {
      const sx = 46 + si * 50;
      const col = si % 2 === 0 ? "#8e0716" : "#faf7f0";
      return `<rect x="${sx}" y="94" width="50" height="36" fill="${col}"/><path d="M${sx},130 A25,13 0 0 0 ${sx + 50},130 Z" fill="${col}" stroke="#1a1416" stroke-width="2.5"/>`;
    }).join("")}
    <rect x="44" y="92" width="452" height="38" fill="none" stroke="#1a1416" stroke-width="3"/>
    <rect x="64" y="232" width="412" height="18" rx="3" fill="#d4c6ac" stroke="#1a1416" stroke-width="2.6"/>
    <rect x="74" y="250" width="392" height="58" fill="#8e0716" stroke="#1a1416" stroke-width="2.8"/>
    <rect x="92" y="264" width="356" height="30" rx="4" fill="#6e0c18"/>
    <path d="M180,224 H238 A29,22 0 0 1 180,224 Z" fill="#f7c00b" stroke="#1a1416" stroke-width="2.4"/>
    <path d="M198,215 Q194,205 200,198 M210,215 Q206,205 212,198 M222,215 Q218,205 224,198" fill="none" stroke="#8e0716" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="318" y="206" width="24" height="26" rx="3" fill="#faf7f0" stroke="#1a1416" stroke-width="2.2"/>
    <rect x="314" y="201" width="32" height="6" rx="2" fill="#b81f2d" stroke="#1a1416" stroke-width="1.8"/>
    <line x1="330" y1="186" x2="335" y2="201" stroke="#f7c00b" stroke-width="3" stroke-linecap="round"/>
    <rect x="266" y="218" width="34" height="14" rx="4" fill="#1a1416"/>
    <rect x="272" y="213" width="22" height="6" rx="2" fill="#d4c6ac" stroke="#1a1416" stroke-width="1.6"/>
    <rect x="136" y="302" width="44" height="10" rx="4" fill="#f7c00b" stroke="#1a1416" stroke-width="2.2"/>
    <line x1="146" y1="312" x2="142" y2="334" stroke="#1a1416" stroke-width="3"/>
    <line x1="170" y1="312" x2="174" y2="334" stroke="#1a1416" stroke-width="3"/>
    <rect x="360" y="302" width="44" height="10" rx="4" fill="#f7c00b" stroke="#1a1416" stroke-width="2.2"/>
    <line x1="370" y1="312" x2="366" y2="334" stroke="#1a1416" stroke-width="3"/>
    <line x1="394" y1="312" x2="398" y2="334" stroke="#1a1416" stroke-width="3"/>
    <rect x="0" y="332" width="540" height="28" fill="#1a1416"/>
    <rect x="160" y="18" width="220" height="24" rx="12" fill="#1a1416"/>
    <text x="270" y="34" text-anchor="middle" font-family="Gabarito,Segoe UI,sans-serif" font-size="11" font-weight="700" fill="#f7c00b">Ilustrasi Sementara · Bisa Ganti Foto Asli</text>
  </svg>`;

  // Exact arc-length stops along M223 582 V520 V424 H158 V353 V213 V144 H230 H302 V284 V395 V424 H230 H158 V240 H230 (total = 1327px!)
  const EXACT_STOP_LENS = [62, 223, 294, 434, 575, 647, 787, 898, 999, 1327];
  if (denahPath && typeof denahPath.getTotalLength === "function") {
    pathLen = denahPath.getTotalLength();
    lastPx = denahPath.getPointAtLength(0).x;
    stopLengths = kampusStopsData.map((_, i) =>
      Math.min(pathLen, ((EXACT_STOP_LENS[i] ?? 0) / 1327) * pathLen)
    );
  }

  const applyStop = (idx, animate = true) => {
    if (!kampusStopsData.length) return;
    const clamped = Math.max(0, Math.min(kampusStopsData.length - 1, idx));
    if (clamped === activeStopIdx) return;
    activeStopIdx = clamped;
    const st = kampusStopsData[clamped];

    denahRooms.forEach((rm) => rm.classList.toggle("is-active", rm.dataset.room === st.id));
    kampusDots.forEach((d, i) => d.classList.toggle("is-active", i === clamped));
    if (kampusBadge) kampusBadge.textContent = `${st.nomor} · ${st.zona.toUpperCase()}`;
    if (kampusTitle) kampusTitle.textContent = st.judul;
    if (kampusDesc) kampusDesc.textContent = st.teks;
    if (kampusFrame) {
      kampusFrame.innerHTML = st.foto === "__KANTIN__"
        ? kantinSvgMarkup
        : `<img src="${st.foto}" alt="${escapeHtml(st.alt)}" loading="lazy">`;
    }
    if (animate && kampusCard && !reduce) {
      kampusCard.classList.remove("kampus-card-anim");
      void kampusCard.offsetWidth;
      kampusCard.classList.add("kampus-card-anim");
    }
    if (pejalan && pathLen > 0) {
      const pt = denahPath.getPointAtLength(stopLengths[clamped]);
      pejalan.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px)`;
    }
  };

  // Click any room on SVG map or quick pill to jump smoothly!
  const jumpToStopId = (id) => {
    const idx = kampusStopsData.findIndex((s) => s.id === id);
    if (idx < 0) return;
    if (window.innerWidth > 960 && denahRunway && pathLen > 0) {
      const hh = header?.offsetHeight || 74;
      const rTop = denahRunway.getBoundingClientRect().top + window.scrollY - hh;
      const span = Math.max(1, denahRunway.offsetHeight - (window.innerHeight - hh));
      const frac = stopLengths[idx] / pathLen;
      window.scrollTo({ top: rTop + frac * span + 2, behavior: "smooth" });
    }
    applyStop(idx, true);
  };

  denahRooms.forEach((rm) => {
    rm.setAttribute("role", "button");
    rm.setAttribute("tabindex", "0");
    rm.addEventListener("click", () => jumpToStopId(rm.dataset.room));
    rm.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        jumpToStopId(rm.dataset.room);
      }
    });
  });
  kampusDots.forEach((btn) => {
    btn.addEventListener("click", () => jumpToStopId(btn.dataset.jumpStop));
  });

  // Set initial stop to 01 / 10 (DKV & BCF — walkers stand right at (223, 520) beside DKV door!)
  if (kampusStopsData.length) {
    applyStop(0, false);
    if (denahPath && pejalan && pathLen > 0) {
      const pt0 = denahPath.getPointAtLength(stopLengths[0]);
      pejalan.style.transform = `translate(${pt0.x.toFixed(1)}px, ${pt0.y.toFixed(1)}px)`;
    }
  }

  const updateScrollScenes = () => {
    const vh = window.innerHeight;
    const y = window.scrollY;
    scrollVel = y - lastY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 20);
      // Keep header & Renda Songket v2 lace visible on desktop (like SMA Arunika!) so spring sway shines
      if (window.innerWidth <= 1080) {
        if (y > 220 && scrollVel > 7) header.classList.add("is-hidden");
        else if (scrollVel < -6 || y < 140) header.classList.remove("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
    }
    swaySpring.target = Math.max(-14, Math.min(14, scrollVel * 0.65));
    lastY = y;

    if (reduce) return;

    // A. Sticky Hero Full-Viewport Portal Expansion (EXACT SMA Arunika .masuk!)
    if (heroTrack) {
      const r = heroTrack.getBoundingClientRect();
      const scrollable = Math.max(1, heroTrack.offsetHeight - vh);
      const hp = Math.max(0, Math.min(1, -r.top / scrollable));
      const clamp01 = (v) => Math.max(0, Math.min(1, v));

      const mCopy  = clamp01((hp - 0.04) / 0.42);   // contain 4% -> 46%
      const mMaju  = clamp01(hp / 0.72);            // contain 0% -> 72%
      const mMasuk = easeArunikaMasuk(clamp01(hp / 0.78)); // ease-in dramatic expansion!
      const mScrim = clamp01((hp - 0.52) / 0.26);   // contain 52% -> 78%
      const mFakta = clamp01((hp - 0.58) / 0.28);   // contain 58% -> 86%

      heroTrack.style.setProperty("--hp", hp.toFixed(4));
      heroTrack.style.setProperty("--m-copy", mCopy.toFixed(4));
      heroTrack.style.setProperty("--m-maju", mMaju.toFixed(4));
      heroTrack.style.setProperty("--m-img", mMasuk.toFixed(4));
      heroTrack.style.setProperty("--m-scrim", mScrim.toFixed(4));
      heroTrack.style.setProperty("--m-fakta", mFakta.toFixed(4));

      if (heroMasuk && portalBase) {
        const k = 1 - mMasuk;
        heroMasuk.style.setProperty("--m-t", `${(portalBase.top * k).toFixed(1)}px`);
        heroMasuk.style.setProperty("--m-r", `${(portalBase.right * k).toFixed(1)}px`);
        heroMasuk.style.setProperty("--m-b", `${(portalBase.bottom * k).toFixed(1)}px`);
        heroMasuk.style.setProperty("--m-l", `${(portalBase.left * k).toFixed(1)}px`);
        heroMasuk.style.setProperty("--m-rad", `${(portalBase.rad * k).toFixed(1)}px`);
      }
    }

    // A2. Parallax Batik Fabrics (Arunika geser-kain!)
    for (const bs of batikSections) {
      const r = bs.getBoundingClientRect();
      const bp = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      bs.style.setProperty("--bp", bp.toFixed(3));
    }

    // B. Continuous Ink Reveal (reaches crisp 1.0 well before section leaves)
    for (const el of inkBlocks) {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.9 - r.top) / Math.max(180, r.height + vh * 0.16)));
      const ws = el.querySelectorAll(".iw");
      ws.forEach((w, i) => {
        const start = (i / Math.max(1, ws.length)) * 0.72;
        const o = Math.max(0.2, Math.min(1, (p - start) / 0.18));
        w.style.setProperty("--iw-o", o.toFixed(3));
      });
    }

    // C. Ruled Letter Tilted Slide (-8.5° -> -0.8°) + delayed Kepsek photo pin-in (jepit!)
    for (const s of suratList) {
      const r = s.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.72)));
      const jp = Math.max(0, Math.min(1, (vh - r.top - vh * 0.14) / (vh * 0.55)));
      s.style.setProperty("--sp", p.toFixed(3));
      s.style.setProperty("--jp", jp.toFixed(3));
    }

    // D. Kain Tirai Curtains Parting smoothly with scroll
    for (const mf of tiraiFigs) {
      const r = mf.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.92 - r.top) / (vh * 0.56)));
      mf.style.setProperty("--tp", p.toFixed(3));
    }

    // E. Opposite Double Marquee (--pita)
    for (const pw of pitaWraps) {
      const r = pw.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
      pw.style.setProperty("--pita", p.toFixed(4));
    }

    // E2. Ekskul v2 Scroll Choreography (gores, tempelkan, tumbul & bagikan per-row card fan!)
    const ekRoot = document.querySelector("[data-ek-root]");
    if (ekRoot) {
      const er = ekRoot.getBoundingClientRect();
      if (er.top < vh * 0.92) ekRoot.classList.add("is-in");
      const tapeEl = ekRoot.querySelector(".ek-tape");
      if (tapeEl) {
        const hr = ekRoot.querySelector(".ek-head")?.getBoundingClientRect() || er;
        const gp = Math.max(0, Math.min(1, (vh * 0.88 - hr.top) / (vh * 0.34)));
        ekRoot.style.setProperty("--gp", gp.toFixed(3));
      }
      const ekGrid = ekRoot.querySelector("#ek-cards-grid");
      if (ekGrid) {
        const cards = ekGrid.querySelectorAll(".ek-card-slot");
        const rRows = [0, 1, 2];
        const rowProgress = {};
        rRows.forEach((ri) => {
          const sample = ekGrid.querySelector(`.ek-card-slot[style*="--row:${ri}"]`);
          if (sample) {
            const sr = sample.getBoundingClientRect();
            rowProgress[ri] = Math.max(0, Math.min(1, (vh * 0.96 - sr.top) / (vh * 0.44)));
          } else {
            rowProgress[ri] = 1;
          }
        });
        cards.forEach((c) => {
          const row = Number(c.style.getPropertyValue("--row") || 0);
          c.style.setProperty("--ep", (rowProgress[row] ?? 1).toFixed(3));
        });
      }
    }
    if (ekskulSec) {
      const grid = ekskulSec.querySelector(".ekskul-grid");
      if (grid) {
        const r = grid.getBoundingClientRect();
        const ep = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.55)));
        grid.style.setProperty("--ep", ep.toFixed(3));
        grid.querySelectorAll(".flip-card").forEach((c, idx) => {
          c.style.setProperty("--fan-i", String(idx % 4));
        });
      }
    }

    // E3. Karcis Ticket Stand-Up (Arunika tegak!)
    for (const kc of karcisCards) {
      const r = kc.getBoundingClientRect();
      const kp = Math.max(0, Math.min(1, (vh * 0.98 - r.top) / (vh * 0.58)));
      kc.style.setProperty("--kp", kp.toFixed(3));
    }

    // F. Damped Pendulum Lanyard Swing (15° -> -9° -> 5° -> 0°)
    for (let i = 0; i < lanyards.length; i++) {
      const c = lanyards[i];
      const r = c.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.82)));
      const amp = (1 - p) * 14;
      const swing = Math.sin(p * Math.PI * 3 + i * 0.9) * amp;
      c.style.setProperty("--swing", swing.toFixed(2));
    }

    // G. Mirador Photo Parallax
    for (const img of parallaxImgs) {
      const a = parseFloat(img.dataset.parallax) || 10;
      const r = img.parentElement.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      img.style.transform = `scale(1.12) translateY(${(p * a).toFixed(2)}%)`;
    }

    // H. Denah Kampus v3.4 — DUAL WALKERS (Opsi A + B) + 10 scroll-synced rooms!
    if (denahRunway && denahPath && pejalan && pathLen > 0 && window.innerWidth > 960) {
      const hh = header?.offsetHeight || 74;
      const r = denahRunway.getBoundingClientRect();
      const span = Math.max(400, denahRunway.offsetHeight - (vh - hh));
      const p = Math.max(0, Math.min(1, (hh - r.top) / span));
      const pt = denahPath.getPointAtLength(p * pathLen);
      if (Math.abs(pt.x - lastPx) > 0.35) facing = pt.x >= lastPx ? 1 : -1;
      lastPx = pt.x;
      pejalan.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px)`;
      pejalan.style.setProperty("--f", (p * Math.PI * 18).toFixed(2));
      pejalan.style.setProperty("--arah", String(facing));

      if (kampusStopsData.length) {
        const curLen = p * pathLen;
        let stopIdx = 0;
        let bestD = Infinity;
        for (let i = 0; i < stopLengths.length; i++) {
          const d = Math.abs(curLen - stopLengths[i]);
          if (d < bestD) { bestD = d; stopIdx = i; }
        }
        if (r.top < vh * 0.65 && r.bottom > vh * 0.25) applyStop(stopIdx, true);
      }
    }

    // I. Closing Night Arched Window Shutters sequentially close near footer (Arunika!)
    if (nightStrip) {
      const r = nightStrip.getBoundingClientRect();
      const np = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.85)));
      nightStrip.style.setProperty("--np", np.toFixed(3));
    }
  };

  // Unified rAF loop for spring physics (auto-sleeps when settled!)
  let rafId = 0;
  let lastT = performance.now();
  const loop = (now) => {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;
    ptrSpring.target = getNavCenterX(hoveredNav || activeNav);
    const a = ptrSpring.step(dt);
    const b = swaySpring.step(dt);
    drawSongket();
    if (a || b) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  };
  const kickLoop = () => {
    if (!rafId) {
      lastT = performance.now();
      rafId = requestAnimationFrame(loop);
    }
  };

  let scrollRaf = 0;
  const onScroll = () => {
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateScrollScenes();
        kickLoop();
      });
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { drawSongket(); measurePortal(); updateScrollScenes(); }, { passive: true });
  window.addEventListener("load", () => { measurePortal(); updateScrollScenes(); }, { once: true });
  drawSongket();
  updateScrollScenes();

  // 8. IntersectionObserver for reveals & staggered checks
  const revealTargets = document.querySelectorAll("[data-reveal], .janji-list");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting || en.boundingClientRect.top < window.innerHeight) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px -8px 0px" }
    );
    revealTargets.forEach((t) => {
      if (t.getBoundingClientRect().top < window.innerHeight * 0.96) t.classList.add("is-in");
      else io.observe(t);
    });
  } else {
    revealTargets.forEach((t) => t.classList.add("is-in"));
  }

  // 9. Pause/Play Marquee (WCAG 2.2.2)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pita-toggle]");
    if (!btn) return;
    const wrap = btn.closest(".pita-wrap");
    if (!wrap) return;
    const paused = wrap.classList.toggle("is-paused");
    btn.textContent = paused ? "Putar" : "Jeda";
  });

  // 10. Kenalan greeting persistence
  const kenalanForm = document.querySelector("#kenalan-form");
  if (kenalanForm) {
    const inp = kenalanForm.querySelector("input");
    const greet = document.querySelector("#hero-sapa");
    try {
      const saved = localStorage.getItem("smekta-visitor-name");
      if (saved && greet) {
        greet.textContent = `Selamat datang, ${saved}.`;
        greet.style.display = "block";
      }
    } catch { /* ignore */ }
    kenalanForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (inp?.value || "").trim().slice(0, 32);
      if (val) {
        try { localStorage.setItem("smekta-visitor-name", val); } catch { /* ignore */ }
        if (greet) {
          greet.textContent = `Selamat datang, ${val}.`;
          greet.style.display = "block";
        }
      }
      document.querySelector("#profil-home")?.scrollIntoView({ behavior: "smooth" });
    });
  }
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
