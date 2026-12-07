/**
 * Panel interactivo F1–F6: contraste empírico didáctico.
 * Hipótesis formalizada — no validación.
 * Los sliders actualizan en vivo sin reconstruir el DOM (evita cortar el arrastre).
 */
import {
  E_P_GEV,
  F1_BOUND_DC_OVER_C,
  F4_SCALAR_BOUND,
  GPC,
  delayLinearSec,
  delayQuadraticSec,
  polarizationMix,
  residualAnisotropy,
  sampleAnisotropyCurve,
  sampleDispersionCurve,
  vgOverCFromEnergyGeV,
} from "./falsifyModels.js";
import { animSvg, fichaHtml } from "./falsifyAnims.js";
import { runSequestration3dLab, sweepSequestration3d } from "./kernelBridge.js?v=ladder-focus1";
import { createSequestrationMeshView } from "./sequestrationMeshView.js";

const COPY = {
  es: {
    title: "¿Choca TUEP con lo que ya se midió?",
    line: "Seis pruebas + tres constantes. Aquí no se «demuestra» TUEP: se mira si, con los datos de hoy, queda vivo, a medias o en apuros.",
    wiki: "Wiki · falsabilidad",
    howTitle: "Cómo leer cada pestaña",
    how: [
      { cls: "ok", label: "Encaja de momento", text: "Lo que sugiere TUEP no choca (aún) con la medida. No significa que sea verdad: solo que los datos no lo matan hoy." },
      { cls: "gap", label: "Aún no se puede decidir", text: "Falta un número claro de TUEP, o el experimento todavía no existe. Sin eso no hay veredicto real." },
      { cls: "fail", label: "En tensión", text: "Hay conflicto serio con lo medido, o un punto débil abierto. Esa parte del modelo peligraría." },
    ],
    never: "Columna «Lo medido» = física de libro / laboratorio. Columna «TUEP» = hipótesis. No las mezcles.",
    tabs: {
      F1: "F1 · ¿Luz igual en todo eje?",
      F2: "F2 · ¿Fotones lentos?",
      F3: "F3 · ¿Espacio a pixels?",
      F4: "F4 · Ondas de gravedad",
      F5: "F5 · ¿Gravedad entrelaza?",
      F6: "F6 · Foco a 0,99c",
      CONST: "Constantes h, G, ℓ_P",
    },
    measured: "Lo medido hoy",
    tuepCol: "Qué dice TUEP",
    statusCol: "Estado",
    moreTech: "Detalle técnico (opcional)",
    verdict: {
      ok: "Encaja de momento",
      gap: "Aún no se puede decidir",
      fail: "En tensión",
      weak: "Casi no discrimina",
    },
  },
  en: {
    title: "Does TUEP clash with what was already measured?",
    line: "Six tests + three constants. This does not “prove” TUEP — it only asks whether, with today’s data, it survives, stays pending, or is in trouble.",
    wiki: "Wiki · falsifiability",
    howTitle: "How to read each tab",
    how: [
      { cls: "ok", label: "Fits for now", text: "What TUEP suggests does not clash (yet) with the measurement. That is not a proof — only that data have not killed it today." },
      { cls: "gap", label: "Cannot decide yet", text: "Still missing a clear TUPS number, or the experiment does not exist yet. Without that there is no real verdict." },
      { cls: "fail", label: "Under tension", text: "Serious conflict with what was measured, or an open weak point. That part of the model would be at risk." },
    ],
    never: "“Measured” column = textbook / lab physics. “TUPS” column = hypothesis. Do not mix them.",
    tabs: {
      F1: "F1 · Same c every way?",
      F2: "F2 · Slow hard photons?",
      F3: "F3 · Pixelated space?",
      F4: "F4 · Gravity waves",
      F5: "F5 · Gravity entangles?",
      F6: "F6 · Flashlight @ 0.99c",
      CONST: "Constants h, G, ℓ_P",
    },
    measured: "Measured today",
    tuepCol: "What TUPS says",
    statusCol: "Status",
    moreTech: "Technical detail (optional)",
    verdict: {
      ok: "Fits for now",
      gap: "Cannot decide yet",
      fail: "Under tension",
      weak: "Barely discriminates",
    },
  },
};

/** Tres columnas: medido / TUEP / estado */
function compareHtml(en, { measured, tuep, status }) {
  const c = t();
  return `<div class="falsify-compare" role="group" aria-label="${en ? "Comparison" : "Comparativa"}">
    <article class="falsify-compare__card falsify-compare__card--meas">
      <h4>${c.measured}</h4>
      <p>${measured}</p>
    </article>
    <article class="falsify-compare__card falsify-compare__card--tuep">
      <h4>${c.tuepCol}</h4>
      <p>${tuep}</p>
    </article>
    <article class="falsify-compare__card falsify-compare__card--st">
      <h4>${c.statusCol}</h4>
      <p>${status}</p>
    </article>
  </div>`;
}

function techDetails(en, id) {
  return `<details class="falsify-tech"><summary>${t().moreTech}</summary>${fichaHtml(id, en ? "en" : "es")}</details>`;
}

function lang() {
  return (document.documentElement.lang || "es").slice(0, 2) === "en" ? "en" : "es";
}

function t() {
  return COPY[lang()];
}

function fmt(x, dig = 3) {
  if (!Number.isFinite(x)) return "—";
  if (x === 0) return "0";
  const ax = Math.abs(x);
  if (ax >= 1e4 || ax < 1e-3) return x.toExponential(dig);
  return x.toPrecision(dig);
}

function drawAxes(ctx, w, h, pad) {
  ctx.strokeStyle = "rgba(190,215,235,0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.lineTo(w - pad.r, h - pad.b);
  ctx.stroke();
}

function plotLogLog(canvas, series, opts = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 480;
  const h = canvas.clientHeight || 220;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0c141c";
  ctx.fillRect(0, 0, w, h);

  const pad = { l: 52, r: 16, t: 16, b: 36 };
  const xs = series.flatMap((s) => s.pts.map((p) => p.x));
  const ys = series.flatMap((s) => s.pts.map((p) => p.y)).filter((y) => y > 0);
  if (!xs.length || !ys.length) return;

  let x0 = Math.min(...xs.map(Math.log10));
  let x1 = Math.max(...xs.map(Math.log10));
  let y0 = Math.min(...ys.map(Math.log10));
  let y1 = Math.max(...ys.map(Math.log10));
  if (x1 <= x0) x1 = x0 + 1;
  if (y1 <= y0) y1 = y0 + 1;
  const dx = (x1 - x0) * 0.04;
  const dy = (y1 - y0) * 0.08;
  x0 -= dx;
  x1 += dx;
  y0 -= dy;
  y1 += dy;

  const X = (x) => pad.l + ((Math.log10(x) - x0) / (x1 - x0)) * (w - pad.l - pad.r);
  const Y = (y) => h - pad.b - ((Math.log10(y) - y0) / (y1 - y0)) * (h - pad.t - pad.b);

  drawAxes(ctx, w, h, pad);

  if (opts.boundY) {
    ctx.strokeStyle = "rgba(232,90,154,0.7)";
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, Y(opts.boundY));
    ctx.lineTo(w - pad.r, Y(opts.boundY));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#e85a9a";
    ctx.font = "11px system-ui,sans-serif";
    ctx.fillText(opts.boundLabel || "bound", pad.l + 4, Y(opts.boundY) - 4);
  }

  for (const s of series) {
    ctx.strokeStyle = s.color || "#8aa4b5";
    ctx.lineWidth = s.width || 1.8;
    ctx.beginPath();
    let started = false;
    for (const p of s.pts) {
      if (!(p.y > 0)) continue;
      const px = X(p.x);
      const py = Y(p.y);
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  if (opts.mark && opts.mark.x > 0 && opts.mark.y > 0) {
    ctx.fillStyle = "#7eb6c9";
    ctx.beginPath();
    ctx.arc(X(opts.mark.x), Y(opts.mark.y), 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#8aa0b4";
  ctx.font = "11px system-ui,sans-serif";
  ctx.fillText(opts.xLabel || "E (GeV)", w / 2 - 24, h - 10);
  ctx.save();
  ctx.translate(14, h / 2 + 30);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(opts.yLabel || "", 0, 0);
  ctx.restore();
}

function plotLinear(canvas, series, opts = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 480;
  const h = canvas.clientHeight || 200;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#0c141c";
  ctx.fillRect(0, 0, w, h);
  const pad = { l: 48, r: 14, t: 14, b: 32 };
  const xs = series.flatMap((s) => s.pts.map((p) => p.x));
  const ys = series.flatMap((s) => s.pts.map((p) => p.y));
  let x0 = Math.min(...xs);
  let x1 = Math.max(...xs);
  let y0 = Math.min(0, ...ys);
  let yMax = Math.max(...ys);
  // No forzar y=1: aplastaba curvas pequeñas (p. ej. pozos δP ≪ 1)
  let y1 = yMax > y0 ? yMax * 1.12 : y0 + 1;
  if (x1 <= x0) x1 = x0 + 1;
  if (!(y1 > y0)) y1 = y0 + 1;
  const X = (x) => pad.l + ((x - x0) / (x1 - x0)) * (w - pad.l - pad.r);
  const Y = (y) => h - pad.b - ((y - y0) / (y1 - y0)) * (h - pad.t - pad.b);
  drawAxes(ctx, w, h, pad);
  if (opts.boundY != null) {
    ctx.strokeStyle = "rgba(232,90,154,0.7)";
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, Y(opts.boundY));
    ctx.lineTo(w - pad.r, Y(opts.boundY));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const s of series) {
    ctx.strokeStyle = s.color || "#8aa4b5";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    s.pts.forEach((p, i) => {
      const px = X(p.x);
      const py = Y(p.y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }
  if (opts.mark != null) {
    ctx.fillStyle = "#7eb6c9";
    ctx.beginPath();
    ctx.arc(X(opts.mark.x), Y(opts.mark.y), 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#8aa0b4";
  ctx.font = "11px system-ui,sans-serif";
  ctx.fillText(opts.xLabel || "", w / 2 - 20, h - 8);
}

function verdictCard(kind, title, detail) {
  return `<aside class="falsify-verdict falsify-verdict--${kind}" aria-live="polite">
    <span class="falsify-verdict__kicker">${title}</span>
    <p class="falsify-verdict__detail">${detail}</p>
  </aside>`;
}

export function createFalsifyPanel(root) {
  let active = "CONST";
  let E_GeV = 10;
  let D_Gpc = 1;
  let scalarFrac = 0.05;
  /** β = v/c of the didactic ship in F6 (0…0.99). */
  let f6Beta = 0.99;
  /** @type {"ether"|"sr"} Classical ether wind vs SR / effective Lorentz. */
  let f6Mode = "sr";
  /** @type {"dual"|"rest"} Dual labs vs rest-lab-only (Doppler of ship light). */
  let f6View = "rest";
  /** Tensión total del nudo 𝒯 (modelo 3D de secuestrado). */
  let geffT = 0.5;
  /** Radio del núcleo (coords de panal). */
  let geffRCore = 2;
  /** Capas del panal (≠ referencia Green layers=12, para no clavar matched=1 al abrir). */
  let geffLayers = 10;
  /** @type {"gauss"|"tophat"} */
  let geffProfile = "gauss";
  /** @type {ReturnType<typeof runSequestration3dLab>|null} */
  let geffLab = null;
  /** @type {ReturnType<typeof sweepSequestration3d>|null} */
  let geffSweep = null;
  /** @type {ReturnType<typeof createSequestrationMeshView>|null} */
  let meshView = null;
  let meshNeedsPaint = false;
  let geffDirty = true;
  let geffSweepDirty = true;
  let visible = false;
  /** @type {"shell"|"body"|null} */
  let builtFor = null;
  /** @type {HTMLElement | null} */
  let optsHost = null;
  /** @type {HTMLElement | null} */
  let extrasHost = null;
  /** @type {HTMLElement | null} */
  let extrasKicker = null;
  /** @type {HTMLElement | null} */
  let extrasHint = null;
  /** @type {((v: boolean) => void) | null} */
  let setExtrasVisible = null;

  const el = document.createElement("section");
  el.className = "falsify-panel";
  el.hidden = true;
  el.setAttribute("aria-label", "F1–F6");
  root.append(el);

  function wikiHref() {
    const base = lang() === "en" ? "../wiki/en/pages/" : "../wiki/pages/";
    if (active === "CONST") return `${base}constantes-h-G-ellP.html`;
    return `${base}11-falsabilidad-F1-F6.html`;
  }

  function bindSidebar(hosts) {
    optsHost = hosts?.opts ?? null;
    extrasHost = hosts?.extras ?? null;
    extrasKicker = hosts?.extrasKicker ?? null;
    extrasHint = hosts?.extrasHint ?? null;
    setExtrasVisible = typeof hosts?.setExtrasVisible === "function" ? hosts.setExtrasVisible : null;
  }

  function setActive(id) {
    if (!["F1", "F2", "F3", "F4", "F5", "F6", "CONST"].includes(id)) return;
    active = id;
    if (!visible) return;
    renderShell();
    mountBody(true);
    paintSidebar();
  }

  function falsifyThumb(id) {
    const bg = `<rect width="36" height="28" rx="4" fill="#070c11"/>`;
    const svg = (inner) =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg">${bg}${inner}</svg>`;
    if (id === "F1") {
      return svg(
        `<line x1="18" y1="4" x2="18" y2="24" stroke="#3a5568" stroke-width="1"/><line x1="6" y1="14" x2="30" y2="14" stroke="#3a5568" stroke-width="1"/><path d="M18 14 L28 8" stroke="#7eb6c9" stroke-width="1.8" stroke-linecap="round"/><path d="M18 14 L28 20" stroke="#c4a06a" stroke-width="1.8" stroke-linecap="round"/><path d="M18 14 L8 8" stroke="#8aa4b5" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="14" r="2" fill="#f2e6c8"/>`
      );
    }
    if (id === "F2") {
      return svg(
        `<path d="M4 18 C10 8,16 22,22 12 S30 10,34 16" fill="none" stroke="#7eb6c9" stroke-width="1.5"/><circle cx="10" cy="14" r="1.6" fill="#8aa4b5"/><circle cx="22" cy="15" r="2.2" fill="#c4a06a"/><path d="M24 9 L28 13" stroke="#e85a9a" stroke-width="1.4" stroke-linecap="round"/><text x="29" y="10" fill="#e85a9a" font-size="7" font-family="system-ui,sans-serif">γ</text>`
      );
    }
    if (id === "F3") {
      return svg(
        `<rect x="7" y="6" width="7" height="7" fill="none" stroke="#7eb6c9" stroke-width="1.3"/><rect x="15" y="6" width="7" height="7" fill="none" stroke="#8aa4b5" stroke-width="1.3"/><rect x="23" y="6" width="6" height="7" fill="none" stroke="#3a5568" stroke-width="1.2"/><rect x="7" y="14" width="7" height="7" fill="none" stroke="#8aa4b5" stroke-width="1.3"/><rect x="15" y="14" width="7" height="7" fill="#c4a06a" opacity="0.45" stroke="#c4a06a" stroke-width="1.3"/><rect x="23" y="14" width="6" height="7" fill="none" stroke="#3a5568" stroke-width="1.2"/>`
      );
    }
    if (id === "F4") {
      return svg(
        `<ellipse cx="18" cy="14" rx="12" ry="4.5" fill="none" stroke="#7eb6c9" stroke-width="1.4" transform="rotate(-25 18 14)"/><ellipse cx="18" cy="14" rx="12" ry="4.5" fill="none" stroke="#c4a06a" stroke-width="1.4" transform="rotate(25 18 14)"/><circle cx="18" cy="14" r="2" fill="#f2e6c8"/>`
      );
    }
    if (id === "F5") {
      return svg(
        `<circle cx="12" cy="14" r="4" fill="none" stroke="#7eb6c9" stroke-width="1.5"/><circle cx="24" cy="14" r="4" fill="none" stroke="#c4a06a" stroke-width="1.5"/><path d="M16 14 C18 8,18 20,20 14" fill="none" stroke="#e85a9a" stroke-width="1.5"/><circle cx="12" cy="14" r="1.3" fill="#7eb6c9"/><circle cx="24" cy="14" r="1.3" fill="#c4a06a"/>`
      );
    }
    if (id === "F6") {
      return svg(
        `<circle cx="11" cy="15" r="1.4" fill="#7eb6c9"/><circle cx="11" cy="15" r="4" fill="none" stroke="#7eb6c9" stroke-width="1.2" opacity="0.85"/><circle cx="11" cy="15" r="7" fill="none" stroke="#7eb6c9" stroke-width="1" opacity="0.45"/><circle cx="25" cy="13" r="1.8" fill="#f2e6c8" stroke="#c4a06a" stroke-width="1"/><circle cx="25" cy="13" r="4.5" fill="none" stroke="#c4a06a" stroke-width="1.2" opacity="0.85"/><circle cx="25" cy="13" r="7.5" fill="none" stroke="#c4a06a" stroke-width="1" opacity="0.45"/><path d="M20 8 L30 8" stroke="#8aa4b5" stroke-width="1.2" stroke-linecap="round"/><path d="M27 6 L30 8 L27 10" fill="none" stroke="#8aa4b5" stroke-width="1.1" stroke-linecap="round"/>`
      );
    }
    // CONST
    return svg(
      `<text x="18" y="12" text-anchor="middle" fill="#c4a06a" font-size="8" font-family="system-ui,sans-serif" font-weight="700">G</text><text x="10" y="22" text-anchor="middle" fill="#7eb6c9" font-size="7" font-family="system-ui,sans-serif">h</text><text x="26" y="22" text-anchor="middle" fill="#8aa4b5" font-size="7" font-family="system-ui,sans-serif">ℓ</text><circle cx="18" cy="16" r="9" fill="none" stroke="#3a5568" stroke-width="1"/>`
    );
  }

  function paintSidebar() {
    if (!optsHost) return;
    const c = t();
    const en = lang() === "en";
    optsHost.innerHTML = "";
    optsHost.classList.add("dock-opts--falsify", "dock-opts--orbitals");
    for (const id of ["F1", "F2", "F3", "F4", "F5", "F6", "CONST"]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip chip--orbital chip--falsify" + (id === active ? " active" : "");
      b.dataset.f = id;
      const short = id === "CONST" ? (en ? "Constants" : "Constantes") : id;
      const sub = c.tabs[id]
        .replace(/^F\d\s*·\s*/i, "")
        .replace(/^Constantes.*/i, en ? "h · G · ℓ_P" : "h · G · ℓ_P")
        .replace(/^Constants.*/i, "h · G · ℓ_P");
      b.innerHTML = `<span class="chip-thumb" aria-hidden="true">${falsifyThumb(id)}</span><span class="chip-copy"><span class="chip-type">${short}</span><span class="chip-shape">${sub}</span></span>`;
      b.title = c.tabs[id];
      b.addEventListener("click", () => setActive(id));
      optsHost.append(b);
    }
    paintSideControls();
  }

  function paintSideControls() {
    if (!extrasHost) return;
    const en = lang() === "en";
    const c = t();
    let html = "";
    let kicker = en ? "Controls" : "Controles";
    let hint = c.tabs[active] || "";

    if (active === "F1") {
      kicker = en ? "Probe energy" : "Energía de la sonda";
      hint = en ? "Higher energy = harder isotropy test" : "Más energía = prueba de isotropía más dura";
      html = `
        <div class="falsify-side">
          <div class="falsify-slider">
            <div class="falsify-slider__row"><span>${en ? "Energy" : "Energía"}</span><strong id="f1-e-val"></strong></div>
            <input type="range" id="f1-e" min="-6" max="12" step="0.05" value="${Math.log10(E_GeV)}" />
          </div>
          <dl class="falsify-stats falsify-stats--side">
            <div><dt>|Δc/c|</dt><dd id="f1-dc"></dd></div>
            <div><dt>${en ? "Lab ceiling" : "Techo lab"}</dt><dd id="f1-bound"></dd></div>
          </dl>
          <div id="f1-verdict"></div>
        </div>`;
    } else if (active === "F2") {
      kicker = en ? "Photon & distance" : "Fotón y distancia";
      hint = en ? "Delay stays tiny on this sketch" : "El retraso sigue minúsculo en este esquema";
      html = `
        <div class="falsify-side">
          <div class="falsify-slider">
            <div class="falsify-slider__row"><span>${en ? "Photon energy" : "Energía del fotón"}</span><strong id="f2-e-val"></strong></div>
            <input type="range" id="f2-e" min="-1" max="6" step="0.02" value="${Math.log10(E_GeV)}" />
          </div>
          <div class="falsify-slider">
            <div class="falsify-slider__row"><span>${en ? "Distance" : "Distancia"}</span><strong id="f2-d-val"></strong></div>
            <input type="range" id="f2-d" min="0.1" max="10" step="0.1" value="${D_Gpc}" />
          </div>
          <dl class="falsify-stats falsify-stats--side">
            <div><dt>${en ? "TUPS delay" : "Retraso TUEP"}</dt><dd id="f2-dq"></dd></div>
            <div><dt>${en ? "Linear lag" : "Retraso lineal"}</dt><dd id="f2-dl"></dd></div>
            <div><dt>v<sub>g</sub>/c</dt><dd id="f2-vg"></dd></div>
            <div><dt>1 − v<sub>g</sub>/c</dt><dd id="f2-dv"></dd></div>
          </dl>
          <div id="f2-verdict"></div>
        </div>`;
    } else if (active === "F4") {
      kicker = en ? "Polarization mix" : "Mezcla de polarización";
      hint = en ? "Scalar fraction of the GW sketch" : "Fracción escalar del esquema de OG";
      html = `
        <div class="falsify-side">
          <div class="falsify-slider">
            <div class="falsify-slider__row"><span>${en ? "Scalar fraction" : "Fracción escalar"}</span><strong id="f4-s-val"></strong></div>
            <input type="range" id="f4-s" min="0" max="1" step="0.01" value="${scalarFrac}" />
          </div>
          <dl class="falsify-stats falsify-stats--side">
            <div><dt>${en ? "Tensor" : "Tensor"}</dt><dd id="f4-t"></dd></div>
            <div><dt>${en ? "Scalar" : "Escalar"}</dt><dd id="f4-sc"></dd></div>
          </dl>
          <div id="f4-verdict"></div>
        </div>`;
    } else if (active === "F6") {
      kicker = en ? "Ship & instruments" : "Nave e instrumentos";
      hint = en ? "Same wave speed c from both lamps" : "Misma velocidad de onda c desde ambos focos";
      html = `
        <div class="falsify-side">
          <div class="falsify-mode" role="group" aria-label="${en ? "Reading" : "Lectura"}">
            <button type="button" class="chip chip--sigma-regime${f6Mode === "sr" ? " active" : ""}" data-f6-mode="sr">${en ? "Instruments follow β" : "Instrumentos siguen β"}</button>
            <button type="button" class="chip chip--sigma-regime${f6Mode === "ether" ? " active" : ""}" data-f6-mode="ether">${en ? "Frozen → wind" : "Congelados → viento"}</button>
          </div>
          <div class="falsify-slider">
            <div class="falsify-slider__row"><span>β = v/c</span><strong id="f6-v-val"></strong></div>
            <input type="range" id="f6-v" min="0" max="0.99" step="0.01" value="${f6Beta}" />
          </div>
          <dl class="falsify-stats falsify-stats--side">
            <div><dt>${en ? "Naive mesh" : "Malla ingenua"}</dt><dd id="f6-naive-stat"></dd></div>
            <div><dt>ν/ν₀ · L/L₀</dt><dd id="f6-nu-stat"></dd></div>
            <div><dt>${en ? "Ship reading" : "Lectura nave"}</dt><dd id="f6-ship-stat">c</dd></div>
          </dl>
          <div id="f6-verdict"></div>
        </div>`;
    } else if (active === "F3") {
      kicker = en ? "What to notice" : "Qué fijarse";
      hint = en ? "Left = ruled out · Right = TUEP rigid" : "Izq. = descartado · Der. = rígido TUEP";
      html = `
        <div class="falsify-side" id="f3-verdict-host">
          <dl class="falsify-stats falsify-stats--side">
            <div><dt>${en ? "Holometer" : "Holometer"}</dt><dd>${en ? "no holographic noise" : "sin ruido holográfico"}</dd></div>
            <div><dt>TUEP</dt><dd>ẋᵥ = 0</dd></div>
            <div><dt>S_L</dt><dd>≲ 10⁻⁷⁵</dd></div>
          </dl>
        </div>`;
    } else if (active === "F5") {
      kicker = en ? "What to notice" : "Qué fijarse";
      hint = en ? "Phase predicted · data not in" : "Fase predicha · datos no llegan";
      html = `
        <div class="falsify-side" id="f5-verdict-host">
          <dl class="falsify-stats falsify-stats--side">
            <div><dt>φ</dt><dd>G m₁ m₂ τ / ℏ d</dd></div>
            <div><dt>${en ? "Lab" : "Lab"}</dt><dd>${en ? "still building" : "aún se construye"}</dd></div>
            <div><dt>${en ? "Uniqueness" : "Unicidad"}</dt><dd>${en ? "not unique" : "no exclusiva"}</dd></div>
          </dl>
        </div>`;
    } else {
      // CONST keeps heavy controls in the main panel
      kicker = en ? "Constants lab" : "Lab de constantes";
      hint = en ? "Sliders live in the main view" : "Los controles están en la vista principal";
      html = `<p class="falsify-side__note">${en ? "Use the main panel for 𝒯, core radius, layers and profile." : "Usa el panel principal para 𝒯, radio del núcleo, capas y perfil."}</p>`;
    }

    if (extrasKicker) extrasKicker.textContent = kicker;
    if (extrasHint) extrasHint.textContent = hint;
    extrasHost.innerHTML = html;
    setExtrasVisible?.(true);
    bindSliders(extrasHost);
    updateLive();
  }

  function renderShell() {
    const c = t();
    const how = c.how
      .map(
        (h) =>
          `<li class="falsify-how__item falsify-how__item--${h.cls}"><strong>${h.label}</strong><span>${h.text}</span></li>`
      )
      .join("");
    el.innerHTML = `
      <header class="falsify-head">
        <div>
          <h2 class="falsify-title">${c.title}</h2>
          <p class="falsify-sub">${c.line}</p>
        </div>
        <a class="falsify-wiki" href="${wikiHref()}">${active === "CONST" ? (lang() === "en" ? "Wiki · constants" : "Wiki · constantes") : c.wiki}</a>
      </header>
      <details class="falsify-how falsify-how--fold">
        <summary class="falsify-how__title">${c.howTitle}</summary>
        <ul class="falsify-how__list">${how}</ul>
        <p class="falsify-how__never">${c.never}</p>
      </details>
      <div class="falsify-body" id="falsify-body"></div>
    `;
    builtFor = "shell";
  }

  function disposeMeshView() {
    meshView?.dispose?.();
    meshView = null;
  }

  function mountBody(force = false) {
    const body = el.querySelector("#falsify-body");
    if (!body) return;
    const en = lang() === "en";
    const key = `${active}:${lang()}`;
    if (!force && body.dataset.key === key) {
      updateLive();
      return;
    }
    disposeMeshView();
    body.dataset.key = key;

    if (active === "F1") body.innerHTML = htmlF1(en);
    else if (active === "F2") body.innerHTML = htmlF2(en);
    else if (active === "F3") body.innerHTML = htmlF3(en);
    else if (active === "F4") body.innerHTML = htmlF4(en);
    else if (active === "F5") body.innerHTML = htmlF5(en);
    else if (active === "CONST") body.innerHTML = htmlConst(en);
    else body.innerHTML = htmlF6(en);

    bindSliders(body);
    if (active === "CONST") {
      const meshCanvas = body.querySelector("#geff-mesh");
      if (meshCanvas instanceof HTMLCanvasElement) {
        meshView = createSequestrationMeshView(meshCanvas);
        meshNeedsPaint = true;
      }
    }
    updateLive();
  }

  function bindSliders(body) {
    const stop = (e) => e.stopPropagation();
    for (const inp of body.querySelectorAll('input[type="range"]')) {
      inp.addEventListener("pointerdown", stop);
      inp.addEventListener("mousedown", stop);
      inp.addEventListener("touchstart", stop, { passive: true });
      inp.addEventListener("input", () => {
        if (inp.id === "f1-e" || inp.id === "f2-e") {
          E_GeV = Math.pow(10, Number(inp.value));
        } else if (inp.id === "f2-d") {
          D_Gpc = Number(inp.value);
        } else if (inp.id === "f4-s") {
          scalarFrac = Number(inp.value);
        } else if (inp.id === "geff-T") {
          geffT = Number(inp.value);
          geffDirty = true;
          geffSweepDirty = true;
        } else if (inp.id === "geff-rcore") {
          geffRCore = Number(inp.value);
          geffDirty = true;
        } else if (inp.id === "geff-layers") {
          geffLayers = Number(inp.value);
          geffDirty = true;
        } else if (inp.id === "f6-v") {
          f6Beta = Number(inp.value);
        }
        updateLive();
      });
    }
    for (const btn of body.querySelectorAll("[data-f6-mode]")) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const m = btn.getAttribute("data-f6-mode");
        if (m === "ether" || m === "sr") f6Mode = m;
        for (const b of body.querySelectorAll("[data-f6-mode]")) {
          const on = b.getAttribute("data-f6-mode") === f6Mode;
          b.classList.toggle("active", on);
          b.classList.toggle("is-active", on);
        }
        updateLive();
      });
    }
    for (const btn of body.querySelectorAll("[data-f6-view]")) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const vmode = btn.getAttribute("data-f6-view");
        if (vmode === "rest" || vmode === "dual") f6View = vmode;
        for (const b of body.querySelectorAll("[data-f6-view]")) {
          b.classList.toggle("is-active", b.getAttribute("data-f6-view") === f6View);
        }
        updateLive();
      });
    }
    for (const btn of body.querySelectorAll("[data-geff-profile]")) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const p = btn.getAttribute("data-geff-profile");
        if (p === "gauss" || p === "tophat") {
          geffProfile = p;
          geffDirty = true;
          geffSweepDirty = true;
          updateLive();
        }
      });
    }
    const runBtn = body.querySelector("#geff-run");
    if (runBtn) {
      runBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        geffDirty = true;
        geffSweepDirty = true;
        updateLive();
      });
    }
  }

  function findNode(sel) {
    return el.querySelector(sel) || extrasHost?.querySelector(sel) || null;
  }

  function setText(sel, text) {
    const n = findNode(sel);
    if (n) n.textContent = text;
  }

  function setHtml(sel, html) {
    const n = findNode(sel);
    if (n) n.innerHTML = html;
  }

  function updateLive() {
    const en = lang() === "en";
    const v = t().verdict;
    if (active === "F1") {
      const dc = residualAnisotropy(E_GeV);
      const pass = dc <= F1_BOUND_DC_OVER_C;
      setText("#f1-e-val", `${fmt(E_GeV)} GeV`);
      setText("#f1-dc", fmt(dc));
      setText("#f1-bound", fmt(F1_BOUND_DC_OVER_C));
      setText("#f1-svg-dc", fmt(dc));
      setText("#f1-svg-bound", fmt(F1_BOUND_DC_OVER_C));
      setText("#f1-svg-e", `${fmt(E_GeV)} GeV`);
      const st = el.querySelector("#f1-svg-status");
      if (st) {
        st.textContent = pass
          ? en
            ? "Under ceiling → not ruled out (schematic)"
            : "Bajo el techo → aún no descartado (esquema)"
          : en
            ? "Above ceiling → would clash with lab data"
            : "Sobre el techo → chocaría con datos de lab";
        st.setAttribute("fill", pass ? "#7eb6c9" : "#ff6b7a");
      }
      setHtml(
        "#f1-verdict",
        verdictCard(
          pass ? "ok" : "fail",
          pass ? v.ok : v.fail,
          pass
            ? en
              ? `At this energy the schematic |Δc/c| (${fmt(dc)}) is still under the lab ceiling (~${fmt(F1_BOUND_DC_OVER_C)}). Not a proof — only “not ruled out yet” on this sketch.`
              : `A esta energía el |Δc/c| esquemático (${fmt(dc)}) sigue bajo el techo de laboratorio (~${fmt(F1_BOUND_DC_OVER_C)}). No es prueba: solo «aún no descartado» en este esquema.`
            : en
              ? `At this energy the schematic |Δc/c| (${fmt(dc)}) sits above the lab ceiling → that reading would clash with data.`
              : `A esta energía el |Δc/c| esquemático (${fmt(dc)}) supera el techo de lab → esa lectura chocaría con los datos.`
        )
      );
      const curve = sampleAnisotropyCurve();
      plotLogLog(
        el.querySelector("#f1-canvas"),
        [
          { pts: curve.map((p) => ({ x: p.E, y: p.dc })), color: "#8aa4b5" },
          { pts: curve.map((p) => ({ x: p.E, y: p.bound })), color: "rgba(232,90,154,0.55)", width: 1.2 },
        ],
        {
          boundY: F1_BOUND_DC_OVER_C,
          boundLabel: en ? "bound ~10⁻¹⁷" : "cota ~10⁻¹⁷",
          xLabel: "E (GeV)",
          yLabel: "|Δc/c|",
          mark: { x: E_GeV, y: Math.max(dc, 1e-40) },
        }
      );
    } else if (active === "F2") {
      const vg = vgOverCFromEnergyGeV(E_GeV);
      const dq = delayQuadraticSec(E_GeV, D_Gpc * GPC);
      const dl = delayLinearSec(E_GeV, D_Gpc * GPC);
      setText("#f2-e-val", `${fmt(E_GeV)} GeV`);
      setText("#f2-d-val", `${fmt(D_Gpc, 2)} Gpc`);
      setText("#f2-vg", fmt(vg, 12));
      setText("#f2-dv", fmt(1 - vg));
      setText("#f2-dq", `${fmt(dq)} s`);
      setText("#f2-dl", `${fmt(dl)} s`);
      setText("#f2-svg-dq", en ? `Δt_TUEP ≈ ${fmt(dq)} s` : `Δt_TUEP ≈ ${fmt(dq)} s`);
      setText("#f2-svg-dl", en ? `Δt_lin ≈ ${fmt(dl)} s (not TUEP)` : `Δt_lin ≈ ${fmt(dl)} s (no TUEP)`);
      setText("#f2-svg-dist", en ? `distance D ≈ ${fmt(D_Gpc, 2)} Gpc` : `distancia D ≈ ${fmt(D_Gpc, 2)} Gpc`);
      // Didactic race: hard photon lag grows mildly with log energy (true Δt is invisible)
      const hardLag = 4 + Math.min(1.2, 0.15 + 0.18 * Math.log10(Math.max(E_GeV, 1)));
      const hardMotion = el.querySelector("#f2-hard-motion");
      if (hardMotion) hardMotion.setAttribute("dur", `${hardLag.toFixed(2)}s`);
      const gapDot = el.querySelector("#f2-svg-gap");
      if (gapDot) {
        const gap = 12 + Math.min(48, 8 * Math.log10(Math.max(E_GeV, 1)) + 4 * D_Gpc);
        gapDot.setAttribute("cx", String(360 + gap));
      }
      setHtml(
        "#f2-verdict",
        verdictCard(
          "weak",
          v.weak,
          en
            ? `TUPS delay here ≈ ${fmt(dq)} s — far too small for today’s telescopes. So this test barely bites until a full 3D lattice number exists.`
            : `El retraso TUEP aquí ≈ ${fmt(dq)} s — mucho más pequeño que lo que ven los telescopios hoy. Esta prueba casi no muerde hasta tener un número 3D cerrado.`
        )
      );
      const curve = sampleDispersionCurve();
      plotLogLog(
        el.querySelector("#f2-canvas"),
        [
          { pts: curve.map((p) => ({ x: p.E, y: Math.max(1 - p.vg, 1e-45) })), color: "#8aa4b5" },
          { pts: curve.map((p) => ({ x: p.E, y: Math.max(p.E / E_P_GEV, 1e-45) })), color: "#7eb6c9", width: 1.3 },
        ],
        {
          xLabel: "E (GeV)",
          yLabel: "1−v_g/c · E/E_P",
          mark: { x: E_GeV, y: Math.max(1 - vg, 1e-45) },
        }
      );
    } else if (active === "F6") {
      const beta = Math.min(0.99, Math.max(0, f6Beta));
      const gammaInv = Math.sqrt(Math.max(0, 1 - beta * beta));
      const naiveFwd = Math.max(0, 1 - beta); // (c−v)/c in ship if ether wind
      const naiveBack = 1 + beta; // (c+v)/c
      const sr = f6Mode === "sr";
      const restView = f6View === "rest";
      const cFwd = sr ? 1 : naiveFwd;
      const cBack = sr ? 1 : naiveBack;
      const dopplerBlue = Math.sqrt((1 + beta) / Math.max(1e-9, 1 - beta));
      const dopplerRed = Math.sqrt((1 - beta) / Math.max(1e-9, 1 + beta));
      setText("#f6-v-val", `β = ${beta.toFixed(2)}`);
      setText(
        "#f6-naive-stat",
        en
          ? `${naiveFwd.toFixed(2)}c / ${naiveBack.toFixed(2)}c`
          : `${naiveFwd.toFixed(2)}c / ${naiveBack.toFixed(2)}c`
      );
      setText("#f6-ship-stat", sr ? "c" : `${cFwd.toFixed(2)}c / ${cBack.toFixed(2)}c`);
      setText("#f6-nu-stat", fmt(gammaInv, 4));
      const restMeterLabel = el.querySelector(".falsify-f6__meter--rest .falsify-f6__meter-label");
      const shipMeterLabel = el.querySelector(".falsify-f6__meter--ship .falsify-f6__meter-label");
      if (restView) {
        if (restMeterLabel) {
          restMeterLabel.textContent = en
            ? "Rest lab sees ship light"
            : "Lab reposo ve la luz de la nave";
        }
        if (shipMeterLabel) {
          shipMeterLabel.textContent = en ? "Speed of those waves" : "Velocidad de esas ondas";
        }
        setText("#f6-meter-rest", en ? `blue ${fmt(dopplerBlue, 2)} · red ${fmt(dopplerRed, 2)}` : `azul ${fmt(dopplerBlue, 2)} · rojo ${fmt(dopplerRed, 2)}`);
        setText("#f6-meter-ship", "c");
        setText("#f6-meter-eq", "→");
      } else {
        if (restMeterLabel) {
          restMeterLabel.textContent = en ? "Rest lab measures" : "Lab reposo mide";
        }
        if (shipMeterLabel) {
          shipMeterLabel.textContent = en ? "Ship lab measures" : "Lab nave mide";
        }
        setText("#f6-meter-rest", "c");
        setText("#f6-meter-ship", sr ? "c" : `${cFwd.toFixed(2)}c`);
        setText("#f6-meter-eq", sr ? "=" : "≠");
      }
      setText(
        "#f6-chain-mesh",
        en
          ? `fwd ${(1 - beta).toFixed(2)}c · back ${(1 + beta).toFixed(2)}c`
          : `delante ${(1 - beta).toFixed(2)}c · detrás ${(1 + beta).toFixed(2)}c`
      );
      setText(
        "#f6-chain-inst",
        sr
          ? en
            ? `ν/ν₀ = L/L₀ = ${fmt(gammaInv, 4)} (scales with β)`
            : `ν/ν₀ = L/L₀ = ${fmt(gammaInv, 4)} (escalan con β)`
          : en
            ? `ν/ν₀ = L/L₀ = 1 (frozen — wrong)`
            : `ν/ν₀ = L/L₀ = 1 (congelados — mal)`
      );
      setText("#f6-chain-read", sr ? "c" : en ? "wind ≠ c" : "viento ≠ c");
      for (const btn of [...el.querySelectorAll("[data-f6-mode]"), ...(extrasHost?.querySelectorAll("[data-f6-mode]") || [])]) {
        const on = btn.getAttribute("data-f6-mode") === f6Mode;
        btn.classList.toggle("is-active", on);
        btn.classList.toggle("active", on);
      }
      for (const btn of el.querySelectorAll("[data-f6-view]")) {
        btn.classList.toggle("is-active", btn.getAttribute("data-f6-view") === f6View);
      }
      const meters = el.querySelector(".falsify-f6__meters");
      if (meters) {
        meters.classList.toggle("is-unequal", !sr && !restView);
        meters.classList.toggle("is-rest-view", restView);
      }
      const chain = el.querySelector(".falsify-f6__chain");
      if (chain) {
        chain.classList.toggle("is-unequal", !sr);
        chain.hidden = restView;
      }
      const cfEl = el.querySelector("#f6-cf");
      const cbEl = el.querySelector("#f6-cb");
      const betaEl = el.querySelector("#f6-beta");
      const eqLabel = el.querySelector("#f6-equal-label");
      const dopplerVals = el.querySelector("#f6-doppler-vals");
      const dopplerBlueEl = el.querySelector("#f6-doppler-blue");
      const dopplerRedEl = el.querySelector("#f6-doppler-red");
      const titleEl = el.querySelector("#f6-title");
      const subEl = el.querySelector("#f6-subtitle");
      const capHtml = el.querySelector("#f6-caption-html");
      const restWaves = el.querySelector("#f6-rest-waves");
      const restLocal = el.querySelector("#f6-rest-local");
      const shipLocal = el.querySelector("#f6-ship-local");
      if (cfEl) cfEl.textContent = sr ? "c→ = c" : `c→ ≈ ${cFwd.toFixed(2)}c`;
      if (cbEl) cbEl.textContent = sr ? "c← = c" : `c← ≈ ${cBack.toFixed(2)}c`;
      if (betaEl) betaEl.textContent = `β = ${beta.toFixed(2)}`;
      if (dopplerVals) {
        dopplerVals.textContent = en
          ? `f′/f · blue ${fmt(dopplerBlue, 2)} · red ${fmt(dopplerRed, 2)}`
          : `f′/f · azul ${fmt(dopplerBlue, 2)} · rojo ${fmt(dopplerRed, 2)}`;
      }
      if (dopplerBlueEl) {
        dopplerBlueEl.textContent = en ? "BLUE = ahead (compress)" : "AZUL = delante (comprime)";
        dopplerBlueEl.setAttribute("opacity", restView ? "1" : "0");
      }
      if (dopplerRedEl) {
        dopplerRedEl.textContent = en ? "RED = behind (stretch)" : "ROJO = detrás (estira)";
        dopplerRedEl.setAttribute("opacity", restView ? "1" : "0");
      }
      if (titleEl) {
        titleEl.textContent = restView
          ? en
            ? "F6 · rest lab eyes · Doppler"
            : "F6 · ojos lab reposo · Doppler"
          : en
            ? "F6 · both labs read c"
            : "F6 · ambos labs leen c";
      }
      if (subEl) {
        subEl.textContent = restView
          ? en
            ? "Compress ahead of the ship (blue), stretch behind (red) · wavefronts still expand at c"
            : "Comprime delante de la nave (azul), estira detrás (rojo) · los frentes siguen expandiéndose a c"
          : en
            ? "Both emit the same isotropic waves at the same speed c · no Doppler in this view"
            : "Ambos emiten las mismas ondas isótropas a la misma velocidad c · sin Doppler en esta vista";
      }
      if (eqLabel) {
        eqLabel.textContent = restView
          ? en
            ? "Doppler pattern · propagation speed stays c"
            : "Patrón Doppler · la velocidad de propagación sigue siendo c"
          : sr
            ? en
              ? "Ship rods/clocks scale with β → both still read c"
              : "Metros/relojes de la nave escalan con β → ambos siguen leyendo c"
            : en
              ? "Frozen instruments → detectable wind"
              : "Instrumentos congelados → viento detectable";
      }
      if (capHtml) {
        capHtml.textContent = restView
          ? en
            ? "Rest lab view: wavefronts bunch up in the ship’s direction of motion and spread out behind — still travel at c."
            : "Vista lab reposo: los frentes se apiñan en el sentido del movimiento de la nave y se abren detrás — siguen viajando a c."
          : sr
            ? en
              ? "Both labs together: each emits isotropic waves at c. No Doppler drawing here — that belongs to the rest-lab eyes view."
              : "Los dos labs a la vez: cada uno emite ondas isótropas a c. Sin dibujo Doppler aquí — eso va en ojos del lab en reposo."
            : en
              ? "If instruments ignore β, forward ≠ back — that detectable wind is what labs kill."
              : "Si los instrumentos ignoran β, delante ≠ detrás — ese viento detectable es lo que el lab mata.";
      }
      if (restWaves instanceof SVGElement) {
        // Dual: both sources equally visible. Rest-view: dim rest emitter, focus on ship Doppler.
        restWaves.setAttribute("opacity", restView ? "0.35" : "0.95");
      }
      if (restLocal) restLocal.setAttribute("opacity", restView ? "0.45" : "1");
      if (shipLocal) {
        shipLocal.textContent = "c";
      }
      const squashX = sr ? 1 : Math.max(0.25, 1 - 0.75 * beta);
      const squashY = sr ? 1 : Math.min(1.55, 1 + 0.45 * beta);
      const wavesIso = el.querySelector("#f6-waves-iso");
      const wavesDoppler = el.querySelector("#f6-waves-doppler");
      if (wavesIso instanceof SVGElement) {
        wavesIso.setAttribute("opacity", restView ? "0" : "1");
        wavesIso.setAttribute(
          "transform",
          sr || restView
            ? "translate(520 200)"
            : `translate(520 200) scale(${squashX.toFixed(3)} ${squashY.toFixed(3)})`
        );
      }
      if (wavesDoppler instanceof SVGElement) {
        wavesDoppler.setAttribute("opacity", restView ? "1" : "0");
      }
      const rays = el.querySelector("#f6-rays");
      if (rays instanceof SVGElement) {
        rays.setAttribute("opacity", restView ? "0" : sr ? "0.55" : "0.35");
      }
      const moveDur = Math.max(2.8, 6.2 - 3.2 * beta);
      const stretch = (1 + 0.55 * beta).toFixed(3);
      const compress = Math.max(0.35, 1 - 0.45 * beta).toFixed(3);
      const mover = el.querySelector("#f6-mover > animateTransform");
      if (mover) {
        const span = 40 + 55 * beta;
        // Half 1: move → (front = +x) · Half 2: move ← (flip makes front = −x)
        mover.setAttribute("values", `${-span} 0; ${span} 0; ${-span} 0`);
        mover.setAttribute("dur", `${moveDur}s`);
      }
      const flip = el.querySelector("#f6-doppler-flip");
      if (flip) {
        flip.setAttribute("dur", `${moveDur}s`);
        flip.setAttribute("begin", "0s");
      }
      const frontScale = el.querySelector("#f6-front-scale");
      if (frontScale instanceof SVGElement) {
        frontScale.setAttribute("transform", `scale(${compress} 1)`);
      }
      const rearScale = el.querySelector("#f6-rear-scale");
      if (rearScale instanceof SVGElement) {
        rearScale.setAttribute("transform", `scale(${stretch} 1)`);
      }
      if (dopplerVals) {
        dopplerVals.textContent = restView
          ? en
            ? `f′/f · ahead (blue) ${fmt(dopplerBlue, 2)} · behind (red) ${fmt(dopplerRed, 2)}`
            : `f′/f · delante (azul) ${fmt(dopplerBlue, 2)} · detrás (rojo) ${fmt(dopplerRed, 2)}`
          : en
            ? "Isotropic c · no Doppler in this view"
            : "c isótropa · sin Doppler en esta vista";
      }
      setHtml(
        "#f6-verdict",
        verdictCard(
          sr ? "ok" : "fail",
          sr ? v.ok : v.fail,
          restView
            ? en
              ? `Rest lab at β=${beta.toFixed(2)}: ahead blue×${fmt(dopplerBlue, 2)} / behind red×${fmt(dopplerRed, 2)}. Wavefronts still expand at c — only the pattern changes.`
              : `Lab reposo a β=${beta.toFixed(2)}: delante azul×${fmt(dopplerBlue, 2)} / detrás rojo×${fmt(dopplerRed, 2)}. Los frentes siguen expandiéndose a c — solo cambia el patrón.`
            : sr
              ? en
                ? `At β=${beta.toFixed(2)} both labs emit isotropic waves at c. Switch to rest-lab eyes to see Doppler. Hidden mesh stays allowed if invisible (P6 / A_L).`
                : `A β=${beta.toFixed(2)} ambos labs emiten ondas isótropas a c. Cambia a ojos lab reposo para ver Doppler. La malla oculta sigue permitida si es invisible (P6 / A_L).`
              : en
                ? `Frozen instruments at β=${beta.toFixed(2)}: forward ${cFwd.toFixed(2)}c vs back ${cBack.toFixed(2)}c — detectable wind. Labs kill this.`
                : `Instrumentos congelados a β=${beta.toFixed(2)}: delante ${cFwd.toFixed(2)}c vs detrás ${cBack.toFixed(2)}c — viento detectable. El lab mata esto.`
        )
      );
    } else if (active === "F4") {
      const mix = polarizationMix(scalarFrac);
      setText("#f4-s-val", fmt(scalarFrac, 2));
      setText("#f4-t", fmt(mix.tensor, 2));
      setText("#f4-sc", fmt(mix.scalar, 2));
      setText(
        "#f4-svg-mix",
        en
          ? `tensor ${fmt(mix.tensor, 2)} · scalar ${fmt(mix.scalar, 2)}${mix.ok ? " · under soft ceiling" : " · above soft ceiling"}`
          : `tensor ${fmt(mix.tensor, 2)} · escalar ${fmt(mix.scalar, 2)}${mix.ok ? " · bajo techo blando" : " · sobre techo blando"}`
      );
      const scalarPanel = el.querySelector("#f4-scalar-panel");
      if (scalarPanel instanceof SVGElement) {
        const op = 0.28 + 0.72 * scalarFrac;
        scalarPanel.setAttribute("opacity", op.toFixed(3));
      }
      setHtml(
        "#f4-verdict",
        verdictCard(
          mix.ok ? "ok" : "fail",
          mix.ok ? v.ok : v.fail,
          mix.ok
            ? en
              ? `“Breathing” share ${fmt(scalarFrac, 2)} is still under the soft ceiling (~${F4_SCALAR_BOUND}). Fits LIGO’s preference for stretch modes — not a proof of TUPS.`
              : `La parte de «respiración» ${fmt(scalarFrac, 2)} sigue bajo el techo blando (~${F4_SCALAR_BOUND}). Encaja con que LIGO vea modos de estiramiento — no prueba TUEP.`
            : en
              ? `“Breathing” share ${fmt(scalarFrac, 2)} is too high → would clash with LIGO/Virgo favouring stretch (spin-2) modes.`
              : `La «respiración» ${fmt(scalarFrac, 2)} es demasiada → chocaría con que LIGO/Virgo prefieren modos de estiramiento (espín 2).`
        )
      );
      const ptsT = [];
      const ptsS = [];
      for (let i = 0; i <= 40; i++) {
        const f = i / 40;
        ptsT.push({ x: f, y: 1 - f });
        ptsS.push({ x: f, y: f });
      }
      plotLinear(
        el.querySelector("#f4-canvas"),
        [
          { pts: ptsT, color: "#8aa4b5" },
          { pts: ptsS, color: "#7eb6c9" },
        ],
        {
          boundY: F4_SCALAR_BOUND,
          xLabel: en ? "f_scalar →" : "f_escalar →",
          mark: { x: scalarFrac, y: scalarFrac },
        }
      );
    } else if (active === "CONST") {
      setText("#geff-T-val", fmt(geffT, 2));
      setText("#geff-rcore-val", fmt(geffRCore, 2));
      setText("#geff-layers-val", String(geffLayers));
      for (const btn of el.querySelectorAll("[data-geff-profile]")) {
        btn.classList.toggle("is-active", btn.getAttribute("data-geff-profile") === geffProfile);
      }
      if (geffDirty || !geffLab) {
        geffLab = runSequestration3dLab({
          layers: geffLayers,
          P0: 0.5,
          c: 1,
          T: geffT,
          rCore: geffRCore,
          profile: geffProfile,
          fitMode: "image",
          boundaryMode: "dirichlet",
          iterations: 1600,
          nBins: 14,
          G_ref: 1,
          calibrate: true,
          includeField: true,
        });
        geffDirty = false;
        meshNeedsPaint = true;
      }
      if (geffSweepDirty || !geffSweep) {
        geffSweep = sweepSequestration3d({
          T: geffT,
          layersList: [8, 10, 12],
          rCoreList: [1.5, 2, 2.5],
          profile: geffProfile,
          iterations: 1100,
          fitMode: "image",
        });
        geffSweepDirty = false;
      }
      if (meshNeedsPaint && meshView && geffLab?.field) {
        meshView.paint(geffLab);
        meshNeedsPaint = false;
      }
      const lab = geffLab;
      const ratioRaw = lab.ratio_raw ?? lab.ratio_to_planck_G;
      const ratioMatched = lab.ratio_matched ?? lab.ratio_to_planck_G;
      const okFit = lab.fitR2 > 0.35 && Number.isFinite(lab.G_eff_matched) && lab.G_eff_matched > 0;
      const pctRaw = Number.isFinite(ratioRaw) ? Math.max(0, Math.min(150, ratioRaw * 100)) : 0;
      const pctMatched = Number.isFinite(ratioMatched)
        ? Math.max(0, Math.min(150, ratioMatched * 100))
        : 0;
      const pctLabelRaw = Number.isFinite(ratioRaw) ? Math.round(ratioRaw * 100) : "—";
      const pctLabelMatched = Number.isFinite(ratioMatched) ? Math.round(ratioMatched * 100) : "—";
      const A_need = Number.isFinite(lab.A_need) ? lab.A_need : NaN;
      const R = lab.R_dirichlet;
      setText("#geff-G", fmt(lab.G_eff_matched));
      setText("#geff-Graw", fmt(lab.G_eff_raw));
      setText("#geff-pct", `${pctLabelMatched}%`);
      setText("#geff-pct-raw", `${pctLabelRaw}%`);
      setText("#geff-A", fmt(lab.A));
      setText("#geff-Aneed", Number.isFinite(A_need) ? fmt(A_need) : "—");
      setText("#geff-T", fmt(lab.T));
      setText("#geff-r2", fmt(lab.fitR2, 2));
      setText("#geff-k", fmt(lab.k_green, 2));
      setText("#geff-Gmeas", "6.674×10⁻¹¹");
      setText("#geff-ncells", String(lab.nCells ?? "—"));
      setText("#geff-npin", String(lab.nPin ?? "—"));
      const fill = el.querySelector("#geff-bar-fill");
      if (fill) {
        fill.style.width = `${Math.min(100, pctMatched)}%`;
        fill.classList.toggle("is-complete", pctMatched >= 95 && pctMatched <= 105);
      }
      const fillRaw = el.querySelector("#geff-bar-fill-raw");
      if (fillRaw) {
        fillRaw.style.width = `${Math.min(100, pctRaw)}%`;
      }
      setText(
        "#geff-formula-live",
        en
          ? `image fit A=${fmt(lab.A)} · raw G_eff=${fmt(lab.G_eff_raw)} · matched (k=${fmt(lab.k_green, 2)}) G_eff=${fmt(lab.G_eff_matched)} · need A≈${fmt(A_need)}`
          : `ajuste imagen A=${fmt(lab.A)} · G_eff crudo=${fmt(lab.G_eff_raw)} · empalmado (k=${fmt(lab.k_green, 2)}) G_eff=${fmt(lab.G_eff_matched)} · hace falta A≈${fmt(A_need)}`
      );
      setHtml(
        "#geff-why",
        en
          ? `<p><strong>What we applied:</strong> soft ${lab.profile} ρ (${lab.nPin} core cells) · Dirichlet image fit (1/r−1/R, R≈${fmt(R, 1)}) · Green factor k=${fmt(lab.k_green, 2)} calibrated once on a fixed reference (not Cavendish G).</p>
             <p><strong>Raw vs matched:</strong> without k, G_eff≈${fmt(lab.G_eff_raw)} (~${pctLabelRaw}%). With continuum-matched σ, G_eff≈${fmt(lab.G_eff_matched)} (~${pctLabelMatched}%). Residual ≠1 is still open physics — we do not force 100%.</p>`
          : `<p><strong>Qué aplicamos:</strong> ρ ${lab.profile} suave (${lab.nPin} celdas de núcleo) · ajuste imagen Dirichlet (1/r−1/R, R≈${fmt(R, 1)}) · factor Green k=${fmt(lab.k_green, 2)} calibrado una vez en referencia fija (no es la G de Cavendish).</p>
             <p><strong>Crudo vs empalmado:</strong> sin k, G_eff≈${fmt(lab.G_eff_raw)} (~${pctLabelRaw}%). Con σ empalmado al continuum, G_eff≈${fmt(lab.G_eff_matched)} (~${pctLabelMatched}%). Si ≠1, el resto sigue abierto — no forzamos el 100%.</p>`
      );
      const near =
        Number.isFinite(ratioMatched) && ratioMatched > 0.85 && ratioMatched < 1.2 && lab.fitR2 > 0.5;
      setHtml(
        "#geff-verdict",
        verdictCard(
          okFit ? (near ? "ok" : "gap") : "fail",
          okFit ? (near ? v.ok : v.gap) : v.fail,
          okFit
            ? near
              ? en
                ? `Matched G_eff≈${fmt(lab.G_eff_matched)} (~${pctLabelMatched}%) is near the lattice target after Green k — still a hypothesis, not a Cavendish measurement.`
                : `G_eff empalmado≈${fmt(lab.G_eff_matched)} (~${pctLabelMatched}%) queda cerca de la meta de red tras el factor Green k — sigue siendo hipótesis, no una medida Cavendish.`
              : en
                ? `Pipeline running: raw ~${pctLabelRaw}%, matched ~${pctLabelMatched}% (k=${fmt(lab.k_green, 2)}). Gap is physical/numeric, not forced.`
                : `Pipeline en marcha: crudo ~${pctLabelRaw}%, empalmado ~${pctLabelMatched}% (k=${fmt(lab.k_green, 2)}). El hueco es físico/numérico, no forzado.`
            : en
              ? "Well fit too weak — try another 𝒯 / r_core / layers."
              : "Ajuste del pozo demasiado flojo — prueba otra 𝒯 / r_core / capas."
        )
      );
      if (geffSweep?.rows?.length) {
        const head = en
          ? `<tr><th>layers</th><th>r_core</th><th>G_raw</th><th>G_matched</th><th>R²</th></tr>`
          : `<tr><th>capas</th><th>r_núcleo</th><th>G_crudo</th><th>G_empalmado</th><th>R²</th></tr>`;
        const bodyRows = geffSweep.rows
          .map((r) => {
            const hi = Math.abs(r.G_eff_matched - 1) < 0.12 ? " class=\"is-near\"" : "";
            return `<tr${hi}><td>${r.layers}</td><td>${fmt(r.rCore, 1)}</td><td>${fmt(r.G_eff_raw, 2)}</td><td>${fmt(r.G_eff_matched, 2)}</td><td>${fmt(r.fitR2, 2)}</td></tr>`;
          })
          .join("");
        setHtml(
          "#geff-sweep",
          `<p class="falsify-sweep__note">${
            en
              ? `Sweep with fixed k=${fmt(geffSweep.k, 2)} (same Green factor). Near-1 rows are continuum-matched — not forced.`
              : `Barrido con k=${fmt(geffSweep.k, 2)} fijo (mismo factor Green). Filas ~1 = empalme continuum — no forzado.`
          }</p><table class="falsify-sweep__table"><thead>${head}</thead><tbody>${bodyRows}</tbody></table>`
        );
      }
      const meas = lab.bins.map((b) => ({ x: b.r, y: -b.deltaP }));
      const fitPts = lab.bins.map((b) => {
        const r = b.r;
        const img =
          Number.isFinite(R) && R > r ? lab.A * (1 / r - 1 / R) : lab.A > 0 ? lab.A / r : 0;
        return { x: r, y: img };
      });
      const needPts =
        Number.isFinite(A_need) && A_need > 0
          ? lab.bins.map((b) => {
              const r = b.r;
              const img =
                Number.isFinite(R) && R > r ? A_need * (1 / r - 1 / R) : A_need / Math.max(r, 1e-9);
              return { x: r, y: img };
            })
          : [];
      plotLinear(
        el.querySelector("#geff-canvas"),
        [
          { pts: meas, color: "#8aa4b5" },
          { pts: fitPts, color: "#c4a06a", width: 1.4 },
          ...(needPts.length
            ? [{ pts: needPts, color: "rgba(139, 196, 160, 0.85)", width: 1.2 }]
            : []),
        ],
        {
          xLabel: en ? "farther from knot →" : "más lejos del nudo →",
          yLabel: en ? "deeper well ↑" : "pozo más hondo ↑",
        }
      );
    }
  }

  function htmlF1(en) {
    return `
      <div class="falsify-hero">
        <div class="falsify-hero__lead">
          <h3>${en ? "F1 · Does light go equally fast in every direction?" : "F1 · ¿La luz va igual de rápido en todas las direcciones?"}</h3>
          <p>${
            en
              ? "If Space were a fixed crystal, some axes might be “preferred”. Labs check that with ultra-stable lasers. Move energy: the schematic |Δc/c| must stay under the pink ceiling."
              : "Si el Espacio fuera un cristal fijo, algunos ejes podrían ser «preferidos». Los laboratorios lo comprueban con láseres ultraestables. Mueve la energía: el |Δc/c| esquemático debe quedar bajo el techo rosa."
          }</p>
        </div>
        <div class="falsify-viz falsify-viz--hero">
          ${animSvg("F1", en ? "en" : "es")}
          <canvas class="falsify-canvas" id="f1-canvas" width="880" height="260"></canvas>
        </div>
        ${compareHtml(en, {
          measured: en
            ? "Optical resonators: any direction difference in c is tinier than about <strong>1 part in 10¹⁷</strong>. Practically isotropic."
            : "Resonadores ópticos: cualquier diferencia de c entre direcciones es menor que unas <strong>1 parte en 10¹⁷</strong>. Casi isótropo total.",
          tuep: en
            ? "A naive rigid mesh would prefer axes. TUPS hopes the preference is washed out at everyday scales — that 3D calculation is still incomplete."
            : "Una malla rígida ingenua preferiría ejes. TUEP espera que a escalas cotidianas eso se lave — el cálculo 3D aún no está cerrado.",
          status: en
            ? "Schematic curve: if the slate line crosses the pink ceiling, that reading would fail."
            : "Curva esquemática: si la línea slate cruza el techo rosa, esa lectura fallaría.",
        })}
        ${techDetails(en, "F1")}
      </div>`;
  }

  function htmlF2(en) {
    return `
      <div class="falsify-hero">
        <div class="falsify-hero__lead">
          <h3>${en ? "F2 · Do more energetic photons arrive late from far away?" : "F2 · ¿Llegan tarde los fotones más energéticos desde muy lejos?"}</h3>
          <p>${
            en
              ? "Some discrete-space ideas make hard γ-rays lag soft ones. TUEP predicts only a tiny E² delay — far below today’s telescopes. The dashed “linear LIV” ghost is what Fermi already kills; TUEP does not claim it."
              : "Algunas ideas de espacio discreto hacen que los rayos γ duros lleguen después. TUEP predice solo un retraso E² minúsculo — lejos de lo que ven los telescopios. El fantasma «LIV lineal» es lo que Fermi ya mata; TUEP no lo afirma."
          }</p>
        </div>
        <div class="falsify-viz falsify-viz--hero">
          ${animSvg("F2", en ? "en" : "es")}
          <canvas class="falsify-canvas" id="f2-canvas" width="880" height="260"></canvas>
        </div>
        ${compareHtml(en, {
          measured: en
            ? "Distant gamma-ray bursts: no clear energy-dependent lag large enough to break relativity at Fermi’s sensitivity. The bound is a <strong>ceiling</strong>, not a yes to TUPS."
            : "Estallidos γ lejanos: no hay un retraso claro con la energía que rompa la relatividad a la sensibilidad de Fermi. La cota es un <strong>techo</strong>, no un sí a TUEP.",
          tuep: en
            ? "Predicts a tiny delay that grows with energy² — so small that today’s telescopes barely see it. Does <strong>not</strong> predict a big linear lag."
            : "Predice un retraso minúsculo que crece con energía² — tan pequeño que los telescopios de hoy casi no lo ven. <strong>No</strong> predice un gran retraso lineal.",
          status: en
            ? "Barely discriminating until a full 3D lattice number exists. Move the sliders to see how small the delay stays."
            : "Casi no discrimina hasta tener un número 3D cerrado. Mueve los deslizadores: verás lo pequeño que sigue el retraso.",
        })}
        ${techDetails(en, "F2")}
      </div>`;
  }

  function htmlF3(en) {
    const v = t().verdict;
    return `
      <div class="falsify-hero">
        <div class="falsify-hero__lead">
          <h3>${en ? "F3 · Does a “pixelated” space add noise to interferometers?" : "F3 · ¿Un espacio «a píxeles» añade ruido a los interferómetros?"}</h3>
          <p>${
            en
              ? "If space jittered like a hologram, the Holometer would see extra correlated noise. TUEP’s mesh keeps vertices fixed — so it predicts no holographic position jitter."
              : "Si el espacio temblara como un holograma, el Holometer vería ruido correlacionado de más. La malla TUEP mantiene vértices fijos — predice cero temblor holográfico de posición."
          }</p>
        </div>
        <div class="falsify-viz falsify-viz--hero">
          ${animSvg("F3", en ? "en" : "es")}
        </div>
        ${compareHtml(en, {
          measured: en
            ? "Holometer: simple holographic pixelation noise was <strong>ruled out</strong>."
            : "Holometer: el ruido simple de pixelación holográfica quedó <strong>descartado</strong>.",
          tuep: en
            ? "Vertices do not move (rigid mesh), so it predicts <strong>no</strong> holographic position jitter. Any tension noise would be absurdly small (S_L ≲ 10⁻⁷⁵ m/√Hz)."
            : "Los vértices no se mueven (malla rígida): predice <strong>cero</strong> temblor holográfico de posición. Cualquier ruido de tensión sería ridículamente pequeño (S_L ≲ 10⁻⁷⁵ m/√Hz).",
          status: en
            ? "Compatible with Holometer, but the test barely separates TUPS from other quiet theories."
            : "Compatible con Holometer, pero la prueba casi no separa TUEP de otras teorías «tranquilas».",
        })}
        ${techDetails(en, "F3")}
        ${verdictCard("weak", v.weak, en
          ? "Fits the “no holographic noise” result. Hardly a unique fingerprint of TUPS."
          : "Encaja con el resultado «sin ruido holográfico». Casi no es una huella exclusiva de TUEP.")}
      </div>`;
  }

  function htmlF4(en) {
    return `
      <div class="falsify-hero">
        <div class="falsify-hero__lead">
          <h3>${en ? "F4 · Do gravity waves stretch space like spin-2?" : "F4 · ¿Las ondas de gravedad estiran el espacio como espín 2?"}</h3>
          <p>${
            en
              ? "LIGO/Virgo see ripples that stretch one direction and squeeze the perpendicular one — not a simple “inflate everything” breath. Move the scalar slider: keep breathing low."
              : "LIGO/Virgo ven rizos que estiran una dirección y comprimen la perpendicular — no un simple «inflar todo». Mueve el deslizador escalar: mantén baja la respiración."
          }</p>
        </div>
        <div class="falsify-viz falsify-viz--hero">
          ${animSvg("F4", en ? "en" : "es")}
          <canvas class="falsify-canvas" id="f4-canvas" width="880" height="220"></canvas>
        </div>
        ${compareHtml(en, {
          measured: en
            ? "Strong preference for stretch modes (h₊, hₓ). A large “breathing” (scalar) share would clash with the network."
            : "Preferencia fuerte por modos de estiramiento (h₊, hₓ). Una gran parte de «respiración» (escalar) chocaría con la red de detectores.",
          tuep: en
            ? "Builds those stretch modes into the stress map. Pressure could add a breathing mode — it must stay small."
            : "Mete esos modos de estiramiento en el mapa de esfuerzos. La presión podría añadir respiración: tiene que quedarse pequeña.",
          status: en
            ? "Move the slider: keep breathing low to stay compatible. Soft didactic ceiling ≈ 0.15."
            : "Mueve el deslizador: mantén baja la respiración para seguir compatible. Techo blando didáctico ≈ 0.15.",
        })}
        ${techDetails(en, "F4")}
      </div>`;
  }

  function htmlF5(en) {
    const v = t().verdict;
    return `
      <div class="falsify-hero">
        <div class="falsify-hero__lead">
          <h3>${en ? "F5 · Can gravity alone entangle two masses?" : "F5 · ¿Puede la gravedad sola entrelazar dos masas?"}</h3>
          <p>${
            en
              ? "A planned tabletop test (BMV-style): two tiny masses in superposition — can gravity alone make them share a quantum link? No operational yes/no from the lab yet."
              : "Una prueba de mesa prevista (estilo BMV): dos masas minúsculas en superposición — ¿puede la gravedad sola hacerles compartir un vínculo cuántico? Todavía no hay sí/no de laboratorio."
          }</p>
        </div>
        <div class="falsify-viz falsify-viz--hero">
          ${animSvg("F5", en ? "en" : "es")}
        </div>
        ${compareHtml(en, {
          measured: en
            ? "Experiment <strong>still being built</strong>. No operational yes/no from the lab yet."
            : "El experimento <strong>aún se construye</strong>. Todavía no hay un sí/no de laboratorio.",
          tuep: en
            ? "On the σ-quantum branch, predicts the same leading phase φ = G m₁ m₂ τ/(ℏ d) as ordinary Newtonian quantum gravity — not a unique smoking gun."
            : "En la rama σ-cuántica predice la misma fase líder φ = G m₁ m₂ τ/(ℏ d) que la gravedad cuántica newtoniana habitual — no es una pistola humeante exclusiva.",
          status: en
            ? "Waiting for data. A clear null with enough sensitivity would squeeze that branch."
            : "Esperando datos. Un nulo claro con sensibilidad suficiente apretaría esa rama.",
        })}
        ${techDetails(en, "F5")}
        ${verdictCard("weak", v.weak, en
          ? "Cannot decide yet — the measurement is not in."
          : "Aún no se puede decidir — la medida no ha llegado.")}
      </div>`;
  }

  function htmlF6(en) {
    return `
      <div class="falsify-f6">
        <div class="falsify-f6__lead">
          <h3>${en ? "F6 · Same c only if the ship’s meters depend on β" : "F6 · Misma c solo si los medidores de la nave dependen de β"}</h3>
          <p>${
            en
              ? "Against a hidden mesh, light <strong>looks</strong> different forward vs back for the ship. The only way both labs still <em>read</em> <strong>c</strong> is that the moving observer’s <strong>rods and clocks scale with speed</strong> (ν/ν₀, length). Measuring c ≠ “no absolute frame” — it forbids a <strong>detectable wind</strong>."
              : "Respecto a una malla oculta, la luz <strong>parece</strong> distinta delante/detrás para la nave. Lo único que hace que ambos labs <em>lean</em> <strong>c</strong> es que el observador en movimiento <strong>mide con metros y relojes que dependen de su velocidad</strong> (ν/ν₀, longitud). Medir c ≠ «no hay marco absoluto» — solo prohíbe un <strong>viento detectable</strong>."
          }</p>
        </div>
        <div class="falsify-viz falsify-viz--hero">
          <div class="falsify-f6__views" role="group" aria-label="${en ? "Camera" : "Cámara"}">
            <button type="button" class="falsify-f6__view-btn${f6View === "rest" ? " is-active" : ""}" data-f6-view="rest" title="${en ? "Doppler: compress ahead · stretch behind · still c" : "Doppler: comprime delante · estira detrás · sigue c"}">
              <strong>${en ? "Rest lab eyes" : "Ojos lab reposo"}</strong>
            </button>
            <button type="button" class="falsify-f6__view-btn${f6View === "dual" ? " is-active" : ""}" data-f6-view="dual" title="${en ? "Both emit isotropic waves at c · no Doppler" : "Ambos emiten ondas isótropas a c · sin Doppler"}">
              <strong>${en ? "Both labs" : "Los dos labs"}</strong>
            </button>
          </div>
          ${animSvg("F6", en ? "en" : "es")}
          <ol class="falsify-f6__chain" aria-label="${en ? "Why both still read c" : "Por qué ambos siguen leyendo c"}">
            <li>
              <span class="falsify-f6__chain-k">${en ? "1 · Mesh (naive)" : "1 · Malla (ingenuo)"}</span>
              <strong id="f6-chain-mesh">${en ? "forward c−v · back c+v" : "delante c−v · detrás c+v"}</strong>
            </li>
            <li>
              <span class="falsify-f6__chain-k">${en ? "2 · Ship instruments" : "2 · Instrumentos nave"}</span>
              <strong id="f6-chain-inst">ν/ν₀ · L/L₀</strong>
            </li>
            <li>
              <span class="falsify-f6__chain-k">${en ? "3 · What ship reads" : "3 · Lo que lee la nave"}</span>
              <strong id="f6-chain-read">c</strong>
            </li>
          </ol>
          <div class="falsify-f6__meters" aria-live="polite">
            <div class="falsify-f6__meter falsify-f6__meter--rest">
              <span class="falsify-f6__meter-label">${en ? "Rest lab (rods/clocks at rest)" : "Lab reposo (metros/relojes en reposo)"}</span>
              <strong id="f6-meter-rest">c</strong>
            </div>
            <div class="falsify-f6__eq" id="f6-meter-eq">=</div>
            <div class="falsify-f6__meter falsify-f6__meter--ship">
              <span class="falsify-f6__meter-label">${en ? "Ship lab (rods/clocks vs β)" : "Lab nave (metros/relojes vs β)"}</span>
              <strong id="f6-meter-ship">c</strong>
            </div>
          </div>
          <p class="falsify-f6__caption" id="f6-caption-html">${
            en
              ? "Same wave speed c from both lamps; same meter reading c because the ship’s instruments depend on β."
              : "Misma velocidad de onda c desde ambos focos; misma lectura c porque los instrumentos de la nave dependen de β."
          }</p>
        </div>
        <div class="falsify-copy falsify-f6__notes">
          ${compareHtml(en, {
            measured: en
              ? "No detectable absolute lab frame. Source velocity does not change measured c."
              : "Sin marco absoluto de lab detectable. La velocidad de la fuente no cambia el c medido.",
            tuep: en
              ? "Neo-Lorentzian: mesh rest can remain if rods/clocks of the mover hide it (P6 / A_L). Same c is a property of the instruments, not a proof of “no frame”."
              : "Neo-lorentziano: el reposo de malla puede quedar si metros/relojes del móvil lo ocultan (P6 / A_L). La misma c es propiedad de los instrumentos, no prueba de «no hay marco».",
            status: en
              ? "Open until A_L / emergence closes."
              : "Abierto hasta cerrar A_L / emergencia.",
          })}
          ${techDetails(en, "F6")}
        </div>
      </div>`;
  }

  function htmlConst(en) {
    const wiki = en ? "../wiki/en/pages/constantes-h-G-ellP.html" : "../wiki/pages/constantes-h-G-ellP.html";
    const suf = en ? ".en" : "";
    return `
      <div class="falsify-const">
        <header class="falsify-const__hero">
          <h3>${en ? "3D model: tension sequesters elasticity on the disphenoid mesh" : "Modelo 3D: la tensión secuestra elasticidad en la malla de disfenoides"}</h3>
          <p>${
            en
              ? "Soft ρ → graph Poisson (ẋ_v=0) → Dirichlet-image fit → optional Green factor k. Raw and continuum-matched G_eff are both shown; nothing is forced to 100%."
              : "ρ suave → Poisson en grafo (ẋ_v=0) → ajuste imagen Dirichlet → factor Green k opcional. Mostramos G_eff crudo y empalmado; nada se fuerza al 100%."
          }</p>
        </header>

        <section class="falsify-const__duo" aria-label="${en ? "G_eff vs lab G" : "G_eff frente a G de laboratorio"}">
          <img class="falsify-const__illu" src="../img/illustrations/eq-geff-vs-glab${suf}.svg" alt="" />
          <div class="falsify-def-grid">
            <article class="falsify-def falsify-def--eff">
              <h4>G<sub>eff</sub></h4>
              <p>${en ? "Gravity strength <strong>computed from the mesh</strong> well. Same G as the lab, in lattice units. Match means <strong>G_eff = 1</strong>." : "Intensidad de la gravedad <strong>calculada desde el pozo</strong> de la malla. La misma G que en el lab, en unidades de red. Coincide si <strong>G_eff = 1</strong>."}</p>
            </article>
            <article class="falsify-def falsify-def--lab">
              <h4>G<sub>lab</sub></h4>
              <p>${en ? "Same constant <strong>measured on Earth</strong>: ≈ 6.674×10⁻¹¹ m³/(kg·s²). Reference, not an input to the solver." : "La misma constante <strong>medida en la Tierra</strong>: ≈ 6.674×10⁻¹¹ m³/(kg·s²). Referencia, no entrada del solver."}</p>
            </article>
          </div>
          <aside class="falsify-const__bridge">
            ${
              en
                ? "<strong>When can the formula give G_lab?</strong> When the mesh well is deep enough that G_eff = A c²/(2 P₀ 𝒯) equals 1 (lattice units). We never force that result — the mesh either produces that A, or it does not."
                : "<strong>¿Cuándo puede la fórmula dar G_lab?</strong> Cuando el pozo de la malla sea tan hondo que G_eff = A c²/(2 P₀ 𝒯) valga 1 (unidades de red). Nunca forzamos ese resultado: la malla produce ese A, o no."
            }
          </aside>
        </section>

        <section class="falsify-const__how">
          <h4>${en ? "How the 3D model works" : "Cómo trabaja el modelo 3D"}</h4>
          <img class="falsify-const__illu" src="../img/illustrations/eq-knot-pressure-well${suf}.svg" alt="" />
          <ol class="falsify-pipe falsify-pipe--short">
            <li class="falsify-pipe__in">
              <span class="falsify-pipe__n">1</span>
              <div>
                <strong>${en ? "Inputs" : "Entradas"}</strong>
                <p>c · h · ${en ? "disphenoid mesh · P₀" : "malla de disfenoides · P₀"} — <span class="falsify-pipe__ban">G ${en ? "not input" : "no entra"}</span></p>
              </div>
            </li>
            <li>
              <span class="falsify-pipe__n">2</span>
              <div>
                <strong>${en ? "Sequestration" : "Secuestrado"}</strong>
                <p>${en ? "Spread 𝒯 as density ρ in the core → solve graph Poisson (3D, ẋ_v=0)." : "Repartir 𝒯 como densidad ρ en el núcleo → resolver Poisson en el grafo (3D, ẋ_v=0)."}</p>
              </div>
            </li>
            <li class="falsify-pipe__out">
              <span class="falsify-pipe__n">3</span>
              <div>
                <strong>${en ? "Read G_eff from the computed well" : "Leer G_eff del pozo calculado"}</strong>
                <p class="falsify-eq">G_eff = A c² / (2 P₀ 𝒯)</p>
              </div>
            </li>
          </ol>
        </section>

        <section class="falsify-const__live">
          <div class="falsify-const__controls">
            <p class="falsify-controls-lead">${
              en
                ? "These knobs describe <em>one knot</em> on the mesh — like choosing one planet’s mass and size. They are not universal constants like c or G."
                : "Estos mandos describen <em>un nudo</em> en la malla — como elegir la masa y el tamaño de un planeta. No son constantes universales como c o G."
            }</p>
            <div class="falsify-slider">
              <div class="falsify-slider__row">
                <span>${en ? "How “heavy” is this knot? (𝒯)" : "¿Qué tan «pesado» es este nudo? (𝒯)"}</span>
                <strong id="geff-T-val"></strong>
              </div>
              <input type="range" id="geff-T" min="0.2" max="1.2" step="0.02" value="${geffT}" />
              <p class="falsify-slider__hint">${
                en
                  ? "Not a law of nature: it is this knot’s sequestered tension (like one object’s mass). Move it to try a lighter/heavier knot — G_eff should barely change if the model is consistent."
                  : "No es una ley de la naturaleza: es la tensión secuestrada de este nudo (como la masa de un objeto). Muévelo para probar un nudo más ligero/pesado — G_eff casi no debería cambiar si el modelo es coherente."
              }</p>
            </div>
            <div class="falsify-slider">
              <div class="falsify-slider__row">
                <span>${en ? "How wide is the knot’s core?" : "¿Qué tan ancho es el núcleo del nudo?"}</span>
                <strong id="geff-rcore-val"></strong>
              </div>
              <input type="range" id="geff-rcore" min="1.2" max="3" step="0.1" value="${geffRCore}" />
              <p class="falsify-slider__hint">${
                en
                  ? "Bigger = the tension is spread over a larger ball of cells. Smaller = more concentrated at the center."
                  : "Más grande = la tensión se reparte en una bola más ancha de celdas. Más pequeño = más concentrada en el centro."
              }</p>
            </div>
            <div class="falsify-slider">
              <div class="falsify-slider__row">
                <span>${en ? "How fine / large is the mesh?" : "¿Qué tan fina / grande es la malla?"}</span>
                <strong id="geff-layers-val"></strong>
              </div>
              <input type="range" id="geff-layers" min="8" max="14" step="2" value="${geffLayers}" />
              <p class="falsify-slider__hint">${
                en
                  ? "More layers = more pieces of Space around the knot (slower, but the far edge interferes less). Like zooming out the simulation box."
                  : "Más capas = más piezas de Espacio alrededor del nudo (más lento, pero el borde lejano molesta menos). Como agrandar la caja de la simulación."
              }</p>
            </div>
            <div class="falsify-mode" role="group" aria-label="${en ? "How tension is spread" : "Cómo se reparte la tensión"}">
              <button type="button" class="falsify-mode__btn${geffProfile === "gauss" ? " is-active" : ""}" data-geff-profile="gauss">${en ? "Soft cloud" : "Nube suave"}</button>
              <button type="button" class="falsify-mode__btn${geffProfile === "tophat" ? " is-active" : ""}" data-geff-profile="tophat">${en ? "Hard ball" : "Bola dura"}</button>
            </div>
            <p class="falsify-mode__hint" id="geff-profile-hint">${
              en
                ? "Soft cloud = denser in the middle, fades out (Gauss). Hard ball = same density inside a sharp sphere (top-hat)."
                : "Nube suave = más denso en el centro y se desvanece (Gauss). Bola dura = misma densidad dentro de una esfera con borde nítido (top-hat)."
            }</p>
            <button type="button" class="falsify-run" id="geff-run">${en ? "Run 3D sequestration" : "Calcular secuestrado 3D"}</button>
            <div class="falsify-result" aria-live="polite">
              <div class="falsify-result__head">
                <span>${en ? "After continuum matching — how close to lab G?" : "Tras empalme continuum — ¿qué tan cerca de la G de lab?"}</span>
                <strong id="geff-pct"></strong>
              </div>
              <div class="falsify-result__bar">
                <div class="falsify-result__fill" id="geff-bar-fill"></div>
              </div>
              <div class="falsify-result__head falsify-result__head--raw">
                <span>${en ? "Straight from the mesh (no matching factor)" : "Directo desde la malla (sin factor de empalme)"}</span>
                <strong id="geff-pct-raw"></strong>
              </div>
              <div class="falsify-result__bar falsify-result__bar--raw">
                <div class="falsify-result__fill falsify-result__fill--raw" id="geff-bar-fill-raw"></div>
              </div>
              <p class="falsify-result__eq" id="geff-formula-live"></p>
              <dl class="falsify-stats falsify-stats--result">
                <div><dt>G<sub>eff</sub> ${en ? "matched" : "empalmado"}</dt><dd id="geff-G"></dd></div>
                <div><dt>G<sub>eff</sub> ${en ? "raw" : "crudo"}</dt><dd id="geff-Graw"></dd></div>
                <div><dt>${en ? "Target" : "Meta"}</dt><dd>1</dd></div>
                <div><dt>k ${en ? "Green" : "Green"}</dt><dd id="geff-k"></dd></div>
                <div><dt>G<sub>lab</sub></dt><dd id="geff-Gmeas"></dd></div>
                <div><dt>A ${en ? "(image)" : "(imagen)"}</dt><dd id="geff-A"></dd></div>
                <div><dt>A ${en ? "(needed)" : "(necesaria)"}</dt><dd id="geff-Aneed"></dd></div>
                <div><dt>𝒯</dt><dd id="geff-T"></dd></div>
                <div><dt>R²</dt><dd id="geff-r2"></dd></div>
              </dl>
            </div>
            <div class="falsify-why" id="geff-why"></div>
            <div id="geff-verdict"></div>
            <div class="falsify-sweep" id="geff-sweep"></div>
          </div>
          <div class="falsify-const__plot">
            <p class="falsify-viz-kicker">${en ? "3D mesh painted by the calculation (ψ from Poisson)" : "Malla 3D pintada por el cálculo (ψ del Poisson)"}</p>
            <canvas class="falsify-canvas falsify-canvas--mesh" id="geff-mesh" width="480" height="320" aria-label="${en ? "Disphenoid mesh colored by pressure well" : "Malla de disfenoides coloreada por el pozo de presión"}"></canvas>
            <ul class="falsify-plot-legend">
              <li><span class="falsify-swatch falsify-swatch--amber"></span>${en ? "Amber points = tension core ρ (knot)" : "Puntos ámbar = núcleo de tensión ρ (nudo)"}</li>
              <li><span class="falsify-swatch falsify-swatch--need"></span>${en ? "Cyan faces = deeper underpressure |ψ|" : "Caras cian = más subpresión |ψ|"}</li>
              <li><span class="falsify-swatch falsify-swatch--slate"></span>${en ? "Slate = near background P₀" : "Slate = cerca de la presión de fondo P₀"}</li>
            </ul>
            <p class="falsify-mesh-meta">${en ? "Cells" : "Celdas"} <strong id="geff-ncells">—</strong> · ${en ? "core" : "núcleo"} <strong id="geff-npin">—</strong> · ${en ? "drag to orbit" : "arrastra para orbitar"}</p>
            <p class="falsify-viz-kicker">${en ? "Radial well: image fit vs target depth" : "Pozo radial: ajuste imagen vs hondura meta"}</p>
            <canvas class="falsify-canvas" id="geff-canvas" width="480" height="240" aria-label="${en ? "Pressure dip vs distance" : "Pozo de presión frente a distancia"}"></canvas>
            <ul class="falsify-plot-legend">
              <li><span class="falsify-swatch falsify-swatch--slate"></span>${en ? "Slate = mesh measurement" : "Slate = medida en la malla"}</li>
              <li><span class="falsify-swatch falsify-swatch--amber"></span>${en ? "Amber = image fit A(1/r−1/R)" : "Ámbar = ajuste imagen A(1/r−1/R)"}</li>
              <li><span class="falsify-swatch falsify-swatch--need"></span>${en ? "Green = depth for G_eff = 1 (not forced)" : "Verde = hondura para G_eff = 1 (no forzada)"}</li>
            </ul>
            <div class="falsify-glossary">
              <p><strong>A</strong> — ${en ? "Well amplitude in the Dirichlet-image fit." : "Amplitud del pozo en el ajuste con imagen Dirichlet."}</p>
              <p><strong>k</strong> — ${en ? "Green factor: discrete↔continuum Laplacian match on a fixed reference. Not lab G." : "Factor Green: empalme Laplaciano discreto↔continuum en una referencia fija. No es G de lab."}</p>
              <p><strong>𝒯</strong> — ${en ? "Knot tension (plays the role of mass)." : "Tensión del nudo (papel de masa)."}</p>
            </div>
            <p class="falsify-gap"><a href="${wiki}">${en ? "Wiki · longer card" : "Wiki · ficha larga"}</a></p>
          </div>
        </section>
      </div>`;
  }

  function show() {
    visible = true;
    el.hidden = false;
    renderShell();
    mountBody(true);
    paintSidebar();
  }

  function hide() {
    visible = false;
    el.hidden = true;
    disposeMeshView();
    if (optsHost) {
      optsHost.innerHTML = "";
      optsHost.classList.remove("dock-opts--falsify", "dock-opts--orbitals");
    }
    if (extrasHost) extrasHost.innerHTML = "";
    setExtrasVisible?.(false);
  }

  function isVisible() {
    return visible;
  }

  function getActive() {
    return active;
  }

  function relang() {
    if (!visible) return;
    renderShell();
    mountBody(true);
    paintSidebar();
  }

  window.addEventListener("tuep:lang", relang);
  window.addEventListener("resize", () => {
    if (visible) {
      meshView?.resize?.();
      updateLive();
    }
  });

  return { show, hide, isVisible, relang, el, bindSidebar, setActive, getActive };
}
