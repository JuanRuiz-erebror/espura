/**
 * Cosmología de red · demo pedagógica P1–P5 hacia C_ℓ (anillo 1D).
 *
 * Sello: PEDAGOGÍA NUMÉRICA — no predicción TUEP del CMB / Planck.
 * Fondo: a(τ), H=κ_H√ρ̂ (ansatz D1), Γ_int, τ_dec (nota Cosmologia_red…).
 * Perturbaciones: anillo comóvil de N celdas (juguete de la esfera χ_dec).
 *
 * Hipótesis formalizada — no validación empírica.
 */

export const COSMOS_PERTURB_STATUS = Object.freeze({
  seal: "PEDAGOGIA",
  note: "demo P1–P5 — no predicción C_ℓ / T_CMB",
  dim: "1D-ring",
});

/** f_e(a) logística (§5.7). */
export function feLogistic(a, { f0 = 1, fInf = 0, aStar = 0.1, w = 0.02 } = {}) {
  if (!(a > 0)) throw new RangeError("feLogistic: a > 0");
  if (!(w > 0)) throw new RangeError("feLogistic: w > 0");
  return fInf + (f0 - fInf) / (1 + Math.exp((a - aStar) / w));
}

/**
 * H(a) = κ_H √(ρ̂_γ0 a^{-4} + ρ̂_m0 a^{-3})  (D1 pedagógico).
 * Unidades ℓ_P=Δτ=c=1.
 */
export function hubbleAnsatz(a, { kappaH = 1, rhoG0 = 1, rhoM0 = 0 } = {}) {
  if (!(a > 0)) throw new RangeError("hubbleAnsatz: a > 0");
  if (!(kappaH > 0)) throw new RangeError("hubbleAnsatz: kappaH > 0");
  const rho = rhoG0 / (a * a * a * a) + rhoM0 / (a * a * a);
  return kappaH * Math.sqrt(Math.max(rho, 0));
}

/** Γ_int(a) = f_e(a) n_m0 σ̂ a^{-3} */
export function gammaInt(a, { nm0 = 1e-3, sigmaHat = 100, feOpts } = {}) {
  if (!(a > 0)) throw new RangeError("gammaInt: a > 0");
  const fe = feLogistic(a, feOpts);
  return fe * nm0 * sigmaHat / (a * a * a);
}

/**
 * Busca a_dec en [aMin, aMax] con Γ_int(a)=H(a) (bisección).
 * Devuelve null si no hay cruce.
 */
export function findADec({
  kappaH = 1,
  rhoG0 = 1,
  rhoM0 = 0,
  nm0 = 1e-3,
  sigmaHat = 100,
  feOpts = { f0: 1, fInf: 0, aStar: 0.05, w: 0.01 },
  aMin = 1e-3,
  aMax = 1,
  tol = 1e-8,
  maxIter = 80,
} = {}) {
  const bg = { kappaH, rhoG0, rhoM0 };
  const sc = { nm0, sigmaHat, feOpts };
  const f = (a) => gammaInt(a, sc) - hubbleAnsatz(a, bg);
  let lo = aMin;
  let hi = aMax;
  let flo = f(lo);
  let fhi = f(hi);
  if (!(flo > 0 && fhi < 0) && !(flo < 0 && fhi > 0)) {
    // Con f_e→0 tardío puede no cruzar: probar con f_e≈1 (salto) en aMin..aStar
    const sc1 = { ...sc, feOpts: { ...feOpts, fInf: feOpts.f0 ?? 1, w: 1e-6 } };
    const g = (a) => gammaInt(a, sc1) - hubbleAnsatz(a, bg);
    flo = g(lo);
    fhi = g(hi);
    if (!(flo > 0 && fhi < 0) && !(flo < 0 && fhi > 0)) return null;
    for (let i = 0; i < maxIter; i++) {
      const mid = 0.5 * (lo + hi);
      const fm = g(mid);
      if (Math.abs(fm) < tol || hi - lo < tol) {
        return { aDec: mid, H: hubbleAnsatz(mid, bg), Gamma: gammaInt(mid, sc1), mode: "fe~1" };
      }
      if (Math.sign(fm) === Math.sign(flo)) {
        lo = mid;
        flo = fm;
      } else {
        hi = mid;
        fhi = fm;
      }
    }
    return { aDec: 0.5 * (lo + hi), H: hubbleAnsatz(0.5 * (lo + hi), bg), Gamma: gammaInt(0.5 * (lo + hi), sc1), mode: "fe~1" };
  }
  for (let i = 0; i < maxIter; i++) {
    const mid = 0.5 * (lo + hi);
    const fm = f(mid);
    if (Math.abs(fm) < tol || hi - lo < tol) {
      return { aDec: mid, H: hubbleAnsatz(mid, bg), Gamma: gammaInt(mid, sc), mode: "logistic" };
    }
    if (Math.sign(fm) === Math.sign(flo)) {
      lo = mid;
      flo = fm;
    } else {
      hi = mid;
      fhi = fm;
    }
  }
  const mid = 0.5 * (lo + hi);
  return { aDec: mid, H: hubbleAnsatz(mid, bg), Gamma: gammaInt(mid, sc), mode: "logistic" };
}

/** PRNG mulberry32 */
function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function boxMuller(rand) {
  let u = 0;
  let v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * P1 · CI gaussianas en anillo de n celdas.
 * δ_γ y δ_m correlacionados (modo adiabático juguete: δ_γ = (4/3) δ_m + ruido pequeño).
 */
export function seedGaussianRing(n, { amp = 1e-4, seed = 1, adiabatic = true } = {}) {
  if (!(n >= 8) || n % 2 !== 0) throw new RangeError("seedGaussianRing: n par ≥ 8");
  const rand = mulberry32(seed);
  const deltaM = new Float64Array(n);
  const deltaG = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    deltaM[i] = amp * boxMuller(rand);
    if (adiabatic) {
      deltaG[i] = (4 / 3) * deltaM[i] + 0.05 * amp * boxMuller(rand);
    } else {
      deltaG[i] = amp * boxMuller(rand);
    }
  }
  // quitar modo monopolo (media)
  const meanM = deltaM.reduce((s, x) => s + x, 0) / n;
  const meanG = deltaG.reduce((s, x) => s + x, 0) / n;
  for (let i = 0; i < n; i++) {
    deltaM[i] -= meanM;
    deltaG[i] -= meanG;
  }
  return {
    n,
    deltaM,
    deltaG,
    seal: COSMOS_PERTURB_STATUS.seal,
    step: "P1",
  };
}

/** DFT real → coeficientes complejos {re, im} para k=0..n/2 */
function dftForward(x) {
  const n = x.length;
  const half = n / 2;
  const re = new Float64Array(half + 1);
  const im = new Float64Array(half + 1);
  for (let k = 0; k <= half; k++) {
    let rk = 0;
    let ik = 0;
    for (let j = 0; j < n; j++) {
      const ang = (-2 * Math.PI * k * j) / n;
      rk += x[j] * Math.cos(ang);
      ik += x[j] * Math.sin(ang);
    }
    re[k] = rk;
    im[k] = ik;
  }
  return { re, im };
}

function dftInverse(re, im, n) {
  const x = new Float64Array(n);
  const half = n / 2;
  for (let j = 0; j < n; j++) {
    let s = re[0];
    for (let k = 1; k < half; k++) {
      const ang = (2 * Math.PI * k * j) / n;
      s += 2 * (re[k] * Math.cos(ang) - im[k] * Math.sin(ang));
    }
    const ang = (2 * Math.PI * half * j) / n;
    s += re[half] * Math.cos(ang) - im[half] * Math.sin(ang);
    x[j] = s / n;
  }
  return x;
}

/**
 * P2 · Evolución acústica juguete en Fourier mientras «acoplado».
 * Cada modo k: δ'' + (c_s k_phys)² δ = 0 con k_phys = 2π k / n (comóvil).
 * Integra nSteps con Δτ_eff; c_s ∈ (0,1].
 */
export function evolveTightCoupling(field, { cs = 1 / Math.sqrt(3), nSteps = 40, dTau = 1 } = {}) {
  if (!(cs > 0 && cs <= 1)) throw new RangeError("evolveTightCoupling: 0 < cs ≤ 1");
  const { n, deltaG } = field;
  const { re, im } = dftForward(deltaG);
  const half = n / 2;
  const reV = new Float64Array(half + 1);
  const imV = new Float64Array(half + 1);
  for (let s = 0; s < nSteps; s++) {
    for (let k = 1; k <= half; k++) {
      const kPhys = (2 * Math.PI * k) / n;
      const w2 = (cs * kPhys) * (cs * kPhys);
      // leapfrog: v += -w² δ Δτ; δ += v Δτ
      reV[k] -= w2 * re[k] * dTau;
      imV[k] -= w2 * im[k] * dTau;
      re[k] += reV[k] * dTau;
      im[k] += imV[k] * dTau;
    }
  }
  const deltaG2 = dftInverse(re, im, n);
  const deltaM2 = new Float64Array(n);
  for (let i = 0; i < n; i++) deltaM2[i] = (3 / 4) * deltaG2[i];
  return {
    n,
    deltaM: deltaM2,
    deltaG: deltaG2,
    cs,
    nSteps,
    seal: COSMOS_PERTURB_STATUS.seal,
    step: "P2",
  };
}

/** P3 · δT/T = δ_γ / 4 (lectura R2); congela mapa en τ_dec. */
export function projectDecoupling(field) {
  const { n, deltaG } = field;
  const dT = new Float64Array(n);
  for (let i = 0; i < n; i++) dT[i] = 0.25 * deltaG[i];
  return {
    n,
    dT,
    aDec: field.aDec ?? null,
    seal: COSMOS_PERTURB_STATUS.seal,
    step: "P3",
  };
}

/**
 * P4 · Espectro de potencias del anillo: C_ℓ ∝ |δ̃_ℓ|² / n²
 * ℓ = 0..n/2 (análogo 1D; no es C_ℓ esférico).
 */
export function ringPowerSpectrum(sky) {
  const { n, dT } = sky;
  const { re, im } = dftForward(dT);
  const half = n / 2;
  const Cl = new Float64Array(half + 1);
  for (let ell = 0; ell <= half; ell++) {
    const p = (re[ell] * re[ell] + im[ell] * im[ell]) / (n * n);
    Cl[ell] = ell === 0 || ell === half ? p : 2 * p; // convención real
  }
  return {
    n,
    ellMax: half,
    Cl,
    seal: COSMOS_PERTURB_STATUS.seal,
    step: "P4",
    note: "anillo 1D — no C_ℓ de esfera / Planck",
  };
}

/**
 * P5 · Chequeos de honestidad §16 / F1:
 * - un solo juego de knobs (sin κ_H(ℓ))
 * - RMS de δT/T
 * - cota: anisotropía de red no puede ser el canal principal si ampMesh ≳ bound
 */
export function contrastChecks(spectrum, {
  ampMesh = 0,
  f1Bound = 1e-5,
  kappaH = 1,
} = {}) {
  const { Cl, n } = spectrum;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    /* reconstructed variance from Cl roughly */
  }
  // RMS from Cl: Var ≈ Σ_ℓ C_ℓ (anillo)
  let varEst = 0;
  for (let ell = 0; ell < Cl.length; ell++) varEst += Cl[ell];
  const rms = Math.sqrt(Math.max(varEst, 0));
  const meshDominant = ampMesh > f1Bound && ampMesh > rms;
  return {
    seal: COSMOS_PERTURB_STATUS.seal,
    step: "P5",
    rms,
    kappaH,
    singleKnob: true,
    meshChannelForbidden: meshDominant,
    f1Bound,
    ampMesh,
    ok: !meshDominant && Number.isFinite(rms),
    note: "PEDAGOGIA — no victoria empírica §16",
  };
}

/**
 * Pipeline completo P1→P5 (demo).
 */
export function runPerturbDemo({
  n = 64,
  amp = 1e-4,
  seed = 42,
  cs = 1 / Math.sqrt(3),
  nSteps = 48,
  kappaH = 1,
  rhoG0 = 1,
  rhoM0 = 0,
  nm0 = 1e-3,
  sigmaHat = 100,
  feOpts,
  ampMesh = 0,
} = {}) {
  const dec = findADec({ kappaH, rhoG0, rhoM0, nm0, sigmaHat, feOpts });
  const p1 = seedGaussianRing(n, { amp, seed });
  const p2 = evolveTightCoupling(p1, { cs, nSteps });
  p2.aDec = dec?.aDec ?? null;
  const p3 = projectDecoupling(p2);
  p3.aDec = dec?.aDec ?? null;
  const p4 = ringPowerSpectrum(p3);
  const p5 = contrastChecks(p4, { ampMesh, kappaH });
  return {
    status: COSMOS_PERTURB_STATUS,
    dec,
    p1: { n: p1.n, step: p1.step },
    p2: { n: p2.n, cs: p2.cs, nSteps: p2.nSteps, step: p2.step },
    p3: { n: p3.n, aDec: p3.aDec, dTrms: rmsOf(p3.dT), step: p3.step },
    p4: { ellMax: p4.ellMax, Cl0: p4.Cl[0], ClPeak: peakCl(p4.Cl), step: p4.step, note: p4.note },
    p5,
    Cl: p4.Cl,
    dT: p3.dT,
  };
}

function rmsOf(arr) {
  let s = 0;
  for (let i = 0; i < arr.length; i++) s += arr[i] * arr[i];
  return Math.sqrt(s / arr.length);
}

function peakCl(Cl) {
  let best = 0;
  let ell = 0;
  for (let i = 1; i < Cl.length; i++) {
    if (Cl[i] > best) {
      best = Cl[i];
      ell = i;
    }
  }
  return { ell, Cl: best };
}
