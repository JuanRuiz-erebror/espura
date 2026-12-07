/**
 * Export Visión Global → Blender (JSON de cámara + GLTF de proxies).
 * Espacio de vista = origen flotante Three.js: lookAt(0), cámara en dir·CAM_DIST.
 * Hipótesis formalizada / didáctico — no calibración empírica.
 */
import * as THREE from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import {
  log10ViewAlongDive,
  diveUFromLog10,
  dominantLod,
  SCALE_LODS,
} from "./kernelBridge.js?v=ladder-focus1";
import { CAM_DIST, CAM_FOV, HALF } from "./cascadeWorld.js";
import { R_EARTH, R_MOON, D_EM } from "./cascadeTerrain.js";
import { heroFilamentPath, solarDivePath } from "./cascadeCosmos.js";

function v3(v) {
  return [round(v.x), round(v.y), round(v.z)];
}

function round(n, p = 6) {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** p;
  return Math.round(n * f) / f;
}

function quatLook(dir, up) {
  const m = new THREE.Matrix4();
  const eye = dir.clone().normalize().multiplyScalar(CAM_DIST);
  m.lookAt(eye, new THREE.Vector3(0, 0, 0), up.clone().normalize());
  const q = new THREE.Quaternion().setFromRotationMatrix(m);
  return [round(q.x), round(q.y), round(q.z), round(q.w)];
}

/**
 * @param {ReturnType<import('./cascadeWorld.js').createCascadeWorld>} cw
 * @param {{ fps?: number, durationS?: number, aspect?: number }} [opts]
 */
export function buildCascadeBlenderPayload(cw, opts = {}) {
  const fps = opts.fps ?? 30;
  const durationS = opts.durationS ?? 40;
  const aspect = opts.aspect ?? 16 / 9;
  const n = Math.max(2, Math.round(durationS * fps) + 1);
  const aspectFit = aspect;

  /** @type {object[]} */
  const frames = [];
  const _d = new THREE.Vector3();
  const _u = new THREE.Vector3();

  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const t = u * durationS;
    const log10_m = log10ViewAlongDive(u);
    const o = cw.update(log10_m, t, aspectFit);
    _d.copy(o.dir).normalize();
    _u.copy(o.up).addScaledVector(_d, -o.up.dot(_d));
    if (_u.lengthSq() < 1e-8) _u.set(0, 1, 0).addScaledVector(_d, -_d.y);
    _u.normalize();
    const pos = _d.clone().multiplyScalar(CAM_DIST);
    const lod = dominantLod(log10_m);
    frames.push({
      i,
      t: round(t, 4),
      u: round(u, 6),
      log10_m: round(log10_m, 5),
      view_m: 10 ** log10_m,
      lod: lod.id,
      K: round(o.K, 8),
      F: v3(o.F),
      cam: {
        position: v3(pos),
        up: v3(_u),
        lookAt: [0, 0, 0],
        quaternion: quatLook(_d, _u),
        fov: CAM_FOV,
        near: 0.03,
        far: 2e5,
      },
    });
  }

  const anchors = (cw.anchors ?? []).map((a) => ({
    id: a.id,
    V: a.V,
    log10_m: a.log,
    u: diveUFromLog10(a.log),
    F: v3(a.F),
    dir: v3(a.dir),
    up: v3(a.up),
    mode: a.mode,
  }));

  const filament = heroFilamentPath();
  const solar = solarDivePath();

  return {
    meta: {
      project: "TUEP",
      formalismo: "TUEP",
      title: "Visión Global",
      status: "hipotético / didáctico",
      units: "view-space floating origin (Three.js); meters in F/K",
      cam_dist: CAM_DIST,
      cam_fov: CAM_FOV,
      half: HALF,
      fps,
      duration_s: durationS,
      frame_count: frames.length,
      cycle_note: "duration_s ≈ CYCLE autoplay Cascada",
      blender: {
        axis: "Y-up (igual que Three.js)",
        import: "simulations/cascade-blender/import_vision_global.py",
      },
      exported_at: new Date().toISOString(),
    },
    scale_lods: SCALE_LODS.map((l) => ({
      id: l.id,
      peakLog: l.peakLog,
      label_es: l.label_es,
      color: l.color,
      u: diveUFromLog10(l.peakLog),
    })),
    constants: {
      R_EARTH,
      R_MOON,
      D_EM,
      solar: {
        sun: v3(solar.sun),
        earth: v3(solar.earth),
        moon: v3(solar.moon),
      },
      filament: {
        home: v3(filament.home),
        far: v3(filament.far),
        mid: v3(filament.mid),
        dir: v3(filament.dir),
      },
    },
    anchors,
    frames,
  };
}

export function downloadJson(payload, filename = "tuep-vision-global-blender.json") {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
  return filename;
}

/**
 * Proxies simples (esferas Tierra/Luna + empties de anclas) en espacio de vista
 * del fotograma Tierra–Luna, para colocar assets en Blender.
 * @param {ReturnType<import('./cascadeWorld.js').createCascadeWorld>} cw
 * @param {object} payload
 */
export function buildProxyScene(cw, payload) {
  const root = new THREE.Group();
  root.name = "TuepVisionGlobalProxies";

  const em = payload.anchors.find((a) => a.id === "planet") ?? payload.anchors.find((a) => a.id === "moonbound");
  const logEm = em?.log10_m ?? Math.log10(1.4e7);
  const o = cw.update(logEm, 0, 16 / 9);
  const K = o.K;
  const F = o.F;

  const toView = (wx, wy, wz) => {
    const p = new THREE.Vector3(wx, wy, wz).sub(F).multiplyScalar(K);
    return p;
  };

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(R_EARTH * K, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x2f6b45, roughness: 0.85 })
  );
  earth.name = "Earth";
  earth.position.copy(toView(0, 0, 0));
  root.add(earth);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(R_MOON * K, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0x9a9aa0, roughness: 0.9 })
  );
  moon.name = "Moon";
  moon.position.copy(toView(D_EM, 0, 0));
  root.add(moon);

  for (const a of payload.anchors) {
    const e = new THREE.Object3D();
    e.name = `anchor_${a.id}`;
    e.position.set(0, 0, 0);
    e.userData = { log10_m: a.log10_m, V: a.V, u: a.u };
    root.add(e);
  }

  // path curve of camera positions (polyline)
  const pts = payload.frames.filter((_, i) => i % 3 === 0).map((f) => new THREE.Vector3(...f.cam.position));
  if (pts.length > 1) {
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, Math.min(256, pts.length * 2), 0.012, 5, false),
      new THREE.MeshBasicMaterial({ color: 0x5ec4e0, transparent: true, opacity: 0.55 })
    );
    tube.name = "CameraPathPreview";
    root.add(tube);
  }

  return root;
}

/**
 * @param {THREE.Object3D} root
 * @param {string} [filename]
 */
export function downloadGltf(root, filename = "tuep-vision-global-proxies.glb") {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      root,
      (result) => {
        const blob =
          result instanceof ArrayBuffer
            ? new Blob([result], { type: "model/gltf-binary" })
            : new Blob([JSON.stringify(result)], { type: "model/gltf+json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename.endsWith(".glb") ? filename : filename.replace(/\.gltf?$/, "") + ".glb";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2500);
        resolve(a.download);
      },
      (err) => reject(err),
      { binary: true, onlyVisible: false }
    );
  });
}

/**
 * Export completo: JSON (cámara) + GLB (proxies).
 * @param {ReturnType<import('./cascadeWorld.js').createCascadeWorld>} cw
 */
export async function exportCascadeForBlender(cw, opts = {}) {
  const payload = buildCascadeBlenderPayload(cw, opts);
  const jsonName = downloadJson(payload);
  const proxies = buildProxyScene(cw, payload);
  let glbName = null;
  try {
    glbName = await downloadGltf(proxies);
  } finally {
    proxies.traverse((o) => {
      o.geometry?.dispose?.();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => m.dispose?.());
      }
    });
  }
  return { payload, jsonName, glbName };
}
