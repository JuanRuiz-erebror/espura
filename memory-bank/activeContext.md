# Active Context — TUEP / TUPS

## Foco actual
**Amplitud narrativa TUEP (09/12/2026):** espina `viaje-del-espacio` (14 escenas ES+EN), puentes en índice + «siguiente escena» en fichas clave, tabla TUL↔TUEP en herencia §3, arco §1.0 + resumen viaje en Informe General, landing `#camino` + Cascada alineados (léxico tren/nudo/subpresión/hiperespacio). Sin diluir F1–F6 ni importar física TUL.

Lab numérico **G_eff** (`runGeffLab`): nudo subpresión → Laplace grafo (sin G) → ajuste δP≈−A/r → G_eff en unidades ℓ_P=c=1; consola F1–F6 · h·G·ℓ_P. No predice CODATA. Abierto: DEC Maxwell→panal; cerrar pipeline ℏ_eff; PDF/outreach.

## Decisiones activas
- Carpeta en disco (histórica): `/home/erebror/Projects/Espura` — pendiente renombrar repo/carpeta si se desea
- Identidad pública: **sin marca** · solo formalismo **TUEP** (ES) / **TUPS**/EN
- Ladrillo = disfenoides tetragonal
- SpaXium / Mágnum Astron = fuentes citadas, no marca
- Informe canónico: **Informe Científico General** (`reports/scientific/Informe_Cientifico_General_TUEP.*`; PDF público `web/public/informe-tuep.pdf`; rev. 06/12/2026, §16 victoria)
- **Dos capas de sim:** (1) `web/simulations/` + Three.js / `fieldMesh.js` = didáctica; (2) `simulations/tuep-kernel/` = fórmulas + tests Node (no validación empírica)
- **Una sola malla** en consola (`worldMesh.js` + `lattice.js`): InstancedMesh BCC esférico; ẋ_v=0
- Campo = uniforms/shader (`FieldMode`); dinamicas solo tensión/distensión
- **Consola UI:** sidebar + canvas; 5 escalas (Planck / átomo / macro / **Puentes TUEP** / F1–F6); chips en rejilla
- **F1–F6 datos:** curvas analíticas TUEP + cotas consenso (orden de magnitud) + placeholders donde falta predicción propia — no afirmar validación
- FieldMode.WAVE_SERPENTINE=8; ATOM con uM + heatmap densidad; colorMode
- **Honestidad ondas:** PARCIAL = Eq.7 exacta en params; dibujo = campo continuo, no σ por cara

## Reciente
- **Amplitud narrativa (09/12/2026):** wiki `viaje-del-espacio` + índice con frases puente + CMB antes de F1–F6; bloques «siguiente escena»; herencia §3 amplitud TUL↔TUEP; Informe §1.0 + resumen viaje; `#camino`→viaje/Cascada; labels SCALE_LODS + HUD; rebuild 102 págs.
- **Cascada hiperespacio (07/12/2026):** rayos finos; enciende con mucho zoom en átomo (~10⁻¹¹·⁵), no al entrar; átomo se oculta tras gapProg; `?v=cascade-planck-wide2`.
- **Cascada fin Planck (07/12/2026):** tren crece/desaparece → **solo panal amplio** zoom continuo → 2–3 disfenoides; `?v=cascade-planck-wide2`.
- **Cascada look+Planck (07/12/2026):** dwell + arrastre lento; ACES; sol + sombras; textura suelo bosque aclarada (`cascade-forest11`).
- **Cosmología de red v1.8 (07/12/2026):** demo P1–P5 en kernel `cosmosPerturb.js` / `runPerturbDemo` (anillo 1D, sello PEDAGOGIA); 114 tests; wiki CMB §13. Abierto: esfera 2D, \(f_e\) de red, ligadura post-elástica.
- **Cosmología de red v1.7 (07/12/2026):** programa perturbaciones P1–P5; SVG `eq-cl-program`; wiki CMB §12.
- **Cosmología de red v1.6 (07/12/2026):** D2d — \(\kappa_H\neq\kappa_{\mathrm{LF}}\), knob libre \(\mathcal{O}(1)\) (demos \(\kappa_H=1\)); balance D2a–d **cerrado**; SVG `eq-d2d-kappa`; wiki CMB §11.
- **Cosmología de red v1.5 (07/12/2026):** D2c — continuo \(\mathbf{k}=0\) de Eq.6 ⇒ \(\partial_\tau^2\bar\psi=0\) (o péndulo SG); **no** \(H^2\propto\rho\); D1 degradado a ansatz pedagógico; SVG `eq-d2c-k0`; wiki CMB §10.
- **Cosmología de red v1.4 (07/12/2026):** D2b dilución — Eq.6 no conoce \(a\); R1 ⇒ \(a^{-3}\) (nudos OK; trenes no); R2 ⇒ \(\rho_\gamma\propto a^{-4}\) por diccionario §3.4; R3 desaconsejado; SVG `eq-d2b-dilution`; wiki CMB §9.
- **Cosmología de red v1.3 (07/12/2026):** D2a \(E_B[\psi]\)=`elasticEnergy`, \(\hat\rho_\psi=E_B/(N\rho_0)\), dos sectores (ondas≠nudos); \(f_e(a)\) logística; ejemplo algebraico \(\tau_{\mathrm{dec}}\) (no \(z\sim1100\)); SVG `eq-e-psi-block`; wiki CMB §8.
- **Cosmología de red v1.2 (07/12/2026):** \(\Gamma_{\mathrm{int}}=n_e\sigma_{\mathrm{eff}}c\), criterio \(\tau_{\mathrm{dec}}\), profundidad óptica; mapa D2a–D2d; cadena \(a\to H\to\Gamma\to\tau_{\mathrm{dec}}\).
- **Cosmología de red v1.1 (07/12/2026):** dilución D0 + ansatz D1 \(H^2=\kappa^2\hat\rho\) (un knob); wiki CMB §7.
- **Cosmología de red v1 (07/12/2026):** nota `Cosmologia_red_escala_efectiva_v1` — \(L=a(\tau)\chi\ell_P\), rojo \(1+z\), desacoplo \(\Gamma_{\mathrm{int}}\) cualitativo; wiki CMB ampliada.
- **Wiki CMB + cosmología de red (07/12/2026):** ficha `cmb-cosmologia-red` ES+EN; CMB = cota isotropía / programa abierto; \(a(\tau)\) efectivo sin \(\dot x_v\neq0\); rebuild 100 páginas.
- **Wiki F6 actualizada (07/12/2026):** apartado 11 ES+EN + velocidad-luz + SVG `f-f6-frame`; misma c ≠ no-marco; Doppler vs isótropa; rebuild 98 páginas.
- **F6 vistas separadas (07/12/2026):** reposo = Doppler (azul comprime delante del movimiento, rojo estira detrás, expansión a c); dual = ondas isótropas misma c sin Doppler; `?v=f6-views4`.
- **F1–F5 hero visuals (07/12/2026):** SVGs 880×420 didácticos (resonador/red, GRB+fantasma LIV, Holometer vs ẋ_v=0, h₊/hₓ/escalar, BMV φ); layout `falsify-hero`; sync en vivo con sliders; `?v=f1f5-hero1`.
- **F6 Doppler vista reposo (07/12/2026):** colores discretos alejarse=#ff3b4a / acercarse=#2f9bff + scaleX estira/comprime sync al movimiento; misma rx 16→100/2.4s que lab reposo; botones «Ojos lab reposo» / «Los dos labs» compactos y marcados; default vista = rest; `?v=f6-doppler2`.
- **F1–F6 sidebar (07/12/2026):** sidebar left + chips estilo otras sims; controles en bridge-sub; F6 lab reposo+nave emiten ondas con la misma c (mismo expand).
- **F6 mecanismo β (06/12/2026):** copy/cadena 1·malla ingenua (c±v) → 2·instrumentos nave (ν/ν₀,L/L₀) → 3·lectura c; misma c = metros/relojes dependen de β, no prueba anti-marco.
- **F6 layout grande (06/12/2026):** hero SVG 880×420 a ancho completo; medidores HTML `Lab reposo mide c = Lab nave mide c`; caption fuera del SVG (sin corte); modos misma-c vs viento.
- **F6 consola ilustrativa (06/12/2026):** foco móvil + ondas en todas direcciones; copy: medir c ≠ niega marco oculto; modos invisible vs viento detectable; β anima el recorrido.
- **Purge marca Espura (06/12/2026):** copy/reports/wiki/PDFs/outreach → TUEP/TUPS; `Informe_Cientifico_General_TUEP.*`; `informe-tuep.pdf`; `comparacion-tuep-…`. Quedan solo rutas técnicas (carpeta, vercel.app, email/GitHub).
- **Informe §16 criterios de victoria (06/12/2026):** E1–E4; árbitro §8; PDFs regenerados (`Informe_Cientifico_General_TUEP.pdf`, espejo `web/public/informe-tuep.pdf`).
- **SEO técnico (06/12/2026):** `robots.txt`, `sitemap.xml` (+ builder), OG/Twitter/canonical/hreflang/JSON-LD en landing+wiki+sims, `og-default.png`, `?lang=en` en i18n, headers Vercel. No garantiza ranking #1.
- **Ficha filosofía «Sentido humano» (06/12/2026):** ES+EN `sentido-humano` (fondo/figura); índice + glosario.
- **Ficha filosofía «¿Por qué existe el Espacio?» (06/12/2026):** ES+EN `por-que-el-espacio` (+ § «siempre»); FAQ q3; rebuild wiki.
- **Pipeline G_eff completo (06/12/2026):** ρ gauss/top-hat multi-celda · ajuste imagen Dirichlet (1/r−1/R) · factor Green k calibrado en ref. fija · barrido capas×r_core en CONST; dual G_eff crudo (~65%) / empalmado (~0.9–1.1); malla 3D pintada; sin forzar 100%.
- **Malla 3D pintada + gap G_eff (06/12/2026):** vista Three.js en CONST (`sequestrationMeshView.js`) colorea disfenoides por ψ del Poisson + núcleo ρ.
- **Secuestrado 3D (06/12/2026):** `sequestration3d.js` — Poisson grafo cara–cara; G no entra; hueco = discretización/borde/ρ.
- **G_eff honesto (06/12/2026):** compara A medida vs A necesaria; fórmula *puede* dar G_lab si el pozo es hondo.
- **Constantes UI v2 (05/12/2026):** G_eff vs G_lab explicado; SVGs geff/glab + pozo; fix plotLinear.
- **F1–F6 copy claro (05/12/2026):** panel con columnas Lo medido / TUEP / Estado; CONST glosario h·G·ℓ_P + contraste SI; detalle técnico en `<details>`.
- **Lab G_eff (05/12/2026):** kernel `geffExtract.js` + tests; panel CONST consola (slider nudo, curva −δP vs A/r, G_eff/h_eff lat); wiki constantes ES/EN nota lab; conversión SI declarada circular.
- **Responsive consola móvil (04/12/2026):** ajuste de `web/simulations/panel.css` en barra de escalas (meta + carrusel de chips) para tablet/móvil: anchos mínimos más compactos, orden más estable de badges y scroll horizontal táctil más fluido/safe-area-aware.
- **FAQ q38 escala átomo↔sistema solar (04/12/2026):** añadida analogía explícita de tamaño del disfenoide (orden femtómetro/nuclear) en ES+EN, enfatizando que la red discreta debe ser mucho más fina que la escala atómica.
- **AH propuesta afinada (04/12/2026):** mapa exterior=`spacePressure`; drift∝g/under; pozo con nudo ± atrapado; bandas zona; HUD zona/P/α/n; tests 93.
- **AH honestidad interior (04/12/2026):** sin observación oficial más allá del horizonte; sello HIPÓTESIS·TUEP.
- **AH exterior+pozo (04/12/2026):** zona E; refracción; cruce ↓; pozo teñido; tests 92.
- **AH pozo + trenes ± (04/12/2026):** `injectHorizonTrain`; κ dirigida + advección ↓; captura irreversible.
- **AH malla △ + horizonte techo (04/12/2026):** triangular (6 vecinos); leapfrog L+A; hub/viz cableados.
- **Núcleo numérico / Core (04/12/2026):** UI deja de decir «Kernel»; nav ES **Núcleo** / EN **Core**; hub+viz con `#site-header` general; badge/camino/footer/FAQ/search-index alineados. Ruta URL `/kernel/` se mantiene.
- **AH 2D exacto (04/12/2026):** campo Eq.13–16 + leapfrog; panel izquierdo; HUD P/α/n/ν; fidelity `macro:well` EXACTO / 3D PARCIAL.
- **Enlace núcleo (04/12/2026):** hub `simulations/tuep-kernel/index.html` en `/kernel/`; symlink `web/kernel`; nav + camino 4 + footer + badge consola; viz Maxwell·h₊; FAQ/wiki 12.
- **Maxwell de red + shear (04/12/2026):** `maxwellLattice.js` P1–P4 + `shearWave.js`; tests 82/82; `MAXWELL_PROGRAM` en predictions; demo consola Puentes · Maxwell (E,F / h₊); FAQ q35–37; wiki 10/12 + bell honestidad kernel≠cierre; informe §7.6/§10; átomo copy nudo vs tren libre; wiki HTML + search-index rebuild.
- **Checklist wiki/web/teoría (04/12/2026):** glosario complete ES+EN; PureSpace barrido one-pagers/firma; PDF `\ell`+𝒯 sanitizados; §07–12 contraste informe; Lorentz post-P6 explícito; uni.t5 sin superioridad; F1–F6 hueco en label; rebuild wiki HTML+PDF + one-pagers; push/redeploy.
- **Sims UI quiet (04/12/2026):** sidebar sin «En pantalla»/leyenda/toast/tour permanente; una frase en Ahora + franja de colores; chips con miniatura; números plegados. Planck travel/radial/stand = leapfrog EXACTO.
- **Sims fidelidad trenes EXACTO (04/12/2026):** travel/radial/stand usan leapfrog cara–cara (`injectWaveTrain` / Gaussian / `injectStandingWave`); sello EXACTO; coil = METÁFORA GPU. Átomo ψ multipunto; AH α en tick; Cascada Planck+bosque; título consola TUEP.
- **Cierre huecos web/wiki/sims (04/12/2026):** PureSpace residual (search/sims title/uni.t5); glosario fuera de stub ES+EN; F1–F6 cota vs predicción; PDF banner TUEP/TUPS; wiki rebuild.
- **Toque académico web (04/12/2026):** Source Serif 4 (display/brand) + Source Sans 3 (cuerpo); Outfit retirado del chrome; acento cian-slate primario / ámbar solo CTA·disfenoides; hero/header más quietos (onda atenuada, sin top-line-drift); CTAs menos pill; wiki rebuild + `?v=acad1` / hash CSS.
- **Sin marca-producto (04/12/2026):** PureSpace retirado de hero/nav/i18n/wiki/outreach; lead = TUEP/TUPS + «investigación independiente». URL/host/carpeta pueden seguir rutas históricas `tuep` hasta renombrar.
- **Ilustraciones wiki pase amplio (04/12/2026):** auditoría de densidad; huecos en filosofía/consenso/contraste/SpaXium cubiertos (nuevos: `eq-me-vs-tuep`, `eq-me-open`, `eq-ether-vs-substance`, `eq-determinism-layers`, `eq-lorentz-layers`, `eq-three-registers`, `eq-presente-film` + reuso). Rebuild 90 páginas. Índice/glosario siguen sin figs (no hace falta).
- **Ilustraciones contraste LQG/CDT (04/12/2026):** ficha `tetraedros-gravedad-cuantica` ES+EN con 4 esquemas nuevos (`eq-tetra-compare`, `eq-lqg-spinnet`, `eq-regge-cdt`, `eq-crystal-lorentz`) + espectro área; wiki rebuild; figs más anchas (`max-width: 36rem`).
- **Pase anti-gurú copy (04/12/2026):** hero/meta/candidato/estatus ES+EN → hipótesis de trabajo + examen crítico (sin «mejor candidato» ni «teoría de unificación» en lead); one-pagers PureSpace/TUEP·TUPS; firma+emails PureSpace; borradores outbox regenerados. Física intacta. **No enviar** hasta OK humano.
- **Ilustraciones ámbar (04/12/2026):** en `web/img/illustrations/` + `web/wiki/img/` restaurado acento `#d4a35a` (antes slate `#8aa4b5` del pase sobrio); cian estructural `#7eb6c9` conservado. CSS `--accent` sigue `#c4a06a`.
- **Wiki voz ES+EN completa (04/12/2026):** 90 MD (45 ES + 45 EN) reescritos — prosa más natural, mirada llana, menos fórmulas tempranas; PureSpace + TUEP (ES) / TUPS (EN); sin TUEP en cuerpo EN; HTML regenerado (90 páginas).
- **Wiki voz EN lotes:** axiomas+índice+glosario; apartados 01–12; consenso/contraste/filosofía/SpaXium.
- **Wiki voz ES:** misma barra (`I-sustancialidad`); fix listas HTML en `lib_md.py`.
- **Look sobrio (04/12/2026):** tokens slate-cyan (`#8aa4b5` / `#6f93a6`); sin Turret/ámbar litúrgico; tet estático; onda título fría; wiki+panel alineados; SVGs de acento actualizados.
- **Rebrand PureSpace (04/12/2026):** web hero/header/i18n/FAQ; ES=TUEP, EN=TUPS; PDFs/wiki legacy aún pueden decir TUEP.
- **Informe Científico General** (sin v3.1): §6.5 mecánica, §7.5 dualidad/rejilla, §8.5 orbital/carga, §12.1 Lorentz, §16 P₀≠QFT; PDF regenerado.
- **Buscador global:** header (`site-search.js?v=fuzzy1` + `search-index.json`); fuzzy/sinónimos (p. ej. «plank»→Planck, tiempo de Planck→Δτ/ciclos); rebuild `wiki/build_search_index.py`.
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
1. Esfera 2D / HEALPix pedagógico, o esbozo de ligadura global post-elástica; \(f_e\) sigue input
2. Estabilizar k Green con derivación geométrica (sin calibrar a A_need) si se quiere menos «empalme»
3. Cablear operadores DEC Maxwell al panal de disfenoides (post lab cúbico/cadena)
4. Outbox outreach solo con OK humano
5. `git push` + redeploy cuando haya commit explícito
