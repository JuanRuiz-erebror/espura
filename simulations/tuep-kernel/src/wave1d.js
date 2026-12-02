/**
 * Cadena 1D de tensión sobre nodos fijos (ẋ_v = 0).
 * Esquema leapfrog de la Eq. 6 reducida a vecinos ±1:
 *
 *   (ψ^{n+1} − 2ψ^n + ψ^{n−1}) / Δτ²
 *     = (c²/ℓ_P²) (ψ_{i+1} − 2ψ_i + ψ_{i−1})
 *
 * Con c = ℓ_P/Δτ ⇒ c²/ℓ_P² = 1/Δτ², el CFL a un vecino es exacto
 * para el modo de salto máximo de 1 celda/ciclo en el límite discreto adecuado.
 *
 * Unidades internas: ℓ_P = 1, Δτ = 1, c = 1 (adimensional TUEP).
 */
export function createChain({ n = 64, boundary = "dirichlet" } = {}) {
  if (n < 3) throw new RangeError("createChain: n ≥ 3");
  const psi = new Float64Array(n);
  const psiPrev = new Float64Array(n);
  const psiNext = new Float64Array(n);
  return {
    n,
    boundary,
    tau: 0,
    psi,
    psiPrev,
    psiNext,
    /** Vértices/nodos: posiciones fijas 0..n-1 — nunca se mueven */
    x: Float64Array.from({ length: n }, (_, i) => i),
  };
}

/** Impulso gaussiano centrado (tensión inicial; velocidad nula ⇒ psiPrev = psi) */
export function setGaussianPulse(state, { center = null, width = 3, amp = 1 } = {}) {
  const c0 = center == null ? (state.n - 1) / 2 : center;
  for (let i = 0; i < state.n; i++) {
    const d = (i - c0) / width;
    const v = amp * Math.exp(-0.5 * d * d);
    state.psi[i] = v;
    state.psiPrev[i] = v;
  }
  state.tau = 0;
}

/**
 * Un ciclo de Presente Global (Δτ = 1 en unidades internas).
 * Condición: nodos fijos; solo se actualiza la tensión.
 */
export function step(state) {
  const { n, psi, psiPrev, psiNext, boundary } = state;
  for (let i = 0; i < n; i++) {
    let left;
    let right;
    if (boundary === "periodic") {
      left = psi[(i - 1 + n) % n];
      right = psi[(i + 1) % n];
    } else {
      left = i === 0 ? 0 : psi[i - 1];
      right = i === n - 1 ? 0 : psi[i + 1];
    }
    // leapfrog con c=1, ℓ_P=1, Δτ=1 → ψ'' = ψ_{i+1}−2ψ_i+ψ_{i−1}
    psiNext[i] = 2 * psi[i] - psiPrev[i] + (left - 2 * psi[i] + right);
  }
  if (boundary === "dirichlet") {
    psiNext[0] = 0;
    psiNext[n - 1] = 0;
  }
  state.psiPrev.set(psi);
  state.psi.set(psiNext);
  state.tau += 1;
  return state;
}

export function stepN(state, N) {
  for (let k = 0; k < N; k++) step(state);
  return state;
}

/** Energía discreta aproximada (solo monitoreo; no conservada exactamente en bordes) */
export function discreteEnergy(state) {
  const { n, psi, psiPrev } = state;
  let e = 0;
  for (let i = 0; i < n; i++) {
    const vel = psi[i] - psiPrev[i];
    e += 0.5 * vel * vel;
    if (i < n - 1) {
      const dx = psi[i + 1] - psi[i];
      e += 0.5 * dx * dx;
    }
  }
  return e;
}

/** Centroide de |ψ| — para medir propagación del paquete */
export function pulseCentroid(state) {
  let m = 0;
  let w = 0;
  for (let i = 0; i < state.n; i++) {
    const a = Math.abs(state.psi[i]);
    m += i * a;
    w += a;
  }
  return w > 0 ? m / w : NaN;
}
