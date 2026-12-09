/**
 * HUD 2D Powers of Ten — barra de progreso + línea fija de escala.
 * Izquierda = macro (universo) · derecha = micro (ℓ_P).
 * Hipótesis formalizada — no validación empírica.
 */
import {
  A0,
  L_P,
  SCALE_LODS,
  diveUFromLog10,
  formatMeters,
  decadeLabel,
} from "./kernelBridge.js?v=ladder-focus1";

/** Anclas visibles en la pista (etiqueta corta). */
const TAGS = {
  universe: "cosmos",
  galaxy: "galaxia",
  planet: "subpresión",
  forest: "bosque",
  cell: "célula",
  atom: "nudo",
  planck: "tren·ℓ_P",
};
const ANCHORS = SCALE_LODS.filter((l) => l.id in TAGS).map((l) => ({
  id: l.id,
  log: l.peakLog,
  u: diveUFromLog10(l.peakLog),
  tag: TAGS[l.id],
  color: l.color,
}));

/**
 * @param {HTMLElement} host
 * @param {{ onSeekU?: (u: number) => void, onSeekLog10?: (log10_m: number) => void }} [opts]
 */
export function createCascadeScaleHud(host, opts = {}) {
  const onSeekU = opts.onSeekU;

  const root = document.createElement("div");
  root.className = "cascade-scale-hud";
  root.hidden = true;
  root.setAttribute("aria-hidden", "true");
  root.title = "Arrastra la barra para saltar de escala (izq = macro, der = Planck)";

  // Línea fija de escala (siempre visible durante el buceo)
  const scaleLine = document.createElement("div");
  scaleLine.className = "cascade-scale-hud__scale-line";
  scaleLine.innerHTML =
    `<span class="cascade-scale-hud__scale-kicker">escala</span>` +
    `<span class="cascade-scale-hud__scale-name">—</span>` +
    `<span class="cascade-scale-hud__scale-sep" aria-hidden="true"></span>` +
    `<span class="cascade-scale-hud__scale-view">L<sub>view</sub> ≈ —</span>`;
  root.appendChild(scaleLine);

  const nameEl = scaleLine.querySelector(".cascade-scale-hud__scale-name");
  const viewEl = scaleLine.querySelector(".cascade-scale-hud__scale-view");

  const canvas = document.createElement("canvas");
  canvas.className = "cascade-scale-hud__canvas";
  canvas.setAttribute("role", "slider");
  canvas.setAttribute("aria-valuemin", "0");
  canvas.setAttribute("aria-valuemax", "1");
  canvas.setAttribute("aria-label", "Progreso del buceo: izquierda macro, derecha Planck");
  root.appendChild(canvas);

  const caption = document.createElement("p");
  caption.className = "cascade-scale-hud__caption";
  root.appendChild(caption);

  host.appendChild(root);

  const ctx = canvas.getContext("2d");
  let visible = false;
  /** @type {Record<string, any> | null} */
  let last = null;
  let scrubbing = false;

  const padX = 32;
  const HIT_H = 118;

  function xOfU(u, width) {
    const t = Math.min(1, Math.max(0, u));
    return padX + t * (width - 2 * padX);
  }

  function uFromClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 320;
    const x = clientX - rect.left;
    return Math.min(1, Math.max(0, (x - padX) / (w - 2 * padX || 1)));
  }

  function seekFromEvent(e) {
    let u = uFromClientX(e.clientX);
    let best = null;
    let bestD = 0.03;
    for (const a of ANCHORS) {
      const d = Math.abs(a.u - u);
      if (d < bestD) {
        bestD = d;
        best = a;
      }
    }
    if (best) u = best.u;
    onSeekU?.(u);
  }

  function onPointerDown(e) {
    if (!visible) return;
    scrubbing = true;
    canvas.setPointerCapture?.(e.pointerId);
    seekFromEvent(e);
    e.preventDefault();
    e.stopPropagation();
  }

  function onPointerMove(e) {
    if (!scrubbing) return;
    seekFromEvent(e);
    e.preventDefault();
  }

  function onPointerUp(e) {
    if (!scrubbing) return;
    scrubbing = false;
    try {
      canvas.releasePointerCapture?.(e.pointerId);
    } catch {
      /* ignore */
    }
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = root.clientWidth || host.clientWidth || 320;
    const h = HIT_H;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (last) paint(last);
  }

  /**
   * @param {Record<string, any>} live
   */
  function paint(live) {
    last = live;
    if (!visible || !ctx) return;
    const w = canvas.clientWidth || 320;
    const h = HIT_H;
    const u = live.zoom != null ? live.zoom : diveUFromLog10(live.log10_m);
    const accent = live.scaleColor || "#5ec4e0";
    const label = live.viewLabel || formatMeters(10 ** live.log10_m);
    const scaleName = live.scaleLabel || live.scale || "—";
    const dec = live.decade || decadeLabel(live.log10_m);

    // Línea fija de escala (DOM)
    if (nameEl) {
      nameEl.textContent = scaleName;
      nameEl.style.color = accent;
    }
    if (viewEl) {
      viewEl.innerHTML = `L<sub>view</sub> ≈ <strong>${label}</strong> · ${dec}`;
    }
    scaleLine.style.setProperty("--scale-accent", accent);

    ctx.clearRect(0, 0, w, h);

    // Panel
    ctx.fillStyle = "rgba(5, 10, 16, 0.88)";
    ctx.beginPath();
    roundRect(ctx, 0, 0, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = "rgba(94, 196, 224, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    roundRect(ctx, 0.5, 0.5, w - 1, h - 1, 12);
    ctx.stroke();

    const y = 46;
    const trackH = 14;
    const trackX = padX;
    const trackW = w - 2 * padX;

    // Pista
    ctx.fillStyle = "rgba(28, 40, 52, 0.95)";
    ctx.beginPath();
    roundRect(ctx, trackX, y - trackH / 2, trackW, trackH, 7);
    ctx.fill();

    // Progreso
    const xThumb = xOfU(u, w);
    const progW = Math.max(0, xThumb - trackX);
    if (progW > 0.5) {
      const grad = ctx.createLinearGradient(trackX, 0, xThumb, 0);
      grad.addColorStop(0, "rgba(94, 196, 224, 0.25)");
      grad.addColorStop(1, accent);
      ctx.fillStyle = grad;
      ctx.beginPath();
      roundRect(ctx, trackX, y - trackH / 2, progW, trackH, 7);
      ctx.fill();
    }

    // Extremos
    ctx.fillStyle = "rgba(200, 218, 232, 0.95)";
    ctx.font = '650 16px "Outfit", "Source Sans 3", system-ui, sans-serif';
    ctx.textAlign = "left";
    ctx.fillText("universo", trackX, 20);
    ctx.textAlign = "right";
    ctx.fillText("Planck", trackX + trackW, 20);

    // % progreso
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(220, 232, 242, 0.85)";
    ctx.font = '650 16px "Outfit", system-ui, sans-serif';
    ctx.fillText(`${Math.round(u * 100)}%`, w * 0.5, 20);

    // Marcas de ancla (etiquetas grandes: universo, galaxia, …)
    ctx.textAlign = "center";
    for (const a of ANCHORS) {
      const x = xOfU(a.u, w);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.fillRect(x - 0.6, y - trackH / 2 - 5, 1.4, trackH + 10);
      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '700 15px "Outfit", "Source Sans 3", system-ui, sans-serif';
      ctx.fillStyle = "rgba(230, 238, 246, 0.98)";
      ctx.fillText(a.tag, x, y + 34);
    }

    // Línea vertical de posición actual (playhead)
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(xThumb, y - 22);
    ctx.lineTo(xThumb, y + 22);
    ctx.stroke();

    // Cabeza
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(xThumb, y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(8, 12, 16, 0.9)";
    ctx.beginPath();
    ctx.arc(xThumb, y, 3.4, 0, Math.PI * 2);
    ctx.fill();

    canvas.setAttribute("aria-valuenow", String(u.toFixed(3)));
    caption.textContent = `arrastra · ℓ_P = ${L_P.toExponential(3)} m · a₀ = ${A0.toExponential(3)} m`;
  }

  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => resize()) : null;
  if (ro) ro.observe(host);

  return {
    show() {
      visible = true;
      root.hidden = false;
      root.setAttribute("aria-hidden", "false");
      resize();
    },
    hide() {
      visible = false;
      scrubbing = false;
      root.hidden = true;
      root.setAttribute("aria-hidden", "true");
      last = null;
      caption.textContent = "";
      if (nameEl) nameEl.textContent = "—";
      if (viewEl) viewEl.innerHTML = `L<sub>view</sub> ≈ —`;
    },
    /** @param {Record<string, any> | null} live */
    update(live) {
      if (!live || !visible) return;
      paint(live);
    },
    dispose() {
      ro?.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      root.remove();
    },
  };
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
