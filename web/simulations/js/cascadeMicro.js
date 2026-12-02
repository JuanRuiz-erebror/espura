/**
 * Niveles subatómicos del modelo continuo.
 * Átomo en Cascada = misma sim `atomField` (no bolitas).
 * Núcleo = nudo de ondas / tensión (estilo TUEP), no quarks RGB.
 * Didáctico / hipotético — no es imagen de laboratorio.
 */
import * as THREE from "three";
import { rng } from "./cascadeTex.js";

/**
 * Host vacío: el visual real lo aporta `atomField.attachTo(frame)`.
 * Se mantiene por compatibilidad de estructura LOD.
 */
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
