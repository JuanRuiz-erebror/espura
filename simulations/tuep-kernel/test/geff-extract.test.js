import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createElasticDisphenoidField,
  freezeVertices,
  assertRigidDisphenoid,
  fitMinusAOverR,
  seedExactInverseR,
  binRadialDeltaP,
  runGeffLab,
  runGeffFormulaIdentity,
  pinUnderpressureKnot,
  relaxElasticLaplace,
} from "../src/index.js";

describe("fitMinusAOverR", () => {
  it("recupera A de δP = −A/r ideal", () => {
    const A0 = 0.55;
    const bins = [1.5, 2, 2.5, 3, 3.5, 4].map((r) => ({
      r,
      deltaP: -A0 / r,
      count: 4,
    }));
    const fit = fitMinusAOverR(bins);
    assert.ok(Math.abs(fit.A - A0) < 1e-12);
    assert.ok(fit.r2 > 0.999);
  });
});

describe("seedExactInverseR en panal", () => {
  it("bins + fit recuperan A₀ (sin G)", () => {
    const field = createElasticDisphenoidField({ layers: 8, P0: 0.5, c: 1 });
    const A0 = 0.42;
    seedExactInverseR(field, A0);
    const { bins } = binRadialDeltaP(field, {
      nBins: 8,
      rMin: 1.5,
      excludePin: false,
    });
    assert.ok(bins.length >= 3);
    const fit = fitMinusAOverR(bins);
    assert.ok(Math.abs(fit.A - A0) / A0 < 0.08, `A=${fit.A}`);
    assert.ok(fit.r2 > 0.95, `r2=${fit.r2}`);
  });
});

describe("runGeffLab", () => {
  it("ẋ_v=0 y G no es input del solver", () => {
    const field = createElasticDisphenoidField({ layers: 6, P0: 0.5, c: 1 });
    const before = freezeVertices(field);
    const { pin } = pinUnderpressureKnot(field, { amp: 0.3, rCore: 0.85 });
    relaxElasticLaplace(field, { pin, iterations: 200 });
    assert.equal(assertRigidDisphenoid(before, field), true);
  });

  it("produce G_eff finito, perfil con bins y flags honestos", () => {
    const lab = runGeffLab({
      layers: 8,
      P0: 0.5,
      c: 1,
      amp: 0.35,
      rCore: 0.9,
      iterations: 700,
      nBins: 10,
    });
    assert.equal(lab.predictsCODATA, false);
    assert.equal(lab.hypothesis, true);
    assert.ok(lab.nPin >= 1);
    assert.ok(lab.T > 0);
    assert.ok(lab.bins.length >= 3, `bins=${lab.bins.length}`);
    assert.ok(Number.isFinite(lab.A) && lab.A > 0, `A=${lab.A}`);
    assert.ok(Number.isFinite(lab.G_eff_lat) && lab.G_eff_lat > 0, `G=${lab.G_eff_lat}`);
    assert.ok(Number.isFinite(lab.h_eff_lat) && lab.h_eff_lat > 0);
    assert.ok(lab.fitR2 > 0.3, `r2=${lab.fitR2} (malla acotada; no exige continuum)`);
    // Pozo: δP medio negativo en bins
    const meanDP = lab.bins.reduce((s, b) => s + b.deltaP, 0) / lab.bins.length;
    assert.ok(meanDP < 0, `mean δP=${meanDP}`);
  });
});

describe("runGeffFormulaIdentity", () => {
  it("identidad algebraica exacta G_algebraic = G_target", () => {
    const lab = runGeffFormulaIdentity({ P0: 0.5, c: 1, T: 0.5, G_target: 1 });
    assert.equal(lab.formulaIdentity, true);
    assert.equal(lab.meshDynamicsClaim, false);
    assert.equal(lab.predictsCODATA, false);
    assert.ok(Math.abs(lab.G_algebraic - 1) < 1e-12);
    assert.ok(Math.abs(lab.A_theory - 2 * lab.P0 * lab.T) < 1e-12);
  });

  it("muestreo en malla recupera G_eff ≈ 1 (≈100%)", () => {
    const lab = runGeffFormulaIdentity({
      layers: 8,
      P0: 0.5,
      c: 1,
      T: 0.5,
      G_target: 1,
      nBins: 10,
    });
    assert.ok(lab.fitR2 > 0.95, `r2=${lab.fitR2}`);
    assert.ok(
      Math.abs(lab.G_eff_lat - 1) < 0.08,
      `G_eff=${lab.G_eff_lat} (error de muestreo acotado)`
    );
    assert.ok(lab.ratio_to_planck_G > 0.92 && lab.ratio_to_planck_G < 1.08);
  });
});
