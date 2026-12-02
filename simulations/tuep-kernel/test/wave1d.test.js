import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  assertLightSpeedDefinition,
  assertRigidNodes,
  clonePositions,
  createChain,
  pulseCentroid,
  setGaussianPulse,
  stepN,
} from "../src/index.js";

describe("onda 1D — malla rígida", () => {
  it("c ≡ ℓ_P/Δτ", () => {
    assert.equal(assertLightSpeedDefinition(), true);
  });

  it("ẋ_v = 0 tras muchos ciclos", () => {
    const s = createChain({ n: 48, boundary: "dirichlet" });
    setGaussianPulse(s, { width: 2.5, amp: 1 });
    const x0 = clonePositions(s);
    stepN(s, 40);
    assert.equal(assertRigidNodes(x0, s.x), true);
    assert.equal(s.tau, 40);
  });

  it("el paquete se desplaza (tensión viaja; nodos no)", () => {
    const s = createChain({ n: 80, boundary: "dirichlet" });
    setGaussianPulse(s, { center: 20, width: 2.2, amp: 1 });
    const c0 = pulseCentroid(s);
    stepN(s, 25);
    const c1 = pulseCentroid(s);
    // Frente efectivo ~O(1) celda/ciclo en unidades internas
    assert.ok(c1 > c0 + 5, `centroid ${c0} → ${c1}`);
    assert.ok(s.x[0] === 0 && s.x[79] === 79);
  });

  it("bordes Dirichlet permanecen a tensión nula", () => {
    const s = createChain({ n: 32, boundary: "dirichlet" });
    setGaussianPulse(s, { center: 16, width: 2, amp: 0.5 });
    stepN(s, 30);
    assert.equal(s.psi[0], 0);
    assert.equal(s.psi[31], 0);
  });
});
