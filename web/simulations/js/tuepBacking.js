/**
 * Respaldo matemático TUEP de la consola visual.
 * Cada escala declara: fórmula canónica → función kernel → números que el HUD/params usan.
 * Hipótesis formalizada — no validación empírica.
 */
import {
  META,
  omegaSim,
  groupVelocitySim,
  energyFromTension,
  spacePressure,
  newtonianGMagnitude,
  localClockRate,
  analogHorizonRadius,
  lapseFromPressure,
  strainPlus,
  strainCross,
  polarizationMix,
  F4_SCALAR_BOUND,
  chshS,
  ePhiPlusAngle,
  chshQuantumMax,
  chshClassicBound,
  cosmosContrast,
  hydrogenAmplitude,
  radialHydrogen,
  mostProbableRadius,
  sceneShellRadius,
  lightSpeedFromLattice,
  maxCellsPerCycle,
  gwDispersionDvOverC,
} from "./kernelBridge.js";

/** Parámetros de onda Planck (consola min) — k libre; ω, v_g desde Eq. 7 */
export const MIN_WAVE_K = {
  travel: 2.0,
  radial: 2.15,
  stand: 2.4,
  /** Serpentina: metáfora visual; no pretende Eq. 7 */
  serpentine: 1.25,
};

export function backingMinWave(id) {
  if (id === "elastic") {
    return {
      id,
      status: "exact-elastic",
      formula: "Eq.6 · ω=2asin(√(κλ)/2) · K_eff=2P₀ · κ=0.2 c²",
      k: null,
      omega: null,
      vg: null,
      cDef: 1,
      cellsPerCycle: maxCellsPerCycle(),
      Keff: 1,
      P0: 0.5,
    };
  }
  const k = MIN_WAVE_K[id] ?? MIN_WAVE_K.travel;
  const exact = id !== "serpentine" && id !== "coil";
  const omega = exact ? omegaSim(k) : 3.4; // serpentina/coil: ritmo visual
  const vg = exact ? groupVelocitySim(k) : null;
  return {
    id,
    status: exact ? "exact-eq7" : "didactic-metaphor",
    formula: exact ? "ω=2|sin(k/2)|, v_g=cos(k/2) (ℓ_P=c=1)" : "metáfora visual · no Eq.7",
    k,
    omega,
    vg,
    cDef: 1,
    cellsPerCycle: maxCellsPerCycle(),
  };
}

export function backingAtom(n, ell, m = 0, scale = 0.4) {
  const ok = n <= 3 && ell < n && Math.abs(m) <= ell;
  const rMp = ok ? mostProbableRadius(n, ell) : null;
  const rSample = rMp ?? n * 1.2;
  const R = ok ? radialHydrogen(n, ell, rSample) : null;
  const psiZ = ok ? hydrogenAmplitude(n, ell, m, 0, 0, rSample / scale, scale) : null;
  return {
    status: ok ? "shell+angles-from-kernel" : "visual-shell-scaled",
    formula: "cáscara 3D ← r_mp(r²R²); e⁻ ← |Yℓm|²; estilo ondas = SpaXium",
    criterion: ok
      ? "Cáscara = r más probable. e⁻ ~|Yℓm|². No confundir con el viz 2D de centroides."
      : "n>3 extrapolado; kernel hidrogenoide hasta n=3.",
    n,
    ell,
    m,
    rMp,
    Rshell: ok ? sceneShellRadius(n, ell, 1.05) : null,
    rSample,
    R,
    psiZ,
  };
}

export function backingMacroPush(T = 1, r = 2) {
  return {
    status: "exact-eq13-14",
    formula: "P_esp, |g|=G𝒯/r² (sim G=c=1)",
    P: spacePressure(T, r, { P0: 1, G: 1, c: 1 }),
    g: newtonianGMagnitude(T, r, { G: 1 }),
    E: energyFromTension(T, 1),
  };
}

export function backingGwaves(k = 2.35, amp = 1.25, pol = 0) {
  const omega = omegaSim(k);
  const h = amp * 0.08;
  const strain = pol === 0 ? strainPlus(h) : strainCross(h);
  const mix = polarizationMix(0);
  return {
    status: "exact-eq7-sigma",
    formula: "ω(k) Eq.7 · h₊/hₓ strain · f_escalar=0",
    k,
    omega,
    vg: groupVelocitySim(k),
    dvOverC_SI100Hz: gwDispersionDvOverC(100),
    strain,
    mix,
    F4_SCALAR_BOUND,
  };
}

export function backingHorizon(T = 1e30) {
  const rh = analogHorizonRadius(T);
  const r = rh * 3;
  const P = spacePressure(T, r, { P0: 1 });
  return {
    status: "exact-eq13-16-analog",
    rh,
    P,
    alpha: lapseFromPressure(P),
    nu: localClockRate(P, 1, 1),
    g: newtonianGMagnitude(T, r),
  };
}

export function backingEntangle() {
  const S = chshS(ePhiPlusAngle);
  return {
    status: "exact-bell-chsh",
    formula: "Φ⁺ · E=cos(Δθ) · S=2√2",
    S,
    Smax: chshQuantumMax(),
    Sclass: chshClassicBound(),
  };
}

export function backingCosmos(tau = 8) {
  const c = cosmosContrast(tau, 1);
  return {
    status: "contrast-open",
    formula: "a_red≡1 vs a_FLRW∝τ^{2/3} (no predicción)",
    ...c,
  };
}

export function backingMeta() {
  return {
    kernel: META.kernel,
    status: META.status,
    cSI: lightSpeedFromLattice(),
  };
}
