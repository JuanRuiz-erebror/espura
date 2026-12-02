import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  sigmaMatrix,
  decomposeSigma,
  faceStressPattern,
  FOUR_FORCES,
} from "../src/index.js";

describe("σ · Eq.12 · cuatro fuerzas", () => {
  it("matriz Eq.12 con P, h₊, hₓ", () => {
    const M = sigmaMatrix({ P: 1, hPlus: 0.2, hCross: 0.1 });
    assert.equal(M[0][0], 1.2);
    assert.equal(M[1][1], 0.8);
    assert.equal(M[0][1], 0.1);
    assert.equal(M[1][0], 0.1);
    assert.equal(M[2][2], 1);
  });

  it("decomposeSigma alimenta sigmaMatrix", () => {
    const d = decomposeSigma({ P: 0.5, hPlus: -0.1, hCross: 0.05 });
    const M = sigmaMatrix(d);
    assert.equal(M[0][0], 0.4);
    assert.equal(M[1][1], 0.6);
  });

  it("FOUR_FORCES cubre fuerte / EM / débil / gravedad", () => {
    const ids = FOUR_FORCES.map((f) => f.id).sort();
    assert.deepEqual(ids, ["P", "dip", "strong", "weak"].sort());
  });

  it("faceStressPattern: P isótropo; h cuadrupolar; dip dipolar", () => {
    const p = faceStressPattern("P", 1);
    assert.ok(p.every((v) => v === 1));
    const h = faceStressPattern("h", 1);
    assert.deepEqual(h, [1, -1, 1, -1]);
    const d = faceStressPattern("dip", 1);
    assert.deepEqual(d, [1, 1, -1, -1]);
  });

  it("faceStressPattern: strong / weak no triviales", () => {
    const s = faceStressPattern("strong", 1);
    assert.equal(s.length, 4);
    assert.ok(s[0] > 0);
    const w = faceStressPattern("weak", 1);
    assert.ok(w.some((v) => v < 0) && w.some((v) => v > 0));
  });
});
