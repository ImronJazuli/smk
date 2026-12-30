/**
 * Theme Toggle (Siang / Malam Dusk)
 * Implements Modern Web Guidance two-state override + radial document.startViewTransition()
 * (from Mirador & gapura® Bali references).
 */
const STORAGE_KEY = "smekta-color-scheme";

function getSystemDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(theme) {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const effectiveDark = theme === "dark" || (theme === "system" && getSystemDark());
  root.dataset.theme = effectiveDark ? "dusk" : "light";
  if (meta) {
    meta.content = theme === "system" ? "light dark" : theme;
  }
}

export function initThemeToggle() {
  const stored = safeGet(STORAGE_KEY) || "light";
  applyTheme(stored);

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-theme-toggle]");
    if (!btn) return;
    const isCurrentlyDark = document.documentElement.dataset.theme === "dusk";
    const target = isCurrentlyDark ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const commit = () => {
      safeSet(STORAGE_KEY, target);
      applyTheme(target);
      btn.setAttribute("aria-label", target === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    };

    if (!document.startViewTransition || reduce) {
      commit();
      return;
    }

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.documentElement.classList.add("is-vt-theme");

    const vt = document.startViewTransition(commit);
    vt.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {});
    vt.finished.finally(() => document.documentElement.classList.remove("is-vt-theme"));
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) applyTheme(e.newValue || "light");
  });
}

function safeGet(k) {
  try { return localStorage.getItem(k); } catch { return null; }
}
function safeSet(k, v) {
  try { localStorage.setItem(k, v); } catch { /* ignore */ }
}
