/**
 * Buscador global Espura — dropdown sobre search-index.json
 * mountSiteSearch(host, { base, lang })
 */

const INDEX_CACHE = new Map();
const MAX_RESULTS = 10;

function searchLabels(lang) {
  return lang === "en"
    ? {
        placeholder: "Search wiki, FAQ…",
        aria: "Search PureSpace",
        empty: "No matches",
        hint: "Type to search",
        wiki: "Wiki",
        faq: "FAQ",
        web: "Site",
        sims: "Sim",
      }
    : {
        placeholder: "Buscar wiki, FAQ…",
        aria: "Buscar en PureSpace",
        empty: "Sin resultados",
        hint: "Escribe para buscar",
        wiki: "Wiki",
        faq: "FAQ",
        web: "Web",
        sims: "Sim",
      };
}

function resolveLang(preferred) {
  try {
    const stored = localStorage.getItem("espura-lang");
    if (stored === "es" || stored === "en") return stored;
  } catch {
    /* ignore */
  }
  return preferred || document.documentElement.lang || "es";
}

export function mountSiteSearch(host, opts = {}) {
  if (!host) return;
  if (host.dataset.searchMounted === "1") return;
  host.dataset.searchMounted = "1";

  const root = normalizeBase(opts.base == null ? "./" : opts.base);
  const lockLang = Boolean(opts.lockLang);
  let lang = lockLang && (opts.lang === "es" || opts.lang === "en")
    ? opts.lang
    : resolveLang(opts.lang);
  let labels = searchLabels(lang);
  let items = [];
  let active = -1;
  let open = false;
  let indexData = null;
  let wrap;
  let input;
  let drop;

  const indexUrl = `${root}search-index.json`;

  const applyLangItems = () => {
    items = Array.isArray(indexData?.[lang])
      ? indexData[lang]
      : Array.isArray(indexData?.es)
        ? indexData.es
        : [];
  };

  const setOpen = (v) => {
    if (!wrap || !input || !drop) return;
    open = v;
    drop.hidden = !v;
    input.setAttribute("aria-expanded", v ? "true" : "false");
    wrap.classList.toggle("is-open", v);
  };

  const syncActive = () => {
    if (!drop) return;
    const optsEl = [...drop.querySelectorAll(".site-search__item")];
    optsEl.forEach((el, i) => {
      const on = i === active;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
      if (on) el.scrollIntoView({ block: "nearest" });
    });
  };

  const go = (el) => {
    const href = el?.getAttribute("data-href");
    if (!href) return;
    setOpen(false);
    input?.blur();
    window.location.href = href;
  };

  const render = (q) => {
    if (!drop || !input || !wrap) return;
    const query = String(q || "").trim();
    if (!query) {
      drop.innerHTML = `<p class="site-search__hint">${escapeHtml(labels.hint)}</p>`;
      setOpen(true);
      active = -1;
      return;
    }
    const hits = searchItems(items, query).slice(0, MAX_RESULTS);
    if (!hits.length) {
      drop.innerHTML = `<p class="site-search__empty">${escapeHtml(labels.empty)}</p>`;
      setOpen(true);
      active = -1;
      return;
    }
    drop.innerHTML = hits
      .map((hit, i) => {
        const kindLabel =
          hit.kind === "faq"
            ? labels.faq
            : hit.kind === "sims"
              ? labels.sims
              : hit.kind === "web"
                ? labels.web
                : labels.wiki;
        const href = resolveHref(root, hit.href);
        return `<button type="button" class="site-search__item" role="option" id="site-search-opt-${i}" data-href="${escapeAttr(href)}" aria-selected="${i === 0 ? "true" : "false"}">
          <span class="site-search__kind">${escapeHtml(kindLabel)}</span>
          <span class="site-search__title">${highlight(hit.title, query)}</span>
          <span class="site-search__group">${escapeHtml(hit.group || "")}</span>
        </button>`;
      })
      .join("");
    setOpen(true);
    active = 0;
    syncActive();
  };

  const onInput = () => render(input.value);
  const onFocus = () => {
    if (input.value.trim() || items.length) render(input.value);
  };
  const onKey = (e) => {
    const optsEl = [...drop.querySelectorAll(".site-search__item")];
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) render(input.value);
      if (!optsEl.length) return;
      active = (active + 1) % optsEl.length;
      syncActive();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!optsEl.length) return;
      active = (active - 1 + optsEl.length) % optsEl.length;
      syncActive();
    } else if (e.key === "Enter") {
      if (open && optsEl[active]) {
        e.preventDefault();
        go(optsEl[active]);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
      } else {
        input.blur();
      }
    }
  };
  const onDropPick = (e) => {
    const item = e.target.closest(".site-search__item");
    if (!item) return;
    e.preventDefault();
    go(item);
  };

  const bind = () => {
    wrap = host.querySelector("[data-site-search]");
    input = host.querySelector(".site-search__input");
    drop = host.querySelector(".site-search__drop");
    if (!wrap || !input || !drop) return;
    input.addEventListener("input", onInput);
    input.addEventListener("focus", onFocus);
    input.addEventListener("keydown", onKey);
    drop.addEventListener("mousedown", onDropPick);
    drop.addEventListener("click", onDropPick);
  };

  const paint = (keepQuery) => {
    const prev = keepQuery && input ? input.value : "";
    host.innerHTML = `
    <div class="site-search" data-site-search>
      <label class="site-search__label visually-hidden" for="site-search-input">${escapeHtml(labels.aria)}</label>
      <div class="site-search__field">
        <svg class="site-search__icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M11.5 10.4l3.2 3.2a.75.75 0 11-1.06 1.06l-3.2-3.2a6 6 0 111.06-1.06zM6.5 11a4.5 4.5 0 100-9 4.5 4.5 0 000 9z"/>
        </svg>
        <input id="site-search-input" class="site-search__input" type="search" autocomplete="off" spellcheck="false"
          placeholder="${escapeAttr(labels.placeholder)}" aria-label="${escapeAttr(labels.aria)}"
          aria-controls="site-search-list" aria-expanded="false" aria-autocomplete="list" role="combobox" />
      </div>
      <div class="site-search__drop" id="site-search-list" role="listbox" hidden></div>
    </div>`.trim();
    bind();
    if (prev) {
      input.value = prev;
      render(prev);
    }
  };

  paint(false);

  loadIndex(indexUrl).then((data) => {
    indexData = data;
    applyLangItems();
  });

  document.addEventListener("click", (e) => {
    if (!wrap || !wrap.contains(e.target)) setOpen(false);
  });

  if (!lockLang) {
    window.addEventListener("espura:lang", (e) => {
      const next = e?.detail?.lang || resolveLang(lang);
      if (next !== "es" && next !== "en") return;
      if (next === lang) return;
      lang = next;
      labels = searchLabels(lang);
      applyLangItems();
      paint(true);
    });
  }
}

function searchItems(items, query) {
  const parts = normalize(query).split(/\s+/).filter(Boolean);
  if (!parts.length) return [];
  const scored = [];
  for (const item of items) {
    const titleN = normalize(item.title || "");
    const groupN = normalize(item.group || "");
    const kw = (item.keywords || []).map(normalize);
    const hay = [titleN, groupN, ...kw].join(" ");
    let score = 0;
    let ok = true;
    for (const p of parts) {
      if (!hay.includes(p)) {
        ok = false;
        break;
      }
      if (titleN.startsWith(p)) score += 40;
      else if (titleN.includes(p)) score += 24;
      else if (kw.some((k) => k.startsWith(p))) score += 16;
      else score += 8;
    }
    if (!ok) continue;
    if (item.kind === "wiki") score += 3;
    if (item.kind === "faq") score += 1;
    scored.push({ item, score });
  }
  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.map((s) => s.item);
}

function loadIndex(url) {
  if (INDEX_CACHE.has(url)) return INDEX_CACHE.get(url);
  const p = fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .catch(() => ({ es: [], en: [] }));
  INDEX_CACHE.set(url, p);
  return p;
}

function resolveHref(base, href) {
  if (!href) return base;
  if (/^https?:\/\//i.test(href)) return href;
  if (base === "./" || base === "") return href;
  return `${base}${href}`;
}

function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ᵢⱼ]/g, "i")
    .replace(/ℓ/g, "l")
    .replace(/σ/g, "sigma")
    .replace(/ψ/g, "psi")
    .replace(/τ/g, "tau")
    .replace(/[–—]/g, "-");
}

function highlight(title, query) {
  const safe = escapeHtml(title);
  const parts = normalize(query).split(/\s+/).filter((p) => p.length >= 2);
  if (!parts.length) return safe;
  let out = safe;
  for (const p of parts) {
    const re = new RegExp(`(${escapeRegExp(p)})`, "ig");
    out = out.replace(re, "<mark>$1</mark>");
  }
  return out;
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeBase(base) {
  if (!base || base === "./") return "./";
  return base.endsWith("/") ? base : `${base}/`;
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

/** Abre el <details> FAQ si la URL tiene #faq-qN */
export function openFaqFromHash() {
  const hash = location.hash || "";
  const m = hash.match(/^#faq-q(\d+)$/);
  if (!m) return;
  const el = document.getElementById(`faq-q${m[1]}`);
  if (!el || el.tagName !== "DETAILS") return;
  el.open = true;
  requestAnimationFrame(() => {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", openFaqFromHash);
  } else {
    openFaqFromHash();
  }
  window.addEventListener("hashchange", openFaqFromHash);
}
