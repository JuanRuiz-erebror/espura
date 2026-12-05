import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createMaxwell1d,
  stepMaxwell1dN,
  injectMaxwellTrain,
  maxwellEnergy1d,
  assertCurlGradZeroPlaquette,
  vacuumSumDrift,
  omegaMaxwellLeapfrog,
  createPoisson3d,
  setPointCharge,
  solvePoissonJacobi,
  coulombRatioTest,
  MAXWELL_LATTICE_STATUS,
  createShearField,
  injectShearPlus,
  stepShearN,
  shearEnergy,
  omegaShearLeapfrog,
  SHEAR_STATUS,
} from "../src/index.js";

describe("Maxwell de red · P1 identidades", () => {
  it("curl∘grad = 0 en plaqueta 2D", () => {
    const circ = assertCurlGradZeroPlaquette();
    assert.ok(circ < 1e-12, `circulación = ${circ}`);
  });

  it("ΣE y ΣF conservados en vacío periódico", () => {
    const m = createMaxwell1d(48, { kappaE: 0.15, kappaB: 0.15 });
    injectMaxwellTrain(m, { k: 0.4, amp: 0.8, width: 5 });
    const { dE, dF } = vacuumSumDrift(m, 30);
    assert.ok(dE < 1e-9 && dF < 1e-9, `dE=${dE} dF=${dF}`);
  });

  it("status declarado", () => {
    assert.equal(MAXWELL_LATTICE_STATUS.version, "v1");
    assert.ok(MAXWELL_LATTICE_STATUS.P2.includes("Faraday"));
  });
});

describe("Maxwell de red · P2 leapfrog", () => {
  it("energía finita tras pasos; ẋ no aplica (solo E,F)", () => {
    const m = createMaxwell1d(64, { kappaE: 0.15, kappaB: 0.15 });
    injectMaxwellTrain(m, { k: 0.35, amp: 1, width: 6 });
    const e0 = maxwellEnergy1d(m);
    stepMaxwell1dN(m, 25);
    const e1 = maxwellEnergy1d(m);
    assert.ok(Number.isFinite(e0) && e0 > 0);
    assert.ok(Number.isFinite(e1) && e1 > 0);
    assert.equal(m.tau, 25);
  });
});

describe("Maxwell de red · P3 dispersión", () => {
  it("ω(k) crece con k; ω/k → c_eff a bajo k", () => {
    const kappaE = 0.12;
    const kappaB = 0.12;
    const w1 = omegaMaxwellLeapfrog(0.2, kappaE, kappaB);
    const w2 = omegaMaxwellLeapfrog(0.45, kappaE, kappaB);
    assert.ok(w2 > w1);
    const k = 0.08;
    const w = omegaMaxwellLeapfrog(k, kappaE, kappaB);
    const ceff = Math.sqrt(kappaE * kappaB);
    assert.ok(Math.abs(w / k - ceff) / ceff < 0.15);
  });

  it("paquete viajero: energía acotada y centroide de |E| se mueve", () => {
    const m = createMaxwell1d(80, { kappaE: 0.18, kappaB: 0.18 });
    injectMaxwellTrain(m, { k: 0.35, amp: 1, width: 4, x0: 18, direction: 1 });
    const cen = () => {
      let s = 0;
      let w = 0;
      for (let i = 0; i < m.n; i++) {
        const a = m.E[i] * m.E[i] + m.F[i] * m.F[i];
        s += i * a;
        w += a;
      }
      return s / Math.max(w, 1e-12);
    };
    const right = () => {
      let s = 0;
      for (let i = 40; i < m.n; i++) s += m.E[i] * m.E[i] + m.F[i] * m.F[i];
      return s;
    };
    const c0 = cen();
    const r0 = right();
    stepMaxwell1dN(m, 80);
    const c1 = cen();
    const r1 = right();
    assert.ok(
      c1 - c0 > 0.8 || r1 > r0 * 1.4,
      `centroide ${c0} → ${c1}; derecha ${r0} → ${r1}`
    );
    assert.ok(maxwellEnergy1d(m) > 0);
  });
});

describe("Maxwell de red · P4 Coulomb 3D", () => {
  it("|E| cae ~ 1/r² en promedio angular (Jacobi)", () => {
    const p = createPoisson3d(21);
    setPointCharge(p, 8);
    solvePoissonJacobi(p, 400);
    const { measured, expected, relErr, e1, e2 } = coulombRatioTest(p, 3, 5);
    assert.ok(Number.isFinite(e1) && Number.isFinite(e2) && e1 > e2);
    // Rejilla fina limitada: tolerancia amplia pero orden Coulomb
    assert.ok(relErr < 0.55, `ratio ${measured} vs ${expected} (err ${relErr})`);
  });
});

describe("Cizalladura h₊ / hₓ", () => {
  it("status + energía + ω(k)", () => {
    assert.equal(SHEAR_STATUS.version, "v1");
    const f = createShearField(48, { kappa: 0.2 });
    injectShearPlus(f, { k: 0.3, amp: 1 });
    const e0 = shearEnergy(f);
    stepShearN(f, 20);
    const e1 = shearEnergy(f);
    assert.ok(e0 > 0 && Number.isFinite(e1));
    const w = omegaShearLeapfrog(0.3, f.kappa);
    assert.ok(w > 0 && w < Math.PI);
  });
});
