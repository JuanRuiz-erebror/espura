# Consola de simulaciones

Hub tipo admin en `web/simulations/`.

## Arranque

```bash
cd web
python3 -m http.server 8765
# http://localhost:8765/simulations/
```

## Catálogo

| Id | Categoría | Contenido |
|----|-----------|-----------|
| `mesh` | Red | Disfenoides BCC acoplados |
| `waves` | Red | Trenes hertzianos ± |
| `atoms` | Materia | p(+)/n(−) ondas opuestas + Ψ_{nℓm} |
| `gravity` | Gravedad | Subpresión P_esp + lente |
| `gwaves` | Gravedad | h₊ / hₓ sin mover vértices |
| `blackhole` | Cosmo | Horizonte P→0 |
| `darkmatter` | Cosmo | Halo estéril (gravita, no brilla) |

Cada sim muestra **fórmulas en vivo** (KaTeX) con valores del frame actual.

**Regla de motor:** todas usan `js/fieldMesh.js` — disfenoides fijos; solo cambia el campo de tensión. El átomo visualiza estados de energía (1s…3d) como ondas sobre esa red.

Estatus: visualizaciones didácticas del formalismo TUEP–SpaXium (hipótesis).
