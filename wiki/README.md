# Wiki Espura / TUEP

Fuente en Markdown (`wiki/`) → HTML estático (`web/wiki/`) + PDF por entrada + PDF completo (`web/wiki/pdf/`).

> Estatus: hipótesis formalizada. No constituye validación empírica.

## Generar

```bash
python3 wiki/build_wiki.py
python3 wiki/build_pdfs.py
```

Requisitos PDF: `fpdf2`, `matplotlib` (fórmulas) e ImageMagick `convert` (figuras SVG→PNG).

```bash
python3 -m pip install --user --break-system-packages fpdf2 matplotlib
# ImageMagick: convert (apt: imagemagick)
```

Salida: `web/wiki/pdf/<slug>.pdf` (cada apartado) y `web/wiki/pdf/Espura_TUEP_Wiki_completa.pdf` (wiki entera; también en `pdf/en/`).

## Editar

1. Modifica el `.md` correspondiente bajo `wiki/` (o crea uno nuevo).
2. Registra la entrada en `wiki/_meta.yaml`.
3. Vuelve a ejecutar los builds.

## Estilo (obligatorio)

- **Ideas primero.** Expón el concepto directamente. No abras con «X dice que…».
- **Atribución al final.** Fuentes de inspiración, antecedentes históricos y estatus peer-review van en **Referencias**.
- **Tono:** académico y sobrio, pero legible; «La idea simple» debe bastar en la primera pasada.
- **Fórmulas + figura.** Tras cada `$$…$$`, coloca de inmediato `![…](…svg)` y un pie en cursiva. El build empareja fórmula y gráfico en un bloque `.formula-viz` (lado a lado en escritorio).
- **Hipótesis vs consenso.** Distínguelos en tablas y en el banner de estatus.
- Plantilla: `_templates/entry.md`.

## Grupos

| Grupo | Contenido |
|-------|-----------|
| axiomas | I–VI |
| apartados | 01–12 |
| consenso | Modelo Estándar hoy (física aceptada) |
| contraste | TUEP frente a física aceptada / experimentos |
| spaxium | fuentes citadas / atribución (no afiliación) |
| meta | índice, glosario |
