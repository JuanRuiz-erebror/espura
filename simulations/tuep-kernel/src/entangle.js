/**
 * Entrelazo didáctico: un modo colectivo Ψ_AB sobre Presente Global C(τ).
 * Consola: puente Bell — correlación perfecta sin canal espacial clásico.
 * Hipótesis formalizada — no validación empírica.
 */

/**
 * Par EPR toy en base {|++⟩,|+−⟩,|−+⟩,|−−⟩} (orden Z⊗Z).
 * Bell Φ+ = (|00⟩+|11⟩)/√2
 */
export function bellPhiPlus() {
  // amplitudes [++, +-, -+, --]
  const s = Math.SQRT1_2;
  return new Float64Array([s, 0, 0, s]);
}

export function bellPsiMinus() {
  const s = Math.SQRT1_2;
  return new Float64Array([0, s, -s, 0]);
}

/** Probabilidades de coincidencia Z⊗Z */
export function zzProbabilities(amps) {
  const p = new Float64Array(4);
  for (let i = 0; i < 4; i++) p[i] = amps[i] * amps[i];
  return {
    pp: p[0],
    pm: p[1],
    mp: p[2],
    mm: p[3],
    same: p[0] + p[3],
    opposite: p[1] + p[2],
  };
}

/**
 * Correlación ⟨σ·a ⊗ σ·b⟩ para estado de Bell Φ+ (real).
 * En Φ+: E(a,b) = a·b  (en el plano de polarización / ejes unitarios).
 */
export function bellCorrelationPhiPlus(ax, ay, az, bx, by, bz) {
  return ax * bx + ay * by + az * bz;
}

/**
 * CHSH: S = E(a,b)+E(a,b')+E(a',b)−E(a',b')
 * Máximo cuántico 2√2 con ángulos estándar.
 */
export function chshS(E) {
  // E(θ) = cos(θ) para Φ+ en plano
  return E(0, Math.PI / 4) + E(0, -Math.PI / 4) + E(Math.PI / 2, Math.PI / 4) - E(Math.PI / 2, -Math.PI / 4);
}

export function chshClassicBound() {
  return 2;
}

export function chshQuantumMax() {
  return 2 * Math.SQRT2;
}

/** E_Φ+(θ_a, θ_b) = cos(θ_a − θ_b) en el plano */
export function ePhiPlusAngle(thetaA, thetaB) {
  return Math.cos(thetaA - thetaB);
}

/**
 * Simulación de N ensayos Z⊗Z sobre Φ+: fracción same ≈ 1.
 * Determinista via muestreo de umbral (no RNG) — reproducible.
 */
export function sampleBellZZ(amps, N = 1000) {
  const p = zzProbabilities(amps);
  const cdf = [p.pp, p.pp + p.pm, p.pp + p.pm + p.mp, 1];
  let same = 0;
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N;
    let outcome = 3;
    for (let k = 0; k < 4; k++) {
      if (u < cdf[k]) {
        outcome = k;
        break;
      }
    }
    if (outcome === 0 || outcome === 3) same++;
  }
  return { sameFrac: same / N, N };
}
