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
    t += 0.03;
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cols = 8;
    const rows = 3;
    const cw = canvas.width / (cols + 1);
    const ch = canvas.height / (rows + 1);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = cw * (i + 0.7);
        const y = ch * (j + 0.7);
        const s = Math.sin(t + i * 0.7 + j * 0.4);
        const plus = s >= 0;
        ctx.beginPath();
        ctx.moveTo(x, y - 28);
        ctx.lineTo(x + 32, y);
        ctx.lineTo(x, y + 28);
        ctx.lineTo(x - 32, y);
        ctx.closePath();
        ctx.fillStyle = plus
          ? `rgba(212,163,90,${0.25 + 0.35 * s})`
          : `rgba(126,182,201,${0.25 - 0.35 * s})`;
        ctx.fill();
        ctx.strokeStyle = plus ? "#d4a35a" : "#7eb6c9";
        ctx.stroke();
        ctx.fillStyle = plus ? "#d4a35a" : "#7eb6c9";
        ctx.font = "16px Outfit,sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(plus ? "+" : "−", x, y + 5);
      }
    }
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Malla fija · solo cambia σ (+ / −) en caras", 16, canvas.height - 12);
    requestAnimationFrame(draw);
  }
  draw();
})();
