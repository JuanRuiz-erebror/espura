/**
 * Campo de tensión / subpresión Tierra–Luna en Cascada.
 *
 * Misma lectura didáctica que Macroescala · 2 cuerpos (`gravityFog.js`):
 *   mapa P / P_esp en el plano orbital, puente de subpresión entre ambos.
 * Cálculo HUD (Eq. 13–14): δ = Σ r_s / r_phys ; |g| = Σ G 𝒯 / r².
 * Hipótesis formalizada — no validación empírica.
 */
import * as THREE from "three";
import { C, G_NEWTON } from "./vendor/tuep-kernel/constants.js";
import { R_EARTH, D_EM, ORBIT_TILT } from "./cascadeTerrain.js?v=cascade-planck-wide2";

const Y = -R_EARTH;
const M_EARTH = 5.972e24;
const M_MOON = 7.347_673_09e22;
const COMPRESS_MOON = D_EM / 3.843_99e8;

/** Radio de Schwarzschild r_s = 2 G M / c² */
export function schwarzschildRadius(M) {
  return (2 * G_NEWTON * M) / (C * C);
}

/**
 * @typedef {{ id: string, M: number, x: number, y: number, z: number, compress: number, epsScene: number, rMinPhys: number, lod: string }} MassSource
 */

/** Catálogo Tierra + Luna (únicas fuentes del campo visual). */
export function buildMassCatalog() {
  /** @type {MassSource[]} */
  return [
    {
      id: "earth",
      M: M_EARTH,
      x: 0,
      y: Y,
      z: 0,
      compress: 1,
      epsScene: R_EARTH * 0.08,
      rMinPhys: R_EARTH,
      lod: "planet",
    },
    {
      id: "moon",
      M: M_MOON,
      x: D_EM,
      y: Y,
      z: 0,
      compress: COMPRESS_MOON,
      epsScene: R_EARTH * 0.12,
      rMinPhys: 1.737e6,
      lod: "planet",
    },
  ];
}

/**
 * δ y |g| en un punto del marco cascada.
 * @param {THREE.Vector3} p
 * @param {MassSource[]} sources
 */
export function sampleTensionField(p, sources) {
  let delta = 0;
  let g = 0;
  let dominant = sources[0]?.id ?? "—";
  let domG = 0;
  for (const s of sources) {
    const dx = p.x - s.x;
    const dy = p.y - s.y;
    const dz = p.z - s.z;
    const rScene = Math.sqrt(dx * dx + dy * dy + dz * dz + s.epsScene * s.epsScene);
    const compress = Math.max(s.compress, 1e-30);
    const rPhys = Math.max(rScene / compress, s.rMinPhys);
    const rs = schwarzschildRadius(s.M);
    delta += rs / rPhys;
    const gi = (G_NEWTON * s.M) / (rPhys * rPhys);
    g += gi;
    if (gi > domG) {
      domG = gi;
      dominant = s.id;
    }
  }
  const P0 = 1;
  const P_esp = P0 * Math.max(0, 1 - delta);
  return {
    delta,
    P_esp,
    P0,
    g,
    dominant,
    formula: "P_esp=P₀(1−Σ 2G𝒯/(r c²)); |g|=Σ G𝒯/r²",
  };
}

/** Solo Tierra–Luna (compat API). */
export function sourcesForView(catalog, V) {
  if (V < 1.5e6 || V > 2.2e8) return [];
  return catalog.filter((s) => s.lod === "planet");
}

/**
 * Hoja de campo Tierra–Luna (estilo gravityFog · 2 cuerpos).
 */
export function createCascadeTension() {
  const catalog = buildMassCatalog();
  const group = new THREE.Group();
  group.name = "cascadeTension";

  // Plano en el mismo marco orbital que la Luna (inclinación didáctica)
  const orbit = new THREE.Group();
  orbit.name = "tensionOrbit";
  orbit.position.set(0, Y, 0);
  orbit.rotation.x = ORBIT_TILT;
  group.add(orbit);

  const uniforms = {
    uTime: { value: 0 },
    uAlpha: { value: 0 },
    // coords locales del disco (centro = punto medio Tierra–Luna)
    uC1: { value: new THREE.Vector2(-D_EM * 0.5, 0) },
    uC2: { value: new THREE.Vector2(D_EM * 0.5, 0) },
    uMass: { value: 1.35 },
    uPush: { value: 1.15 },
    uExtent: { value: D_EM * 1.7 },
  };

  // Mismo lenguaje visual que Macroescala · 2 cuerpos
  const planeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: uniforms.uTime,
      uAlpha: uniforms.uAlpha,
      uC1: uniforms.uC1,
      uC2: uniforms.uC2,
      uMass: uniforms.uMass,
      uPush: uniforms.uPush,
      uExtent: uniforms.uExtent,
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
uniform float uAlpha;
uniform float uMass;
uniform float uPush;
uniform float uExtent;
uniform vec2 uC1;
uniform vec2 uC2;
varying vec2 vXy;

float under(vec2 p, vec2 c, float m) {
  float r = length(p - c) + 0.22;
  return m / r;
}

void main() {
  // coordenadas locales tipo gravityFog (SEP≈3)
  float s = 3.0 / max(length(uC2 - uC1), 1.0);
  vec2 p = vXy * s;
  vec2 c1 = uC1 * s;
  vec2 c2 = uC2 * s;

  float R = 4.8;
  float fade = 1.0 - smoothstep(R * 0.78, R, length(p - 0.5 * (c1 + c2)));
  if (fade < 0.02 || uAlpha < 0.01) discard;

  float u = under(p, c1, uMass) + under(p, c2, uMass * 0.88);

  vec2 mid = 0.5 * (c1 + c2);
  vec2 axis = normalize(c2 - c1 + 1e-5);
  float halfSep = 0.5 * length(c2 - c1);
  float along = dot(p - mid, axis);
  float radial = length(p - mid - axis * along);
  float bridge = exp(-pow(along / max(halfSep, 0.15), 2.0) * 0.95)
               * exp(-radial * radial * 3.4)
               * uMass * 0.7 * uPush;
  u += bridge;

  float pulse = 0.92 + 0.08 * sin(uTime * 1.5 + u * 1.8);
  u *= pulse;

  float dens = clamp(u * 0.34, 0.0, 1.25);

  vec3 pressC = vec3(0.55, 0.32, 0.16);
  vec3 midC   = vec3(0.22, 0.38, 0.48);
  vec3 underC = vec3(0.35, 0.88, 1.0);

  vec3 col = mix(pressC, midC, smoothstep(0.0, 0.4, dens));
  col = mix(col, underC, smoothstep(0.35, 1.05, dens));

  float rim = smoothstep(0.22, 0.28, dens) * (1.0 - smoothstep(0.28, 0.55, dens));
  col = mix(col, underC, rim * 0.35);

  float a = fade * (0.22 + 0.55 * dens) * uAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,
  });

  const extent = D_EM * 1.7;
  // disco XY → XZ (como gravityFog); orbit aporta ORBIT_TILT
  const plane = new THREE.Mesh(new THREE.CircleGeometry(extent * 0.5, 96), planeMat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.set(D_EM * 0.5, 0, 0);
  plane.renderOrder = 3;
  plane.frustumCulled = false;
  plane.name = "tensionField";
  orbit.add(plane);

  const probe = new THREE.Vector3();
  let lastSample = null;

  return {
    group,
    catalog,
    /**
     * @param {number} V L_view (m)
     * @param {number} t tiempo
     * @param {THREE.Vector3} F enfoque (marco cascada)
     */
    update(V, t, F) {
      // Solo escala Tierra–Luna (como la sim de 2 cuerpos)
      const a =
        THREE.MathUtils.smoothstep(V, 2.5e6, 8e6) *
        (1 - THREE.MathUtils.smoothstep(V, 9e7, 1.8e8));
      uniforms.uAlpha.value = a;
      uniforms.uTime.value = t;
      group.visible = a > 0.02;
      if (!group.visible) {
        lastSample = null;
        return lastSample;
      }

      const active = sourcesForView(catalog, V);
      probe.set(F.x, Y, F.z);
      // si el enfoque está cerca del sistema, muestrear entre Tierra y Luna
      if (Math.hypot(F.x, F.z) < D_EM * 2.5) {
        probe.set(D_EM * 0.35, Y, 0);
      }
      lastSample = sampleTensionField(probe, active.length ? active : catalog);
      lastSample.view_m = V;
      lastSample.nSources = active.length;
      lastSample.dominant = lastSample.dominant === "earth" ? "Tierra" : lastSample.dominant === "moon" ? "Luna" : lastSample.dominant;
      return lastSample;
    },
    getSample() {
      return lastSample;
    },
  };
}
