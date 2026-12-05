/**
 * Modelo 3D de secuestrado elástico en panal de disfenoides.
 *
 * Hipótesis (informe Eq.13–14, Ap. C): la tensión confinada reduce la
 * capacidad elástica → subpresión. En límite débil continuum:
 *   ∇²Φ = 4π G ρ ,  δP = ρ₀ Φ ,  ρ₀ = 2 P₀ / c²
 *   ⇒ ∇² δP = 4π G ρ₀ ρ
 *
 * Aquí se resuelve Poisson en el grafo cara–cara (vértices fijos):
 *   Σ_j (ψ_j − ψ_i) ≈ a² ∇²ψ
 * con fuente ρ repartida en el núcleo del nudo (∫ρ V ≈ 𝒯).
 *
 * Mejoras (sin meter G de Cavendish ni forzar 100%):
 *  - perfil ρ gauss / top-hat multi-celda
 *  - ajuste imagen Dirichlet δP≈−A(1/r−1/R)
 *  - factor Green k (empalme Laplaciano discreto ↔ continuum), calibrado
 *    una vez en una referencia fija y reutilizado
 *  - borde opcional «outer-shell»
 *
 * En unidades de red G_ref=1 = meta de lectura. Hipótesis formalizada.
 */

import { createElasticDisphenoidField } from "./elasticMesh.js";
import {
  meanNeighborDistance,
  meanCellVolume,
  markKnotCore,
  binRadialDeltaP,
  fitMinusAOverR,
  fitMinusAOverRImage,
  meanBoundaryRadius,
  fitGeffFromGradient,
} from "./geffExtract.js";
import { C, G_NEWTON, HBAR, L_P } from "./constants.js";

/** Referencia fija para calibrar k (no se retoca al mover sliders). */
export const GREEN_CALIB_REF = Object.freeze({
  layers: 12,
  P0: 0.5,
  c: 1,
  T: 1,
  rCore: 2,
  profile: "gauss",
  boundaryMode: "dirichlet",
  fitMode: "image",
  iterations: 1800,
  nBins: 14,
  G_ref: 1,
});

/**
 * Marca como Dirichlet solo la cáscara exterior (r ≥ (1−shellFrac)·r_max).
 * Más interior libre que el criterio grado<4 — experimental.
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ shellFrac?: number }} [opts]
 */
export function markOuterShellBoundary(field, { shellFrac = 0.12 } = {}) {
  let rMax = 0;
  for (let i = 0; i < field.n; i++) {
    const c = field.centroids[i];
    const r = Math.hypot(c.x, c.y, c.z);
    if (r > rMax) rMax = r;
  }
  const cut = (1 - Math.max(0.04, Math.min(0.35, shellFrac))) * rMax;
  let nBound = 0;
  for (let i = 0; i < field.n; i++) {
    const c = field.centroids[i];
    const r = Math.hypot(c.x, c.y, c.z);
    field.boundary[i] = r >= cut ? 1 : 0;
    if (field.boundary[i]) nBound++;
  }
  field.nBoundary = nBound;
  return { rMax, cut, nBound };
}

/**
 * Densidad de tensión: 𝒯 repartido (∫ρ V ≈ 𝒯).
 * profile: "tophat" (núcleo r≤rCore) | "gauss" (σ=rCore/2, normalizado).
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ T: number, rCore?: number, Vcell?: number, profile?: "tophat"|"gauss", pinFrac?: number }} opts
 */
export function buildSequestrationDensity(
  field,
  { T, rCore = 2, Vcell = null, profile = "gauss", pinFrac = 0.2 } = {}
) {
  if (!(T > 0)) throw new RangeError("buildSequestrationDensity: T > 0");
  const Vc = Vcell ?? meanCellVolume(field);
  const rho = new Float64Array(field.n);
  const pin = new Uint8Array(field.n);
  const mode = profile === "tophat" ? "tophat" : "gauss";

  if (mode === "tophat") {
    const marked = markKnotCore(field, { rCore });
    if (marked.nPin === 0) {
      return { rho, pin, nPin: 0, T, Vcore: 0, Vc, profile: mode, sigmaR: rCore };
    }
    const Vcore = marked.nPin * Vc;
    const dens = T / Vcore;
    for (let i = 0; i < field.n; i++) {
      if (marked.pin[i]) {
        rho[i] = dens;
        pin[i] = 1;
      }
    }
    return {
      rho,
      pin,
      nPin: marked.nPin,
      T,
      Vcore,
      Vc,
      profile: mode,
      sigmaR: rCore,
    };
  }

  // Gauss: w∝exp(−r²/(2σ²)), σ=rCore/2
  const sigmaR = Math.max(rCore / 2, 0.35);
  const w = new Float64Array(field.n);
  let wSum = 0;
  let wMax = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const c = field.centroids[i];
    const r2 = c.x * c.x + c.y * c.y + c.z * c.z;
    const wi = Math.exp(-r2 / (2 * sigmaR * sigmaR));
    w[i] = wi;
    wSum += wi;
    if (wi > wMax) wMax = wi;
  }
  if (!(wSum > 0) || !(wMax > 0)) {
    return { rho, pin, nPin: 0, T, Vcore: 0, Vc, profile: mode, sigmaR };
  }
  let nPin = 0;
  let mass = 0;
  const thr = Math.max(0.05, Math.min(0.5, pinFrac)) * wMax;
  for (let i = 0; i < field.n; i++) {
    if (!(w[i] > 0)) continue;
    rho[i] = (T * w[i]) / (wSum * Vc);
    mass += rho[i] * Vc;
    if (w[i] >= thr) {
      pin[i] = 1;
      nPin++;
    }
  }
  return {
    rho,
    pin,
    nPin,
    T,
    Vcore: nPin * Vc,
    mass,
    Vc,
    profile: mode,
    sigmaR,
  };
}

/**
 * Coeficiente continuum en el grafo (sin meter G de Cavendish):
 *   Lψ = k · a² · 4π · G_ref · ρ₀ · ρ
 * k = factor Green (1 = sin calibrar). G_ref=1 = unidad de red.
 *
 * @param {{ a: number, rho0: number, G_ref?: number, k?: number }} opts
 */
export function sequestrationSourceScale({ a, rho0, G_ref = 1, k = 1 } = {}) {
  if (!(a > 0) || !(rho0 > 0)) throw new RangeError("sequestrationSourceScale: a, rho0 > 0");
  const kk = Number.isFinite(k) && k > 0 ? k : 1;
  return kk * a * a * 4 * Math.PI * G_ref * rho0;
}

/**
 * Poisson Jacobi en grafo.
 * ψ_i = mean(nbr) − (σ ρ_i)/deg  (ρ>0 ⇒ pozo con borde 0).
 *
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {Float64Array} rho
 * @param {{ sigma: number, iterations?: number }} opts
 */
export function solveSequestrationPoisson(field, rho, { sigma, iterations = 800 } = {}) {
  if (!(sigma > 0)) throw new RangeError("solveSequestrationPoisson: sigma > 0");
  const { n, psi, psiNext, neighbors, boundary } = field;
  psi.fill(0);
  psiNext.fill(0);

  let maxDelta = 0;
  let itDone = 0;
  for (let it = 0; it < iterations; it++) {
    maxDelta = 0;
    for (let i = 0; i < n; i++) {
      if (boundary[i]) {
        psiNext[i] = 0;
        continue;
      }
      const nbrs = neighbors[i];
      const deg = nbrs.length || 1;
      let s = 0;
      for (const j of nbrs) s += psi[j];
      const v = s / deg - (sigma * rho[i]) / deg;
      psiNext[i] = v;
      const d = Math.abs(v - psi[i]);
      if (d > maxDelta) maxDelta = d;
    }
    psi.set(psiNext);
    itDone = it + 1;
    if (it > 50 && maxDelta < 1e-10) break;
  }
  field.tau = itDone;
  field.laplaceResidual = maxDelta;
  field.psiPrev.set(psi);
  return { iterations: itDone, residual: maxDelta };
}

/**
 * Nucleo interno: construye campo, ρ, resuelve, ajusta A.
 * @param {object} opts
 */
function runSequestrationCore({
  layers = 12,
  P0 = 0.5,
  c = 1,
  T = 0.5,
  rCore = 2,
  profile = "gauss",
  boundaryMode = "dirichlet",
  shellFrac = 0.12,
  fitMode = "image",
  iterations = 1600,
  nBins = 14,
  G_ref = 1,
  k = 1,
  includeField = false,
} = {}) {
  const f = createElasticDisphenoidField({ layers, P0, c });
  if (boundaryMode === "outer-shell" || boundaryMode === "shell") {
    markOuterShellBoundary(f, { shellFrac });
  }
  const a = meanNeighborDistance(f);
  const Vc = meanCellVolume(f);
  const dens = buildSequestrationDensity(f, {
    T,
    rCore,
    Vcell: Vc,
    profile,
  });
  const { rho, pin, nPin, Vcore, sigmaR } = dens;
  const { rho0, P0: P0f, c: cf } = f.params;
  const sigma = sequestrationSourceScale({ a, rho0, G_ref, k });
  const solved = solveSequestrationPoisson(f, rho, { sigma, iterations });

  let rMaxInt = 0;
  for (let i = 0; i < f.n; i++) {
    if (f.boundary[i]) continue;
    const cc = f.centroids[i];
    const r = Math.hypot(cc.x, cc.y, cc.z);
    if (r > rMaxInt) rMaxInt = r;
  }
  const R = meanBoundaryRadius(f);
  const rMin = Math.max(rCore * 1.15, 1.4 * a);
  const rMaxFit = Math.max(rMin + 0.5, rMaxInt * 0.85);
  const { bins, rMin: rLo, rMax: rHi } = binRadialDeltaP(f, {
    nBins,
    rMin,
    rMax: rMaxFit,
    excludePin: true,
    pin,
  });

  const fitPlain = fitMinusAOverR(bins);
  const fitImage = fitMinusAOverRImage(bins, R);
  const useImage = fitMode !== "plain";
  const fit = useImage && Number.isFinite(fitImage.A) ? fitImage : fitPlain;
  const A_need = (2 * P0f * G_ref * T) / (cf * cf);
  const G_from_P =
    fit.A > 0 && T > 0 && P0f > 0 ? (fit.A * cf * cf) / (2 * P0f * T) : NaN;
  const gFit = fitGeffFromGradient(bins, { T, rho0 });
  const G_eff = Number.isFinite(G_from_P) ? G_from_P : gFit.G_eff;

  /** @type {Record<string, unknown>} */
  const out = {
    status: "sequestration-3d",
    mode: "sequestration3d",
    model: "graph-poisson-sequestration",
    hypothesis: true,
    predictsCODATA: false,
    formulaIdentity: false,
    meshDynamicsClaim: true,
    forcedWell: false,
    layers,
    nCells: f.n,
    nPin,
    T,
    rCore,
    profile: dens.profile,
    sigmaR,
    boundaryMode: boundaryMode === "shell" ? "outer-shell" : boundaryMode,
    fitMode: useImage ? "image" : "plain",
    Vcore,
    Vcell: Vc,
    a_lat: a,
    R_dirichlet: R,
    P0: P0f,
    c: cf,
    rho0,
    G_ref,
    k,
    sigma,
    iterations: solved.iterations,
    laplaceResidual: solved.residual,
    A: fit.A,
    A_plain: fitPlain.A,
    A_image: fitImage.A,
    A_need,
    fitR2: fit.r2,
    fitR2_plain: fitPlain.r2,
    fitR2_image: fitImage.r2,
    fitN: fit.n,
    bins,
    rFitMin: rLo,
    rFitMax: rHi,
    G_eff_lat: G_eff,
    G_eff_from_P: G_from_P,
    G_eff_from_g: gFit.G_eff,
    ratio_to_planck_G: Number.isFinite(G_eff) ? G_eff / G_ref : NaN,
    h_eff_lat: T * cf * a,
    G_SI_circular: Number.isFinite(G_eff) ? G_eff * G_NEWTON : NaN,
    L_P,
    C,
    G_NEWTON,
    HBAR,
  };
  if (includeField) {
    out.field = f;
    out.rho = rho;
    out.pin = pin;
  }
  return out;
}

/**
 * Calibra k = A_need / A_raw en la referencia fija (continuum match del
 * Laplaciano de grafo). No es la G de Cavendish.
 * @param {Partial<typeof GREEN_CALIB_REF> & { k?: number }} [opts]
 */
export function calibrateGraphGreenFactor(opts = {}) {
  const raw = runSequestrationCore({
    ...GREEN_CALIB_REF,
    ...opts,
    k: 1,
    includeField: false,
  });
  const A = raw.A;
  const A_need = raw.A_need;
  const k =
    Number.isFinite(A) && A > 1e-12 && Number.isFinite(A_need) && A_need > 0
      ? A_need / A
      : 1;
  return {
    k,
    A_raw: A,
    A_need,
    G_eff_raw: raw.G_eff_lat,
    fitR2: raw.fitR2,
    ref: { ...GREEN_CALIB_REF, ...opts, k: 1 },
    notes: {
      es: "k = A_necesaria/A_malla en referencia fija: empalme Green discreto↔continuum. No es G de laboratorio.",
      en: "k = A_needed/A_mesh on a fixed reference: discrete↔continuum Green matching. Not lab G.",
    },
  };
}

/** Cache del k de referencia (misma sesión / mismo proceso). */
let _cachedGreenK = null;

/**
 * @param {boolean} [force]
 */
export function getCachedGreenFactor(force = false) {
  if (force || _cachedGreenK == null) {
    _cachedGreenK = calibrateGraphGreenFactor();
  }
  return _cachedGreenK;
}

/**
 * Pipeline 3D completo. Por defecto: gauss + imagen + k calibrado.
 *
 * Devuelve G_eff_raw (k=1) y G_eff_matched (σ·k). Ninguno se falsea a 1.
 *
 * @param {object} [opts]
 */
export function runSequestration3dLab({
  layers = 12,
  P0 = 0.5,
  c = 1,
  T = 0.5,
  rCore = 2,
  profile = "gauss",
  boundaryMode = "dirichlet",
  shellFrac = 0.12,
  fitMode = "image",
  iterations = 1600,
  nBins = 14,
  G_ref = 1,
  /** @type {number|null|undefined} null/omit = usar k calibrado; 1 = crudo */
  k = null,
  calibrate = true,
  includeField = false,
} = {}) {
  const calib = calibrate ? getCachedGreenFactor(false) : { k: 1, A_raw: NaN, A_need: NaN };
  const kUse = k == null || k === undefined ? (calibrate ? calib.k : 1) : k;

  const matched = runSequestrationCore({
    layers,
    P0,
    c,
    T,
    rCore,
    profile,
    boundaryMode,
    shellFrac,
    fitMode,
    iterations,
    nBins,
    G_ref,
    k: kUse,
    includeField,
  });

  // Lectura cruda en paralelo solo si k≠1 (evita doble coste si ya es crudo)
  let raw = null;
  if (Math.abs(kUse - 1) > 1e-12) {
    raw = runSequestrationCore({
      layers,
      P0,
      c,
      T,
      rCore,
      profile,
      boundaryMode,
      shellFrac,
      fitMode,
      iterations,
      nBins,
      G_ref,
      k: 1,
      includeField: false,
    });
  } else {
    raw = matched;
  }

  matched.G_eff_raw = raw.G_eff_lat;
  matched.A_raw = raw.A;
  matched.ratio_raw = raw.ratio_to_planck_G;
  matched.G_eff_matched = matched.G_eff_lat;
  matched.ratio_matched = matched.ratio_to_planck_G;
  matched.k_green = kUse;
  matched.k_calibrated = calib.k;
  matched.calibrated = calibrate && Math.abs(kUse - 1) > 1e-12;
  matched.greenCalib = {
    k: calib.k,
    A_raw: calib.A_raw,
    A_need: calib.A_need,
    ref: GREEN_CALIB_REF,
  };
  matched.notes = {
    es:
      "Poisson 3D en grafo (ẋ_v=0): ρ gauss/top-hat → ψ; A con imagen Dirichlet (1/r−1/R). " +
      "G_eff_raw usa k=1; G_eff_matched usa factor Green k calibrado en referencia fija (no Cavendish). " +
      "Si matched≠1, el resto es geometría/borde/ρ — no se fuerza el 100%.",
    en:
      "3D graph Poisson (ẋ_v=0): gauss/top-hat ρ → ψ; A via Dirichlet image (1/r−1/R). " +
      "G_eff_raw uses k=1; G_eff_matched uses Green factor k from a fixed reference (not Cavendish). " +
      "If matched≠1, remainder is geometry/boundary/ρ — 100% is not forced.",
  };
  return matched;
}

/**
 * Barrido honesto G_eff(rCore, layers) crudo y con k fijo.
 * @param {{
 *   T?: number,
 *   layersList?: number[],
 *   rCoreList?: number[],
 *   profile?: "gauss"|"tophat",
 *   k?: number|null,
 *   iterations?: number,
 * }} [opts]
 */
export function sweepSequestration3d({
  T = 0.5,
  layersList = [8, 10, 12],
  rCoreList = [1.5, 2, 2.5],
  profile = "gauss",
  k = null,
  iterations = 1400,
  fitMode = "image",
  boundaryMode = "dirichlet",
} = {}) {
  const calib = getCachedGreenFactor(false);
  const kUse = k == null ? calib.k : k;
  /** @type {object[]} */
  const rows = [];
  for (const layers of layersList) {
    for (const rCore of rCoreList) {
      const lab = runSequestration3dLab({
        layers,
        T,
        rCore,
        profile,
        k: kUse,
        calibrate: true,
        iterations,
        fitMode,
        boundaryMode,
        includeField: false,
      });
      rows.push({
        layers,
        rCore,
        profile,
        nPin: lab.nPin,
        A_raw: lab.A_raw,
        A_matched: lab.A,
        A_need: lab.A_need,
        G_eff_raw: lab.G_eff_raw,
        G_eff_matched: lab.G_eff_matched,
        ratio_raw: lab.ratio_raw,
        ratio_matched: lab.ratio_matched,
        fitR2: lab.fitR2,
        k: lab.k_green,
      });
    }
  }
  return {
    k: kUse,
    k_calibrated: calib.k,
    T,
    profile,
    rows,
    hypothesis: true,
    forcedWell: false,
  };
}
