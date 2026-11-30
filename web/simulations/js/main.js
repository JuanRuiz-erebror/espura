import { createEngine } from "./engine.js";
import { createWorldMesh, FieldMode } from "./worldMesh.js";
import { createGravityFog } from "./gravityFog.js";
import { createHorizonWell } from "./horizonWell.js";
import { createGwavesField } from "./gwavesField.js";
import { createAtomField } from "./atomField.js";
import { createCollideField } from "./collideField.js";
import { createFalsifyPanel } from "./falsifyPanel.js";
import {
  createCCapField,
  createDilationField,
  createSigmaField,
  createEntangleField,
  createDarkMatterField,
  createInertiaField,
  createMichelsonField,
  createCascadeField,
  createPolDetectField,
  createCosmosField,
} from "./tuepBridges.js";

const viewport = document.getElementById("viewport");
const hudTitle = document.getElementById("hud-title");
const hudLine = document.getElementById("hud-line");
const tauBadge = document.getElementById("tau-badge");
const dockOpts = document.getElementById("dock-opts");
const atomTools = document.getElementById("atom-tools");
const atomPauseBtn = document.getElementById("atom-pause-btn");
const bridgeSub = document.getElementById("bridge-sub");
const bridgeSubKicker = document.getElementById("bridge-sub-kicker");
const bridgeSubHint = document.getElementById("bridge-sub-hint");
const bridgeSubOpts = document.getElementById("bridge-sub-opts");
const collideSide = document.getElementById("collide-side");
const collideLegend = document.getElementById("collide-legend");
const collidePhase = document.getElementById("collide-phase");
const collideDetail = document.getElementById("collide-detail");
const collideProducts = document.getElementById("collide-products");
const simLegend = document.getElementById("sim-legend");
const simLegendWhat = document.getElementById("sim-legend-what");
const simLegendKeys = document.getElementById("sim-legend-keys");
const simLegendNote = document.getElementById("sim-legend-note");
const simLiveEq = document.getElementById("sim-live-eq");
const simLiveEqBody = document.getElementById("sim-live-eq-body");
const secOpts = document.getElementById("sec-opts");
const secOptsLabel = document.getElementById("sec-opts-label");
const secTools = document.getElementById("sec-tools");
const secBridgeSub = document.getElementById("sec-bridge-sub");
const secCollide = document.getElementById("sec-collide");
const secLive = document.getElementById("sec-live");
const secLegend = document.getElementById("sec-legend");
const scaleBtns = [...document.querySelectorAll(".scale-btn")];

const engine = createEngine(viewport);
engine.scene.fog = null;

/** Escala de Planck: malla de tets. Átomo / macro: sin tets. */
const SCALE_MESH = {
  min: { n: 220_000, tetMul: 1.15, ballR: 13.5 },
};

const world = createWorldMesh(engine, {
  targetCount: SCALE_MESH.min.n,
  ballR: SCALE_MESH.min.ballR,
});
world.rebuild(SCALE_MESH.min.n, {
  tetMul: SCALE_MESH.min.tetMul,
  ballR: SCALE_MESH.min.ballR,
});

const fog = createGravityFog(engine);
const well = createHorizonWell(engine);
const gwaves = createGwavesField(engine);
const atomView = createAtomField(engine);
const collide = createCollideField(engine);
const cCap = createCCapField(engine);
const dilation = createDilationField(engine);
const sigmaField = createSigmaField(engine);
const entangle = createEntangleField(engine);
const darkMatter = createDarkMatterField(engine);
const inertia = createInertiaField(engine);
const michelson = createMichelsonField(engine);
const cascade = createCascadeField(engine);
const polDetect = createPolDetectField(engine);
const cosmos = createCosmosField(engine);
const stage = document.querySelector(".stage");
const simMain = document.getElementById("sim-main");
const falsify = createFalsifyPanel(simMain || stage || viewport.parentElement);

/** Orbitales espaciales nℓ (un chip por subcapa; m=0 como forma canónica). */
const ORBITALS = [
  { id: "100", label: "(1,0,0)", n: 1, l: 0, m: 0 },
  { id: "200", label: "(2,0,0)", n: 2, l: 0, m: 0 },
  { id: "210", label: "(2,1,0)", n: 2, l: 1, m: 0 },
  { id: "300", label: "(3,0,0)", n: 3, l: 0, m: 0 },
  { id: "310", label: "(3,1,0)", n: 3, l: 1, m: 0 },
  { id: "320", label: "(3,2,0)", n: 3, l: 2, m: 0 },
  { id: "400", label: "(4,0,0)", n: 4, l: 0, m: 0 },
  { id: "410", label: "(4,1,0)", n: 4, l: 1, m: 0 },
  { id: "420", label: "(4,2,0)", n: 4, l: 2, m: 0 },
  { id: "430", label: "(4,3,0)", n: 4, l: 3, m: 0 },
];

/** Tipos de onda en escala de Planck (regímenes TUEP del mismo campo σᵢⱼ) */
const MIN_WAVES = [
  {
    id: "travel",
    label: "Viajero · luz",
    hint: "cos(kx−ωτ) · ω=ck · Eq. 8 (Ax. V–VI)",
    what: "Tren de onda plano que avanza a c ≡ ℓ_P/Δτ sobre la malla rígida de disfenoides (sin mover vértices).",
    keys: [
      { color: "#9ad7ff", label: "Cresta = tensión (+) en caras/aristas" },
      { color: "#e85a9a", label: "Valle = distensión (−)" },
      { color: "#7a90a0", label: "Malla fija · ẋᵥ = 0" },
    ],
  },
  {
    id: "radial",
    label: "Radial",
    hint: "(1/r) sin(kr−ωτ) · frente esférico viajero · ω=ck",
    what: "Frente esférico que se propaga desde un centro: misma c, amplitud ~1/r en la red fija.",
    keys: [
      { color: "#9ad7ff", label: "Frente saliente (tensión)" },
      { color: "#e85a9a", label: "Distensión tras el frente" },
      { color: "#7a90a0", label: "Envolvente 1/r · ω = c k" },
    ],
  },
  {
    id: "coil",
    label: "Enrollado",
    hint: "Tren que se enrolla · camino a figura/nudo (Ax. I, ap. 05)",
    what: "Tren de onda que se enrolla en la malla: camino didáctico hacia figura/nudo (masa) a escala atómica.",
    keys: [
      { color: "#c4a0ff", label: "Espiral / enrollado del tren" },
      { color: "#e8a45a", label: "Concentración → idea de nudo" },
      { color: "#7a90a0", label: "Misma red · solo cambia el régimen σᵢⱼ" },
    ],
  },
  {
    id: "stand",
    label: "Estacionaria",
    hint: "j₀(kr)cos(ωτ) · nodos = cáscaras · puente a orbitales",
    what: "Onda estacionaria con nodos en cáscaras: puente visual hacia orbitales nℓ en la escala atómica.",
    keys: [
      { color: "#8ec4d6", label: "Vientres = oscilación de tensión" },
      { color: "#2a3a48", label: "Nodos = cáscaras quietas" },
      { color: "#e8a45a", label: "Puente a orbitales atómicos" },
    ],
  },
];

const state = {
  scale: "min",
  orbitalId: "100",
  pol: 0,
  meshKey: "min",
  minWave: "coil",
  /** @type {"bodies" | "well" | "gwaves"} */
  macroMode: "bodies",
  gwPol: 0,
  /** @type {"atom" | "collide"} */
  atomView: "atom",
  /** Congela átomo y colisión */
  paused: false,
  /** @type {"ccap" | "dilation" | "sigma" | "entangle" | "dark"} */
  bridgeMode: "ccap",
  /** @type {"P" | "h" | "dip" | "strong"} */
  sigmaRegime: "P",
  /** @type {null | "h+" | "hx"} */
  polLock: null,
  /** @type {"tuep" | "contrast"} */
  cosmosMode: "tuep",
};

const BRIDGE_MODES = [
  {
    id: "ccap",
    title: "Tope c",
    sub: "Nada más rápido que la luz",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="4" y="18" width="5" height="4" rx="0.6" fill="#8ec4d6"/><rect x="11" y="18" width="5" height="4" rx="0.6" fill="#3a6a80"/><rect x="18" y="18" width="5" height="4" rx="0.6" fill="#2a3a48"/><rect x="25" y="18" width="5" height="4" rx="0.6" fill="#2a3a48"/><circle cx="6.5" cy="10" r="2.2" fill="#7ec8e0"/><circle cx="14" cy="8" r="1.6" fill="#e85a9a" opacity="0.55"/></svg>`,
  },
  {
    id: "dilation",
    title: "Dilatación τ",
    sub: "Relojes que no van igual",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="11" cy="15" r="5" fill="none" stroke="#e8a45a" stroke-width="1.6"/><circle cx="25" cy="15" r="5" fill="none" stroke="#5ec4e0" stroke-width="1.6"/><line x1="11" y1="15" x2="11" y2="11" stroke="#e8a45a" stroke-width="1.4"/><line x1="25" y1="15" x2="27" y2="12" stroke="#5ec4e0" stroke-width="1.4"/><rect x="8" y="4" width="20" height="2.2" rx="1" fill="#ffe8b0"/></svg>`,
  },
  {
    id: "sigma",
    title: "4 fuerzas",
    sub: "Una red, cuatro caras",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="4" fill="#e8a45a"/><ellipse cx="18" cy="14" rx="10" ry="5" fill="none" stroke="#c46ad0" stroke-width="1.4"/><ellipse cx="18" cy="14" rx="5" ry="10" fill="none" stroke="#8ec4d6" stroke-width="1.3"/></svg>`,
  },
  {
    id: "entangle",
    title: "Entrelazo τ",
    sub: "Dos sitios, un mismo latido",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="10" cy="14" r="4.5" fill="none" stroke="#e8a45a" stroke-width="1.8"/><circle cx="26" cy="14" r="4.5" fill="none" stroke="#5ec4e0" stroke-width="1.8"/><path d="M15 14 H21" stroke="#6a8090" stroke-width="1.3" stroke-dasharray="2 2"/><circle cx="18" cy="6" r="2" fill="#ffe8b0"/></svg>`,
  },
  {
    id: "dark",
    title: "Materia oscura",
    sub: "Empuja sin brillar",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="3" fill="#e8a45a"/><circle cx="18" cy="14" r="9" fill="none" stroke="#3a6a80" stroke-width="1.6" opacity="0.85"/><circle cx="27" cy="8" r="1.1" fill="#f0f6ff"/><circle cx="9" cy="20" r="0.9" fill="#f0f6ff"/></svg>`,
  },
  {
    id: "inertia",
    title: "Inercia",
    sub: "Cuesta más mover lo «pesado»",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="3" y="18" width="4" height="3" rx="0.5" fill="#2a3a48"/><rect x="9" y="18" width="4" height="3" rx="0.5" fill="#c46ad0"/><rect x="15" y="18" width="4" height="3" rx="0.5" fill="#e8a45a"/><rect x="21" y="18" width="4" height="3" rx="0.5" fill="#c46ad0"/><rect x="27" y="18" width="4" height="3" rx="0.5" fill="#2a3a48"/><circle cx="17" cy="10" r="3.2" fill="none" stroke="#e8a45a" stroke-width="1.8"/><path d="M22 10 H30" stroke="#7ec8e0" stroke-width="1.5" marker-end="url(#a)"/></svg>`,
  },
  {
    id: "michelson",
    title: "Michelson",
    sub: "Misma luz, dos caminos",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="8" y="13" width="18" height="2" fill="#e8a45a"/><rect x="16" y="5" width="2" height="18" fill="#5ec4e0"/><circle cx="8" cy="14" r="2" fill="#c9b08a"/><circle cx="26" cy="14" r="1.4" fill="#ffe0a0"/><circle cx="17" cy="5" r="1.4" fill="#9ad7ff"/></svg>`,
  },
  {
    id: "cascade",
    title: "Cascada",
    sub: "Zoom: celda → átomo → astro",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="3" y="18" width="3" height="3" fill="#3a6a80"/><rect x="7" y="18" width="3" height="3" fill="#2a3a48"/><circle cx="18" cy="14" r="2" fill="#e8a45a"/><ellipse cx="18" cy="14" rx="6" ry="3" fill="none" stroke="#8ec4d6" stroke-width="1.2"/><circle cx="28" cy="10" r="4" fill="none" stroke="#5ec4e0" stroke-width="1.3" opacity="0.7"/></svg>`,
  },
  {
    id: "poldet",
    title: "Ondas G",
    sub: "Estirón que un detector siente",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="12" cy="14" r="5" fill="none" stroke="#e8a45a" stroke-width="1.4"/><path d="M12 9 V19 M9 14 H15" stroke="#c46ad0" stroke-width="1.2"/><path d="M22 18 H32 M22 18 V8" stroke="#c9b08a" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  },
  {
    id: "cosmos",
    title: "Universo",
    sub: "Espacio fijo · galaxias se alejan",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="2" fill="#7ec8e0"/><circle cx="10" cy="10" r="1.3" fill="#e8a45a"/><circle cx="26" cy="9" r="1.1" fill="#e8a45a"/><circle cx="27" cy="18" r="1.4" fill="#e85a9a"/><circle cx="9" cy="19" r="1.2" fill="#c9b08a"/><circle cx="18" cy="14" r="8" fill="none" stroke="#3a6a80" stroke-width="1.2" opacity="0.8"/></svg>`,
  },
];

const SIGMA_REGIMES = [
  {
    id: "P",
    title: "Gravedad",
    sub: "El espacio empuja",
    idea: "La gravedad aquí no es un «tirón» a distancia: el espacio empuja hacia donde hay menos presión.",
    what: "El núcleo concentra tensión y abre un valle. Las flechas muestran ese empuje. Hipotético.",
    keys: [
      { color: "#e8a45a", label: "Zona más tensa (ámbar)" },
      { color: "#5ec4e0", label: "Valle de menos presión (cian)" },
      { color: "#92d0de", label: "Flechas = hacia dónde empuja" },
    ],
    hud: "Mira las flechas: empujan hacia el valle",
  },
  {
    id: "h",
    title: "Ondas G",
    sub: "Estirón cruzado",
    idea: "Una onda de gravedad estira el espacio en una dirección y lo comprime en la perpendicular — sin mover los puntos de la red.",
    what: "Ves un patrón cruzado que late. Es la misma idea que un detector tipo LIGO buscaría, dibujada en la malla. Hipotético.",
    keys: [
      { color: "#e8a45a", label: "Dirección estirada (+)" },
      { color: "#5ec4e0", label: "Dirección comprimida (−)" },
      { color: "#c46ad0", label: "Patrón cruzado de la onda" },
    ],
    hud: "Observa el pulso cruzado en la malla",
  },
  {
    id: "dip",
    title: "Electromagnetismo",
    sub: "Dos polos que se llaman",
    idea: "Como un imán o una carga: dos extremos opuestos en la misma red.",
    what: "No sustituye las ecuaciones de Maxwell; solo muestra la idea de un «más» y un «menos» que oscilan juntos. Hipotético.",
    keys: [
      { color: "#e8a45a", label: "Polo +" },
      { color: "#5ec4e0", label: "Polo −" },
      { color: "#92d0de", label: "Campo entre ambos" },
    ],
    hud: "Los polos ± oscilan uno frente al otro",
  },
  {
    id: "strong",
    title: "Fuerte",
    sub: "Solo actúa muy cerca",
    idea: "Esta interacción es intensa pero de corto alcance: apenas un anillo alrededor del nudo.",
    what: "Fuera de ese anillo la red casi no se entera. Lectura didáctica del «pegamento» nuclear. Hipotético.",
    keys: [
      { color: "#ff9060", label: "Anillo = solo aquí actúa" },
      { color: "#e8a45a", label: "Núcleo muy tenso" },
      { color: "#4a5a68", label: "Lejos ≈ apagado" },
    ],
    hud: "La tensión solo existe cerca del nudo",
  },
];

const MACRO_MODES = [
  {
    id: "bodies",
    title: "2 cuerpos",
    sub: "Empuje por subpresión",
    thumb: () => `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="12" cy="14" r="4.2" fill="#e8a45a"/><circle cx="24" cy="14" r="3.4" fill="#e8a45a"/><path d="M4 14 H8 M28 14 H32 M18 4 V8 M18 20 V24" stroke="#7ec8e0" stroke-width="1.6" stroke-linecap="round"/><path d="M6 10 L8 14 L6 18 M30 10 L28 14 L30 18 M15 6 L18 8 L21 6 M15 22 L18 20 L21 22" fill="none" stroke="#7ec8e0" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  },
  {
    id: "well",
    title: "Agujero negro",
    sub: "Valle extremo · luz atrapada",
    thumb: () => `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="10" fill="none" stroke="#3a6a80" stroke-width="1.2" opacity="0.7"/><circle cx="18" cy="14" r="6.5" fill="none" stroke="#e8b86a" stroke-width="1.8"/><circle cx="18" cy="14" r="3.2" fill="#0a1018"/><circle cx="18" cy="14" r="1.6" fill="#ffb060"/><circle cx="26" cy="8" r="1.1" fill="#f0f6ff"/><circle cx="10" cy="20" r="0.9" fill="#8ecfff" opacity="0.85"/></svg>`,
  },
  {
    id: "gwaves",
    title: "Ondas gravitatorias",
    sub: "Cuadrupolo h₊ / hₓ",
    thumb: () => `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><ellipse cx="18" cy="14" rx="12" ry="5" fill="none" stroke="#8ec4d6" stroke-width="1.3" opacity="0.55"/><ellipse cx="18" cy="14" rx="8" ry="9" fill="none" stroke="#c46ad0" stroke-width="1.4" opacity="0.75"/><ellipse cx="18" cy="14" rx="4" ry="11" fill="none" stroke="#e8a45a" stroke-width="1.5"/><circle cx="18" cy="14" r="1.8" fill="#fff0c8"/></svg>`,
  },
];

const L_SHELL = ["s", "p", "d", "f"];

/** Notación espectroscópica de subcapa: 3s, 3p, 3d… */
function orbitalSpectro(n, l) {
  const L = L_SHELL[l] || `ℓ${l}`;
  return `${n}${L}`;
}

/** Capacidad: cada orbital espacial admite 2 e⁻ (↑↓); la subcapa 2(2ℓ+1). */
function orbitalElectrons(l) {
  const perOrbital = 2;
  const subshell = 2 * (2 * l + 1);
  const L = L_SHELL[l] || `ℓ${l}`;
  return { perOrbital, subshell, L };
}

/**
 * Didáctico SpaXium→TUEP: nº de figuras-nudo ≈ protones/núcleo;
 * trenes abiertos en la cáscara ≈ electrones (2 por orbital espacial ↑↓).
 */
function orbitalComposition(n, l) {
  const { perOrbital, subshell, L } = orbitalElectrons(l);
  return { protons: n, electrons: perOrbital, subshell, L };
}

function orbitalElectronLine(n, l) {
  const { protons, electrons, subshell, L } = orbitalComposition(n, l);
  return `${protons} núcleo(s) · ${electrons} e⁻ abiertos · ${L}≤${subshell}`;
}

function orbitalTypeName(n, l) {
  return `${orbitalSpectro(n, l)} · ${orbitalElectronLine(n, l)}`;
}

/** Miniatura SVG del orbital (n,ℓ,m) */
function orbitalThumbSvg(n, l, m) {
  const cx = 18;
  const cy = 14;
  const stroke = "#e8a45a";
  const fill = "rgba(196,106,208,0.35)";
  const hi = "#fff0c8";
  let body = "";

  if (l === 0) {
    const rings = n === 3 ? [4, 8, 12] : [3, 6, 9, 12];
    body = rings
      .map(
        (r, i) =>
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${i === rings.length - 1 ? stroke : "#c46ad0"}" stroke-width="1.2" opacity="${0.45 + i * 0.15}"/>`
      )
      .join("");
    body += `<circle cx="${cx}" cy="${cy}" r="2" fill="${hi}"/>`;
  } else if (l === 1) {
    const vert = m === 0;
    if (vert) {
      body = `
        <ellipse cx="${cx}" cy="${cy - 5}" rx="5" ry="6.5" fill="${fill}" stroke="${stroke}" stroke-width="1.1"/>
        <ellipse cx="${cx}" cy="${cy + 5}" rx="5" ry="6.5" fill="${fill}" stroke="${stroke}" stroke-width="1.1"/>
        <circle cx="${cx}" cy="${cy}" r="1.4" fill="${hi}"/>`;
    } else {
      body = `
        <ellipse cx="${cx - 5}" cy="${cy}" rx="6.5" ry="5" fill="${fill}" stroke="${stroke}" stroke-width="1.1"/>
        <ellipse cx="${cx + 5}" cy="${cy}" rx="6.5" ry="5" fill="${fill}" stroke="${stroke}" stroke-width="1.1"/>
        <circle cx="${cx}" cy="${cy}" r="1.4" fill="${hi}"/>`;
    }
  } else if (l === 2) {
    const rot = m === 0 ? 0 : m === 1 ? 25 : 45;
    body = `
      <g transform="rotate(${rot} ${cx} ${cy})">
        <ellipse cx="${cx}" cy="${cy - 5.5}" rx="3.2" ry="5.5" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy + 5.5}" rx="3.2" ry="5.5" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
        <ellipse cx="${cx - 5.5}" cy="${cy}" rx="5.5" ry="3.2" fill="${fill}" stroke="#8ec4d6" stroke-width="1"/>
        <ellipse cx="${cx + 5.5}" cy="${cy}" rx="5.5" ry="3.2" fill="${fill}" stroke="#8ec4d6" stroke-width="1"/>
      </g>
      <circle cx="${cx}" cy="${cy}" r="1.3" fill="${hi}"/>`;
  } else {
    const petals = 6 + Math.min(2, m);
    const parts = [];
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2;
      const px = cx + Math.cos(a) * 5.8;
      const py = cy + Math.sin(a) * 5.8;
      parts.push(
        `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="2.4" ry="4.2" transform="rotate(${((a * 180) / Math.PI + 90).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${fill}" stroke="${i % 2 ? stroke : "#c46ad0"}" stroke-width="0.9"/>`
      );
    }
    body = parts.join("") + `<circle cx="${cx}" cy="${cy}" r="1.5" fill="${hi}"/>`;
  }

  return `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/>${body}</svg>`;
}

function setHud(title, line) {
  hudTitle.textContent = title;
  hudLine.textContent = line;
}

/**
 * Leyenda fija por sim: idea en lenguaje claro + detalle + claves de color.
 * @param {{ idea?: string, what: string, keys?: { color: string, label: string }[], note?: string } | null} cfg
 */
function setSimLegend(cfg) {
  if (!simLegend) return;
  if (!cfg) {
    simLegend.hidden = true;
    if (secLegend) secLegend.hidden = true;
    return;
  }
  simLegend.hidden = false;
  if (secLegend) secLegend.hidden = false;
  if (simLegendWhat) {
    const idea = cfg.idea
      ? `<strong class="sim-legend__idea">${cfg.idea}</strong>`
      : "";
    const detail = cfg.what ? `<span class="sim-legend__detail">${cfg.what}</span>` : "";
    simLegendWhat.innerHTML = idea && detail ? `${idea} ${detail}` : idea || detail;
  }
  if (simLegendKeys) {
    simLegendKeys.innerHTML = (cfg.keys || [])
      .map(
        (k) =>
          `<li><span class="sim-legend__swatch" style="background:${k.color}"></span><span>${k.label}</span></li>`
      )
      .join("");
  }
  if (simLegendNote) {
    simLegendNote.textContent = cfg.note || "Hipótesis TUEP · didáctico · no validado";
  }
}

/** Ecuaciones didácticas en vivo (pocas, actualizadas con el estado). */
function setLiveEq(htmlOrNull) {
  if (!simLiveEq || !simLiveEqBody) return;
  if (!htmlOrNull) {
    simLiveEq.hidden = true;
    simLiveEqBody.innerHTML = "";
    if (secLive) secLive.hidden = true;
    return;
  }
  simLiveEq.hidden = false;
  if (secLive) secLive.hidden = false;
  simLiveEqBody.innerHTML = htmlOrNull;
}

function fmt(n, d = 2) {
  return Number(n).toFixed(d);
}

function paintLiveEq(tau) {
  if (state.scale === "falsify") {
    setLiveEq(null);
    return;
  }
  if (state.scale === "min") {
    const wave = MIN_WAVES.find((w) => w.id === state.minWave) || MIN_WAVES[0];
    setLiveEq(
      `<div><code>c ≡ ℓ_P / Δτ</code></div>` +
        `<div><code>E = 𝒯 · c²</code></div>` +
        `<div>modo · ${wave.label}</div>` +
        `<div>τ = ${tau}</div>`
    );
    return;
  }
  if (state.scale === "atom") {
    const orb = ORBITALS.find((o) => o.id === state.orbitalId) || ORBITALS[0];
    const { protons, electrons } = orbitalComposition(orb.n, orb.l);
    setLiveEq(
      `<div class="eq-line"><code>nℓ → ${orbitalSpectro(orb.n, orb.l)}</code></div>` +
        `<div class="eq-line"><strong>núcleo</strong> ≈${protons} · figura enrollada (concentra 𝒯)</div>` +
        `<div class="eq-line"><strong>e⁻</strong> ≈${electrons} · trenes abiertos (expulsan presión)</div>` +
        `<div class="eq-line muted">«carga» = tensión del Espacio alrededor · no bolitas</div>` +
        `<div class="eq-line muted">SpaXium → TUEP · ẋᵥ=0 · τ=${tau}${state.paused ? " · pausa" : ""}</div>`
    );
    return;
  }
  if (state.scale === "macro" && state.macroMode === "well") {
    const m = well.getLiveMath?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const elevDeg = (Math.asin(Math.min(1, m.elev)) * 180) / Math.PI;
    setLiveEq(
      `<div><code>d²x/dλ² ≈ −(3/2) Rₛ x / r³</code></div>` +
        `<div><code>r_ph = 1.5 Rₛ</code> · <code>b_c = (3√3/2) Rₛ</code></div>` +
        `<div>2D: parábola · <code>α≈${fmt(m.alpha ?? 1, 2)}</code> frena ascenso</div>` +
        `<div>ápice bajo horizonte · no cruzan la barra</div>` +
        `<div>Rₛ ≈ ${fmt(m.rs, 2)} · elev ≈ ${fmt(elevDeg, 0)}° · τ = ${tau}</div>`
    );
    return;
  }
  if (state.scale === "macro" && state.macroMode === "gwaves") {
    const polName = ["h₊", "hₓ", "mixto"][state.gwPol] || "h₊";
    setLiveEq(
      `<div><code>h₊ / hₓ</code> · ${polName}</div>` +
        `<div>misma base P / −P → cuadrupolo</div>` +
        `<div><code>E = 𝒯 · c²</code></div>` +
        `<div>τ = ${tau}</div>`
    );
    return;
  }
  if (state.scale === "macro") {
    setLiveEq(
      `<div><code>F ~ −∇P</code> · empuje por subpresión</div>` +
        `<div><code>E = 𝒯 · c²</code></div>` +
        `<div><code>c ≡ ℓ_P / Δτ</code></div>` +
        `<div>τ = ${tau}</div>`
    );
    return;
  }
  if (state.scale === "bridges") {
    paintBridgeLiveEq(tau);
    return;
  }
  // otras escalas: el submenú de puentes no aplica
  setLiveEq(null);
}

function paintBridgeLiveEq(tau) {
  if (state.bridgeMode === "ccap") {
    const m = cCap.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>c ≡ ℓ_P / Δτ</code> = ${fmt(m.c, 3)}</div>` +
        `<div class="eq-line"><code>E = 𝒯 · c²</code> ≈ ${fmt(m.E, 3)}</div>` +
        `<div class="eq-line">frente · celda <code>n</code>=${m.nCell} · x=${fmt(m.xLegal, 2)} ℓ_P</div>` +
        `<div class="eq-line">v_legal=c · intento=${fmt(m.vGhostWant, 1)}c ${m.clipped ? "<em>recortado</em>" : ""}</div>` +
        `<div class="eq-line muted">𝒯_cresta=${fmt(m.Tcrest, 2)} · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "dilation") {
    const m = dilation.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>P_esp = P₀(1 − 2G𝒯/(r c²))</code> · Eq.13</div>` +
        `<div class="eq-line"><code>ν_loc = ν₀ √(P_esp/P₀)</code> · Eq.16</div>` +
        `<div class="eq-line">P_plano=${fmt(m.Pflat, 3)} · P_valle=${fmt(m.Pwell, 3)}</div>` +
        `<div class="eq-line">ν_plano=${fmt(m.nuFlat, 3)} · ν_valle=${fmt(m.nuWell, 3)}</div>` +
        `<div class="eq-line">ciclos ${m.cyclesFlat} vs ${m.cyclesWell} · ratio=${fmt(m.ratio, 3)}</div>` +
        `<div class="eq-line muted">𝒯=${fmt(m.T, 2)} · τ_G=${fmt(m.tauG, 1)} · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "sigma") {
    const m = sigmaField.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const reg = SIGMA_REGIMES.find((r) => r.id === m.regime) || SIGMA_REGIMES[0];
    setLiveEq(
      `<div class="eq-line"><code>σᵢⱼ = P δᵢⱼ + h₊ + hₓ + …</code></div>` +
        `<div class="eq-line">régimen · <strong>${reg.title}</strong></div>` +
        `<div class="eq-line"><code>P</code>=${fmt(m.P, 3)} · <code>h₊</code>=${fmt(m.hp, 3)} · <code>hₓ</code>=${fmt(m.hx, 3)}</div>` +
        `<div class="eq-line"><code>dip</code>=${fmt(m.dip, 3)} · <code>fuerte</code>=${fmt(m.strong, 3)}</div>` +
        `<div class="eq-line muted">ámbar=+ · cian=− · ẋᵥ=0 · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "entangle") {
    const m = entangle.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>Ψ_AB</code> sobre <code>C(τ)</code> · un modo</div>` +
        `<div class="eq-line"><code>φ_A = φ_B = ωτ</code> · corr=${fmt(m.corr, 4)}</div>` +
        `<div class="eq-line">Δx=${fmt(m.sep, 1)} ℓ_P · v_señal ≡ 0</div>` +
        `<div class="eq-line">S≈${fmt(m.S_tuep, 3)} (toy) · S_clásico=2</div>` +
        `<div class="eq-line muted">flips compartidos=${m.flips} · τ=${tau} · F6</div>`
    );
    return;
  }
  if (state.bridgeMode === "dark") {
    const m = darkMatter.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>P_esp = P₀(1 − 2G𝒯/(r c²))</code> · Eq.13</div>` +
        `<div class="eq-line"><code>g = −(1/ρ₀) ∇P_esp</code> · Eq.14</div>` +
        `<div class="eq-line">𝒯_b=${fmt(m.Tb, 2)} · 𝒯_halo=${fmt(m.Th, 2)} · r_h=${fmt(m.Rh, 2)}</div>` +
        `<div class="eq-line">r=${fmt(m.rProbe, 2)} · P_esp=${fmt(m.Pesp, 3)} · g=${fmt(m.g, 3)}</div>` +
        `<div class="eq-line">v_circ=${fmt(m.vCirc, 3)} · v_solo_b=${fmt(m.vBaryOnly, 3)}</div>` +
        `<div class="eq-line muted">halo sin trenes ópticos · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "inertia") {
    const m = inertia.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>E = 𝒯 · c²</code> = ${fmt(m.E, 3)}</div>` +
        `<div class="eq-line"><code>a ≈ F / 𝒯</code> · inercia = tensión acumulada</div>` +
        `<div class="eq-line">𝒯=${fmt(m.T, 2)} · v=${fmt(m.v, 3)}c · a=${fmt(m.a, 3)}</div>` +
        `<div class="eq-line">F=${fmt(m.Fdrive, 2)} · fase · <strong>${m.phase}</strong></div>` +
        `<div class="eq-line">redistribución vecinos=${fmt(m.redistrib, 3)}</div>` +
        `<div class="eq-line muted">sin partícula puntual · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "michelson") {
    const m = michelson.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>c ≡ ℓ_P/Δτ</code> · malla rígida</div>` +
        `<div class="eq-line">brazo · ${m.cells} celdas · L=${fmt(m.L, 2)} ℓ_P</div>` +
        `<div class="eq-line"><code>Δτ_x</code>=${fmt(m.tauX, 2)} · <code>Δτ_z</code>=${fmt(m.tauZ, 2)}</div>` +
        `<div class="eq-line"><strong>Δτ_TUEP</strong>=${fmt(m.deltaTuep, 4)} (nulo)</div>` +
        `<div class="eq-line"><em>Δτ_éter</em>=${fmt(m.deltaEther, 3)} (β=${fmt(m.vEther, 2)})</div>` +
        `<div class="eq-line muted">ida-vuelta · no éter de arrastre · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "cascade") {
    const m = cascade.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line">misma red · solo cambia el dibujo</div>` +
        `<div class="eq-line">capa · <strong>${m.scale}</strong></div>` +
        `<div class="eq-line">Planck=${fmt(m.layerPlanck, 2)} · átomo=${fmt(m.layerAtom, 2)} · macro=${fmt(m.layerMacro, 2)}</div>` +
        `<div class="eq-line">zoom ciclo=${fmt(m.zoom, 2)}</div>` +
        `<div class="eq-line muted">continuidad ontológica · hipotético · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "poldet") {
    const m = polDetect.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line"><code>σᵢⱼ ⊂ h₊, hₓ</code> · modo <strong>${m.pol}</strong></div>` +
        `<div class="eq-line"><code>h₊</code>=${fmt(m.hp, 3)} · <code>hₓ</code>=${fmt(m.hx, 3)}</div>` +
        `<div class="eq-line">|ΔL/L|=${fmt(m.dL_L, 4)} · strain=${fmt(m.strain, 3)}</div>` +
        `<div class="eq-line">residuo=${m.residual.toExponential(2)} · cota=${m.bound.toExponential(0)}</div>` +
        `<div class="eq-line">${m.withinBound ? "<strong>dentro de cota</strong>" : "<em>fuera de cota</em>"} · puente F2</div>` +
        `<div class="eq-line muted">didáctico ≠ LIGO · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "cosmos") {
    const m = cosmos.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-line">espacio · <strong>cuantizado e inmóvil</strong> (ẋᵥ=0)</div>` +
        `<div class="eq-line"><code>v ≈ H · d</code> · galaxias se alejan en la red</div>` +
        `<div class="eq-line">d=${fmt(m.d, 2)} · v≈${fmt(m.vRec, 3)}c · <code>z≈v/c</code>≈${fmt(m.z, 3)}</div>` +
        `<div class="eq-line">a≡${fmt(m.a, 1)} · malla ${m.meshMoves ? "en movimiento" : "<strong>no se estira</strong>"}</div>` +
        `<div class="eq-line muted">${m.mode === "contrast" ? "contraste consenso visible" : "lectura TUEP"} · hipotético · τ=${tau}</div>`
    );
    return;
  }
  setLiveEq(null);
}

/** Muestra/oculta el bloque de chips y actualiza su etiqueta de sección. */
function setOptsVisible(v, label) {
  dockOpts.hidden = !v;
  if (secOpts) secOpts.hidden = !v;
  if (v && label && secOptsLabel) secOptsLabel.textContent = label;
}

function clearOpts() {
  dockOpts.innerHTML = "";
  setOptsVisible(false);
  dockOpts.classList.remove("dock-opts--orbitals", "dock-opts--macro", "dock-opts--bridges");
}

function setAtomToolsVisible(v) {
  if (atomTools) atomTools.hidden = !v;
  if (secTools) secTools.hidden = !v;
  if (!v) {
    if (collideSide) collideSide.hidden = true;
    if (secCollide) secCollide.hidden = true;
  }
}

function setBridgeSubVisible(v) {
  if (!bridgeSub) return;
  bridgeSub.hidden = !v;
  if (secBridgeSub) secBridgeSub.hidden = !v;
  if (!v && bridgeSubOpts) bridgeSubOpts.innerHTML = "";
}

function paintSigmaSubmenu() {
  if (!bridgeSub || !bridgeSubOpts) return;
  bridgeSubOpts.innerHTML = "";
  if (bridgeSubKicker) bridgeSubKicker.textContent = "¿Qué cara miramos?";
  if (bridgeSubHint) {
    bridgeSubHint.textContent =
      "Es la misma red: solo cambias cómo la leemos (gravedad, onda, polo o corto alcance).";
  }
  for (const r of SIGMA_REGIMES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "chip chip--sigma-regime" + (r.id === state.sigmaRegime ? " active" : "");
    btn.innerHTML = `<span class="chip-copy"><span class="chip-type">${r.title}</span><span class="chip-shape">${r.sub}</span></span>`;
    btn.title = `${r.title} · ${r.sub}`;
    btn.addEventListener("click", () => {
      state.sigmaRegime = /** @type {typeof state.sigmaRegime} */ (r.id);
      sigmaField.setRegime(state.sigmaRegime);
      applyBridges();
    });
    bridgeSubOpts.append(btn);
  }
  setBridgeSubVisible(true);
}

/** Reloj del átomo: al pausar no avanza; al reanudar no salta. */
let atomTimeOffset = 0;
let atomFreezeAt = /** @type {number | null} */ (null);
let lastFrameT = 0;

function syncPauseBtn() {
  if (!atomPauseBtn) return;
  atomPauseBtn.textContent = state.paused ? "Reanudar" : "Pausa";
  atomPauseBtn.classList.toggle("active", state.paused);
  atomPauseBtn.setAttribute("aria-pressed", state.paused ? "true" : "false");
}

function setAtomPaused(v) {
  const next = !!v;
  if (next && !state.paused) {
    atomFreezeAt = lastFrameT;
  } else if (!next && state.paused && atomFreezeAt != null) {
    atomTimeOffset += lastFrameT - atomFreezeAt;
    atomFreezeAt = null;
  }
  state.paused = next;
  collide.setPaused(state.paused);
  syncPauseBtn();
}

function syncAtomToolButtons() {
  if (!atomTools) return;
  const collideOn = state.atomView === "collide";
  for (const btn of atomTools.querySelectorAll("[data-atom-tool]")) {
    btn.classList.toggle("active", btn.getAttribute("data-atom-tool") === state.atomView);
  }
  if (collideSide) collideSide.hidden = !collideOn;
  if (secCollide) secCollide.hidden = !collideOn;
  syncPauseBtn();
}

function setCollideLegendVisible(v) {
  if (collideSide) collideSide.hidden = !v;
  if (secCollide) secCollide.hidden = !v;
}

function paintCollideLegend() {
  if (!collideSide || collideSide.hidden) return;
  const s = collide.getStatus();
  if (collidePhase) collidePhase.textContent = s.title;
  if (collideDetail) collideDetail.textContent = s.detail;
  if (!collideProducts) return;
  collideProducts.innerHTML = s.products
    .map((p) => {
      const dim = p.active ? "1" : "0.38";
      return `<li style="opacity:${dim}"><span class="collide-legend__swatch" style="background:${p.color}"></span><div><strong>${p.harm}</strong> · ${p.name}<span>${p.me}</span></div></li>`;
    })
    .join("");
}

function addOrbitalChip(orb, active, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chip chip--orbital" + (active ? " active" : "");
  const spectro = orbitalSpectro(orb.n, orb.l);
  const { protons, electrons } = orbitalComposition(orb.n, orb.l);
  const eLine = orbitalElectronLine(orb.n, orb.l);
  btn.innerHTML = `<span class="chip-thumb" aria-hidden="true">${orbitalThumbSvg(orb.n, orb.l, orb.m)}</span><span class="chip-copy"><span class="chip-type">${spectro}</span><span class="chip-shape">${eLine}</span></span>`;
  btn.title = `${spectro} · núcleo enrollado ×${protons} · e⁻ abiertos ×${electrons}`;
  btn.addEventListener("click", onClick);
  dockOpts.append(btn);
  return btn;
}

function addChip(label, active, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chip" + (active ? " active" : "");
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  dockOpts.append(btn);
  return btn;
}

function addMacroChip(mode, active, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chip chip--orbital chip--macro" + (active ? " active" : "");
  btn.innerHTML = `<span class="chip-thumb" aria-hidden="true">${mode.thumb()}</span><span class="chip-copy"><span class="chip-type">${mode.title}</span><span class="chip-shape">${mode.sub}</span></span>`;
  btn.title = `${mode.title} · ${mode.sub}`;
  btn.addEventListener("click", onClick);
  dockOpts.append(btn);
  return btn;
}

function ensureMesh(scale) {
  // Solo escala de Planck usa malla de tets
  if (scale !== "min") return;
  const cfg = SCALE_MESH.min;
  if (state.meshKey === "min") return;
  state.meshKey = "min";
  world.rebuild(cfg.n, { tetMul: cfg.tetMul, ballR: cfg.ballR });
}

function hideAtomish() {
  atomView.hide();
  collide.hide();
}

function hideBridges() {
  cCap.hide();
  dilation.hide();
  sigmaField.hide();
  entangle.hide();
  darkMatter.hide();
  inertia.hide();
  michelson.hide();
  cascade.hide();
  polDetect.hide();
  cosmos.hide();
  setBridgeSubVisible(false);
}

function paintCosmosSubmenu() {
  if (!bridgeSub || !bridgeSubOpts) return;
  bridgeSubOpts.innerHTML = "";
  if (bridgeSubKicker) bridgeSubKicker.textContent = "Qué estás viendo";
  if (bridgeSubHint) {
    bridgeSubHint.textContent =
      "Por defecto: espacio fijo y galaxias que se alejan. Opcional: fantasma del consenso (espacio que crece) — eso no es TUEP.";
  }
  const opts = [
    {
      id: "tuep",
      title: "TUEP",
      sub: "red fija · recesión",
    },
    {
      id: "contrast",
      title: "Contraste",
      sub: "consenso ≠ TUEP",
    },
  ];
  for (const o of opts) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      "chip chip--sigma-regime" + (state.cosmosMode === o.id ? " active" : "");
    btn.innerHTML = `<span class="chip-copy"><span class="chip-type">${o.title}</span><span class="chip-shape">${o.sub}</span></span>`;
    btn.addEventListener("click", () => {
      state.cosmosMode = /** @type {"tuep" | "contrast"} */ (o.id);
      cosmos.setMode?.(state.cosmosMode);
      applyBridges();
    });
    bridgeSubOpts.append(btn);
  }
  setBridgeSubVisible(true);
}

function paintPolSubmenu() {
  if (!bridgeSub || !bridgeSubOpts) return;
  bridgeSubOpts.innerHTML = "";
  if (bridgeSubKicker) bridgeSubKicker.textContent = "Forma de la onda";
  if (bridgeSubHint) {
    bridgeSubHint.textContent =
      "Elige cómo estira la onda, o deja Auto. Luego mira si el «residuo» cabe en la cota.";
  }
  const opts = [
    { id: "auto", title: "Auto", sub: "cambia sola cada ~6 s" },
    { id: "h+", title: "Plus (h₊)", sub: "estira X, comprime Y" },
    { id: "hx", title: "Cruz (hₓ)", sub: "mismo efecto a 45°" },
  ];
  for (const o of opts) {
    const btn = document.createElement("button");
    btn.type = "button";
    const active =
      o.id === "auto"
        ? !state.polLock
        : state.polLock === o.id;
    btn.className = "chip chip--sigma-regime" + (active ? " active" : "");
    btn.innerHTML = `<span class="chip-copy"><span class="chip-type">${o.title}</span><span class="chip-shape">${o.sub}</span></span>`;
    btn.addEventListener("click", () => {
      if (o.id === "auto") {
        state.polLock = null;
        polDetect.clearPolLock?.();
      } else {
        state.polLock = /** @type {"h+" | "hx"} */ (o.id);
        polDetect.setPol?.(o.id === "h+" ? 0 : 1);
      }
      applyBridges();
    });
    bridgeSubOpts.append(btn);
  }
  setBridgeSubVisible(true);
}

function applyBridges() {
  fog.hide();
  hideAtomish();
  well.hide();
  gwaves.hide();
  hideBridges();
  engine.setDualView(null);
  world.setVisible(false);
  setAtomToolsVisible(false);
  setCollideLegendVisible(false);
  if (engine.controls) {
    engine.controls.enableRotate = true;
    engine.controls.enablePan = true;
  }
  engine.camera.fov = 48;
  engine.camera.updateProjectionMatrix();
  engine.controls.maxDistance = 28;
  engine.controls.minDistance = 2.2;

  clearOpts();
  setBridgeSubVisible(false);
  setOptsVisible(true, "Demo TUEP");
  dockOpts.classList.add("dock-opts--bridges");
  for (const mode of BRIDGE_MODES) {
    addMacroChip(mode, state.bridgeMode === mode.id, () => {
      state.bridgeMode = /** @type {typeof state.bridgeMode} */ (mode.id);
      applyBridges();
    });
  }
  addChip("Reiniciar", false, () => {
    if (state.bridgeMode === "ccap") cCap.reset(lastFrameT);
    else if (state.bridgeMode === "dilation") dilation.reset();
    else if (state.bridgeMode === "sigma") sigmaField.reset();
    else if (state.bridgeMode === "entangle") entangle.reset();
    else if (state.bridgeMode === "dark") darkMatter.reset();
    else if (state.bridgeMode === "inertia") inertia.reset(lastFrameT);
    else if (state.bridgeMode === "michelson") michelson.reset(lastFrameT);
    else if (state.bridgeMode === "cascade") cascade.reset(lastFrameT);
    else if (state.bridgeMode === "poldet") polDetect.reset(lastFrameT);
    else cosmos.reset(lastFrameT);
  });

  if (state.bridgeMode === "ccap") {
    cCap.show();
    engine.resetCamera([0, 3.2, 7.5], [0, 0.2, 0]);
    setHud(
      "Tope de la luz",
      "El destello ámbar avanza al máximo permitido · el rosa intenta ir más rápido y se corta"
    );
    setSimLegend({
      idea: "Nada puede ir más rápido que la luz: en esta idea, la luz es un «tren» que como mucho salta una casilla por tick del reloj del universo.",
      what: "Si alguien intenta ir al doble de velocidad (rosa), la red lo recorta al frente legal (ámbar). Hipotético · didáctico.",
      keys: [
        { color: "#ffe0a0", label: "Tren a velocidad de la luz (c)" },
        { color: "#e85a9a", label: "Intento más rápido (se corta)" },
        { color: "#e8a45a", label: "Casilla que está «vibrando» ahora" },
        { color: "#3a6a80", label: "Casillas ya recorridas" },
      ],
    });
  } else if (state.bridgeMode === "dilation") {
    dilation.show();
    engine.resetCamera([0, 5.0, 8.5], [0, 0.5, 0]);
    setHud(
      "Relojes que no van igual",
      "Mismo «ahora» para los dos · el del valle completa menos vueltas"
    );
    setSimLegend({
      idea: "No se estira el tiempo como un chicle: el universo comparte el mismo «ahora», pero cerca de mucha masa el ritmo local va más despacio.",
      what: "Cuenta los ciclos: el reloj del valle (cian) late menos veces que el de la llanura (ámbar). Hipotético.",
      keys: [
        { color: "#ffe8b0", label: "Mismo «ahora» global para ambos" },
        { color: "#e8a45a", label: "Reloj en zona normal (más vueltas)" },
        { color: "#5ec4e0", label: "Reloj en el valle (menos vueltas)" },
      ],
    });
  } else if (state.bridgeMode === "sigma") {
    paintSigmaSubmenu();
    const reg =
      SIGMA_REGIMES.find((r) => r.id === state.sigmaRegime) || SIGMA_REGIMES[0];
    sigmaField.show({ regime: state.sigmaRegime });
    engine.resetCamera([0.2, 4.2, 7.5], [0, 0, 0]);
    setHud(`Cuatro fuerzas · ${reg.title}`, reg.hud);
    setSimLegend({
      idea: reg.idea,
      what: reg.what,
      keys: reg.keys,
      note: "Hipotético · la red no se deforma: solo cambia la tensión · no valida el Modelo Estándar",
    });
  } else if (state.bridgeMode === "entangle") {
    entangle.show();
    engine.resetCamera([0, 3.2, 8.8], [0, 0.3, 0]);
    setHud(
      "Entrelazamiento sin cable",
      "Los dos nudos giran a la vez · el flash es un latido compartido, no un mensaje"
    );
    setSimLegend({
      idea: "Dos sitios lejanos pueden compartir un mismo «modo» del universo: cambian juntos sin mandarse una señal por el espacio.",
      what: "El tubo dorado no es un cable: es esa sincronía. No hay mensaje más rápido que la luz. Hipotético (tema del criterio F6).",
      keys: [
        { color: "#ffe8b0", label: "Latido compartido (flash)" },
        { color: "#e8a45a", label: "Nudo A" },
        { color: "#5ec4e0", label: "Nudo B" },
      ],
      note: "Didáctico · no es un experimento Bell de laboratorio",
    });
  } else if (state.bridgeMode === "dark") {
    darkMatter.show();
    engine.resetCamera([0.2, 7.4, 9.2], [0, 0, 0]);
    setHud(
      "Materia que empuja sin brillar",
      "El centro emite luz · el halo solo curva el espacio, sin fotones"
    );
    setSimLegend({
      idea: "Puede haber «masa» que dobla el espacio (y mueve las estrellas) sin emitir luz: por eso la llamamos oscura.",
      what: "Aquí el centro ámbar brilla; el anillo exterior empuja por presión pero no lanza destellos. Lectura hipotética de la materia oscura.",
      keys: [
        { color: "#e8a45a", label: "Centro que sí emite luz" },
        { color: "#ffe8b0", label: "Destellos / fotones" },
        { color: "#3a6a80", label: "Halo oscuro (sin luz)" },
        { color: "#7ec8e0", label: "Empuje del espacio" },
        { color: "#f0f6ff", label: "Trazadores en órbita" },
      ],
    });
  } else if (state.bridgeMode === "inertia") {
    inertia.show();
    engine.resetCamera([0, 3.0, 7.2], [0, 0.2, 0]);
    setHud(
      "Por qué cuesta acelerar",
      "Cuanta más tensión acumula el tren, más le cuesta ganar velocidad · al frenar se derrama a los vecinos"
    );
    setSimLegend({
      idea: "La «masa» no es una bolita mágica: es tensión acumulada. Cuanta más lleva el tren, más le cuesta acelerar — y su energía es esa tensión por c².",
      what: "Al frenar, la tensión no desaparece: se reparte por las casillas de al lado (violeta). Puente masa–energía sin partículas puntuales. Hipotético.",
      keys: [
        { color: "#e8a45a", label: "Tren / nudo (tensión concentrada)" },
        { color: "#7ec8e0", label: "Empujón para acelerar" },
        { color: "#e85a9a", label: "Freno" },
        { color: "#c46ad0", label: "Tensión que se reparte al frenar" },
      ],
    });
  } else if (state.bridgeMode === "michelson") {
    michelson.show();
    engine.resetCamera([3.2, 4.8, 5.5], [1.2, 0.1, 1.2]);
    setHud(
      "Dos caminos, mismo tiempo",
      "Brazo horizontal y vertical · en esta red tardan lo mismo en ir y volver"
    );
    setSimLegend({
      idea: "Si mandas luz por dos caminos en cruz y vuelven a la vez, la red no se comporta como el viejo «éter» que arrastraba el viento.",
      what: "Ámbar y cian hacen el mismo viaje de ida y vuelta. El fantasma rosa es lo que predeciría un éter clásico (tiempos distintos). TUEP no es ese éter. Hipotético.",
      keys: [
        { color: "#e8a45a", label: "Camino horizontal" },
        { color: "#5ec4e0", label: "Camino vertical" },
        { color: "#e85a9a", label: "Predicción del éter antiguo (≠)" },
        { color: "#b8d4a8", label: "Misma duración → franja estable" },
      ],
      note: "Didáctico · no es el experimento histórico recalculado al milímetro",
    });
  } else if (state.bridgeMode === "cascade") {
    cascade.show();
    engine.resetCamera([0, 4.2, 6.8], [0, 0.2, 0]);
    setHud(
      "Un solo espacio, tres zooms",
      "Primero casillas · luego un átomo · luego un valle grande — misma escena"
    );
    setSimLegend({
      idea: "No hace falta inventar tres mundos distintos: al «acercarte» ves casillas, luego un átomo, luego un valle gravitatorio — siempre el mismo espacio.",
      what: "La demo solo cambia qué dibuja; no es un zoom de telescopio real. Argumento de continuidad (hipotético).",
      keys: [
        { color: "#9ad7ff", label: "Escala mínima · casillas" },
        { color: "#e8a45a", label: "Escala atómica · nudo + órbitas" },
        { color: "#5ec4e0", label: "Escala grande · valle de presión" },
      ],
    });
  } else if (state.bridgeMode === "poldet") {
    paintPolSubmenu();
    if (state.polLock === "h+") polDetect.setPol?.(0);
    else if (state.polLock === "hx") polDetect.setPol?.(1);
    else polDetect.clearPolLock?.();
    polDetect.show();
    engine.resetCamera([0.4, 5.5, 6.2], [0.6, 0, 0.6]);
    setHud(
      "Onda de gravedad + detector",
      "La L estira y comprime · abajo comparas el residuo con una cota (idea tipo F2)"
    );
    setSimLegend({
      idea: "Una onda de gravedad estira el espacio; un detector en forma de L nota que un brazo se alarga y el otro se acorta.",
      what: "El número |ΔL/L| es ese estirón. El «residuo» es lo que queda tras restar la forma esperada; si cabe en la cota, la demo lo marca en verde. Puente visual a contrastes tipo F2 — no es LIGO. Hipotético.",
      keys: [
        { color: "#e8a45a", label: "Modo plus · estira en cruz" },
        { color: "#c46ad0", label: "Modo cruz · girado 45°" },
        { color: "#c9b08a", label: "Detector en L" },
        { color: "#b8d4a8", label: "Dentro de la cota" },
      ],
      note: "Didáctico · la cota es ficticia · hipotético",
    });
  } else {
    paintCosmosSubmenu();
    cosmos.setMode?.(state.cosmosMode);
    cosmos.show();
    engine.resetCamera([0.2, 5.8, 7.2], [0, 0.1, 0]);
    const contrast = state.cosmosMode === "contrast";
    setHud(
      "Universo · espacio estacionario",
      contrast
        ? "Malla real fija · el fantasma rosa es el «espacio que crece» del consenso (≠ TUEP)"
        : "La red no se mueve · las galaxias se alejan por ella · por eso la luz llega más roja"
    );
    setSimLegend({
      idea: "En TUEP el espacio está cuantizado y es inmóvil. El corrimiento al rojo no viene de estirar el espacio, sino de que las galaxias se alejan unas de otras dentro de esa red.",
      what: contrast
        ? "El tablero gris sigue fijo; el fantasma rosa imita la expansión del consenso para contrastar. Hipotético · cosmología aún abierta en el informe."
        : "Las flechas cian son velocidad de alejamiento (v∝d). El destello se enrojece al venir de una fuente que se aleja. a≡1 · ẋᵥ=0. Hipotético.",
      keys: [
        { color: "#7ec8e0", label: "Tú (observador)" },
        { color: "#2a4050", label: "Red cuantizada fija (no se estira)" },
        { color: "#e8a45a", label: "Galaxia que se aleja en la red" },
        { color: "#9ad7ff", label: "Flecha = dirección del alejamiento" },
        { color: "#e85a9a", label: contrast ? "Fantasma consenso (≠ TUEP)" : "Luz enrojecida por recesión" },
      ],
      note: "Didáctico · hipotético · no es cosmología cerrada del informe",
    });
  }
  paintBridgeLiveEq(engine.tau ?? 0);
}

function applyMin() {
  fog.hide();
  hideAtomish();
  well.hide();
  gwaves.hide();
  hideBridges();
  engine.setDualView(null);
  world.setVisible(true);
  setAtomToolsVisible(false);
  setCollideLegendVisible(false);
  clearOpts();
  setOptsVisible(true, "Tipo de tren");
  const wave = MIN_WAVES.find((w) => w.id === state.minWave) || MIN_WAVES[2];
  for (const w of MIN_WAVES) {
    addChip(w.label, w.id === wave.id, () => {
      state.minWave = w.id;
      applyMin();
    });
  }
  engine.camera.fov = 60;
  engine.camera.updateProjectionMatrix();
  engine.controls.maxDistance = 120;
  engine.controls.minDistance = 4.0;
  engine.resetCamera([24.5, 14.2, 26.5], [0, 0, 0]);

  // Misma malla rígida; solo cambia el régimen del campo (hipotético / didáctico)
  if (wave.id === "travel") {
    // ω = c k (c≡1): cos(kx − ωτ) como Eq. 8
    world.setField({
      mode: FieldMode.WAVE_PLANE,
      amp: 1.4,
      k: 2.0,
      omega: 2.0,
      colorMode: 2,
      opacity: 0.95,
      nuclear: 0,
    });
  } else if (wave.id === "radial") {
    // ω = c k con c≡1 (Ax. V); envolvente 1/r
    world.setField({
      mode: FieldMode.WAVE_RADIAL,
      amp: 1.55,
      k: 2.15,
      omega: 2.15,
      colorMode: 2,
      opacity: 0.95,
      nuclear: 0,
    });
  } else if (wave.id === "stand") {
    // j₀(kr) cos(ωτ): nodos = cáscaras fijas
    world.setField({
      mode: FieldMode.WAVE_STANDING,
      amp: 1.6,
      k: 2.4,
      omega: 2.0,
      colorMode: 2,
      opacity: 0.95,
      nuclear: 0,
    });
  } else {
    world.setField({
      mode: FieldMode.WAVE_SERPENTINE,
      amp: 4.0,
      k: 1.25,
      omega: 3.4,
      colorMode: 2,
      opacity: 1.0,
      nuclear: 0,
    });
  }
  setHud("Escala de Planck · " + wave.label, wave.hint);
  setSimLegend({
    what: wave.what,
    keys: wave.keys,
  });
}

/** Encaja el átomo en pantalla con margen (según radio de cáscara n,ℓ). */
function fitAtomCamera(n, l) {
  engine.camera.fov = 48;
  engine.camera.updateProjectionMatrix();
  engine.controls.maxDistance = 36;
  engine.controls.minDistance = 1.6;

  const R = atomView.shellRadius(n, l);
  const margin = 1.42; // aire alrededor del átomo
  const vFov = (engine.camera.fov * Math.PI) / 180;
  const aspect = Math.max(engine.camera.aspect || 1, 0.35);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
  const fitFov = Math.min(vFov, hFov);
  const dist = (R * margin) / Math.sin(fitFov / 2);

  // Dirección fija de vista (no salta el ángulo al cambiar orbital)
  const dir = [0.72, 0.48, 0.92];
  const len = Math.hypot(dir[0], dir[1], dir[2]) || 1;
  const pos = dir.map((c) => (c / len) * dist);
  engine.resetCamera(pos, [0, 0, 0]);
}

function applyAtom() {
  fog.hide();
  well.hide();
  gwaves.hide();
  hideBridges();
  engine.setDualView(null);
  world.setVisible(false);
  clearOpts();
  setAtomToolsVisible(true);
  syncAtomToolButtons();

  engine.camera.fov = 48;
  engine.camera.updateProjectionMatrix();
  engine.controls.maxDistance = 36;
  engine.controls.minDistance = 1.6;

  const orb = ORBITALS.find((o) => o.id === state.orbitalId) || ORBITALS[0];
  const { protons, electrons } = orbitalComposition(orb.n, orb.l);

  // Siempre el átomo de la vista (también en colisión)
  atomView.show({
    n: orb.n,
    l: orb.l,
    m: orb.m,
    omega: 14,
    protons,
    electrons,
  });
  fitAtomCamera(orb.n, orb.l);

  if (state.atomView === "collide") {
    setOptsVisible(false);
    setCollideLegendVisible(true);
    const R = atomView.shellRadius(orb.n, orb.l);
    collide.show({
      hostAtom: true,
      radius: R,
      onDisruption: (d) => atomView.setDisruption(d),
    });
    collide.setPaused(state.paused);
    syncPauseBtn();
    paintCollideLegend();
    setHud(
      `Átomo · colisión · ${orbitalSpectro(orb.n, orb.l)}`,
      "El impacto desarma las figuras de ondas · salen armónicos · pausa cuando quieras"
    );
    setSimLegend({
      idea: "No choca una bolita con otra: se desarman figuras de ondas (SpaXium) y se liberan trenes de tensión.",
      what: "Didáctico · no es un LHC. El «núcleo» enrollado y los e⁻ abiertos se dispersan en armónicos de campo.",
      keys: [
        { color: "#e8a45a", label: "Proyectil / impacto" },
        { color: "#c46ad0", label: "Armónicos liberados" },
        { color: "#8ec4d6", label: "Restos de la nube (e⁻ abiertos)" },
      ],
      note: "Didáctico · SpaXium→TUEP · armónicos ≠ catálogo PDG · no validado",
    });
    return;
  }

  collide.hide();
  atomView.setDisruption(0);
  collide.setPaused(state.paused);
  setCollideLegendVisible(false);
  setOptsVisible(true, "Orbital");
  dockOpts.classList.add("dock-opts--orbitals");
  for (const o of ORBITALS) {
    addOrbitalChip(o, o.id === orb.id, () => {
      state.orbitalId = o.id;
      applyAtom();
    });
  }
  syncPauseBtn();
  const type = orbitalTypeName(orb.n, orb.l);
  setHud(
    `Átomo · ${type}`,
    "Núcleo = ondas enrolladas · e⁻ = trenes abiertos en la cáscara (SpaXium)"
  );
  setSimLegend({
    idea: "Según SpaXium (fuente de intuición; formalismo TUEP): no hay partículas-bolita. Protón/núcleo y electrón son figuras de ondas en el Espacio inmóvil.",
    what:
      `Orbital ${orbitalSpectro(orb.n, orb.l)}. ` +
      "El núcleo concentra tensión en el centro (figura enrollada) y sostiene la esfera del átomo y los niveles. " +
      "El electrón es un tren abierto que expulsa presión: por eso es ligero; el halo de más tensión a su alrededor es lo que llamamos (−). " +
      "La «carga» no está en la figura: es el estado de tensión del Espacio que la rodea. Hipotético.",
    keys: [
      {
        color: "#e8a45a",
        label: "Núcleo / protón · ondas enrolladas (concentran 𝒯 en el centro)",
      },
      {
        color: "#6ec0e8",
        label: "Nivel nℓ · cáscara donde puede «hacerse presente» el e⁻",
      },
      {
        color: "#a8d8f0",
        label: "Electrón · tren abierto (expulsa presión → halo −)",
      },
    ],
    note: "Intuición SpaXium · formalismo TUEP · ẋᵥ=0 · no validado",
  });
}

function applyFalsify() {
  fog.hide();
  hideAtomish();
  well.hide();
  gwaves.hide();
  hideBridges();
  engine.setDualView(null);
  world.setVisible(false);
  setAtomToolsVisible(false);
  setCollideLegendVisible(false);
  clearOpts();
  const splitLabels = document.getElementById("split-labels");
  if (splitLabels) splitLabels.hidden = true;
  if (hudTitle) hudTitle.closest(".hud")?.setAttribute("hidden", "");
  if (engine.controls) engine.controls.enabled = false;
  falsify.show();
  setHud(
    document.documentElement.lang === "en" ? "Does TUEP survive the data?" : "¿TUEP aguanta los datos?",
    document.documentElement.lang === "en"
      ? "Not a validation — only excluded / pending / under tension"
      : "No es validación — solo excluido / pendiente / en tensión"
  );
  // El panel F1–F6 ya trae su propia explicación; ocultamos la leyenda flotante
  setSimLegend(null);
  setLiveEq(null);
}

function applyMacro() {
  engine.camera.fov = 48;
  engine.camera.updateProjectionMatrix();
  engine.controls.maxDistance = 36;
  engine.controls.minDistance = 2.5;
  setAtomToolsVisible(false);
  setCollideLegendVisible(false);
  hideBridges();
  clearOpts();
  setOptsVisible(true, "Modo macro");
  dockOpts.classList.add("dock-opts--macro");

  for (const mode of MACRO_MODES) {
    addMacroChip(mode, state.macroMode === mode.id, () => {
      state.macroMode = /** @type {"bodies" | "well" | "gwaves"} */ (mode.id);
      applyMacro();
    });
  }
  addChip("Reiniciar", false, () => {
    if (state.macroMode === "well") well.reset();
    else if (state.macroMode === "bodies") fog.reset();
    else {
      gwaves.reset();
      state.gwPol = gwaves.getPol();
      applyMacro();
    }
  });

  const splitLabels = document.getElementById("split-labels");

  hideAtomish();

  if (state.macroMode === "well") {
    fog.hide();
    gwaves.hide();
    world.setVisible(false);
    well.show({ mass: 2.35, rs: 1.2 });
    // Sidebar fija: el canvas usa todo sim-main (sin pad inferior)
    engine.setDualView({ camera: well.insetCamera, split: 0.48, leftPadBottom: 0 });
    if (splitLabels) splitLabels.hidden = false;
    if (engine.controls) {
      engine.controls.enableRotate = false;
      engine.controls.enablePan = false;
    }
    well.framePlanck(engine.camera, 0.48, 0);
    setHud(
      "Agujero negro · Planck + macro",
      "Izq: zoom 2D · Der: órbita/zoom 3D · α→0 en horizonte · lente RT didáctica"
    );
    setSimLegend({
      what: "2D: α=1−Rₛ/r congela trenes en el horizonte (tensión/−∇P). 3D: geodésicas nulas esquemáticas → lente. Hipotético / didáctico — no RG de producción.",
      keys: [
        { color: "#e8b86a", label: "Barra = horizonte (α→0)" },
        { color: "#ffd090", label: "Disco RT / presión" },
        { color: "#4ec4e8", label: "Subpresión (−∇P)" },
        { color: "#f07830", label: "Arco = 2º corte del rayo" },
      ],
    });
  } else if (state.macroMode === "gwaves") {
    fog.hide();
    well.hide();
    world.setVisible(false);
    engine.setDualView(null);
    if (splitLabels) splitLabels.hidden = true;
    if (engine.controls) {
      engine.controls.enableRotate = true;
      engine.controls.enablePan = true;
    }
    gwaves.show({ pol: state.gwPol, amp: 1.25, k: 2.35, omega: 2.6 });
    state.gwPol = gwaves.getPol();
    const polName = ["h₊", "hₓ", "mixto"][state.gwPol] || "h₊";
    engine.resetCamera([0.2, 7.8, 9.2], [0, 0, 0]);
    setHud(
      `Macroescala · ondas gravitatorias · ${polName}`,
      "Misma base presión/subpresión · par fuente + frentes cuadrupolares · Reiniciar cicla h₊ / hₓ / mixto"
    );
    setSimLegend({
      what: `Ondas gravitatorias didácticas (${polName}): perturbaciones cuadrupolares del mismo campo de presión/subpresión entre un par fuente.`,
      keys: [
        { color: "#e8a45a", label: "h₊ · estiramiento cruzado" },
        { color: "#c46ad0", label: "hₓ · modo cruzado" },
        { color: "#8ec4d6", label: "Frentes que salen del par" },
      ],
      note: "Hipotético · Reiniciar cicla polarización · no validado",
    });
  } else {
    well.hide();
    gwaves.hide();
    world.setVisible(false);
    engine.setDualView(null);
    if (splitLabels) splitLabels.hidden = true;
    if (engine.controls) {
      engine.controls.enableRotate = true;
      engine.controls.enablePan = true;
    }
    fog.show({ mass: 1.35, push: 1.25 });
    engine.resetCamera([0.2, 7.8, 9.2], [0, 0, 0]);
    setHud(
      "Macroescala · 2 cuerpos",
      "Ámbar = presión · cian = subpresión · flechas = empuje (−∇P) · se juntan solos"
    );
    setSimLegend({
      what: "Gravedad como empuje por gradiente de presión en el espacio: dos cuerpos se acercan solos por (−∇P), sin fuerza a distancia.",
      keys: [
        { color: "#e8a45a", label: "Ámbar = presión" },
        { color: "#5ec4e0", label: "Cian = subpresión" },
        { color: "#c9b08a", label: "Flechas = empuje (−∇P)" },
      ],
    });
  }
}

function activate(scale) {
  state.scale = scale;
  for (const btn of scaleBtns) {
    btn.classList.toggle("is-active", btn.dataset.scale === scale);
  }
  history.replaceState(null, "", `#${scale}`);
  ensureMesh(scale);
  stage?.classList.toggle("stage--falsify", scale === "falsify");
  if (scale !== "falsify") {
    falsify.hide();
    hudTitle?.closest(".hud")?.removeAttribute("hidden");
    if (engine.controls) engine.controls.enabled = true;
  }
  if (scale !== "macro") {
    fog.hide();
    well.hide();
    gwaves.hide();
    engine.setDualView(null);
    const splitLabels = document.getElementById("split-labels");
    if (splitLabels) splitLabels.hidden = true;
    if (engine.controls) {
      engine.controls.enableRotate = true;
      engine.controls.enablePan = true;
    }
  }
  if (scale !== "bridges") hideBridges();
  if (scale !== "atom") hideAtomish();
  if (scale === "atom") applyAtom();
  else if (scale === "macro") applyMacro();
  else if (scale === "bridges") applyBridges();
  else if (scale === "falsify") applyFalsify();
  else applyMin();
}

for (const btn of scaleBtns) {
  btn.addEventListener("click", () => activate(btn.dataset.scale));
}

function onAtomToolClick(e) {
  const btn = e.target.closest?.("[data-atom-tool]");
  if (!btn) return;
  const id = btn.getAttribute("data-atom-tool");
  if (id === "atom" || id === "collide") {
    state.atomView = /** @type {"atom" | "collide"} */ (id);
    applyAtom();
  }
}
if (atomTools) atomTools.addEventListener("click", onAtomToolClick);
if (collideSide) collideSide.addEventListener("click", onAtomToolClick);

if (atomPauseBtn) {
  atomPauseBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAtomPaused(!state.paused);
    if (state.atomView === "collide") paintCollideLegend();
  });
}

engine.setFrame((t, tau, meta = {}) => {
  lastFrameT = t;
  world.tick(t);
  fog.tick(t);
  well.tick(t);
  gwaves.tick(t);
  cCap.tick(t);
  dilation.tick(t);
  sigmaField.tick(t);
  entangle.tick(t);
  darkMatter.tick(t);
  inertia.tick(t);
  michelson.tick(t);
  cascade.tick(t);
  polDetect.tick(t);
  cosmos.tick(t);
  const atomT =
    state.paused && atomFreezeAt != null
      ? atomFreezeAt - atomTimeOffset
      : t - atomTimeOffset;
  // Colisión primero (actualiza disrupción del átomo), luego el átomo la pinta
  collide.tick(t);
  if (state.scale === "atom") {
    if (!state.paused) atomView.tick(atomT);
  } else {
    atomView.tick(t);
  }
  if (meta.uiTick) {
    tauBadge.textContent = `τ = ${tau}`;
    paintLiveEq(tau);
    if (state.scale === "atom" && state.atomView === "collide") {
      paintCollideLegend();
    }
  }
});

const hash = (location.hash || "").replace("#", "");
const initial = ["min", "atom", "macro", "bridges", "falsify"].includes(hash) ? hash : "min";
activate(initial);

window.addEventListener("espura:lang", () => {
  if (state.scale === "falsify") applyFalsify();
});
