import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildDisphenoidHoneycomb,
  createDisphenoidField,
  setCellGaussian,
  stepDisphenoidN,
  freezeVertices,
  assertRigidDisphenoid,
  tensionRMS,
  radialHydrogen,
  createAtomField,
  stepAtom,
  atomDensity,
  bellPhiPlus,
  zzProbabilities,
  ePhiPlusAngle,
  chshS,
  chshQuantumMax,
  chshClassicBound,
  sampleBellZZ,
} from "../src/index.js";

describe("disfenoides · panal rígido", () => {
  it("acoplo cara–cara watertight (layers=2)", () => {
    const { cells, stats } = buildDisphenoidHoneycomb(2);
    assert.ok(cells.length >= 5);
    assert.equal(stats.watertight, true);
    assert.equal(stats.badFaces, 0);
    assert.ok(stats.sharedFaces > 0);
  });

  it("ẋ_v=0 tras difusión de tensión", () => {
    const field = createDisphenoidField(2);
    setCellGaussian(field, { width: 2.2, amp: 1 });
    const before = freezeVertices(field);
    const rms0 = tensionRMS(field);
    stepDisphenoidN(field, 20);
    assert.equal(assertRigidDisphenoid(before, field), true);
    assert.equal(field.tau, 20);
    assert.ok(tensionRMS(field) > 0);
    assert.ok(rms0 > 0);
  });
});

describe("átomo · ondas en red fija", () => {
  it("R_10(0)=2", () => {
    assert.equal(radialHydrogen(1, 0, 0), 2);
  });

  it("1s en panal: densidad normalizada y vértices fijos", () => {
    const atom = createAtomField({ layers: 2, n: 1, ell: 0, m: 0 });
    const dens = atomDensity(atom);
    let s = 0;
    for (const d of dens) s += d;
    assert.ok(Math.abs(s - 1) < 1e-12);
    stepAtom(atom);
    stepAtom(atom);
    assert.equal(assertRigidDisphenoid(atom.frozen, atom.field), true);
  });

  it("2p_z cambia de signo en z", () => {
    const atom = createAtomField({ layers: 2, n: 2, ell: 1, m: 0, scale: 0.35 });
    let pos = 0;
    let neg = 0;
    for (let i = 0; i < atom.field.n; i++) {
      if (atom.amp[i] > 1e-6) pos++;
      if (atom.amp[i] < -1e-6) neg++;
    }
    assert.ok(pos > 0 && neg > 0);
  });
});

describe("entrelazo · Bell", () => {
  it("Φ+: P(same Z)=1", () => {
    const p = zzProbabilities(bellPhiPlus());
    assert.ok(Math.abs(p.same - 1) < 1e-14);
    assert.ok(Math.abs(p.opposite) < 1e-14);
  });

  it("CHSH Φ+ ≈ 2√2 > 2", () => {
    const S = chshS(ePhiPlusAngle);
    assert.ok(Math.abs(S - chshQuantumMax()) < 1e-12);
    assert.ok(S > chshClassicBound());
  });

  it("muestreo ZZ reproducible sameFrac≈1", () => {
    const { sameFrac } = sampleBellZZ(bellPhiPlus(), 500);
    assert.ok(sameFrac > 0.98);
  });
});
