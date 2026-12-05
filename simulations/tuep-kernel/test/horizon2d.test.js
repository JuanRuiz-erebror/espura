import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  horizonMapFromY,
  createHorizonGrid2d,
  rebuildHorizonFields,
  stepHorizon2dN,
  injectHorizonPacket,
  injectHorizonTrain,
  horizonEnergy2d,
  horizonHasBipolar,
  horizonCentroid,
  horizonExteriorCentroid,
  horizonCrossingAmp,
  horizonCrossingMasses,
  horizonFrontRow,
  cloneHorizonPositions,
  assertHorizonRigid,
  horizonProbe,
  faceTensionColor,
  spacePressure,
  lapseFromPressure,
} from "../src/index.js";

describe("horizonte 2D · propuesta TUEP (Eq.13–16 + pozo)", () => {
  it("exterior sigue spacePressure; horizonte α=0; pozo en subpresión", () => {
    const rs = 0.45;
    const y0 = -1.7;
    const horizonY = 0.55;
    const yTop = 2.3;
    const atH = horizonMapFromY(horizonY, { horizonY, rs, y0, yTop });
    assert.equal(atH.alpha, 0);
    assert.equal(atH.region, "H");

    const far = horizonMapFromY(yTop - 0.05, { horizonY, rs, y0, yTop });
    assert.equal(far.region, "E");
    const Pexp = spacePressure(rs / 2, far.r, { P0: 1, G: 1, c: 1 });
    assert.ok(Math.abs(far.P - Pexp) < 1e-10, `P ext ${far.P} ≠ ${Pexp}`);
    assert.ok(far.P > 0.5);
    assert.ok(far.alpha > 0.7);

    const bottom = horizonMapFromY(y0, { horizonY, rs, y0, yTop });
    assert.equal(bottom.region, "I");
    assert.ok(bottom.under > 0.5, `under fondo=${bottom.under}`);
    assert.ok(bottom.P < far.P, "pozo más subpresionado que el exterior lejano");
  });

  it("n y α coherentes con Eq.16 en el exterior", () => {
    const g = createHorizonGrid2d({ nx: 24, ny: 28, rs: 0.5 });
    const p = horizonProbe(g, 12, Math.min(g.ny - 2, g.jHorizon + 5));
    assert.equal(p.region || (p.zone === 2 ? "E" : "?"), p.zone === 2 ? "E" : p.region);
    if (p.zone === 2 && p.P > 0) {
      const a2 = lapseFromPressure(p.P, 1);
      assert.ok(Math.abs(p.alpha - a2) < 1e-12);
    }
  });

  it("grid: zonas E / H / I", () => {
    const g = createHorizonGrid2d({ nx: 24, ny: 30 });
    let nE = 0;
    let nI = 0;
    let nH = 0;
    for (let k = 0; k < g.n; k++) {
      if (g.zone[k] === 2) nE++;
      else if (g.zone[k] === 1) nH++;
      else nI++;
    }
    assert.ok(nE > 0 && nI > 0 && nH > 0);
    assert.match(g.fidelity.interiorClaim, /HIPÓTESIS/);
  });
});

describe("horizonte 2D · malla triangular", () => {
  it("mesh triangular grado interior 6", () => {
    const g = createHorizonGrid2d({ nx: 16, ny: 18 });
    assert.equal(g.mesh, "triangular");
    assert.equal(g.neighbors[5 * g.nx + 5].length, 6);
    assert.match(g.fidelity.lattice, /EXACTO/);
  });
});

describe("horizonte 2D · ondas y captura (hipótesis)", () => {
  it("ẋ_v = 0", () => {
    const g = createHorizonGrid2d({ nx: 28, ny: 28, kappa0: 0.1 });
    injectHorizonTrain(g, { amp: 1 });
    const before = cloneHorizonPositions(g);
    stepHorizon2dN(g, 35);
    assertHorizonRigid(before, g);
  });

  it("tren ± aparece en el exterior", () => {
    const g = createHorizonGrid2d({ nx: 32, ny: 32, ambientAmp: 0.05 });
    injectHorizonTrain(g, {
      cy: g.jHorizon + 4,
      amp: 1,
      width: 3.5,
      kWave: 1.1,
    });
    const ext = horizonExteriorCentroid(g);
    assert.ok(Number.isFinite(ext.j) && ext.j > g.jHorizon);
    assert.ok(horizonHasBipolar(g));
  });

  it("n de refracción crece hacia el horizonte", () => {
    const g = createHorizonGrid2d({ nx: 28, ny: 28 });
    const midE = horizonProbe(g, 14, Math.min(g.ny - 2, g.jHorizon + 5));
    const nearH = horizonProbe(g, 14, g.jHorizon + 1);
    assert.ok(
      nearH.nRef >= midE.nRef - 0.05 || nearH.under >= midE.under,
      `n/under cerca H no mayor: n ${nearH.nRef}/${midE.nRef}`
    );
    assert.ok(horizonProbe(g, 14, g.jHorizon).nRef >= 10);
  });

  it("el tren atraviesa el horizonte hacia el pozo", () => {
    const g = createHorizonGrid2d({
      nx: 32,
      ny: 32,
      kappa0: 0.14,
      drift0: 0.28,
      underFrac: 0.9,
      ambientAmp: 0.04,
    });
    injectHorizonTrain(g, {
      cy: g.jHorizon + 5,
      width: 3.6,
      amp: 1.2,
      boost: 0.7,
      kWave: 1.1,
    });
    const m0 = horizonCrossingMasses(g);
    assert.ok(m0.above > m0.justBelow);
    let peakOn = 0;
    for (let s = 0; s < 10; s++) {
      stepHorizon2dN(g, 8);
      peakOn = Math.max(peakOn, horizonCrossingAmp(g));
    }
    const m1 = horizonCrossingMasses(g);
    assert.ok(peakOn > 0.04, `cruce en membrana: ${peakOn}`);
    assert.ok(
      m1.justBelow > m0.justBelow * 1.3 || m1.below > m0.below + 1.5,
      `sin masa en pozo: ${JSON.stringify({ m0, m1 })}`
    );
    stepHorizon2dN(g, 80);
    const c2 = horizonCentroid(g);
    assert.ok(c2.j < g.jHorizon + 1.5, `escapó arriba: j=${c2.j}`);
  });

  it("pozo con tensión ambiente bipolar", () => {
    const g = createHorizonGrid2d({ nx: 28, ny: 28, ambientAmp: 0.25 });
    let wellAmp = 0;
    for (let k = 0; k < g.n; k++) {
      if (g.zone[k] === 0) wellAmp = Math.max(wellAmp, Math.abs(g.psi[k]));
    }
    assert.ok(wellAmp > 0.04, `pozo sin tensión: ${wellAmp}`);
    const col = faceTensionColor(0.8, 0.0, 0, 4);
    assert.ok(col[2] > 0.2);
  });

  it("κ=0 drift0=0 ⇒ energía finita", () => {
    const g = createHorizonGrid2d({
      nx: 20,
      ny: 20,
      kappa0: 0,
      drift0: 0,
      ambientAmp: 0,
    });
    rebuildHorizonFields(g);
    injectHorizonPacket(g, { width: 2.2, amp: 0.7, boost: 0, cy: g.jHorizon + 3 });
    g.psiPrev.set(g.psi);
    stepHorizon2dN(g, 10);
    assert.ok(Number.isFinite(horizonEnergy2d(g)));
  });

  it("fila horizonte y frentes", () => {
    const g = createHorizonGrid2d({ nx: 28, ny: 28 });
    injectHorizonTrain(g, { amp: 1 });
    stepHorizon2dN(g, 25);
    assert.ok(horizonHasBipolar(g, 0.04));
    const f = horizonFrontRow(g, 0.05);
    assert.ok(f.jMax >= f.jMin);
  });
});
