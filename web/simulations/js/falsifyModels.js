/**
 * Modelos matemáticos didácticos para F1–F6 (TUEP / Espura).
 * Estatus: hipótesis formalizada — no validación empírica.
 * Las «cotas» son órdenes de magnitud de contraste con datos aceptados.
 */

export const HBAR = 1.054_571_817e-34; // J·s
export const C = 299_792_458; // m/s
export const L_P = 1.616_255e-35; // m
export const E_P = (HBAR * C) / L_P; // J ≈ 1.956e9 J ≈ 1.22e28 eV
export const E_P_GEV = E_P / 1.602_176_634e-10; // ≈ 1.22e19 GeV
export const PC = 3.085_677_581e16; // m
export const GPC = 1e9 * PC;

/** F2 — dispersión 1D (Eq. 7 del informe): ω(k)= (2c/ℓ_P)|sin(k ℓ_P/2)| */
export function omegaLattice(k) {
  return ((2 * C) / L_P) * Math.abs(Math.sin((k * L_P) / 2));
}

export function groupVelocity(k) {
  // v_g = c cos(k ℓ_P/2)  (rama positiva)
  return C * Math.cos((k * L_P) / 2);
}

/** k ℓ_P ≈ E/E_P para fotón ultrarelativista */
export function kFromEnergyJ(E) {
  return E / (HBAR * C);
}

export function vgOverCFromEnergyGeV(E_GeV) {
  const E = E_GeV * 1.602_176_634e-10;
  const k = kFromEnergyJ(E);
  return groupVelocity(k) / C;
}

/** Retraso cuadrático aproximado vs fotón de baja E: Δt ≈ (D/(2c))(E/E_P)² */
export function delayQuadraticSec(E_GeV, D_m = GPC) {
  const ratio = E_GeV / E_P_GEV;
  return (D_m / (2 * C)) * ratio * ratio;
}

/** Retraso lineal de referencia (LIV genérico, NO predicción Eq. 7): Δt ≈ (D/c)(E/E_P) */
export function delayLinearSec(E_GeV, D_m = GPC) {
  const ratio = E_GeV / E_P_GEV;
  return (D_m / C) * ratio;
}

/**
 * Cota de contraste F1: |Δc/c| ≲ 1e-17 (resonadores ópticos modernos;
 * orden de magnitud — citar bibliografía exacta ante comité).
 */
export const F1_BOUND_DC_OVER_C = 1e-17;

/**
 * Esquema didáctico: anisotropía residual hipotética que cae como (E/E_P)^n
 * (emergencia de isotropía). n=2 por defecto (análogo a corrección cuadrática).
 */
export function residualAnisotropy(E_GeV, amp0 = 1e-2, n = 2) {
  const ratio = Math.max(E_GeV, 1e-12) / E_P_GEV;
  return amp0 * Math.pow(ratio, n);
}

/**
 * F4 — fracción de potencia en modo escalar P vs tensor (h₊,hₓ).
 * Observaciones multidetector favorecen tensor; TUEP debe mantener f_scalar baja.
 * Cota didáctica de orden: f_scalar ≲ 0.1–0.2 en muchos análisis (orden de magnitud).
 */
export const F4_SCALAR_BOUND = 0.15;

export function polarizationMix(scalarFrac) {
  const s = Math.min(1, Math.max(0, scalarFrac));
  return { tensor: 1 - s, scalar: s, ok: s <= F4_SCALAR_BOUND };
}

/**
 * Semáforo de estado por prueba (lectura honesta, no «aprobado»).
 * pass=restricción esquivable / compatible; gap=falta predicción; threat=amenaza.
 */
export const F_STATUS = {
  F1: "threat",
  F2: "weak",
  F3: "gap",
  F4: "by_design",
  F5: "gap",
  F6: "threat",
};

/**
 * Predicciones diferenciales v1 (reports/scientific/Predicciones_diferenciales_TUEP_v1.md).
 * Hipótesis formalizada — no validación.
 */
export const DIFFERENTIAL_PREDICTIONS = {
  P1: {
    id: "P1",
    test: "F2",
    formula: "Δt ≈ D/(2c)·(E/E_P)²",
    /** Referencia: 31 GeV, 1 Gpc */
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
      const k = (2 * Math.PI * this.f_Hz) / C;
      const kl = k * L_P;
      return (kl * kl) / 8;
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
      return r * r; // A_*=1
    },
    labBound: F1_BOUND_DC_OVER_C,
  },
};

/** |v−c|/c para modo con frecuencia f (Hz), misma forma que Eq. 7. */
export function gwDispersionDvOverC(f_Hz = 100) {
  const k = (2 * Math.PI * f_Hz) / C;
  const kl = k * L_P;
  return (kl * kl) / 8;
}

/**
 * Resultado v1 de dispersión 3D (reports/scientific/Dispersion_3D_red_disfenoides_v1.md).
 * Acoplos centrosimétricos ⇒ solo potencias pares ⇒ sin LIV lineal.
 */
export const DISPERSION_3D = {
  version: "v1",
  centrosymmetric: true,
  linearLIV: false,
  class: "quadratic",
  note:
    "Bajo W(d)=W(−d) en la red de disfenoides, ω(k)=ω(−k); P1 (cuadrático) se refuerza. Rama quiral = hueco controlado.",
};

/** F3 — P4 nula posicional; P4b cota S_L ≲ ℓ_P⁴/(c L) */
export function tensionLengthNoiseASD(L_m = 40) {
  const SL = (L_P ** 4) / (C * L_m);
  return Math.sqrt(SL);
}

export const F3_PREDICTIONS = {
  P4_positional: 0,
  P4b_formula: "S_L ≲ ℓ_P⁴/(c L)",
  holometerASD_m_per_sqrtHz: tensionLengthNoiseASD(40),
};

/** F5 — fase BMV newtoniana φ = G m1 m2 τ /(ħ d) */
export const G_NEWTON = 6.6743e-11;

export function bmvEntanglingPhase(m1, m2, d, tau) {
  return (G_NEWTON * m1 * m2 * tau) / (HBAR * d);
}

export const F5_PREDICTIONS = {
  P5_formula: "φ = G m1 m2 τ /(ħ d)",
  P5b_order: "(ℓ_P/d)²",
  examplePhase: bmvEntanglingPhase(1e-14, 1e-14, 1e-4, 1),
};

/** F6 — Lorentz efectivo / quiralidad (reports/.../F6_Lorentz_quiralidad_v1.md) */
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

// Semáforo actualizado
F_STATUS.F3 = "weak";
F_STATUS.F5 = "pending";
F_STATUS.F6 = "threat"; // sigue amenaza, pero ya con umbrales P6–P6c

export function sampleDispersionCurve(n = 80, Emax_GeV = 1e12) {
  const pts = [];
  const logMin = Math.log10(1e-3);
  const logMax = Math.log10(Emax_GeV);
  for (let i = 0; i < n; i++) {
    const E = Math.pow(10, logMin + ((logMax - logMin) * i) / (n - 1));
    pts.push({ E, vg: vgOverCFromEnergyGeV(E), delayQ: delayQuadraticSec(E), delayL: delayLinearSec(E) });
  }
  return pts;
}

export function sampleAnisotropyCurve(n = 60) {
  const pts = [];
  const logMin = Math.log10(1e-6);
  const logMax = Math.log10(1e12);
  for (let i = 0; i < n; i++) {
    const E = Math.pow(10, logMin + ((logMax - logMin) * i) / (n - 1));
    pts.push({ E, dc: residualAnisotropy(E), bound: F1_BOUND_DC_OVER_C });
  }
  return pts;
}
