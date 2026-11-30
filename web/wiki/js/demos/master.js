(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = 640;
  const H = 240;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "auto";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let t = 0;
  const modes = ["wave", "knot", "grad"];
  let modeIdx = 0;
  let modeT = 0;

  function draw() {
    t += 0.03;
    modeT += 0.03;
    if (modeT > 4.2) {
      modeT = 0;
      modeIdx = (modeIdx + 1) % modes.length;
    }
    const mode = modes[modeIdx];

    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#d4a35a";
    ctx.font = "600 22px Outfit,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("E = 𝒯 · c² = 𝒯 · (ℓ_P / Δτ)²", W / 2, 36);
    ctx.textAlign = "left";

    // Three panels
    const panels = [
      { x: 30, label: "viaja → luz", key: "wave" },
      { x: 230, label: "nudo → masa", key: "knot" },
      { x: 430, label: "gradiente → g", key: "grad" },
    ];
    panels.forEach((p) => {
      const active = p.key === mode;
      ctx.strokeStyle = active ? "#d4a35a" : "rgba(180,210,230,0.25)";
      ctx.lineWidth = active ? 2 : 1;
      ctx.strokeRect(p.x, 56, 180, 140);
      ctx.fillStyle = active ? "rgba(212,163,90,0.08)" : "rgba(126,182,201,0.04)";
      ctx.fillRect(p.x, 56, 180, 140);

      if (p.key === "wave") {
        for (let i = 0; i < 5; i++) {
          const v = Math.cos(t * 2 - i * 0.8);
          ctx.fillStyle = v >= 0 ? "rgba(212,163,90,0.75)" : "rgba(126,182,201,0.7)";
          ctx.fillRect(p.x + 20 + i * 28, 100, 18, 40 + 20 * Math.abs(v));
        }
      } else if (p.key === "knot") {
        const cx = p.x + 90;
        const cy = 125;
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += 0.08) {
          const r = 34 + 6 * Math.sin(3 * a + t);
          const x = cx + r * Math.cos(a);
          const y = cy + r * Math.sin(a) * 0.85;
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = "#d4a35a";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "rgba(212,163,90,0.2)";
        ctx.fill();
      } else {
        const cx = p.x + 90;
        const cy = 125;
        for (let r = 50; r >= 12; r -= 12) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(126,182,201,${0.2 + (50 - r) / 80})`;
          ctx.stroke();
        }
        ctx.fillStyle = "#7eb6c9";
        ctx.font = "600 16px Outfit,sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("−", cx, cy + 5);
        ctx.textAlign = "left";
      }

      ctx.fillStyle = active ? "#d4a35a" : "#8aa0b4";
      ctx.font = "12px Source Sans 3,sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.label, p.x + 90, 185);
      ctx.textAlign = "left";
    });

    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText("Misma 𝒯 · distintos patrones de σ — ilustración didáctica", 16, H - 12);
    requestAnimationFrame(draw);
  }
  draw();
})();
