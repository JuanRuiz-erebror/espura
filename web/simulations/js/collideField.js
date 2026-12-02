import * as THREE from "three";
import { S } from "./simsCopy.js";

/**
 * Colisión / armónicos (didáctico · SpaXium → TUEP):
 * Un nudo atómico recibe un exceso de tensión; se abre y libera
 * trenes libres a distintas frecuencias («armónicos»).
 * Cada ciclo es aleatorio; se puede pausar en cualquier fase.
 */
export function createCollideField(engine) {
  const group = new THREE.Group();
  group.visible = false;
  engine.root.add(group);

  const CYCLE_BASE = 6.4;
  let paused = false;
  let simT = 0;
  let lastWall = 0;
  let t0 = 0;
  let cycleLen = CYCLE_BASE;
  let spawned = false;
  /** Si true: el nudo es el átomo de la vista; no dibujamos nudo propio. */
  let hostAtom = false;
  let hostRadius = 1.5;
  /** @type {(d: number) => void} */
  let onDisruption = () => {};

  /**
   * Estado interno con textos como pares [es, en]; getStatus() los resuelve
   * al idioma actual (así el cambio ES/EN se refleja aunque esté en pausa).
   * @type {{ id: string, title: [string, string], detail: [string, string], active: boolean }}
   */
  let statusSpec = {
    id: "idle",
    title: ["Nudo estable", "Stable knot"],
    detail: [
      "Átomo = tramos enrollados · sin exceso de tensión",
      "Atom = coiled segments · no excess tension",
    ],
    active: false,
  };

  /** Parámetros aleatorios de la colisión actual */
  let ev = {
    beamYaw: 0,
    beamPitch: 0,
    beamSpread: 1,
    impactBoost: 1,
    nTrains: 10,
    harmPick: /** @type {number[]} */ ([]),
    dirJitter: 0.2,
    openMax: 1,
    trainSpeedMul: 1,
    flashHue: 0,
  };

  function rnd(a = 0, b = 1) {
    return a + Math.random() * (b - a);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function rollEvent() {
    const nHarm = 3 + ((Math.random() * 4) | 0); // 3–6 armónicos distintos
    const order = shuffle([0, 1, 2, 3, 4, 5]);
    ev = {
      beamYaw: rnd(-0.85, 0.85),
      beamPitch: rnd(-0.45, 0.45),
      beamSpread: rnd(0.75, 1.35),
      impactBoost: rnd(0.75, 1.45),
      nTrains: 7 + ((Math.random() * 8) | 0), // 7–14
      harmPick: order.slice(0, nHarm),
      dirJitter: rnd(0.15, 0.55),
      openMax: rnd(0.85, 1.0),
      trainSpeedMul: rnd(0.75, 1.4),
      flashHue: rnd(0, 1),
    };
    cycleLen = CYCLE_BASE * rnd(0.82, 1.28);
  }

  // Halo / flash de impacto
  const flashMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uFlash: { value: 0 },
      uPhase: { value: 0 },
      uHue: { value: 0 },
    },
    vertexShader: /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    fragmentShader: /* glsl */ `
uniform float uFlash;
uniform float uPhase;
uniform float uHue;
varying vec3 vPos;
void main() {
  float r = length(vPos);
  float well = exp(-r * r * 2.2) * 0.22 * (1.0 - 0.55 * uPhase);
  float flash = uFlash * exp(-r * r * 1.1) * 0.85;
  float a = clamp(well + flash, 0.0, 0.95) * smoothstep(3.2, 0.4, r);
  if (a < 0.012) discard;
  vec3 cool = vec3(0.2, 0.72, 0.92);
  vec3 warm = vec3(1.0, 0.82, 0.45);
  vec3 hot = vec3(1.0, 0.45, 0.7);
  vec3 tint = mix(warm, hot, uHue);
  vec3 col = mix(cool, tint, clamp(uFlash * 1.4, 0.0, 1.0));
  gl_FragColor = vec4(col, a);
}
`,
  });
  const halo = new THREE.Mesh(new THREE.SphereGeometry(2.8, 40, 28), flashMat);
  group.add(halo);

  function trefoil(scale, open = 0) {
    const pts = [];
    const N = 280;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 2;
      const s = scale * (1 + open * 0.55);
      const flare = 1 + open * 0.85 * Math.sin(t * 2.5);
      pts.push(
        new THREE.Vector3(
          s * (Math.sin(t) + 2 * Math.sin(2 * t)) * flare,
          s * (Math.cos(t) - 2 * Math.cos(2 * t)) * flare,
          s * (-Math.sin(3 * t)) * (1 - open * 0.35)
        )
      );
    }
    return new THREE.CatmullRomCurve3(pts, true);
  }

  let knotMesh = null;
  let lastOpen = -1;
  function setKnot(open) {
    const o = Math.min(1, Math.max(0, open));
    onDisruption(o);
    if (hostAtom) {
      // El átomo visible es el blanco: no dibujar nudo aparte
      if (knotMesh) {
        group.remove(knotMesh);
        knotMesh.geometry.dispose();
        knotMesh.material.dispose();
        knotMesh = null;
      }
      lastOpen = o;
      return;
    }
    if (Math.abs(o - lastOpen) < 0.04 && knotMesh) {
      knotMesh.material.opacity = 0.96 * (1 - o * 0.75);
      return;
    }
    lastOpen = o;
    if (knotMesh) {
      group.remove(knotMesh);
      knotMesh.geometry.dispose();
      knotMesh.material.dispose();
      knotMesh = null;
    }
    if (o > 0.92) return;
    const curve = trefoil(0.1, o);
    const geo = new THREE.TubeGeometry(curve, 240, 0.03 * (1 - o * 0.4), 8, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffb060,
      transparent: true,
      opacity: 0.96 * (1 - o * 0.75),
    });
    knotMesh = new THREE.Mesh(geo, mat);
    group.add(knotMesh);
  }
  setKnot(0);

  function layoutForHost() {
    const s = hostAtom ? Math.max(1.1, hostRadius * 1.15) : 1;
    halo.scale.setScalar(s);
    const beamLen = hostAtom ? Math.max(2.8, hostRadius * 2.2) : 2.4;
    beamL.scale.set(beamLen, 1, 1);
    beamR.scale.set(beamLen, 1, 1);
  }

  const beamGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 10, 1, true);
  beamGeo.rotateZ(Math.PI / 2);
  const beamMatL = new THREE.MeshBasicMaterial({
    color: 0x9ad7ff,
    transparent: true,
    opacity: 0,
  });
  const beamMatR = new THREE.MeshBasicMaterial({
    color: 0xff6aa8,
    transparent: true,
    opacity: 0,
  });
  const beamL = new THREE.Mesh(beamGeo, beamMatL);
  const beamR = new THREE.Mesh(beamGeo, beamMatR);
  beamL.scale.set(2.4, 1, 1);
  beamR.scale.set(2.4, 1, 1);
  const beamRig = new THREE.Group();
  beamRig.add(beamL, beamR);
  group.add(beamRig);

  const HARMONICS = [
    { k: 1.0, speed: 1.15, color: 0xffe0a0, amp: 0.11, phase: 0.0, harm: "f₁", name: ["Armónico 1 · tren base", "Harmonic 1 · base train"], me: ["lectura ME: γ (blando)", "SM reading: γ (soft)"] },
    { k: 1.7, speed: 1.35, color: 0xc46ad0, amp: 0.09, phase: 0.8, harm: "f₂", name: ["Armónico 2 · mesón ligero", "Harmonic 2 · light meson"], me: ["lectura ME: π± / π⁰", "SM reading: π± / π⁰"] },
    { k: 2.4, speed: 1.55, color: 0x7ec8e0, amp: 0.08, phase: 1.6, harm: "f₃", name: ["Armónico 3 · leptón corto", "Harmonic 3 · short lepton"], me: ["lectura ME: μ± / e±", "SM reading: μ± / e±"] },
    { k: 3.2, speed: 1.75, color: 0xe85a9a, amp: 0.07, phase: 2.3, harm: "f₄", name: ["Armónico 4 · kaón / extraño", "Harmonic 4 · kaon / strange"], me: ["lectura ME: K± / K⁰", "SM reading: K± / K⁰"] },
    { k: 4.1, speed: 1.95, color: 0xa8f0c8, amp: 0.06, phase: 3.1, harm: "f₅", name: ["Armónico 5 · barión ligero", "Harmonic 5 · light baryon"], me: ["lectura ME: p / n / Δ", "SM reading: p / n / Δ"] },
    { k: 0.7, speed: 0.95, color: 0xffb060, amp: 0.1, phase: 4.0, harm: "f₀", name: ["Armónico 0 · residuo térmico", "Harmonic 0 · thermal residue"], me: ["calor / radiación amortiguada", "heat / damped radiation"] },
  ];

  function productRows(active) {
    const picked = new Set(ev.harmPick);
    return HARMONICS.map((h, i) => ({
      harm: h.harm,
      name: S(h.name[0], h.name[1]),
      me: S(h.me[0], h.me[1]),
      color: `#${h.color.toString(16).padStart(6, "0")}`,
      active: !!active && picked.has(i),
    }));
  }

  /** title/detail: [es, en] */
  function setStatus(id, title, detail, productsActive) {
    statusSpec = { id, title, detail, active: !!productsActive };
  }

  /** @type {{ mesh: THREE.Mesh, dir: THREE.Vector3, meta: typeof HARMONICS[0], speed: number, amp: number, phase: number }[]} */
  const trains = [];

  function clearTrains() {
    for (const tr of trains) {
      group.remove(tr.mesh);
      tr.mesh.geometry.dispose();
      tr.mesh.material.dispose();
    }
    trains.length = 0;
  }

  function makeTrainCurve(dir, r0, r1, amp, k, phase, segs = 48) {
    const d = dir.clone().normalize();
    const ref = Math.abs(d.y) < 0.85 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const e1 = new THREE.Vector3().crossVectors(d, ref).normalize();
    const e2 = new THREE.Vector3().crossVectors(d, e1).normalize();
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const r = r0 + (r1 - r0) * u;
      const w = amp * Math.sin(k * r * 3.2 + phase) * (1 - u * 0.35);
      pts.push(
        d
          .clone()
          .multiplyScalar(r)
          .add(e1.clone().multiplyScalar(w))
          .add(e2.clone().multiplyScalar(w * 0.35))
      );
    }
    return new THREE.CatmullRomCurve3(pts, false);
  }

  function spawnHarmonics() {
    clearTrains();
    const pool = ev.harmPick.length ? ev.harmPick : [0, 1, 2];
    for (let i = 0; i < ev.nTrains; i++) {
      const a = (i / ev.nTrains) * Math.PI * 2 + rnd(0, Math.PI * 2);
      const elev = rnd(-1, 1) * ev.dirJitter + rnd(-0.25, 0.25);
      const dir = new THREE.Vector3(
        Math.cos(a) * Math.cos(elev),
        Math.sin(elev),
        Math.sin(a) * Math.cos(elev)
      ).normalize();
      const meta = HARMONICS[pool[i % pool.length]];
      const amp = meta.amp * rnd(0.7, 1.35);
      const phase = meta.phase + rnd(0, Math.PI * 2);
      const speed = meta.speed * ev.trainSpeedMul * rnd(0.8, 1.25);
      const rOut = hostAtom ? hostRadius * 0.35 : 0.55;
      const curve = makeTrainCurve(
        dir,
        hostAtom ? hostRadius * 0.12 : 0.25,
        rOut,
        amp * (hostAtom ? hostRadius * 0.7 : 1),
        meta.k * rnd(0.85, 1.2),
        phase
      );
      const geo = new THREE.TubeGeometry(curve, 40, 0.018, 6, false);
      const mat = new THREE.MeshBasicMaterial({
        color: meta.color,
        transparent: true,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);
      trains.push({ mesh, dir, meta, speed, amp, phase });
    }
  }

  function updateTrains(age) {
    const R0 = hostAtom ? hostRadius * 0.1 : 0.2;
    const Rspan = hostAtom ? hostRadius * 2.8 : 3.6;
    for (const tr of trains) {
      const life = Math.min(1, age / (2.35 / ev.trainSpeedMul));
      const r0 = R0 + life * (hostAtom ? hostRadius * 0.12 : 0.15);
      const r1 = (hostAtom ? hostRadius * 0.4 : 0.55) + life * Rspan * tr.speed;
      const fade = life < 0.15 ? life / 0.15 : Math.max(0, 1 - (life - 0.55) / 0.45);
      const curve = makeTrainCurve(
        tr.dir,
        r0,
        r1,
        tr.amp * (1 - life * 0.4),
        tr.meta.k,
        tr.phase + age * tr.speed * 2.2
      );
      tr.mesh.geometry.dispose();
      tr.mesh.geometry = new THREE.TubeGeometry(curve, 48, 0.016 + 0.004 * (1 - life), 6, false);
      tr.mesh.material.opacity = 0.95 * fade;
    }
  }

  function phaseOf() {
    return ((simT - t0) % cycleLen) / cycleLen;
  }

  function resetCycle() {
    rollEvent();
    t0 = simT;
    clearTrains();
    lastOpen = -1;
    setKnot(0);
    beamMatL.opacity = 0;
    beamMatR.opacity = 0;
    flashMat.uniforms.uFlash.value = 0;
    flashMat.uniforms.uPhase.value = 0;
    flashMat.uniforms.uHue.value = ev.flashHue;
    beamRig.rotation.set(ev.beamPitch, ev.beamYaw, 0);
    layoutForHost();
    spawned = false;
    setStatus(
      "idle",
      ["1 · Nudo estable", "1 · Stable knot"],
      hostAtom
        ? [
            "El átomo de la vista recibe el impacto. Aún sin exceso de tensión.",
            "The atom in view takes the impact. No excess tension yet.",
          ]
        : [
            "Átomo = tramos enrollados. Aún no hay exceso de tensión.",
            "Atom = coiled segments. No excess tension yet.",
          ],
      false
    );
  }

  function syncPauseBtn() {
    const btn = document.getElementById("atom-pause-btn");
    if (btn) {
      btn.textContent = paused ? S("Reanudar", "Resume") : S("Pausa", "Pause");
      btn.classList.toggle("active", paused);
      btn.setAttribute("aria-pressed", paused ? "true" : "false");
    }
  }

  return {
    show(cfg = {}) {
      hostAtom = !!cfg.hostAtom;
      hostRadius = cfg.radius ?? 1.5;
      onDisruption = typeof cfg.onDisruption === "function" ? cfg.onDisruption : () => {};
      group.visible = true;
      simT = 0;
      lastWall = 0;
      layoutForHost();
      resetCycle();
    },
    hide() {
      group.visible = false;
      clearTrains();
      onDisruption(0);
      hostAtom = false;
    },
    reset() {
      lastWall = 0;
      resetCycle();
    },
    togglePause() {
      paused = !paused;
      lastWall = 0;
      syncPauseBtn();
      return paused;
    },
    setPaused(v) {
      paused = !!v;
      lastWall = 0;
      syncPauseBtn();
    },
    isPaused() {
      return paused;
    },
    getStatus() {
      return {
        id: statusSpec.id,
        title: S(statusSpec.title[0], statusSpec.title[1]),
        detail: S(statusSpec.detail[0], statusSpec.detail[1]),
        products: productRows(statusSpec.active),
      };
    },
    tick(t) {
      if (!group.visible) return;
      if (!lastWall) lastWall = t;
      const dt = Math.min(0.05, Math.max(0, t - lastWall));
      lastWall = t;
      if (paused) return; // congela la escena por completo
      simT += dt;

      const p = phaseOf();
      flashMat.uniforms.uTime.value = simT;
      flashMat.uniforms.uHue.value = ev.flashHue;

      const beamReach = hostAtom ? hostRadius * 2.6 : 4.2;
      const beamGap = hostAtom ? hostRadius * 0.85 : 1.2;

      if (p < 0.12) {
        setKnot(0);
        spawned = false;
        beamMatL.opacity = 0;
        beamMatR.opacity = 0;
        flashMat.uniforms.uFlash.value = 0;
        flashMat.uniforms.uPhase.value = 0;
        if (knotMesh) knotMesh.rotation.y = simT * 0.2;
        setStatus(
          "idle",
          ["1 · Nudo estable", "1 · Stable knot"],
          hostAtom
            ? ["Átomo en vista · listo para el choque.", "Atom in view · ready for the collision."]
            : [
                "Átomo = tramos enrollados. Aún no hay exceso de tensión.",
                "Atom = coiled segments. No excess tension yet.",
              ],
          false
        );
      } else if (p < 0.32) {
        const u = (p - 0.12) / 0.2;
        setKnot(0);
        const x = beamReach * (1 - u) * ev.beamSpread;
        beamL.position.set(-x - beamGap, 0, 0);
        beamR.position.set(x + beamGap, 0, 0);
        beamMatL.opacity = 0.15 + 0.75 * u;
        beamMatR.opacity = 0.15 + 0.75 * u;
        flashMat.uniforms.uFlash.value = u * 0.25 * ev.impactBoost;
        flashMat.uniforms.uPhase.value = 0;
        if (knotMesh) {
          knotMesh.rotation.y = simT * 0.35;
          knotMesh.scale.setScalar(1 + 0.08 * u * ev.impactBoost);
        }
        setStatus(
          "beams",
          ["2 · Haces entrantes", "2 · Incoming beams"],
          hostAtom
            ? ["Los haces se dirigen al átomo de la vista.", "The beams head toward the atom in view."]
            : [
                "Dos trenes de tensión se acercan al nudo (ángulo y fuerza aleatorios).",
                "Two tension trains approach the knot (random angle and strength).",
              ],
          false
        );
      } else if (p < 0.42) {
        const u = (p - 0.32) / 0.1;
        // Desintegración rápida del átomo
        setKnot(Math.min(1, u * 1.35 * ev.openMax));
        beamMatL.opacity = Math.max(0, 0.9 * (1 - u * 1.4));
        beamMatR.opacity = Math.max(0, 0.9 * (1 - u * 1.4));
        const hit = hostAtom ? hostRadius * 0.25 : 0.4;
        beamL.position.set(-hit, 0, 0);
        beamR.position.set(hit, 0, 0);
        flashMat.uniforms.uFlash.value = Math.sin(u * Math.PI) * 1.15 * ev.impactBoost;
        flashMat.uniforms.uPhase.value = u * 0.4;
        if (!spawned && u > 0.35) {
          spawnHarmonics();
          spawned = true;
        }
        setStatus(
          "impact",
          ["3 · Impacto · desintegración", "3 · Impact · disintegration"],
          hostAtom
            ? [
                "El átomo se desintegra: el nudo se abre y libera armónicos.",
                "The atom disintegrates: the knot opens and releases harmonics.",
              ]
            : [
                "Exceso de tensión: el enrollado se rompe y libera modos.",
                "Excess tension: the coil breaks and releases modes.",
              ],
          true
        );
      } else if (p < 0.86) {
        const u = (p - 0.42) / 0.44;
        setKnot(1); // átomo desintegrado
        beamMatL.opacity = 0;
        beamMatR.opacity = 0;
        flashMat.uniforms.uFlash.value = Math.max(0, 0.35 * (1 - u * 1.5) * ev.impactBoost);
        flashMat.uniforms.uPhase.value = 0.4 + u * 0.55;
        if (!spawned) {
          spawnHarmonics();
          spawned = true;
        }
        updateTrains((p - 0.42) * cycleLen);
        setStatus(
          "harmonics",
          ["4 · Armónicos libres", "4 · Free harmonics"],
          [
            `Átomo desintegrado · ${ev.nTrains} trenes · ${ev.harmPick.length} frecuencias.`,
            `Atom disintegrated · ${ev.nTrains} trains · ${ev.harmPick.length} frequencies.`,
          ],
          true
        );
      } else {
        const u = (p - 0.86) / 0.14;
        // Sigue desintegrado hasta el reset (próximo átomo)
        setKnot(1);
        flashMat.uniforms.uFlash.value = 0;
        flashMat.uniforms.uPhase.value = 1 - u;
        updateTrains((0.86 - 0.42) * cycleLen + u * 0.8);
        for (const tr of trains) {
          tr.mesh.material.opacity *= 1 - u;
        }
        setStatus(
          "damp",
          ["5 · Amortiguación", "5 · Damping"],
          [
            "Restos se amortiguan. Se forma de nuevo el átomo para el siguiente choque.",
            "Remnants damp out. The atom re-forms for the next collision.",
          ],
          true
        );
        if (u > 0.92 && !paused) {
          resetCycle();
        }
      }
    },
    dispose() {
      engine.root.remove(group);
      halo.geometry.dispose();
      flashMat.dispose();
      clearTrains();
      if (knotMesh) {
        knotMesh.geometry.dispose();
        knotMesh.material.dispose();
      }
      beamGeo.dispose();
      beamMatL.dispose();
      beamMatR.dispose();
    },
  };
}
