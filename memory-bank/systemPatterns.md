# System Patterns — TUEP / TUPS (carpeta histórica Espura)

## Arquitectura del repositorio
```
Espura/
  memory-bank/     # contexto persistente del agente
  reports/         # informes formales (scientific/, drafts/)
  simulations/     # demos y motores numéricos
  studies/         # investigación parcial (defense/, …)
  wiki/            # fuente Markdown de la wiki + builds
  web/             # sitio de divulgación (+ web/wiki/ generado)
  docs/            # guías internas
  assets/          # figuras y referencias binarias
```

## Wiki
- Fuente editable: `wiki/**/*.md` + `wiki/_meta.yaml`
- Build: `python3 wiki/build_wiki.py` → `web/wiki/pages/` + índice
- PDF: `python3 wiki/build_pdfs.py` → `web/wiki/pdf/<slug>.pdf` + `Espura_TUEP_Wiki_completa.pdf` (fórmulas vía mathtext)
- Una URL por apartado; KaTeX + demos opcionales; estatus hipotético obligatorio

## Patrones de contenido
- **Separación de estatus:** cada documento etiqueta `hipótesis | borrador | para comité | archivado`.
- **Préstamo académico explícito:** LQG, Skyrme, Shape Dynamics, gravedad análoga se citan como herramientas, no como aval de SpaXium.
- **Geometría canónica:** ladrillo = **disfenoides tetragonal**.
- **Dinámica:** malla rígida; solo tensión/distensión en caras y aristas.
- **Unificación:** un tensor \(\sigma_{ij}\) (presión + \(h_+\), \(h_\times\) + modos dipolares).

## Patrones técnicos (web / sim)
- **Dos capas:** consola Three.js (`web/simulations/`) = pedagogía; `simulations/tuep-kernel/` = números + tests + viz 2D (`/kernel/viz/`). Meta: cada sim Three.js con módulo fiel en el kernel (`ROADMAP.md`). No sustituir una por la otra.
- Simulaciones interactivas: preferir canvas/WebGL embebible en `web/`.
- Informes: fuente HTML/Markdown → PDF; conservar `.html` y `.md` editables junto al PDF.
- No mezclar código de simulación dentro de `reports/`.
