#!/usr/bin/env node
import {
  META,
  GPC,
  delayQuadraticSec,
  delayLinearSec,
  vgOverCFromEnergyGeV,
} from "../src/index.js";

console.log(JSON.stringify(META, null, 2));
console.log("--- P1 @ 31 GeV, 1 Gpc ---");
console.log("Δt_quad (TUEP Eq.7):", delayQuadraticSec(31, GPC), "s");
console.log("Δt_lin  (no TUEP):  ", delayLinearSec(31, GPC), "s");
console.log("v_g/c:              ", vgOverCFromEnergyGeV(31));
