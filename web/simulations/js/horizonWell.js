import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  spacePressure as tuepSpacePressure,
  lapseFromPressure as tuepLapse,
} from "./kernelBridge.js";

/**
 * Agujero negro didáctico TUEP — vista partida (hipotético):
 * · Izquierda / Planck (capa 0): malla 2D + horizonte; trenes parabólicos
 *   (ápice bajo la barra) + α frena el ascenso; zoom solo panel izq.
 * · Derecha / Macro (capa 1): RT Schwarzschild esquemático
 *   d²x/dλ²≈−(3/2)Rₛ x/r³ → r_ph=1.5 Rₛ; órbita/zoom solo panel der.
 * Lapso α = √(P_esp/P₀) vía kernel (Eq. 13–16). Didáctico — no integrador RG. ẋ_v=0.
 */
export function createHorizonWell(engine) {
  // ——— MACRO (capa 1, derecha) ———
  const MACRO_LAYER = 1;
  const macro = new THREE.Group();
  macro.visible = false;
  engine.root.add(macro);

  const RS = 1.05;
  const uniforms = {
    uTime: { value: 0 },
    uMass: { value: 2.35 },
    uRs: { value: RS },
  };

  // Horizonte: el disco cercano puede pasar por delante (depth real)
  const darkCore = new THREE.Mesh(
    new THREE.SphereGeometry(RS, 64, 48),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      depthTest: true,
      depthWrite: true,
    })
  );
  darkCore.renderOrder = 0;
  macro.add(darkCore);

  const rim = new THREE.Mesh(
    new THREE.SphereGeometry(RS * 1.008, 48, 36),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      vertexShader: /* glsl */ `
varying vec3 vN; varying vec3 vW;
void main() {
  vN = normalize(normalMatrix * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,
      fragmentShader: /* glsl */ `
varying vec3 vN; varying vec3 vW;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - max(dot(normalize(vN), V), 0.0), 4.2);
  if (fres < 0.12) discard;
  gl_FragColor = vec4(vec3(0.3, 0.4, 0.5) * fres, fres * 0.28);
}
`,
    })
  );
  rim.renderOrder = 21;
  macro.add(rim);

  // Mapa presión / subpresión (como 2 cuerpos, un solo valle)
  const planeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: uniforms.uTime,
      uMass: uniforms.uMass,
      uRs: uniforms.uRs,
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
uniform float uMass;
uniform float uRs;
varying vec2 vXy;
void main() {
  float r = length(vXy) + 1e-4;
  float fade = 1.0 - smoothstep(4.6, 5.2, r);
  if (fade < 0.02) discard;
  float under = uMass / (r + 0.2);
  under *= 0.92 + 0.08 * sin(uTime * 1.3 + r * 1.5);
  float dens = clamp(under * 0.36, 0.0, 1.3);
  float cliff = 1.0 - smoothstep(uRs * 0.95, uRs * 1.4, r);
  dens = max(dens, cliff * 0.9);

  vec3 pressC = vec3(0.55, 0.32, 0.16);
  vec3 midC = vec3(0.2, 0.36, 0.46);
  vec3 underC = vec3(0.35, 0.88, 1.0);
  vec3 deepC = vec3(0.02, 0.04, 0.07);

  vec3 col = mix(pressC, midC, smoothstep(0.0, 0.4, dens));
  col = mix(col, underC, smoothstep(0.35, 1.0, dens) * (1.0 - cliff * 0.6));
  col = mix(col, deepC, cliff);

  // Plano de presión más tenue: el RT del disco/lente manda
  float a = fade * (0.1 + 0.28 * dens) + cliff * 0.08;
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.45));
}
`,
  });
  const plane = new THREE.Mesh(new THREE.CircleGeometry(5.15, 96), planeMat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.y = -0.04;
  macro.add(plane);

  // Disco + lente: SOLO ray-tracer (sin malla euclídea que tape la lente)
  const R_IN = RS * 1.2;
  const R_OUT = RS * 3.9;
  // b_crit / Rs = 3√3/2 ≈ 2.598076 (captura vs deflexión; fotón circular r=1.5 Rs)
  const B_CRIT_OVER_RS = 2.59807621135;

  const lensUniforms = {
    uTime: uniforms.uTime,
    uRs: { value: RS },
    uRin: { value: R_IN },
    uRout: { value: R_OUT },
    uCamPos: { value: new THREE.Vector3(0.35, 1.15, 8.4) },
    uDiskAng: { value: 0 },
  };

  /**
   * Esfera BackSide: cada fragmento = geodésica nula desde la cámara.
   * Ecuación didáctica (Schwarzschild, coords quasi-cartesianas):
   *   d²x / dλ² = −(3/2) Rs · x / r³
   * ⇒ órbita circular de fotones en r_ph = 1.5 Rs; b_c = (3√3/2) Rs.
   * Disco fino y=0; hasta 3 cortes (primaria + secundaria + terciaria débil).
   * Sin disco geométrico encima: la lente es la imagen.
   */
  const rayMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    side: THREE.BackSide,
    blending: THREE.NormalBlending,
    uniforms: lensUniforms,
    vertexShader: /* glsl */ `
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,
    fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uRs;
uniform float uRin;
uniform float uRout;
uniform vec3 uCamPos;
uniform float uDiskAng;
varying vec3 vW;

vec3 diskColor(float rho, float phi) {
  float u = clamp((rho - uRin) / max(1e-4, uRout - uRin), 0.0, 1.0);
  float spiral = 0.55 + 0.45 * sin(phi * 3.0 - log(rho + 0.2) * 4.2 - uTime * 1.6);
  float turb = 0.5 + 0.5 * sin(phi * 9.0 + rho * 4.0 - uTime * 0.8);
  vec3 hot = vec3(1.0, 0.9, 0.72);
  vec3 warm = vec3(1.0, 0.5, 0.14);
  vec3 cool = vec3(0.45, 0.12, 0.04);
  vec3 col = mix(hot, warm, smoothstep(0.0, 0.38, u));
  col = mix(col, cool, smoothstep(0.42, 1.0, u));
  col *= (1.25 - 0.5 * u) * (0.75 + 0.4 * spiral * turb);
  return col;
}

void main() {
  // cameraPosition = cámara del pass actual (inset); uCamPos de respaldo
  vec3 ro = cameraPosition;
  vec3 rd = normalize(vW - ro);

  // Parámetro de impacto b = |r × v| / |v| (inicial); b_c = (3√3/2) Rs
  float b = length(cross(ro, rd));
  float bCrit = 2.59807621135 * uRs;

  vec3 pos = ro;
  vec3 vel = rd; // |vel|≈1 al inicio; NO renormalizar (λ afín)
  vec3 col = vec3(0.0);
  float alpha = 0.0;
  float yPrev = pos.y;
  int hits = 0;
  float photonGlow = 0.0;

  // Integración de la geodésica nula (más pasos → arcos secundarios)
  for (int i = 0; i < 220; i++) {
    float r2 = dot(pos, pos);
    float r = sqrt(max(r2, 1e-8));
    if (r < uRs * 1.001) {
      col = mix(col, vec3(0.0), 1.0 - alpha);
      alpha = 1.0;
      break;
    }
    // Escapa al infinito (tras posible órbita parcial)
    if (r > 55.0 && dot(pos, vel) > 0.0) break;

    float photonR = 1.5 * uRs;
    // Paso afín más fino cerca de r_ph (donde nace el arco)
    float step = clamp(r * 0.02, 0.006, 0.16);
    if (r < photonR * 2.8) step *= 0.55;
    if (r < photonR * 1.35) step *= 0.7;

    // d²x/dλ² = −(3/2) Rs · x / r³  ⇒  r_ph = 1.5 Rs
    vec3 acc = -(1.5 * uRs) * pos / (r2 * r);
    vec3 vel0 = vel;
    vel += acc * step;
    pos += 0.5 * (vel0 + vel) * step;

    // Corte ecuador → disco (0 primaria, 1 secundaria/arco, 2 terciaria)
    if (hits < 3 && yPrev * pos.y <= 0.0 && abs(yPrev) + abs(pos.y) > 1e-6) {
      float tHit = clamp(yPrev / (yPrev - pos.y + 1e-9), 0.0, 1.0);
      vec3 prev = pos - 0.5 * (vel0 + vel) * step;
      vec3 hit = mix(prev, pos, tHit);
      float rho = length(hit.xz);
      if (rho > uRin && rho < uRout) {
        float phi = atan(hit.z, hit.x) - uDiskAng;
        vec3 dc = diskColor(rho, phi);
        float zf = sqrt(max(0.08, 1.0 - uRs / max(rho, uRs * 1.08)));
        dc *= zf;
        // Imagen secundaria casi tan brillante (efecto Interstellar didáctico)
        float aHit = hits == 0 ? 0.97 : (hits == 1 ? 0.93 : 0.58);
        col += (1.0 - alpha) * aHit * dc;
        alpha += (1.0 - alpha) * aHit;
        hits++;
        // No cortar tras el 1º hit: hace falta el 2º para el arco
        if (hits >= 2 && alpha > 0.99) break;
      }
    }
    yPrev = pos.y;

    // Anillo de fotones (b ≈ b_c, r ≈ 1.5 Rs)
    if (abs(r - photonR) < uRs * 0.07) {
      float tang = 1.0 - abs(dot(normalize(pos), normalize(vel)));
      float nearCrit = 1.0 - smoothstep(0.0, 0.4 * uRs, abs(b - bCrit));
      photonGlow = max(photonGlow, smoothstep(0.2, 0.85, tang) * (0.5 + 0.5 * nearCrit));
    }
  }

  if (photonGlow > 0.015) {
    vec3 pr = vec3(1.0, 0.93, 0.75) * photonGlow;
    col += (1.0 - alpha) * pr;
    alpha += (1.0 - alpha) * photonGlow * 0.7;
  }

  // Silueta del horizonte si el rayo cayó (b ≲ b_c y captura)
  if (alpha < 0.015) {
    // Cielo vacío: deja ver el darkCore / plano de presión
    discard;
  }
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}
`,
  });

  // Radio 42 ≪ far de la insetCam (200): si la esfera queda fuera del frustum, el RT no pinta
  const raySky = new THREE.Mesh(new THREE.SphereGeometry(42, 72, 56), rayMat);
  raySky.renderOrder = 10;
  raySky.frustumCulled = false;
  macro.add(raySky);

  // Ángulo del disco (solo estado para el RT; sin geometría euclídea)
  const diskRoot = { rotation: { y: 0 } };

  // Vectores −∇P (hacia el horizonte), estilo 2 cuerpos
  const arrowMat = new THREE.MeshBasicMaterial({ color: 0x92d0de, transparent: true, opacity: 0.88 });
  const shaftGeo = new THREE.CylinderGeometry(0.022, 0.022, 1, 7);
  shaftGeo.translate(0, 0.5, 0);
  const headGeo = new THREE.ConeGeometry(0.07, 0.18, 8);
  headGeo.translate(0, 0.09, 0);
  const arrowGroup = new THREE.Group();
  macro.add(arrowGroup);
  /** @type {{ g: THREE.Group, base: THREE.Vector3, len: number }[]} */
  const arrows = [];

  function addArrow(from, len) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(shaftGeo, arrowMat), new THREE.Mesh(headGeo, arrowMat));
    const dir = from.clone().setY(0).multiplyScalar(-1).normalize();
    g.position.copy(from);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    g.children[0].scale.set(1, len * 0.78, 1);
    g.children[1].position.y = len * 0.78;
    arrowGroup.add(g);
    arrows.push({ g, base: from.clone(), len });
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const R = 2.0 + (i % 2) * 0.85;
    const elev = ((i % 3) - 1) * 0.25;
    addArrow(new THREE.Vector3(Math.cos(a) * R, elev, Math.sin(a) * R), 0.48 + (i % 2) * 0.12);
  }

  // ——— PLANCK 2D (capa 0, izquierda) ———
  const SCH_LAYER = 0;
  const planck = new THREE.Group();
  planck.visible = false;
  engine.root.add(planck);

  function setLayerDeep(obj, layer) {
    obj.layers.set(layer);
    obj.traverse((c) => c.layers.set(layer));
  }

  const HORIZON_Y = 1.55;
  const GRID_Y0 = -1.7;
  const GRID_X0 = -2.4;
  const GRID_X1 = 2.4;

  const horizonLine = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.045, 0.04),
    new THREE.MeshBasicMaterial({ color: 0xe8b86a })
  );
  horizonLine.position.set(0, HORIZON_Y, 0.02);
  planck.add(horizonLine);

  const horizonGlow = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.1, 0.02),
    new THREE.MeshBasicMaterial({
      color: 0xffc070,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    })
  );
  horizonGlow.position.set(0, HORIZON_Y, 0.01);
  planck.add(horizonGlow);

  const aboveBand = new THREE.Mesh(
    new THREE.PlaneGeometry(5.0, 0.55),
    new THREE.MeshBasicMaterial({
      color: 0x1a1010,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  aboveBand.position.set(0, HORIZON_Y + 0.35, -0.02);
  planck.add(aboveBand);

  // Red triangular 2D muy fina → se lee el juego P / −P entre celdas
  const hx = 0.11;
  const hy = hx * Math.sqrt(3) * 0.5;
  const meshW = GRID_X1 - GRID_X0;
  const meshH = HORIZON_Y - 0.1 - GRID_Y0;
  const cols = Math.ceil(meshW / hx) + 1;
  const rows = Math.ceil(meshH / hy) + 1;
  const ox = GRID_X0;
  const oy = GRID_Y0;

  /** @type {{ x: number, y: number }[]} */
  const pts2d = [];
  const idx2 = (c, r) => r * (cols + 1) + c;
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      pts2d.push({
        x: ox + c * hx + (r % 2 ? hx * 0.5 : 0),
        y: oy + r * hy,
      });
    }
  }

  /** @type {number[][]} */
  const tris = [];
  /** @type {number[][]} */
  const edgePairs = [];
  const seenE = new Set();
  function addEdge(a, b) {
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    if (seenE.has(key)) return;
    seenE.add(key);
    edgePairs.push([a, b]);
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const odd = r % 2;
      const i0 = idx2(c, r);
      const i1 = idx2(c + 1, r);
      const i2 = idx2(c + (odd ? 0 : 1), r + 1);
      const i3 = idx2(c + (odd ? 1 : 0), r + 1);
      const ok = (...ids) => ids.every((i) => pts2d[i] && pts2d[i].y < HORIZON_Y - 0.05);
      if (ok(i0, i1, i2)) {
        tris.push([i0, i1, i2]);
        addEdge(i0, i1);
        addEdge(i0, i2);
        addEdge(i1, i2);
      }
      if (ok(i1, i3, i2)) {
        tris.push([i1, i3, i2]);
        addEdge(i1, i3);
        addEdge(i2, i3);
        addEdge(i1, i2);
      }
    }
  }

  const triPos = [];
  const triCol = [];
  for (const tri of tris) {
    for (const i of tri) {
      triPos.push(pts2d[i].x, pts2d[i].y, 0);
      triCol.push(0.2, 0.45, 0.55);
    }
  }
  const triGeo = new THREE.BufferGeometry();
  triGeo.setAttribute("position", new THREE.Float32BufferAttribute(triPos, 3));
  triGeo.setAttribute("color", new THREE.Float32BufferAttribute(triCol, 3));
  const triMesh = new THREE.Mesh(
    triGeo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  planck.add(triMesh);

  const edgePos = [];
  for (const [a, b] of edgePairs) {
    edgePos.push(pts2d[a].x, pts2d[a].y, 0.01, pts2d[b].x, pts2d[b].y, 0.01);
  }
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePos, 3));
  const edgeLines = new THREE.LineSegments(
    edgeGeo,
    new THREE.LineBasicMaterial({ color: 0xb4d2e6, transparent: true, opacity: 0.22 })
  );
  planck.add(edgeLines);

  const nodeGeo = new THREE.SphereGeometry(0.012, 4, 3);
  /** @type {THREE.Mesh[]} */
  const nodes = [];
  for (let pi = 0; pi < pts2d.length; pi++) {
    if (pi % 3 !== 0) continue; // malla densa: nodos cada 3 vértices (perf)
    const p = pts2d[pi];
    if (p.y > HORIZON_Y - 0.05) continue;
    if (p.x < GRID_X0 - 0.2 || p.x > GRID_X1 + 0.3) continue;
    const n = new THREE.Mesh(
      nodeGeo,
      new THREE.MeshBasicMaterial({ color: 0xe8eef4, transparent: true, opacity: 0.16 })
    );
    n.position.set(p.x, p.y, 0.02);
    planck.add(n);
    nodes.push(n);
  }

  const triCenters = tris.map(([a, b, c]) => ({
    x: (pts2d[a].x + pts2d[b].x + pts2d[c].x) / 3,
    y: (pts2d[a].y + pts2d[b].y + pts2d[c].y) / 3,
  }));

  /**
   * Trenes lógicos (sin bolitas): parábola bajo el horizonte.
   * Suben (P) → ápice bajo la barra → caen (−P). Nunca tocan la barra.
   * Lapso α=1−Rₛ/r solo frena el tramo ascendente cerca del horizonte.
   * @typedef {{
   *   x: number, y: number, vx: number, vy: number,
   *   g: number, ceil: number, alpha: number,
   *   trail: { x: number, y: number, s: number }[],
   * }} MeshTrain
   */
  /** @type {MeshTrain[]} */
  const trains = [];
  const N_TRAINS = 7;
  const TRAIL_LEN = 14;
  const BAR_CLEAR = 0.52;
  const CEIL_Y = HORIZON_Y - BAR_CLEAR;
  /** Rₛ didáctico 2D (zona de congelación cerca de la barra) */
  const RS_2D = 0.45;
  /** Intensidad acumulada por triángulo (P>0 ámbar, P<0 cian) */
  const triPulse = new Float32Array(triCenters.length);

  /**
   * α(y) desde kernel: r = Rₛ + Δy, T = Rₛ/2 (G=c=1 ⇒ r_h=2T),
   * P_esp = Eq.13, α = √(P/P₀). →0 en el horizonte, →1 lejos.
   */
  function lapseAt(y) {
    const delta = Math.max(1e-6, HORIZON_Y - y);
    const T = RS_2D / 2;
    const r = RS_2D + delta;
    const P = tuepSpacePressure(T, r, { P0: 1, G: 1, c: 1 });
    return tuepLapse(Math.max(0, P), 1);
  }

  function spawnSchTrain(i) {
    let tr = trains[i];
    if (!tr) {
      tr = { x: 0, y: 0, vx: 0.5, vy: 1, g: 2.2, ceil: CEIL_Y, alpha: 1, trail: [] };
      trains[i] = tr;
    }
    const side = i % 2 === 0 ? 1 : -1;
    const midY = (GRID_Y0 + CEIL_Y) * 0.5;
    tr.x = GRID_X0 + 0.5 + ((i + 0.5) / N_TRAINS) * (GRID_X1 - GRID_X0 - 1.0);
    tr.y = midY - 0.15 + Math.random() * 0.4;
    tr.ceil = CEIL_Y - 0.05 * (i % 3) - Math.random() * 0.12;
    tr.g = 1.9 + Math.random() * 0.55;
    // Parábola: v_y = √(2 g Δh) → ápice en tr.ceil, siempre bajo la barra
    const rise = Math.max(0.35, tr.ceil - tr.y);
    tr.vy = Math.sqrt(2 * tr.g * rise);
    tr.vx = side * (0.55 + Math.random() * 0.65 + (i % 3) * 0.08);
    tr.alpha = lapseAt(tr.y);
    tr.trail.length = 0;
  }

  function resetSchTrains() {
    for (let i = 0; i < N_TRAINS; i++) spawnSchTrain(i);
  }
  resetSchTrains();
  setLayerDeep(planck, SCH_LAYER);
  setLayerDeep(macro, MACRO_LAYER);

  // Cámara derecha = macro (orbitable); izquierda = Planck 2D fija
  // far alto: la esfera RT (r≈42) debe quedar dentro del frustum
  const MACRO_SPLIT = 0.48;
  const insetCam = new THREE.PerspectiveCamera(42, 1, 0.05, 200);
  insetCam.layers.set(MACRO_LAYER);
  insetCam.position.set(2.4, 3.6, 7.2);
  insetCam.lookAt(0, 0, 0);

  const insetControls = new OrbitControls(insetCam, engine.renderer.domElement);
  insetControls.enableDamping = true;
  insetControls.dampingFactor = 0.08;
  insetControls.minDistance = 3.2;
  insetControls.maxDistance = 16;
  insetControls.enablePan = false;
  insetControls.target.set(0, 0, 0);
  insetControls.enabled = false;

  function pointerInMacroHalf(e) {
    const rect = engine.renderer.domElement.getBoundingClientRect();
    return (e.clientX - rect.left) / Math.max(1, rect.width) >= MACRO_SPLIT;
  }
  /**
   * Zooms independientes: izq = solo camera 2D (engine.controls);
   * der = solo insetCam (órbita + zoom). Nunca los dos a la vez.
   */
  function gateDualZooms(e) {
    if (!macro.visible) {
      insetControls.enabled = false;
      if (engine.controls) engine.controls.enabled = true;
      return;
    }
    const onMacro = pointerInMacroHalf(e);
    insetControls.enabled = onMacro;
    if (engine.controls) engine.controls.enabled = !onMacro;
  }
  engine.renderer.domElement.addEventListener("pointerdown", gateDualZooms, true);
  engine.renderer.domElement.addEventListener("wheel", gateDualZooms, true);
  engine.renderer.domElement.addEventListener("pointerenter", gateDualZooms, true);

  let lastT = 0;
  let planckSplit = 0.48;
  let planckPad = 0;
  let lastFrameKey = "";
  let liveElev = 0;
  let liveStrength = 0;
  let liveMass = 2.35;
  let liveRs = RS;
  let liveAlpha = 1;
  let livePesp = 1;

  return {
    insetCamera: insetCam,
    /** Lectura didáctica en vivo para el panel de ecuaciones */
    getLiveMath() {
      const T2 = RS_2D / 2;
      const rProbe = RS_2D + Math.max(1e-6, HORIZON_Y - (trains[0]?.y ?? GRID_Y0));
      const P = tuepSpacePressure(T2, rProbe, { P0: 1, G: 1, c: 1 });
      const aK = tuepLapse(Math.max(0, P), 1);
      livePesp = P;
      return {
        elev: liveElev,
        strength: liveStrength,
        mass: liveMass,
        rs: liveRs,
        bCrit: B_CRIT_OVER_RS * liveRs,
        photonR: 1.5 * liveRs,
        diskAngle: diskRoot.rotation.y,
        alpha: liveAlpha,
        alphaKernel: aK,
        Pesp: livePesp,
        rs2d: RS_2D,
      };
    },
    show(cfg = {}) {
      macro.visible = true;
      planck.visible = true;
      liveMass = cfg.mass ?? 2.35;
      liveRs = cfg.rs ?? RS;
      uniforms.uMass.value = liveMass;
      uniforms.uRs.value = liveRs;
      lensUniforms.uRs.value = liveRs;
      lensUniforms.uRin.value = liveRs * 1.2;
      lensUniforms.uRout.value = liveRs * 3.9;
      const s = liveRs / RS;
      darkCore.scale.setScalar(s);
      rim.scale.setScalar(s);
      resetSchTrains();
      lastT = 0;
      diskRoot.rotation.y = 0;
      // Vista casi ecuatorial → arcos de lente (secundaria encima del horizonte)
      insetCam.position.set(0.2, 0.95, 8.6);
      insetControls.target.set(0, 0, 0);
      insetControls.enabled = false;
      insetControls.update();
      if (engine.controls) {
        engine.controls.enabled = true;
        engine.controls.enableRotate = false;
        engine.controls.enablePan = false;
        engine.controls.enableZoom = true;
      }
    },
    hide() {
      macro.visible = false;
      planck.visible = false;
      insetControls.enabled = false;
      if (engine.controls) engine.controls.enabled = true;
    },
    /** Encuadra la malla 2D al tamaño real del viewport izquierdo (tras el pad). */
    framePlanck(cam, split = 0.48, padBottom = 0) {
      planckSplit = split;
      planckPad = padBottom;
      const el = engine.renderer.domElement;
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      const pad = Math.max(0, Math.min(h * 0.45, padBottom));
      const leftW = w * split;
      const leftH = Math.max(1, h - pad);
      const aspect = leftW / Math.max(1, leftH);
      const key = `${Math.round(leftW)}x${Math.round(leftH)}`;
      lastFrameKey = key;

      const cx = (GRID_X0 + GRID_X1) * 0.5;
      const cy = (GRID_Y0 + HORIZON_Y) * 0.5;
      const halfW = (GRID_X1 - GRID_X0) * 0.52;
      const halfH = (HORIZON_Y - GRID_Y0) * 0.52;
      const vFov = (cam.fov * Math.PI) / 180;
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      const dist = Math.max(halfH / Math.tan(vFov / 2), halfW / Math.tan(hFov / 2)) * 1.06;

      cam.aspect = aspect;
      cam.position.set(cx, cy, dist);
      cam.lookAt(cx, cy, 0);
      cam.up.set(0, 1, 0);
      cam.updateProjectionMatrix();
      if (engine.controls) {
        engine.controls.target.set(cx, cy, 0);
        // Rango de zoom 2D independiente del 3D
        engine.controls.minDistance = dist * 0.4;
        engine.controls.maxDistance = dist * 3.5;
        engine.controls.update();
      }
    },
    reset() {
      resetSchTrains();
      lastT = uniforms.uTime.value;
      insetCam.position.set(0.2, 0.95, 8.6);
      insetControls.target.set(0, 0, 0);
      insetControls.update();
      this.framePlanck(engine.camera, planckSplit, planckPad);
    },
    tick(t) {
      if (!macro.visible) return;
      uniforms.uTime.value = t;
      const dt = lastT > 0 ? Math.min(0.05, Math.max(0.001, t - lastT)) : 0.016;
      lastT = t;

      // Reajustar zoom 2D si cambia el tamaño del render
      const el = engine.renderer.domElement;
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      const pad = Math.max(0, Math.min(h * 0.45, planckPad));
      const key = `${Math.round(w * planckSplit)}x${Math.round(h - pad)}`;
      if (key !== lastFrameKey) {
        this.framePlanck(engine.camera, planckSplit, planckPad);
      }

      insetControls.update();

      // Disco gira en el RT (fase del color); geodésicas usan uCamPos
      diskRoot.rotation.y = -t * 0.35;
      lensUniforms.uDiskAng.value = diskRoot.rotation.y;
      lensUniforms.uCamPos.value.copy(insetCam.position);

      const camLen = insetCam.position.length() || 1;
      const elev = Math.abs(insetCam.position.y) / camLen;
      // Lente más legible cerca del ecuador (elevación baja)
      liveElev = elev;
      liveStrength = THREE.MathUtils.clamp(1 - THREE.MathUtils.smoothstep(elev, 0.08, 0.65), 0, 1);

      for (let i = 0; i < arrows.length; i++) {
        const ar = arrows[i];
        const pulse = 0.88 + 0.12 * Math.sin(t * 2.1 + i);
        ar.g.scale.setScalar(pulse);
      }

      // Física 2D: parábola (g↓) + α frena solo el ascenso cerca del horizonte
      let alphaSum = 0;
      for (let i = 0; i < trains.length; i++) {
        const tr = trains[i];
        // Gravedad hacia “abajo” (alejarse del horizonte) → arco parabólico
        tr.vy -= tr.g * dt;
        const alpha = lapseAt(tr.y);
        tr.alpha = alpha;
        alphaSum += alpha;
        // α≈1 en casi toda la malla; cerca de la barra mata v_y>0 (no escapan)
        const vyUp = Math.max(0, tr.vy) * alpha;
        const vyDown = Math.min(0, tr.vy);
        tr.x += tr.vx * dt;
        tr.y += (vyUp + vyDown) * dt;

        // Ápice siempre bajo la barra (nunca chocan)
        if (tr.y > tr.ceil) {
          tr.y = tr.ceil;
          tr.vy = Math.min(0, tr.vy);
        }
        if (tr.y > CEIL_Y) {
          tr.y = CEIL_Y;
          tr.vy = Math.min(0, tr.vy);
        }
        if (tr.x < GRID_X0 + 0.35) {
          tr.x = GRID_X0 + 0.35;
          tr.vx = Math.abs(tr.vx);
        } else if (tr.x > GRID_X1 - 0.35) {
          tr.x = GRID_X1 - 0.35;
          tr.vx = -Math.abs(tr.vx);
        }
        if (Math.abs(tr.vx) < 0.35) {
          tr.vx = (tr.vx >= 0 ? 1 : -1) * (0.35 + Math.random() * 0.15);
        }

        // + presión (sube) / − subpresión (cae); ~0 en el ápice
        const sign = tr.vy > 0.1 ? 1 : tr.vy < -0.1 ? -1 : 0.15;
        tr.trail.unshift({ x: tr.x, y: tr.y, s: sign });
        if (tr.trail.length > TRAIL_LEN) tr.trail.length = TRAIL_LEN;

        const midY = (GRID_Y0 + CEIL_Y) * 0.5;
        if (tr.y < midY - 0.55 && tr.vy < 0) spawnSchTrain(i);
      }
      liveAlpha = trains.length ? alphaSum / trains.length : 1;

      // Trenes + tensión de fondo cerca del horizonte (1−α)
      for (let i = 0; i < triPulse.length; i++) triPulse[i] *= 0.72;
      const paintR = 0.1;
      for (const tr of trains) {
        for (let s = 0; s < tr.trail.length; s++) {
          const p = tr.trail[s];
          const w = (1 - s / TRAIL_LEN) * (0.7 + 0.3 * Math.abs(p.s));
          const pol = p.s >= 0 ? 1 : -1;
          for (let i = 0; i < triCenters.length; i++) {
            const c = triCenters[i];
            const dx = c.x - p.x;
            const dy = c.y - p.y;
            const d2 = dx * dx + dy * dy;
            if (d2 > paintR * paintR) continue;
            const fall = 1 - Math.sqrt(d2) / paintR;
            triPulse[i] += pol * w * fall;
          }
        }
      }

      const colAttr = /** @type {THREE.BufferAttribute} */ (triGeo.getAttribute("color"));
      for (let i = 0; i < triCenters.length; i++) {
        const ten = THREE.MathUtils.clamp(triPulse[i], -1, 1);
        const warm = ten > 0.12;
        const cool = ten < -0.12;
        // Tensión de fondo: α→0 cerca de la barra → tinte más denso
        // α del kernel en cada celda → tinte de congelación (tick visual acoplado)
        const aCell = lapseAt(triCenters[i].y);
        const stress = 1 - aCell;
        let r = 0.16 + 0.18 * stress;
        let g = 0.3 + 0.06 * stress;
        let b = 0.36 + 0.22 * stress;
        if (warm) {
          const u = Math.min(1, ten);
          r = 0.28 + 0.62 * u;
          g = 0.32 + 0.38 * u;
          b = 0.22 + 0.12 * u;
        } else if (cool) {
          const u = Math.min(1, -ten);
          r = 0.18 + 0.12 * u;
          g = 0.38 + 0.35 * u;
          b = 0.48 + 0.42 * u;
        }
        const base = 3 * i;
        for (let k = 0; k < 3; k++) colAttr.setXYZ(base + k, r, g, b);
      }
      colAttr.needsUpdate = true;
      triMesh.material.opacity = 0.72;
      edgeLines.material.opacity = 0.14 + 0.1 * (1 - liveAlpha);
      for (let i = 0; i < nodes.length; i++) {
        /** @type {THREE.MeshBasicMaterial} */ (nodes[i].material).opacity = 0.06;
        nodes[i].scale.setScalar(0.45);
      }
      horizonGlow.material.opacity = 0.28 + 0.18 * Math.sin(t * 1.9);
    },
    dispose() {
      engine.root.remove(macro);
      engine.root.remove(planck);
      darkCore.geometry.dispose();
      darkCore.material.dispose();
      rim.geometry.dispose();
      rim.material.dispose();
      plane.geometry.dispose();
      planeMat.dispose();
      raySky.geometry.dispose();
      rayMat.dispose();
      insetControls.dispose();
      engine.renderer.domElement.removeEventListener("pointerdown", gateDualZooms, true);
      engine.renderer.domElement.removeEventListener("wheel", gateDualZooms, true);
      engine.renderer.domElement.removeEventListener("pointerenter", gateDualZooms, true);
      shaftGeo.dispose();
      headGeo.dispose();
      arrowMat.dispose();
      horizonLine.geometry.dispose();
      horizonLine.material.dispose();
      horizonGlow.geometry.dispose();
      horizonGlow.material.dispose();
      aboveBand.geometry.dispose();
      aboveBand.material.dispose();
      triGeo.dispose();
      triMesh.material.dispose();
      edgeGeo.dispose();
      edgeLines.material.dispose();
      nodeGeo.dispose();
      for (const n of nodes) n.material.dispose();
    },
  };
}
