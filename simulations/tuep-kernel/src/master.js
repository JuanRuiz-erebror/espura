/**
 * Ecuación maestra y definiciones operativas (informe v3.1).
 * E = 𝒯 · c² ; c ≡ ℓ_P / Δτ
 * Hipótesis formalizada — no validación empírica.
 */
import { C, DELTA_TAU, L_P } from "./constants.js";

/** c desde la definición TUEP (debe coincidir con C de consenso adoptado) */
export function lightSpeedFromLattice() {
  return L_P / DELTA_TAU;
}

/**
 * Energía asociada a tensión acumulada 𝒯.
 * @param {number} [c=C] — usar c=1 en unidades internas de sim.
 */
export function energyFromTension(T, c = C) {
  return T * c * c;
}

/** 𝒯 = E / c² */
export function tensionFromEnergy(E, c = C) {
  return E / (c * c);
}

/**
 * Tope de propagación en la red: como máximo 1 celda por ciclo Δτ.
 * En unidades internas (ℓ_P=Δτ=1) ⇒ v_max = 1.
 */
export function maxCellsPerCycle() {
  return 1;
}

/** Duración SI de N ciclos de Presente Global */
export function globalDurationSec(N) {
  return N * DELTA_TAU;
}
