import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/** Shared Three.js host for the lab panel. */
export function createEngine(container) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050a0e, 0.028);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.05, 200);
  camera.position.set(4.2, 3.1, 5.4);

  const renderer = new THREE.WebGLRenderer({
    antialias: false, // MSAA + 100k+ tets transparentes = zoom lento
    alpha: true,
    powerPreference: "high-performance",
    stencil: false,
  });
  // DPR 1: el coste al zoom es fill-rate, no falta de tets
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08; // menos frames “fantasma” tras soltar el zoom
  controls.minDistance = 1.2;
  controls.maxDistance = 28;
  controls.target.set(0, 0, 0);

  const ambient = new THREE.AmbientLight(0xb8d0e0, 0.55);
  const key = new THREE.DirectionalLight(0xffe2b8, 1.05);
  key.position.set(4, 7, 3);
  const fill = new THREE.DirectionalLight(0x7eb6c9, 0.45);
  fill.position.set(-5, -2, -4);
  scene.add(ambient, key, fill);

  /** Malla mundial persistente (no se limpia al cambiar de sim). */
  const world = new THREE.Group();
  scene.add(world);
  /** Overlays efímeros (si alguna sim los necesita). */
  const root = new THREE.Group();
  scene.add(root);

  let running = true;
  let raf = 0;
  let onFrame = null;
  let tau = 0;
  let lastUi = 0;
  /** @type {{ camera: THREE.PerspectiveCamera, split?: number, leftPadBottom?: number } | null} */
  let dualView = null;

  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    if (dualView) {
      const split = dualView.split ?? 0.58;
      const pad = Math.max(0, Math.min(h * 0.45, dualView.leftPadBottom ?? 0));
      const leftH = Math.max(1, h - pad);
      camera.aspect = (w * split) / leftH;
      dualView.camera.aspect = (w * (1 - split)) / h;
      dualView.camera.updateProjectionMatrix();
    } else {
      camera.aspect = w / h;
    }
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  function renderFrame() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    if (!dualView) {
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, w, h);
      renderer.render(scene, camera);
      return;
    }
    const split = dualView.split ?? 0.58;
    const leftW = Math.floor(w * split);
    const rightW = w - leftW;
    // Sube el canvas Planck (izq.) dejando hueco inferior para la leyenda — sin mover la UI
    const pad = Math.max(0, Math.min(h * 0.45, dualView.leftPadBottom ?? 0));
    const leftH = Math.max(1, h - pad);
    renderer.setScissorTest(true);

    renderer.setViewport(0, pad, leftW, leftH);
    renderer.setScissor(0, pad, leftW, leftH);
    renderer.render(scene, camera);

    renderer.setViewport(leftW, 0, rightW, h);
    renderer.setScissor(leftW, 0, rightW, h);
    renderer.render(scene, dualView.camera);

    renderer.setScissorTest(false);
  }

  function loop(t) {
    raf = requestAnimationFrame(loop);
    if (!running) return;
    controls.update();
    const sec = t * 0.001;
    if (onFrame) onFrame(sec, tau, { uiTick: t - lastUi > 80 });
    if (t - lastUi > 80) lastUi = t;
    tau += 1;
    renderFrame();
  }
  raf = requestAnimationFrame(loop);

  return {
    scene,
    camera,
    controls,
    world,
    root,
    renderer,
    get tau() {
      return tau;
    },
    setFrame(fn) {
      onFrame = fn;
    },
    /** Vista partida: cámara principal (órbita, capa 0) + esquema secundario (capa 1). */
    setDualView(cfg) {
      dualView = cfg
        ? {
            camera: cfg.camera,
            split: cfg.split ?? 0.58,
            leftPadBottom: cfg.leftPadBottom ?? 0,
          }
        : null;
      if (dualView) {
        camera.layers.set(0);
        dualView.camera.layers.set(1);
      } else {
        camera.layers.enableAll();
      }
      container.classList.toggle("viewport--split", !!dualView);
      resize();
    },
    clearRoot() {
      while (root.children.length) {
        const obj = root.children.pop();
        obj.traverse((child) => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
            else child.material.dispose();
          }
        });
      }
    },
    stopFrame() {
      onFrame = null;
    },
    resetCamera(pos = [4.2, 3.1, 5.4], target = [0, 0, 0]) {
      camera.position.set(...pos);
      controls.target.set(...target);
      controls.update();
    },
    setPaused(v) {
      running = !v;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    },
  };
}

/**
 * Disfenoides tetragonal aislado (visual).
 * Para panal de disfenoides usar `buildDisphenoidHoneycomb` en honeycomb.js.
 */
export function disphenoidGeometry(a = 1, b = 0.72) {
  const h = a * 0.55;
  const verts = [
    new THREE.Vector3(a, 0, -h),
    new THREE.Vector3(-a, 0, -h),
    new THREE.Vector3(0, b, h),
    new THREE.Vector3(0, -b, h),
  ];
  const faces = [
    [0, 2, 1],
    [0, 1, 3],
    [0, 3, 2],
    [1, 2, 3],
  ];
  const geo = new THREE.BufferGeometry();
  const positions = [];
  const indices = [];
  let i = 0;
  for (const f of faces) {
    for (const vi of f) {
      const v = verts[vi];
      positions.push(v.x, v.y, v.z);
    }
    indices.push(i, i + 1, i + 2);
    i += 3;
  }
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function tensionColor(t) {
  // t in [-1, 1]: distension (cyan) ↔ tension (amber)
  const c = new THREE.Color();
  if (t >= 0) c.setRGB(0.83 + 0.1 * t, 0.55 + 0.15 * t, 0.28);
  else c.setRGB(0.35 + 0.1 * (1 + t), 0.65 + 0.1 * (1 + t), 0.78 + 0.05 * (1 + t));
  return c;
}

export function makeCellMaterial(opacity = 0.55) {
  // Basic: mucho más barato que Standard si aún se usa fuera del field fusionado
  return new THREE.MeshBasicMaterial({
    color: 0x7eb6c9,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}
