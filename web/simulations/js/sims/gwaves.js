import { FieldMode } from "../worldMesh.js";

export const meta = {
  id: "gwaves",
  name: "Ondas gravitatorias",
  desc: "h₊/hₓ sobre malla global.",
  title: "Ondas gravitatorias",
  category: "gravedad",
  pill: "espín 2",
  tags: ["Eq. 12", "malla fija"],
};

export function mount(engine, ui, world) {
  const state = { amp: 0.75, freq: 1.1, pol: "h+" };
  const polMap = { "h+": 0, hx: 1, mix: 2 };

  function apply() {
    world.setField({
      mode: FieldMode.GWAVES,
      amp: state.amp,
      k: 1.15,
      omega: state.freq * 3.0,
      pol: polMap[state.pol],
      opacity: 0.42,
    });
  }

  ui.clear();
  ui.range("Amplitud h", "amp", 0.1, 1.4, 0.05, state.amp, (v) => {
    state.amp = v;
    apply();
  });
  ui.range("Frecuencia", "freq", 0.3, 2.5, 0.05, state.freq, (v) => {
    state.freq = v;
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
      tex: "\\sigma_{ij}\\ni(h_{+},h_{\\times})",
      ref: "Eq. 12",
      live: () => `${state.pol} · N=${world.count.toLocaleString("es-ES")}`,
    },
    {
      tex: "\\dot x_v=0",
      ref: "Anisotropía de 𝒯",
      live: () => `ω=${state.freq.toFixed(2)}`,
    },
  ]);
  ui.readout("Misma malla; solo cambia el patrón de cizalladura.");

  apply();
  engine.setFrame((t, tau) => {
    ui.hud(meta.title, `τ=${tau} · N=${world.count.toLocaleString("es-ES")}`);
  });
  return () => {};
}
