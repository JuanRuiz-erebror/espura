/**
 * Generación de panal BCC de disfenoides en bola completa.
 * Nunca corta a medias: o llena la esfera entera, o submuestrea de forma uniforme.
 */

const TEMPLATES = [
  [
    [0, 0, 0],
    [2, 0, 0],
    [1, 1, 1],
    [1, -1, 1],
  ],
  [
    [0, 0, 0],
    [2, 0, 0],
    [1, 1, -1],
    [1, -1, -1],
  ],
  [
    [0, 0, 0],
    [0, 2, 0],
    [1, 1, 1],
    [-1, 1, 1],
  ],
  [
    [0, 0, 0],
    [0, 2, 0],
    [1, 1, -1],
    [-1, 1, -1],
  ],
  [
    [0, 0, 0],
    [0, 0, 2],
    [1, 1, 1],
    [1, -1, 1],
  ],
  [
    [0, 0, 0],
    [0, 0, 2],
    [-1, 1, 1],
    [-1, -1, 1],
  ],
];

function packVert(x, y, z) {
  return ((x + 512) << 20) | ((y + 512) << 10) | (z + 512);
}

function tetKey(a, b, c, d) {
  const v = [a, b, c, d];
  v.sort((p, q) => p - q);
  return `${v[0]}_${v[1]}_${v[2]}_${v[3]}`;
}

/** Estimación: ~6 orients × celdas BCC dentro de bola de radio n */
function estimateCount(nUse) {
  const r = nUse * 2 + 2;
  const vol = (4 / 3) * Math.PI * (r / 2) ** 3;
  return Math.floor(vol * 0.85);
}

/**
 * Llena UNA bola completa de radio nUse (sin early-exit).
 */
function fillBall(nUse) {
  const rMax2 = (nUse * 2 + 1.6) ** 2;
  const seen = new Set();
  const cells = [];

  for (let oz = -nUse; oz <= nUse; oz++) {
    for (let oy = -nUse; oy <= nUse; oy++) {
      for (let ox = -nUse; ox <= nUse; ox++) {
        const tx = ox * 2;
        const ty = oy * 2;
        const tz = oz * 2;
        // Centro de la celda BCC antes de expandir templates
        const bx = tx + 0.5;
        const by = ty;
        const bz = tz + 0.5;
        if (bx * bx + by * by + bz * bz > rMax2 + 8) continue;

        for (let t = 0; t < 6; t++) {
          const tmpl = TEMPLATES[t];
          const verts = [
            [tmpl[0][0] + tx, tmpl[0][1] + ty, tmpl[0][2] + tz],
            [tmpl[1][0] + tx, tmpl[1][1] + ty, tmpl[1][2] + tz],
            [tmpl[2][0] + tx, tmpl[2][1] + ty, tmpl[2][2] + tz],
            [tmpl[3][0] + tx, tmpl[3][1] + ty, tmpl[3][2] + tz],
          ];
          const cx =
            (verts[0][0] + verts[1][0] + verts[2][0] + verts[3][0]) * 0.25;
          const cy =
            (verts[0][1] + verts[1][1] + verts[2][1] + verts[3][1]) * 0.25;
          const cz =
            (verts[0][2] + verts[1][2] + verts[2][2] + verts[3][2]) * 0.25;
          if (cx * cx + cy * cy + cz * cz > rMax2) continue;

          const key = tetKey(
            packVert(verts[0][0], verts[0][1], verts[0][2]),
            packVert(verts[1][0], verts[1][1], verts[1][2]),
            packVert(verts[2][0], verts[2][1], verts[2][2]),
            packVert(verts[3][0], verts[3][1], verts[3][2])
          );
          if (seen.has(key)) continue;
          seen.add(key);
          cells.push({ verts, cx, cy, cz, orient: t });
        }
      }
    }
  }
  return cells;
}

/**
 * @param {number} targetCount — guía de densidad; la bola se llena SIEMPRE completa
 * @returns {{ cells, halfExtent, target, count }}
 */
export function buildLatticeHoneycomb(targetCount) {
  const target = Math.max(64, Math.min(2_000_000, targetCount | 0));

  // Elegir n cuya bola completa se acerque al target (sin cortar a medias)
  let n = Math.max(2, Math.ceil(0.4 * Math.cbrt(target)));
  n = Math.min(64, n);
  while (n > 2 && estimateCount(n) > target * 1.35) n -= 1;
  while (n < 64 && estimateCount(n) < target * 0.75) n += 1;

  const cells = fillBall(n);

  return { cells, halfExtent: n * 2 + 1.6, target, count: cells.length };
}

export { TEMPLATES };
