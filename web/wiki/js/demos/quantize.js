(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 640;
  const H = 220;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "auto";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let t = 0;
  const js = [0.5, 1, 1.5, 2, 2.5, 3];

  function A(j) {
    return Math.sqrt(j * (j + 1));
  }

  function draw() {
    t += 0.02;
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText("Área de cara  A(j) ∝ √(j(j+1))  — espectro discreto (analogía operativa)", 16, 22);

    const baseY = H - 40;
    const maxA = A(js[js.length - 1]);
    js.forEach((j, i) => {
      const h = (A(j) / maxA) * 130;
      const x = 48 + i * 90;
      const pulse = 0.85 + 0.15 * Math.sin(t + i);
      ctx.fillStyle = `rgba(126,182,201,${0.35 * pulse})`;
      ctx.fillRect(x, baseY - h, 54, h);
      ctx.strokeStyle = "#7eb6c9";
      ctx.strokeRect(x, baseY - h, 54, h);
      // triangular face hint
      ctx.beginPath();
      ctx.moveTo(x + 27, baseY - h + 8);
      ctx.lineTo(x + 8, baseY - 8);
      ctx.lineTo(x + 46, baseY - 8);
      ctx.closePath();
      ctx.strokeStyle = "#d4a35a";
      ctx.stroke();
      ctx.fillStyle = "#e8eef4";
      ctx.font = "600 13px Outfit,sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`j=${j}`, x + 27, baseY + 16);
      ctx.fillStyle = "#d4a35a";
      ctx.font = "11px Source Sans 3,sans-serif";
      ctx.fillText(`A↑`, x + 27, baseY - h - 8);
    });
    ctx.textAlign = "left";
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText("Sin continuum de área: solo valores admitidos por j", 16, H - 10);
    requestAnimationFrame(draw);
  }
  draw();
})();
