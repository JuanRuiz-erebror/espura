/**
 * Laboratorio numérico: extracción de G_eff (y boceto de h_eff) desde
 * un valle de presión en la malla de disfenoides — sin meter G en la dinámica.
 *
 * Reposo hidrostático ≈ Laplace en el grafo cara–cara (Dirichlet en borde).
 * Empalme con Eq. 13 linealizada:
 *   δP = ψ = −(2 P₀ G 𝒯)/(r c²) = −A/r
 *   ⇒ G_eff = A c² / (2 P₀ 𝒯)
 *
 * Unidades internas de laboratorio: arista efectiva a∼1, c del params.
 * En marco Planck (ℓ_P=c=1) el G de Newton vale 1; el cociente G_eff/1
 * mide si el modelo de nudo secuestra elasticidad «a la Newton».
 *
 * Hipótesis formalizada — no predicción CODATA ni validación empírica.
 */

import { createElasticDisphenoidField } from "./elasticMesh.js";
import { C, G_NEWTON, HBAR, L_P } from "./constants.js";

/**
 * Distancia media a vecinos (arista efectiva de celda en coords del panal).
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 */
export function meanNeighborDistance(field) {
  let s = 0;
  let n = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const ci = field.centroids[i];
    for (const j of field.neighbors[i]) {
      if (j < i) continue;
      const cj = field.centroids[j];
      const d = Math.hypot(ci.x - cj.x, ci.y - cj.y, ci.z - cj.z);
      if (d > 1e-15) {
        s += d;
        n++;
      }
    }
  }
  return n > 0 ? s / n : 1;
}

/**
 * Volumen efectivo por celda ≈ (caja del panal) / n — orden de magnitud.
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 */
export function meanCellVolume(field) {
  let xmin = Infinity;
  let xmax = -Infinity;
  let ymin = Infinity;
  let ymax = -Infinity;
  let zmin = Infinity;
  let zmax = -Infinity;
  for (let i = 0; i < field.n; i++) {
    const c = field.centroids[i];
    if (c.x < xmin) xmin = c.x;
    if (c.x > xmax) xmax = c.x;
    if (c.y < ymin) ymin = c.y;
    if (c.y > ymax) ymax = c.y;
    if (c.z < zmin) zmin = c.z;
    if (c.z > zmax) zmax = c.z;
  }
  const volBox = Math.max(1e-12, (xmax - xmin) * (ymax - ymin) * (zmax - zmin));
  return volBox / Math.max(1, field.n);
}

/**
 * Máscara de nudo: celdas interiores con r ≤ rCore.
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ rCore?: number }} [opts]
 */
export function markKnotCore(field, { rCore = 0.85 } = {}) {
  const pin = new Uint8Array(field.n);
  let nPin = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const c = field.centroids[i];
    const r = Math.hypot(c.x, c.y, c.z);
    if (r <= rCore) {
      pin[i] = 1;
      nPin++;
    }
  }
  if (nPin === 0) {
    // fallback: celda más cercana al origen
    let best = -1;
    let bestR = Infinity;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      const c = field.centroids[i];
      const r = Math.hypot(c.x, c.y, c.z);
      if (r < bestR) {
        bestR = r;
        best = i;
      }
    }
    if (best >= 0) {
      pin[best] = 1;
      nPin = 1;
    }
  }
  return { pin, nPin };
}

/**
 * Fija subpresión en el núcleo (ψ = −amp) y anula el resto (CI Laplace).
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ amp?: number, rCore?: number }} [opts]
 */
export function pinUnderpressureKnot(field, { amp = 0.35, rCore = 0.85 } = {}) {
  const depth = Math.abs(amp);
  const { pin, nPin } = markKnotCore(field, { rCore });
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) {
      field.psi[i] = 0;
      field.psiPrev[i] = 0;
      continue;
    }
    if (pin[i]) {
      field.psi[i] = -depth;
      field.psiPrev[i] = -depth;
    } else {
      field.psi[i] = 0;
      field.psiPrev[i] = 0;
    }
  }
  field.tau = 0;
  field.knotPin = pin;
  field.knotMeta = { amp: depth, rCore, nPin };
  return { pin, nPin, amp: depth };
}

/**
 * Relajación de Jacobi hacia Laplace en el grafo (ψ armónica fuera del nudo).
 * Borde Dirichlet 0; celdas pin fijadas. No hay G en el solver.
 *
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ pin: Uint8Array, iterations?: number }} opts
 */
export function relaxElasticLaplace(field, { pin, iterations = 500 } = {}) {
  const { n, psi, psiNext, neighbors, boundary } = field;
  let maxDelta = 0;
  for (let it = 0; it < iterations; it++) {
    maxDelta = 0;
    for (let i = 0; i < n; i++) {
      if (boundary[i]) {
        psiNext[i] = 0;
        continue;
      }
      if (pin[i]) {
        psiNext[i] = psi[i];
        continue;
      }
      const nbrs = neighbors[i];
      if (!nbrs.length) {
        psiNext[i] = 0;
        continue;
      }
      let s = 0;
      for (const j of nbrs) s += psi[j];
      const v = s / nbrs.length;
      psiNext[i] = v;
      const d = Math.abs(v - psi[i]);
      if (d > maxDelta) maxDelta = d;
    }
    psi.set(psiNext);
    if (it > 40 && maxDelta < 1e-10) {
      field.tau = it + 1;
      field.laplaceResidual = maxDelta;
      return field;
    }
  }
  field.tau = iterations;
  field.laplaceResidual = maxDelta;
  return field;
}

/**
 * Perfil radial medio de δP = ψ (excluye borde y, opcional, el nudo).
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ nBins?: number, rMin?: number, rMax?: number|null, excludePin?: boolean, pin?: Uint8Array|null }} [opts]
 */
export function binRadialDeltaP(
  field,
  { nBins = 12, rMin = 1.1, rMax = null, excludePin = true, pin = null } = {}
) {
  const pinMask = pin || field.knotPin || null;
  let rHi = rMax;
  if (!(rHi > 0)) {
    rHi = 0;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      const c = field.centroids[i];
      const r = Math.hypot(c.x, c.y, c.z);
      if (r > rHi) rHi = r;
    }
    rHi *= 0.82; // evitar capa pegada al Dirichlet
  }
  const lo = Math.max(0.5, rMin);
  const hi = Math.max(lo + 0.5, rHi);
  const dr = (hi - lo) / nBins;
  const sum = new Float64Array(nBins);
  const cnt = new Uint32Array(nBins);

  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    if (excludePin && pinMask && pinMask[i]) continue;
    const c = field.centroids[i];
    const r = Math.hypot(c.x, c.y, c.z);
    if (r < lo || r > hi) continue;
    const b = Math.min(nBins - 1, Math.floor((r - lo) / dr));
    sum[b] += field.psi[i];
    cnt[b] += 1;
  }

  /** @type {{ r: number, deltaP: number, count: number }[]} */
  const bins = [];
  for (let b = 0; b < nBins; b++) {
    if (cnt[b] < 2) continue;
    bins.push({
      r: lo + (b + 0.5) * dr,
      deltaP: sum[b] / cnt[b],
      count: cnt[b],
    });
  }
  return { bins, rMin: lo, rMax: hi };
}

/**
 * Ajuste por origen: δP = −A/r  ⇒  A = Σ (−δP / r) / Σ (1/r²)  (pesos ∝ count).
 * @param {{ r: number, deltaP: number, count?: number }[]} bins
 */
export function fitMinusAOverR(bins) {
  let num = 0;
  let den = 0;
  let wSum = 0;
  for (const p of bins) {
    if (!(p.r > 0) || !Number.isFinite(p.deltaP)) continue;
    // Solo pozos (δP < 0); si el signo falla, el lab no cuadra
    const w = Math.max(1, p.count || 1);
    const invR = 1 / p.r;
    num += w * (-p.deltaP) * invR;
    den += w * invR * invR;
    wSum += w;
  }
  if (!(den > 0) || wSum < 2) {
    return { A: NaN, r2: 0, n: 0 };
  }
  const A = num / den;

  let ssTot = 0;
  let ssRes = 0;
  let mean = 0;
  let n = 0;
  for (const p of bins) {
    if (!(p.r > 0)) continue;
    mean += p.deltaP;
    n++;
  }
  mean = n ? mean / n : 0;
  for (const p of bins) {
    if (!(p.r > 0)) continue;
    const pred = -A / p.r;
    ssRes += (p.deltaP - pred) ** 2;
    ssTot += (p.deltaP - mean) ** 2;
  }
  const r2 = ssTot > 1e-30 ? 1 - ssRes / ssTot : 0;
  return { A, r2, n };
}

/**
 * Ajuste con imagen Dirichlet: δP ≈ −A (1/r − 1/R).
 * Corrige el truncado ψ(R)=0 del panal finito (no mete G).
 * @param {{ r: number, deltaP: number, count?: number }[]} bins
 * @param {number} R radio efectivo del borde Dirichlet
 */
export function fitMinusAOverRImage(bins, R) {
  if (!(R > 0) || !Number.isFinite(R)) {
    return { A: NaN, r2: 0, n: 0, R: NaN };
  }
  let num = 0;
  let den = 0;
  let n = 0;
  for (const p of bins) {
    if (!(p.r > 0) || !(p.r < R) || !Number.isFinite(p.deltaP)) continue;
    const f = 1 / p.r - 1 / R;
    if (!(f > 1e-12)) continue;
    const w = Math.max(1, p.count || 1);
    num += w * (-p.deltaP) * f;
    den += w * f * f;
    n++;
  }
  if (!(den > 0) || n < 2) {
    return { A: NaN, r2: 0, n: 0, R };
  }
  const A = num / den;
  let mean = 0;
  let m = 0;
  for (const p of bins) {
    if (!(p.r > 0)) continue;
    mean += p.deltaP;
    m++;
  }
  mean = m ? mean / m : 0;
  let ssTot = 0;
  let ssRes = 0;
  for (const p of bins) {
    if (!(p.r > 0)) continue;
    const pred = -A * (1 / p.r - 1 / R);
    ssRes += (p.deltaP - pred) ** 2;
    ssTot += (p.deltaP - mean) ** 2;
  }
  const r2 = ssTot > 1e-30 ? 1 - ssRes / ssTot : 0;
  return { A, r2, n, R };
}

/**
 * Radio medio de celdas de borde (Dirichlet) — R de la imagen.
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 */
export function meanBoundaryRadius(field) {
  let s = 0;
  let n = 0;
  let rMax = 0;
  for (let i = 0; i < field.n; i++) {
    const c = field.centroids[i];
    const r = Math.hypot(c.x, c.y, c.z);
    if (r > rMax) rMax = r;
    if (!field.boundary[i]) continue;
    s += r;
    n++;
  }
  if (n > 0) return s / n;
  return rMax > 0 ? rMax / 0.82 : 1;
}

/**
 * Tensión secuestrada del nudo: 𝒯 = −Σ_pin ψ_i · V_cell  (>0 si subpresión).
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {Uint8Array} pin
 * @param {number} Vcell
 */
export function tensionFromKnot(field, pin, Vcell) {
  let s = 0;
  let nPin = 0;
  for (let i = 0; i < field.n; i++) {
    if (!pin[i]) continue;
    s += -field.psi[i] * Vcell;
    nPin++;
  }
  return { T: s, nPin };
}

/**
 * Gradiente radial medio → |g| = |∂P/∂r| / ρ₀ y G desde |g|≈G𝒯/r².
 * @param {{ r: number, deltaP: number }[]} bins
 * @param {{ T: number, rho0: number }} opts
 */
export function fitGeffFromGradient(bins, { T, rho0 }) {
  if (!(T > 0) || !(rho0 > 0) || bins.length < 3) {
    return { G_eff: NaN, n: 0 };
  }
  /** @type {number[]} */
  const geffs = [];
  for (let i = 1; i < bins.length; i++) {
    const r0 = bins[i - 1].r;
    const r1 = bins[i].r;
    const mid = 0.5 * (r0 + r1);
    const dPdr = (bins[i].deltaP - bins[i - 1].deltaP) / (r1 - r0);
    // g = −(1/ρ₀) ∇P; para pozo δP crece (menos negativo) con r ⇒ dPdr>0 ⇒ g hacia dentro
    const gMag = Math.abs(dPdr) / rho0;
    if (mid > 0 && gMag > 0) geffs.push((gMag * mid * mid) / T);
  }
  if (!geffs.length) return { G_eff: NaN, n: 0 };
  geffs.sort((a, b) => a - b);
  const mid = geffs[Math.floor(geffs.length / 2)];
  return { G_eff: mid, n: geffs.length };
}

/**
 * Pipeline completo sobre un campo ya creado (o crea uno).
 *
 * @param {{
 *   layers?: number,
 *   P0?: number,
 *   c?: number,
 *   amp?: number,
 *   rCore?: number,
 *   iterations?: number,
 *   nBins?: number,
 *   field?: ReturnType<typeof createElasticDisphenoidField>|null,
 * }} [opts]
 */
export function runGeffLab({
  layers = 8,
  P0 = 0.5,
  c = 1,
  amp = 0.35,
  rCore = 0.9,
  iterations = 600,
  nBins = 10,
  field = null,
  includeField = false,
} = {}) {
  const f = field || createElasticDisphenoidField({ layers, P0, c });
  const { pin, nPin, amp: depth } = pinUnderpressureKnot(f, { amp, rCore });
  relaxElasticLaplace(f, { pin, iterations });

  const a = meanNeighborDistance(f);
  const Vcell = meanCellVolume(f);
  const { T } = tensionFromKnot(f, pin, Vcell);
  const { bins, rMin, rMax } = binRadialDeltaP(f, {
    nBins,
    rMin: Math.max(1.15 * rCore, a * 1.4),
    excludePin: true,
    pin,
  });
  const fit = fitMinusAOverR(bins);
  const { P0: P0f, c: cf, rho0 } = f.params;

  const G_from_P =
    fit.A > 0 && T > 0 && P0f > 0 ? (fit.A * cf * cf) / (2 * P0f * T) : NaN;
  const gFit = fitGeffFromGradient(bins, { T, rho0 });
  const G_eff = Number.isFinite(G_from_P) ? G_from_P : gFit.G_eff;

  // Boceto h_eff: acción mínima ~ 𝒯 c a (un ciclo Δτ=a/c en unidades de red)
  const h_eff_lat = T > 0 && a > 0 ? T * cf * a : NaN;

  // En unidades Planck geométricas (ℓ_P=c=1) G_Newton ≡ 1.
  const G_planck_unit = 1;
  const ratio_to_planck_G = Number.isFinite(G_eff) ? G_eff / G_planck_unit : NaN;

  /**
   * Conversión SI *declaradamente circular* si a_SI = ℓ_P:
   * identifica G_SI ≈ G_eff × G_NEWTON cuando G_eff se midió en unidades Planck.
   * No es predicción: ℓ_P ya mezcla G y ℏ.
   */
  const G_SI_circular = Number.isFinite(G_eff) ? G_eff * G_NEWTON : NaN;
  const h_SI_circular = Number.isFinite(h_eff_lat)
    ? h_eff_lat * HBAR // si ħ=1 en Planck → escala con ℏ SI
    : NaN;

  /** @type {Record<string, unknown>} */
  const out = {
    status: "lab",
    mode: "mesh",
    formulaIdentity: false,
    meshDynamicsClaim: true,
    hypothesis: true,
    predictsCODATA: false,
    layers: field ? undefined : layers,
    nCells: f.n,
    nPin,
    amp: depth,
    rCore,
    iterations: f.tau,
    laplaceResidual: f.laplaceResidual ?? null,
    a_lat: a,
    Vcell,
    P0: P0f,
    c: cf,
    rho0,
    T,
    A: fit.A,
    fitR2: fit.r2,
    fitN: fit.n,
    bins,
    rFitMin: rMin,
    rFitMax: rMax,
    G_eff_lat: G_eff,
    G_eff_from_P: G_from_P,
    G_eff_from_g: gFit.G_eff,
    h_eff_lat,
    ratio_to_planck_G,
    G_SI_circular,
    h_SI_circular,
    L_P,
    C,
    G_NEWTON,
    HBAR,
    notes: {
      es:
        "G no entra en Laplace ni en el nudo. G_eff sale del empalme δP≈−A/r con Eq.13. En unidades ℓ_P=c=1, G_Newton=1; el cociente G_eff/1 mide el modelo. La conversión SI con a=ℓ_P es circular (ℓ_P ya contiene G y ℏ).",
      en:
        "G is not in Laplace nor the knot. G_eff comes from matching δP≈−A/r to Eq.13. In ℓ_P=c=1 units, G_Newton=1; G_eff/1 gauges the model. SI conversion with a=ℓ_P is circular (ℓ_P already mixes G and ℏ).",
    },
  };
  if (includeField) out.field = f;
  return out;
}

/**
 * Autoprueba del fitter: impone ψ = −A₀/r en centroides y recupera A.
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {number} [A0]
 */
export function seedExactInverseR(field, A0 = 0.4) {
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) {
      field.psi[i] = 0;
      continue;
    }
    const c = field.centroids[i];
    const r = Math.hypot(c.x, c.y, c.z);
    field.psi[i] = r > 1e-9 ? -A0 / r : -A0 / 1e-9;
    field.psiPrev[i] = field.psi[i];
  }
  return A0;
}

/**
 * Pozo newtoniano exacto (Eq. 13 linealizada), sin meter G en un solver dinámico:
 *   δP = −(2 P₀ G 𝒯)/(r c²) = −A/r ,  A = 2 P₀ G 𝒯 / c²
 * Con G=1 (unidades ℓ_P=c=1) ⇒ A = 2 P₀ 𝒯.
 * Es identidad algebraica + muestreo en centroides — no afirma que la dinámica
 * pin+Laplace de la malla produzca ese pozo.
 *
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {{ T: number, G?: number }} opts
 */
export function seedNewtonianWell(field, { T, G = 1 }) {
  if (!(T > 0)) throw new RangeError("seedNewtonianWell: T > 0");
  if (!(G > 0)) throw new RangeError("seedNewtonianWell: G > 0");
  const { P0, c } = field.params;
  const A = (2 * P0 * G * T) / (c * c);
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) {
      field.psi[i] = 0;
      field.psiPrev[i] = 0;
      continue;
    }
    const cen = field.centroids[i];
    const r = Math.hypot(cen.x, cen.y, cen.z);
    const v = r > 1e-9 ? -A / r : -A / 1e-9;
    field.psi[i] = v;
    field.psiPrev[i] = v;
  }
  field.tau = 0;
  field.knotPin = null;
  field.knotMeta = { kind: "newtonian-seed", T, G, A };
  return { A, T, G, P0, c };
}

/**
 * Identidad de la fórmula: impone el pozo de Eq.13 con G_target=1 y recupera G_eff.
 * Debe dar ≈ 100% de la meta. No inventa dinámica de nudo; solo verifica el empalme
 *   G_eff = A c² / (2 P₀ 𝒯)  ⇔  Eq.13 linealizada.
 *
 * @param {{
 *   layers?: number,
 *   P0?: number,
 *   c?: number,
 *   T?: number,
 *   G_target?: number,
 *   nBins?: number,
 *   includeField?: boolean,
 * }} [opts]
 */
export function runGeffFormulaIdentity({
  layers = 8,
  P0 = 0.5,
  c = 1,
  T = 0.5,
  G_target = 1,
  nBins = 10,
  includeField = false,
} = {}) {
  const f = createElasticDisphenoidField({ layers, P0, c });
  const seeded = seedNewtonianWell(f, { T, G: G_target });
  const a = meanNeighborDistance(f);
  const { bins, rMin, rMax } = binRadialDeltaP(f, {
    nBins,
    rMin: Math.max(1.4 * a, 1.2),
    excludePin: false,
    pin: null,
  });
  const fit = fitMinusAOverR(bins);
  const { P0: P0f, c: cf, rho0 } = f.params;
  const G_from_P =
    fit.A > 0 && T > 0 && P0f > 0 ? (fit.A * cf * cf) / (2 * P0f * T) : NaN;
  const gFit = fitGeffFromGradient(bins, { T, rho0 });
  const G_eff = Number.isFinite(G_from_P) ? G_from_P : gFit.G_eff;
  const ratio = Number.isFinite(G_eff) ? G_eff / G_target : NaN;

  /** Identidad algebraica exacta (sin muestreo): A_th = 2 P0 G T / c² ⇒ G = A_th c²/(2 P0 T) = G_target */
  const A_theory = (2 * P0f * G_target * T) / (cf * cf);
  const G_algebraic = (A_theory * cf * cf) / (2 * P0f * T);

  /** @type {Record<string, unknown>} */
  const out = {
    status: "formula-identity",
    mode: "formula",
    hypothesis: true,
    predictsCODATA: false,
    /** true: el 100% es la identidad Eq.13 ↔ G_eff; no es dinámica de malla */
    formulaIdentity: true,
    meshDynamicsClaim: false,
    layers,
    nCells: f.n,
    nPin: 0,
    amp: null,
    rCore: null,
    iterations: 0,
    laplaceResidual: null,
    a_lat: a,
    Vcell: meanCellVolume(f),
    P0: P0f,
    c: cf,
    rho0,
    T,
    A: fit.A,
    A_theory,
    G_target,
    G_algebraic,
    fitR2: fit.r2,
    fitN: fit.n,
    bins,
    rFitMin: rMin,
    rFitMax: rMax,
    G_eff_lat: G_eff,
    G_eff_from_P: G_from_P,
    G_eff_from_g: gFit.G_eff,
    h_eff_lat: T * cf * a,
    ratio_to_planck_G: ratio,
    G_SI_circular: Number.isFinite(G_eff) ? G_eff * G_NEWTON : NaN,
    h_SI_circular: T * cf * a * HBAR,
    L_P,
    C,
    G_NEWTON,
    HBAR,
    seeded,
    notes: {
      es:
        "Modo identidad: se impone δP=−(2P₀·1·𝒯)/(r c²) (Eq.13 con G=1) y se lee G_eff=A c²/(2P₀𝒯). Algebraicamente G_eff=1; el muestreo en la malla solo añade error numérico pequeño. No afirma que pin+Laplace produzca ese pozo.",
      en:
        "Identity mode: impose δP=−(2P₀·1·𝒯)/(r c²) (Eq.13 with G=1) and read G_eff=A c²/(2P₀𝒯). Algebraically G_eff=1; mesh sampling only adds small numeric error. Does not claim pin+Laplace produces that well.",
    },
  };
  if (includeField) out.field = f;
  return out;
}
