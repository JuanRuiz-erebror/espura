# Active Context — Espura

## Foco actual
Aclarar fidelidad: trenes/átomo **no** son aún cascada σ cara–cara; el diagrama de esfuerzos → 4 fuerzas vive en **Puentes · 4 fuerzas** (disfenoides + Eq.12 + §10.2).

## Decisiones activas
- Carpeta en disco: `/home/erebror/Projects/Espura`
- Marca / proyecto: **Espura**
- Formalismo: **TUEP** (Teoría Unificada del Espacio Puro); ladrillo = disfenoides tetragonal
- SpaXium / Mágnum Astron = fuentes citadas, no marca
- Informe canónico: v3.1 en `reports/scientific/`
- **Dos capas de sim:** (1) `web/simulations/` + Three.js / `fieldMesh.js` = didáctica; (2) `simulations/tuep-kernel/` = fórmulas + tests Node (no validación empírica)
- **Una sola malla** en consola (`worldMesh.js` + `lattice.js`): InstancedMesh BCC esférico; ẋ_v=0
- Campo = uniforms/shader (`FieldMode`); dinamicas solo tensión/distensión
- **Consola UI:** sidebar + canvas; 5 escalas (Planck / átomo / macro / **Puentes TUEP** / F1–F6); chips en rejilla
- **F1–F6 datos:** curvas analíticas TUEP + cotas consenso (orden de magnitud) + placeholders donde falta predicción propia — no afirmar validación
- FieldMode.WAVE_SERPENTINE=8; ATOM con uM + heatmap densidad; colorMode
- **Honestidad ondas:** PARCIAL = Eq.7 exacta en params; dibujo = campo continuo, no σ por cara

## Reciente
- **Visión Global en landing** (`#vision`): iframe embed `simulations/?embed=1#global` tras Empieza aquí; lazy-load; chrome mínimo.
- **Planck lento + bosque directo + tipografía** (`cascade-pace-forest1`): frena cerca de ℓ_P; Tierra→bosque→árbol→hoja monótono (mismo azimut); fuentes HUD más grandes.
- **HUD escala + átomo→Planck rápido** (`cascade-hud-fast1`): línea fija de escala (nombre + L_view); barra progreso rediseñada.
- **Planck visible + Cascada lenta** (`cascade-planck-slow1`): fix `engine.world.visible` tras Cascada (sim tren de ondas); malla crece desde ~1e-24 m.
- **Cascada polish4**: sin haz brillante en web cósmica (quitar densificación pared héroe / solape filamento en mapa universo); pared héroe = mismo look Voronoi.
- **Cascada polish2**: universo lento→filamento; solar Sol+órbitas sin halo; bosque=verde Amazonia; puente árbol→hoja; átomo→Planck más rápido con malla mote→encuadre.
- **Cámara Cascada continua** (`cascade-cam-smooth1`): slerp anclas + filtro temporal + buceo log₁₀ lineal (sin plateaus).
- **Fix Planck/átomo Cascada** (`cascade-planck-fix1`): smoothstep invertido hacía el tren Planck permanente y ocultaba el átomo; malla solo cerca ℓ_P; átomo Cascada visible otra vez.
- **Planck crece + Amazonia verde** (`cascade-planck-grow1`): malla mote→pantalla; fondo bosque verde Amazonia.
- **Amazonia + átomo + Planck** (`cascade-amazon-planck1`): sin disco selva; átomo más pequeño/fade-in; malla disfenoides + WAVE_SERPENTINE.
- **Átomo Cascada = sim átomo** (`cascade-atomfield1`): embed `atomField` en LOD átomo; núcleo = ondas enrolladas (sin quarks RGB).
- **Filamento, no bola** (`cascade-filament3`): universo→filamento→zoom con galaxias-nudo→galaxia; LOD «cluster» = detalle del filamento (sin NFW esférico).
- **Export Blender Visión Global** (`cascade-blender1`): chip Export → JSON+GLB; `setup_vision_global_short.py` monta stages+visibilidad+render Short.
- **Tierra–Luna más ágil** (`cascade-em-pace2`): menos dwell en `diveSpeedAt` + peso EM ~1.45 (antes 3.8 / 0.12×).
- **Tierra→bosque** (`cascade-amazon1`): globo orientado a Manaus (UV Three.js); sin disco verde orbital; bosque 3D solo bajo ~400 m.
- **Ritmo Cascada** (`cascade-pace1`): Space=play/pausa; cúmulo con menos galaxias-nube; encuadre EM lateral.
- **Cosmic web v2** (`cascade-web2`): filamento héroe = pared Voronoi existente; cúmulo solo partículas NFW; puente estelar galaxia→Sol (anclas stellar_arm/near).
- **Tensión solo Tierra–Luna** (`cascade-tension-em1`): sin halo azul filamento universo→cúmulo; campo P/P_esp estilo Macro·2 cuerpos únicamente en escala Tierra–Luna.
- **Suelo bosque Amazonia** (`cascade-floor1`): textura hojarasca/musgo bajo árboles; shader polar fuerza selva en buceo y quita haze azul; globo se funde al acercar.
- **Zoom solar** (`cascade-solar4`): anclas `solar_in` → `solar` → `earthbound` → `moonbound` → planeta; LOD con corredor Sol→Tierra, Tierra–Luna proxy, polvo zodiacal. Hipotético/comprimido.
- **Visión Global = escala #1** (`#global`): universo (Voronoi) → **filamento héroe** (tubo far→home) → cúmulo elongado → galaxia → solar → Tierra → … → Planck. Tensión Eq.13–14. Play/Pausa. Hipotético.
- Planck: malla disfenoides `WAVE_SERPENTINE` solo cuando celda ≥ ~0.22 u; se puede atravesar.
- UI sin jerga de implementación; 2 cuerpos ~2.4 s
- **σ layout ①|②:** disfenoides | efecto en la red
- Sello fidelidad: trenes/átomo/gwaves → PARCIAL; cascada → PARCIAL (procedural, no calibrada)
- **Kernel 0.5.0 / FIDELITY:** `omegaSim` → shaders; tuepBacking; HUD/strains/Bell/MO
- Consola bilingüe; F1–F6; wiki/landing; móvil

## Siguiente
1. Legibilidad malla Planck en el buceo final
2. Propagación de onda cara–cara (trenes → EXACTO)
3. Commit cuando el usuario lo pida
