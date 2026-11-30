import * as THREE from "three";
import { buildLatticeHoneycomb, TEMPLATES } from "./lattice.js";

const SEED = [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(2, 0, 0),
  new THREE.Vector3(1, 1, 1),
  new THREE.Vector3(1, -1, 1),
];

const _S = new THREE.Matrix3();
const _T = new THREE.Matrix3();
const _R = new THREE.Matrix3();
const _m4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();

function seedGeometry() {
  const pos = new Float32Array(12);
  const idx = new Uint16Array([0, 1, 2, 0, 1, 3, 0, 2, 3, 1, 2, 3]);
  for (let i = 0; i < 4; i++) {
    pos[i * 3] = SEED[i].x;
    pos[i * 3 + 1] = SEED[i].y;
    pos[i * 3 + 2] = SEED[i].z;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  return geo;
}

function matrixToTet(verts, scale, out) {
  const a = verts[0];
  const b = verts[1];
  const c = verts[2];
  const d = verts[3];
  _S.set(
    SEED[1].x - SEED[0].x,
    SEED[2].x - SEED[0].x,
    SEED[3].x - SEED[0].x,
    SEED[1].y - SEED[0].y,
    SEED[2].y - SEED[0].y,
    SEED[3].y - SEED[0].y,
    SEED[1].z - SEED[0].z,
    SEED[2].z - SEED[0].z,
    SEED[3].z - SEED[0].z
  );
  _T.set(
    (b[0] - a[0]) * scale,
    (c[0] - a[0]) * scale,
    (d[0] - a[0]) * scale,
    (b[1] - a[1]) * scale,
    (c[1] - a[1]) * scale,
    (d[1] - a[1]) * scale,
    (b[2] - a[2]) * scale,
    (c[2] - a[2]) * scale,
    (d[2] - a[2]) * scale
  );
  const sInv = _S.clone().invert();
  _R.copy(_T).multiply(sInv);
  out.set(
    _R.elements[0],
    _R.elements[3],
    _R.elements[6],
    0,
    _R.elements[1],
    _R.elements[4],
    _R.elements[7],
    0,
    _R.elements[2],
    _R.elements[5],
    _R.elements[8],
    0,
    0,
    0,
    0,
    1
  );
  // seed[0] = 0 → traslación = a * scale
  _pos.set(a[0] * scale, a[1] * scale, a[2] * scale);
  out.setPosition(_pos);
  return out;
}

const VERT_SHADER = /* glsl */ `
attribute vec3 aCen;
varying vec3 vColor;
varying float vAlpha;
varying float vUnder; // 1 = subpresion → tetraedro punteado

uniform float uTime;
uniform int uMode;
uniform float uAmp;
uniform float uK;
uniform float uOmega;
uniform float uMass;
uniform float uRs;
uniform float uN;
uniform float uL;
uniform float uM;
uniform float uZ;
uniform float uNuclear;
uniform float uLens;
uniform int uPol;
uniform float uBreath;
uniform int uColorMode;
uniform vec3 uHelixPts[128]; // tren helicoide precalculado en CPU (continuo)

float assocLegendre(float L, float M, float x) {
  float s2 = max(1.0 - x * x, 1e-6);
  float s = sqrt(s2);
  if (L < 0.5) return 1.0;
  if (L < 1.5) {
    if (abs(M) < 0.5) return x;
    return -s;
  }
  if (L < 2.5) {
    if (abs(M) < 0.5) return 0.5 * (3.0 * x * x - 1.0);
    if (abs(M) < 1.5) return -3.0 * x * s;
    return 3.0 * s2;
  }
  if (abs(M) < 0.5) return 0.5 * x * (5.0 * x * x - 3.0);
  if (abs(M) < 1.5) return -1.5 * (5.0 * x * x - 1.0) * s;
  if (abs(M) < 2.5) return 15.0 * x * s2;
  return -15.0 * s2 * s;
}

float radialNodes(float rho, float n, float L) {
  // Polinomios asociados de Laguerre (esquema) para n=1..4 — nodos completos
  float base = exp(-rho * 0.5) * pow(max(rho, 1e-4), L);
  float node = 1.0;
  float nr = n - L - 1.0;
  if (nr < 0.5) node = 1.0;
  else if (L < 0.5) {
    if (n < 1.5) node = 1.0;
    else if (n < 2.5) node = 1.0 - rho;
    else if (n < 3.5) node = 1.0 - 2.0 * rho + (2.0 / 3.0) * rho * rho;
    else node = 1.0 - 3.0 * rho + 2.0 * rho * rho - (1.0 / 3.0) * rho * rho * rho;
  } else if (L < 1.5) {
    if (n < 2.5) node = 1.0;
    else if (n < 3.5) node = 1.0 - 0.5 * rho;
    else node = 1.0 - rho + (1.0 / 6.0) * rho * rho;
  } else if (L < 2.5) {
    if (n < 3.5) node = 1.0;
    else node = 1.0 - (1.0 / 3.0) * rho;
  } else {
    node = 1.0;
  }
  return base * node;
}

float angularY(float L, float M, float theta, float phi) {
  float c = cos(theta);
  float s = sin(theta);
  float P = assocLegendre(L, abs(M), c);
  // Normalización aproximada para que |Y| ~ O(1) en lóbulos
  float norm = 1.0;
  if (L < 0.5) norm = 0.28;
  else if (L < 1.5) norm = 0.55;
  else if (L < 2.5) norm = 0.7;
  else norm = 0.85;
  float az = 1.0;
  if (abs(M) > 0.5) {
    float a = abs(M) * phi;
    az = (M >= 0.0) ? cos(a) : sin(a);
  } else if (L >= 0.5) {
    // lóbulo axial: potenciar contraste vs ecuador
    az = 1.0;
  }
  return P * az * norm * (0.65 + 0.35 * s * s + 0.15);
}

float distSeg(vec3 p, vec3 a, vec3 b) {
  vec3 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
  return length(p - (a + ab * t));
}

/** Nudo tipo trébol (masa): tren enrollado cerrado → subpresión. */
float trefoilMass(vec3 p, float scale, float tubeR, float tNow) {
  float best = 1e5;
  float bestT = 0.0;
  const int N = 56;
  for (int i = 0; i < N; i++) {
    float t0 = float(i) / float(N) * 6.2831853;
    float t1 = float(i + 1) / float(N) * 6.2831853;
    vec3 a = scale * vec3(
      sin(t0) + 2.0 * sin(2.0 * t0),
      cos(t0) - 2.0 * cos(2.0 * t0),
      -sin(3.0 * t0)
    );
    vec3 b = scale * vec3(
      sin(t1) + 2.0 * sin(2.0 * t1),
      cos(t1) - 2.0 * cos(2.0 * t1),
      -sin(3.0 * t1)
    );
    float d = distSeg(p, a, b);
    if (d < best) {
      best = d;
      bestT = t0;
    }
  }
  float wire = 1.0 - smoothstep(tubeR * 0.2, tubeR, best);
  // Siempre subpresión (masa); leve pulso a lo largo del nudo
  return -wire * (1.15 + 0.2 * sin(bestT * 3.0 - tNow * 2.4));
}

/** Tren de onda sobre un círculo máximo (eje = normal del plano). */
float circleWaveTrain(vec3 p, vec3 axis, float R, float tubeR, float kWave, float omega, float ph0, float tNow) {
  axis = normalize(axis);
  vec3 q = p - axis * dot(p, axis);
  float rq = length(q);
  if (rq < 1e-5) return 0.0;
  vec3 closest = q * (R / rq);
  float d = length(p - closest);
  float wire = 1.0 - smoothstep(tubeR * 0.18, tubeR, d);
  if (wire < 0.01) return 0.0;
  vec3 ref = abs(axis.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 e1 = normalize(cross(axis, ref));
  vec3 e2 = cross(axis, e1);
  float ang = atan(dot(closest, e2), dot(closest, e1));
  // Compresión (+) / rarefacción (−) viajando por el tren
  float pol = sin(ang * kWave - omega * tNow + ph0);
  return wire * pol;
}

float field(vec3 p) {
  float r = length(p) + 1e-4;
  float theta = acos(clamp(p.z / r, -1.0, 1.0));
  float phi = atan(p.y, p.x);

  if (uMode == 0) {
    return uBreath * sin(uTime * 1.5 + p.x * 0.7 + p.y) * uAmp;
  }
  if (uMode == 1) {
    // Luz viajera (Eq. 8 / ap. 04): cos(k·x − ωτ), ω≈c|k| (unidades c=1 → ω=|k|)
    float ball = smoothstep(14.2, 10.8, r);
    float phase = uK * p.x - uOmega * uTime;
    return cos(phase) * ball * uAmp;
  }
  if (uMode == 2) {
    // Radial viajera: paquete esférico saliente ~ (1/r) sin(kr − ωτ), ω=ck
    float ball = smoothstep(14.2, 10.8, r);
    float ampR = 1.0 / max(r, 0.55);
    float phase = uK * r - uOmega * uTime;
    return ampR * sin(phase) * ball * uAmp * 2.2;
  }
  if (uMode == 9) {
    // Estacionaria esférica: j₀(kr)cos(ωτ) = sin(kr)/r · cos(ωτ)
    // Nodos = cáscaras fijas (puente a orbitales; ap. 05)
    float ball = smoothstep(14.2, 10.8, r);
    float j0 = sin(uK * r) / max(r, 0.45);
    return j0 * cos(uOmega * uTime) * ball * uAmp * 3.4;
  }
  if (uMode == 3) {
    // Átomo didáctico (SpaXium → TUEP):
    // · Masa = cuantos/tramos de luz enrollados en nudo → subpresión
    // · Electrón = trenes +/− en círculos máximos entrelazados (jaula esférica)
    // · Enroscamiento Lissajous: más ℓ/n → malla de órbitas más densa
    // · Embudo helicoidal hacia el nudo («viaje por el interior del átomo»)
    float omegaN = max(uOmega, 0.9) / max(uN * uN, 1.0);
    float Rshell = 0.78 + 0.58 * uN + 0.1 * uL;
    float tubeR = 0.1 + 0.01 * uN;
    float kWave = 4.0 + uN * 1.2 + abs(uM);
    float Yw = abs(angularY(uL, uM, theta, phi));
    float lobeW = 0.3 + 0.7 * clamp(Yw * 1.8, 0.0, 1.0);

    // Jaula de círculos máximos (figura: órbitas que se cruzan en polos)
    float trains = 0.0;
    float nCoils = clamp(4.0 + uL * 3.0 + uN + abs(uM), 4.0, 14.0);
    for (int i = 0; i < 14; i++) {
      if (float(i) >= nCoils) break;
      float a = float(i) * 3.14159265 / max(nCoils, 1.0);
      float tilt = 0.55 + 0.4 * uL + 0.2 * abs(uM);
      // Dos familias ortogonales → densificación tipo Lissajous / CRT
      vec3 axisA = normalize(vec3(
        sin(a + uM * 0.35) * cos(tilt * 0.6),
        cos(a * 0.95 + uL * 0.25),
        sin(a * 1.05) * sin(tilt)
      ));
      vec3 axisB = normalize(vec3(
        cos(a * 1.1 + 0.8),
        sin(a + uM * 0.2) * cos(tilt * 0.5),
        cos(a * 0.7) * sin(tilt + 0.4)
      ));
      float ph = float(i) * 0.55 + uM * 0.4;
      trains += circleWaveTrain(p, axisA, Rshell, tubeR, kWave, omegaN, ph, uTime);
      trains += 0.72 * circleWaveTrain(p, axisB, Rshell * 0.97, tubeR * 0.92, kWave, omegaN, ph + 1.1, uTime);
      if (uN > 1.5) {
        trains += 0.4 * circleWaveTrain(
          p, axisA, Rshell * (0.42 + 0.08 * uN), tubeR * 0.8, kWave * 0.9, omegaN * 1.1, ph + 0.9, uTime
        );
      }
    }
    trains *= lobeW * 1.15;

    // Embudo: tren que se enrosca hacia el nudo (dibujo electrón / interior)
    float funnel = 0.0;
    {
      float tip = 0.14;
      float flare = Rshell * 0.92;
      // Eje del embudo inclinado según ℓm
      vec3 fAx = normalize(vec3(0.25 * uM, 0.85, 0.2 * uL + 0.15));
      float along = dot(p, fAx);
      float tF = clamp((along + flare * 0.15) / max(flare * 0.95, 0.2), 0.0, 1.0);
      float Rf = mix(tip, flare, tF * tF);
      vec3 radial = p - fAx * along;
      float dR = abs(length(radial) - Rf);
      float tubeF = 0.07 + 0.04 * (1.0 - tF);
      float wireF = 1.0 - smoothstep(tubeF * 0.2, tubeF, dR);
      float angF = atan(radial.z, radial.x);
      float turns = 6.0 + 2.0 * uN;
      float polF = sin(angF * turns - omegaN * uTime * 1.4 + tF * 8.0);
      funnel = wireF * polF * (0.55 + 0.45 * (1.0 - tF)) * 1.1;
    }

    // Nudo = tramos de luz convertidos en «partícula» (más enrollado / denso)
    float knotScale = 0.13 * (0.9 + 0.4 * max(uNuclear, 0.5));
    float knotTube = 0.11 + 0.025 * max(uNuclear, 0.5);
    float knot = trefoilMass(p, knotScale, knotTube, uTime) * max(uNuclear, 0.6) * 2.1;
    // Segundo bucle más pequeño (enroscamiento extra)
    knot += 0.55 * trefoilMass(p, knotScale * 0.62, knotTube * 0.75, uTime + 1.7) * max(uNuclear, 0.5);

    // Valle de subpresión del nudo
    float well = -0.42 * max(uNuclear, 0.4) * exp(-(r * r) * 5.8);

    float ball = smoothstep(4.85, 4.05, r);
    float fieldAt = trains + funnel + knot + well;
    return clamp(fieldAt, -2.9, 2.9) * ball * uAmp;
  }
  if (uMode == 4) {
    // Gravedad TUEP en malla fija (ẋ_v=0): valle P + frentes de empuje −∇P → cuerpo
    // uPol: 0 = 1 cuerpo, 1 = 2 cuerpos, 2 = 2 cuerpos + empuje fuerte
    vec3 c1 = vec3(0.0);
    vec3 c2 = vec3(1.85, 0.15, 0.0);
    float r1 = length(p - c1) + 1e-4;
    float r2 = length(p - c2) + 1e-4;
    float T1 = uMass;
    float T2 = (uPol >= 1) ? uMass * 0.72 * max(uLens, 0.5) : 0.0;
    float pushGain = (uPol >= 2) ? 1.45 : 1.0;
    // Eq. 13 esquemática: P_esp/P0 ≈ 1 − α 𝒯/r
    float P = 1.0 - T1 * 1.05 / (r1 + 0.4) - T2 * 1.05 / (r2 + 0.4);
    P = clamp(P, 0.04, 1.12);
    float matter = T1 * exp(-r1 * r1 * 11.0) + T2 * exp(-r2 * r2 * 11.0);
    float well = (P - 1.0) * 2.4;
    // Frentes que colapsan al centro (vértices fijos; solo cambia el campo)
    float front1 = sin(r1 * 6.2 - uTime * 3.1 * pushGain);
    float shell1 = exp(-pow(r1 - fract(uTime * 0.35) * 3.2 - 0.4, 2.0) * 2.8);
    float push1 = front1 * (0.35 + 0.65 * shell1) * 0.7;
    float push2 = 0.0;
    if (T2 > 0.01) {
      float front2 = sin(r2 * 6.2 - uTime * 3.1 * pushGain);
      float shell2 = exp(-pow(r2 - fract(uTime * 0.35 + 0.5) * 3.0 - 0.4, 2.0) * 2.8);
      push2 = front2 * (0.35 + 0.65 * shell2) * 0.65;
    }
    float push = (push1 + push2) * pushGain;
    float ball = smoothstep(5.1, 4.2, r);
    return clamp(well + matter * 1.55 - push * (1.1 - P), -2.2, 2.2) * ball * uAmp;
  }
  if (uMode == 5) {
    // Ondas gravitatorias didácticas: frente esférico + cuadrupolo h₊ / hₓ (σᵢⱼ)
    float rr = max(r, 0.35);
    float wave = sin(uK * rr - uOmega * uTime) / rr;
    float r2 = p.y * p.y + p.z * p.z + 0.12;
    float hplus = (p.y * p.y - p.z * p.z) / r2;
    float hcross = (2.0 * p.y * p.z) / r2;
    float ball = smoothstep(5.0, 3.6, r);
    float env = wave * uAmp * 2.8 * ball;
    if (uPol == 0) return env * hplus;
    if (uPol == 1) return env * hcross;
    float w2 = sin(uK * rr - uOmega * uTime + 0.785) / rr;
    return env * 0.55 * hplus + w2 * uAmp * 2.4 * ball * 0.45 * hcross;
  }
  if (uMode == 6) {
    float P = max(0.0, 1.0 - (uRs * uMass * 0.7) / (r + 0.05));
    float crawl = sin(phi * 3.0 + uTime * (0.2 + P * 2.5));
    float trapped = r < uRs * 1.1 ? crawl * P * 0.3 : crawl * 0.15 * P;
    return tanh((P - 0.5) * 2.0 + trapped * 0.4);
  }
  if (uMode == 7) {
    float Rh = uRs * 1.7;
    float sterile = -uMass * exp(-(r * r) / (2.0 * Rh * Rh));
    float baryon = -uLens * exp(-(r * r) / 0.6) * (0.7 + 0.3 * sin(uTime * 2.2 + phi * 2.0));
    return tanh(sterile + baryon);
  }
  if (uMode == 8) {
    // Capsula continua: distancia a segmentos (tets siempre en contacto)
    float tubeR = 0.36;
    float best = 1e5;
    float bestI = 0.0;
    for (int i = 0; i < 127; i++) {
      vec3 a = uHelixPts[i];
      vec3 b = uHelixPts[i + 1];
      vec3 ab = b - a;
      float ab2 = max(dot(ab, ab), 1e-8);
      float tt = clamp(dot(p - a, ab) / ab2, 0.0, 1.0);
      float d = length(p - (a + ab * tt));
      if (d < best) {
        best = d;
        bestI = float(i) + tt;
      }
    }
    float taper = 1.0 - smoothstep(61.0, 63.5, abs(bestI - 63.5));
    float wire = (1.0 - smoothstep(tubeR * 0.2, tubeR, best)) * taper;
    float pol = sin(bestI * 0.7 - uTime * max(uOmega, 0.5) * 0.35);
    float signed = sign(pol + 1e-4) * (0.92 + 0.08 * abs(pol));
    float ball = smoothstep(14.2, 10.8, r);
    return wire * signed * ball * uAmp;
  }
  return 0.0;
}

vec3 tensionColor(float s) {
  float w = clamp(abs(s) * 1.15 + 0.12, 0.0, 1.0);
  vec3 c;
  if (s >= 0.0) c = vec3(0.83 + 0.1 * s, 0.55 + 0.15 * s, 0.28);
  else {
    float u = 1.0 + s;
    c = vec3(0.35 + 0.1 * u, 0.65 + 0.1 * u, 0.78 + 0.05 * u);
  }
  return mix(vec3(0.12, 0.16, 0.2), c, w);
}

vec3 densityHeat(float d) {
  float a = clamp(d, 0.0, 1.0);
  vec3 c0 = vec3(0.04, 0.02, 0.07);
  vec3 c1 = vec3(0.42, 0.08, 0.55);
  vec3 c2 = vec3(0.95, 0.42, 0.12);
  vec3 c3 = vec3(1.0, 0.96, 0.78);
  if (a < 0.28) return mix(c0, c1, a / 0.28);
  if (a < 0.62) return mix(c1, c2, (a - 0.28) / 0.34);
  return mix(c2, c3, (a - 0.62) / 0.38);
}

void main() {
  vec4 world = instanceMatrix * vec4(position, 1.0);
  float s = field(aCen);
  vUnder = 0.0;
  if (uColorMode == 1) {
    float d = abs(s);
    // Heatmap tipo referencia: picos blancos, malla casi invisible
    vColor = densityHeat(pow(clamp(d * 0.55, 0.0, 1.0), 0.55));
    vAlpha = mix(0.02, 1.0, smoothstep(0.04, 0.38, d));
  } else if (uColorMode == 2) {
    float d = abs(s);
    // Presion (+) calida solida · subpresion (−) cian punteada
    vec3 plusC = mix(vec3(0.95, 0.55, 0.22), vec3(1.0, 0.92, 0.7), smoothstep(0.2, 1.1, d));
    vec3 minusC = mix(vec3(0.2, 0.72, 0.95), vec3(0.75, 0.95, 1.0), smoothstep(0.2, 1.1, d));
    vec3 idleC = vec3(0.28, 0.34, 0.42);
    if (d < 0.08) {
      vColor = idleC;
      vAlpha = 0.012;
    } else {
      vColor = s >= 0.0 ? plusC : minusC;
      vAlpha = mix(0.88, 1.0, smoothstep(0.08, 0.4, d));
      vUnder = s < 0.0 ? 1.0 : 0.0;
    }
  } else if (uColorMode == 3) {
    // Gravedad: ámbar = materia 𝒯; cian = subpresión; cálido suave = empuje basal
    float d = abs(s);
    if (s > 0.35) {
      vColor = mix(vec3(0.85, 0.45, 0.18), vec3(1.0, 0.92, 0.65), smoothstep(0.35, 1.6, s));
      vAlpha = mix(0.2, 1.0, smoothstep(0.35, 1.4, s));
    } else if (s < -0.08) {
      vColor = mix(vec3(0.12, 0.22, 0.32), vec3(0.35, 0.82, 0.95), smoothstep(0.08, 1.2, d));
      vAlpha = mix(0.08, 0.9, smoothstep(0.06, 0.7, d));
      vUnder = 1.0;
    } else {
      vColor = vec3(0.22, 0.28, 0.34);
      vAlpha = 0.06;
    }
  } else {
    vColor = tensionColor(s);
    vAlpha = mix(0.08, 1.0, clamp(abs(s) * 0.9 + 0.12, 0.0, 1.0));
    vUnder = s < 0.0 ? 1.0 : 0.0;
  }
  gl_Position = projectionMatrix * modelViewMatrix * world;
}
`;

const FRAG_SHADER = /* glsl */ `
uniform float uOpacity;
varying vec3 vColor;
varying float vAlpha;
varying float vUnder;
void main() {
  float a = uOpacity * vAlpha;
  if (a < 0.004) discard;
  // Subpresion: tetraedro punteado (descarta pixeles en trama)
  if (vUnder > 0.5) {
    vec2 g = floor(gl_FragCoord.xy * 0.42);
    float dots = mod(g.x + g.y * 2.0, 3.0);
    if (dots > 0.5) discard;
    a *= 1.15;
  }
  gl_FragColor = vec4(vColor, a);
}
`;

/**
 * Malla mundial persistente (InstancedMesh).
 * No se destruye al cambiar de simulación; solo cambian uniforms del campo.
 */
export function createWorldMesh(engine, opts = {}) {
  let targetCount = opts.targetCount ?? 100_000;
  const proto = seedGeometry();

  const uniforms = {
    uTime: { value: 0 },
    uMode: { value: 0 },
    uAmp: { value: 0.7 },
    uK: { value: 1.2 },
    uOmega: { value: 2.5 },
    uMass: { value: 1.0 },
    uRs: { value: 1.0 },
    uN: { value: 2 },
    uL: { value: 1 },
    uM: { value: 0 },
    uZ: { value: 1 },
    uNuclear: { value: 1 },
    uLens: { value: 0.8 },
    uPol: { value: 0 },
    uOpacity: { value: 0.4 },
    uBreath: { value: 0 },
    uColorMode: { value: 0 },
    uHelixPts: {
      value: Array.from({ length: 128 }, () => new THREE.Vector3()),
    },
  };

  const HELIX_N = 128;
  const _spinEuler = new THREE.Euler(0, 0, 0, "XYZ");
  const _spinM4 = new THREE.Matrix4();
  const _spinM3 = new THREE.Matrix3();
  const _p0 = new THREE.Vector3();
  const _p1 = new THREE.Vector3();
  const _T = new THREE.Vector3();
  const _N = new THREE.Vector3();
  const _B = new THREE.Vector3();
  const _up = new THREE.Vector3();
  const _prevN = new THREE.Vector3(0, 1, 0);

  function eightOnSphereJS(s, Rs, squash, out) {
    const x = Math.sin(s);
    const y = squash * Math.sin(s) * Math.cos(s);
    const z = 0.28 * Math.cos(2 * s);
    const len = Math.hypot(x, y, z) || 1;
    return out.set((Rs * x) / len, (Rs * y) / len, (Rs * z) / len);
  }

  function bakeHelix(t) {
    const Rs = 7.4;
    const halfLen = 3.55;
    const helixR = 0.62; // muelle mas cerrado
    const nCoil = 15;
    const omega = Math.max(uniforms.uOmega.value, 0.5);
    const sHead = t * omega * 0.32;
    _spinEuler.set(t * 0.15, t * 0.23, t * 0.37, "XYZ");
    _spinM4.makeRotationFromEuler(_spinEuler);
    _spinM3.setFromMatrix4(_spinM4);
    const pts = uniforms.uHelixPts.value;
    _prevN.set(0, 1, 0);
    for (let i = 0; i < HELIX_N; i++) {
      const u = (i + 0.5) / HELIX_N * 2 - 1;
      const s = sHead + u * halfLen;
      eightOnSphereJS(s, Rs, 1.25, _p0).applyMatrix3(_spinM3);
      eightOnSphereJS(s + 0.03, Rs, 1.25, _p1).applyMatrix3(_spinM3);
      _T.subVectors(_p1, _p0);
      if (_T.lengthSq() < 1e-10) _T.set(1, 0, 0);
      else _T.normalize();
      // Transporte paralelo: evita saltos de Frenet (huecos en el muelle)
      _N.copy(_prevN).addScaledVector(_T, -_prevN.dot(_T));
      if (_N.lengthSq() < 1e-8) {
        _up.set(Math.abs(_T.y) < 0.92 ? 0 : 1, Math.abs(_T.y) < 0.92 ? 1 : 0, 0);
        _N.crossVectors(_T, _up);
      }
      _N.normalize();
      _prevN.copy(_N);
      _B.crossVectors(_T, _N);
      const th = nCoil * Math.PI * 2 * (u * 0.5 + 0.5) + t * omega * 0.9;
      const c = Math.cos(th);
      const sn = Math.sin(th);
      pts[i].set(
        _p0.x + helixR * (c * _N.x + sn * _B.x),
        _p0.y + helixR * (c * _N.y + sn * _B.y),
        _p0.z + helixR * (c * _N.z + sn * _B.z)
      );
    }
  }

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.FrontSide, // menos overdraw al hacer zoom
    uniforms,
    vertexShader: VERT_SHADER,
    fragmentShader: FRAG_SHADER,
  });

  let mesh = null;
  let count = 0;
  let halfExtent = 1;
  let tetMul = 1;

  function clearMesh() {
    if (!mesh) return;
    engine.world.remove(mesh);
    if (mesh.geometry && mesh.geometry !== proto) mesh.geometry.dispose();
    mesh.dispose();
    mesh = null;
  }

  function rebuild(nextTarget = targetCount, optsRebuild = {}) {
    if (optsRebuild.tetMul != null) tetMul = optsRebuild.tetMul;
    targetCount = Math.max(64, Math.min(2_000_000, nextTarget | 0));
    const built = buildLatticeHoneycomb(targetCount);
    count = built.count;
    halfExtent = built.halfExtent;
    // Radio de bola en mundo (override por escala; default 4.6)
    const ballR = optsRebuild.ballR != null ? optsRebuild.ballR : 4.6;
    const scale = ballR / Math.max(halfExtent, 1);
    const tetScale = scale * tetMul;

    clearMesh();

    const g = proto.clone();
    const cens = new Float32Array(count * 3);
    mesh = new THREE.InstancedMesh(g, mat, count);
    mesh.frustumCulled = true;
    mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);

    // Tamaño visual del tet (tetMul) ≠ paso de la red (scale): así cada escala se lee distinta
    const bases = TEMPLATES.map((tmpl) => {
      const m = new THREE.Matrix4();
      matrixToTet(tmpl, tetScale, m);
      m.setPosition(0, 0, 0);
      return m;
    });
    const tmp = new THREE.Matrix4();
    const tr = new THREE.Matrix4();

    for (let i = 0; i < count; i++) {
      const cell = built.cells[i];
      const tx = (cell.verts[0][0] - TEMPLATES[cell.orient][0][0]) * scale;
      const ty = (cell.verts[0][1] - TEMPLATES[cell.orient][0][1]) * scale;
      const tz = (cell.verts[0][2] - TEMPLATES[cell.orient][0][2]) * scale;
      tr.makeTranslation(tx, ty, tz);
      tmp.multiplyMatrices(tr, bases[cell.orient]);
      mesh.setMatrixAt(i, tmp);
      cens[i * 3] = cell.cx * scale;
      cens[i * 3 + 1] = cell.cy * scale;
      cens[i * 3 + 2] = cell.cz * scale;
    }
    mesh.instanceMatrix.needsUpdate = true;
    g.setAttribute("aCen", new THREE.InstancedBufferAttribute(cens, 3));

    engine.world.add(mesh);
    if (!optsRebuild.skipFit) fitCamera(ballR);
    return count;
  }

  function fitCamera(ballR = 4.6) {
    const d = Math.max(12, ballR * 3.4);
    engine.resetCamera([d * 0.95, d * 0.55, d], [0, 0, 0]);
    engine.controls.maxDistance = Math.max(48, ballR * 8);
    engine.controls.minDistance = Math.max(2.0, ballR * 0.35);
  }

  rebuild(targetCount, { skipFit: !!opts.skipFit, ballR: opts.ballR });
  bakeHelix(0);

  return {
    get count() {
      return count;
    },
    get targetCount() {
      return targetCount;
    },
    uniforms,
    rebuild,
    fitCamera,
    setField(cfg = {}) {
      const map = [
        ["mode", "uMode"],
        ["amp", "uAmp"],
        ["k", "uK"],
        ["omega", "uOmega"],
        ["mass", "uMass"],
        ["rs", "uRs"],
        ["n", "uN"],
        ["l", "uL"],
        ["m", "uM"],
        ["Z", "uZ"],
        ["nuclear", "uNuclear"],
        ["lens", "uLens"],
        ["pol", "uPol"],
        ["breath", "uBreath"],
        ["opacity", "uOpacity"],
        ["colorMode", "uColorMode"],
      ];
      for (const [k, u] of map) {
        if (cfg[k] == null) continue;
        // WebGL2: uniforms int deben ser enteros (si no, el programa falla en silencio)
        if (u === "uMode" || u === "uPol" || u === "uColorMode") {
          uniforms[u].value = cfg[k] | 0;
        } else {
          uniforms[u].value = cfg[k];
        }
      }
    },
    setVisible(v) {
      if (mesh) mesh.visible = !!v;
    },
    tick(t) {
      uniforms.uTime.value = t;
      if ((uniforms.uMode.value | 0) === 8) bakeHelix(t);
    },
    dispose() {
      clearMesh();
      proto.dispose();
      mat.dispose();
    },
  };
}

export const FieldMode = {
  IDLE: 0,
  WAVE_PLANE: 1,
  WAVE_RADIAL: 2,
  ATOM: 3,
  GRAVITY: 4,
  GWAVES: 5,
  BLACKHOLE: 6,
  DARKMATTER: 7,
  WAVE_SERPENTINE: 8,
  WAVE_STANDING: 9,
};
