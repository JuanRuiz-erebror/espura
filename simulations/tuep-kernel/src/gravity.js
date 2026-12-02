/**
 * Régimen gravitatorio análogo (Eq. 13–16 del informe).
 * Hipótesis formalizada — no validación empírica.
 *
 *   P_esp = P₀ (1 − 2 G 𝒯 /(r c²))
 *   g = −(1/ρ₀) ∇P_esp
 *   Con 2 P₀ / ρ₀ = c² ⇒ |g| = G 𝒯 / r²  (newtoniano)
 *   ν_loc = ν₀ √(P_esp / P₀) ; n = √(P₀ / P_esp)
 */
import { C, G_NEWTON } from "./constants.js";

/** Presión del Espacio (Eq. 13). r > 0. */
export function spacePressure(T, r, { P0 = 1, G = G_NEWTON, c = C } = {}) {
  if (!(r > 0)) throw new RangeError("spacePressure: r > 0");
  return P0 * (1 - (2 * G * T) / (r * c * c));
}

/**
 * |g| newtoniano emergente con ρ₀ = 2 P₀ / c².
 * Devuelve magnitud; dirección −r̂ en la interpretación geométrica.
 */
export function newtonianGMagnitude(T, r, { G = G_NEWTON } = {}) {
  if (!(r > 0)) throw new RangeError("newtonianGMagnitude: r > 0");
  return (G * T) / (r * r);
}

/** Índice efectivo n = √(P₀/P_esp) (Eq. 16) */
export function refractiveIndex(P_esp, P0 = 1) {
  if (!(P_esp > 0)) throw new RangeError("refractiveIndex: P_esp > 0");
  return Math.sqrt(P0 / P_esp);
}

/** Frecuencia local ν_loc = ν₀ √(P_esp/P₀) */
export function localClockRate(P_esp, nu0 = 1, P0 = 1) {
  if (!(P_esp > 0)) throw new RangeError("localClockRate: P_esp > 0");
  return nu0 * Math.sqrt(P_esp / P0);
}

/**
 * Radio donde P_esp→0 (horizonte análogo): r_h = 2 G 𝒯 / c²
 * (misma forma que Schwarzschild para M↔𝒯).
 */
export function analogHorizonRadius(T, { G = G_NEWTON, c = C } = {}) {
  return (2 * G * T) / (c * c);
}

/** Lapso esquemático α ≈ √(P_esp/P₀) (consola AH); 0 en el horizonte. */
export function lapseFromPressure(P_esp, P0 = 1) {
  if (P_esp <= 0) return 0;
  return Math.sqrt(P_esp / P0);
}
