/**
 * Texturas procedurales de la cascada (canvas 2D → Three.js).
 * Hipótesis formalizada — no validación empírica.
 */
import * as THREE from "three";

function mkCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

/** PRNG determinista */
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finish(canvas, { srgb = true, repeat = false, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

/** Hoja suelta para las tarjetas de la copa (alfa recortada). */
export function makeLeafCardTexture() {
  const W = 128;
  const H = 192;
  const c = mkCanvas(W, H);
  const g = c.getContext("2d");
  g.clearRect(0, 0, W, H);
  g.save();
  g.translate(W / 2, H);
  g.beginPath();
  g.moveTo(0, -4);
  g.bezierCurveTo(W * 0.52, -H * 0.28, W * 0.46, -H * 0.82, 0, -H + 4);
  g.bezierCurveTo(-W * 0.46, -H * 0.82, -W * 0.52, -H * 0.28, 0, -4);
  g.closePath();
  const grad = g.createLinearGradient(0, 0, 0, -H);
  grad.addColorStop(0, "#2b6a2a");
  grad.addColorStop(0.55, "#3f8a34");
  grad.addColorStop(1, "#5aa13f");
  g.fillStyle = grad;
  g.fill();
  g.clip();
  g.strokeStyle = "rgba(210,235,170,0.75)";
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, -2);
  g.lineTo(0, -H + 6);
  g.stroke();
  g.lineWidth = 1.4;
  g.strokeStyle = "rgba(190,225,150,0.5)";
  for (let i = 1; i < 9; i++) {
    const y = -(i / 9) * (H - 14);
    g.beginPath();
    g.moveTo(0, y);
    g.quadraticCurveTo(W * 0.22, y - 10, W * 0.46, y - 30);
    g.moveTo(0, y);
    g.quadraticCurveTo(-W * 0.22, y - 10, -W * 0.46, y - 30);
    g.stroke();
  }
  g.restore();
  return finish(c, { aniso: 4 });
}

/**
 * Textura de la hoja protagonista: u = largo (base→ápice), v = ancho.
 * Haz, nervio central, secundarias y malla terciaria (reticulado).
 */
export function makeLeafSurfaceTexture() {
  const W = 2048;
  const H = 1024;
  const c = mkCanvas(W, H);
  const g = c.getContext("2d");
  const rand = rng(77);

  // base: degradado a lo ancho + a lo largo
  const base = g.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, "#2f6d2a");
  base.addColorStop(0.5, "#4a9a38");
  base.addColorStop(1, "#2f6d2a");
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);
  const along = g.createLinearGradient(0, 0, W, 0);
  along.addColorStop(0, "rgba(20,60,15,0.25)");
  along.addColorStop(0.55, "rgba(120,190,80,0.08)");
  along.addColorStop(1, "rgba(150,200,90,0.22)");
  g.fillStyle = along;
  g.fillRect(0, 0, W, H);

  // manchas suaves (variación de clorofila)
  for (let i = 0; i < 260; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 30 + rand() * 120;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    const dark = rand() < 0.5;
    rg.addColorStop(0, dark ? "rgba(15,55,15,0.10)" : "rgba(170,215,110,0.08)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const midY = H / 2;
  // reticulado terciario (areolas)
  g.lineCap = "round";
  g.strokeStyle = "rgba(190,225,140,0.16)";
  g.lineWidth = 1.2;
  for (let i = 0; i < 2600; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const a = rand() * Math.PI * 2;
    const l = 10 + rand() * 26;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }

  // nervios secundarios
  const nSec = 13;
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < nSec; i++) {
      const u0 = 0.08 + (i / nSec) * 0.84;
      const x0 = u0 * W;
      const reach = Math.sin(Math.PI * u0) ** 0.8 * (H * 0.46);
      const x1 = Math.min(W - 10, x0 + 150 + (1 - u0) * 40);
      const y1 = midY + side * reach * 0.94;
      g.strokeStyle = "rgba(205,232,160,0.62)";
      g.lineWidth = 7 - u0 * 3.4;
      g.beginPath();
      g.moveTo(x0, midY);
      g.quadraticCurveTo(x0 + 70, midY + side * reach * 0.38, x1, y1);
      g.stroke();
      // terciarias perpendiculares
      g.strokeStyle = "rgba(190,225,145,0.28)";
      g.lineWidth = 1.8;
      for (let k = 1; k < 9; k++) {
        const t = k / 9;
        const px = x0 + (x1 - x0) * t;
        const py = midY + (y1 - midY) * t * t * 0.9 + side * 6;
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(px + 28, py + side * 16);
        g.stroke();
      }
    }
  }

  // nervio central
  const mid = g.createLinearGradient(0, 0, W, 0);
  mid.addColorStop(0, "rgba(225,240,185,0.95)");
  mid.addColorStop(1, "rgba(225,240,185,0.55)");
  g.strokeStyle = mid;
  g.lineWidth = 15;
  g.beginPath();
  g.moveTo(0, midY);
  g.lineTo(W, midY);
  g.stroke();
  g.strokeStyle = "rgba(255,255,230,0.25)";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(0, midY - 2);
  g.lineTo(W, midY - 2);
  g.stroke();

  return finish(c, { aniso: 16 });
}

/** Corteza: vetas verticales (repetible). */
export function makeBarkTexture() {
  const W = 256;
  const H = 512;
  const c = mkCanvas(W, H);
  const g = c.getContext("2d");
  const rand = rng(5);
  g.fillStyle = "#5a4430";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 420; i++) {
    const x = rand() * W;
    const w = 2 + rand() * 7;
    const shade = 28 + Math.floor(rand() * 60);
    g.fillStyle = `rgba(${shade},${shade - 8},${shade - 16},${0.18 + rand() * 0.4})`;
    let y = rand() * H;
    g.beginPath();
    g.moveTo(x, y);
    const len = 60 + rand() * 220;
    for (let s = 0; s < 8; s++) {
      y += len / 8;
      g.lineTo(x + (rand() - 0.5) * 6, y);
    }
    g.lineTo(x + w, y);
    g.lineTo(x + w, y - len);
    g.closePath();
    g.fill();
  }
  for (let i = 0; i < 300; i++) {
    g.fillStyle = `rgba(190,170,140,${0.04 + rand() * 0.08})`;
    g.fillRect(rand() * W, rand() * H, 2 + rand() * 4, 6 + rand() * 20);
  }
  return finish(c, { repeat: true });
}

/** Luna: mares oscuros + cráteres. */
export function makeMoonTexture() {
  const W = 1024;
  const H = 512;
  const c = mkCanvas(W, H);
  const g = c.getContext("2d");
  const rand = rng(11);
  g.fillStyle = "#9a958c";
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 20 + rand() * 90;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, "rgba(70,68,66,0.42)");
    rg.addColorStop(1, "rgba(70,68,66,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 1100; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 1.5 + Math.pow(rand(), 3) * 26;
    const rg = g.createRadialGradient(x, y, r * 0.35, x, y, r);
    rg.addColorStop(0, "rgba(60,58,56,0.28)");
    rg.addColorStop(0.82, "rgba(60,58,56,0.12)");
    rg.addColorStop(0.92, "rgba(225,222,214,0.35)");
    rg.addColorStop(1, "rgba(225,222,214,0)");
    g.fillStyle = rg;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  return finish(c);
}

/**
 * Suelo de selva Amazonia (repetible): tierra húmeda, hojarasca, musgo, raíces finas.
 * Didáctico — no mapa calibrado.
 */
export function makeForestFloorTexture() {
  const W = 512;
  const H = 512;
  const c = mkCanvas(W, H);
  const g = c.getContext("2d");
  const rand = rng(91);

  // base más clara: se lee con luces bajas / ACES (antes quedaba negro)
  const base = g.createRadialGradient(W * 0.45, H * 0.4, 20, W * 0.5, H * 0.5, W * 0.75);
  base.addColorStop(0, "#4a7a32");
  base.addColorStop(0.45, "#3a6230");
  base.addColorStop(1, "#2e4e24");
  g.fillStyle = base;
  g.fillRect(0, 0, W, H);

  // manchas de tierra (suaves, sin aplastar a negro)
  for (let i = 0; i < 140; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 8 + rand() * 34;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    const warm = rand() > 0.45;
    rg.addColorStop(0, warm ? "rgba(140,100,48,0.35)" : "rgba(55,78,40,0.32)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // hojarasca (óvalos ámbar / ocre legibles)
  for (let i = 0; i < 520; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 6 + rand() * 18;
    const wid = 2 + rand() * 5;
    g.save();
    g.translate(x, y);
    g.rotate(rand() * Math.PI * 2);
    g.fillStyle = `rgba(${140 + rand() * 70 | 0},${95 + rand() * 50 | 0},${35 + rand() * 35 | 0},${0.3 + rand() * 0.45})`;
    g.beginPath();
    g.ellipse(0, 0, len, wid, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  // musgo / verdín
  for (let i = 0; i < 280; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 4 + rand() * 22;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, `rgba(${55 + rand() * 50 | 0},${130 + rand() * 70 | 0},${45 + rand() * 40 | 0},${0.4 + rand() * 0.4})`);
    rg.addColorStop(1, "rgba(40,90,35,0)");
    g.fillStyle = rg;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  // raíces / palitos
  g.lineCap = "round";
  for (let i = 0; i < 70; i++) {
    const x = rand() * W;
    const y = rand() * H;
    g.strokeStyle = `rgba(${90 + rand() * 50 | 0},${60 + rand() * 35 | 0},${30 + rand() * 20 | 0},${0.35 + rand() * 0.4})`;
    g.lineWidth = 1 + rand() * 2.2;
    g.beginPath();
    g.moveTo(x, y);
    let px = x;
    let py = y;
    for (let k = 0; k < 4; k++) {
      px += (rand() - 0.5) * 28;
      py += (rand() - 0.5) * 28;
      g.lineTo(px, py);
    }
    g.stroke();
  }

  // grano fino
  for (let i = 0; i < 4000; i++) {
    g.fillStyle = `rgba(${70 + rand() * 120 | 0},${55 + rand() * 100 | 0},${30 + rand() * 50 | 0},${0.08 + rand() * 0.16})`;
    g.fillRect(rand() * W, rand() * H, 1 + (rand() > 0.85 ? 2 : 1), 1);
  }

  return finish(c, { repeat: true, aniso: 8 });
}

/** Sprite circular suave (para THREE.Points redondos) */
export function makeDotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 31);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.55, "rgba(255,255,255,0.9)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
