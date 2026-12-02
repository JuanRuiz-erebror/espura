import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mostProbableRadius, sceneShellRadius } from "../src/index.js";

describe("radio más probable → cáscara 3D", () => {
  it("1s: r_mp ≈ 1 a₀", () => {
    const r = mostProbableRadius(1, 0);
    assert.ok(Math.abs(r - 1) < 0.05, `r_mp(1s)=${r}`);
  });

  it("2p más extendido que 1s", () => {
    assert.ok(mostProbableRadius(2, 1) > mostProbableRadius(1, 0));
  });

  it("sceneShellRadius(1s)=1.05", () => {
    assert.ok(Math.abs(sceneShellRadius(1, 0, 1.05) - 1.05) < 1e-9);
  });
});
