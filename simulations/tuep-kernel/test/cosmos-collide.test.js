import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  latticeScaleFactor,
  flrwMatterScale,
  cosmosContrast,
  latticeRedshift,
  createCollision1d,
  stepCollision,
  splitCentroids,
  assertCollisionRigid,
  collisionL2,
  energyFromTension,
} from "../src/index.js";

describe("cosmos · contraste a(τ)", () => {
  it("red fija a≡1", () => {
    assert.equal(latticeScaleFactor(0), 1);
    assert.equal(latticeScaleFactor(100), 1);
  });

  it("FLRW juguete crece; contraste ratio>1 para τ>τ0", () => {
    assert.equal(flrwMatterScale(1, 1), 1);
    assert.ok(flrwMatterScale(8, 1) > 1);
    const c = cosmosContrast(8, 1);
    assert.equal(c.aLattice, 1);
    assert.ok(c.ratio > 1);
  });

  it("z de red = Δn/n", () => {
    assert.equal(latticeRedshift(10, 100), 0.1);
  });
});

describe("colisión 1D · malla rígida", () => {
  it("ẋ_v=0 y paquetes se acercan", () => {
    const col = createCollision1d({ n: 80, left: 22, right: 58, kick: 0.4 });
    const c0 = splitCentroids(col);
    const gap0 = c0.right - c0.left;
    stepCollision(col, 18);
    assert.equal(assertCollisionRigid(col), true);
    const c1 = splitCentroids(col);
    const gap1 = c1.right - c1.left;
    assert.ok(gap1 < gap0, `gap ${gap0} → ${gap1}`);
    assert.ok(collisionL2(col) > 0);
  });
});

describe("maestra · c de sim", () => {
  it("E=𝒯 c² con c=1", () => {
    assert.equal(energyFromTension(2.5, 1), 2.5);
  });
});
