/**
 * Fondo: malla triangular 2D (caras de la red de disfenoides).
 * Vértices fijos; solo pulsa la tensión en aristas/caras.
 */
(function () {
  const canvas = document.getElementById("mesh-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let points = [];
  let tris = [];
  let edges = [];
  let t0 = performance.now();
  let raf = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildMesh();
  }

  function buildMesh() {
    const size = Math.max(56, Math.min(92, Math.floor(Math.min(w, h) / 11)));
    const hx = size;
    const hy = size * Math.sqrt(3) * 0.5;
    const cols = Math.ceil(w / hx) + 3;
    const rows = Math.ceil(h / hy) + 3;
    const ox = ((w % hx) / 2) - hx;
    const oy = ((h % hy) / 2) - hy;

    points = [];
    const idx = (c, r) => r * (cols + 1) + c;

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const x = ox + c * hx + (r % 2 ? hx * 0.5 : 0);
        const y = oy + r * hy;
        points.push({ x, y, c, r });
      }
    }

    tris = [];
    edges = [];
    const seen = new Set();

    function addEdge(a, b) {
      const key = a < b ? a + "|" + b : b + "|" + a;
      if (seen.has(key)) return;
      seen.add(key);
      edges.push([a, b]);
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const odd = r % 2;
        const i0 = idx(c, r);
        const i1 = idx(c + 1, r);
        const i2 = idx(c + (odd ? 0 : 1), r + 1);
        const i3 = idx(c + (odd ? 1 : 0), r + 1);

        const a = [i0, i1, i2];
        const b = [i1, i3, i2];
        tris.push(a, b);
        addEdge(i0, i1);
        addEdge(i0, i2);
        addEdge(i1, i2);
        addEdge(i1, i3);
        addEdge(i2, i3);
      }
    }
  }

  function tensionAt(x, y, t) {
    const cx = w * 0.5;
    const cy = h * 0.42;
    const dx = x - cx;
    const dy = y - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const wave = Math.sin(dist * 0.012 - t * 0.0018) * 0.5 + 0.5;
    const pulse = Math.sin(t * 0.0009 + x * 0.008 + y * 0.006) * 0.5 + 0.5;
    return wave * 0.65 + pulse * 0.35;
  }

  function draw(now) {
    const t = reduceMotion ? 0 : now - t0;
    ctx.clearRect(0, 0, w, h);

    // Atmosphere wash
    const g = ctx.createRadialGradient(w * 0.5, h * 0.35, 40, w * 0.5, h * 0.45, Math.max(w, h) * 0.72);
    g.addColorStop(0, "rgba(126, 182, 201, 0.07)");
    g.addColorStop(0.45, "rgba(11, 18, 24, 0)");
    g.addColorStop(1, "rgba(5, 10, 14, 0.55)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Filled faces with tension
    for (let i = 0; i < tris.length; i++) {
      const tri = tris[i];
      const p0 = points[tri[0]];
      const p1 = points[tri[1]];
      const p2 = points[tri[2]];
      const mx = (p0.x + p1.x + p2.x) / 3;
      const my = (p0.y + p1.y + p2.y) / 3;
      const ten = tensionAt(mx, my, t);
      if (ten < 0.32) continue;
      const a = (ten - 0.32) * 0.34;
      const warm = ten > 0.68;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.closePath();
      ctx.fillStyle = warm
        ? `rgba(196, 160, 106, ${a * 0.8})`
        : `rgba(111, 147, 166, ${a})`;
      ctx.fill();
    }

    // Edges
    ctx.lineWidth = 1.15;
    for (let i = 0; i < edges.length; i++) {
      const [ia, ib] = edges[i];
      const a = points[ia];
      const b = points[ib];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const ten = tensionAt(mx, my, t);
      const alpha = 0.14 + ten * 0.42;
      ctx.strokeStyle = ten > 0.62
        ? `rgba(196, 160, 106, ${alpha})`
        : `rgba(160, 185, 205, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Vertices
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (p.x < -20 || p.y < -20 || p.x > w + 20 || p.y > h + 20) continue;
      const ten = tensionAt(p.x, p.y, t);
      if (ten < 0.28) continue;
      const r = 1.15 + ten * 2.1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 238, 244, ${0.18 + ten * 0.45})`;
      ctx.fill();
    }

    if (!reduceMotion) raf = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    cancelAnimationFrame(raf);
    resize();
    raf = requestAnimationFrame(draw);
  });

  resize();
  raf = requestAnimationFrame(draw);
})();
