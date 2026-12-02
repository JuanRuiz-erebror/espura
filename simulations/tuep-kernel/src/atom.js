/**
 * Átomo como ondas sobre red fija (consola atomField — hipótesis).
 * Amplitudes hidrogenoides muestreadas en centroides de celdas; ẋ_v=0.
 * No es MQ completa; es el análogo TUEP didáctico/auditable.
 *
 * Hipótesis formalizada — no validación empírica.
 */
import { createDisphenoidField, freezeVertices } from "./disphenoid.js";

/** Factoriales / dobles para R_nl toy (n≤3) */
function fact(n) {
  let p = 1;
  for (let i = 2; i <= n; i++) p *= i;
  return p;
}

/**
 * Radial hidrogenoide (unidades a₀=1) — formas estándar nℓ ≤ 3.
 * R_10, R_20, R_21, R_30, R_31, R_32
 */
export function radialHydrogen(n, ell, r) {
  if (r < 0) throw new RangeError("r ≥ 0");
  const rho = (2 * r) / n;
  if (n === 1 && ell === 0) return 2 * Math.exp(-r);
  if (n === 2 && ell === 0) return (1 / Math.sqrt(2)) * (1 - r / 2) * Math.exp(-r / 2);
  if (n === 2 && ell === 1) return (1 / Math.sqrt(24)) * r * Math.exp(-r / 2);
  if (n === 3 && ell === 0) {
    return (2 / (3 * Math.sqrt(3))) * (1 - (2 * r) / 3 + (2 * r * r) / 27) * Math.exp(-r / 3);
  }
  if (n === 3 && ell === 1) {
    return (8 / (27 * Math.sqrt(6))) * r * (1 - r / 6) * Math.exp(-r / 3);
  }
  if (n === 3 && ell === 2) {
    return (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3);
  }
  // fallback genérico muy tosco
  return Math.pow(rho, ell) * Math.exp(-rho / 2) / Math.sqrt(fact(n));
}

/** Armónicos reales Y_ℓm toy (eje z / xy) */
export function realSpherical(ell, m, theta, phi) {
  if (ell === 0) return 0.28209479177387814; // 1/√(4π)
  if (ell === 1 && m === 0) return 0.4886025119029199 * Math.cos(theta);
  if (ell === 1 && m === 1) return 0.4886025119029199 * Math.sin(theta) * Math.cos(phi);
  if (ell === 1 && m === -1) return 0.4886025119029199 * Math.sin(theta) * Math.sin(phi);
  if (ell === 2 && m === 0) {
    const c = Math.cos(theta);
    return 0.31539156525252005 * (3 * c * c - 1);
  }
  if (ell === 2 && m === 1) {
    return 1.0925484305920792 * Math.sin(theta) * Math.cos(theta) * Math.cos(phi);
  }
  if (ell === 2 && m === -1) {
    return 1.0925484305920792 * Math.sin(theta) * Math.cos(theta) * Math.sin(phi);
  }
  if (ell === 2 && m === 2) {
    const s = Math.sin(theta);
    return 0.5462742152960396 * s * s * Math.cos(2 * phi);
  }
  if (ell === 2 && m === -2) {
    const s = Math.sin(theta);
    return 0.5462742152960396 * s * s * Math.sin(2 * phi);
  }
  return 0;
}

export function hydrogenAmplitude(n, ell, m, x, y, z, scale = 1) {
  const rr = Math.hypot(x, y, z);
  const r = rr * scale;
  const theta = rr === 0 ? 0 : Math.acos(z / rr);
  const phi = Math.atan2(y, x);
  return radialHydrogen(n, ell, r) * realSpherical(ell, m, theta, phi);
}

/**
 * Radio más probable (máximo de r² Rₙℓ²), unidades a₀=1.
 * Ancla la cáscara 3D de la consola al kernel.
 */
export function mostProbableRadius(n, ell, rMax = 48, steps = 480) {
  let bestR = n * n;
  let best = -1;
  for (let i = 1; i <= steps; i++) {
    const r = (rMax * i) / steps;
    const R = radialHydrogen(n, ell, r);
    const p = r * r * R * R;
    if (p > best) {
      best = p;
      bestR = r;
    }
  }
  return bestR;
}

/**
 * Radio de cáscara en unidades de escena (consola), anclado a r_mp(1s)=1 a₀ → ~1.05.
 */
export function sceneShellRadius(n, ell, scene1s = 1.05) {
  const r1s = mostProbableRadius(1, 0);
  const r = mostProbableRadius(n, ell);
  return scene1s * (r / r1s);
}

/** Densidad angular |Yℓm|² (sin normalizar a 4π; solo forma) */
export function angularDensity(ell, m, theta, phi) {
  const y = realSpherical(ell, m, theta, phi);
  return y * y;
}

/**
 * Campo atómico: disfenoides + ψ = Re[ R Y e^{-iωτ} ] en centroides.
 */
export function createAtomField({ layers = 2, n = 1, ell = 0, m = 0, scale = 0.45, omega = 0.15 } = {}) {
  if (ell >= n) throw new RangeError("requiere ℓ < n");
  if (Math.abs(m) > ell) throw new RangeError("|m| ≤ ℓ");
  const field = createDisphenoidField(layers);
  const amp = new Float64Array(field.n);
  for (let i = 0; i < field.n; i++) {
    const c = field.centroids[i];
    amp[i] = hydrogenAmplitude(n, ell, m, c.x, c.y, c.z, scale);
  }
  // normalizar L2 sobre celdas
  let s = 0;
  for (let i = 0; i < field.n; i++) s += amp[i] * amp[i];
  const norm = s > 0 ? Math.sqrt(s) : 1;
  for (let i = 0; i < field.n; i++) amp[i] /= norm;

  return {
    field,
    amp,
    n,
    ell,
    m,
    scale,
    omega,
    frozen: freezeVertices(field),
  };
}

/** Un ciclo: fase global; nodos fijos; ψ = amp · cos(ωτ) */
export function stepAtom(atom) {
  atom.field.tau += 1;
  const phase = Math.cos(atom.omega * atom.field.tau);
  for (let i = 0; i < atom.field.n; i++) {
    atom.field.psi[i] = atom.amp[i] * phase;
  }
  return atom;
}

export function atomDensity(atom) {
  const d = new Float64Array(atom.field.n);
  for (let i = 0; i < atom.field.n; i++) {
    const a = atom.amp[i];
    d[i] = a * a;
  }
  return d;
}
