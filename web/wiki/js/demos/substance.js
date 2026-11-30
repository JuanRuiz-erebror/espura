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
  function draw() {
    t += 0.02;
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, W, H);

    // Continuous medium fill
    const grd = ctx.createLinearGradient(40, 30, W - 40, H - 30);
    grd.addColorStop(0, "rgba(126,182,201,0.35)");
    grd.addColorStop(1, "rgba(212,163,90,0.18)");
    ctx.beginPath();
    ctx.moveTo(36, H - 48);
    ctx.lineTo(70, 42);
    ctx.lineTo(W - 70, 36);
    ctx.lineTo(W - 36, H - 52);
    ctx.lineTo(W * 0.55, H - 28);
    ctx.closePath();
    ctx.fillStyle = grd;
    ctx.fill();
    ctx.strokeStyle = "#7eb6c9";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Pattern inside = configuration, not external stuff
    ctx.beginPath();
    for (let x = 90; x < W - 90; x += 2) {
      const y = H * 0.52 + Math.sin(x * 0.03 + t) * 18 + Math.sin(x * 0.01 - t * 0.7) * 8;
      if (x === 90) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#d4a35a";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Crossed-out vacuum
    ctx.strokeStyle = "#8aa0b4";
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(W - 70, 48, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#c45c5c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W - 86, 32);
    ctx.lineTo(W - 54, 64);
    ctx.stroke();
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText("vacío", W - 86, 84);

    ctx.fillStyle = "#8aa0b4";
    ctx.fillText("Espacio = única sustancia · patrones dentro del medio", 16, H - 12);
    requestAnimationFrame(draw);
  }
  draw();
})();
