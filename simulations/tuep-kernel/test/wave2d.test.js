import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createGrid2d,
  setGaussianBump,
  step2dN,
  cloneNodePositions,
  assertRigidGrid,
  bumpCentroid,
} from "../src/index.js";

describe("malla 2D rígida", () => {
  it("ẋ_v=0 tras muchos ciclos", () => {
    const g = createGrid2d({ nx: 32, ny: 32 });
    setGaussianBump(g, { width: 2.2, amp: 1 });
    const before = cloneNodePositions(g);
    step2dN(g, 25);
    assert.equal(assertRigidGrid(before, g), true);
    assert.equal(g.tau, 25);
  });

  it("el soporte se ensancha (más masa |ψ| lejos del centro)", () => {
    const g = createGrid2d({ nx: 40, ny: 40 });
    setGaussianBump(g, { cx: 20, cy: 20, width: 2, amp: 1 });
    const ring = (R0, R1) => {
      let w = 0;
      for (let j = 0; j < g.ny; j++) {
        for (let i = 0; i < g.nx; i++) {
          const d = Math.hypot(i - 20, j - 20);
          if (d >= R0 && d < R1) w += Math.abs(g.psi[j * g.nx + i]);
        }
      }
      return w;
    };
    const outer0 = ring(8, 16);
    step2dN(g, 12);
    const outer1 = ring(8, 16);
    assert.ok(outer1 > outer0, `anillo exterior ${outer0} → ${outer1}`);
    assert.equal(g.x[0], 0);
  });

  it("bordes Dirichlet a cero", () => {
    const g = createGrid2d({ nx: 24, ny: 24 });
    setGaussianBump(g, { width: 2, amp: 0.8 });
    step2dN(g, 20);
    for (let i = 0; i < g.nx; i++) {
      assert.equal(g.psi[i], 0);
      assert.equal(g.psi[(g.ny - 1) * g.nx + i], 0);
    }
  });
});
