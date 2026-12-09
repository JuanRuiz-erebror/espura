/**
 * Escalera Powers of Ten — universo → … → Tierra+Luna → … → Planck.
 * Hipótesis formalizada — no validación empírica.
 *
 * Convención: log10_m = log₁₀(L_view/m), con L_view = semialtura visible en el
 * punto de enfoque. Cada ancla fija el L_view donde ese objeto «llena» el marco.
 * El visor 3D coloca cada nivel a su escala real (origen flotante, doble precisión):
 * no hay fundidos entre «imágenes»; los pesos de aquí solo alimentan HUD/etiquetas.
 * Distancia cosmológica: comprimida didácticamente (como Tierra–Luna).
 */
import { L_P } from "./constants.js";

export const A0 = 5.291_772_109_03e-11;
export const LOG10_L_P = Math.log10(L_P);
export const LOG10_A0 = Math.log10(A0);

/** Universo observable (marco de partida del buceo) */
export const LOG10_UNIVERSE = Math.log10(3.2e26);
/** Zoom del filamento cósmico (antes «cúmulo»; no bola NFW) */
export const LOG10_CLUSTER = Math.log10(2.0e22);
/** Galaxia (disco) */
export const LOG10_GALAXY = Math.log10(3.5e20);
/** Sistema solar */
export const LOG10_SOLAR = Math.log10(2.2e10);
/** Vista Tierra+Luna (distancia comprimida para que ambas se vean) */
export const LOG10_EARTH_MOON = Math.log10(1.4e7);
/** Vista amplia de la red / tren (~docenas de celdas en semialto) */
export const LOG10_PLANK_WIDE = LOG10_L_P + Math.log10(64);
/** Vista media del tren (cúmulo de crestas) */
export const LOG10_PLANK_MID = LOG10_L_P + Math.log10(12);
/** Tren ya fuera de cuadro → arranca zoom continuo del panal amplio */
export const LOG10_FOCUS_WIDE = LOG10_L_P + Math.log10(3.6);
/** (legado) ancla media; el cierre Cascada ya no cambia de tier */
export const LOG10_FOCUS_MID = LOG10_L_P + Math.log10(2.0);
/** Final: 2–3 disfenoides del panal amplio a encuadre */
export const LOG10_END = LOG10_L_P + Math.log10(1.15);

/**
 * Anclas narrativas.
 * metersPerUnit: unidad de longitud de la geometría de ese nivel.
 * peakLog: log₁₀ del L_view donde el nivel se ve completo.
 */
export const SCALE_LODS = Object.freeze([
  {
    id: "universe",
    metersPerUnit: 1,
    peakLog: LOG10_UNIVERSE,
    hold: true,
    label_es: "cosmos · red a gran escala",
    label_en: "cosmos · large-scale lattice",
    color: "#7ec8e0",
  },
  {
    id: "cluster",
    metersPerUnit: 1,
    peakLog: LOG10_CLUSTER,
    hold: true,
    label_es: "filamento · nudos galácticos",
    label_en: "filament · galactic knots",
    color: "#9ad0f0",
  },
  {
    id: "galaxy",
    metersPerUnit: 1,
    peakLog: LOG10_GALAXY,
    hold: true,
    label_es: "galaxia",
    label_en: "galaxy",
    color: "#e8c890",
  },
  {
    id: "solar",
    metersPerUnit: 1,
    peakLog: LOG10_SOLAR,
    hold: true,
    label_es: "sistema solar",
    label_en: "solar system",
    color: "#ffe0a0",
  },
  {
    id: "planet",
    metersPerUnit: 1,
    peakLog: LOG10_EARTH_MOON,
    hold: true,
    label_es: "Tierra + Luna · subpresión (−∇P)",
    label_en: "Earth + Moon · underpressure (−∇P)",
    color: "#5ec4e0",
  },
  {
    id: "forest",
    metersPerUnit: 1,
    peakLog: Math.log10(80),
    hold: true,
    label_es: "bosque",
    label_en: "forest",
    color: "#3d8b5f",
  },
  {
    id: "tree",
    metersPerUnit: 1,
    peakLog: Math.log10(5),
    hold: true,
    label_es: "árbol",
    label_en: "tree",
    color: "#2f6b45",
  },
  {
    id: "leaf",
    metersPerUnit: 0.01,
    peakLog: Math.log10(0.06),
    hold: true,
    label_es: "hoja",
    label_en: "leaf",
    color: "#6bbf6b",
  },
  {
    id: "cell",
    metersPerUnit: 1e-5,
    peakLog: Math.log10(3e-5),
    hold: true,
    label_es: "célula",
    label_en: "cell",
    color: "#c46ad0",
  },
  {
    id: "chromatin",
    metersPerUnit: 1e-6,
    peakLog: Math.log10(4e-6),
    hold: true,
    label_es: "núcleo · cromatina",
    label_en: "nucleus · chromatin",
    color: "#8f7be0",
  },
  {
    id: "dna",
    metersPerUnit: 1e-9,
    peakLog: Math.log10(8e-9),
    hold: true,
    label_es: "ADN",
    label_en: "DNA",
    color: "#e8a45a",
  },
  {
    id: "molecule",
    metersPerUnit: 1e-10,
    peakLog: Math.log10(6e-10),
    hold: true,
    label_es: "molécula",
    label_en: "molecule",
    color: "#d4a060",
  },
  {
    id: "atom",
    metersPerUnit: A0,
    peakLog: Math.log10(2.0e-10),
    hold: true,
    label_es: "átomo · nudo de 𝒯",
    label_en: "atom · 𝒯 knot",
    color: "#e8a45a",
  },
  {
    id: "waves",
    metersPerUnit: A0,
    peakLog: Math.log10(6e-11),
    hold: true,
    label_es: "orbitales · tren enrollado",
    label_en: "orbitals · coiled train",
    color: "#a8d8f0",
  },
  {
    id: "nucleus",
    metersPerUnit: 1e-15,
    peakLog: Math.log10(4e-15),
    hold: true,
    label_es: "núcleo · puente a la red",
    label_en: "nucleus · bridge to the lattice",
    color: "#f0a070",
  },
  {
    id: "planck",
    metersPerUnit: L_P,
    // pico HUD en vista media; el buceo sigue hasta LOG10_END (cerca)
    peakLog: LOG10_PLANK_MID,
    hold: true,
    label_es: "Planck · tren / hiperespacio didáctico",
    label_en: "Planck · train / didactic hyperspace",
    color: "#9ad7ff",
  },
]);

/** Alias UI antigua */
export const SCALE_ANCHORS = SCALE_LODS.map((l) => ({
  id: l.id,
  log10_m: l.peakLog,
  meters: 10 ** l.peakLog,
  label_es: l.label_es,
  label_en: l.label_en,
}));

/**
 * Paradas del buceo: anclas + puntos intermedios (más cuanto mayor el salto).
 */
export const DECADE_STOPS = Object.freeze(buildStops());

function buildStops() {
  /** @type {number[]} */
  const out = [];
  const peaks = SCALE_LODS.map((l) => l.peakLog);
  for (let i = 0; i < peaks.length; i++) {
    out.push(peaks[i]);
    if (i < peaks.length - 1) {
      const a = peaks[i];
      const b = peaks[i + 1];
      const span = a - b;
      let sub = 1;
      if (span > 8) sub = Math.min(4, Math.ceil(span / 6.5));
      else if (span > 2.5) sub = 3;
      else if (span > 1.2) sub = 2;
      for (let k = 1; k < sub; k++) out.push(a - (span * k) / sub);
    }
  }
  // tren amplio/medio + zoom disfenoides amplio→medio→cerca
  for (const p of [
    LOG10_PLANK_WIDE,
    LOG10_PLANK_MID,
    LOG10_FOCUS_WIDE,
    LOG10_FOCUS_MID,
    LOG10_END,
  ])
    out.push(p);
  const mono = [];
  for (const v of out.sort((a, b) => b - a)) {
    if (!mono.length || v < mono[mono.length - 1] - 1e-9) mono.push(v);
    else if (v < mono[mono.length - 1]) mono[mono.length - 1] = v;
  }
  return mono;
}

/** Índices de DECADE_STOPS que coinciden con anclas (para hold) */
export function holdStopIndices() {
  const peaks = new Set(SCALE_LODS.filter((l) => l.hold).map((l) => +l.peakLog.toFixed(5)));
  /** @type {number[]} */
  const idx = [];
  DECADE_STOPS.forEach((s, i) => {
    if (peaks.has(+s.toFixed(5))) idx.push(i);
  });
  if (!idx.includes(DECADE_STOPS.length - 1)) idx.push(DECADE_STOPS.length - 1);
  return idx;
}

/**
 * Buceo continuo en log₁₀: interpolación lineal por tramo (sin plateaus
 * de hermite doble que provocaban «saltos» al salir de cada ancla).
 * u ∈ [0,1].
 */
export function log10ViewAlongDive(u) {
  const x = Math.min(1, Math.max(0, u));
  const stops = DECADE_STOPS;
  const n = stops.length - 1;
  const holds = new Set(holdStopIndices());
  const weights = [];
  for (let i = 0; i < n; i++) {
    const atEarthMoon = Math.abs(stops[i] - LOG10_EARTH_MOON) < 0.08;
    const atPlanck = stops[i] < LOG10_L_P + 3;
    const atUniverse = stops[i] > LOG10_UNIVERSE - 2;
    // universo→filamento: más tiempo; hueco átomo→Planck y zooms finales: peso extra
    const atAtomGap = stops[i] < -9 && stops[i] > LOG10_L_P + 2;
    if (atUniverse) weights.push(2.2);
    else if (atPlanck) weights.push(1.05);
    else if (atAtomGap) weights.push(1.65);
    else if (atEarthMoon) weights.push(1.35);
    else weights.push(holds.has(i) ? 1.15 : 1.0);
  }
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const seg = weights[i] / total;
    if (x <= acc + seg || i === n - 1) {
      const k = Math.min(1, Math.max(0, (x - acc) / (seg || 1e-9)));
      return lerp(stops[i], stops[i + 1], k);
    }
    acc += seg;
  }
  return stops[n];
}

/**
 * Inversa de log10ViewAlongDive (búsqueda binaria).
 * u↑ ⇒ log↓ (macro → micro).
 */
export function diveUFromLog10(log10_m) {
  const target = Number(log10_m);
  if (!Number.isFinite(target)) return 0;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 28; i++) {
    const mid = (lo + hi) * 0.5;
    if (log10ViewAlongDive(mid) > target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) * 0.5;
}

/**
 * Opacidad por tamaño aparente (utilidad; el visor continuo ya no la usa).
 */
export function lodOpacityFromApparent(metersPerUnit, view_m, fill = 1.4, win = {}) {
  if (!(view_m > 0) || !(metersPerUnit > 0)) return 0;
  const s = (metersPerUnit / view_m) * fill;
  const fadeInA = win.fadeInA ?? 0.01;
  const fadeInB = win.fadeInB ?? 0.18;
  const fadeOutA = win.fadeOutA ?? 18;
  const fadeOutB = win.fadeOutB ?? 3500;
  const fadeIn = smooth01(fadeInA, fadeInB, s);
  const fadeOut = 1 - smooth01(fadeOutA, fadeOutB, s);
  return clamp01(fadeIn * fadeOut);
}

/**
 * Pesos de HUD: interpolación entre las dos anclas vecinas (sin vacío).
 * El cruce se concentra en el tramo central → Planck no se anticipa.
 * @returns {Record<string, number>}
 */
export function lodWeights(log10_m) {
  /** @type {Record<string, number>} */
  const w = {};
  for (const lod of SCALE_LODS) w[lod.id] = 0;
  const L = log10_m;
  const first = SCALE_LODS[0];
  const last = SCALE_LODS.at(-1);
  if (L >= first.peakLog) {
    w[first.id] = 1;
    return w;
  }
  if (L <= last.peakLog) {
    w[last.id] = 1;
    return w;
  }
  for (let i = 0; i < SCALE_LODS.length - 1; i++) {
    const a = SCALE_LODS[i];
    const b = SCALE_LODS[i + 1];
    if (L <= a.peakLog && L >= b.peakLog) {
      const t = (a.peakLog - L) / (a.peakLog - b.peakLog || 1e-9);
      const k = smooth01(0.3, 0.7, t);
      w[a.id] = 1 - k;
      w[b.id] = k;
      return w;
    }
  }
  return w;
}

/**
 * LOD narrativo activo = ancla más cercana en log.
 */
export function dominantLod(log10_m) {
  const w = lodWeights(log10_m);
  let best = SCALE_LODS[0];
  let bestD = Infinity;
  for (const lod of SCALE_LODS) {
    const d = Math.abs(log10_m - lod.peakLog);
    if (d < bestD) {
      bestD = d;
      best = lod;
    }
  }
  return { id: best.id, weight: w[best.id] ?? 0, weights: w };
}

export function apparentScale(metersPerUnit, view_m, fill = 1.6) {
  if (!(view_m > 0) || !(metersPerUnit > 0)) return 0;
  return (metersPerUnit / view_m) * fill;
}

export function formatMeters(m) {
  if (!(m > 0) || !Number.isFinite(m)) return "—";
  const log = Math.log10(m);
  if (log <= LOG10_L_P + 3) return `${(m / L_P).toPrecision(3)} ℓ_P`;
  if (Math.abs(log - LOG10_A0) < 0.45) return `${(m / A0).toPrecision(3)} a₀`;
  const LY = 9.4607e15;
  const MPC = 3.0857e22;
  if (log >= 24) return `${(m / MPC).toPrecision(3)} Mpc`;
  if (log >= 18) return `${(m / LY).toPrecision(3)} a.l.`;
  if (log >= 11) return `${(m / 1.4959787e11).toPrecision(3)} UA`;
  if (log >= 6) return `${(m / 1e3).toPrecision(3)} km`;
  if (log >= 3) return `${(m / 1e3).toPrecision(3)} km`;
  if (log >= 0) return `${m.toPrecision(3)} m`;
  if (log > -2) return `${(m * 100).toPrecision(3)} cm`;
  if (log > -3) return `${(m * 1e3).toPrecision(3)} mm`;
  if (log > -6) return `${(m * 1e6).toPrecision(3)} µm`;
  if (log > -9) return `${(m * 1e9).toPrecision(3)} nm`;
  if (log > -12) return `${(m * 1e12).toPrecision(3)} pm`;
  if (log > -15.5) return `${(m * 1e15).toPrecision(3)} fm`;
  return `10^{${log.toFixed(1)}} m`;
}

export function decadeLabel(log10_m) {
  const lod = dominantLod(log10_m);
  const hit = SCALE_LODS.find((l) => l.id === lod.id);
  if (hit && Math.abs(log10_m - hit.peakLog) < 0.55) return hit.label_es;
  const d = Math.round(log10_m);
  if (log10_m < LOG10_L_P + 2.5) return `ℓ_P = ${L_P.toExponential(3)} m`;
  if (Math.abs(log10_m - LOG10_A0) < 0.4) return `a₀ = ${A0.toExponential(3)} m`;
  if (d === 0) return "10⁰ m = 1 m";
  return `10^{${d}} m`;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}
function smooth01(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a || 1e-9)));
  return t * t * (3 - 2 * t);
}
function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}
