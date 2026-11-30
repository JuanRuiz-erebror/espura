import { createEngine } from "./simulations/js/engine.js";
import { createWorldMesh, FieldMode } from "./simulations/js/worldMesh.js";

const SAMPLE_N = 8000;
const AMP = 0.85;
const OMEGA = 2.8;
const WAVELENGTH = 4;

function fmtTension(v) {
  const s = v.toFixed(2);
  return v >= 0 ? `+${s}` : s;
}

function init() {
  const host = document.getElementById("wave-demo");
  if (!host) return;

  const tauEl = document.getElementById("wave-tau");
  const tensionEl = document.getElementById("wave-tension");
  const omegaEl = document.getElementById("wave-omega");
  const badge = document.getElementById("wave-demo-n");

  const engine = createEngine(host);
  engine.controls.enablePan = false;

  // skipFit: rebuild no pisa la cámara; zoom lejos tras crear la malla
  const world = createWorldMesh(engine, {
    targetCount: SAMPLE_N,
    skipFit: true,
  });
  world.setField({
    mode: FieldMode.WAVE_PLANE,
    amp: AMP,
    k: (Math.PI * 2) / WAVELENGTH,
    omega: OMEGA,
    opacity: 0.45,
  });

  engine.controls.maxDistance = 40;
  engine.controls.minDistance = 2.5;
  engine.resetCamera([10.2, 6.6, 11.0], [0, 0, 0]);

  if (badge) {
    badge.textContent = world.count.toLocaleString("es-ES");
  }
  if (omegaEl) {
    omegaEl.textContent = OMEGA.toFixed(2);
  }

  let visible = true;
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      engine.setPaused(!visible);
    },
    { threshold: 0.12 }
  );
  io.observe(host);

  engine.setFrame((t, tau) => {
    if (!visible) return;
    world.tick(t);

    const tension = AMP * Math.cos(OMEGA * t);
    if (tauEl) tauEl.textContent = tau.toLocaleString("es-ES");
    if (tensionEl) tensionEl.textContent = fmtTension(tension);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
