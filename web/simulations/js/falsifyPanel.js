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
import { runSequestration3dLab, sweepSequestration3d } from "./kernelBridge.js";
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
      F6: "F6 · ¿Éter / marco?",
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
      F6: "F6 · Ether / frame?",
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
      <div class="falsify-how">
        <p class="falsify-how__title">${c.howTitle}</p>
        <ul class="falsify-how__list">${how}</ul>
        <p class="falsify-how__never">${c.never}</p>
      </div>
      <nav class="falsify-tabs" role="tablist"></nav>
      <div class="falsify-body" id="falsify-body"></div>
    `;
    const nav = el.querySelector(".falsify-tabs");
    for (const id of ["F1", "F2", "F3", "F4", "F5", "F6", "CONST"]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "falsify-tab" + (id === active ? " is-active" : "");
      b.dataset.f = id;
      b.textContent = c.tabs[id];
      b.addEventListener("click", () => {
        active = id;
        renderShell();
        mountBody(true);
      });
      nav.append(b);
    }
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

  function setText(sel, text) {
    const n = el.querySelector(sel);
    if (n) n.textContent = text;
  }

  function setHtml(sel, html) {
    const n = el.querySelector(sel);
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
    } else if (active === "F4") {
      const mix = polarizationMix(scalarFrac);
      setText("#f4-s-val", fmt(scalarFrac, 2));
      setText("#f4-t", fmt(mix.tensor, 2));
      setText("#f4-sc", fmt(mix.scalar, 2));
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
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F1 · Does light go equally fast in every direction?" : "F1 · ¿La luz va igual de rápido en todas las direcciones?"}</h3>
          <p>${
            en
              ? "If Space were a fixed crystal, some axes might be “preferred”. Labs check that with ultra-stable lasers."
              : "Si el Espacio fuera un cristal fijo, algunos ejes podrían ser «preferidos». Los laboratorios lo comprueban con láseres ultraestables."
          }</p>
          ${compareHtml(en, {
            measured: en
              ? "Optical resonators: any direction difference in c is tinier than about <strong>1 part in 10¹⁷</strong>. Practically isotropic."
              : "Resonadores ópticos: cualquier diferencia de c entre direcciones es menor que unas <strong>1 parte en 10¹⁷</strong>. Casi isótropo total.",
            tuep: en
              ? "A naive rigid mesh would prefer axes. TUPS hopes the preference is washed out at everyday scales — that 3D calculation is still incomplete."
              : "Una malla rígida ingenua preferiría ejes. TUEP espera que a escalas cotidianas eso se lave — el cálculo 3D aún no está cerrado.",
            status: en
              ? "Schematic curve below: move energy. If the slate line crosses the pink ceiling, that reading would fail."
              : "Curva esquemática abajo: mueve la energía. Si la línea slate cruza el techo rosa, esa lectura fallaría.",
          })}
          ${techDetails(en, "F1")}
          <div class="falsify-slider">
            <div class="falsify-slider__row">
              <span>${en ? "Probe energy (higher = harder test)" : "Energía de la sonda (más alta = prueba más dura)"}</span>
              <strong id="f1-e-val"></strong>
            </div>
            <input type="range" id="f1-e" min="-6" max="12" step="0.05" value="${Math.log10(E_GeV)}" />
          </div>
          <dl class="falsify-stats">
            <div><dt>${en ? "Schematic |Δc/c|" : "|Δc/c| esquemático"}</dt><dd id="f1-dc"></dd></div>
            <div><dt>${en ? "Lab ceiling" : "Techo de laboratorio"}</dt><dd id="f1-bound"></dd></div>
          </dl>
          <div id="f1-verdict"></div>
        </div>
        <div class="falsify-viz">
          ${animSvg("F1", en ? "en" : "es")}
          <canvas class="falsify-canvas" id="f1-canvas" width="480" height="240"></canvas>
        </div>
      </div>`;
  }

  function htmlF2(en) {
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F2 · Do more energetic photons arrive late from far away?" : "F2 · ¿Llegan tarde los fotones más energéticos desde muy lejos?"}</h3>
          <p>${
            en
              ? "Some theories of discrete space make hard γ-rays lag soft ones across the cosmos. Fermi-LAT sets a ceiling on that lag."
              : "Algunas teorías de espacio discreto hacen que los rayos γ duros lleguen después que los blandos. Fermi-LAT pone un techo a ese retraso."
          }</p>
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
          <div class="falsify-slider">
            <div class="falsify-slider__row">
              <span>${en ? "Photon energy" : "Energía del fotón"}</span>
              <strong id="f2-e-val"></strong>
            </div>
            <input type="range" id="f2-e" min="-1" max="6" step="0.02" value="${Math.log10(E_GeV)}" />
          </div>
          <div class="falsify-slider">
            <div class="falsify-slider__row">
              <span>${en ? "Source distance" : "Distancia de la fuente"}</span>
              <strong id="f2-d-val"></strong>
            </div>
            <input type="range" id="f2-d" min="0.1" max="10" step="0.1" value="${D_Gpc}" />
          </div>
          <dl class="falsify-stats">
            <div><dt>${en ? "TUPS delay (quadratic)" : "Retraso TUEP (cuadrático)"}</dt><dd id="f2-dq"></dd></div>
            <div><dt>${en ? "Linear lag (generic LIV)" : "Retraso lineal (LIV genérico)"}</dt><dd id="f2-dl"></dd></div>
            <div><dt>v<sub>g</sub>/c</dt><dd id="f2-vg"></dd></div>
            <div><dt>1 − v<sub>g</sub>/c</dt><dd id="f2-dv"></dd></div>
          </dl>
          <div id="f2-verdict"></div>
        </div>
        <div class="falsify-viz">
          ${animSvg("F2", en ? "en" : "es")}
          <canvas class="falsify-canvas" id="f2-canvas" width="480" height="240"></canvas>
        </div>
      </div>`;
  }

  function htmlF3(en) {
    const v = t().verdict;
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F3 · Does a “pixelated” space add noise to interferometers?" : "F3 · ¿Un espacio «a píxeles» añade ruido a los interferómetros?"}</h3>
          <p>${
            en
              ? "If space jittered like a hologram, instruments like the Holometer would see extra correlated noise."
              : "Si el espacio temblara como un holograma, aparatos como el Holometer verían ruido correlacionado de más."
          }</p>
          ${compareHtml(en, {
            measured: en
              ? "Holometer: simple holographic pixelation noise was <strong>ruled out</strong>."
              : "Holometer: el ruido simple de pixelación holográfica quedó <strong>descartado</strong>.",
            tuep: en
              ? "Vertices do not move (rigid mesh), so it predicts <strong>no</strong> holographic position jitter. Any tension noise would be absurdly small."
              : "Los vértices no se mueven (malla rígida): predice <strong>cero</strong> temblor holográfico de posición. Cualquier ruido de tensión sería ridículamente pequeño.",
            status: en
              ? "Compatible with Holometer, but the test barely separates TUPS from other quiet theories."
              : "Compatible con Holometer, pero la prueba casi no separa TUEP de otras teorías «tranquilas».",
          })}
          ${techDetails(en, "F3")}
          ${verdictCard("weak", v.weak, en
            ? "Fits the “no holographic noise” result. Hardly a unique fingerprint of TUPS."
            : "Encaja con el resultado «sin ruido holográfico». Casi no es una huella exclusiva de TUEP.")}
        </div>
        <div class="falsify-viz">
          ${animSvg("F3", en ? "en" : "es")}
        </div>
      </div>`;
  }

  function htmlF4(en) {
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F4 · Do gravity waves stretch space like spin-2?" : "F4 · ¿Las ondas de gravedad estiran el espacio como espín 2?"}</h3>
          <p>${
            en
              ? "LIGO/Virgo see ripples that stretch one direction and squeeze the perpendicular one — not a simple “inflate everything” breath."
              : "LIGO/Virgo ven rizos que estiran una dirección y comprimen la perpendicular — no un simple «inflar todo»."
          }</p>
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
          <div class="falsify-slider">
            <div class="falsify-slider__row">
              <span>${en ? "“Breathing” share (scalar)" : "Parte de «respiración» (escalar)"}</span>
              <strong id="f4-s-val"></strong>
            </div>
            <input type="range" id="f4-s" min="0" max="1" step="0.01" value="${scalarFrac}" />
          </div>
          <dl class="falsify-stats">
            <div><dt>${en ? "Stretch share" : "Parte estiramiento"}</dt><dd id="f4-t"></dd></div>
            <div><dt>${en ? "Breathing share" : "Parte respiración"}</dt><dd id="f4-sc"></dd></div>
          </dl>
          <div id="f4-verdict"></div>
        </div>
        <div class="falsify-viz">
          ${animSvg("F4", en ? "en" : "es")}
          <canvas class="falsify-canvas" id="f4-canvas" width="480" height="200"></canvas>
        </div>
      </div>`;
  }

  function htmlF5(en) {
    const v = t().verdict;
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F5 · Can gravity alone entangle two masses?" : "F5 · ¿Puede la gravedad sola entrelazar dos masas?"}</h3>
          <p>${
            en
              ? "A planned tabletop test (BMV-style): put two tiny masses in superposition and ask if gravity alone can make them share a quantum link."
              : "Una prueba de mesa prevista (estilo BMV): dos masas minúsculas en superposición y preguntar si la gravedad sola puede hacerles compartir un vínculo cuántico."
          }</p>
          ${compareHtml(en, {
            measured: en
              ? "Experiment <strong>still being built</strong>. No operational yes/no from the lab yet."
              : "El experimento <strong>aún se construye</strong>. Todavía no hay un sí/no de laboratorio.",
            tuep: en
              ? "On the σ-quantum branch, predicts the same leading phase as ordinary Newtonian quantum gravity — not a unique smoking gun."
              : "En la rama σ-cuántica predice la misma fase líder que la gravedad cuántica newtoniana habitual — no es una pistola humeante exclusiva.",
            status: en
              ? "Waiting for data. A clear null with enough sensitivity would squeeze that branch."
              : "Esperando datos. Un nulo claro con sensibilidad suficiente apretaría esa rama.",
          })}
          ${techDetails(en, "F5")}
          ${verdictCard("weak", v.weak, en
            ? "Cannot decide yet — the measurement is not in."
            : "Aún no se puede decidir — la medida no ha llegado.")}
        </div>
        <div class="falsify-viz">
          ${animSvg("F5", en ? "en" : "es")}
        </div>
      </div>`;
  }

  function htmlF6(en) {
    const v = t().verdict;
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F6 · Does the mesh hide an absolute “still” frame?" : "F6 · ¿La malla esconde un marco «en reposo» absoluto?"}</h3>
          <p>${
            en
              ? "A rigid Space mesh smells like an ether: a preferred rest. Relativity, as measured, forbids detecting absolute motion."
              : "Una malla rígida del Espacio huele a éter: un reposo preferente. La relatividad, tal como se mide, prohíbe detectar movimiento absoluto."
          }</p>
          ${compareHtml(en, {
            measured: en
              ? "No absolute lab frame found. Special relativity + tight isotropy / SME bounds."
              : "No se ha encontrado marco absoluto de laboratorio. Relatividad especial + cotas fuertes de isotropía / SME.",
            tuep: en
              ? "Ontology asserts a mesh frame. The hope: Lorentz behaviour <strong>emerges</strong> so the frame stays invisible. That emergence is not a finished theorem."
              : "La ontología afirma un marco de malla. La esperanza: que el comportamiento de Lorentz <strong>emerja</strong> y el marco quede invisible. Esa emergencia no es un teorema cerrado.",
            status: en
              ? "Hardest open tension for TUPS — philosophical and experimental."
              : "La tensión abierta más dura para TUEP — filosófica y experimental.",
          })}
          ${techDetails(en, "F6")}
          ${verdictCard("fail", v.fail, en
            ? "Open threat until emergence is proven or the ontology is revised."
            : "Amenaza abierta hasta demostrar la emergencia o revisar la ontología.")}
        </div>
        <div class="falsify-viz">
          ${animSvg("F6", en ? "en" : "es")}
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
  }

  function hide() {
    visible = false;
    el.hidden = true;
    disposeMeshView();
  }

  function isVisible() {
    return visible;
  }

  function relang() {
    if (!visible) return;
    renderShell();
    mountBody(true);
  }

  window.addEventListener("espura:lang", relang);
  window.addEventListener("resize", () => {
    if (visible) {
      meshView?.resize?.();
      updateLive();
    }
  });

  return { show, hide, isVisible, relang, el };
}
