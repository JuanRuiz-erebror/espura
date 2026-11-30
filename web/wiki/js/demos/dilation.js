(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 640;
  const H = 260;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "auto";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const lang = document.body.getAttribute("data-lang") || "es";
  const T = lang === "en"
    ? {
        title: "ν(v) = ν₀ √(1 − v²/c²)  [computed]",
        note: "Budget: internal² + travel² = 1 · didactic, not a measurement",
        rest: "at rest",
        move: "moving",
      }
    : {
        title: "ν(v) = ν₀ √(1 − v²/c²)  [datos]",
        note: "Presupuesto: interno² + traslación² = 1 · didáctico, no es una medida",
        rest: "en reposo",
        move: "en movimiento",
      };

  let t = 0;

  function nu(beta) {
    return Math.sqrt(Math.max(0, 1 - beta * beta));
  }

  function draw() {
    t += 0.015;
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#e8eef4";
    ctx.font = "600 15px Outfit,sans-serif";
    ctx.fillText(T.title, 20, 26);

    // Plot ν(β)
    const x0 = 40;
    const y0 = 48;
    const x1 = 360;
    const y1 = 210;
    ctx.strokeStyle = "#8aa0b4";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0, y1);
    ctx.lineTo(x1, y1);
    ctx.moveTo(x0, y1);
    ctx.lineTo(x0, y0);
    ctx.stroke();

    const N = 100;
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const b = (i / N) * 0.95;
      const X = x0 + (b / 0.95) * (x1 - x0);
      const Y = y1 - nu(b) * (y1 - y0);
      if (i === 0) ctx.moveTo(X, Y);
      else ctx.lineTo(X, Y);
    }
    ctx.strokeStyle = "#d4a35a";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // approx 1 - β²/2
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const b = (i / N) * 0.95;
      const approx = 1 - 0.5 * b * b;
      const X = x0 + (b / 0.95) * (x1 - x0);
      const Y = y1 - approx * (y1 - y0);
      if (i === 0) ctx.moveTo(X, Y);
      else ctx.lineTo(X, Y);
    }
    ctx.strokeStyle = "#8aa0b4";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#8aa0b4";
    ctx.font = "11px Source Sans 3,sans-serif";
    ctx.fillText("v/c →", x1 - 40, y1 + 16);
    ctx.fillText("ν/ν₀", x0 - 6, y0 + 8);
    ctx.fillText("1−v²/(2c²)", 220, 90);

    // Animated sample β
    const beta = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t));
    const n = nu(beta);
    const Xs = x0 + (beta / 0.95) * (x1 - x0);
    const Ys = y1 - n * (y1 - y0);
    ctx.beginPath();
    ctx.arc(Xs, Ys, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#d4a35a";
    ctx.fill();

    // Budget bars from same β
    const bx = 400;
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText(`${T.move}: v/c = ${beta.toFixed(2)}`, bx, 70);
    ctx.fillText(`ν/ν₀ = ${n.toFixed(3)}`, bx, 90);

    const bw = 200;
    const bh = 28;
    const yb = 120;
    const travel = beta; // share of budget ~ v/c in this didactic bar
    const internal = n;
    const norm = travel + internal;
    ctx.fillStyle = "rgba(126,182,201,0.2)";
    ctx.fillRect(bx, yb, bw, bh);
    ctx.fillStyle = "#7eb6c9";
    ctx.fillRect(bx, yb, bw * (travel / norm), bh);
    ctx.fillStyle = "#d4a35a";
    ctx.fillRect(bx + bw * (travel / norm), yb, bw * (internal / norm), bh);
    ctx.strokeStyle = "rgba(180,210,230,0.35)";
    ctx.strokeRect(bx, yb, bw, bh);
    ctx.fillStyle = "#7eb6c9";
    ctx.font = "11px Source Sans 3,sans-serif";
    ctx.fillText("traslación", bx, yb + bh + 16);
    ctx.fillStyle = "#d4a35a";
    ctx.fillText("tics", bx + 90, yb + bh + 16);

    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText(T.note, 16, H - 12);

    requestAnimationFrame(draw);
  }
  draw();
})();
