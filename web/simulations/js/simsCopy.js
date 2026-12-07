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
      hint: S("Tren cara–cara", "Face–face train"),
      what: S(
        "Cada celda empuja a sus vecinas: el tren de ψ avanza en la malla rígida (ámbar/cian).",
        "Each cell pushes its neighbours: the ψ train advances on the rigid mesh (amber/cyan)."
      ),
      more: S(
        "Imagina una red de piezas fijas, como un enlosado que no se deforma. Lo único que cambia es la «tensión» de cada pieza: ámbar = más presión, cian = menos.\n\nAquí ves un tren de onda: un empujón que pasa de celda a celda. Cada disfenoide empuja a sus vecinos (cara a cara). Las piezas no se mueven; solo late la tensión.\n\nEs una demo numérica de la hipótesis TUEP (Eq. 6), no un experimento de laboratorio.",
        "Picture a lattice of fixed pieces, like tiling that never warps. The only thing that changes is each piece’s «tension»: amber = more pressure, cyan = less.\n\nHere you see a wave train: a shove that passes from cell to cell. Each disphenoid pushes its neighbours (face to face). Pieces stay put; only tension pulses.\n\nThis is a numerical demo of the TUEP hypothesis (Eq. 6), not a lab experiment."
      ),
      keys: [
        K("#e8a45a", "Ámbar = presión alta (+)", "Amber = high pressure (+)"),
        K("#5ec4e0", "Cian = presión baja (−)", "Cyan = low pressure (−)"),
        K("#7a90a0", "Red fija · leapfrog Eq.6", "Fixed lattice · Eq.6 leapfrog"),
      ],
    },
    {
      id: "radial",
      label: S("Radial", "Radial"),
      hint: S("Desde el centro", "From the centre"),
      what: S(
        "Frente esférico: se aleja del centro y se debilita al crecer.",
        "Spherical front: leaves the centre and weakens as it grows."
      ),
      more: S(
        "En el centro das un empujón de presión. Ese empujón se reparte a las celdas vecinas y se abre como un anillo que crece.\n\nCuanto más lejos llega, más se diluye: la misma «energía» del empujón se reparte en más superficie. Ámbar y cian marcan más o menos tensión; las piezas siguen fijas.\n\nSirve para ver cómo una perturbación local se convierte en una onda que sale hacia fuera — siempre dentro de la hipótesis, sin validación experimental.",
        "At the centre you give a pressure shove. That shove spreads to neighbouring cells and opens like a growing ring.\n\nThe farther it goes, the thinner it gets: the same shove «energy» is shared over more area. Amber and cyan mark more or less tension; pieces stay fixed.\n\nThis shows how a local disturbance becomes an outgoing wave — still within the hypothesis, with no experimental validation."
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
      hint: S("Metáfora de masa", "Mass metaphor"),
      what: S(
        "Metáfora: la onda se concentra como hacia un nudo (camino a la materia).",
        "Metaphor: the wave concentrates toward a knot (path to matter)."
      ),
      more: S(
        "Esta vista es una metáfora a propósito: la onda parece enrollarse y concentrarse, como si se formara un «nudo» de tensión.\n\nEn el relato de TUEP, la materia no son bolitas en el vacío: serían patrones de tensión muy apretados en la misma red. Aquí solo ilustramos esa idea; no estamos resolviendo la masa real de una partícula.\n\nLéela como un dibujo orientativo (sello METÁFORA), no como una predicción cuantitativa.",
        "This view is a metaphor on purpose: the wave seems to coil and concentrate, as if a tension «knot» were forming.\n\nIn the TUEP story, matter is not little balls in the void: it would be very tight tension patterns on the same lattice. Here we only illustrate that idea; we are not solving a particle’s real mass.\n\nRead it as an orienting picture (METAPHOR seal), not a quantitative prediction."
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
      hint: S("Late en sitio", "Pulses in place"),
      what: S(
        "Onda quieta: unos anillos se agitan y otros quedan quietos.",
        "Standing wave: some rings pulse and others stay still."
      ),
      more: S(
        "Aquí la onda no viaja como un tren: late en el sitio. Unas zonas suben y bajan (ámbar/cian) y otras casi no se mueven — como los nodos de una cuerda de guitarra.\n\nEso acerca la intuición a un orbital: un patrón estable de tensión en la red, sin que las piezas se desplacen.\n\nEs el mismo motor cara–cara (Eq. 6) con una condición inicial estacionaria. Hipótesis didáctica, no un átomo real medido.",
        "Here the wave does not travel like a train: it pulses in place. Some zones rise and fall (amber/cyan) and others barely move — like the nodes of a guitar string.\n\nThat nudges the intuition toward an orbital: a stable tension pattern on the lattice, with no pieces sliding around.\n\nIt is the same face–face engine (Eq. 6) with a standing initial condition. Didactic hypothesis, not a measured real atom."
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
      hint: S("Zoom y CI a mano", "Zoom & IC by hand"),
      what: S(
        "Celdas con presión alta (ámbar) y baja (cian). Al ampliar, ves un tramo de onda avanzar.",
        "Cells at high (amber) and low (cyan) pressure. Zoom out to see a wave stretch advance."
      ),
      more: S(
        "Este modo te deja controlar el zoom y la condición inicial a mano.\n\n· Cerca: pocas celdas — lees la tensión pieza a pieza.\n· Media: ya se adivina un cúmulo de crestas.\n· Amplia: un tramo largo de tren ámbar/cian.\n\nPuedes elegir «Tren» (un paquete que avanza) o «Impulso» (un solo empujón que se reparte). Las piezas no se mueven; solo cambia la presión. Demo del kernel TUEP, no laboratorio.",
        "This mode lets you control zoom and the initial condition by hand.\n\n· Close: few cells — read tension piece by piece.\n· Mid: a crest cluster is already visible.\n· Wide: a long amber/cyan train stretch.\n\nYou can pick «Train» (a packet that advances) or «Pulse» (one shove that spreads). Pieces do not move; only pressure changes. TUEP kernel demo, not a lab."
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
  if (id === "travel") {
    const n = extra.n;
    const flips = extra.nCrestFlips;
    return S(
      `Tren cara–cara (Eq. 6): cada celda empuja a sus vecinas (${n ?? "—"} celdas · ${flips ?? "—"} +/−).`,
      `Face–face train (Eq. 6): each cell pushes its neighbours (${n ?? "—"} cells · ${flips ?? "—"} +/−).`
    );
  }
  if (id === "radial") {
    const n = extra.n;
    return S(
      `Pulso radial cara–cara: el empujón se reparte a las vecinas (${n ?? "—"} celdas).`,
      `Radial face–face pulse: the shove spreads to neighbours (${n ?? "—"} cells).`
    );
  }
  if (id === "stand") {
    const n = extra.n;
    return S(
      `Estacionaria cara–cara: cos(kx)cos(ωτ) en la red (${n ?? "—"} celdas).`,
      `Standing face–face: cos(kx)cos(ωτ) on the lattice (${n ?? "—"} cells).`
    );
  }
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
    doing: w.hint,
    more: w.more,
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
    {
      id: "maxwell",
      title: S("Maxwell de red", "Lattice Maxwell"),
      sub: S("E,F · h₊ (1D kernel)", "E,F · h₊ (1D kernel)"),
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
    { id: "well", title: S("Agujero negro", "Black hole"), sub: S("Más allá del horizonte: hipótesis", "Beyond the horizon: hypothesis") },
    { id: "gwaves", title: S("Ondas gravitatorias", "Gravitational waves"), sub: S("Cuadrupolo h₊ / hₓ", "Quadrupole h₊ / hₓ") },
  ];
}

/* ------------------------------------------------------------------ */
/* UI chrome                                                           */
/* ------------------------------------------------------------------ */

export function ui() {
  return {
    optsDefault: S("Modo", "Mode"),
    optsMin: S("Modo", "Mode"),
    optsMinTrains: S("Ondas", "Waves"),
    optsMinTrainsHint: "",
    optsMinElastic: S("Red elástica", "Elastic lattice"),
    optsMinElasticHint: "",
    optsAtom: S("Orbital", "Orbital"),
    optsMacro: S("Modo", "Mode"),
    optsGlobal: S("Visión global", "Global view"),
    optsBridges: S("Idea a mostrar", "Idea to show"),
    optsFalsify: S("Elegir prueba", "Choose test"),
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
    liveShow: S("Detalle ▾", "Detail ▾"),
    liveHide: S("Ocultar ▴", "Hide ▴"),
    livePreview: S("Pulsa el sello para cifras.", "Tap the seal for numbers."),
    learnMore: S("Saber más ▾", "Learn more ▾"),
    learnLess: S("Mostrar menos ▴", "Show less ▴"),
    tourSkip: S("Omitir", "Skip"),
    tourNext: S("Siguiente", "Next"),
    tourDone: S("Listo", "Done"),
    tourRestart: S("Repetir tour", "Replay tour"),
    scaleHere: {
      global: S("Zoom continuo: del universo a la red Planck.", "Continuous zoom: universe → Planck lattice."),
      min: S("Ondas de tensión en la red fija.", "Tension waves on a fixed lattice."),
      atom: S("Átomo como figuras de onda, no bolitas.", "Atom as wave figures, not little balls."),
      macro: S("Gravedad = empuje hacia la zona más floja.", "Gravity = push into the softer zone."),
      bridges: S("Demos cortas: c, relojes, fuerzas…", "Short demos: c, clocks, forces…"),
      falsify: S("Contraste con datos: F1–F6.", "Data contrast: F1–F6."),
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
    splitMacro: S("Planck · malla △ / horizonte", "Planck · △ mesh / horizon"),
    splitInset: S("Macro · disco espiral + vectores", "Macro · spiral disc + vectors"),
    // Falsify
    falsifyTitle: S("¿Choca TUEP con lo ya medido?", "Does TUEP clash with what was measured?"),
    falsifyLine: S(
      "Comparativa: lo medido · qué dice TUEP · encaja / pendiente / tensión",
      "Compare: measured · what TUPS says · fits / pending / tension"
    ),
    falsifyMore: S(
      "Elige F1–F6 o constantes en la columna izquierda. La vista muestra el diagrama y el contraste con lo medido.",
      "Pick F1–F6 or constants in the left column. The view shows the diagram and the contrast with measured data."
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
      more: S(
        "En esta vista choca algo contra el átomo. En TUEP no hay bolitas rígidas: el núcleo y los electrones son figuras de onda de tensión.\n\nAl impactar, esas figuras se desarman y sueltan «armónicos» — restos de campo que se esparcen. Los colores marcan el golpe, lo que se libera y lo que queda de la nube.\n\nEs pedagogía: no es un LHC ni un catálogo real de partículas. Sirve para sentir que, si todo es onda en la red, un choque es reorganizar tensión, no romper esferas.",
        "In this view something hits the atom. In TUEP there are no rigid little balls: nucleus and electrons are tension-wave figures.\n\nOn impact those figures come apart and release «harmonics» — field remnants that scatter. Colours mark the hit, what is released, and what remains of the cloud.\n\nThis is pedagogy: not an LHC and not a real particle catalogue. It helps you feel that, if everything is wave on the lattice, a collision reorganises tension rather than smashing spheres."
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
      `Orbital ${spectro}: nudo central · trenes e⁻ libres en la cáscara`,
      `Orbital ${spectro}: central knot · free e⁻ trains on the shell`
    ),
    doing: S(
      "Centro = nudo (masa). Cáscara = trenes abiertos que aparecen, se expanden y se van.",
      "Centre = knot (mass). Shell = open trains that appear, expand and leave."
    ),
    more: S(
      `Estás viendo el orbital ${spectro}.\n\n· Núcleo: tren enrollado en el centro — patrón que se queda (masa).\n· Electrón: tren libre en la cáscara — olas que nacen en un punto, se abren y se desvanecen; luego reaparecen en otro sitio. No es una bolita en órbita.\n\nMisma red; dos regímenes: nudo localizado vs tren que viaja en la cáscara. La «carga» se lee como tensión del entorno, no como sticker.\n\nHipótesis didáctica: radios/ángulos hasta n≤3 del kernel; el dibujo de la nube es estilo visual.`,
      `You are looking at orbital ${spectro}.\n\n· Nucleus: coiled train at the centre — a pattern that stays (mass).\n· Electron: free train on the shell — ripples that appear at a point, open out and fade; then reappear elsewhere. Not a little ball in orbit.\n\nSame lattice; two regimes: localised knot vs train travelling on the shell. «Charge» is surrounding tension, not a sticker.\n\nDidactic hypothesis: radii/angles up to n≤3 from the kernel; the cloud drawing is visual style.`
    ),
    legend: {
      what: S(
        "Núcleo = nudo (se queda). e⁻ = tren libre en la cáscara (aparece → se abre → se va).",
        "Nucleus = knot (stays). e⁻ = free train on the shell (appears → opens → leaves)."
      ),
      keys: [
        K("#e8a45a", "Núcleo (nudo / masa)", "Nucleus (knot / mass)"),
        K("#6ec0e8", "Cáscara / nivel", "Shell / level"),
        K("#a8d8f0", "e⁻ tren libre", "e⁻ free train"),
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
      hudLine: S(
        "Más allá del horizonte: no hay dato empírico · hipótesis TUEP",
        "Beyond the horizon: no empirical data · TUPS hypothesis"
      ),
      doing: S(
        "Exterior: ondas en P_esp (Eq.13–16). Horizonte: refracción, cruce ↓. Pozo: subpresión (hipótesis; sin dato empírico).",
        "Exterior: waves in P_esp (Eq.13–16). Horizon: refraction, cross ↓. Well: under-pressure (hypothesis; no empirical data)."
      ),
      more: S(
        "Qué sí se sabe en el consenso: el horizonte es una superficie de no retorno para la luz en RG; fuera hay lentes y sombra del disco. Qué no se sabe por observación: qué ocurre «dentro» / más allá del horizonte — no hay experimento que lo vea; la singularidad y el interior son extrapolación teórica, no dato de laboratorio.\n\nQué muestra esta demo (hipótesis TUEP, no validada):\n· Izquierda (2D): malla de disfenoides rígida (ẋ_v=0). Exterior → horizonte (refracción n↑) → pozo de subpresión. Las ondas de tensión/distensión cruzan ↓ y no vuelven a subir, siguiendo la lógica TUEP de P_esp, α, n y leapfrog en la red.\n· Derecha (3D): lente Schwarzschild esquemática (PARCIAL).\n\nNo sustituye RG medida ni afirma conocer el interior real.",
        "What consensus does know: the horizon is a no-return surface for light in GR; outside there are lenses and the disk shadow. What is not known by observation: what happens «inside» / beyond the horizon — no experiment sees it; the singularity and interior are theoretical extrapolation, not lab data.\n\nWhat this demo shows (TUPS hypothesis, not validated):\n· Left (2D): rigid disphenoid mesh (ẋ_v=0). Exterior → horizon (refraction n↑) → under-pressure well. Tension/distension waves cross ↓ and do not climb back, following TUPS logic of P_esp, α, n and lattice leapfrog.\n· Right (3D): schematic Schwarzschild lens (PARTIAL).\n\nIt does not replace measured GR nor claim to know the real interior."
      ),
      legend: {
        what: S(
          "Hipótesis: ondas TUEP cruzan el horizonte hacia un pozo de subpresión.",
          "Hypothesis: TUPS waves cross the horizon into an under-pressure well."
        ),
        keys: [
          K("#8aa0b4", "Exterior (observable en principio)", "Exterior (in principle observable)"),
          K("#e8b86a", "Horizonte", "Horizon"),
          K("#e8a45a", "Tensión ψ>0 (hipótesis)", "Tension ψ>0 (hypothesis)"),
          K("#5ec4e0", "Pozo / interior (conjetura)", "Well / interior (conjecture)"),
        ],
        note: S(
          "Interior = SUPOSICIÓN · lógica TUEP · sin validación empírica",
          "Interior = CONJECTURE · TUPS logic · no empirical validation"
        ),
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
      more: S(
        `Estás viendo una onda de gravedad en polarización ${pol}. La idea es simple: el espacio no «tira» con un hilo; late. En un instante estira un eje y comprime el otro; un poco después, al revés.\n\nEso sale de un par de masas que «golpean» la red. Los frentes se alejan. Reiniciar cambia la forma del golpe.\n\nEs la misma lectura de presión/subpresión, ahora viajando. Didáctico: no es un detector LIGO real.`,
        `You are seeing a gravity wave in ${pol} polarization. The idea is simple: space does not «pull» with a string; it pulses. For a moment it stretches one axis and compresses the other; a bit later, the reverse.\n\nThat comes from a mass pair «hitting» the lattice. Fronts move outward. Reset changes the shape of the hit.\n\nIt is the same pressure/under-pressure reading, now travelling. Didactic: not a real LIGO detector.`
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
    hudLine: S("Se juntan solos: el espacio empuja hacia la zona más floja.", "They meet on their own: space pushes toward the softer zone."),
    doing: S(
      "Empuje del espacio: ámbar = alta, cian = baja.",
      "Space push: amber = high, cyan = low."
    ),
    more: S(
      "Dos masas en la red. Entre ellas (y a su alrededor) el espacio queda con menos presión — la zona «floja» en cian. El entorno, más tenso (ámbar), empuja hacia ese valle.\n\nNo hace falta un «tirón mágico» a distancia: los cuerpos se juntan porque el medio los empuja. Las flechas dibujan ese empujón.\n\nEs la lectura TUEP de la gravedad a escala humana/planetaria: didáctica e hipotética, alineada con las fórmulas de presión del informe, no un GPS calibrado.",
      "Two masses on the lattice. Between them (and around them) space sits at lower pressure — the «soft» cyan zone. The surroundings, more tense (amber), push into that valley.\n\nYou do not need a magical pull at a distance: the bodies meet because the medium pushes them. Arrows draw that shove.\n\nThis is the TUEP reading of gravity at human/planetary scale: didactic and hypothetical, aligned with the report’s pressure formulas, not a calibrated GPS."
    ),
    legend: {
      what: S(
        "No hay tirón mágico a distancia: el entorno empuja a los cuerpos hacia la subpresión.",
        "No magical pull at a distance: the surroundings push the bodies into the under-pressure."
      ),
      keys: [
        K("#e8a45a", "más presión", "more pressure"),
        K("#5ec4e0", "menos", "less"),
        K("#c9b08a", "flechas", "arrows"),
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
        more: S(
          "En TUEP la luz no es «infinitamente rápida»: como mucho avanza una celda de la red por cada latido (ciclo τ). Eso define c.\n\nEl frente ámbar respeta ese tope. El rosa intenta ir más deprisa y la red lo corta — visualmente se queda atrás.\n\nAsí se entiende por qué c es un límite geométrico de la malla, no un número mágico pegado a un fotón. Demo didáctica de la hipótesis.",
          "In TUEP light is not «infinitely fast»: at most it advances one lattice cell per beat (cycle τ). That defines c.\n\nThe amber front respects that cap. Pink tries to go faster and the lattice clips it — visually it falls behind.\n\nThat is why c is a geometric lattice limit, not a magic number stuck on a photon. Didactic hypothesis demo."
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
        more: S(
          "Hay un único «ahora» global (Presente Global), pero el ritmo local no es igual en todas partes.\n\nEn la llanura (ámbar) el reloj da más vueltas. En el valle de presión (cian), cerca de mucha masa, late más despacio. Cuenta los ciclos: verás la diferencia.\n\nNo es que el tiempo sea una dimensión por la que viajamos: es que la tensión del espacio cambia cuántos latidos caben en el mismo ahora. Hipótesis didáctica.",
          "There is one global «now» (Global Present), but the local rhythm is not the same everywhere.\n\nOn the plain (amber) the clock ticks more. In the pressure valley (cyan), near lots of mass, it ticks slower. Count the cycles: you will see the difference.\n\nIt is not that time is a dimension we travel through: space tension changes how many beats fit in the same now. Didactic hypothesis."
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
        more: S(
          `${reg.idea}\n\n${reg.what}\n\nEn TUEP las «cuatro fuerzas» no son cuatro ingredientes distintos: son modos de leer la misma tensión σ en la red. Izquierda = una celda; derecha = cómo se nota en el entorno. Hipótesis operativa, no el Modelo Estándar cerrado.`,
          `${reg.idea}\n\n${reg.what}\n\nIn TUEP the «four forces» are not four separate ingredients: they are ways of reading the same lattice stress σ. Left = one cell; right = how it shows in the surroundings. Operational hypothesis, not the closed Standard Model.`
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
        more: S(
          "Misma idea que en Planck · Red elástica: cada celda tiene una presión que se calcula, y empuja a sus vecinas. Las piezas no se mueven.\n\nCon el zoom cerca lees cara a cara; al ampliar ves cómo un cúmulo se convierte en un tren de onda ámbar/cian.\n\nEs la demo EXACTA del leapfrog (Eq. 6) en la consola — números del kernel, dibujo didáctico.",
          "Same idea as Planck · Elastic lattice: each cell has a computed pressure and pushes its neighbours. Pieces do not move.\n\nClose zoom reads face to face; zooming out shows how a cluster becomes an amber/cyan wave train.\n\nThis is the console’s EXACT leapfrog demo (Eq. 6) — kernel numbers, didactic drawing."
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
    case "maxwell":
      return {
        hudTitle: S("Maxwell de red · sector vectorial", "Lattice Maxwell · vector sector"),
        hudLine: S(
          "Cadena 1D · E y F (o h₊) · piezas fijas",
          "1D chain · E and F (or h₊) · fixed pieces"
        ),
        doing: S(
          "Paquete E,F viajero (o cizalladura h₊). No es el panal de disfenoides todavía.",
          "Travelling E,F packet (or shear h₊). Not the disphenoid honeycomb yet."
        ),
        more: S(
          "Demo del programa Maxwell de red (P1–P4) y de la cizalladura h₊ en el kernel TUEP.\n\n· Maxwell: leapfrog Faraday–Ampère en una cadena 1D (E, F). Sello PARCIAL: laboratorio cúbico, no cableado aún al panal Kuhn.\n· Cizalladura: h₊ (espín 2) con el mismo estilo leapfrog que la presión, sin mover vértices.\n\nNo sustituye Maxwell continuo ni QED. Hipótesis numérica interna.",
          "Demo of the lattice Maxwell programme (P1–P4) and shear h₊ in the TUPS kernel.\n\n· Maxwell: Faraday–Ampère leapfrog on a 1D chain (E, F). PARTIAL seal: cubic lab, not yet wired to the Kuhn honeycomb.\n· Shear: h₊ (spin 2) with the same leapfrog style as pressure, without moving vertices.\n\nDoes not replace continuum Maxwell or QED. Internal numerical hypothesis."
        ),
        legend: {
          what: S(
            "Barras = amplitud de E (o h₊). La malla no se deforma.",
            "Bars = E (or h₊) amplitude. The mesh does not deform."
          ),
          keys: [
            K("#e8a45a", "E / tensión", "E / tension"),
            K("#5ec4e0", "F / flujo", "F / flux"),
            K("#c46ad0", "h₊ cizalladura", "h₊ shear"),
          ],
          note: S("PARCIAL · cadena 1D", "PARTIAL · 1D chain"),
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
        more: S(
          "Dos nudos lejanos latean a la vez. El tubo dorado no es un cable ni un mensaje más rápido que la luz: señala que comparten el mismo modo de la red.\n\nCuando uno «cambia», el otro ya estaba ligado al mismo patrón. No hay telegrama viajando entre ellos.\n\nAsí se traduce, en dibujo, la idea de correlaciones cuánticas sin señal FTL. Didáctico e hipotético.",
          "Two distant knots pulse together. The golden tube is not a wire and not a faster-than-light message: it marks that they share the same lattice mode.\n\nWhen one «changes», the other was already tied to the same pattern. No telegram travels between them.\n\nThat is how quantum correlations without an FTL signal are drawn here. Didactic and hypothetical."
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
        more: S(
          "El centro ámbar es materia que brilla (estrellas, gas). El anillo exterior empuja el espacio — curva trayectorias — pero casi no emite luz: por eso lo llamamos «oscuro».\n\nEn TUEP esa masa extra también sería tensión en la red, solo que en un régimen que no produce destellos visibles.\n\nLa demo es cualitativa: no es un mapa calibrado de una galaxia real.",
          "The amber centre is matter that shines (stars, gas). The outer ring pushes space — bends paths — but barely emits light: that is why we call it «dark».\n\nIn TUEP that extra mass would also be lattice tension, just in a regime that does not make visible flashes.\n\nThe demo is qualitative: not a calibrated map of a real galaxy."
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
        more: S(
          "Cuesta más poner en marcha algo «pesado». Aquí la masa se lee como tensión acumulada en la red: cuantas más celdas están tensas, más cuesta acelerar el patrón.\n\nAl frenar, esa tensión no desaparece: se reparte a las vecinas. Acelerar y frenar dejan huella en el entorno.\n\nPuente intuitivo hacia E = 𝒯·c². Hipótesis didáctica.",
          "It is harder to get something «heavy» moving. Here mass is read as stored lattice tension: the more cells are tense, the harder it is to accelerate the pattern.\n\nWhen braking, that tension does not vanish: it spreads to neighbours. Speeding up and slowing down leave a mark on the surroundings.\n\nAn intuitive bridge toward E = 𝒯·c². Didactic hypothesis."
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
        more: S(
          "Dos caminos de ida y vuelta (horizontal y vertical). Si tardan lo mismo, no hay un «viento» que favorezca una dirección — el argumento clásico contra el éter arrastrado.\n\nÁmbar y cian marcan los dos brazos con la misma duración. Rosa es lo que predeciría el éter antiguo (tiempos distintos).\n\nEn TUEP la red es sustancia, pero no un viento detectable así: c es isótropa a primer orden en esta lectura. Demo de principio.",
          "Two round-trip paths (horizontal and vertical). If they take the same time, there is no «wind» favouring one direction — the classic argument against a dragged ether.\n\nAmber and cyan mark the two arms with the same duration. Pink is what the old ether would predict (unequal times).\n\nIn TUEP the lattice is substance, but not a wind you detect this way: c is isotropic at leading order in this reading. Principle demo."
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
        hudLine: S("Universo → … → átomo → Planck (zoom amplio → 2–3 disfenoides)", "Universe → … → atom → Planck (wide zoom → 2–3 disphenoids)"),
        doing: S(
          "Un viaje continuo de escala: del cosmos a la red mínima.",
          "One continuous scale trip: from the cosmos to the minimal lattice."
        ),
        more: S(
          "Un solo zoom continuo: del universo a la red de Planck. Play o la barra cambian la escala; no saltas entre mundos distintos, te acercas por el mismo modelo.\n\nEn Tierra–Luna verás el mismo tipo de empuje de presión que en Macro · 2 cuerpos. Más abajo aparecen bosque, hoja, átomo y, al final, la malla.\n\nEs un relato Powers of Ten didáctico: comprime distancias enormes para que quepan en pantalla. No es un mapa calibrado del cosmos.",
          "One continuous zoom: from the universe to the Planck lattice. Play or the bar change the scale; you do not hop between separate worlds, you approach through the same model.\n\nAt Earth–Moon you will see the same kind of pressure push as Macro · 2 bodies. Lower down come forest, leaf, atom and, at the end, the mesh.\n\nThis is a didactic Powers of Ten story: it compresses huge distances to fit on screen. Not a calibrated map of the cosmos."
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
        more: S(
          "Una onda de gravedad atraviesa un detector en L: un brazo se alarga un poco y el otro se acorta (o al revés, según el modo plus/cruz).\n\nAbajo se muestra |ΔL/L| — el tamaño relativo del estirón — y si ese residuo «cabe» en una cota de contraste (verde).\n\nEs una maqueta para entender polarización y cotas, no un LIGO calibrado ni una detección real.",
          "A gravity wave crosses an L-shaped detector: one arm lengthens a little and the other shortens (or the reverse, depending on plus/cross mode).\n\nBelow you see |ΔL/L| — the relative size of the stretch — and whether that residual «fits» a contrast bound (green).\n\nThis is a model to understand polarization and bounds, not a calibrated LIGO and not a real detection."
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
        more: contrast
          ? S(
              "Dos dibujos a la vez. Gris: lectura TUEP — la red de espacio no se estira; las galaxias se alejan por ella.\n\nRosa: el dibujo habitual del consenso («el espacio crece»). No afirmamos que TUEP gane: solo contrastamos visualmente dos relatos.\n\nÚsalo para preguntar qué se mide de verdad (distancias, corrimiento al rojo) y qué es interpretación.",
              "Two drawings at once. Grey: TUEP reading — the space lattice does not stretch; galaxies recede through it.\n\nPink: the usual consensus drawing («space grows»). We do not claim TUEP wins: we only contrast two stories visually.\n\nUse it to ask what is really measured (distances, redshift) and what is interpretation."
            )
          : S(
              "En esta lectura el tablero (la red) no se hincha. Las galaxias se alejan por un espacio que sigue ahí; la luz de las que se van llega más roja.\n\nLas flechas marcan el alejamiento. El destello enrojecido es la señal de una fuente que se aleja.\n\nContrasta con la idea popular de «espacio que se estira». Hipótesis abierta, no cosmología cerrada.",
              "In this reading the board (the lattice) does not inflate. Galaxies recede through space that stays there; light from receding sources arrives redder.\n\nArrows mark recession. The reddened flash is the signal from a source moving away.\n\nContrast that with the popular idea of «stretching space». Open hypothesis, not closed cosmology."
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
    wellParabola: S("hipótesis TUEP (interior)", "TUPS hypothesis (interior)"),
    wellBrakes: S("sin dato empírico dentro", "no empirical data inside"),
    wellApex: S("ondas ↓ · no vuelven ↑", "waves ↓ · no return ↑"),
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
