import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  A0,
  L_P,
  LOG10_L_P,
  LOG10_A0,
  LOG10_EARTH_MOON,
  LOG10_UNIVERSE,
  DECADE_STOPS,
  SCALE_LODS,
  log10ViewAlongDive,
  diveUFromLog10,
  lodWeights,
  lodOpacityFromApparent,
  dominantLod,
  apparentScale,
  formatMeters,
} from "../src/index.js";

describe("escalera narrativa universo→Planck", () => {
  it("SCALE_LODS cubre la narrativa", () => {
    const ids = SCALE_LODS.map((l) => l.id);
    for (const id of [
      "universe",
      "cluster",
      "galaxy",
      "solar",
      "planet",
      "forest",
      "tree",
      "leaf",
      "cell",
      "chromatin",
      "dna",
      "molecule",
      "atom",
      "waves",
      "nucleus",
      "planck",
    ]) {
      assert.ok(ids.includes(id), id);
    }
  });

  it("anclas estrictamente decrecientes en log L_view", () => {
    for (let i = 1; i < SCALE_LODS.length; i++) {
      assert.ok(SCALE_LODS[i].peakLog < SCALE_LODS[i - 1].peakLog, SCALE_LODS[i].id);
    }
  });

  it("DECADE_STOPS monótona hacia Planck · arranca en universo", () => {
    for (let i = 1; i < DECADE_STOPS.length; i++) {
      assert.ok(DECADE_STOPS[i] <= DECADE_STOPS[i - 1] + 1e-9);
    }
    assert.ok(DECADE_STOPS[0] >= LOG10_UNIVERSE - 0.05);
    assert.ok(DECADE_STOPS.at(-1) <= LOG10_L_P + Math.log10(1.15) + 0.05, "termina en pocos disfenoides");
  });

  it("buceo visita anclas", () => {
    const samples = [];
    for (let i = 0; i <= 200; i++) samples.push(log10ViewAlongDive(i / 200));
    assert.ok(samples[0] > 25);
    assert.ok(samples.at(-1) <= LOG10_L_P + Math.log10(1.15) + 0.05);
    assert.ok(samples.some((L) => Math.abs(L - LOG10_EARTH_MOON) < 0.8));
    assert.ok(samples.some((L) => Math.abs(L - LOG10_A0) < 1.2));
    const cellPeak = SCALE_LODS.find((l) => l.id === "cell").peakLog;
    assert.ok(samples.some((L) => Math.abs(L - cellPeak) < 0.5));
  });

  it("LOD dominante en cada ancla", () => {
    for (const lod of SCALE_LODS) {
      assert.equal(dominantLod(lod.peakLog).id, lod.id);
    }
  });

  it("Planck no aparece décadas antes", () => {
    assert.ok(lodWeights(-20).planck < 0.08, "planck en −20");
    assert.ok(lodWeights(LOG10_L_P + 1.2).planck > 0.9, "planck en pico");
  });

  it("lodWeights sin vacío y suma 1", () => {
    for (let i = 0; i <= 120; i++) {
      const L = log10ViewAlongDive(i / 120);
      const w = lodWeights(L);
      const sum = Object.values(w).reduce((a, b) => a + b, 0);
      assert.ok(Math.abs(sum - 1) < 1e-6, `sum@${L}`);
    }
  });

  it("lodOpacityFromApparent utilitaria", () => {
    assert.ok(lodOpacityFromApparent(1, 1e7) >= 0);
  });

  it("formatMeters unidades grandes y pequeñas", () => {
    assert.match(formatMeters(3e26), /Mpc/);
    assert.match(formatMeters(1e20), /a\.l\./);
    assert.match(formatMeters(2e11), /UA/);
    assert.match(formatMeters(1e3), /km/);
    assert.match(formatMeters(A0), /a₀/);
    assert.match(formatMeters(L_P * 2), /ℓ_P/);
    assert.match(formatMeters(1e-15), /fm/);
  });

  it("inversa diveU ↔ log10", () => {
    for (const L of [LOG10_UNIVERSE, LOG10_EARTH_MOON, LOG10_A0, LOG10_L_P + 1.2]) {
      const u = diveUFromLog10(L);
      assert.ok(Math.abs(log10ViewAlongDive(u) - L) < 0.08, String(L));
    }
  });
});
