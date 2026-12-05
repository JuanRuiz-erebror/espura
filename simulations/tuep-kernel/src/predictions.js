/**
 * Predicciones diferenciales P1–P6c (reports/scientific/).
 * Hipótesis formalizada — no validación empírica.
 */
import { C, E_P_GEV, G_NEWTON, HBAR, L_P, GPC } from "./constants.js";
import { delayLinearSec, delayQuadraticSec, lowKDispersionCorrection } from "./dispersion.js";
import { F4_SCALAR_BOUND } from "./sigma.js";

export const F1_BOUND_DC_OVER_C = 1e-17;

/**
 * Esquema didáctico: anisotropía residual ~ (E/E_P)^n
 * (emergencia de isotropía). n=2 por defecto.
 */
export function residualAnisotropy(E_GeV, amp0 = 1e-2, n = 2) {
  const ratio = Math.max(E_GeV, 1e-12) / E_P_GEV;
  return amp0 * Math.pow(ratio, n);
}

/** |v−c|/c para modo con frecuencia f (Hz), misma forma que Eq. 7. */
export function gwDispersionDvOverC(f_Hz = 100) {
  const k = (2 * Math.PI * f_Hz) / C;
  return lowKDispersionCorrection(k);
}

export const DIFFERENTIAL_PREDICTIONS = {
  P1: {
    id: "P1",
    test: "F2",
    formula: "Δt ≈ D/(2c)·(E/E_P)²",
    refE_GeV: 31,
    refD_m: GPC,
    get refDelaySec() {
      return delayQuadraticSec(this.refE_GeV, this.refD_m);
    },
    get refLinearSec() {
      return delayLinearSec(this.refE_GeV, this.refD_m);
    },
  },
  P2: {
    id: "P2",
    test: "F4",
    formula: "|v_GW−c|/c ≈ (k ℓ_P)²/8",
    f_Hz: 100,
    get absDvOverC() {
      return gwDispersionDvOverC(this.f_Hz);
    },
    scalarLO: 0,
    scalarBoundSoft: F4_SCALAR_BOUND,
  },
  P3: {
    id: "P3",
    test: "F1",
    formula: "|Δc/c| ≤ A_* (ℓ_P/λ)²",
    rawGeometric: (Math.SQRT2 - 1) / (Math.SQRT2 + 1),
    opticalLambda_m: 1e-6,
    get opticalEmergent() {
      const r = L_P / this.opticalLambda_m;
      return r * r;
    },
    labBound: F1_BOUND_DC_OVER_C,
  },
};

export const DISPERSION_3D = {
  version: "v1",
  centrosymmetric: true,
  linearLIV: false,
  class: "quadratic",
  note:
    "Bajo W(d)=W(−d) en la red de disfenoides, ω(k)=ω(−k); P1 (cuadrático) se refuerza. Rama quiral = hueco controlado.",
};

/** F3 — P4b cota S_L ≲ ℓ_P⁴/(c L) */
export function tensionLengthNoiseASD(L_m = 40) {
  const SL = L_P ** 4 / (C * L_m);
  return Math.sqrt(SL);
}

export const F3_PREDICTIONS = {
  P4_positional: 0,
  P4b_formula: "S_L ≲ ℓ_P⁴/(c L)",
  holometerASD_m_per_sqrtHz: tensionLengthNoiseASD(40),
  gap:
    "Cota de tensión de red (P4b). Espectro S(f) completo frente a Holometer: aún esquema; no curva de rechazo cerrada.",
  status: "weak",
};

/** F5 — fase BMV newtoniana φ = G m1 m2 τ /(ħ d) */
export function bmvEntanglingPhase(m1, m2, d, tau) {
  return (G_NEWTON * m1 * m2 * tau) / (HBAR * d);
}

export const F5_PREDICTIONS = {
  P5_formula: "φ = G m1 m2 τ /(ħ d)",
  P5b_order: "(ℓ_P/d)²",
  examplePhase: bmvEntanglingPhase(1e-14, 1e-14, 1e-4, 1),
  gap:
    "Fase newtoniana de referencia (consenso BMV). Falta predicción diferencial TUEP (entropía / presión espacial) distinta de GR+QM.",
  status: "pending",
};

export const F6_PREDICTIONS = {
  P6_formula: "ε_L ≲ A_L (ℓ_P/λ)²",
  P6b: "SME / direction coeffs ~ (ℓ_P/λ_exp)²; fail if ≳ lab bounds",
  P6c_chi: 0,
  opticalEpsilon: (() => {
    const lam = 1e-6;
    const r = L_P / lam;
    return r * r;
  })(),
  note:
    "Marco ontológico sí; cinemática efectiva SR a λ≫ℓ_P. Falsación vía F1/SME/χ, no vía c de ida sola.",
};

/**
 * Sector vectorial / Maxwell de red — predicciones internas (no cotas de lab).
 * Cierre: tests en `test/maxwell-shear.test.js`.
 */
export const MAXWELL_PROGRAM = {
  id: "EM-lattice-v1",
  P_EM1: "div curl = 0 (DEC 1D)",
  P_EM2: "leapfrog Faraday–Ampère estable",
  P_EM3: "ω(k)≈c_eff|k| (k→0)",
  P_EM4: "Coulomb 3D |E|~1/r² (Jacobi; tolerancia numérica)",
  shear: "h₊/hₓ leapfrog 1D (espín 2)",
  gap:
    "Cablear mismos operadores al panal de disfenoides; U(1) y e cuantizada siguen abiertos.",
};
