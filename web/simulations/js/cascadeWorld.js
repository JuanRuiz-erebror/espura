/**
 * Cascada continua (origen flotante): UN solo modelo anidado.
 *
 * Cada nivel vive físicamente dentro de su padre (hoja ⊂ árbol ⊂ bosque ⊂ Tierra, …,
 * átomo de C5 ⊂ par de bases ⊂ ADN ⊂ cromatina ⊂ núcleo ⊂ célula ⊂ hoja). No hay fundidos
 * entre «imágenes»: cada nivel se dibuja a su tamaño real y se oculta solo cuando queda fuera
 * del encuadre (por tamaño aparente).
 *
 * Coordenadas: metros en doble precisión (JS). En cada fotograma se resta el punto de enfoque F
 * y se multiplica por K = HALF / V (V = semialtura visible en metros) → el render usa floats
 * pequeños. Hipótesis formalizada, didáctico — no es imagen científica calibrada.
 */
import * as THREE from "three";
import { L_P, LOG10_L_P, LOG10_EARTH_MOON } from "./kernelBridge.js";
import { FieldMode } from "./worldMesh.js";
import { createPlanetSystem, R_EARTH, D_EM } from "./cascadeTerrain.js";
import {
  buildSolarLod,
  buildGalaxyLod,
  buildClusterLod,
  buildUniverseLod,
  buildHeroFilamentLod,
  buildStellarFieldLod,
  heroFilamentPath,
  solarDivePath,
  stellarDivePath,
  LOG10_SOLAR,
  LOG10_GALAXY,
  LOG10_CLUSTER,
  LOG10_UNIVERSE,
  R_CLUSTER,
  R_GAL,
} from "./cascadeCosmos.js";
import { createCascadeTension } from "./cascadeTension.js";
import {
  TREE,
  LEAF_N,
  crownSurfacePoint,
  CELL_ON_LEAF,
  NUC_IN_CELL,
  HERO_H,
  HERO_DIR,
  HERO_ATOM_A,
  HERO_PAIR_X,
  buildForestLod,
  buildTreeLod,
  buildLeafLod,
  buildCellLod,
  buildChromatinLod,
  buildDnaLod,
  buildMoleculeLod,
} from "./cascadeBio.js";
import { buildAtomLod, buildNucleusLod, buildScaleDust } from "./cascadeMicro.js";

const V3 = THREE.Vector3;
export const HALF = 1.905; // tan(fov/2)·D con fov = 45°, D = 4.6
export const CAM_DIST = 4.6;
export const CAM_FOV = 45;

const smooth = THREE.MathUtils.smoothstep;

/** Interpolación componente a componente en espacio log |x| (evita cancelación float64). */
function logLerpVec(out, a, b, t) {
  const u = Math.min(1, Math.max(0, t));
  const comp = (xa, xb) => {
    if (Math.abs(xa) < 1e-30 && Math.abs(xb) < 1e-30) return 0;
    if (Math.abs(xa - xb) / Math.max(Math.abs(xa), Math.abs(xb), 1) < 1e-9) {
      return xa * (1 - u) + xb * u;
    }
    // mismo signo o cruce por 0 → mezcla lineal corta
    if (xa * xb <= 0) return xa * (1 - u) + xb * u;
    const s = Math.sign(xb || xa);
    return s * Math.exp(Math.log(Math.abs(xa)) * (1 - u) + Math.log(Math.abs(xb)) * u);
  };
  out.set(comp(a.x, b.x), comp(a.y, b.y), comp(a.z, b.z));
  return out;
}
const DEG = Math.PI / 180;

function basisQuat(X, Y, Z) {
  const m = new THREE.Matrix4().makeBasis(X, Y, Z);
  return new THREE.Quaternion().setFromRotationMatrix(m);
}
function sph(az, el) {
  return new V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
}

/** Cadena de marcos: origen O (m, mundo) y orientación Q de cada nivel. */
function buildFrames() {
  const F = {};
  const ident = new THREE.Quaternion();

  F.planet = { O: new V3(0, 0, 0), Q: ident.clone() };
  F.forest = { O: new V3(0, 0, 0), Q: ident.clone() };
  F.tree = { O: new V3(0, 0, 0), Q: ident.clone() };

  // hoja: y = normal de la copa, z = «arriba» proyectado, x = y × z
  {
    const n = LEAF_N.clone();
    const Z = new V3(0, 1, 0).addScaledVector(n, -n.y).normalize();
    const Y = n;
    const X = new V3().crossVectors(Y, Z).normalize();
    F.leaf = { O: crownSurfacePoint(LEAF_N), Q: basisQuat(X, Y, Z) };
  }
  const local = (fr, v, mpu) => new V3().copy(v).multiplyScalar(mpu).applyQuaternion(fr.Q).add(fr.O);

  F.cell = {
    O: local(F.leaf, new V3(CELL_ON_LEAF.x, CELL_ON_LEAF.y, CELL_ON_LEAF.z), 0.01),
    Q: F.leaf.Q.clone(),
  };
  F.chromatin = { O: local(F.cell, NUC_IN_CELL, 1e-5), Q: F.leaf.Q.clone() };

  // ADN: eje x local → HERO_DIR (marco de la cromatina)
  {
    const X = HERO_DIR.clone();
    const Y = new V3(0, 1, 0).addScaledVector(X, -X.y).normalize();
    const Z = new V3().crossVectors(X, Y).normalize();
    const rel = basisQuat(X, Y, Z);
    F.dna = {
      O: local(F.chromatin, HERO_H, 1e-6),
      Q: F.chromatin.Q.clone().multiply(rel),
    };
  }

  // molécula: par de bases en x_h; y_mol → dirección del peldaño, z_mol → eje de la hélice
  {
    const xh = HERO_PAIR_X; // nm (peldaño protagonista del linker)
    const th = (2 * Math.PI * xh) / 3.4;
    const Y = new V3(0, Math.cos(th), Math.sin(th));
    const Z = new V3(1, 0, 0);
    const X = new V3().crossVectors(Y, Z).normalize();
    const rel = basisQuat(X, Y, Z);
    const offNm = new V3(xh, 0, 0).addScaledVector(Y, 0.15); // origen de la molécula
    F.molecule = {
      O: local(F.dna, offNm, 1e-9),
      Q: F.dna.Q.clone().multiply(rel),
    };
  }
  F.pairCenter = {
    O: local(F.molecule, new V3(0, -1.5, 0), 1e-10),
    Q: F.molecule.Q.clone(),
  };
  F.atom = { O: local(F.molecule, HERO_ATOM_A, 1e-10), Q: F.molecule.Q.clone() };
  return F;
}

/**
 * Anclas de cámara/enfoque en log₁₀ V (descendente). `F` en metros, `dir` hacia la cámara.
 * `mode`: cómo se mueve F hacia el ancla siguiente (log: suave en log V; lin2: converge ∝ V).
 */
function buildAnchors(FR) {
  const q = (fr, v) => v.clone().normalize().applyQuaternion(fr.Q);
  const LEAF_AZ = Math.atan2(LEAF_N.x, LEAF_N.z);
  const leafDir = new V3(0.18, 1, 0.28);
  const leafUp = new V3(0, 0, 1);
  const dnaDir = new V3(0.15, 0.4, 0.9);
  const dnaAxis = new V3(1, 0, 0).applyQuaternion(FR.dna.Q);
  const dDna = q(FR.dna, dnaDir);
  const molDir = q(FR.molecule, new V3(0.08, 0.1, 1));
  const atomDir = q(FR.molecule, new V3(0.45, 0.3, 0.85));
  const molUp = new V3(0, 1, 0).applyQuaternion(FR.molecule.Q);
  const Y = new V3(0, 1, 0);

  const fil = heroFilamentPath();
  const solar = solarDivePath();
  const stellar = stellarDivePath();
  // a lo largo del filamento (hacia far = cámara detrás del buceo a home)
  const filAlong = (elev) => {
    const h = fil.dir.clone().multiplyScalar(Math.cos(elev));
    h.y += Math.sin(elev);
    return h.normalize();
  };
  // de costado: el filamento cruza el marco y se ve engordar
  const filSide = (elev) => {
    const side = new V3(-fil.dir.z, 0, fil.dir.x).normalize();
    const h = side.multiplyScalar(Math.cos(elev));
    h.y += Math.sin(elev);
    return h.normalize();
  };
  // navegación estelar: mirando hacia el Sol a lo largo del brazo
  const stellarAlong = (elev) => {
    const h = stellar.dir.clone().multiplyScalar(-Math.cos(elev));
    h.y += Math.sin(elev);
    return h.normalize();
  };
  // Sol→Tierra: cámara «detrás» mirando hacia la Tierra (+x)
  const solarAlong = (elev) => {
    const h = solar.dir.clone().multiplyScalar(-Math.cos(elev));
    h.y += Math.sin(elev);
    return h.normalize();
  };
  const solarSide = (elev) => {
    const side = new V3(0, 0, 1);
    const h = side.multiplyScalar(Math.cos(elev));
    h.y += Math.sin(elev);
    return h.normalize();
  };

  const A = [
    {
      id: "universe",
      V: 10 ** LOG10_UNIVERSE,
      F: fil.mid.clone(),
      dir: filAlong(82 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "filament",
      V: 8e23,
      F: fil.approach.clone(),
      dir: filSide(52 * DEG),
      up: Y,
      mode: "log",
    },
    {
      // zoom del mismo filamento (nudos galácticos) — no bola de cúmulo
      id: "cluster",
      V: 10 ** LOG10_CLUSTER,
      F: fil.home.clone().addScaledVector(fil.dir, R_CLUSTER * 2.8),
      dir: filAlong(16 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "filament_near",
      V: 6e21,
      // aún en el filamento, ya se distingue la galaxia home
      F: fil.home.clone().addScaledVector(fil.dir, R_GAL * 2.4),
      dir: filAlong(12 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "galaxy",
      V: 10 ** LOG10_GALAXY,
      // vecindario solar en el disco
      F: stellar.arm.clone(),
      dir: sph(12 * DEG, 52 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "stellar_arm",
      V: 6e18,
      // buceo por el brazo local hacia el Sol
      F: stellar.mid.clone(),
      dir: stellarAlong(38 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "stellar_near",
      V: 4e14,
      // campo de estrellas vecinas; Sol ya visible como faro
      F: stellar.near.clone(),
      dir: stellarAlong(28 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "solar_in",
      V: 1.4e11,
      // llegada desde fuera: Sol ya como disco (no punto)
      F: solar.approach.clone(),
      dir: solarAlong(42 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "solar",
      V: 10 ** LOG10_SOLAR,
      // panorama Sol centro + órbitas (vista semi-cenital)
      F: solar.sun.clone(),
      dir: solarSide(52 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "earthbound",
      V: 9e7,
      // vuelo Sol → Tierra: Tierra ya como disco en el corredor
      F: solar.earthbound.clone(),
      dir: solarAlong(22 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "moonbound",
      V: 5.5e7,
      // Tierra + Luna en el mismo encuadre (vista de costado)
      F: new V3(0.5 * D_EM, -R_EARTH, 0),
      dir: solarSide(30 * DEG),
      up: Y,
      mode: "log",
    },
    {
      id: "planet",
      // encuadre holgado: ambas esferas + hoja de tensión
      V: Math.max(10 ** LOG10_EARTH_MOON, D_EM * 0.85),
      F: new V3(0.5 * D_EM, -R_EARTH, 0),
      dir: solarSide(34 * DEG),
      up: Y,
      mode: "log",
    },
    // Tierra → Amazonia: mismo azimut LEAF_AZ (sin giros laterales)
    {
      id: "earth",
      V: 2.2e6,
      F: new V3(0, 0, 0),
      dir: sph(LEAF_AZ, 48 * DEG),
      up: Y,
      mode: "lin2",
    },
    // descenso monótono al dosel (sin subir F a 40 m y volver a bajar)
    {
      id: "canopy",
      V: 6e2,
      F: new V3(0, 22, 0),
      dir: sph(LEAF_AZ, 34 * DEG),
      up: Y,
      mode: "lin2",
    },
    {
      id: "forest",
      V: 80,
      F: new V3(0, 10, 0),
      dir: sph(LEAF_AZ, 26 * DEG),
      up: Y,
      mode: "lin2",
    },
    // a partir de aquí: F/dir fijos en la hoja → 47–50% solo hace zoom (sin órbita)
    {
      id: "tree",
      V: 5,
      F: FR.leaf.O.clone(),
      dir: q(FR.leaf, leafDir),
      up: new V3().copy(leafUp).applyQuaternion(FR.leaf.Q),
      mode: "lin2",
    },
    {
      id: "twig",
      V: 0.95,
      F: FR.leaf.O.clone(),
      dir: q(FR.leaf, leafDir),
      up: new V3().copy(leafUp).applyQuaternion(FR.leaf.Q),
      mode: "lin2",
    },
    {
      id: "leaf_in",
      V: 0.22,
      F: FR.leaf.O.clone(),
      dir: q(FR.leaf, leafDir),
      up: new V3().copy(leafUp).applyQuaternion(FR.leaf.Q),
      mode: "lin2",
    },
    {
      id: "leaf",
      V: 0.06,
      F: FR.leaf.O.clone(),
      dir: q(FR.leaf, leafDir),
      up: new V3().copy(leafUp).applyQuaternion(FR.leaf.Q),
      mode: "lin2",
    },
    {
      id: "cell",
      V: 3e-5,
      F: FR.cell.O.clone(),
      dir: q(FR.leaf, leafDir),
      up: new V3().copy(leafUp).applyQuaternion(FR.leaf.Q),
      mode: "lin2",
    },
    {
      id: "chromatin",
      V: 4e-6,
      F: FR.chromatin.O.clone(),
      dir: q(FR.leaf, leafDir),
      up: new V3().copy(leafUp).applyQuaternion(FR.leaf.Q),
      mode: "lin2",
    },
    {
      id: "dna",
      V: 8e-9,
      F: FR.dna.O.clone(),
      dir: dDna,
      up: new V3().crossVectors(dDna, dnaAxis).normalize(),
      mode: "lin2",
    },
    { id: "molecule", V: 6e-10, F: FR.pairCenter.O.clone(), dir: molDir, up: molUp, mode: "lin2" },
    { id: "atom", V: 2e-10, F: FR.atom.O.clone(), dir: atomDir, up: molUp, mode: "lin2" },
    { id: "nucleus", V: 4e-15, F: FR.atom.O.clone(), dir: atomDir, up: molUp, mode: "lin2" },
    // fin = malla a encuadre (mismo pico Planck; sin seguir micro-arrastrando)
    { id: "end", V: 10 ** (LOG10_L_P + Math.log10(16)), F: FR.atom.O.clone(), dir: atomDir, up: molUp, mode: "lin2" },
  ];
  for (const a of A) a.log = Math.log10(a.V);
  return A;
}

/** Ventanas de visibilidad por tamaño aparente (V en metros). */
const WINDOWS = {
  universe: [2e24, Infinity],
  filament: [2e21, 6e26],
  cluster: [8e19, 6e23],
  galaxy: [8e14, 4e22],
  stellar: [4e10, 2e19],
  solar: [1.2e7, 8e13],
  planet: [4.4e-4, 1.2e9],
  // bosque 3D cerca del dosel; el polar verde Amazonia sigue de fondo
  forest: [0.04, 220],
  tree: [1.2e-3, 900],
  leaf: [4.7e-6, 8],
  cell: [2.8e-9, 5.7e-3],
  chromatin: [2.8e-10, 5.7e-4],
  dna: [1.4e-11, 2.9e-5],
  molecule: [1.1e-13, 2.3e-7],
  atom: [2.5e-14, 3e-10],
  nucleus: [1e-16, 6e-14],
};


/** Opacidad de un grupo completo (materiales compartidos: se recuerda el valor original). */
function setFade(root, f) {
  if (!root.userData._fade) {
    const mats = new Set();
    root.traverse((o) => {
      if (!o.material) return;
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
    });
    root.userData._fade = [...mats].map((m) => ({ m, o: m.opacity, t: m.transparent, d: m.depthWrite }));
  }
  const ff = Math.min(1, Math.max(0, f));
  for (const { m, o, t, d } of root.userData._fade) {
    m.opacity = o * ff;
    m.transparent = t || ff < 0.999;
    m.depthWrite = d && ff > 0.97;
  }
  root.visible = ff > 0.01;
}

/** Cielo diurno (solo a nivel de suelo). Sin estrellas de fondo. */
function buildSky() {
  const g = new THREE.Group();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(8e4, 40, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: false,
      depthWrite: false,
      depthTest: false,
      uniforms: { uSky: { value: 0 } },
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",
      fragmentShader: `
varying vec3 vP; uniform float uSky;
void main(){
  float h = normalize(vP).y;
  vec3 hor = vec3(0.62, 0.77, 0.90);
  vec3 zen = vec3(0.13, 0.30, 0.62);
  vec3 c = h > 0.0 ? mix(hor, zen, pow(h, 0.55)) : mix(hor, vec3(0.20,0.28,0.30), smoothstep(0.0,-0.25,h));
  gl_FragColor = vec4(c * uSky, uSky);
}`,
    })
  );
  dome.renderOrder = -20;
  dome.frustumCulled = false;
  g.add(dome);
  g.userData.set = (logV, camPos) => {
    g.position.copy(camPos);
    dome.material.uniforms.uSky.value = smooth(logV, -1.8, 0.2) * (1 - smooth(logV, 4.0, 5.4));
    dome.visible = dome.material.uniforms.uSky.value > 0.005;
  };
  return g;
}

/**
 * @param {{ engine: object, world?: object|null, atomField?: object|null }} opts
 */
export function createCascadeWorld({ engine, world = null, atomField = null }) {
  const group = new THREE.Group();
  group.name = "cascadeWorld";

  const FR = buildFrames();
  const ANCH = buildAnchors(FR);

  const planet = createPlanetSystem();
  const tension = createCascadeTension();
  // mismo marco que planeta/cosmo (metros cascada)
  const tensionFrame = new THREE.Group();
  tensionFrame.name = "frame_tension";
  tensionFrame.add(tension.group);
  group.add(tensionFrame);

  const levels = {
    universe: { group: buildUniverseLod(), mpu: 1, fr: FR.planet },
    filament: { group: buildHeroFilamentLod(), mpu: 1, fr: FR.planet },
    cluster: { group: buildClusterLod(), mpu: 1, fr: FR.planet },
    galaxy: { group: buildGalaxyLod(), mpu: 1, fr: FR.planet },
    stellar: { group: buildStellarFieldLod(), mpu: 1, fr: FR.planet },
    solar: { group: buildSolarLod(), mpu: 1, fr: FR.planet },
    planet: { group: planet.group, mpu: 1, fr: FR.planet },
    forest: { group: buildForestLod(), mpu: 1, fr: FR.forest },
    tree: { group: buildTreeLod(), mpu: 1, fr: FR.tree },
    leaf: { group: buildLeafLod(), mpu: 0.01, fr: FR.leaf },
    cell: { group: buildCellLod(), mpu: 1e-5, fr: FR.cell },
    chromatin: { group: buildChromatinLod(), mpu: 1e-6, fr: FR.chromatin },
    dna: { group: buildDnaLod(), mpu: 1e-9, fr: FR.dna },
    molecule: { group: buildMoleculeLod(), mpu: 1e-10, fr: FR.molecule },
    // visual = atomField (misma sim); host vacío
    atom: { group: buildAtomLod(), mpu: 5.29177e-11, fr: FR.atom },
    nucleus: { group: buildNucleusLod(), mpu: 1e-15, fr: FR.atom },
  };
  let atomEmbedded = false;
  for (const [id, lv] of Object.entries(levels)) {
    lv.group.name = `cascade_${id}`;
    // marco (posición/orientación/escala) ≠ contenido (que anima su propia rotación)
    lv.frame = new THREE.Group();
    lv.frame.name = `frame_${id}`;
    lv.frame.add(lv.group);
    group.add(lv.frame);
  }
  const dust = buildScaleDust();
  group.add(dust);
  const sky = buildSky();
  group.add(sky);

  const F = new V3();
  const dirOut = new V3();
  const upOut = new V3();
  const tmp = new V3();
  const _qa = new THREE.Quaternion();
  const _qb = new THREE.Quaternion();
  const _qm = new THREE.Quaternion();
  const _zCam = new V3();
  const _xCam = new V3();
  const _yCam = new V3();
  const _basis = new THREE.Matrix4();
  // suavizado temporal (anti-saltos entre anclas)
  const smF = new V3();
  const smDir = new V3(0, 0, 1);
  const smUp = new V3(0, 1, 0);
  let smReady = false;
  let smLastT = null;

  function dirToQuat(dir, up, outQ) {
    _zCam.copy(dir).normalize();
    tmp.copy(up).addScaledVector(_zCam, -up.dot(_zCam));
    if (tmp.lengthSq() < 1e-10) tmp.set(0, 1, 0).addScaledVector(_zCam, -_zCam.y);
    tmp.normalize();
    _xCam.crossVectors(tmp, _zCam).normalize();
    _yCam.crossVectors(_zCam, _xCam).normalize();
    _basis.makeBasis(_xCam, _yCam, _zCam);
    return outQ.setFromRotationMatrix(_basis);
  }

  function sampleAnchors(logV) {
    const n = ANCH.length;
    if (logV >= ANCH[0].log) {
      F.copy(ANCH[0].F);
      dirOut.copy(ANCH[0].dir);
      upOut.copy(ANCH[0].up);
      return;
    }
    if (logV <= ANCH[n - 1].log) {
      F.copy(ANCH[n - 1].F);
      dirOut.copy(ANCH[n - 1].dir);
      upOut.copy(ANCH[n - 1].up);
      return;
    }
    let i = 0;
    while (i < n - 2 && logV < ANCH[i + 1].log) i++;
    const a = ANCH[i];
    const b = ANCH[i + 1];
    const tl = (a.log - logV) / (a.log - b.log); // 0 en a, 1 en b
    const sm = tl * tl * (3 - 2 * tl);
    // F: siempre log-lerp (continuo a todas las escalas; evita saltos log↔lin)
    logLerpVec(F, a.F, b.F, sm);
    // dir/up: slerp de orientación (sin cortes al cruzar anclas)
    dirToQuat(a.dir, a.up, _qa);
    dirToQuat(b.dir, b.up, _qb);
    _qm.slerpQuaternions(_qa, _qb, sm);
    dirOut.set(0, 0, 1).applyQuaternion(_qm).normalize();
    upOut.set(0, 1, 0).applyQuaternion(_qm).normalize();
  }

  function smoothCameraState(t) {
    const dt = smLastT == null ? 1 / 30 : Math.min(0.1, Math.max(0, t - smLastT));
    smLastT = t;
    // τ≈0.11 s: continua sin retrasar mucho el buceo
    const alpha = 1 - Math.exp(-dt / 0.11);
    if (!smReady) {
      smF.copy(F);
      smDir.copy(dirOut);
      smUp.copy(upOut);
      smReady = true;
      return;
    }
    logLerpVec(tmp, smF, F, alpha);
    smF.copy(tmp);
    smDir.lerp(dirOut, alpha).normalize();
    smUp.lerp(upOut, alpha).normalize();
    F.copy(smF);
    dirOut.copy(smDir);
    upOut.copy(smUp);
  }

  let lastOpacity = -1;
  const out = {
    K: 1,
    F,
    dir: dirOut,
    up: upOut,
    V: 1,
    logV: 0,
    planckScale: 0,
    tension: null,
  };

  /**
   * @param {number} logV  log10 semialtura visible (m)
   * @param {number} t     tiempo (s)
   * @param {number} aspect relación de aspecto de la cámara
   */
  function update(logV, t, aspect = 1.6) {
    const V = 10 ** logV;
    sampleAnchors(logV);
    smoothCameraState(t);
    // Tierra+Luna: ensanchar si el visor es poco apaisado + boost de encuadre
    const fit = 1 + smooth(logV, LOG10_EARTH_MOON - 0.7, LOG10_UNIVERSE) * Math.max(0, 1.85 / Math.max(aspect, 0.4) - 1);
    const emBoost =
      1 +
      0.38 *
        smooth(logV, LOG10_EARTH_MOON - 0.55, LOG10_EARTH_MOON - 0.05) *
        (1 - smooth(logV, LOG10_EARTH_MOON + 0.2, LOG10_EARTH_MOON + 0.85));
    const K = HALF / (V * fit * emBoost);
    out.K = K;
    out.V = V;
    out.logV = logV;

    for (const [id, lv] of Object.entries(levels)) {
      const [vmin, vmax] = WINDOWS[id] ?? [0, Infinity];
      const vis = V >= vmin && V <= vmax;
      lv.frame.visible = vis;
      if (!vis) continue;
      lv.frame.position.copy(lv.fr.O).sub(F).multiplyScalar(K);
      lv.frame.quaternion.copy(lv.fr.Q);
      lv.frame.scale.setScalar(lv.mpu * K);
      lv.group.userData.tick?.(t);
    }
    // los esquemas se disuelven en su detalle atómico (sin saltos)
    setFade(levels.dna.group, smooth(V, 3e-10, 1.6e-9));
    // molécula permanece más tiempo; el átomo entra pequeño encima
    setFade(levels.molecule.group, smooth(V, 2.5e-11, 1.5e-10));
    const hg = levels.chromatin.group.userData.heroGroup;
    if (hg) setFade(hg, smooth(V, 1.5e-8, 6e-8));
    // hoja: epidermis translúcida al llegar a escala de célula
    levels.leaf.group.userData.setFade?.(smooth(V, 4e-5, 2.2e-4));
    // bosque 3D bajo ~200 m; polar Amazonia verde sigue de fondo
    setFade(levels.forest.group, 1 - smooth(V, 50, 200));

    // Átomo = atomField (tamaño Cascada < sim átomo; visible y con fade-in)
    const atomOn = V < 2.5e-10 && V > 3e-14;
    if (atomField) {
      if (atomOn && !atomEmbedded) {
        atomField.attachTo(levels.atom.frame);
        atomField.show({
          n: 2,
          l: 1,
          m: 0,
          protons: 6,
          electrons: 6,
          omega: 14,
        });
        atomField.setDisruption?.(0);
        atomEmbedded = true;
      } else if (!atomOn && atomEmbedded) {
        atomField.hide();
        atomEmbedded = false;
      }
      if (atomEmbedded) {
        // edge0 < edge1 (smoothstep Three.js)
        const growIn = 1 - smooth(logV, Math.log10(4e-11), Math.log10(2.5e-10));
        const fadeOut = smooth(logV, Math.log10(3e-14), Math.log10(1.5e-13));
        const s = 0.55 * (0.35 + 0.65 * growIn) * fadeOut;
        atomField.getRoot().scale.setScalar(Math.max(0.08, s));
        atomField.getRoot().visible = true;
      }
    }
    // núcleo solo cuando el átomo ya es «punto» / se entra en fm
    setFade(levels.nucleus.group, smooth(V, 2e-14, 8e-14) * (1 - smooth(V, 8e-16, 3e-15)));
    // cosmo: mapa → filamento → zoom filamento → galaxia (sin bola de cúmulo)
    setFade(levels.universe.group, smooth(V, 4e24, 2e25));
    // filamento entra al acercarse — no solapa el mapa universo (evita haz)
    setFade(
      levels.filament.group,
      smooth(V, 2e21, 1.2e22) * (1 - smooth(V, 2.5e24, 1.2e25))
    );
    levels.filament.group.userData.setView?.(V);
    // detalle del filamento (id histórico «cluster») solapa y cede a la galaxia
    setFade(
      levels.cluster.group,
      smooth(V, 1.2e20, 5e20) * (1 - smooth(V, 8e22, 4e23))
    );
    setFade(
      levels.galaxy.group,
      smooth(V, 2e15, 1.2e16) * (1 - smooth(V, 4e21, 1.6e22))
    );
    // campo estelar: puente galaxia → Sol
    setFade(
      levels.stellar.group,
      smooth(V, 6e10, 4e11) * (1 - smooth(V, 3e18, 1.5e19))
    );
    // sistema solar
    setFade(
      levels.solar.group,
      smooth(V, 1.8e7, 8e7) * (1 - smooth(V, 2e13, 8e13))
    );
    levels.solar.group.userData.setView?.(V);
    // planeta
    if (levels.planet.frame.visible) planet.update(V, t, K);

    // espacio tensionado solo Tierra–Luna (mismo look que Macro · 2 cuerpos)
    tensionFrame.visible = V > 2e6 && V < 2e8;
    if (tensionFrame.visible) {
      tensionFrame.position.copy(FR.planet.O).sub(F).multiplyScalar(K);
      tensionFrame.quaternion.copy(FR.planet.Q);
      tensionFrame.scale.setScalar(K);
      out.tension = tension.update(V, t, F);
    } else {
      tension.group.visible = false;
      out.tension = null;
    }
    // polvo de escala (paralaje en el vacío entre fm y ℓ_P)
    dust.visible = V < 1.2e-12;
    if (dust.visible) {
      dust.position.copy(FR.atom.O).sub(F).multiplyScalar(K);
      const inA = smooth(logV, -11.6, -12.8);
      const outA = 1 - 0.55 * smooth(logV, -32, -34.2);
      dust.userData.setScale(K, inA * outA * 0.9, t);
    }

    // malla Planck: nace mote y crece al frenar cerca de ℓ_P
    if (world) {
      const scPhys = (L_P * K) / 0.4;
      // ventana más estrecha: la malla «se acerca» cuando la cámara ya va lenta
      const uPl = 1 - smooth(logV, LOG10_L_P - 0.1, -22.5);
      const scFrame = HALF * 0.97;
      // potencia >1 = crece despacio al principio, llena el marco al final
      const scDidactic = uPl > 0.008 ? 0.04 + (scFrame - 0.04) * Math.pow(uPl, 1.55) : 0;
      const sc = Math.min(scFrame * 1.05, Math.max(scPhys, scDidactic));
      out.planckScale = sc;
      const planckOn = uPl > 0.006 && sc > 0.028;
      if (planckOn) {
        const fill = smooth(sc, 0.04, scFrame);
        // Más contraste temprano: la malla se lee antes de llenar el marco
        const op = 0.48 + 0.5 * fill;
        world.setVisible(true);
        if (engine.world) engine.world.visible = true;
        if (Math.abs(op - lastOpacity) > 0.002) {
          world.setField({
            mode: FieldMode.WAVE_SERPENTINE,
            amp: 2.0 + 4.2 * fill,
            k: 1.05 + 1.25 * fill,
            omega: 2.2 + 1.5 * fill,
            colorMode: 2,
            opacity: Math.min(0.98, op),
            nuclear: 0,
          });
          lastOpacity = op;
        }
        if (engine.world) {
          engine.world.scale.setScalar(sc);
          engine.world.position.set(0, 0, 0);
          engine.world.quaternion.identity();
        }
        if (fill > 0.35) {
          levels.nucleus.frame.visible = false;
          if (atomEmbedded) {
            atomField.hide();
            atomEmbedded = false;
          }
        }
      } else {
        world.setVisible(false);
        if (engine.world) {
          // no apagar el Group padre (rompe la sim Planck al salir)
          engine.world.scale.setScalar(1);
        }
        lastOpacity = -1;
      }
    }
    return out;
  }

  function hidePlanck() {
    if (!world) return;
    world.setVisible(false);
    if (engine.world) {
      engine.world.visible = true;
      engine.world.scale.setScalar(1);
      engine.world.position.set(0, 0, 0);
      engine.world.quaternion.identity();
    }
    lastOpacity = -1;
  }

  function releaseAtomField() {
    if (atomField && atomEmbedded) {
      atomField.hide();
      atomEmbedded = false;
    }
  }

  function resetCameraSmooth() {
    smReady = false;
    smLastT = null;
  }

  return {
    group,
    sky,
    update,
    hidePlanck,
    releaseAtomField,
    resetCameraSmooth,
    anchors: ANCH,
    frames: FR,
    levels,
    planet,
    tension,
    TREE,
  };
}
