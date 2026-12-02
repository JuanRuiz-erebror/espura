/**
 * Tensor σ_ij — regímenes (informe): presión P + h₊ + hₓ + modos dipolares.
 * Hipótesis formalizada — no validación empírica.
 */

/** Cota didáctica F4: fracción escalar ≲ 0.15 (orden de magnitud) */
export const F4_SCALAR_BOUND = 0.15;

/**
 * Mezcla polarización: fracción escalar vs tensor (h₊,hₓ).
 * @param {number} scalarFrac ∈ [0,1]
 */
export function polarizationMix(scalarFrac) {
  const s = Math.min(1, Math.max(0, scalarFrac));
  return { tensor: 1 - s, scalar: s, ok: s <= F4_SCALAR_BOUND };
}

/**
 * Strain lineal h₊ en el plano xy:
 *   δx = +½ h A , δy = −½ h A  (brazo X estira, Y comprime)
 */
export function strainPlus(h, amp = 1) {
  return { dx: 0.5 * h * amp, dy: -0.5 * h * amp };
}

/**
 * Strain hₓ (ejes a 45°): δu = +½ h A, δv = −½ h A en u=(x+y)/√2, v=(x−y)/√2
 * En coordenadas xy: δx = ½ h A, δy = ½ h A (toy alineado a la consola).
 */
export function strainCross(h, amp = 1) {
  const d = 0.5 * h * amp;
  return { dx: d, dy: d };
}

/**
 * Residuo tras restar plantilla tensorial (demo Michelson / pol-detect).
 * Con solo h₊ o hₓ puro y plantilla correcta ⇒ ≈ 0.
 */
export function residualAfterTemplate(observed, template) {
  return {
    dx: observed.dx - template.dx,
    dy: observed.dy - template.dy,
  };
}

/**
 * Descomposición didáctica de σ en traza (P) + sin traza (ondas G).
 * @returns {{ P: number, hPlus: number, hCross: number }}
 */
export function decomposeSigma({ P = 0, hPlus = 0, hCross = 0 } = {}) {
  return { P, hPlus, hCross };
}

/**
 * Matriz Eq. 12 (plano xy; z ≈ presión hidrostática).
 * σ = [[P+h₊, hₓ, 0], [hₓ, P−h₊, 0], [0, 0, P]]
 */
export function sigmaMatrix({ P = 0, hPlus = 0, hCross = 0 } = {}) {
  return [
    [P + hPlus, hCross, 0],
    [hCross, P - hPlus, 0],
    [0, 0, P],
  ];
}

/**
 * Tabla de unificación (informe §10.2) — cuatro fuerzas = regímenes de σ.
 * Estatus: hipótesis formalizada.
 */
export const FOUR_FORCES = [
  {
    id: "strong",
    force: "Nuclear fuerte",
    regime: "Enclavamiento topológico no lineal",
    mechanism: "Nudo B≥1 entre celdas; máxima rigidez de fase",
    reach: "~10⁻¹⁵ m",
    sigmaKeys: ["strong"],
  },
  {
    id: "dip",
    force: "Electromagnetismo",
    regime: "Modo dipolar transversal (espín 1)",
    mechanism: "Trenes hertzianos de tensión/distensión a c",
    reach: "largo; 1/r²",
    sigmaKeys: ["dip"],
  },
  {
    id: "weak",
    force: "Nuclear débil",
    regime: "Reconfiguración topológica / clase de nudo",
    mechanism: "Desenredo parcial → emisión de paquetes (análogo W/Z)",
    reach: "subnuclear",
    sigmaKeys: ["weak"],
  },
  {
    id: "P",
    force: "Gravedad",
    regime: "∇P (subpresión) + (h₊,hₓ) espín 2",
    mechanism: "Déficit de presión basal alrededor de 𝒯; ondas G",
    reach: "universal",
    sigmaKeys: ["P", "h"],
  },
];

/**
 * Esfuerzos relativos en las 4 caras de un disfenoides (diagrama).
 * No mueve vértices: solo patrón (+)/(−) por cara según régimen.
 * Caras FACES order: [012],[013],[023],[123]
 */
export function faceStressPattern(regime, amp = 1) {
  const a = Math.max(0, Math.min(1, Math.abs(amp)));
  if (regime === "P") {
    // Isotrópico: todas las caras mismo signo (compresión/distensión global)
    const s = amp >= 0 ? a : -a;
    return [s, s, s, s];
  }
  if (regime === "h") {
    // Cuadrupolar: caras opuestas en pares +/− (h₊ toy)
    return [a, -a, a, -a];
  }
  if (regime === "dip") {
    // Dipolar: un eje de caras +/−
    return [a, a, -a, -a];
  }
  if (regime === "strong") {
    // Enclavamiento: caras interiores saturadas +, exterior residual −
    return [a, a * 0.85, a * 0.7, -0.2 * a];
  }
  if (regime === "weak") {
    // Reconfiguración: patrón inestable asimétrico
    return [a * 0.4, -a * 0.9, a * 0.6, -a * 0.3];
  }
  return [0, 0, 0, 0];
}
