/**
 * Malla 2D rígida (ẋ_v=0): tensión ψ en nodos de una rejilla nx×ny.
 * Leapfrog con c=ℓ_P=Δτ=1 (unidades internas TUEP).
 * Puente hacia honeycomb/BCC 3D de la consola — aún no disfenoides.
 * Hipótesis formalizada — no validación empírica.
 */

export function createGrid2d({ nx = 48, ny = 48, boundary = "dirichlet" } = {}) {
  if (nx < 3 || ny < 3) throw new RangeError("createGrid2d: nx,ny ≥ 3");
  const n = nx * ny;
  const psi = new Float64Array(n);
  const psiPrev = new Float64Array(n);
  const psiNext = new Float64Array(n);
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const k = j * nx + i;
      x[k] = i;
      y[k] = j;
    }
  }
  return { nx, ny, n, boundary, tau: 0, psi, psiPrev, psiNext, x, y };
}

function idx(g, i, j) {
  return j * g.nx + i;
}

export function setGaussianBump(g, { cx = null, cy = null, width = 2.5, amp = 1 } = {}) {
  const cxi = cx == null ? (g.nx - 1) / 2 : cx;
  const cyi = cy == null ? (g.ny - 1) / 2 : cy;
  for (let j = 0; j < g.ny; j++) {
    for (let i = 0; i < g.nx; i++) {
      const k = idx(g, i, j);
      const d2 = ((i - cxi) / width) ** 2 + ((j - cyi) / width) ** 2;
      const v = amp * Math.exp(-0.5 * d2);
      g.psi[k] = v;
      g.psiPrev[k] = v;
    }
  }
  g.tau = 0;
}

function neighbor(g, i, j, di, dj) {
  let ii = i + di;
  let jj = j + dj;
  if (g.boundary === "periodic") {
    ii = (ii + g.nx) % g.nx;
    jj = (jj + g.ny) % g.ny;
    return g.psi[idx(g, ii, jj)];
  }
  if (ii < 0 || jj < 0 || ii >= g.nx || jj >= g.ny) return 0;
  return g.psi[idx(g, ii, jj)];
}

/** Un ciclo τ: solo actualiza ψ; (x,y) inmutables */
export function step2d(g) {
  const { nx, ny, psi, psiPrev, psiNext, boundary } = g;
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const k = idx(g, i, j);
      const lap =
        neighbor(g, i, j, 1, 0) +
        neighbor(g, i, j, -1, 0) +
        neighbor(g, i, j, 0, 1) +
        neighbor(g, i, j, 0, -1) -
        4 * psi[k];
      psiNext[k] = 2 * psi[k] - psiPrev[k] + lap;
    }
  }
  if (boundary === "dirichlet") {
    for (let i = 0; i < nx; i++) {
      psiNext[idx(g, i, 0)] = 0;
      psiNext[idx(g, i, ny - 1)] = 0;
    }
    for (let j = 0; j < ny; j++) {
      psiNext[idx(g, 0, j)] = 0;
      psiNext[idx(g, nx - 1, j)] = 0;
    }
  }
  psiPrev.set(psi);
  psi.set(psiNext);
  g.tau += 1;
  return g;
}

export function step2dN(g, N) {
  for (let t = 0; t < N; t++) step2d(g);
  return g;
}

export function cloneNodePositions(g) {
  return { x: Float64Array.from(g.x), y: Float64Array.from(g.y) };
}

export function assertRigidGrid(before, g) {
  for (let k = 0; k < g.n; k++) {
    if (before.x[k] !== g.x[k] || before.y[k] !== g.y[k]) {
      throw new Error(`ẋ_v≠0 en nodo ${k}`);
    }
  }
  return true;
}

/** Centroide de |ψ| en índices (i,j) */
export function bumpCentroid(g) {
  let mx = 0;
  let my = 0;
  let w = 0;
  for (let j = 0; j < g.ny; j++) {
    for (let i = 0; i < g.nx; i++) {
      const a = Math.abs(g.psi[idx(g, i, j)]);
      mx += i * a;
      my += j * a;
      w += a;
    }
  }
  if (w <= 0) return { x: NaN, y: NaN };
  return { x: mx / w, y: my / w };
}
