# Active Context — TUEP / TUPS

## Foco actual
**Sin marca-producto:** investigación independiente **TUEP**/ES · **TUPS**/EN. Cierre checklist wiki/web/teoría + push Vercel. Sims: trenes GPU = PARCIAL; **Red elástica** = EXACTO cara–cara.

## Decisiones activas
- Carpeta en disco (histórica): `/home/erebror/Projects/Espura` — pendiente renombrar repo/carpeta si se desea
- Identidad pública: **sin marca** · solo formalismo **TUEP** (ES) / **TUPS**/EN
- Ladrillo = disfenoides tetragonal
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
- **Checklist wiki/web/teoría (04/12/2026):** glosario complete ES+EN; PureSpace barrido one-pagers/firma; PDF `\ell`+𝒯 sanitizados; §07–12 contraste informe; Lorentz post-P6 explícito; uni.t5 sin superioridad; F1–F6 hueco en label; rebuild wiki HTML+PDF + one-pagers; push/redeploy.
- **Sims UI quiet (04/12/2026):** sidebar sin «En pantalla»/leyenda/toast/tour permanente; una frase en Ahora + franja de colores; chips con miniatura; números plegados. Planck travel/radial/stand = leapfrog EXACTO.
- **Sims fidelidad trenes EXACTO (04/12/2026):** travel/radial/stand usan leapfrog cara–cara (`injectWaveTrain` / Gaussian / `injectStandingWave`); sello EXACTO; coil = METÁFORA GPU. Átomo ψ multipunto; AH α en tick; Cascada Planck+bosque; título consola TUEP.
- **Cierre huecos web/wiki/sims (04/12/2026):** PureSpace residual (search/sims title/uni.t5); glosario fuera de stub ES+EN; F1–F6 cota vs predicción; PDF banner TUEP/TUPS; wiki rebuild.
- **Toque académico web (04/12/2026):** Source Serif 4 (display/brand) + Source Sans 3 (cuerpo); Outfit retirado del chrome; acento cian-slate primario / ámbar solo CTA·disfenoides; hero/header más quietos (onda atenuada, sin top-line-drift); CTAs menos pill; wiki rebuild + `?v=acad1` / hash CSS.
- **Sin marca-producto (04/12/2026):** PureSpace retirado de hero/nav/i18n/wiki/outreach; lead = TUEP/TUPS + «investigación independiente». Repo/GitHub/carpeta pueden seguir `espura`.
- **Ilustraciones wiki pase amplio (04/12/2026):** auditoría de densidad; huecos en filosofía/consenso/contraste/SpaXium cubiertos (nuevos: `eq-me-vs-tuep`, `eq-me-open`, `eq-ether-vs-substance`, `eq-determinism-layers`, `eq-lorentz-layers`, `eq-three-registers`, `eq-presente-film` + reuso). Rebuild 90 páginas. Índice/glosario siguen sin figs (no hace falta).
- **Ilustraciones contraste LQG/CDT (04/12/2026):** ficha `tetraedros-gravedad-cuantica` ES+EN con 4 esquemas nuevos (`eq-tetra-compare`, `eq-lqg-spinnet`, `eq-regge-cdt`, `eq-crystal-lorentz`) + espectro área; wiki rebuild; figs más anchas (`max-width: 36rem`).
- **Pase anti-gurú copy (04/12/2026):** hero/meta/candidato/estatus ES+EN → hipótesis de trabajo + examen crítico (sin «mejor candidato» ni «teoría de unificación» en lead); one-pagers PureSpace/TUEP·TUPS; firma+emails PureSpace; borradores outbox regenerados. Física intacta. **No enviar** hasta OK humano.
- **Ilustraciones ámbar (04/12/2026):** en `web/img/illustrations/` + `web/wiki/img/` restaurado acento `#d4a35a` (antes slate `#8aa4b5` del pase sobrio); cian estructural `#7eb6c9` conservado. CSS `--accent` sigue `#c4a06a`.
- **Wiki voz ES+EN completa (04/12/2026):** 90 MD (45 ES + 45 EN) reescritos — prosa más natural, mirada llana, menos fórmulas tempranas; PureSpace + TUEP (ES) / TUPS (EN); sin Espura en cuerpo EN; HTML regenerado (90 páginas).
- **Wiki voz EN lotes:** axiomas+índice+glosario; apartados 01–12; consenso/contraste/filosofía/SpaXium.
- **Wiki voz ES:** misma barra (`I-sustancialidad`); fix listas HTML en `lib_md.py`.
- **Look sobrio (04/12/2026):** tokens slate-cyan (`#8aa4b5` / `#6f93a6`); sin Turret/ámbar litúrgico; tet estático; onda título fría; wiki+panel alineados; SVGs de acento actualizados.
- **Rebrand PureSpace (04/12/2026):** web hero/header/i18n/FAQ; ES=TUEP, EN=TUPS; PDFs/wiki legacy aún pueden decir Espura.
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
1. `git push` + redeploy Vercel (commit `f0c4ef2` local; sin credenciales GitHub aquí)
2. Outbox outreach solo con OK humano
3. Demostración fina χ=0 / A_L / diccionario SME (post-P6)
