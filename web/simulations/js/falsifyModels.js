/**
 * Modelos F1–F6 para la consola — reexporta el kernel TUEP (fuente única).
 * Estatus: hipótesis formalizada — no validación empírica.
 *
 * Fuente: simulations/tuep-kernel/src via vendor/tuep-kernel (symlink).
 */
export {
  HBAR,
  C,
  L_P,
  E_P,
  E_P_GEV,
  PC,
  GPC,
  G_NEWTON,
  omegaLattice,
  groupVelocity,
  kFromEnergyJ,
  vgOverCFromEnergyGeV,
  delayQuadraticSec,
  delayLinearSec,
  F1_BOUND_DC_OVER_C,
  residualAnisotropy,
  F4_SCALAR_BOUND,
  polarizationMix,
  DIFFERENTIAL_PREDICTIONS,
  gwDispersionDvOverC,
  DISPERSION_3D,
  tensionLengthNoiseASD,
  F3_PREDICTIONS,
  bmvEntanglingPhase,
  F5_PREDICTIONS,
  F6_PREDICTIONS,
  MAXWELL_PROGRAM,
} from "./vendor/tuep-kernel/index.js";

import {
  F1_BOUND_DC_OVER_C,
  residualAnisotropy,
  delayQuadraticSec,
  delayLinearSec,
  vgOverCFromEnergyGeV,
} from "./vendor/tuep-kernel/index.js";

/**
 * Semáforo de estado por prueba (lectura honesta, no «aprobado»).
 * pass=restricción esquivable / compatible; gap=falta predicción; threat=amenaza.
 */
export const F_STATUS = {
  F1: "threat",
  F2: "weak",
  F3: "weak",
  F4: "by_design",
  F5: "pending",
  F6: "threat",
};

export function sampleDispersionCurve(n = 80, Emax_GeV = 1e12) {
  const pts = [];
  const logMin = Math.log10(1e-3);
  const logMax = Math.log10(Emax_GeV);
  for (let i = 0; i < n; i++) {
    const E = Math.pow(10, logMin + ((logMax - logMin) * i) / (n - 1));
    pts.push({
      E,
      vg: vgOverCFromEnergyGeV(E),
      delayQ: delayQuadraticSec(E),
      delayL: delayLinearSec(E),
    });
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
