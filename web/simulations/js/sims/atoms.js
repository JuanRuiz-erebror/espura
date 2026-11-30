import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "atoms",
  name: "Átomo",
  desc: "Ondas p/n/e sobre la malla global.",
  title: "Átomo = ondas en la red",
  category: "materia",
  pill: "orbitales",
  tags: ["Eq. 10–11", "malla fija", "GPU"],
};

export function mount(engine, ui, world) {
  const state = { n: 2, l: 1, Z: 1, nuclear: 1.0 };

  const ORBITALS = [
    ["1s", 1, 0],
    ["2s", 2, 0],
    ["2p", 2, 1],
    ["3s", 3, 0],
    ["3p", 3, 1],
    ["3d", 3, 2],
  ];

  function apply() {
    world.setField({
      mode: FieldMode.ATOM,
      n: state.n,
      l: state.l,
      Z: state.Z,
      nuclear: state.nuclear,
      opacity: 0.45,
    });
  }

  ui.clear();
  ui.chips(
    "Estado de energía",
    ORBITALS.map(([label]) => [label, label]),
    "2p",
    (id) => {
      const found = ORBITALS.find(([l]) => l === id);
      if (found) {
        state.n = found[1];
        state.l = found[2];
        apply();
      }
    }
  );
  ui.range("Z", "Z", 1, 4, 1, state.Z, (v) => {
    state.Z = v;
    apply();
  });
  ui.range("Amplitud nuclear", "nuclear", 0.2, 1.5, 0.05, state.nuclear, (v) => {
    state.nuclear = v;
    apply();
  });

  ui.formulas([
    {
      tex: "\\dot x_v=0",
      ref: "Misma malla Planck global",
      live: () => `N=${world.count.toLocaleString("es-ES")}`,
    },
    {
      tex: "p:+\\mathcal{T}\\; n:-\\mathcal{T}",
      ref: "Polaridad opuesta",
      live: () => `A_nuc=${state.nuclear.toFixed(2)}`,
    },
    {
      tex: "\\Psi_{n\\ell m}",
      ref: "Eq. 11 · GPU",
      live: () => {
        const E = -(state.Z ** 2) / (state.n ** 2);
        return `n=${state.n} · ℓ=${state.l} · E∝${E.toFixed(3)}`;
      },
    },
  ]);
  ui.readout("Orbitales como campo sobre la red fija (no bolitas).");

  apply();
  engine.setFrame((t, tau) => {
    ui.hud(
      meta.title,
      `τ=${tau} · ${state.n}${["s", "p", "d", "f"][state.l] || ""} · N=${world.count.toLocaleString("es-ES")}`
    );
  });
  return () => {};
}
