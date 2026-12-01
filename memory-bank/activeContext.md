# Active Context — Espura

## Foco actual
Paquete árbitro F1–F6 con predicciones P1–P6c en PDF. F6 ya tiene contrato experimental (emergencia aún hipotética, no teorema).

## Decisiones activas
- Carpeta en disco: `/home/erebror/Projects/Espura`
- Marca / proyecto: **Espura**
- Formalismo: **TUEP** (Teoría Unificada del Espacio Puro); ladrillo = disfenoides tetragonal
- SpaXium / Mágnum Astron = fuentes citadas, no marca
- Informe canónico: v3.1 en `reports/scientific/`
- **Una sola malla** (`worldMesh.js` + `lattice.js`): InstancedMesh BCC esférico; ẋ_v=0
- Campo = uniforms/shader (`FieldMode`); dinamicas solo tensión/distensión
- **Consola UI:** sidebar + canvas; 5 escalas (Planck / átomo / macro / **Puentes TUEP** / F1–F6); chips en rejilla
- **F1–F6 datos:** curvas analíticas TUEP + cotas consenso (orden de magnitud) + placeholders donde falta predicción propia — no afirmar validación
- FieldMode.WAVE_SERPENTINE=8; ATOM con uM + heatmap densidad; colorMode

## Reciente
- Fix idioma navbar: `i18n.js` no cargaba (coma faltante en `src.1.d` ES) + delegación de clicks ES/EN
- **F6 P6–P6c:** Lorentz efectivo, SME/dirección, χ=0 Kuhn (`F6_Lorentz_quiralidad_v1` + PDF)
- **F3/F5** P4–P5b; dispersión 3D; P1–P3; informe breve — `web/public/reports/` (6+ PDFs)
- Consola/wiki §11 y landing §informe al día
- Enlace público GitHub (`JuanRuiz-erebror/espura`) para clonar el repo: hero, footer e icono en header
- Móvil: header con menú hamburguesa (≤860px); consola en columna (canvas arriba / sidebar abajo); scroll de página; chips/leyenda/F1–F6 y tipografía reajustados
- Átomo: leyenda/HUD/eq en vivo alineados a SpaXium (núcleo=ondas enrolladas; e⁻=trenes abiertos; carga=tensión del Espacio)
- Puentes · Universo: espacio cuantizado inmóvil; z por recesión en la red; contraste consenso opcional
- Fix labels 3D (escala mundo; ya no tapan el canvas)
- Consola UI: barra escalas 1–5 + sidebar por bloques
- BH zooms 2D/3D; lapso α; RT esquemático

## Siguiente
1. Completar glosario wiki (sigue stub; incluir términos de filosofía)
2. Trabajo fino F6: demostrar/refutar χ=0 estable; calcular A_L; diccionario SME
3. Simulación numérica Prop. 2 (reloj en malla) opcional
4. Commit cuando el usuario lo pida
