import * as THREE from "three";

/**
 * Macroescala · ondas gravitatorias TUEP (hipotético):
 * Misma base 3D que 2 cuerpos / valle (plano presión + volumen),
 * con frentes cuadrupolares h₊ / hₓ saliendo de un par acelerado.
 */
export function createGwavesField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const SEP = 1.15;

  const state = {
    pol: 0, // 0 = h₊, 1 = hₓ, 2 = mixto
    amp: 1.2,
    k: 2.35,
    omega: 2.6,
  };

  const c1 = new THREE.Vector3(-SEP * 0.5, 0, 0);
  const c2 = new THREE.Vector3(SEP * 0.5, 0, 0);

  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: state.amp },
    uK: { value: state.k },
    uOmega: { value: state.omega },
    uPol: { value: state.pol },
    uC1: { value: c1.clone() },
    uC2: { value: c2.clone() },
  };

  // —— Plano XY: presión / subpresión + frentes cuadrupolares ——
  const planeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: uniforms.uTime,
      uAmp: uniforms.uAmp,
      uK: uniforms.uK,
      uOmega: uniforms.uOmega,
      uPol: uniforms.uPol,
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
uniform float uAmp;
uniform float uK;
uniform float uOmega;
uniform int uPol;
uniform vec3 uC1;
uniform vec3 uC2;
varying vec2 vXy;

void main() {
  vec2 p = vXy;
  float R = 4.8;
  float rr = length(p) + 1e-4;
  float fade = 1.0 - smoothstep(R * 0.78, R, rr);
  if (fade < 0.02) discard;

  // Valle suave del par fuente (misma lectura presión / subpresión)
  float uWell = 0.55 / (length(p - uC1.xy) + 0.28)
              + 0.55 / (length(p - uC2.xy) + 0.28);
  float dens0 = clamp(uWell * 0.28, 0.0, 0.85);

  // Cuadrupolo en el plano (proyección didáctica de h₊ / hₓ)
  float ang = atan(p.y, p.x);
  float hplus = cos(2.0 * ang);
  float hcross = sin(2.0 * ang);
  float pol =
    uPol == 0 ? hplus :
    uPol == 1 ? hcross :
    0.55 * hplus + 0.45 * hcross * cos(uTime * 0.7);

  float wave = sin(uK * rr - uOmega * uTime) / max(rr, 0.45);
  float env = exp(-rr * 0.12) * (1.0 - smoothstep(0.35, 0.95, dens0));
  float strain = wave * pol * uAmp * 1.35 * env;

  float dens = clamp(dens0 + abs(strain) * 0.55, 0.0, 1.3);

  vec3 pressC = vec3(0.55, 0.32, 0.16);
  vec3 midC   = vec3(0.22, 0.38, 0.48);
  vec3 underC = vec3(0.35, 0.88, 1.0);
  vec3 plusC  = vec3(0.95, 0.62, 0.28);
  vec3 crossC = vec3(0.72, 0.42, 0.88);

  vec3 col = mix(pressC, midC, smoothstep(0.0, 0.4, dens));
  col = mix(col, underC, smoothstep(0.35, 1.05, dens));

  // Tintado de polarización en crestas
  float crest = smoothstep(0.12, 0.45, abs(strain));
  vec3 polC = mix(plusC, crossC, uPol == 1 ? 1.0 : (uPol == 2 ? 0.5 : 0.0));
  col = mix(col, polC, crest * 0.55);
  if (strain > 0.0) col = mix(col, plusC, crest * 0.22);
  else col = mix(col, underC, crest * 0.28);

  float a = fade * (0.2 + 0.52 * dens + 0.25 * crest);
  gl_FragColor = vec4(col, clamp(a, 0.0, 0.9));
}
`,
  });

  const plane = new THREE.Mesh(new THREE.CircleGeometry(4.8, 96), planeMat);
  plane.rotation.x = -Math.PI * 0.5;
  plane.position.y = -0.02;
  group.add(plane);

  // —— Halo volumétrico ——
  const volMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: uniforms.uTime,
      uAmp: uniforms.uAmp,
      uK: uniforms.uK,
      uOmega: uniforms.uOmega,
      uPol: uniforms.uPol,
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
uniform float uAmp;
uniform float uK;
uniform float uOmega;
uniform int uPol;
varying vec3 vPos;

void main() {
  float rb = length(vPos);
  float fade = 1.0 - smoothstep(3.8, 4.5, rb);
  float rr = max(rb, 0.35);
  float ang = atan(vPos.z, vPos.x);
  float hplus = cos(2.0 * ang);
  float hcross = sin(2.0 * ang);
  float pol = uPol == 0 ? hplus : (uPol == 1 ? hcross : 0.5 * (hplus + hcross));
  float wave = sin(uK * rr - uOmega * uTime) / rr;
  float dens = clamp(abs(wave * pol) * uAmp * 0.55, 0.0, 1.0);
  vec3 col = mix(vec3(0.15, 0.25, 0.35), vec3(0.55, 0.75, 0.95), dens);
  if (uPol == 1) col = mix(col, vec3(0.65, 0.4, 0.85), dens * 0.45);
  float a = fade * dens * 0.14;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
}
`,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(4.5, 48, 32), volMat));

  // —— Par fuente (misma lectura visual que 2 cuerpos) ——
  const bodyMat = new THREE.MeshBasicMaterial({ color: 0xe8a45a, transparent: true, opacity: 0.98 });
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0x3a4550,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  const body1 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18), bodyMat);
  const halo1 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 18, 12), haloMat);
  const body2 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), bodyMat.clone());
  const halo2 = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12), haloMat.clone());
  group.add(body1, halo1, body2, halo2);

  // Anillos de frente (guía didáctica del radio de onda)
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x8ec4d6,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
  });
  const rings = [0, 1, 2].map(() => {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.018, 8, 64), ringMat.clone());
    mesh.rotation.x = Math.PI * 0.5;
    group.add(mesh);
    return mesh;
  });

  function syncBodies(t) {
    // Órbita lenta del par (fuente cuadrupolar)
    const w = state.omega * 0.22;
    const a = t * w;
    const s = SEP * (0.92 + 0.08 * Math.sin(t * state.omega * 0.5));
    c1.set(Math.cos(a) * s * 0.5, 0, Math.sin(a) * s * 0.5);
    c2.set(-c1.x, 0, -c1.z);
    uniforms.uC1.value.copy(c1);
    uniforms.uC2.value.copy(c2);
    body1.position.copy(c1);
    halo1.position.copy(c1);
    body2.position.copy(c2);
    halo2.position.copy(c2);

    for (let i = 0; i < rings.length; i++) {
      const phase = (t * state.omega * 0.35 + i * 0.95) % 3.6;
      const rad = 0.7 + phase * 1.05;
      rings[i].scale.setScalar(rad / 1.2);
      rings[i].material.opacity = 0.4 * (1.0 - phase / 3.6);
      rings[i].visible = rad < 4.4;
    }
  }

  function applyPol(pol) {
    state.pol = pol % 3;
    uniforms.uPol.value = state.pol;
  }

  return {
    show(cfg = {}) {
      group.visible = true;
      state.amp = cfg.amp ?? 1.2;
      state.k = cfg.k ?? 2.35;
      state.omega = cfg.omega ?? 2.6;
      uniforms.uAmp.value = state.amp;
      uniforms.uK.value = state.k;
      uniforms.uOmega.value = state.omega;
      applyPol(cfg.pol ?? state.pol);
    },
    hide() {
      group.visible = false;
    },
    setPol(pol) {
      applyPol(pol);
    },
    reset() {
      applyPol((state.pol + 1) % 3);
    },
    getPol() {
      return state.pol;
    },
    tick(t) {
      if (!group.visible) return;
      uniforms.uTime.value = t;
      syncBodies(t);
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
      for (const r of rings) {
        r.geometry.dispose();
        r.material.dispose();
      }
    },
  };
}
