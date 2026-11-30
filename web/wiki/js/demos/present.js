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

  const n = 10;
  let tau = 0;
  let acc = 0;

  function cellState(i, j, tauVal) {
    return Math.sin(i * 0.7 + j * 0.5 + tauVal * 0.45);
  }

  function draw() {
    acc += 0.035;
    if (acc > 1) {
      acc = 0;
      tau += 1;
    }
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, W, H);

    const left = 40;
    const top = 36;
    const cw = 48;
    const ch = 36;
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < n; i++) {
        const s = cellState(i, j, tau);
        const x = left + i * (cw + 4);
        const y = top + j * (ch + 6);
        ctx.fillStyle =
          s >= 0
            ? `rgba(212,163,90,${0.25 + 0.35 * Math.abs(s)})`
            : `rgba(126,182,201,${0.25 + 0.35 * Math.abs(s)})`;
        ctx.fillRect(x, y, cw, ch);
        ctx.strokeStyle = "rgba(180,210,230,0.25)";
        ctx.strokeRect(x, y, cw, ch);
      }
    }

    // Flash on global update
    if (acc < 0.18) {
      ctx.fillStyle = `rgba(212,163,90,${0.12 * (1 - acc / 0.18)})`;
      ctx.fillRect(left - 4, top - 4, n * (cw + 4) + 4, 3 * (ch + 6) + 4);
    }

    ctx.fillStyle = "#d4a35a";
    ctx.font = "600 18px Outfit,sans-serif";
    ctx.fillText(`τ = ${tau}`, left, H - 36);
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText(
      "Presente Global: toda la red se actualiza a la vez · no hay eje t geométrico",
      left,
      H - 14
    );

    // Progress bar for Δτ
    ctx.fillStyle = "rgba(126,182,201,0.2)";
    ctx.fillRect(left + 100, H - 48, 160, 8);
    ctx.fillStyle = "#7eb6c9";
    ctx.fillRect(left + 100, H - 48, 160 * acc, 8);

    requestAnimationFrame(draw);
  }
  draw();
})();
