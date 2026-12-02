import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  C,
  E_P_GEV,
  GPC,
  L_P,
  delayQuadraticSec,
  delayLinearSec,
  groupVelocity,
  lowKDispersionCorrection,
  omegaLattice,
  vgOverCFromEnergyGeV,
} from "../src/index.js";

describe("Eq. 7 dispersión", () => {
  it("ω(0) = 0 y v_g(0) = c", () => {
    assert.equal(omegaLattice(0), 0);
    assert.ok(Math.abs(groupVelocity(0) - C) / C < 1e-15);
  });

  it("v_g/c ≈ 1 − (k ℓ_P)²/8 a bajo k", () => {
    const k = 1e20; // 1/m, aún kℓ_P ≪ 1
    const kl = k * L_P;
    assert.ok(kl < 1e-10);
    const vg = groupVelocity(k) / C;
    const approx = 1 - lowKDispersionCorrection(k);
    assert.ok(Math.abs(vg - approx) < 1e-18);
  });

  it("P1: Δt cuadrático @ 31 GeV · 1 Gpc ≈ 3.318e-19 s", () => {
    const dt = delayQuadraticSec(31, GPC);
    assert.ok(Math.abs(dt - 3.3179516802580763e-19) / dt < 1e-12);
  });

  it("P1: lineal ≫ cuadrático a GeV (F2 poco discriminante para Eq. 7)", () => {
    const dq = delayQuadraticSec(31, GPC);
    const dl = delayLinearSec(31, GPC);
    assert.ok(dl / dq > 1e17);
  });

  it("vgOverC a 31 GeV es 1 − O((E/E_P)²/8)", () => {
    const r = 31 / E_P_GEV;
    const vg = vgOverCFromEnergyGeV(31);
    const expected = Math.cos(r / 2); // kℓ_P = E/E_P
    assert.ok(Math.abs(vg - expected) < 1e-14);
  });
});
