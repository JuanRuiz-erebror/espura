# Active Context — Espura

## Foco actual
UX consola guide1: tour 3 pasos, franja de color fija, toast de modo, números en vivo plegados, 6 FAQ nuevas (reposo/semilla/malla/sim/sellos/Lorentz). Fidelidad: trenes/átomo **no** son aún cascada σ cara–cara.

## Decisiones activas
- Carpeta en disco: `/home/erebror/Projects/Espura`
- Marca / proyecto: **Espura**
- Formalismo: **TUEP** (Teoría Unificada del Espacio Puro); ladrillo = disfenoides tetragonal
- SpaXium / Mágnum Astron = fuentes citadas, no marca
- Informe canónico: **Informe Científico General** (`reports/scientific/Informe_Cientifico_General_Espura_TUEP.*`; PDF público `web/public/informe-espura-tuep.pdf`; rev. 03/12/2026)
- **Dos capas de sim:** (1) `web/simulations/` + Three.js / `fieldMesh.js` = didáctica; (2) `simulations/tuep-kernel/` = fórmulas + tests Node (no validación empírica)
- **Una sola malla** en consola (`worldMesh.js` + `lattice.js`): InstancedMesh BCC esférico; ẋ_v=0
- Campo = uniforms/shader (`FieldMode`); dinamicas solo tensión/distensión
- **Consola UI:** sidebar + canvas; 5 escalas (Planck / átomo / macro / **Puentes TUEP** / F1–F6); chips en rejilla
- **F1–F6 datos:** curvas analíticas TUEP + cotas consenso (orden de magnitud) + placeholders donde falta predicción propia — no afirmar validación
- FieldMode.WAVE_SERPENTINE=8; ATOM con uM + heatmap densidad; colorMode
- **Honestidad ondas:** PARCIAL = Eq.7 exacta en params; dibujo = campo continuo, no σ por cara

## Reciente
- **Informe Científico General** (sin v3.1): §6.5 mecánica, §7.5 dualidad/rejilla, §8.5 orbital/carga, §12.1 Lorentz, §16 P₀≠QFT; PDF regenerado.
- **Buscador global:** header (`site-search.js` + `search-index.json`) en web/wiki/sims; dropdown → wiki, FAQ, secciones, sims.
- **FAQ q34:** rejilla/doble rendija = onda, no «solo onda»; dualidad MQ; TUEP relee tren (wiki 04).
- **FAQ/wiki tensión→onda:** FAQ q25–q34 + wiki 03 §7a; 04/05/08 + éter vs sustancia (fotón, carga, orbital, P₀≠vacío QFT).
- **Consola guide3:** «Aquí ves…» fijo por escala + chip Repetir tour.
- **Consola guide2:** fix click «Ver detalle» (pointer-events); sello también abre; preview plegada.
- **Consola guide1:** tour 1→onda · 2→elástica amplia · 3→2 cuerpos; live fold; color-strip; toast; FAQ q19–q24.
- **Consola panel-plain1:** título Planck «Tensión»; copy sidebar no experto; kernel badge hidden.
- **Docs sync 03/12/2026:** nota `Mecanica_red_disfenoides_v1` → **v1.1** (reposo $P_0$, cúmulo→tren, ω leapfrog, vistas ①②③ / ~3025 celdas cristal, hueco primera semilla); wiki 03 ES/EN §7bis; Lorentz refs; filosofía Presente global; informe §6.5 MD/HTML/PDF; rebuild wiki HTML+PDF árbitro.
- **Elastic amplia densa:** layers=16 (~3025 celdas), render 1-mesh + vertex colors; ~6 ciclos en el cúmulo; cap honeycomb 18; CI Eq.6 exacta.
- **Mecánica de red disfenoides:** kernel `elasticMesh` (ψ=P−P₀, K_eff=2P₀, Dirichlet, leapfrog Eq.6); consola Planck·Red elástica + Puentes·Mecánica; viz kernel; sello EXACTO para ψ/módulo; caras = lectura.
- **Ruta Lorentz efectivo + σ** (2026-12-02): nota `Ruta_Lorentz_efectivo_sigma_v1` + wiki `lorentz-efectivo-sigma` ES/EN; §12.1 en informe v3.1; Lemas: paridad/centrosimetría, P6; emergencia 3D sigue abierta.
- **Wiki · tetraedros GQ** (`ct-tetra`): ficha verificada LQG / Regge / CDT / Irwin vs disfenoides rígido; ES+EN.
- **Outreach científico:** `docs/outreach/` + automatización dry-run; one-pagers PDF; contacto `espura.tuep@gmail.com`; web `https://espura.vercel.app/` — **no enviar hasta revisión humana**
- **Visión Global en landing** (`#vision`): iframe embed `simulations/?embed=1#global`.
- Cascada / Planck / Amazonia / filamento / export Blender: ver historial en progress.

## Siguiente
1. Legibilidad malla Planck en el buceo final
2. Propagación de onda cara–cara (trenes → EXACTO)
3. Commit cuando el usuario lo pida
