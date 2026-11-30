(() => {
  const stage = document.getElementById("demo-stage");
  if (!stage) return;
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 220;
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function diamond(x, y, s, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s * 1.15, y);
    ctx.lineTo(x, y + s);
    ctx.lineTo(x - s * 1.15, y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }

  function draw() {
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cells = [
      [180, 110], [260, 70], [260, 150], [340, 110], [420, 70], [420, 150], [500, 110],
    ];
    cells.forEach(([x, y], i) => {
      diamond(x, y, 36, "rgba(126,182,201,0.12)", "#7eb6c9");
      if (i === 3) diamond(x, y, 36, "rgba(212,163,90,0.2)", "#d4a35a");
    });
    cells.forEach(([x, y]) => {
      [[0, -36], [41, 0], [0, 36], [-41, 0]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#d4a35a";
        ctx.fill();
      });
    });
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText("Disfenoides acoplados cara–cara · vértices fijos (ẋᵥ = 0)", 16, canvas.height - 12);
  }
  draw();
})();
