import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "gravity",
  name: "Gravedad",
  desc: "Subpresión sobre malla global.",
  title: "Subpresión espacial",
  category: "gravedad",
  pill: "P_esp",
  tags: ["Eq. 13–16", "malla fija"],
};

export function mount(engine, ui, world) {
  const state = { mass: 1.1, pol: "h+", lens: 0.8 };
  const polMap = { "h+": 0, hx: 1, mix: 2 };

  function apply() {
    world.setField({
      mode: FieldMode.GRAVITY,
      mass: state.mass,
      lens: state.lens,
      pol: polMap[state.pol],
      opacity: 0.42,
    });
  }

  ui.clear();
  ui.range("𝒯 / pozo", "mass", 0.3, 2.2, 0.05, state.mass, (v) => {
    state.mass = v;
    apply();
  });
  ui.range("Lente n(P)", "lens", 0, 1.5, 0.05, state.lens, (v) => {
    state.lens = v;
    apply();
  });
  ui.chips(
    "Polarización",
    [
      ["h+", "h₊"],
      ["hx", "hₓ"],
      ["mix", "Mixto"],
    ],
    state.pol,
    (v) => {
      state.pol = v;
      apply();
    }
  );

  ui.formulas([
    {
      tex: "P_{\\mathrm{esp}}=P_0(1-2G\\mathcal{T}/rc^{2})",
      ref: "Eq. 13",
      live: () => `𝒯=${state.mass.toFixed(2)} · N=${world.count.toLocaleString("es-ES")}`,
    },
    {
      tex: "\\mathbf{g}=-\\nabla P/\\rho_0",
      ref: "Eq. 14 · ẋ_v=0",
      live: () => state.pol,
    },
  ]);
  ui.readout("Gradiente de presión en la red global fija.");

  apply();
  engine.setFrame((t, tau) => {
    ui.hud(meta.title, `τ=${tau} · N=${world.count.toLocaleString("es-ES")}`);
  });
  return () => {};
}
