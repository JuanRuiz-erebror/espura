/**
 * Animaciones didácticas F1–F6 (SVG embebido + loop RAF opcional).
 * Hipótesis / contraste — no validación empírica.
 */

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** @param {"es"|"en"} lang */
export function animSvg(id, lang = "es") {
  const en = lang === "en";
  switch (id) {
    case "F1":
      return svgF1(en);
    case "F2":
      return svgF2(en);
    case "F3":
      return svgF3(en);
    case "F4":
      return svgF4(en);
    case "F5":
      return svgF5(en);
    case "F6":
      return svgF6(en);
    default:
      return "";
  }
}

function wrap(title, body, h = 200) {
  return `<svg class="falsify-anim" viewBox="0 0 360 ${h}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
  <rect width="360" height="${h}" rx="12" fill="#0c141c"/>
  <text x="180" y="22" text-anchor="middle" fill="#e8eef4" font-family="system-ui,sans-serif" font-size="12.5" font-weight="600">${esc(title)}</text>
  ${body}
</svg>`;
}

function svgF1(en) {
  const title = en ? "F1 · beams vs lattice axes" : "F1 · haces vs ejes de la red";
  return wrap(
    title,
    `
  <g opacity="0.9">
    <g stroke="#2a3a48" stroke-width="1">
      <line x1="40" y1="50" x2="40" y2="170"/><line x1="70" y1="50" x2="70" y2="170"/>
      <line x1="100" y1="50" x2="100" y2="170"/><line x1="130" y1="50" x2="130" y2="170"/>
      <line x1="160" y1="50" x2="160" y2="170"/><line x1="190" y1="50" x2="190" y2="170"/>
      <line x1="220" y1="50" x2="220" y2="170"/>
      <line x1="30" y1="70" x2="230" y2="70"/><line x1="30" y1="100" x2="230" y2="100"/>
      <line x1="30" y1="130" x2="230" y2="130"/><line x1="30" y1="160" x2="230" y2="160"/>
    </g>
    <g transform-origin="130 110">
      <animateTransform attributeName="transform" type="rotate" from="0 130 110" to="360 130 110" dur="14s" repeatCount="indefinite"/>
      <line x1="50" y1="110" x2="210" y2="110" stroke="#8aa4b5" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="50" cy="110" r="4" fill="#8aa4b5"/>
      <circle cx="210" cy="110" r="4" fill="#7eb6c9"/>
    </g>
    <line x1="50" y1="50" x2="210" y2="170" stroke="#e85a9a" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.85">
      <animate attributeName="stroke-dashoffset" from="0" to="36" dur="1.2s" repeatCount="indefinite"/>
    </line>
  </g>
  <text x="280" y="95" fill="#8aa4b5" font-size="11" font-family="system-ui,sans-serif">c(n̂₁)</text>
  <text x="280" y="130" fill="#e85a9a" font-size="11" font-family="system-ui,sans-serif">c(n̂₂)</text>
  <text x="180" y="188" text-anchor="middle" fill="#8aa0b4" font-size="10.5" font-family="system-ui,sans-serif">${en ? "Δc/c → 0 at low E?" : "¿Δc/c → 0 a baja E?"}</text>
`
  );
}

function svgF2(en) {
  const title = en ? "F2 · soft vs hard photon race" : "F2 · carrera fotón blando vs duro";
  return wrap(
    title,
    `
  <circle cx="48" cy="100" r="16" fill="none" stroke="#7eb6c9" stroke-width="1.5"/>
  <text x="48" y="104" text-anchor="middle" fill="#7eb6c9" font-size="10" font-family="system-ui,sans-serif">GRB</text>
  <line x1="70" y1="100" x2="300" y2="100" stroke="#2a3a48" stroke-width="1"/>
  <circle r="5" fill="#8aa4b5">
    <animateMotion dur="3.2s" repeatCount="indefinite" path="M70,88 L300,88"/>
  </circle>
  <text x="310" y="92" fill="#8aa4b5" font-size="10" font-family="system-ui,sans-serif">E↓</text>
  <circle r="5" fill="#e85a9a">
    <animateMotion dur="3.35s" repeatCount="indefinite" path="M70,112 L300,112"/>
  </circle>
  <text x="310" y="116" fill="#e85a9a" font-size="10" font-family="system-ui,sans-serif">E↑</text>
  <text x="180" y="155" text-anchor="middle" fill="#8aa0b4" font-size="11" font-family="system-ui,sans-serif">Δt ${en ? "(Fermi ceiling)" : "(techo Fermi)"}</text>
  <text x="180" y="175" text-anchor="middle" fill="#8aa0b4" font-size="10" font-family="system-ui,sans-serif">${en ? "Eq. 7 → quadratic, tiny at GeV" : "Eq. 7 → cuadrático, minúsculo a GeV"}</text>
`
  );
}

function svgF3(en) {
  const title = en ? "F3 · interferometer · missing S(f)" : "F3 · interferómetro · falta S(f)";
  return wrap(
    title,
    `
  <path d="M80 140 L180 60 L280 140" fill="none" stroke="#7eb6c9" stroke-width="2"/>
  <circle cx="180" cy="60" r="6" fill="#8aa4b5"/>
  <rect x="70" y="138" width="20" height="14" rx="2" fill="#2a3a48" stroke="#8aa0b4"/>
  <rect x="270" y="138" width="20" height="14" rx="2" fill="#2a3a48" stroke="#8aa0b4"/>
  <path d="M100 100 Q140 85 180 100 T260 100" fill="none" stroke="#e85a9a" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.7">
    <animate attributeName="d" dur="2s" repeatCount="indefinite"
      values="M100 100 Q140 85 180 100 T260 100;M100 100 Q140 115 180 100 T260 100;M100 100 Q140 85 180 100 T260 100"/>
  </path>
  <text x="180" y="175" text-anchor="middle" fill="#8aa0b4" font-size="11" font-family="system-ui,sans-serif">${en ? "No TUEP noise spectrum yet" : "Aún sin espectro de ruido TUEP"}</text>
`
  );
}

function svgF4(en) {
  const title = en ? "F4 · h₊ / hₓ vs scalar breath" : "F4 · h₊ / hₓ vs respiración escalar";
  return wrap(
    title,
    `
  <ellipse cx="110" cy="110" rx="48" ry="22" fill="none" stroke="#8aa4b5" stroke-width="2">
    <animate attributeName="rx" values="48;28;48" dur="2.4s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="22;38;22" dur="2.4s" repeatCount="indefinite"/>
  </ellipse>
  <text x="110" y="170" text-anchor="middle" fill="#8aa4b5" font-size="11" font-family="system-ui,sans-serif">h₊</text>
  <ellipse cx="250" cy="110" rx="36" ry="36" fill="none" stroke="#7eb6c9" stroke-width="1.6" stroke-dasharray="5 4">
    <animate attributeName="rx" values="36;44;36" dur="2.4s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="36;28;36" dur="2.4s" repeatCount="indefinite"/>
  </ellipse>
  <text x="250" y="170" text-anchor="middle" fill="#7eb6c9" font-size="11" font-family="system-ui,sans-serif">${en ? "scalar P" : "escalar P"}</text>
  <text x="180" y="48" text-anchor="middle" fill="#8aa0b4" font-size="10.5" font-family="system-ui,sans-serif">${en ? "Keep scalar suppressed" : "Escalar reprimido"}</text>
`
  );
}

function svgF5(en) {
  const title = en ? "F5 · two masses · entanglement?" : "F5 · dos masas · ¿entrelazamiento?";
  return wrap(
    title,
    `
  <circle cx="100" cy="110" r="22" fill="rgba(138,164,181,0.2)" stroke="#8aa4b5" stroke-width="1.8"/>
  <circle cx="260" cy="110" r="22" fill="rgba(126,182,201,0.2)" stroke="#7eb6c9" stroke-width="1.8"/>
  <text x="100" y="114" text-anchor="middle" fill="#8aa4b5" font-size="12" font-family="system-ui,sans-serif">m₁</text>
  <text x="260" y="114" text-anchor="middle" fill="#7eb6c9" font-size="12" font-family="system-ui,sans-serif">m₂</text>
  <path d="M122 100 C160 40, 200 40, 238 100" fill="none" stroke="#e85a9a" stroke-width="1.6" stroke-dasharray="5 4">
    <animate attributeName="stroke-opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
  </path>
  <text x="180" y="70" text-anchor="middle" fill="#e85a9a" font-size="11" font-family="system-ui,sans-serif">P_esp ?</text>
  <text x="180" y="170" text-anchor="middle" fill="#8aa0b4" font-size="11" font-family="system-ui,sans-serif">${en ? "Prediction missing" : "Predicción faltante"}</text>
`
  );
}

function svgF6(en) {
  const title = en ? "F6 · preferred lattice frame" : "F6 · marco preferente de la red";
  return wrap(
    title,
    `
  <g stroke="#2a3a48" stroke-width="1">
    <line x1="50" y1="55" x2="50" y2="155"/><line x1="90" y1="55" x2="90" y2="155"/>
    <line x1="130" y1="55" x2="130" y2="155"/><line x1="170" y1="55" x2="170" y2="155"/>
    <line x1="210" y1="55" x2="210" y2="155"/><line x1="250" y1="55" x2="250" y2="155"/>
    <line x1="40" y1="70" x2="260" y2="70"/><line x1="40" y1="105" x2="260" y2="105"/>
    <line x1="40" y1="140" x2="260" y2="140"/>
  </g>
  <g>
    <animateTransform attributeName="transform" type="translate" values="0 0; 18 0; 0 0" dur="3.5s" repeatCount="indefinite"/>
    <circle cx="90" cy="105" r="10" fill="rgba(138,164,181,0.25)" stroke="#8aa4b5" stroke-width="1.6"/>
    <text x="90" y="109" text-anchor="middle" fill="#8aa4b5" font-size="10" font-family="system-ui,sans-serif">lab</text>
  </g>
  <path d="M280 105 L320 105" stroke="#e85a9a" stroke-width="2" marker-end="url(#f6a)"/>
  <defs><marker id="f6a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#e85a9a"/></marker></defs>
  <text x="300" y="90" text-anchor="middle" fill="#e85a9a" font-size="10" font-family="system-ui,sans-serif">${en ? "rest?" : "¿reposo?"}</text>
  <text x="180" y="178" text-anchor="middle" fill="#8aa0b4" font-size="10.5" font-family="system-ui,sans-serif">${en ? "Must hide without spoiling SR" : "Ocultar sin romper SR"}</text>
`
  );
}

/** Ficha de validación: campos fijos por prueba */
export function ficha(id, lang = "es") {
  const en = lang === "en";
  const all = {
    F1: {
      es: {
        efecto: "Anisotropía de c según dirección respecto a la red",
        observable: "Δc/c entre ejes (resonadores ópticos / MM moderno)",
        cota: "~10⁻¹⁷ (orden de magnitud; citar bibliografía exacta ante comité)",
        pred: "P3: rama cruda ~0.17 excluida; emergencia A_*(ℓ_P/λ)² (óptico ≪10⁻¹⁷); falta A_* 3D",
        fallo: "Anisotropía de lab ≳10⁻¹⁷ con eje absoluto, o imposibilidad de emergencia",
        como: "Girar aparatos; buscar dipolo/cuadrupolo ligado a un eje absoluto",
      },
      en: {
        efecto: "Direction-dependent c relative to the lattice",
        observable: "Δc/c between axes (optical resonators / modern MM)",
        cota: "~10⁻¹⁷ (order of magnitude; cite exact refs for committee)",
        pred: "P3: raw ~0.17 excluded; emergent A_*(ℓ_P/λ)² (optical ≪10⁻¹⁷); A_* 3D pending",
        fallo: "Lab anisotropy ≳10⁻¹⁷ with absolute axis, or no viable emergence",
        como: "Rotate apparatus; hunt dipole/quadrupole tied to an absolute axis",
      },
    },
    F2: {
      es: {
        efecto: "Retraso de fotones duros vs blandos en GRB lejanos",
        observable: "Δt(E) en Fermi-LAT / futuros telescopios γ",
        cota: "Techo a LIV lineal ~E_P o superior (cota Fermi); no es un sí a TUEP",
        pred: "P1: Δt≈D(E/E_P)²/(2c) → ~3×10⁻¹⁹ s @ 31 GeV·1 Gpc; no predice lineal",
        fallo: "Retraso lineal de propagación confirmado, o cuadrático con otro coeficiente",
        como: "Comparar tiempos de llegada vs energía y distancia de la fuente",
      },
      en: {
        efecto: "Delay of hard vs soft photons from distant GRBs",
        observable: "Δt(E) in Fermi-LAT / future γ telescopes",
        cota: "Ceiling on linear LIV ~E_P or higher (Fermi bound); not a vote for TUEP",
        pred: "P1: Δt≈D(E/E_P)²/(2c) → ~3×10⁻¹⁹ s @ 31 GeV·1 Gpc; no linear LIV",
        fallo: "Confirmed propagation linear delay, or quadratic with other coefficient",
        como: "Compare arrival times vs energy and source distance",
      },
    },
    F3: {
      es: {
        efecto: "Ruido extra de «pixelación» del espacio en interferómetros",
        observable: "Espectro S(f) de ruido correlacionado (Holometer y afines)",
        cota: "Modelos simples de ruido holográfico excluidos",
        pred: "P4: S_x=0 (ẋ_v=0); P4b: S_L ≲ ℓ_P⁴/(c L) ∼ 10⁻⁷⁵ m/√Hz @ L=40 m",
        fallo: "Jitter posicional tipo holográfico, o S_L de tensión por encima de P4b",
        como: "Correlación de ruido entre brazos; contrastar con P4/P4b",
      },
      en: {
        efecto: "Extra “pixelation” noise in interferometers",
        observable: "Correlated noise spectrum S(f) (Holometer and related)",
        cota: "Simple holographic-noise models excluded",
        pred: "P4: S_x=0 (ẋ_v=0); P4b: S_L ≲ ℓ_P⁴/(c L) ∼ 10⁻⁷⁵ m/√Hz @ L=40 m",
        fallo: "Holographic-like position jitter, or tension S_L above P4b",
        como: "Arm-correlated noise; compare to P4/P4b",
      },
    },
    F4: {
      es: {
        efecto: "Polarizaciones no tensoriales (escalar/vector) en GW",
        observable: "Fracción de potencia en modos no h₊/hₓ (red multidetector)",
        cota: "Preferencia fuerte por espín 2; cota blanda didáctica f_escalar ≲ 0.15",
        pred: "P2: |v_GW−c|/c∼10⁻⁸² @ 100 Hz; P2b: f_scalar≈0 a LO",
        fallo: "|Δv/c| por encima de P2 atribuible a red, o modo escalar no suprimible",
        como: "Multimessenger v_GW; polarización con ≥3 detectores",
      },
      en: {
        efecto: "Non-tensor (scalar/vector) GW polarizations",
        observable: "Power fraction in non-h₊/hₓ modes (multi-detector network)",
        cota: "Strong spin-2 preference; soft didactic bound f_scalar ≲ 0.15",
        pred: "P2: |v_GW−c|/c∼10⁻⁸² @ 100 Hz; P2b: f_scalar≈0 at LO",
        fallo: "|Δv/c| above P2 from lattice, or unsuppressible scalar mode",
        como: "Multimessenger v_GW; polarization with ≥3 detectors",
      },
    },
    F5: {
      es: {
        efecto: "Entrelazamiento mediado solo por gravedad / P_esp",
        observable: "Test BMV: testigo de entrelazamiento entre dos masas",
        cota: "Experimento aún en construcción — sin cota operativa hoy",
        pred: "P5: φ=G m1 m2 τ/(ħ d) (rama σ-cuántica); P5b: δφ/φ∼(ℓ_P/d)²",
        fallo: "Nulo con sensibilidad a φ, o escala distinta de P5",
        como: "Masas en superposición; testigo de entrelazamiento vs decoherencia",
      },
      en: {
        efecto: "Entanglement mediated only by gravity / P_esp",
        observable: "BMV test: entanglement witness between two masses",
        cota: "Experiment still under construction — no operational bound today",
        pred: "P5: φ=G m1 m2 τ/(ħ d) (σ-quantum branch); P5b: δφ/φ∼(ℓ_P/d)²",
        fallo: "Null with sensitivity to φ, or scale unlike P5",
        como: "Masses in superposition; entanglement witness vs decoherence",
      },
    },
    F6: {
      es: {
        efecto: "Marco de reposo absoluto de la red (éter discreto)",
        observable: "No la c de ida aislada; sí SME / anisotropía / quiralidad χ",
        cota: "SR + cotas SME / F1; marco no detectado",
        pred: "P6: ε_L≲A_L(ℓ_P/λ)²; P6b: sin eje lab; P6c: χ=0 en vacío Kuhn",
        fallo: "SME/Δc/c ≳ cota, o χ≠0 con firma impar, o imposibilidad de emergencia",
        como: "F1+SME+birrefringencia; ver F6_Lorentz_quiralidad_v1",
      },
      en: {
        efecto: "Absolute lattice rest frame (discrete ether)",
        observable: "Not one-way c alone; yes SME / anisotropy / chirality χ",
        cota: "SR + SME / F1 bounds; no frame detection",
        pred: "P6: ε_L≲A_L(ℓ_P/λ)²; P6b: no lab axis; P6c: χ=0 in Kuhn vacuum",
        fallo: "SME/Δc/c ≳ bound, or χ≠0 with odd signature, or no emergence",
        como: "F1+SME+birefringence; see F6_Lorentz_quiralidad_v1",
      },
    },
  };
  return all[id][en ? "en" : "es"];
}

export function fichaHtml(id, lang = "es") {
  const f = ficha(id, lang);
  const en = lang === "en";
  const gapHint = /pending|Hueco|gap:|falt[ae]|A_\*.*3D|sin predicción|open gap/i.test(
    f.pred
  );
  const labels = en
    ? {
        efecto: "What we look for",
        observable: "What is measured",
        cota: "Lab / textbook ceiling (not a TUPS yes)",
        pred: gapHint
          ? "TUPS claim / still open (hypothesis)"
          : "TUPS claim (hypothesis)",
        fallo: "When this branch would fail",
        como: "How one would test it",
      }
    : {
        efecto: "Qué se busca",
        observable: "Qué se mide",
        cota: "Techo de lab / libro (no es un sí a TUEP)",
        pred: gapHint
          ? "Afirmación TUEP / aún abierta (hipótesis)"
          : "Afirmación TUEP (hipótesis)",
        fallo: "Cuándo fallaría esta rama",
        como: "Cómo se contrastaría",
      };
  return `<dl class="falsify-ficha">
    <div><dt>${labels.efecto}</dt><dd>${f.efecto}</dd></div>
    <div><dt>${labels.observable}</dt><dd>${f.observable}</dd></div>
    <div class="falsify-ficha__row--consensus"><dt>${labels.cota}</dt><dd>${f.cota}</dd></div>
    <div class="falsify-ficha__row--pred"><dt>${labels.pred}</dt><dd>${f.pred}</dd></div>
    <div><dt>${labels.fallo}</dt><dd>${f.fallo}</dd></div>
    <div><dt>${labels.como}</dt><dd>${f.como}</dd></div>
  </dl>`;
}
