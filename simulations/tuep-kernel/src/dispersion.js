/**
 * Relación de dispersión de cadena de caras — informe Eq. 7.
 *
 *   ω(k) = (2c/ℓ_P) |sin(k ℓ_P / 2)|
 *   v_g  = c cos(k ℓ_P / 2)   (rama positiva)
 *
 * Predicción P1: Δt ≈ D/(2c) (E/E_P)²
 */
import { C, E_P_GEV, GPC, HBAR, L_P } from "./constants.js";

export function omegaLattice(k) {
  return ((2 * C) / L_P) * Math.abs(Math.sin((k * L_P) / 2));
}

export function groupVelocity(k) {
  return C * Math.cos((k * L_P) / 2);
}

/** k = E / (ħ c) para fotón */
export function kFromEnergyJ(E_J) {
  return E_J / (HBAR * C);
}

export function energyJFromGeV(E_GeV) {
  return E_GeV * 1.602_176_634e-10;
}

export function vgOverCFromEnergyGeV(E_GeV) {
  const k = kFromEnergyJ(energyJFromGeV(E_GeV));
  return groupVelocity(k) / C;
}

/** P1 — retraso cuadrático TUEP (Eq. 7) */
export function delayQuadraticSec(E_GeV, D_m = GPC) {
  const ratio = E_GeV / E_P_GEV;
  return (D_m / (2 * C)) * ratio * ratio;
}

/** Referencia LIV lineal — NO es predicción Eq. 7 */
export function delayLinearSec(E_GeV, D_m = GPC) {
  const ratio = E_GeV / E_P_GEV;
  return (D_m / C) * ratio;
}

/**
 * Expansión a bajo k: v_g/c ≈ 1 − (k ℓ_P)²/8
 * Devuelve el término (k ℓ_P)²/8 para contraste analítico.
 */
export function lowKDispersionCorrection(k) {
  const kl = k * L_P;
  return (kl * kl) / 8;
}

/**
 * Eq. 7 en unidades internas de sim (ℓ_P = Δτ = c = 1):
 *   ω(k) = 2 |sin(k/2)|
 *   v_g  = cos(k/2)
 * Usar esto para respaldar shaders/consola (no el límite continuum ω=|k|).
 */
export function omegaSim(k) {
  return 2 * Math.abs(Math.sin(k / 2));
}

export function groupVelocitySim(k) {
  return Math.cos(k / 2);
}
