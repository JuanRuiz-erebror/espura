# Active Context — Espura

## Foco actual
Informe v3.1 revisado (marca Espura, SpaXium=fuente, §1.5 candidatura); PDF regenerado → `web/public/informe-tuep-v3.1.pdf`.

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
- Enlace público GitHub (`JuanRuiz-erebror/espura`) para clonar el repo: hero, footer e icono en header
- Móvil: header con menú hamburguesa (≤860px); consola en columna (canvas arriba / sidebar abajo); scroll de página; chips/leyenda/F1–F6 y tipografía reajustados
- Átomo: leyenda/HUD/eq en vivo alineados a SpaXium (núcleo=ondas enrolladas; e⁻=trenes abiertos; carga=tensión del Espacio)
- Puentes · Universo: espacio cuantizado inmóvil; z por recesión en la red; contraste consenso opcional
- Fix labels 3D (escala mundo; ya no tapan el canvas)
- Consola UI: barra escalas 1–5 + sidebar por bloques
- BH zooms 2D/3D; lapso α; RT esquemático

## Siguiente
1. Completar glosario wiki (sigue stub; incluir términos de filosofía)
2. Cotas diferenciales propias F1–F6 donde falten
3. Commit cuando el usuario lo pida
4. Pulir demos Puentes (malla Planck real en σᵢⱼ si se pide)
