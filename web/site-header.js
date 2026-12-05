/**
 * Header de sitio TUEP/TUPS — único componente para landing, wiki y sims.
 *
 * mountSiteHeader(el, opts)
 *   base, active
 *   menu, menuLabel          — botón ☰ (wiki)
 *   lang, langEs, langEn     — si hay langEs/langEn → enlaces; si no → botones i18n
 *   pdf, pdfLabel            — enlace PDF (wiki)
 */
import { mountSiteSearch } from "./site-search.js";

export function mountSiteHeader(el, opts = {}) {
  if (!el) return;
  const base = opts.base == null ? "./" : opts.base;
  const active = opts.active || null;
  const root = normalizeBase(base);
  const lang = opts.lang || document.documentElement.lang || "es";

  const link = (path, hash) => {
    if (root === "./" || root === "") {
      return hash ? `#${hash}` : path;
    }
    if (hash) return `${root}index.html#${hash}`;
    return `${root}${path}`;
  };

  const brandHref = root === "./" || root === "" ? "./" : root;
  const cls = (id) => (active === id ? ' class="is-active"' : "");
  const brandName = lang === "en" ? "TUPS" : "TUEP";
  const labels =
    lang === "en"
      ? {
          start: "Start",
          idea: "Idea",
          physics: "Physics",
          report: "Report",
          faq: "FAQ",
          contact: "Contact",
          wiki: "Wiki",
          sims: "Simulation",
          kernel: "Core",
        }
      : {
          start: "Empieza",
          idea: "Idea",
          physics: "Física",
          report: "Informe",
          faq: "FAQ",
          contact: "Contacto",
          wiki: "Wiki",
          sims: "Simulación",
          kernel: "Núcleo",
        };

  const menuBtn = opts.menu
    ? `<button type="button" class="wiki-menu-btn" data-wiki-menu aria-label="${escapeAttr(opts.menuLabel || "Menú")}" aria-expanded="false">☰</button>`
    : "";

  const useLangLinks = opts.langEs != null || opts.langEn != null;
  const esHref = opts.langEs || "#";
  const enHref = opts.langEn || "#";
  const esActive = lang === "es" ? " is-active" : "";
  const enActive = lang === "en" ? " is-active" : "";
  const navToggleLabel = lang === "en" ? "Open menu" : "Abrir menú";

  const langSwitch = useLangLinks
    ? `<div class="lang-switch" role="group" aria-label="Language">
        <a class="lang-btn${esActive}" href="${escapeAttr(esHref)}" hreflang="es">ES</a>
        <a class="lang-btn${enActive}" href="${escapeAttr(enHref)}" hreflang="en">EN</a>
      </div>`
    : `<div class="lang-switch" role="group" data-i18n-aria="lang.label" aria-label="Idioma">
        <button type="button" class="lang-btn is-active" data-lang="es" aria-pressed="true">ES</button>
        <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
      </div>`;

  const pdf =
    opts.pdf
      ? `<a class="header-pdf" href="${escapeAttr(opts.pdf)}" download="${escapeAttr(filenameFrom(opts.pdf))}" rel="noopener">${escapeHtml(opts.pdfLabel || "PDF")}</a>`
      : "";

  const githubLabel = lang === "en" ? "Clone repository on GitHub" : "Clonar repositorio en GitHub";
  const github = `<a class="header-github" href="https://github.com/JuanRuiz-erebror/espura" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(githubLabel)}" title="${escapeAttr(githubLabel)}">
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
        </svg>
      </a>`;

  el.innerHTML = `
<header class="top">
  <div class="top-shell">
    <div class="top-brand">
      ${menuBtn}
      <a class="brand" href="${brandHref}">
        <svg class="brand-tet" viewBox="0 0 120 110" width="22" height="20" aria-hidden="true" focusable="false">
          <path class="brand-tet-face a" d="M60 8 L108 92 L12 92 Z" />
          <path class="brand-tet-face b" d="M60 8 L60 55 L12 92 Z" />
          <path class="brand-tet-face c" d="M60 8 L60 55 L108 92 Z" />
          <path class="brand-tet-edge" d="M60 8 L108 92 L12 92 Z M60 8 L60 55 M60 55 L12 92 M60 55 L108 92" />
        </svg>
        <span class="brand-name" data-i18n="nav.brand">${brandName}</span>
      </a>
    </div>
    <nav class="top-nav" id="site-top-nav" aria-label="${brandName}">
      <a href="${link("", "camino")}" data-i18n="nav.start">${labels.start}</a>
      <a href="${link("", "idea")}" data-i18n="nav.foundations">${labels.idea}</a>
      <a href="${link("", "emerge")}" data-i18n="nav.physics">${labels.physics}</a>
      <a href="${link("", "informe")}" data-i18n="nav.report">${labels.report}</a>
      <a href="${link("", "faq")}" data-i18n="nav.faq">${labels.faq}</a>
      <a href="${link("", "contacto")}" data-i18n="nav.contact">${labels.contact}</a>
      <a href="${link("wiki/")}"${cls("wiki")} data-i18n="nav.wiki">${labels.wiki}</a>
      <a href="${link("simulations/")}"${cls("sims")} data-i18n="nav.sims">${labels.sims}</a>
      <a href="${link("kernel/")}"${cls("kernel")} data-i18n="nav.kernel">${labels.kernel}</a>
    </nav>
    <div class="top-tools">
      <div class="site-search-host" data-search-host></div>
      ${langSwitch}
      ${pdf}
      ${github}
      <button type="button" class="site-nav-btn" data-site-nav aria-controls="site-top-nav" aria-expanded="false" aria-label="${escapeAttr(navToggleLabel)}">
        <span class="site-nav-btn__bars" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</header>`.trim();

  wireSiteNav(el.querySelector(".top"));
  mountSiteSearch(el.querySelector("[data-search-host]"), {
    base: root,
    lang,
    lockLang: useLangLinks,
  });

  const gh = el.querySelector("a.header-github");
  if (gh) {
    gh.setAttribute("target", "_blank");
    gh.setAttribute("rel", "noopener noreferrer");
    gh.addEventListener("click", (e) => {
      const href = gh.getAttribute("href");
      if (!href) return;
      e.preventDefault();
      window.open(href, "_blank", "noopener,noreferrer");
    });
  }

  // Si i18n ya corrió (o el idioma guardado ≠ el del mount), sincronizar textos del header.
  const applyLang = typeof window.applyEspuraLang === "function" ? window.applyEspuraLang : null;
  if (applyLang) {
    const current = document.documentElement.lang || lang;
    applyLang(current);
  }
}

function wireSiteNav(top) {
  if (!top || top.dataset.navWired === "1") return;
  top.dataset.navWired = "1";
  const btn = top.querySelector("[data-site-nav]");
  const nav = top.querySelector(".top-nav");
  if (!btn || !nav) return;

  const setOpen = (open) => {
    top.classList.toggle("is-nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    const lang = document.documentElement.lang || "es";
    btn.setAttribute(
      "aria-label",
      open
        ? lang === "en"
          ? "Close menu"
          : "Cerrar menú"
        : lang === "en"
          ? "Open menu"
          : "Abrir menú"
    );
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!top.classList.contains("is-nav-open"));
  });

  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  document.addEventListener("click", (e) => {
    if (!top.classList.contains("is-nav-open")) return;
    if (e.target.closest(".top")) return;
    setOpen(false);
  });

  const mq = window.matchMedia("(min-width: 861px)");
  const onBp = () => {
    if (mq.matches) setOpen(false);
  };
  if (typeof mq.addEventListener === "function") mq.addEventListener("change", onBp);
  else if (typeof mq.addListener === "function") mq.addListener(onBp);
}

function normalizeBase(base) {
  if (!base || base === "./") return "./";
  return base.endsWith("/") ? base : `${base}/`;
}

function filenameFrom(href) {
  try {
    const clean = String(href).split(/[?#]/)[0];
    const parts = clean.split("/");
    return parts[parts.length - 1] || "download.pdf";
  } catch {
    return "download.pdf";
  }
}

function escapeAttr(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Automonte si hay #site-header con data-attrs */
export function autoMount() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const d = el.dataset;
  mountSiteHeader(el, {
    base: d.base || "./",
    active: d.active || null,
    menu: d.menu === "1" || d.menu === "true",
    menuLabel: d.menuLabel || null,
    lang: d.lang || document.documentElement.lang || "es",
    langEs: d.langEs,
    langEn: d.langEn,
    pdf: d.pdf || null,
    pdfLabel: d.pdfLabel || null,
  });
}

autoMount();

/**
 * Fuerza descarga de PDFs (informe, wiki) sin abrir el viewer del navegador.
 * Cubre: .pdf-dl, .header-pdf, .wiki-pdf-btn, .pdf-mini y cualquier a[download] a .pdf
 */
function initPdfForceDownload() {
  if (typeof document === "undefined") return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.(
      "a.pdf-dl, a.header-pdf, a.wiki-pdf-btn, a.pdf-mini, a[download][href*='.pdf']"
    );
    if (!a || !a.href) return;
    const href = a.getAttribute("href") || "";
    if (!/\.pdf($|[?#])/i.test(href)) return;
    e.preventDefault();
    e.stopPropagation();
    const name =
      a.getAttribute("download") ||
      filenameFrom(href) ||
      "espura.pdf";
    fetch(a.href)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const tmp = document.createElement("a");
        tmp.href = url;
        tmp.download = name;
        tmp.rel = "noopener";
        document.body.appendChild(tmp);
        tmp.click();
        tmp.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      })
      .catch(() => {
        // Fallback: navegación directa (algunos orígenes bloquean fetch)
        const tmp = document.createElement("a");
        tmp.href = a.href;
        tmp.download = name;
        tmp.rel = "noopener";
        document.body.appendChild(tmp);
        tmp.click();
        tmp.remove();
      });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPdfForceDownload);
} else {
  initPdfForceDownload();
}
