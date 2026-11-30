import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "mesh",
  name: "Malla",
  desc: "Red global fija; excitación de tensión.",
  title: "Malla rígida global",
  category: "red",
  pill: "fija",
  tags: ["ẋ_v=0", "malla global"],
};

export function mount(engine, ui, world) {
  const state = { pulse: 0.55, mode: "idle" };

  function apply() {
    world.setField({
      mode: FieldMode.IDLE,
      amp: state.pulse,
      breath: state.mode === "breath" || state.mode === "wave" ? 1 : 0,
      opacity: 0.4,
    });
    // wave on mesh uses plane mode when tren
    if (state.mode === "wave") {
      world.setField({
        mode: FieldMode.WAVE_PLANE,
        amp: state.pulse,
        k: 1.4,
        omega: 2.8,
      });
    }
  }

  ui.clear();
  ui.range("Amplitud Ψ", "pulse", 0, 1, 0.01, state.pulse, (v) => {
    state.pulse = v;
    apply();
  });
  ui.chips(
    "Excitación",
    [
      ["idle", "Reposo"],
      ["wave", "Tren"],
      ["breath", "Respirar"],
    ],
    state.mode,
    (v) => {
      state.mode = v;
      apply();
    }
  );

  ui.formulas([
    {
      tex: "\\dot x_v=0\\quad\\forall v",
      ref: "Malla global persistente",
      live: () => `N=${world.count.toLocaleString("es-ES")} · modo=${state.mode}`,
    },
    {
      tex: "\\sigma=\\pm\\mathcal{T}\\text{ (GPU)}",
      ref: "Campo en shader; disfenoides inmóviles",
      live: () => `amp=${state.pulse.toFixed(2)}`,
    },
  ]);
  ui.readout(
    "Esta malla no se recrea al cambiar de sim.\nConfigura N en el panel izquierdo."
  );

  apply();

  engine.setFrame((t, tau) => {
    ui.hud(meta.title, `τ=${tau} · N=${world.count.toLocaleString("es-ES")} · fija`);
  });

  return () => {};
}
