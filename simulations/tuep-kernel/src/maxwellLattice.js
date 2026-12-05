/**
 * Maxwell de red (propuesta v1) — sector vectorial E, F.
 * Hipótesis formalizada — no validación empírica.
 *
 * P1: operadores div / curl* en retícula cúbica / cadena.
 * P2: leapfrog Faraday + Ampère.
 * P3: dispersión ω(k) ≈ c_eff |k| a baja k.
 * P4: Poisson 3D → |E| ~ 1/r² (promedio angular).
 *
 * Nota: retícula cúbica = laboratorio numérico del sector vectorial;
 * el panal de disfenoides hereda el mismo esquema DEC cuando se cableen
 * caras/aristas (mismo contrato de identidades).
 */

/** @param {number} n */
export function createMaxwell1d(n = 64, { kappaE = 0.2, kappaB = 0.2, c = 1 } = {}) {
  if (n < 8) throw new RangeError("createMaxwell1d: n >= 8");
  const E = new Float64Array(n); // intensidad en eslabones
  const F = new Float64Array(n); // flujo / B de red
  const J = new Float64Array(n);
  return {
    n,
    E,
    F,
    J,
    kappaE,
    kappaB,
    kappaJ: 1,
    c,
    tau: 0,
    cEff: Math.sqrt(kappaE * kappaB) * c,
  };
}

/** Divergencia 1D en nodos: (div F)_i = F_i − F_{i−1} (periódico). */
export function div1d(F, out) {
  const n = F.length;
  for (let i = 0; i < n; i++) {
    const im = (i - 1 + n) % n;
    out[i] = F[i] - F[im];
  }
  return out;
}

/** curl* 1D sobre F → campo en eslabones: (curl* F)_i = F_i − F_{i−1} (Faraday). */
export function curlStar1d(F, out) {
  return div1d(F, out);
}

/** curl 1D sobre E → (curl E)_i = E_{i+1} − E_i (Ampère). */
export function curl1d(E, out) {
  const n = E.length;
  for (let i = 0; i < n; i++) {
    const ip = (i + 1) % n;
    out[i] = E[ip] - E[i];
  }
  return out;
}

/**
 * Faraday + Ampère (Δτ = 1):
 *   E ← E − κ_B curl* F
 *   F ← F + κ_E curl E + κ_J J
 */
export function stepMaxwell1d(m) {
  const { n, E, F, J, kappaE, kappaB, kappaJ } = m;
  const cF = new Float64Array(n);
  const cE = new Float64Array(n);
  curlStar1d(F, cF);
  for (let i = 0; i < n; i++) E[i] -= kappaB * cF[i];
  curl1d(E, cE);
  for (let i = 0; i < n; i++) F[i] += kappaE * cE[i] + kappaJ * J[i];
  m.tau += 1;
  return m;
}

export function stepMaxwell1dN(m, steps) {
  for (let s = 0; s < steps; s++) stepMaxwell1d(m);
  return m;
}

/**
 * Paquete viajero: E y F en fase (F = dir · E · √(κE/κB)).
 * F=0 daría dos frentes simétricos y el centroide de |E| no se mueve.
 */
export function injectMaxwellTrain(
  m,
  { k = 0.4, amp = 1, width = 8, x0 = null, direction = 1 } = {}
) {
  const { n, E, F, kappaE, kappaB } = m;
  const mid = x0 == null ? n / 2 : x0;
  const scale = Math.sqrt(kappaE / Math.max(kappaB, 1e-12));
  const dir = direction >= 0 ? 1 : -1;
  for (let i = 0; i < n; i++) {
    const dx = i - mid;
    const env = Math.exp(-(dx * dx) / (2 * width * width));
    const v = amp * env * Math.cos(k * i);
    E[i] = v;
    F[i] = dir * v * scale;
  }
  return m;
}

/**
 * Dispersión numérica: modo e^{i(kx−ωτ)} en cadena periódica.
 * Relación exacta del leapfrog acoplado (familia ω=2 arcsin(…)).
 */
export function omegaMaxwellLeapfrog(k, kappaE, kappaB) {
  const s = Math.sin(k / 2);
  const arg = Math.sqrt(kappaE * kappaB) * 2 * Math.abs(s);
  const a = Math.min(1, Math.max(0, arg / 2));
  // Esquema: cada paso aplica dos diferencias → factor 4 sin²(k/2) κE κB
  const lambda = 4 * Math.sin(k / 2) ** 2;
  const mu = Math.sqrt(kappaE * kappaB * lambda);
  return 2 * Math.asin(Math.min(1, mu / 2));
}

/**
 * Mide ω de un modo puro E,F ∝ cos(kx) sincronizado.
 */
export function measureMaxwellOmega(m, k, steps = 40) {
  const { n, E, F, kappaE, kappaB } = m;
  for (let i = 0; i < n; i++) {
    E[i] = Math.cos(k * i);
    // F en fase de velocidad para modo circular (aprox)
    F[i] = Math.sin(k * i) * Math.sqrt(kappaE / Math.max(kappaB, 1e-12));
  }
  const e0 = E[0];
  const samples = [];
  for (let t = 0; t < steps; t++) {
    samples.push(E[0]);
    stepMaxwell1d(m);
  }
  // estimar periodo por cruces de cero / correlación con cos(ωt)
  let bestW = 0;
  let bestS = -Infinity;
  const wPred = omegaMaxwellLeapfrog(k, kappaE, kappaB);
  for (let w = wPred * 0.5; w < wPred * 1.5 + 1e-9; w += 0.002) {
    let s = 0;
    for (let t = 0; t < samples.length; t++) {
      s += samples[t] * Math.cos(w * t);
    }
    if (s > bestS) {
      bestS = s;
      bestW = w;
    }
  }
  return { omega: bestW, omegaPred: wPred, e0 };
}

/** Energía cuadrática de red (didáctica). */
export function maxwellEnergy1d(m) {
  let s = 0;
  for (let i = 0; i < m.n; i++) s += m.E[i] * m.E[i] + m.F[i] * m.F[i];
  return 0.5 * s;
}

// —— Poisson 3D (P4: |E| ~ 1/r²) ——

/**
 * Rejilla cúbica N³, potencial V, ρ en celdas.
 * Jacobi: V ← mean(nbr) + ρ/6  (Δτ laplaciano = 6V − Σnbr).
 */
export function createPoisson3d(N = 17) {
  if (N % 2 === 0) N += 1; // centro entero
  const n = N * N * N;
  return {
    N,
    n,
    V: new Float64Array(n),
    rho: new Float64Array(n),
    Eavg: new Float64Array(3),
  };
}

function idx3(N, x, y, z) {
  return x + N * (y + N * z);
}

export function setPointCharge(p, q = 1) {
  const { N, rho } = p;
  rho.fill(0);
  const c = (N - 1) >> 1;
  rho[idx3(N, c, c, c)] = q;
  return p;
}

export function solvePoissonJacobi(p, iters = 200) {
  const { N, V, rho } = p;
  const tmp = new Float64Array(V.length);
  for (let it = 0; it < iters; it++) {
    for (let z = 0; z < N; z++) {
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const i = idx3(N, x, y, z);
          if (x === 0 || y === 0 || z === 0 || x === N - 1 || y === N - 1 || z === N - 1) {
            tmp[i] = 0; // Dirichlet
            continue;
          }
          const s =
            V[idx3(N, x + 1, y, z)] +
            V[idx3(N, x - 1, y, z)] +
            V[idx3(N, x, y + 1, z)] +
            V[idx3(N, x, y - 1, z)] +
            V[idx3(N, x, y, z + 1)] +
            V[idx3(N, x, y, z - 1)];
          tmp[i] = s / 6 + rho[i] / 6;
        }
      }
    }
    V.set(tmp);
  }
  return p;
}

/**
 * |E| radial medio en cáscara de radio r (celdas enteras).
 * E ≈ −grad V (diferencias centrales).
 */
export function radialFieldShell(p, r) {
  const { N, V } = p;
  const c = (N - 1) >> 1;
  let sum = 0;
  let count = 0;
  for (let z = 1; z < N - 1; z++) {
    for (let y = 1; y < N - 1; y++) {
      for (let x = 1; x < N - 1; x++) {
        const dx = x - c;
        const dy = y - c;
        const dz = z - c;
        const rr = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (Math.abs(rr - r) > 0.6) continue;
        const Ex = -(V[idx3(N, x + 1, y, z)] - V[idx3(N, x - 1, y, z)]) * 0.5;
        const Ey = -(V[idx3(N, x, y + 1, z)] - V[idx3(N, x, y - 1, z)]) * 0.5;
        const Ez = -(V[idx3(N, x, y, z + 1)] - V[idx3(N, x, y, z - 1)]) * 0.5;
        const Er = (Ex * dx + Ey * dy + Ez * dz) / Math.max(rr, 1e-9);
        sum += Math.abs(Er);
        count++;
      }
    }
  }
  return count ? sum / count : NaN;
}

/**
 * Cociente |E|(r1)/|E|(r2) vs (r2/r1)² — debe ≈ 1 si Coulomb 3D.
 */
export function coulombRatioTest(p, r1 = 3, r2 = 5) {
  const e1 = radialFieldShell(p, r1);
  const e2 = radialFieldShell(p, r2);
  const measured = e1 / e2;
  const expected = (r2 / r1) ** 2;
  return { e1, e2, measured, expected, relErr: Math.abs(measured - expected) / expected };
}

/**
 * Identidad curl∘grad = 0 en una plaqueta 2D (4 aristas).
 * V en 4 nodos; E en aristas = ΔV; circulación Σ E·dl = 0.
 */
export function assertCurlGradZeroPlaquette() {
  const V00 = 0.7;
  const V10 = -0.2;
  const V11 = 1.1;
  const V01 = 0.4;
  const eBottom = V10 - V00;
  const eRight = V11 - V10;
  const eTop = V01 - V11; // izquierda←derecha invertida al cerrar
  const eLeft = V00 - V01;
  return Math.abs(eBottom + eRight + eTop + eLeft);
}

/** Conservación: ΣE y ΣF invariantes en vacío periódico (J=0). */
export function vacuumSumDrift(m, steps = 20) {
  const sum = (a) => {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i];
    return s;
  };
  const e0 = sum(m.E);
  const f0 = sum(m.F);
  m.J.fill(0);
  stepMaxwell1dN(m, steps);
  return {
    dE: Math.abs(sum(m.E) - e0),
    dF: Math.abs(sum(m.F) - f0),
  };
}

export const MAXWELL_LATTICE_STATUS = {
  version: "v1",
  P1: "div/curl* 1D + Poisson 3D",
  P2: "leapfrog Faraday–Ampère 1D",
  P3: "ω leapfrog + medida numérica",
  P4: "Coulomb 3D Jacobi (promedio angular)",
  note: "Propuesta numérica; panal disfenoides = mismo contrato DEC, pendiente de cableado.",
};
