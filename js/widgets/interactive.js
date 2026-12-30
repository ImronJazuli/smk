/**
 * Interactive Widgets (Upgraded):
 * - 4 Helai Kain Horizontal Accordion (drape + woven fringe!)
 * - 7 Jurusan Split Gapura Tabs
 * - Ekskul 3D Flip + TRUE FLIP Layout Shuffle Animation (Arunika!)
 * - MoLis Spotlight Pins (gapura® Bali .cn-bab)
 * - Lightbox Gallery (<dialog>)
 */
import { EMPAT_KAIN, PRESTASI_SOROTAN, JURUSAN, EKSKUL, MOLIS_SPOTS, GURU_FOTO, PIMPINAN_TERVERIFIKASI } from "../data/smekta.js?v=13";
import { ic } from "./chrome.js?v=13";

export function mountPrestasiSorotan(selector = "#prestasi-sorotan-mount") {
  const host = document.querySelector(selector);
  if (!host) return;
  host.innerHTML = `
    <div class="pres-grid">
      ${PRESTASI_SOROTAN.map((item, i) => `
        <article class="pres-card" style="--pi:${i};">
          <div class="pres-media" data-lightbox="${item.foto}" data-caption="${item.judul} · ${item.sumber}" role="button" tabindex="0" aria-label="Perbesar bukti foto ${item.judul}">
            <span class="pres-idx" aria-hidden="true">0${i + 1}</span>
            <span class="pres-zoom-cue" aria-hidden="true">${ic("camera")}</span>
            <img src="${item.foto}" width="960" height="526" loading="lazy" decoding="async" alt="${item.alt}">
          </div>
          <div class="pres-meta-row">
            <span class="pres-badge">${item.badge}</span>
            <span class="pres-date">${item.meta}</span>
          </div>
          <h3 class="pres-title">${item.judul}</h3>
          <p class="pres-desc">${item.ringkas}</p>
          <div class="pres-foot">
            <span class="pres-src">${item.sumber}</span>
          </div>
        </article>`).join("")}
    </div>
  `;
}

export function mountHelaiKain(selector = "#helai-mount") {
  const host = document.querySelector(selector);
  if (!host) return;
  host.innerHTML = `<div class="helai-daftar" role="group" aria-label="Empat kain identitas SMeKTa">
    ${EMPAT_KAIN.map(
      (k, i) => `
      <article class="helai-item${i === 0 ? " is-open" : ""}" data-helai="${i}">
        <div class="helai-bg ${k.kelas}"></div>
        <div class="helai-overlay"></div>
        <button class="helai-btn" type="button" aria-expanded="${i === 0}">
          <div>
            <h3>${k.nama}</h3>
            <p style="font-size:0.8rem;color:#ece3d1;margin-top:4px;">${k.sub}</p>
          </div>
          <div class="helai-body">
            <img src="${k.foto}" loading="lazy" decoding="async" alt="${k.nama}">
            <p>${k.teks}</p>
          </div>
        </button>
      </article>`
    ).join("")}
  </div>`;

  host.addEventListener("click", (e) => {
    const item = e.target.closest(".helai-item");
    if (!item) return;
    for (const el of host.querySelectorAll(".helai-item")) {
      const active = el === item;
      el.classList.toggle("is-open", active);
      el.querySelector(".helai-btn")?.setAttribute("aria-expanded", String(active));
    }
  });
}

export function mountJurusanTabs(selector = "#jurusan-tabs-mount", { showCatalogCta = true } = {}) {
  const host = document.querySelector(selector);
  if (!host) return;
  const params = new URLSearchParams(window.location.search);
  const startCode = (params.get("j") || "TPFL").toUpperCase();
  let activeIdx = Math.max(0, JURUSAN.findIndex((j) => j.kode === startCode));

  const buildTiles = (j) => [
    ...j.kurikulum.map((k, idx) => ({
      kind: "gold",
      tag: k.tag,
      judul: k.judul,
      ringkas: k.isi,
      backTag: `${k.fase.toUpperCase()} · SILABUS`,
      backText: k.detail,
      flippedInit: idx === 2,
    })),
    ...j.prospekCards.map((p) => ({
      kind: "burg",
      tag: p.tag,
      judul: p.judul,
      ringkas: p.ringkas,
      backTag: `${j.kode} · PELUANG`,
      backText: p.detail,
      flippedInit: false,
    })),
    {
      kind: "dark",
      tag: "WIRAUSAHA MANDIRI",
      judul: j.wirausaha.judul,
      ringkas: j.wirausaha.ringkas,
      backTag: "BEKAL USAHA",
      backText: j.wirausaha.detail,
      flippedInit: false,
    },
    {
      kind: "dark",
      tag: `FASILITAS ${j.kode}`,
      judul: j.fasilitas.judul,
      ringkas: j.fasilitas.ringkas,
      backTag: "BENGKEL & TEFA",
      backText: j.fasilitas.detail,
      flippedInit: false,
    },
    {
      kind: "dark",
      tag: "LKS DIKMEN 2025",
      judul: j.lksField,
      ringkas: j.lksShort,
      backTag: "CAPAIAN RESMI",
      backText: j.lks,
      flippedInit: false,
    },
  ];

  const renderStageInner = (idx) => {
    const j = JURUSAN[idx];
    const num = String(idx + 1).padStart(2, "0");
    const prevIdx = (idx - 1 + JURUSAN.length) % JURUSAN.length;
    const nextIdx = (idx + 1) % JURUSAN.length;
    const prev = JURUSAN[prevIdx];
    const next = JURUSAN[nextIdx];
    const tiles = buildTiles(j);

    return `
      <div class="jur-v2-stage-inner" id="jur-active-stage" role="tabpanel" aria-labelledby="jur-tab-${j.kode}">
        <div class="jur-v2-left">
          <div class="jur-v2-arch-wrap">
            <span class="jur-v2-tape-hero">KONSENTRASI KEAHLIAN ${num} · ${j.kode}</span>
            <div class="jur-v2-arch" data-lightbox="${j.foto}" data-caption="${j.kode} · ${j.nama}" role="button" tabindex="0" aria-label="Perbesar foto ${j.nama} (${j.lksShort})">
              <img src="${j.foto}" width="1200" height="900" loading="lazy" decoding="async" alt="Praktik ${j.nama} SMKN 1 Tanjunganom">
              <span class="jur-v2-arch-curtain jur-v2-arch-curtain--l" aria-hidden="true"></span>
              <span class="jur-v2-arch-curtain jur-v2-arch-curtain--r" aria-hidden="true"></span>
              <span class="jur-v2-arch-scrim" aria-hidden="true"></span>
              <span class="jur-v2-lks-pill">${j.lksShort}</span>
            </div>
          </div>
          <div class="jur-v2-specs">
            <div class="jur-v2-spec">
              <small>MODEL TEFA &amp; PRAKTIK</small>
              <span>${j.tefa}</span>
            </div>
            <div class="jur-v2-spec">
              <small>SERTIFIKASI KELULUSAN</small>
              <span>${j.sertifikasi}</span>
            </div>
            <div class="jur-v2-spec">
              <small>DU/DI &amp; PENYERAPAN PKL</small>
              <span>${j.mitra}</span>
            </div>
          </div>
        </div>

        <div class="jur-v2-right">
          <div class="jur-v2-right-head">
            <h3>${j.nama}</h3>
            <a class="jur-v2-spmb-cta" href="spmb.html?j=${j.kode}">Pilih ${j.kode} di Karcis SPMB ↗</a>
          </div>
          <p class="jur-v2-lead-gold">${j.singkat}</p>
          <p class="jur-v2-guide">Klik setiap kartu kurikulum &amp; prospek untuk efek balik 3D sumbu-X menyingkap detail modul:</p>

          <div class="jur-v2-matrix">
            ${tiles.map((t, ti) => `
              <button class="jur-tile jur-tile--${t.kind}${t.flippedInit ? " is-flipped" : ""}" type="button" data-tile-flip aria-pressed="${t.flippedInit}" style="--ti:${ti}">
                <span class="jur-tile-inner">
                  <span class="jur-tile-face jur-tile-front">
                    <span class="jur-tile-top">
                      <span class="jur-tile-tag">${t.tag}</span>
                      <span class="jur-tile-ico" aria-hidden="true">↻</span>
                    </span>
                    <strong class="jur-tile-title">${t.judul}</strong>
                    <span class="jur-tile-desc">${t.ringkas}</span>
                  </span>
                  <span class="jur-tile-face jur-tile-back">
                    <span class="jur-tile-top">
                      <span class="jur-tile-tag">${t.backTag}</span>
                      <span class="jur-tile-ico" aria-hidden="true">BALIK ↻</span>
                    </span>
                    <strong class="jur-tile-title">${t.judul}</strong>
                    <span class="jur-tile-desc">${t.backText}</span>
                  </span>
                </span>
              </button>`).join("")}
          </div>
        </div>
      </div>

      <div class="jur-v2-footer">
        <div class="jur-v2-legend" aria-hidden="true">
          <span><i class="lg-dot lg-dot--gold"></i>Kurikulum Kls X–XII</span>
          <span><i class="lg-dot lg-dot--burg"></i>Prospek Industri</span>
          <span><i class="lg-dot lg-dot--dark"></i>Fasilitas &amp; LKS 2025</span>
          <span><i class="lg-dot lg-dot--flip"></i>Balik 3D Batik (Detail)</span>
        </div>
        <div class="jur-v2-nav">
          <button type="button" class="jur-nav-btn" data-j-nav="${prevIdx}">← ${String(prevIdx + 1).padStart(2, "0")} ${prev.kode} · ${prev.short.split(" ")[0]}</button>
          <button type="button" class="jur-nav-btn jur-nav-btn--gold" data-j-nav="${nextIdx}">${String(nextIdx + 1).padStart(2, "0")} ${next.kode} · ${next.short.split(" ")[0]} →</button>
        </div>
      </div>
    `;
  };

  const initJ = JURUSAN[activeIdx];
  const initNum = String(activeIdx + 1).padStart(2, "0");

  host.innerHTML = `
    <div class="jur-v2" data-jur-root>
      <div class="tumpal-rim tumpal-rim--sm" aria-hidden="true"></div>
      <div class="jur-v2-top">
        <div class="wrap jur-v2-head">
          <div class="jur-v2-head-l">
            <h2>Tujuh jurusan siap kerja, <span>kuliah, &amp; wirausaha.</span></h2>
            <p>Pilih salah satu gerbang konsentrasi keahlian resmi SMKN 1 Tanjunganom untuk membelah tirai foto bengkel/lab TeFa, menelusuri kurikulum Kls X–XII, &amp; prospek karier.</p>
          </div>
          <div class="jur-v2-head-r">
            <div class="jur-v2-head-actions">
              <span class="jur-v2-idx-pill" id="jur-idx-pill">${initNum} / 0${JURUSAN.length} · ${initJ.kode} AKTIF</span>
              ${showCatalogCta ? `<a class="jur-v2-kat-cta" href="jurusan.html">Buka Katalog Lengkap 7 Jurusan ↗</a>` : ""}
            </div>
            <small>7 Konsentrasi Keahlian · SMK Pusat Keunggulan</small>
          </div>
        </div>

        <div class="wrap jur-v2-tabs-outer">
          <div class="jur-v2-tabs" role="tablist" aria-label="Pilih 7 konsentrasi keahlian">
            ${JURUSAN.map((j, i) => {
              const sel = i === activeIdx;
              const num = String(i + 1).padStart(2, "0");
              return `
                <button class="jur-gtab${sel ? " is-active" : ""}" id="jur-tab-${j.kode}" type="button" role="tab" data-j-idx="${i}" aria-selected="${sel}" aria-controls="jur-active-stage">
                  <span class="jur-gtab-tape" aria-hidden="true">${num} · TERBUKA</span>
                  <span class="jur-gtab-frame">
                    <img src="${j.foto}" loading="lazy" decoding="async" alt="">
                    <span class="jur-gtab-shutter jur-gtab-shutter--l" aria-hidden="true"></span>
                    <span class="jur-gtab-shutter jur-gtab-shutter--r" aria-hidden="true"></span>
                    <span class="jur-gtab-code" aria-hidden="true">${j.kode}</span>
                  </span>
                  <span class="jur-gtab-label"><span class="jur-gtab-lbl-full">${sel ? `${j.kode} · ${j.short}` : j.short}</span><span class="jur-gtab-lbl-kode">${j.kode}</span></span>
                </button>`;
            }).join("")}
          </div>
        </div>
      </div>

      <div class="jur-v2-stage">
        <div class="wrap" id="jur-stage-mount">
          ${renderStageInner(activeIdx)}
        </div>
      </div>
      <div class="tumpal-rim tumpal-rim--sm" aria-hidden="true"></div>
    </div>
  `;

  const switchMajor = (idx, focusTab = false) => {
    activeIdx = (idx + JURUSAN.length) % JURUSAN.length;
    const j = JURUSAN[activeIdx];
    const num = String(activeIdx + 1).padStart(2, "0");
    const rootEl = host.querySelector("[data-jur-root]");
    if (rootEl) {
      rootEl.classList.add("is-jur-in");
      rootEl.style.setProperty("--jur-p", "1");
    }

    const pill = host.querySelector("#jur-idx-pill");
    if (pill) pill.textContent = `${num} / 0${JURUSAN.length} · ${j.kode} AKTIF`;

    const tabsEl = host.querySelector(".jur-v2-tabs");
    const canScrollX = Boolean(tabsEl && tabsEl.scrollWidth > tabsEl.clientWidth + 4);
    host.querySelectorAll("[data-j-idx]").forEach((btn) => {
      const bi = Number(btn.dataset.jIdx);
      const sel = bi === activeIdx;
      const bj = JURUSAN[bi];
      btn.classList.toggle("is-active", sel);
      btn.setAttribute("aria-selected", String(sel));
      const lblFull = btn.querySelector(".jur-gtab-lbl-full");
      if (lblFull) lblFull.textContent = sel ? `${bj.kode} · ${bj.short}` : bj.short;
      if (sel) {
        if (focusTab) btn.focus();
        if (canScrollX) btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      }
    });

    const mount = host.querySelector("#jur-stage-mount");
    if (mount) {
      mount.innerHTML = renderStageInner(activeIdx);
      mount.classList.remove("is-swapping");
      requestAnimationFrame(() => mount.classList.add("is-swapping"));
    }
  };

  host.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-j-idx]");
    if (tab) {
      switchMajor(Number(tab.dataset.jIdx));
      return;
    }
    const nav = e.target.closest("[data-j-nav]");
    if (nav) {
      switchMajor(Number(nav.dataset.jNav));
      return;
    }
    const tile = e.target.closest("[data-tile-flip]");
    if (tile) {
      const flipped = tile.classList.toggle("is-flipped");
      tile.setAttribute("aria-pressed", String(flipped));
    }
  });

  host.addEventListener("keydown", (e) => {
    const tab = e.target.closest("[data-j-idx]");
    if (tab && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      switchMajor(Number(tab.dataset.jIdx) + dir, true);
    }
  });
}

export function mountEkskulGrid(selector = "#ekskul-mount", { showHeader = true } = {}) {
  const host = document.querySelector(selector);
  if (!host) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MAX_PICKS = 3;
  const STORAGE_KEY = "smekta-ekskul-picks";

  let picks = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) picks = saved.filter((k) => EKSKUL.some((e) => e.kode === k)).slice(0, MAX_PICKS);
  } catch { picks = []; }

  let activeCat = "";
  let activeDay = "";

  const CATS = [
    { id: "olahraga", label: "Olahraga", shape: "circle", angle: -7, count: EKSKUL.filter((e) => e.kat === "olahraga").length },
    { id: "seni", label: "Seni", shape: "rosette", angle: 7, count: EKSKUL.filter((e) => e.kat === "seni").length },
    { id: "kreatif", label: "Kreatif", shape: "hex", angle: -6, count: EKSKUL.filter((e) => e.kat === "kreatif").length },
    { id: "wajib", label: "Wajib", shape: "arch", angle: 6, count: EKSKUL.filter((e) => e.kat === "wajib").length },
  ];
  const DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

  const ROSETTE_PTS = (() => {
    const pts = [];
    for (let i = 0; i < 64; i++) {
      const a = (Math.PI * 2 * i) / 64;
      const r = 43 + 5.5 * Math.cos(8 * a);
      pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(" ");
  })();
  const HEX_PTS = "50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5";
  const ARCH_D = "M12,92 L12,48 A38,38 0 0 1 88,48 L88,92 Z";

  const stickerSvg = (shape) => {
    if (shape === "circle") {
      return `<svg class="ek-stk-svg" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ek-stk-outer" cx="50" cy="50" r="46"/>
        <circle class="ek-stk-body" cx="50" cy="50" r="40"/>
        <circle class="ek-stk-dash" cx="50" cy="50" r="34" fill="none" stroke-dasharray="5 4"/>
      </svg>`;
    }
    if (shape === "rosette") {
      return `<svg class="ek-stk-svg" viewBox="0 0 100 100" aria-hidden="true">
        <polygon class="ek-stk-outer" points="${ROSETTE_PTS}" transform="scale(1.04) translate(-1.9 -1.9)"/>
        <polygon class="ek-stk-body" points="${ROSETTE_PTS}"/>
        <polygon class="ek-stk-dash" points="${ROSETTE_PTS}" transform="scale(0.84) translate(9.5 9.5)" fill="none" stroke-dasharray="5 4"/>
      </svg>`;
    }
    if (shape === "hex") {
      return `<svg class="ek-stk-svg" viewBox="0 0 100 100" aria-hidden="true">
        <polygon class="ek-stk-outer" points="${HEX_PTS}" transform="scale(1.05) translate(-2.4 -2.4)"/>
        <polygon class="ek-stk-body" points="${HEX_PTS}"/>
        <polygon class="ek-stk-dash" points="${HEX_PTS}" transform="scale(0.84) translate(9.5 9.5)" fill="none" stroke-dasharray="5 4"/>
      </svg>`;
    }
    return `<svg class="ek-stk-svg" viewBox="0 0 100 100" aria-hidden="true">
      <path class="ek-stk-outer" d="M6,96 L6,48 A44,44 0 0 1 94,48 L94,96 Z"/>
      <path class="ek-stk-body" d="${ARCH_D}"/>
      <path class="ek-stk-dash" d="M18,86 L18,48 A32,32 0 0 1 82,48 L82,86 Z" fill="none" stroke-dasharray="5 4"/>
    </svg>`;
  };

  const miniTokenSvg = (kat) => {
    const sh = kat === "olahraga" ? "circle" : kat === "seni" ? "rosette" : kat === "kreatif" ? "hex" : "arch";
    if (sh === "circle") return `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11"/></svg>`;
    if (sh === "rosette") return `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${ROSETTE_PTS}"/></svg>`;
    if (sh === "hex") return `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${HEX_PTS}"/></svg>`;
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${ARCH_D}"/></svg>`;
  };

  const holesMarkup = Array.from({ length: 12 }, () => `<span class="ek-hole"></span>`).join("");
  const tumpalMarkup = Array.from({ length: 14 }, (_, i) => `<span class="ek-tump${i % 2 ? " is-alt" : ""}"></span>`).join("");

  const cardInnerFront = (e) => {
    if (e.shape === "sports") {
      return `
        <div class="ek-front ek-front--sports">
          <div class="ek-sports-photo"><img src="${e.foto}" loading="lazy" decoding="async" alt="${e.nama}"></div>
          <div class="ek-sports-foot">
            <span class="ek-sports-badge" aria-hidden="true">${e.badge}</span>
            <h3>${e.nama}</h3>
            <p>${e.hari} · ${e.lokasi}</p>
          </div>
        </div>`;
    }
    if (e.shape === "arch") {
      return `
        <div class="ek-front ek-front--arch">
          <div class="ek-arch-photo"><img src="${e.foto}" loading="lazy" decoding="async" alt="${e.nama}"></div>
          <div class="ek-arch-trim" aria-hidden="true">${tumpalMarkup}</div>
          <div class="ek-arch-foot">
            <h3>${e.nama}</h3>
            <p>${e.hari} · ${e.lokasi}</p>
          </div>
        </div>`;
    }
    if (e.shape === "notebook") {
      return `
        <div class="ek-front ek-front--notebook">
          <div class="ek-holes" aria-hidden="true">${holesMarkup}</div>
          <div class="ek-polaroid-wrap">
            <span class="ek-tape-mini" aria-hidden="true"></span>
            <div class="ek-polaroid"><img src="${e.foto}" loading="lazy" decoding="async" alt="${e.nama}"></div>
          </div>
          <div class="ek-nb-foot">
            <h3>${e.nama}</h3>
            <p>${e.hari} · ${e.lokasi}</p>
          </div>
        </div>`;
    }
    return `
      <div class="ek-front ek-front--pennant${e.altStripe ? " is-alt-stripe" : ""}">
        <div class="ek-pennant-stripe" aria-hidden="true"></div>
        <div class="ek-pennant-inner">
          <div class="ek-pennant-photo"><img src="${e.foto}" loading="lazy" decoding="async" alt="${e.nama}"></div>
          <h3>${e.nama}</h3>
          <p>${e.hari} · ${e.lokasi}</p>
        </div>
      </div>`;
  };

  const updateLeadCopy = () => {
    const el = host.querySelector("#ek-lead-copy");
    if (!el) return;
    if (activeDay) {
      const list = EKSKUL.filter((e) => e.hari === activeDay).map((e) => e.nama);
      el.textContent = `${activeDay} sore ada ${list.length} ekskul: ${list.join(", ")}. Klik kartu untuk membalik atau klik ulang hari untuk reset.`;
    } else if (activeCat) {
      const label = CATS.find((c) => c.id === activeCat)?.label || activeCat;
      const list = EKSKUL.filter((e) => e.kat === activeCat).map((e) => e.nama);
      el.textContent = `Kategori ${label} (${list.length} ekskul): ${list.join(", ")}. Klik kartu untuk membalik dan memilih favoritmu.`;
    } else {
      el.textContent = "Ada 12 ekskul & organisasi aktif SMeKTa, tampil lengkap semua. Saring kategori atau hari, lalu klik kartu untuk membalik.";
    }
  };

  const syncPickButtons = () => {
    host.querySelectorAll("[data-pick-kode]").forEach((btn) => {
      const selected = picks.includes(btn.dataset.pickKode);
      btn.classList.toggle("is-picked", selected);
      btn.textContent = selected ? "Batal Pilih" : "Pilih Ekskul";
      btn.setAttribute("aria-pressed", String(selected));
    });
  };

  const applyFilter = () => {
    const grid = host.querySelector("#ek-cards-grid");
    const cards = [...host.querySelectorAll(".ek-card-slot")];
    const first = new Map();
    if (!reduce) {
      cards.forEach((c) => first.set(c, c.getBoundingClientRect()));
    }
    const matches = (e) => (!activeCat || e.kat === activeCat) && (!activeDay || e.hari === activeDay);
    const ordered = [...EKSKUL].sort((a, b) => Number(matches(b)) - Number(matches(a)));
    ordered.forEach((item, idx) => {
      const cardEl = host.querySelector(`[data-ek-kode="${item.kode}"]`);
      if (!cardEl) return;
      cardEl.classList.toggle("is-dimmed", !matches(item));
      cardEl.style.setProperty("--k", String(idx % 4));
      cardEl.classList.toggle("is-stagger-down", idx % 2 === 1);
      grid.appendChild(cardEl);
    });
    if (!reduce) {
      ordered.forEach((item) => {
        const cardEl = host.querySelector(`[data-ek-kode="${item.kode}"]`);
        const prev = first.get(cardEl);
        if (!prev || !cardEl) return;
        const next = cardEl.getBoundingClientRect();
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          cardEl.animate(
            [{ transform: `translate(${dx}px, ${dy}px) scale(0.96)` }, { transform: "translate(0, 0) scale(1)" }],
            { duration: 480, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
          );
        }
      });
    }
    // Update weekday mini token dimming & active column
    host.querySelectorAll(".ek-day-col").forEach((col) => {
      col.classList.toggle("is-active", col.dataset.day === activeDay);
    });
    host.querySelectorAll(".ek-tok").forEach((tok) => {
      const match = (!activeCat || tok.dataset.tokKat === activeCat) && (!activeDay || tok.dataset.tokDay === activeDay);
      tok.classList.toggle("is-dim", !match);
    });
    host.querySelectorAll("[data-ek-stk]").forEach((s) => {
      const act = s.dataset.ekStk === activeCat;
      s.classList.toggle("is-active", act);
      s.setAttribute("aria-pressed", String(act));
    });
    updateLeadCopy();
  };

  host.innerHTML = `
    <div class="ek-v2" data-ek-root>
      <div class="ek-head">
        ${showHeader ? `
        <div class="ek-head-copy">
          <h2 class="ek-title">Pukul <span class="ek-hl">15.00,<span class="ek-tape" aria-hidden="true"></span></span><br>giliranmu berkarya.</h2>
          <p class="ek-lead" id="ek-lead-copy" aria-live="polite">Ada 12 ekskul &amp; organisasi aktif SMeKTa, tampil lengkap semua. Saring kategori atau hari, lalu klik kartu untuk membalik.</p>
        </div>` : `
        <div class="ek-head-copy">
          <p class="ek-lead" id="ek-lead-copy" aria-live="polite" style="margin-top:0;">Saring kategori atau hari di bawah, lalu klik kartu untuk membalik dan memilih hingga 3 ekskul favoritmu.</p>
        </div>`}
        <div class="ek-stickers" role="group" aria-label="Saring kategori ekstrakurikuler">
          ${CATS.map((c, i) => `
            <button class="ek-stk ek-stk--${c.id}" type="button" data-ek-stk="${c.id}" aria-pressed="false" style="--r:${c.angle}deg;--si:${i}">
              ${stickerSvg(c.shape)}
              <span class="ek-stk-txt"><strong>${c.label}</strong><small>${c.count} ekskul</small></span>
            </button>`).join("")}
        </div>
      </div>

      <div class="ek-sepekan-wrap">
        <div class="ek-sepekan" role="group" aria-label="Saring jadwal harian ekskul">
          ${DAYS.map((day) => {
            const list = EKSKUL.filter((e) => e.hari === day);
            return `
              <button class="ek-day-col" type="button" data-day="${day}" aria-pressed="false">
                <span class="ek-day-name">${day}</span>
                <span class="ek-day-toks">
                  ${list.map((item, ti) => `<span class="ek-tok ek-tok--${item.kat}" data-tok-kat="${item.kat}" data-tok-day="${day}" style="--n:${ti}" title="${item.nama}">${miniTokenSvg(item.kat)}</span>`).join("")}
                </span>
              </button>`;
          }).join("")}
        </div>
      </div>

      <div class="ek-grid-12" id="ek-cards-grid">
        ${EKSKUL.map((e, i) => `
          <div class="ek-card-slot ek-shape--${e.shape}${i % 2 === 1 ? " is-stagger-down" : ""}" data-ek-kode="${e.kode}" data-kat="${e.kat}" data-hari="${e.hari}" style="--k:${i % 4};--row:${Math.floor(i / 4)}">
            <div class="ek-card-shadow" aria-hidden="true"></div>
            <div class="ek-card-flip" role="button" tabindex="0" aria-pressed="false" aria-label="${e.nama} · ${e.hari} · ${e.lokasi} (klik untuk balik)">
              ${cardInnerFront(e)}
              <div class="ek-back ek-back--${e.shape}">
                <div class="ek-back-panel">
                  <h3>${e.nama}</h3>
                  <p class="ek-back-desc">${e.ket}</p>
                  <p class="ek-back-meta">${e.hari} 15.00 · ${e.lokasi}<br><span>${e.pembina}</span></p>
                  <button class="ek-pick-btn${picks.includes(e.kode) ? " is-picked" : ""}" type="button" data-pick-kode="${e.kode}" aria-pressed="${picks.includes(e.kode)}">${picks.includes(e.kode) ? "Batal Pilih" : "Pilih Ekskul"}</button>
                </div>
              </div>
            </div>
          </div>`).join("")}
      </div>
    </div>
  `;

  const toggleFlip = (slot) => {
    const flip = slot.querySelector(".ek-card-flip");
    if (!flip) return;
    const isFlipped = flip.classList.toggle("is-flipped");
    flip.setAttribute("aria-pressed", String(isFlipped));
  };

  host.addEventListener("click", (e) => {
    const pickBtn = e.target.closest("[data-pick-kode]");
    if (pickBtn) {
      e.stopPropagation();
      const kode = pickBtn.dataset.pickKode;
      if (picks.includes(kode)) {
        picks = picks.filter((x) => x !== kode);
      } else if (picks.length < MAX_PICKS) {
        picks = [...picks, kode];
      } else {
        picks = [...picks.slice(1), kode];
      }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(picks)); } catch { /* ignore */ }
      syncPickButtons();
      return;
    }
    const stk = e.target.closest("[data-ek-stk]");
    if (stk) {
      activeCat = activeCat === stk.dataset.ekStk ? "" : stk.dataset.ekStk;
      applyFilter();
      return;
    }
    const dayBtn = e.target.closest("[data-day]");
    if (dayBtn) {
      activeDay = activeDay === dayBtn.dataset.day ? "" : dayBtn.dataset.day;
      host.querySelectorAll("[data-day]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.day === activeDay)));
      applyFilter();
      return;
    }
    const slot = e.target.closest(".ek-card-slot");
    if (slot && !slot.classList.contains("is-dimmed")) {
      toggleFlip(slot);
    }
  });

  host.addEventListener("keydown", (e) => {
    if (e.target.closest("button")) return;
    if (e.key === "Enter" || e.key === " ") {
      const slot = e.target.closest(".ek-card-slot");
      if (slot && !slot.classList.contains("is-dimmed")) {
        e.preventDefault();
        toggleFlip(slot);
      }
    }
  });
}

export function mountMolisSpotlight(selector = "#molis-mount") {
  const host = document.querySelector(selector);
  if (!host) return;
  const ZOOM_LEVEL = 2.0;
  let active = 0;
  let zoomed = false;

  const first = MOLIS_SPOTS[0];
  host.innerHTML = `
    <div class="molis-v2">
      <div class="molis-frame-wrap">
        <div class="molis-stage">
          <div class="molis-canvas" id="molis-canvas" style="--mz:1;">
            <img id="molis-img" src="assets/img/molis_wa.webp" width="1152" height="519" loading="lazy" decoding="async" alt="Mobil Listrik (MoLis) karya kolaborasi siswa TKR, TPFL, dan TBKR SMKN 1 Tanjunganom">
            <div class="molis-reticle" id="molis-reticle" style="left:${first.x}%;top:${first.y}%;" aria-hidden="true"></div>
            ${MOLIS_SPOTS.map((s, i) => `
              <button class="cn-pin${i === 0 ? " is-active" : ""}" type="button" data-pin="${i}" style="left:${s.x}%;top:${s.y}%;" aria-pressed="${i === 0}" aria-label="Titik fokus ${s.id} (${s.kode}): ${s.judul}">
                <span class="cn-pin-num">${s.id}</span>
                <span class="cn-pin-tip" aria-hidden="true">${s.kode} · ${s.tag}</span>
              </button>`).join("")}
          </div>
          <aside class="molis-callout" id="molis-callout" data-side="right" aria-live="polite" aria-hidden="true">
            <button class="molis-callout-close" type="button" data-zoom-reset aria-label="Tutup zoom">&times;</button>
            <span class="molis-callout-chip" id="molis-callout-chip">0${first.id} / 0${MOLIS_SPOTS.length} · ${first.kode}</span>
            <strong class="molis-callout-title" id="molis-callout-title">${first.judul}</strong>
            <p class="molis-callout-desc" id="molis-callout-desc">${first.teks}</p>
            <span class="molis-callout-out" id="molis-callout-out">${first.output}</span>
          </aside>
        </div>
        <div class="molis-hud" aria-live="polite">
          <div class="molis-hud-copy">
            <span class="molis-hud-chip" id="molis-hud-chip">0${first.id} / 0${MOLIS_SPOTS.length} · ${first.kode}</span>
            <strong id="molis-hud-title">${first.judul}</strong>
            <span id="molis-hud-text">${first.teks}</span>
          </div>
          <div class="molis-hud-meta">
            <span class="molis-hud-out" id="molis-hud-out">${first.output}</span>
            <button class="molis-reset-btn" id="molis-reset-btn" type="button" data-zoom-reset hidden>Reset 1&times;</button>
          </div>
          <div class="molis-mob-pills" role="group" aria-label="Pilih titik fokus MoLis">
            ${MOLIS_SPOTS.map((s, i) => `<button class="molis-mob-pill${i === 0 ? " is-active" : ""}" type="button" data-pin="${i}" aria-pressed="${i === 0}">${s.id} · ${s.kode}</button>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  const applyCamera = (s, shouldZoom) => {
    const canvas = host.querySelector("#molis-canvas");
    const callout = host.querySelector("#molis-callout");
    if (!canvas) return;
    const z = shouldZoom ? ZOOM_LEVEL : 1;
    let tx = 0;
    let ty = 0;
    let sx = s.x;
    let sy = s.y;
    if (shouldZoom) {
      const px = s.x / 100;
      const py = s.y / 100;
      tx = Math.min(0, Math.max(1 - z, 0.5 - px * z));
      ty = Math.min(0, Math.max(1 - z, 0.5 - py * z));
      sx = (px * z + tx) * 100;
      sy = (py * z + ty) * 100;
    }
    canvas.style.setProperty("--mz", String(z));
    canvas.style.transform = `translate3d(${(tx * 100).toFixed(3)}%, ${(ty * 100).toFixed(3)}%, 0) scale(${z})`;
    canvas.classList.toggle("is-zoomed", shouldZoom);

    if (callout) {
      const side = sx > 56 ? "left" : "right";
      callout.dataset.side = side;
      callout.style.setProperty("--cx", `${sx.toFixed(2)}%`);
      callout.style.setProperty("--cy", `${sy.toFixed(2)}%`);
      callout.classList.toggle("is-open", shouldZoom);
      callout.setAttribute("aria-hidden", String(!shouldZoom));
    }
    const resetBtn = host.querySelector("#molis-reset-btn");
    if (resetBtn) {
      resetBtn.hidden = !shouldZoom;
    }
  };

  const setActive = (idx, nextZoom = zoomed) => {
    active = (idx + MOLIS_SPOTS.length) % MOLIS_SPOTS.length;
    zoomed = nextZoom;
    const s = MOLIS_SPOTS[active];
    const reticle = host.querySelector("#molis-reticle");
    const chip = host.querySelector("#molis-hud-chip");
    const title = host.querySelector("#molis-hud-title");
    const text = host.querySelector("#molis-hud-text");
    const hudOut = host.querySelector("#molis-hud-out");
    const cChip = host.querySelector("#molis-callout-chip");
    const cTitle = host.querySelector("#molis-callout-title");
    const cDesc = host.querySelector("#molis-callout-desc");
    const cOut = host.querySelector("#molis-callout-out");
    if (reticle) {
      reticle.style.left = `${s.x}%`;
      reticle.style.top = `${s.y}%`;
      reticle.classList.remove("is-pulse");
      requestAnimationFrame(() => reticle.classList.add("is-pulse"));
    }
    const chipStr = `0${s.id} / 0${MOLIS_SPOTS.length} · ${s.kode}`;
    if (chip) chip.textContent = chipStr;
    if (title) title.textContent = s.judul;
    if (text) text.textContent = s.teks;
    if (hudOut) hudOut.textContent = s.output;
    if (cChip) cChip.textContent = chipStr;
    if (cTitle) cTitle.textContent = s.judul;
    if (cDesc) cDesc.textContent = s.teks;
    if (cOut) cOut.textContent = s.output;

    host.querySelectorAll("[data-pin]").forEach((el) => {
      const isAct = Number(el.dataset.pin) === active;
      el.classList.toggle("is-active", isAct);
      el.setAttribute("aria-pressed", String(isAct));
    });

    applyCamera(s, zoomed);
  };

  host.addEventListener("click", (e) => {
    if (e.target.closest("[data-zoom-reset]")) {
      setActive(active, false);
      return;
    }
    const p = e.target.closest("[data-pin]");
    if (p) {
      const targetIdx = Number(p.dataset.pin);
      const shouldZoom = targetIdx === active ? !zoomed : true;
      setActive(targetIdx, shouldZoom);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && zoomed) {
      setActive(active, false);
    }
  });
}

export function initExclusiveDetails() {
  if (Object.hasOwn(HTMLDetailsElement.prototype, "name")) return;
  document.addEventListener("toggle", (event) => {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement) || !details.open || !details.hasAttribute("name")) return;
    const name = CSS.escape(details.getAttribute("name"));
    for (const other of document.querySelectorAll(`details[name="${name}"]`)) {
      if (other !== details) other.open = false;
    }
  }, { capture: true });
}

export function mountGuruRail(selector = "#guru-mount", { showVerifiedBar = true } = {}) {
  const host = document.querySelector(selector);
  if (!host) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cats = [
    { id: "semua", label: `Semua (${GURU_FOTO.length})` },
    { id: "pimpinan", label: "Pimpinan & Waka" },
    { id: "kejuruan", label: "Guru Kejuruan" },
    { id: "mapel", label: "Guru Mapel" },
  ];

  const claspSvg = `<svg class="lanyard-clasp-svg" viewBox="0 0 36 30" fill="none" aria-hidden="true">
    <path d="M11 0 L25 0 L22 14 L14 14 Z" fill="#8e0716" stroke="#1a1416" stroke-width="1.6"/>
    <line x1="18" y1="0" x2="18" y2="14" stroke="#f7c00b" stroke-width="1.5" stroke-dasharray="2.5 2"/>
    <rect x="12" y="13" width="12" height="7" rx="2" fill="#f7c00b" stroke="#1a1416" stroke-width="1.5"/>
    <path d="M18 20 v7" stroke="#1a1416" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="18" cy="26" r="3" fill="#faf7f0" stroke="#1a1416" stroke-width="1.6"/>
  </svg>`;

  const barcodeSvg = `<svg class="id-barcode" viewBox="0 0 120 22" fill="currentColor" aria-hidden="true">
    <rect x="0" y="0" width="3" height="22"/><rect x="6" y="0" width="1.5" height="22"/>
    <rect x="10" y="0" width="4" height="22"/><rect x="17" y="0" width="2" height="22"/>
    <rect x="22" y="0" width="1.5" height="22"/><rect x="27" y="0" width="3.5" height="22"/>
    <rect x="34" y="0" width="1.5" height="22"/><rect x="38" y="0" width="2.5" height="22"/>
    <rect x="44" y="0" width="4" height="22"/><rect x="51" y="0" width="1.5" height="22"/>
    <rect x="56" y="0" width="3" height="22"/><rect x="62" y="0" width="1.5" height="22"/>
    <rect x="66" y="0" width="4" height="22"/><rect x="73" y="0" width="2" height="22"/>
    <rect x="78" y="0" width="3.5" height="22"/><rect x="85" y="0" width="1.5" height="22"/>
    <rect x="90" y="0" width="2.5" height="22"/><rect x="96" y="0" width="4" height="22"/>
    <rect x="103" y="0" width="1.5" height="22"/><rect x="108" y="0" width="3" height="22"/>
    <rect x="114" y="0" width="2" height="22"/><rect x="118" y="0" width="2" height="22"/>
  </svg>`;

  host.innerHTML = `
    <div class="chips guru-filters" role="group" aria-label="Saring pendidik berdasarkan peran">
      ${cats.map((c, i) => `<button class="chip" type="button" data-guru-cat="${c.id}" aria-pressed="${i === 0}">${c.label}</button>`).join("")}
    </div>

    <div class="guru-rail-shell">
      <div class="guru-rail-bar" aria-hidden="true"></div>
      <div class="guru-grid" id="guru-cards">
        ${GURU_FOTO.map((g, i) => {
          const mediaClass = g.cutout ? "lanyard-photo lanyard-photo--cutout" : `lanyard-photo${g.toned ? " lanyard-photo--toned" : ""}`;
          return `
          <article class="lanyard-pendulum" data-kat="${g.kat.join(" ")}" style="--i:${i}">
            <div class="lanyard-rig" aria-hidden="true">
              <div class="lanyard-strap"></div>
              ${claspSvg}
            </div>
            <div class="lanyard-tilt">
              <div class="lanyard-flip" role="button" tabindex="0" aria-pressed="false" aria-label="Putar kartu profil ${g.nama}">
                <div class="lanyard-face lanyard-front">
                  <div class="lanyard-slot" aria-hidden="true"></div>
                  <div class="${mediaClass}">
                    <img src="${g.foto}" loading="lazy" decoding="async" alt="${g.nama} · ${g.peran}" style="object-position:${g.objPos};">
                    <span class="lanyard-status${g.is2026 ? " is-2026" : ""}">${g.badgeStatus}</span>
                  </div>
                  <div class="lanyard-caption">
                    <h3>${g.nama}</h3>
                    <p>${g.peran}</p>
                  </div>
                  <span class="lanyard-glare" aria-hidden="true"></span>
                </div>

                <div class="lanyard-face lanyard-back">
                  <div class="lanyard-back-band" aria-hidden="true"></div>
                  <div class="lanyard-slot" aria-hidden="true"></div>
                  <div class="lanyard-back-body">
                    <span class="lanyard-status${g.is2026 ? " is-2026" : ""}">${g.badgeStatus}</span>
                    <h3>${g.nama}</h3>
                    <p class="lanyard-back-role">${g.kepegawaian}</p>
                    <p class="lanyard-back-proof">${g.bukti}</p>
                    <a class="lanyard-source" href="${g.sumberUrl}" target="_blank" rel="noopener">${g.sumberLabel} ${ic("ne")}</a>
                  </div>
                  <div class="lanyard-back-foot">
                    ${barcodeSvg}
                    <span class="lanyard-back-return" aria-hidden="true">↺ Kembali</span>
                  </div>
                </div>
              </div>
            </div>
          </article>`;
        }).join("")}
      </div>
    </div>

    ${showVerifiedBar ? `
    <div class="guru-verified-bar">
      <div class="guru-verified-list">
        <strong class="guru-verified-title">Pimpinan &amp; Pendidik Terverifikasi Lainnya</strong>
        <div class="guru-verified-chips">
          ${PIMPINAN_TERVERIFIKASI.map((p) => `<span class="guru-mini-chip"><strong>${p.nama}</strong> · ${p.peran}</span>`).join("")}
        </div>
      </div>
      <a class="btn-pill" href="profil.html#guru" style="flex:0 0 auto;"><span>Direktori 77 Guru &amp; Staf</span><span class="dot">${ic("ne")}</span></a>
    </div>` : ""}
  `;

  // Interactive cursor-tracking 3D magnetic tilt + specular glare foil (desktop pointer only)
  if (!reduce) {
    host.querySelectorAll(".lanyard-tilt").forEach((tilt) => {
      let raf = 0;
      let rx = 0, ry = 0, mx = 50, my = 35, px = 0, py = 0;
      const flush = () => {
        raf = 0;
        tilt.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        tilt.style.setProperty("--mx", `${mx.toFixed(1)}%`);
        tilt.style.setProperty("--my", `${my.toFixed(1)}%`);
        tilt.style.setProperty("--px", `${px.toFixed(1)}px`);
        tilt.style.setProperty("--py", `${py.toFixed(1)}px`);
      };
      tilt.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const card = tilt.querySelector(".lanyard-flip");
        if (card?.classList.contains("is-flipped")) return;
        const r = tilt.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = (e.clientY - r.top) / r.height;
        ry = (nx - 0.5) * 14;
        rx = (0.5 - ny) * 10;
        mx = nx * 100;
        my = ny * 100;
        px = (0.5 - nx) * 8;
        py = (0.5 - ny) * 8;
        if (!raf) raf = requestAnimationFrame(flush);
      });
      tilt.addEventListener("pointerenter", () => tilt.classList.add("is-hovered"));
      tilt.addEventListener("pointerleave", () => {
        tilt.classList.remove("is-hovered");
        rx = 0; ry = 0; mx = 50; my = 35; px = 0; py = 0;
        if (!raf) raf = requestAnimationFrame(flush);
      });
    });
  }

  // Smooth FLIP layout filter (same craft as Ekskul!)
  const applyFilterFlip = (cat) => {
    const cards = [...host.querySelectorAll(".lanyard-pendulum")];
    const first = new Map();
    if (!reduce) {
      cards.forEach((c) => { if (!c.hidden) first.set(c, c.getBoundingClientRect()); });
    }
    cards.forEach((c) => {
      const tags = (c.dataset.kat || "").split(/\s+/);
      c.hidden = !(cat === "semua" || tags.includes(cat));
    });
    if (reduce) return;
    cards.forEach((c) => {
      if (c.hidden) return;
      const prev = first.get(c);
      const next = c.getBoundingClientRect();
      if (prev) {
        c.animate(
          [{ transform: `translate(${prev.left - next.left}px, ${prev.top - next.top}px) scale(0.96)` }, { transform: "translate(0, 0) scale(1)" }],
          { duration: 460, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
      } else {
        c.animate(
          [{ opacity: 0, transform: "translateY(14px) scale(0.92)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
          { duration: 380, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
        );
      }
    });
  };

  const toggleFlip = (card) => {
    const next = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(next));
    const tilt = card.closest(".lanyard-tilt");
    if (tilt && next) {
      tilt.style.setProperty("--rx", "0deg");
      tilt.style.setProperty("--ry", "0deg");
      tilt.style.setProperty("--px", "0px");
      tilt.style.setProperty("--py", "0px");
    }
  };

  host.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const fBtn = e.target.closest("[data-guru-cat]");
    if (fBtn) {
      for (const b of host.querySelectorAll("[data-guru-cat]")) b.setAttribute("aria-pressed", String(b === fBtn));
      applyFilterFlip(fBtn.dataset.guruCat);
      return;
    }
    const card = e.target.closest(".lanyard-flip");
    if (card) toggleFlip(card);
  });

  host.addEventListener("keydown", (e) => {
    if (e.target.closest("a")) return;
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".lanyard-flip");
      if (card) {
        e.preventDefault();
        toggleFlip(card);
      }
    }
  });
}

export function initLightbox() {
  let dlg = document.querySelector("#lightbox-dialog");
  if (!dlg) {
    dlg = document.createElement("dialog");
    dlg.id = "lightbox-dialog";
    dlg.className = "lightbox";
    dlg.innerHTML = `<div class="lb-box"><img id="lb-img" alt=""><div class="lb-cap"><span id="lb-text"></span><button class="icon-btn" type="button" data-lb-close aria-label="Tutup foto">${ic("x")}</button></div></div>`;
    document.body.appendChild(dlg);
  }
  document.addEventListener("click", (e) => {
    const trg = e.target.closest("[data-lightbox]");
    if (trg) {
      dlg.querySelector("#lb-img").src = trg.dataset.lightbox;
      dlg.querySelector("#lb-img").alt = trg.dataset.caption || "Foto SMeKTa";
      dlg.querySelector("#lb-text").textContent = trg.dataset.caption || "";
      dlg.showModal();
      return;
    }
    if (e.target.closest("[data-lb-close]") || e.target === dlg) dlg.close();
  });
}
