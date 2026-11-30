/**
 * Panal monohedral de disfenoides tetragonales (Delaunay BCC).
 * Acoplamiento cara–cara / arista–arista.
 */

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

export const FACES = [
  [0, 1, 2],
  [0, 1, 3],
  [0, 2, 3],
  [1, 2, 3],
];

/**
 * @param {number} layers — capas de crecimiento (1…24)
 */
export function buildDisphenoidHoneycomb(layers = 3) {
  const L = Math.max(1, Math.min(24, layers | 0));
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
      const oppIdx = 6 - i - j - k; // 0+1+2+3=6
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

export function auditCoupling(cells) {
  const faceCount = new Map();
  const edgeCount = new Map();

  for (const cell of cells) {
    const id = cell.ids;
    for (const [i, j, k] of FACES) {
      const fk = faceKey(id[i], id[j], id[k]);
      faceCount.set(fk, (faceCount.get(fk) || 0) + 1);
    }
    for (const [a, b] of [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [1, 3],
      [2, 3],
    ]) {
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

export function cellCentroid(verts) {
  return {
    x: (verts[0].x + verts[1].x + verts[2].x + verts[3].x) * 0.25,
    y: (verts[0].y + verts[1].y + verts[2].y + verts[3].y) * 0.25,
    z: (verts[0].z + verts[1].z + verts[2].z + verts[3].z) * 0.25,
  };
}

export { vkey };
