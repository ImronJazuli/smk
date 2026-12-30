/**
 * Karcis Simulator Jalur SPMB Jatim 2026 (gapura® Bali .karcis + Arunika Berkas Checklist)
 * Pengganti Slip Biaya karena SMKN 1 Tanjunganom adalah SMK Negeri bebas SPP reguler.
 */
import { SPMB_JALUR, JURUSAN, SEKOLAH } from "../data/smekta.js?v=12";

export function mountKarcisSpmb(selector = "#karcis-mount") {
  const host = document.querySelector(selector);
  if (!host) return;

  const urlJ = (new URLSearchParams(window.location.search).get("j") || "").toUpperCase();
  const state = {
    jalurId: "akademik",
    pilihan: urlJ && JURUSAN.some((j) => j.kode === urlJ) ? [urlJ, urlJ === "TJKT" ? "DKV" : "TJKT"] : ["TKR", "TJKT"],
    checked: new Set(["Rapor Sem. 1–5", "Kartu Keluarga (KK)"]),
  };

  const render = (animateStub = false) => {
    const jalur = SPMB_JALUR.find((j) => j.id === state.jalurId) || SPMB_JALUR[0];
    const done = jalur.berkas.filter((b) => state.checked.has(b)).length;
    const pct = Math.round((done / jalur.berkas.length) * 100);

    host.innerHTML = `
      <form class="karcis" id="form-karcis" onsubmit="return false;">
        <div class="karcis-pilih">
          <div>
            <h3 style="font-size:1.15rem;font-weight:800;margin-bottom:10px;">1. Pilih Jalur SPMB Jawa Timur 2026</h3>
            <div class="chips" role="group" aria-label="Pilih jalur SPMB">
              ${SPMB_JALUR.map((j) => `<button class="chip" type="button" data-jalur="${j.id}" aria-pressed="${j.id === state.jalurId}">${j.nama} · ${j.kuota}%</button>`).join("")}
            </div>
            <p style="font-size:0.88rem;color:var(--ink-2);margin-top:8px;">${jalur.desc}</p>
          </div>
          <div>
            <h3 style="font-size:1.15rem;font-weight:800;margin-bottom:10px;">2. Pilih Konsentrasi Keahlian (Maks. 2)</h3>
            <div class="chips" role="group" aria-label="Pilih jurusan">
              ${JURUSAN.map((j) => `<button class="chip" type="button" data-jur="${j.kode}" aria-pressed="${state.pilihan.includes(j.kode)}">${j.kode}</button>`).join("")}
            </div>
          </div>
          <div>
            <h3 style="font-size:1.15rem;font-weight:800;margin-bottom:10px;">3. Checklist Berkas Wajib</h3>
            <div class="berkas-grid">
              ${jalur.berkas.map((b) => `<label class="berkas-check"><input type="checkbox" data-berkas="${b}"${state.checked.has(b) ? " checked" : ""}><span>${b}</span></label>`).join("")}
            </div>
          </div>
        </div>
        <div class="karcis-stub">
          <div class="${animateStub ? "is-sobek" : ""}" style="display:grid;gap:14px;">
            <span class="badge">${jalur.tahap} · Kuota ${jalur.kuota}%</span>
            <h3 style="font-size:1.55rem;font-weight:800;line-height:1.12;">${jalur.nama}</h3>
            <div class="karcis-meta">
              <div class="karcis-row"><span>Pilihan 1</span><strong>${state.pilihan[0] || "Belum dipilih"}</strong></div>
              <div class="karcis-row"><span>Pilihan 2</span><strong>${state.pilihan[1] || "-"}</strong></div>
              <div class="karcis-row"><span>Berkas Siap</span><strong class="num">${done} / ${jalur.berkas.length} (${pct}%)</strong></div>
              <div class="karcis-row"><span>SPP Reguler</span><strong>Gratis (SMK Negeri)</strong></div>
            </div>
          </div>
          <div style="display:grid;gap:10px;">
            <button class="tombol tombol--gold" type="button" id="copy-karcis">Salin Ringkasan Karcis</button>
            <a href="${SEKOLAH.sosmed.spmbHub}" target="_blank" rel="noopener" style="text-align:center;font-size:0.84rem;color:var(--on-panel-2);">Buka Hub Resmi s.id/SMEKTA ↗</a>
          </div>
        </div>
      </form>
    `;
  };

  render(false);

  host.addEventListener("click", (e) => {
    const jb = e.target.closest("[data-jalur]");
    if (jb) {
      state.jalurId = jb.dataset.jalur;
      render(true);
      return;
    }
    const jrb = e.target.closest("[data-jur]");
    if (jrb) {
      const code = jrb.dataset.jur;
      if (state.pilihan.includes(code)) {
        if (state.pilihan.length > 1) state.pilihan = state.pilihan.filter((x) => x !== code);
      } else {
        state.pilihan = state.pilihan.length >= 2 ? [state.pilihan[1], code] : [...state.pilihan, code];
      }
      render(true);
      return;
    }
    if (e.target.closest("#copy-karcis")) {
      const jalur = SPMB_JALUR.find((j) => j.id === state.jalurId) || SPMB_JALUR[0];
      const text = `Ringkasan SPMB SMKN 1 Tanjunganom\nJalur: ${jalur.nama} (${jalur.tahap}, kuota ${jalur.kuota}%)\nPilihan: ${state.pilihan.join(", ")}\nBerkas siap: ${jalur.berkas.filter((b) => state.checked.has(b)).length}/${jalur.berkas.length}\nPortal: ${SEKOLAH.sosmed.spmbJatim}`;
      navigator.clipboard?.writeText(text).catch(() => {});
      const btn = host.querySelector("#copy-karcis");
      if (btn) {
        btn.textContent = "Ringkasan Disalin ✓";
        setTimeout(() => { btn.textContent = "Salin Ringkasan Karcis"; }, 1800);
      }
    }
  });

  host.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-berkas]");
    if (!cb) return;
    if (cb.checked) state.checked.add(cb.dataset.berkas);
    else state.checked.delete(cb.dataset.berkas);
    render(true);
  });
}
