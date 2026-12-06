# TUEP / TUPS

Proyecto de investigación y divulgación sobre el **Espacio como sustancia única** y su formalización **TUEP** (Teoría Unificada del Espacio Puro).

> **Estatus:** hipótesis formalizada para análisis y falsabilidad. No es una teoría empíricamente validada.
>
> **Identidad:** formalismo TUEP/TUPS (sin marca-producto). SpaXium / Mágnum Astron y otras líneas se citan como fuentes o inspiración, no como nombre del proyecto.

## Estructura

| Carpeta | Contenido |
|---------|-----------|
| `reports/` | Informes científicos y borradores |
| `simulations/` | Simulaciones (malla, ondas, átomos, gravedad) |
| `studies/` | Estudios y notas de investigación |
| `web/` | Sitio de divulgación |
| `docs/` | Guías internas del proyecto |
| `assets/` | Figuras y referencias |
| `memory-bank/` | Contexto persistente para el agente Cursor |

## Informe actual

- **v3.1** — `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.pdf`
- Incluye axiomas, disfenoides, unificación por \(\sigma_{ij}\), y mapa MQ (Dirac–von Neumann ↔ TUEP).

## Idea central (una línea)

$$E = \mathcal{T}\,c^2 = \mathcal{T}\left(\frac{l_P}{\Delta\tau}\right)^2$$

Materia, luz y gravedad = tensión / distensión en una red rígida de **disfenoides tetragonales**.

## Cómo trabajar

1. Leer `memory-bank/` al empezar una sesión.
2. Informes formales → `reports/scientific/`.
3. Experimentos visuales → `simulations/` (y embeber en `web/` cuando estén listos).
4. Notas y contrastes → `studies/`.

## Web local

```bash
./serve.sh
# abrir http://127.0.0.1:8765
# wiki:  http://127.0.0.1:8765/wiki/
# sims:  http://127.0.0.1:8765/simulations/
# otro puerto: PORT=9000 ./serve.sh
```

## Licencia / aviso

Material de trabajo teórico y divulgativo. Citar fuentes académicas cuando se usen; SpaXium (Mágnum Astron) es referencia conceptual, no peer-reviewed.
