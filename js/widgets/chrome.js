/**
 * Shared Site Chrome (Header Songket, Mobile Dock + Bottom Sheet, Footer Hatched Wordmark)
 * 1:1 equivalent to React <SiteHeader />, <MobileDock />, and <SiteFooter />.
 */
import { SEKOLAH } from "../data/smekta.js?v=13";

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda", href: "index.html", sub: "Halaman utama", icon: "rumah" },
  { id: "profil", label: "Profil", href: "profil.html", sub: "Kepsek, Visi & Guru", icon: "book" },
  { id: "jurusan", label: "Jurusan", href: "jurusan.html", sub: "TPFL–APAT", icon: "jadwal" },
  { id: "ekskul", label: "Ekskul", href: "ekskul.html", sub: "12 klub & LDKS", icon: "ekskul" },
  { id: "prestasi", label: "Prestasi", href: "prestasi.html", sub: "LKS, MoLis & Berita", icon: "award" },
  { id: "fasilitas", label: "Fasilitas", href: "fasilitas.html", sub: "Bengkel & Galeri", icon: "camera" },
  { id: "bkk", label: "BKK", href: "bkk.html", sub: "14 Mitra DUDI", icon: "briefcase" },
  { id: "spmb", label: "SPMB", href: "spmb.html", sub: "Karcis & Kontak", icon: "pin" },
];

const SVG_ICONS = {
  rumah: '<path d="M3 12l9-8 9 8 M5 10.5V20h14v-9.5 M10 20v-5h4v5"/>',
  jadwal: '<path d="M12 3l9 5-9 5-9-5 9-5z M3 13l9 5 9-5 M3 17l9 5 9-5"/>',
  ekskul: '<path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z M12 8.2l1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z"/>',
  menu: '<path d="M4 4h7v7H4z M15 5.5h5 M15 10h5 M4 15.5h16 M4 20h10"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  award: '<circle cx="12" cy="8" r="5"/><path d="M8.5 12.5L7 21l5-2.8L17 21l-1.5-8.5"/>',
  camera: '<path d="M3 7h4l2-2h6l2 2h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2 M3 12h18"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/>',
  ne: '<path d="M7 17L17 7 M9 7h8v8"/>',
  x: '<path d="M6 6l12 12 M18 6L6 18"/>',
};

export function ic(name, cls = "") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG_ICONS[name] || SVG_ICONS.ne}</svg>`;
}

export function mountChrome(activePage = "beranda") {
  // 1. Header Songket
  const headerMount = document.querySelector("#site-header");

  if (headerMount) {
    headerMount.className = "site-header";
    headerMount.innerHTML = `
      <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>
      <div class="header-inner wrap">
        <a class="brand" href="index.html">
          <img src="assets/img/logo_hd.webp" alt="Logo SMK Negeri 1 Tanjunganom" width="38" height="52">
          <span class="brand-txt"><strong>${SEKOLAH.akronim}</strong><span>${SEKOLAH.nama}</span></span>
        </a>
        <nav class="site-nav" aria-label="Navigasi utama">
          ${NAV_ITEMS.map((item) => `<a class="nav-link" href="${item.href}"${item.id === activePage ? ' aria-current="page"' : ""}>${item.label}</a>`).join("")}
        </nav>
        <div class="header-end">
          <button class="icon-btn theme-btn" type="button" data-theme-toggle aria-label="Ganti mode terang atau gelap">
            ${ic("moon", "ic-moon")}${ic("sun", "ic-sun")}
          </button>
          <a class="tombol tombol--gold tombol--sm" href="spmb.html">Rakit Jalur SPMB</a>
          <button class="icon-btn menu-toggle" type="button" data-open-sheet aria-label="Buka menu navigasi">
            ${ic("menu")}
          </button>
        </div>
      </div>
      <div class="songket-bar" aria-hidden="true">
        <svg class="songket-svg" preserveAspectRatio="none">
          <rect class="sk-hem-bg" x="0" y="0" width="100%" height="5" fill="#8e0716"></rect>
          <line x1="0" y1="0.8" x2="100%" y2="0.8" stroke="#f7c00b" stroke-width="1.4"></line>
          <line x1="0" y1="4.6" x2="100%" y2="4.6" stroke="#d4c6ac" stroke-width="1"></line>
          <path class="sk-knots" fill="#f7c00b"></path>
          <path class="sk-teal" fill="#3a0f16" stroke="#1d1a1c" stroke-width="0.6"></path>
          <path class="sk-maroon" fill="#8e0716" stroke="#1d1a1c" stroke-width="0.6"></path>
          <path class="sk-obsidian" fill="#1d1a1c" stroke="#1d1a1c" stroke-width="0.6"></path>
          <path class="sk-stitch-gold" fill="none" stroke="#f7c00b" stroke-width="1.1"></path>
          <path class="sk-stitch-cream" fill="none" stroke="#d4c6ac" stroke-width="1.1"></path>
          <path class="sk-seeds-gold" fill="#f7c00b"></path>
          <path class="sk-seeds-cream" fill="#d4c6ac"></path>
          <path class="sk-beads" fill="#b81f2d" stroke="#1d1a1c" stroke-width="0.5"></path>
          <path class="sk-beads-gold" fill="#f7c00b" stroke="#1d1a1c" stroke-width="0.5"></path>
          <g class="sk-ptr">
            <polygon points="-20,4.5 20,4.5 0,34" fill="#f7c00b" stroke="#1a1416" stroke-width="1.1"></polygon>
            <polygon points="-13,4.5 13,4.5 0,26" fill="#de9e00" opacity="0.72"></polygon>
            <polygon points="-8,4.5 8,4.5 0,19" fill="#8e0716"></polygon>
            <polygon points="0,7.5 3.4,11.5 0,15.5 -3.4,11.5" fill="#f7c00b"></polygon>
            <line x1="0" y1="34" x2="0" y2="39.5" stroke="#8e0716" stroke-width="1.6"></line>
            <circle cx="0" cy="41.5" r="5.8" fill="#f7c00b" opacity="0.28"></circle>
            <circle cx="0" cy="41.5" r="3.4" fill="#8e0716" stroke="#f7c00b" stroke-width="1.2"></circle>
          </g>
        </svg>
      </div>
    `;
  }

  // 2. Footer Hatched Wordmark
  const footerMount = document.querySelector("#site-footer");
  if (footerMount) {
    footerMount.className = "site-footer";
    footerMount.innerHTML = `
      <div class="foot-stripe" aria-hidden="true"></div>
      <div class="wrap">
        <div class="foot-grid">
          <div class="foot-col">
            <h3>${SEKOLAH.nama}</h3>
            <p style="color:var(--on-panel-2);font-size:0.9rem;max-width:34ch;">
              NPSN ${SEKOLAH.npsn} · Akreditasi ${SEKOLAH.akreditasi}<br>
              ${SEKOLAH.alamat}<br>
              <strong style="color:var(--mangga);">${SEKOLAH.telepon}</strong> · ${SEKOLAH.jamLayanan}
            </p>
            <p style="margin-top:8px;font-size:0.84rem;color:var(--lumut);">${SEKOLAH.email}</p>
          </div>
          <div class="foot-col">
            <h3>Sekolah</h3>
            <ul>
              <li><a href="profil.html">Profil &amp; Sambutan</a></li>
              <li><a href="profil.html#visi">Visi &amp; Misi BERKIBAR</a></li>
              <li><a href="profil.html#guru">Guru &amp; Staf (${SEKOLAH.statistik.guru})</a></li>
              <li><a href="profil.html#batik">Batik &amp; Seragam Khas</a></li>
            </ul>
          </div>
          <div class="foot-col">
            <h3>Vokasi</h3>
            <ul>
              <li><a href="jurusan.html">7 Jurusan (TPFL–APAT)</a></li>
              <li><a href="fasilitas.html">Fasilitas &amp; Bengkel</a></li>
              <li><a href="ekskul.html">Ekstrakurikuler (12)</a></li>
              <li><a href="prestasi.html">Prestasi &amp; MoLis</a></li>
            </ul>
          </div>
          <div class="foot-col">
            <h3>Layanan &amp; Kanal</h3>
            <ul>
              <li><a href="bkk.html">BKK &amp; Mitra Industri</a></li>
              <li><a href="spmb.html">Simulator SPMB Jatim</a></li>
              <li><a href="${SEKOLAH.sosmed.instagram}" target="_blank" rel="noopener">Instagram @smektaofficial</a></li>
              <li><a href="${SEKOLAH.sosmed.youtube}" target="_blank" rel="noopener">YouTube @SMeKTaChannel</a></li>
            </ul>
          </div>
        </div>
        <div class="foot-mark-row">
          <div class="foot-mark" aria-hidden="true">SMeKTa</div>
          <div class="foot-motto">
            <p class="serif">Kota Angin · Nganjuk</p>
            <p style="color:var(--mangga);font-size:0.82rem;font-weight:700;letter-spacing:0.06em;">EST. 2011 · AKREDITASI A · ${SEKOLAH.tagline}</p>
          </div>
        </div>
        <div class="foot-bottom">
          <p>© 2026 ${SEKOLAH.nama} · #SMeKTa #${SEKOLAH.tagline.replace(/\s+/g, "")}</p>
          <a href="#top" style="color:var(--mangga);font-weight:700;text-decoration:none;">Kembali ke gerbang ↑</a>
        </div>
      </div>
    `;
  }

  // 3. Mobile Dock Gapura Mini + Bottom Sheet Dialog
  if (!document.querySelector(".mobile-dock")) {
    const dock = document.createElement("nav");
    dock.className = "mobile-dock";
    dock.setAttribute("aria-label", "Navigasi mobile");
    dock.innerHTML = `
      <a class="dock-item" href="index.html"${activePage === "beranda" ? ' aria-current="page"' : ""}>${ic("rumah")}<span>Beranda</span></a>
      <a class="dock-item" href="jurusan.html"${activePage === "jurusan" ? ' aria-current="page"' : ""}>${ic("jadwal")}<span>Jurusan</span></a>
      <a class="dock-item" href="ekskul.html"${activePage === "ekskul" ? ' aria-current="page"' : ""}>${ic("ekskul")}<span>Ekskul</span></a>
      <button class="dock-item" type="button" data-open-sheet>${ic("menu")}<span>Menu</span></button>
    `;
    document.body.appendChild(dock);

    const dlg = document.createElement("dialog");
    dlg.className = "sheet-dialog";
    dlg.id = "mobile-sheet";
    dlg.innerHTML = `
      <div class="sheet-panel">
        <div class="sheet-handle"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="font-size:1.3rem;font-weight:800;">Jelajahi ${SEKOLAH.akronim}</h2>
          <button class="icon-btn" type="button" data-close-sheet aria-label="Tutup menu" style="background:var(--surface-soft);color:var(--ink);border-color:var(--garis-kuat);">${ic("x")}</button>
        </div>
        <div class="sheet-grid">
          ${NAV_ITEMS.map((item) => `<a class="sheet-link" href="${item.href}"><strong>${item.label}</strong><span>${item.sub}</span></a>`).join("")}
        </div>
        <div style="padding:14px;border-radius:14px;background:var(--panel);color:var(--on-panel);display:grid;gap:8px;">
          <strong style="font-size:0.78rem;color:var(--mangga);letter-spacing:0.05em;">PORTAL SEKOLAH</strong>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${SEKOLAH.portals.map((p) => `<a href="${p.url}" target="_blank" rel="noopener" style="font-size:0.8rem;color:var(--on-panel);background:rgb(255 255 255 / 0.12);padding:5px 10px;border-radius:999px;text-decoration:none;">${p.nama}</a>`).join("")}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(dlg);

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-sheet]")) dlg.showModal();
      if (e.target.closest("[data-close-sheet]") || e.target === dlg) dlg.close();
    });
  }
}
