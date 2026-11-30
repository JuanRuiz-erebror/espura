(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 200;
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const n = 24;
  let phase = 0;

  function draw() {
    phase += 0.08;
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width / n;
    for (let i = 0; i < n; i++) {
      const v = Math.cos(phase - i * 0.45);
      const h = 40 + 50 * Math.abs(v);
      const x = i * w + 4;
      const y = (canvas.height - h) / 2;
      ctx.fillStyle = v >= 0 ? "rgba(212,163,90,0.75)" : "rgba(126,182,201,0.7)";
      ctx.fillRect(x, y, w - 6, h);
    }
    ctx.strokeStyle = "#e8eef4";
    ctx.beginPath();
    ctx.moveTo(20, canvas.height / 2);
    ctx.lineTo(canvas.width - 20, canvas.height / 2);
    ctx.stroke();
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText("Tren +/− · avance ≤ 1 celda / ciclo  →  c ≡ ℓ_P / Δτ", 16, canvas.height - 12);
    requestAnimationFrame(draw);
  }
  draw();
})();
