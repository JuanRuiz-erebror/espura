/**
 * Niveles biológicos del modelo continuo: bosque → árbol → hoja → célula → núcleo → ADN → molécula.
 * Cada builder devuelve THREE.Group en SUS unidades locales (ver mpu en cascadeWorld).
 * Los hijos nacen dentro del padre en las mismas coordenadas (origen flotante).
 * Hipótesis formalizada / didáctico — no es imagen científica calibrada.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  makeLeafCardTexture,
  makeLeafSurfaceTexture,
  makeBarkTexture,
  makeForestFloorTexture,
  makeDotTexture,
  rng,
} from "./cascadeTex.js?v=cascade-planck-wide2";

/* ───────────────────────── constantes compartidas ───────────────────────── */

export const TREE = {
  crownC: new THREE.Vector3(0, 6.6, 0),
  crownR: new THREE.Vector3(2.7, 2.2, 2.7),
};
/** Normal exterior de la copa donde está la hoja protagonista */
export const LEAF_N = new THREE.Vector3(0.5, 0.55, 0.67).normalize();

export function crownSurfacePoint(n) {
  const { crownC: c, crownR: r } = TREE;
  const t = 1 / Math.sqrt((n.x / r.x) ** 2 + (n.y / r.y) ** 2 + (n.z / r.z) ** 2);
  return new THREE.Vector3(c.x + n.x * t, c.y + n.y * t, c.z + n.z * t);
}

/* Hoja protagonista (unidades: cm) */
export const LEAF = { LEN: 9, HALFW: 3.3 };
function leafHalfWidth(u) {
  const uu = Math.pow(THREE.MathUtils.clamp(u, 0, 1), 0.82);
  return LEAF.HALFW * Math.pow(Math.max(0, Math.sin(Math.PI * uu)), 0.85);
}
/** Altura de la lámina (cm) en (u∈[0,1], s∈[-1,1]) */
export function leafY(u, s) {
  const z = (u - 0.5) * 2;
  const w = leafHalfWidth(u) / LEAF.HALFW;
  const curl = 0.55 * Math.pow(Math.abs(s), 1.6) * w;
  const droop = -0.9 * z * z;
  const wave = 0.04 * Math.sin(u * 38.0) * Math.abs(s);
  return curl + droop + wave;
}
/** Posición local (cm) de la célula protagonista bajo la epidermis */
export const CELL_ON_LEAF = (() => {
  const u = 0.61;
  const s = 0.38;
  const x = s * leafHalfWidth(u);
  const z = (u - 0.5) * LEAF.LEN;
  return { x, y: leafY(u, s) - 0.0022, z, u, s };
})();

/* Núcleo dentro de la célula (unidades de célula = 10 µm) */
export const NUC_IN_CELL = new THREE.Vector3(0.9, 0.1, -0.6);
/* Hebra protagonista en el núcleo (µm) */
export const HERO_H = new THREE.Vector3(1.0, 0.3, -0.4);
export const HERO_DIR = new THREE.Vector3(0.8, 0.25, 0.55).normalize();
/* Paso entre nucleosomas (nm) */
export const NUCLEOSOME_SPACING = 22;
/* Par de bases protagonista: x (nm) en el eje del ADN. Linker entre nucleosomas k=−1 y k=0: [−6.6, 6.6] */
export const HERO_PAIR_X = -6.6 + 0.34 * 19;
/* Átomo protagonista en la molécula (Å): C5 de la timina */
export const HERO_ATOM_A = new THREE.Vector3(1.21, -5.0, 0);

/* ───────────────────────── utilidades ───────────────────────── */

let _dot = null;
function dotTex() {
  if (!_dot) _dot = makeDotTexture();
  return _dot;
}

function hash3(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function colorize(geo, fn) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute("uv");
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    fn(c, pos.getX(i), pos.getY(i), pos.getZ(i));
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function lumpy(geo, amp, seed = 0) {
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = v.clone().normalize();
    const k =
      1 +
      amp *
        (Math.sin(n.x * 5.1 + seed) * Math.cos(n.y * 4.3 + seed * 1.7) +
          0.6 * Math.sin(n.z * 7.7 + n.x * 3.1 + seed));
    v.multiplyScalar(k);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function cylBetween(a, b, r0, r1, seg = 6) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r1, r0, len, seg, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  g.applyQuaternion(q);
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
}

/* ───────────────────────── BOSQUE (unidad = 1 m) ───────────────────────── */

/** Tronco y copa por separado — color en el material (sin vertexColor/merge frágil). */
function makeForestTrunkGeometry() {
  const trunk = new THREE.CylinderGeometry(0.2, 0.38, 6.6, 7, 1);
  trunk.translate(0, 3.3, 0);
  return trunk;
}

function makeForestCrownGeometry() {
  const parts = [];
  const crowns = [
    [0, 7.5, 0, 2.7, 1],
    [0.8, 9.2, 0.3, 2.0, 2],
    [-0.6, 10.7, -0.3, 1.4, 3],
  ];
  for (const [x, y, z, r, seed] of crowns) {
    const g = lumpy(new THREE.IcosahedronGeometry(r, 1), 0.16, seed);
    g.translate(x, y, z);
    parts.push(g.index ? g.toNonIndexed() : g);
  }
  return mergeGeometries(parts, false);
}

/** Bosque 3D alrededor del origen (el árbol protagonista vive en el nivel «árbol»). */
export function buildForestLod() {
  const g = new THREE.Group();
  // dosel irregular (no círculo perfecto): manchas tipo claro Amazonia
  const R_MAX = 320;
  const rand = rng(2024);

  // Suelo = ANILLOS (agujero central): el protagonista vive en r≲12 m; un disco lleno lo tapaba.
  const ground = new THREE.Group();
  ground.name = "forestGround";
  const R_HOLE = 12.5;

  // bajo: verde medio (Lambert recibe sombra; color claro para no ir a negro con ACES)
  const canopyUnder = new THREE.Mesh(
    new THREE.RingGeometry(R_HOLE, R_MAX * 1.55, 80),
    new THREE.MeshLambertMaterial({
      color: 0x3a6e2c,
      side: THREE.DoubleSide,
      fog: false,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    })
  );
  canopyUnder.rotation.x = -Math.PI / 2;
  canopyUnder.position.y = -0.1;
  canopyUnder.name = "forestCanopyUnder";
  canopyUnder.renderOrder = -5;
  canopyUnder.receiveShadow = true;
  ground.add(canopyUnder);

  // textura hojarasca/musgo: color×mapa = blanco×tex (sin tint oscuro)
  const floorTex = makeForestFloorTexture();
  floorTex.repeat.set(18, 18);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    color: 0xffffff,
    roughness: 0.95,
    metalness: 0,
    side: THREE.DoubleSide,
    fog: false,
    emissive: 0x1a3a14,
    emissiveIntensity: 0.22,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  const floor = new THREE.Mesh(new THREE.RingGeometry(R_HOLE, R_MAX * 1.1, 72), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.06;
  floor.name = "forestFloor";
  floor.renderOrder = -4;
  floor.receiveShadow = true;
  ground.add(floor);

  const blend = new THREE.Mesh(
    new THREE.RingGeometry(R_MAX * 0.78, R_MAX * 1.7, 80),
    new THREE.MeshBasicMaterial({
      color: 0x2a5520,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    })
  );
  blend.rotation.x = -Math.PI / 2;
  blend.position.y = -0.05;
  blend.renderOrder = -4;
  ground.add(blend);
  g.add(ground);

  const trees = new THREE.Group();
  trees.name = "forestTrees";
  const trunkGeo = makeForestTrunkGeometry();
  const crownGeo = makeForestCrownGeometry();
  // Standard + color fijo: sombreado por luces del lab; fog off (Cascada apaga fog de escena)
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x6b4428,
    roughness: 0.92,
    metalness: 0,
    flatShading: true,
    fog: false,
  });
  const crownMat = new THREE.MeshStandardMaterial({
    color: 0x2f8a32,
    roughness: 0.85,
    metalness: 0,
    flatShading: true,
    fog: false,
  });
  const spots = [];
  const step = 9.5;
  for (let ix = -Math.ceil(R_MAX / step); ix <= Math.ceil(R_MAX / step); ix++) {
    for (let iz = -Math.ceil(R_MAX / step); iz <= Math.ceil(R_MAX / step); iz++) {
      const x = (ix + (rand() - 0.5) * 0.9) * step;
      const z = (iz + (rand() - 0.5) * 0.9) * step;
      const r = Math.hypot(x, z);
      const ang = Math.atan2(z, x);
      const rLim = R_MAX * (0.72 + 0.3 * Math.sin(ang * 3.1 + 1.2) * Math.cos(ang * 1.7));
      if (r > rLim || r < 14) continue;
      if (rand() > 0.92 - 0.35 * (r / rLim)) continue;
      spots.push([x, z, r, rLim]);
    }
  }
  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, spots.length);
  const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, spots.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const sc = new THREE.Vector3();
  const colT = new THREE.Color();
  const colC = new THREE.Color();
  spots.forEach(([x, z, r, rLim], i) => {
    const fade = 1 - THREE.MathUtils.smoothstep(r, rLim * 0.55, rLim);
    const s = (0.75 + rand() * 0.75) * fade;
    e.set(0, rand() * Math.PI * 2, 0);
    q.setFromEuler(e);
    sc.set(s * (0.9 + rand() * 0.25), s, s * (0.9 + rand() * 0.25));
    m.compose(new THREE.Vector3(x, 0, z), q, sc);
    trunkInst.setMatrixAt(i, m);
    crownInst.setMatrixAt(i, m);
    colT.setRGB(0.85 + rand() * 0.2, 0.75 + rand() * 0.15, 0.55 + rand() * 0.15);
    colC.setRGB(0.65 + rand() * 0.25, 0.9 + rand() * 0.1, 0.55 + rand() * 0.2);
    trunkInst.setColorAt(i, colT);
    crownInst.setColorAt(i, colC);
  });
  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst.instanceMatrix.needsUpdate = true;
  if (trunkInst.instanceColor) trunkInst.instanceColor.needsUpdate = true;
  if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
  trunkInst.frustumCulled = false;
  crownInst.frustumCulled = false;
  trunkInst.castShadow = true;
  crownInst.castShadow = true;
  trees.add(trunkInst, crownInst);
  g.add(trees);

  g.userData.trees = trees;
  g.userData.ground = ground;
  // suelo visible en dosel→bosque; se retira al entrar en la hoja (no en el árbol)
  g.userData.setGroundFade = (f) => {
    const ff = Math.min(1, Math.max(0, f));
    ground.visible = ff > 0.02;
    ground.traverse((o) => {
      if (!o.material) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const mat of mats) {
        if (mat.userData._baseOpacity == null) {
          mat.userData._baseOpacity = mat.opacity;
          mat.userData._baseTransparent = mat.transparent;
        }
        if (mat.userData._baseTransparent) {
          mat.opacity = mat.userData._baseOpacity * ff;
        }
      }
    });
  };

  return g;
}

/* ───────────────────────── ÁRBOL (unidad = 1 m) ───────────────────────── */

export function buildTreeLod() {
  const g = new THREE.Group();
  const bark = makeBarkTexture();
  bark.repeat.set(3, 2);

  // suelo local (anillo del bosque deja agujero; un solo disco opaco — sin z-fight)
  const plotTex = makeForestFloorTexture();
  plotTex.repeat.set(4, 4);
  const plot = new THREE.Mesh(
    new THREE.CircleGeometry(10.5, 48),
    new THREE.MeshStandardMaterial({
      map: plotTex,
      color: 0xffffff,
      roughness: 0.95,
      metalness: 0,
      fog: false,
      emissive: 0x1a3a14,
      emissiveIntensity: 0.2,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    })
  );
  plot.rotation.x = -Math.PI / 2;
  plot.position.y = -0.05;
  plot.name = "treePlot";
  plot.renderOrder = -3;
  plot.receiveShadow = true;
  g.add(plot);

  // tronco / raíces / ramas con sombreado (Standard)
  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.34, 5.8, 16, 8);
  trunkGeo.translate(0, 2.9, 0);
  const trunk = new THREE.Mesh(
    trunkGeo,
    new THREE.MeshStandardMaterial({ map: bark, color: 0xc4a882, roughness: 0.95, metalness: 0, fog: false })
  );
  trunk.castShadow = true;
  g.add(trunk);
  const flare = new THREE.Mesh(
    new THREE.ConeGeometry(0.62, 0.8, 12, 1, true),
    new THREE.MeshStandardMaterial({ map: bark, color: 0xb89870, roughness: 1, metalness: 0, fog: false })
  );
  flare.position.y = 0.35;
  flare.castShadow = true;
  g.add(flare);

  const rand = rng(31);
  const branchGeos = [];
  for (let i = 0; i < 12; i++) {
    const a = rand() * Math.PI * 2;
    const y0 = 3.4 + rand() * 2.2;
    const base = new THREE.Vector3(Math.cos(a) * 0.14, y0, Math.sin(a) * 0.14);
    const tip = new THREE.Vector3(
      Math.cos(a) * (1.1 + rand() * 1.6),
      y0 + 0.9 + rand() * 1.5,
      Math.sin(a) * (1.1 + rand() * 1.6)
    );
    branchGeos.push(cylBetween(base, tip, 0.085, 0.03, 6));
  }
  g.add(
    new THREE.Mesh(
      mergeGeometries(branchGeos.map((b) => b.toNonIndexed()).map((b) => (b.deleteAttribute("uv"), b))),
      new THREE.MeshStandardMaterial({ color: 0x5a4430, roughness: 0.95, metalness: 0, fog: false })
    )
  );

  const fill = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 14),
    new THREE.MeshStandardMaterial({ color: 0x1f6a22, roughness: 1, metalness: 0, fog: false })
  );
  fill.position.copy(TREE.crownC);
  fill.scale.copy(TREE.crownR).multiplyScalar(0.82);
  g.add(fill);
  const canopyShell = new THREE.Mesh(
    lumpy(new THREE.IcosahedronGeometry(1, 1), 0.12, 7),
    new THREE.MeshStandardMaterial({
      color: 0x3a9a34,
      roughness: 0.88,
      metalness: 0,
      flatShading: true,
      fog: false,
    })
  );
  canopyShell.position.copy(TREE.crownC);
  canopyShell.scale.copy(TREE.crownR).multiplyScalar(0.95);
  canopyShell.castShadow = true;
  fill.castShadow = true;
  g.add(canopyShell);

  // hojas (tarjetas con recorte alfa)
  const leafTex = makeLeafCardTexture();
  const cardGeo = new THREE.PlaneGeometry(0.062, 0.093);
  cardGeo.translate(0, 0.0465, 0);
  const leafMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    roughness: 0.72,
    metalness: 0,
    fog: false,
  });
  const COUNT = 9000;
  const leaves = new THREE.InstancedMesh(cardGeo, leafMat, COUNT);
  const heroP = crownSurfacePoint(LEAF_N);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const qt = new THREE.Quaternion();
  const col = new THREE.Color();
  const d = new THREE.Vector3();
  const pos = new THREE.Vector3();
  const zAxis = new THREE.Vector3(0, 0, 1);
  const sc = new THREE.Vector3();
  let n = 0;
  while (n < COUNT) {
    d.set(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1);
    if (d.lengthSq() > 1 || d.lengthSq() < 1e-4) continue;
    d.normalize();
    const t = 1 / Math.sqrt((d.x / TREE.crownR.x) ** 2 + (d.y / TREE.crownR.y) ** 2 + (d.z / TREE.crownR.z) ** 2);
    const rf = 0.58 + 0.42 * Math.pow(rand(), 0.5);
    pos.set(
      TREE.crownC.x + d.x * t * rf,
      TREE.crownC.y + d.y * t * rf,
      TREE.crownC.z + d.z * t * rf
    );
    if (pos.distanceTo(heroP) < 0.075) continue;
    // normal ≈ hacia fuera + ruido; giro aleatorio
    const nrm = d.clone().add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(0.9)).normalize();
    q.setFromUnitVectors(zAxis, nrm);
    qt.setFromAxisAngle(zAxis, rand() * Math.PI * 2);
    q.multiply(qt);
    const s = 0.75 + rand() * 0.6;
    sc.set(s, s, s);
    m.compose(pos, q, sc);
    leaves.setMatrixAt(n, m);
    const hue = rand();
    col.setRGB(0.7 + 0.35 * hue, 0.82 + 0.25 * rand(), 0.55 + 0.25 * rand());
    leaves.setColorAt(n, col);
    n++;
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  leaves.frustumCulled = false;
  leaves.castShadow = true;
  g.add(leaves);

  g.userData.tick = (t) => {
    g.rotation.z = 0.0015 * Math.sin(t * 0.5);
  };
  return g;
}

/* ───────────────────────── HOJA (unidad = 1 cm) ───────────────────────── */

export function buildLeafLod() {
  const g = new THREE.Group();
  const NU = 90;
  const NV = 36;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= NU; i++) {
    const u = i / NU;
    const z = (u - 0.5) * LEAF.LEN;
    const w = leafHalfWidth(u);
    for (let j = 0; j <= NV; j++) {
      const v = j / NV;
      const s = (v - 0.5) * 2;
      pos.push(s * w, leafY(u, s), z);
      uv.push(u, v);
    }
  }
  for (let i = 0; i < NU; i++) {
    for (let j = 0; j < NV; j++) {
      const a = i * (NV + 1) + j;
      const b = a + NV + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  // Posición de la célula en µm (x,z de la hoja en cm → µm)
  const cellUm = new THREE.Vector2(CELL_ON_LEAF.x * 1e4, CELL_ON_LEAF.z * 1e4);
  const heroQ38 = cellUm.clone().divideScalar(38);
  const heroId = new THREE.Vector2(Math.floor(heroQ38.x), Math.floor(heroQ38.y));
  const heroFrac = new THREE.Vector2(heroQ38.x - heroId.x, heroQ38.y - heroId.y);

  const uniforms = {
    uHeroId: { value: heroId },
    uHeroFrac: { value: heroFrac },
  };

  const mat = new THREE.MeshStandardMaterial({
    map: makeLeafSurfaceTexture(),
    roughness: 0.5,
    metalness: 0,
    side: THREE.DoubleSide,
    transparent: true,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uHeroId = uniforms.uHeroId;
    shader.uniforms.uHeroFrac = uniforms.uHeroFrac;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vLeafCm;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLeafCm = position.xz;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec2 vLeafCm;
uniform vec2 uHeroId;
uniform vec2 uHeroFrac;
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
vec2 h22(vec2 p){ float n = h21(p); return vec2(n, h21(p+n+17.0)); }
vec3 wor(vec2 p){
  vec2 ip = floor(p); vec2 fp = fract(p);
  float f1 = 8.0, f2 = 8.0, id = 0.0;
  for (int j=-1;j<=1;j++) for (int i=-1;i<=1;i++){
    vec2 g = vec2(float(i),float(j));
    vec2 cell = ip + g;
    vec2 o = (abs(cell.x-uHeroId.x)<0.5 && abs(cell.y-uHeroId.y)<0.5) ? uHeroFrac : h22(cell);
    vec2 d = g + o - fp;
    float dd = dot(d,d);
    if (dd < f1){ f2 = f1; f1 = dd; id = h21(cell); }
    else if (dd < f2){ f2 = dd; }
  }
  return vec3(sqrt(f1), sqrt(f2), id);
}`
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
{
  vec2 pu = vLeafCm * 1.0e4;
  float mpp = length(fwidth(pu));
  float visC = smoothstep(2.0, 9.0, 38.0 / mpp);
  vec3 wv = wor(pu / 38.0);
  float wall = 1.0 - smoothstep(0.0, 0.10, wv.y - wv.x);
  // estomas: algunas células llevan un par de células oclusivas
  float hasSt = step(0.82, wv.z);
  float stoma = hasSt * (1.0 - smoothstep(0.10, 0.20, wv.x));
  float chloro = 0.5 + 0.5 * sin(pu.x * 0.9) * sin(pu.y * 0.9);
  vec3 cellCol = diffuseColor.rgb * (0.80 + 0.35 * wv.z) * (1.0 - 0.42 * wall);
  cellCol = mix(cellCol, cellCol * vec3(0.55, 0.85, 0.5), stoma * 0.6);
  cellCol *= 0.92 + 0.12 * chloro * smoothstep(2.0, 9.0, 3.0 / mpp);
  diffuseColor.rgb = mix(diffuseColor.rgb, cellCol, visC * 0.92);
}`
      );
  };
  const leaf = new THREE.Mesh(geo, mat);
  g.add(leaf);

  g.userData.setFade = (f) => {
    mat.opacity = f;
    mat.depthWrite = f > 0.98;
    leaf.visible = f > 0.01;
  };
  g.userData.tick = (t) => {
    g.rotation.z = 0.004 * Math.sin(t * 0.8);
  };
  return g;
}

/* ───────────────────────── CÉLULA (unidad = 10 µm) ───────────────────────── */

/** Células vecinas del tejido (esquemáticas): la hoja «siempre estuvo ahí» al disolverse la epidermis. */
function addNeighborCells(g, rand) {
  const N = 5; // rejilla (2N+1)²
  const spots = [];
  for (let i = -N; i <= N; i++) {
    for (let j = -N; j <= N; j++) {
      if (i === 0 && j === 0) continue;
      spots.push([i * 4.25 + (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.25, j * 4.25 + (rand() - 0.5) * 0.3]);
    }
  }
  const wallGeo = new RoundedBoxGeometry(4, 3, 4, 3, 0.45);
  const walls = new THREE.InstancedMesh(
    wallGeo,
    new THREE.MeshStandardMaterial({
      color: 0xbfe6a0,
      roughness: 0.35,
      transparent: true,
      opacity: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    spots.length
  );
  const nuc = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.55, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xb7a6ff, roughness: 0.4, transparent: true, opacity: 0.75, depthWrite: false }),
    spots.length
  );
  const CH = 14;
  const chl = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x2f9a38, roughness: 0.4, emissive: 0x0c3a10 }),
    spots.length * CH
  );
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const sc = new THREE.Vector3();
  const p = new THREE.Vector3();
  spots.forEach(([x, y, z], i) => {
    m.makeTranslation(x, y, z);
    walls.setMatrixAt(i, m);
    m.makeTranslation(x + (rand() - 0.5) * 1.2, y + (rand() - 0.5) * 0.6, z + (rand() - 0.5) * 1.2);
    nuc.setMatrixAt(i, m);
    for (let k = 0; k < CH; k++) {
      p.set(x + (rand() - 0.5) * 3.3, y + (rand() - 0.5) * 2.2, z + (rand() - 0.5) * 3.3);
      e.set(rand() * 3, rand() * 3, rand() * 3);
      q.setFromEuler(e);
      const s2 = 0.16 + rand() * 0.08;
      sc.set(s2 * 1.5, s2 * 0.72, s2);
      m.compose(p, q, sc);
      chl.setMatrixAt(i * CH + k, m);
    }
  });
  [walls, nuc, chl].forEach((o) => {
    o.instanceMatrix.needsUpdate = true;
    o.frustumCulled = false;
    g.add(o);
  });
}


export function buildCellLod() {
  const g = new THREE.Group();
  const rand = rng(404);

  const wall = new THREE.Mesh(
    new RoundedBoxGeometry(4, 3, 4, 6, 0.45),
    new THREE.MeshStandardMaterial({
      color: 0xbfe6a0,
      roughness: 0.3,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  g.add(wall);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new RoundedBoxGeometry(4, 3, 4, 2, 0.45), 40),
    new THREE.LineBasicMaterial({ color: 0xd8f0b8, transparent: true, opacity: 0.35 })
  );
  g.add(edges);

  // vacuola
  const vac = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, 36, 24),
    new THREE.MeshStandardMaterial({
      color: 0x8fc8e8,
      roughness: 0.15,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    })
  );
  vac.position.set(-0.45, -0.1, 0.3);
  g.add(vac);

  // cloroplastos (elipsoides pegados a la pared)
  const chGeo = new THREE.SphereGeometry(1, 18, 12);
  const chMat = new THREE.MeshStandardMaterial({
    color: 0x2f9a38,
    roughness: 0.35,
    metalness: 0.05,
    emissive: 0x0c3a10,
  });
  const NCH = 38;
  const chl = new THREE.InstancedMesh(chGeo, chMat, NCH);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const sc = new THREE.Vector3();
  const p = new THREE.Vector3();
  const col = new THREE.Color();
  const nucWorld = NUC_IN_CELL;
  for (let i = 0; i < NCH; i++) {
    let ok = false;
    while (!ok) {
      p.set(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1);
      if (p.lengthSq() < 1e-4) continue;
      const k = Math.max(Math.abs(p.x) / 2, Math.abs(p.y) / 1.5, Math.abs(p.z) / 2);
      p.multiplyScalar(0.8 / k);
      if (p.distanceTo(nucWorld) > 0.75 && p.distanceTo(vac.position) > 1.05) ok = true;
    }
    const s = 0.2 + rand() * 0.08;
    e.set(rand() * 3, rand() * 3, rand() * 3);
    q.setFromEuler(e);
    sc.set(s * 1.5, s * 0.72, s);
    m.compose(p, q, sc);
    chl.setMatrixAt(i, m);
    col.setRGB(0.85 + rand() * 0.25, 0.9 + rand() * 0.2, 0.85 + rand() * 0.2);
    chl.setColorAt(i, col);
  }
  chl.instanceMatrix.needsUpdate = true;
  if (chl.instanceColor) chl.instanceColor.needsUpdate = true;
  g.add(chl);

  // mitocondrias
  const mito = new THREE.InstancedMesh(
    new THREE.CapsuleGeometry(0.06, 0.2, 4, 10),
    new THREE.MeshStandardMaterial({ color: 0xe8905a, roughness: 0.45, emissive: 0x3a1505 }),
    16
  );
  for (let i = 0; i < 16; i++) {
    do {
      p.set((rand() - 0.5) * 3.4, (rand() - 0.5) * 2.4, (rand() - 0.5) * 3.4);
    } while (p.distanceTo(nucWorld) < 0.55 || p.distanceTo(vac.position) < 0.95);
    e.set(rand() * 3, rand() * 3, rand() * 3);
    q.setFromEuler(e);
    sc.setScalar(0.9 + rand() * 0.4);
    m.compose(p, q, sc);
    mito.setMatrixAt(i, m);
  }
  mito.instanceMatrix.needsUpdate = true;
  g.add(mito);

  // gránulos del citoplasma
  const grPos = new Float32Array(400 * 3);
  for (let i = 0; i < 400; i++) {
    grPos[i * 3] = (rand() - 0.5) * 3.6;
    grPos[i * 3 + 1] = (rand() - 0.5) * 2.6;
    grPos[i * 3 + 2] = (rand() - 0.5) * 3.6;
  }
  const grGeo = new THREE.BufferGeometry();
  grGeo.setAttribute("position", new THREE.BufferAttribute(grPos, 3));
  g.add(
    new THREE.Points(
      grGeo,
      new THREE.PointsMaterial({ color: 0xd8f0c8, size: 0.05, map: dotTex(), alphaTest: 0.2, transparent: true, opacity: 0.7, depthWrite: false })
    )
  );

  addNeighborCells(g, rand);

  g.userData.tick = (t) => {
    chl.rotation.y = 0.01 * Math.sin(t * 0.3);
  };
  return g;
}

/* ───────────────────────── NÚCLEO · CROMATINA (unidad = 1 µm) ───────────────────────── */

/** Quita los triángulos del tubo cuyo punto medio cae a |s| < s0 (µm) del centro H a lo largo de HERO_DIR. */
function clipTubeCentral(tg, s0) {
  const pos = tg.attributes.position;
  const idx = tg.index.array;
  const out = [];
  const sOf = (i) =>
    (pos.getX(i) - HERO_H.x) * HERO_DIR.x + (pos.getY(i) - HERO_H.y) * HERO_DIR.y + (pos.getZ(i) - HERO_H.z) * HERO_DIR.z;
  for (let t = 0; t < idx.length; t += 3) {
    const s = (sOf(idx[t]) + sOf(idx[t + 1]) + sOf(idx[t + 2])) / 3;
    if (Math.abs(s) < s0) continue;
    out.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  tg.setIndex(out);
  return tg;
}

export function buildChromatinLod() {
  const g = new THREE.Group();
  const rand = rng(909);
  const RN = 3.0;

  // envoltura nuclear
  const env = new THREE.Mesh(
    new THREE.SphereGeometry(RN, 48, 32),
    new THREE.MeshStandardMaterial({
      color: 0xb7a6ff,
      roughness: 0.25,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  g.add(env);
  // poros (puntos en la envoltura)
  const poreN = 220;
  const pPos = new Float32Array(poreN * 3);
  for (let i = 0; i < poreN; i++) {
    const d = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).normalize().multiplyScalar(RN);
    pPos.set([d.x, d.y, d.z], i * 3);
  }
  const poreGeo = new THREE.BufferGeometry();
  poreGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  g.add(
    new THREE.Points(
      poreGeo,
      new THREE.PointsMaterial({ color: 0xe8e0ff, size: 0.09, map: dotTex(), alphaTest: 0.2, transparent: true, opacity: 0.75, depthWrite: false })
    )
  );

  // nucléolo
  const nucleolus = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 28, 20),
    new THREE.MeshStandardMaterial({ color: 0xe6a0d0, roughness: 0.55, transparent: true, opacity: 0.88 })
  );
  nucleolus.position.set(-1.1, 0.7, 0.3);
  g.add(nucleolus);

  // fibras de cromatina (lazos aleatorios dentro del núcleo)
  const tubes = [];
  const palette = [0x7f8cff, 0xa07cf0, 0xc77be0, 0x6fb0ff];
  const NS = 64;
  const tmp = new THREE.Color();
  for (let s = 0; s < NS; s++) {
    const pts = [];
    let p = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).multiplyScalar(RN * 0.6);
    let dir = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize();
    for (let i = 0; i < 20; i++) {
      pts.push(p.clone());
      dir.add(new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(1.1)).normalize();
      p = p.clone().addScaledVector(dir, 0.42);
      if (p.length() > RN * 0.88) {
        dir.copy(p).normalize().multiplyScalar(-1);
        p.setLength(RN * 0.88);
      }
      // evitar el nucléolo
      const dn = p.distanceTo(nucleolus.position);
      if (dn < 0.85) p.add(p.clone().sub(nucleolus.position).setLength(0.9 - dn));
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const tg = new THREE.TubeGeometry(curve, 120, 0.03, 5, false);
    tmp.setHex(palette[s % palette.length]);
    const n = tg.attributes.position.count;
    const cols = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) cols.set([tmp.r, tmp.g, tmp.b], i * 3);
    tg.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    tg.deleteAttribute("uv");
    tubes.push(tg);
  }

  // hebra protagonista (recta cerca de H) + cuentas = nucleosomas
  const hero = [];
  const sOff = [-1.9, -1.1, -0.62, -0.3, 0, 0.3, 0.62, 1.1, 1.9];
  const lat = new THREE.Vector3(0.3, -0.5, 0.4).normalize().cross(HERO_DIR).normalize();
  sOff.forEach((s, i) => {
    const wob = Math.abs(s) > 0.7 ? 0.35 * Math.sin(i * 1.7) : 0;
    hero.push(HERO_H.clone().addScaledVector(HERO_DIR, s).addScaledVector(lat, wob));
  });
  const heroCurve = new THREE.CatmullRomCurve3(hero, false, "centripetal");
  const heroTube = clipTubeCentral(new THREE.TubeGeometry(heroCurve, 200, 0.0013, 6, false), 0.095);
  {
    const n = heroTube.attributes.position.count;
    const cols = new Float32Array(n * 3);
    tmp.setHex(0xffd89a);
    for (let i = 0; i < n; i++) cols.set([tmp.r, tmp.g, tmp.b], i * 3);
    heroTube.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    heroTube.deleteAttribute("uv");
    tubes.push(heroTube);
  }
  const fiberMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 });
  const heroT = tubes.pop(); // hebra protagonista aparte (se disuelve al llegar al ADN)
  g.add(new THREE.Mesh(mergeGeometries(tubes.map((t) => (t.index ? t.toNonIndexed() : t))), fiberMat));
  const heroGroup = new THREE.Group();
  heroGroup.add(new THREE.Mesh(heroT, fiberMat.clone()));
  g.userData.heroGroup = heroGroup;
  g.add(heroGroup);

  const SP = NUCLEOSOME_SPACING * 1e-3; // µm
  const beads = [];
  for (let k = -28; k <= 27; k++) {
    if (k >= -4 && k <= 3) continue; // los 8 centrales los dibuja el nivel «ADN»
    beads.push(HERO_H.clone().addScaledVector(HERO_DIR, SP * (k + 0.5)));
  }
  const beadMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.0055, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xff9bb0, roughness: 0.4, emissive: 0x401015 }),
    beads.length
  );
  const mm = new THREE.Matrix4();
  beads.forEach((b, i) => {
    mm.makeTranslation(b.x, b.y, b.z);
    beadMesh.setMatrixAt(i, mm);
  });
  beadMesh.instanceMatrix.needsUpdate = true;
  heroGroup.add(beadMesh);

  g.userData.tick = (t) => {
    env.material.opacity = 0.11 + 0.02 * Math.sin(t * 0.8);
  };
  return g;
}

/* ───────────────────────── ADN (unidad = 1 nm) ───────────────────────── */

function helixCurve(x0, x1, R, pitch, phase, n = 160) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const th = (2 * Math.PI * x) / pitch + phase;
    pts.push(new THREE.Vector3(x, R * Math.cos(th), R * Math.sin(th)));
  }
  return new THREE.CatmullRomCurve3(pts, false, "catmullrom");
}

export function buildDnaLod() {
  const g = new THREE.Group();
  const R = 1.0;
  const PITCH = 3.4;
  const SP = NUCLEOSOME_SPACING;
  const RB = 4.4; // radio de enrollado
  const centers = [];
  for (let k = -4; k <= 3; k++) centers.push(SP * (k + 0.5));
  // linkers: entre nucleosomas contiguos
  const linkers = [];
  for (let k = -4; k < 3; k++) {
    linkers.push([SP * (k + 0.5) + RB, SP * (k + 1.5) - RB]);
  }
  const bbMat = new THREE.MeshStandardMaterial({ color: 0xe8a45a, roughness: 0.35, metalness: 0.1 });
  const bbMat2 = new THREE.MeshStandardMaterial({ color: 0x5ec4e0, roughness: 0.35, metalness: 0.1 });
  const rungGeo = new THREE.CylinderGeometry(0.11, 0.11, 1, 6, 1);
  const pairs = [];
  const bb1 = [];
  const bb2 = [];
  for (const [x0, x1] of linkers) {
    bb1.push(new THREE.TubeGeometry(helixCurve(x0, x1, R, PITCH, 0), 220, 0.26, 8, false));
    bb2.push(new THREE.TubeGeometry(helixCurve(x0, x1, R, PITCH, Math.PI), 220, 0.26, 8, false));
    for (let x = x0; x <= x1; x += 0.34) {
      pairs.push(x);
    }
  }
  const strip = (arr) =>
    mergeGeometries(
      arr.map((t) => {
        const c = t.toNonIndexed();
        c.deleteAttribute("uv");
        return c;
      })
    );
  g.add(new THREE.Mesh(strip(bb1), bbMat));
  g.add(new THREE.Mesh(strip(bb2), bbMat2));

  // pares de bases (A–T naranja/azul, G–C morado/verde) — mitad y mitad
  const rand = rng(88);
  const cols = [
    [0xff8a4a, 0x4aa8ff],
    [0xc86cff, 0x6cff9a],
  ];
  const half = new THREE.InstancedMesh(
    rungGeo,
    new THREE.MeshStandardMaterial({ roughness: 0.4 }),
    pairs.length * 2
  );
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const c = new THREE.Color();
  pairs.forEach((x, i) => {
    const th = (2 * Math.PI * x) / PITCH;
    const dir = new THREE.Vector3(0, Math.cos(th), Math.sin(th));
    const kind = rand() < 0.5 ? 0 : 1;
    q.setFromUnitVectors(up, dir);
    const isHero = Math.abs(x - HERO_PAIR_X) < 0.02; // lo dibuja el nivel «molécula»
    for (let side = 0; side < 2; side++) {
      const s = side === 0 ? 1 : -1;
      const center = dir.clone().multiplyScalar(s * R * 0.5);
      m.compose(center.setX(x), q, new THREE.Vector3(isHero ? 0 : 1, isHero ? 0 : R * 0.98, isHero ? 0 : 1));
      half.setMatrixAt(i * 2 + side, m);
      c.setHex(cols[kind][side]);
      half.setColorAt(i * 2 + side, c);
    }
  });
  half.instanceMatrix.needsUpdate = true;
  if (half.instanceColor) half.instanceColor.needsUpdate = true;
  g.add(half);

  // nucleosomas: octámero de histonas + ADN enrollado
  const histMat = new THREE.MeshStandardMaterial({ color: 0xc97b8a, roughness: 0.55, metalness: 0.05 });
  const coilMat = new THREE.MeshStandardMaterial({ color: 0xf0c070, roughness: 0.35, metalness: 0.1 });
  for (const cx of centers) {
    const oct = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 5.4, 28, 1), histMat);
    oct.position.set(cx, 0, 0);
    g.add(oct);
    // lóbulos de histonas (cuatro pares)
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.SphereGeometry(1.2, 14, 10), histMat);
      b.position.set(cx + Math.cos(a) * 2.0, (k % 2 ? 1 : -1) * 1.4, Math.sin(a) * 2.0);
      g.add(b);
    }
    // espira: 1.5 vueltas, entrada y salida tangentes al eje x
    const pts = [];
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const ang = Math.PI + t * Math.PI * 3.0;
      pts.push(new THREE.Vector3(cx + RB * Math.cos(ang), (t - 0.5) * 3.6, RB * Math.sin(ang)));
    }
    const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.62, 8, false);
    g.add(new THREE.Mesh(tube, coilMat));
  }

  g.userData.tick = (t) => {
    g.rotation.x = 0.04 * Math.sin(t * 0.4);
  };
  return g;
}

/* ───────────────────────── MOLÉCULA (unidad = 1 Å) ───────────────────────── */

const ATOM_STYLE = {
  H: { r: 0.9, core: 0.2, color: 0xf2f2f2 },
  C: { r: 1.35, core: 0.34, color: 0x8a8f98 },
  N: { r: 1.25, core: 0.33, color: 0x4a7aff },
  O: { r: 1.2, core: 0.32, color: 0xff4a4a },
  P: { r: 1.55, core: 0.4, color: 0xffa83a },
};

/** Par de bases A–T (esquemático) */
export const BASE_PAIR_ATOMS = [
  // timina
  ["N", 0, -2.9],
  ["C", -1.21, -3.6],
  ["N", -1.21, -5.0],
  ["C", 0, -5.7],
  ["C", 1.21, -5.0], // ← átomo protagonista (C5)
  ["C", 1.21, -3.6],
  ["O", 2.28, -2.99],
  ["O", -2.28, -2.99],
  ["C", 2.51, -5.75],
  ["H", 0, -6.78],
  ["H", 0, -1.9],
  ["H", 3.4, -5.4],
  ["H", 2.6, -6.8],
  ["H", 3.15, -5.2],
  // adenina
  ["N", 0, -0.05],
  ["C", -1.21, 0.65],
  ["N", -1.21, 2.05],
  ["C", 0, 2.75],
  ["C", 1.21, 2.05],
  ["C", 1.21, 0.65],
  ["N", 2.37, -0.02],
  ["N", 2.45, 3.0],
  ["C", 1.8, 4.2],
  ["N", 0.55, 3.95],
  ["H", -2.15, 0.11],
  ["H", 2.2, 5.15],
  ["H", 3.25, 0.4],
  ["H", 2.45, -0.95],
  // azúcares / fosfatos (esquema)
  ["C", -2.48, -5.74],
  ["C", -3.9, -6.4],
  ["C", -4.9, -7.7],
  ["O", -3.6, -8.2],
  ["C", -2.6, -7.2],
  ["P", -6.4, -9.9],
  ["O", -7.6, -9.2],
  ["O", -6.1, -11.2],
  ["O", -5.4, -9.0],
  ["C", -0.2, 5.3],
  ["C", -1.3, 6.4],
  ["C", -2.7, 7.0],
  ["O", -1.7, 7.9],
  ["C", -0.6, 7.0],
  ["P", -4.1, 9.6],
  ["O", -5.2, 8.7],
  ["O", -3.9, 11.0],
  ["O", -3.0, 9.0],
];
/** Índice del átomo protagonista en BASE_PAIR_ATOMS */
export const HERO_ATOM_INDEX = 4;

export function buildMoleculeLod() {
  const g = new THREE.Group();
  const atoms = BASE_PAIR_ATOMS.map(([el, x, y]) => ({ el, p: new THREE.Vector3(x, y, 0) }));

  const shellMats = {};
  const coreMats = {};
  const sphere = new THREE.SphereGeometry(1, 24, 16);
  for (const el of Object.keys(ATOM_STYLE)) {
    const st = ATOM_STYLE[el];
    shellMats[el] = new THREE.MeshStandardMaterial({
      color: st.color,
      roughness: 0.25,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    coreMats[el] = new THREE.MeshStandardMaterial({ color: st.color, roughness: 0.3, metalness: 0.1 });
  }
  atoms.forEach((a, i) => {
    if (i === HERO_ATOM_INDEX) return; // lo dibuja el nivel «átomo»
    const st = ATOM_STYLE[a.el];
    const shell = new THREE.Mesh(sphere, shellMats[a.el]);
    shell.scale.setScalar(st.r);
    shell.position.copy(a.p);
    g.add(shell);
    const core = new THREE.Mesh(sphere, coreMats[a.el]);
    core.scale.setScalar(st.core);
    core.position.copy(a.p);
    g.add(core);
  });

  // enlaces
  const stickMat = new THREE.MeshStandardMaterial({ color: 0xbfc6cf, roughness: 0.4, metalness: 0.2 });
  const sticks = [];
  for (let i = 0; i < atoms.length; i++) {
    for (let j = i + 1; j < atoms.length; j++) {
      const a = atoms[i];
      const b = atoms[j];
      const d = a.p.distanceTo(b.p);
      const hasH = a.el === "H" || b.el === "H";
      const hasP = a.el === "P" || b.el === "P";
      const lim = hasH ? 1.3 : hasP ? 1.9 : 1.75;
      if (d > lim || d < 0.5) continue;
      sticks.push(cylBetween(a.p, b.p, 0.1, 0.1, 6));
    }
  }
  if (sticks.length) {
    g.add(
      new THREE.Mesh(
        mergeGeometries(
          sticks.map((s) => {
            const c = s.toNonIndexed();
            c.deleteAttribute("uv");
            return c;
          })
        ),
        stickMat
      )
    );
  }

  // enlaces de hidrógeno (cuentas)
  const hb = [
    [10, 14], // N3–H … N1(A)
    [20, 6], // N6(A)–H … O4
  ];
  const beadGeo = new THREE.SphereGeometry(0.07, 8, 6);
  const beadMat = new THREE.MeshBasicMaterial({ color: 0x9ad7ff });
  for (const [ia, ib] of hb) {
    const a = atoms[ia].p;
    const b = atoms[ib].p;
    for (let k = 1; k <= 5; k++) {
      const bead = new THREE.Mesh(beadGeo, beadMat);
      bead.position.lerpVectors(a, b, k / 6);
      g.add(bead);
    }
  }
  g.userData.tick = (t) => {
    g.rotation.x = 0.02 * Math.sin(t * 0.5);
  };
  return g;
}
