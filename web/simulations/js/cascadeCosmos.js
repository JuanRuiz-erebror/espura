/**
 * Niveles cosmológicos didácticos (origen = punto Tierra/Amazonia).
 * Distancia comprimida para el marco — no a escala real.
 * Hipótesis formalizada / didáctico.
 */
import * as THREE from "three";
import { rng } from "./cascadeTex.js?v=cascade-planck-wide2";
import { R_EARTH, R_MOON, D_EM } from "./cascadeTerrain.js?v=cascade-planck-wide2";

/** Mismos picos que scaleLadder (locales → evita cache de re-exports). */
export const LOG10_UNIVERSE = Math.log10(3.2e26);
export const LOG10_CLUSTER = Math.log10(2.0e22);
export const LOG10_GALAXY = Math.log10(3.5e20);
export const LOG10_SOLAR = Math.log10(2.2e10);

export const D_SUN = 2.8e10;
export const R_SUN = 3.2e9;
export const R_GAL = 4.5e20;
export const D_GAL_SUN = 2.6e20;
export const R_CLUSTER = 2.5e22;
export const R_UNIVERSE = 4.0e26;

const Y_DOWN = -R_EARTH;

function hash01(i, salt = 0) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Nodos del cúmulo local (coinciden universo ↔ cúmulo). */
export function homeClusterCenter() {
  return new THREE.Vector3(-D_GAL_SUN, Y_DOWN, 0);
}

/**
 * Layout cósmico compartido (determinista):
 * el filamento héroe ES una pared Voronoi entre dos vacíos flanqueantes —
 * no un trazo aparte. Universo / filamento / cúmulo leen la misma geometría.
 */
let _cosmicLayout = null;
export function cosmicWebLayout() {
  if (_cosmicLayout) return _cosmicLayout;
  const home = homeClusterCenter();
  const R = R_UNIVERSE;
  const rand = rng(19);
  // dirección a lo largo del filamento (home → far)
  const dir = new THREE.Vector3(0.91, 0, 0.41).normalize();
  const side = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
  // dos vacíos a ambos lados → la pared |d1−d2| mínima pasa por home
  const wallHalf = R * 0.105;
  /** @type {{x:number,z:number}[]} */
  const voids = [
    {
      x: home.x + side.x * wallHalf + dir.x * R * 0.04,
      z: home.z + side.z * wallHalf + dir.z * R * 0.04,
    },
    {
      x: home.x - side.x * wallHalf + dir.x * R * 0.06,
      z: home.z - side.z * wallHalf + dir.z * R * 0.06,
    },
  ];
  let guard = 0;
  while (voids.length < 38 && guard++ < 8000) {
    const th = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * R * 0.88;
    const x = home.x + Math.cos(th) * rr;
    const z = home.z + Math.sin(th) * rr;
    // no romper la pared héroe: lejos del eje home±dir
    const along = (x - home.x) * dir.x + (z - home.z) * dir.z;
    const lat = (x - home.x) * side.x + (z - home.z) * side.z;
    if (Math.abs(lat) < wallHalf * 0.55 && along > -R * 0.05 && along < R * 0.55) continue;
    let ok = true;
    for (const v of voids) {
      const dx = x - v.x;
      const dz = z - v.z;
      if (dx * dx + dz * dz < (R * 0.15) * (R * 0.15)) {
        ok = false;
        break;
      }
    }
    if (ok) voids.push({ x, z });
  }
  _cosmicLayout = { home, R, voids, dir, side, Y0: home.y, wallHalf };
  return _cosmicLayout;
}

/**
 * Filamento héroe = pared Voronoi del layout (mismo que el mapa).
 * `dir` apunta de home hacia el extremo lejano.
 */
export function heroFilamentPath() {
  const { home, dir, R } = cosmicWebLayout();
  const far = home.clone().addScaledVector(dir, R * 0.48);
  const mid = home.clone().addScaledVector(dir, R * 0.26);
  const approach = home.clone().addScaledVector(dir, R_CLUSTER * 12);
  return { home, far, mid, approach, dir };
}

/** Muestreo a lo largo de la pared héroe (Voronoi voids[0]–voids[1]). */
export function sampleHeroWallPoint(t, rand, radialScale = 1) {
  const { home, dir, side, voids, R, Y0, wallHalf } = cosmicWebLayout();
  const v0 = voids[0];
  const v1 = voids[1];
  // punto base en el eje del filamento
  const base = home.clone().addScaledVector(dir, t * R * 0.48);
  // empujar al centro exacto de la pared entre v0 y v1 (bisector)
  const midV = new THREE.Vector3((v0.x + v1.x) * 0.5, Y0, (v0.z + v1.z) * 0.5);
  const toWall = midV.clone().sub(home);
  const lat0 = toWall.dot(side);
  base.addScaledVector(side, lat0 * (1 - t * 0.15));
  // jitter amplio en la pared (evita haz lineal al densificar)
  const band = R * 0.032 * radialScale * (0.55 + 0.45 * (1 - t));
  const ang = rand() * Math.PI * 2;
  const rr = band * Math.sqrt(-2 * Math.log(Math.max(rand(), 1e-4))) * 0.72;
  base.x += Math.cos(ang) * rr * side.x - Math.sin(ang) * rr * 0.55 * dir.x;
  base.z += Math.cos(ang) * rr * side.z - Math.sin(ang) * rr * 0.55 * dir.z;
  base.y = Y0 + (rand() - 0.5) * band * 0.85;
  return base;
}

/**
 * Camino de buceo galaxia local → Sol → Tierra–Luna.
 * Sol en (−D_SUN, y, 0); Tierra en x≈0; Luna a +D_EM en x.
 */
export function solarDivePath() {
  const y = Y_DOWN;
  const sun = new THREE.Vector3(-D_SUN, y, 0);
  const earth = new THREE.Vector3(0, y, 0);
  const moon = new THREE.Vector3(D_EM, y, 0);
  const dir = earth.clone().sub(sun).normalize(); // −x → +x (Sol → Tierra)
  // fuera del sistema, más allá del Sol (opuesto a la Tierra)
  const outer = sun.clone().addScaledVector(dir, -D_SUN * 3.4);
  // entrada: foco en el Sol
  const approach = sun.clone().addScaledVector(dir, -D_SUN * 0.35);
  // panorama: entre Sol y Tierra (órbita terrestre a la vista)
  const overview = sun.clone().addScaledVector(dir, D_SUN * 0.55);
  // vuelo a lo largo del corredor: a ~45 R⊕ de la Tierra (disco ya legible)
  const earthbound = earth.clone().addScaledVector(dir, -R_EARTH * 45);
  // empalme Tierra–Luna (antes del LOD planeta)
  const moonbound = earth.clone().addScaledVector(dir, D_EM * 0.42);
  return { sun, earth, moon, dir, outer, approach, overview, earthbound, moonbound };
}

/** Sistema solar: Sol + planetas + Tierra–Luna + corredor de buceo. */
export function buildSolarLod() {
  const g = new THREE.Group();
  const path = solarDivePath();
  const sunPos = path.sun;

  // Sol (sin halo/corona — el «disco» anterior confundía)
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(R_SUN, 64, 48),
    new THREE.MeshBasicMaterial({ color: 0xffe8b0 })
  );
  sun.position.copy(sunPos);
  g.add(sun);

  // Sistema: órbitas + planetas alrededor del Sol (Tierra en el corredor de buceo)
  const planets = [
    { d: 0.39, r: 0.38, c: 0xb0b0b0, name: "mercury" },
    { d: 0.72, r: 0.55, c: 0xe8c080, name: "venus" },
    { d: 1.0, r: 0.62, c: 0x4a90d9, name: "earth", earth: true },
    { d: 1.52, r: 0.42, c: 0xc45a3a, name: "mars" },
    { d: 3.2, r: 1.8, c: 0xd4a878, name: "jupiter" },
    { d: 4.6, r: 1.45, c: 0xe8d0a0, name: "saturn" },
  ];
  const ringMat = new THREE.LineBasicMaterial({
    color: 0x7a90a0,
    transparent: true,
    opacity: 0.45,
  });
  const earthRingMat = new THREE.LineBasicMaterial({
    color: 0x8ed0ff,
    transparent: true,
    opacity: 0.7,
  });
  for (const p of planets) {
    const rad = p.d * D_SUN;
    const pts = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pts.push(new THREE.Vector3(sunPos.x + Math.cos(a) * rad, Y_DOWN, Math.sin(a) * rad));
    }
    g.add(
      new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(pts),
        p.earth ? earthRingMat : ringMat
      )
    );
    if (p.earth) {
      const earthProxy = new THREE.Mesh(
        new THREE.SphereGeometry(R_EARTH * 2.2, 40, 28),
        new THREE.MeshBasicMaterial({ color: 0x3a8ec8 })
      );
      earthProxy.position.copy(path.earth);
      g.add(earthProxy);
      const moonProxy = new THREE.Mesh(
        new THREE.SphereGeometry(R_MOON * 2.0, 24, 18),
        new THREE.MeshBasicMaterial({ color: 0xb8b0a4 })
      );
      moonProxy.position.copy(path.moon);
      g.add(moonProxy);
      continue;
    }
    const phase = p.d < 1 ? 0 : hash01(p.d * 10, 1) * Math.PI * 1.7;
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(Math.max(R_EARTH * p.r, R_EARTH * 0.35), 22, 16),
      new THREE.MeshBasicMaterial({ color: p.c })
    );
    body.position.set(sunPos.x + Math.cos(phase) * rad, Y_DOWN, Math.sin(phase) * rad);
    g.add(body);
  }

  // polvo fino (pocos puntos; sin disco/halo)
  const ZN = 1800;
  const zpos = new Float32Array(ZN * 3);
  for (let i = 0; i < ZN; i++) {
    const u = Math.pow(hash01(i, 2), 0.6);
    const rad = D_SUN * (0.5 + 4.8 * u);
    const a = hash01(i, 3) * Math.PI * 2;
    const yj = (hash01(i, 4) - 0.5) * D_SUN * 0.03;
    zpos[i * 3] = sunPos.x + Math.cos(a) * rad;
    zpos[i * 3 + 1] = Y_DOWN + yj;
    zpos[i * 3 + 2] = Math.sin(a) * rad;
  }
  const zGeo = new THREE.BufferGeometry();
  zGeo.setAttribute("position", new THREE.BufferAttribute(zpos, 3));
  g.add(
    new THREE.Points(
      zGeo,
      new THREE.PointsMaterial({
        color: 0xa8b0c0,
        size: 0.9,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      })
    )
  );

  g.userData.tick = () => {};
  g.userData.setView = () => {};
  return g;
}

/**
 * Vía Láctea más realista: barra central, 4 brazos, carriles de polvo,
 * bulbo, regiones HII, disco grueso/fino.
 */
export function buildGalaxyLod() {
  const g = new THREE.Group();
  const center = homeClusterCenter();
  const rand = rng(42);

  // ── bulbo (elipsoide cálido)
  const bulge = new THREE.Mesh(
    new THREE.SphereGeometry(1, 40, 28),
    new THREE.MeshBasicMaterial({
      color: 0xffd9a8,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
  );
  bulge.position.copy(center);
  bulge.scale.set(R_GAL * 0.055, R_GAL * 0.038, R_GAL * 0.055);
  g.add(bulge);
  const bulgeGlow = new THREE.Mesh(
    new THREE.SphereGeometry(1, 28, 20),
    new THREE.MeshBasicMaterial({
      color: 0xffc878,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    })
  );
  bulgeGlow.position.copy(center);
  bulgeGlow.scale.set(R_GAL * 0.09, R_GAL * 0.06, R_GAL * 0.09);
  g.add(bulgeGlow);

  // ── barra
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(R_GAL * 0.22, R_GAL * 0.018, R_GAL * 0.05),
    new THREE.MeshBasicMaterial({
      color: 0xffe2b8,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    })
  );
  bar.position.copy(center);
  bar.rotation.y = 0.35;
  g.add(bar);

  // ── estrellas: disco + brazos
  const N = 28000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const cBulge = new THREE.Color(0xffe0b0);
  const cDisk = new THREE.Color(0xfff2d8);
  const cArm = new THREE.Color(0xa8d0ff);
  const cYoung = new THREE.Color(0x70b8ff);
  const cHii = new THREE.Color(0xff6a9a);
  const cDust = new THREE.Color(0x2a1810);

  for (let i = 0; i < N; i++) {
    const kind = rand();
    let r;
    let th;
    let z;
    let c;
    if (kind < 0.12) {
      // bulbo
      const u = rand();
      r = R_GAL * 0.08 * Math.pow(u, 0.55);
      th = rand() * Math.PI * 2;
      z = (rand() - 0.5) * R_GAL * 0.05 * Math.exp(-r / (R_GAL * 0.04));
      c = cBulge;
    } else if (kind < 0.78) {
      // brazos espirales logarítmicos (4)
      const arm = Math.floor(rand() * 4);
      const u = rand();
      r = R_GAL * (0.12 + 0.86 * Math.pow(u, 0.72));
      const pitch = 0.22;
      const spiral = arm * (Math.PI / 2) + Math.log(Math.max(0.12, r / (R_GAL * 0.12))) / pitch;
      const scatter = (rand() - 0.5) * (0.12 + 0.25 * (r / R_GAL));
      th = spiral + scatter + 0.35; // alineado con la barra
      z = (rand() - 0.5) * R_GAL * 0.018 * Math.exp(-r / (R_GAL * 0.45));
      const young = rand() > 0.82;
      c = young ? cYoung : rand() > 0.55 ? cArm : cDisk;
      if (rand() > 0.97) c = cHii;
    } else if (kind < 0.9) {
      // disco suave interbrazo
      r = R_GAL * Math.pow(rand(), 0.55);
      th = rand() * Math.PI * 2;
      z = (rand() - 0.5) * R_GAL * 0.012 * Math.exp(-r / (R_GAL * 0.5));
      c = cDisk.clone().multiplyScalar(0.55 + 0.45 * rand());
    } else {
      // carril de polvo (oscuro, cerca del plano)
      const arm = Math.floor(rand() * 4);
      const u = rand();
      r = R_GAL * (0.2 + 0.7 * Math.pow(u, 0.7));
      const pitch = 0.22;
      th = arm * (Math.PI / 2) + Math.log(Math.max(0.2, r / (R_GAL * 0.2))) / pitch + 0.35;
      th += (rand() - 0.5) * 0.08;
      z = (rand() - 0.5) * R_GAL * 0.006;
      c = cDust;
    }
    pos[i * 3] = center.x + Math.cos(th) * r;
    pos[i * 3 + 1] = center.y + z;
    pos[i * 3 + 2] = center.z + Math.sin(th) * r;
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size: 1.35,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  stars.frustumCulled = false;
  g.add(stars);

  // ── polvo: anillo oscuro semi-transparente
  const dustDisk = new THREE.Mesh(
    new THREE.RingGeometry(R_GAL * 0.18, R_GAL * 0.92, 128),
    new THREE.MeshBasicMaterial({
      color: 0x1a1008,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  dustDisk.rotation.x = -Math.PI / 2;
  dustDisk.position.copy(center);
  g.add(dustDisk);

  // sin marcador Sol aquí (evita bola amarilla + haz en el paso galaxia→solar)
  g.userData.tick = (t) => {
    dustDisk.rotation.z = t * 0.0008;
  };
  return g;
}

/**
 * Filamento héroe = pared Voronoi (muestreo denso).
 * Sin bola al final: el camino es filamento → más zoom → galaxia.
 */
export function buildHeroFilamentLod() {
  const g = new THREE.Group();
  const rand = rng(44);
  const N = 32000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const cCore = new THREE.Color(0xf2f4f8);
  const cFil = new THREE.Color(0x8eb4d8);

  // cuerpo del filamento = pared ancha (mismo look que el resto del web)
  let k = 0;
  for (; k < Math.floor(N * 0.78); k++) {
    const t = rand(); // uniforme: sin haz hacia home
    const p = sampleHeroWallPoint(t, rand, 1.15 + 0.35 * rand());
    pos[k * 3] = p.x;
    pos[k * 3 + 1] = p.y;
    pos[k * 3 + 2] = p.z;
    const c = cFil.clone().lerp(cCore, 0.12 + 0.28 * rand());
    const wt = 0.32 + 0.38 * rand();
    col[k * 3] = c.r * wt;
    col[k * 3 + 1] = c.g * wt;
    col[k * 3 + 2] = c.b * wt;
  }

  // nudos = galaxias a lo largo del filamento (no un cúmulo esférico)
  for (let gals = 0; gals < 48 && k < N - 40; gals++) {
    const t = 0.08 + rand() * 0.88;
    const center = sampleHeroWallPoint(t, rand, 0.22);
    const nPts = 22 + Math.floor(rand() * 28);
    const rad = R_GAL * (0.04 + rand() * 0.09);
    const flatten = 0.22 + rand() * 0.2;
    for (let j = 0; j < nPts && k < N; j++, k++) {
      const th = rand() * Math.PI * 2;
      const rr = rad * Math.pow(rand(), 0.4);
      pos[k * 3] = center.x + Math.cos(th) * rr;
      pos[k * 3 + 1] = center.y + (rand() - 0.5) * rad * flatten;
      pos[k * 3 + 2] = center.z + Math.sin(th) * rr * 0.75;
      const b = 0.58 + 0.42 * (1 - rr / rad);
      col[k * 3] = b;
      col[k * 3 + 1] = b * 0.97;
      col[k * 3 + 2] = b * 0.9;
    }
  }
  while (k < N) {
    const p = sampleHeroWallPoint(rand(), rand, 0.7);
    pos[k * 3] = p.x;
    pos[k * 3 + 1] = p.y;
    pos[k * 3 + 2] = p.z;
    col[k * 3] = 0.45;
    col[k * 3 + 1] = 0.55;
    col[k * 3 + 2] = 0.7;
    k++;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size: 1.85,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  pts.frustumCulled = false;
  g.add(pts);
  g.userData.setView = () => {};
  return g;
}

/**
 * «Cluster» LOD = zoom del mismo filamento (nudos galácticos),
 * no una bola NFW. Narrativa: universo → filamento → detalle → galaxia home.
 */
export function buildClusterLod() {
  const g = new THREE.Group();
  const { dir, side } = cosmicWebLayout();
  const rand = rng(99);
  const bin = new THREE.Vector3().crossVectors(dir, side).normalize();

  const N = 22000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);

  // tramo cercano del filamento — pared ancha, sin eje brillante
  let idx = 0;
  const N_FIL = 9000;
  for (; idx < N_FIL; idx++) {
    const t = rand() * 0.55;
    const p = sampleHeroWallPoint(t, rand, 1.05 + 0.4 * rand());
    pos[idx * 3] = p.x;
    pos[idx * 3 + 1] = p.y;
    pos[idx * 3 + 2] = p.z;
    const b = 0.28 + 0.38 * rand();
    col[idx * 3] = b * 0.85;
    col[idx * 3 + 1] = b * 0.92;
    col[idx * 3 + 2] = b;
  }

  // galaxias = discos aplanados EN el filamento (espaciadas hacia home)
  const nGals = 28;
  for (let h = 0; h < nGals && idx < N - 80; h++) {
    const t = (h / (nGals - 1)) * 0.42;
    const center = sampleHeroWallPoint(t, rand, 0.12);
    // jitter leve transversal (sigue siendo pared, no bola)
    center.addScaledVector(side, (rand() - 0.5) * R_GAL * 0.08);
    center.addScaledVector(bin, (rand() - 0.5) * R_GAL * 0.05);
    const isHome = h === 0;
    const nPts = isHome ? 420 : 70 + Math.floor(rand() * 110);
    const rad = R_GAL * (isHome ? 0.42 : 0.07 + rand() * 0.12);
    const tilt = (rand() - 0.5) * 0.5;
    for (let j = 0; j < nPts && idx < N; j++, idx++) {
      const th = rand() * Math.PI * 2;
      const rr = rad * Math.pow(rand(), isHome ? 0.55 : 0.4);
      // disco en el plano filamento (dir × side) + bin fino
      const x = Math.cos(th) * rr;
      const z = Math.sin(th) * rr;
      const y = (rand() - 0.5) * rad * (isHome ? 0.12 : 0.2);
      pos[idx * 3] =
        center.x + side.x * x + dir.x * z * 0.35 + bin.x * y + dir.x * tilt * y;
      pos[idx * 3 + 1] = center.y + y + side.y * x;
      pos[idx * 3 + 2] =
        center.z + side.z * x + dir.z * z * 0.35 + bin.z * y + dir.z * tilt * y;
      const b = isHome
        ? 0.55 + 0.45 * Math.exp(-(rr * rr) / (rad * rad * 0.35))
        : 0.5 + 0.5 * (1 - rr / rad);
      col[idx * 3] = b;
      col[idx * 3 + 1] = b * (isHome ? 0.94 : 0.96);
      col[idx * 3 + 2] = b * (isHome ? 0.82 : 0.9);
    }
  }

  while (idx < N) {
    const t = rand() * 0.5;
    const p = sampleHeroWallPoint(t, rand, 0.55);
    pos[idx * 3] = p.x;
    pos[idx * 3 + 1] = p.y;
    pos[idx * 3 + 2] = p.z;
    col[idx * 3] = 0.28;
    col[idx * 3 + 1] = 0.34;
    col[idx * 3 + 2] = 0.42;
    idx++;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.add(
    new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 1.55,
        sizeAttenuation: false,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    )
  );
  return g;
}

/**
 * Universo observable ≈ cosmic web Voronoi (mismos voids que el filamento héroe).
 * Sin trazo aparte: el camino de buceo es una pared ya existente.
 */
export function buildUniverseLod() {
  const g = new THREE.Group();
  const { home, R, voids, Y0 } = cosmicWebLayout();
  const rand = rng(19);

  const nearest2 = (x, z) => {
    let i1 = 0;
    let i2 = 0;
    let d1 = Infinity;
    let d2 = Infinity;
    for (let i = 0; i < voids.length; i++) {
      const dx = x - voids[i].x;
      const dz = z - voids[i].z;
      const d = dx * dx + dz * dz;
      if (d < d1) {
        d2 = d1;
        i2 = i1;
        d1 = d;
        i1 = i;
      } else if (d < d2) {
        d2 = d;
        i2 = i;
      }
    }
    return { i1, i2, d1: Math.sqrt(d1), d2: Math.sqrt(d2) };
  };

  const MAX = 140000;
  const pos = new Float32Array(MAX * 3);
  const col = new Float32Array(MAX * 3);
  let pi = 0;
  const cFil = new THREE.Color(0x6a9cc8);
  const cFilHot = new THREE.Color(0xd8e6f2);
  const cNode = new THREE.Color(0xffffff);
  const cRim = new THREE.Color(0xa8b8c8);

  const pushP = (x, y, z, cr, cg, cb, w = 1) => {
    if (pi >= MAX) return;
    pos[pi * 3] = x;
    pos[pi * 3 + 1] = y;
    pos[pi * 3 + 2] = z;
    col[pi * 3] = cr * w;
    col[pi * 3 + 1] = cg * w;
    col[pi * 3 + 2] = cb * w;
    pi++;
  };

  const wallBand = R * 0.022;
  const samples = 240000;
  /** @type {THREE.Vector3[]} */
  const junctions = [];

  for (let s = 0; s < samples && pi < MAX * 0.78; s++) {
    const th = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * R * 0.97;
    const x = home.x + Math.cos(th) * rr;
    const z = home.z + Math.sin(th) * rr;
    const { d1, d2, i1, i2 } = nearest2(x, z);
    const gap = Math.abs(d1 - d2);
    if (gap > wallBand) continue;

    let d3 = Infinity;
    for (let i = 0; i < voids.length; i++) {
      if (i === i1 || i === i2) continue;
      const dx = x - voids[i].x;
      const dz = z - voids[i].z;
      const d = Math.sqrt(dx * dx + dz * dz);
      if (d < d3) d3 = d;
    }
    // nodo = triple encuentro de paredes (sin marcar pared héroe)
    const isNode = Math.abs(d3 - d1) < wallBand * 1.35;

    const prox = 1 - gap / wallBand;
    const y = Y0 + (rand() - 0.5) * R * 0.012 * (0.4 + prox);
    const jx = (rand() - 0.5) * wallBand * 0.55;
    const jz = (rand() - 0.5) * wallBand * 0.55;

    // todas las paredes Voronoi iguales — sin corredor brillante
    if (isNode) {
      const c = cFilHot.clone().lerp(cNode, 0.55 + 0.45 * prox);
      pushP(x + jx * 0.3, y, z + jz * 0.3, c.r, c.g, c.b, 0.7 + 0.3 * prox);
      if (rand() > 0.9 && junctions.length < 100) junctions.push(new THREE.Vector3(x, Y0, z));
    } else {
      const c = cFil.clone().lerp(cFilHot, prox * 0.85);
      pushP(x + jx, y, z + jz, c.r, c.g, c.b, 0.25 + 0.7 * prox);
    }
  }

  junctions.push(home.clone());
  for (let i = 0; i < junctions.length; i++) {
    const n = junctions[i];
    const isHome = i === junctions.length - 1;
    const rad = R * (isHome ? 0.03 : 0.012 + 0.01 * hash01(i, 3));
    const count = isHome ? 3200 : 600 + Math.floor(hash01(i, 4) * 600);
    for (let k = 0; k < count && pi < MAX; k++) {
      const ang = rand() * Math.PI * 2;
      const rr = rad * Math.pow(rand(), 0.5);
      const core = 1 - rr / rad;
      pushP(
        n.x + Math.cos(ang) * rr,
        Y0 + (rand() - 0.5) * rad * 0.25,
        n.z + Math.sin(ang) * rr,
        1,
        1,
        1,
        0.45 + 0.55 * core
      );
    }
  }

  for (let i = 0; i < 8000 && pi < MAX; i++) {
    const th = (i / 8000) * Math.PI * 2;
    const rr = R * (0.988 + rand() * 0.012);
    pushP(
      home.x + Math.cos(th) * rr,
      Y0 + (rand() - 0.5) * R * 0.006,
      home.z + Math.sin(th) * rr,
      cRim.r,
      cRim.g,
      cRim.b,
      0.35 + rand() * 0.4
    );
  }

  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute("position", new THREE.BufferAttribute(pos.subarray(0, pi * 3), 3));
  gGeo.setAttribute("color", new THREE.BufferAttribute(col.subarray(0, pi * 3), 3));
  const web = new THREE.Points(
    gGeo,
    new THREE.PointsMaterial({
      size: 1.65,
      sizeAttenuation: false,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  web.frustumCulled = false;
  web.name = "cosmicWeb";
  g.add(web);
  return g;
}

/**
 * Campo estelar local: navegación galaxia → Sol entre estrellas vecinas.
 * Unidades comprimidas; Sol en (−D_SUN, y, 0).
 */
export function buildStellarFieldLod() {
  const g = new THREE.Group();
  const rand = rng(61);
  const sun = solarDivePath().sun;
  const N = 28000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  // radio del campo local (~ brazo → vecindario solar)
  const R_FIELD = D_GAL_SUN * 0.045;

  for (let i = 0; i < N; i++) {
    // más densidad hacia el Sol (buceo)
    const u = Math.pow(rand(), 0.7);
    const rad = R_FIELD * (0.02 + 0.98 * u);
    const th = rand() * Math.PI * 2;
    const ph = Math.acos(2 * rand() - 1);
    // elipsoide aplastado (disco galáctico local)
    const x = sun.x + rad * Math.sin(ph) * Math.cos(th);
    const y = sun.y + rad * Math.cos(ph) * 0.12;
    const z = sun.z + rad * Math.sin(ph) * Math.sin(th);
    pos[i * 3] = x;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = z;
    const nearSun = 1 - Math.min(1, Math.hypot(x - sun.x, z - sun.z) / R_FIELD);
    const temp = rand();
    let r;
    let gch;
    let b;
    if (temp < 0.15) {
      r = 0.55;
      gch = 0.7;
      b = 1;
    } else if (temp < 0.55) {
      r = 1;
      gch = 0.96;
      b = 0.88;
    } else if (temp < 0.85) {
      r = 1;
      gch = 0.82;
      b = 0.55;
    } else {
      r = 1;
      gch = 0.55;
      b = 0.4;
    }
    const w = 0.35 + 0.65 * nearSun * nearSun;
    col[i * 3] = r * w;
    col[i * 3 + 1] = gch * w;
    col[i * 3 + 2] = b * w;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.add(
    new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 1.25,
        sizeAttenuation: false,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    )
  );
  // Sol solo en LOD solar (aquí no hay esfera amarilla)
  return g;
}

/** Camino de buceo a través del campo estelar local. */
export function stellarDivePath() {
  const sun = solarDivePath().sun;
  const home = homeClusterCenter();
  const dir = sun.clone().sub(home).normalize(); // desde centro galáctico → Sol
  const arm = sun.clone().addScaledVector(dir, -D_GAL_SUN * 0.035);
  const mid = sun.clone().addScaledVector(dir, -D_GAL_SUN * 0.012);
  const near = sun.clone().addScaledVector(dir, -D_SUN * 80);
  return { sun, home, dir, arm, mid, near };
}
