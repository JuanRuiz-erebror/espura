/**
 * Panal de disfenoides tetragonales (Delaunay BCC) — misma geometría que
 * `web/simulations/js/honeycomb.js`. Vértices fijos (ẋ_v=0); dinámica = tensión
 * por celda acoplada cara–cara.
 *
 * Hipótesis formalizada — no validación empírica.
 */

export const FACES = [
  [0, 1, 2],
  [0, 1, 3],
  [0, 2, 3],
  [1, 2, 3],
];

const EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
];

function vkey(x, y, z) {
  return `${x},${y},${z}`;
}

function tetKey(ids) {
  return [...ids].sort().join("|");
}

function faceKey(a, b, c) {
  return [a, b, c].sort().join("|");
}

function edgeKey(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

function reflectAcrossFace(P, A, B, C) {
  const abx = B.x - A.x;
  const aby = B.y - A.y;
  const abz = B.z - A.z;
  const acx = C.x - A.x;
  const acy = C.y - A.y;
  const acz = C.z - A.z;
  const nx = aby * acz - abz * acy;
  const ny = abz * acx - abx * acz;
  const nz = abx * acy - aby * acx;
  const n2 = nx * nx + ny * ny + nz * nz;
  if (n2 === 0) return { ...P };
  const px = P.x - A.x;
  const py = P.y - A.y;
  const pz = P.z - A.z;
  const t = (2 * (px * nx + py * ny + pz * nz)) / n2;
  return {
    x: P.x - t * nx,
    y: P.y - t * ny,
    z: P.z - t * nz,
  };
}

export function cellCentroid(verts) {
  return {
    x: (verts[0].x + verts[1].x + verts[2].x + verts[3].x) * 0.25,
    y: (verts[0].y + verts[1].y + verts[2].y + verts[3].y) * 0.25,
    z: (verts[0].z + verts[1].z + verts[2].z + verts[3].z) * 0.25,
  };
}

export function auditCoupling(cells) {
  const faceCount = new Map();
  const edgeCount = new Map();

  for (const cell of cells) {
    const id = cell.ids;
    for (const [i, j, k] of FACES) {
      const fk = faceKey(id[i], id[j], id[k]);
      faceCount.set(fk, (faceCount.get(fk) || 0) + 1);
    }
    for (const [a, b] of EDGES) {
      const ek = edgeKey(id[a], id[b]);
      edgeCount.set(ek, (edgeCount.get(ek) || 0) + 1);
    }
  }

  let sharedFaces = 0;
  let boundaryFaces = 0;
  let badFaces = 0;
  for (const n of faceCount.values()) {
    if (n === 2) sharedFaces++;
    else if (n === 1) boundaryFaces++;
    else badFaces++;
  }

  let multiEdges = 0;
  for (const n of edgeCount.values()) {
    if (n >= 2) multiEdges++;
  }

  return {
    cells: cells.length,
    faces: faceCount.size,
    sharedFaces,
    boundaryFaces,
    badFaces,
    edges: edgeCount.size,
    multiEdges,
    watertight: badFaces === 0,
  };
}

/**
 * Construye panal por capas (igual que buildDisphenoidHoneycomb).
 * @param {number} layers 1…12 (kernel: acotado para tests)
 */
export function buildDisphenoidHoneycomb(layers = 2) {
  // Capas altas = más celdas para leer trenes de onda (vista amplia consola).
  const L = Math.max(1, Math.min(18, layers | 0));
  const seedVerts = [
    { x: 0, y: 0, z: 0 },
    { x: 2, y: 0, z: 0 },
    { x: 1, y: 1, z: 1 },
    { x: 1, y: -1, z: 1 },
  ];

  const seen = new Set();
  const cells = [];
  const queue = [];
  let qh = 0;

  function enqueue(verts, depth) {
    const ids = [
      vkey(verts[0].x, verts[0].y, verts[0].z),
      vkey(verts[1].x, verts[1].y, verts[1].z),
      vkey(verts[2].x, verts[2].y, verts[2].z),
      vkey(verts[3].x, verts[3].y, verts[3].z),
    ];
    const tk = tetKey(ids);
    if (seen.has(tk)) return false;
    seen.add(tk);
    const cell = { verts, ids, depth };
    cells.push(cell);
    queue.push(cell);
    return true;
  }

  enqueue(
    seedVerts.map((v) => ({ ...v })),
    0
  );

  while (qh < queue.length) {
    const cell = queue[qh++];
    if (cell.depth >= L) continue;

    for (let f = 0; f < 4; f++) {
      const [i, j, k] = FACES[f];
      const A = cell.verts[i];
      const B = cell.verts[j];
      const C = cell.verts[k];
      const oppIdx = 6 - i - j - k;
      const opp = cell.verts[oppIdx];
      const P = reflectAcrossFace(opp, A, B, C);
      const Pr = {
        x: Math.round(P.x),
        y: Math.round(P.y),
        z: Math.round(P.z),
      };
      if (
        (Pr.x === A.x && Pr.y === A.y && Pr.z === A.z) ||
        (Pr.x === B.x && Pr.y === B.y && Pr.z === B.z) ||
        (Pr.x === C.x && Pr.y === C.y && Pr.z === C.z)
      ) {
        continue;
      }
      enqueue(
        [
          { x: A.x, y: A.y, z: A.z },
          { x: B.x, y: B.y, z: B.z },
          { x: C.x, y: C.y, z: C.z },
          Pr,
        ],
        cell.depth + 1
      );
    }
  }

  return { cells, stats: auditCoupling(cells) };
}

/** Adyacencia celda–celda por cara compartida */
export function buildFaceAdjacency(cells) {
  const faceOwner = new Map();
  /** @type {number[][]} */
  const neighbors = Array.from({ length: cells.length }, () => []);

  for (let ci = 0; ci < cells.length; ci++) {
    const id = cells[ci].ids;
    for (const [i, j, k] of FACES) {
      const fk = faceKey(id[i], id[j], id[k]);
      if (faceOwner.has(fk)) {
        const cj = faceOwner.get(fk);
        neighbors[ci].push(cj);
        neighbors[cj].push(ci);
      } else {
        faceOwner.set(fk, ci);
      }
    }
  }
  return neighbors;
}

/**
 * Estado dinámico: tensión por celda; vértices congelados en un mapa id→{x,y,z}.
 */
export function createDisphenoidField(layers = 2) {
  const { cells, stats } = buildDisphenoidHoneycomb(layers);
  const neighbors = buildFaceAdjacency(cells);
  const n = cells.length;
  const psi = new Float64Array(n);
  const psiPrev = new Float64Array(n);
  const psiNext = new Float64Array(n);
  const centroids = cells.map((c) => cellCentroid(c.verts));

  /** Vértices únicos — posiciones inmutables */
  const verts = new Map();
  for (const cell of cells) {
    for (let i = 0; i < 4; i++) {
      const id = cell.ids[i];
      if (!verts.has(id)) {
        const v = cell.verts[i];
        verts.set(id, { x: v.x, y: v.y, z: v.z });
      }
    }
  }

  return {
    cells,
    stats,
    neighbors,
    centroids,
    verts,
    n,
    tau: 0,
    psi,
    psiPrev,
    psiNext,
  };
}

/** Impulso gaussiano en centroides (espacio de celda) */
export function setCellGaussian(field, { width = 2.5, amp = 1 } = {}) {
  for (let i = 0; i < field.n; i++) {
    const c = field.centroids[i];
    const d2 = (c.x * c.x + c.y * c.y + c.z * c.z) / (width * width);
    const v = amp * Math.exp(-0.5 * d2);
    field.psi[i] = v;
    field.psiPrev[i] = v;
  }
  field.tau = 0;
}

/**
 * Leapfrog en el grafo de caras compartidas.
 * Unidades internas: acoplamiento unitario (análogo c=ℓ_P=Δτ=1 en 1D).
 * Vértices no se tocan.
 */
export function stepDisphenoid(field) {
  const { n, psi, psiPrev, psiNext, neighbors } = field;
  for (let i = 0; i < n; i++) {
    const nbrs = neighbors[i];
    let lap = 0;
    for (const j of nbrs) lap += psi[j];
    lap -= nbrs.length * psi[i];
    // factor 1/(grado típico≈4) implícito en escala; CFL suave:
    psiNext[i] = 2 * psi[i] - psiPrev[i] + 0.2 * lap;
  }
  psiPrev.set(psi);
  psi.set(psiNext);
  field.tau += 1;
  return field;
}

export function stepDisphenoidN(field, N) {
  for (let t = 0; t < N; t++) stepDisphenoid(field);
  return field;
}

/** Snapshot de vértices para assert ẋ_v=0 */
export function freezeVertices(field) {
  const out = new Map();
  for (const [id, v] of field.verts) {
    out.set(id, { x: v.x, y: v.y, z: v.z });
  }
  return out;
}

export function assertRigidDisphenoid(before, field) {
  if (before.size !== field.verts.size) {
    throw new Error("rigid disphenoid: vertex count changed");
  }
  for (const [id, v0] of before) {
    const v1 = field.verts.get(id);
    if (!v1 || v1.x !== v0.x || v1.y !== v0.y || v1.z !== v0.z) {
      throw new Error(`ẋ_v≠0 en vértice ${id}`);
    }
  }
  return true;
}

export function tensionRMS(field) {
  let s = 0;
  for (let i = 0; i < field.n; i++) s += field.psi[i] * field.psi[i];
  return Math.sqrt(s / field.n);
}
