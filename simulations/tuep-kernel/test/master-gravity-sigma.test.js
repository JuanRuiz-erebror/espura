import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  C,
  G_NEWTON,
  L_P,
  DELTA_TAU,
  lightSpeedFromLattice,
  energyFromTension,
  tensionFromEnergy,
  maxCellsPerCycle,
  spacePressure,
  newtonianGMagnitude,
  localClockRate,
  analogHorizonRadius,
  lapseFromPressure,
  polarizationMix,
  F4_SCALAR_BOUND,
  strainPlus,
  residualAfterTemplate,
  DIFFERENTIAL_PREDICTIONS,
  F3_PREDICTIONS,
  bmvEntanglingPhase,
} from "../src/index.js";

describe("maestra · c · E=𝒯 c²", () => {
  it("c ≡ ℓ_P/Δτ", () => {
    assert.ok(Math.abs(lightSpeedFromLattice() - C) / C < 1e-15);
    assert.equal(L_P / DELTA_TAU, lightSpeedFromLattice());
  });

  it("E = 𝒯 c² es invertible", () => {
    const T = 2.5;
    const E = energyFromTension(T);
    assert.equal(E, T * C * C);
    assert.ok(Math.abs(tensionFromEnergy(E) - T) < 1e-15 * T);
  });

  it("tope 1 celda/ciclo", () => {
    assert.equal(maxCellsPerCycle(), 1);
  });
});

describe("gravedad Eq. 13–16", () => {
  it("P_esp(r) = P0 (1 − 2G𝒯/(r c²))", () => {
    const T = 1e30;
    const r = 1e12;
    const P = spacePressure(T, r, { P0: 1 });
    const expected = 1 - (2 * G_NEWTON * T) / (r * C * C);
    assert.ok(Math.abs(P - expected) < 1e-15);
  });

  it("|g| = G𝒯/r² con ρ0=2P0/c²", () => {
    assert.equal(newtonianGMagnitude(10, 2), (G_NEWTON * 10) / 4);
  });

  it("horizonte análogo r_h = 2G𝒯/c² y α→0", () => {
    const T = 1e30;
    const rh = analogHorizonRadius(T);
    const P = spacePressure(T, rh, { P0: 1 });
    assert.ok(Math.abs(P) < 1e-12);
    assert.equal(lapseFromPressure(0), 0);
  });

  it("ν_loc = ν₀ √(P/P0)", () => {
    assert.ok(Math.abs(localClockRate(0.25, 10) - 5) < 1e-14);
  });
});

describe("σ · polarización · F4", () => {
  it("mezcla tensor/escalar respeta cota", () => {
    const ok = polarizationMix(0.1);
    assert.equal(ok.tensor, 0.9);
    assert.equal(ok.ok, true);
    assert.equal(polarizationMix(F4_SCALAR_BOUND + 0.01).ok, false);
  });

  it("h₊: residuo nulo con plantilla correcta", () => {
    const obs = strainPlus(1e-3);
    const res = residualAfterTemplate(obs, strainPlus(1e-3));
    assert.equal(res.dx, 0);
    assert.equal(res.dy, 0);
  });
});

describe("predicciones P1–P5 en kernel", () => {
  it("P1 ref = delayQuadraticSec(31, 1 Gpc)", () => {
    assert.ok(DIFFERENTIAL_PREDICTIONS.P1.refDelaySec > 0);
    assert.ok(DIFFERENTIAL_PREDICTIONS.P1.refLinearSec > DIFFERENTIAL_PREDICTIONS.P1.refDelaySec);
  });

  it("F3 Holometer ASD finito", () => {
    assert.ok(F3_PREDICTIONS.holometerASD_m_per_sqrtHz > 0);
  });

  it("F5 fase BMV > 0", () => {
    assert.ok(bmvEntanglingPhase(1e-14, 1e-14, 1e-4, 1) > 0);
  });
});
