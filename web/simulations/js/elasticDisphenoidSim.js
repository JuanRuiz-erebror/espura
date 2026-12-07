/**
 * Demo 3D: tensiones en disfenoides → tren de ondas (Eq.6 leapfrog).
 * Render fusionado (1 mesh + colores vértice) para vista amplia con miles de celdas.
 * Números desde tuep-kernel; ẋ_v=0.
 * Demostración numérica en la malla — no validación de laboratorio.
 */
import * as THREE from "three";
import { tensionColor } from "./engine.js";
import {
  createElasticDisphenoidField,
  injectGaussian,
  injectUnderpressure,
  injectWaveTrain,
  injectStandingWave,
  stepElasticDisphenoid,
  pressureStats,
  pressureRadius,
  elasticEnergy,
  faceTensionFromCell,
  FACES,
} from "./kernelBridge.js?v=ladder-focus1";

const SCALE = 0.42;
/** Frames entre cada salto τ. */
const FRAMES_PER_STEP = 8;

/** @typedef {"local" | "train"} ElasticDrive */
/** @typedef {"over" | "under"} ElasticPulse */
/** @typedef {"train" | "radial" | "standing"} ElasticPattern */

/**
 * ① cerca · ② media · ③ amplia (~3000 celdas, tramo de tren largo)
 */
const SCALE_PRESETS = {
  2: { layers: 2, cam: [0, 1.05, 2.45], look: [0, 0.05, 0], fov: 40 },
  4: { layers: 6, cam: [0.2, 1.7, 6.2], look: [0.15, 0.05, 0], fov: 42 },
  6: { layers: 16, cam: [0.6, 1.4, 14.5], look: [0.5, 0.05, 0], fov: 38 },
};

/**
 * @param {ReturnType<import('./engine.js').createEngine>} engine
 */
export function createElasticDisphenoidSim(engine) {
  const group = new THREE.Group();
  group.name = "elasticDisphenoid";
  group.visible = false;
  engine.scene.add(group);

  const fluxGroup = new THREE.Group();
  fluxGroup.name = "stressFlux";
  group.add(fluxGroup);

  /** @type {ReturnType<typeof createElasticDisphenoidField>|null} */
  let field = null;
  /** @type {THREE.Mesh|null} */
  let faceMesh = null;
  /** @type {THREE.LineSegments|null} */
  let edgeLines = null;
  /** @type {THREE.ArrowHelper[]} */
  let fluxArrows = [];
  /** Índice de cara → celda (4 caras por celda). */
  let faceCell = /** @type {Uint16Array|null} */ (null);
  let frameAcc = 0;
  /** @type {ElasticDrive} */
  let drive = "train";
  /** @type {ElasticPulse} */
  let pulseMode = "over";
  /** @type {ElasticPattern} */
  let pattern = "train";
  let scaleKey = 4;
  let alive = false;
  let lastLive = null;
  let paintPeak = 1;
  const _c = new THREE.Color();

  function clearFlux() {
    for (const a of fluxArrows) {
      fluxGroup.remove(a);
      a.line?.geometry?.dispose?.();
      a.cone?.geometry?.dispose?.();
      a.line?.material?.dispose?.();
      a.cone?.material?.dispose?.();
    }
    fluxArrows = [];
  }

  function clearMeshes() {
    clearFlux();
    if (faceMesh) {
      faceMesh.geometry?.dispose?.();
      faceMesh.material?.dispose?.();
      group.remove(faceMesh);
      faceMesh = null;
    }
    if (edgeLines) {
      edgeLines.geometry?.dispose?.();
      edgeLines.material?.dispose?.();
      group.remove(edgeLines);
      edgeLines = null;
    }
    faceCell = null;
    while (group.children.length) {
      const ch = group.children[0];
      group.remove(ch);
    }
    group.add(fluxGroup);
  }

  function buildVisual() {
    clearMeshes();
    if (!field) return;

    const nFaces = field.n * 4;
    // 3 vértices por cara triangular
    const pos = new Float32Array(nFaces * 9);
    const col = new Float32Array(nFaces * 9);
    const alpha = new Float32Array(nFaces * 3);
    faceCell = new Uint16Array(nFaces);

    let pi = 0;
    let ai = 0;
    let fi = 0;
    for (let ci = 0; ci < field.n; ci++) {
      const cell = field.cells[ci];
      const vs = cell.verts;
      for (let f = 0; f < 4; f++) {
        const [a, b, c] = FACES[f];
        faceCell[fi++] = ci;
        for (const vi of [a, b, c]) {
          pos[pi] = vs[vi].x * SCALE;
          pos[pi + 1] = vs[vi].y * SCALE;
          pos[pi + 2] = vs[vi].z * SCALE;
          col[pi] = 0.25;
          col[pi + 1] = 0.32;
          col[pi + 2] = 0.4;
          pi += 3;
          alpha[ai++] = 0.04;
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(alpha, 1));

    // Alpha por vértice: caras casi de cristal; crestas ψ más visibles
    faceMesh = new THREE.Mesh(
      geo,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending,
        vertexShader: /* glsl */ `
          attribute float aAlpha;
          attribute vec3 aColor;
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vColor = aColor;
            vAlpha = aAlpha;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            if (vAlpha < 0.008) discard;
            gl_FragColor = vec4(vColor, vAlpha);
          }
        `,
      })
    );
    group.add(faceMesh);

    // Aristas solo en cerca/media (en amplia saturan y cuestan FPS)
    if (scaleKey <= 4) {
      const edgePts = [];
      const EDGE = [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 2],
        [1, 3],
        [2, 3],
      ];
      for (let ci = 0; ci < field.n; ci++) {
        const vs = field.cells[ci].verts;
        for (const [a, b] of EDGE) {
          edgePts.push(
            vs[a].x * SCALE,
            vs[a].y * SCALE,
            vs[a].z * SCALE,
            vs[b].x * SCALE,
            vs[b].y * SCALE,
            vs[b].z * SCALE
          );
        }
      }
      const eGeo = new THREE.BufferGeometry();
      eGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePts, 3));
      edgeLines = new THREE.LineSegments(
        eGeo,
        new THREE.LineBasicMaterial({
          color: 0x8aa4b8,
          transparent: true,
          opacity: 0.22,
        })
      );
      group.add(edgeLines);
    }
  }

  function paintStressFlux(peak) {
    clearFlux();
    if (!field || drive === "train") return;
    const thr = Math.max(0.12 * peak, 1e-4);
    const maxLen = 0.48 * SCALE;
    const MAX_ARROWS = 28;
    for (let i = 0; i < field.n; i++) {
      if (fluxArrows.length >= MAX_ARROWS) break;
      if (field.boundary[i]) continue;
      const ci = field.centroids[i];
      const from = new THREE.Vector3(ci.x * SCALE, ci.y * SCALE, ci.z * SCALE);
      for (const j of field.neighbors[i]) {
        if (fluxArrows.length >= MAX_ARROWS) break;
        if (j <= i) continue;
        if (field.boundary[j]) continue;
        const dPsi = field.psi[i] - field.psi[j];
        if (Math.abs(dPsi) < thr) continue;
        const cj = field.centroids[j];
        const to = new THREE.Vector3(cj.x * SCALE, cj.y * SCALE, cj.z * SCALE);
        const hi = dPsi > 0 ? from : to;
        const lo = dPsi > 0 ? to : from;
        const dir = lo.clone().sub(hi);
        const dist = dir.length();
        if (dist < 1e-6) continue;
        dir.multiplyScalar(1 / dist);
        const strength = Math.min(1, Math.abs(dPsi) / peak);
        const len = maxLen * (0.35 + 0.65 * strength);
        const origin = hi.clone().add(dir.clone().multiplyScalar(dist * 0.18));
        const arrow = new THREE.ArrowHelper(dir, origin, len, 0xffe0a0, len * 0.35, len * 0.22);
        if (arrow.line?.material) {
          arrow.line.material.transparent = true;
          arrow.line.material.opacity = 0.35 + 0.55 * strength;
        }
        if (arrow.cone?.material) {
          arrow.cone.material.transparent = true;
          arrow.cone.material.opacity = 0.45 + 0.5 * strength;
        }
        fluxGroup.add(arrow);
        fluxArrows.push(arrow);
      }
    }
  }

  function paintFaces() {
    if (!field || !faceMesh || !faceCell) return;
    const faces = faceTensionFromCell(field);
    let peakNow = 1e-6;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      peakNow = Math.max(peakNow, Math.abs(field.psi[i]));
    }
    const peak = Math.max(paintPeak * 0.22, peakNow, 1e-6);
    const colAttr = /** @type {THREE.BufferAttribute} */ (faceMesh.geometry.getAttribute("aColor"));
    const aAttr = /** @type {THREE.BufferAttribute} */ (faceMesh.geometry.getAttribute("aAlpha"));
    const col = colAttr.array;
    const alp = aAttr.array;
    const nFaces = faceCell.length;

    for (let f = 0; f < nFaces; f++) {
      const cell = faceCell[f];
      let r;
      let g;
      let b;
      let a;
      if (field.boundary[cell]) {
        // Borde casi invisible (solo silueta débil)
        r = 0.2;
        g = 0.26;
        b = 0.32;
        a = 0.025;
      } else {
        const t = Math.max(-1, Math.min(1, faces[cell * 4 + (f % 4)] / peak));
        const mag = Math.abs(t);
        _c.copy(tensionColor(t));
        // Colores vivos en crestas; quieto ≈ cristal
        const sat = 0.35 + 0.65 * mag;
        r = _c.r * sat + (1 - sat) * 0.12;
        g = _c.g * sat + (1 - sat) * 0.14;
        b = _c.b * sat + (1 - sat) * 0.18;
        // Alpha bajo: se mira a través; crestas un poco más densas
        a = 0.04 + 0.22 * Math.pow(mag, 0.65);
      }
      const o = f * 9;
      const ao = f * 3;
      for (let v = 0; v < 3; v++) {
        col[o + v * 3] = r;
        col[o + v * 3 + 1] = g;
        col[o + v * 3 + 2] = b;
        alp[ao + v] = a;
      }
    }
    colAttr.needsUpdate = true;
    aAttr.needsUpdate = true;

    if (drive === "local" && field.tau % 3 === 0) paintStressFlux(peak);
    else if (drive === "train") clearFlux();
  }

  function massCentroidX() {
    if (!field) return 0;
    let m = 0;
    let w = 0;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      const a = Math.abs(field.psi[i]);
      m += field.centroids[i].x * a;
      w += a;
    }
    return w > 0 ? m / w : 0;
  }

  function countCrestChanges() {
    if (!field) return 0;
    const rows = [];
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      if (Math.abs(field.psi[i]) < 0.08 * paintPeak) continue;
      rows.push({ x: field.centroids[i].x, s: Math.sign(field.psi[i]) || 1 });
    }
    rows.sort((a, b) => a.x - b.x);
    let flips = 0;
    for (let i = 1; i < rows.length; i++) {
      if (rows[i].s !== rows[i - 1].s) flips += 1;
    }
    return flips;
  }

  function reseed() {
    if (!field) return;
    const sign = pulseMode === "under" ? -1 : 1;
    if (pattern === "standing") {
      const width = scaleKey <= 2 ? 1.6 : scaleKey <= 4 ? 3.6 : 8.0;
      const amp = scaleKey <= 2 ? 1.25 : scaleKey <= 4 ? 1.65 : 2.1;
      const cycles = scaleKey <= 2 ? 1.4 : scaleKey <= 4 ? 2.4 : 4.2;
      injectStandingWave(field, { cycles, amp, width, sign });
      drive = "train"; // lectura HUD: hay ω/k
    } else if (pattern === "radial" || drive === "local") {
      const width = scaleKey <= 2 ? 1.1 : scaleKey <= 4 ? 1.8 : 2.8;
      const amp = scaleKey >= 6 ? 1.7 : 1.25;
      if (pulseMode === "under") injectUnderpressure(field, { width, amp });
      else injectGaussian(field, { width, amp });
      drive = "local";
    } else {
      // train / travel — cúmulo → tren cara–cara
      const width = scaleKey <= 2 ? 1.2 : scaleKey <= 4 ? 3.2 : 7.2;
      const amp = scaleKey <= 2 ? 1.35 : scaleKey <= 4 ? 1.75 : 2.35;
      const cycles = scaleKey <= 2 ? 1.2 : scaleKey <= 4 ? 2.6 : 6.0;
      injectWaveTrain(field, { cycles, amp, width, sign });
      drive = "train";
    }
    paintPeak = 1e-6;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      paintPeak = Math.max(paintPeak, Math.abs(field.psi[i]));
    }
    paintFaces();
  }

  function ensureField(layers) {
    field = createElasticDisphenoidField({ layers, P0: 0.5, c: 1 });
    buildVisual();
    reseed();
  }

  function applyCamera() {
    const p = SCALE_PRESETS[scaleKey] || SCALE_PRESETS[4];
    engine.camera.fov = p.fov;
    engine.camera.updateProjectionMatrix();
    engine.controls.maxDistance = scaleKey >= 6 ? 40 : 18;
    engine.controls.minDistance = scaleKey <= 2 ? 0.9 : 1.4;
    engine.resetCamera(p.cam, p.look);
  }

  function getLive() {
    if (!field) return null;
    const st = pressureStats(field);
    const meta = field.waveMeta || null;
    return {
      tau: field.tau,
      P0: st.P0,
      Keff: st.Keff,
      rho0: st.rho0,
      c: st.c,
      kappa: st.kappa,
      rms: st.rms,
      min: st.min,
      max: st.max,
      R: pressureRadius(field),
      xMass: massCentroidX(),
      E: elasticEnergy(field),
      n: field.n,
      nBoundary: field.nBoundary,
      pulseMode,
      drive,
      pattern,
      scaleKey,
      layers: (SCALE_PRESETS[scaleKey] || SCALE_PRESETS[4]).layers,
      nFlux: fluxArrows.length,
      k: meta?.k ?? null,
      omega: meta?.omega ?? null,
      lambda: meta?.lambda ?? null,
      cycles: meta?.cycles ?? null,
      nCrestFlips: countCrestChanges(),
    };
  }

  return {
    /**
     * @param {{
     *   layers?: number,
     *   pulse?: ElasticPulse,
     *   drive?: ElasticDrive,
     *   pattern?: ElasticPattern,
     *   scale?: 2|4|6,
     *   camera?: boolean,
     * }} [opts]
     */
    show({
      layers,
      pulse = "over",
      drive: d = "train",
      pattern: pat = "train",
      scale = 4,
      camera = true,
    } = {}) {
      pulseMode = pulse === "under" ? "under" : "over";
      pattern = pat === "radial" || pat === "standing" ? pat : "train";
      drive =
        pattern === "radial" ? "local" : pattern === "standing" ? "train" : d === "local" ? "local" : "train";
      scaleKey = scale === 2 || scale === 6 ? scale : 4;
      const L = layers ?? (SCALE_PRESETS[scaleKey] || SCALE_PRESETS[4]).layers;
      frameAcc = 0;
      ensureField(L);
      group.visible = true;
      alive = true;
      if (camera) applyCamera();
      lastLive = getLive();
    },
    hide() {
      group.visible = false;
      alive = false;
      clearMeshes();
      field = null;
    },
    reset() {
      if (!alive) return;
      frameAcc = 0;
      reseed();
      lastLive = getLive();
    },
    setPulse(mode) {
      pulseMode = mode === "under" ? "under" : "over";
      if (alive) reseed();
      lastLive = getLive();
    },
    setDrive(mode) {
      drive = mode === "local" ? "local" : "train";
      // El chip Red elástica controla train/local; alinea pattern
      if (pattern !== "standing") pattern = drive === "local" ? "radial" : "train";
      if (alive) reseed();
      lastLive = getLive();
    },
    /** @param {ElasticPattern} p */
    setPattern(p) {
      pattern = p === "radial" || p === "standing" ? p : "train";
      if (alive) reseed();
      lastLive = getLive();
    },
    /** @param {2|4|6} s */
    setScale(s) {
      scaleKey = s === 2 || s === 6 ? s : 4;
      if (!alive) return;
      frameAcc = 0;
      ensureField(SCALE_PRESETS[scaleKey].layers);
      applyCamera();
      lastLive = getLive();
    },
    tick(_t) {
      if (!alive || !field) return;
      try {
        frameAcc += 1;
        if (frameAcc >= FRAMES_PER_STEP) {
          frameAcc = 0;
          stepElasticDisphenoid(field);
          paintFaces();
          lastLive = getLive();
        }
      } catch (err) {
        console.error("[elasticDisphenoid]", err);
        clearFlux();
      }
    },
    getLive: () => lastLive,
    scalePresets: SCALE_PRESETS,
  };
}
