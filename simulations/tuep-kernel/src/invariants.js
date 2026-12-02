/**
 * Invariantes / postulados comprobables en el núcleo.
 */
import { C, DELTA_TAU, L_P } from "./constants.js";

/** c ≡ ℓ_P / Δτ */
export function assertLightSpeedDefinition(eps = 1e-15) {
  const cDef = L_P / DELTA_TAU;
  if (Math.abs(cDef - C) > eps * C) {
    throw new Error(`c ≠ ℓ_P/Δτ: got ${cDef}, expected ${C}`);
  }
  return true;
}

/** Vértices/nodos nunca se mueven entre pasos */
export function assertRigidNodes(stateBeforeX, stateAfterX) {
  if (stateBeforeX.length !== stateAfterX.length) {
    throw new Error("rigid nodes: length mismatch");
  }
  for (let i = 0; i < stateBeforeX.length; i++) {
    if (stateBeforeX[i] !== stateAfterX[i]) {
      throw new Error(`ẋ_v≠0 en nodo ${i}: ${stateBeforeX[i]} → ${stateAfterX[i]}`);
    }
  }
  return true;
}

export function clonePositions(state) {
  return Float64Array.from(state.x);
}
