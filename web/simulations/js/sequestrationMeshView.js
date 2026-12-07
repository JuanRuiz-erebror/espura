/**
 * Mini-vista Three.js del panal de disfenoides tras Poisson 3D.
 * Colorea caras por ψ (pozo) y marca el núcleo ρ. Vértices fijos (ẋ_v=0).
 * Hipótesis formalizada — no validación empírica.
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { FACES } from "./kernelBridge.js?v=ladder-focus1";

const SCALE = 0.48;

/**
 * @param {HTMLCanvasElement} canvas
 */
export function createSequestrationMeshView(canvas) {
  let renderer = null;
  let scene = null;
  let camera = null;
  let controls = null;
  let group = null;
  let faceMesh = null;
  let edgeLines = null;
  let coreMarkers = null;
  let raf = 0;
  let running = false;
  /** @type {Float32Array|null} */
  let faceCell = null;

  function ensure() {
    if (renderer) return;
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x0c141c, 1);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, 1, 0.05, 80);
    camera.position.set(3.4, 2.4, 4.2);

    controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.4;
    controls.maxDistance = 14;
    controls.target.set(0, 0, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;

    const ambient = new THREE.AmbientLight(0xb8d0e0, 0.7);
    const key = new THREE.DirectionalLight(0xffe2b8, 0.85);
    key.position.set(3, 5, 2);
    scene.add(ambient, key);

    group = new THREE.Group();
    scene.add(group);
  }

  function resize() {
    if (!renderer || !camera) return;
    const w = Math.max(1, canvas.clientWidth || canvas.width || 480);
    const h = Math.max(1, canvas.clientHeight || canvas.height || 320);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function clearMeshes() {
    if (!group) return;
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
    if (coreMarkers) {
      coreMarkers.geometry?.dispose?.();
      coreMarkers.material?.dispose?.();
      group.remove(coreMarkers);
      coreMarkers = null;
    }
    faceCell = null;
  }

  /**
   * Mapa ψ→color: pozo hondo = cian frío; cerca de 0 = slate; núcleo ρ = ámbar.
   * @param {number} t 0..1 profundidad relativa
   * @param {boolean} isCore
   * @param {boolean} isBoundary
   */
  function colorFor(t, isCore, isBoundary) {
    if (isBoundary) return { r: 0.18, g: 0.22, b: 0.28, a: 0.035 };
    if (isCore) return { r: 0.82, g: 0.62, b: 0.28, a: 0.55 };
    // slate → cyan with depth
    const u = Math.max(0, Math.min(1, t));
    return {
      r: 0.35 * (1 - u) + 0.35 * u,
      g: 0.42 * (1 - u) + 0.72 * u,
      b: 0.5 * (1 - u) + 0.82 * u,
      a: 0.06 + 0.38 * Math.pow(u, 0.7),
    };
  }

  /**
   * @param {{
   *   field: { n: number, cells: {verts:{x:number,y:number,z:number}[]}[], psi: Float64Array|number[], boundary: boolean[]|Uint8Array, centroids: {x:number,y:number,z:number}[] },
   *   rho?: Float64Array|number[],
   *   pin?: boolean[]|Uint8Array,
   * }} lab
   */
  function paint(lab) {
    ensure();
    clearMeshes();
    const field = lab?.field;
    if (!field || !field.n) return;

    const pin = lab.pin || null;
    const rho = lab.rho || null;
    let peak = 1e-9;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      peak = Math.max(peak, Math.abs(field.psi[i]));
    }

    const nFaces = field.n * 4;
    const pos = new Float32Array(nFaces * 9);
    const col = new Float32Array(nFaces * 9);
    const alpha = new Float32Array(nFaces * 3);
    faceCell = new Float32Array(nFaces);

    let pi = 0;
    let ai = 0;
    let fi = 0;
    for (let ci = 0; ci < field.n; ci++) {
      const vs = field.cells[ci].verts;
      const isCore = !!(pin && pin[ci]) || !!(rho && rho[ci] > 0);
      const depth = field.boundary[ci] ? 0 : Math.abs(field.psi[ci]) / peak;
      const c = colorFor(depth, isCore, !!field.boundary[ci]);
      for (let f = 0; f < 4; f++) {
        const tri = FACES[f];
        faceCell[fi++] = ci;
        for (const vi of tri) {
          pos[pi] = vs[vi].x * SCALE;
          pos[pi + 1] = vs[vi].y * SCALE;
          pos[pi + 2] = vs[vi].z * SCALE;
          col[pi] = c.r;
          col[pi + 1] = c.g;
          col[pi + 2] = c.b;
          pi += 3;
          alpha[ai++] = c.a;
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(alpha, 1));

    faceMesh = new THREE.Mesh(
      geo,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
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
            if (vAlpha < 0.01) discard;
            gl_FragColor = vec4(vColor, vAlpha);
          }
        `,
      })
    );
    group.add(faceMesh);

    // Aristas tenues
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
      if (field.boundary[ci]) continue;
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
    if (edgePts.length) {
      const eGeo = new THREE.BufferGeometry();
      eGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePts, 3));
      edgeLines = new THREE.LineSegments(
        eGeo,
        new THREE.LineBasicMaterial({
          color: 0x8aa4b8,
          transparent: true,
          opacity: 0.18,
        })
      );
      group.add(edgeLines);
    }

    // Núcleo ρ: esferas en centroides
    const corePos = [];
    for (let i = 0; i < field.n; i++) {
      if (pin && pin[i]) {
        const c = field.centroids[i];
        corePos.push(c.x * SCALE, c.y * SCALE, c.z * SCALE);
      }
    }
    if (corePos.length) {
      const cGeo = new THREE.BufferGeometry();
      cGeo.setAttribute("position", new THREE.Float32BufferAttribute(corePos, 3));
      coreMarkers = new THREE.Points(
        cGeo,
        new THREE.PointsMaterial({
          color: 0xe0b060,
          size: 0.22,
          sizeAttenuation: true,
          transparent: true,
          opacity: 0.95,
        })
      );
      group.add(coreMarkers);
    }

    resize();
    start();
  }

  function tick() {
    if (!running) return;
    raf = requestAnimationFrame(tick);
    controls?.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  function start() {
    if (running) return;
    running = true;
    resize();
    tick();
  }

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function dispose() {
    stop();
    clearMeshes();
    controls?.dispose?.();
    renderer?.dispose?.();
    controls = null;
    renderer = null;
    scene = null;
    camera = null;
    group = null;
  }

  return { paint, start, stop, dispose, resize };
}
