import * as THREE from "three";
import {
  buildDisphenoidHoneycomb,
  cellCentroid,
  FACES,
} from "./honeycomb.js";

/**
 * Campo sobre malla rígida de disfenoides — máximo rendimiento:
 * - 4 vértices indexados / celda (no 12)
 * - 1 Mesh + MeshBasicMaterial + vertexColors
 * - sin normales, sin PBR
 * - paint escribe 4 RGB/celda (typed array → GPU)
 */
export function createRigidField(engine, opts = {}) {
  const layers = Math.max(1, Math.min(24, opts.layers ?? 8));
  const scale = opts.scale ?? 0.42;
  const showEdges = opts.showEdges ?? false;
  const baseOpacity = opts.baseOpacity ?? 0.55;

  const built = buildDisphenoidHoneycomb(layers);
  const nCells = built.cells.length;
  const cells = new Array(nCells);

  const pos = new Float32Array(nCells * 4 * 3);
  const col = new Float32Array(nCells * 4 * 3);
  const idx = new Uint32Array(nCells * 12);

  const edgePos = showEdges ? [] : null;
  const edgeSeen = showEdges ? new Set() : null;

  for (let ci = 0; ci < nCells; ci++) {
    const cell = built.cells[ci];
    const cen = cellCentroid(cell.verts);
    const c = {
      x: cen.x * scale,
      y: cen.y * scale,
      z: cen.z * scale,
    };
    const r = Math.hypot(c.x, c.y, c.z);
    const theta = r > 1e-9 ? Math.acos(Math.min(1, Math.max(-1, c.z / r))) : 0;
    const phi = Math.atan2(c.y, c.x);

    const vBase = ci * 4;
    for (let vi = 0; vi < 4; vi++) {
      const v = cell.verts[vi];
      const o = (vBase + vi) * 3;
      pos[o] = v.x * scale;
      pos[o + 1] = v.y * scale;
      pos[o + 2] = v.z * scale;
      col[o] = 0.45;
      col[o + 1] = 0.68;
      col[o + 2] = 0.78;
    }

    let ii = ci * 12;
    for (const [a, b, cIdx] of FACES) {
      idx[ii++] = vBase + a;
      idx[ii++] = vBase + b;
      idx[ii++] = vBase + cIdx;
    }

    cells[ci] = {
      centroid: c,
      r,
      theta,
      phi,
      phase: c.x * 0.7 + c.y * 1.1 + c.z * 0.5,
      tension: 0,
      colorOffset: vBase * 3,
    };

    if (edgePos) {
      for (const [a, b] of [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 2],
        [1, 3],
        [2, 3],
      ]) {
        const A = cell.verts[a];
        const B = cell.verts[b];
        const ka = `${A.x},${A.y},${A.z}`;
        const kb = `${B.x},${B.y},${B.z}`;
        const ek = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
        if (edgeSeen.has(ek)) continue;
        edgeSeen.add(ek);
        edgePos.push(
          A.x * scale,
          A.y * scale,
          A.z * scale,
          B.x * scale,
          B.y * scale,
          B.z * scale
        );
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const colorAttr = new THREE.BufferAttribute(col, 3);
  colorAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("color", colorAttr);
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeBoundingSphere();

  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: baseOpacity,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = true;

  const group = new THREE.Group();
  group.add(mesh);
  engine.root.add(group);

  let edgeLines = null;
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xd4a35a,
    transparent: true,
    opacity: 0.28,
  });
  if (edgePos && edgePos.length) {
    const egeo = new THREE.BufferGeometry();
    egeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(edgePos, 3)
    );
    edgeLines = new THREE.LineSegments(egeo, edgeMat);
    edgeLines.visible = showEdges;
    group.add(edgeLines);
  }

  function paint(getTension) {
    for (let i = 0; i < nCells; i++) {
      const cell = cells[i];
      const s = getTension(cell, i);
      cell.tension = s;
      let r;
      let g;
      let b;
      if (s >= 0) {
        r = 0.83 + 0.1 * s;
        g = 0.55 + 0.15 * s;
        b = 0.28;
      } else {
        const u = 1 + s;
        r = 0.35 + 0.1 * u;
        g = 0.65 + 0.1 * u;
        b = 0.78 + 0.05 * u;
      }
      const w = Math.min(1, Math.abs(s) * 1.15 + 0.12);
      r = r * w + 0.2 * (1 - w);
      g = g * w + 0.28 * (1 - w);
      b = b * w + 0.34 * (1 - w);
      let o = cell.colorOffset;
      // 4 vértices de la celda
      for (let v = 0; v < 4; v++) {
        col[o++] = r;
        col[o++] = g;
        col[o++] = b;
      }
    }
    colorAttr.needsUpdate = true;
  }

  function fitCamera(pad = 1.05) {
    const span = 1.0 + layers * scale * 1.25;
    engine.resetCamera(
      [span * pad, span * 0.7 * pad, span * 1.05 * pad],
      [0, 0, 0]
    );
  }

  return {
    cells,
    stats: built.stats,
    layers,
    scale,
    group,
    paint,
    setEdgesVisible(v) {
      if (edgeLines) edgeLines.visible = v;
    },
    fitCamera,
    dispose() {
      geo.dispose();
      mat.dispose();
      edgeMat.dispose();
      if (edgeLines) edgeLines.geometry.dispose();
    },
  };
}
