/**
 * Niveles subatómicos del modelo continuo.
 * Átomo en Cascada = misma sim `atomField` (no bolitas).
 * Núcleo = nudo de ondas / tensión (estilo TUEP), no quarks RGB.
 * Didáctico / hipotético — no es imagen de laboratorio.
 */
import * as THREE from "three";
import { tensionColor } from "./engine.js";
import {
  FACES,
  createElasticDisphenoidField,
  injectWaveTrain,
  stepElasticDisphenoid,
} from "./kernelBridge.js?v=ladder-focus1";
import { rng } from "./cascadeTex.js?v=cascade-planck-wide2";

const EDGE_PAIRS = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
];

/**
 * Panal amplio para el cierre de Cascada: un solo zoom continuo hasta 2–3 disfenoides.
 * La malla InstancedMesh de 220k no se lee al acercar: hace falta este panal corto.
 */
export function buildPlanckFocusCluster() {
  const root = new THREE.Group();
  root.name = "planckFocus";
  root.visible = false;

  // Solo panal «amplio»: un único cluster que se acerca hasta 2–3 disfenoides.
  const layers = 6;
  const baseScale = 0.38;
  const field = createElasticDisphenoidField({ layers });
  injectWaveTrain(field, { amp: 1.15, width: 2.4, cycles: 2.2 });
  const nFaces = field.n * 4;
  const pos = new Float32Array(nFaces * 9);
  const col = new Float32Array(nFaces * 9);
  const alpha = new Float32Array(nFaces * 3);
  const faceCell = new Uint16Array(nFaces);
  let pi = 0;
  let ai = 0;
  let fi = 0;
  for (let ci = 0; ci < field.n; ci++) {
    const vs = field.cells[ci].verts;
    for (let f = 0; f < 4; f++) {
      const [a, b, c] = FACES[f];
      faceCell[fi++] = ci;
      for (const vi of [a, b, c]) {
        pos[pi] = vs[vi].x * baseScale;
        pos[pi + 1] = vs[vi].y * baseScale;
        pos[pi + 2] = vs[vi].z * baseScale;
        col[pi] = 0.45;
        col[pi + 1] = 0.55;
        col[pi + 2] = 0.62;
        pi += 3;
        alpha[ai++] = 0.22;
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("aAlpha", new THREE.BufferAttribute(alpha, 1));
  const faceMesh = new THREE.Mesh(
    geo,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uOp: { value: 1 } },
      vertexShader: /* glsl */ `
attribute float aAlpha; attribute vec3 aColor;
varying vec3 vColor; varying float vAlpha;
void main(){
  vColor = aColor; vAlpha = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,
      fragmentShader: /* glsl */ `
uniform float uOp;
varying vec3 vColor; varying float vAlpha;
void main(){
  float a = vAlpha * uOp;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
}`,
    })
  );

  const edgePts = [];
  for (let ci = 0; ci < field.n; ci++) {
    const vs = field.cells[ci].verts;
    for (const [a, b] of EDGE_PAIRS) {
      edgePts.push(
        vs[a].x * baseScale,
        vs[a].y * baseScale,
        vs[a].z * baseScale,
        vs[b].x * baseScale,
        vs[b].y * baseScale,
        vs[b].z * baseScale
      );
    }
  }
  const eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePts, 3));
  const edgeLines = new THREE.LineSegments(
    eGeo,
    new THREE.LineBasicMaterial({
      color: 0xb8d0e0,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
  );

  const g = new THREE.Group();
  g.add(faceMesh);
  g.add(edgeLines);
  root.add(g);

  const _c = new THREE.Color();
  let stepAcc = 0;

  function paint(gain) {
    let peak = 1e-6;
    for (let i = 0; i < field.n; i++) peak = Math.max(peak, Math.abs(field.psi[i]));
    const inv = 1 / peak;
    for (let fii = 0; fii < faceCell.length; fii++) {
      const t = Math.max(-1, Math.min(1, field.psi[faceCell[fii]] * inv));
      _c.copy(tensionColor(t));
      const o = fii * 9;
      const a = 0.14 + 0.58 * Math.min(1, Math.abs(t)) * gain;
      for (let k = 0; k < 3; k++) {
        col[o + k * 3] = _c.r;
        col[o + k * 3 + 1] = _c.g;
        col[o + k * 3 + 2] = _c.b;
        alpha[fii * 3 + k] = a;
      }
    }
    faceMesh.geometry.attributes.aColor.needsUpdate = true;
    faceMesh.geometry.attributes.aAlpha.needsUpdate = true;
  }

  /**
   * Zoom continuo solo en panal amplio.
   * @param {number} approach  0 = vista amplia del panal · 1 = 2–3 disfenoides a cuadro
   * @param {number} dt
   */
  function setFocusZoom(approach, dt = 0.016) {
    const u = Math.min(1, Math.max(0, approach));
    root.visible = true;
    g.visible = true;
    // escala: overview → acercamiento fuerte (2–3 celdas llenan el FOV)
    const sc = 0.72 + Math.pow(u, 1.15) * 6.4;
    g.scale.setScalar(sc);
    const op = 0.55 + 0.45 * Math.min(1, u * 1.4 + 0.25);
    faceMesh.material.uniforms.uOp.value = op;
    edgeLines.material.opacity = 0.4 + 0.55 * op;
    stepAcc += dt;
    if (stepAcc > 0.045) {
      stepElasticDisphenoid(field);
      stepAcc = 0;
      paint(0.65 + 0.45 * u);
    }
  }

  /** Compat antigua uWide/uMid/uClose → approach 0..1 */
  function setFocus(uWide, uMid, uClose, dt = 0.016) {
    const a = Math.max(
      Math.min(1, Math.max(0, uWide)) * 0.15,
      Math.min(1, Math.max(0, uMid)) * 0.55,
      Math.min(1, Math.max(0, uClose))
    );
    if (a <= 0.02) {
      hide();
      return;
    }
    setFocusZoom(a, dt);
  }

  function hide() {
    root.visible = false;
    g.visible = false;
    stepAcc = 0;
  }

  paint(1);
  root.userData.setFocus = setFocus;
  root.userData.setFocusZoom = setFocusZoom;
  root.userData.hide = hide;
  return root;
}

export function buildSubatomicBridge() {
  const g = new THREE.Group();
  g.name = "subatomicBridge";
  g.visible = false;
  const rand = rng(441);

  // Fondo suave (z local negativo = más lejos); al inicio deja entrever el átomo
  const washMat = new THREE.MeshBasicMaterial({
    color: 0x071525,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    depthTest: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const wash = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), washMat);
  wash.position.z = -0.35;
  wash.renderOrder = 900;
  wash.frustumCulled = false;
  g.add(wash);

  const warpMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
    uniforms: {
      uA: { value: 0 },
      uTime: { value: 0 },
      uSpeed: { value: 1 },
      uStretch: { value: 0 },
    },
    vertexShader: /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,
    fragmentShader: /* glsl */ `
uniform float uA; uniform float uTime; uniform float uSpeed; uniform float uStretch;
varying vec2 vUv;
float hash(float n){ return fract(sin(n)*43758.5453); }
void main(){
  vec2 p = vUv;
  float r = length(p);
  float ang = atan(p.y, p.x);
  if (r > 1.42) discard;
  float rays = 0.0;
  for (int i = 0; i < 72; i++) {
    float fi = float(i);
    float a0 = hash(fi*1.71) * 6.2831853;
    float w = 0.0045 + 0.010 * hash(fi*4.2);
    float dAng = abs(mod(ang - a0 + 3.14159265, 6.2831853) - 3.14159265);
    float spoke = smoothstep(w*(1.0+uStretch*2.2), 0.0, dAng);
    float phase = hash(fi*9.1);
    float rush = fract(r*(1.45+uStretch*4.2) - uTime*uSpeed*(2.4+phase*4.2) - phase);
    float bead = pow(max(0.0, 1.0 - abs(rush*2.0-1.0)), 2.4 + uStretch*10.0);
    rays += spoke * bead * smoothstep(0.02, 0.1, r);
  }
  float veil = pow(max(0.0, sin(ang*52.0 + uTime*uSpeed*2.0)), 14.0) * (0.35+0.85*uStretch);
  float core = exp(-r*r*7.5)*(0.55+1.1*uStretch);
  float inten = rays*(2.6+uStretch*3.2) + veil + core;
  vec3 c = mix(vec3(0.5,0.85,1.0), vec3(1.0,0.97,0.9), clamp(inten*0.32,0.0,1.0));
  float a = clamp(inten,0.0,4.5)*0.95*uA;
  if (a < 0.02) discard;
  gl_FragColor = vec4(c, a);
}`,
  });
  const warp = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), warpMat);
  warp.position.z = -0.05;
  warp.renderOrder = 910;
  warp.frustumCulled = false;
  g.add(warp);

  // Rayos finos (estilo Halcón, no barras gordas)
  const N = 160;
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  /** @type {{ mesh: THREE.Mesh, ang: number, r: number, spd: number, fat: number }[]} */
  const rays = [];
  for (let i = 0; i < N; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: i % 5 === 0 ? 0xfff4d0 : i % 5 === 1 ? 0xffffff : 0xa8e4ff,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(boxGeo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 920;
    g.add(mesh);
    rays.push({
      mesh,
      ang: rand() * Math.PI * 2,
      r: rand() * 1.15,
      spd: 0.65 + rand() * 2.1,
      fat: 0.35 + rand() * 0.55,
    });
  }

  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 14, 10),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
  );
  core.renderOrder = 930;
  g.add(core);

  let lastT = null;

  function ensureOnCamera(camera) {
    if (!camera || !camera.isCamera) return false;
    if (g.parent !== camera) {
      if (g.parent) g.parent.remove(g);
      camera.add(g);
    }
    g.position.set(0, 0, -1.15);
    g.rotation.set(0, 0, 0);
    g.scale.setScalar(1);
    return true;
  }

  /**
   * @param {number} alpha
   * @param {number} t
   * @param {number} [progress]
   * @param {import('three').Camera} [camera]
   */
  g.userData.setBridge = (alpha, t, progress = 0, camera = null) => {
    const ok = ensureOnCamera(camera);
    const a = Math.min(1, Math.max(0, alpha));
    const pr = Math.min(1, Math.max(0, progress));
    g.visible = ok && a > 0.01;
    if (!g.visible) return;

    const stretch = Math.max(0.12, 0.1 + pr * pr * 1.15);
    const speed = 1.6 + pr * 7.0;
    // wash crece con el salto (al inicio más transparente sobre el átomo)
    washMat.opacity = (0.25 + 0.65 * pr) * a;
    warpMat.uniforms.uA.value = Math.max(0.55, a * (0.55 + 0.55 * pr));
    warpMat.uniforms.uTime.value = t;
    warpMat.uniforms.uSpeed.value = speed;
    warpMat.uniforms.uStretch.value = stretch;
    core.material.opacity = (0.35 + 0.55 * pr) * a;
    core.scale.setScalar(0.7 + stretch * 1.8);

    const dt = lastT == null ? 1 / 30 : Math.min(0.08, Math.max(0, t - lastT));
    lastT = t;
    const Rmax = 1.35;
    for (let i = 0; i < N; i++) {
      const s = rays[i];
      s.r += s.spd * speed * dt * (0.4 + stretch * 1.15);
      if (s.r > Rmax) {
        s.r = 0.015 + rand() * 0.1;
        s.ang = rand() * Math.PI * 2;
        s.spd = 0.65 + rand() * 2.2;
        s.fat = 0.35 + rand() * 0.55;
      }
      const len = 0.05 * (1 + stretch * 16);
      const ca = Math.cos(s.ang);
      const sa = Math.sin(s.ang);
      const r0 = s.r;
      const r1 = Math.min(Rmax, s.r + len);
      const mid = (r0 + r1) * 0.5;
      const L = Math.max(0.035, r1 - r0);
      const thick = (0.0032 + stretch * 0.0075) * s.fat;
      const m = s.mesh;
      m.position.set(ca * mid, sa * mid, 0.02);
      m.rotation.set(0, 0, s.ang);
      m.scale.set(L, thick, thick * 0.35);
      m.material.opacity = 0.75 + 0.25 * a;
      m.visible = true;
    }
  };

  g.userData.hide = () => {
    g.visible = false;
    lastT = null;
  };

  return g;
}

export function buildAtomLod() {
  const g = new THREE.Group();
  g.name = "cascade_atom_host";
  g.userData.usesAtomField = true;
  g.userData.tick = () => {};
  return g;
}

/**
 * Núcleo: tren de ondas enrollado + pozo de tensión (mismo lenguaje que átomo).
 * Sin esferas RGB de quarks — eso confundía con «bolitas».
 */
export function buildNucleusLod() {
  const g = new THREE.Group();
  const timeU = { value: 0 };

  const wellMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uGain: { value: 0.55 } },
    vertexShader: /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,
    fragmentShader: /* glsl */ `
uniform float uGain;
varying vec3 vPos;
void main() {
  float r = length(vPos);
  float dens = exp(-r * r * 5.5);
  float a = dens * 0.28 * uGain * smoothstep(1.2, 0.05, r);
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.28, 0.72, 0.92, a);
}`,
  });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1.35, 36, 28), wellMat));

  const waveVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
  const waveFrag = /* glsl */ `
uniform float uTime;
uniform float uOmega;
uniform float uPhase;
uniform vec3 uPlus;
uniform vec3 uMinus;
uniform float uBase;
varying vec2 vUv;
void main() {
  float pol = sin(vUv.x * 7.5 * 6.2831853 - uOmega * uTime + uPhase);
  float crest = smoothstep(0.02, 0.55, abs(pol));
  vec3 col = mix(uMinus, uPlus, pol * 0.5 + 0.5);
  float a = uBase * (0.25 + 0.75 * crest);
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
}`;

  function coilCurve(turns, R0, pitch, phase, segs = 280) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = t * turns * Math.PI * 2 + phase;
      const r = R0 * (0.35 + 0.65 * (1 - t));
      pts.push(
        new THREE.Vector3(
          Math.cos(a) * r,
          (t - 0.5) * pitch,
          Math.sin(a) * r
        )
      );
    }
    return new THREE.CatmullRomCurve3(pts, false);
  }

  const coils = [];
  for (let i = 0; i < 3; i++) {
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: timeU,
        uOmega: { value: 11 + i * 1.4 },
        uPhase: { value: i * 2.1 },
        uPlus: { value: new THREE.Color(0xffe0a0) },
        uMinus: { value: new THREE.Color(0xe06840) },
        uBase: { value: 0.9 },
      },
      vertexShader: waveVert,
      fragmentShader: waveFrag,
    });
    const mesh = new THREE.Mesh(
      new THREE.TubeGeometry(coilCurve(5.5 - i * 0.6, 0.95 - i * 0.12, 1.6, i * 1.7), 320, 0.028, 7, false),
      mat
    );
    mesh.rotation.y = i * 2.05;
    mesh.rotation.z = i * 0.4;
    g.add(mesh);
    coils.push(mesh);
  }

  // núcleo denso (no «partícula puntual» con color RGB)
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 20, 16),
      new THREE.MeshBasicMaterial({
        color: 0x4ad0f0,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    )
  );

  g.userData.tick = (t) => {
    timeU.value = t;
    g.rotation.y = t * 0.08;
    coils.forEach((m, i) => {
      m.rotation.x = 0.15 * Math.sin(t * 0.4 + i);
    });
  };
  return g;
}

/**
 * «Polvo de escala»: puntos con radio log-uniforme respecto al enfoque profundo.
 * Da paralaje al cruzar el vacío entre fm y ℓ_P (sin estructura resuelta; no es física).
 */
export function buildScaleDust(count = 5200) {
  const rand = rng(777);
  const dir = new Float32Array(count * 3);
  const rad = new Float32Array(count);
  const seed = new Float32Array(count);
  const d = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    do {
      d.set(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1);
    } while (d.lengthSq() > 1 || d.lengthSq() < 1e-4);
    d.normalize();
    dir.set([d.x, d.y, d.z], i * 3);
    rad[i] = Math.pow(10, -36 + rand() * 27); // 1e-36 … 1e-9 m
    seed[i] = rand() * 100;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(dir, 3));
  geo.setAttribute("aR", new THREE.BufferAttribute(rad, 1));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uK: { value: 1 }, uAlpha: { value: 0 }, uTime: { value: 0 } },
    vertexShader: /* glsl */ `
attribute float aR;
attribute float aSeed;
uniform float uK;
uniform float uTime;
varying float vA;
void main() {
  float rs = aR * uK;
  vec3 p = position * rs;
  vA = smoothstep(0.02, 0.3, rs) * (1.0 - smoothstep(25.0, 90.0, rs)) * (0.55 + 0.45 * sin(uTime * 1.4 + aSeed));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = 2.2;
  gl_Position = projectionMatrix * mv;
}`,
    fragmentShader: /* glsl */ `
uniform float uAlpha;
varying float vA;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.0, length(d));
  gl_FragColor = vec4(0.6, 0.85, 1.0, a * vA * uAlpha);
}`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const g = new THREE.Group();
  g.add(pts);
  g.userData.setScale = (K, alpha, t) => {
    mat.uniforms.uK.value = K;
    mat.uniforms.uAlpha.value = alpha;
    mat.uniforms.uTime.value = t;
  };
  return g;
}
