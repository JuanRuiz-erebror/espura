import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { omegaSim, groupVelocitySim, omegaLattice, C, L_P } from "../src/index.js";

describe("Eq. 7 unidades de sim (consola)", () => {
  it("omegaSim coincide con omegaLattice(c=ℓ_P=1)", () => {
    for (const k of [0.5, 1.0, 2.0, 2.15, 2.4, Math.PI]) {
      // Reescala: k_SI = k / ℓ_P con C,L_P reales ⇒ ω_SI * (ℓ_P/C) = omegaSim(k)
      const kSI = k / L_P;
      const wSI = omegaLattice(kSI);
      const wNat = wSI * (L_P / C);
      assert.ok(Math.abs(wNat - omegaSim(k)) < 1e-10, `k=${k}`);
    }
  });

  it("travel k=2: ω ≠ k (no continuum ciego)", () => {
    const k = 2;
    assert.ok(Math.abs(omegaSim(k) - k) > 0.2);
    assert.ok(Math.abs(groupVelocitySim(k) - Math.cos(1)) < 1e-14);
  });
});
