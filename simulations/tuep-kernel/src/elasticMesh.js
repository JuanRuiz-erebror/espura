/**
 * Mecánica de presión sobre panal acotado de disfenoides.
 * Campo ψ_i = P_i − P_0; vértices fijos (ẋ_v = 0).
 *
 * Módulo de volumen efectivo (informe Apéndice C.1):
 *   2 P_0 / ρ_0 = c²  ⇒  K_eff ≡ 2 P_0 ,  c = √(K_eff / ρ_0).
 * En unidades internas TUEP (ℓ_P = Δτ = c = 1): ρ_0 = K_eff = 2 P_0.
 *
 * Dinámica (Eq. 6 en el grafo cara–cara):
 *   ∂²ψ_i / ∂τ² = κ Σ_{j∼i} (ψ_j − ψ_i),  κ = c² / ⟨deg⟩.
 *
 * Hipótesis formalizada — no validación empírica.
 */

import {
  createDisphenoidField,
  setCellGaussian,
  freezeVertices,
  assertRigidDisphenoid,
  tensionRMS,
  FACES,
} from "./disphenoid.js";

/**
 * @param {{ P0?: number, c?: number }} [opts]
 * @returns {{ P0: number, rho0: number, Keff: number, c: number }}
 */
export function elasticParams({ P0 = 0.5, c = 1 } = {}) {
  if (!(P0 > 0)) throw new RangeError("elasticParams: P0 > 0");
  if (!(c > 0)) throw new RangeError("elasticParams: c > 0");
  const Keff = 2 * P0;
  const rho0 = Keff / (c * c);
  return { P0, rho0, Keff, c };
}

/**
 * κ delante del laplaciano de grafo sin normalizar:
 *   Σ_j (ψ_j − ψ_i)
 * Con grado típico ≈ 4, el CFL de leapfrog (Δτ=1) exige κ ≲ 0.5.
 * Usamos κ = 0.2 c² (calibración estable del panal; misma familia que el
 * prototipo `stepDisphenoid`). El valor de c en params es el de la
 * relación 2P₀/ρ₀=c²; la velocidad de frente medida es un observable.
 */
export function couplingFromMeanDegree(_meanDeg, c = 1) {
  return 0.2 * c * c;
}

/**
 * @param {ReturnType<typeof createDisphenoidField>} field
 */
export function meanDegree(field) {
  let s = 0;
  for (const nbrs of field.neighbors) s += nbrs.length;
  return s / Math.max(1, field.n);
}

/**
 * Celdas de borde: grado < 4 (falta al menos una cara compartida).
 * @param {ReturnType<typeof createDisphenoidField>} field
 * @returns {Uint8Array} 1 = Dirichlet (fijo a 0)
 */
export function markBoundaryCells(field) {
  const boundary = new Uint8Array(field.n);
  for (let i = 0; i < field.n; i++) {
    if (field.neighbors[i].length < 4) boundary[i] = 1;
  }
  return boundary;
}

/**
 * Campo elástico = disfenoid field + parámetros mecánicos.
 * @param {{ layers?: number, P0?: number, c?: number }} [opts]
 */
export function createElasticDisphenoidField({ layers = 3, P0 = 0.5, c = 1 } = {}) {
  const field = createDisphenoidField(layers);
  const params = elasticParams({ P0, c });
  const meanDeg = meanDegree(field);
  const kappa = couplingFromMeanDegree(meanDeg, params.c);
  const boundary = markBoundaryCells(field);
  let nBound = 0;
  for (let i = 0; i < field.n; i++) if (boundary[i]) nBound++;

  return {
    ...field,
    params,
    meanDeg,
    kappa,
    boundary,
    nBoundary: nBound,
    /** última medida de frente (celdas / ciclo) */
    lastFrontSpeed: null,
  };
}

/** Impulso gaussiano de sobrepresión (amp > 0) o subpresión (amp < 0). */
export function injectGaussian(field, opts = {}) {
  setCellGaussian(field, opts);
  // Fijar borde a 0 tras inyectar
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) {
      field.psi[i] = 0;
      field.psiPrev[i] = 0;
    }
  }
  field.tau = 0;
  field.lastFrontSpeed = null;
  field.waveMeta = { kind: "local", amp: opts.amp ?? 1, width: opts.width ?? 2.5 };
  return field;
}

/** Atajo: pozo de subpresión centrado. */
export function injectUnderpressure(field, { width = 2.2, amp = 1 } = {}) {
  return injectGaussian(field, { width, amp: -Math.abs(amp) });
}

/**
 * Autovalor de prueba del laplaciano de grafo para ψ_i = cos(k · x_i):
 *   λ̄ = ⟨ Σ_j (1 − cos(k·Δx_ij)) ⟩ (celdas interiores).
 * Usado para fijar ω del tren compatible con el leapfrog Eq.6.
 */
export function planeWaveGraphLambda(field, kx = 1.2, ky = 0, kz = 0) {
  let sum = 0;
  let nInt = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const ci = field.centroids[i];
    let lam = 0;
    for (const j of field.neighbors[i]) {
      const cj = field.centroids[j];
      const phase =
        kx * (cj.x - ci.x) + ky * (cj.y - ci.y) + kz * (cj.z - ci.z);
      lam += 1 - Math.cos(phase);
    }
    sum += lam;
    nInt++;
  }
  return nInt ? sum / nInt : 0;
}

/**
 * Frecuencia leapfrog exacta para modo con Lψ = −λψ:
 *   ψ^{τ+1} − 2ψ^τ + ψ^{τ−1} = −κ λ ψ^τ
 *   ⇒ sin(ω/2) = √(κ λ) / 2
 * (unidades Δτ = 1).
 */
export function omegaLeapfrog(kappa, lambda) {
  const s = Math.sqrt(Math.max(0, kappa * lambda)) / 2;
  if (s >= 1 - 1e-12) return Math.PI;
  return 2 * Math.asin(Math.min(1, s));
}

/**
 * Cúmulo de tensiones → tramo de tren (CI exactas del leapfrog Eq.6):
 *   ψ(x,τ) = A env(x) cos(k x − ω τ)
 * env = cúmulo espacial; cos = crestas/valles de ψ en disfenoides vecinos.
 * ω = omegaLeapfrog(κ, λ̄(k)) sobre el grafo cara–cara.
 * ψPrev = ψ(·, τ=−1) ⇒ el primer paso propaga el tren en +x.
 *
 * `cycles` ≈ nº de longitudes de onda dentro del cúmulo (legibilidad del tren).
 * Hipótesis formalizada — demostración numérica en la malla.
 */
export function injectWaveTrain(
  field,
  { k = null, amp = 1, width = 2.8, x0 = null, sign = 1, cycles = null } = {}
) {
  const A = Math.abs(amp) * (sign < 0 ? -1 : 1);

  let xmin = Infinity;
  let xmax = -Infinity;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const x = field.centroids[i].x;
    if (x < xmin) xmin = x;
    if (x > xmax) xmax = x;
  }
  const span = Math.max(1e-6, xmax - xmin);
  // Cúmulo a la izquierda del dominio para que el tren tenga sitio al avanzar
  const cx = x0 == null ? xmin + 0.32 * span : x0;
  const w = width > 0 ? width : 0.28 * span;
  // Si piden N ciclos visibles: k = 2π N / (≈2.2 σ del env)
  const kk =
    k != null && k > 0
      ? k
      : cycles != null && cycles > 0
        ? (2 * Math.PI * cycles) / Math.max(1e-6, 2.2 * w)
        : 1.15;

  const lambda = planeWaveGraphLambda(field, kk, 0, 0);
  const omega = omegaLeapfrog(field.kappa, lambda);

  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) {
      field.psi[i] = 0;
      field.psiPrev[i] = 0;
      continue;
    }
    const x = field.centroids[i].x;
    const env = Math.exp(-0.5 * ((x - cx) / w) ** 2);
    const phase = kk * x;
    field.psi[i] = A * env * Math.cos(phase);
    // τ = −1 ⇒ cos(kx − ω(−1)) = cos(kx + ω) → viaje hacia +x
    field.psiPrev[i] = A * env * Math.cos(phase + omega);
  }
  field.tau = 0;
  field.lastFrontSpeed = null;
  field.waveMeta = {
    k: kk,
    omega,
    lambda,
    amp: A,
    width: w,
    x0: cx,
    cycles: cycles ?? kk * 2.2 * w / (2 * Math.PI),
    kind: "cluster-train",
  };
  return field;
}

/** Alias pedagógico: mismo solver; enfatiza «cúmulo de tensiones». */
export function injectTensionCluster(field, opts = {}) {
  return injectWaveTrain(field, opts);
}

/**
 * Modo estacionario cara–cara (CI leapfrog):
 *   ψ(x,τ) = A env(x) cos(k x) cos(ω τ)
 * con ω = omegaLeapfrog(κ, λ̄(k)). ψPrev = ψ(·,τ=−1).
 * Hipótesis formalizada — demo numérica en la malla.
 */
export function injectStandingWave(
  field,
  { k = null, amp = 1, width = null, cycles = 2.4, sign = 1 } = {}
) {
  const A = Math.abs(amp) * (sign < 0 ? -1 : 1);
  let xmin = Infinity;
  let xmax = -Infinity;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const x = field.centroids[i].x;
    if (x < xmin) xmin = x;
    if (x > xmax) xmax = x;
  }
  const span = Math.max(1e-6, xmax - xmin);
  const cx = 0.5 * (xmin + xmax);
  const w = width > 0 ? width : 0.42 * span;
  const kk =
    k != null && k > 0
      ? k
      : cycles > 0
        ? (2 * Math.PI * cycles) / Math.max(1e-6, 2.2 * w)
        : 1.15;
  const lambda = planeWaveGraphLambda(field, kk, 0, 0);
  const omega = omegaLeapfrog(field.kappa, lambda);
  const cosOm = Math.cos(omega);

  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) {
      field.psi[i] = 0;
      field.psiPrev[i] = 0;
      continue;
    }
    const x = field.centroids[i].x;
    const env = Math.exp(-0.5 * ((x - cx) / w) ** 2);
    const spatial = Math.cos(kk * x);
    field.psi[i] = A * env * spatial;
    // τ=−1 de cos(ωτ) → cos(−ω)=cos(ω)
    field.psiPrev[i] = A * env * spatial * cosOm;
  }
  field.tau = 0;
  field.lastFrontSpeed = null;
  field.waveMeta = {
    k: kk,
    omega,
    lambda,
    amp: A,
    width: w,
    x0: cx,
    cycles: cycles ?? (kk * 2.2 * w) / (2 * Math.PI),
    kind: "standing",
  };
  return field;
}

/**
 * Un ciclo τ: leapfrog + Dirichlet en borde.
 * Vértices no se tocan.
 */
export function stepElasticDisphenoid(field) {
  const { n, psi, psiPrev, psiNext, neighbors, boundary, kappa } = field;
  for (let i = 0; i < n; i++) {
    if (boundary[i]) {
      psiNext[i] = 0;
      continue;
    }
    const nbrs = neighbors[i];
    let lap = 0;
    for (const j of nbrs) lap += psi[j] - psi[i];
    psiNext[i] = 2 * psi[i] - psiPrev[i] + kappa * lap;
  }
  psiPrev.set(psi);
  psi.set(psiNext);
  field.tau += 1;
  return field;
}

export function stepElasticDisphenoidN(field, N) {
  for (let t = 0; t < N; t++) stepElasticDisphenoid(field);
  return field;
}

/** Energía discreta aproximada (cinética + acoplos). */
export function elasticEnergy(field) {
  const { n, psi, psiPrev, neighbors, kappa, boundary } = field;
  let e = 0;
  for (let i = 0; i < n; i++) {
    if (boundary[i]) continue;
    const v = psi[i] - psiPrev[i];
    e += 0.5 * v * v;
    const nbrs = neighbors[i];
    for (const j of nbrs) {
      if (j < i) continue;
      const d = psi[j] - psi[i];
      e += 0.25 * kappa * d * d;
    }
  }
  return e;
}

export function pressureStats(field) {
  let min = Infinity;
  let max = -Infinity;
  let sum = 0;
  let nInt = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const v = field.psi[i];
    if (v < min) min = v;
    if (v > max) max = v;
    sum += v;
    nInt++;
  }
  return {
    min: nInt ? min : 0,
    max: nInt ? max : 0,
    mean: nInt ? sum / nInt : 0,
    rms: tensionRMS(field),
    P0: field.params.P0,
    Keff: field.params.Keff,
    rho0: field.params.rho0,
    c: field.params.c,
    kappa: field.kappa,
  };
}

/**
 * Radio de masa de |ψ| respecto al origen de centroides.
 */
export function pressureRadius(field) {
  let m = 0;
  let rSum = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    const w = Math.abs(field.psi[i]);
    if (w < 1e-15) continue;
    const c = field.centroids[i];
    const r = Math.sqrt(c.x * c.x + c.y * c.y + c.z * c.z);
    m += w;
    rSum += w * r;
  }
  return m > 0 ? rSum / m : 0;
}

/**
 * Radio máximo donde |ψ| ≥ thrAbs (umbral absoluto fijo).
 */
export function supportRadius(field, thrAbs = 0.05) {
  let rMax = 0;
  for (let i = 0; i < field.n; i++) {
    if (field.boundary[i]) continue;
    if (Math.abs(field.psi[i]) < thrAbs) continue;
    const c = field.centroids[i];
    const r = Math.sqrt(c.x * c.x + c.y * c.y + c.z * c.z);
    if (r > rMax) rMax = r;
  }
  return rMax;
}

/**
 * Estima c_eff ≈ ΔR_masa / Δτ tras un impulso estrecho (v=0 inicial).
 * En panal 3D acotado es un observable de expansión del paquete, no v_phase
 * exacta de onda plana.
 *
 * @returns {number|null} celdas / ciclo (unidades internas)
 */
export function measureFrontSpeed(field, { steps = 12, width = 1.4, amp = 1 } = {}) {
  injectGaussian(field, { width, amp });
  const r0 = pressureRadius(field);
  stepElasticDisphenoidN(field, steps);
  const r1 = pressureRadius(field);
  const ceff = (r1 - r0) / Math.max(1, steps);
  field.lastFrontSpeed = ceff;
  return ceff;
}

/**
 * Lectura de tensión en las 4 caras de cada celda (isótropa: todas = ψ).
 * Opcionalmente escala por faceStressPattern weights si se pasa un array de 4.
 *
 * @param {ReturnType<typeof createElasticDisphenoidField>} field
 * @param {number[]|null} [faceWeights] longitud 4; default [1,1,1,1]
 * @returns {Float64Array} length 4*n, layout [c0f0..c0f3, c1f0...]
 */
export function faceTensionFromCell(field, faceWeights = null) {
  const w = faceWeights && faceWeights.length === 4 ? faceWeights : [1, 1, 1, 1];
  const out = new Float64Array(field.n * 4);
  for (let i = 0; i < field.n; i++) {
    const p = field.psi[i];
    const o = i * 4;
    out[o] = p * w[0];
    out[o + 1] = p * w[1];
    out[o + 2] = p * w[2];
    out[o + 3] = p * w[3];
  }
  return out;
}

export {
  freezeVertices,
  assertRigidDisphenoid,
  tensionRMS,
  FACES,
};
