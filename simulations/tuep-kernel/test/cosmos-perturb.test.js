import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  COSMOS_PERTURB_STATUS,
  feLogistic,
  hubbleAnsatz,
  gammaInt,
  findADec,
  seedGaussianRing,
  evolveTightCoupling,
  projectDecoupling,
  ringPowerSpectrum,
  contrastChecks,
  runPerturbDemo,
} from "../src/index.js";

describe("cosmosPerturb · fondo D1 / τ_dec", () => {
  it("f_e logística baja al crecer a", () => {
    const early = feLogistic(0.01, { aStar: 0.1, w: 0.02 });
    const late = feLogistic(1, { aStar: 0.1, w: 0.02 });
    assert.ok(early > 0.9);
    assert.ok(late < 0.1);
  });

  it("H(a) radiativa ∝ a^{-2}", () => {
    const h1 = hubbleAnsatz(1, { kappaH: 1, rhoG0: 1, rhoM0: 0 });
    const h2 = hubbleAnsatz(0.5, { kappaH: 1, rhoG0: 1, rhoM0: 0 });
    assert.ok(Math.abs(h1 - 1) < 1e-12);
    assert.ok(Math.abs(h2 - 4) < 1e-12);
  });

  it("findADec radiativa ≈ n_m0 σ̂ / κ_H", () => {
    const nm0 = 1e-3;
    const sigmaHat = 100;
    const kappaH = 1;
    const expected = (nm0 * sigmaHat) / kappaH;
    const dec = findADec({
      kappaH,
      rhoG0: 1,
      rhoM0: 0,
      nm0,
      sigmaHat,
      feOpts: { f0: 1, fInf: 1, aStar: 0.5, w: 1e-6 },
      aMin: 1e-4,
      aMax: 1,
    });
    assert.ok(dec);
    assert.ok(Math.abs(dec.aDec - expected) / expected < 0.05, `aDec=${dec.aDec} vs ${expected}`);
  });

  it("Γ_int cae más rápido que H radiativa al crecer a", () => {
    const a = 0.2;
    const G = gammaInt(a, { nm0: 1e-3, sigmaHat: 100, feOpts: { f0: 1, fInf: 1, w: 1e-9 } });
    const H = hubbleAnsatz(a, { kappaH: 1, rhoG0: 1, rhoM0: 0 });
    assert.ok(G < H);
  });
});

describe("cosmosPerturb · P1–P5", () => {
  it("P1: anillo gaussiano media≈0", () => {
    const p1 = seedGaussianRing(32, { amp: 1e-4, seed: 7 });
    const mean = p1.deltaG.reduce((s, x) => s + x, 0) / p1.n;
    assert.ok(Math.abs(mean) < 1e-15);
    assert.equal(p1.step, "P1");
  });

  it("P2: evolución acústica conserva finitud", () => {
    const p1 = seedGaussianRing(32, { amp: 1e-4, seed: 3 });
    const p2 = evolveTightCoupling(p1, { nSteps: 20, cs: 1 / Math.sqrt(3) });
    for (const v of p2.deltaG) assert.ok(Number.isFinite(v));
    assert.equal(p2.step, "P2");
  });

  it("P3–P4: δT=δγ/4 y C_ℓ ≥ 0", () => {
    const p1 = seedGaussianRing(64, { amp: 1e-4, seed: 1 });
    const p2 = evolveTightCoupling(p1, { nSteps: 30 });
    const p3 = projectDecoupling(p2);
    assert.ok(Math.abs(p3.dT[0] - 0.25 * p2.deltaG[0]) < 1e-15);
    const p4 = ringPowerSpectrum(p3);
    for (const c of p4.Cl) assert.ok(c >= -1e-18);
    assert.ok(p4.ellMax === 32);
  });

  it("P5: sello pedagogía; mesh dominante falla ok", () => {
    const demo = runPerturbDemo({ n: 32, amp: 1e-4, seed: 2, ampMesh: 0 });
    assert.equal(demo.status.seal, "PEDAGOGIA");
    assert.equal(demo.p5.ok, true);
    const bad = contrastChecks(
      { Cl: demo.Cl, n: 32 },
      { ampMesh: 1e-3, f1Bound: 1e-5 },
    );
    assert.equal(bad.meshChannelForbidden, true);
    assert.equal(bad.ok, false);
  });

  it("pipeline runPerturbDemo produce C_ℓ y a_dec", () => {
    const demo = runPerturbDemo({
      n: 64,
      amp: 2e-4,
      seed: 42,
      nSteps: 40,
      kappaH: 1,
      rhoG0: 1,
      rhoM0: 0,
      nm0: 1e-3,
      sigmaHat: 100,
    });
    assert.equal(COSMOS_PERTURB_STATUS.seal, "PEDAGOGIA");
    assert.ok(demo.dec && demo.dec.aDec > 0);
    assert.ok(demo.Cl.length === 33);
    assert.ok(demo.p4.ClPeak.ell >= 1);
    assert.ok(demo.p3.dTrms > 0);
    assert.match(demo.status.note, /no predicción/i);
  });
});
