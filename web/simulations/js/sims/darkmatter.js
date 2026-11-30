import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "darkmatter",
  name: "Materia oscura",
  desc: "Halo estéril en malla global.",
  title: "Materia oscura",
  category: "cosmo",
  pill: "estéril",
  tags: ["sin EM", "malla fija"],
};

export function mount(engine, ui, world) {
  const state = { sterile: 1.0, halo: 1.2, baryon: 0.35 };

  function apply() {
    world.setField({
      mode: FieldMode.DARKMATTER,
      mass: state.sterile,
      rs: state.halo,
      lens: state.baryon,
      opacity: 0.4,
    });
  }

  ui.clear();
  ui.range("Halo 𝒯_δ", "sterile", 0.2, 1.8, 0.05, state.sterile, (v) => {
    state.sterile = v;
    apply();
  });
  ui.range("Radio halo", "halo", 0.6, 1.8, 0.05, state.halo, (v) => {
    state.halo = v;
    apply();
  });
  ui.range("Bariónico EM", "baryon", 0, 1.2, 0.05, state.baryon, (v) => {
    state.baryon = v;
    apply();
  });

  ui.formulas([
    {
      tex: "\\partial_{\\mathrm{dipolo}}\\sigma_\\delta=0",
      ref: "Estéril",
      live: () => `𝒯_δ=${state.sterile.toFixed(2)} · N=${world.count.toLocaleString("es-ES")}`,
    },
    {
      tex: "\\mathbf{g}=-\\nabla P/\\rho_0",
      ref: "Eq. 14",
      live: () => `R=${state.halo.toFixed(2)}`,
    },
  ]);
  ui.readout("Misma red; sector de σ sin canal dipolar.");

  apply();
  engine.setFrame((t, tau) => {
    ui.hud(meta.title, `τ=${tau} · N=${world.count.toLocaleString("es-ES")}`);
  });
  return () => {};
}
