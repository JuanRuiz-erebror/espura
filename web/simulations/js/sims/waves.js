import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "waves",
  name: "Ondas EM",
  desc: "Tren ± sobre la malla global.",
  title: "Trenes hertzianos",
  category: "red",
  pill: "espín 1",
  tags: ["luz", "malla fija", "GPU"],
};

export function mount(engine, ui, world) {
  const state = { speed: 1, wavelength: 4, amp: 0.85, dim: "plane" };

  function apply() {
    world.setField({
      mode: state.dim === "radial" ? FieldMode.WAVE_RADIAL : FieldMode.WAVE_PLANE,
      amp: state.amp,
      k: (Math.PI * 2) / state.wavelength,
      omega: state.speed * 3.0,
      opacity: 0.42,
    });
  }

  ui.clear();
  ui.range("Velocidad c", "speed", 0.2, 2.5, 0.05, state.speed, (v) => {
    state.speed = v;
    apply();
  });
  ui.range("Longitud λ", "wavelength", 1.5, 10, 0.25, state.wavelength, (v) => {
    state.wavelength = v;
    apply();
  });
  ui.range("Amplitud", "amp", 0.1, 1.2, 0.05, state.amp, (v) => {
    state.amp = v;
    apply();
  });
  ui.chips(
    "Frente",
    [
      ["plane", "Plano"],
      ["radial", "Radial"],
    ],
    state.dim,
    (v) => {
      state.dim = v;
      apply();
    }
  );

  ui.formulas([
    {
      tex: "c\\equiv l_P/\\Delta\\tau",
      ref: "Sobre malla global fija",
      live: () =>
        `c=${state.speed.toFixed(2)} · N=${world.count.toLocaleString("es-ES")}`,
    },
    {
      tex: "+\\mathcal{T}\\leftrightarrow -\\mathcal{T}",
      ref: "Espín 1 · GPU",
      live: () => `λ=${state.wavelength} · ${state.dim}`,
    },
  ]);
  ui.readout("La onda pinta la misma red que el resto de sims.");

  apply();
  engine.setFrame((t, tau) => {
    ui.hud(meta.title, `τ=${tau} · N=${world.count.toLocaleString("es-ES")}`);
  });
  return () => {};
}
