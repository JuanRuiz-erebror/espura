/**
 * Cizalladura h₊, hₓ (espín 2) — onda de tensión anisótropa sobre cadena.
 * Hipótesis formalizada — no validación empírica.
 *
 * DOF: hPlus[i], hCross[i] por «celda» efectiva 1D.
 * Dinámica: leapfrog como presión (Eq. 6), sin mezclar con ψ.
 * Vértices fijos: este módulo no mueve geometría.
 */

/**
 * @param {number} n
 * @param {{ kappa?: number, c?: number }} [opts]
 */
export function createShearField(n = 48, { kappa = 0.2, c = 1 } = {}) {
  if (n < 8) throw new RangeError("createShearField: n >= 8");
  return {
    n,
    hPlus: new Float64Array(n),
    hCross: new Float64Array(n),
    hPlusPrev: new Float64Array(n),
    hCrossPrev: new Float64Array(n),
    kappa: kappa * c * c,
    c,
    tau: 0,
  };
}

function lap1d(arr, i, n) {
  const ip = (i + 1) % n;
  const im = (i - 1 + n) % n;
  return arr[ip] + arr[im] - 2 * arr[i];
}

/** Leapfrog: u^{n+1} = 2u^n − u^{n−1} + κ Δu^n */
export function stepShear(field) {
  const { n, hPlus, hCross, hPlusPrev, hCrossPrev, kappa } = field;
  const nextP = new Float64Array(n);
  const nextC = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    nextP[i] = 2 * hPlus[i] - hPlusPrev[i] + kappa * lap1d(hPlus, i, n);
    nextC[i] = 2 * hCross[i] - hCrossPrev[i] + kappa * lap1d(hCross, i, n);
  }
  hPlusPrev.set(hPlus);
  hCrossPrev.set(hCross);
  hPlus.set(nextP);
  hCross.set(nextC);
  field.tau += 1;
  return field;
}

export function stepShearN(field, steps) {
  for (let s = 0; s < steps; s++) stepShear(field);
  return field;
}

export function injectShearPlus(field, { k = 0.35, amp = 1 } = {}) {
  const { n, hPlus, hPlusPrev, hCross, hCrossPrev } = field;
  for (let i = 0; i < n; i++) {
    const v = amp * Math.cos(k * i);
    hPlus[i] = v;
    hPlusPrev[i] = amp * Math.cos(k * i + 0.2); // desfase → propagación
    hCross[i] = 0;
    hCrossPrev[i] = 0;
  }
  return field;
}

export function injectShearCross(field, { k = 0.35, amp = 1 } = {}) {
  const { n, hPlus, hPlusPrev, hCross, hCrossPrev } = field;
  for (let i = 0; i < n; i++) {
    hPlus[i] = 0;
    hPlusPrev[i] = 0;
    const v = amp * Math.cos(k * i);
    hCross[i] = v;
    hCrossPrev[i] = amp * Math.cos(k * i + 0.2);
  }
  return field;
}

export function shearEnergy(field) {
  let s = 0;
  for (let i = 0; i < field.n; i++) {
    s += field.hPlus[i] ** 2 + field.hCross[i] ** 2;
  }
  return 0.5 * s;
}

/** ω leapfrog 1D: 2 arcsin(√κ · |sin(k/2)|) con laplaciano 2(cos k − 1). */
export function omegaShearLeapfrog(k, kappa) {
  const lam = 2 - 2 * Math.cos(k); // −(e^{ik}+e^{-ik}−2) = 2−2cos k
  const mu = Math.sqrt(kappa * lam);
  return 2 * Math.asin(Math.min(1, mu / 2));
}

export const SHEAR_STATUS = {
  version: "v1",
  dof: ["hPlus", "hCross"],
  note: "Onda de cizalladura 1D; acoplado a σ Eq.12; no mueve vértices.",
};
