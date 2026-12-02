#!/usr/bin/env node
import {
  createChain,
  setGaussianPulse,
  stepN,
  pulseCentroid,
  clonePositions,
  assertRigidNodes,
} from "../src/index.js";

const s = createChain({ n: 64, boundary: "dirichlet" });
setGaussianPulse(s, { center: 16, width: 2.5, amp: 1 });
const x0 = clonePositions(s);
const c0 = pulseCentroid(s);
stepN(s, 20);
const c1 = pulseCentroid(s);
assertRigidNodes(x0, s.x);

console.log(JSON.stringify({
  status: "hipótesis formalizada — no validación",
  tau: s.tau,
  centroid0: c0,
  centroid20: c1,
  deltaCentroid: c1 - c0,
  nodesFixed: true,
}, null, 2));
