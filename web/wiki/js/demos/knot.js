(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 220;
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let t = 0;

  function draw() {
    t += 0.025;
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 4;

    // faint mesh
    ctx.strokeStyle = "rgba(126,182,201,0.15)";
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(cx - 140, cy + i * 22);
      ctx.lineTo(cx + 140, cy + i * 22);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + i * 28, cy - 80);
      ctx.lineTo(cx + i * 28, cy + 80);
      ctx.stroke();
    }

    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2; a += 0.05) {
      const r = 48 + 10 * Math.sin(3 * a + t);
      const x = cx + r * Math.cos(a);
      const y = cy + r * Math.sin(a) * 0.85;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = "#d4a35a";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.fillStyle = "rgba(212,163,90,0.18)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#d4a35a";
    ctx.fill();

    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.lineWidth = 1;
    ctx.fillText("Nudo / solitón de 𝒯 confinado → masa (imagen didáctica)", 16, canvas.height - 12);
    requestAnimationFrame(draw);
  }
  draw();
})();
