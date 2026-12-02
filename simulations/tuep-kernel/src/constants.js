/**
 * Constantes adoptadas (consenso) para el núcleo TUEP.
 * Estatus: hipótesis formalizada — no validación empírica.
 * ℓ_P, ħ, c, G no se «derivan» aquí; se adoptan como en el informe v3.1.
 */

export const C = 299_792_458; // m/s
export const HBAR = 1.054_571_817e-34; // J·s
export const L_P = 1.616_255e-35; // m
export const G_NEWTON = 6.674_3e-11; // m³/(kg·s²)

/** E_P = ħ c / ℓ_P */
export const E_P = (HBAR * C) / L_P; // J
export const E_P_GEV = E_P / 1.602_176_634e-10;

export const PC = 3.085_677_581e16; // m
export const GPC = 1e9 * PC;

/**
 * Definición operativa TUEP: c ≡ ℓ_P / Δτ
 * ⇒ Δτ = ℓ_P / c  (duración de un ciclo de Presente Global en unidades SI)
 */
export const DELTA_TAU = L_P / C;

export const META = {
  project: "Espura",
  formalism: "TUEP",
  status: "hipótesis formalizada — no validación empírica",
  report: "v3.1",
  kernel: "0.5.0",
};
