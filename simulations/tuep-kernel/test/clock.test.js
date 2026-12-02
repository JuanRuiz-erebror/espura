import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { C, clockRate, mechanicalGamma, cyclesAfterGlobalSteps } from "../src/index.js";

describe("Prop. 2 — reloj mecánico", () => {
  it("ν(0) = ν₀", () => {
    assert.equal(clockRate(0, 10), 10);
  });

  it("ν(0.6c) = 0.8 ν₀", () => {
    const nu = clockRate(0.6 * C, 1);
    assert.ok(Math.abs(nu - 0.8) < 1e-14);
  });

  it("γ_L(0.6c) = 1.25", () => {
    assert.ok(Math.abs(mechanicalGamma(0.6 * C) - 1.25) < 1e-14);
  });

  it("rechaza |v| ≥ c", () => {
    assert.throws(() => clockRate(C), /\|v\| < c/);
  });

  it("ciclos tras N pasos globales escalan con √(1−β²)", () => {
    const N = 1000;
    const c0 = cyclesAfterGlobalSteps(N, 0);
    const c1 = cyclesAfterGlobalSteps(N, 0.6 * C);
    assert.equal(c0, N);
    assert.ok(Math.abs(c1 - 0.8 * N) < 1e-10);
  });
});
