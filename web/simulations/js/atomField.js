import * as THREE from "three";
import {
  hydrogenAmplitude,
  radialHydrogen,
  mostProbableRadius,
  sceneShellRadius,
  angularDensity,
  META,
} from "./kernelBridge.js?v=ladder-focus1";

/**
 * Escala atómica · intuición SpaXium formalizada en TUEP (hipotético):
 *
 * Protón / núcleo (SpaXium): figura de ondas enrollada que concentra tensión
 *   en el centro y deja un halo de menor tensión; sostiene la esfera energética
 *   del átomo y los niveles donde puede hacerse presente el electrón.
 *   No es una bolita «positiva»: la polaridad la pone el estado del Espacio.
 *
 * Electrón (SpaXium): figura de ondas abiertas (compresión corta, expansión larga)
 *   que expulsa presión hacia fuera → se vuelve ligera; el exceso de tensión a su
 *   alrededor es lo que llamamos polo (−). Tren de ondas en el interior del átomo,
 *   no órbita de partícula puntual.
 *
 * Visual: nubes-esfera por nivel nℓ; e⁻ = olas en la cáscara; p = tren→nudo.
 * Respaldo: getLive() muestra Rₙℓ/ψ del kernel (n≤3).
 */
export function createAtomField(engine) {
  const root = new THREE.Group();
  root.visible = false;
  engine.root.add(root);

  const state = { n: 1, l: 0, m: 0, omega: 14, protons: 1, electrons: 2 };
  const timeU = { value: 0 };

  const waveVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

  const waveFrag = /* glsl */ `
uniform float uTime;
uniform float uOmega;
uniform float uK;
uniform float uPhase;
uniform vec3 uPlus;
uniform vec3 uMinus;
uniform float uBase;
uniform float uInwardBoost;
varying vec2 vUv;

void main() {
  float pol = sin(vUv.x * uK * 6.2831853 - uOmega * uTime + uPhase);
  float crest = smoothstep(0.02, 0.55, abs(pol));
  float inward = smoothstep(0.4, 1.0, vUv.x) * uInwardBoost;
  float along = smoothstep(0.0, 0.12, vUv.x) * (1.0 - 0.4 * smoothstep(0.75, 1.0, vUv.x));
  vec3 col = mix(uMinus, uPlus, pol * 0.5 + 0.5);
  col = mix(col, vec3(1.0, 0.72, 0.38), inward * 0.45);
  float a = uBase * (0.2 + 0.8 * crest) * (0.6 + 0.4 * along) * (0.78 + 0.32 * inward);
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.97));
}
`;

  function makeWaveMat(plus, minus, base, phase, k, omega, inwardBoost = 0) {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: timeU,
        uOmega: { value: omega },
        uK: { value: k },
        uPhase: { value: phase },
        uPlus: { value: new THREE.Color(plus) },
        uMinus: { value: new THREE.Color(minus) },
        uBase: { value: base },
        uInwardBoost: { value: inwardBoost },
      },
      vertexShader: waveVert,
      fragmentShader: waveFrag,
    });
  }

  const wellMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uGain: { value: 0.45 } },
    vertexShader: /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    fragmentShader: /* glsl */ `
uniform float uGain;
varying vec3 vPos;
void main() {
  float r = length(vPos);
  float dens = exp(-r * r * 7.5);
  float a = dens * 0.22 * uGain * smoothstep(1.1, 0.1, r);
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.25, 0.7, 0.9, a);
}
`,
  });
  const well = new THREE.Mesh(new THREE.SphereGeometry(1.15, 32, 24), wellMat);
  root.add(well);

  /**
   * @typedef {{
   *   group: THREE.Group,
   *   spin: number,
   *   spinAngle: number,
   *   mesh: THREE.Mesh,
   *   axis: THREE.Vector3,
   *   sweep: number,
   *   sweepSpeed: number,
   *   phase: number,
   *   flyDir: THREE.Vector3,
   *   baseOpacity: number,
   * }} ProtonTrain
   */
  /** @type {ProtonTrain[]} */
  let protons = [];
  /** @type {{ mesh: THREE.Mesh, mat: THREE.ShaderMaterial, driftSpeed: THREE.Vector3 }[]} */
  let levelClouds = [];
  /**
   * @typedef {{
   *   group: THREE.Group,
   *   rings: { mesh: THREE.Mesh, mat: THREE.ShaderMaterial }[],
   *   pole: THREE.Vector3,
   *   e1: THREE.Vector3,
   *   e2: THREE.Vector3,
   *   R: number,
   *   nRings: number,
   *   maxAng: number,
   *   phase0: number,
   *   speed: number,
   *   segs: number,
   *   active: boolean,
   *   lastCycle: number,
   * }} PondRipple
   */
  /** @type {PondRipple[]} */
  let electronRipples = [];
  /** @type {THREE.Mesh | null} */
  let coreGlow = null;

  const _z = new THREE.Vector3(0, 0, 1);
  const _q = new THREE.Quaternion();
  const _qSpin = new THREE.Quaternion();
  const _e1 = new THREE.Vector3();
  const _e2 = new THREE.Vector3();
  const sharedSphere = new THREE.SphereGeometry(1, 56, 40);

  function clearAll() {
    for (const tr of protons) {
      root.remove(tr.group);
      tr.mesh.geometry.dispose();
      tr.mesh.material.dispose();
    }
    protons = [];
    for (const c of levelClouds) {
      root.remove(c.mesh);
      c.mesh.geometry.dispose();
      c.mat.dispose();
    }
    levelClouds = [];
    for (const el of electronRipples) {
      root.remove(el.group);
      for (const ring of el.rings) {
        ring.mesh.geometry.dispose();
        ring.mat.dispose();
      }
    }
    electronRipples = [];
    if (coreGlow) {
      root.remove(coreGlow);
      coreGlow.geometry.dispose();
      coreGlow.material.dispose();
      coreGlow = null;
    }
  }

  /**
   * Cáscara anclada al radio más probable r²R² del kernel (a₀→escena).
   * n>3: escala suave desde n=3 (hidrogenoide kernel solo hasta 3).
   */
  function shellRadius(n = state.n, l = state.l) {
    const ell = Math.min(l, Math.max(0, n - 1));
    if (n <= 3) return sceneShellRadius(n, ell, 1.05);
    const r3 = sceneShellRadius(3, Math.min(ell, 2), 1.05);
    return r3 + 0.14 * (n - 3) + 0.03 * ell;
  }

  /** Direcciones en la esfera ponderadas por |Yℓm|² (más densidad donde el orbital lo pide). */
  function sampleAngularDirections(ell, m, count) {
    const out = [];
    const target = Math.max(1, count);
    let guard = 0;
    while (out.length < target && guard < target * 80) {
      guard++;
      const u = Math.random();
      const v = Math.random();
      const theta = Math.acos(2 * v - 1);
      const phi = 2 * Math.PI * u;
      const w = angularDensity(ell, m, theta, phi);
      const wMax = ell === 0 ? 0.08 : 0.25;
      if (Math.random() * wMax > w) continue;
      out.push(
        new THREE.Vector3(
          Math.sin(theta) * Math.cos(phi),
          Math.cos(theta),
          Math.sin(theta) * Math.sin(phi)
        )
      );
    }
    while (out.length < target) out.push(randomUnit());
    return out;
  }

  /**
   * Niveles didácticos: cáscaras internas cerradas (2n²) + nivel activo del chip.
   * Cada nivel → una nube-esfera; e⁻ de ese nivel viven en ella.
   */
  function buildLevels() {
    /** @type {{ n: number, l: number, m: number, electrons: number, active: boolean }[]} */
    const levels = [];
    for (let k = 1; k < state.n; k++) {
      levels.push({
        n: k,
        l: 0,
        m: 0,
        electrons: 2 * k * k, // capa llena didáctica
        active: false,
      });
    }
    levels.push({
      n: state.n,
      l: state.l,
      m: state.m,
      electrons: Math.max(0, Math.round(state.electrons)),
      active: true,
    });
    return levels;
  }

  function randomUnit() {
    const u = Math.random();
    const v = Math.random();
    const th = 2 * Math.PI * u;
    const ph = Math.acos(2 * v - 1);
    return new THREE.Vector3(
      Math.sin(ph) * Math.cos(th),
      Math.cos(ph),
      Math.sin(ph) * Math.sin(th)
    );
  }

  /**
   * Barrido lineal del eje del protón (sin saltos aleatorios).
   * s: precesión + elevación sinusoidal (cubre la esfera de forma suave).
   * p: oscilación dipolar en un plano.
   * d+: precesión en bandas de elevación fijas.
   */
  function protonAxisAt(l, m, sweep, phase, protonIndex) {
    const s = sweep + phase;
    if (l === 0) {
      // Espiral suave: azimut lineal + elevación lenta
      const elev = (Math.PI * 0.42) * Math.sin(s * 0.35 + protonIndex);
      const az = s * 0.85;
      return new THREE.Vector3(
        Math.cos(elev) * Math.cos(az),
        Math.sin(elev),
        Math.cos(elev) * Math.sin(az)
      ).normalize();
    }
    if (l === 1) {
      // Dipolo: va y viene entre lóbulos de forma lineal
      const lob = Math.cos(s * 0.55);
      const j = 0.22 * Math.sin(s * 0.55);
      if (Math.abs(m) < 0.5) {
        return new THREE.Vector3(j, lob, j * 0.4).normalize();
      }
      return new THREE.Vector3(lob, j * 0.35, j).normalize();
    }
    // d/f: precesión en tres bandas de elevación fijas (patrón regular)
    const band = [-0.55, 0.05, 0.65][protonIndex % 3];
    const elev = band + 0.08 * Math.sin(s * 0.4);
    const az = s * 0.7 + protonIndex * 2.1;
    return new THREE.Vector3(
      Math.cos(elev) * Math.cos(az),
      Math.sin(elev),
      Math.cos(elev) * Math.sin(az)
    ).normalize();
  }

  function protonCurve(Rshell, phase, segs = 360) {
    const pts = [];
    const knotScale = Math.max(0.22, Rshell * 0.18);
    const Rarc = Rshell * 0.78;
    // Arco exterior corto → embudo espiral largo → nudo (se ve el enrollado)
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      if (u < 0.28) {
        const t = u / 0.28;
        const ang = t * Math.PI * 2 * 0.85 + phase;
        pts.push(
          new THREE.Vector3(
            Math.cos(ang) * Rarc,
            Math.sin(ang) * Rarc,
            Rshell * 0.04 * Math.sin(ang * 2)
          )
        );
      } else if (u < 0.72) {
        // Embudo: muchas vueltas que se cierran al centro
        const t = (u - 0.28) / 0.44;
        const turns = 5.5;
        const ang = Math.PI * 2 * 0.85 + t * Math.PI * 2 * turns + phase;
        const R = Rarc * Math.pow(1 - t, 1.35) + knotScale * 0.35 * t;
        const z = knotScale * 0.55 * t * Math.sin(ang * 0.85);
        pts.push(new THREE.Vector3(Math.cos(ang) * R, Math.sin(ang) * R, z));
      } else {
        // Nudo: trébol enrollado en el origen
        const t = (u - 0.72) / 0.28;
        const th = t * Math.PI * 2 * 1.5 + phase + Math.PI * 2 * 5.5;
        const x = Math.sin(th) + 2 * Math.sin(2 * th);
        const y = Math.cos(th) - 2 * Math.cos(2 * th);
        const z = -Math.sin(3 * th);
        const fade = Math.min(1, t * 3.2);
        const Rentry = knotScale * 0.35 * (1 - fade);
        const angEntry = Math.PI * 2 * 0.85 + Math.PI * 2 * 5.5 + phase;
        pts.push(
          new THREE.Vector3(
            Math.cos(angEntry) * Rentry * (1 - fade) + knotScale * x * fade,
            Math.sin(angEntry) * Rentry * (1 - fade) + knotScale * y * fade,
            knotScale * z * fade
          )
        );
      }
    }
    return new THREE.CatmullRomCurve3(pts, false);
  }

  /** Esfera de nivel: más opaca, degradado azulado. */
  function makeLevelCloudMat(l, electrons, active) {
    const occ = Math.min(electrons, 8) / 8;
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uL: { value: l },
        uGain: { value: (active ? 0.22 : 0.14) * (0.65 + 0.35 * occ) },
        uSweep: { value: 0.9 },
        uActive: { value: active ? 1 : 0 },
      },
      vertexShader: /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
      fragmentShader: /* glsl */ `
uniform float uL;
uniform float uGain;
uniform float uSweep;
uniform float uActive;
varying vec3 vPos;
void main() {
  float r = length(vPos);
  float ball = smoothstep(1.02, 0.15, r);
  float rim = smoothstep(0.82, 0.97, r) * smoothstep(1.04, 0.98, r);
  float c = vPos.y / max(r, 1e-4);
  float shape = 1.0;
  if (uL > 0.5 && uL < 1.5) shape = 0.55 + 0.7 * abs(c);
  else if (uL > 1.5) shape = 0.55 + 0.55 * abs(3.0 * c * c - 1.0);
  float a = (ball * 0.7 + rim * 0.85) * shape * uGain * uSweep;
  if (a < 0.008) discard;
  // Degradado azulado: centro más claro → borde más intenso
  vec3 cIn = mix(vec3(0.55, 0.72, 0.92), vec3(0.7, 0.85, 0.98), uActive);
  vec3 cOut = mix(vec3(0.25, 0.42, 0.78), vec3(0.35, 0.55, 0.9), uActive);
  vec3 col = mix(cIn, cOut, smoothstep(0.25, 0.95, r));
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.32));
}
`,
    });
  }

  /** Anillo de estanque: color uniforme +/−, sin corrimiento a lo largo del tubo (sin giro). */
  function makePondRingMat(phase, omega, base) {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: timeU,
        uOmega: { value: omega },
        uPhase: { value: phase },
        uBase: { value: base },
        uFade: { value: 1 },
        uPlus: { value: new THREE.Color(0xe8f4ff) },
        uMinus: { value: new THREE.Color(0x3a6ae8) },
      },
      vertexShader: waveVert,
      fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uOmega;
uniform float uPhase;
uniform float uBase;
uniform float uFade;
uniform vec3 uPlus;
uniform vec3 uMinus;
varying vec2 vUv;
void main() {
  // Polaridad global del anillo (no viaja por el tubo → no parece girar)
  float pol = sin(uOmega * uTime * 0.35 + uPhase);
  float crest = 0.65 + 0.35 * abs(pol);
  vec3 col = mix(uMinus, uPlus, pol * 0.5 + 0.5);
  float a = uBase * uFade * crest * (0.75 + 0.25 * sin(vUv.x * 6.2831853 * 2.0));
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
}
`,
    });
  }

  function fibonacciDir(i, n) {
    if (n <= 1) return new THREE.Vector3(0, 1, 0);
    const y = 1 - ((i + 0.5) / n) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const th = i * 2.399963229728653;
    return new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).normalize();
  }

  function basisOnSphere(pole) {
    _e1.set(1, 0, 0);
    if (Math.abs(pole.dot(_e1)) > 0.9) _e1.set(0, 0, 1);
    _e1.crossVectors(pole, _e1).normalize();
    _e2.crossVectors(pole, _e1).normalize();
  }

  function ringPointsOnSphere(pole, e1, e2, R, ang, segs) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const dir = new THREE.Vector3()
        .copy(pole)
        .multiplyScalar(Math.cos(ang))
        .addScaledVector(e1, Math.sin(ang) * Math.cos(a))
        .addScaledVector(e2, Math.sin(ang) * Math.sin(a))
        .normalize();
      pts.push(dir.multiplyScalar(R * 1.028));
    }
    return pts;
  }

  /**
   * e⁻ = olas de estanque que salen del centro hacia afuera (sin giro).
   * Varias crestas en fase escalonada; se expanden y se desvanecen al borde.
   */
  function makePondRipple(R, pole, nRings, phase0, omega, active) {
    const g = new THREE.Group();
    /** @type {{ mesh: THREE.Mesh, mat: THREE.ShaderMaterial }[]} */
    const rings = [];
    basisOnSphere(pole);
    const e1 = _e1.clone();
    const e2 = _e2.clone();
    const maxAng = 0.28; // onditas más compactas
    const segs = 48;

    for (let r = 0; r < nRings; r++) {
      const ang = 0.04 + (r / nRings) * maxAng;
      const curve = new THREE.CatmullRomCurve3(
        ringPointsOnSphere(pole, e1, e2, R, ang, segs),
        true
      );
      const mat = makePondRingMat(
        phase0 + r * 1.2,
        omega,
        active ? 0.92 : 0.65
      );
      const tubeR = (0.012 - r * 0.0008) * (active ? 1.1 : 0.9);
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, segs, Math.max(0.007, tubeR), 6, true),
        mat
      );
      g.add(mesh);
      rings.push({ mesh, mat });
    }

    root.add(g);
    return {
      group: g,
      rings,
      pole: pole.clone(),
      e1,
      e2,
      R,
      nRings,
      maxAng,
      phase0,
      speed: 0.72 + (active ? 0.18 : 0),
      segs,
      active,
      lastCycle: -1,
    };
  }

  function relocateRipple(el) {
    el.pole.copy(randomUnit());
    basisOnSphere(el.pole);
    el.e1.copy(_e1);
    el.e2.copy(_e2);
  }

  /** Vida del e⁻ en el ciclo: fade-in → olas → fade-out → reaparece en otro punto. */
  function electronLife(uCycle) {
    // 0..0.18 fade-in · 0.18..0.72 pleno · 0.72..1 fade-out
    if (uCycle < 0.18) return uCycle / 0.18;
    if (uCycle > 0.72) return Math.max(0, (1 - uCycle) / 0.28);
    return 1;
  }

  /** Expande anillos centro → fuera; al terminar, reaparece en otro punto de la esfera. */
  function updatePondRipple(el, t) {
    const cycle = t * el.speed + el.phase0 * 0.15;
    const cycleIdx = Math.floor(cycle);
    const uCycle = cycle - cycleIdx;

    if (cycleIdx !== el.lastCycle) {
      el.lastCycle = cycleIdx;
      relocateRipple(el); // nuevo sitio al empezar el ciclo (fade-in)
    }

    const life = electronLife(uCycle);
    el.group.visible = life > 0.02;

    for (let r = 0; r < el.nRings; r++) {
      // Expansión acoplada al tramo «pleno» del ciclo (no durante fade puro)
      const expandT = THREE.MathUtils.clamp((uCycle - 0.05) / 0.75, 0, 1);
      const u = (expandT + r / el.nRings * 0.35) % 1;
      const ang = 0.04 + u * el.maxAng;
      const radialFade = Math.pow(1 - u, 1.1);
      const curve = new THREE.CatmullRomCurve3(
        ringPointsOnSphere(el.pole, el.e1, el.e2, el.R, ang, el.segs),
        true
      );
      const tubeR =
        (0.012 - u * 0.005) *
        (el.active ? 1.1 : 0.9) *
        (0.55 + 0.45 * radialFade) *
        (0.35 + 0.65 * life);
      const ring = el.rings[r];
      ring.mesh.geometry.dispose();
      ring.mesh.geometry = new THREE.TubeGeometry(
        curve,
        el.segs,
        Math.max(0.004, tubeR),
        6,
        true
      );
      const opacity =
        (el.active ? 0.95 : 0.65) * (0.35 + 0.65 * radialFade) * life;
      if (ring.mat.uniforms.uFade) ring.mat.uniforms.uFade.value = life;
      if (ring.mat.uniforms.uBase) ring.mat.uniforms.uBase.value = opacity;
    }
  }

  function rebuild() {
    clearAll();
    const Router = shellRadius();
    const Z = Math.max(1, Math.round(state.protons));
    // Ritmo visual ∝ |Eₙ| ~ 1/n² (escala; no es espectro real)
    const baseOmega = state.omega / Math.max(state.n * state.n, 1);
    const levels = buildLevels();

    const rMp =
      state.n <= 3
        ? mostProbableRadius(state.n, Math.min(state.l, state.n - 1))
        : state.n * state.n;
    const Rpeak =
      state.n <= 3
        ? Math.abs(radialHydrogen(state.n, Math.min(state.l, state.n - 1), rMp))
        : 0.2;
    wellMat.uniforms.uGain.value =
      (0.28 + 0.55 * Math.min(1, Rpeak / 0.75) + 0.06 * Math.min(Z, 4));
    well.scale.setScalar(Math.max(0.85, Router * 0.92));

    // —— Protones: barrido lineal / precesión (no aleatorio) ——
    for (let i = 0; i < Z; i++) {
      const phase = i * 2.05;
      const sweep0 = i * 1.7;
      const axis = protonAxisAt(state.l, state.m, sweep0, phase, i);
      const curve = protonCurve(Router, phase, 360);
      const g = new THREE.Group();
      _q.setFromUnitVectors(_z, axis);
      g.quaternion.copy(_q);
      const mat = makeWaveMat(
        0xffe0a0,
        0xe06840,
        0.96,
        i * 1.25,
        7.5 + state.n,
        baseOmega * 1.6,
        1
      );
      const mesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 360, 0.016, 8, false),
        mat
      );
      g.add(mesh);
      root.add(g);
      protons.push({
        group: g,
        spin: (11 + i * 1.4) * (i % 2 === 0 ? 1 : -1),
        spinAngle: i * 1.2,
        mesh,
        axis: axis.clone(),
        sweep: sweep0,
        sweepSpeed: 4.8 + i * 0.5,
        phase,
        flyDir: fibonacciDir(i, Math.max(Z, 2)),
        baseOpacity: 0.96,
      });
    }

    // —— Por cada nivel: nube-esfera + ondas e⁻ en esa misma cáscara ——
    for (const lv of levels) {
      if (lv.electrons <= 0) continue;
      const R = shellRadius(lv.n, lv.l);

      const cloudMat = makeLevelCloudMat(lv.l, lv.electrons, lv.active);
      const cloud = new THREE.Mesh(sharedSphere.clone(), cloudMat);
      cloud.scale.setScalar(R);
      root.add(cloud);
      // Muestreo ψ en el radio de cáscara → boost suave de la nube (estilo conservado)
      let densPeak = 0;
      if (lv.n <= 3) {
        const ell = Math.min(lv.l, Math.max(0, lv.n - 1));
        const scale = 0.4;
        const a = R / scale;
        for (const [x, y, z] of [
          [0, 0, a],
          [a, 0, 0],
          [0, a, 0],
          [a * 0.7, a * 0.7, 0],
          [a * 0.5, a * 0.5, a * 0.5],
        ]) {
          const psi = hydrogenAmplitude(lv.n, ell, lv.m, x, y, z, scale);
          densPeak = Math.max(densPeak, psi * psi);
        }
      }
      const psiBoost = densPeak > 0 ? 0.88 + 0.4 * Math.min(1, densPeak * 8) : 1;
      if (cloudMat.uniforms.uGain) {
        cloudMat.uniforms.uGain.value *= psiBoost;
      }
      levelClouds.push({
        mesh: cloud,
        mat: cloudMat,
        driftSpeed: new THREE.Vector3(0, 0, 0),
        _baseScale: R,
        _baseGain: cloudMat.uniforms.uGain.value,
        _psiBoost: psiBoost,
      });

      // e⁻ = trenes abiertos; más polos en el nivel activo (mejor muestreo |Yℓm|²)
      const drawN = Math.min(lv.electrons, lv.active ? 10 : 6);
      const poles = sampleAngularDirections(lv.l, lv.m, drawN);
      for (let i = 0; i < drawN; i++) {
        electronRipples.push(
          makePondRipple(
            R,
            poles[i],
            5,
            i * Math.PI,
            baseOmega * (1.0 + i * 0.06),
            lv.active
          )
        );
      }
    }

    coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.28 + 0.04 * Math.min(Z, 5), 18, 14),
      new THREE.MeshBasicMaterial({
        color: 0x3ad0f0,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      })
    );
    root.add(coreGlow);
  }

  rebuild();
  let lastT = 0;
  /** 0 = estable · 1 = átomo desintegrado */
  let disruption = 0;

  function resetDisruptionTransforms() {
    for (const tr of protons) {
      tr.group.position.set(0, 0, 0);
      tr.group.scale.setScalar(1);
      if (tr.mesh.material?.uniforms?.uBase) {
        tr.mesh.material.uniforms.uBase.value = tr.baseOpacity;
      }
    }
    for (const el of electronRipples) {
      el.group.position.set(0, 0, 0);
      el.group.scale.setScalar(1);
      el.group.visible = true;
    }
    for (const c of levelClouds) {
      c.mesh.visible = true;
      if (c._baseScale != null) c.mesh.scale.setScalar(c._baseScale);
      if (c.mat.uniforms.uGain && c._baseGain != null) {
        c.mat.uniforms.uGain.value = c._baseGain * (c._psiBoost ?? 1);
      }
    }
    if (coreGlow) {
      coreGlow.visible = true;
      coreGlow.scale.setScalar(1);
    }
    well.visible = true;
  }

  /** true si el visual está colgado de la Cascada (no de engine.root). */
  let embedded = false;
  /** Escala en consola átomo (encaje pantalla). Cascada pisa con scale propio. */
  const SCALE_SIM = 1.32;

  function applySimScale() {
    root.scale.setScalar(SCALE_SIM);
  }

  return {
    shellRadius,
    getRoot: () => root,
    isEmbedded: () => embedded,
    /**
     * Reparenta el visual (p. ej. marco átomo de Visión Global).
     * @param {THREE.Object3D} parent
     */
    attachTo(parent) {
      if (!parent) return;
      if (root.parent) root.parent.remove(root);
      parent.add(root);
      embedded = parent !== engine.root;
      root.visible = true;
      // Cascada fija la escala en su update; aquí no forzar SIZE_SIM
    },
    /** Vuelve a colgarse de la escena de la consola. */
    detachToEngine() {
      if (root.parent) root.parent.remove(root);
      engine.root.add(root);
      embedded = false;
      applySimScale();
    },
    show(cfg = {}) {
      root.visible = true;
      state.n = cfg.n ?? 1;
      state.l = cfg.l ?? 0;
      state.m = cfg.m ?? 0;
      state.omega = cfg.omega ?? 14;
      state.protons = cfg.protons ?? cfg.n ?? 1;
      state.electrons = cfg.electrons ?? 2;
      disruption = 0;
      lastT = 0;
      rebuild();
      // Solo encaje a pantalla si no estamos embebidos en Cascada
      if (!embedded) applySimScale();
    },
    hide() {
      root.visible = false;
      disruption = 0;
      if (embedded) {
        // al ocultar desde Cascada, devolver al engine
        if (root.parent) root.parent.remove(root);
        engine.root.add(root);
        embedded = false;
      }
      applySimScale();
    },
    /** Desintegración del átomo en colisión (0..1). */
    setDisruption(d) {
      const next = Math.min(1, Math.max(0, d));
      if (next < 0.02 && disruption >= 0.02) resetDisruptionTransforms();
      disruption = next;
    },
    tick(t) {
      if (!root.visible) return;
      timeU.value = t;
      const dt = lastT > 0 ? Math.min(0.05, Math.max(0, t - lastT)) : 0.016;
      lastT = t;

      const R = shellRadius();
      const d = disruption;
      // Curva agresiva: se deshace pronto
      const breakAmt = Math.pow(d, 0.65);

      let sweepAct = 0;
      for (let pi = 0; pi < protons.length; pi++) {
        const tr = protons[pi];
        if (d < 0.08) {
          tr.group.position.set(0, 0, 0);
          tr.sweep += tr.sweepSpeed * dt;
          tr.axis.copy(
            protonAxisAt(state.l, state.m, tr.sweep, tr.phase, pi)
          );
          tr.spinAngle += tr.spin * dt;
          _q.setFromUnitVectors(_z, tr.axis);
          _qSpin.setFromAxisAngle(_z, tr.spinAngle);
          tr.group.quaternion.copy(_q).multiply(_qSpin);
          tr.group.scale.setScalar(1);
          if (tr.mesh.material?.uniforms?.uBase) {
            tr.mesh.material.uniforms.uBase.value = tr.baseOpacity;
          }
        } else {
          // Desintegración: se enrollan/desenrollan y salen volando
          tr.spinAngle += tr.spin * dt * (2 + breakAmt * 8);
          tr.sweep += tr.sweepSpeed * dt * (1 + breakAmt * 3);
          tr.axis.copy(
            protonAxisAt(state.l, state.m, tr.sweep, tr.phase, pi)
          );
          _q.setFromUnitVectors(_z, tr.axis);
          _qSpin.setFromAxisAngle(_z, tr.spinAngle);
          tr.group.quaternion.copy(_q).multiply(_qSpin);
          const fly = breakAmt * R * (1.1 + pi * 0.45);
          tr.group.position.copy(tr.flyDir).multiplyScalar(fly);
          tr.group.scale.setScalar(1 + breakAmt * 1.8);
          if (tr.mesh.material?.uniforms?.uBase) {
            tr.mesh.material.uniforms.uBase.value =
              tr.baseOpacity * Math.max(0, 1 - breakAmt * 1.15);
          }
          tr.group.visible = breakAmt < 0.98;
        }
        sweepAct += 1;
      }

      const sweep = THREE.MathUtils.clamp(0.75 + 0.08 * sweepAct, 0.7, 1);
      for (const c of levelClouds) {
        if (c.mat.uniforms.uSweep) c.mat.uniforms.uSweep.value = sweep;
        if (c.mat.uniforms.uGain) {
          if (c._baseGain == null) c._baseGain = c.mat.uniforms.uGain.value;
          c.mat.uniforms.uGain.value =
            c._baseGain * Math.max(0, 1 - breakAmt * 1.4);
        }
        c.mesh.visible = breakAmt < 0.85;
        const bs = c._baseScale ?? 1;
        c.mesh.scale.setScalar(bs * (1 + breakAmt * 0.9));
      }

      // e⁻: estallan hacia afuera y desaparecen
      for (let ei = 0; ei < electronRipples.length; ei++) {
        const el = electronRipples[ei];
        if (d < 0.08) {
          el.group.position.set(0, 0, 0);
          el.group.scale.setScalar(1);
          el.group.visible = true;
          updatePondRipple(el, t);
        } else {
          const blast = breakAmt * R * (1.4 + ei * 0.35);
          el.group.position.copy(el.pole).multiplyScalar(blast);
          el.group.scale.setScalar(1 + breakAmt * 2.2);
          const lifeGate = Math.max(0, 1 - breakAmt * 1.35);
          el.group.visible = lifeGate > 0.05;
          for (const ring of el.rings) {
            if (ring.mat.uniforms.uBase) {
              if (ring._base == null) ring._base = ring.mat.uniforms.uBase.value;
              ring.mat.uniforms.uBase.value = ring._base * lifeGate;
            }
          }
        }
      }

      if (coreGlow) {
        if (breakAmt < 0.35) {
          coreGlow.visible = true;
          coreGlow.material.opacity = 0.22 + breakAmt * 0.7;
          coreGlow.scale.setScalar(1 + breakAmt * 3.5);
        } else {
          coreGlow.material.opacity = Math.max(0, 0.9 * (1 - (breakAmt - 0.35) / 0.65));
          coreGlow.scale.setScalar(1 + breakAmt * 5);
          coreGlow.visible = coreGlow.material.opacity > 0.04;
        }
      }
      well.visible = breakAmt < 0.7;
      if (wellMat.uniforms.uGain) {
        wellMat.uniforms.uGain.value = (0.4 + 0.08 * Math.min(state.protons, 4)) * (1 - breakAmt);
      }
    },
    /**
     * Criterio de fidelidad para el HUD: la cáscara 3D usa r_mp del kernel;
     * los trenes e⁻ se colocan con peso |Yℓm|². La nube sigue siendo estilo SpaXium.
     */
    getLive() {
      const { n, l, m, omega } = state;
      const ell = Math.min(l, Math.max(0, n - 1));
      const Rshell = shellRadius(n, l);
      const ok = n <= 3 && ell < n && Math.abs(m) <= ell;
      const rMp = ok ? mostProbableRadius(n, ell) : null;
      const rSample = rMp ?? n * 1.2;
      const scale = 0.4;
      let R = null;
      let psiZ = null;
      let psiX = null;
      /** Muestras ψ en ejes ± y diagonales (HUD + contraste nube). */
      const psiSamples = [];
      if (ok) {
        R = radialHydrogen(n, ell, rSample);
        const a = rSample / scale;
        const dirs = [
          [0, 0, a],
          [a, 0, 0],
          [0, a, 0],
          [-a, 0, 0],
          [0, -a, 0],
          [0, 0, -a],
          [a * 0.7, a * 0.7, 0],
          [a * 0.7, 0, a * 0.7],
          [0, a * 0.7, a * 0.7],
          [-a * 0.7, a * 0.7, 0],
          [a * 0.5, a * 0.5, a * 0.5],
          [-a * 0.5, a * 0.5, -a * 0.5],
        ];
        for (const [x, y, z] of dirs) {
          const psi = hydrogenAmplitude(n, ell, m, x, y, z, scale);
          psiSamples.push({ x, y, z, psi, dens: psi * psi });
        }
        psiZ = psiSamples[0]?.psi ?? null;
        psiX = psiSamples[1]?.psi ?? null;
      }
      const densPeak = psiSamples.reduce((mx, s) => Math.max(mx, s.dens), 0);
      return {
        n,
        l,
        m,
        omega,
        Rshell,
        rMp,
        rSample,
        R,
        psiZ,
        psiX,
        densZ: psiZ != null ? psiZ * psiZ : null,
        densX: psiX != null ? psiX * psiX : null,
        psiSamples,
        densPeak,
        sampleCount: psiSamples.length,
        kernel: META.kernel,
        status: ok ? "shell+angles+psi-grid-from-kernel" : "visual-shell-scaled",
        criterion: ok
          ? "Cáscara = r_mp; e⁻ ~|Yℓm|²; ψ muestreada en 12 puntos del kernel. Nube = estilo SpaXium."
          : "n>3: radio extrapolado; kernel hidrogenoide solo hasta n=3.",
      };
    },
    dispose() {
      engine.root.remove(root);
      well.geometry.dispose();
      wellMat.dispose();
      sharedSphere.dispose();
      clearAll();
    },
  };
}
