import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "blackhole",
  name: "Agujero negro",
  desc: "P→0 sobre malla global.",
  title: "Agujero negro",
  category: "cosmo",
  pill: "P→0",
  tags: ["Eq. 16", "malla fija"],
};

export function mount(engine, ui, world) {
  const state = { mass: 1.5, rs: 1.0 };

  function apply() {
    world.setField({
      mode: FieldMode.BLACKHOLE,
      mass: state.mass,
      rs: state.rs,
      opacity: 0.42,
    });
  }

  ui.clear();
  ui.range("𝒯 / masa", "mass", 0.4, 2.5, 0.05, state.mass, (v) => {
    state.mass = v;
    apply();
  });
  ui.range("r_s", "rs", 0.4, 2.0, 0.05, state.rs, (v) => {
    state.rs = v;
    apply();
  });

  ui.formulas([
    {
      tex: "P\\to 0\\Rightarrow c_{\\mathrm{local}}\\to 0",
      ref: "Eq. 16",
      live: () => `r_s=${state.rs.toFixed(2)} · N=${world.count.toLocaleString("es-ES")}`,
    },
    {
      tex: "\\dot x_v=0",
      ref: "Horizonte de presión",
      live: () => `𝒯=${state.mass.toFixed(2)}`,
    },
  ]);
  ui.readout("El horizonte es del campo; la red permanece.");

  apply();
  engine.setFrame((t, tau) => {
    ui.hud(meta.title, `τ=${tau} · N=${world.count.toLocaleString("es-ES")}`);
  });
  return () => {};
}
