import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;

  const lang = document.body.getAttribute("data-lang") || "es";
  const caption =
    lang === "en"
      ? "BCC mesh chunk · face–face coupled disphenoids · fixed nodes (ẋᵥ = 0)"
      : "Trozo de malla BCC · disfenoides acoplados cara–cara · nodos fijos (ẋᵥ = 0)";

  const width = Math.min(stage.clientWidth || 640, 900);
  const height = 300;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x0a121a, 1);
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
  camera.position.set(7.2, 5.4, 8.6);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(0, 0, 0);
  controls.maxDistance = 28;
  controls.minDistance = 3.5;

  scene.add(new THREE.AmbientLight(0xb8d0e0, 0.6));
  const key = new THREE.DirectionalLight(0xffe2b8, 1.05);
  key.position.set(5, 8, 4);
  scene.add(key);

  /**
   * Misma familia de plantillas BCC que lattice.js / honeycomb:
   * 6 orientaciones de disfenoides tetragonales que rellenan el espacio
   * acoplados cara–cara (vértices compartidos).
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

  const FACES = [
    [0, 1, 2],
    [0, 1, 3],
    [0, 2, 3],
    [1, 2, 3],
  ];

  function packVert(x, y, z) {
    return ((x + 512) << 20) | ((y + 512) << 10) | (z + 512);
  }

  function tetKey(a, b, c, d) {
    const v = [a, b, c, d].sort((p, q) => p - q);
    return `${v[0]}_${v[1]}_${v[2]}_${v[3]}`;
  }

  /** Trozo compacto: bola BCC de radio nUse (sin huecos entre celdas). */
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
          const bx = tx + 0.5;
          const by = ty;
          const bz = tz + 0.5;
          if (bx * bx + by * by + bz * bz > rMax2 + 8) continue;

          for (let t = 0; t < TEMPLATES.length; t++) {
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
              packVert(...verts[0]),
              packVert(...verts[1]),
              packVert(...verts[2]),
              packVert(...verts[3])
            );
            if (seen.has(key)) continue;
            seen.add(key);
            cells.push({ verts, cx, cy, cz });
          }
        }
      }
    }
    return cells;
  }

  const cells = fillBall(1);
  const scale = 0.55;

  // Shared vertex / edge tables (perfect coupling ⇒ one node per lattice point)
  const vertMap = new Map(); // pack -> THREE.Vector3
  const edgeSet = new Set();
  let highlightIdx = 0;
  let bestD = Infinity;

  cells.forEach((cell, idx) => {
    const d = cell.cx * cell.cx + cell.cy * cell.cy + cell.cz * cell.cz;
    if (d < bestD) {
      bestD = d;
      highlightIdx = idx;
    }
    cell.verts.forEach((v) => {
      const k = packVert(v[0], v[1], v[2]);
      if (!vertMap.has(k)) {
        vertMap.set(
          k,
          new THREE.Vector3(v[0] * scale, v[1] * scale, v[2] * scale)
        );
      }
    });
    for (let a = 0; a < 4; a++) {
      for (let b = a + 1; b < 4; b++) {
        const ka = packVert(...cell.verts[a]);
        const kb = packVert(...cell.verts[b]);
        edgeSet.add(ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`);
      }
    }
  });

  const root = new THREE.Group();

  // Cell fills (semi-transparent) — shared faces sit flush
  cells.forEach((cell, idx) => {
    const highlight = idx === highlightIdx;
    const positions = [];
    FACES.forEach(([i, j, k]) => {
      const A = cell.verts[i];
      const B = cell.verts[j];
      const C = cell.verts[k];
      positions.push(
        A[0] * scale,
        A[1] * scale,
        A[2] * scale,
        B[0] * scale,
        B[1] * scale,
        B[2] * scale,
        C[0] * scale,
        C[1] * scale,
        C[2] * scale
      );
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.computeVertexNormals();
    root.add(
      new THREE.Mesh(
        g,
        new THREE.MeshStandardMaterial({
          color: highlight ? 0xd4a35a : 0x7eb6c9,
          transparent: true,
          opacity: highlight ? 0.38 : 0.16,
          roughness: 0.55,
          metalness: 0.08,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      )
    );
  });

  // Unique edges
  const edgePos = [];
  edgeSet.forEach((ek) => {
    const [a, b] = ek.split("|").map(Number);
    const A = vertMap.get(a);
    const B = vertMap.get(b);
    if (!A || !B) return;
    edgePos.push(A.x, A.y, A.z, B.x, B.y, B.z);
  });
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgePos, 3));
  root.add(
    new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({
        color: 0x9ec8d8,
        transparent: true,
        opacity: 0.9,
      })
    )
  );

  // Shared nodes as bolitas (one per lattice vertex)
  const nodes = new THREE.Group();
  vertMap.forEach((pos) => {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xd4a35a })
    );
    dot.position.copy(pos);
    nodes.add(dot);
  });
  root.add(nodes);
  scene.add(root);

  const label = document.createElement("p");
  label.className = "wiki-demo-caption";
  label.textContent = caption;
  stage.appendChild(label);

  let raf = 0;
  function tick() {
    raf = requestAnimationFrame(tick);
    root.rotation.y += 0.0022;
    controls.update();
    renderer.render(scene, camera);
  }
  tick();

  const ro = new ResizeObserver(() => {
    const w = stage.clientWidth || width;
    camera.aspect = w / height;
    camera.updateProjectionMatrix();
    renderer.setSize(w, height);
  });
  ro.observe(stage);

  window.addEventListener(
    "beforeunload",
    () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
    },
    { once: true }
  );
})();
