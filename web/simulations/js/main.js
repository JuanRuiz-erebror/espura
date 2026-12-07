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
} from "./tuepBridges.js?v=cascade-planck-wide2";
import { createElasticDisphenoidSim } from "./elasticDisphenoidSim.js";
import { createMaxwellField } from "./maxwellField.js";
import { createCascadeScaleHud } from "./cascadeScaleHud.js?v=cascade-planck-wide2";
import { preloadCascadeTextures } from "./cascadeAssets.js?v=cascade-planck-wide2";
preloadCascadeTextures();
import {
  backingMinWave,
  backingAtom,
  backingMacroPush,
  backingGwaves,
  backingEntangle,
  backingCosmos,
} from "./tuepBacking.js";
import { fidelityFor, levelLabel } from "./fidelityMap.js";
import {
  S,
  ui,
  minWaves,
  minDoing,
  minScene,
  atomScene,
  macroScene,
  bridgeScene,
  bridgeModesCopy,
  macroModesCopy,
  sigmaRegimes,
  liveEqLabels,
  orbitalElectronLine as orbitalElectronLineCopy,
  gwPolName,
} from "./simsCopy.js";

const viewport = document.getElementById("viewport");
const hudTitle = document.getElementById("hud-title");
const hudHere = document.getElementById("hud-here");
const hudLine = document.getElementById("hud-line");
const hudMoreBtn = document.getElementById("hud-more-btn");
const hudMore = document.getElementById("hud-more");
const hudMoreText = document.getElementById("hud-more-text");
let hudMoreOpen = false;
let hudMoreBody = "";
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
const viewportKernel = document.getElementById("viewport-kernel");
const fidelitySeal = document.getElementById("fidelity-seal");
const fidelityLevelEl = document.getElementById("fidelity-level");
const fidelityTitleEl = document.getElementById("fidelity-title");
const fidelityFormulaEl = document.getElementById("fidelity-formula");
const fidelityLimitEl = document.getElementById("fidelity-limit");
const secOpts = document.getElementById("sec-opts");
const secOptsLabel = document.getElementById("sec-opts-label");
const secTools = document.getElementById("sec-tools");
const secBridgeSub = document.getElementById("sec-bridge-sub");
const secCollide = document.getElementById("sec-collide");
const secLive = document.getElementById("sec-live");
const secLegend = document.getElementById("sec-legend");
const secDoing = document.getElementById("sec-doing");
const simDoing = document.getElementById("sim-doing");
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
const elasticMesh = createElasticDisphenoidSim(engine);
const entangle = createEntangleField(engine);
const darkMatter = createDarkMatterField(engine);
const inertia = createInertiaField(engine);
const michelson = createMichelsonField(engine);
const cascade = createCascadeField(engine, { world, atomField: atomView });
const polDetect = createPolDetectField(engine);
const cosmos = createCosmosField(engine);
const maxwell = createMaxwellField(engine);
const stage = document.querySelector(".stage");
const simMain = document.getElementById("sim-main");
const cascadeHud = createCascadeScaleHud(simMain || viewport.parentElement || document.body, {
  onSeekU: (u) => cascade.seekU?.(u),
});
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

const state = {
  scale: "min",
  orbitalId: "100",
  pol: 0,
  meshKey: "min",
  minWave: "travel",
  /** @type {"bodies" | "well" | "gwaves"} */
  macroMode: "bodies",
  gwPol: 0,
  /** @type {"atom" | "collide"} */
  atomView: "atom",
  /** Congela átomo y colisión */
  paused: false,
  /** @type {"ccap" | "dilation" | "sigma" | "elastic" | "maxwell" | "entangle" | "dark" | "inertia" | "michelson" | "poldet" | "cosmos"} */
  bridgeMode: "ccap",
  /** @type {"over" | "under"} */
  elasticPulse: "over",
  /** @type {"local" | "train"} */
  elasticDrive: "train",
  /** @type {2 | 4 | 6} */
  elasticScale: 4,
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
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="4" y="18" width="5" height="4" rx="0.6" fill="#8ec4d6"/><rect x="11" y="18" width="5" height="4" rx="0.6" fill="#3a6a80"/><rect x="18" y="18" width="5" height="4" rx="0.6" fill="#2a3a48"/><rect x="25" y="18" width="5" height="4" rx="0.6" fill="#2a3a48"/><circle cx="6.5" cy="10" r="2.2" fill="#7ec8e0"/><circle cx="14" cy="8" r="1.6" fill="#e85a9a" opacity="0.55"/></svg>`,
  },
  {
    id: "dilation",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="11" cy="15" r="5" fill="none" stroke="#e8a45a" stroke-width="1.6"/><circle cx="25" cy="15" r="5" fill="none" stroke="#5ec4e0" stroke-width="1.6"/><line x1="11" y1="15" x2="11" y2="11" stroke="#e8a45a" stroke-width="1.4"/><line x1="25" y1="15" x2="27" y2="12" stroke="#5ec4e0" stroke-width="1.4"/><rect x="8" y="4" width="20" height="2.2" rx="1" fill="#ffe8b0"/></svg>`,
  },
  {
    id: "sigma",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="4" fill="#e8a45a"/><ellipse cx="18" cy="14" rx="10" ry="5" fill="none" stroke="#c46ad0" stroke-width="1.4"/><ellipse cx="18" cy="14" rx="5" ry="10" fill="none" stroke="#8ec4d6" stroke-width="1.3"/></svg>`,
  },
  {
    id: "elastic",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M8 20 L18 6 L28 20 Z" fill="none" stroke="#e8a45a" stroke-width="1.4"/><path d="M12 18 L18 10 L24 18 Z" fill="#5ec4e0" opacity="0.55"/><circle cx="18" cy="14" r="2" fill="#ffe8b0"/></svg>`,
  },
  {
    id: "maxwell",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M3 18 C7 8,11 24,15 14 S23 6,27 16 S31 22,35 12" fill="none" stroke="#e8a45a" stroke-width="1.5"/><path d="M3 20 C7 12,11 26,15 18 S23 10,27 18 S31 24,35 14" fill="none" stroke="#5ec4e0" stroke-width="1.2" opacity="0.85"/><rect x="4" y="22" width="28" height="1.5" fill="#3a4a58"/></svg>`,
  },
  {
    id: "entangle",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="10" cy="14" r="4.5" fill="none" stroke="#e8a45a" stroke-width="1.8"/><circle cx="26" cy="14" r="4.5" fill="none" stroke="#5ec4e0" stroke-width="1.8"/><path d="M15 14 H21" stroke="#6a8090" stroke-width="1.3" stroke-dasharray="2 2"/><circle cx="18" cy="6" r="2" fill="#ffe8b0"/></svg>`,
  },
  {
    id: "dark",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="3" fill="#e8a45a"/><circle cx="18" cy="14" r="9" fill="none" stroke="#3a6a80" stroke-width="1.6" opacity="0.85"/><circle cx="27" cy="8" r="1.1" fill="#f0f6ff"/><circle cx="9" cy="20" r="0.9" fill="#f0f6ff"/></svg>`,
  },
  {
    id: "inertia",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="3" y="18" width="4" height="3" rx="0.5" fill="#2a3a48"/><rect x="9" y="18" width="4" height="3" rx="0.5" fill="#c46ad0"/><rect x="15" y="18" width="4" height="3" rx="0.5" fill="#e8a45a"/><rect x="21" y="18" width="4" height="3" rx="0.5" fill="#c46ad0"/><rect x="27" y="18" width="4" height="3" rx="0.5" fill="#2a3a48"/><circle cx="17" cy="10" r="3.2" fill="none" stroke="#e8a45a" stroke-width="1.8"/><path d="M22 10 H30" stroke="#7ec8e0" stroke-width="1.5" marker-end="url(#a)"/></svg>`,
  },
  {
    id: "michelson",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><rect x="8" y="13" width="18" height="2" fill="#e8a45a"/><rect x="16" y="5" width="2" height="18" fill="#5ec4e0"/><circle cx="8" cy="14" r="2" fill="#c9b08a"/><circle cx="26" cy="14" r="1.4" fill="#ffe0a0"/><circle cx="17" cy="5" r="1.4" fill="#9ad7ff"/></svg>`,
  },
  {
    id: "poldet",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="12" cy="14" r="5" fill="none" stroke="#e8a45a" stroke-width="1.4"/><path d="M12 9 V19 M9 14 H15" stroke="#c46ad0" stroke-width="1.2"/><path d="M22 18 H32 M22 18 V8" stroke="#c9b08a" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  },
  {
    id: "cosmos",
    thumb: () =>
      `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="2" fill="#7ec8e0"/><circle cx="10" cy="10" r="1.3" fill="#e8a45a"/><circle cx="26" cy="9" r="1.1" fill="#e8a45a"/><circle cx="27" cy="18" r="1.4" fill="#e85a9a"/><circle cx="9" cy="19" r="1.2" fill="#c9b08a"/><circle cx="18" cy="14" r="8" fill="none" stroke="#3a6a80" stroke-width="1.2" opacity="0.8"/></svg>`,
  },
];

const MACRO_MODES = [
  {
    id: "bodies",
    thumb: () => `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="12" cy="14" r="4.2" fill="#e8a45a"/><circle cx="24" cy="14" r="3.4" fill="#e8a45a"/><path d="M4 14 H8 M28 14 H32 M18 4 V8 M18 20 V24" stroke="#7ec8e0" stroke-width="1.6" stroke-linecap="round"/><path d="M6 10 L8 14 L6 18 M30 10 L28 14 L30 18 M15 6 L18 8 L21 6 M15 22 L18 20 L21 22" fill="none" stroke="#7ec8e0" stroke-width="1.2" stroke-linecap="round"/></svg>`,
  },
  {
    id: "well",
    thumb: () => `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="10" fill="none" stroke="#3a6a80" stroke-width="1.2" opacity="0.7"/><circle cx="18" cy="14" r="6.5" fill="none" stroke="#e8b86a" stroke-width="1.8"/><circle cx="18" cy="14" r="3.2" fill="#0a1018"/><circle cx="18" cy="14" r="1.6" fill="#ffb060"/><circle cx="26" cy="8" r="1.1" fill="#f0f6ff"/><circle cx="10" cy="20" r="0.9" fill="#8ecfff" opacity="0.85"/></svg>`,
  },
  {
    id: "gwaves",
    thumb: () => `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><ellipse cx="18" cy="14" rx="12" ry="5" fill="none" stroke="#8ec4d6" stroke-width="1.3" opacity="0.55"/><ellipse cx="18" cy="14" rx="8" ry="9" fill="none" stroke="#c46ad0" stroke-width="1.4" opacity="0.75"/><ellipse cx="18" cy="14" rx="4" ry="11" fill="none" stroke="#e8a45a" stroke-width="1.5"/><circle cx="18" cy="14" r="1.8" fill="#fff0c8"/></svg>`,
  },
];

/** Une los campos estáticos (id, thumb) con el copy bilingüe actual. */
function localizedModes(list, copyFn) {
  const copy = copyFn();
  return list.map((m) => ({ ...m, ...(copy.find((c) => c.id === m.id) || {}) }));
}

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
  return orbitalElectronLineCopy(protons, electrons, L, subshell);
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
  if (hudTitle) hudTitle.textContent = title || "";
  // Una sola frase bajo el título (hud-here); hud-line queda apagado
  if (hudHere) hudHere.textContent = line || "";
  if (hudLine) {
    hudLine.textContent = "";
    hudLine.hidden = true;
  }
}

function syncHudMoreUi() {
  const U = ui();
  const has = Boolean(hudMoreBody);
  if (hudMoreBtn) {
    hudMoreBtn.hidden = !has;
    hudMoreBtn.textContent = hudMoreOpen ? U.learnLess : U.learnMore;
    hudMoreBtn.setAttribute("aria-expanded", hudMoreOpen ? "true" : "false");
  }
  if (hudMore) {
    hudMore.hidden = !has || !hudMoreOpen;
  }
  if (hudMoreText) {
    hudMoreText.textContent = hudMoreBody;
  }
}

function setHudMore(text, { keepOpen = false } = {}) {
  const next = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  hudMoreBody = next;
  if (!keepOpen) hudMoreOpen = false;
  if (!next) hudMoreOpen = false;
  syncHudMoreUi();
}

function toggleHudMore() {
  if (!hudMoreBody) return;
  hudMoreOpen = !hudMoreOpen;
  syncHudMoreUi();
}

/** Texto largo para «Saber más» a partir de la escena. */
function sceneMoreText(scene, shortLine) {
  if (!scene) return "";
  const leg = scene.legend || {};
  const short = String(shortLine || "").trim();
  // Preferir prosa dedicada (detallada y llana)
  const dedicated = String(scene.more || leg.more || "").trim();
  if (dedicated) return dedicated;
  const parts = [];
  if (leg.idea) parts.push(String(leg.idea).trim());
  if (leg.what) parts.push(String(leg.what).trim());
  if (leg.note) parts.push(String(leg.note).trim());
  const uniq = [...new Set(parts.filter(Boolean))];
  return uniq.filter((p) => p !== short).join("\n\n");
}

/** Aplica título + frase corta + «Saber más» + franja de colores. */
function applySceneCopy(scene) {
  if (!scene) return;
  const line = scene.doing || scene.hudLine || "";
  setHud(scene.hudTitle, line);
  setHudMore(sceneMoreText(scene, line));
  setSimLegend(scene.legend);
}

/** Estado «en pantalla» → misma frase del header (no hay sección aparte). */
function setDoing(text) {
  const line = String(text || "").trim();
  if (hudHere && line) hudHere.textContent = line;
  if (simDoing) simDoing.textContent = line;
  if (secDoing) secDoing.hidden = true;
}

/**
 * Grupo de chips en el panel de opciones (Planck).
 * @param {string} title
 * @param {string} [hint]
 * @returns {HTMLElement} contenedor de chips
 */
function addOptGroup(title, hint = "") {
  const group = document.createElement("div");
  group.className = "dock-opt-group";
  const lab = document.createElement("p");
  lab.className = "dock-opt-group__label";
  lab.textContent = title;
  group.append(lab);
  if (hint) {
    const h = document.createElement("p");
    h.className = "dock-opt-group__hint";
    h.textContent = hint;
    group.append(h);
  }
  const chips = document.createElement("div");
  chips.className = "dock-opt-group__chips";
  group.append(chips);
  dockOpts.append(group);
  return chips;
}

/** Chip dentro de un grupo (o en dockOpts si parent omitido). */
function addChipTo(parent, label, active, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chip" + (active ? " active" : "");
  btn.textContent = label;
  btn.addEventListener("click", onClick);
  (parent || dockOpts).append(btn);
  return btn;
}

/**
 * Leyenda → solo franja de colores (sin panel de texto).
 * @param {{ idea?: string, what?: string, keys?: { color: string, label: string }[], note?: string } | null} cfg
 */
function setSimLegend(cfg) {
  if (simLegend) simLegend.hidden = true;
  if (secLegend) secLegend.hidden = true;
  if (!colorStrip) return;
  const keys = cfg?.keys?.filter((k) => k?.color && k?.label) || [];
  if (keys.length) {
    colorStrip.hidden = false;
    colorStrip.innerHTML = keys
      .slice(0, 4)
      .map(
        (k) =>
          `<span class="color-strip__item"><i style="background:${k.color}"></i> ${k.label}</span>`
      )
      .join("");
  } else {
    syncColorStrip();
  }
}

function langIsEn() {
  return document.documentElement.lang === "en";
}

/** Sello EXACTO / PARCIAL / METÁFORA según la sim activa (copy para el visitante, no notas de implementación). */
function paintFidelitySeal() {
  const f = fidelityFor(state);
  const lab = levelLabel(f.level, langIsEn() ? "en" : "es");
  if (fidelitySeal) fidelitySeal.dataset.level = f.level;
  if (fidelityLevelEl) fidelityLevelEl.textContent = lab;
  if (fidelityTitleEl) fidelityTitleEl.textContent = f.title;
  if (fidelityFormulaEl) fidelityFormulaEl.textContent = f.formula;
  if (fidelityLimitEl) {
    if (f.limit) {
      fidelityLimitEl.hidden = false;
      fidelityLimitEl.textContent = f.limit;
    } else {
      fidelityLimitEl.hidden = true;
      fidelityLimitEl.textContent = "";
    }
  }
  return { f, lab };
}

/**
 * Ecuaciones en vivo (sidebar) + leyenda sobre el canvas 3D.
 * @param {string | null} htmlOrNull
 * @param {string} [caption] — una línea junto a la vista 3D
 */
function setLiveEq(htmlOrNull, caption = "") {
  if (!simLiveEq || !simLiveEqBody) return;
  if (!htmlOrNull) {
    simLiveEq.hidden = true;
    simLiveEqBody.innerHTML = "";
    if (secLive) secLive.hidden = true;
    if (viewportKernel) {
      viewportKernel.hidden = true;
      viewportKernel.textContent = "";
    }
    return;
  }
  simLiveEq.hidden = false;
  if (secLive) secLive.hidden = false;
  const { lab } = paintFidelitySeal();
  // Quitar el bloque eq-doing duplicado del panel «En pantalla»; dejar solo cifras.
  const cleaned = String(htmlOrNull).replace(/<div class="eq-doing">[\s\S]*?<\/div>/, "").trim();
  simLiveEqBody.innerHTML = cleaned || htmlOrNull;
  liveCaption = caption || lab || "";
  syncLiveFoldUi();
  // Sin badge flotante en el canvas: el sello del sidebar basta
  if (viewportKernel) {
    viewportKernel.hidden = true;
    viewportKernel.textContent = "";
  }
}

function fmt(n, d = 2) {
  return Number(n).toFixed(d);
}

function fmtSci(n, d = 3) {
  const x = Number(n);
  if (!Number.isFinite(x)) return "—";
  const ax = Math.abs(x);
  if (ax !== 0 && (ax < 1e-3 || ax >= 1e4)) return x.toExponential(d);
  return x.toFixed(Math.min(d + 2, 6));
}

function paintLiveEq(tau) {
  if (state.scale === "falsify") {
    setLiveEq(
      `<div class="eq-line muted">Panel F1–F6: predicciones P1–P6c. Sin escena 3D aquí.</div>`,
      `F1–F6`
    );
    return;
  }
  const T = liveEqLabels();
  if (state.scale === "min") {
    const wave = minWaves().find((w) => w.id === state.minWave) || minWaves()[0];
    const faceCascade = ["travel", "radial", "stand", "elastic"].includes(wave.id);
    if (faceCascade) {
      const m = elasticMesh.getLive?.();
      if (!m) {
        setLiveEq(null);
        return;
      }
      const doingId =
        wave.id === "elastic" ? "elastic" : wave.id === "radial" ? "radial" : wave.id === "stand" ? "stand" : "travel";
      const doing = minDoing(doingId, {
        scale: m.scaleKey,
        drive: m.drive,
        n: m.n,
        nCrestFlips: m.nCrestFlips,
        pattern: m.pattern,
      });
      setDoing(doing);
      const train =
        m.omega != null
          ? `<div class="eq-line"><code>ω</code>=${fmt(m.omega, 3)} · k=${fmt(m.k, 2)} · +/−=${m.nCrestFlips ?? 0}</div>`
          : `<div class="eq-line">${S("impulso local (sin crestas)", "local pulse (no crests)")}</div>`;
      setLiveEq(
        `<div class="eq-doing">${doing}</div>` +
          `<div class="eq-line">${S("Cascada cara–cara", "Face–face cascade")} · <code>ψ</code> ${fmt(m.min, 2)}…${fmt(m.max, 2)} · ${m.n} ${S("celdas", "cells")}</div>` +
          `<div class="eq-line">${S("rigidez", "stiffness")} K=${fmt(m.Keff, 2)} · κ=${fmt(m.kappa, 2)}</div>` +
          train +
          `<div class="eq-line muted">τ=${m.tau} · Eq.6 · ${S("piezas fijas", "fixed pieces")}</div>`,
        m.omega != null ? `+/−=${m.nCrestFlips ?? 0} · n=${m.n}` : `n=${m.n}`
      );
      return;
    }
    const b = backingMinWave(wave.id);
    const doing = minDoing(wave.id);
    setDoing(doing);
    setLiveEq(
      `<div class="eq-doing">${doing}</div>` +
        `<div class="eq-line">${S("Modo", "Mode")}: ${wave.label} · ${S("metáfora visual", "visual metaphor")}</div>` +
        `<div class="eq-line muted">${b.formula}</div>` +
        `<div class="eq-line muted">τ=${tau}</div>`,
      wave.label
    );
    return;
  }
  if (state.scale === "atom") {
    const orb = ORBITALS.find((o) => o.id === state.orbitalId) || ORBITALS[0];
    const { protons, electrons } = orbitalComposition(orb.n, orb.l);
    const liveA = atomView.getLive?.();
    const b = liveA?.R != null || liveA?.rMp != null ? liveA : backingAtom(orb.n, orb.l, orb.m);
    const R = b.R;
    const densZ = b.densZ ?? (b.psiZ != null ? b.psiZ * b.psiZ : null);
    const densX = b.densX ?? null;
    setLiveEq(
      `<div class="eq-doing">${S(
        "Se calcula la forma del orbital y la densidad |ψ|² en vivo.",
        "Orbital shape and |ψ|² density are computed live."
      )}</div>` +
        `<div class="eq-line">${S("Orbital", "Orbital")} ${orbitalSpectro(orb.n, orb.l)} · m=${orb.m}</div>` +
        `<div class="eq-line">${T.nucleus} ≈${protons} · ${T.electron} ≈${electrons}</div>` +
        (b.rMp != null
          ? `<div class="eq-line">${S("radio más probable", "most probable radius")} ≈${fmt(b.rMp, 2)} a₀</div>`
          : "") +
        (densZ != null
          ? `<div class="eq-line">|ψ|² ${S("eje z", "z-axis")}≈${fmt(densZ, 4)}${densX != null ? ` · x≈${fmt(densX, 4)}` : ""}</div>`
          : "") +
        (b.sampleCount
          ? `<div class="eq-line">${S("muestras ψ", "ψ samples")}=${b.sampleCount}${
              b.densPeak != null ? ` · |ψ|²<sub>máx</sub>≈${fmt(b.densPeak, 4)}` : ""
            }</div>`
          : "") +
        `<div class="eq-line muted">${T.chargeNote}${state.paused ? " · " + T.pause : ""}</div>`,
      `${orbitalSpectro(orb.n, orb.l)}`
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
      `<div class="eq-doing">${S(
        "Propuesta TUEP: exterior (Eq.13–16) → horizonte → pozo de subpresión. Interior sin dato empírico.",
        "TUPS proposal: exterior (Eq.13–16) → horizon → under-pressure well. Interior not empirically known."
      )}</div>` +
        `<div class="eq-line">${S("Zona", "Zone")}: <b>${m.zone ?? "—"}</b> · <code>P_esp</code>≈${fmt(m.Pesp ?? 0, 3)} · <code>α</code>≈${fmt(m.alpha ?? 1, 3)} · <code>n</code>≈${fmt(m.n ?? 1, 2)}</div>` +
        `<div class="eq-line"><code>ν_loc</code>≈${fmt(m.nu ?? 1, 3)} · under≈${fmt(m.under ?? 0, 2)} · E_ψ≈${fmt(m.energy ?? 0, 3)} · τ=${m.tau2d ?? "—"}</div>` +
        `<div class="eq-line muted">3D lente PARCIAL · <code>r_ph=1.5 Rₛ</code> · elev≈${fmt(elevDeg, 0)}°</div>`,
      `AH · ${m.zone ?? "?"} · α≈${fmt(m.alpha ?? 1, 3)}`
    );
    return;
  }
  if (state.scale === "macro" && state.macroMode === "gwaves") {
    const polName = gwPolName(state.gwPol);
    const b = backingGwaves(2.35, 1.25, state.gwPol);
    setLiveEq(
      `<div class="eq-line"><code>h₊ / hₓ</code> · ${polName} · ${T.gwSame}</div>` +
        `<div class="eq-line"><code>ω=2|sin(k/2)|</code> · k=${fmt(b.k, 2)} · ω=${fmt(b.omega, 4)}</div>` +
        `<div class="eq-line"><code>v_g</code>=${fmt(b.vg, 4)} · f_esc=${fmt(b.mix.scalar, 2)} (F4≤${b.F4_SCALAR_BOUND})</div>` +
        `<div class="eq-line muted">τ=${tau}</div>`,
      `h₊/hₓ · ω=${fmt(b.omega, 3)} · Eq.7`
    );
    return;
  }
  if (state.scale === "macro") {
    const b = backingMacroPush(1, 2);
    setLiveEq(
      `<div class="eq-line"><code>P_esp</code>=${fmt(b.P, 4)} · <code>|g|</code>=${fmt(b.g, 4)} · Eq.13–14</div>` +
        `<div class="eq-line"><code>E=𝒯 c²</code>=${fmt(b.E, 3)} · ${T.bodiesPush}</div>` +
        `<div class="eq-line"><code>c ≡ ℓ_P/Δτ</code></div>` +
        `<div class="eq-line muted">τ=${tau}</div>`,
      `Eq.13–14 · P=${fmt(b.P, 3)} · |g|=${fmt(b.g, 3)}`
    );
    return;
  }
  if (state.scale === "global") {
    paintGlobalLiveEq(tau);
    return;
  }
  if (state.scale === "bridges") {
    paintBridgeLiveEq(tau);
    return;
  }
  // otras escalas: el submenú de puentes no aplica
  setLiveEq(null);
}

/** Chip Play/Pausa de Visión Global (se sincroniza si el zoom manual corta el auto). */
let cascadePlayBtn = null;

function syncCascadePlayBtn() {
  if (!cascadePlayBtn) return;
  const U = ui();
  const playing = cascade.getLive?.()?.autoPlay !== false;
  cascadePlayBtn.textContent = playing ? U.pause : U.play;
  cascadePlayBtn.classList.toggle("active", !playing);
  cascadePlayBtn.setAttribute("aria-pressed", playing ? "false" : "true");
}

function paintGlobalLiveEq(tau) {
  const T = liveEqLabels();
  const m = cascade.getLive?.();
  if (!m) {
    setLiveEq(null);
    return;
  }
  syncCascadePlayBtn();
  const scaleName = T.cascadeScales[m.scale] || m.scale;
  const ten = m.tension;
  const tenLine = ten
    ? `<div class="eq-line"><code>P<sub>esp</sub>/P₀</code>=${fmt(ten.P_esp, 6)} · <code>δ</code>=${fmtSci(ten.delta)} · <code>|g|</code>=${fmtSci(ten.g)} m/s² · foco←${ten.dominant}</div>` +
      `<div class="eq-line muted">Eq.13–14 Tierra–Luna · ${ten.nSources || 0} masas · mismo mapa que Macro · 2 cuerpos</div>`
    : "";
  setLiveEq(
    `<div class="eq-line">${T.sameNet} · <strong>${scaleName}</strong> · ${m.autoPlay === false ? "manual" : "auto"}</div>` +
      `<div class="eq-line"><code>L<sub>view</sub></code> ≈ ${m.viewLabel || "—"}</div>` +
      `<div class="eq-line">${m.decade || ""} · <code>log₁₀</code>=${fmt(m.log10_m ?? 0, 2)}</div>` +
      tenLine +
      `<div class="eq-line muted">Play/Pausa · barra/arrastre = zoom · horizontal = órbita · τ=${tau}</div>`
  );
}

function paintBridgeLiveEq(tau) {
  const T = liveEqLabels();
  if (state.bridgeMode === "ccap") {
    const m = cCap.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    setLiveEq(
      `<div class="eq-doing">${S(
        "Se mide el frente legal frente al intento demasiado rápido.",
        "Legal front measured against the too-fast attempt."
      )}</div>` +
        `<div class="eq-line">${S("tope c", "cap c")} = ${fmt(m.c, 3)} · ${T.cell} ${m.nCell}</div>` +
        `<div class="eq-line">${T.vLegal}=c · ${T.attempt}=${fmt(m.vGhostWant, 1)}c ${m.clipped ? `<em>${T.clipped}</em>` : ""}</div>` +
        `<div class="eq-line muted">E≈${fmt(m.E, 2)} · τ=${tau}</div>`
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
      `<div class="eq-doing">${S(
        "Se cuentan los latidos: valle vs llanura.",
        "Ticks are counted: valley vs plain."
      )}</div>` +
        `<div class="eq-line">${T.cycles}: ${m.cyclesFlat} ${S("vs", "vs")} ${m.cyclesWell} · ${S("ratio", "ratio")}=${fmt(m.ratio, 3)}</div>` +
        `<div class="eq-line">${T.nuFlat}=${fmt(m.nuFlat, 3)} · ${T.nuWell}=${fmt(m.nuWell, 3)}</div>` +
        `<div class="eq-line muted">${T.pFlat}=${fmt(m.Pflat, 2)} · ${T.pWell}=${fmt(m.Pwell, 2)} · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "maxwell") {
    const m = maxwell.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const isShear = m.mode === "shear";
    const doing = isShear
      ? S(
          "Barras = h₊ (cizalladura). Piezas fijas; late la tensión anisótropa.",
          "Bars = h₊ (shear). Fixed pieces; anisotropic tension pulses."
        )
      : S(
          "Barras = E (ámbar) · mezcla F (cian). Leapfrog Faraday–Ampère 1D.",
          "Bars = E (amber) · F mix (cyan). 1D Faraday–Ampère leapfrog."
        );
    setDoing(doing);
    setLiveEq(
      `<div class="eq-doing">${doing}</div>` +
        `<div class="eq-line">${isShear ? "h₊" : "E,F"} · τ=${m.tau} · ${S("energía", "energy")}≈${fmt(m.energy, 3)}</div>` +
        (m.cEff != null
          ? `<div class="eq-line">c_eff≈${fmt(m.cEff, 3)}</div>`
          : "") +
        `<div class="eq-line muted">${S("sello", "seal")} ${m.seal} · kernel ${m.status}</div>`,
      `τ=${m.tau}`
    );
    return;
  }
  if (state.bridgeMode === "elastic") {
    const m = elasticMesh.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const doing = minDoing("elastic", {
      scale: m.scaleKey,
      drive: m.drive,
      n: m.n,
      nCrestFlips: m.nCrestFlips,
    });
    setDoing(doing);
    const train =
      m.drive === "train" && m.omega != null
        ? `<div class="eq-line"><code>ω</code>=${fmt(m.omega, 3)} · k=${fmt(m.k, 2)} · +/−=${m.nCrestFlips ?? 0}</div>`
        : `<div class="eq-line">${S("impulso local (sin crestas)", "local pulse (no crests)")}</div>`;
    setLiveEq(
      `<div class="eq-doing">${doing}</div>` +
        `<div class="eq-line">${S("Calculado ahora", "Computed now")}: ψ ${fmt(m.min, 2)}…${fmt(m.max, 2)} · ${m.n} ${S("celdas", "cells")}</div>` +
        `<div class="eq-line">${S("rigidez", "stiffness")} K=${fmt(m.Keff, 2)} · κ=${fmt(m.kappa, 2)}</div>` +
        train +
        `<div class="eq-line muted">τ=${m.tau} · ${S("piezas fijas", "fixed pieces")}</div>`,
      m.drive === "train"
        ? `+/−=${m.nCrestFlips ?? 0} · n=${m.n}`
        : `n=${m.n}`
    );
    return;
  }
  if (state.bridgeMode === "sigma") {
    const m = sigmaField.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const reg = sigmaRegimes().find((r) => r.id === m.regime) || sigmaRegimes()[0];
    const M = m.matrix || [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    const faces = m.faces || [0, 0, 0, 0];
    const force = m.force;
    const forceLine = force
      ? `<div class="eq-line">${T.forceRow || "fuerza"} · <strong>${force.force}</strong> · ${force.regime}</div>` +
        `<div class="eq-line muted">${force.mechanism} · ${force.reach}</div>`
      : "";
    setLiveEq(
      `<div class="eq-line"><code>σᵢⱼ</code> Eq.12 · ${T.regime} · <strong>${reg.title}</strong></div>` +
        forceLine +
        `<div class="eq-line"><code>[[${fmt(M[0][0], 2)}, ${fmt(M[0][1], 2)}, ${fmt(M[0][2], 2)}],</code></div>` +
        `<div class="eq-line"><code> [${fmt(M[1][0], 2)}, ${fmt(M[1][1], 2)}, ${fmt(M[1][2], 2)}],</code></div>` +
        `<div class="eq-line"><code> [${fmt(M[2][0], 2)}, ${fmt(M[2][1], 2)}, ${fmt(M[2][2], 2)}]]</code></div>` +
        `<div class="eq-line"><code>P</code>=${fmt(m.P, 3)} · <code>h₊</code>=${fmt(m.hp, 3)} · <code>hₓ</code>=${fmt(m.hx, 3)}</div>` +
        `<div class="eq-line"><code>dip</code>=${fmt(m.dip, 3)} · <code>${T.strong}</code>=${fmt(m.strong, 3)} · <code>${T.weak || "débil"}</code>=${fmt(m.weak ?? 0, 3)}</div>` +
        `<div class="eq-line">${T.faces || "caras"} · f0…f3 = ${faces.map((v) => fmt(v, 2)).join(", ")}</div>` +
        `<div class="eq-line muted">${T.sigmaNote} · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "entangle") {
    const m = entangle.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const bell = backingEntangle();
    setLiveEq(
      `<div class="eq-line"><code>Ψ_AB</code> ${S("sobre", "over")} <code>C(τ)</code> · ${T.oneMode}</div>` +
        `<div class="eq-line"><code>φ_A = φ_B = ωτ</code> · corr=${fmt(m.corr, 4)}</div>` +
        `<div class="eq-line">Δx=${fmt(m.sep, 1)} ℓ_P · ${T.vSignal} ≡ 0</div>` +
        `<div class="eq-line"><code>S</code>=${fmt(bell.S, 6)} · 2√2=${fmt(bell.Smax, 6)} · clásico=${bell.Sclass}</div>` +
        `<div class="eq-line muted">${T.sharedFlips}=${m.flips} · τ=${tau}</div>`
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
        `<div class="eq-line">v_circ=${fmt(m.vCirc, 3)} · ${T.vBaryOnly}=${fmt(m.vBaryOnly, 3)}</div>` +
        `<div class="eq-line muted">${T.haloNote} · τ=${tau}</div>`
    );
    return;
  }
  if (state.bridgeMode === "inertia") {
    const m = inertia.getLive?.();
    if (!m) {
      setLiveEq(null);
      return;
    }
    const phaseName = T.inertiaPhases[m.phase] || m.phase;
    setLiveEq(
      `<div class="eq-line"><code>E = 𝒯 · c²</code> = ${fmt(m.E, 3)}</div>` +
        `<div class="eq-line"><code>a ≈ F / 𝒯</code> · ${T.inertiaNote}</div>` +
        `<div class="eq-line">𝒯=${fmt(m.T, 2)} · v=${fmt(m.v, 3)}c · a=${fmt(m.a, 3)}</div>` +
        `<div class="eq-line">F=${fmt(m.Fdrive, 2)} · ${T.phase} · <strong>${phaseName}</strong></div>` +
        `<div class="eq-line">${T.redistrib}=${fmt(m.redistrib, 3)}</div>` +
        `<div class="eq-line muted">${T.noPoint} · τ=${tau}</div>`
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
      `<div class="eq-line"><code>c ≡ ℓ_P/Δτ</code> · ${T.rigidMesh}</div>` +
        `<div class="eq-line">${T.arm} · ${m.cells} ${T.cells} · L=${fmt(m.L, 2)} ℓ_P</div>` +
        `<div class="eq-line"><code>Δτ_x</code>=${fmt(m.tauX, 2)} · <code>Δτ_z</code>=${fmt(m.tauZ, 2)}</div>` +
        `<div class="eq-line"><strong>Δτ_TUEP</strong>=${fmt(m.deltaTuep, 4)} (${T.nullWord})</div>` +
        `<div class="eq-line"><em>${T.ether}</em>=${fmt(m.deltaEther, 3)} (β=${fmt(m.vEther, 2)})</div>` +
        `<div class="eq-line muted">${T.roundTrip} · τ=${tau}</div>`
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
      `<div class="eq-line"><code>σᵢⱼ ⊂ h₊, hₓ</code> · ${T.mode} <strong>${m.pol}</strong></div>` +
        `<div class="eq-line"><code>h₊</code>=${fmt(m.hp, 3)} · <code>hₓ</code>=${fmt(m.hx, 3)}</div>` +
        `<div class="eq-line">|ΔL/L|=${fmt(m.dL_L, 4)} · strain=${fmt(m.strain, 3)}</div>` +
        `<div class="eq-line">${T.residual}=${m.residual.toExponential(2)} · ${T.bound}=${m.bound.toExponential(0)}</div>` +
        `<div class="eq-line">${m.withinBound ? `<strong>${T.withinBound}</strong>` : `<em>${T.outBound}</em>`} · ${T.bridgeF2}</div>` +
        `<div class="eq-line muted">${T.notLigo} · τ=${tau}</div>`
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
      `<div class="eq-line">${T.space} · <strong>${T.quantized}</strong> (ẋᵥ=0)</div>` +
        `<div class="eq-line"><code>v ≈ H · d</code> · ${T.galaxiesRecede}</div>` +
        `<div class="eq-line">d=${fmt(m.d, 2)} · v≈${fmt(m.vRec, 3)}c · <code>z≈v/c</code>≈${fmt(m.z, 3)}</div>` +
        `<div class="eq-line">a<sub>red</sub>≡${fmt(m.a, 1)} · a<sub>FLRW</sub>≈${fmt(m.aFlrw ?? backingCosmos(Math.max(1, tau)).aFlrw, 3)} · ${T.mesh} ${m.meshMoves ? T.moving : `<strong>${T.noStretch}</strong>`}</div>` +
        `<div class="eq-line muted">${m.mode === "contrast" ? T.contrastVisible : T.tuepReading} · τ=${tau}</div>`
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
  dockOpts.classList.remove(
    "dock-opts--orbitals",
    "dock-opts--macro",
    "dock-opts--bridges",
    "dock-opts--min",
    "dock-opts--falsify"
  );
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
  const U = ui();
  if (bridgeSubKicker) bridgeSubKicker.textContent = U.sigmaKicker;
  if (bridgeSubHint) bridgeSubHint.textContent = U.sigmaHint;
  for (const r of sigmaRegimes()) {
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
  const U = ui();
  atomPauseBtn.textContent = state.paused ? U.resume : U.pause;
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
  btn.title = ui().orbitalChipTitle(spectro, protons, electrons);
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

/** Miniaturas Planck (mismo formato que átomo / macro). */
const MIN_WAVE_THUMBS = {
  travel: () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M3 14 C7 6, 11 22, 15 14 S23 6, 27 14 S33 22, 35 14" fill="none" stroke="#e8a45a" stroke-width="2" stroke-linecap="round"/><path d="M3 18 C7 10, 11 26, 15 18 S23 10, 27 18 S33 26, 35 18" fill="none" stroke="#5ec4e0" stroke-width="1.4" opacity="0.75"/><path d="M28 8 L34 14 L28 20" fill="none" stroke="#ffe8b0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  radial: () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="18" cy="14" r="2.2" fill="#ffe8b0"/><circle cx="18" cy="14" r="5.5" fill="none" stroke="#e8a45a" stroke-width="1.5"/><circle cx="18" cy="14" r="9" fill="none" stroke="#5ec4e0" stroke-width="1.3" opacity="0.85"/><circle cx="18" cy="14" r="12.2" fill="none" stroke="#3a6a80" stroke-width="1.1" opacity="0.7"/></svg>`,
  stand: () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M5 14 V8 M11 14 V4 M17 14 V7 M23 14 V4 M29 14 V8" stroke="#e8a45a" stroke-width="2.2" stroke-linecap="round"/><path d="M5 14 V20 M11 14 V24 M17 14 V21 M23 14 V24 M29 14 V20" stroke="#5ec4e0" stroke-width="2.2" stroke-linecap="round"/><line x1="3" y1="14" x2="33" y2="14" stroke="#6a8090" stroke-width="1" opacity="0.7"/></svg>`,
  coil: () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M18 14 m-2 0 a2 2 0 1 1 4 0 a4 4 0 1 1 -8 0 a6.5 6.5 0 1 1 13 0 a9 9 0 1 1 -18 0" fill="none" stroke="#c46ad0" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="14" r="1.6" fill="#ffe8b0"/></svg>`,
  elastic: () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M8 20 L18 6 L28 20 Z" fill="none" stroke="#e8a45a" stroke-width="1.4"/><path d="M12 18 L18 10 L24 18 Z" fill="#5ec4e0" opacity="0.55"/><circle cx="18" cy="14" r="2" fill="#ffe8b0"/></svg>`,
};

/** Chip Planck con miniatura (como orbitales). */
function addMinWaveChip(wave, active, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chip chip--orbital" + (active ? " active" : "");
  const thumb = (MIN_WAVE_THUMBS[wave.id] || MIN_WAVE_THUMBS.travel)();
  const sub = wave.hint || "";
  btn.innerHTML = `<span class="chip-thumb" aria-hidden="true">${thumb}</span><span class="chip-copy"><span class="chip-type">${wave.label}</span><span class="chip-shape">${sub}</span></span>`;
  btn.title = `${wave.label}${sub ? " · " + sub : ""}`;
  btn.addEventListener("click", onClick);
  dockOpts.append(btn);
  return btn;
}

/** Chip con miniatura dentro del submenú (vista / CI). */
function addThumbSubChip(parent, { thumb, title, sub, active, onClick }) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "chip chip--orbital chip--subthumb" + (active ? " active" : "");
  btn.innerHTML = `<span class="chip-thumb" aria-hidden="true">${thumb}</span><span class="chip-copy"><span class="chip-type">${title}</span><span class="chip-shape">${sub}</span></span>`;
  btn.title = `${title} · ${sub}`;
  btn.addEventListener("click", onClick);
  parent.append(btn);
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

function hideCascade() {
  cascade.hide();
  cascadeHud.hide();
  cascadePlayBtn = null;
}

function hideBridges() {
  cCap.hide();
  dilation.hide();
  sigmaField.hide();
  elasticMesh.hide();
  entangle.hide();
  darkMatter.hide();
  inertia.hide();
  michelson.hide();
  polDetect.hide();
  cosmos.hide();
  maxwell.hide();
  setBridgeSubVisible(false);
}

function paintMaxwellSubmenu() {
  if (!bridgeSub || !bridgeSubOpts) return;
  setBridgeSubVisible(true);
  bridgeSubOpts.innerHTML = "";
  bridgeSubOpts.classList.add("bridge-sub__opts--thumbs");
  if (bridgeSubKicker)
    bridgeSubKicker.textContent = S("Sector vectorial", "Vector sector");
  if (bridgeSubHint)
    bridgeSubHint.textContent = S(
      "E,F (Maxwell) · h₊ (cizalladura) — cadena 1D kernel",
      "E,F (Maxwell) · h₊ (shear) — 1D kernel chain"
    );
  const mode = maxwell.getMode?.() || "em";
  const thumbEm = `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M4 16 C10 6,16 22,22 12 S30 8,34 18" fill="none" stroke="#e8a45a" stroke-width="1.6"/><path d="M4 20 C10 12,16 24,22 16 S30 12,34 20" fill="none" stroke="#5ec4e0" stroke-width="1.2"/></svg>`;
  const thumbSh = `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M6 8 H30 M6 20 H30 M10 8 V20 M26 8 V20" stroke="#c46ad0" stroke-width="1.5" fill="none"/></svg>`;
  addThumbSubChip(bridgeSubOpts, {
    thumb: thumbEm,
    title: S("Maxwell E,F", "Maxwell E,F"),
    sub: S("Faraday–Ampère", "Faraday–Ampère"),
    active: mode === "em",
    onClick: () => {
      maxwell.setMode("em");
      paintMaxwellSubmenu();
      paintLiveEq(engine.tau ?? 0);
    },
  });
  addThumbSubChip(bridgeSubOpts, {
    thumb: thumbSh,
    title: S("Cizalladura h₊", "Shear h₊"),
    sub: S("Espín 2 · 1D", "Spin 2 · 1D"),
    active: mode === "shear",
    onClick: () => {
      maxwell.setMode("shear");
      paintMaxwellSubmenu();
      paintLiveEq(engine.tau ?? 0);
    },
  });
}

function paintElasticSubmenu() {
  if (!bridgeSub || !bridgeSubOpts) return;
  bridgeSubOpts.innerHTML = "";
  bridgeSubOpts.classList.add("bridge-sub__opts--thumbs");
  const waveId = state.minWave;
  const showCi = waveId === "elastic";

  if (bridgeSubKicker)
    bridgeSubKicker.textContent = S("Vista de la red", "Lattice view");
  if (bridgeSubHint) {
    bridgeSubHint.textContent = showCi
      ? S("Zoom · condición inicial", "Zoom · initial condition")
      : S("Zoom", "Zoom");
  }

  const thumbClose = () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M10 22 L18 8 L26 22 Z" fill="rgba(232,164,90,0.35)" stroke="#e8a45a" stroke-width="1.3"/><path d="M14 20 L18 12 L22 20 Z" fill="#5ec4e0" opacity="0.55"/><circle cx="18" cy="16" r="1.5" fill="#ffe8b0"/></svg>`;
  const thumbMid = () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M4 22 L10 10 L16 22 Z" fill="rgba(232,164,90,0.4)" stroke="#e8a45a" stroke-width="1"/><path d="M12 22 L18 9 L24 22 Z" fill="rgba(94,196,224,0.35)" stroke="#5ec4e0" stroke-width="1"/><path d="M20 22 L26 10 L32 22 Z" fill="rgba(232,164,90,0.35)" stroke="#e8a45a" stroke-width="1"/></svg>`;
  const thumbWide = () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M2 16 C6 8,10 24,14 16 S22 8,26 16 S32 24,36 16" fill="none" stroke="#e8a45a" stroke-width="1.6"/><path d="M2 20 C6 12,10 28,14 20 S22 12,26 20 S32 28,36 20" fill="none" stroke="#5ec4e0" stroke-width="1.2" opacity="0.8"/><circle cx="8" cy="14" r="1.2" fill="#e8a45a"/><circle cx="18" cy="18" r="1.2" fill="#5ec4e0"/><circle cx="28" cy="14" r="1.2" fill="#e8a45a"/></svg>`;
  const thumbTrain = () => MIN_WAVE_THUMBS.travel();
  const thumbPulse = () => MIN_WAVE_THUMBS.radial();
  const thumbFlip = () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><circle cx="13" cy="14" r="6" fill="#e8a45a" opacity="0.85"/><circle cx="23" cy="14" r="6" fill="#5ec4e0" opacity="0.85"/><path d="M11 9 L15 14 L11 19 M25 9 L21 14 L25 19" fill="none" stroke="#070c11" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  const thumbReset = () =>
    `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="28" rx="4" fill="#070c11"/><path d="M26 10 A9 9 0 1 0 27 18" fill="none" stroke="#8ec4d6" stroke-width="2" stroke-linecap="round"/><path d="M22 7 L27 10 L23 14" fill="none" stroke="#ffe8b0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  for (const s of /** @type {const} */ ([2, 4, 6])) {
    const title =
      s === 2 ? S("Cerca", "Close") : s === 4 ? S("Media", "Mid") : S("Amplia", "Wide");
    const sub =
      s === 2
        ? S("Pocas celdas", "Few cells")
        : s === 4
          ? S("Cúmulo corto", "Short cluster")
          : S("~3000 celdas", "~3000 cells");
    const thumb = s === 2 ? thumbClose : s === 4 ? thumbMid : thumbWide;
    addThumbSubChip(bridgeSubOpts, {
      thumb: thumb(),
      title,
      sub,
      active: state.elasticScale === s,
      onClick: () => {
        state.elasticScale = s;
        if (s === 6 && showCi) {
          state.elasticDrive = "train";
          elasticMesh.setDrive("train");
        }
        elasticMesh.setScale(s);
        paintElasticSubmenu();
        paintLiveEq(engine.tau ?? 0);
        applySceneCopy(minScene(waveId));
      },
    });
  }

  if (showCi) {
    addThumbSubChip(bridgeSubOpts, {
      thumb: thumbTrain(),
      title: S("Tren", "Train"),
      sub: S("Cúmulo → onda", "Cluster → wave"),
      active: state.elasticDrive === "train",
      onClick: () => {
        state.elasticDrive = "train";
        elasticMesh.setDrive("train");
        paintElasticSubmenu();
        paintLiveEq(engine.tau ?? 0);
      },
    });
    addThumbSubChip(bridgeSubOpts, {
      thumb: thumbPulse(),
      title: S("Impulso", "Pulse"),
      sub: S("Un empujón", "One shove"),
      active: state.elasticDrive === "local",
      onClick: () => {
        state.elasticDrive = "local";
        elasticMesh.setDrive("local");
        paintElasticSubmenu();
        paintLiveEq(engine.tau ?? 0);
      },
    });
  }

  addThumbSubChip(bridgeSubOpts, {
    thumb: thumbFlip(),
    title: state.elasticPulse === "under" ? S("→ Sobre+", "→ Over+") : S("→ Sub−", "→ Under−"),
    sub: S("Invertir signo", "Flip sign"),
    active: false,
    onClick: () => {
      state.elasticPulse = state.elasticPulse === "under" ? "over" : "under";
      elasticMesh.setPulse(state.elasticPulse);
      paintElasticSubmenu();
      paintLiveEq(engine.tau ?? 0);
    },
  });
  addThumbSubChip(bridgeSubOpts, {
    thumb: thumbReset(),
    title: ui().reset,
    sub: S("Desde τ=0", "From τ=0"),
    active: false,
    onClick: () => {
      elasticMesh.reset();
      paintLiveEq(engine.tau ?? 0);
    },
  });
  setBridgeSubVisible(true);
}

function paintCosmosSubmenu() {
  if (!bridgeSub || !bridgeSubOpts) return;
  bridgeSubOpts.innerHTML = "";
  const U = ui();
  if (bridgeSubKicker) bridgeSubKicker.textContent = U.cosmosKicker;
  if (bridgeSubHint) bridgeSubHint.textContent = U.cosmosHint;
  for (const o of U.cosmosOpts) {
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
  const U = ui();
  if (bridgeSubKicker) bridgeSubKicker.textContent = U.polKicker;
  if (bridgeSubHint) bridgeSubHint.textContent = U.polHint;
  for (const o of U.polOpts) {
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
  setOptsVisible(true, ui().optsBridges);
  dockOpts.classList.add("dock-opts--bridges");
  for (const mode of localizedModes(BRIDGE_MODES, bridgeModesCopy)) {
    addMacroChip(mode, state.bridgeMode === mode.id, () => {
      state.bridgeMode = /** @type {typeof state.bridgeMode} */ (mode.id);
      applyBridges();
    });
  }
  addChip(ui().reset, false, () => {
    if (state.bridgeMode === "ccap") cCap.reset(lastFrameT);
    else if (state.bridgeMode === "dilation") dilation.reset();
    else if (state.bridgeMode === "sigma") sigmaField.reset();
    else if (state.bridgeMode === "elastic") elasticMesh.reset();
    else if (state.bridgeMode === "maxwell") maxwell.reset();
    else if (state.bridgeMode === "entangle") entangle.reset();
    else if (state.bridgeMode === "dark") darkMatter.reset();
    else if (state.bridgeMode === "inertia") inertia.reset(lastFrameT);
    else if (state.bridgeMode === "michelson") michelson.reset(lastFrameT);
    else if (state.bridgeMode === "poldet") polDetect.reset(lastFrameT);
    else cosmos.reset(lastFrameT);
  });

  if (state.bridgeMode === "ccap") {
    cCap.show();
    engine.resetCamera([0, 3.2, 7.5], [0, 0.2, 0]);
  } else if (state.bridgeMode === "dilation") {
    dilation.show();
    engine.resetCamera([0, 5.0, 8.5], [0, 0.5, 0]);
  } else if (state.bridgeMode === "sigma") {
    paintSigmaSubmenu();
    sigmaField.show({ regime: state.sigmaRegime });
    // Vista frontal amplia: ① disfenoides | ② efecto en la red
    engine.resetCamera([0, 3.6, 9.2], [0, 0.2, 0]);
  } else if (state.bridgeMode === "elastic") {
    paintElasticSubmenu();
    elasticMesh.show({
      scale: state.elasticScale,
      pulse: state.elasticPulse,
      drive: state.elasticDrive,
      camera: true,
    });
  } else if (state.bridgeMode === "maxwell") {
    paintMaxwellSubmenu();
    maxwell.show();
    engine.resetCamera([0, 1.8, 6.2], [0, 0, 0]);
  } else if (state.bridgeMode === "entangle") {
    entangle.show();
    engine.resetCamera([0, 3.2, 8.8], [0, 0.3, 0]);
  } else if (state.bridgeMode === "dark") {
    darkMatter.show();
    engine.resetCamera([0.2, 7.4, 9.2], [0, 0, 0]);
  } else if (state.bridgeMode === "inertia") {
    inertia.show();
    engine.resetCamera([0, 3.0, 7.2], [0, 0.2, 0]);
  } else if (state.bridgeMode === "michelson") {
    michelson.show();
    engine.resetCamera([3.2, 4.8, 5.5], [1.2, 0.1, 1.2]);
  } else if (state.bridgeMode === "poldet") {
    paintPolSubmenu();
    if (state.polLock === "h+") polDetect.setPol?.(0);
    else if (state.polLock === "hx") polDetect.setPol?.(1);
    else polDetect.clearPolLock?.();
    polDetect.show();
    engine.resetCamera([0.4, 5.5, 6.2], [0.6, 0, 0.6]);
  } else {
    paintCosmosSubmenu();
    cosmos.setMode?.(state.cosmosMode);
    cosmos.show();
    engine.resetCamera([0.2, 5.8, 7.2], [0, 0.1, 0]);
  }
  const scene = bridgeScene({
    mode: state.bridgeMode,
    regime: state.sigmaRegime,
    contrast: state.cosmosMode === "contrast",
  });
  applySceneCopy(scene);
  paintBridgeLiveEq(engine.tau ?? 0);
}

function isCascadeEmbed() {
  return document.documentElement.classList.contains("cascade-embed");
}

function applyGlobal() {
  fog.hide();
  hideAtomish();
  well.hide();
  gwaves.hide();
  hideBridges();
  engine.setDualView(null);
  world.setVisible(false);
  setAtomToolsVisible(false);
  setCollideLegendVisible(false);
  setBridgeSubVisible(false);
  const embed = isCascadeEmbed();
  if (engine.controls) {
    // En iframe de la landing: cine automático, sin orbit/drag.
    engine.controls.enabled = !embed;
    engine.controls.enableRotate = !embed;
    engine.controls.enablePan = !embed;
  }
  clearOpts();
  if (!embed) {
    setOptsVisible(true, ui().optsGlobal);
    const U = ui();
    cascadePlayBtn = addChip(U.pause, false, () => {
      const playing = cascade.getLive?.()?.autoPlay !== false;
      cascade.setAutoPlay(!playing);
      syncCascadePlayBtn();
      paintGlobalLiveEq(engine.tau ?? 0);
    });
    cascadePlayBtn.classList.add("chip--pause");
    addChip(U.reset, false, () => {
      cascade.reset(lastFrameT);
      cascade.show({ t0: lastFrameT, autoPlay: true });
      cascadeHud.show();
      syncCascadePlayBtn();
    });
    addChip(U.exportBlender, false, () => {
      void (async () => {
        try {
          const wasPlaying = cascade.getLive?.()?.autoPlay !== false;
          cascade.setAutoPlay(false);
          syncCascadePlayBtn();
          const out = await cascade.exportBlender({ fps: 30, durationS: 40 });
          if (wasPlaying) {
            cascade.setAutoPlay(true);
            syncCascadePlayBtn();
          }
          console.info("[TUEP] Export Blender:", out.jsonName, out.glbName);
          setSimLegend(
            `Exportado: ${out.jsonName} + ${out.glbName || "—"}. Ver simulations/cascade-blender/README.md`
          );
        } catch (err) {
          console.error(err);
          setSimLegend(`Export Blender falló: ${err?.message || err}`);
        }
      })();
    });
  } else {
    setOptsVisible(false);
    cascadeHud.hide();
  }
  cascade.show({ t0: lastFrameT, autoPlay: true });
  if (!embed) {
    cascadeHud.show();
    syncCascadePlayBtn();
  }
  const scene = bridgeScene({ mode: "cascade" });
  if (embed) {
    setHud(scene.hudTitle, scene.hudLine);
    setHudMore("");
    setSimLegend(null);
    setLiveEq(null);
    // Avisa a la landing: el iframe ya no basta; la cascada está montada.
    const ping = () => {
      try {
        window.parent?.postMessage({ type: "tuep-cascade-ready" }, "*");
      } catch {
        /* ignore */
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(ping));
  } else {
    applySceneCopy(scene);
    paintGlobalLiveEq(engine.tau ?? 0);
  }
}

function applyMin() {
  fog.hide();
  hideAtomish();
  well.hide();
  gwaves.hide();
  hideBridges();
  hideCascade();
  engine.setDualView(null);
  // Cascada escala/oculta engine.world — restaurar siempre al volver a Planck
  if (engine.world) {
    engine.world.visible = true;
    engine.world.scale.setScalar(1);
    engine.world.position.set(0, 0, 0);
    engine.world.quaternion.identity();
  }
  setAtomToolsVisible(false);
  setCollideLegendVisible(false);
  clearOpts();
  setOptsVisible(true, ui().optsMin);
  // Misma rejilla 2×N con miniaturas que el átomo
  dockOpts.classList.add("dock-opts--orbitals", "dock-opts--min");

  const waves = minWaves();
  const wave = waves.find((w) => w.id === state.minWave) || waves[0];
  const order = ["travel", "radial", "stand", "coil", "elastic"];
  for (const id of order) {
    const w = waves.find((x) => x.id === id);
    if (!w) continue;
    addMinWaveChip(w, w.id === wave.id, () => {
      state.minWave = w.id;
      applyMin();
    });
  }

  // travel / radial / stand / elastic → leapfrog cara–cara (EXACTO)
  // coil → campo GPU continuo (METÁFORA)
  const faceCascade = ["travel", "radial", "stand", "elastic"].includes(wave.id);
  if (faceCascade) {
    world.setVisible(false);
    const pattern =
      wave.id === "radial" ? "radial" : wave.id === "stand" ? "standing" : "train";
    const drive =
      wave.id === "elastic"
        ? state.elasticDrive
        : wave.id === "radial"
          ? "local"
          : "train";
    elasticMesh.show({
      scale: state.elasticScale,
      pulse: state.elasticPulse,
      drive,
      pattern,
      camera: true,
    });
    paintElasticSubmenu();
    paintLiveEq(engine.tau ?? 0);
  } else {
    elasticMesh.hide();
    setBridgeSubVisible(false);
    world.setVisible(true);
    engine.camera.fov = 60;
    engine.camera.updateProjectionMatrix();
    engine.controls.maxDistance = 120;
    engine.controls.minDistance = 4.0;
    engine.resetCamera([24.5, 14.2, 26.5], [0, 0, 0]);

    const bWave = backingMinWave(wave.id);
    world.setField({
      mode: FieldMode.WAVE_SERPENTINE,
      amp: 4.0,
      k: bWave.k ?? 1.25,
      omega: bWave.omega ?? 3.4,
      colorMode: 2,
      opacity: 1.0,
      nuclear: 0,
    });
    setDoing(minDoing(wave.id));
  }
  const scene = minScene(wave);
  applySceneCopy(scene);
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
    applySceneCopy(atomScene({ view: "collide", spectro: orbitalSpectro(orb.n, orb.l) }));
    return;
  }

  collide.hide();
  atomView.setDisruption(0);
  collide.setPaused(state.paused);
  setCollideLegendVisible(false);
  setOptsVisible(true, ui().optsAtom);
  dockOpts.classList.add("dock-opts--orbitals");
  for (const o of ORBITALS) {
    addOrbitalChip(o, o.id === orb.id, () => {
      state.orbitalId = o.id;
      applyAtom();
    });
  }
  syncPauseBtn();
  const type = orbitalTypeName(orb.n, orb.l);
  applySceneCopy(
    atomScene({
      view: "atom",
      spectro: orbitalSpectro(orb.n, orb.l),
      type,
    })
  );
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
  if (hudTitle) hudTitle.closest(".hud")?.removeAttribute("hidden");
  if (engine.controls) engine.controls.enabled = false;
  const colorStrip = document.getElementById("color-strip");
  if (colorStrip) colorStrip.hidden = true;
  setOptsVisible(true, ui().optsFalsify);
  dockOpts.classList.add("dock-opts--falsify");
  falsify.bindSidebar({
    opts: dockOpts,
    extras: bridgeSubOpts,
    extrasKicker: bridgeSubKicker,
    extrasHint: bridgeSubHint,
    setExtrasVisible: setBridgeSubVisible,
  });
  falsify.show();
  setHud(ui().falsifyTitle, ui().falsifyLine);
  setHudMore(ui().falsifyMore || "");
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
  setOptsVisible(true, ui().optsMacro);
  dockOpts.classList.add("dock-opts--macro");

  for (const mode of localizedModes(MACRO_MODES, macroModesCopy)) {
    addMacroChip(mode, state.macroMode === mode.id, () => {
      state.macroMode = /** @type {"bodies" | "well" | "gwaves"} */ (mode.id);
      applyMacro();
    });
  }
  addChip(ui().reset, false, () => {
    if (state.macroMode === "well") well.reset();
    else if (state.macroMode === "bodies") fog.reset(lastFrameT);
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
    applySceneCopy(macroScene({ mode: "well" }));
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
    {
      const bg = backingGwaves(2.35, 1.25, state.gwPol);
      gwaves.show({ pol: state.gwPol, amp: 1.25, k: bg.k, omega: bg.omega });
    }
    state.gwPol = gwaves.getPol();
    const polName = gwPolName(state.gwPol);
    engine.resetCamera([0.2, 7.8, 9.2], [0, 0, 0]);
    applySceneCopy(macroScene({ mode: "gwaves", polName }));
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
    fog.show({ mass: 1.35, push: 1.25, t0: lastFrameT });
    engine.resetCamera([0.2, 7.8, 9.2], [0, 0, 0]);
    applySceneCopy(macroScene({ mode: "bodies" }));
  }
}

function setScaleHere(scale) {
  if (!hudHere) return;
  const map = ui().scaleHere || {};
  hudHere.textContent = map[scale] || map.min || "";
}

function activate(scale) {
  state.scale = scale;
  for (const btn of scaleBtns) {
    btn.classList.toggle("is-active", btn.dataset.scale === scale);
  }
  history.replaceState(null, "", `#${scale}`);
  setScaleHere(scale);
  ensureMesh(scale);
  stage?.classList.toggle("stage--falsify", scale === "falsify");
  if (scale !== "falsify") {
    falsify.hide();
    hudTitle?.closest(".hud")?.removeAttribute("hidden");
    if (engine.controls) engine.controls.enabled = true;
    const colorStrip = document.getElementById("color-strip");
    if (colorStrip) colorStrip.hidden = false;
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
  if (scale !== "global") hideCascade();
  if (scale !== "atom") hideAtomish();
  if (scale === "atom") applyAtom();
  else if (scale === "macro") applyMacro();
  else if (scale === "global") applyGlobal();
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

/** Barra espaciadora: Play/Pausa en Visión Global (y átomo si aplica). */
window.addEventListener("keydown", (e) => {
  if (e.code !== "Space" && e.key !== " ") return;
  // En iframe de la landing no hay controles: deja pasar el scroll/foco al padre.
  if (isCascadeEmbed()) return;
  const tag = /** @type {HTMLElement} */ (e.target)?.tagName?.toLowerCase?.();
  if (tag === "input" || tag === "textarea" || tag === "select" || /** @type {HTMLElement} */ (e.target)?.isContentEditable) {
    return;
  }
  e.preventDefault();
  if (state.scale === "global") {
    const playing = cascade.getLive?.()?.autoPlay !== false;
    cascade.setAutoPlay(!playing);
    syncCascadePlayBtn();
    paintGlobalLiveEq(engine.tau ?? 0);
    return;
  }
  if (state.scale === "atom") {
    setAtomPaused(!state.paused);
    if (state.atomView === "collide") paintCollideLegend();
  }
});

engine.setFrame((t, tau, meta = {}) => {
  lastFrameT = t;
  world.tick(t);
  fog.tick(t);
  well.tick(t);
  gwaves.tick(t);
  cCap.tick(t);
  dilation.tick(t);
  sigmaField.tick(t);
  try {
    elasticMesh.tick(t);
  } catch (err) {
    console.error("[elasticMesh.tick]", err);
  }
  entangle.tick(t);
  darkMatter.tick(t);
  inertia.tick(t);
  michelson.tick(t);
  maxwell.tick(t);
  cascade.tick(t);
  if (state.scale === "global") {
    cascadeHud.update(cascade.getLive?.() ?? null);
  }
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

/* ------------------------------------------------------------------ */
/* Tour · toast · números plegados · franja de color                   */
/* ------------------------------------------------------------------ */

const TOUR_KEY = "tuep-sim-tour-v1";
const LIVE_FOLD_KEY = "tuep-live-fold-v1";
const secTour = document.getElementById("sec-tour");
const tourKicker = document.getElementById("tour-kicker");
const tourText = document.getElementById("tour-text");
const tourNextBtn = document.getElementById("tour-next");
const tourSkipBtn = document.getElementById("tour-skip");
const tourRestartBtn = document.getElementById("tour-restart");
const tourRestartRow = document.getElementById("tour-restart-row");
const liveFoldBtn = document.getElementById("live-fold-btn");
const liveEqPreview = document.getElementById("sim-live-eq-preview");
const sceneToast = document.getElementById("scene-toast");
const colorStrip = document.getElementById("color-strip");

let tourStep = 0;
let toastTimer = 0;
let liveFoldOpen = sessionStorage.getItem(LIVE_FOLD_KEY) === "1";
let liveCaption = "";

function syncColorStrip() {
  if (!colorStrip) return;
  const U = ui();
  colorStrip.innerHTML =
    `<span class="color-strip__item"><i style="background:#e8a45a"></i> ${U.colorMore}</span>` +
    `<span class="color-strip__item"><i style="background:#5ec4e0"></i> ${U.colorLess}</span>` +
    `<span class="color-strip__item color-strip__item--mute">${U.colorFixed}</span>`;
}

function syncLiveFoldUi() {
  if (!liveFoldBtn || !simLiveEqBody) return;
  const U = ui();
  liveFoldBtn.textContent = liveFoldOpen ? U.liveHide : U.liveShow;
  liveFoldBtn.setAttribute("aria-expanded", liveFoldOpen ? "true" : "false");
  simLiveEqBody.hidden = !liveFoldOpen;
  if (simLiveEq) simLiveEq.classList.toggle("is-open", liveFoldOpen);
  if (liveEqPreview) {
    if (liveFoldOpen) {
      liveEqPreview.hidden = true;
    } else {
      liveEqPreview.hidden = false;
      liveEqPreview.textContent = liveCaption
        ? `${liveCaption} · ${U.livePreview}`
        : U.livePreview;
    }
  }
  if (fidelitySeal) {
    fidelitySeal.title = liveFoldOpen ? U.liveHide : U.liveShow;
    fidelitySeal.setAttribute("aria-expanded", liveFoldOpen ? "true" : "false");
  }
}

function setLiveFold(open) {
  liveFoldOpen = !!open;
  sessionStorage.setItem(LIVE_FOLD_KEY, liveFoldOpen ? "1" : "0");
  syncLiveFoldUi();
}

function toggleLiveFold() {
  setLiveFold(!liveFoldOpen);
}

function showSceneToast(_text) {
  // Silenciado: el header ya dice qué hay en pantalla.
  if (sceneToast) {
    sceneToast.hidden = true;
    sceneToast.classList.remove("is-on");
  }
}

function tourDismissed() {
  try {
    return localStorage.getItem(TOUR_KEY) === "1";
  } catch {
    return true;
  }
}

function syncTourChrome() {
  const embed = isCascadeEmbed();
  const done = tourDismissed();
  const active = !done && !embed;
  if (secTour) secTour.hidden = !active;
  // «Repetir tour» solo con ?tour=1 (no como ruido permanente)
  const wantRestart = !embed && new URLSearchParams(location.search).get("tour") === "1";
  if (tourRestartRow) tourRestartRow.hidden = !wantRestart;
  if (tourRestartBtn) tourRestartBtn.textContent = ui().tourRestart;
}

function markTourDone() {
  try {
    localStorage.setItem(TOUR_KEY, "1");
  } catch {
    /* ignore */
  }
  syncTourChrome();
}

function restartTour() {
  try {
    localStorage.removeItem(TOUR_KEY);
  } catch {
    /* ignore */
  }
  runTourStep(0);
}

function paintTourStep() {
  if (!secTour || tourDismissed() || isCascadeEmbed()) {
    syncTourChrome();
    return;
  }
  const steps = ui().tourSteps;
  const step = steps[tourStep] || steps[0];
  secTour.hidden = false;
  if (tourRestartRow) tourRestartRow.hidden = true;
  if (tourKicker) tourKicker.textContent = step.kicker;
  if (tourText) tourText.textContent = step.text;
  if (tourNextBtn) {
    tourNextBtn.textContent = tourStep >= steps.length - 1 ? ui().tourDone : ui().tourNext;
  }
  if (tourSkipBtn) tourSkipBtn.textContent = ui().tourSkip;
}

function runTourStep(i) {
  tourStep = i;
  paintTourStep();
  if (i === 0) {
    state.minWave = "travel";
    activate("min");
  } else if (i === 1) {
    state.minWave = "elastic";
    state.elasticScale = 6;
    state.elasticDrive = "train";
    activate("min");
  } else if (i === 2) {
    state.macroMode = "bodies";
    activate("macro");
  }
}

if (hudMoreBtn) {
  hudMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleHudMore();
  });
}
if (liveFoldBtn) {
  liveFoldBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLiveFold();
  });
}
if (fidelitySeal) {
  fidelitySeal.addEventListener("click", (e) => {
    e.preventDefault();
    toggleLiveFold();
  });
  fidelitySeal.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleLiveFold();
    }
  });
}
if (tourSkipBtn) {
  tourSkipBtn.addEventListener("click", () => markTourDone());
}
if (tourNextBtn) {
  tourNextBtn.addEventListener("click", () => {
    const steps = ui().tourSteps;
    if (tourStep >= steps.length - 1) {
      markTourDone();
      return;
    }
    runTourStep(tourStep + 1);
  });
}
if (tourRestartBtn) {
  tourRestartBtn.addEventListener("click", () => restartTour());
}

const hashRaw = (location.hash || "").replace("#", "");
const hash = hashRaw === "cascade" ? "global" : hashRaw;
const initial = ["min", "atom", "macro", "global", "bridges", "falsify"].includes(hash)
  ? hash
  : "min";

syncColorStrip();
syncLiveFoldUi();

if (!tourDismissed() && !isCascadeEmbed() && initial === "min") {
  runTourStep(0);
} else {
  activate(initial);
  syncTourChrome();
}

const kernelBadge = document.getElementById("kernel-badge");
if (kernelBadge) {
  kernelBadge.hidden = true;
}

// Cambio de idioma: re-pintar todo el copy dinámico (chips, HUD, leyenda, submenús).
window.addEventListener("tuep:lang", () => {
  syncColorStrip();
  syncLiveFoldUi();
  syncTourChrome();
  paintTourStep();
  activate(state.scale);
});
