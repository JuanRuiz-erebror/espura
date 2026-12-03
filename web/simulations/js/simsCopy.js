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

/** Lista de modos Planck. Se evalúa al llamar → siempre en el idioma actual. */
export function minWaves() {
  return [
    {
      id: "travel",
      label: S("Viajero", "Travelling"),
      hint: S("Una onda recta avanza a la velocidad de la luz", "A straight wave advances at light speed"),
      what: S(
        "Onda plana sobre la red fija: las piezas no se mueven; solo cambia la tensión.",
        "Plane wave on a fixed lattice: pieces stay put; only tension changes."
      ),
      keys: [
        K("#9ad7ff", "Cresta = más tensión (+)", "Crest = more tension (+)"),
        K("#e85a9a", "Valle = menos tensión (−)", "Trough = less tension (−)"),
        K("#7a90a0", "Red fija (no se deforma)", "Fixed lattice (no deformation)"),
      ],
    },
    {
      id: "radial",
      label: S("Radial", "Radial"),
      hint: S("Una onda sale del centro en todas direcciones", "A wave spreads from the centre in all directions"),
      what: S(
        "Frente esférico: se aleja del centro y se debilita al crecer.",
        "Spherical front: leaves the centre and weakens as it grows."
      ),
      keys: [
        K("#9ad7ff", "Frente que sale", "Outgoing front"),
        K("#e85a9a", "Zona ya pasada", "Region already passed"),
        K("#7a90a0", "Más lejos → más débil", "Farther → weaker"),
      ],
    },
    {
      id: "coil",
      label: S("Enrollado", "Coiled"),
      hint: S("La onda se enrolla (idea de masa)", "The wave coils up (idea of mass)"),
      what: S(
        "Metáfora: la onda se concentra como hacia un nudo (camino a la materia).",
        "Metaphor: the wave concentrates toward a knot (path to matter)."
      ),
      keys: [
        K("#c4a0ff", "Espiral de la onda", "Wave spiral"),
        K("#e8a45a", "Concentración (nudo)", "Concentration (knot)"),
        K("#7a90a0", "Misma red fija", "Same fixed lattice"),
      ],
    },
    {
      id: "stand",
      label: S("Estacionaria", "Standing"),
      hint: S("La onda late en sitio (puente a orbitales)", "The wave pulses in place (bridge to orbitals)"),
      what: S(
        "Onda quieta: unos anillos se agitan y otros quedan quietos.",
        "Standing wave: some rings pulse and others stay still."
      ),
      keys: [
        K("#8ec4d6", "Anillos que latean", "Rings that pulse"),
        K("#2a3a48", "Anillos quietos", "Still rings"),
        K("#e8a45a", "Parecido a un orbital", "Looks like an orbital"),
      ],
    },
    {
      id: "elastic",
      label: S("Red elástica", "Elastic lattice"),
      hint: S("Cada celda empuja a sus vecinas → se forma una onda", "Each cell pushes its neighbours → a wave forms"),
      what: S(
        "Celdas con presión alta (ámbar) y baja (cian). Al ampliar, ves un tramo de onda avanzar.",
        "Cells at high (amber) and low (cyan) pressure. Zoom out to see a wave stretch advance."
      ),
      keys: [
        K("#e8a45a", "Ámbar = presión alta", "Amber = high pressure"),
        K("#5ec4e0", "Cian = presión baja", "Cyan = low pressure"),
        K("#7a90a0", "Borde fijo · piezas inmóviles", "Fixed edge · immobile pieces"),
      ],
    },
  ];
}

/** Texto «en pantalla» para Planck (corto, se actualiza en vivo). */
export function minDoing(id, extra = {}) {
  if (id === "elastic") {
    const scale = extra.scale ?? 4;
    const drive = extra.drive ?? "train";
    const n = extra.n;
    const flips = extra.nCrestFlips;
    if (drive === "local") {
      if (scale <= 2)
        return S(
          `Cerca: un empujón de presión en pocas celdas (${n ?? "—"}). Cada una empuja a sus vecinas.`,
          `Close: a pressure shove on few cells (${n ?? "—"}). Each pushes its neighbours.`
        );
      if (scale <= 4)
        return S(
          `Media: el empujón se reparte a más celdas (${n ?? "—"}).`,
          `Mid: the shove spreads to more cells (${n ?? "—"}).`
        );
      return S(
        `Amplia: la presión se diluye en muchas celdas (${n ?? "—"}). Aún no hay tren de crestas.`,
        `Wide: pressure thins across many cells (${n ?? "—"}). Not a crest train yet.`
      );
    }
    if (scale <= 2)
      return S(
        `Cerca: zoom a unas pocas celdas ámbar/cian (${n ?? "—"}). Es el ladrillo de la onda.`,
        `Close: zoom on a few amber/cyan cells (${n ?? "—"}). The brick of the wave.`
      );
    if (scale <= 4)
      return S(
        `Media: ya se ven crestas +/− dentro del cúmulo (${n ?? "—"} celdas).`,
        `Mid: +/− crests appear inside the cluster (${n ?? "—"} cells).`
      );
    return S(
      `Amplia: tramo de onda con varias crestas avanzando (${n ?? "—"} celdas · ${flips ?? "—"} cambios +/−).`,
      `Wide: wave stretch with several crests advancing (${n ?? "—"} cells · ${flips ?? "—"} +/− flips).`
    );
  }
  if (id === "travel")
    return S(
      "Onda recta viajando a la velocidad de la luz. Azul = más tensión; rosa = menos.",
      "Straight wave travelling at light speed. Blue = more tension; pink = less."
    );
  if (id === "radial")
    return S(
      "Onda esférica saliendo del centro; se debilita al alejarse.",
      "Spherical wave leaving the centre; it weakens with distance."
    );
  if (id === "stand")
    return S(
      "Onda que late en sitio: anillos vivos y anillos quietos.",
      "Wave pulsing in place: live rings and still rings."
    );
  if (id === "coil")
    return S(
      "Metáfora: la onda se enrolla hacia la idea de masa.",
      "Metaphor: the wave coils toward the idea of mass."
    );
  return S("Onda de tensión en la red de Planck.", "Tension wave on the Planck lattice.");
}

/** @param {string | { id: string }} wave */
export function minScene(wave) {
  const id = typeof wave === "string" ? wave : wave?.id;
  const w = minWaves().find((x) => x.id === id) || minWaves()[2];
  return {
    hudTitle: S("Planck · ", "Planck · ") + w.label,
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
    {
      id: "elastic",
      title: S("Mecánica de red", "Lattice mechanics"),
      sub: S("Presión · K_eff · ondas", "Pressure · K_eff · waves"),
    },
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
        "Izquierda: las 4 caras igual de tensas. Derecha: eso abre un valle y el espacio empuja hacia él.",
        "Left: all 4 faces equally tense. Right: that opens a valley and space pushes into it."
      ),
      what: S(
        "No es un tirón a distancia: el entorno empuja.",
        "Not a pull at a distance: the surroundings push."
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
        "Izquierda: caras +/− alternas. Derecha: la red estira un eje y comprime el otro.",
        "Left: alternating +/− faces. Right: the lattice stretches one axis and compresses the other."
      ),
      what: S(
        "Estirón cruzado como el que buscaría un detector LIGO (dibujo).",
        "Crossed stretch like what a LIGO detector would look for (drawing)."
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
        "Izquierda: dos caras + y dos −. Derecha: dos polos que oscilan juntos.",
        "Left: two faces + and two −. Right: two poles oscillating together."
      ),
      what: S(
        "Lectura dipolar de la tensión (no sustituye Maxwell).",
        "Dipolar reading of tension (does not replace Maxwell)."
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
        "Izquierda: caras muy tensas. Derecha: solo actúa en un anillo corto.",
        "Left: very tense faces. Right: only acts inside a short ring."
      ),
      what: S(
        "Corto alcance: idea del «pegamento» nuclear.",
        "Short range: idea of the nuclear «glue»."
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
        "Izquierda: caras inestables. Derecha: se emite un paquete en la red.",
        "Left: unstable faces. Right: a packet is emitted on the lattice."
      ),
      what: S(
        "Cambio de «clase» del nudo (lectura débil, didáctica).",
        "Change of knot «class» (weak reading, didactic)."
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
    optsMin: S("Qué quieres ver", "What to show"),
    optsMinTrains: S("Ondas", "Waves"),
    optsMinTrainsHint: S(
      "Patrones de tensión dibujados sobre la red.",
      "Tension patterns drawn on the lattice."
    ),
    optsMinElastic: S("Red elástica", "Elastic lattice"),
    optsMinElasticHint: S(
      "Celdas reales con presión. Amplía la vista para ver la onda.",
      "Real cells with pressure. Zoom out to see the wave."
    ),
    optsAtom: S("Orbital", "Orbital"),
    optsMacro: S("Qué gravedad", "Which gravity"),
    optsGlobal: S("Visión global", "Global view"),
    optsBridges: S("Idea a mostrar", "Idea to show"),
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
    colorMore: S("más tensión", "more tension"),
    colorLess: S("menos", "less"),
    colorFixed: S("piezas fijas", "fixed pieces"),
    liveShow: S("Ver detalle ▾", "Show detail ▾"),
    liveHide: S("Ocultar ▴", "Hide ▴"),
    livePreview: S("Pulsa el sello o «Ver detalle» para las cifras.", "Tap the seal or “Show detail” for the numbers."),
    tourSkip: S("Omitir", "Skip"),
    tourNext: S("Siguiente", "Next"),
    tourDone: S("Listo", "Done"),
    tourRestart: S("Repetir tour", "Replay tour"),
    scaleHere: {
      global: S(
        "Aquí ves un zoom continuo: del universo a la red Planck.",
        "Here you see a continuous zoom: from the universe to the Planck lattice."
      ),
      min: S(
        "Aquí ves ondas de tensión en la red fija (las piezas no se mueven).",
        "Here you see tension waves on a fixed lattice (pieces do not move)."
      ),
      atom: S(
        "Aquí ves el átomo como figuras de onda, no como bolitas.",
        "Here you see the atom as wave figures, not little balls."
      ),
      macro: S(
        "Aquí ves la gravedad como empuje del espacio hacia la zona más floja.",
        "Here you see gravity as space pushing into the softer zone."
      ),
      bridges: S(
        "Aquí ves ideas clave de TUEP en demos cortas (c, relojes, fuerzas…).",
        "Here you see key TUEP ideas in short demos (c, clocks, forces…)."
      ),
      falsify: S(
        "Aquí ves contrastes con datos: cotas, huecos y riesgos F1–F6.",
        "Here you see data contrasts: bounds, gaps and F1–F6 risks."
      ),
    },
    tourSteps: [
      {
        kicker: S("Tour · 1/3", "Tour · 1/3"),
        text: S(
          "Mira la onda viajera: las piezas no se mueven; solo late la tensión.",
          "Watch the travelling wave: pieces stay put; only tension pulses."
        ),
      },
      {
        kicker: S("Tour · 2/3", "Tour · 2/3"),
        text: S(
          "Red elástica: cada celda empuja a sus vecinas. Amplía la vista para ver el tren.",
          "Elastic lattice: each cell pushes its neighbours. Zoom out to see the train."
        ),
      },
      {
        kicker: S("Tour · 3/3", "Tour · 3/3"),
        text: S(
          "Macro · 2 cuerpos: el espacio empuja hacia la zona más «floja» (cian).",
          "Macro · 2 bodies: space pushes toward the softer (cyan) zone."
        ),
      },
    ],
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
      hudLine: S("El impacto desarma las ondas y suelta armónicos", "Impact unravels the waves and releases harmonics"),
      doing: S(
        "Colisión didáctica: no son bolitas; se desarman figuras de onda.",
        "Didactic collision: not little balls; wave figures come apart."
      ),
      legend: {
        what: S(
          "Al chocar, el núcleo enrollado y los electrones se dispersan en armónicos de campo.",
          "On impact, the coiled nucleus and electrons scatter into field harmonics."
        ),
        keys: [
          K("#e8a45a", "Impacto", "Impact"),
          K("#c46ad0", "Armónicos liberados", "Released harmonics"),
          K("#8ec4d6", "Restos de la nube", "Cloud remnants"),
        ],
        note: S("Didáctico · no es un LHC", "Didactic · not an LHC"),
      },
    };
  }
  return {
    hudTitle: S(`Átomo · ${type}`, `Atom · ${type}`),
    hudLine: S(
      `Orbital ${spectro}: núcleo enrollado · electrones en la cáscara`,
      `Orbital ${spectro}: coiled nucleus · electrons on the shell`
    ),
    doing: S(
      "No hay bolitas: el núcleo y el electrón son ondas de tensión en la red.",
      "No little balls: nucleus and electron are tension waves on the lattice."
    ),
    legend: {
      what: S(
        "Núcleo = onda enrollada (más masa). Electrón = onda abierta en la cáscara. La «carga» es la tensión del entorno.",
        "Nucleus = coiled wave (more mass). Electron = open wave on the shell. «Charge» is the surrounding tension."
      ),
      keys: [
        K("#e8a45a", "Núcleo (onda enrollada)", "Nucleus (coiled wave)"),
        K("#6ec0e8", "Cáscara / nivel", "Shell / level"),
        K("#a8d8f0", "Electrón (onda abierta)", "Electron (open wave)"),
      ],
      note: S("Hipótesis · didáctico", "Hypothesis · didactic"),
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
      hudTitle: S("Agujero negro", "Black hole"),
      hudLine: S("Izquierda 2D · derecha 3D · la luz se frena en el horizonte", "Left 2D · right 3D · light slows at the horizon"),
      doing: S(
        "Valle extremo de presión: cerca del centro la luz casi no avanza.",
        "Extreme pressure valley: near the centre light barely advances."
      ),
      legend: {
        what: S(
          "2D: las ondas se congelan en la barra (horizonte). 3D: la luz se curva alrededor.",
          "2D: waves freeze at the bar (horizon). 3D: light bends around."
        ),
        keys: [
          K("#e8b86a", "Horizonte", "Horizon"),
          K("#ffd090", "Disco / presión", "Disc / pressure"),
          K("#4ec4e8", "Empuje hacia el valle", "Push into the valley"),
          K("#f07830", "Rayo curvado", "Bent ray"),
        ],
      },
    };
  }
  if (mode === "gwaves") {
    return {
      hudTitle: S(`Ondas gravitatorias · ${pol}`, `Gravitational waves · ${pol}`),
      hudLine: S("El espacio late: estira un eje y comprime el otro", "Space pulses: stretches one axis and compresses the other"),
      doing: S(
        `Onda de gravedad (${pol}) saliendo de un par de masas.`,
        `Gravity wave (${pol}) leaving a mass pair.`
      ),
      legend: {
        what: S(
          "Misma idea de presión/subpresión, ahora en forma de onda que viaja. Reiniciar cambia la forma.",
          "Same pressure/under-pressure idea, now as a travelling wave. Reset changes the shape."
        ),
        keys: [
          K("#e8a45a", "Plus · estira en cruz", "Plus · crossed stretch"),
          K("#c46ad0", "Cruz · girado 45°", "Cross · rotated 45°"),
          K("#8ec4d6", "Frentes que salen", "Outgoing fronts"),
        ],
        note: S("Didáctico · no es LIGO", "Didactic · not LIGO"),
      },
    };
  }
  return {
    hudTitle: S("2 cuerpos", "2 bodies"),
    hudLine: S("Se juntan solos: el espacio empuja hacia la zona más «floja»", "They meet on their own: space pushes toward the softer zone"),
    doing: S(
      "Gravedad como empuje: ámbar = presión alta, cian = baja. Las flechas muestran el empujón.",
      "Gravity as a push: amber = high pressure, cyan = low. Arrows show the shove."
    ),
    legend: {
      what: S(
        "No hay tirón mágico a distancia: el entorno empuja a los cuerpos hacia la subpresión.",
        "No magical pull at a distance: the surroundings push the bodies into the under-pressure."
      ),
      keys: [
        K("#e8a45a", "Ámbar = más presión", "Amber = more pressure"),
        K("#5ec4e0", "Cian = menos presión", "Cyan = less pressure"),
        K("#c9b08a", "Flechas = empujón", "Arrows = shove"),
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
        hudLine: S("Ámbar = máximo legal · rosa = intento más rápido (se corta)", "Amber = legal max · pink = faster attempt (clipped)"),
        doing: S(
          "Nada supera la luz: como máximo una casilla por latido de la red.",
          "Nothing outruns light: at most one cell per lattice beat."
        ),
        legend: {
          what: S(
            "El frente ámbar va a c. El rosa quiere ir al doble y la red lo frena.",
            "The amber front goes at c. Pink wants double speed and the lattice stops it."
          ),
          keys: [
            K("#ffe0a0", "Velocidad de la luz", "Speed of light"),
            K("#e85a9a", "Intento demasiado rápido", "Too-fast attempt"),
            K("#e8a45a", "Casilla activa ahora", "Cell active now"),
          ],
        },
      };
    case "dilation":
      return {
        hudTitle: S("Relojes que no van igual", "Clocks that disagree"),
        hudLine: S("Mismo «ahora» · el del valle da menos vueltas", "Same «now» · the valley one ticks less"),
        doing: S(
          "Cerca de mucha masa el ritmo local va más despacio; el «ahora» es el mismo.",
          "Near lots of mass the local rhythm runs slower; the «now» is the same."
        ),
        legend: {
          what: S(
            "Cuenta ciclos: ámbar (llanura) late más que cian (valle).",
            "Count cycles: amber (plain) ticks more than cyan (valley)."
          ),
          keys: [
            K("#e8a45a", "Reloj en zona normal", "Clock in normal zone"),
            K("#5ec4e0", "Reloj en el valle", "Clock in the valley"),
            K("#ffe8b0", "Mismo «ahora» global", "Same global «now»"),
          ],
        },
      };
    case "sigma": {
      const reg = sigmaRegimes().find((r) => r.id === regime) || sigmaRegimes()[0];
      return {
        hudTitle: S(`Cuatro fuerzas · ${reg.title}`, `Four forces · ${reg.title}`),
        hudLine: reg.hud,
        doing: S(
          `${reg.title}: izquierda = una celda; derecha = efecto en la red.`,
          `${reg.title}: left = one cell; right = effect on the lattice.`
        ),
        legend: {
          what: reg.what,
          keys: reg.keys,
          note: ui().sigmaNote,
        },
      };
    }
    case "elastic":
      return {
        hudTitle: S("Mecánica de red", "Lattice mechanics"),
        hudLine: S("Cerca = pocas celdas · amplia = tramo de onda", "Close = few cells · wide = wave stretch"),
        doing: S(
          "Cada celda tiene presión. Al ampliar ves cómo se forma una onda ámbar/cian.",
          "Each cell has pressure. Zoom out to see an amber/cyan wave form."
        ),
        legend: {
          what: S(
            "Se calcula la presión celda a celda. Las piezas no se mueven.",
            "Pressure is computed cell by cell. Pieces do not move."
          ),
          keys: [
            K("#e8a45a", "Ámbar = presión alta", "Amber = high pressure"),
            K("#5ec4e0", "Cian = presión baja", "Cyan = low pressure"),
            K("#7a90a0", "Borde fijo", "Fixed edge"),
          ],
        },
      };
    case "entangle":
      return {
        hudTitle: S("Entrelazamiento sin cable", "Entanglement without a wire"),
        hudLine: S("Los dos nudos giran a la vez · el flash no es un mensaje", "Both knots spin together · the flash is not a message"),
        doing: S(
          "Dos sitios lejanos cambian juntos sin enviarse una señal.",
          "Two distant sites change together without sending a signal."
        ),
        legend: {
          what: S(
            "El tubo dorado es sincronía compartida, no un cable ni un mensaje FTL.",
            "The golden tube is shared synchrony, not a wire or an FTL message."
          ),
          keys: [
            K("#ffe8b0", "Latido compartido", "Shared heartbeat"),
            K("#e8a45a", "Nudo A", "Knot A"),
            K("#5ec4e0", "Nudo B", "Knot B"),
          ],
        },
      };
    case "dark":
      return {
        hudTitle: S("Materia oscura", "Dark matter"),
        hudLine: S("El centro brilla · el halo empuja sin luz", "Centre shines · halo pushes without light"),
        doing: S(
          "Masa que curva el espacio sin emitir fotones.",
          "Mass that bends space without emitting photons."
        ),
        legend: {
          what: S(
            "Centro ámbar = materia luminosa. Anillo exterior = empuje sin destellos.",
            "Amber centre = luminous matter. Outer ring = push with no flashes."
          ),
          keys: [
            K("#e8a45a", "Centro que brilla", "Shining centre"),
            K("#3a6a80", "Halo oscuro", "Dark halo"),
            K("#7ec8e0", "Empuje del espacio", "Push from space"),
          ],
        },
      };
    case "inertia":
      return {
        hudTitle: S("Por qué cuesta acelerar", "Why acceleration is hard"),
        hudLine: S("Más tensión acumulada → más cuesta ganar velocidad", "More stored tension → harder to speed up"),
        doing: S(
          "La «masa» aquí es tensión acumulada: cuesta más acelerarla.",
          "«Mass» here is stored tension: it is harder to accelerate."
        ),
        legend: {
          what: S(
            "Al frenar, la tensión no desaparece: se reparte a las casillas vecinas.",
            "When braking, tension does not vanish: it spreads to neighbouring cells."
          ),
          keys: [
            K("#e8a45a", "Tren / nudo", "Train / knot"),
            K("#7ec8e0", "Acelerar", "Accelerate"),
            K("#e85a9a", "Frenar", "Brake"),
            K("#c46ad0", "Tensión que se reparte", "Spreading tension"),
          ],
        },
      };
    case "michelson":
      return {
        hudTitle: S("Dos caminos, mismo tiempo", "Two paths, same time"),
        hudLine: S("Horizontal y vertical tardan lo mismo en ir y volver", "Horizontal and vertical take the same round-trip time"),
        doing: S(
          "Si ambos brazos vuelven a la vez, no hay «viento de éter».",
          "If both arms return together, there is no «ether wind»."
        ),
        legend: {
          what: S(
            "Ámbar y cian: misma duración. Rosa: lo que predeciría el éter antiguo (≠).",
            "Amber and cyan: same duration. Pink: what the old ether would predict (≠)."
          ),
          keys: [
            K("#e8a45a", "Camino horizontal", "Horizontal path"),
            K("#5ec4e0", "Camino vertical", "Vertical path"),
            K("#e85a9a", "Predicción éter antiguo", "Old-ether prediction"),
          ],
        },
      };
    case "cascade":
      return {
        hudTitle: S("Visión global", "Global view"),
        hudLine: S("Universo → … → átomo → Planck (un solo zoom)", "Universe → … → atom → Planck (one zoom)"),
        doing: S(
          "Un viaje continuo de escala: del cosmos a la red mínima.",
          "One continuous scale trip: from the cosmos to the minimal lattice."
        ),
        legend: {
          what: S(
            "Play/barra = zoom. En Tierra–Luna ves el mismo empuje de presión que en Macro · 2 cuerpos.",
            "Play/bar = zoom. At Earth–Moon you see the same pressure push as Macro · 2 bodies."
          ),
          keys: [
            K("#d8dde6", "Cosmos / galaxia", "Cosmos / galaxy"),
            K("#5ec4e0", "Tierra–Luna (empuje)", "Earth–Moon (push)"),
            K("#3d8b5f", "Bosque / hoja", "Forest / leaf"),
            K("#9ad7ff", "Átomo → Planck", "Atom → Planck"),
          ],
        },
      };
    case "poldet":
      return {
        hudTitle: S("Onda G + detector", "G-wave + detector"),
        hudLine: S("La L estira y comprime · abajo se compara con una cota", "The L stretches and compresses · below it is compared to a bound"),
        doing: S(
          "Una onda de gravedad estira un brazo y acorta el otro.",
          "A gravity wave lengthens one arm and shortens the other."
        ),
        legend: {
          what: S(
            "|ΔL/L| = el estirón. Verde = el residuo cabe en la cota (demo, no LIGO).",
            "|ΔL/L| = the stretch. Green = residual fits the bound (demo, not LIGO)."
          ),
          keys: [
            K("#e8a45a", "Modo plus", "Plus mode"),
            K("#c46ad0", "Modo cruz", "Cross mode"),
            K("#c9b08a", "Detector en L", "L detector"),
            K("#b8d4a8", "Dentro de cota", "Within bound"),
          ],
        },
      };
    case "cosmos":
    default:
      return {
        hudTitle: S("Universo", "Universe"),
        hudLine: contrast
          ? S("Red fija · rosa = «espacio que crece» del consenso (≠ TUEP)", "Fixed lattice · pink = consensus «growing space» (≠ TUEP)")
          : S("La red no se estira · las galaxias se alejan por ella", "The lattice does not stretch · galaxies recede through it"),
        doing: contrast
          ? S(
              "Contraste: tablero gris fijo vs fantasma rosa (expansión consenso).",
              "Contrast: fixed grey board vs pink ghost (consensus expansion)."
            )
          : S(
              "Espacio quieto; las galaxias se alejan; la luz llega más roja.",
              "Still space; galaxies recede; light arrives redder."
            ),
        legend: {
          what: contrast
            ? S(
                "Gris = lectura TUEP. Rosa = dibujo del consenso para comparar.",
                "Grey = TUEP reading. Pink = consensus drawing for comparison."
              )
            : S(
                "Flechas = alejamiento. Destello enrojecido = fuente que se aleja.",
                "Arrows = recession. Reddened flash = receding source."
              ),
          keys: [
            K("#7ec8e0", "Observador", "Observer"),
            K("#2a4050", "Red fija", "Fixed lattice"),
            K("#e8a45a", "Galaxia que se aleja", "Receding galaxy"),
            K(
              "#e85a9a",
              contrast ? "Fantasma consenso" : "Luz enrojecida",
              contrast ? "Consensus ghost" : "Reddened light"
            ),
          ],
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
