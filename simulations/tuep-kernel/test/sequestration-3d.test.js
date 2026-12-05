import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createElasticDisphenoidField,
  freezeVertices,
  assertRigidDisphenoid,
  buildSequestrationDensity,
  sequestrationSourceScale,
  solveSequestrationPoisson,
  runSequestration3dLab,
  calibrateGraphGreenFactor,
  sweepSequestration3d,
  meanNeighborDistance,
  fitMinusAOverRImage,
} from "../src/index.js";

describe("sequestration 3D · Poisson en grafo", () => {
  it("ẋ_v=0 tras Poisson", () => {
    const field = createElasticDisphenoidField({ layers: 6, P0: 0.5, c: 1 });
    const before = freezeVertices(field);
    const a = meanNeighborDistance(field);
    const { rho } = buildSequestrationDensity(field, {
      T: 0.4,
      rCore: 1.5,
      profile: "gauss",
    });
    const sigma = sequestrationSourceScale({ a, rho0: field.params.rho0, G_ref: 1 });
    solveSequestrationPoisson(field, rho, { sigma, iterations: 400 });
    assert.equal(assertRigidDisphenoid(before, field), true);
  });

  it("gauss multi-celda: ρ>0 y pozo ψ<0", () => {
    const field = createElasticDisphenoidField({ layers: 8, P0: 0.5, c: 1 });
    const { rho, nPin } = buildSequestrationDensity(field, {
      T: 0.5,
      rCore: 2,
      profile: "gauss",
    });
    assert.ok(nPin >= 8, `nPin=${nPin}`);
    let mass = 0;
    for (let i = 0; i < field.n; i++) mass += rho[i];
    assert.ok(mass > 0);
    const a = meanNeighborDistance(field);
    const sigma = sequestrationSourceScale({ a, rho0: field.params.rho0 });
    solveSequestrationPoisson(field, rho, { sigma, iterations: 600 });
    let sum = 0;
    let n = 0;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      sum += field.psi[i];
      n++;
    }
    assert.ok(sum / n < 0, `mean ψ=${sum / n}`);
  });

  it("fit imagen: A finito con R>0", () => {
    const bins = [
      { r: 2, deltaP: -0.2, count: 4 },
      { r: 3, deltaP: -0.12, count: 5 },
      { r: 4, deltaP: -0.08, count: 5 },
    ];
    const fit = fitMinusAOverRImage(bins, 8);
    assert.ok(Number.isFinite(fit.A) && fit.A > 0);
    assert.ok(fit.r2 > 0.9);
  });

  it("calibración Green k>1 y finito", () => {
    const cal = calibrateGraphGreenFactor({ iterations: 1200 });
    assert.ok(Number.isFinite(cal.k) && cal.k > 0);
    assert.ok(cal.k > 1.2, `k=${cal.k} should exceed 1 for Dirichlet truncation`);
    assert.equal(cal.ref.forcedWell ?? false, false);
  });

  it("runSequestration3dLab: raw y matched, sin forzar pozo", () => {
    const lab = runSequestration3dLab({
      layers: 10,
      P0: 0.5,
      c: 1,
      T: 0.5,
      rCore: 2,
      profile: "gauss",
      fitMode: "image",
      iterations: 1200,
      nBins: 12,
      calibrate: true,
    });
    assert.equal(lab.forcedWell, false);
    assert.equal(lab.predictsCODATA, false);
    assert.equal(lab.model, "graph-poisson-sequestration");
    assert.ok(lab.nPin >= 8, `nPin=${lab.nPin}`);
    assert.ok(lab.bins.length >= 3, `bins=${lab.bins.length}`);
    assert.ok(Number.isFinite(lab.A) && lab.A > 0, `A=${lab.A}`);
    assert.ok(Number.isFinite(lab.G_eff_raw), `G_raw=${lab.G_eff_raw}`);
    assert.ok(Number.isFinite(lab.G_eff_matched), `G_m=${lab.G_eff_matched}`);
    assert.ok(lab.G_eff_raw > 0 && lab.G_eff_raw < 1.5, `raw=${lab.G_eff_raw}`);
    // matched no se clava a 1.000 forzado
    assert.ok(Math.abs(lab.G_eff_matched - 1) > 1e-6 || lab.fitR2 < 0.999);
    assert.ok(Number.isFinite(lab.k_green) && lab.k_green > 0);
    assert.equal(lab.fitMode, "image");
  });

  it("sweepSequestration3d: filas con raw y matched", () => {
    const sw = sweepSequestration3d({
      T: 0.5,
      layersList: [8, 10],
      rCoreList: [1.5, 2],
      profile: "gauss",
      iterations: 900,
    });
    assert.equal(sw.forcedWell, false);
    assert.equal(sw.rows.length, 4);
    for (const row of sw.rows) {
      assert.ok(Number.isFinite(row.G_eff_raw));
      assert.ok(Number.isFinite(row.G_eff_matched));
    }
  });
});
