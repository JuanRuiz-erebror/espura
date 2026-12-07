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

function heroSvg(title, body, cls = "") {
  const W = 880;
  const H = 420;
  return `<svg class="falsify-anim falsify-anim--hero${cls ? " " + cls : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" rx="14" fill="#0c141c"/>
  <text x="${W / 2}" y="30" text-anchor="middle" fill="#e8eef4" font-family="system-ui,sans-serif" font-size="18" font-weight="650">${esc(title)}</text>
  ${body}
</svg>`;
}

function latticeGrid() {
  const v = Array.from({ length: 21 }, (_, i) => {
    const x = 48 + i * 28;
    return `<line x1="${x}" y1="78" x2="${x}" y2="300"/>`;
  }).join("");
  const h = Array.from({ length: 9 }, (_, i) => {
    const y = 78 + i * 28;
    return `<line x1="48" y1="${y}" x2="608" y2="${y}"/>`;
  }).join("");
  const diamonds = Array.from({ length: 10 }, (_, i) => {
    const x = 48 + i * 56;
    return `<path d="M${x} 78 l28 28 l-28 28 l-28 -28 z"/>`;
  }).join("");
  return { v, h, diamonds };
}

function svgF1(en) {
  const title = en ? "F1 · Is light the same speed on every axis?" : "F1 · ¿Misma velocidad de la luz en todo eje?";
  const g = latticeGrid();
  return heroSvg(
    title,
    `
  <text x="440" y="54" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "Optical resonators hunt |Δc/c| · lab ceiling ~10⁻¹⁷ · TUEP sketch: washout at low E" : "Resonadores ópticos buscan |Δc/c| · techo lab ~10⁻¹⁷ · esquema TUEP: se lava a baja E"}</text>

  <g stroke="#243444" stroke-width="1" opacity="0.95">${g.v}${g.h}</g>
  <g fill="none" stroke="#3a5163" stroke-width="1.2" opacity="0.55">${g.diamonds}</g>

  <g transform="translate(328 190)">
    <circle cx="0" cy="0" r="86" fill="rgba(12,20,28,0.35)" stroke="#3a5163" stroke-width="1.4" stroke-dasharray="3 5"/>
    <g>
      <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="16s" repeatCount="indefinite"/>
      <line x1="-78" y1="0" x2="78" y2="0" stroke="#8aa4b5" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="0" y1="-78" x2="0" y2="78" stroke="#7eb6c9" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="-78" cy="0" r="7" fill="#8aa4b5"/>
      <circle cx="78" cy="0" r="7" fill="#8aa4b5"/>
      <circle cx="0" cy="-78" r="7" fill="#7eb6c9"/>
      <circle cx="0" cy="78" r="7" fill="#7eb6c9"/>
      <circle cx="0" cy="0" r="10" fill="#0c141c" stroke="#c4a06a" stroke-width="2"/>
      <circle r="5" fill="#e8eef4" opacity="0.95">
        <animate attributeName="cx" values="-78;78;-78" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <circle r="5" fill="#7eb6c9" opacity="0.95">
        <animate attributeName="cy" values="-78;78;-78" dur="2.2s" repeatCount="indefinite"/>
      </circle>
    </g>
    <text x="0" y="112" text-anchor="middle" fill="#9eb3c4" font-size="13" font-family="system-ui,sans-serif">${en ? "apparatus rotates vs lattice" : "aparato gira vs la red"}</text>
  </g>

  <g transform="translate(640 100)">
    <rect width="200" height="78" rx="10" fill="rgba(20,32,44,0.92)" stroke="rgba(126,182,201,0.35)"/>
    <text x="16" y="28" fill="#8aa0b4" font-size="12" font-family="system-ui,sans-serif">|Δc/c| ${en ? "sketch" : "esquema"}</text>
    <text id="f1-svg-dc" x="16" y="56" fill="#e8eef4" font-size="22" font-weight="700" font-family="system-ui,sans-serif">—</text>
  </g>
  <g transform="translate(640 192)">
    <rect width="200" height="78" rx="10" fill="rgba(20,32,44,0.92)" stroke="rgba(232,90,154,0.4)"/>
    <text x="16" y="28" fill="#e85a9a" font-size="12" font-family="system-ui,sans-serif">${en ? "Lab ceiling" : "Techo de lab"}</text>
    <text id="f1-svg-bound" x="16" y="56" fill="#e85a9a" font-size="22" font-weight="700" font-family="system-ui,sans-serif">10⁻¹⁷</text>
  </g>
  <g transform="translate(640 284)">
    <rect width="200" height="78" rx="10" fill="rgba(20,32,44,0.92)" stroke="rgba(196,160,106,0.35)"/>
    <text x="16" y="28" fill="#c4a06a" font-size="12" font-family="system-ui,sans-serif">${en ? "Probe energy" : "Energía sonda"}</text>
    <text id="f1-svg-e" x="16" y="56" fill="#c4a06a" font-size="20" font-weight="700" font-family="system-ui,sans-serif">—</text>
  </g>

  <text id="f1-svg-status" x="440" y="350" text-anchor="middle" fill="#7eb6c9" font-size="15" font-weight="650" font-family="system-ui,sans-serif">${en ? "Under ceiling → not ruled out (schematic)" : "Bajo el techo → aún no descartado (esquema)"}</text>
  <text x="440" y="378" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "Hypothesis: emergent washout A_*(ℓ_P/λ)² · 3D A_* still open" : "Hipótesis: lavado emergente A_*(ℓ_P/λ)² · A_* 3D aún abierto"}</text>
  <text x="440" y="402" text-anchor="middle" fill="#556878" font-size="12" font-family="system-ui,sans-serif">${en ? "Didactic · not a lab certificate" : "Didáctico · no es un certificado de laboratorio"}</text>
`,
    "falsify-anim--f1"
  );
}

function svgF2(en) {
  const title = en ? "F2 · Soft vs hard photons across the cosmos" : "F2 · Fotón blando vs duro a través del cosmos";
  return heroSvg(
    title,
    `
  <text x="440" y="54" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "Same path · TUEP delay ∝ E² (tiny) · linear lag would be huge and is not what TUEP claims" : "Misma ruta · retraso TUEP ∝ E² (minúsculo) · el lineal sería enorme y TUEP no lo afirma"}</text>

  <line x1="90" y1="200" x2="760" y2="200" stroke="#2a3a48" stroke-width="2" stroke-dasharray="6 8"/>
  <text id="f2-svg-dist" x="420" y="188" text-anchor="middle" fill="#556878" font-size="12" font-family="system-ui,sans-serif">${en ? "distance D" : "distancia D"}</text>

  <g transform="translate(90 200)">
    <circle r="28" fill="none" stroke="#c4a06a" stroke-width="2">
      <animate attributeName="r" values="22;34;22" dur="2.4s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;0.35;0.9" dur="2.4s" repeatCount="indefinite"/>
    </circle>
    <circle r="10" fill="#c4a06a"/>
    <text x="0" y="52" text-anchor="middle" fill="#c4a06a" font-size="14" font-weight="650" font-family="system-ui,sans-serif">GRB</text>
  </g>

  <g transform="translate(760 200)">
    <circle r="22" fill="rgba(126,182,201,0.2)" stroke="#7eb6c9" stroke-width="2"/>
    <circle r="8" fill="#7eb6c9"/>
    <text x="0" y="52" text-anchor="middle" fill="#7eb6c9" font-size="14" font-weight="650" font-family="system-ui,sans-serif">${en ? "Earth / Fermi" : "Tierra / Fermi"}</text>
  </g>

  <g>
    <circle r="8" fill="#8aa4b5">
      <animateMotion id="f2-soft-motion" dur="4s" repeatCount="indefinite" path="M110,168 L740,168"/>
    </circle>
    <text x="110" y="150" fill="#8aa4b5" font-size="13" font-family="system-ui,sans-serif">${en ? "soft E↓" : "blando E↓"}</text>
  </g>
  <g>
    <circle r="8" fill="#e85a9a">
      <animateMotion id="f2-hard-motion" dur="4.08s" repeatCount="indefinite" path="M110,232 L740,232"/>
    </circle>
    <text x="110" y="262" fill="#e85a9a" font-size="13" font-family="system-ui,sans-serif">${en ? "hard E↑ (TUEP · tiny lag)" : "duro E↑ (TUEP · retraso minúsculo)"}</text>
  </g>
  <g opacity="0.5">
    <circle r="7" fill="none" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="4 3">
      <animateMotion dur="6.4s" repeatCount="indefinite" path="M110,200 L520,200"/>
    </circle>
    <text x="280" y="120" fill="#ff6b6b" font-size="12" font-family="system-ui,sans-serif">${en ? "linear LIV ghost (not TUEP · not seen)" : "fantasma LIV lineal (no TUEP · no visto)"}</text>
    <g transform="translate(500 112)">
      <line x1="-10" y1="-10" x2="10" y2="10" stroke="#ff6b6b" stroke-width="2.5"/>
      <line x1="10" y1="-10" x2="-10" y2="10" stroke="#ff6b6b" stroke-width="2.5"/>
    </g>
  </g>

  <g transform="translate(90 300)">
    <rect width="700" height="88" rx="12" fill="rgba(20,32,44,0.92)" stroke="rgba(126,182,201,0.28)"/>
    <text x="20" y="28" fill="#9eb3c4" font-size="13" font-family="system-ui,sans-serif">${en ? "Arrival zoom (schematic)" : "Zoom de llegada (esquema)"}</text>
    <line x1="20" y1="58" x2="420" y2="58" stroke="#2a3a48" stroke-width="2"/>
    <circle cx="360" cy="58" r="7" fill="#8aa4b5"/>
    <circle id="f2-svg-gap" cx="372" cy="58" r="7" fill="#e85a9a"/>
    <text x="360" y="82" text-anchor="middle" fill="#8aa4b5" font-size="11" font-family="system-ui,sans-serif">${en ? "soft" : "blando"}</text>
    <text x="400" y="82" fill="#e85a9a" font-size="11" font-family="system-ui,sans-serif">Δt</text>
    <text id="f2-svg-dq" x="480" y="42" fill="#e8eef4" font-size="16" font-weight="700" font-family="system-ui,sans-serif">Δt_TUEP = —</text>
    <text id="f2-svg-dl" x="480" y="68" fill="#ff8a8a" font-size="13" font-family="system-ui,sans-serif">Δt_lin = —</text>
  </g>
`,
    "falsify-anim--f2"
  );
}

function svgF3(en) {
  const title = en ? "F3 · Pixel noise vs rigid mesh" : "F3 · Ruido de píxeles vs malla rígida";
  const dots = Array.from({ length: 12 }, (_, i) => {
    const cx = 620 + (i % 4) * 40;
    const cy = 130 + Math.floor(i / 4) * 36;
    return `<circle cx="${cx}" cy="${cy}" r="5" fill="#8aa4b5"/>`;
  }).join("");
  return heroSvg(
    title,
    `
  <text x="440" y="54" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "Holometer ruled out holographic position jitter · TUEP: vertices fixed (ẋ_v=0)" : "Holometer descartó el temblor holográfico de posición · TUEP: vértices fijos (ẋ_v=0)"}</text>

  <path d="M440 320 L220 140 L440 140 L660 140 Z" fill="none" stroke="#3a5163" stroke-width="2"/>
  <circle cx="440" cy="140" r="8" fill="#c4a06a"/>
  <text x="440" y="122" text-anchor="middle" fill="#c4a06a" font-size="13" font-family="system-ui,sans-serif">${en ? "beam splitter" : "divisor"}</text>
  <rect x="200" y="128" width="28" height="24" rx="4" fill="#2a3a48" stroke="#8aa0b4"/>
  <rect x="652" y="128" width="28" height="24" rx="4" fill="#2a3a48" stroke="#8aa0b4"/>
  <rect x="428" y="308" width="24" height="28" rx="4" fill="#2a3a48" stroke="#7eb6c9"/>
  <text x="440" y="358" text-anchor="middle" fill="#7eb6c9" font-size="12" font-family="system-ui,sans-serif">${en ? "detector" : "detector"}</text>

  <g>
    <rect x="56" y="70" width="250" height="210" rx="12" fill="rgba(80,24,36,0.28)" stroke="rgba(255,90,110,0.45)"/>
    <text x="181" y="98" text-anchor="middle" fill="#ff8a9a" font-size="15" font-weight="700" font-family="system-ui,sans-serif">${en ? "Holographic pixels" : "Píxeles holográficos"}</text>
    <g transform="translate(120 160)">
      <rect x="-18" y="-14" width="36" height="28" rx="3" fill="#3a2030" stroke="#ff6b7a" stroke-width="1.6">
        <animateTransform attributeName="transform" type="translate" values="0 0; 3 -4; -3 3; 0 0" dur="0.35s" repeatCount="indefinite"/>
      </rect>
    </g>
    <g transform="translate(220 160)">
      <rect x="-18" y="-14" width="36" height="28" rx="3" fill="#3a2030" stroke="#ff6b7a" stroke-width="1.6">
        <animateTransform attributeName="transform" type="translate" values="0 0; -4 2; 2 -3; 0 0" dur="0.4s" repeatCount="indefinite"/>
      </rect>
    </g>
    <path d="M140 210 Q181 190 222 210" fill="none" stroke="#ff6b7a" stroke-width="1.6" stroke-dasharray="4 3">
      <animate attributeName="d" dur="0.5s" repeatCount="indefinite"
        values="M140 210 Q181 190 222 210;M140 210 Q181 230 222 210;M140 210 Q181 190 222 210"/>
    </path>
    <text x="181" y="248" text-anchor="middle" fill="#ff8a9a" font-size="13" font-family="system-ui,sans-serif">${en ? "extra correlated noise" : "ruido correlacionado extra"}</text>
    <g transform="translate(181 270)">
      <circle r="16" fill="none" stroke="#ff3b4a" stroke-width="3"/>
      <line x1="-11" y1="-11" x2="11" y2="11" stroke="#ff3b4a" stroke-width="3"/>
      <line x1="11" y1="-11" x2="-11" y2="11" stroke="#ff3b4a" stroke-width="3"/>
    </g>
  </g>

  <g>
    <rect x="574" y="70" width="250" height="210" rx="12" fill="rgba(20,48,56,0.35)" stroke="rgba(126,182,201,0.45)"/>
    <text x="699" y="98" text-anchor="middle" fill="#7eb6c9" font-size="15" font-weight="700" font-family="system-ui,sans-serif">${en ? "TUEP rigid mesh" : "Malla rígida TUEP"}</text>
    ${dots}
    <text x="699" y="230" text-anchor="middle" fill="#9eb3c4" font-size="14" font-family="system-ui,sans-serif">ẋᵥ = 0</text>
    <text x="699" y="252" text-anchor="middle" fill="#7eb6c9" font-size="13" font-family="system-ui,sans-serif">${en ? "no position jitter" : "sin temblor de posición"}</text>
    <text x="699" y="278" text-anchor="middle" fill="#c4a06a" font-size="12" font-family="system-ui,sans-serif">S_L ≲ 10⁻⁷⁵ m/√Hz</text>
  </g>

  <text x="440" y="400" text-anchor="middle" fill="#8aa0b4" font-size="13" font-family="system-ui,sans-serif">${en ? "Fits Holometer · barely a unique TUEP fingerprint" : "Encaja con Holometer · casi no es huella exclusiva de TUEP"}</text>
`,
    "falsify-anim--f3"
  );
}

function svgF4(en) {
  const title = en ? "F4 · Gravity-wave stretch vs scalar breath" : "F4 · Estiramiento de OG vs respiración escalar";
  return heroSvg(
    title,
    `
  <text x="440" y="54" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "LIGO/Virgo favour spin-2 stretch (h₊, hₓ) · scalar breathing must stay small" : "LIGO/Virgo prefieren estiramiento espín-2 (h₊, hₓ) · la respiración escalar debe quedarse pequeña"}</text>

  <!-- h+ -->
  <g transform="translate(160 210)">
    <rect x="-120" y="-130" width="240" height="260" rx="12" fill="rgba(20,32,44,0.55)" stroke="rgba(138,164,181,0.4)"/>
    <text x="0" y="-100" text-anchor="middle" fill="#8aa4b5" font-size="16" font-weight="700" font-family="system-ui,sans-serif">h₊</text>
    <ellipse cx="0" cy="0" rx="55" ry="28" fill="none" stroke="#8aa4b5" stroke-width="2.4">
      <animate attributeName="rx" values="55;32;55" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="ry" values="28;48;28" dur="2.2s" repeatCount="indefinite"/>
    </ellipse>
    <circle cx="-48" cy="0" r="8" fill="#e8eef4">
      <animate attributeName="cx" values="-48;-32;-48" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="48" cy="0" r="8" fill="#e8eef4">
      <animate attributeName="cx" values="48;32;48" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="0" cy="-32" r="8" fill="#e8eef4">
      <animate attributeName="cy" values="-32;-48;-32" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="0" cy="32" r="8" fill="#e8eef4">
      <animate attributeName="cy" values="32;48;32" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <text x="0" y="108" text-anchor="middle" fill="#9eb3c4" font-size="12" font-family="system-ui,sans-serif">${en ? "stretch ↔ / squeeze ↕" : "estira ↔ / comprime ↕"}</text>
  </g>

  <!-- hx -->
  <g transform="translate(440 210)">
    <rect x="-120" y="-130" width="240" height="260" rx="12" fill="rgba(20,32,44,0.55)" stroke="rgba(126,182,201,0.4)"/>
    <text x="0" y="-100" text-anchor="middle" fill="#7eb6c9" font-size="16" font-weight="700" font-family="system-ui,sans-serif">hₓ</text>
    <ellipse cx="0" cy="0" rx="42" ry="42" fill="none" stroke="#7eb6c9" stroke-width="2.4" transform="rotate(45)">
      <animateTransform attributeName="transform" type="rotate" values="45;45" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="rx" values="42;28;42" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="ry" values="42;54;42" dur="2.2s" repeatCount="indefinite"/>
    </ellipse>
    <circle cx="-30" cy="-30" r="8" fill="#e8eef4">
      <animate attributeName="cx" values="-30;-38;-30" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="-30;-38;-30" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="30" cy="30" r="8" fill="#e8eef4">
      <animate attributeName="cx" values="30;38;30" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="30;38;30" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="30" cy="-30" r="8" fill="#e8eef4">
      <animate attributeName="cx" values="30;22;30" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="-30;-22;-30" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="-30" cy="30" r="8" fill="#e8eef4">
      <animate attributeName="cx" values="-30;-22;-30" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="cy" values="30;22;30" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <text x="0" y="108" text-anchor="middle" fill="#9eb3c4" font-size="12" font-family="system-ui,sans-serif">${en ? "cross pattern" : "patrón en cruz"}</text>
  </g>

  <!-- scalar -->
  <g id="f4-scalar-panel" transform="translate(720 210)" opacity="0.55">
    <rect x="-120" y="-130" width="240" height="260" rx="12" fill="rgba(40,28,20,0.45)" stroke="rgba(196,160,106,0.45)" stroke-dasharray="5 4"/>
    <text x="0" y="-100" text-anchor="middle" fill="#c4a06a" font-size="16" font-weight="700" font-family="system-ui,sans-serif">${en ? "scalar P" : "escalar P"}</text>
    <circle id="f4-scalar-ring" cx="0" cy="0" r="40" fill="none" stroke="#c4a06a" stroke-width="2.2" stroke-dasharray="6 4">
      <animate attributeName="r" values="34;48;34" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="-28" cy="0" r="7" fill="#c4a06a">
      <animate attributeName="cx" values="-28;-36;-28" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="28" cy="0" r="7" fill="#c4a06a">
      <animate attributeName="cx" values="28;36;28" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="0" cy="-28" r="7" fill="#c4a06a">
      <animate attributeName="cy" values="-28;-36;-28" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="0" cy="28" r="7" fill="#c4a06a">
      <animate attributeName="cy" values="28;36;28" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <text x="0" y="108" text-anchor="middle" fill="#c4a06a" font-size="12" font-family="system-ui,sans-serif">${en ? "inflate all · keep small" : "infla todo · mantener bajo"}</text>
  </g>

  <text id="f4-svg-mix" x="440" y="380" text-anchor="middle" fill="#e8eef4" font-size="15" font-weight="650" font-family="system-ui,sans-serif">${en ? "tensor 1.00 · scalar 0.00" : "tensor 1.00 · escalar 0.00"}</text>
  <text x="440" y="404" text-anchor="middle" fill="#6a7f92" font-size="12" font-family="system-ui,sans-serif">${en ? "Soft didactic ceiling f_scalar ≲ 0.15 · hypothesis, not a LIGO certificate" : "Techo blando didáctico f_escalar ≲ 0.15 · hipótesis, no certificado LIGO"}</text>
`,
    "falsify-anim--f4"
  );
}

function svgF5(en) {
  const title = en ? "F5 · Can gravity alone entangle two masses?" : "F5 · ¿Puede la gravedad sola entrelazar dos masas?";
  return heroSvg(
    title,
    `
  <text x="440" y="54" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "BMV-style tabletop test · experiment still being built · TUEP σ-branch ≈ Newtonian QG phase" : "Prueba de mesa estilo BMV · experimento aún en construcción · rama σ TUEP ≈ fase QG newtoniana"}</text>

  <!-- lab table -->
  <rect x="120" y="300" width="640" height="18" rx="4" fill="#2a3a48"/>
  <text x="440" y="340" text-anchor="middle" fill="#556878" font-size="12" font-family="system-ui,sans-serif">${en ? "optical table (schematic)" : "mesa óptica (esquema)"}</text>

  <!-- mass 1 + superposition ghosts -->
  <g transform="translate(250 210)">
    <circle cx="-22" cy="-18" r="26" fill="rgba(138,164,181,0.12)" stroke="#8aa4b5" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>
    <circle cx="18" cy="16" r="26" fill="rgba(138,164,181,0.12)" stroke="#8aa4b5" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>
    <circle cx="0" cy="0" r="28" fill="rgba(138,164,181,0.25)" stroke="#8aa4b5" stroke-width="2.2"/>
    <text x="0" y="6" text-anchor="middle" fill="#e8eef4" font-size="16" font-weight="700" font-family="system-ui,sans-serif">m₁</text>
    <text x="0" y="58" text-anchor="middle" fill="#8aa4b5" font-size="12" font-family="system-ui,sans-serif">${en ? "superposition" : "superposición"}</text>
  </g>

  <!-- mass 2 -->
  <g transform="translate(630 210)">
    <circle cx="-18" cy="16" r="26" fill="rgba(126,182,201,0.12)" stroke="#7eb6c9" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>
    <circle cx="20" cy="-16" r="26" fill="rgba(126,182,201,0.12)" stroke="#7eb6c9" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.7"/>
    <circle cx="0" cy="0" r="28" fill="rgba(126,182,201,0.25)" stroke="#7eb6c9" stroke-width="2.2"/>
    <text x="0" y="6" text-anchor="middle" fill="#e8eef4" font-size="16" font-weight="700" font-family="system-ui,sans-serif">m₂</text>
    <text x="0" y="58" text-anchor="middle" fill="#7eb6c9" font-size="12" font-family="system-ui,sans-serif">${en ? "superposition" : "superposición"}</text>
  </g>

  <!-- gravity / phase link -->
  <path d="M290 200 C380 120, 500 120, 590 200" fill="none" stroke="#e85a9a" stroke-width="2.2" stroke-dasharray="7 5">
    <animate attributeName="stroke-opacity" values="0.35;1;0.35" dur="2.4s" repeatCount="indefinite"/>
  </path>
  <text x="440" y="128" text-anchor="middle" fill="#e85a9a" font-size="15" font-weight="700" font-family="system-ui,sans-serif">φ = G m₁ m₂ τ / (ℏ d)</text>
  <text x="440" y="150" text-anchor="middle" fill="#9eb3c4" font-size="12" font-family="system-ui,sans-serif">${en ? "gravitational phase (σ-quantum branch)" : "fase gravitatoria (rama σ-cuántica)"}</text>

  <!-- entanglement witness -->
  <g transform="translate(440 230)">
    <rect x="-90" y="-28" width="180" height="56" rx="10" fill="rgba(20,32,44,0.9)" stroke="rgba(232,90,154,0.45)"/>
    <text x="0" y="-4" text-anchor="middle" fill="#e85a9a" font-size="13" font-family="system-ui,sans-serif">${en ? "entanglement witness" : "testigo de entrelazamiento"}</text>
    <text x="0" y="18" text-anchor="middle" fill="#c9b08a" font-size="14" font-weight="700" font-family="system-ui,sans-serif">${en ? "PENDING DATA" : "DATOS PENDIENTES"}</text>
  </g>

  <text x="440" y="380" text-anchor="middle" fill="#8aa0b4" font-size="13" font-family="system-ui,sans-serif">${en ? "Not a unique TUEP smoking gun · a clear null with enough sensitivity would squeeze the branch" : "No es pistola humeante exclusiva · un nulo claro con sensibilidad apretaría la rama"}</text>
  <text x="440" y="404" text-anchor="middle" fill="#556878" font-size="12" font-family="system-ui,sans-serif">${en ? "Hypothesis · no operational lab bound yet" : "Hipótesis · aún sin cota operativa de laboratorio"}</text>
`,
    "falsify-anim--f5"
  );
}


function svgF6(en) {
  const title = en
    ? "F6 · both labs read c"
    : "F6 · ambos labs leen c";
  const W = 880;
  const H = 440;
  const gridV = Array.from({ length: 23 }, (_, i) => {
    const x = 40 + i * 36;
    return `<line x1="${x}" y1="78" x2="${x}" y2="330"/>`;
  }).join("");
  const gridH = [120, 175, 230, 285]
    .map((y) => `<line x1="36" y1="${y}" x2="844" y2="${y}"/>`)
    .join("");
  // Same expand timing = same c for every ring
  const ringIso = (prefix, stroke, begin, sw = "2.2") =>
    `<ellipse id="${prefix}" cx="0" cy="0" rx="22" ry="22" fill="none" stroke="${stroke}" stroke-width="${sw}" opacity="0.95">
        <animate attributeName="rx" values="16;100" dur="2.4s" begin="${begin}" repeatCount="indefinite"/>
        <animate attributeName="ry" values="16;100" dur="2.4s" begin="${begin}" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.95;0" dur="2.4s" begin="${begin}" repeatCount="indefinite"/>
      </ellipse>`;
  // Directional Doppler lobe: expand at c (rx=ry), then parent scale compresses/stretches that half
  const ringLobe = (prefix, stroke, begin) =>
    `<ellipse id="${prefix}" cx="0" cy="0" rx="22" ry="22" fill="none" stroke="${stroke}" stroke-width="3.1" opacity="0.95">
        <animate attributeName="rx" values="16;100" dur="2.4s" begin="${begin}" repeatCount="indefinite"/>
        <animate attributeName="ry" values="16;100" dur="2.4s" begin="${begin}" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.95;0" dur="2.4s" begin="${begin}" repeatCount="indefinite"/>
      </ellipse>`;
  return `<svg class="falsify-anim falsify-anim--f6" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="f6-clip-front"><rect x="0" y="-160" width="180" height="320"/></clipPath>
    <clipPath id="f6-clip-rear"><rect x="-180" y="-160" width="180" height="320"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" rx="14" fill="#0c141c"/>
  <text id="f6-title" x="${W / 2}" y="32" text-anchor="middle" fill="#e8eef4" font-family="system-ui,sans-serif" font-size="18" font-weight="650">${esc(title)}</text>
  <text id="f6-subtitle" x="${W / 2}" y="54" text-anchor="middle" fill="#6a7f92" font-size="13" font-family="system-ui,sans-serif">${en ? "Same wave speed c · each lab’s own rods/clocks still read c" : "Misma velocidad de onda c · cada lab con sus metros/relojes sigue leyendo c"}</text>

  <g stroke="#243444" stroke-width="1" opacity="0.95">${gridV}${gridH}</g>

  <g id="f6-rest-waves" transform="translate(160 200)">
      ${ringIso("f6-rw1", "#7eb6c9", "0s", "2.1")}
      ${ringIso("f6-rw2", "#8aa4b5", "0.8s", "2.1")}
      ${ringIso("f6-rw3", "#7eb6c9", "1.6s", "2.1")}
  </g>
  <g id="f6-rest" transform="translate(160 200)">
    <circle cx="0" cy="-20" r="12" fill="rgba(126,182,201,0.4)" stroke="#7eb6c9" stroke-width="2"/>
    <line x1="0" y1="-7" x2="0" y2="26" stroke="#7eb6c9" stroke-width="2.3"/>
    <line x1="-16" y1="8" x2="16" y2="8" stroke="#7eb6c9" stroke-width="2.1"/>
    <line x1="0" y1="26" x2="-12" y2="48" stroke="#7eb6c9" stroke-width="2.1"/>
    <line x1="0" y1="26" x2="12" y2="48" stroke="#7eb6c9" stroke-width="2.1"/>
    <text x="0" y="72" text-anchor="middle" fill="#7eb6c9" font-size="15" font-family="system-ui,sans-serif" font-weight="650">${en ? "rest lab" : "lab reposo"}</text>
    <text id="f6-rest-local" x="0" y="-48" text-anchor="middle" fill="#7eb6c9" font-size="14" font-family="system-ui,sans-serif" font-weight="700">c</text>
  </g>

  <g id="f6-mover">
    <animateTransform attributeName="transform" type="translate" values="-110 0; 140 0; -110 0" dur="5.5s" repeatCount="indefinite"/>

    <!-- Dual view: isotropic same-c rings (no Doppler) -->
    <g id="f6-waves-iso" transform="translate(520 200)" opacity="1">
      ${ringIso("f6-iw1", "#c4a06a", "0s", "2.6")}
      ${ringIso("f6-iw2", "#8aa4b5", "0.8s", "2.6")}
      ${ringIso("f6-iw3", "#c4a06a", "1.6s", "2.6")}
      <g id="f6-rays" stroke="#9eb3c4" stroke-width="1.5" opacity="0.45">
        <line x1="0" y1="0" x2="70" y2="0"/><line x1="0" y1="0" x2="-70" y2="0"/>
        <line x1="0" y1="0" x2="0" y2="55"/><line x1="0" y1="0" x2="0" y2="-55"/>
        <line x1="0" y1="0" x2="48" y2="48"/><line x1="0" y1="0" x2="-48" y2="48"/>
        <line x1="0" y1="0" x2="48" y2="-48"/><line x1="0" y1="0" x2="-48" y2="-48"/>
      </g>
    </g>

    <!-- Rest-lab view: Doppler — compress ahead (blue), stretch behind (red); c = same expand rate -->
    <g id="f6-waves-doppler" transform="translate(520 200)" opacity="0" pointer-events="none">
      <g id="f6-doppler-dir">
        <!-- +x local = direction of motion: first half →, second half ← -->
        <animateTransform id="f6-doppler-flip" attributeName="transform" type="scale" values="1 1; -1 1" keyTimes="0;0.5" calcMode="discrete" dur="5.5s" begin="0s" repeatCount="indefinite"/>
        <g id="f6-front" clip-path="url(#f6-clip-front)">
          <g id="f6-front-scale" transform="scale(0.55 1)">
            ${ringLobe("f6-fw1", "#2f9bff", "0s")}
            ${ringLobe("f6-fw2", "#2f9bff", "0.8s")}
            ${ringLobe("f6-fw3", "#2f9bff", "1.6s")}
          </g>
        </g>
        <g id="f6-rear" clip-path="url(#f6-clip-rear)">
          <g id="f6-rear-scale" transform="scale(1.55 1)">
            ${ringLobe("f6-bw1", "#ff3b4a", "0s")}
            ${ringLobe("f6-bw2", "#ff3b4a", "0.8s")}
            ${ringLobe("f6-bw3", "#ff3b4a", "1.6s")}
          </g>
        </g>
      </g>
    </g>

    <g id="f6-ship" transform="translate(520 200)">
      <circle cx="0" cy="0" r="15" fill="#f2e6c8" stroke="#c4a06a" stroke-width="2.2">
        <animate attributeName="r" values="13;16;13" dur="1.1s" repeatCount="indefinite"/>
      </circle>
      <rect x="-40" y="22" width="80" height="28" rx="8" fill="rgba(138,164,181,0.32)" stroke="#8aa4b5" stroke-width="1.7"/>
      <text x="0" y="41" text-anchor="middle" fill="#cfe0ec" font-size="14" font-family="system-ui,sans-serif">${en ? "ship + lamp" : "nave + foco"}</text>
      <text id="f6-ship-local" x="0" y="-36" text-anchor="middle" fill="#c4a06a" font-size="14" font-family="system-ui,sans-serif" font-weight="700">c</text>
    </g>
  </g>

  <text id="f6-doppler-blue" x="320" y="100" text-anchor="middle" fill="#2f9bff" font-size="14" font-family="system-ui,sans-serif" font-weight="700" opacity="0">${en ? "BLUE = ahead (compress)" : "AZUL = delante (comprime)"}</text>
  <text id="f6-doppler-red" x="560" y="100" text-anchor="middle" fill="#ff3b4a" font-size="14" font-family="system-ui,sans-serif" font-weight="700" opacity="0">${en ? "RED = behind (stretch)" : "ROJO = detrás (estira)"}</text>
  <text id="f6-cf" x="720" y="130" text-anchor="middle" fill="#7eb6c9" font-size="15" font-family="system-ui,sans-serif" font-weight="650">c→ = c</text>
  <text id="f6-cb" x="360" y="130" text-anchor="middle" fill="#c4a06a" font-size="15" font-family="system-ui,sans-serif" font-weight="650">c← = c</text>
  <text id="f6-beta" x="${W / 2}" y="365" text-anchor="middle" fill="#e8eef4" font-size="18" font-family="system-ui,sans-serif" font-weight="650">β = 0.99</text>
  <text id="f6-doppler-vals" x="${W / 2}" y="390" text-anchor="middle" fill="#9eb3c4" font-size="14" font-family="system-ui,sans-serif">·</text>
  <text id="f6-equal-label" x="${W / 2}" y="416" text-anchor="middle" fill="#8aa0b4" font-size="14" font-family="system-ui,sans-serif">${en ? "Ship rods/clocks scale with β → both still read c" : "Metros/relojes de la nave escalan con β → ambos siguen leyendo c"}</text>

  <text id="f6-rest-c" x="0" y="0" opacity="0">c</text>
  <text id="f6-ship-c" x="0" y="0" opacity="0">c</text>
  <text id="f6-eq" x="0" y="0" opacity="0">=</text>
  <text id="f6-nu" x="0" y="0" opacity="0">·</text>
  <text id="f6-caption" x="0" y="0" opacity="0">·</text>
</svg>`;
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
        efecto: "¿Marco absoluto oculto? Misma c en dos labs no lo niega; niega el viento detectable",
        observable: "No la c de ida aislada ni «ambos leen c»; sí SME / Δc/c / χ",
        cota: "SR + cotas SME / F1; marco no detectado (ontología abierta)",
        pred: "P6: ε_L≲A_L(ℓ_P/λ)²; medidores con β → leen c; Doppler reposo a c constante",
        fallo: "SME/Δc/c ≳ cota, χ≠0, viento detectable, o imposibilidad de emergencia",
        como: "Consola: vista Doppler (reposo) vs isótropa (ambos labs); F1+SME; nota F6_Lorentz_quiralidad_v1",
      },
      en: {
        efecto: "Hidden absolute frame? Same c in two labs does not deny it; detectable wind does",
        observable: "Not one-way c alone nor “both read c”; yes SME / Δc/c / χ",
        cota: "SR + SME / F1; no frame detection (ontology still open)",
        pred: "P6: ε_L≲A_L(ℓ_P/λ)²; meters with β → read c; rest-lab Doppler at constant c",
        fallo: "SME/Δc/c ≳ bound, χ≠0, detectable wind, or no emergence",
        como: "Console: Doppler (rest) vs isotropic (both labs); F1+SME; note F6_Lorentz_quiralidad_v1",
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
