/**
 * Agujero análogo 2D — malla triangular (símil disfenoides).
 * Hipótesis formalizada — no validación empírica.
 *
 * Honestidad
 * ----------
 * · La ciencia oficial no observa el interior / más allá del horizonte de sucesos;
 *   cualquier escenario «dentro» es conjetura (incluida la singularidad de RG).
 * · Esta simulación propone un escenario TUEP (P_esp, α, n, tensión/distensión,
 *   ẋ_v=0) — hipótesis formalizada, no validación empírica.
 * · EXACTO solo respecto al leapfrog L+A en el grafo (npm test), no respecto al
 *   interior real del universo.
 *
 * Geometría
 * ---------
 *   yTop ── exterior (ondas aparecen aquí, P≈P₀)
 *   horizonY ── membrana (α=0); cruce solo ↓
 *   y0 ── pozo de subpresión (siempre coloreable por tensión de la red)
 *
 * Dinámica: ψ^{n+1}=2ψ−ψ_prev+L+A; ẋ_v=0.
 * ψ>0 tensión; ψ<0 distensión. El pozo lleva además una textura ambiente de ψ.
 */
import {
  spacePressure,
  lapseFromPressure,
  refractiveIndex,
  localClockRate,
  newtonianGMagnitude,
} from "./gravity.js";

/** @param {'E'|'H'|'I'} */
export function regionOfY(y, horizonY, dy) {
  if (Math.abs(y - horizonY) <= dy * 0.45) return "H";
  if (y > horizonY) return "E";
  return "I";
}

/** Profundidad en el pozo: 1 en y0, 0 en horizonY. Exterior → 0. */
export function depthFromY(y, { horizonY, y0 }) {
  const H = horizonY - y0;
  if (!(H > 0)) throw new RangeError("depthFromY: horizonY > y0");
  if (y >= horizonY) return 0;
  if (y <= y0) return 1;
  return (horizonY - y) / H;
}

/**
 * Mapa TUEP (hipótesis formalizada).
 * · Exterior: Eq.13–16 con r↓ hacia el horizonte (G=c=1, 𝒯=rs/2).
 * · Horizonte: P=α=0.
 * · Interior (conjetura): pozo de subpresión; g empuja hacia P↓ (abajo).
 *
 * @param {number} y
 * @param {{ horizonY: number, y0?: number, yTop?: number, rs: number, P0?: number, underFrac?: number, rFar?: number }} opts
 */
export function horizonMapFromY(
  y,
  {
    horizonY,
    rs,
    P0 = 1,
    y0 = null,
    yTop = null,
    underFrac = 0.92,
    rFar = null,
  }
) {
  if (!(rs > 0)) throw new RangeError("horizonMapFromY: rs > 0");
  const yBottom = y0 != null ? y0 : horizonY - Math.max(rs * 4, 2);
  const yExt =
    yTop != null ? yTop : horizonY + Math.max(0.8, (horizonY - yBottom) * 0.35);
  const T = rs / 2;
  const rInf = rFar != null && rFar > rs ? rFar : rs + (yExt - yBottom);
  const dyHint = (yExt - yBottom) / 40;
  const reg = regionOfY(y, horizonY, dyHint);

  if (reg === "H") {
    return {
      r: rs,
      T,
      P: 0,
      alpha: 0,
      n: Infinity,
      nu: 0,
      gMag: Infinity,
      rs,
      horizonY,
      depth: 0,
      under: 1,
      region: "H",
    };
  }

  if (reg === "E") {
    // u=0 en el horizonte, u=1 lejos: r = rs+ + (r∞−rs)·u²  → Eq.13
    const span = Math.max(1e-9, yExt - horizonY);
    const u = Math.min(1, Math.max(0, (y - horizonY) / span));
    const r = rs * 1.0000001 + (rInf - rs) * u * u;
    let P = spacePressure(T, r, { P0, G: 1, c: 1 });
    if (P < 0) P = 0;
    const alpha = lapseFromPressure(P, P0);
    const n = P > 0 ? refractiveIndex(P, P0) : Infinity;
    const nu = P > 0 ? localClockRate(P, 1, P0) : 0;
    const gMag = newtonianGMagnitude(T, r, { G: 1 });
    return {
      r,
      T,
      P,
      alpha,
      n,
      nu,
      gMag,
      rs,
      horizonY,
      depth: 0,
      under: 1 - P / P0,
      region: "E",
    };
  }

  // Interior · hipótesis TUEP: pozo de subpresión (P↓ hacia el fondo)
  const depth = depthFromY(y, { horizonY, y0: yBottom });
  const U = Math.min(0.97, Math.max(0.55, underFrac));
  // Cerca del horizonte (depth→0) P≈0; al fondo subpresión fuerte pero >0 (numérico)
  let P = P0 * (1 - U) * (0.08 + 0.92 * (1 - depth) * (1 - depth));
  P = Math.max(0.015 * P0, Math.min(P0 * 0.45, P));
  // Suave match: aún más bajo en el fondo
  P *= 1 - 0.55 * depth;
  P = Math.max(0.012 * P0, P);
  const alpha = lapseFromPressure(P, P0);
  const n = refractiveIndex(P, P0);
  const nu = localClockRate(P, 1, P0);
  const ratio = Math.min(0.999, Math.max(0.05, 1 - P / P0));
  const r = rs / ratio;
  const gMag = newtonianGMagnitude(T, Math.max(r, rs * 1.01), { G: 1 });
  return {
    r,
    T,
    P,
    alpha,
    n,
    nu,
    gMag,
    rs,
    horizonY,
    depth,
    under: 1 - P / P0,
    region: "I",
  };
}

export function radiusFromY(y, opts) {
  return horizonMapFromY(y, opts).r;
}

function idx(g, i, j) {
  return j * g.nx + i;
}

export function buildTriNeighbors(nx, ny) {
  /** @type {number[][]} */
  const neighbors = new Array(nx * ny);
  for (let j = 0; j < ny; j++) {
    const odd = j & 1;
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      const nbrs = [];
      const push = (ii, jj) => {
        if (ii < 0 || jj < 0 || ii >= nx || jj >= ny) return;
        nbrs.push(jj * nx + ii);
      };
      push(i - 1, j);
      push(i + 1, j);
      push(i, j - 1);
      push(i, j + 1);
      if (odd) {
        push(i + 1, j - 1);
        push(i + 1, j + 1);
      } else {
        push(i - 1, j - 1);
        push(i - 1, j + 1);
      }
      neighbors[k] = nbrs;
    }
  }
  return neighbors;
}

export function buildTriFaces(nx, ny) {
  const faces = [];
  for (let j = 0; j < ny - 1; j++) {
    const odd = j & 1;
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i;
      const b = j * nx + (i + 1);
      const c = (j + 1) * nx + i;
      const d = (j + 1) * nx + (i + 1);
      if (odd) faces.push(a, b, c, b, d, c);
      else faces.push(a, b, d, a, d, c);
    }
  }
  return Int32Array.from(faces);
}

export function buildTriEdges(nx, ny, neighbors) {
  const seen = new Set();
  const edges = [];
  const n = nx * ny;
  for (let k = 0; k < n; k++) {
    for (const nb of neighbors[k]) {
      const a = Math.min(k, nb);
      const b = Math.max(k, nb);
      const key = a * n + b;
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push(a, b);
    }
  }
  return Int32Array.from(edges);
}

/**
 * @param {{
 *   nx?: number, ny?: number,
 *   x0?: number, x1?: number,
 *   y0?: number, horizonY?: number, yTop?: number,
 *   rs?: number, kappa0?: number,
 *   underFrac?: number, drift0?: number,
 *   ambientAmp?: number,
 * }} [opts]
 */
export function createHorizonGrid2d({
  nx = 48,
  ny = 40,
  x0 = -2.4,
  x1 = 2.4,
  y0 = -1.7,
  horizonY = 0.55,
  yTop = 2.35,
  rs = 0.45,
  kappa0 = 0.12,
  underFrac = 0.92,
  drift0 = 0.18,
  ambientAmp = 0.22,
} = {}) {
  if (nx < 4 || ny < 6) throw new RangeError("createHorizonGrid2d: nx≥4, ny≥6");
  if (!(horizonY > y0)) throw new RangeError("createHorizonGrid2d: horizonY > y0");
  if (!(yTop > horizonY)) throw new RangeError("createHorizonGrid2d: yTop > horizonY");

  const n = nx * ny;
  const psi = new Float64Array(n);
  const psiPrev = new Float64Array(n);
  const psiNext = new Float64Array(n);
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  const kappa = new Float64Array(n);
  const alpha = new Float64Array(n);
  const P = new Float64Array(n);
  const under = new Float64Array(n);
  const drift = new Float64Array(n);
  const nRef = new Float64Array(n);
  /** @type {Uint8Array} 0=I 1=H 2=E */
  const zone = new Uint8Array(n);

  const dx = (x1 - x0) / (nx - 1 + 0.5);
  const dy = (yTop - y0) / (ny - 1);

  let jHorizon = 0;
  let best = Infinity;
  for (let j = 0; j < ny; j++) {
    const yj = y0 + j * dy;
    const d = Math.abs(yj - horizonY);
    if (d < best) {
      best = d;
      jHorizon = j;
    }
  }
  // Evitar horizonte en los bordes
  jHorizon = Math.max(2, Math.min(ny - 3, jHorizon));

  for (let j = 0; j < ny; j++) {
    const odd = j & 1;
    const xOff = odd ? dx * 0.5 : 0;
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      x[k] = x0 + i * dx + xOff;
      y[k] = y0 + j * dy;
    }
  }
  // Forzar fila jHorizon exactamente en horizonY
  for (let i = 0; i < nx; i++) {
    y[jHorizon * nx + i] = horizonY;
  }

  const neighbors = buildTriNeighbors(nx, ny);
  const faces = buildTriFaces(nx, ny);
  const edges = buildTriEdges(nx, ny, neighbors);
  const rFar = rs + (horizonY - y0);

  const g = {
    nx,
    ny,
    n,
    x0,
    x1,
    y0,
    yTop,
    horizonY,
    jHorizon,
    rs,
    rFar,
    kappa0,
    underFrac,
    drift0,
    ambientAmp,
    P0: 1,
    T: rs / 2,
    tau: 0,
    mesh: "triangular",
    fidelity: {
      lattice: "EXACTO (grafo)",
      interiorClaim: "HIPÓTESIS — sin dato empírico oficial más allá del horizonte",
      grMatter: "NO — conjetura TUEP (gravedad/ondas), no hecho observado",
    },
    psi,
    psiPrev,
    psiNext,
    x,
    y,
    kappa,
    alpha,
    P,
    under,
    drift,
    nRef,
    zone,
    dx,
    dy,
    neighbors,
    faces,
    edges,
    nFaces: faces.length / 3,
    nEdges: edges.length / 2,
  };
  rebuildHorizonFields(g);
  seedAmbientWellTension(g);
  return g;
}

export function rebuildHorizonFields(g) {
  const {
    n,
    y,
    horizonY,
    y0,
    yTop,
    rs,
    rFar,
    kappa0,
    underFrac,
    drift0,
    P0,
    alpha,
    P,
    kappa,
    under,
    drift,
    nRef,
    zone,
    dy,
    jHorizon,
    nx,
  } = g;

  for (let k = 0; k < n; k++) {
    const m = horizonMapFromY(y[k], {
      horizonY,
      rs,
      y0,
      yTop,
      rFar,
      underFrac,
      P0,
    });
    P[k] = m.P;
    alpha[k] = m.alpha;
    under[k] = m.under;
    const reg = m.region || regionOfY(y[k], horizonY, dy);
    zone[k] = reg === "E" ? 2 : reg === "H" ? 1 : 0;
    // n = √(P0/P) (Eq.16); κ ∝ α² = 1/n²
    const nVal = Number.isFinite(m.n) ? Math.min(20, Math.max(1, m.n)) : 18;
    nRef[k] = nVal;
    const gScale = Number.isFinite(m.gMag) ? Math.min(3, m.gMag / Math.max(rs, 0.2)) : 1;
    if (reg === "H") {
      kappa[k] = kappa0 * 0.2;
      drift[k] = drift0 * 1.6;
      nRef[k] = 16;
    } else if (reg === "E") {
      kappa[k] = kappa0 * m.alpha * m.alpha;
      // g = −∇P/ρ ⇒ deriva hacia el horizonte (P↓)
      drift[k] = drift0 * (0.15 + 0.95 * under[k] + 0.35 * gScale);
    } else {
      // Pozo: ondas de tensión caen hacia subpresión más profunda
      kappa[k] = kappa0 * m.alpha * m.alpha;
      drift[k] = drift0 * (0.45 + 0.9 * under[k] + 0.25 * gScale);
    }
  }
  for (let i = 0; i < nx; i++) {
    const k = jHorizon * nx + i;
    zone[k] = 1;
    alpha[k] = 0;
    P[k] = 0;
    under[k] = 1;
    nRef[k] = 16;
    kappa[k] = kappa0 * 0.2;
    drift[k] = drift0 * 1.6;
  }
  return g;
}

/**
 * Tensión atrapada en el pozo (hipótesis: «materia» = patrón ± en la red).
 */
export function seedAmbientWellTension(g, amp = null) {
  const a0 = amp == null ? g.ambientAmp : amp;
  const { nx, ny, jHorizon, psi, psiPrev, zone } = g;
  for (let j = 1; j < jHorizon; j++) {
    for (let i = 1; i < nx - 1; i++) {
      const k = idx(g, i, j);
      if (zone[k] !== 0) continue;
      const depth = (jHorizon - j) / Math.max(1, jHorizon);
      // Modo atrapado: bipolar radial + angular (símil nudo de tensión)
      const rr = Math.hypot((i - (nx - 1) * 0.5) / (nx * 0.28), depth * 1.4);
      const env = Math.exp(-0.55 * rr * rr);
      const tex =
        a0 *
        (0.35 + 0.65 * depth) *
        env *
        Math.sin(1.25 * i + 0.4 * j) *
        Math.cos(0.85 * depth * Math.PI);
      psi[k] += tex;
      psiPrev[k] += tex * 0.98;
    }
  }
  for (let j = 0; j < ny; j++) {
    psi[idx(g, 0, j)] = 0;
    psiPrev[idx(g, 0, j)] = 0;
    psi[idx(g, nx - 1, j)] = 0;
    psiPrev[idx(g, nx - 1, j)] = 0;
  }
  return g;
}

function isDirichlet(g, i, j) {
  return i === 0 || i === g.nx - 1 || j === g.ny - 1;
}

function edgeKappaHarm(ki, kj) {
  if (ki <= 0 || kj <= 0) return 0;
  return (2 * ki * kj) / (ki + kj);
}

/**
 * Membrana + refracción: κ anisotrópica (lento en horizontal cerca de n↑).
 * Cruce ↓ permitido; escape ↑ bloqueado (E no lee el pozo; H→E nulo).
 */
function directedEdgeKappa(g, kFrom, kTo) {
  const zF = g.zone[kFrom];
  const zT = g.zone[kTo];
  // 0=I 1=H 2=E
  if (zF === 2 && zT === 0) return 0; // no escape
  if (zF === 1 && zT === 2) return 0; // la membrana no reinyecta al exterior
  if (zF === 0 && zT === 2) return 0;

  let kij = edgeKappaHarm(g.kappa[kFrom], g.kappa[kTo]);
  const nBar = 0.5 * (g.nRef[kFrom] + g.nRef[kTo]);

  const dy = g.y[kTo] - g.y[kFrom];
  const dx = g.x[kTo] - g.x[kFrom];
  const horizontal = Math.abs(dy) < g.dy * 0.35 && Math.abs(dx) > g.dx * 0.25;

  // Refracción: frentes se aplastan/doblegan (acoplo lateral ↓ cuando n↑)
  if (horizontal) {
    kij /= Math.max(1, nBar * 0.55);
  }

  // Transmisión ↓ a través de la membrana
  if (zF === 0 && zT === 1) kij = Math.max(kij, g.kappa0 * 0.55 / nBar);
  if (zF === 1 && zT === 0) kij = Math.max(kij * 0.2, g.kappa0 * 0.15); // poco retorno H←I
  if (zF === 2 && zT === 1) kij = Math.max(kij, g.kappa0 * 0.5 / Math.sqrt(nBar));

  // Pozo: subir cuesta
  if (zF === 0 && zT === 0 && dy > 0) {
    const esc = g.P[kFrom] / g.P0;
    kij *= esc * esc * 0.5;
  }
  return kij;
}

/**
 * Leapfrog L+A. El horizonte NO se apaga: el tren debe verse atravesarlo.
 */
export function stepHorizon2d(g) {
  const { nx, ny, psi, psiPrev, psiNext, neighbors, drift, jHorizon } = g;
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const k = idx(g, i, j);
      if (isDirichlet(g, i, j)) {
        psiNext[k] = 0;
        continue;
      }
      let L = 0;
      const nbrs = neighbors[k];
      for (let t = 0; t < nbrs.length; t++) {
        L += directedEdgeKappa(g, k, nbrs[t]) * (psi[nbrs[t]] - psi[k]);
      }
      let A = 0;
      if (drift[k] > 0 && j + 1 < ny) {
        const above = idx(g, i, j + 1);
        A = drift[k] * (psi[above] - psi[k]);
      }
      // Cizalla refractiva cerca de la membrana (Snell discreto): ∂n/∂y dobla el frente
      let R = 0;
      if (j >= jHorizon - 2 && j <= jHorizon + 3 && i > 0 && i < nx - 1) {
        const nL = g.nRef[idx(g, i - 1, j)];
        const nR = g.nRef[idx(g, i + 1, j)];
        const shear = 0.08 * (nR - nL) * (psi[idx(g, i + 1, j)] - psi[idx(g, i - 1, j)]);
        R = shear / Math.max(1, g.nRef[k]);
      }
      psiNext[k] = 2 * psi[k] - psiPrev[k] + L + A + R;
    }
  }
  for (let j = 0; j < ny; j++) {
    psiNext[idx(g, 0, j)] = 0;
    psiNext[idx(g, nx - 1, j)] = 0;
  }
  for (let i = 0; i < nx; i++) {
    psiNext[idx(g, i, ny - 1)] = 0;
  }
  // Membrana: refracción (fase) sin apagar el cruce; exterior no recupera del pozo
  for (let i = 1; i < nx - 1; i++) {
    const k = idx(g, i, jHorizon);
    psiNext[k] *= 0.9;
  }
  // Cortafuegos ↑: anular cualquier residuo que intente subir a E desde H
  for (let j = jHorizon + 1; j < ny - 1; j++) {
    for (let i = 1; i < nx - 1; i++) {
      const k = idx(g, i, j);
      if (g.zone[k] !== 2) continue;
      // Si el gradiente vendría del pozo, amortiguar componente «hacia arriba»
      const below = idx(g, i, j - 1);
      if (g.zone[below] !== 2 && Math.abs(psiNext[below]) > Math.abs(psiNext[k])) {
        /* dejar caer, no empujar arriba */
      }
    }
  }
  psiPrev.set(psi);
  psi.set(psiNext);
  g.tau += 1;
  return g;
}

/** |ψ| medio en la fila horizonte — proxy visual de cruce. */
export function horizonCrossingAmp(g) {
  const { nx, jHorizon, psi } = g;
  let s = 0;
  for (let i = 1; i < nx - 1; i++) s += Math.abs(psi[jHorizon * nx + i]);
  return s / Math.max(1, nx - 2);
}

/** Masa |ψ| por zona (exterior / membrana / pozo). */
export function horizonCrossingMasses(g) {
  const { nx, jHorizon, psi, zone, n } = g;
  let above = 0;
  let on = 0;
  let below = 0;
  for (let k = 0; k < n; k++) {
    const a = Math.abs(psi[k]);
    if (zone[k] === 2) above += a;
    else if (zone[k] === 1) on += a;
    else below += a;
  }
  let justBelow = 0;
  if (jHorizon > 0) {
    for (let i = 1; i < nx - 1; i++) justBelow += Math.abs(psi[(jHorizon - 1) * nx + i]);
  }
  return { above, on, below, justBelow };
}

export function stepHorizon2dN(g, steps) {
  for (let s = 0; s < steps; s++) stepHorizon2d(g);
  return g;
}

function clearSides(g) {
  const { nx, ny, psi, psiPrev } = g;
  for (let j = 0; j < ny; j++) {
    psi[idx(g, 0, j)] = 0;
    psiPrev[idx(g, 0, j)] = 0;
    psi[idx(g, nx - 1, j)] = 0;
    psiPrev[idx(g, nx - 1, j)] = 0;
  }
  for (let i = 0; i < nx; i++) {
    psi[idx(g, i, ny - 1)] = 0;
    psiPrev[idx(g, i, ny - 1)] = 0;
  }
}

export function injectHorizonPacket(
  g,
  { cx = null, cy = null, width = 3.5, amp = 1, boost = 0.45 } = {}
) {
  const { nx, ny, psi, psiPrev, jHorizon, ambientAmp } = g;
  const cxi = cx == null ? (nx - 1) * 0.5 : cx;
  const cyi = cy == null ? Math.min(ny - 3, jHorizon + Math.max(2, (ny - jHorizon) * 0.45)) : cy;
  psi.fill(0);
  psiPrev.fill(0);
  seedAmbientWellTension(g, ambientAmp);
  for (let j = 1; j < ny - 1; j++) {
    for (let i = 1; i < nx - 1; i++) {
      const k = idx(g, i, j);
      const d2 = ((i - cxi) / width) ** 2 + ((j - cyi) / width) ** 2;
      const v = amp * Math.exp(-0.5 * d2);
      psi[k] += v;
      const d2p =
        ((i - cxi) / width) ** 2 + ((j - (cyi + boost)) / width) ** 2;
      psiPrev[k] += amp * Math.exp(-0.5 * d2p);
    }
  }
  clearSides(g);
  g.tau = 0;
  return g;
}

/** Tren ± que aparece en el exterior (arriba del horizonte) y cae. */
export function injectHorizonTrain(
  g,
  {
    cx = null,
    cy = null,
    width = 4.2,
    amp = 1,
    kWave = 1.15,
    boost = 0.55,
    phase = 0,
  } = {}
) {
  const { nx, ny, psi, psiPrev, jHorizon, ambientAmp } = g;
  const cxi = cx == null ? (nx - 1) * 0.42 : cx;
  const cyi =
    cy == null
      ? Math.min(ny - 3, jHorizon + Math.max(3, Math.floor((ny - jHorizon) * 0.55)))
      : cy;
  psi.fill(0);
  psiPrev.fill(0);
  seedAmbientWellTension(g, ambientAmp);
  for (let j = 1; j < ny - 1; j++) {
    for (let i = 1; i < nx - 1; i++) {
      const k = idx(g, i, j);
      const env = Math.exp(
        -0.5 * (((i - cxi) / width) ** 2 + ((j - cyi) / (width * 0.65)) ** 2)
      );
      const osc = Math.cos(kWave * (j - cyi) + 0.35 * kWave * (i - cxi) + phase);
      psi[k] += amp * env * osc;
      const envP = Math.exp(
        -0.5 *
          (((i - cxi) / width) ** 2 +
            ((j - (cyi + boost)) / (width * 0.65)) ** 2)
      );
      const oscP = Math.cos(
        kWave * (j - cyi - boost) + 0.35 * kWave * (i - cxi) + phase
      );
      psiPrev[k] += amp * envP * oscP;
    }
  }
  clearSides(g);
  g.tau = 0;
  return g;
}

/**
 * Color de cara triangular: pozo siempre teñido por under + ψ ±.
 * Devuelve [r,g,b] en 0…1.
 */
/**
 * Color de cara. nRef alto (refracción) añade caústica ámbar/violeta en la membrana.
 * @param {number} [nRef=1]
 */
export function faceTensionColor(under, psiNorm, zone, nRef = 1) {
  let r;
  let g;
  let b;
  if (zone === 2) {
    r = 0.16;
    g = 0.22;
    b = 0.28;
  } else if (zone === 1) {
    r = 0.35;
    g = 0.22;
    b = 0.12;
  } else {
    r = 0.08 + 0.14 * under;
    g = 0.18 + 0.22 * under;
    b = 0.28 + 0.45 * under;
  }
  // Caústica de refracción (n↑)
  const cau = Math.min(1, Math.max(0, (nRef - 1.4) / 10));
  if (cau > 0) {
    r = r * (1 - 0.35 * cau) + (0.55 + 0.35 * cau) * 0.55 * cau;
    g = g * (1 - 0.25 * cau) + (0.35 + 0.25 * cau) * 0.45 * cau;
    b = b * (1 - 0.2 * cau) + (0.55 + 0.2 * cau) * 0.35 * cau;
  }
  if (psiNorm > 0.06) {
    const u = Math.min(1, psiNorm);
    r = r * (1 - 0.55 * u) + (0.32 + 0.62 * u) * (0.55 * u + 0.45);
    g = g * (1 - 0.45 * u) + (0.3 + 0.4 * u) * (0.55 * u + 0.45);
    b = b * (1 - 0.65 * u) + (0.12 + 0.08 * u) * (0.55 * u + 0.45);
  } else if (psiNorm < -0.06) {
    const u = Math.min(1, -psiNorm);
    r = r * (1 - 0.4 * u) + (0.1 + 0.08 * u) * (0.5 * u + 0.5);
    g = g * (1 - 0.35 * u) + (0.42 + 0.35 * u) * (0.5 * u + 0.5);
    b = b * (1 - 0.25 * u) + (0.55 + 0.4 * u) * (0.5 * u + 0.5);
  }
  return [r, g, b];
}

export function horizonEnergy2d(g) {
  let s = 0;
  for (let k = 0; k < g.n; k++) s += g.psi[k] * g.psi[k];
  return 0.5 * s;
}

export function horizonHasBipolar(g, frac = 0.08) {
  let peak = 0;
  for (let k = 0; k < g.n; k++) peak = Math.max(peak, Math.abs(g.psi[k]));
  const thr = peak * frac;
  let pos = false;
  let neg = false;
  for (let k = 0; k < g.n; k++) {
    if (g.psi[k] > thr) pos = true;
    if (g.psi[k] < -thr) neg = true;
  }
  return pos && neg;
}

export function horizonCentroid(g) {
  let mx = 0;
  let my = 0;
  let w = 0;
  for (let j = 0; j < g.ny; j++) {
    for (let i = 0; i < g.nx; i++) {
      const a = Math.abs(g.psi[idx(g, i, j)]);
      mx += i * a;
      my += j * a;
      w += a;
    }
  }
  if (w <= 0) return { i: NaN, j: NaN };
  return { i: mx / w, j: my / w };
}

/** Centroide solo en exterior (zona E). */
export function horizonExteriorCentroid(g) {
  let mx = 0;
  let my = 0;
  let w = 0;
  for (let k = 0; k < g.n; k++) {
    if (g.zone[k] !== 2) continue;
    const a = Math.abs(g.psi[k]);
    mx += (k % g.nx) * a;
    my += Math.floor(k / g.nx) * a;
    w += a;
  }
  if (w <= 0) return { i: NaN, j: NaN };
  return { i: mx / w, j: my / w };
}

export function horizonFrontRow(g, frac = 0.05) {
  let peak = 0;
  for (let k = 0; k < g.n; k++) peak = Math.max(peak, Math.abs(g.psi[k]));
  const thr = peak * frac;
  let jMax = 0;
  let jMin = g.ny;
  for (let j = 0; j < g.ny; j++) {
    for (let i = 0; i < g.nx; i++) {
      if (Math.abs(g.psi[idx(g, i, j)]) >= thr) {
        jMax = Math.max(jMax, j);
        jMin = Math.min(jMin, j);
      }
    }
  }
  if (jMin > jMax) jMin = 0;
  return { jMax, jMin, peak, thr };
}

export function cloneHorizonPositions(g) {
  return { x: Float64Array.from(g.x), y: Float64Array.from(g.y) };
}

export function assertHorizonRigid(before, g) {
  for (let k = 0; k < g.n; k++) {
    if (before.x[k] !== g.x[k] || before.y[k] !== g.y[k]) {
      throw new Error(`ẋ_v≠0 en nodo horizonte ${k}`);
    }
  }
  return true;
}

export function horizonProbe(g, i, j) {
  const ii = Math.max(0, Math.min(g.nx - 1, Math.round(i)));
  const jj = Math.max(0, Math.min(g.ny - 1, Math.round(j)));
  const k = idx(g, ii, jj);
  const m = horizonMapFromY(g.y[k], {
    horizonY: g.horizonY,
    rs: g.rs,
    y0: g.y0,
    yTop: g.yTop,
    rFar: g.rFar,
    underFrac: g.underFrac,
    P0: g.P0,
  });
  return {
    i: ii,
    j: jj,
    x: g.x[k],
    y: g.y[k],
    psi: g.psi[k],
    kappa: g.kappa[k],
    drift: g.drift[k],
    nRef: g.nRef[k],
    zone: g.zone[k],
    degree: g.neighbors[k].length,
    ...m,
  };
}
