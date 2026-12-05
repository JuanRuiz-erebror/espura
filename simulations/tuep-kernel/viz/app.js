/**
 * Viz del kernel TUEP — importa el mismo código que `npm test`.
 * Hipótesis formalizada — no validación empírica.
 */
import {
  createChain,
  setGaussianPulse,
  step,
  pulseCentroid,
  discreteEnergy,
  clonePositions,
  assertRigidNodes,
  createHorizonGrid2d,
  injectHorizonTrain,
  stepHorizon2d,
  faceTensionColor,
  horizonEnergy2d,
  horizonHasBipolar,
  horizonCentroid,
  horizonExteriorCentroid,
  horizonCrossingAmp,
  horizonFrontRow,
  cloneHorizonPositions,
  assertHorizonRigid,
  delayQuadraticSec,
  delayLinearSec,
  vgOverCFromEnergyGeV,
  omegaLattice,
  groupVelocity,
  C,
  L_P,
  GPC,
  clockRate,
  mechanicalGamma,
  spacePressure,
  newtonianGMagnitude,
  analogHorizonRadius,
  lapseFromPressure,
  localClockRate,
  energyFromTension,
  strainPlus,
  strainCross,
  polarizationMix,
  createDisphenoidField,
  setCellGaussian,
  stepDisphenoid,
  freezeVertices,
  assertRigidDisphenoid,
  tensionRMS,
  createElasticDisphenoidField,
  injectGaussian,
  stepElasticDisphenoid,
  pressureStats,
  elasticEnergy,
  createAtomField,
  stepAtom,
  atomDensity,
  ePhiPlusAngle,
  chshS,
  chshQuantumMax,
  chshClassicBound,
  bellPhiPlus,
  zzProbabilities,
  sampleBellZZ,
  cosmosContrast,
  createCollision1d,
  stepCollision,
  splitCentroids,
  assertCollisionRigid,
  collisionL2,
  createMaxwell1d,
  injectMaxwellTrain,
  stepMaxwell1d,
  maxwellEnergy1d,
  createShearField,
  injectShearPlus,
  stepShear,
  shearEnergy,
} from "../src/index.js";

/* ——— tabs ——— */
const tabs = [...document.querySelectorAll(".tab")];
const panels = {
  wave: document.getElementById("panel-wave"),
  wave2d: document.getElementById("panel-wave2d"),
  dispersion: document.getElementById("panel-dispersion"),
  clock: document.getElementById("panel-clock"),
  gravity: document.getElementById("panel-gravity"),
  master: document.getElementById("panel-master"),
  disphenoid: document.getElementById("panel-disphenoid"),
  maxwell: document.getElementById("panel-maxwell"),
  atom: document.getElementById("panel-atom"),
  bell: document.getElementById("panel-bell"),
  cosmos: document.getElementById("panel-cosmos"),
  collide: document.getElementById("panel-collide"),
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const id = tab.dataset.panel;
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    Object.entries(panels).forEach(([key, el]) => {
      const on = key === id;
      el.classList.toggle("is-active", on);
      el.hidden = !on;
    });
  });
});

function fmt(x, dig = 4) {
  if (!Number.isFinite(x)) return "—";
  const a = Math.abs(x);
  if (a !== 0 && (a < 1e-3 || a >= 1e4)) return x.toExponential(dig);
  return x.toFixed(dig);
}

/* ——— onda 1D ——— */
const waveCanvas = document.getElementById("wave-canvas");
const waveCtx = waveCanvas.getContext("2d");
const waveHud = document.getElementById("wave-hud");
const wavePlay = document.getElementById("wave-play");
const waveReset = document.getElementById("wave-reset");
const waveSpeed = document.getElementById("wave-speed");
const waveSpeedOut = document.getElementById("wave-speed-out");
const waveWidth = document.getElementById("wave-width");
const waveWidthOut = document.getElementById("wave-width-out");
const waveNodes = document.getElementById("wave-nodes");

const wave = {
  state: null,
  x0: null,
  running: true,
  center: 16,
};

function resetWave() {
  const w = Number(waveWidth.value);
  waveWidthOut.textContent = w.toFixed(1);
  wave.state = createChain({ n: 80, boundary: "dirichlet" });
  setGaussianPulse(wave.state, { center: wave.center, width: w, amp: 1 });
  wave.x0 = clonePositions(wave.state);
}

function drawWave() {
  const s = wave.state;
  const ctx = waveCtx;
  const W = waveCanvas.width;
  const H = waveCanvas.height;
  const pad = 28;
  const mid = H * 0.55;

  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);

  // grid
  ctx.strokeStyle = "#1a2834";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 8; i++) {
    const y = pad + ((H - 2 * pad) * i) / 8;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();
  }

  // baseline (nodos fijos)
  ctx.strokeStyle = "#3a5064";
  ctx.beginPath();
  ctx.moveTo(pad, mid);
  ctx.lineTo(W - pad, mid);
  ctx.stroke();

  const n = s.n;
  const xAt = (i) => pad + ((W - 2 * pad) * i) / (n - 1);
  const yAt = (v) => mid - v * (H * 0.32);

  // filled tension
  ctx.beginPath();
  ctx.moveTo(xAt(0), mid);
  for (let i = 0; i < n; i++) ctx.lineTo(xAt(i), yAt(s.psi[i]));
  ctx.lineTo(xAt(n - 1), mid);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad, 0, H - pad);
  grad.addColorStop(0, "rgba(122, 212, 168, 0.35)");
  grad.addColorStop(0.5, "rgba(94, 196, 224, 0.12)");
  grad.addColorStop(1, "rgba(232, 90, 154, 0.35)");
  ctx.fillStyle = grad;
  ctx.fill();

  // curve
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = xAt(i);
    const y = yAt(s.psi[i]);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#9ad7ff";
  ctx.lineWidth = 2;
  ctx.stroke();

  // fixed nodes
  if (waveNodes.checked) {
    for (let i = 0; i < n; i += 2) {
      ctx.fillStyle = "#5a7084";
      ctx.beginPath();
      ctx.arc(xAt(i), mid, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // centroid
  const c = pulseCentroid(s);
  if (Number.isFinite(c)) {
    const cx = xAt(c);
    ctx.strokeStyle = "#e8a45a";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, pad);
    ctx.lineTo(cx, H - pad);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#e8a45a";
    ctx.font = "12px IBM Plex Mono, monospace";
    ctx.fillText("⟨|ψ|⟩", cx + 6, pad + 14);
  }

  let rigid = true;
  try {
    assertRigidNodes(wave.x0, s.x);
  } catch {
    rigid = false;
  }

  waveHud.innerHTML = `
    <span><b>τ</b>${s.tau}</span>
    <span><b>centroide</b>${fmt(c, 3)}</span>
    <span><b>E≈</b>${fmt(discreteEnergy(s), 4)}</span>
    <span><b>ẋ<sub>v</sub></b>${rigid ? "0 (ok)" : "¡movió!"}</span>
  `;
}

wavePlay.addEventListener("click", () => {
  wave.running = !wave.running;
  wavePlay.textContent = wave.running ? "Pausa" : "Play";
});
waveReset.addEventListener("click", () => {
  resetWave();
  drawWave();
});
waveSpeed.addEventListener("input", () => {
  waveSpeedOut.textContent = waveSpeed.value;
});
waveWidth.addEventListener("change", () => {
  resetWave();
  drawWave();
});

resetWave();

/* ——— malla 2D triangular · horizonte superior ——— */
const w2Canvas = document.getElementById("wave2d-canvas");
const w2Ctx = w2Canvas.getContext("2d");
const w2Hud = document.getElementById("wave2d-hud");
const w2Play = document.getElementById("wave2d-play");
const w2Reset = document.getElementById("wave2d-reset");
const w2 = { g: null, before: null, running: true };

function resetW2() {
  w2.g = createHorizonGrid2d({
    nx: 36,
    ny: 34,
    x0: -2.2,
    x1: 2.2,
    y0: -1.6,
    horizonY: 0.5,
    yTop: 2.3,
    rs: 0.55,
    kappa0: 0.13,
    underFrac: 0.9,
    drift0: 0.24,
    ambientAmp: 0.18,
  });
  injectHorizonTrain(w2.g, {
    cy: w2.g.jHorizon + 5,
    width: 3.6,
    amp: 1.15,
    boost: 0.7,
    kWave: 1.2,
  });
  w2.before = cloneHorizonPositions(w2.g);
}

function mapW2(x, y, pad) {
  const g = w2.g;
  const W = w2Canvas.width;
  const H = w2Canvas.height;
  const sx = (W - 2 * pad) / (g.x1 - g.x0 + g.dx);
  const sy = (H - 2 * pad) / (g.yTop - g.y0);
  return {
    X: pad + (x - g.x0) * sx,
    Y: H - pad - (y - g.y0) * sy,
  };
}

function drawW2() {
  const g = w2.g;
  const ctx = w2Ctx;
  const W = w2Canvas.width;
  const H = w2Canvas.height;
  const pad = 16;
  ctx.fillStyle = "#0b1218";
  ctx.fillRect(0, 0, W, H);

  let peak = 0;
  for (let k = 0; k < g.n; k++) peak = Math.max(peak, Math.abs(g.psi[k]));
  const norm = peak > 1e-12 ? peak : 1;

  const faces = g.faces;
  for (let f = 0; f < faces.length; f += 3) {
    const a = faces[f];
    const b = faces[f + 1];
    const c = faces[f + 2];
    const v = (g.psi[a] + g.psi[b] + g.psi[c]) / (3 * norm);
    const well = (g.under[a] + g.under[b] + g.under[c]) / 3;
    const zone = Math.max(g.zone[a], g.zone[b], g.zone[c]);
    const nR = (g.nRef[a] + g.nRef[b] + g.nRef[c]) / 3;
    const [r0, g0, b0] = faceTensionColor(
      well,
      v,
      zone === 2 ? 2 : zone === 1 ? 1 : 0,
      nR
    );
    const p0 = mapW2(g.x[a], g.y[a], pad);
    const p1 = mapW2(g.x[b], g.y[b], pad);
    const p2 = mapW2(g.x[c], g.y[c], pad);
    ctx.fillStyle = `rgb(${Math.round(r0 * 255)},${Math.round(g0 * 255)},${Math.round(b0 * 255)})`;
    ctx.beginPath();
    ctx.moveTo(p0.X, p0.Y);
    ctx.lineTo(p1.X, p1.Y);
    ctx.lineTo(p2.X, p2.Y);
    ctx.closePath();
    ctx.fill();
  }

  // Aristas de la malla
  ctx.strokeStyle = "rgba(180,210,230,0.22)";
  ctx.lineWidth = 0.7;
  const edges = g.edges;
  for (let e = 0; e < edges.length; e += 2) {
    const a = edges[e];
    const b = edges[e + 1];
    const p0 = mapW2(g.x[a], g.y[a], pad);
    const p1 = mapW2(g.x[b], g.y[b], pad);
    ctx.beginPath();
    ctx.moveTo(p0.X, p0.Y);
    ctx.lineTo(p1.X, p1.Y);
    ctx.stroke();
  }

  const hL = mapW2(g.x0, g.horizonY, pad);
  const hR = mapW2(g.x1 + g.dx * 0.5, g.horizonY, pad);
  const cross = horizonCrossingAmp(g);
  // Abanico de refracción bajo el horizonte
  if (cross > 0.04) {
    const cx = (hL.X + hR.X) * 0.5;
    for (let r = 0; r < 7; r++) {
      const ang = -0.5 + (r / 6) * 1.0;
      const len = 40 + cross * 90;
      ctx.strokeStyle =
        r % 2 ? `rgba(126,200,224,${Math.min(0.55, cross * 2)})` : `rgba(232,184,106,${Math.min(0.55, cross * 2)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx + (r - 3) * 18, hL.Y);
      ctx.lineTo(cx + (r - 3) * 18 + Math.sin(ang) * len, hL.Y + Math.cos(ang * 0.2) * len);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = cross > 0.08 ? "#ffe0a0" : "#e8b86a";
  ctx.lineWidth = 2 + Math.min(3, cross * 8);
  ctx.beginPath();
  ctx.moveTo(hL.X, hL.Y);
  ctx.lineTo(hR.X, hR.Y);
  ctx.stroke();
  ctx.fillStyle = "#e8b86a";
  ctx.font = "11px IBM Plex Mono, monospace";
  ctx.fillText(cross > 0.08 ? "refracción · cruce ↓" : "horizonte", hL.X + 8, hL.Y + 14);
  ctx.fillStyle = "#8aa0b4";
  ctx.fillText("exterior (ondas)", hL.X + 8, hL.Y - 8);
  ctx.fillText("pozo subpresión", hL.X + 8, mapW2(g.x0, g.y0 + 0.2, pad).Y);

  let rigid = true;
  try {
    assertHorizonRigid(w2.before, g);
  } catch {
    rigid = false;
  }
  const cen = horizonCentroid(g);
  const ext = horizonExteriorCentroid(g);
  const front = horizonFrontRow(g, 0.05);
  const bipolar = horizonHasBipolar(g, 0.06);
  w2Hud.innerHTML = `
    <span><b>τ</b>${g.tau}</span>
    <span><b>cruce</b>${fmt(cross, 3)}</span>
    <span><b>ext j</b>${fmt(ext.j, 1)}</span>
    <span><b>⟨j⟩</b>${fmt(cen.j, 1)}</span>
    <span><b>frente</b>${front.jMin}–${front.jMax}</span>
    <span><b>±</b>${bipolar ? "sí" : "—"}</span>
    <span><b>ẋ<sub>v</sub></b>${rigid ? "0" : "!"}</span>
  `;
}

w2Play.addEventListener("click", () => {
  w2.running = !w2.running;
  w2Play.textContent = w2.running ? "Pausa" : "Play";
});
w2Reset.addEventListener("click", () => {
  resetW2();
  drawW2();
});
resetW2();

/* ——— dispersión ——— */
const dispCanvas = document.getElementById("disp-canvas");
const dispCtx = dispCanvas.getContext("2d");
const dispHud = document.getElementById("disp-hud");
const dispE = document.getElementById("disp-E");
const dispEOut = document.getElementById("disp-E-out");
const dispD = document.getElementById("disp-D");
const dispDOut = document.getElementById("disp-D-out");

function drawDispersion() {
  const E = Number(dispE.value);
  const D_gpc = Number(dispD.value);
  dispEOut.textContent = String(E);
  dispDOut.textContent = D_gpc.toFixed(1);

  const ctx = dispCtx;
  const W = dispCanvas.width;
  const H = dispCanvas.height;
  const pad = 36;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);

  // plot ω(k) and vg/c over kℓ_P ∈ [0, π]
  const N = 200;
  const plotW = W - 2 * pad;
  const plotH = H - 2 * pad;

  ctx.strokeStyle = "#1a2834";
  for (let i = 0; i <= 4; i++) {
    const y = pad + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();
  }

  // ω normalized by 2c/ℓ_P → |sin(θ/2)| ; vg/c = cos(θ/2)
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const theta = (Math.PI * i) / N; // k ℓ_P
    const k = theta / L_P;
    const wNorm = omegaLattice(k) / ((2 * C) / L_P);
    const x = pad + (plotW * i) / N;
    const y = pad + plotH * (1 - wNorm);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#5ec4e0";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const theta = (Math.PI * i) / N;
    const k = theta / L_P;
    const vg = groupVelocity(k) / C;
    const x = pad + (plotW * i) / N;
    // v_g/c ∈ [0,1] en [0,π]; 1 arriba, 0 abajo
    const y = pad + plotH * (1 - Math.max(0, vg));
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#e8a45a";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#8aa0b4";
  ctx.font = "12px IBM Plex Mono, monospace";
  ctx.fillText("ω / (2c/ℓ_P)", pad, 18);
  ctx.fillStyle = "#e8a45a";
  ctx.fillText("v_g / c", pad + 140, 18);
  ctx.fillStyle = "#8aa0b4";
  ctx.fillText("k ℓ_P → π", W - pad - 80, H - 12);

  const dq = delayQuadraticSec(E, D_gpc * GPC);
  const dl = delayLinearSec(E, D_gpc * GPC);
  const vg = vgOverCFromEnergyGeV(E);

  dispHud.innerHTML = `
    <span><b>E</b>${E} GeV</span>
    <span><b>D</b>${D_gpc} Gpc</span>
    <span><b>Δt_quad (P1)</b>${fmt(dq, 4)} s</span>
    <span><b>Δt_lin (ref.)</b>${fmt(dl, 4)} s</span>
    <span><b>v_g/c</b>${fmt(vg, 12)}</span>
  `;
}

dispE.addEventListener("input", drawDispersion);
dispD.addEventListener("input", drawDispersion);
drawDispersion();

/* ——— Prop. 2 ——— */
const clockCanvas = document.getElementById("clock-canvas");
const clockCtx = clockCanvas.getContext("2d");
const clockHud = document.getElementById("clock-hud");
const clockPlay = document.getElementById("clock-play");
const clockReset = document.getElementById("clock-reset");
const clockBeta = document.getElementById("clock-beta");
const clockBetaOut = document.getElementById("clock-beta-out");

const clock = {
  tau: 0,
  phase0: 0,
  phaseV: 0,
  running: true,
};

function resetClock() {
  clock.tau = 0;
  clock.phase0 = 0;
  clock.phaseV = 0;
}

function drawClock() {
  const beta = Number(clockBeta.value);
  clockBetaOut.textContent = beta.toFixed(2);
  const v = beta * C;
  const nu = clockRate(v, 1);
  const gamma = mechanicalGamma(v);

  const ctx = clockCtx;
  const W = clockCanvas.width;
  const H = clockCanvas.height;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);

  function dial(cx, cy, r, phase, label, sub) {
    ctx.strokeStyle = "#3a5064";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8));
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }
    const a = phase * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = "#5ec4e0";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * (r - 16), cy + Math.sin(a) * (r - 16));
    ctx.stroke();
    ctx.fillStyle = "#d7e2ec";
    ctx.font = "600 14px IBM Plex Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, cx, cy + r + 22);
    ctx.fillStyle = "#8aa0b4";
    ctx.font = "12px IBM Plex Mono, monospace";
    ctx.fillText(sub, cx, cy + r + 40);
  }

  dial(W * 0.28, H * 0.42, 78, clock.phase0, "en reposo", "ν = ν₀");
  dial(W * 0.72, H * 0.42, 78, clock.phaseV, `β = ${beta.toFixed(2)}`, `ν = ${fmt(nu, 4)} ν₀`);

  clockHud.innerHTML = `
    <span><b>τ global</b>${clock.tau}</span>
    <span><b>ciclos reposo</b>${fmt(clock.phase0, 3)}</span>
    <span><b>ciclos móvil</b>${fmt(clock.phaseV, 3)}</span>
    <span><b>γ_L</b>${fmt(gamma, 4)}</span>
  `;
}

clockPlay.addEventListener("click", () => {
  clock.running = !clock.running;
  clockPlay.textContent = clock.running ? "Pausa" : "Play";
});
clockReset.addEventListener("click", () => {
  resetClock();
  drawClock();
});
clockBeta.addEventListener("input", drawClock);

/* ——— gravedad ——— */
const gravCanvas = document.getElementById("grav-canvas");
const gravCtx = gravCanvas.getContext("2d");
const gravHud = document.getElementById("grav-hud");
const gravT = document.getElementById("grav-T");
const gravTOut = document.getElementById("grav-T-out");

function drawGravity() {
  const T = Number(gravT.value) * 1e30;
  gravTOut.textContent = Number(gravT.value).toFixed(1);
  const rh = analogHorizonRadius(T);
  const ctx = gravCtx;
  const W = gravCanvas.width;
  const H = gravCanvas.height;
  const pad = 36;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);

  const rMax = Math.max(rh * 8, 1e3);
  const N = 220;
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const r = rh * 1.002 + ((rMax - rh * 1.002) * i) / N;
    const P = spacePressure(T, r, { P0: 1 });
    const x = pad + ((W - 2 * pad) * i) / N;
    const y = pad + (H - 2 * pad) * (1 - Math.max(0, Math.min(1, P)));
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#5ec4e0";
  ctx.lineWidth = 2;
  ctx.stroke();

  // horizon marker
  const xh = pad;
  ctx.strokeStyle = "#e85a9a";
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(xh, pad);
  ctx.lineTo(xh, H - pad);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "#e85a9a";
  ctx.font = "12px IBM Plex Mono, monospace";
  ctx.fillText("r_h", xh + 6, pad + 14);

  const rProbe = rh * 3;
  const P = spacePressure(T, rProbe, { P0: 1 });
  const gMag = newtonianGMagnitude(T, rProbe);
  const alpha = lapseFromPressure(P);
  const nu = localClockRate(P, 1);

  gravHud.innerHTML = `
    <span><b>r_h</b>${fmt(rh, 4)} m</span>
    <span><b>P_esp(3 r_h)</b>${fmt(P, 4)}</span>
    <span><b>|g|(3 r_h)</b>${fmt(gMag, 4)} m/s²</span>
    <span><b>α</b>${fmt(alpha, 4)}</span>
    <span><b>ν_loc/ν₀</b>${fmt(nu, 4)}</span>
  `;
}
gravT.addEventListener("input", drawGravity);

/* ——— maestra + σ ——— */
const masterCanvas = document.getElementById("master-canvas");
const masterCtx = masterCanvas.getContext("2d");
const masterHud = document.getElementById("master-hud");
const masterT = document.getElementById("master-T");
const masterTOut = document.getElementById("master-T-out");
const masterH = document.getElementById("master-h");
const masterHOut = document.getElementById("master-h-out");
const masterS = document.getElementById("master-s");
const masterSOut = document.getElementById("master-s-out");

function drawMaster() {
  const T = Number(masterT.value);
  const h = Number(masterH.value);
  const sFrac = Number(masterS.value);
  masterTOut.textContent = T.toFixed(1);
  masterHOut.textContent = h.toFixed(3);
  masterSOut.textContent = sFrac.toFixed(2);

  const E = energyFromTension(T);
  const mix = polarizationMix(sFrac);
  const hp = strainPlus(h);
  const hx = strainCross(h);

  const ctx = masterCtx;
  const W = masterCanvas.width;
  const H = masterCanvas.height;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);

  function arm(cx, cy, dx, dy, color, label) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 40 - dx * 120, cy - 12 - dy * 40, 80 + dx * 240, 24 + Math.abs(dy) * 80);
    ctx.fillStyle = color;
    ctx.font = "12px IBM Plex Mono, monospace";
    ctx.fillText(label, cx - 30, cy + 50);
  }

  arm(W * 0.28, H * 0.42, hp.dx * 8, hp.dy * 8, "#5ec4e0", "h₊");
  arm(W * 0.72, H * 0.42, hx.dx * 8, hx.dy * 8, "#e8a45a", "hₓ");

  ctx.fillStyle = "#d7e2ec";
  ctx.font = "600 16px IBM Plex Sans, sans-serif";
  ctx.fillText(`E = 𝒯 c² = ${fmt(E, 3)} J  (𝒯=${T} kg)`, 36, 36);

  masterHud.innerHTML = `
    <span><b>E</b>${fmt(E, 4)} J</span>
    <span><b>tensor</b>${fmt(mix.tensor, 2)}</span>
    <span><b>escalar</b>${fmt(mix.scalar, 2)} ${mix.ok ? "≤ cota" : "> cota F4"}</span>
    <span><b>δx₊</b>${fmt(hp.dx, 4)}</span>
  `;
}
masterT.addEventListener("input", drawMaster);
masterH.addEventListener("input", drawMaster);
masterS.addEventListener("input", drawMaster);

/* ——— disfenoides ——— */
const dCanvas = document.getElementById("disphe-canvas");
const dCtx = dCanvas.getContext("2d");
const dHud = document.getElementById("disphe-hud");
const dPlay = document.getElementById("disphe-play");
const dReset = document.getElementById("disphe-reset");
const dState = { field: null, frozen: null, running: true };

function resetDisphe() {
  dState.field = createElasticDisphenoidField({ layers: 3, P0: 0.5, c: 1 });
  injectGaussian(dState.field, { width: 2.2, amp: 1 });
  dState.frozen = freezeVertices(dState.field);
}

function drawDisphe() {
  const f = dState.field;
  const ctx = dCtx;
  const W = dCanvas.width;
  const H = dCanvas.height;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);
  let maxR = 1;
  for (const c of f.centroids) maxR = Math.max(maxR, Math.hypot(c.x, c.y));
  const scale = (Math.min(W, H) * 0.42) / maxR;
  let peak = 0;
  for (let i = 0; i < f.n; i++) peak = Math.max(peak, Math.abs(f.psi[i]));
  const norm = peak > 1e-12 ? peak : 1;
  for (let i = 0; i < f.n; i++) {
    const c = f.centroids[i];
    const v = f.psi[i] / norm;
    const x = W / 2 + c.x * scale;
    const y = H / 2 - c.y * scale;
    const r = 4 + 6 * Math.abs(v);
    ctx.fillStyle = v >= 0 ? `rgba(94,196,224,${0.25 + 0.75 * Math.abs(v)})` : `rgba(232,90,154,${0.25 + 0.75 * Math.abs(v)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  let rigid = true;
  try {
    assertRigidDisphenoid(dState.frozen, f);
  } catch {
    rigid = false;
  }
  const st = pressureStats(f);
  dCtx.fillStyle = "rgba(8,14,20,0.82)";
  dCtx.fillRect(8, 8, 420, 70);
  dCtx.fillStyle = "#9ad7ff";
  dCtx.font = "12px IBM Plex Sans, sans-serif";
  dCtx.fillText("ElasticMesh · centroides XY · K_eff=2P₀ · Eq.6", 16, 28);
  dCtx.fillStyle = "#e8a45a";
  dCtx.fillText("3D → /simulations/#min (Red elástica) · Puentes · Mecánica de red", 16, 48);
  dCtx.fillStyle = "#c5d6e4";
  dCtx.fillText(`κ=${fmt(st.kappa, 2)} · E≈${fmt(elasticEnergy(f), 3)}`, 16, 66);
  dHud.innerHTML = `
    <span><b>celdas</b>${f.n}</span>
    <span><b>τ</b>${f.tau}</span>
    <span><b>K<sub>eff</sub></b>${fmt(st.Keff, 2)}</span>
    <span><b>RMS</b>${fmt(st.rms, 4)}</span>
    <span><b>borde</b>${f.nBoundary}</span>
    <span><b>ẋ<sub>v</sub></b>${rigid ? "0 (ok)" : "¡movió!"}</span>
  `;
}
dPlay.addEventListener("click", () => {
  dState.running = !dState.running;
  dPlay.textContent = dState.running ? "Pausa" : "Play";
});
dReset.addEventListener("click", () => {
  resetDisphe();
  drawDisphe();
});
resetDisphe();

/* ——— átomo ——— */
const aCanvas = document.getElementById("atom-canvas");
const aCtx = aCanvas.getContext("2d");
const aHud = document.getElementById("atom-hud");
const aPlay = document.getElementById("atom-play");
const aOrb = document.getElementById("atom-orb");
const aState = { atom: null, running: true };

function resetAtom() {
  const [n, ell, m] = aOrb.value.split(",").map(Number);
  aState.atom = createAtomField({ layers: 2, n, ell, m, scale: 0.4 });
  stepAtom(aState.atom);
}

function drawAtom() {
  const atom = aState.atom;
  const f = atom.field;
  const dens = atomDensity(atom);
  const ctx = aCtx;
  const W = aCanvas.width;
  const H = aCanvas.height;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);
  let maxR = 1;
  for (const c of f.centroids) maxR = Math.max(maxR, Math.hypot(c.x, c.y));
  const scale = (Math.min(W, H) * 0.42) / maxR;
  let peak = 0;
  for (const d of dens) peak = Math.max(peak, d);
  const norm = peak > 1e-12 ? peak : 1;
  for (let i = 0; i < f.n; i++) {
    const c = f.centroids[i];
    const d = dens[i] / norm;
    const phase = f.psi[i];
    const x = W / 2 + c.x * scale;
    const y = H / 2 - c.y * scale;
    ctx.fillStyle = phase >= 0
      ? `rgba(232,164,90,${0.15 + 0.85 * d})`
      : `rgba(196,106,208,${0.15 + 0.85 * d})`;
    ctx.beginPath();
    ctx.arc(x, y, 3 + 10 * d, 0, Math.PI * 2);
    ctx.fill();
  }
  aCtx.fillStyle = "rgba(8,14,20,0.82)";
  aCtx.fillRect(8, 8, 340, 52);
  aCtx.fillStyle = "#9ad7ff";
  aCtx.font = "12px IBM Plex Sans, sans-serif";
  aCtx.fillText("Auditoría: centroides coloreados por |ψ|² — no es el átomo 3D", 16, 28);
  aCtx.fillStyle = "#e8a45a";
  aCtx.fillText("Representación fiel → /simulations/#atom", 16, 48);
  aHud.innerHTML = `
    <span><b>nℓm</b>${atom.n},${atom.ell},${atom.m}</span>
    <span><b>τ</b>${f.tau}</span>
    <span><b>celdas</b>${f.n}</span>
    <span><b>fase</b>${fmt(Math.cos(atom.omega * f.tau), 3)}</span>
    <span><b>nota</b>solo auditoría</span>
  `;
}
aPlay.addEventListener("click", () => {
  aState.running = !aState.running;
  aPlay.textContent = aState.running ? "Pausa" : "Play";
});
aOrb.addEventListener("change", () => {
  resetAtom();
  drawAtom();
});
resetAtom();

/* ——— Bell ——— */
const bCanvas = document.getElementById("bell-canvas");
const bCtx = bCanvas.getContext("2d");
const bHud = document.getElementById("bell-hud");

function drawBell() {
  const ctx = bCtx;
  const W = bCanvas.width;
  const H = bCanvas.height;
  const pad = 36;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#1a2834";
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((H - 2 * pad) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();
  }
  // E(θ) = cos(θ) for fixed a=0
  ctx.beginPath();
  const N = 120;
  for (let i = 0; i <= N; i++) {
    const th = -Math.PI + (2 * Math.PI * i) / N;
    const E = ePhiPlusAngle(0, th);
    const x = pad + ((W - 2 * pad) * i) / N;
    const y = pad + (H - 2 * pad) * (0.5 - 0.45 * E);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#5ec4e0";
  ctx.lineWidth = 2;
  ctx.stroke();

  const S = chshS(ePhiPlusAngle);
  const p = zzProbabilities(bellPhiPlus());
  const samp = sampleBellZZ(bellPhiPlus(), 400);
  bHud.innerHTML = `
    <span><b>S CHSH</b>${fmt(S, 6)}</span>
    <span><b>2√2</b>${fmt(chshQuantumMax(), 6)}</span>
    <span><b>cota clásica</b>${chshClassicBound()}</span>
    <span><b>P(same Z)</b>${fmt(p.same, 4)}</span>
    <span><b>sample</b>${fmt(samp.sameFrac, 3)}</span>
  `;
}

/* ——— loop ——— */
/* ——— Maxwell E,F / shear h₊ ——— */
const mxCanvas = document.getElementById("maxwell-canvas");
const mxCtx = mxCanvas?.getContext("2d");
const mxHud = document.getElementById("maxwell-hud");
const mxPlay = document.getElementById("maxwell-play");
const mxReset = document.getElementById("maxwell-reset");
const mxState = { mode: "em", m: null, shear: null, running: true };

function resetMaxwell() {
  mxState.m = createMaxwell1d(64, { kappaE: 0.15, kappaB: 0.15 });
  injectMaxwellTrain(mxState.m, { k: 0.4, amp: 1, width: 4.5, x0: 14, direction: 1 });
  mxState.shear = createShearField(64, { kappa: 0.18 });
  injectShearPlus(mxState.shear, { k: 0.35, amp: 0.9 });
}

function drawMaxwell() {
  if (!mxCtx || !mxCanvas) return;
  const ctx = mxCtx;
  const W = mxCanvas.width;
  const H = mxCanvas.height;
  const pad = 28;
  const mid = H * 0.55;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#3a5064";
  ctx.beginPath();
  ctx.moveTo(pad, mid);
  ctx.lineTo(W - pad, mid);
  ctx.stroke();

  const arr =
    mxState.mode === "shear" ? mxState.shear.hPlus : mxState.m.E;
  const arr2 = mxState.mode === "shear" ? null : mxState.m.F;
  const n = arr.length;
  const xAt = (i) => pad + ((W - 2 * pad) * i) / (n - 1);
  let peak = 1e-9;
  for (let i = 0; i < n; i++) {
    peak = Math.max(peak, Math.abs(arr[i]));
    if (arr2) peak = Math.max(peak, Math.abs(arr2[i]));
  }
  const yAt = (v) => mid - (v / peak) * (H * 0.32);

  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = xAt(i);
    const y = yAt(arr[i]);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = mxState.mode === "shear" ? "#c46ad0" : "#e8a45a";
  ctx.lineWidth = 2;
  ctx.stroke();

  if (arr2) {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = xAt(i);
      const y = yAt(arr2[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#5ec4e0";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const tau = mxState.mode === "shear" ? mxState.shear.tau : mxState.m.tau;
  const en =
    mxState.mode === "shear"
      ? shearEnergy(mxState.shear)
      : maxwellEnergy1d(mxState.m);
  if (mxHud) {
    mxHud.innerHTML = `
      <span><b>modo</b>${mxState.mode === "shear" ? "h₊" : "E,F"}</span>
      <span><b>τ</b>${tau}</span>
      <span><b>E</b>${fmt(en, 3)}</span>
      <span><b>sello</b>PARCIAL</span>
    `;
  }
}

if (mxPlay) {
  mxPlay.addEventListener("click", () => {
    mxState.running = !mxState.running;
    mxPlay.textContent = mxState.running ? "Pausa" : "Play";
  });
}
if (mxReset) {
  mxReset.addEventListener("click", () => {
    resetMaxwell();
    drawMaxwell();
  });
}
document.querySelectorAll('input[name="maxwell-mode"]').forEach((el) => {
  el.addEventListener("change", () => {
    if (el.checked) {
      mxState.mode = el.value === "shear" ? "shear" : "em";
      resetMaxwell();
      drawMaxwell();
    }
  });
});
if (mxCanvas) {
  resetMaxwell();
  drawMaxwell();
}

function frame() {
  if (panels.wave.classList.contains("is-active") && wave.running) {
    const steps = Number(waveSpeed.value);
    for (let i = 0; i < steps; i++) step(wave.state);
    if (pulseCentroid(wave.state) > wave.state.n - 12) resetWave();
  }
  if (panels.wave.classList.contains("is-active")) drawWave();

  if (panels.wave2d.classList.contains("is-active") && w2.running) {
    stepHorizon2d(w2.g);
    stepHorizon2d(w2.g);
    if (w2.g.tau > 140) resetW2();
  }
  if (panels.wave2d.classList.contains("is-active")) drawW2();

  if (panels.maxwell?.classList.contains("is-active") && mxState.running) {
    if (mxState.mode === "shear") {
      stepShear(mxState.shear);
      if (mxState.shear.tau > 120) resetMaxwell();
    } else {
      stepMaxwell1d(mxState.m);
      if (mxState.m.tau > 120) resetMaxwell();
    }
  }
  if (panels.maxwell?.classList.contains("is-active")) drawMaxwell();

  if (panels.clock.classList.contains("is-active") && clock.running) {
    const beta = Number(clockBeta.value);
    const nu = clockRate(beta * C, 1);
    clock.tau += 1;
    clock.phase0 += 0.02;
    clock.phaseV += 0.02 * nu;
  }
  if (panels.clock.classList.contains("is-active")) drawClock();

  if (panels.disphenoid.classList.contains("is-active") && dState.running) {
    stepElasticDisphenoid(dState.field);
    if (dState.field.tau > 90) resetDisphe();
  }
  if (panels.disphenoid.classList.contains("is-active")) drawDisphe();

  if (panels.atom.classList.contains("is-active") && aState.running) {
    stepAtom(aState.atom);
  }
  if (panels.atom.classList.contains("is-active")) drawAtom();

  if (panels.collide.classList.contains("is-active") && colState.running) {
    stepCollision(colState.col, 1);
    if (colState.col.state.tau > 70) resetCol();
  }
  if (panels.collide.classList.contains("is-active")) drawCol();

  requestAnimationFrame(frame);
}

/* ——— cosmos ——— */
const cosCanvas = document.getElementById("cosmos-canvas");
const cosCtx = cosCanvas.getContext("2d");
const cosHud = document.getElementById("cosmos-hud");
const cosTau = document.getElementById("cosmos-tau");
const cosTauOut = document.getElementById("cosmos-tau-out");

function drawCosmos() {
  const tau = Number(cosTau.value);
  cosTauOut.textContent = String(tau);
  const ctx = cosCtx;
  const W = cosCanvas.width;
  const H = cosCanvas.height;
  const pad = 36;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#1a2834";
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((H - 2 * pad) * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();
  }
  const tmax = 64;
  const aMax = cosmosContrast(tmax, 1).aFlrw;
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const t = 1 + ((tmax - 1) * i) / 100;
    const a = cosmosContrast(t, 1).aLattice;
    const x = pad + ((W - 2 * pad) * (t - 1)) / (tmax - 1);
    const y = pad + (H - 2 * pad) * (1 - a / aMax);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#5ec4e0";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 100; i++) {
    const t = 1 + ((tmax - 1) * i) / 100;
    const a = cosmosContrast(t, 1).aFlrw;
    const x = pad + ((W - 2 * pad) * (t - 1)) / (tmax - 1);
    const y = pad + (H - 2 * pad) * (1 - a / aMax);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#e85a9a";
  ctx.lineWidth = 2;
  ctx.stroke();
  const c = cosmosContrast(tau, 1);
  const xMark = pad + ((W - 2 * pad) * (tau - 1)) / (tmax - 1);
  ctx.strokeStyle = "#e8a45a";
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(xMark, pad);
  ctx.lineTo(xMark, H - pad);
  ctx.stroke();
  ctx.setLineDash([]);
  cosHud.innerHTML = `
    <span><b>a_red</b>${fmt(c.aLattice, 1)}</span>
    <span><b>a_FLRW</b>${fmt(c.aFlrw, 4)}</span>
    <span><b>ratio</b>${fmt(c.ratio, 4)}</span>
    <span><b>nota</b>frente abierto</span>
  `;
}
cosTau.addEventListener("input", drawCosmos);

/* ——— colisión ——— */
const colCanvas = document.getElementById("collide-canvas");
const colCtx = colCanvas.getContext("2d");
const colHud = document.getElementById("collide-hud");
const colPlay = document.getElementById("collide-play");
const colReset = document.getElementById("collide-reset");
const colState = { col: null, running: true };

function resetCol() {
  colState.col = createCollision1d({ n: 96, left: 28, right: 68, kick: 0.38 });
}

function drawCol() {
  const s = colState.col.state;
  const ctx = colCtx;
  const W = colCanvas.width;
  const H = colCanvas.height;
  const pad = 28;
  const mid = H * 0.55;
  ctx.fillStyle = "#070c11";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#3a5064";
  ctx.beginPath();
  ctx.moveTo(pad, mid);
  ctx.lineTo(W - pad, mid);
  ctx.stroke();
  const xAt = (i) => pad + ((W - 2 * pad) * i) / (s.n - 1);
  const yAt = (v) => mid - v * (H * 0.28);
  ctx.beginPath();
  for (let i = 0; i < s.n; i++) {
    const x = xAt(i);
    const y = yAt(s.psi[i]);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "#9ad7ff";
  ctx.lineWidth = 2;
  ctx.stroke();
  const sc = splitCentroids(colState.col);
  let rigid = true;
  try {
    assertCollisionRigid(colState.col);
  } catch {
    rigid = false;
  }
  colHud.innerHTML = `
    <span><b>τ</b>${s.tau}</span>
    <span><b>⟨L⟩</b>${fmt(sc.left, 2)}</span>
    <span><b>⟨R⟩</b>${fmt(sc.right, 2)}</span>
    <span><b>L2</b>${fmt(collisionL2(colState.col), 3)}</span>
    <span><b>ẋ<sub>v</sub></b>${rigid ? "0 (ok)" : "¡movió!"}</span>
  `;
}
colPlay.addEventListener("click", () => {
  colState.running = !colState.running;
  colPlay.textContent = colState.running ? "Pausa" : "Play";
});
colReset.addEventListener("click", () => {
  resetCol();
  drawCol();
});
resetCol();

drawWave();
drawW2();
drawClock();
drawGravity();
drawMaster();
drawDisphe();
drawAtom();
drawBell();
drawCosmos();
drawCol();
requestAnimationFrame(frame);
