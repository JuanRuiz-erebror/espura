/**
 * Proposición 2 (informe v3.1) — frenado mecánico tipo Lorentz.
 *
 *   ν(v) = ν₀ √(1 − v²/c²)
 *
 * Interpretación TUEP: el reloj completa menos ciclos por pulso global τ;
 * el tiempo no es dimensión física.
 */
import { C } from "./constants.js";

/**
 * @param {number} v velocidad respecto a la red (m/s), |v| < c
 * @param {number} [nu0=1] frecuencia propia
 * @returns {number} ν(v)
 */
export function clockRate(v, nu0 = 1) {
  const beta = v / C;
  if (!(Math.abs(beta) < 1)) {
    throw new RangeError("clockRate: se requiere |v| < c");
  }
  return nu0 * Math.sqrt(1 - beta * beta);
}

/** γ_L = 1/√(1−β²) — factor mecánico asociado */
export function mechanicalGamma(v) {
  const beta = v / C;
  if (!(Math.abs(beta) < 1)) {
    throw new RangeError("mechanicalGamma: se requiere |v| < c");
  }
  return 1 / Math.sqrt(1 - beta * beta);
}

/**
 * Ciclos internos acumulados tras N pasos de Presente Global
 * para un oscilador que se traslada a velocidad v (fracción de ciclos/ciclo).
 */
export function cyclesAfterGlobalSteps(N, v, nu0 = 1) {
  return N * clockRate(v, nu0);
}
