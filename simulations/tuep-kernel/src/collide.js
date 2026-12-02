/**
 * Colisión de dos paquetes de tensión en cadena 1D rígida (consola átomo·colisión).
 * Los nodos no se mueven; solo se redistribuye ψ. Esquema didáctico.
 * Hipótesis formalizada — no validación empírica.
 */
import { createChain, stepN, pulseCentroid } from "./wave1d.js";
import { clonePositions, assertRigidNodes } from "./invariants.js";

/**
 * Dos gaussianas que se acercan (misma anchura/amplitud por defecto).
 * Velocidad inicial efectiva vía ψPrev desplazado (paquete móvil).
 */
export function createCollision1d({
  n = 96,
  width = 2.2,
  amp = 0.9,
  left = 28,
  right = 68,
  kick = 0.35,
} = {}) {
  const state = createChain({ n, boundary: "dirichlet" });
  // Desplazamiento espacial de ψPrev: izquierda venía de −kick celdas (va +x);
  // derecha venía de +kick celdas (va −x). kick en celdas (p.ej. 0.35–1).
  const d = Math.max(0.05, kick);
  for (let i = 0; i < n; i++) {
    const L = amp * Math.exp(-0.5 * ((i - left) / width) ** 2);
    const R = amp * Math.exp(-0.5 * ((i - right) / width) ** 2);
    const Lprev = amp * Math.exp(-0.5 * ((i - (left - d)) / width) ** 2);
    const Rprev = amp * Math.exp(-0.5 * ((i - (right + d)) / width) ** 2);
    state.psi[i] = L + R;
    state.psiPrev[i] = Lprev + Rprev;
  }
  state.tau = 0;
  return {
    state,
    frozen: clonePositions(state),
    meta: { left, right, width, amp, kick: d },
  };
}

export function stepCollision(col, N = 1) {
  stepN(col.state, N);
  return col;
}

/** Centroides de |ψ| a izquierda/derecha del punto medio */
export function splitCentroids(col) {
  const { state } = col;
  const mid = (state.n - 1) / 2;
  let mL = 0;
  let wL = 0;
  let mR = 0;
  let wR = 0;
  for (let i = 0; i < state.n; i++) {
    const a = Math.abs(state.psi[i]);
    if (i < mid) {
      mL += i * a;
      wL += a;
    } else {
      mR += i * a;
      wR += a;
    }
  }
  return {
    left: wL > 0 ? mL / wL : NaN,
    right: wR > 0 ? mR / wR : NaN,
    mid,
  };
}

export function assertCollisionRigid(col) {
  return assertRigidNodes(col.frozen, col.state.x);
}

/** Masa L2 total (monitoreo) */
export function collisionL2(col) {
  let s = 0;
  for (let i = 0; i < col.state.n; i++) s += col.state.psi[i] * col.state.psi[i];
  return s;
}

export { pulseCentroid };
