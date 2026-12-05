# Tech Context — TUEP / TUPS (ruta histórica Espura)

## Stack previsto
| Área | Tecnología |
|------|------------|
| Informes | HTML + MathJax → PDF (Chrome headless); Markdown; LaTeX opcional |
| Simulaciones | Consola: JS + Three.js (`fieldMesh.js`) para LOD 3D; Canvas 2D para HUD log Powers of Ten (`cascadeScaleHud.js`). Kernel: Node ESM `simulations/tuep-kernel/` (`npm test`; incluye `maxwellLattice` P1–P4 + `shearWave`). Python/numpy para estudios |
| Web | HTML/CSS/JS; `serve.py` (estáticos + `POST /api/contact`); wiki MD→HTML (`wiki/build_wiki.py`) |
| Contacto | SQLite en `data/contact.db` (gitignored); listar con `scripts/list_contacts.py` |
| Wiki PDF | `fpdf2` + `matplotlib` + ImageMagick (`wiki/build_pdfs.py`): fórmulas + figuras SVG→PNG; PDF por entrada + completa |
| Control de versiones | Git |
| Agente | Memory bank + `.cursorrules` |

## Entorno
- Ruta del proyecto: `/home/erebror/Projects/Espura`
- Informes previos también en `~/Documentos/TUEP_SpaXium` y `~/Descargas` (fuente migrada a `reports/scientific/`)

## Constraints
- Declarar siempre el carácter hipotético del modelo.
- No afirmar validación experimental inexistente.
- Ladrillo canónico en docs y sims: disfenoides.

## Dependencias futuras (no instaladas aún)
- Three.js / Vite para `web/` y sims embebidas
- pandoc / TeX si se exige entrega LaTeX a revista
