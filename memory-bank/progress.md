# Progress — Espura

## Qué funciona
- [x] Repo `Projects/Espura` con git
- [x] Memory bank completo
- [x] Informes v3/v3.1 en `reports/scientific/` (revisión 30/11/2026: marca Espura + §1.5 candidatura)
- [x] Borradores v1/v2 en `reports/drafts/`
- [x] Web pública **Espura** con recorrido didáctico (axiomas, cuantización, luz/gravedad)
- [x] PDF servible en `web/public/informe-tuep-v3.1.pdf`
- [x] Stubs de simulations/ y studies/
- [x] README, AGENTS.md, WORKFLOW, .cursorrules
- [x] Consola admin de simulaciones (`web/simulations/`)
- [x] Landing bilingüe ES/EN (`web/i18n.js`)
- [x] Demo trenes de onda embebida (~8k) en landing con fórmula en vivo por ciclo τ
- [x] Consola reducida a malla de espacio
- [x] Consola ondas 3 escalas (sin sidebar; serpentín / orbitales / gwaves)
- [x] Honeycomb disfenoides acoplados cara–cara (`js/honeycomb.js`)
- [x] Átomo por ondas p(+)/n(−) + Ψ (sin partículas puntuales)
- [x] Agujero negro, materia oscura, ondas gravitatorias
- [x] Fórmulas en vivo (KaTeX) en cada sim
- [x] Malla global persistente configurable (25k–2M) `worldMesh.js`
- [x] Campo GPU por sim sin reconstruir tetraedros
- [x] Átomo / ondas / gravedad / BN / MO / gwaves sobre la misma red
- [x] Ilustraciones SVG en landing (`web/img/illustrations/`: ax-1…6, idea-1…4, q-discrete, eq-master)
- [x] Tipografía base web 112.5%; axiomas I–VI redibujados (didáctica + tamaño)
- [x] Wiki Espura (`wiki/` → `web/wiki/`, 30 HTML + PDF por entrada)
- [x] Mini-demos wiki (mesh, tension, wave, gravity, knot)

## Fuente SpaXium
- [x] `docs/Spaxium.txt` — edición «Completo y Ordenado» sin cromo de Scribd (~3.4k líneas). Estatus: referencia hipotética, no formalismo TUEP.
- [x] Wiki fuentes: ontología, hexa-numérico (H-hexa), herencia/mapa de huecos, límites (ES+EN, complete)
- [x] Rebuild wiki (fuentes SpaXium + sección ME consenso)

## En curso
- [x] Dossiers de defensa `studies/defense/` (axiomas I–VI + apartados 01–12, guión+memoria)
- [x] Export PDF batería (`build_pdfs.py` → completa + 36 piezas + espejo web)
- [x] Wiki PDF: fórmulas tipográficas + PDF por apartado + PDF completo ES/EN
- [x] Wiki física de contraste completa + sin «SpaXium vs TUEP»
- [x] Pedagogía wiki completa: camino + «La idea simple» (axiomas/apartados ES+EN)
- [x] Wiki comparación exhaustiva Espura ↔ Modelo Estándar (ES+EN)
- [x] Wiki correlación Espura ↔ Newton · Planck · Maxwell · Einstein (ES+EN)
- [x] Wiki: fórmulas largas sin scroll horizontal (columna + zoom KaTeX + ?v= cache-bust)
- [x] Wiki sección **Modelo Estándar (consenso)** (3 páginas ES+EN); contraste = grupo 4
- [x] Wiki tono académico (ideas primero; atribución en Referencias); `.formula-viz` + SVGs hexa/onda/dispersión
- [x] Axioma III + apartado 09: SVGs Presente / τ / dilatación v·g emparejados con fórmulas (ES+EN)
- [x] Fórmula+figura en **todas** las entradas con `$$` (axiomas I–VI, apartados 01–12, contraste, consenso; ES+EN)
- [x] SVG data-driven alineados a cada fórmula (plots numéricos) + demos gravedad/dilatación con datos
- [x] Variedad visual wiki: SVG específicos por formulación (anti-reuso genérico) + contraste Newton–Planck–Maxwell–Einstein con figuras propias; rebuild HTML/PDF ES+EN
- [x] Consola F1–F6: modelos matemáticos interactivos (F1/F2/F4 calculadoras; F3/F5/F6 huecos declarados) + wiki §11 banco de modelos ES+EN
- [x] F1–F6 fichas de validación + ilustraciones animadas (sims + wiki) + esquema de contraste
- [x] Ficha constantes h, G, ℓ_P (estatus + pipeline hipotético) wiki ES/EN + consola
- [x] Wiki grupo **Filosofía / ontología** (6 fichas ES+EN + `ph-layers`; paso 7 del índice)
- [x] Wiki contraste **Tetraedros en GQ** (LQG / Regge / CDT / Irwin vs disfenoides rígido; ES+EN + landing `#fuentes`)
- [x] Ruta **Lorentz efectivo + σ** (nota + wiki + §12.1 informe v3.1 + PDF; unificación local vs vacío isótropo)
- [x] Sim **mecánica de red** (elasticMesh + consola multiacceso + nota PDF)
- [x] Mecánica v1.1 documentada: nota + wiki 03/Lorentz/Presente + informe §6.5 + PDFs (03/12/2026)
- [x] Consola guide1 + FAQ q19–q24 (tour, live fold, colores, toast)
- [x] Contacto landing → SQLite (`data/contact.db`) + `serve.py` / `scripts/list_contacts.py`
- [x] Sim AH: zooms 2D/3D independientes; lapso α en horizonte 2D; RT lente 3D esquemático (`horizonWell.js`)
- [x] Escala Puentes TUEP: tope c, dilatación τ, σᵢⱼ, entrelazo, materia oscura (`tuepBridges.js`)
- [x] Puentes +4: inercia E=𝒯·c², Michelson–Morley, cascada escalas, h₊/hₓ+detector (F2)
- [x] Puentes · Universo: contraste expansión a(τ) vs red fija indefinida (frente abierto, no predicción)
- [x] Consola: chrome de escalas (pasos 1–5) + sidebar por bloques (Ahora/Acciones/Opciones/Leyenda/En vivo)
- [x] Móvil web/consola: nav drawer sitio + layout apilado sims (≤720) + F1–F6 scrollable
- [x] Predicciones diferenciales P1–P3 + informe breve para árbitro v1 (`reports/scientific/` + `web/public/reports/`)
- [x] PDF tipográfico paquete árbitro (`reports/scientific/build_referee_pdfs.py`)
- [x] Pack outreach comité (`docs/outreach/` + one-pagers ES/EN PDF + enlaces landing)
- [x] Automatización outreach dry-run (`docs/outreach/automation/`: contacts + prepare/send; sin envío hasta confirmación)
- [x] Nota dispersión 3D v1: sin LIV lineal bajo centrosimetría (P1 reforzada)
- [x] F3 P4/P4b (S_x=0 + cota S_L) y F5 P5/P5b (fase BMV newtoniana)
- [x] F6 P6–P6c (Lorentz efectivo / χ Kuhn / umbrales SME) — contrato experimental; emergencia aún no teorema
- [x] Kernel numérico `simulations/tuep-kernel/` (Eq. 7, Prop. 2, onda 1D, `npm test` 14/14) — auditable; Three.js intacto
- [x] Viz 2D del kernel (`/kernel/viz/`) + ROADMAP fidelidad sims Three.js
- [x] Kernel 0.2.0: falsify←kernel, Eq.13–16, E=𝒯c², σ, malla 2D
- [x] Kernel 0.3.0: disfenoides (=honeycomb), átomo RₙℓYℓₘ, Bell/CHSH
- [x] Kernel 0.4.0: cosmos + collide; cableado seguro consola↔kernel (números)
- [x] Kernel 0.5.0: FIDELITY — Eq.7→shaders; tuepBacking; HUD/strains/Bell/MO
- [x] Átomo cáscara/ángulos + AH α desde kernel; sello EXACTO/PARCIAL/METÁFORA en UI
- [x] σ · 4 fuerzas: Eq.12 + faceStressPattern + disfenoides en Puentes; trenes/átomo sellados PARCIAL (no cascada cara–cara)
- [x] Cascada narrativa Powers of Ten (planeta…Planck) + HUD Canvas; 58 tests
- [x] Cascada **origen flotante** continuo (un modelo anidado; `cascadeWorld`/`Bio`/`Micro`/`Terrain`; sin placas)
- [x] Cascada como escala #1 **Visión Global** (`#global`)
- [x] Cosmo didáctico: filamentos universo → cúmulo → galaxia espiral (barra/polvo/HII) → solar (`cascadeCosmos.js`)
- [x] Zoom galaxia→Sol→Tierra–Luna: `solarDivePath` + LOD solar (corredor, órbitas, Luna) + anclas `solar_in`/`earthbound`/`moonbound`
- [x] Tierra opaca Blue Marble (globo + clipmap polar cerca); Planck serpiente solo cerca de ℓ_P
- [x] Cascada: tensión Eq.13–14 solo Tierra–Luna, look Macro·2 cuerpos (`cascadeTension.js`) + HUD P_esp/|g|
- [x] Filamento universo→galaxia = pared Voronoi; LOD detalle = nudos en el filamento (no bola NFW)
- [x] Puente galaxia→Sol: LOD campo estelar + anclas stellar_arm / stellar_near
- [x] Ritmo Tierra–Luna Cascada: dwell reducido (`cascade-em-pace2`)
- [x] Cascada LOD átomo = `atomField` (misma sim); núcleo sin bolitas RGB
- [x] Amazonia sin disco; átomo más pequeño; Planck malla crece + tren ondas (`cascade-amazon-planck1`)
- [x] Export Cascada → Blender (JSON/GLB + `setup_vision_global_short.py` stages/visibilidad/Short)
- [ ] Completar stub wiki del glosario
- [ ] Cascada cara–cara de tensión (trenes → EXACTO); muestreo ψ átomo en más puntos
- [ ] Pulir suelo bosque / contraste malla Planck en Cascada

## Pendiente
- [ ] Push + redeploy Vercel para publicar one-pagers en espura.vercel.app
- [ ] Envío manual del pack outreach (gmail; no automatizar spam)
- [ ] Ampliar informe (BN, materia oscura) si se pide
- [ ] Demostración fina χ=0 / A_L / diccionario SME (trabajo post-P6)
- [ ] Commit (esperar petición del usuario)

## Issues conocidos
- Sims del panel son didácticas (no motor físico completo); el kernel aporta reproducibilidad de fórmulas, no validación empírica
- Muro teórico MQ multipartícula / Lorentz (F6)
- PDFs wiki: algunos glifos matemáticos (ℓ, 𝒯) faltan en DejaVu → revisar sanitización
- Apartados 07–12 incluyen lecturas críticas propias del agente; contrastar con informe v3 antes de comité
