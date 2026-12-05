/**
 * Mapa de fidelidad (UI): EXACTO / PARCIAL / METÁFORA.
 * drives3d queda para el programador en docs; la UI solo muestra formula + limit.
 * Hipótesis formalizada — no validación empírica.
 */

/** @typedef {"exact" | "partial" | "metaphor"} FidelityLevel */

/**
 * @type {Record<string, {
 *   level: FidelityLevel,
 *   title: string,
 *   drives3d: string,
 *   formula: string,
 *   limit?: string,
 * }>}
 */
export const FIDELITY = {
  "min:travel": {
    level: "exact",
    title: "Onda plana",
    drives3d: "ψ leapfrog cara–cara · tren ω(κ,λ)",
    formula: "Eq.6 · injectWaveTrain · K_eff=2P₀",
    limit: "Cascada σ cara–cara en disfenoides (demo numérica). No laboratorio.",
  },
  "min:radial": {
    level: "exact",
    title: "Onda radial",
    drives3d: "ψ leapfrog · impulso gaussiano",
    formula: "Eq.6 · injectGaussian · vecinos cara–cara",
    limit: "Pulso radial en la malla elástica; propagación por acoplamiento de celdas.",
  },
  "min:stand": {
    level: "exact",
    title: "Onda estacionaria",
    drives3d: "ψ leapfrog · cos(kx)cos(ωτ)",
    formula: "Eq.6 · injectStandingWave",
    limit: "Modo estacionario en la red rígida; CI compatibles con el leapfrog.",
  },
  "min:serpentine": {
    level: "metaphor",
    title: "Serpentina",
    drives3d: "ritmo visual fijo",
    formula: "—",
    limit: "Metáfora didáctica; no tomes el ritmo como predicción.",
  },
  "min:elastic": {
    level: "exact",
    title: "Red elástica",
    drives3d: "ψ leapfrog · tren ω(κ,λ)",
    formula: "Eq.6 · ω=2asin(√(κλ)/2) · K_eff=2P₀",
    limit: "ψ/ω/K_eff desde el kernel (demo numérica). Caras = lectura isótropa; no laboratorio.",
  },
  "min:coil": {
    level: "metaphor",
    title: "Enrollado",
    drives3d: "ritmo visual",
    formula: "—",
    limit: "Metáfora hacia nudo/masa; no es el solver elástico.",
  },
  "atom:default": {
    level: "partial",
    title: "Átomo",
    drives3d: "r_mp, |Yℓm|², ψ muestreada",
    formula: "Rₙℓ, Yℓm, r²R² (n≤3)",
    limit: "Radios, ángulos y muestras ψ en varios puntos sí; nube/trenes = lectura visual, no σ cara a cara.",
  },
  "macro:push": {
    level: "partial",
    title: "Empuje / 2 cuerpos",
    drives3d: "P_esp, |g|",
    formula: "Eq. 13–14",
    limit: "P y |g| según las fórmulas; el acercamiento es una animación didáctica.",
  },
  "macro:well": {
    level: "partial",
    title: "Agujero (AH)",
    drives3d: "Hipótesis TUEP del interior · 3D lente esquemática",
    formula: "P_esp, α, n · ψ± en red (conjetura más allá del horizonte)",
    limit:
      "La ciencia oficial no observa el interior del horizonte. Esta vista es SUPOSICIÓN con lógica TUEP (gravedad/ondas), no hecho empírico. 3D = PARCIAL.",
  },
  "macro:gwaves": {
    level: "partial",
    title: "Ondas G",
    drives3d: "Eq. 7 + h₊/hₓ",
    formula: "Eq. 7 + σ (h₊, hₓ)",
    limit: "ω y polarizaciones según la fórmula; el campo dibujado es esquemático.",
  },
  "bridges:ccap": {
    level: "exact",
    title: "Tope c",
    drives3d: "c ≡ ℓ_P/Δτ",
    formula: "c≡ℓ_P/Δτ · E=𝒯c²",
  },
  "bridges:dilation": {
    level: "exact",
    title: "Dilatación",
    drives3d: "P_esp, ν_loc",
    formula: "Eq. 13 · Eq. 16",
  },
  "bridges:inertia": {
    level: "exact",
    title: "Inercia",
    drives3d: "E=𝒯c²",
    formula: "E=𝒯·c²",
  },
  "bridges:sigma": {
    level: "partial",
    title: "Tensor σ · 4 fuerzas",
    drives3d: "Eq. 12 + faceStress",
    formula: "σᵢⱼ = Pδᵢⱼ + h₊ + hₓ + dip + … · §10.2",
    limit: "Diagrama de esfuerzos del informe: regímenes → fuerzas. No sustituye Maxwell ni QCD.",
  },
  "bridges:elastic": {
    level: "exact",
    title: "Mecánica de red",
    drives3d: "ψ leapfrog · tren ω(κ,λ)",
    formula: "Eq.6 · ω=2asin(√(κλ)/2) · K_eff=2P₀",
    limit: "Misma sim que Planck·Red elástica. Escala cerca→amplia: tensiones→tren; no laboratorio.",
  },
  "bridges:maxwell": {
    level: "partial",
    title: "Maxwell de red · h₊",
    drives3d: "E,F leapfrog 1D · h₊",
    formula: "Faraday–Ampère DEC · ω≈c_eff|k| · P4 Coulomb 3D (kernel)",
    limit:
      "Laboratorio cúbico/cadena; no panal Kuhn. No sustituye Maxwell continuo ni U(1). Sello PARCIAL.",
  },
  "bridges:entangle": {
    level: "partial",
    title: "Entrelazo",
    drives3d: "CHSH",
    formula: "Φ⁺ · E=cosΔθ · CHSH",
    limit: "S de Bell exacto; la geometría de nudos es metáfora del modo compartido.",
  },
  "bridges:dark": {
    level: "partial",
    title: "Materia oscura",
    drives3d: "Eq. 13 + halo",
    formula: "Eq. 13 + dipole (no canónico)",
    limit: "El halo no es predicción cerrada del informe.",
  },
  "bridges:michelson": {
    level: "partial",
    title: "Michelson",
    drives3d: "c isótropo",
    formula: "c isótropo / F1",
    limit: "Demo de principio; no es un interferómetro calibrado.",
  },
  "global": {
    level: "partial",
    title: "Visión global · Cascada",
    drives3d: "origen flotante · un modelo anidado · L_view log",
    formula: "Eq.13–14 Tierra–Luna (como Macro·2 cuerpos) · L_view",
    limit:
      "Espacio tensionado solo en Tierra–Luna (mapa P/P_esp). Cosmo sin halo de tensión; geometría comprimida didáctica; no mapa calibrado.",
  },
  "bridges:cascade": {
    level: "partial",
    title: "Cascada (legado)",
    drives3d: "origen flotante · un modelo anidado · L_view log",
    formula: "metersPerUnit / L_view · anclas km…a₀…ℓ_P",
    limit: "Movida a la escala Visión global (#4).",
  },
  "bridges:pol": {
    level: "exact",
    title: "Detector h₊/hₓ",
    drives3d: "strain h₊/hₓ",
    formula: "strain h₊, hₓ",
  },
  "bridges:cosmos": {
    level: "partial",
    title: "Universo",
    drives3d: "a≡1 vs FLRW",
    formula: "a≡1 vs a∝τ^{2/3}",
    limit: "Contraste con el consenso; no predicción cosmológica cerrada.",
  },
  "falsify": {
    level: "exact",
    title: "F1–F6",
    drives3d: "P1–P6c",
    formula: "P1–P6c",
  },
};

export function fidelityKey(state) {
  if (state.scale === "min") return `min:${state.minWave || "travel"}`;
  if (state.scale === "atom") return "atom:default";
  if (state.scale === "macro") {
    if (state.macroMode === "well") return "macro:well";
    if (state.macroMode === "gwaves") return "macro:gwaves";
    return "macro:push";
  }
  if (state.scale === "global") return "global";
  if (state.scale === "bridges") return `bridges:${state.bridgeMode || "ccap"}`;
  if (state.scale === "falsify") return "falsify";
  return "min:travel";
}

export function fidelityFor(state) {
  const key = fidelityKey(state);
  return { key, ...(FIDELITY[key] || FIDELITY["min:travel"]) };
}

export function levelLabel(level, lang = "es") {
  if (lang === "en") {
    if (level === "exact") return "EXACT";
    if (level === "partial") return "PARTIAL";
    return "METAPHOR";
  }
  if (level === "exact") return "EXACTO";
  if (level === "partial") return "PARCIAL";
  return "METÁFORA";
}

export function canBeExact(entry) {
  return entry.level === "exact";
}
