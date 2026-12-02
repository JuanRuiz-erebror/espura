/**
 * Contraste cosmológico (puente «Universo» de la consola).
 * Red TUEP: escala de celda fija (a≡1). Consenso: a(τ) tipo FLRW de juguete.
 * Frente abierto — no es predicción TUEP; solo contraste honesto.
 * Hipótesis formalizada — no validación empírica.
 */

/** Factor de escala de la red: siempre 1 (vértices fijos). */
export function latticeScaleFactor(_tau = 0) {
  return 1;
}

/**
 * a(τ) de juguete tipo materia: a ∝ τ^{2/3} para τ≥τ0 (normalizado a(τ0)=1).
 * No es ΛCDM; solo contraste pedagógico.
 */
export function flrwMatterScale(tau, tau0 = 1) {
  const t = Math.max(tau, 1e-12);
  const t0 = Math.max(tau0, 1e-12);
  return Math.pow(t / t0, 2 / 3);
}

/** Recesión en red fija: z_eff = Δn_celdas / n_lookback (esquema). */
export function latticeRedshift(deltaCells, lookbackCells) {
  if (!(lookbackCells > 0)) throw new RangeError("lookbackCells > 0");
  return deltaCells / lookbackCells;
}

/**
 * Contraste en un instante τ: { aLattice, aFlrw, ratio }.
 * ratio = aFlrw / aLattice (= aFlrw).
 */
export function cosmosContrast(tau, tau0 = 1) {
  const aLattice = latticeScaleFactor(tau);
  const aFlrw = flrwMatterScale(tau, tau0);
  return {
    tau,
    aLattice,
    aFlrw,
    ratio: aFlrw / aLattice,
    note: "frente abierto — no predicción TUEP",
  };
}
