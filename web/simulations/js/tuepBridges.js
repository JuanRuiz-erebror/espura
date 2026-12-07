import * as THREE from "three";
import {
  spacePressure as tuepSpacePressure,
  localClockRate as tuepLocalClockRate,
  energyFromTension as tuepEnergyFromTension,
  cosmosContrast as tuepCosmosContrast,
  newtonianGMagnitude as tuepNewtonG,
  strainPlus as tuepStrainPlus,
  strainCross as tuepStrainCross,
  decomposeSigma as tuepDecomposeSigma,
  sigmaMatrix as tuepSigmaMatrix,
  faceStressPattern as tuepFaceStress,
  FOUR_FORCES as tuepFourForces,
  L_P as tuepLP,
  A0 as tuepA0,
  log10ViewAlongDive,
  diveUFromLog10,
  apparentScale,
  formatMeters,
  decadeLabel,
  dominantLod,
  SCALE_LODS,
  LOG10_L_P,
  LOG10_EARTH_MOON,
  LOG10_PLANK_WIDE,
  LOG10_END,
  mostProbableRadius,
  omegaSim,
} from "./kernelBridge.js?v=ladder-focus1";
import { backingEntangle } from "./tuepBacking.js";
import { tensionColor } from "./engine.js";
import { FieldMode } from "./worldMesh.js";
import { createCascadeWorld, CAM_DIST, CAM_FOV } from "./cascadeWorld.js?v=cascade-planck-wide2";
import { preloadCascadeTextures } from "./cascadeAssets.js?v=cascade-planck-wide2";
import { exportCascadeForBlender } from "./cascadeBlenderExport.js?v=cascade-planck-wide2";

/**
 * Puentes TUEP — demos didácticas alineadas al informe (hipotético · no validado).
 *
 * Unidades internas: ℓ_P = 1, Δτ = 1 ⇒ c ≡ 1; G, 𝒯, P₀ en unidades de sim.
 * Números canónicos: `kernelBridge` → tuep-kernel (sin cambiar la viz Three.js).
 *
 * Fórmulas canónicas usadas:
 *   c ≡ ℓ_P/Δτ
 *   E = 𝒯 · c²
 *   P_esp = P₀ (1 − 2G𝒯/(r c²))     (Eq. 13)
 *   g = −(1/ρ₀) ∇P_esp                 (Eq. 14)
 *   n = √(P₀/P_esp) ; ν_loc = ν₀ √(P_esp/P₀)  (Eq. 16)
 *   σᵢⱼ = P δᵢⱼ + h₊ + hₓ + modos dipolares
 *   Entrelazo: un modo colectivo Ψ_AB sobre C(τ)
 */

function makeArrowPool(parent, color = 0x92d0de, n = 14) {
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
  const shaftGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 6);
  shaftGeo.translate(0, 0.5, 0);
  const headGeo = new THREE.ConeGeometry(0.06, 0.15, 7);
  headGeo.translate(0, 0.075, 0);
  /** @type {THREE.Group[]} */
  const pool = [];
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(shaftGeo, mat), new THREE.Mesh(headGeo, mat));
    g.visible = false;
    parent.add(g);
    pool.push(g);
  }
  return {
    pool,
    mat,
    shaftGeo,
    headGeo,
    set(i, from, toward, tipLen) {
      const g = pool[i];
      if (!g) return;
      const dir = new THREE.Vector3().subVectors(toward, from);
      const len = dir.length();
      if (len < 1e-4) {
        g.visible = false;
        return;
      }
      dir.multiplyScalar(1 / len);
      g.visible = true;
      g.position.copy(from);
      g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const L = tipLen ?? Math.min(1.05, 0.28 + len * 0.14);
      g.children[0].scale.set(1, L * 0.78, 1);
      g.children[1].position.y = L * 0.78;
    },
    hideAll() {
      for (const g of pool) g.visible = false;
    },
    dispose() {
      shaftGeo.dispose();
      headGeo.dispose();
      mat.dispose();
    },
  };
}

/**
 * Etiqueta 3D legible (tamaño ~constante en pantalla).
 * @param {string} text
 * @param {string} [color]
 * @param {"sm"|"md"|"lg"} [size]
 */
function makeLabelSprite(text, color = "#e8f0f8", size = "md") {
  const W = 1024;
  const H = 256;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.premultiplyAlpha = false;
  // Escala en unidades de mundo (PerspectiveCamera). NO usar valores «tipo px»
  // con sizeAttenuation:false — eso hincha el sprite y tapa el viewport.
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const spr = new THREE.Sprite(mat);
  const scales = {
    sm: [1.55, 0.4],
    md: [2.35, 0.58],
    lg: [3.1, 0.76],
  };
  const narrow =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(max-width: 720px)").matches;
  const shrink = narrow ? 0.78 : 1;
  const [sx, sy] = scales[size] || scales.md;
  spr.scale.set(sx * shrink, sy * shrink, 1);

  const fontPx = size === "lg" ? 72 : size === "sm" ? 52 : 64;

  function setText(t, col = color) {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "rgba(6, 12, 18, 0.88)";
    roundRect(ctx, 16, 40, W - 32, H - 80, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(200, 220, 235, 0.45)";
    ctx.lineWidth = 4;
    roundRect(ctx, 16, 40, W - 32, H - 80, 28);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.font = `bold ${fontPx}px "Source Sans 3", system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // Acortar si no cabe
    let draw = t;
    while (ctx.measureText(draw).width > W - 80 && draw.length > 4) {
      draw = draw.slice(0, -2);
    }
    if (draw !== t) draw = draw.slice(0, -1) + "…";
    ctx.fillText(draw, W * 0.5, H * 0.5);
    tex.needsUpdate = true;
  }
  setText(text);
  spr.userData.setText = setText;
  return spr;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/** 1 · Tope c ≡ ℓ_P/Δτ — frente que salta 1 celda por ciclo */
export function createCCapField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const ELL_P = 1;
  const DELTA_TAU = 1;
  const C = ELL_P / DELTA_TAU;
  const N = 12;
  const CELL = 0.48;
  const V_GHOST = 2.0 * C;

  // Red 1D de «celdas» con aristas (malla rígida)
  const cells = [];
  const edgeGeo = new THREE.BoxGeometry(CELL * 0.92, 0.04, CELL * 0.92);
  const faceGeo = new THREE.BoxGeometry(CELL * 0.78, 0.02, CELL * 0.78);

  for (let i = 0; i < N; i++) {
    const x = (i - (N - 1) * 0.5) * CELL;
    const edge = new THREE.Mesh(
      edgeGeo,
      new THREE.MeshBasicMaterial({ color: 0x4a6a7a, transparent: true, opacity: 0.55 })
    );
    edge.position.set(x, 0, 0);
    const face = new THREE.Mesh(
      faceGeo,
      new THREE.MeshBasicMaterial({ color: 0x2a3a48, transparent: true, opacity: 0.7 })
    );
    face.position.set(x, 0.04, 0);
    group.add(edge, face);
    cells.push({ edge, face, x, i });
  }

  // Cresta = tren de tensión (ámbar) — avanza exactamente 1 celda / Δτ
  const crest = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe0a0 })
  );
  group.add(crest);
  const crestGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffc878, transparent: true, opacity: 0.35, depthWrite: false })
  );
  group.add(crestGlow);

  // Fantasma > c (rosa) — se recorta al frente legal
  const ghost = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xe85a9a, transparent: true, opacity: 0.5 })
  );
  group.add(ghost);

  const lblC = makeLabelSprite("frente = c", "#9ad7ff", "md");
  lblC.position.set(0, 1.15, 0);
  group.add(lblC);
  const lblG = makeLabelSprite("intento > c", "#e85a9a", "md");
  lblG.position.set(0, 1.7, 0);
  group.add(lblG);

  const live = {
    ellP: ELL_P,
    dTau: DELTA_TAU,
    c: C,
    tau: 0,
    nCell: 0,
    xLegal: 0,
    xGhostWant: 0,
    xGhost: 0,
    vLegal: C,
    vGhostWant: V_GHOST,
    clipped: false,
    Tcrest: 1,
    E: 1, // E = 𝒯 c²
  };

  let t0 = 0;

  function paint(t) {
    const elapsed = Math.max(0, t - t0);
    const tau = elapsed; // Δτ ≡ 1
    const nCell = Math.min(N - 1, Math.floor(tau / DELTA_TAU));
    const frac = (tau / DELTA_TAU) % 1;

    for (const c of cells) {
      const dist = Math.abs(c.i - (nCell + frac));
      const on = dist < 0.85;
      const past = c.i < nCell;
      /** @type {THREE.MeshBasicMaterial} */ (c.face.material).color.set(
        on ? 0xe8a45a : past ? 0x3a6a80 : 0x2a3a48
      );
      /** @type {THREE.MeshBasicMaterial} */ (c.face.material).opacity = on ? 0.95 : past ? 0.45 : 0.55;
      /** @type {THREE.MeshBasicMaterial} */ (c.edge.material).opacity = on ? 0.9 : 0.4;
    }

    const x0 = cells[0].x;
    const xLegalCells = nCell + frac;
    crest.position.set(x0 + xLegalCells * CELL, 0.35, 0);
    crestGlow.position.copy(crest.position);
    crestGlow.material.opacity = 0.25 + 0.2 * Math.sin(t * 6);

    const xGhostWant = (tau / DELTA_TAU) * V_GHOST;
    const xCap = nCell + 1;
    const clipped = xGhostWant > xCap + 1e-6;
    const xGhost = Math.min(xGhostWant, xCap);
    ghost.position.set(x0 + xGhost * CELL, 0.75, 0);
    ghost.material.opacity = clipped ? 0.2 + 0.2 * Math.abs(Math.sin(t * 10)) : 0.55;

    lblC.position.x = crest.position.x;
    lblG.position.x = ghost.position.x;
    lblG.userData.setText(clipped ? "recortado (>c)" : "intento 2c", "#e85a9a");

    const Tcrest = 0.7 + 0.3 * Math.sin((nCell + frac) * 1.2);
    live.tau = tau;
    live.nCell = nCell;
    live.xLegal = xLegalCells;
    live.xGhostWant = xGhostWant;
    live.xGhost = xGhost;
    live.clipped = clipped;
    live.Tcrest = Tcrest;
    live.E = tuepEnergyFromTension(Tcrest, C);

    if (nCell >= N - 1 && frac > 0.92) t0 = t;
  }

  return {
    show() {
      group.visible = true;
      t0 = 0;
    },
    hide() {
      group.visible = false;
    },
    reset(t = 0) {
      t0 = t;
    },
    tick(t) {
      if (!group.visible) return;
      if (t0 <= 0) t0 = t;
      paint(t);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      edgeGeo.dispose();
      faceGeo.dispose();
    },
  };
}

/** 2 · Dilatación — ν_loc = ν₀ √(P_esp/P₀)  (Eq. 16) */
export function createDilationField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  // Unidades de sim: c=1, G=1, P0=1, ρ0 = 2P0/c² = 2 (relación informe)
  const P0 = 1;
  const G = 1;
  const C = 1;
  const T_MASS = 0.28; // 𝒯 del valle (solitón)
  const R_WELL = 1.7;

  function Pesp(r) {
    // Eq. 13 — kernel (unidades de sim c=G=1)
    return tuepSpacePressure(T_MASS, Math.max(r, 0.35), { P0, G, c: C });
  }
  function nuRatio(r) {
    // ν_loc / ν₀ = √(P_esp/P₀) — kernel
    const p = Math.max(0.05, Pesp(r));
    return tuepLocalClockRate(p, 1, P0);
  }

  const planeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uT: { value: T_MASS },
      uWell: { value: new THREE.Vector2(R_WELL, 0) },
    },
    vertexShader: /* glsl */ `
varying vec2 vXy;
void main() {
  vXy = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uT;
uniform vec2 uWell;
varying vec2 vXy;
void main() {
  float fade = 1.0 - smoothstep(4.4, 5.1, length(vXy));
  if (fade < 0.02) discard;
  float r = length(vXy - uWell) + 0.35;
  // P_esp/P0 = 1 - 2G𝒯/(r c²) con G=c=1
  float pRatio = clamp(1.0 - 2.0 * uT / r, 0.05, 1.0);
  float dens = 1.0 - pRatio; // subpresión
  dens *= 0.94 + 0.06 * sin(uTime * 1.2 + r);
  vec3 pressC = vec3(0.55, 0.32, 0.16);
  vec3 underC = vec3(0.28, 0.82, 0.95);
  vec3 col = mix(pressC, underC, smoothstep(0.05, 0.75, dens));
  gl_FragColor = vec4(col, fade * (0.2 + 0.55 * dens));
}
`,
  });
  const plane = new THREE.Mesh(new THREE.CircleGeometry(5.0, 96), planeMat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.y = -0.06;
  group.add(plane);

  function makeOscillator(x, color, title) {
    const g = new THREE.Group();
    g.position.set(x, 1.05, 0);
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, 0.15, 12),
      new THREE.MeshBasicMaterial({ color: 0x1a2834 })
    );
    base.position.y = -0.55;
    g.add(base);
    const bob = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 12),
      new THREE.MeshBasicMaterial({ color })
    );
    g.add(bob);
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8),
      new THREE.MeshBasicMaterial({ color: 0x8aa0b0 })
    );
    stem.position.y = -0.25;
    g.add(stem);
    const lbl = makeLabelSprite(title, color === 0xe8a45a ? "#e8a45a" : "#5ec4e0", "md");
    lbl.position.set(0, 0.85, 0);
    g.add(lbl);
    const countLbl = makeLabelSprite("ciclos: 0", "#f0f6ff", "sm");
    countLbl.position.set(0, -1.05, 0);
    g.add(countLbl);
    group.add(g);
    return { g, bob, stem, countLbl, cycles: 0, phase: 0 };
  }

  const oscFlat = makeOscillator(-1.85, 0xe8a45a, "plano · P≈P₀");
  const oscWell = makeOscillator(R_WELL, 0x5ec4e0, "valle · P<P₀");

  // Presente Global
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.07, 0.07),
    new THREE.MeshBasicMaterial({ color: 0xf0f6ff, transparent: true, opacity: 0.85 })
  );
  bar.position.set(0, 2.55, 0);
  group.add(bar);
  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 })
  );
  pulse.position.copy(bar.position);
  group.add(pulse);
  const tauLbl = makeLabelSprite("Presente Global τ", "#ffe8b0", "lg");
  tauLbl.position.set(0, 3.05, 0);
  group.add(tauLbl);

  const live = {
    P0,
    T: T_MASS,
    Pflat: P0,
    Pwell: Pesp(0.01),
    nuFlat: 1,
    nuWell: nuRatio(0.01),
    tauG: 0,
    cyclesFlat: 0,
    cyclesWell: 0,
    ratio: 1,
  };

  let lastT = 0;
  let lastCycleFlat = 0;
  let lastCycleWell = 0;

  return {
    show() {
      group.visible = true;
      live.tauG = 0;
      live.cyclesFlat = 0;
      live.cyclesWell = 0;
      oscFlat.phase = 0;
      oscWell.phase = 0;
      lastT = 0;
      lastCycleFlat = 0;
      lastCycleWell = 0;
    },
    hide() {
      group.visible = false;
    },
    reset() {
      live.tauG = 0;
      live.cyclesFlat = 0;
      live.cyclesWell = 0;
      oscFlat.phase = 0;
      oscWell.phase = 0;
    },
    tick(t) {
      if (!group.visible) return;
      planeMat.uniforms.uTime.value = t;
      const dt = lastT > 0 ? Math.min(0.05, t - lastT) : 0.016;
      lastT = t;

      const rFlat = 3.2; // lejos del valle
      const rWell = 0.2;
      const Pflat = Pesp(rFlat);
      const Pwell = Math.max(0.08, Pesp(rWell));
      const nuFlat = Math.sqrt(Pflat / P0);
      const nuWell = Math.sqrt(Pwell / P0);

      live.tauG += dt;
      // Fase del oscilador ∝ ν_loc · τ_G  (completa menos ciclos en valle)
      oscFlat.phase += dt * nuFlat * 5.5;
      oscWell.phase += dt * nuWell * 5.5;

      const cF = Math.floor(oscFlat.phase / (Math.PI * 2));
      const cW = Math.floor(oscWell.phase / (Math.PI * 2));
      if (cF > lastCycleFlat) {
        live.cyclesFlat += cF - lastCycleFlat;
        lastCycleFlat = cF;
      }
      if (cW > lastCycleWell) {
        live.cyclesWell += cW - lastCycleWell;
        lastCycleWell = cW;
      }

      live.Pflat = Pflat;
      live.Pwell = Pwell;
      live.nuFlat = nuFlat;
      live.nuWell = nuWell;
      live.ratio = nuWell / nuFlat;

      oscFlat.bob.position.y = 0.35 * Math.sin(oscFlat.phase);
      oscWell.bob.position.y = 0.35 * Math.sin(oscWell.phase);
      oscFlat.stem.scale.y = 0.85 + 0.15 * Math.sin(oscFlat.phase);
      oscWell.stem.scale.y = 0.85 + 0.15 * Math.sin(oscWell.phase);

      oscFlat.countLbl.userData.setText(`ciclos ${live.cyclesFlat}`, "#e8a45a");
      oscWell.countLbl.userData.setText(`ciclos ${live.cyclesWell}`, "#5ec4e0");

      pulse.position.x = Math.sin(live.tauG * 1.1) * 2.0;
      bar.material.opacity = 0.7 + 0.25 * Math.sin(t * 2.2);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      plane.geometry.dispose();
      planeMat.dispose();
    },
  };
}

/** 3 · Cuatro fuerzas = regímenes de σᵢⱼ (malla rígida ẋᵥ=0) */
/** Cuatro caras del disfenoides (vértices fijos) — diagrama de esfuerzos σ. */
function makeDisphenoidFaceMeshes(scale = 1.05) {
  const a = scale;
  const b = scale * 0.72;
  const h = a * 0.55;
  const verts = [
    new THREE.Vector3(a, 0, -h),
    new THREE.Vector3(-a, 0, -h),
    new THREE.Vector3(0, b, h),
    new THREE.Vector3(0, -b, h),
  ];
  const faceIdx = [
    [0, 2, 1],
    [0, 1, 3],
    [0, 3, 2],
    [1, 2, 3],
  ];
  /** @type {THREE.Mesh[]} */
  const faces = [];
  /** @type {THREE.Vector3[]} */
  const centroids = [];
  for (const f of faceIdx) {
    const geo = new THREE.BufferGeometry();
    const pos = [];
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (const vi of f) {
      const v = verts[vi];
      pos.push(v.x, v.y, v.z);
      cx += v.x;
      cy += v.y;
      cz += v.z;
    }
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshBasicMaterial({
      color: 0x7ec8e0,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    faces.push(new THREE.Mesh(geo, mat));
    centroids.push(new THREE.Vector3(cx / 3, cy / 3, cz / 3));
  }
  return { faces, centroids, verts };
}

export function createSigmaField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  /** @type {"P" | "h" | "dip" | "strong" | "weak"} */
  let regime = "P";

  // —— Layout: IZQUIERDA = disfenoides (esfuerzos) | DERECHA = efecto en la red ——
  const LEFT_X = -2.55;
  const RIGHT_X = 2.35;

  // Separador vertical + flecha «mismo σ»
  const dividerGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, -1.6, 0),
    new THREE.Vector3(0, 1.9, 0),
  ]);
  group.add(
    new THREE.Line(
      dividerGeo,
      new THREE.LineBasicMaterial({ color: 0x4a5a68, transparent: true, opacity: 0.55 })
    )
  );
  const bridgeLbl = makeLabelSprite("mismo σ →", "#9ad7ff", "sm");
  bridgeLbl.position.set(0, 0.15, 0.8);
  group.add(bridgeLbl);

  // —— Panel izquierdo: disfenoides ——
  const leftPanel = new THREE.Group();
  leftPanel.position.set(LEFT_X, 0, 0);
  group.add(leftPanel);

  const leftTitle = makeLabelSprite("① Celda · tensiones", "#e8a45a", "md");
  leftTitle.position.set(0, 2.15, 0);
  leftPanel.add(leftTitle);
  const leftSub = makeLabelSprite("disfenoides · 4 caras · ẋᵥ=0", "#c5d6e4", "sm");
  leftSub.position.set(0, 1.7, 0);
  leftPanel.add(leftSub);

  const tetGroup = new THREE.Group();
  tetGroup.position.set(0, 0.15, 0);
  tetGroup.scale.setScalar(1.35);
  leftPanel.add(tetGroup);
  const { faces: tetFaces, centroids: tetCents } = makeDisphenoidFaceMeshes(1.0);
  for (const f of tetFaces) tetGroup.add(f);
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xc5d6e4, transparent: true, opacity: 0.75 });
  const a0 = 1.0;
  const b0 = 0.72;
  const h0 = a0 * 0.55;
  const wv = [
    new THREE.Vector3(a0, 0, -h0),
    new THREE.Vector3(-a0, 0, -h0),
    new THREE.Vector3(0, b0, h0),
    new THREE.Vector3(0, -b0, h0),
  ];
  for (const [i, j] of [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ]) {
    tetGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([wv[i], wv[j]]), edgeMat));
  }
  const faceLbls = tetCents.map((c, i) => {
    const lbl = makeLabelSprite(`f${i}`, "#e8f0f8", "sm");
    lbl.position.copy(c).multiplyScalar(1.28);
    tetGroup.add(lbl);
    return lbl;
  });
  const legendPlus = makeLabelSprite("ámbar = +", "#e8a45a", "sm");
  legendPlus.position.set(-1.15, -1.45, 0);
  leftPanel.add(legendPlus);
  const legendMinus = makeLabelSprite("cian = −", "#5ec4e0", "sm");
  legendMinus.position.set(1.15, -1.45, 0);
  leftPanel.add(legendMinus);

  // —— Panel derecho: efecto en la red ——
  const rightPanel = new THREE.Group();
  rightPanel.position.set(RIGHT_X, 0, 0);
  group.add(rightPanel);

  const rightTitle = makeLabelSprite("② Efecto en la red", "#9ad7ff", "md");
  rightTitle.position.set(0, 2.15, 0);
  rightPanel.add(rightTitle);
  const rightSub = makeLabelSprite("misma tensión · escala mayor", "#c5d6e4", "sm");
  rightSub.position.set(0, 1.7, 0);
  rightPanel.add(rightSub);

  const NX = 8;
  const NZ = 8;
  const SP = 0.38;
  /** @type {{ mesh: THREE.Mesh, ix: number, iz: number, base: THREE.Vector3, axis: string }[]} */
  const bars = [];
  const barGeo = new THREE.BoxGeometry(SP * 0.12, SP * 0.12, SP * 0.88);
  const latticeY = -0.35;

  for (let ix = 0; ix < NX; ix++) {
    for (let iz = 0; iz < NZ; iz++) {
      if (ix < NX - 1) {
        const m = new THREE.Mesh(
          barGeo,
          new THREE.MeshBasicMaterial({ color: 0x7ec8e0, transparent: true, opacity: 0.6 })
        );
        m.rotation.y = Math.PI * 0.5;
        const x = (ix - (NX - 1) * 0.5 + 0.5) * SP;
        const z = (iz - (NZ - 1) * 0.5) * SP;
        m.position.set(x, latticeY, z);
        rightPanel.add(m);
        bars.push({ mesh: m, ix, iz, base: m.position.clone(), axis: "x" });
      }
      if (iz < NZ - 1) {
        const m = new THREE.Mesh(
          barGeo.clone(),
          new THREE.MeshBasicMaterial({ color: 0x7ec8e0, transparent: true, opacity: 0.6 })
        );
        const x = (ix - (NX - 1) * 0.5) * SP;
        const z = (iz - (NZ - 1) * 0.5 + 0.5) * SP;
        m.position.set(x, latticeY, z);
        rightPanel.add(m);
        bars.push({ mesh: m, ix, iz, base: m.position.clone(), axis: "z" });
      }
    }
  }

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xe8a45a, transparent: true, opacity: 0.9 })
  );
  core.position.set(0, latticeY + 0.25, 0);
  rightPanel.add(core);

  const dipA = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xe8a45a })
  );
  const dipB = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0x5ec4e0 })
  );
  dipA.position.set(-1.25, latticeY + 0.35, 0);
  dipB.position.set(1.25, latticeY + 0.35, 0);
  rightPanel.add(dipA, dipB);

  const strongRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.75, 0.03, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0xff9060, transparent: true, opacity: 0.85 })
  );
  strongRing.rotation.x = Math.PI * 0.5;
  strongRing.position.y = latticeY + 0.2;
  rightPanel.add(strongRing);

  const weakSpark = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.18, 0),
    new THREE.MeshBasicMaterial({ color: 0xb8d4a8, transparent: true, opacity: 0.85 })
  );
  weakSpark.position.set(0, latticeY + 0.35, 0);
  rightPanel.add(weakSpark);

  const arrows = makeArrowPool(rightPanel, 0x92d0de, 12);
  const effectLbl = makeLabelSprite("efecto: —", "#ffe8b0", "sm");
  effectLbl.position.set(0, -1.55, 0);
  rightPanel.add(effectLbl);

  const titleLbl = makeLabelSprite("P · gravedad / empuje", "#e8a45a", "lg");
  titleLbl.position.set(0, 2.55, 0);
  group.add(titleLbl);

  const live = {
    regime: "P",
    P: 0,
    hp: 0,
    hx: 0,
    dip: 0,
    strong: 0,
    weak: 0,
    faces: [0, 0, 0, 0],
    matrix: [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ],
    force: tuepFourForces.find((f) => f.id === "P") || tuepFourForces[3],
    omega: 2.4,
  };

  const titles = {
    P: "P · gravedad / empuje",
    h: "h₊ / hₓ · ondas G",
    dip: "dipolar · EM esquemático",
    strong: "fuerte · enclavamiento",
    weak: "débil · reconfiguración",
  };
  const titleColors = {
    P: "#e8a45a",
    h: "#c46ad0",
    dip: "#8ec4d6",
    strong: "#ff9060",
    weak: "#b8d4a8",
  };
  const effectHints = {
    P: "empuje → valle",
    h: "estirón cruzado",
    dip: "polos ± en la red",
    strong: "corto alcance",
    weak: "nudo inestable",
  };

  function forceForRegime(r) {
    if (r === "h") return tuepFourForces.find((f) => f.id === "P");
    return tuepFourForces.find((f) => f.id === r) || tuepFourForces[0];
  }

  function applyRegime() {
    live.regime = regime;
    live.force = forceForRegime(regime);
    const isP = regime === "P";
    const isDip = regime === "dip";
    const isS = regime === "strong";
    const isW = regime === "weak";
    core.visible = isP || isS;
    dipA.visible = isDip;
    dipB.visible = isDip;
    strongRing.visible = isS;
    weakSpark.visible = isW;
    arrows.hideAll();
    titleLbl.userData.setText(titles[regime], titleColors[regime] || "#e8a45a");
    effectLbl.userData.setText(`efecto: ${effectHints[regime] || "—"}`, titleColors[regime] || "#ffe8b0");

    if (isP) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const from = new THREE.Vector3(Math.cos(a) * 1.55, latticeY + 0.35, Math.sin(a) * 1.55);
        arrows.set(i, from, new THREE.Vector3(0, latticeY + 0.25, 0), 0.45);
      }
    } else if (isDip) {
      arrows.set(0, new THREE.Vector3(-1.7, latticeY + 0.35, 0), dipA.position, 0.4);
      arrows.set(1, new THREE.Vector3(1.7, latticeY + 0.35, 0), dipB.position, 0.4);
    }
  }
  applyRegime();

  return {
    show(cfg = {}) {
      group.visible = true;
      regime = cfg.regime ?? "P";
      applyRegime();
    },
    hide() {
      group.visible = false;
    },
    setRegime(r) {
      regime = r;
      applyRegime();
    },
    getRegime() {
      return regime;
    },
    reset() {
      applyRegime();
    },
    tick(t) {
      if (!group.visible) return;
      const w = live.omega;

      const P = regime === "P" ? 0.9 + 0.1 * Math.sin(t * w) : 0.08;
      const hp = regime === "h" ? Math.sin(t * w) : 0.04 * Math.sin(t * 0.5);
      const hx = regime === "h" ? Math.cos(t * w) : 0.04 * Math.cos(t * 0.5);
      const dip = regime === "dip" ? Math.sin(t * w * 0.9) : 0.03;
      const strong = regime === "strong" ? 0.5 + 0.5 * Math.sin(t * w * 2) : 0.02;
      const weak = regime === "weak" ? 0.55 + 0.45 * Math.sin(t * w * 1.6) : 0.02;

      const decomp = tuepDecomposeSigma({ P, hPlus: hp, hCross: hx });
      const M = tuepSigmaMatrix(decomp);
      const amp =
        regime === "P"
          ? P
          : regime === "h"
            ? Math.hypot(hp, hx)
            : regime === "dip"
              ? dip
              : regime === "strong"
                ? strong
                : weak;
      const faceStress = tuepFaceStress(regime, amp);

      live.P = decomp.P;
      live.hp = decomp.hPlus;
      live.hx = decomp.hCross;
      live.dip = dip;
      live.strong = strong;
      live.weak = weak;
      live.faces = faceStress.slice();
      live.matrix = M;
      live.force = forceForRegime(regime);

      // Izquierda: caras del disfenoides
      for (let i = 0; i < tetFaces.length; i++) {
        const ten = faceStress[i];
        const mat = /** @type {THREE.MeshBasicMaterial} */ (tetFaces[i].material);
        mat.color.copy(tensionColor(ten));
        mat.opacity = 0.55 + 0.4 * Math.abs(ten);
        faceLbls[i].userData.setText(
          `f${i} ${ten >= 0 ? "+" : "−"}`,
          ten >= 0 ? "#e8a45a" : "#5ec4e0"
        );
      }
      tetGroup.rotation.y = t * 0.18;

      // Derecha: patrón de tensión en la red (vértices fijos)
      for (const b of bars) {
        const mat = /** @type {THREE.MeshBasicMaterial} */ (b.mesh.material);
        const x = b.base.x;
        const z = b.base.z;
        let ten = 0;
        if (regime === "P") {
          const r = Math.hypot(x, z) + 0.2;
          ten = (0.5 * P) / r - 0.25;
        } else if (regime === "h") {
          if (b.axis === "x") ten = 0.85 * hp;
          else ten = -0.85 * hp;
          const diag = (x + z) * 0.5;
          ten += 0.85 * hx * Math.sign(diag || 1) * (b.axis === "x" ? 0.5 : -0.5);
        } else if (regime === "dip") {
          ten = 0.9 * dip * Math.sign(x || 0.01);
        } else if (regime === "weak") {
          ten = 0.5 * weak * Math.sin(x * 3 + z * 2 + t * w);
        } else {
          const r = Math.hypot(x, z);
          ten = r < 0.75 ? strong : -0.15;
        }
        mat.color.copy(tensionColor(ten));
        mat.opacity = 0.35 + 0.5 * Math.abs(ten);
        b.mesh.scale.set(1, 1 + 0.3 * ten, 1);
      }

      if (regime === "P") {
        for (let i = 0; i < 8; i++) arrows.pool[i].scale.setScalar(0.85 + 0.2 * P);
      }
      if (regime === "dip") {
        dipA.position.y = latticeY + 0.35 + 0.2 * dip;
        dipB.position.y = latticeY + 0.35 - 0.2 * dip;
      }
      if (regime === "strong") {
        strongRing.scale.setScalar(0.85 + 0.2 * strong);
        strongRing.material.opacity = 0.4 + 0.5 * strong;
      }
      if (regime === "weak") {
        weakSpark.rotation.x = t * w;
        weakSpark.rotation.z = t * w * 0.7;
        weakSpark.material.opacity = 0.45 + 0.45 * weak;
      }
    },
    getLive() {
      return { ...live, faces: live.faces.slice(), matrix: live.matrix.map((r) => r.slice()) };
    },
    dispose() {
      engine.root.remove(group);
      barGeo.dispose();
      arrows.dispose();
    },
  };
}

/** 4 · Entrelazo — un modo colectivo Ψ_AB sobre C(τ) */
export function createEntangleField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const OMEGA = 2.0;
  const SEP = 4.2;

  // Una sola «onda» compartida: tubo que une A y B (modo colectivo)
  const linkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-SEP * 0.5, 0, 0),
    new THREE.Vector3(0, 0.6, 0),
    new THREE.Vector3(SEP * 0.5, 0, 0),
  ]);
  let linkGeo = new THREE.TubeGeometry(linkCurve, 64, 0.06, 8, false);
  const linkMat = new THREE.MeshBasicMaterial({
    color: 0xffe8b0,
    transparent: true,
    opacity: 0.55,
  });
  const link = new THREE.Mesh(linkGeo, linkMat);
  group.add(link);

  function makeNode(x, color, name) {
    const g = new THREE.Group();
    g.position.set(x, 0, 0);
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.38, 0.11, 72, 12),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 })
    );
    g.add(knot);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.65, 16, 12),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.12, depthWrite: false })
    );
    g.add(glow);
    const lbl = makeLabelSprite(name, color === 0xe8a45a ? "#e8a45a" : "#5ec4e0", "md");
    lbl.position.set(0, 1.15, 0);
    g.add(lbl);
    group.add(g);
    return { g, knot, glow };
  }

  const A = makeNode(-SEP * 0.5, 0xe8a45a, "A");
  const B = makeNode(SEP * 0.5, 0x5ec4e0, "B");

  // «Sin señal espacial»
  const noSignal = makeLabelSprite("sin canal espacial · C(τ)", "#c5d6e4", "lg");
  noSignal.position.set(0, -1.35, 0);
  group.add(noSignal);

  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 })
  );
  pulse.position.set(0, 2.35, 0);
  group.add(pulse);
  const tauLbl = makeLabelSprite("τ global → flip compartido", "#ffe8b0", "lg");
  tauLbl.position.set(0, 2.9, 0);
  group.add(tauLbl);

  const bell0 = backingEntangle();
  const live = {
    omega: OMEGA,
    sep: SEP,
    tau: 0,
    phiA: 0,
    phiB: 0,
    corr: 1,
    shared: 1,
    flips: 0,
    S_tuep: bell0.S,
    S_class: bell0.Sclass,
  };

  let lastFlip = -1;
  let t0 = 0;

  return {
    show() {
      group.visible = true;
      lastFlip = -1;
      live.shared = 1;
      live.flips = 0;
      t0 = 0;
    },
    hide() {
      group.visible = false;
    },
    reset() {
      lastFlip = -1;
      live.shared = 1;
      live.flips = 0;
      t0 = 0;
    },
    tick(t) {
      if (!group.visible) return;
      if (t0 <= 0) t0 = t;
      const tau = t - t0;
      // Misma fase en A y B (modo colectivo)
      const phi = OMEGA * tau * live.shared;
      live.tau = tau;
      live.phiA = phi;
      live.phiB = phi;
      live.corr = Math.cos(live.phiA - live.phiB);

      // Flip sincronizado en máximos del Presente Global
      const beat = Math.sin(OMEGA * tau);
      if (beat > 0.93 && tau - lastFlip > 0.65) {
        live.shared *= -1;
        live.flips += 1;
        lastFlip = tau;
      }

      A.knot.rotation.x = phi;
      A.knot.rotation.y = tau * 0.6;
      B.knot.rotation.x = phi; // idéntica
      B.knot.rotation.y = -tau * 0.6;

      const flash = Math.max(0, 1 - (tau - lastFlip) * 2.2);
      A.knot.material.opacity = 0.7 + 0.3 * flash;
      B.knot.material.opacity = 0.7 + 0.3 * flash;
      A.glow.material.opacity = 0.1 + 0.25 * flash;
      B.glow.material.opacity = 0.1 + 0.25 * flash;
      linkMat.opacity = 0.35 + 0.45 * flash;
      linkMat.color.set(flash > 0.2 ? 0xffe8b0 : 0xb8d0e0);

      // Ondulación del enlace colectivo
      const midY = 0.55 + 0.25 * Math.sin(phi);
      const pts = [
        new THREE.Vector3(-SEP * 0.5, 0, 0),
        new THREE.Vector3(0, midY, 0),
        new THREE.Vector3(SEP * 0.5, 0, 0),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const newGeo = new THREE.TubeGeometry(curve, 64, 0.055 + 0.04 * flash, 8, false);
      link.geometry.dispose();
      link.geometry = newGeo;

      pulse.position.y = 2.35 + 0.1 * Math.sin(t * 3);
      pulse.scale.setScalar(1 + 0.5 * flash);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      link.geometry.dispose();
      linkMat.dispose();
    },
  };
}

/** 5 · Materia oscura — P_esp (Eq. 13–14) con 𝒯_halo que no irradia */
export function createDarkMatterField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const P0 = 1;
  const G = 1;
  const C = 1;
  const RHO0 = 2; // 2P0/c²
  const T_B = 0.55; // 𝒯 bariónico (luce)
  const T_H = 1.8; // 𝒯_halo (subpresión extendida, sin trenes ópticos)
  const R_H = 2.3;

  function Pesp(r) {
    // Barión: Eq. 13 exacta (kernel). Halo: extensión gaussiana (lectura MO, no en informe).
    const rb = Math.max(r, 0.25);
    const Pbar = tuepSpacePressure(T_B, rb, { P0, G, c: C });
    const halo = ((2 * G * T_H) / (C * C)) * Math.exp(-(r * r) / (R_H * R_H)) * 0.45;
    return Pbar - P0 * halo;
  }
  function dPdr(r) {
    const h = 1e-3;
    return (Pesp(r + h) - Pesp(r - h)) / (2 * h);
  }
  function gPush(r) {
    // Eq. 14: g = −(1/ρ₀) ∇P
    return -(1 / RHO0) * dPdr(r);
  }
  function vCirc(r) {
    return Math.sqrt(Math.max(0, r * Math.abs(gPush(r))));
  }
  function vBaryOnly(r) {
    const rb = Math.max(r, 0.25);
    // |g| newtoniano solo barión (kernel)
    const g = tuepNewtonG(T_B, rb, { G });
    return Math.sqrt(Math.max(0, r * g));
  }

  const uniforms = {
    uTime: { value: 0 },
    uTb: { value: T_B },
    uTh: { value: T_H },
    uRh: { value: R_H },
  };

  const planeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms,
    vertexShader: /* glsl */ `
varying vec2 vXy;
void main() {
  vXy = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uTb;
uniform float uTh;
uniform float uRh;
varying vec2 vXy;
void main() {
  float r = length(vXy) + 1e-4;
  float fade = 1.0 - smoothstep(4.6, 5.3, r);
  if (fade < 0.02) discard;
  float bary = 2.0 * uTb / (r + 0.25);
  float halo = 0.9 * uTh * exp(-(r * r) / (uRh * uRh));
  float dens = clamp((bary + halo) * 0.28, 0.0, 1.35);
  dens *= 0.94 + 0.06 * sin(uTime * 1.1 + r);
  vec3 pressC = vec3(0.5, 0.3, 0.15);
  vec3 underC = vec3(0.28, 0.78, 0.92);
  vec3 darkC = vec3(0.05, 0.09, 0.12);
  float ring = exp(-pow((r - uRh) / 0.85, 2.0));
  vec3 col = mix(pressC, underC, smoothstep(0.1, 0.85, dens));
  col = mix(col, darkC, ring * 0.55);
  gl_FragColor = vec4(col, fade * (0.18 + 0.55 * dens));
}
`,
  });
  const plane = new THREE.Mesh(new THREE.CircleGeometry(5.2, 96), planeMat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.y = -0.04;
  group.add(plane);

  // Nudo bariónico = emite (ámbar)
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.34, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xe8a45a })
  );
  group.add(body);
  const bodyGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.58, 16, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffc878,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    })
  );
  group.add(bodyGlow);

  // «Fotones» saliendo del barión (el halo NO emite)
  const photons = [];
  const phGeo = new THREE.SphereGeometry(0.05, 8, 6);
  for (let i = 0; i < 10; i++) {
    const p = new THREE.Mesh(
      phGeo,
      new THREE.MeshBasicMaterial({ color: 0xffe8b0, transparent: true, opacity: 0.85 })
    );
    p.userData = { ang: (i / 10) * Math.PI * 2, u: Math.random() };
    group.add(p);
    photons.push(p);
  }

  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(R_H, 0.045, 8, 64),
    new THREE.MeshBasicMaterial({ color: 0x3a6a80, transparent: true, opacity: 0.65 })
  );
  haloRing.rotation.x = Math.PI * 0.5;
  group.add(haloRing);

  const lblB = makeLabelSprite("𝒯 bariónico · emite", "#e8a45a", "lg");
  lblB.position.set(0, 1.15, 0);
  group.add(lblB);
  const lblH = makeLabelSprite("𝒯_halo · sin luz", "#5ec4e0", "lg");
  lblH.position.set(0, -1.55, 0);
  group.add(lblH);

  const tracers = [];
  const beadGeo = new THREE.SphereGeometry(0.055, 8, 6);
  for (let i = 0; i < 12; i++) {
    const b = new THREE.Mesh(
      beadGeo,
      new THREE.MeshBasicMaterial({ color: 0xf0f6ff, transparent: true, opacity: 0.9 })
    );
    const R = 1.7 + (i % 4) * 0.55;
    b.userData = { ang: (i / 12) * Math.PI * 2, R };
    group.add(b);
    tracers.push(b);
  }

  const arrows = makeArrowPool(group, 0x7ec8e0, 12);
  function layoutArrows() {
    arrows.hideAll();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const R = 1.4 + (i % 2) * 1.2;
      const from = new THREE.Vector3(Math.cos(a) * R, 0.12, Math.sin(a) * R);
      const g = Math.abs(gPush(R));
      arrows.set(i, from, new THREE.Vector3(0, 0, 0), 0.32 + Math.min(0.5, g * 0.35));
    }
  }
  layoutArrows();

  const live = {
    P0,
    Tb: T_B,
    Th: T_H,
    Rh: R_H,
    rProbe: 2.6,
    Pesp: P0,
    g: 0,
    vCirc: 0,
    vBaryOnly: 0,
  };

  let lastT = 0;

  return {
    show() {
      group.visible = true;
      lastT = 0;
    },
    hide() {
      group.visible = false;
    },
    reset() {},
    tick(t) {
      if (!group.visible) return;
      uniforms.uTime.value = t;
      const dt = lastT > 0 ? Math.min(0.05, t - lastT) : 0.016;
      lastT = t;

      bodyGlow.material.opacity = 0.2 + 0.15 * Math.sin(t * 1.8);
      haloRing.material.opacity = 0.45 + 0.2 * Math.sin(t * 1.1);
      haloRing.rotation.z = t * 0.06;

      // Fotones solo desde el barión
      for (const p of photons) {
        p.userData.u += dt * 0.55;
        if (p.userData.u > 1.2) {
          p.userData.u = 0;
          p.userData.ang = Math.random() * Math.PI * 2;
        }
        const u = p.userData.u;
        const R = 0.4 + u * 2.2;
        p.position.set(
          Math.cos(p.userData.ang) * R,
          0.15 + 0.1 * Math.sin(u * 4),
          Math.sin(p.userData.ang) * R
        );
        p.material.opacity = Math.max(0, 0.9 * (1 - u));
      }

      for (const b of tracers) {
        const R = b.userData.R;
        const v = vCirc(R);
        b.userData.ang += (v / Math.max(R, 0.25)) * dt;
        const ang = b.userData.ang;
        b.position.set(Math.cos(ang) * R, 0.08 * Math.sin(ang * 2), Math.sin(ang) * R);
      }

      for (let i = 0; i < 10; i++) {
        arrows.pool[i].scale.setScalar(0.88 + 0.12 * Math.sin(t * 2 + i));
      }

      const rP = live.rProbe;
      live.Pesp = Pesp(rP);
      live.g = gPush(rP);
      live.vCirc = vCirc(rP);
      live.vBaryOnly = vBaryOnly(rP);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      plane.geometry.dispose();
      planeMat.dispose();
      body.geometry.dispose();
      body.material.dispose();
      bodyGlow.geometry.dispose();
      bodyGlow.material.dispose();
      haloRing.geometry.dispose();
      haloRing.material.dispose();
      phGeo.dispose();
      beadGeo.dispose();
      for (const p of photons) p.material.dispose();
      for (const b of tracers) b.material.dispose();
      arrows.dispose();
    },
  };
}

/** 6 · Inercia — E = 𝒯·c²; acelerar cuesta según tensión acumulada */
export function createInertiaField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const C = 1;
  const N = 16;
  const CELL = 0.42;
  const cells = [];
  const edgeGeo = new THREE.BoxGeometry(CELL * 0.9, 0.035, CELL * 0.9);
  const faceGeo = new THREE.BoxGeometry(CELL * 0.72, 0.018, CELL * 0.72);

  for (let i = 0; i < N; i++) {
    const x = (i - (N - 1) * 0.5) * CELL;
    const edge = new THREE.Mesh(
      edgeGeo,
      new THREE.MeshBasicMaterial({ color: 0x3a4a58, transparent: true, opacity: 0.5 })
    );
    edge.position.set(x, 0, 0);
    const face = new THREE.Mesh(
      faceGeo,
      new THREE.MeshBasicMaterial({ color: 0x2a3a48, transparent: true, opacity: 0.65 })
    );
    face.position.set(x, 0.035, 0);
    group.add(edge, face);
    cells.push({ edge, face, x, i, T: 0 });
  }

  // Nudo = tren enrollado (masa = 𝒯 acumulada); no es partícula puntual
  const knot = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.055, 10, 18),
    new THREE.MeshBasicMaterial({ color: 0xe8a45a })
  );
  knot.rotation.x = Math.PI / 2;
  group.add(knot);
  const knotGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffc878, transparent: true, opacity: 0.3, depthWrite: false })
  );
  group.add(knotGlow);

  const forceArrow = new THREE.ArrowHelper(
    new THREE.Vector3(1, 0, 0),
    new THREE.Vector3(0, 0.55, 0),
    0.7,
    0x7ec8e0,
    0.18,
    0.1
  );
  group.add(forceArrow);

  const lbl = makeLabelSprite("E = 𝒯 · c²", "#ffe8b0", "md");
  lbl.position.set(0, 1.35, 0);
  group.add(lbl);
  const lblPhase = makeLabelSprite("acelerando", "#9ad7ff", "sm");
  lblPhase.position.set(0, 1.85, 0);
  group.add(lblPhase);

  const live = {
    T: 1.2,
    E: 1.2,
    v: 0,
    a: 0,
    Fdrive: 0,
    phase: "accel",
    redistrib: 0,
    x: 0,
    c: C,
  };

  let t0 = 0;
  let x = 0; // índice continuo de celda
  let v = 0;
  let Tcore = 1.2;
  /** @type {number[]} */
  let wake = new Array(N).fill(0);

  function paint(t) {
    const elapsed = Math.max(0, t - t0);
    // Ciclo didáctico: empujar → costa → frenar → redistribuir
    const cycle = 10;
    const u = (elapsed % cycle) / cycle;
    let phase = "accel";
    let Fdrive = 0;
    if (u < 0.35) {
      phase = "accel";
      Fdrive = 0.85;
    } else if (u < 0.5) {
      phase = "coast";
      Fdrive = 0;
    } else if (u < 0.78) {
      phase = "brake";
      Fdrive = -0.95;
    } else {
      phase = "redistrib";
      Fdrive = 0;
    }

    // Inercia TUEP: a = F / 𝒯  (𝒯 = «masa» del tren; E = 𝒯 c²)
    const inertia = Math.max(0.35, Tcore);
    const a = Fdrive / inertia;
    const dt = 1 / 60;
    v += a * dt * 3.2;
    // Tope c: no superar 1 celda / Δτ
    v = Math.max(-0.95 * C, Math.min(0.95 * C, v));
    if (phase === "redistrib") v *= 0.92;
    x += v * dt * 2.4;

    // Enrollar: al acelerar el tren concentra 𝒯; al frenar se derrama a vecinos
    if (phase === "accel") {
      Tcore = Math.min(2.4, Tcore + 0.012);
      for (let i = 0; i < N; i++) wake[i] *= 0.97;
    } else if (phase === "brake" || phase === "redistrib") {
      const spill = Tcore * (phase === "redistrib" ? 0.035 : 0.018);
      Tcore = Math.max(0.55, Tcore - spill);
      const i0 = Math.round(((x % N) + N) % N);
      for (let d = -3; d <= 3; d++) {
        if (d === 0) continue;
        const j = (i0 + d + N * 8) % N;
        wake[j] += spill * (0.35 / Math.abs(d));
      }
    } else {
      for (let i = 0; i < N; i++) wake[i] *= 0.985;
    }

    const xVis = ((x % N) + N) % N;
    const iFloor = Math.floor(xVis);
    const frac = xVis - iFloor;
    const x0 = cells[0].x;
    const wx = x0 + (iFloor + frac) * CELL;
    knot.position.set(wx, 0.38, 0);
    knot.rotation.z = -xVis * 0.9;
    knotGlow.position.copy(knot.position);
    knotGlow.material.opacity = 0.18 + 0.12 * Tcore;
    const s = 0.75 + 0.35 * (Tcore / 2.4);
    knot.scale.setScalar(s);

    forceArrow.position.set(wx, 0.7, 0);
    forceArrow.setDirection(new THREE.Vector3(Fdrive >= 0 ? 1 : -1, 0, 0));
    forceArrow.setLength(0.25 + Math.abs(Fdrive) * 0.55, 0.14, 0.08);
    forceArrow.visible = Math.abs(Fdrive) > 0.05;
    const fCol = Fdrive >= 0 ? 0x7ec8e0 : 0xe85a9a;
    forceArrow.setColor(fCol);

    let redistrib = 0;
    for (let i = 0; i < N; i++) {
      const dist = Math.min(
        Math.abs(i - xVis),
        Math.abs(i - xVis + N),
        Math.abs(i - xVis - N)
      );
      const core = dist < 0.85 ? Tcore * (1 - dist) : 0;
      const Tcell = core + wake[i];
      redistrib += wake[i];
      cells[i].T = Tcell;
      const on = dist < 0.9;
      /** @type {THREE.MeshBasicMaterial} */ (cells[i].face.material).color.set(
        on ? 0xe8a45a : wake[i] > 0.08 ? 0xc46ad0 : 0x2a3a48
      );
      /** @type {THREE.MeshBasicMaterial} */ (cells[i].face.material).opacity =
        on ? 0.95 : Math.min(0.85, 0.35 + wake[i] * 2.2);
      /** @type {THREE.MeshBasicMaterial} */ (cells[i].edge.material).opacity =
        on ? 0.9 : 0.35 + Math.min(0.4, wake[i]);
    }

    const E = tuepEnergyFromTension(Tcore, C);
    const phaseEs =
      phase === "accel"
        ? "acelerando · 𝒯↑"
        : phase === "coast"
          ? "costa · inercia"
          : phase === "brake"
            ? "frenando · derrame"
            : "redistribución";
    lbl.position.x = wx;
    lblPhase.position.x = wx;
    lbl.userData.setText(`E=${E.toFixed(2)} · 𝒯=${Tcore.toFixed(2)}`, "#ffe8b0");
    lblPhase.userData.setText(phaseEs, phase === "brake" || phase === "redistrib" ? "#e85a9a" : "#9ad7ff");

    live.T = Tcore;
    live.E = E;
    live.v = v;
    live.a = a;
    live.Fdrive = Fdrive;
    live.phase = phase;
    live.redistrib = redistrib;
    live.x = xVis;
  }

  return {
    show() {
      group.visible = true;
      t0 = 0;
      x = N * 0.25;
      v = 0;
      Tcore = 1.2;
      wake.fill(0);
    },
    hide() {
      group.visible = false;
    },
    reset(t = 0) {
      t0 = t;
      x = N * 0.25;
      v = 0;
      Tcore = 1.2;
      wake.fill(0);
    },
    tick(t) {
      if (!group.visible) return;
      if (t0 <= 0) t0 = t;
      paint(t);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      edgeGeo.dispose();
      faceGeo.dispose();
    },
  };
}

/** 7 · Michelson–Morley — dos brazos ortogonales, mismos tiempos de ida-vuelta */
export function createMichelsonField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const C = 1;
  const CELL = 0.38;
  const ARM = 6; // celdas por brazo
  const L = ARM * CELL; // longitud física (malla rígida)

  // Plataforma / splitter
  const hub = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.08, 0.28),
    new THREE.MeshBasicMaterial({ color: 0xc9b08a })
  );
  hub.position.set(0, 0.04, 0);
  group.add(hub);

  function buildArm(dir /* 'x' | 'z' */, color) {
    const g = new THREE.Group();
    const cells = [];
    for (let i = 1; i <= ARM; i++) {
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(
          dir === "x" ? CELL * 0.88 : CELL * 0.22,
          0.03,
          dir === "x" ? CELL * 0.22 : CELL * 0.88
        ),
        new THREE.MeshBasicMaterial({ color: 0x3a4a58, transparent: true, opacity: 0.55 })
      );
      const face = new THREE.Mesh(
        new THREE.BoxGeometry(
          dir === "x" ? CELL * 0.7 : CELL * 0.16,
          0.016,
          dir === "x" ? CELL * 0.16 : CELL * 0.7
        ),
        new THREE.MeshBasicMaterial({ color: 0x2a3a48, transparent: true, opacity: 0.7 })
      );
      const pos = i * CELL;
      if (dir === "x") {
        edge.position.set(pos, 0, 0);
        face.position.set(pos, 0.03, 0);
      } else {
        edge.position.set(0, 0, pos);
        face.position.set(0, 0.03, pos);
      }
      g.add(edge, face);
      cells.push({ edge, face, i });
    }
    // Espejo
    const mirror = new THREE.Mesh(
      new THREE.BoxGeometry(dir === "x" ? 0.06 : 0.32, 0.28, dir === "x" ? 0.32 : 0.06),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 })
    );
    if (dir === "x") mirror.position.set(L + CELL * 0.35, 0.14, 0);
    else mirror.position.set(0, 0.14, L + CELL * 0.35);
    g.add(mirror);
    group.add(g);
    return { g, cells, mirror, color };
  }

  const armX = buildArm("x", 0xe8a45a);
  const armZ = buildArm("z", 0x5ec4e0);

  // Tren óptico (ida-vuelta) por brazo
  const pulseX = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe0a0 })
  );
  const pulseZ = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0x9ad7ff })
  );
  group.add(pulseX, pulseZ);

  // Fantasma «éter de arrastre» (solo brazo X, predicción clásica ≠)
  const etherGhost = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xe85a9a, transparent: true, opacity: 0.45 })
  );
  group.add(etherGhost);

  const lblEq = makeLabelSprite("Δτ_x = Δτ_z", "#b8d4a8", "md");
  lblEq.position.set(0.9, 1.55, 0.9);
  group.add(lblEq);
  const lblEther = makeLabelSprite("éter clásico ≠", "#e85a9a", "sm");
  lblEther.position.set(L * 0.55, 1.1, -0.35);
  group.add(lblEther);

  // Interferómetro readout
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 0.55),
    new THREE.MeshBasicMaterial({ color: 0x0c141c, transparent: true, opacity: 0.92 })
  );
  screen.position.set(-1.4, 0.9, -0.2);
  screen.rotation.y = 0.4;
  group.add(screen);
  const fringe = makeLabelSprite("franja estable", "#b8d4a8", "sm");
  fringe.position.set(-1.4, 0.9, -0.2);
  group.add(fringe);

  const live = {
    c: C,
    cells: ARM,
    L,
    tauX: 2 * ARM,
    tauZ: 2 * ARM,
    tauEtherX: 0,
    deltaTuep: 0,
    deltaEther: 0,
    vEther: 0.25,
    phase: 0,
  };

  let t0 = 0;

  function paint(t) {
    const elapsed = Math.max(0, t - t0);
    // Periodo ida-vuelta = 2 · ARM · Δτ (c=1 celda/Δτ)
    const Ttrip = 2 * ARM;
    const u = (elapsed % Ttrip) / Ttrip; // 0..1
    // 0..0.5 ida, 0.5..1 vuelta
    const going = u < 0.5;
    const s = going ? u * 2 : (u - 0.5) * 2; // 0..1 along arm
    const dist = going ? s * L : (1 - s) * L;

    pulseX.position.set(dist, 0.22, 0);
    pulseZ.position.set(0, 0.22, dist);

    // Éter de arrastre clásico: brazo paralelo al «viento» tarda más (toy)
    // t ≈ (2L/c) / (1 − β²) con β = v/c
    const beta = live.vEther;
    const stretch = 1 / (1 - beta * beta);
    const uEther = (elapsed % (Ttrip * stretch)) / (Ttrip * stretch);
    const goingE = uEther < 0.5;
    const sE = goingE ? uEther * 2 : (uEther - 0.5) * 2;
    const distE = goingE ? sE * L : (1 - sE) * L;
    etherGhost.position.set(distE, 0.42, -0.28);
    etherGhost.material.opacity = 0.25 + 0.25 * Math.abs(Math.sin(t * 4));

    const iX = Math.min(ARM - 1, Math.floor((dist / L) * ARM));
    const iZ = Math.min(ARM - 1, Math.floor((dist / L) * ARM));
    for (let i = 0; i < ARM; i++) {
      const onX = i === iX;
      const onZ = i === iZ;
      /** @type {THREE.MeshBasicMaterial} */ (armX.cells[i].face.material).color.set(
        onX ? 0xe8a45a : 0x2a3a48
      );
      /** @type {THREE.MeshBasicMaterial} */ (armZ.cells[i].face.material).color.set(
        onZ ? 0x5ec4e0 : 0x2a3a48
      );
      /** @type {THREE.MeshBasicMaterial} */ (armX.cells[i].face.material).opacity = onX ? 0.95 : 0.55;
      /** @type {THREE.MeshBasicMaterial} */ (armZ.cells[i].face.material).opacity = onZ ? 0.95 : 0.55;
    }

    live.tauX = 2 * ARM;
    live.tauZ = 2 * ARM;
    live.tauEtherX = 2 * ARM * stretch;
    live.deltaTuep = 0;
    live.deltaEther = live.tauEtherX - live.tauZ;
    live.phase = u;

    const sync = Math.abs(Math.sin(elapsed * Math.PI * 2)) < 0.15;
    fringe.userData.setText(
      sync ? "Δτ=0 · franja fija" : "ida-vuelta en red",
      "#b8d4a8"
    );
    lblEq.userData.setText(
      `Δτ_TUEP=${live.deltaTuep.toFixed(3)} · Δτ_éter=${live.deltaEther.toFixed(2)}`,
      "#b8d4a8"
    );
  }

  return {
    show() {
      group.visible = true;
      t0 = 0;
    },
    hide() {
      group.visible = false;
    },
    reset(t = 0) {
      t0 = t;
    },
    tick(t) {
      if (!group.visible) return;
      if (t0 <= 0) t0 = t;
      paint(t);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
    },
  };
}

/** 8 · Cascada Powers of Ten — Tierra+Luna → … → Planck */
/**
 * Un solo modelo 3D continuo (origen flotante, ver cascadeWorld.js).
 * Tierra–Luna con espacio tenso → continente → bosque → hoja → célula → ADN → átomo → red Planck.
 * Hipótesis formalizada, didáctico — imágenes procedurales, no calibradas.
 */
export function createCascadeField(engine, deps = {}) {
  const world = deps.world ?? null;
  const atomField = deps.atomField ?? null;
  const cw = createCascadeWorld({ engine, world, atomField });
  cw.group.visible = false;
  engine.root.add(cw.group);

  // ~40 s: termina al tren de ondas (sin ~12 s de arrastre final)
  const CYCLE = 40;
  const rMp_a0 = mostProbableRadius(1, 0);
  /** @type {Record<string, number>} */
  const mpu = Object.fromEntries(SCALE_LODS.map((l) => [l.id, l.metersPerUnit]));

  const live = {
    scale: "planet",
    zoom: 0,
    log10_m: 7,
    view_m: 1e7,
    viewLabel: "—",
    decade: "—",
    weights: {},
    a0: tuepA0,
    lP: tuepLP,
    rMp_a0,
    metersPerUnit: { ...mpu },
    autoPlay: true,
    tau: 0,
    layerPlanck: 0,
    layerAtom: 0,
    layerBody: 0,
    layerPressure: 0,
    tension: null,
  };

  let visible = false;
  let t0 = 0;
  let diveU = 0;
  /** Reloj de buceo (s) — avanza a velocidad variable (lento en Tierra–Luna). */
  let diveClock = 0;
  let lastPaintT = null;
  let autoPlay = true;
  let saved = null;
  /** Sol didáctico solo en Cascada (sombreado bosque/árbol). */
  let cascadeSun = null;
  /** Pausa ~3 s al final: 2–3 disfenoides a cuadro. */
  let planckHold = 0;
  let wasInPlanck = false;
  /** Hold al final del zoom amplio continuo (no al primer mote del tren). */
  const PLANCK_HOLD_LOG = LOG10_END + Math.log10(1.35);
  let pointerBound = false;
  let yaw = 0;
  let pitch = 0;
  // gesto
  let ptrDown = false;
  let gesture = null; // null | "zoom" | "orbit"
  let sx = 0;
  let sy = 0;
  let lx = 0;
  let ly = 0;
  let sU = 0;

  const _d = new THREE.Vector3();
  const _u = new THREE.Vector3();
  const _r = new THREE.Vector3();

  function stopAuto() {
    autoPlay = false;
    live.autoPlay = false;
  }
  function setDiveU(u) {
    diveU = Math.min(1, Math.max(0, u));
    diveClock = diveU * CYCLE;
  }
  function seekLog10(log10_m) {
    stopAuto();
    setDiveU(diveUFromLog10(log10_m));
    cw.resetCameraSmooth?.();
  }
  function seekU(u) {
    stopAuto();
    setDiveU(u);
    cw.resetCameraSmooth?.();
  }
  /**
   * Velocidad autoplay:
   * — ~3 s iniciales (universo) calmados
   * — luego acelera hacia filamento/galaxia
   * — átomo → núcleo ágil; cerca de ℓ_P muy lento (+ dwell 3 s en paint)
   */
  function diveSpeedAt(log10_m) {
    // primeros ~3 s del ciclo (diveClock en segundos de buceo)
    if (diveClock < 3) return 0.4;
    if (diveClock < 4.2) return 0.85;
    // aceleración cósmica tras la calma inicial
    if (log10_m > 23) return 1.55;
    if (log10_m > 20) return 1.3;
    if (log10_m > 17) return 1.15;
    // Planck tren → zoom amplio continuo hasta 2–3 disfenoides (dwell 3 s al final)
    if (log10_m <= PLANCK_HOLD_LOG) return 0.5;
    if (log10_m <= LOG10_PLANK_WIDE) return 0.75;
    if (log10_m < -28) return 1.05;
    // átomo → filamentos → tren: más lento para ver el puente
    if (log10_m < -21) return 0.55;
    if (log10_m < -15) return 0.48;
    if (log10_m < -9.5) return 0.7;
    const d = Math.abs(log10_m - LOG10_EARTH_MOON);
    if (d < 0.12) return 0.62;
    if (d < 0.4) return 0.82;
    return 1;
  }

  function onWheel(e) {
    if (!visible) return;
    e.preventDefault();
    e.stopPropagation();
    stopAuto();
    setDiveU(diveU + (e.deltaY > 0 ? 1 : -1) * (e.shiftKey ? 0.045 : 0.018));
  }
  function onPtrDown(e) {
    if (!visible || e.button !== 0) return;
    ptrDown = true;
    gesture = null;
    sx = lx = e.clientX;
    sy = ly = e.clientY;
    sU = diveU;
  }
  function onPtrMove(e) {
    if (!ptrDown || !visible) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    if (!gesture) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.2) {
        gesture = "zoom";
        stopAuto();
      } else if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
        gesture = "orbit";
      } else {
        return;
      }
    }
    if (gesture === "zoom") {
      const el = engine.renderer?.domElement;
      const h = el?.clientHeight || 400;
      setDiveU(sU - dy / h); // arrastre arriba → micro
    } else {
      yaw -= (e.clientX - lx) * 0.006;
      pitch = Math.max(-1.15, Math.min(1.15, pitch + (e.clientY - ly) * 0.004));
    }
    lx = e.clientX;
    ly = e.clientY;
    e.preventDefault();
  }
  function onPtrUp() {
    ptrDown = false;
    gesture = null;
  }
  function bindPointers(on) {
    const el = engine.renderer?.domElement;
    if (!el) return;
    if (on && !pointerBound) {
      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("pointerdown", onPtrDown);
      window.addEventListener("pointermove", onPtrMove);
      window.addEventListener("pointerup", onPtrUp);
      pointerBound = true;
    } else if (!on && pointerBound) {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPtrDown);
      window.removeEventListener("pointermove", onPtrMove);
      window.removeEventListener("pointerup", onPtrUp);
      pointerBound = false;
    }
  }

  function applyCamera(o) {
    const cam = engine.camera;
    // ortogonalizar «arriba» respecto a la dirección del buceo
    _d.copy(o.dir).normalize();
    _u.copy(o.up).addScaledVector(_d, -o.up.dot(_d));
    if (_u.lengthSq() < 1e-8) _u.set(0, 1, 0).addScaledVector(_d, -_d.y);
    _u.normalize();
    // órbita del usuario: guiñada alrededor de «arriba», cabeceo alrededor de «derecha»
    if (yaw) _d.applyAxisAngle(_u, yaw);
    if (pitch) {
      _r.crossVectors(_u, _d).normalize();
      _d.applyAxisAngle(_r, pitch);
    }
    cam.up.copy(_u);
    cam.position.copy(_d).multiplyScalar(CAM_DIST);
    cam.lookAt(0, 0, 0);
    cw.sky.userData.set(o.logV, cam.position);
    if (engine.controls) engine.controls.target.set(0, 0, 0);
  }

  function paint(t) {
    const elapsed = Math.max(0, t - t0);
    if (autoPlay) {
      if (lastPaintT == null) lastPaintT = t;
      const dt = Math.min(0.08, Math.max(0, t - lastPaintT));
      lastPaintT = t;
      const peek = log10ViewAlongDive(diveU);
      const inPlanck = peek <= PLANCK_HOLD_LOG;
      // al cruzar a Planck: detener ~3 s para mirar la malla
      if (inPlanck && !wasInPlanck) planckHold = 3;
      wasInPlanck = inPlanck;
      if (planckHold > 0) {
        planckHold = Math.max(0, planckHold - dt);
      } else {
        diveClock += dt * diveSpeedAt(peek);
        if (diveClock >= CYCLE) {
          diveClock = diveClock % CYCLE;
          wasInPlanck = false;
          planckHold = 0;
        }
        diveU = diveClock / CYCLE;
      }
    } else {
      lastPaintT = t;
    }
    const u = diveU;
    const log10_m = log10ViewAlongDive(u);
    const view_m = 10 ** log10_m;
    const dom = dominantLod(log10_m);
    const w = dom.weights;

    const o = cw.update(log10_m, t, engine.camera.aspect || 1.6);
    applyCamera(o);

    const viewLabel = formatMeters(view_m);
    const lodMeta = SCALE_LODS.find((l) => l.id === dom.id);
    live.scale = dom.id;
    live.scaleLabel = lodMeta?.label_es || dom.id;
    live.scaleColor = lodMeta?.color || "#9ad7ff";
    live.zoom = u;
    live.log10_m = log10_m;
    live.view_m = view_m;
    live.viewLabel = viewLabel;
    live.decade = decadeLabel(log10_m);
    live.weights = { ...w };
    live.autoPlay = autoPlay;
    live.layerPlanck = w.planck ?? 0;
    live.layerAtom = Math.max(w.atom ?? 0, w.waves ?? 0);
    live.layerBody = Math.max(w.tree ?? 0, w.forest ?? 0, w.leaf ?? 0);
    live.layerPressure = w.planet ?? 0;
    live.tau = elapsed;
    const ten = o.tension;
    live.tension = ten
      ? {
          delta: ten.delta,
          P_esp: ten.P_esp,
          g: ten.g,
          dominant: ten.dominant,
          nSources: ten.nSources,
          formula: ten.formula,
        }
      : null;
  }

  const api = {
    show(cfg = {}) {
      visible = true;
      cw.group.visible = true;
      t0 = cfg.t0 ?? 0;
      diveU = 0;
      diveClock = 0;
      lastPaintT = null;
      yaw = 0;
      pitch = 0;
      cw.resetCameraSmooth?.();
      autoPlay = cfg.autoPlay !== false;
      live.autoPlay = autoPlay;
      preloadCascadeTextures();
      const cam = engine.camera;
      if (!saved) {
        saved = {
          fov: cam.fov,
          near: cam.near,
          far: cam.far,
          fog: engine.scene?.fog ?? null,
          toneMapping: engine.renderer.toneMapping,
          toneMappingExposure: engine.renderer.toneMappingExposure,
          shadowMap: engine.renderer.shadowMap.enabled,
          ambientInt: engine.scene?.children?.find((o) => o.isAmbientLight)?.intensity,
          ctl: engine.controls
            ? {
                enabled: engine.controls.enabled,
                minDistance: engine.controls.minDistance,
                maxDistance: engine.controls.maxDistance,
              }
            : null,
        };
      }
      cam.fov = CAM_FOV;
      cam.near = 0.03;
      cam.far = 2e5;
      cam.updateProjectionMatrix();
      // look más cinematográfico: ACES + exposición + sombras suaves
      engine.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      engine.renderer.toneMappingExposure = 1.12;
      engine.renderer.shadowMap.enabled = true;
      engine.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      // niebla del lab off; ambient más bajo → se lee el sol
      if (engine.scene) engine.scene.fog = null;
      const amb = engine.scene?.children?.find((o) => o.isAmbientLight);
      if (amb) amb.intensity = 0.36;
      planckHold = 0;
      wasInPlanck = false;
      // sol lateral + sombras (dosel/árbol)
      if (!cascadeSun && engine.scene) {
        cascadeSun = new THREE.DirectionalLight(0xfff2dc, 1.65);
        cascadeSun.name = "cascadeSun";
        cascadeSun.position.set(7.5, 4.2, 2.8);
        cascadeSun.castShadow = true;
        cascadeSun.shadow.mapSize.set(1024, 1024);
        cascadeSun.shadow.bias = -0.0008;
        cascadeSun.shadow.normalBias = 0.04;
        const sh = cascadeSun.shadow.camera;
        sh.near = 0.5;
        sh.far = 48;
        sh.left = -14;
        sh.right = 14;
        sh.top = 14;
        sh.bottom = -14;
        engine.scene.add(cascadeSun);
        const fillSun = new THREE.DirectionalLight(0xc5e0ff, 0.32);
        fillSun.name = "cascadeFill";
        fillSun.position.set(-4.5, 2.0, -3.2);
        cascadeSun.userData.fill = fillSun;
        engine.scene.add(fillSun);
        const hemi = new THREE.HemisphereLight(0xb8d8ff, 0x4a6e32, 0.48);
        hemi.name = "cascadeHemi";
        cascadeSun.userData.hemi = hemi;
        engine.scene.add(hemi);
      }
      if (engine.controls) {
        engine.controls.enabled = false;
        engine.controls.minDistance = 0.001;
        engine.controls.maxDistance = 1e5;
      }
      bindPointers(true);
      // malla Planck oculta hasta el final del buceo (Group padre siempre usable)
      world?.setVisible?.(false);
      if (engine.world) {
        engine.world.visible = true;
        engine.world.scale.setScalar(1);
      }
    },
    hide() {
      visible = false;
      cw.group.visible = false;
      bindPointers(false);
      cw.releaseAtomField?.();
      cw.hidePlanck();
      if (cascadeSun) {
        engine.scene?.remove(cascadeSun.userData.hemi);
        engine.scene?.remove(cascadeSun.userData.fill);
        engine.scene?.remove(cascadeSun);
        cascadeSun = null;
      }
      if (saved) {
        const cam = engine.camera;
        cam.fov = saved.fov;
        cam.near = saved.near;
        cam.far = saved.far;
        cam.up.set(0, 1, 0);
        cam.updateProjectionMatrix();
        if (engine.scene) engine.scene.fog = saved.fog;
        engine.renderer.toneMapping = saved.toneMapping ?? THREE.NoToneMapping;
        engine.renderer.toneMappingExposure = saved.toneMappingExposure ?? 1;
        engine.renderer.shadowMap.enabled = !!saved.shadowMap;
        const amb = engine.scene?.children?.find((o) => o.isAmbientLight);
        if (amb && saved.ambientInt != null) amb.intensity = saved.ambientInt;
        if (engine.controls && saved.ctl) {
          engine.controls.enabled = saved.ctl.enabled !== false;
          engine.controls.minDistance = saved.ctl.minDistance;
          engine.controls.maxDistance = saved.ctl.maxDistance;
        }
        engine.resetCamera?.();
        saved = null;
      }
      planckHold = 0;
      wasInPlanck = false;
    },
    reset(t = 0) {
      t0 = t;
      diveU = 0;
      diveClock = 0;
      lastPaintT = null;
      yaw = 0;
      pitch = 0;
      planckHold = 0;
      wasInPlanck = false;
      cw.resetCameraSmooth?.();
      autoPlay = true;
      live.autoPlay = true;
    },
    setAutoPlay(v) {
      autoPlay = !!v;
      live.autoPlay = autoPlay;
      if (autoPlay) {
        live._syncAuto = true;
        lastPaintT = null;
      }
    },
    seekLog10,
    seekU,
    tick(t) {
      if (!visible) return;
      if (t0 <= 0 && t > 0) t0 = t;
      if (autoPlay && live._syncAuto) {
        diveClock = diveU * CYCLE;
        lastPaintT = t;
        live._syncAuto = false;
      }
      paint(t);
    },
    getLive() {
      return { ...live, weights: { ...live.weights }, metersPerUnit: { ...live.metersPerUnit } };
    },
    /**
     * Descarga JSON (cámara/anclas) + GLB proxies para Blender.
     * @param {{ fps?: number, durationS?: number }} [opts]
     */
    async exportBlender(opts = {}) {
      const aspect = engine.camera?.aspect || 16 / 9;
      return exportCascadeForBlender(cw, { aspect, durationS: CYCLE, ...opts });
    },
    dispose() {
      api.hide();
      engine.root.remove(cw.group);
    },
    /** depuración */
    _world: cw,
    _engine: engine,
  };
  if (typeof window !== "undefined") window.__cascade = api;
  return api;
}

/** 9 · Polarización h₊/hₓ + brazo detector (puente visual a cotas / F2) */
export function createPolDetectField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  // Plano de onda (strain esquemático)
  const waveMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uPol: { value: 0 }, // 0=h+, 1=hx
      uAmp: { value: 0.55 },
    },
    vertexShader: /* glsl */ `
varying vec2 vXy;
void main() {
  vXy = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uPol;
uniform float uAmp;
varying vec2 vXy;
void main() {
  float r = length(vXy);
  float fade = 1.0 - smoothstep(3.4, 4.2, r);
  if (fade < 0.02) discard;
  float ang = atan(vXy.y, vXy.x);
  float hplus = cos(2.0 * ang);
  float hcross = sin(2.0 * ang);
  float pol = mix(hplus, hcross, uPol);
  float wave = sin(r * 2.8 - uTime * 2.4);
  float strain = wave * pol * uAmp;
  vec3 under = vec3(0.22, 0.55, 0.72);
  vec3 over = vec3(0.92, 0.58, 0.28);
  vec3 crossC = vec3(0.72, 0.4, 0.88);
  vec3 base = mix(under, over, smoothstep(-0.6, 0.6, strain));
  if (uPol > 0.5) base = mix(base, crossC, abs(strain) * 0.45);
  gl_FragColor = vec4(base, fade * (0.22 + 0.55 * abs(strain)));
}
`,
  });
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 8.2, 1, 1), waveMat);
  plane.rotation.x = -Math.PI / 2;
  group.add(plane);

  // Fuente (par esquemático)
  const src = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 })
  );
  src.position.set(0, 0.15, 0);
  group.add(src);

  // Brazo detector tipo L (LIGO didáctico)
  const det = new THREE.Group();
  det.position.set(2.2, 0.05, 2.2);
  const armMat = new THREE.MeshBasicMaterial({ color: 0xc9b08a });
  const armX = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.05, 0.08), armMat);
  armX.position.set(0.9, 0.1, 0);
  const armY = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 1.8), armMat.clone());
  armY.position.set(0, 0.1, 0.9);
  const corner = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.16, 0.16),
    new THREE.MeshBasicMaterial({ color: 0xe8c48a })
  );
  corner.position.set(0, 0.12, 0);
  det.add(armX, armY, corner);
  group.add(det);

  // Lectura de strain en los brazos (elongación visual)
  const senseX = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.04, 0.04),
    new THREE.MeshBasicMaterial({ color: 0xe8a45a, transparent: true, opacity: 0.85 })
  );
  senseX.position.set(0.9, 0.22, 0);
  det.add(senseX);
  const senseY = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.04, 1.6),
    new THREE.MeshBasicMaterial({ color: 0x5ec4e0, transparent: true, opacity: 0.85 })
  );
  senseY.position.set(0, 0.22, 0.9);
  det.add(senseY);

  const lblPol = makeLabelSprite("h₊", "#e8a45a", "md");
  lblPol.position.set(0, 1.7, 0);
  group.add(lblPol);
  const lblDet = makeLabelSprite("ΔL/L · detector", "#c9b08a", "sm");
  lblDet.position.set(2.2, 1.15, 2.2);
  group.add(lblDet);
  const lblBound = makeLabelSprite("vs cota", "#b8d4a8", "sm");
  lblBound.position.set(2.2, 0.7, 2.2);
  group.add(lblBound);

  const live = {
    pol: "h+",
    hp: 0,
    hx: 0,
    strain: 0,
    dL_L: 0,
    residual: 0,
    bound: 1e-3, // cota didáctica (no instrumento real)
    withinBound: true,
    amp: 0.55,
  };

  let polMode = 0; // 0 h+, 1 hx — alterna
  let t0 = 0;
  let freezePol = /** @type {number | null} */ (null);

  function paint(t) {
    const elapsed = Math.max(0, t - t0);
    // Alterna polarización cada ~6 s (salvo override)
    if (freezePol == null) polMode = Math.floor(elapsed / 6) % 2;
    else polMode = freezePol;
    waveMat.uniforms.uTime.value = t;
    waveMat.uniforms.uPol.value = polMode;
    waveMat.uniforms.uAmp.value = live.amp;

    const phase = t * 2.4;
    const hp = polMode === 0 ? Math.sin(phase) * live.amp : 0.15 * Math.sin(phase);
    const hx = polMode === 1 ? Math.sin(phase) * live.amp : 0.15 * Math.cos(phase * 0.9);
    // Strain canónico kernel: δx,δy de h₊ y hₓ (superposición lineal)
    const sp = tuepStrainPlus(hp);
    const sc = tuepStrainCross(hx);
    const sX = 1 + sp.dx + sc.dx;
    const sY = 1 + sp.dy + sc.dy;
    senseX.scale.set(sX, 1, 1);
    senseY.scale.set(1, 1, sY);
    armX.scale.set(sX, 1, 1);
    armY.scale.set(1, 1, sY);

    const dL_L = Math.abs(sX - sY) * 0.5;
    // Residuo anisotrópico (después de restar plantilla h+/hx) — toy → casi 0
    const residual = 0.15 * live.bound + 0.35 * live.bound * Math.abs(Math.sin(t * 0.7));
    const within = residual <= live.bound;

    src.scale.setScalar(0.9 + 0.15 * Math.abs(Math.sin(phase)));
    lblPol.userData.setText(polMode === 0 ? "modo h₊ (plus)" : "modo hₓ (cross)", polMode === 0 ? "#e8a45a" : "#c46ad0");
    lblDet.userData.setText(`|ΔL/L|=${dL_L.toFixed(3)}`, "#c9b08a");
    lblBound.userData.setText(
      within ? `residuo ${residual.toExponential(1)} ≤ cota` : `residuo > cota`,
      within ? "#b8d4a8" : "#e85a9a"
    );

    live.pol = polMode === 0 ? "h+" : "hx";
    live.hp = hp;
    live.hx = hx;
    live.strain = Math.max(Math.abs(hp), Math.abs(hx));
    live.dL_L = dL_L;
    live.residual = residual;
    live.withinBound = within;
  }

  return {
    show() {
      group.visible = true;
      t0 = 0;
      freezePol = null;
    },
    hide() {
      group.visible = false;
    },
    reset(t = 0) {
      t0 = t;
      freezePol = null;
    },
    setPol(mode) {
      freezePol = mode % 2;
      polMode = freezePol;
    },
    clearPolLock() {
      freezePol = null;
    },
    tick(t) {
      if (!group.visible) return;
      if (t0 <= 0) t0 = t;
      paint(t);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      plane.geometry.dispose();
      waveMat.dispose();
    },
  };
}

/**
 * 10 · Universo — espacio cuantizado e inmóvil (ẋᵥ=0).
 * El corrimiento al rojo viene del alejamiento de galaxias (nudos/trenes)
 * DENTRO de esa red estacionaria — no de un «estirón» del espacio.
 * Contraste opcional: lectura consenso FLRW (espacio que crece) = ≠ TUEP.
 * Hipotético / didáctico · cosmología aún frente abierto del informe.
 */
export function createCosmosField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  /** @type {"tuep" | "contrast"} */
  let mode = "tuep";

  const CELL = 0.72;
  const grid = new THREE.Group();
  const cellGeo = new THREE.BoxGeometry(CELL * 0.78, 0.025, CELL * 0.78);
  for (let ix = -5; ix <= 5; ix++) {
    for (let iz = -5; iz <= 5; iz++) {
      const m = new THREE.Mesh(
        cellGeo,
        new THREE.MeshBasicMaterial({
          color: (ix + iz) % 2 === 0 ? 0x2a4050 : 0x1a2834,
          transparent: true,
          opacity: 0.7,
        })
      );
      m.position.set(ix * CELL, -0.1, iz * CELL);
      grid.add(m);
    }
  }
  group.add(grid);

  // Fantasma «espacio que se estira» (solo contraste consenso)
  const ghostGrid = grid.clone(true);
  ghostGrid.traverse((ch) => {
    if (ch.isMesh && ch.material) {
      ch.material = ch.material.clone();
      ch.material.opacity = 0.18;
      ch.material.color.set(0xe85a9a);
    }
  });
  ghostGrid.visible = false;
  group.add(ghostGrid);

  const observer = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0x7ec8e0 })
  );
  observer.position.set(0, 0.22, 0);
  group.add(observer);
  const obsGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 12, 10),
    new THREE.MeshBasicMaterial({
      color: 0x5ec4e0,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
  );
  obsGlow.position.copy(observer.position);
  group.add(obsGlow);

  /** @type {{ mesh: THREE.Mesh, glow: THREE.Mesh, arrow: THREE.ArrowHelper, r0: number, ang: number, r: number }[]} */
  const galaxies = [];
  const gGeo = new THREE.SphereGeometry(0.1, 10, 8);
  const rings = [
    { n: 5, r: 1.0 },
    { n: 7, r: 1.9 },
    { n: 9, r: 2.9 },
  ];
  for (const ring of rings) {
    for (let i = 0; i < ring.n; i++) {
      const ang = (i / ring.n) * Math.PI * 2 + ring.r * 0.12;
      const mesh = new THREE.Mesh(
        gGeo,
        new THREE.MeshBasicMaterial({ color: 0xe8a45a })
      );
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 8, 6),
        new THREE.MeshBasicMaterial({
          color: 0xffe0a0,
          transparent: true,
          opacity: 0.22,
          depthWrite: false,
        })
      );
      const arrow = new THREE.ArrowHelper(
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 0.35, 0),
        0.35,
        0x9ad7ff,
        0.12,
        0.07
      );
      group.add(mesh, glow, arrow);
      galaxies.push({ mesh, glow, arrow, r0: ring.r, ang, r: ring.r });
    }
  }

  const photon = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 })
  );
  group.add(photon);
  /** @type {THREE.Mesh[]} */
  const waveMarks = [];
  for (let i = 0; i < 6; i++) {
    const w = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.014, 6, 18),
      new THREE.MeshBasicMaterial({ color: 0xffe8b0, transparent: true, opacity: 0.6 })
    );
    w.rotation.x = Math.PI / 2;
    w.visible = false;
    group.add(w);
    waveMarks.push(w);
  }

  const lblMode = makeLabelSprite("espacio fijo · galaxias se alejan", "#9ad7ff", "md");
  lblMode.position.set(0, 2.15, 0);
  group.add(lblMode);
  const lblZ = makeLabelSprite("z por recesión", "#e8a45a", "sm");
  lblZ.position.set(0, 1.6, 0);
  group.add(lblZ);
  const lblMesh = makeLabelSprite("red cuantizada · ẋᵥ=0", "#c5d6e4", "sm");
  lblMesh.position.set(0, -1.65, 0);
  group.add(lblMesh);

  const live = {
    mode: "tuep",
    a: 1,
    H: 0.12,
    z: 0,
    vRec: 0,
    d: 2.9,
    nCells: 11,
    cellsFixed: true,
    meshMoves: false,
  };

  let t0 = 0;
  const H = 0.12; // Hubble toy: v = H · r  (en unidades c=1, r en ℓ_P de sim)
  const C = 1;
  const R_MAX = 4.6;

  function setMode(m) {
    mode = m === "contrast" ? "contrast" : "tuep";
    live.mode = mode;
  }

  function paint(t) {
    const elapsed = Math.max(0, t - t0);
    const dt = 1 / 60;

    // Espacio TUEP: malla SIEMPRE fija
    grid.scale.setScalar(1);
    grid.visible = true;

    if (mode === "contrast") {
      // Fantasma consenso: espacio que crece (≠ TUEP)
      const aGhost = Math.min(1.85, 1 + elapsed * 0.045);
      ghostGrid.visible = true;
      ghostGrid.scale.setScalar(aGhost);
      lblMode.userData.setText("contraste · consenso: espacio crece", "#e85a9a");
      lblMesh.userData.setText("fantasma rosa ≠ TUEP (malla real sigue fija)", "#e85a9a");
    } else {
      ghostGrid.visible = false;
      lblMode.userData.setText("TUEP · espacio fijo · galaxias se alejan", "#9ad7ff");
      lblMesh.userData.setText("red cuantizada e inmóvil · ẋᵥ=0", "#c5d6e4");
    }

    // Galaxias: se mueven POR la red (recesión), la red no se mueve
    let srcG = galaxies[0];
    let maxR = 0;
    for (const g of galaxies) {
      // r(t) = r0 + H·r0·t  con reinicio al salir del tablero
      let r = g.r0 + H * g.r0 * elapsed;
      while (r > R_MAX) r = g.r0 + (r - R_MAX);
      g.r = r;
      const v = H * r; // v ∝ d  (ley de Hubble cinemática)
      const x = Math.cos(g.ang) * r;
      const zpos = Math.sin(g.ang) * r;
      g.mesh.position.set(x, 0.2, zpos);
      g.glow.position.copy(g.mesh.position);

      // Flecha de velocidad radial (alejamiento dentro del espacio)
      const dir = new THREE.Vector3(Math.cos(g.ang), 0, Math.sin(g.ang));
      g.arrow.position.set(x, 0.38, zpos);
      g.arrow.setDirection(dir);
      g.arrow.setLength(0.22 + Math.min(0.55, v * 1.8), 0.1, 0.06);
      g.arrow.visible = mode === "tuep";

      // Más lejos / más rápido → más «rojo» (aspecto)
      const beta = Math.min(0.85, v / C);
      const cool = beta;
      /** @type {THREE.MeshBasicMaterial} */ (g.mesh.material).color.setRGB(
        0.95,
        0.65 - cool * 0.4,
        0.35 - cool * 0.15
      );
      g.glow.material.opacity = 0.15 + 0.12 * cool;

      if (r > maxR) {
        maxR = r;
        srcG = g;
      }
    }

    // Corrimiento: Doppler / recesión en espacio estacionario (toy)
    const vSrc = H * srcG.r;
    const beta = Math.min(0.9, vSrc / C);
    const z = beta; // esquema no relativista z ≈ v/c
    const cool = Math.min(1, z);

    // Tren óptico desde la galaxia más lejana → centro (espacio fijo)
    const trip = (elapsed * 0.5) % 1;
    const sx = srcG.mesh.position.x;
    const sz = srcG.mesh.position.z;
    photon.position.set(sx * (1 - trip), 0.4, sz * (1 - trip));
    /** @type {THREE.MeshBasicMaterial} */ (photon.material).color.setRGB(
      1,
      0.92 - cool * 0.6,
      0.72 - cool * 0.55
    );

    // Crestas: longitud de onda aparente crece con z (recesión)
    const lam = 1 + z * 1.4;
    for (let i = 0; i < waveMarks.length; i++) {
      const u = trip - i * (0.055 * lam);
      const show = u > 0.02 && u < 0.98;
      waveMarks[i].visible = show;
      if (!show) continue;
      waveMarks[i].position.set(sx * (1 - u), 0.4, sz * (1 - u));
      waveMarks[i].scale.setScalar(0.85 + i * 0.12 * lam);
      /** @type {THREE.MeshBasicMaterial} */ (waveMarks[i].material).color.setRGB(
        1,
        0.55 - cool * 0.25,
        0.45 + cool * 0.15
      );
      waveMarks[i].material.opacity = 0.55 - i * 0.06;
    }

    obsGlow.material.opacity = 0.22 + 0.08 * Math.sin(t * 2);
    lblZ.userData.setText(
      `v≈${vSrc.toFixed(2)}c · z≈${z.toFixed(2)} · d=${srcG.r.toFixed(2)}`,
      "#e8a45a"
    );

    const cx = tuepCosmosContrast(1 + elapsed, 1);
    live.a = cx.aLattice;
    live.aFlrw = cx.aFlrw;
    live.aRatio = cx.ratio;
    live.H = H;
    live.z = z;
    live.vRec = vSrc;
    live.d = srcG.r;
    live.nCells = 11;
    live.cellsFixed = true;
    live.meshMoves = false;
    live.mode = mode;
    void dt;
  }

  return {
    show() {
      group.visible = true;
      t0 = 0;
      for (const g of galaxies) g.r = g.r0;
    },
    hide() {
      group.visible = false;
    },
    reset(t = 0) {
      t0 = t;
      for (const g of galaxies) g.r = g.r0;
    },
    setMode,
    getMode() {
      return mode;
    },
    tick(t) {
      if (!group.visible) return;
      if (t0 <= 0) t0 = t;
      paint(t);
    },
    getLive() {
      return { ...live };
    },
    dispose() {
      engine.root.remove(group);
      cellGeo.dispose();
      gGeo.dispose();
    },
  };
}
