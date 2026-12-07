import * as THREE from "three";
import {
  createMaxwell1d,
  injectMaxwellTrain,
  stepMaxwell1d,
  maxwellEnergy1d,
  createShearField,
  injectShearPlus,
  stepShear,
  shearEnergy,
  MAXWELL_LATTICE_STATUS,
  SHEAR_STATUS,
} from "./kernelBridge.js?v=ladder-focus1";

/**
 * Puente · sector vectorial EM (1D) + cizalladura h₊.
 * Kernel leapfrog · sello PARCIAL (cadena cúbica, no panal Kuhn).
 * Hipótesis formalizada — no validación empírica.
 */
export function createMaxwellField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const N = 48;
  const spacing = 0.11;
  const bars = [];
  const geo = new THREE.BoxGeometry(0.08, 1, 0.08);
  for (let i = 0; i < N; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe8a45a,
      transparent: true,
      opacity: 0.92,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set((i - (N - 1) / 2) * spacing, 0, 0);
    group.add(mesh);
    bars.push({ mesh, mat });
  }

  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(N * spacing + 0.2, 0.02, 0.04),
    new THREE.MeshBasicMaterial({ color: 0x3a4a58, transparent: true, opacity: 0.55 })
  );
  rail.position.y = -0.55;
  group.add(rail);

  let m = createMaxwell1d(N, { kappaE: 0.14, kappaB: 0.14 });
  injectMaxwellTrain(m, { k: 0.45, amp: 1, width: 4.5, x0: 12, direction: 1 });
  let shear = createShearField(N, { kappa: 0.18 });
  injectShearPlus(shear, { k: 0.35, amp: 0.35 });
  let mode = "em"; // "em" | "shear"
  let lastTau = -1;

  function paintEm() {
    let peak = 1e-9;
    for (let i = 0; i < N; i++) {
      peak = Math.max(peak, Math.abs(m.E[i]), Math.abs(m.F[i]));
    }
    for (let i = 0; i < N; i++) {
      const e = m.E[i] / peak;
      const f = m.F[i] / peak;
      const h = 0.12 + 0.9 * Math.abs(e);
      bars[i].mesh.scale.y = h;
      bars[i].mesh.position.y = h * 0.5 - 0.45;
      // ámbar = E, cian = F (mezcla)
      const t = 0.5 + 0.5 * e;
      const u = 0.5 + 0.5 * f;
      bars[i].mat.color.setRGB(0.55 + 0.4 * t, 0.45 + 0.2 * u, 0.25 + 0.55 * u);
      bars[i].mat.opacity = 0.55 + 0.4 * Math.abs(e);
    }
  }

  function paintShear() {
    let peak = 1e-9;
    for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(shear.hPlus[i]));
    for (let i = 0; i < N; i++) {
      const h0 = shear.hPlus[i] / peak;
      const h = 0.12 + 0.9 * Math.abs(h0);
      bars[i].mesh.scale.y = h;
      bars[i].mesh.position.y = h * 0.5 - 0.45;
      bars[i].mat.color.setRGB(0.75 + 0.2 * h0, 0.35, 0.55 - 0.2 * h0);
      bars[i].mat.opacity = 0.55 + 0.4 * Math.abs(h0);
    }
  }

  function reset() {
    m = createMaxwell1d(N, { kappaE: 0.14, kappaB: 0.14 });
    injectMaxwellTrain(m, { k: 0.45, amp: 1, width: 4.5, x0: 12, direction: 1 });
    shear = createShearField(N, { kappa: 0.18 });
    injectShearPlus(shear, { k: 0.35, amp: 0.35 });
    lastTau = -1;
    if (mode === "em") paintEm();
    else paintShear();
  }

  return {
    show() {
      group.visible = true;
      reset();
    },
    hide() {
      group.visible = false;
    },
    reset,
    setMode(next) {
      mode = next === "shear" ? "shear" : "em";
      reset();
    },
    getMode() {
      return mode;
    },
    tick() {
      if (!group.visible) return;
      if (mode === "em") {
        stepMaxwell1d(m);
        paintEm();
      } else {
        stepShear(shear);
        paintShear();
      }
    },
    getLive() {
      if (mode === "em") {
        return {
          mode: "em",
          tau: m.tau,
          energy: maxwellEnergy1d(m),
          cEff: m.cEff,
          status: MAXWELL_LATTICE_STATUS.version,
          seal: "PARCIAL",
        };
      }
      return {
        mode: "shear",
        tau: shear.tau,
        energy: shearEnergy(shear),
        status: SHEAR_STATUS.version,
        seal: "PARCIAL",
      };
    },
  };
}
