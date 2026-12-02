import * as THREE from "three";

/**
 * Macroescala · 2 cuerpos · gravedad TUEP (hipotético, Eq. 13–14):
 * Gradiente presión / subpresión del Espacio + empuje (−∇P) + acercamiento animado.
 */
export function createGravityFog(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const SEP0 = 3.0;
  const SEP_MIN = 1.05;
  const APPROACH_DUR = 2.4; // arranque inmediato y cruce rápido

  const state = {
    mass: 1.35,
    push: 1.2,
    t0: 0,
    playing: true,
  };

  const c1 = new THREE.Vector3(-SEP0 * 0.5, 0, 0);
  const c2 = new THREE.Vector3(SEP0 * 0.5, 0, 0);

  const uniforms = {
    uTime: { value: 0 },
    uMass: { value: state.mass },
    uPush: { value: state.push },
    uC1: { value: c1.clone() },
    uC2: { value: c2.clone() },
  };

  // —— Plano XY: mapa legible de presión (+) / subpresión (−) ——
  const planeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: uniforms.uTime,
      uMass: uniforms.uMass,
      uPush: uniforms.uPush,
      uC1: uniforms.uC1,
      uC2: uniforms.uC2,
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
uniform float uPush;
uniform vec3 uC1;
uniform vec3 uC2;
varying vec2 vXy;

float under(vec2 p, vec2 c, float m) {
  float r = length(p - c) + 0.22;
  return m / r;
}

void main() {
  vec2 p = vXy;
  float R = 4.8;
  float fade = 1.0 - smoothstep(R * 0.78, R, length(p));
  if (fade < 0.02) discard;

  float u = under(p, uC1.xy, uMass) + under(p, uC2.xy, uMass * 0.88);

  // Puente de subpresión entre cuerpos
  vec2 mid = 0.5 * (uC1.xy + uC2.xy);
  vec2 axis = normalize(uC2.xy - uC1.xy + 1e-5);
  float halfSep = 0.5 * length(uC2.xy - uC1.xy);
  float along = dot(p - mid, axis);
  float radial = length(p - mid - axis * along);
  float bridge = exp(-pow(along / max(halfSep, 0.15), 2.0) * 0.95)
               * exp(-radial * radial * 3.4)
               * uMass * 0.7 * uPush;
  u += bridge;

  float pulse = 0.92 + 0.08 * sin(uTime * 1.5 + u * 1.8);
  u *= pulse;

  // Presión de fondo ≈ 1; subpresión = u alta → valle
  // dens 0 = presión normal (ámbar suave); dens 1 = subpresión fuerte (cian)
  float dens = clamp(u * 0.34, 0.0, 1.25);

  vec3 pressC = vec3(0.55, 0.32, 0.16);   // presión (cálido)
  vec3 midC   = vec3(0.22, 0.38, 0.48);
  vec3 underC = vec3(0.35, 0.88, 1.0);    // subpresión (cian)

  vec3 col = mix(pressC, midC, smoothstep(0.0, 0.4, dens));
  col = mix(col, underC, smoothstep(0.35, 1.05, dens));

  // Contorno suave del valle
  float rim = smoothstep(0.22, 0.28, dens) * (1.0 - smoothstep(0.28, 0.55, dens));
  col = mix(col, underC, rim * 0.35);

  float a = fade * (0.22 + 0.55 * dens);
  gl_FragColor = vec4(col, a);
}
`,
  });

  const plane = new THREE.Mesh(new THREE.CircleGeometry(4.8, 96), planeMat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.y = -0.02;
  group.add(plane);

  // —— Halo volumétrico suave (misma física, más tenue) ——
  const volMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: uniforms.uTime,
      uMass: uniforms.uMass,
      uPush: uniforms.uPush,
      uC1: uniforms.uC1,
      uC2: uniforms.uC2,
    },
    vertexShader: /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    fragmentShader: /* glsl */ `
uniform float uTime;
uniform float uMass;
uniform float uPush;
uniform vec3 uC1;
uniform vec3 uC2;
varying vec3 vPos;

float under3(vec3 p, vec3 c, float m) {
  return m / (length(p - c) + 0.3);
}

void main() {
  float rb = length(vPos);
  float fade = 1.0 - smoothstep(3.8, 4.5, rb);
  float u = under3(vPos, uC1, uMass) + under3(vPos, uC2, uMass * 0.88);
  vec3 mid = 0.5 * (uC1 + uC2);
  float bridge = exp(-length(vPos - mid) * 1.5) * uMass * 0.35 * uPush;
  u = (u + bridge) * (0.9 + 0.1 * sin(uTime * 1.4));
  float dens = clamp(u * 0.28, 0.0, 1.0);
  vec3 col = mix(vec3(0.15, 0.25, 0.35), vec3(0.4, 0.85, 0.98), dens);
  float a = fade * dens * 0.16;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(4.5, 48, 32), volMat));

  // —— Cuerpos ——
  const bodyMat = new THREE.MeshBasicMaterial({ color: 0xe8a45a, transparent: true, opacity: 0.98 });
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x3a4550,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const body1 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 20), bodyMat);
  const halo1 = new THREE.Mesh(new THREE.SphereGeometry(0.52, 20, 14), haloMat);
  const body2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 20), bodyMat.clone());
  const halo2 = new THREE.Mesh(new THREE.SphereGeometry(0.44, 20, 14), haloMat.clone());
  group.add(body1, halo1, body2, halo2);

  // —— Flechas (pocas, se reposicionan con los cuerpos) ——
  const arrowGroup = new THREE.Group();
  group.add(arrowGroup);
  const arrowMat = new THREE.MeshBasicMaterial({ color: 0x92d0de, transparent: true, opacity: 0.88 });
  const shaftGeo = new THREE.CylinderGeometry(0.024, 0.024, 1, 7);
  shaftGeo.translate(0, 0.5, 0);
  const headGeo = new THREE.ConeGeometry(0.075, 0.2, 8);
  headGeo.translate(0, 0.1, 0);

  /** @type {THREE.Group[]} */
  const arrowPool = [];

  function ensureArrow() {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(shaftGeo, arrowMat), new THREE.Mesh(headGeo, arrowMat));
    arrowGroup.add(g);
    arrowPool.push(g);
    return g;
  }

  function setArrow(g, from, toward, scale) {
    const dir = new THREE.Vector3().subVectors(toward, from);
    const len = dir.length();
    if (len < 1e-4) {
      g.visible = false;
      return;
    }
    dir.multiplyScalar(1 / len);
    const tipLen = Math.min(1.05, 0.32 + scale * 0.45);
    g.visible = true;
    g.position.copy(from);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const shaft = g.children[0];
    const head = g.children[1];
    shaft.scale.set(1, tipLen * 0.78, 1);
    head.position.y = tipLen * 0.78;
  }

  function layoutArrows() {
    while (arrowPool.length < 8) ensureArrow();
    for (const g of arrowPool) g.visible = false;

    const left = c1;
    const right = c2;
    const mid = left.clone().add(right).multiplyScalar(0.5);
    const m = state.mass * state.push;

    const specs = [
      [left.clone().add(new THREE.Vector3(-1.65, 0, 0)), left, m * 0.7],
      [left.clone().add(new THREE.Vector3(-1.2, 0.95, 0)), mid, m * 0.55],
      [left.clone().add(new THREE.Vector3(-1.2, -0.95, 0)), mid, m * 0.55],
      [right.clone().add(new THREE.Vector3(1.65, 0, 0)), right, m * 0.7],
      [right.clone().add(new THREE.Vector3(1.2, 0.95, 0)), mid, m * 0.55],
      [right.clone().add(new THREE.Vector3(1.2, -0.95, 0)), mid, m * 0.55],
      [new THREE.Vector3(mid.x, 1.7, 0), mid, m * 0.5],
      [new THREE.Vector3(mid.x, -1.7, 0), mid, m * 0.5],
    ];
    for (let i = 0; i < specs.length; i++) {
      const [from, to, sc] = specs[i];
      setArrow(arrowPool[i], from, to, sc);
    }
  }

  function sepAt(elapsed) {
    if (!state.playing) elapsed = 0;
    const u = Math.min(1, Math.max(0, elapsed / APPROACH_DUR));
    // Arranque con velocidad clara; frena al juntarse
    const e = 1 - Math.pow(1 - u, 2.4);
    return SEP0 + (SEP_MIN - SEP0) * e;
  }

  function sync(elapsed) {
    const sep = sepAt(elapsed);
    c1.set(-sep * 0.5, 0, 0);
    c2.set(sep * 0.5, 0, 0);
    uniforms.uC1.value.copy(c1);
    uniforms.uC2.value.copy(c2);
    body1.position.copy(c1);
    halo1.position.copy(c1);
    body2.position.copy(c2);
    halo2.position.copy(c2);
    layoutArrows();
  }

  /** @param {number} [tNow] */
  function reset(tNow) {
    state.t0 = tNow ?? uniforms.uTime.value;
    state.playing = true;
    sync(0);
  }

  sync(0);

  return {
    show(cfg = {}) {
      group.visible = true;
      state.mass = cfg.mass ?? 1.35;
      state.push = cfg.push ?? 1.2;
      uniforms.uMass.value = state.mass;
      uniforms.uPush.value = state.push;
      reset(cfg.t0);
    },
    hide() {
      group.visible = false;
    },
    reset,
    tick(t) {
      if (!group.visible) return;
      uniforms.uTime.value = t;
      // Si show/reset llegó antes del primer frame útil, ancla t0 aquí
      if (state.playing && state.t0 <= 0 && t > 0) state.t0 = t;
      const elapsed = state.playing ? Math.max(0, t - state.t0) : 0;
      sync(elapsed);
      if (elapsed >= APPROACH_DUR) state.playing = false;
    },
    dispose() {
      engine.root.remove(group);
      plane.geometry.dispose();
      planeMat.dispose();
      volMat.dispose();
      body1.geometry.dispose();
      body2.geometry.dispose();
      halo1.geometry.dispose();
      halo2.geometry.dispose();
      bodyMat.dispose();
      body2.material.dispose();
      haloMat.dispose();
      halo2.material.dispose();
      shaftGeo.dispose();
      headGeo.dispose();
      arrowMat.dispose();
    },
  };
}
