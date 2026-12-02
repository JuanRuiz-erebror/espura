/**
 * Copy bilingüe (ES/EN) de la consola de simulaciones.
 * Solo texto: sin física, sin shaders. El idioma sale de <html lang>.
 * Estatus: hipotético / didáctico (ver .cursorrules).
 */

/** @returns {"es" | "en"} */
export function simsLang() {
  return document.documentElement.lang === "en" ? "en" : "es";
}

/** Devuelve `es` o `en` según el idioma activo. */
export function S(es, en) {
  return simsLang() === "en" ? en : es;
}

/** Atajo para claves de color de leyenda. */
function K(color, es, en) {
  return { color, label: S(es, en) };
}

/* ------------------------------------------------------------------ */
/* Escala de Planck                                                    */
/* ------------------------------------------------------------------ */

/** Lista de trenes de onda (Planck). Se evalúa al llamar → siempre en el idioma actual. */
export function minWaves() {
  return [
    {
      id: "travel",
      label: S("Viajero · luz", "Travelling · light"),
      hint: S("cos(kx−ωτ) · ω=ck · Eq. 8 (Ax. V–VI)", "cos(kx−ωτ) · ω=ck · Eq. 8 (Ax. V–VI)"),
      what: S(
        "Tren de onda plano que avanza a c ≡ ℓ_P/Δτ sobre la malla rígida de disfenoides (sin mover vértices).",
        "Plane wave train advancing at c ≡ ℓ_P/Δτ over the rigid disphenoid mesh (vertices never move)."
      ),
      keys: [
        K("#9ad7ff", "Cresta = tensión (+) en caras/aristas", "Crest = tension (+) on faces/edges"),
        K("#e85a9a", "Valle = distensión (−)", "Trough = distension (−)"),
        K("#7a90a0", "Malla fija · ẋᵥ = 0", "Fixed mesh · ẋᵥ = 0"),
      ],
    },
    {
      id: "radial",
      label: S("Radial", "Radial"),
      hint: S(
        "(1/r) sin(kr−ωτ) · frente esférico viajero · ω=ck",
        "(1/r) sin(kr−ωτ) · travelling spherical front · ω=ck"
      ),
      what: S(
        "Frente esférico que se propaga desde un centro: misma c, amplitud ~1/r en la red fija.",
        "Spherical front spreading from a centre: same c, amplitude ~1/r on the fixed lattice."
      ),
      keys: [
        K("#9ad7ff", "Frente saliente (tensión)", "Outgoing front (tension)"),
        K("#e85a9a", "Distensión tras el frente", "Distension behind the front"),
        K("#7a90a0", "Envolvente 1/r · ω = c k", "1/r envelope · ω = c k"),
      ],
    },
    {
      id: "coil",
      label: S("Enrollado", "Coiled"),
      hint: S(
        "Tren que se enrolla · camino a figura/nudo (Ax. I, ap. 05)",
        "Coiling train · path to figure/knot (Ax. I, §05)"
      ),
      what: S(
        "Tren de onda que se enrolla en la malla: camino didáctico hacia figura/nudo (masa) a escala atómica.",
        "Wave train coiling in the mesh: a didactic path toward a figure/knot (mass) at atomic scale."
      ),
      keys: [
        K("#c4a0ff", "Espiral / enrollado del tren", "Spiral / coiling of the train"),
        K("#e8a45a", "Concentración → idea de nudo", "Concentration → idea of a knot"),
        K("#7a90a0", "Misma red · solo cambia el régimen σᵢⱼ", "Same lattice · only the σᵢⱼ regime changes"),
      ],
    },
    {
      id: "stand",
      label: S("Estacionaria", "Standing"),
      hint: S(
        "j₀(kr)cos(ωτ) · nodos = cáscaras · puente a orbitales",
        "j₀(kr)cos(ωτ) · nodes = shells · bridge to orbitals"
      ),
      what: S(
        "Onda estacionaria con nodos en cáscaras: puente visual hacia orbitales nℓ en la escala atómica.",
        "Standing wave with nodes on shells: a visual bridge toward nℓ orbitals at atomic scale."
      ),
      keys: [
        K("#8ec4d6", "Vientres = oscilación de tensión", "Antinodes = tension oscillation"),
        K("#2a3a48", "Nodos = cáscaras quietas", "Nodes = still shells"),
        K("#e8a45a", "Puente a orbitales atómicos", "Bridge to atomic orbitals"),
      ],
    },
  ];
}

/** @param {string | { id: string }} wave */
export function minScene(wave) {
  const id = typeof wave === "string" ? wave : wave?.id;
  const w = minWaves().find((x) => x.id === id) || minWaves()[2];
  return {
    hudTitle: S("Escala de Planck · ", "Planck scale · ") + w.label,
    hudLine: w.hint,
    legend: { what: w.what, keys: w.keys },
  };
}

/* ------------------------------------------------------------------ */
/* Puentes TUEP · modos                                                */
/* ------------------------------------------------------------------ */

export function bridgeModesCopy() {
  return [
    { id: "ccap", title: S("Tope c", "c cap"), sub: S("Nada más rápido que la luz", "Nothing faster than light") },
    { id: "dilation", title: S("Dilatación τ", "τ dilation"), sub: S("Relojes que no van igual", "Clocks that disagree") },
    { id: "sigma", title: S("4 fuerzas", "4 forces"), sub: S("Una red, cuatro caras", "One lattice, four faces") },
    { id: "entangle", title: S("Entrelazo τ", "τ entanglement"), sub: S("Dos sitios, un mismo latido", "Two sites, one heartbeat") },
    { id: "dark", title: S("Materia oscura", "Dark matter"), sub: S("Empuja sin brillar", "Pushes without shining") },
    { id: "inertia", title: S("Inercia", "Inertia"), sub: S("Cuesta más mover lo «pesado»", "The «heavy» is harder to move") },
    { id: "michelson", title: S("Michelson", "Michelson"), sub: S("Misma luz, dos caminos", "Same light, two paths") },
    { id: "poldet", title: S("Ondas G", "G-waves"), sub: S("Estirón que un detector siente", "A stretch a detector feels") },
    { id: "cosmos", title: S("Universo", "Universe"), sub: S("Espacio fijo · galaxias se alejan", "Fixed space · galaxies recede") },
  ];
}

export function sigmaRegimes() {
  return [
    {
      id: "P",
      title: S("Gravedad", "Gravity"),
      sub: S("El espacio empuja", "Space pushes"),
      idea: S(
        "Izquierda: las 4 caras del disfenoides con la misma tensión (presión isótropa). Derecha: esa tensión abre un valle y el espacio empuja hacia él.",
        "Left: the 4 disphenoid faces share the same tension (isotropic pressure). Right: that tension opens a valley and space pushes into it."
      ),
      what: S(
        "No es un «tirón» a distancia: es ∇P en la red. Hipotético.",
        "Not a distant «pull»: it is ∇P on the lattice. Hypothetical."
      ),
      keys: [
        K("#e8a45a", "① Celda: caras + (ámbar)", "① Cell: faces + (amber)"),
        K("#5ec4e0", "② Red: valle de menos P", "② Lattice: lower-P valley"),
        K("#92d0de", "Flechas = empuje", "Arrows = push"),
      ],
      hud: S("Izq. caras iguales · der. flechas hacia el valle", "Left equal faces · right arrows into the valley"),
    },
    {
      id: "h",
      title: S("Ondas G", "G-waves"),
      sub: S("Estirón cruzado", "Crossed stretch"),
      idea: S(
        "Izquierda: caras +/− alternas (cuadrupolo). Derecha: la red late estirando un eje y comprimiendo el otro — sin mover vértices.",
        "Left: alternating +/− faces (quadrupole). Right: the lattice pulses stretching one axis and compressing the other — vertices fixed."
      ),
      what: S(
        "Misma idea que un detector tipo LIGO, dibujada en la malla. Hipotético.",
        "Same idea a LIGO-type detector would look for, drawn on the mesh. Hypothetical."
      ),
      keys: [
        K("#e8a45a", "① Cara estirada (+)", "① Stretched face (+)"),
        K("#5ec4e0", "① Cara comprimida (−)", "① Compressed face (−)"),
        K("#c46ad0", "② Patrón cruzado en la red", "② Crossed pattern on lattice"),
      ],
      hud: S("Izq. +/− en caras · der. estirón cruzado", "Left +/− on faces · right crossed stretch"),
    },
    {
      id: "dip",
      title: S("Electromagnetismo", "Electromagnetism"),
      sub: S("Dos polos que se llaman", "Two poles calling each other"),
      idea: S(
        "Izquierda: dos caras + y dos − (dipolo). Derecha: ese patrón aparece como dos polos en la red que oscilan juntos.",
        "Left: two faces + and two − (dipole). Right: that pattern shows up as two poles on the lattice oscillating together."
      ),
      what: S(
        "No sustituye Maxwell; es el régimen dipolar de σ (§10.2). Hipotético.",
        "It does not replace Maxwell; it is the dipolar σ regime (§10.2). Hypothetical."
      ),
      keys: [
        K("#e8a45a", "① Caras + del dipolo", "① Dipole + faces"),
        K("#5ec4e0", "① Caras − del dipolo", "① Dipole − faces"),
        K("#92d0de", "② Polos ± en la red", "② ± poles on the lattice"),
      ],
      hud: S("Izq. dipolo en caras · der. polos en la red", "Left face dipole · right lattice poles"),
    },
    {
      id: "strong",
      title: S("Fuerte", "Strong"),
      sub: S("Solo actúa muy cerca", "Acts only very close"),
      idea: S(
        "Izquierda: caras casi todas saturadas (+). Derecha: la tensión solo existe dentro de un anillo corto; fuera, la red casi no se entera.",
        "Left: faces almost all saturated (+). Right: tension only inside a short ring; outside, the lattice barely notices."
      ),
      what: S(
        "Lectura didáctica del «pegamento» nuclear (§10.2). Hipotético.",
        "Didactic reading of the nuclear «glue» (§10.2). Hypothetical."
      ),
      keys: [
        K("#e8a45a", "① Caras enclavas (+)", "① Locked faces (+)"),
        K("#ff9060", "② Anillo = corto alcance", "② Ring = short range"),
        K("#4a5a68", "② Lejos ≈ apagado", "② Far ≈ off"),
      ],
      hud: S("Izq. caras tensas · der. solo el anillo", "Left tense faces · right only the ring"),
    },
    {
      id: "weak",
      title: S("Débil", "Weak"),
      sub: S("Cambia la clase del nudo", "Changes the knot class"),
      idea: S(
        "Izquierda: patrón asimétrico e inestable en las caras. Derecha: esa reconfiguración «emite» un paquete en la red (análogo W/Z).",
        "Left: asymmetric unstable face pattern. Right: that reconfiguration «emits» a packet on the lattice (W/Z analogue)."
      ),
      what: S(
        "No es el lagrangiano electrodébil; es el régimen de σ del informe §10.2. Hipotético.",
        "Not the electroweak Lagrangian; it is the σ regime of report §10.2. Hypothetical."
      ),
      keys: [
        K("#b8d4a8", "① Caras asimétricas", "① Asymmetric faces"),
        K("#e8a45a", "② Paquete / nudo inestable", "② Packet / unstable knot"),
        K("#5ec4e0", "ámbar=+ · cian=−", "amber=+ · cyan=−"),
      ],
      hud: S("Izq. caras inestables · der. efecto en la red", "Left unstable faces · right lattice effect"),
    },
  ];
}

export function macroModesCopy() {
  return [
    { id: "bodies", title: S("2 cuerpos", "2 bodies"), sub: S("Empuje por subpresión", "Push by under-pressure") },
    { id: "well", title: S("Agujero negro", "Black hole"), sub: S("Valle extremo · luz atrapada", "Extreme valley · trapped light") },
    { id: "gwaves", title: S("Ondas gravitatorias", "Gravitational waves"), sub: S("Cuadrupolo h₊ / hₓ", "Quadrupole h₊ / hₓ") },
  ];
}

/* ------------------------------------------------------------------ */
/* UI chrome                                                           */
/* ------------------------------------------------------------------ */

export function ui() {
  return {
    optsDefault: S("Elegir modo", "Choose mode"),
    optsMin: S("Tipo de tren", "Train type"),
    optsAtom: S("Orbital", "Orbital"),
    optsMacro: S("Modo macro", "Macro mode"),
    optsGlobal: S("Visión global", "Global view"),
    optsBridges: S("Demo TUEP", "TUEP demo"),
    reset: S("Reiniciar", "Reset"),
    play: S("Play", "Play"),
    pause: S("Pausa", "Pause"),
    exportBlender: S("Export Blender", "Export Blender"),
    resume: S("Reanudar", "Resume"),
    collide: S("Colisión", "Collision"),
    back: S("Vista inicial", "Initial view"),
    legendNote: S(
      "Hipótesis TUEP · didáctico · no validado",
      "TUEP hypothesis · didactic · not validated"
    ),
    // Submenú σᵢⱼ
    sigmaKicker: S("① Celda  →  ② Red", "① Cell  →  ② Lattice"),
    sigmaHint: S(
      "Izquierda: tensiones en las 4 caras del disfenoides. Derecha: qué se ve en la red con el mismo σ. Vértices fijos.",
      "Left: tensions on the 4 disphenoid faces. Right: what the lattice shows under the same σ. Fixed vertices."
    ),
    sigmaNote: S(
      "① = celda · ② = efecto · ámbar=+ · cian=− · ẋᵥ=0 · hipotético",
      "① = cell · ② = effect · amber=+ · cyan=− · ẋᵥ=0 · hypothetical"
    ),
    // Submenú cosmos
    cosmosKicker: S("Qué estás viendo", "What you are seeing"),
    cosmosHint: S(
      "Por defecto: espacio fijo y galaxias que se alejan. Opcional: fantasma del consenso (espacio que crece) — eso no es TUEP.",
      "By default: fixed space and receding galaxies. Optional: consensus ghost (growing space) — that is not TUEP."
    ),
    cosmosOpts: [
      { id: "tuep", title: "TUEP", sub: S("red fija · recesión", "fixed lattice · recession") },
      { id: "contrast", title: S("Contraste", "Contrast"), sub: S("consenso ≠ TUEP", "consensus ≠ TUEP") },
    ],
    // Submenú detector de polarización
    polKicker: S("Forma de la onda", "Wave shape"),
    polHint: S(
      "Elige cómo estira la onda, o deja Auto. Luego mira si el «residuo» cabe en la cota.",
      "Choose how the wave stretches, or leave Auto. Then check whether the «residual» fits the bound."
    ),
    polOpts: [
      { id: "auto", title: "Auto", sub: S("cambia sola cada ~6 s", "switches by itself every ~6 s") },
      { id: "h+", title: S("Plus (h₊)", "Plus (h₊)"), sub: S("estira X, comprime Y", "stretches X, compresses Y") },
      { id: "hx", title: S("Cruz (hₓ)", "Cross (hₓ)"), sub: S("mismo efecto a 45°", "same effect at 45°") },
    ],
    // Split labels (agujero negro)
    splitMacro: S("Planck · red 2D / línea-horizonte", "Planck · 2D lattice / horizon line"),
    splitInset: S("Macro · disco espiral + vectores", "Macro · spiral disc + vectors"),
    // Falsify
    falsifyTitle: S("¿TUEP aguanta los datos?", "Does TUEP survive the data?"),
    falsifyLine: S(
      "No es validación — solo excluido / pendiente / en tensión",
      "Not a validation — only excluded / pending / under tension"
    ),
    /** Tooltip del chip de orbital. */
    orbitalChipTitle(spectro, protons, electrons) {
      return S(
        `${spectro} · núcleo enrollado ×${protons} · e⁻ abiertos ×${electrons}`,
        `${spectro} · coiled nucleus ×${protons} · open e⁻ ×${electrons}`
      );
    },
  };
}

/* ------------------------------------------------------------------ */
/* Átomo                                                               */
/* ------------------------------------------------------------------ */

export function orbitalElectronLine(protons, electrons, L, subshell) {
  return S(
    `${protons} núcleo(s) · ${electrons} e⁻ abiertos · ${L}≤${subshell}`,
    `${protons} nucleus(es) · ${electrons} open e⁻ · ${L}≤${subshell}`
  );
}

/**
 * @param {{ view: "atom" | "collide", spectro: string, type?: string }} p
 */
export function atomScene({ view, spectro, type }) {
  if (view === "collide") {
    return {
      hudTitle: S(`Átomo · colisión · ${spectro}`, `Atom · collision · ${spectro}`),
      hudLine: S(
        "El impacto desarma las figuras de ondas · salen armónicos · pausa cuando quieras",
        "The impact unravels the wave figures · harmonics come out · pause whenever you like"
      ),
      legend: {
        idea: S(
          "No choca una bolita con otra: se desarman figuras de ondas (SpaXium) y se liberan trenes de tensión.",
          "It is not one little ball hitting another: wave figures (SpaXium) come apart and tension trains are released."
        ),
        what: S(
          "Didáctico · no es un LHC. El «núcleo» enrollado y los e⁻ abiertos se dispersan en armónicos de campo.",
          "Didactic · not an LHC. The coiled «nucleus» and the open e⁻ scatter into field harmonics."
        ),
        keys: [
          K("#e8a45a", "Proyectil / impacto", "Projectile / impact"),
          K("#c46ad0", "Armónicos liberados", "Released harmonics"),
          K("#8ec4d6", "Restos de la nube (e⁻ abiertos)", "Remnants of the cloud (open e⁻)"),
        ],
        note: S(
          "Didáctico · SpaXium→TUEP · armónicos ≠ catálogo PDG · no validado",
          "Didactic · SpaXium→TUEP · harmonics ≠ PDG catalogue · not validated"
        ),
      },
    };
  }
  return {
    hudTitle: S(`Átomo · ${type}`, `Atom · ${type}`),
    hudLine: S(
      "Núcleo = ondas enrolladas · e⁻ = trenes abiertos en la cáscara (SpaXium)",
      "Nucleus = coiled waves · e⁻ = open trains on the shell (SpaXium)"
    ),
    legend: {
      idea: S(
        "Según SpaXium (fuente de intuición; formalismo TUEP): no hay partículas-bolita. Protón/núcleo y electrón son figuras de ondas en el Espacio inmóvil.",
        "According to SpaXium (a source of intuition; TUEP formalism): there are no little-ball particles. Proton/nucleus and electron are wave figures in motionless Space."
      ),
      what: S(
        `Orbital ${spectro}. ` +
          "El núcleo concentra tensión en el centro (figura enrollada) y sostiene la esfera del átomo y los niveles. " +
          "El electrón es un tren abierto que expulsa presión: por eso es ligero; el halo de más tensión a su alrededor es lo que llamamos (−). " +
          "La «carga» no está en la figura: es el estado de tensión del Espacio que la rodea. Hipotético.",
        `Orbital ${spectro}. ` +
          "The nucleus concentrates tension at the centre (coiled figure) and holds up the atom's sphere and levels. " +
          "The electron is an open train that expels pressure: that is why it is light; the higher-tension halo around it is what we call (−). " +
          "The «charge» is not in the figure: it is the tension state of the Space surrounding it. Hypothetical."
      ),
      keys: [
        K(
          "#e8a45a",
          "Núcleo / protón · ondas enrolladas (concentran 𝒯 en el centro)",
          "Nucleus / proton · coiled waves (concentrate 𝒯 at the centre)"
        ),
        K(
          "#6ec0e8",
          "Nivel nℓ · cáscara donde puede «hacerse presente» el e⁻",
          "nℓ level · shell where the e⁻ can «become present»"
        ),
        K(
          "#a8d8f0",
          "Electrón · tren abierto (expulsa presión → halo −)",
          "Electron · open train (expels pressure → halo −)"
        ),
      ],
      note: S(
        "Intuición SpaXium · formalismo TUEP · ẋᵥ=0 · no validado",
        "SpaXium intuition · TUEP formalism · ẋᵥ=0 · not validated"
      ),
    },
  };
}

/* ------------------------------------------------------------------ */
/* Macroescala                                                         */
/* ------------------------------------------------------------------ */

/** Nombre de polarización para ondas gravitatorias macro (índice 0..2). */
export function gwPolName(idx) {
  return [
    "h₊",
    "hₓ",
    S("mixto", "mixed"),
  ][idx] || "h₊";
}

/**
 * @param {{ mode: "bodies" | "well" | "gwaves", polName?: string }} p
 */
export function macroScene({ mode, polName = "h₊" }) {
  const pol = polName === "mixto" ? S("mixto", "mixed") : polName;
  if (mode === "well") {
    return {
      hudTitle: S("Agujero negro · Planck + macro", "Black hole · Planck + macro"),
      hudLine: S(
        "Izq: zoom 2D · Der: órbita/zoom 3D · α→0 en horizonte · lente RT didáctica",
        "Left: 2D zoom · Right: 3D orbit/zoom · α→0 at the horizon · didactic RT lens"
      ),
      legend: {
        what: S(
          "2D: α=1−Rₛ/r congela trenes en el horizonte (tensión/−∇P). 3D: geodésicas nulas esquemáticas → lente. Hipotético / didáctico — no RG de producción.",
          "2D: α=1−Rₛ/r freezes trains at the horizon (tension/−∇P). 3D: schematic null geodesics → lens. Hypothetical / didactic — not production GR."
        ),
        keys: [
          K("#e8b86a", "Barra = horizonte (α→0)", "Bar = horizon (α→0)"),
          K("#ffd090", "Disco RT / presión", "RT disc / pressure"),
          K("#4ec4e8", "Subpresión (−∇P)", "Under-pressure (−∇P)"),
          K("#f07830", "Arco = 2º corte del rayo", "Arc = 2nd ray crossing"),
        ],
      },
    };
  }
  if (mode === "gwaves") {
    return {
      hudTitle: S(
        `Macroescala · ondas gravitatorias · ${pol}`,
        `Macro scale · gravitational waves · ${pol}`
      ),
      hudLine: S(
        "Misma base presión/subpresión · par fuente + frentes cuadrupolares · Reiniciar cicla h₊ / hₓ / mixto",
        "Same pressure/under-pressure base · source pair + quadrupole fronts · Reset cycles h₊ / hₓ / mixed"
      ),
      legend: {
        what: S(
          `Ondas gravitatorias didácticas (${pol}): perturbaciones cuadrupolares del mismo campo de presión/subpresión entre un par fuente.`,
          `Didactic gravitational waves (${pol}): quadrupole perturbations of the same pressure/under-pressure field around a source pair.`
        ),
        keys: [
          K("#e8a45a", "h₊ · estiramiento cruzado", "h₊ · crossed stretch"),
          K("#c46ad0", "hₓ · modo cruzado", "hₓ · cross mode"),
          K("#8ec4d6", "Frentes que salen del par", "Fronts leaving the pair"),
        ],
        note: S(
          "Hipotético · Reiniciar cicla polarización · no validado",
          "Hypothetical · Reset cycles polarisation · not validated"
        ),
      },
    };
  }
  return {
    hudTitle: S("Macroescala · 2 cuerpos", "Macro scale · 2 bodies"),
    hudLine: S(
      "Ámbar = presión · cian = subpresión · flechas = empuje (−∇P) · se juntan solos",
      "Amber = pressure · cyan = under-pressure · arrows = push (−∇P) · they come together on their own"
    ),
    legend: {
      what: S(
        "Gravedad como empuje por gradiente de presión en el espacio: dos cuerpos se acercan solos por (−∇P), sin fuerza a distancia.",
        "Gravity as a push from a pressure gradient in space: two bodies approach each other by (−∇P), with no force at a distance."
      ),
      keys: [
        K("#e8a45a", "Ámbar = presión", "Amber = pressure"),
        K("#5ec4e0", "Cian = subpresión", "Cyan = under-pressure"),
        K("#c9b08a", "Flechas = empuje (−∇P)", "Arrows = push (−∇P)"),
      ],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Puentes TUEP · escenas                                              */
/* ------------------------------------------------------------------ */

/**
 * @param {{ mode: string, regime?: string, contrast?: boolean }} p
 * @returns {{ hudTitle: string, hudLine: string, legend: object }}
 */
export function bridgeScene({ mode, regime = "P", contrast = false }) {
  switch (mode) {
    case "ccap":
      return {
        hudTitle: S("Tope de la luz", "The light cap"),
        hudLine: S(
          "El destello ámbar avanza al máximo permitido · el rosa intenta ir más rápido y se corta",
          "The amber flash advances at the maximum allowed · the pink one tries to go faster and gets cut"
        ),
        legend: {
          idea: S(
            "Nada puede ir más rápido que la luz: en esta idea, la luz es un «tren» que como mucho salta una casilla por tick del reloj del universo.",
            "Nothing can go faster than light: in this idea, light is a «train» that at most jumps one cell per tick of the universe's clock."
          ),
          what: S(
            "Si alguien intenta ir al doble de velocidad (rosa), la red lo recorta al frente legal (ámbar). Hipotético · didáctico.",
            "If something tries to go at double speed (pink), the lattice clips it to the legal front (amber). Hypothetical · didactic."
          ),
          keys: [
            K("#ffe0a0", "Tren a velocidad de la luz (c)", "Train at the speed of light (c)"),
            K("#e85a9a", "Intento más rápido (se corta)", "Faster attempt (gets clipped)"),
            K("#e8a45a", "Casilla que está «vibrando» ahora", "Cell that is «vibrating» now"),
            K("#3a6a80", "Casillas ya recorridas", "Cells already traversed"),
          ],
        },
      };
    case "dilation":
      return {
        hudTitle: S("Relojes que no van igual", "Clocks that disagree"),
        hudLine: S(
          "Mismo «ahora» para los dos · el del valle completa menos vueltas",
          "Same «now» for both · the one in the valley completes fewer turns"
        ),
        legend: {
          idea: S(
            "No se estira el tiempo como un chicle: el universo comparte el mismo «ahora», pero cerca de mucha masa el ritmo local va más despacio.",
            "Time does not stretch like gum: the universe shares the same «now», but near a lot of mass the local rhythm runs slower."
          ),
          what: S(
            "Cuenta los ciclos: el reloj del valle (cian) late menos veces que el de la llanura (ámbar). Hipotético.",
            "Count the cycles: the valley clock (cyan) ticks fewer times than the plain clock (amber). Hypothetical."
          ),
          keys: [
            K("#ffe8b0", "Mismo «ahora» global para ambos", "Same global «now» for both"),
            K("#e8a45a", "Reloj en zona normal (más vueltas)", "Clock in normal zone (more turns)"),
            K("#5ec4e0", "Reloj en el valle (menos vueltas)", "Clock in the valley (fewer turns)"),
          ],
        },
      };
    case "sigma": {
      const reg = sigmaRegimes().find((r) => r.id === regime) || sigmaRegimes()[0];
      return {
        hudTitle: S(`Cuatro fuerzas · ${reg.title}`, `Four forces · ${reg.title}`),
        hudLine: reg.hud,
        legend: {
          idea: reg.idea,
          what: reg.what,
          keys: reg.keys,
          note: ui().sigmaNote,
        },
      };
    }
    case "entangle":
      return {
        hudTitle: S("Entrelazamiento sin cable", "Entanglement without a wire"),
        hudLine: S(
          "Los dos nudos giran a la vez · el flash es un latido compartido, no un mensaje",
          "Both knots spin at once · the flash is a shared heartbeat, not a message"
        ),
        legend: {
          idea: S(
            "Dos sitios lejanos pueden compartir un mismo «modo» del universo: cambian juntos sin mandarse una señal por el espacio.",
            "Two distant sites can share the same «mode» of the universe: they change together without sending a signal through space."
          ),
          what: S(
            "El tubo dorado no es un cable: es esa sincronía. No hay mensaje más rápido que la luz. Hipotético (tema del criterio F6).",
            "The golden tube is not a wire: it is that synchrony. There is no message faster than light. Hypothetical (topic of criterion F6)."
          ),
          keys: [
            K("#ffe8b0", "Latido compartido (flash)", "Shared heartbeat (flash)"),
            K("#e8a45a", "Nudo A", "Knot A"),
            K("#5ec4e0", "Nudo B", "Knot B"),
          ],
          note: S(
            "Didáctico · no es un experimento Bell de laboratorio",
            "Didactic · not a laboratory Bell experiment"
          ),
        },
      };
    case "dark":
      return {
        hudTitle: S("Materia que empuja sin brillar", "Matter that pushes without shining"),
        hudLine: S(
          "El centro emite luz · el halo solo curva el espacio, sin fotones",
          "The centre emits light · the halo only curves space, with no photons"
        ),
        legend: {
          idea: S(
            "Puede haber «masa» que dobla el espacio (y mueve las estrellas) sin emitir luz: por eso la llamamos oscura.",
            "There can be «mass» that bends space (and moves stars) without emitting light: that is why we call it dark."
          ),
          what: S(
            "Aquí el centro ámbar brilla; el anillo exterior empuja por presión pero no lanza destellos. Lectura hipotética de la materia oscura.",
            "Here the amber centre shines; the outer ring pushes through pressure but emits no flashes. A hypothetical reading of dark matter."
          ),
          keys: [
            K("#e8a45a", "Centro que sí emite luz", "Centre that does emit light"),
            K("#ffe8b0", "Destellos / fotones", "Flashes / photons"),
            K("#3a6a80", "Halo oscuro (sin luz)", "Dark halo (no light)"),
            K("#7ec8e0", "Empuje del espacio", "Push from space"),
            K("#f0f6ff", "Trazadores en órbita", "Tracers in orbit"),
          ],
        },
      };
    case "inertia":
      return {
        hudTitle: S("Por qué cuesta acelerar", "Why acceleration is hard"),
        hudLine: S(
          "Cuanta más tensión acumula el tren, más le cuesta ganar velocidad · al frenar se derrama a los vecinos",
          "The more tension the train accumulates, the harder it is to speed up · when braking it spills to the neighbours"
        ),
        legend: {
          idea: S(
            "La «masa» no es una bolita mágica: es tensión acumulada. Cuanta más lleva el tren, más le cuesta acelerar — y su energía es esa tensión por c².",
            "«Mass» is not a magic little ball: it is accumulated tension. The more the train carries, the harder it is to accelerate — and its energy is that tension times c²."
          ),
          what: S(
            "Al frenar, la tensión no desaparece: se reparte por las casillas de al lado (violeta). Puente masa–energía sin partículas puntuales. Hipotético.",
            "When braking, the tension does not vanish: it spreads to the neighbouring cells (violet). Mass–energy bridge without point particles. Hypothetical."
          ),
          keys: [
            K("#e8a45a", "Tren / nudo (tensión concentrada)", "Train / knot (concentrated tension)"),
            K("#7ec8e0", "Empujón para acelerar", "Push to accelerate"),
            K("#e85a9a", "Freno", "Brake"),
            K("#c46ad0", "Tensión que se reparte al frenar", "Tension spreading when braking"),
          ],
        },
      };
    case "michelson":
      return {
        hudTitle: S("Dos caminos, mismo tiempo", "Two paths, same time"),
        hudLine: S(
          "Brazo horizontal y vertical · en esta red tardan lo mismo en ir y volver",
          "Horizontal and vertical arm · in this lattice they take the same time to go and return"
        ),
        legend: {
          idea: S(
            "Si mandas luz por dos caminos en cruz y vuelven a la vez, la red no se comporta como el viejo «éter» que arrastraba el viento.",
            "If you send light along two crossed paths and it returns at the same time, the lattice does not behave like the old «ether» dragged by the wind."
          ),
          what: S(
            "Ámbar y cian hacen el mismo viaje de ida y vuelta. El fantasma rosa es lo que predeciría un éter clásico (tiempos distintos). TUEP no es ese éter. Hipotético.",
            "Amber and cyan make the same round trip. The pink ghost is what a classical ether would predict (different times). TUEP is not that ether. Hypothetical."
          ),
          keys: [
            K("#e8a45a", "Camino horizontal", "Horizontal path"),
            K("#5ec4e0", "Camino vertical", "Vertical path"),
            K("#e85a9a", "Predicción del éter antiguo (≠)", "Old-ether prediction (≠)"),
            K("#b8d4a8", "Misma duración → franja estable", "Same duration → stable fringe"),
          ],
          note: S(
            "Didáctico · no es el experimento histórico recalculado al milímetro",
            "Didactic · not the historical experiment recomputed to the millimetre"
          ),
        },
      };
    case "cascade":
      return {
        hudTitle: S("Powers of Ten · zoom continuo", "Powers of Ten · continuous zoom"),
        hudLine: S(
          "Universo → filamento → galaxia → … → átomo (misma sim) → Planck",
          "Universe → filament → galaxy → … → atom (same sim) → Planck"
        ),
        legend: {
          idea: S(
            "Un solo modelo 3D continuo (origen flotante): del universo observable hasta la red Planck. En Tierra–Luna, el mapa cian/ámbar es el mismo espacio tensionado que en Macro · 2 cuerpos (Eq. 13–14). Hipotético.",
            "One continuous 3D model (floating origin): from the observable universe down to the Planck lattice. At Earth–Moon, the cyan/amber map is the same tensioned space as Macro · 2 bodies (Eq. 13–14). Hypothetical."
          ),
          what: S(
            "Barra o arrastre = zoom · Play/Pausa · espacio tensionado solo en Tierra–Luna (como la sim de gravedad de 2 cuerpos). Cosmo comprimido en el dibujo. No calibrado satelitalmente.",
            "Bar or drag = zoom · Play/Pause · tensioned space only at Earth–Moon (same as the 2-body gravity sim). Cosmo compressed in the drawing. Not satellite-calibrated."
          ),
          keys: [
            K("#d8dde6", "Universo / filamento / galaxia", "Universe / filament / galaxy"),
            K("#5ec4e0", "Tierra–Luna · P/P_esp (2 cuerpos)", "Earth–Moon · P/P_esp (2 bodies)"),
            K("#3d8b5f", "Bosque / hoja", "Forest / leaf"),
            K("#9ad7ff", "Átomo → Planck", "Atom → Planck"),
          ],
        },
      };
    case "poldet":
      return {
        hudTitle: S("Onda de gravedad + detector", "Gravity wave + detector"),
        hudLine: S(
          "La L estira y comprime · abajo comparas el residuo con una cota (idea tipo F2)",
          "The L stretches and compresses · below you compare the residual with a bound (F2-style idea)"
        ),
        legend: {
          idea: S(
            "Una onda de gravedad estira el espacio; un detector en forma de L nota que un brazo se alarga y el otro se acorta.",
            "A gravity wave stretches space; an L-shaped detector notices that one arm lengthens and the other shortens."
          ),
          what: S(
            "El número |ΔL/L| es ese estirón. El «residuo» es lo que queda tras restar la forma esperada; si cabe en la cota, la demo lo marca en verde. Puente visual a contrastes tipo F2 — no es LIGO. Hipotético.",
            "The number |ΔL/L| is that stretch. The «residual» is what remains after subtracting the expected shape; if it fits within the bound, the demo marks it green. A visual bridge to F2-type contrasts — not LIGO. Hypothetical."
          ),
          keys: [
            K("#e8a45a", "Modo plus · estira en cruz", "Plus mode · crossed stretch"),
            K("#c46ad0", "Modo cruz · girado 45°", "Cross mode · rotated 45°"),
            K("#c9b08a", "Detector en L", "L-shaped detector"),
            K("#b8d4a8", "Dentro de la cota", "Within the bound"),
          ],
          note: S(
            "Didáctico · la cota es ficticia · hipotético",
            "Didactic · the bound is fictitious · hypothetical"
          ),
        },
      };
    case "cosmos":
    default:
      return {
        hudTitle: S("Universo · espacio estacionario", "Universe · stationary space"),
        hudLine: contrast
          ? S(
              "Malla real fija · el fantasma rosa es el «espacio que crece» del consenso (≠ TUEP)",
              "Real mesh fixed · the pink ghost is the consensus «growing space» (≠ TUEP)"
            )
          : S(
              "La red no se mueve · las galaxias se alejan por ella · por eso la luz llega más roja",
              "The lattice does not move · galaxies recede through it · that is why the light arrives redder"
            ),
        legend: {
          idea: S(
            "En TUEP el espacio está cuantizado y es inmóvil. El corrimiento al rojo no viene de estirar el espacio, sino de que las galaxias se alejan unas de otras dentro de esa red.",
            "In TUEP space is quantized and motionless. The redshift does not come from stretching space, but from galaxies receding from one another inside that lattice."
          ),
          what: contrast
            ? S(
                "El tablero gris sigue fijo; el fantasma rosa imita la expansión del consenso para contrastar. Hipotético · cosmología aún abierta en el informe.",
                "The grey board stays fixed; the pink ghost imitates the consensus expansion for contrast. Hypothetical · cosmology still open in the report."
              )
            : S(
                "Las flechas cian son velocidad de alejamiento (v∝d). El destello se enrojece al venir de una fuente que se aleja. a≡1 · ẋᵥ=0. Hipotético.",
                "The cyan arrows are recession velocity (v∝d). The flash reddens as it comes from a receding source. a≡1 · ẋᵥ=0. Hypothetical."
              ),
          keys: [
            K("#7ec8e0", "Tú (observador)", "You (observer)"),
            K("#2a4050", "Red cuantizada fija (no se estira)", "Fixed quantized lattice (does not stretch)"),
            K("#e8a45a", "Galaxia que se aleja en la red", "Galaxy receding in the lattice"),
            K("#9ad7ff", "Flecha = dirección del alejamiento", "Arrow = direction of recession"),
            K(
              "#e85a9a",
              contrast ? "Fantasma consenso (≠ TUEP)" : "Luz enrojecida por recesión",
              contrast ? "Consensus ghost (≠ TUEP)" : "Light reddened by recession"
            ),
          ],
          note: S(
            "Didáctico · hipotético · no es cosmología cerrada del informe",
            "Didactic · hypothetical · not closed cosmology of the report"
          ),
        },
      };
  }
}

/* ------------------------------------------------------------------ */
/* Ecuaciones en vivo (solo prosa / palabras cortas)                   */
/* ------------------------------------------------------------------ */

export function liveEqLabels() {
  return {
    // genéricas
    mode: S("modo", "mode"),
    pause: S("pausa", "pause"),
    hypothetical: S("hipotético", "hypothetical"),
    // átomo
    nucleus: S("núcleo", "nucleus"),
    nucleusNote: S("figura enrollada (concentra 𝒯)", "coiled figure (concentrates 𝒯)"),
    electron: "e⁻",
    electronNote: S("trenes abiertos (expulsan presión)", "open trains (expel pressure)"),
    chargeNote: S(
      "«carga» = tensión del Espacio alrededor · no bolitas",
      "«charge» = tension of the Space around it · no little balls"
    ),
    srcNote: S("SpaXium → TUEP · ẋᵥ=0", "SpaXium → TUEP · ẋᵥ=0"),
    // agujero negro
    wellParabola: S("2D: parábola", "2D: parabola"),
    wellBrakes: S("frena ascenso", "slows the ascent"),
    wellApex: S("ápice bajo horizonte · no cruzan la barra", "apex below horizon · they do not cross the bar"),
    wellElev: S("elev", "elev"),
    // gwaves / macro
    gwSame: S("misma base P / −P → cuadrupolo", "same P / −P base → quadrupole"),
    bodiesPush: S("empuje por subpresión", "push by under-pressure"),
    // ccap
    front: S("frente", "front"),
    cell: S("celda", "cell"),
    vLegal: S("v_legal", "v_legal"),
    attempt: S("intento", "attempt"),
    clipped: S("recortado", "clipped"),
    // dilation
    pFlat: S("P_plano", "P_flat"),
    pWell: S("P_valle", "P_well"),
    nuFlat: S("ν_plano", "ν_flat"),
    nuWell: S("ν_valle", "ν_well"),
    cycles: S("ciclos", "cycles"),
    // sigma
    regime: S("régimen", "regime"),
    strong: S("fuerte", "strong"),
    weak: S("débil", "weak"),
    faces: S("caras", "faces"),
    forceRow: S("fuerza", "force"),
    sigmaNote: S("ámbar=+ · cian=− · ẋᵥ=0 · Eq.12", "amber=+ · cyan=− · ẋᵥ=0 · Eq.12"),
    // entangle
    oneMode: S("un modo", "one mode"),
    vSignal: S("v_señal", "v_signal"),
    sClassic: S("S_clásico", "S_classical"),
    toy: "(toy)",
    sharedFlips: S("flips compartidos", "shared flips"),
    // dark
    vBaryOnly: S("v_solo_b", "v_b_only"),
    haloNote: S("halo sin trenes ópticos", "halo without optical trains"),
    // inertia
    inertiaNote: S("inercia = tensión acumulada", "inertia = accumulated tension"),
    phase: S("fase", "phase"),
    redistrib: S("redistribución vecinos", "neighbour redistribution"),
    noPoint: S("sin partícula puntual", "no point particle"),
    inertiaPhases: {
      accel: S("acelera", "accelerate"),
      coast: S("costa", "coast"),
      brake: S("frena", "brake"),
      redistrib: S("redistribuye", "redistribute"),
    },
    // michelson
    arm: S("brazo", "arm"),
    cells: S("celdas", "cells"),
    nullWord: S("nulo", "null"),
    ether: S("Δτ_éter", "Δτ_ether"),
    roundTrip: S("ida-vuelta · no éter de arrastre", "round trip · no drag ether"),
    rigidMesh: S("malla rígida", "rigid mesh"),
    // cascade
    sameNet: S("escalera log₁₀ · misma ontología", "log₁₀ ladder · same ontology"),
    layer: S("capa", "layer"),
    atomWord: S("átomo", "atom"),
    bodyWord: S("cuerpo", "body"),
    pressureWord: S("presión", "pressure"),
    dist: S("distancia", "distance"),
    zoomCycle: S("ciclo", "cycle"),
    continuity: S("Powers of Ten · zoom continuo · hipotético", "Powers of Ten · continuous zoom · hypothetical"),
    cascadeScales: {
      universe: S("universo", "universe"),
      cluster: S("filamento", "filament"),
      galaxy: S("galaxia", "galaxy"),
      solar: S("sistema solar", "solar system"),
      planet: S("Tierra+Luna", "Earth+Moon"),
      forest: S("bosque", "forest"),
      tree: S("árbol", "tree"),
      leaf: S("hoja", "leaf"),
      cell: S("célula", "cell"),
      chromatin: S("núcleo · cromatina", "nucleus · chromatin"),
      dna: "ADN",
      molecule: S("molécula", "molecule"),
      atom: S("átomo", "atom"),
      waves: S("ondas", "waves"),
      nucleus: S("núcleo atómico", "atomic nucleus"),
      planck: "Planck",
      continuum: S("continuo→red", "continuum→lattice"),
      body: S("cuerpo", "body"),
      pressure: S("valle P", "P valley"),
      macro: "macro",
    },
    // poldet
    residual: S("residuo", "residual"),
    bound: S("cota", "bound"),
    withinBound: S("dentro de cota", "within bound"),
    outBound: S("fuera de cota", "outside bound"),
    bridgeF2: S("puente F2", "F2 bridge"),
    notLigo: S("didáctico ≠ LIGO", "didactic ≠ LIGO"),
    // cosmos
    space: S("espacio", "space"),
    quantized: S("cuantizado e inmóvil", "quantized and motionless"),
    galaxiesRecede: S("galaxias se alejan en la red", "galaxies recede through the lattice"),
    mesh: S("malla", "mesh"),
    moving: S("en movimiento", "moving"),
    noStretch: S("no se estira", "does not stretch"),
    contrastVisible: S("contraste consenso visible", "consensus contrast visible"),
    tuepReading: S("lectura TUEP", "TUEP reading"),
  };
}
