# Estudios de defensa — Espura / TUEP

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

Material dual para **discurso oral** y **memoria técnica**, anclado al informe científico v3 / PDF v3.1.

- Fuente canónica: [`../../reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`](../../reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md)
- Plantillas: [`_templates/guion.md`](_templates/guion.md), [`_templates/memoria.md`](_templates/memoria.md)
- Stubs temáticos antiguos (enlaces, sin duplicar): [`../geometry`](../geometry), [`../quantum`](../quantum), [`../cosmology`](../cosmology), [`../literature`](../literature)

## Cómo usar

| Formato | Uso |
|---------|-----|
| `guion.md` | Ensayo oral, Q&A, divulgación; 8–15 min |
| `memoria.md` | Comité, profundidad matemática, objeciones escritas |

En cada pieza: distinguir **intuición (SpaXium)** / **formalismo TUEP** / **consenso experimental**. Nunca afirmar validación empírica inexistente.

**Estilo:** narrativa en castellano primero; mini-glosario en cada pieza; fórmulas solo como apoyo opcional para comité.

## PDFs (siempre regenerables)

```bash
python3 studies/defense/build_pdfs.py
```

Requisito: `fpdf2` (`python3 -m pip install --user --break-system-packages fpdf2`).

| Salida | Ruta |
|--------|------|
| Volumen completo | [`pdf/Espura_TUEP_Bateria_Defensa_completa.pdf`](pdf/Espura_TUEP_Bateria_Defensa_completa.pdf) |
| Piezas sueltas | [`pdf/piezas/`](pdf/piezas/) (36 PDF: guión + memoria) |
| Espejo web | [`../../web/public/bateria-defensa-tuep.pdf`](../../web/public/bateria-defensa-tuep.pdf) |

Tras editar cualquier `.md` de la batería, volver a ejecutar el script.

## Índice — Axiomas I–VI

| # | Carpeta | Guión | Memoria | Informe |
|---|---------|-------|---------|---------|
| I | [`axiomas/I-sustancialidad`](axiomas/I-sustancialidad/) | [guion](axiomas/I-sustancialidad/guion.md) | [memoria](axiomas/I-sustancialidad/memoria.md) | §3 |
| II | [`axiomas/II-disfenoides`](axiomas/II-disfenoides/) | [guion](axiomas/II-disfenoides/guion.md) | [memoria](axiomas/II-disfenoides/memoria.md) | §3–4 |
| III | [`axiomas/III-sin-tiempo`](axiomas/III-sin-tiempo/) | [guion](axiomas/III-sin-tiempo/guion.md) | [memoria](axiomas/III-sin-tiempo/memoria.md) | §3, §12 |
| IV | [`axiomas/IV-ciclos`](axiomas/IV-ciclos/) | [guion](axiomas/IV-ciclos/guion.md) | [memoria](axiomas/IV-ciclos/memoria.md) | §3, §6 |
| V | [`axiomas/V-velocidad-c`](axiomas/V-velocidad-c/) | [guion](axiomas/V-velocidad-c/guion.md) | [memoria](axiomas/V-velocidad-c/memoria.md) | §3, §6–7 |
| VI | [`axiomas/VI-tensor-sigma`](axiomas/VI-tensor-sigma/) | [guion](axiomas/VI-tensor-sigma/guion.md) | [memoria](axiomas/VI-tensor-sigma/memoria.md) | §3, §10 |

## Índice — Apartados temáticos

| # | Carpeta | Informe |
|---|---------|---------|
| 01 | [`apartados/01-geometria-disfenoides`](apartados/01-geometria-disfenoides/) | §4 |
| 02 | [`apartados/02-cuantizacion-area-volumen`](apartados/02-cuantizacion-area-volumen/) | §5 |
| 03 | [`apartados/03-dinamica-tension`](apartados/03-dinamica-tension/) | §6 |
| 04 | [`apartados/04-ondas-hertzianas`](apartados/04-ondas-hertzianas/) | §7 |
| 05 | [`apartados/05-materia-atomos-espin`](apartados/05-materia-atomos-espin/) | §8 |
| 06 | [`apartados/06-ecuacion-maestra`](apartados/06-ecuacion-maestra/) | §9 |
| 07 | [`apartados/07-unificacion-fuerzas`](apartados/07-unificacion-fuerzas/) | §10 |
| 08 | [`apartados/08-gravedad-subpresion`](apartados/08-gravedad-subpresion/) | §11 |
| 09 | [`apartados/09-dilatacion-mecanica`](apartados/09-dilatacion-mecanica/) | §12 |
| 10 | [`apartados/10-correlaciones-cuanticas`](apartados/10-correlaciones-cuanticas/) | §13 |
| 11 | [`apartados/11-falsabilidad-F1-F6`](apartados/11-falsabilidad-F1-F6/) | §14 |
| 12 | [`apartados/12-limitaciones-contraste`](apartados/12-limitaciones-contraste/) | §15–16 |

Cada carpeta contiene `guion.md` + `memoria.md`.

## Orden recomendado de estudio / ensayo

1. Axiomas I → II → III → IV → V → VI  
2. Apartados 01–02 (geometría)  
3. 03 + 06 (dinámica y ecuación maestra)  
4. 04–05–07–08 (física emergente)  
5. 09–12 (relatividad mecánica, Bell, F1–F6, límites)
