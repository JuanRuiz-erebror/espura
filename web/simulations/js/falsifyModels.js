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
