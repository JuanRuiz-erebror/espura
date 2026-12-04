/**
 * @espura/tuep-kernel — API pública
 * Hipótesis formalizada — no validación empírica.
 */
export { META, C, HBAR, L_P, E_P, E_P_GEV, GPC, PC, DELTA_TAU, G_NEWTON } from "./constants.js";
export {
  omegaLattice,
  groupVelocity,
  kFromEnergyJ,
  vgOverCFromEnergyGeV,
  delayQuadraticSec,
  delayLinearSec,
  lowKDispersionCorrection,
  omegaSim,
  groupVelocitySim,
} from "./dispersion.js";
export { clockRate, mechanicalGamma, cyclesAfterGlobalSteps } from "./clock.js";
export {
  createChain,
  setGaussianPulse,
  step,
  stepN,
  discreteEnergy,
  pulseCentroid,
} from "./wave1d.js";
export {
  createGrid2d,
  setGaussianBump,
  step2d,
  step2dN,
  cloneNodePositions,
  assertRigidGrid,
  bumpCentroid,
} from "./wave2d.js";
export {
  FACES,
  cellCentroid,
  auditCoupling,
  buildDisphenoidHoneycomb,
  buildFaceAdjacency,
  createDisphenoidField,
  setCellGaussian,
  stepDisphenoid,
  stepDisphenoidN,
  freezeVertices,
  assertRigidDisphenoid,
  tensionRMS,
} from "./disphenoid.js";
export {
  elasticParams,
  couplingFromMeanDegree,
  meanDegree,
  markBoundaryCells,
  createElasticDisphenoidField,
  injectGaussian,
  injectUnderpressure,
  injectWaveTrain,
  injectTensionCluster,
  injectStandingWave,
  planeWaveGraphLambda,
  omegaLeapfrog,
  stepElasticDisphenoid,
  stepElasticDisphenoidN,
  elasticEnergy,
  pressureStats,
  pressureRadius,
  supportRadius,
  measureFrontSpeed,
  faceTensionFromCell,
} from "./elasticMesh.js";
export {
  radialHydrogen,
  realSpherical,
  hydrogenAmplitude,
  mostProbableRadius,
  sceneShellRadius,
  angularDensity,
  createAtomField,
  stepAtom,
  atomDensity,
} from "./atom.js";
export {
  bellPhiPlus,
  bellPsiMinus,
  zzProbabilities,
  bellCorrelationPhiPlus,
  chshS,
  chshClassicBound,
  chshQuantumMax,
  ePhiPlusAngle,
  sampleBellZZ,
} from "./entangle.js";
export {
  assertLightSpeedDefinition,
  assertRigidNodes,
  clonePositions,
} from "./invariants.js";
export {
  lightSpeedFromLattice,
  energyFromTension,
  tensionFromEnergy,
  maxCellsPerCycle,
  globalDurationSec,
} from "./master.js";
export {
  spacePressure,
  newtonianGMagnitude,
  refractiveIndex,
  localClockRate,
  analogHorizonRadius,
  lapseFromPressure,
} from "./gravity.js";
export {
  F4_SCALAR_BOUND,
  polarizationMix,
  strainPlus,
  strainCross,
  residualAfterTemplate,
  decomposeSigma,
  sigmaMatrix,
  FOUR_FORCES,
  faceStressPattern,
} from "./sigma.js";

export {
  A0,
  LOG10_L_P,
  LOG10_A0,
  LOG10_UNIVERSE,
  LOG10_CLUSTER,
  LOG10_GALAXY,
  LOG10_SOLAR,
  LOG10_EARTH_MOON,
  DECADE_STOPS,
  SCALE_LODS,
  SCALE_ANCHORS,
  holdStopIndices,
  log10ViewAlongDive,
  diveUFromLog10,
  lodWeights,
  lodOpacityFromApparent,
  dominantLod,
  apparentScale,
  formatMeters,
  decadeLabel,
} from "./scaleLadder.js";
export {
  F1_BOUND_DC_OVER_C,
  residualAnisotropy,
  gwDispersionDvOverC,
  DIFFERENTIAL_PREDICTIONS,
  DISPERSION_3D,
  tensionLengthNoiseASD,
  F3_PREDICTIONS,
  bmvEntanglingPhase,
  F5_PREDICTIONS,
  F6_PREDICTIONS,
} from "./predictions.js";
export {
  latticeScaleFactor,
  flrwMatterScale,
  latticeRedshift,
  cosmosContrast,
} from "./cosmos.js";
export {
  createCollision1d,
  stepCollision,
  splitCentroids,
  assertCollisionRigid,
  collisionL2,
} from "./collide.js";
