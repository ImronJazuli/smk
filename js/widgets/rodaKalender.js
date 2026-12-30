/**
 * Rotating 12-Month Academic Calendar Wheel (gapura® Bali .kal #roda)
 */
import { AGENDA_BULAN } from "../data/smekta.js?v=13";

export function mountRodaKalender(selector = "#kalender-mount") {
  const host = document.querySelector(selector);
  if (!host) return;
  let active = 0;

  const ticks = AGENDA_BULAN.map((m, i) => {
    const ang = i * 30;
    return `<g transform="rotate(${ang} 130 130)">
      <line x1="130" y1="10" x2="130" y2="26" stroke="${i % 3 === 0 ? "#f7c00b" : "#efe5df"}" stroke-width="${i % 3 === 0 ? 3 : 1.5}"/>
      <text x="130" y="44" text-anchor="middle" fill="#faf7f0" font-size="11" font-weight="700" font-family="Gabarito,Segoe UI,sans-serif">${m.bln}</text>
    </g>`;
  }).join("");

  host.innerHTML = `
    <div class="kal-panel">
      <div class="tumpal-rim" aria-hidden="true"></div>
      <div class="kal-grid">
        <div class="kal-wheel">
          <div class="kal-needle" aria-hidden="true"></div>
          <div class="kal-wheel-spin">
            <svg id="roda-svg" viewBox="0 0 260 260" width="360" height="360" role="img" aria-label="Roda kalender akademik 12 bulan SMeKTa">
            <g id="roda-ring">
              <circle cx="130" cy="130" r="120" fill="none" stroke="#f7c00b" stroke-width="2.5" stroke-opacity="0.8"/>
              <circle cx="130" cy="130" r="96" fill="none" stroke="#efe5df" stroke-width="1" stroke-dasharray="4 5"/>
              ${ticks}
            </g>
            <circle cx="130" cy="130" r="46" fill="#8e0716" stroke="#f7c00b" stroke-width="2.5"/>
            <text x="130" y="126" text-anchor="middle" fill="#faf7f0" font-size="14" font-weight="800" font-family="Gabarito,Segoe UI,sans-serif">2026</text>
            <text x="130" y="143" text-anchor="middle" fill="#f7c00b" font-size="10" font-weight="700" font-family="Gabarito,Segoe UI,sans-serif">TA 26/27</text>
          </svg>
          </div>
        </div>
        <div>
          <span class="badge">Kalender Akademik SMeKTa</span>
          <h2 id="kal-title" style="font-size:clamp(1.6rem,3vw,2.4rem);font-weight:800;margin-top:12px;">${AGENDA_BULAN[0].bln} · ${AGENDA_BULAN[0].judul}</h2>
          <p id="kal-desc" style="color:var(--on-panel-2);margin-top:10px;max-width:56ch;">${AGENDA_BULAN[0].ket}</p>
          <div class="kal-months" role="group" aria-label="Pilih bulan kalender">
            ${AGENDA_BULAN.map((m, i) => `<button class="kal-btn${i === 0 ? " is-active" : ""}" type="button" data-bln="${i}">${m.bln}</button>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  host.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bln]");
    if (!btn) return;
    active = Number(btn.dataset.bln);
    const ring = host.querySelector("#roda-ring");
    if (ring) ring.style.setProperty("--kal-base", `${-active * 30}deg`);
    host.querySelector("#kal-title").textContent = `${AGENDA_BULAN[active].bln} · ${AGENDA_BULAN[active].judul}`;
    host.querySelector("#kal-desc").textContent = AGENDA_BULAN[active].ket;
    host.querySelectorAll("[data-bln]").forEach((b) => b.classList.toggle("is-active", b === btn));
  });
}
