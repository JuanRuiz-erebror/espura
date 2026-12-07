import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  createHorizonGrid2d,
  rebuildHorizonFields,
  stepHorizon2d,
  injectHorizonTrain,
  faceTensionColor,
  horizonEnergy2d,
  horizonCentroid,
  horizonCrossingAmp,
  horizonProbe,
} from "./kernelBridge.js?v=ladder-focus1";

/**
 * Agujero negro TUEP — vista partida.
 * Honestidad: más allá del horizonte la ciencia oficial no tiene observación
 * empírica; el interior aquí es SUPOSICIÓN con lógica TUEP (subpresión +
 * tensión/distensión en red rígida). El leapfrog 2D es exacto en el grafo
 * del núcleo; no valida el interior real. 3D = lente Schwarzschild PARCIAL.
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

  // ——— PLANCK 2D (capa 0, izquierda) — malla triangular + div(κ∇) ———
  const SCH_LAYER = 0;
  const planck = new THREE.Group();
  planck.visible = false;
  engine.root.add(planck);

  function setLayerDeep(obj, layer) {
    obj.layers.set(layer);
    obj.traverse((c) => c.layers.set(layer));
  }

  const HORIZON_Y = 0.55;
  const GRID_Y0 = -1.75;
  const GRID_YTOP = 2.4;
  const GRID_X0 = -2.4;
  const GRID_X1 = 2.4;
  const RS_2D = 0.55;
  const NX = 40;
  const NY = 40;

  /** @type {ReturnType<typeof createHorizonGrid2d>} */
  let hGrid = createHorizonGrid2d({
    nx: NX,
    ny: NY,
    x0: GRID_X0,
    x1: GRID_X1,
    y0: GRID_Y0,
    horizonY: HORIZON_Y,
    yTop: GRID_YTOP,
    rs: RS_2D,
    kappa0: 0.13,
    underFrac: 0.9,
    drift0: 0.24,
    ambientAmp: 0.18,
  });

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

  // Abanico de refracción bajo el horizonte (didáctico)
  const refractGroup = new THREE.Group();
  const refractMats = [];
  for (let r = 0; r < 7; r++) {
    const ang = -0.55 + (r / 6) * 1.1;
    const len = 0.85 + (r % 2) * 0.2;
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, HORIZON_Y - 0.02, 0.03),
      new THREE.Vector3(Math.sin(ang) * len * 1.4, HORIZON_Y - Math.cos(ang * 0.15) * len, 0.03),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color: r % 2 ? 0x7ec8e0 : 0xe8b86a,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    refractMats.push(mat);
    refractGroup.add(new THREE.Line(geo, mat));
  }
  planck.add(refractGroup);

  // Bandas de zona (narrativa TUEP): exterior / pozo-hipótesis
  const exteriorBand = new THREE.Mesh(
    new THREE.PlaneGeometry(5.05, Math.max(0.2, GRID_YTOP - HORIZON_Y - 0.05)),
    new THREE.MeshBasicMaterial({
      color: 0x1a2834,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  exteriorBand.position.set(0, (HORIZON_Y + GRID_YTOP) * 0.5, -0.04);
  planck.add(exteriorBand);

  const wellBand = new THREE.Mesh(
    new THREE.PlaneGeometry(5.05, Math.max(0.2, HORIZON_Y - GRID_Y0 - 0.05)),
    new THREE.MeshBasicMaterial({
      color: 0x0c1c28,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  wellBand.position.set(0, (GRID_Y0 + HORIZON_Y) * 0.5, -0.04);
  planck.add(wellBand);

  // Triángulos 1:1 con faces[] del kernel (símil caras de disfenoides)
  const cellPos = [];
  const cellCol = [];
  const faces = hGrid.faces;
  for (let f = 0; f < faces.length; f += 3) {
    for (let t = 0; t < 3; t++) {
      const kk = faces[f + t];
      cellPos.push(hGrid.x[kk], hGrid.y[kk], 0);
      cellCol.push(0.2, 0.4, 0.5);
    }
  }
  /** Cada vértice de cara → índice de nodo del kernel */
  const cellNodeOfVert = Int32Array.from(faces);

  const cellGeo = new THREE.BufferGeometry();
  cellGeo.setAttribute("position", new THREE.Float32BufferAttribute(cellPos, 3));
  cellGeo.setAttribute("color", new THREE.Float32BufferAttribute(cellCol, 3));
  const cellMesh = new THREE.Mesh(
    cellGeo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  planck.add(cellMesh);

  const edgePos = [];
  const edges = hGrid.edges;
  for (let e = 0; e < edges.length; e += 2) {
    const a = edges[e];
    const b = edges[e + 1];
    edgePos.push(hGrid.x[a], hGrid.y[a], 0.01, hGrid.x[b], hGrid.y[b], 0.01);
  }
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePos, 3));
  const edgeLines = new THREE.LineSegments(
    edgeGeo,
    new THREE.LineBasicMaterial({ color: 0xb4d2e6, transparent: true, opacity: 0.22 })
  );
  planck.add(edgeLines);

  function resetHorizonField() {
    hGrid = createHorizonGrid2d({
      nx: NX,
      ny: NY,
      x0: GRID_X0,
      x1: GRID_X1,
      y0: GRID_Y0,
      horizonY: HORIZON_Y,
      yTop: GRID_YTOP,
      rs: RS_2D,
      kappa0: 0.13,
      underFrac: 0.9,
      drift0: 0.24,
      ambientAmp: 0.18,
    });
    rebuildHorizonFields(hGrid);
    // Trenes ± en el exterior (Eq.13–16) → refracción → pozo (hipótesis)
    const jExt = hGrid.jHorizon + Math.max(4, Math.floor((NY - hGrid.jHorizon) * 0.55));
    injectHorizonTrain(hGrid, {
      cx: (NX - 1) * 0.34,
      cy: jExt,
      width: 3.6,
      amp: 1.2,
      boost: 0.75,
      kWave: 1.2,
      phase: 0,
    });
    const g2 = createHorizonGrid2d({
      nx: NX,
      ny: NY,
      x0: GRID_X0,
      x1: GRID_X1,
      y0: GRID_Y0,
      horizonY: HORIZON_Y,
      yTop: GRID_YTOP,
      rs: RS_2D,
      kappa0: 0.13,
      underFrac: 0.9,
      drift0: 0.24,
      ambientAmp: 0,
    });
    injectHorizonTrain(g2, {
      cx: (NX - 1) * 0.72,
      cy: jExt - 1,
      width: 3.2,
      amp: 0.95,
      boost: 0.65,
      kWave: 1.05,
      phase: 1.4,
    });
    for (let k = 0; k < hGrid.n; k++) {
      if (hGrid.zone[k] === 2 || hGrid.zone[k] === 1) {
        hGrid.psi[k] += g2.psi[k];
        hGrid.psiPrev[k] += g2.psiPrev[k];
      }
    }
  }
  resetHorizonField();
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
  let liveN = 1;
  let liveNu = 1;
  let liveEnergy = 0;
  let stepsAcc = 0;

  return {
    insetCamera: insetCam,
    /** Lectura en vivo: 2D = Eq.13–16 + leapfrog; 3D = RT esquemático */
    getLiveMath() {
      const cen = horizonCentroid(hGrid);
      const probeJ = Number.isFinite(cen.j) ? cen.j : NY * 0.4;
      const probe = horizonProbe(hGrid, (NX - 1) * 0.5, probeJ);
      livePesp = probe.P;
      liveAlpha = probe.alpha;
      liveN = Number.isFinite(probe.n) ? probe.n : Number.isFinite(probe.nRef) ? probe.nRef : 99;
      liveNu = probe.nu;
      liveEnergy = horizonEnergy2d(hGrid);
      const z = probe.zone;
      const zoneName =
        z === 2 ? "exterior" : z === 1 ? "horizonte" : "pozo·hipótesis";
      return {
        elev: liveElev,
        strength: liveStrength,
        mass: liveMass,
        rs: liveRs,
        bCrit: B_CRIT_OVER_RS * liveRs,
        photonR: 1.5 * liveRs,
        diskAngle: diskRoot.rotation.y,
        alpha: liveAlpha,
        alphaKernel: liveAlpha,
        Pesp: livePesp,
        n: liveN,
        nu: liveNu,
        energy: liveEnergy,
        rs2d: RS_2D,
        tau2d: hGrid.tau,
        centroidJ: cen.j,
        zone: zoneName,
        under: probe.under,
        seal2d: "HIPÓTESIS·TUEP",
        seal3d: "PARCIAL",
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
      resetHorizonField();
      stepsAcc = 0;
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
      const cy = (GRID_Y0 + GRID_YTOP) * 0.5;
      const halfW = (GRID_X1 - GRID_X0) * 0.52;
      const halfH = (GRID_YTOP - GRID_Y0) * 0.52;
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
      resetHorizonField();
      stepsAcc = 0;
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

      // Física 2D: leapfrog triangular div(κ∇), κ∝α²
      stepsAcc += dt * 55;
      const nSteps = Math.min(4, Math.floor(stepsAcc));
      stepsAcc -= nSteps;
      for (let s = 0; s < nSteps; s++) stepHorizon2d(hGrid);
      const en = horizonEnergy2d(hGrid);
      const cen = horizonCentroid(hGrid);
      if (en < 0.04 || (hGrid.tau > 180 && Number.isFinite(cen.j) && cen.j < hGrid.jHorizon - 4)) {
        resetHorizonField();
      }

      let alphaSum = 0;
      let alphaN = 0;
      const colAttr = /** @type {THREE.BufferAttribute} */ (cellGeo.getAttribute("color"));
      let peak = 1e-6;
      for (let k = 0; k < hGrid.n; k++) peak = Math.max(peak, Math.abs(hGrid.psi[k]));
      for (let v = 0; v < cellNodeOfVert.length; v++) {
        const k = cellNodeOfVert[v];
        alphaSum += hGrid.alpha[k];
        alphaN++;
        const ten = THREE.MathUtils.clamp(hGrid.psi[k] / peak, -1, 1);
        const nR = hGrid.nRef ? hGrid.nRef[k] : 1;
        const [r, g, b] = faceTensionColor(hGrid.under[k], ten, hGrid.zone[k], nR);
        colAttr.setXYZ(v, r, g, b);
      }
      colAttr.needsUpdate = true;
      liveAlpha = alphaN ? alphaSum / alphaN : 1;
      liveEnergy = en;
      cellMesh.material.opacity = 0.9;
      edgeLines.material.opacity = 0.18 + 0.08 * (1 - liveAlpha);
      // Brillo + abanico de refracción al cruzar
      const cross = horizonCrossingAmp(hGrid);
      horizonGlow.material.opacity = Math.min(0.9, 0.2 + 2.0 * cross);
      horizonLine.scale.set(1, 1 + Math.min(1.8, cross * 4), 1);
      horizonLine.material.color.setRGB(
        0.9 + 0.1 * Math.min(1, cross * 3),
        0.65 + 0.25 * Math.min(1, cross * 2),
        0.3 + 0.5 * Math.min(1, cross * 2)
      );
      const fanOp = Math.min(0.55, 0.05 + 1.4 * cross);
      for (let ri = 0; ri < refractMats.length; ri++) {
        refractMats[ri].opacity = fanOp * (0.55 + 0.45 * Math.sin(t * 2.2 + ri));
      }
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
      refractGroup.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      exteriorBand.geometry.dispose();
      exteriorBand.material.dispose();
      wellBand.geometry.dispose();
      wellBand.material.dispose();
      cellGeo.dispose();
      cellMesh.material.dispose();
      edgeGeo.dispose();
      edgeLines.material.dispose();
    },
  };
}
