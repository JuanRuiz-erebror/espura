/**
 * Planeta continuo: una sola malla polar (clipmap) desde 0.35 m hasta el globo entero.
 * La misma superficie sirve de globo, de horizonte y de suelo del bosque.
 * Espacio tenso entre Tierra y Luna = hoja de campo P (didáctica; distancia comprimida).
 * Hipótesis formalizada — no validación empírica.
 */
import * as THREE from "three";
import { loadCascadeTexture, getCachedTexture } from "./cascadeAssets.js?v=cascade-planck-wide2";
import { makeMoonTexture } from "./cascadeTex.js?v=cascade-planck-wide2";

export const R_EARTH = 6.4e6;
export const R_MOON = 2.0e6;
/** Distancia Tierra–Luna comprimida (real ≈ 3.84e8 m) para que ambas quepan en vista */
export const D_EM = 3.4e7;
/** Inclinación del plano orbital respecto al horizonte del punto protagonista (rad) */
export const ORBIT_TILT = (-30 * Math.PI) / 180;
/** Cuenca Amazónica (selva verde Blue Marble; evita costa/océano). */
export const LAT0 = (-4.8 * Math.PI) / 180;
export const LON0 = (-64.5 * Math.PI) / 180;
export const SUN_DIR = new THREE.Vector3(0.28, 0.58, 0.76).normalize();

/**
 * Dirección en la esfera Three.js (Y = norte) para (lat, lon) geográficos.
 * Coincide con el UV de SphereGeometry + textura equirectangular flipY.
 */
export function geoToThreeDir(lat, lon) {
  const phi = lon + Math.PI;
  const theta = Math.PI * 0.5 - lat;
  return new THREE.Vector3(
    -Math.cos(phi) * Math.sin(theta),
    Math.cos(theta),
    Math.sin(phi) * Math.sin(theta)
  ).normalize();
}

function buildPolarSphere({ R, rings = 300, segs = 256, s0 = 0.35 }) {
  const sMax = Math.PI * R * 0.9995;
  const q = Math.pow(sMax / s0, 1 / (rings - 1));
  const nv = 1 + rings * (segs + 1);
  const pos = new Float32Array(nv * 3);
  const nor = new Float32Array(nv * 3);
  const aS = new Float32Array(nv);
  const aDir = new Float32Array(nv * 2);
  // centro
  pos.set([0, 0, 0], 0);
  nor.set([0, 1, 0], 0);
  aS[0] = 0;
  aDir.set([0, 1], 0);
  let vi = 1;
  for (let i = 0; i < rings; i++) {
    const s = s0 * Math.pow(q, i);
    const sig = s / R;
    const sn = Math.sin(sig);
    const cs = Math.cos(sig);
    const drop = -2 * R * Math.sin(sig / 2) ** 2;
    for (let j = 0; j <= segs; j++) {
      const phi = (j / segs) * Math.PI * 2;
      const sp = Math.sin(phi);
      const cp = Math.cos(phi);
      pos[vi * 3] = R * sn * sp;
      pos[vi * 3 + 1] = drop;
      pos[vi * 3 + 2] = -R * sn * cp;
      nor[vi * 3] = sn * sp;
      nor[vi * 3 + 1] = cs;
      nor[vi * 3 + 2] = -sn * cp;
      aS[vi] = s;
      aDir[vi * 2] = sp;
      aDir[vi * 2 + 1] = cp;
      vi++;
    }
  }
  const idx = [];
  const ring0 = 1;
  for (let j = 0; j < segs; j++) idx.push(0, ring0 + j + 1, ring0 + j);
  for (let i = 0; i < rings - 1; i++) {
    const a = 1 + i * (segs + 1);
    const b = 1 + (i + 1) * (segs + 1);
    for (let j = 0; j < segs; j++) {
      idx.push(a + j, b + j, a + j + 1);
      idx.push(a + j + 1, b + j, b + j + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  geo.setAttribute("aS", new THREE.BufferAttribute(aS, 1));
  geo.setAttribute("aDir", new THREE.BufferAttribute(aDir, 2));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -R, 0), R * 1.01);
  return geo;
}

const EARTH_VERT = /* glsl */ `
attribute float aS;
attribute vec2 aDir;
varying float vS;
varying vec2 vDir;
varying vec3 vPosM;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vS = aS;
  vDir = aDir;
  vPosM = position;
  vN = normal;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

const EARTH_FRAG = /* glsl */ `
uniform sampler2D uEarth;
uniform vec3 uSun;
uniform float uLat0;
uniform float uLon0;
uniform float uR;
uniform float uView;
uniform float uK;
uniform float uHasTex;
varying float vS;
varying vec2 vDir;
varying vec3 vPosM;
varying vec3 vN;
varying vec3 vWorld;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 hash22(vec2 p) {
  float n = hash21(p);
  return vec2(n, hash21(p + n + 17.0));
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return s;
}
vec3 worley(vec2 p) {
  vec2 ip = floor(p);
  vec2 fp = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  float id = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(ip + g);
      vec2 d = g + o - fp;
      float dd = dot(d, d);
      if (dd < f1) { f2 = f1; f1 = dd; id = hash21(ip + g); }
      else if (dd < f2) { f2 = dd; }
    }
  }
  return vec3(sqrt(f1), sqrt(f2), id);
}

void main() {
  vec3 N = normalize(vN);
  float sig = vS / uR;
  float cs = cos(sig);
  float sn = sin(sig);
  float sinLat = sin(uLat0) * cs + cos(uLat0) * sn * vDir.y;
  float lat = asin(clamp(sinLat, -1.0, 1.0));
  float dlon = atan(vDir.x * sn * cos(uLat0), cs - sin(uLat0) * sinLat);
  float lon = uLon0 + dlon;
  // equirectangular: u=0 → 180°O, u=0.5 → 0°, v=0 → S, v=1 → N (con flipY=false)
  vec2 uv = vec2(fract(lon / 6.2831853 + 0.5), clamp(lat / 3.14159265 + 0.5, 0.0, 1.0));
  vec3 tex = uHasTex > 0.5 ? texture2D(uEarth, uv).rgb : vec3(0.16, 0.38, 0.16);

  float mpp = length(fwidth(vPosM));
  vec2 p = vPosM.xz;
  float rad = length(p);
  // Amazonia: cerca del dosel el fondo es siempre verde de selva (coincide con bosque 3D)
  float greenness = tex.g - max(tex.r, tex.b) * 0.5;
  float jungleTex = smoothstep(-0.04, 0.14, greenness);
  float ocean = smoothstep(0.0, 0.12, tex.b - tex.g) * (1.0 - jungleTex * 0.95);
  float ice = smoothstep(0.78, 0.92, min(tex.r, min(tex.g, tex.b)));
  float land = max((1.0 - ocean) * (1.0 - ice), 1.0 - smoothstep(40.0, 400.0, uView));
  float nearForest = 1.0 - smoothstep(60.0, 1.1e3, uView);
  float nearGround = 1.0 - smoothstep(90.0, 2.4e3, uView);
  float approachCanopy = 1.0 - smoothstep(4.0e2, 6.0e3, uView);
  float irreg = 0.55 + 0.45 * fbm(p / 420.0 + 2.7);
  float canopyBoost = nearGround * irreg;
  vec3 jungle = vec3(0.08, 0.32, 0.07);
  vec3 amazonMap = mix(tex * vec3(0.65, 1.2, 0.6), jungle, 0.55);
  // forzar verde Amazonia ya en el descenso (empatar con bosque 3D / cielo de selva)
  tex = mix(tex, amazonMap, max(jungleTex * 0.55, max(nearForest * 0.94, approachCanopy * 0.72)));
  tex = mix(tex, jungle, max(nearForest * canopyBoost * 0.5, approachCanopy * 0.28));
  vec3 col = tex;

  if (land > 0.01 && mpp < 4500.0 && uView < 8.0e3) {
    float wBig = smoothstep(2.0, 8.0, 4500.0 / mpp);
    float wCan = smoothstep(2.0, 7.0, 12.0 / mpp);
    float wLit = smoothstep(2.0, 7.0, 0.55 / mpp);
    float wFin = smoothstep(2.0, 7.0, 0.05 / mpp);

    float pat = 0.7 * fbm(p / 140.0) + 0.3 * fbm(p / 16.0);
    float relief = fbm(p / 2200.0);
    vec3 base = tex * (0.55 + 1.05 * pat) * (0.82 + 0.35 * relief);
    base = mix(base, jungle * (0.75 + 0.5 * pat), canopyBoost * 0.25);

    vec3 wv = worley(p / 8.5);
    float dome = 1.0 - smoothstep(0.0, 0.72, wv.x);
    float gap = smoothstep(0.04, 0.30, wv.y - wv.x);
    float leaf = fbm(p / 0.7);
    vec3 crown = base * mix(0.38, 1.4, dome);
    crown *= mix(0.48, 1.0, gap);
    crown *= (0.7 + 0.58 * leaf) * (0.84 + 0.3 * wv.z);
    crown += vec3(0.015, 0.04, 0.0) * dome;
    vec3 canopy = mix(base, crown, wCan * jungleTex);

    // suelo: tierra + hojarasca + musgo (sin azul)
    vec3 soilA = vec3(0.10, 0.07, 0.035);
    vec3 soilB = vec3(0.22, 0.15, 0.06);
    vec3 soil = mix(soilA, soilB, fbm(p / 0.4));
    float moss = fbm(p / 1.8);
    soil = mix(soil, vec3(0.08, 0.22, 0.07), moss * 0.55);
    float litter = fbm(p / 0.22 + 3.1);
    soil = mix(soil, vec3(0.28, 0.18, 0.06), litter * 0.35);
    soil *= mix(1.0, 0.62 + 0.75 * vnoise(p / 0.04), wFin);
    soil = mix(canopy * 0.42, soil, wLit);

    float edge = 1.0 - smoothstep(90.0, 260.0, rad * (0.7 + 0.5 * fbm(p / 90.0)));
    float under = edge * jungleTex * smoothstep(2500.0, 60.0, uView);
    float groundLock = (1.0 - smoothstep(25.0, 400.0, uView)) * jungleTex * nearGround;
    vec3 detail = mix(canopy, soil, clamp(under + groundLock, 0.0, 1.0));
    col = mix(tex, detail, land * max(wBig * jungleTex, groundLock));
  }

  float diff = max(dot(N, uSun), 0.0);
  vec3 lit = col * (0.42 + 0.92 * diff);

  vec3 Vv = normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - max(dot(N, Vv), 0.0), 3.0);
  // halo azul solo en órbita; cerca del dosel no «contamina» el verde
  float atmK = smoothstep(8.0e4, 8.0e5, uView) * smoothstep(3.0e5, 3.0e6, uView);
  lit += vec3(0.22, 0.48, 0.95) * rim * atmK * (0.2 + 0.9 * diff);

  float dist = length(cameraPosition - vWorld) / max(uK, 1e-30);
  // neblina verde-cálida en el descenso al dosel (mismo tono que cielo de selva)
  float haze = smoothstep(900.0, 5.5e4, dist) * smoothstep(350.0, 5.0e3, uView) * (1.0 - smoothstep(5.0e4, 4.0e5, uView));
  haze *= 1.0 - smoothstep(70.0, 420.0, uView) * 0.88;
  vec3 hazeCol = mix(vec3(0.40, 0.56, 0.36), vec3(0.50, 0.64, 0.72), smoothstep(2.5e3, 2.5e4, uView));
  lit = mix(lit, hazeCol * (0.4 + 0.6 * max(uSun.y, 0.2)), haze * 0.62);

  gl_FragColor = vec4(lit, 1.0);
}
`;

const SHEET_FRAG = /* glsl */ `
uniform float uAlpha;
uniform float uTime;
uniform float uDEM;
varying vec2 vXZ;

float gridLine(vec2 g, float w) {
  vec2 d = abs(fract(g - 0.5) - 0.5) / fwidth(g);
  return 1.0 - clamp(min(d.x, d.y) / w, 0.0, 1.0);
}
void main() {
  vec2 cE = vec2(0.0);
  vec2 cM = vec2(uDEM, 0.0);
  float rE = length(vXZ - cE);
  float rM = length(vXZ - cM);
  float eps = 2.4e6;
  float T = (1.0 / sqrt(rE * rE + eps * eps) + 0.30 / sqrt(rM * rM + eps * eps)) * eps;
  vec2 pw = vXZ;
  pw -= 0.62 * (vXZ - cE) * exp(-pow(rE / 1.0e7, 2.0));
  pw -= 0.50 * (vXZ - cM) * exp(-pow(rM / 0.63e7, 2.0));
  float gl = gridLine(pw / 3.0e6, 1.1);
  float iso = 1.0 - abs(fract(log(T + 0.02) * 3.2) - 0.5) * 2.0;
  iso = smoothstep(0.82, 1.0, iso) * 0.5;
  vec3 cyan = vec3(0.28, 0.72, 0.9);
  vec3 amber = vec3(0.96, 0.62, 0.22);
  vec3 col = mix(cyan, amber, smoothstep(0.12, 0.9, T));
  float edge = 1.0 - smoothstep(2.2e7, 4.2e7, length(vXZ - vec2(0.5 * uDEM, 0.0)));
  float shimmer = 0.9 + 0.1 * sin(uTime * 0.7 + log(rE + 1e6) * 3.0);
  float a = (gl * 0.55 + iso + T * 0.16) * edge * uAlpha * shimmer;
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
}
`;

export function createPlanetSystem() {
  const group = new THREE.Group();

  // ── Tierra: malla polar única
  const earthGeo = buildPolarSphere({ R: R_EARTH });
  const earthMat = new THREE.ShaderMaterial({
    uniforms: {
      uEarth: { value: null },
      uSun: { value: SUN_DIR.clone() },
      uLat0: { value: LAT0 },
      uLon0: { value: LON0 },
      uR: { value: R_EARTH },
      uView: { value: 2.6e7 },
      uK: { value: 1 },
      uHasTex: { value: 0 },
    },
    vertexShader: EARTH_VERT,
    fragmentShader: EARTH_FRAG,
    side: THREE.FrontSide,
    transparent: false,
    depthWrite: true,
    depthTest: true,
  });
  const earth = new THREE.Mesh(earthGeo, earthMat);
  earth.frustumCulled = false;
  earth.name = "earthSurface";
  earth.renderOrder = 1;

  // Globo opaco Blue Marble (continentes). Orientado: (LAT0,LON0) → +Y = punto de buceo.
  // MeshBasic: iluminado propio → continentes legibles sin depender de luces de escena.
  const globeMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: false,
    opacity: 1,
    depthWrite: true,
    toneMapped: false,
  });
  const earthGlobe = new THREE.Mesh(new THREE.SphereGeometry(R_EARTH, 160, 112), globeMat);
  earthGlobe.position.set(0, -R_EARTH, 0);
  earthGlobe.name = "earthGlobe";
  earthGlobe.renderOrder = 0;
  {
    // +Y = Amazonia en el UV del SphereGeometry (antes el geoDir no coincidía → océano)
    const geoDir = geoToThreeDir(LAT0, LON0);
    earthGlobe.quaternion.setFromUnitVectors(geoDir, new THREE.Vector3(0, 1, 0));
  }

  const setEarthTex = (tex) => {
    // Shader polar: flipY=false (v=1 = N)
    const polarTex = tex.clone();
    polarTex.flipY = false;
    polarTex.wrapS = THREE.RepeatWrapping;
    polarTex.wrapT = THREE.ClampToEdgeWrapping;
    polarTex.colorSpace = THREE.SRGBColorSpace;
    polarTex.needsUpdate = true;
    earthMat.uniforms.uEarth.value = polarTex;
    earthMat.uniforms.uHasTex.value = 1;
    // Globo Three.js: flipY=true (default UV esfera)
    const globeTex = tex.clone();
    globeTex.flipY = true;
    globeTex.colorSpace = THREE.SRGBColorSpace;
    globeTex.needsUpdate = true;
    globeMat.map = globeTex;
    globeMat.needsUpdate = true;
  };
  const cached = getCachedTexture("earth");
  if (cached) setEarthTex(cached);
  else loadCascadeTexture("earth").then(setEarthTex).catch(() => {});

  // ── Atmósfera (halo)
  const atmMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uAlpha: { value: 1 } },
    vertexShader: /* glsl */ `
varying vec3 vN; varying vec3 vV;
void main(){
  vec4 w = modelMatrix * vec4(position,1.0);
  vN = normalize(mat3(modelMatrix)*normal);
  vV = normalize(cameraPosition - w.xyz);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: /* glsl */ `
uniform float uAlpha; varying vec3 vN; varying vec3 vV;
void main(){
  float f = pow(1.0 - max(dot(-normalize(vN), normalize(vV)), 0.0), 2.6);
  gl_FragColor = vec4(vec3(0.25,0.55,1.0) * f * 0.9, f * 0.5 * uAlpha);
}`,
  });
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(R_EARTH * 1.035, 96, 64), atmMat);
  atmo.position.set(0, -R_EARTH, 0);
  atmo.name = "earthAtmo";

  // ── Luna
  const moonMat = new THREE.MeshStandardMaterial({
    map: makeMoonTexture(),
    roughness: 0.96,
    metalness: 0,
  });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(R_MOON, 96, 64), moonMat);
  moon.name = "moon";

  // ── Hoja de campo: espacio tensado entre ambos
  const sheetMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uAlpha: { value: 1 }, uTime: { value: 0 }, uDEM: { value: D_EM } },
    vertexShader: /* glsl */ `
varying vec2 vXZ;
void main(){ vXZ = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: SHEET_FRAG,
  });
  const sheetGeo = new THREE.PlaneGeometry(1.1e8, 1.1e8, 1, 1);
  sheetGeo.rotateX(-Math.PI / 2);
  sheetGeo.translate(D_EM * 0.5, 0, 0);
  const sheet = new THREE.Mesh(sheetGeo, sheetMat);
  sheet.name = "tensionSheet";
  sheet.frustumCulled = false;
  sheet.renderOrder = 2;
  // plano orbital: pasa por el centro de la Tierra (y = −R en coordenadas del punto protagonista)
  // El plano orbital se inclina respecto al suelo del punto protagonista para que, desde la
  // vista lateral, la Tierra muestre Sudamérica de frente y la hoja de campo quede casi de canto.
  const orbit = new THREE.Group();
  orbit.name = "orbitPlane";
  orbit.position.set(0, -R_EARTH, 0);
  orbit.rotation.x = ORBIT_TILT;
  sheet.position.set(0, 0, 0);
  moon.position.set(D_EM, 0, 0);
  orbit.add(sheet, moon);
  moon.frustumCulled = false;
  atmo.frustumCulled = false;
  group.add(earthGlobe, earth, atmo, orbit);

  return {
    group,
    earth,
    earthGlobe,
    earthMat,
    atmo,
    atmMat,
    moon,
    sheet,
    sheetMat,
    update(view_m, t, K = 1) {
      earthMat.uniforms.uView.value = view_m;
      earthMat.uniforms.uK.value = K;
      sheetMat.uniforms.uTime.value = t;
      // hoja local sustituida por cascadeTension (Eq. 13–14 multi-masa)
      sheetMat.uniforms.uAlpha.value = 0;
      // atmósfera azul se apaga antes del dosel (evita fondo azul sobre selva)
      atmMat.uniforms.uAlpha.value =
        THREE.MathUtils.smoothstep(view_m, 4.0e4, 2.2e5) *
        THREE.MathUtils.smoothstep(view_m, 3.0e5, 3.0e6);
      // Globo en órbita; polar Amazonia toma el relevo más abajo (menos pelea de color)
      const approach = THREE.MathUtils.smoothstep(view_m, 1.2e4, 9e4);
      earthGlobe.visible = view_m > 5e3;
      if (earthGlobe.visible) {
        globeMat.transparent = approach < 0.999;
        globeMat.opacity = Math.min(1, 0.15 + approach * 0.85);
        globeMat.depthWrite = approach > 0.88;
      }
      // polar a escala de árbol: precisión/depth → disco gris que tapa el bosque; apagar &lt;~100 m
      earth.visible = view_m < 2.5e6 && view_m > 100;
      earth.rotation.set(0, 0, 0);
      moon.rotation.y = t * 0.01;
    },
  };
}
