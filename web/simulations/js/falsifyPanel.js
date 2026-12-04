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

const COPY = {
  es: {
    title: "¿TUEP aguanta los datos?",
    line: "Seis pruebas donde el modelo podría caer. Esto no lo valida: solo muestra si, con lo que hay hoy, queda excluido, pendiente o en tensión.",
    wiki: "Wiki · apartado 11",
    howTitle: "Cómo leer esto (importante)",
    how: [
      { cls: "ok", label: "Aún no excluido", text: "La lectura actual queda bajo la cota experimental. No significa «demostrado»: solo que los datos aún no lo matan." },
      { cls: "gap", label: "Aún no se puede probar", text: "Falta predicción propia cerrada. Sin número TUEP no hay test real — la cota de consenso sola no basta." },
      { cls: "fail", label: "Tensión / podría fallar", text: "Si la predicción supera la cota, o el punto es una amenaza abierta, esa rama queda en peligro." },
    ],
    never: "Distingue siempre: cota de consenso ≠ predicción TUEP. Nada aquí demuestra que TUEP sea verdad. P1–P3 en reports/scientific/.",
    tabs: {
      F1: "F1 · Isotropía",
      F2: "F2 · Dispersión",
      F3: "F3 · Holometer",
      F4: "F4 · LIGO",
      F5: "F5 · BMV",
      F6: "F6 · Marco",
      CONST: "h · G · ℓ_P",
    },
    verdict: {
      ok: "Aún no excluido",
      gap: "Aún no se puede probar",
      fail: "Tensión — podría fallar",
      weak: "Casi no discrimina",
    },
  },
  en: {
    title: "Does TUEP survive the data?",
    line: "Six tests where the model could fall. This does not validate it: it only shows whether, with today’s data, it is excluded, pending, or under tension.",
    wiki: "Wiki · section 11",
    howTitle: "How to read this (important)",
    how: [
      { cls: "ok", label: "Not excluded yet", text: "The current reading sits under the experimental bound. That does not mean “proven” — only that data have not killed it yet." },
      { cls: "gap", label: "Cannot test yet", text: "Still missing a closed prediction. Without a TUPS number there is no real test — a consensus bound alone is not enough." },
      { cls: "fail", label: "Tension / could fail", text: "If the prediction exceeds the bound, or the point is an open threat, that branch is in danger." },
    ],
    never: "Always separate: consensus bound ≠ TUPS prediction. Nothing here proves TUPS is true. P1–P3 in reports/scientific/.",
    tabs: {
      F1: "F1 · Isotropy",
      F2: "F2 · Dispersion",
      F3: "F3 · Holometer",
      F4: "F4 · LIGO",
      F5: "F5 · BMV",
      F6: "F6 · Frame",
      CONST: "h · G · ℓ_P",
    },
    verdict: {
      ok: "Not excluded yet",
      gap: "Cannot test yet",
      fail: "Tension — could fail",
      weak: "Barely discriminates",
    },
  },
};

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
  let y1 = Math.max(...ys, 1);
  if (x1 <= x0) x1 = x0 + 1;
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
  let active = "F2";
  let E_GeV = 10;
  let D_Gpc = 1;
  let scalarFrac = 0.05;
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

  function mountBody(force = false) {
    const body = el.querySelector("#falsify-body");
    if (!body) return;
    const en = lang() === "en";
    const key = `${active}:${lang()}`;
    if (!force && body.dataset.key === key) {
      updateLive();
      return;
    }
    body.dataset.key = key;

    if (active === "F1") body.innerHTML = htmlF1(en);
    else if (active === "F2") body.innerHTML = htmlF2(en);
    else if (active === "F3") body.innerHTML = htmlF3(en);
    else if (active === "F4") body.innerHTML = htmlF4(en);
    else if (active === "F5") body.innerHTML = htmlF5(en);
    else if (active === "CONST") body.innerHTML = htmlConst(en);
    else body.innerHTML = htmlF6(en);

    bindSliders(body);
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
        }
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
              ? "Schematic residual is under the ~10⁻¹⁷ bound at this energy. Not a proof — only “not killed yet” for this toy curve."
              : "El residual esquemático queda bajo la cota ~10⁻¹⁷ a esta energía. No es una prueba: solo «aún no lo matan» para esta curva didáctica."
            : en
              ? "At this energy the schematic residual sits above the bound → that reading would be in tension with data."
              : "A esta energía el residual esquemático supera la cota → esa lectura estaría en tensión con los datos."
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
            ? `Fermi-LAT bounds delays of high-energy photons from distant GRBs. Under Eq. 7 the quadratic delay here is ${fmt(dq)} s — tiny vs instruments. So F2 barely tests TUEP until a 3D lattice calculation exists.`
            : `Fermi-LAT acota retrasos de fotones de alta energía en GRB lejanos. Bajo Eq. 7 el retraso cuadrático aquí es ${fmt(dq)} s — minúsculo frente a los instrumentos. F2 casi no pone a prueba TUEP hasta calcular la red 3D.`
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
              ? `Scalar share ${fmt(scalarFrac, 2)} is under the soft didactic bound (~${F4_SCALAR_BOUND}). Compatible for now — not a proof of TUEP.`
              : `La parte escalar ${fmt(scalarFrac, 2)} queda bajo la cota blanda didáctica (~${F4_SCALAR_BOUND}). Compatible de momento — no prueba TUEP.`
            : en
              ? `Scalar share ${fmt(scalarFrac, 2)} exceeds the soft bound → tension with multi-detector preference for spin-2.`
              : `La parte escalar ${fmt(scalarFrac, 2)} supera la cota blanda → tensión con la preferencia multidetector por espín 2.`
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
    }
  }

  function htmlF1(en) {
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "F1 · Is the speed of light the same in every direction?" : "F1 · ¿La luz va igual en todas las direcciones?"}</h3>
          <p>${
            en
              ? "A fixed lattice could prefer some directions. Experiments (optical resonators) see almost perfect isotropy. Move the slider: if the toy residual goes above the pink bound, that reading would fail."
              : "Una red fija podría preferir algunas direcciones. Los experimentos (resonadores ópticos) ven isotropía casi perfecta. Mueve el deslizador: si el residual de juguete supera la cota rosa, esa lectura fallaría."
          }</p>
          ${fichaHtml("F1", en ? "en" : "es")}
          <div class="falsify-slider">
            <div class="falsify-slider__row">
              <span>${en ? "Probe energy" : "Energía de sonda"}</span>
              <strong id="f1-e-val"></strong>
            </div>
            <input type="range" id="f1-e" min="-6" max="12" step="0.05" value="${Math.log10(E_GeV)}" />
          </div>
          <dl class="falsify-stats">
            <div><dt>${en ? "Toy residual Δc/c" : "Residual de juguete Δc/c"}</dt><dd id="f1-dc"></dd></div>
            <div><dt>${en ? "Data bound" : "Cota de los datos"}</dt><dd id="f1-bound"></dd></div>
          </dl>
          <div id="f1-verdict"></div>
          <p class="falsify-gap">${
            en
              ? "Still missing: a real Δc/c from the 3D disphenoid mesh (this curve is only a teaching sketch)."
              : "Sigue faltando: un Δc/c real desde la malla 3D de disfenoides (esta curva es solo un esquema didáctico)."
          }</p>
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
          <h3>${en ? "F2 · Do high-energy photons arrive late?" : "F2 · ¿Llegan tarde los fotones de alta energía?"}</h3>
          <p>${
            en
              ? "<strong>Fermi bound</strong> = Fermi-LAT limit on how much delay is allowed between soft and hard photons from a distant gamma-ray burst. It is a ceiling on dispersion — not a vote for TUEP."
              : "<strong>Cota Fermi</strong> = límite de Fermi-LAT a cuánto retraso se permite entre fotones blandos y duros de un estallido de rayos gamma lejano. Es un techo a la dispersión — no un voto a favor de TUEP."
          }</p>
          ${fichaHtml("F2", en ? "en" : "es")}
          <p class="falsify-gap">${
            en
              ? "Differential prediction <strong>P1</strong>: Δt ≈ D/(2c)·(E/E_P)² — ref. ~3×10⁻¹⁹ s at 31 GeV · 1 Gpc. <strong>3D note v1:</strong> centrosymmetric couplings ⇒ no linear LIV; P1 reinforced."
              : "Predicción diferencial <strong>P1</strong>: Δt ≈ D/(2c)·(E/E_P)² — ref. ~3×10⁻¹⁹ s a 31 GeV · 1 Gpc. <strong>Nota 3D v1:</strong> acoplos centrosimétricos ⇒ sin LIV lineal; P1 reforzada."
          }</p>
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
            <div><dt>v<sub>g</sub>/c (Eq. 7)</dt><dd id="f2-vg"></dd></div>
            <div><dt>1 − v<sub>g</sub>/c</dt><dd id="f2-dv"></dd></div>
            <div><dt>Δt ${en ? "quadratic (TUEP Eq. 7)" : "cuadrático (Eq. 7)"}</dt><dd id="f2-dq"></dd></div>
            <div><dt>Δt ${en ? "linear (generic LIV)" : "lineal (LIV genérico)"}</dt><dd id="f2-dl"></dd></div>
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
          <h3>${en ? "F3 · Extra interferometer noise from a “pixelated” space?" : "F3 · ¿Ruido extra en interferómetros por un espacio «pixelado»?"}</h3>
          <p>${
            en
              ? "The Holometer ruled out simple pixelation noise. TUEP keeps vertices fixed (ẋ_v=0), so it predicts <strong>no</strong> holographic position jitter (P4). Tension noise, if any, is bounded by P4b far below shot noise."
              : "El Holometer descartó ruido simple de pixelación. TUEP deja los vértices fijos (ẋ_v=0): predice <strong>nulo</strong> jitter posicional holográfico (P4). El ruido de tensión, si lo hay, queda acotado por P4b muy bajo el disparo."
          }</p>
          ${fichaHtml("F3", en ? "en" : "es")}
          <p class="falsify-gap">${
            en
              ? "<strong>P4</strong>: S_x=0. <strong>P4b</strong>: S_L ≲ ℓ_P⁴/(c L) → ASD ∼ 2×10⁻⁷⁵ m/√Hz at L=40 m."
              : "<strong>P4</strong>: S_x=0. <strong>P4b</strong>: S_L ≲ ℓ_P⁴/(c L) → ASD ∼ 2×10⁻⁷⁵ m/√Hz a L=40 m."
          }</p>
          ${verdictCard("weak", v.weak, en
            ? "Compatible with Holometer (did not claim what it excluded). Tension channel: not detectable today — F3 barely discriminates."
            : "Compatible con Holometer (no afirmaba lo excluido). Canal de tensión: indetectable hoy — F3 casi no discrimina.")}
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
          <h3>${en ? "F4 · Do gravity waves look like spin-2?" : "F4 · ¿Las ondas gravitatorias se ven como espín 2?"}</h3>
          <p>${
            en
              ? "LIGO/Virgo favour tensor modes (h₊, hₓ). TUEP builds those into σ_ij, but pressure P could add a scalar “breathing” mode. Keep the scalar fraction low to stay compatible."
              : "LIGO/Virgo favorecen modos tensoriales (h₊, hₓ). TUEP los mete en σ_ij, pero la presión P podría añadir un modo escalar de «respiración». Mantén baja la fracción escalar para seguir compatible."
          }</p>
          ${fichaHtml("F4", en ? "en" : "es")}
          <p class="falsify-gap">${
            en
              ? "<strong>P2</strong>: |v_GW−c|/c ∼ 10⁻⁸² at 100 Hz (same lattice dispersion). <strong>P2b</strong>: f_scalar ≈ 0 at leading order."
              : "<strong>P2</strong>: |v_GW−c|/c ∼ 10⁻⁸² a 100 Hz (misma dispersión de red). <strong>P2b</strong>: f_scalar ≈ 0 a orden líder."
          }</p>
          <div class="falsify-slider">
            <div class="falsify-slider__row">
              <span>${en ? "Scalar fraction" : "Fracción escalar"}</span>
              <strong id="f4-s-val"></strong>
            </div>
            <input type="range" id="f4-s" min="0" max="1" step="0.01" value="${scalarFrac}" />
          </div>
          <dl class="falsify-stats">
            <div><dt>${en ? "Tensor share" : "Parte tensorial"}</dt><dd id="f4-t"></dd></div>
            <div><dt>${en ? "Scalar share" : "Parte escalar"}</dt><dd id="f4-sc"></dd></div>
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
              ? "BMV-type experiments are still being built. TUEP (σ-quantum branch) now predicts the same leading entangling phase as Newtonian quantum gravity."
              : "Los experimentos tipo BMV aún se construyen. TUEP (rama σ-cuántica) predice ya la misma fase entrelazante líder que la gravedad cuántica newtoniana."
          }</p>
          ${fichaHtml("F5", en ? "en" : "es")}
          <p class="falsify-gap">${
            en
              ? "<strong>P5</strong>: φ = G m₁ m₂ τ /(ħ d). <strong>P5b</strong>: δφ/φ ∼ (ℓ_P/d)². A positive witness does not uniquely validate TUEP; a null with sensitivity presses the σ-quantum branch."
              : "<strong>P5</strong>: φ = G m₁ m₂ τ /(ħ d). <strong>P5b</strong>: δφ/φ ∼ (ℓ_P/d)². Un testigo positivo no valida TUEP en exclusiva; un nulo con sensibilidad aprieta la rama σ-cuántica."
          }</p>
          ${verdictCard("weak", v.weak, en
            ? "Prediction published; experiment pending. At LO same as linearized QG — F5 waits for data."
            : "Predicción publicada; experimento pendiente. A LO igual que QG linealizada — F5 espera datos.")}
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
          <h3>${en ? "F6 · Does the lattice hide a preferred rest frame?" : "F6 · ¿La red esconde un marco de reposo preferente?"}</h3>
          <p>${
            en
              ? "A rigid mesh suggests a “still” frame of Space. Relativity as observed forbids detectable absolute motion. This is the hardest philosophical and empirical tension for TUEP."
              : "Una malla rígida sugiere un marco «en reposo» del Espacio. La relatividad observada prohíbe un movimiento absoluto detectable. Es la tensión más dura — filosófica y empírica — para TUEP."
          }</p>
          ${fichaHtml("F6", en ? "en" : "es")}
          <p class="falsify-gap">${
            en
              ? "<strong>P6</strong>: ε_L ≲ A_L (ℓ_P/λ)². <strong>P6b</strong>: no lab absolute axis (SME/F1). <strong>P6c</strong>: χ=0 in balanced Kuhn vacuum. Fail via direction signatures — not one-way c alone."
              : "<strong>P6</strong>: ε_L ≲ A_L (ℓ_P/λ)². <strong>P6b</strong>: sin eje absoluto de lab (SME/F1). <strong>P6c</strong>: χ=0 en vacío Kuhn equilibrado. Fallo por firmas de dirección — no por c de ida sola."
          }</p>
          ${verdictCard("fail", v.fail, en
            ? "Still the hardest point: ontology asserts a frame; P6–P6c are the experimental contract. Emergence is hypothesized, not a finished theorem."
            : "Sigue siendo el punto más duro: la ontología afirma el marco; P6–P6c son el contrato experimental. La emergencia es hipótesis, no teorema cerrado.")}
        </div>
        <div class="falsify-viz">
          ${animSvg("F6", en ? "en" : "es")}
        </div>
      </div>`;
  }

  function htmlConst(en) {
    const v = t().verdict;
    const wiki = en ? "../wiki/en/pages/constantes-h-G-ellP.html" : "../wiki/pages/constantes-h-G-ellP.html";
    return `
      <div class="falsify-grid">
        <div class="falsify-copy">
          <h3>${en ? "Constants h, G, ℓ_P — what TUEP does (and does not) explain" : "Constantes h, G, ℓ_P — qué explica TUEP (y qué no)"}</h3>
          <p>${
            en
              ? "TUEP <strong>uses</strong> these constants; it does <strong>not</strong> compute their measured values from the lattice today. ℓ_P is adopted as the cell size; h enters via E=hν; G appears by dimensional matching in the Newtonian under-pressure form."
              : "TUEP <strong>usa</strong> estas constantes; <strong>no</strong> calcula hoy sus valores medidos desde la red. ℓ_P se adopta como tamaño de celda; h entra vía E=hν; G aparece por empalme dimensional en la forma newtoniana de subpresión."
          }</p>
          <dl class="falsify-ficha">
            <div><dt>ℓ_P</dt><dd>${en ? "Adopted — consensus √(ℏG/c³); lattice brick" : "Adoptada — consenso √(ℏG/c³); ladrillo de la red"}</dd></div>
            <div><dt>h / ℏ</dt><dd>${en ? "Used / matching — E=hν = 𝒯_γ c²; not derived" : "Usada / empalme — E=hν = 𝒯_γ c²; no derivada"}</dd></div>
            <div><dt>G</dt><dd>${en ? "Matching — F_G form with m_P²=ℏc/G; value not predicted" : "Empalme — forma F_G con m_P²=ℏc/G; valor no predicho"}</dd></div>
            <div><dt>${en ? "Open goal" : "Meta abierta"}</dt><dd>σ, P₀ → G_eff → ℏ_eff → ℓ_P ${en ? "(no hand-inserted G or h)" : "(sin meter G ni h a mano)"}</dd></div>
            <div><dt>${en ? "Success" : "Éxito"}</dt><dd>${en ? "Number not fitted to input G/h + F1–F6 exclusion" : "Número no ajustado a G/h de entrada + exclusión F1–F6"}</dd></div>
          </dl>
          ${verdictCard("gap", v.gap, en
            ? "Claiming that TUEP already explains h or G would be incorrect. Full card in the wiki."
            : "Afirmar que TUEP ya explica h o G sería incorrecto. Ficha completa en la wiki.")}
          <p class="falsify-gap"><a href="${wiki}">${en ? "Wiki · constants h, G, ℓ_P" : "Wiki · constantes h, G, ℓ_P"}</a></p>
        </div>
        <div class="falsify-viz">
          <img class="falsify-anim" src="../img/illustrations/eq-constants-status${en ? ".en" : ""}.svg" alt="" />
          <img class="falsify-anim" src="../img/illustrations/eq-constants-pipeline${en ? ".en" : ""}.svg" alt="" />
        </div>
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
    if (visible) updateLive();
  });

  return { show, hide, isVisible, relang, el };
}
