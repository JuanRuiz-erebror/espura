import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  elasticParams,
  createElasticDisphenoidField,
  injectGaussian,
  injectUnderpressure,
  injectWaveTrain,
  injectStandingWave,
  planeWaveGraphLambda,
  omegaLeapfrog,
  stepElasticDisphenoidN,
  elasticEnergy,
  pressureStats,
  pressureRadius,
  measureFrontSpeed,
  faceTensionFromCell,
  freezeVertices,
  assertRigidDisphenoid,
  buildDisphenoidHoneycomb,
} from "../src/index.js";

describe("elasticParams · K_eff", () => {
  it("2 P0 / ρ0 = c² y Keff = 2 P0", () => {
    const p = elasticParams({ P0: 0.5, c: 1 });
    assert.equal(p.Keff, 1);
    assert.equal(p.rho0, 1);
    assert.ok(Math.abs((2 * p.P0) / p.rho0 - p.c * p.c) < 1e-15);
  });

  it("escala con c", () => {
    const p = elasticParams({ P0: 2, c: 2 });
    assert.equal(p.Keff, 4);
    assert.equal(p.rho0, 1);
    assert.ok(Math.abs(Math.sqrt(p.Keff / p.rho0) - 2) < 1e-15);
  });
});

describe("elastic disphenoid · panal acotado", () => {
  it("watertight + borde Dirichlet + κ > 0", () => {
    const { stats } = buildDisphenoidHoneycomb(3);
    assert.equal(stats.watertight, true);
    const field = createElasticDisphenoidField({ layers: 3, P0: 0.5, c: 1 });
    assert.ok(field.n > 10);
    assert.ok(field.nBoundary > 0);
    assert.ok(field.kappa > 0);
    assert.ok(field.meanDeg > 0);
    assert.equal(field.params.Keff, 1);
  });

  it("ẋ_v=0 tras pasos elásticos", () => {
    const field = createElasticDisphenoidField({ layers: 3 });
    injectGaussian(field, { width: 2, amp: 1 });
    const before = freezeVertices(field);
    stepElasticDisphenoidN(field, 30);
    assert.equal(assertRigidDisphenoid(before, field), true);
    assert.equal(field.tau, 30);
  });

  it("borde permanece a ψ=0", () => {
    const field = createElasticDisphenoidField({ layers: 3 });
    injectGaussian(field, { width: 2.5, amp: 1.2 });
    stepElasticDisphenoidN(field, 25);
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) {
        assert.equal(field.psi[i], 0);
      }
    }
  });

  it("energía finita y stats coherentes", () => {
    const field = createElasticDisphenoidField({ layers: 3 });
    injectUnderpressure(field, { width: 2, amp: 0.8 });
    const e0 = elasticEnergy(field);
    stepElasticDisphenoidN(field, 15);
    const e1 = elasticEnergy(field);
    assert.ok(Number.isFinite(e0) && e0 >= 0);
    assert.ok(Number.isFinite(e1) && e1 >= 0);
    const st = pressureStats(field);
    assert.equal(st.Keff, field.params.Keff);
    assert.ok(st.min <= st.max);
  });

  it("radio de masa crece (frente de onda)", () => {
    const field = createElasticDisphenoidField({ layers: 4 });
    injectGaussian(field, { width: 1.5, amp: 1 });
    const r0 = pressureRadius(field);
    stepElasticDisphenoidN(field, 10);
    const r1 = pressureRadius(field);
    assert.ok(r1 > r0, `esperado r1>r0, got ${r0} → ${r1}`);
  });

  it("frente medible y energía no explode", () => {
    const field = createElasticDisphenoidField({ layers: 4, P0: 0.5, c: 1 });
    injectGaussian(field, { width: 1.5, amp: 1 });
    const e0 = elasticEnergy(field);
    const ceff = measureFrontSpeed(field, { steps: 10, width: 1.5, amp: 1 });
    const e1 = elasticEnergy(field);
    assert.ok(ceff != null && ceff > 0, `c_eff=${ceff}`);
    assert.ok(e1 < e0 * 50 + 20, `energía explotó: ${e0} → ${e1}`);
    assert.equal(field.kappa, 0.2);
  });

  it("faceTensionFromCell isótropa = ψ en 4 caras", () => {
    const field = createElasticDisphenoidField({ layers: 2 });
    injectGaussian(field, { width: 2, amp: 0.5 });
    const faces = faceTensionFromCell(field);
    assert.equal(faces.length, field.n * 4);
    for (let i = 0; i < field.n; i++) {
      const p = field.psi[i];
      assert.equal(faces[i * 4], p);
      assert.equal(faces[i * 4 + 1], p);
      assert.equal(faces[i * 4 + 2], p);
      assert.equal(faces[i * 4 + 3], p);
    }
  });
});

describe("elastic · tren de ondas Eq.6", () => {
  it("ω leapfrog = 2 asin(√(κλ)/2)", () => {
    const field = createElasticDisphenoidField({ layers: 4 });
    const k = 1.15;
    const lambda = planeWaveGraphLambda(field, k, 0, 0);
    assert.ok(lambda > 0);
    const omega = omegaLeapfrog(field.kappa, lambda);
    assert.ok(omega > 0 && omega <= Math.PI);
    const s = Math.sqrt(field.kappa * lambda) / 2;
    assert.ok(Math.abs(omega - 2 * Math.asin(Math.min(1, s))) < 1e-12);
  });

  it("tren inyectado: crestas +/− y centroide avanza en +x", () => {
    const field = createElasticDisphenoidField({ layers: 5 });
    injectWaveTrain(field, { k: 1.2, amp: 1, width: 2.2 });
    assert.equal(field.waveMeta?.kind, "cluster-train");
    assert.ok(field.waveMeta.omega > 0);

    let hasPos = false;
    let hasNeg = false;
    for (let i = 0; i < field.n; i++) {
      if (field.boundary[i]) continue;
      if (field.psi[i] > 0.05) hasPos = true;
      if (field.psi[i] < -0.05) hasNeg = true;
    }
    assert.equal(hasPos && hasNeg, true, "el tren debe tener crestas + y −");

    const xOf = () => {
      let m = 0;
      let w = 0;
      for (let i = 0; i < field.n; i++) {
        if (field.boundary[i]) continue;
        const a = Math.abs(field.psi[i]);
        m += field.centroids[i].x * a;
        w += a;
      }
      return w > 0 ? m / w : 0;
    };
    const x0 = xOf();
    stepElasticDisphenoidN(field, 8);
    const x1 = xOf();
    assert.ok(x1 > x0, `esperado avance +x: ${x0} → ${x1}`);
  });

  it("estacionaria: kind standing y ω>0; centroide no huye en +x", () => {
    const field = createElasticDisphenoidField({ layers: 5 });
    injectStandingWave(field, { cycles: 2.2, amp: 1, width: 2.8 });
    assert.equal(field.waveMeta?.kind, "standing");
    assert.ok(field.waveMeta.omega > 0);
    const xOf = () => {
      let m = 0;
      let w = 0;
      for (let i = 0; i < field.n; i++) {
        if (field.boundary[i]) continue;
        const a = Math.abs(field.psi[i]);
        m += field.centroids[i].x * a;
        w += a;
      }
      return w > 0 ? m / w : 0;
    };
    const x0 = xOf();
    stepElasticDisphenoidN(field, 10);
    const x1 = xOf();
    assert.ok(Math.abs(x1 - x0) < 0.35, `estacionaria no debe viajar: ${x0} → ${x1}`);
  });
});
