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
        title: "Underpressure from P_esp/P₀ = 1 − r_s/r",
        note: "Data: r_s = 2G𝒯/c² · g ∝ −∇P · didactic, not a measurement",
        pLabel: "P/P₀",
        nLabel: "n(P)",
      }
    : {
        title: "Subpresión P_esp/P₀ = 1 − r_s/r",
        note: "Datos: r_s = 2G𝒯/c² · g ∝ −∇P · didáctico, no es una medida",
        pLabel: "P/P₀",
        nLabel: "n(P)",
      };

  function profile(x) {
    // x = r/r_s > 1
    const P = 1 - 1 / x;
    const n = P > 1e-8 ? Math.sqrt(1 / P) : 10;
    const g = 1 / (x * x); // |∇P| relative
    return { P, n, g };
  }

  function draw() {
    ctx.fillStyle = "#0a121a";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "#e8eef4";
    ctx.font = "600 15px Outfit,sans-serif";
    ctx.fillText(T.title, 20, 26);

    // Left: radial rings + sample point
    const cx = 130;
    const cy = 140;
    for (let r = 90; r >= 18; r -= 18) {
      const a = 0.12 + (90 - r) / 220;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(126,182,201,${a})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(212,163,90,0.4)";
    ctx.fill();
    ctx.fillStyle = "#d4a35a";
    ctx.font = "14px Outfit,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("𝒯", cx, cy + 5);
    ctx.textAlign = "left";

    // Right: computed curves
    const x0 = 250;
    const y0 = 50;
    const x1 = 610;
    const y1 = 210;
    ctx.strokeStyle = "#8aa0b4";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0, y1);
    ctx.lineTo(x1, y1);
    ctx.moveTo(x0, y1);
    ctx.lineTo(x0, y0);
    ctx.stroke();

    const xmin = 1.2;
    const xmax = 7;
    const N = 80;

    function plot(fn, color, ymax) {
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const x = xmin + (xmax - xmin) * (i / N);
        const v = fn(profile(x));
        const X = x0 + ((x - xmin) / (xmax - xmin)) * (x1 - x0);
        const Y = y1 - (Math.min(v, ymax) / ymax) * (y1 - y0);
        if (i === 0) ctx.moveTo(X, Y);
        else ctx.lineTo(X, Y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    plot((p) => p.P, "#d4a35a", 1);
    plot((p) => Math.min(p.n, 2.2), "#7eb6c9", 2.2);

    ctx.fillStyle = "#d4a35a";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText(T.pLabel, x1 - 70, y0 + 18);
    ctx.fillStyle = "#7eb6c9";
    ctx.fillText(T.nLabel, x1 - 70, y0 + 36);
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "11px Source Sans 3,sans-serif";
    ctx.fillText("r / r_s →", x1 - 55, y1 + 16);

    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px Source Sans 3,sans-serif";
    ctx.fillText(T.note, 16, H - 12);
  }

  draw();
})();
