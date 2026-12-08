/**
 * Buscador global TUEP / TUPS — dropdown sobre search-index.json
 * mountSiteSearch(host, { base, lang })
 */

const INDEX_CACHE = new Map();
const MAX_RESULTS = 10;

function searchLabels(lang) {
  return lang === "en"
    ? {
        placeholder: "Search wiki, FAQ…",
        aria: "Search site",
        empty: "No matches",
        hint: "Type to search",
        wiki: "Wiki",
        faq: "FAQ",
        web: "Site",
        sims: "Sim",
      }
    : {
        placeholder: "Buscar wiki, FAQ…",
        aria: "Buscar en el sitio",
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
    const stored = localStorage.getItem("tuep-lang");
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
    window.addEventListener("tuep:lang", (e) => {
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

/** Sinónimos / faltas habituales → formas canónicas del índice */
const QUERY_SYNONYMS = {
  plank: ["planck"],
  planc: ["planck"],
  planka: ["planck"],
  planaq: ["planck"],
  deltat: ["deltatau", "tau", "ciclo"],
  "delta-tau": ["deltatau", "tau", "ciclo"],
  tp: ["planck", "deltatau", "tau"],
  t_p: ["planck", "deltatau", "tau"],
  disfenoid: ["disfenoides", "disphenoid"],
  disphenoid: ["disfenoides", "disphenoid"],
  tetraedro: ["disfenoides", "tetrahedron"],
  lorenz: ["lorentz"],
  relativdad: ["relatividad", "relativity"],
  gravitat: ["gravedad", "gravity"],
  falsabiliadad: ["falsabilidad", "falsifiability"],
};

const STOP = new Set([
  "de",
  "del",
  "la",
  "el",
  "los",
  "las",
  "un",
  "una",
  "y",
  "o",
  "en",
  "a",
  "al",
  "the",
  "of",
  "and",
  "or",
  "to",
  "for",
  "in",
  "on",
]);

function expandQueryParts(query) {
  const raw = normalize(query)
    .replace(/[_/]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const parts = [];
  const seen = new Set();
  const push = (t) => {
    if (!t || STOP.has(t) || seen.has(t)) return;
    seen.add(t);
    parts.push(t);
  };
  for (const p of raw) {
    push(p);
    const syn = QUERY_SYNONYMS[p];
    if (syn) syn.forEach(push);
  }
  // “tiempo … plank/planck” → también buscar ciclo / Δτ
  const joined = raw.join(" ");
  if (/\btiempo\b/.test(joined) && /\bplanc?k?\b/.test(joined)) {
    ["planck", "ciclo", "ciclos", "deltatau", "tau", "presente"].forEach(push);
  }
  if (/\bplanck\s*time\b|\btime\s*of\s*planck\b/.test(joined)) {
    ["planck", "cycle", "cycles", "deltatau", "tau"].forEach(push);
  }
  return parts.length ? parts : raw.filter((t) => !STOP.has(t));
}

function editDistance(a, b) {
  if (a === b) return 0;
  const n = a.length;
  const m = b.length;
  if (!n) return m;
  if (!m) return n;
  if (Math.abs(n - m) > 2) return 99;
  let prev = new Array(m + 1);
  let cur = new Array(m + 1);
  for (let j = 0; j <= m; j++) prev[j] = j;
  for (let i = 1; i <= n; i++) {
    cur[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= m; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    [prev, cur] = [cur, prev];
  }
  return prev[m];
}

/** 0..1 similitud token↔token (exacto, prefijo, 1–2 erratas) */
function tokenSimilarity(q, t) {
  if (!q || !t) return 0;
  if (q === t) return 1;
  if (t.startsWith(q) && q.length >= 3) return 0.92;
  if (q.startsWith(t) && t.length >= 3) return 0.82;
  if (t.includes(q) && q.length >= 4) return 0.7;
  if (q.includes(t) && t.length >= 4) return 0.62;
  const maxLen = Math.max(q.length, t.length);
  if (maxLen < 4) return 0;
  const d = editDistance(q, t);
  if (d === 1 && maxLen >= 4) return 0.78;
  if (d === 2 && maxLen >= 6) return 0.55;
  return 0;
}

function bestTokenHit(queryToken, titleWords, kw) {
  let best = 0;
  for (const w of titleWords) {
    best = Math.max(best, tokenSimilarity(queryToken, w));
    if (best >= 0.99) return best;
  }
  for (const w of kw) {
    best = Math.max(best, tokenSimilarity(queryToken, w));
    if (best >= 0.99) return best;
  }
  return best;
}

function searchItems(items, query) {
  const parts = expandQueryParts(query);
  if (!parts.length) return [];
  const scored = [];
  for (const item of items) {
    const titleN = normalize(item.title || "");
    const groupN = normalize(item.group || "");
    const kw = (item.keywords || []).map(normalize);
    const hay = [titleN, groupN, ...kw].join(" ");
    const titleWords = titleN.split(/[^a-z0-9.+]+/).filter(Boolean);
    let score = 0;
    let matched = 0;
    let soft = 0;
    for (const p of parts) {
      let hit = 0;
      if (hay.includes(p)) {
        if (titleN.startsWith(p) || titleWords.some((w) => w === p)) hit = 1;
        else if (titleN.includes(p)) hit = 0.9;
        else if (kw.some((k) => k === p || k.startsWith(p))) hit = 0.8;
        else hit = 0.65;
      } else {
        hit = bestTokenHit(p, titleWords, kw);
      }
      if (hit >= 0.75) {
        matched += 1;
        score += hit >= 0.99 ? 40 : hit >= 0.9 ? 28 : hit >= 0.8 ? 18 : 12;
      } else if (hit >= 0.55) {
        soft += 1;
        score += 6;
      }
    }
    // exige la mayoría de términos (o todos si son ≤2); admite 1 blando
    const need = parts.length <= 2 ? parts.length : Math.ceil(parts.length * 0.66);
    if (matched + (soft > 0 ? 0.5 : 0) < need && matched < need) continue;
    if (matched === 0) continue;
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
