# Pack de envío — checklist

Contacto oficial: **espura.tuep@gmail.com**  
Web: **https://espura.vercel.app/**  
Código: **https://github.com/JuanRuiz-erebror/espura**

## Antes de enviar

- [ ] Idioma correcto (EN cold / ES confianza).
- [ ] `{NAME}`, `{HOOK}` rellenados en la plantilla.
- [ ] One-pager PDF del mismo idioma adjunto **o** enlazado.
- [ ] Firma con email + web + GitHub.
- [ ] Ninguna frase de “teoría validada” / “demostrado”.
- [ ] SpaXium solo si hace falta, como inspiración citada.

## Mail 1 — primera toma

**Adjuntar (elige uno):**
- EN: `web/public/outreach/Espura_TUEP_one_pager_en.pdf`
- ES: `web/public/outreach/Espura_TUEP_one_pager_es.pdf`

**Enlazar siempre:**
- https://espura.vercel.app/
- https://github.com/JuanRuiz-erebror/espura
- One-pager en la web (misma ruta `public/outreach/…`)

**No adjuntar aún:** informe v3.1 completo.

Plantillas: [email_cover_en.md](email_cover_en.md) · [email_cover_es.md](email_cover_es.md)

## Mail 2 — si hay interés

Adjuntar o enlazar:
- https://espura.vercel.app/public/reports/Informe_arbitro_TUEP_breve_v1.pdf
- https://espura.vercel.app/public/reports/Predicciones_diferenciales_TUEP_v1.pdf
- Consola F1–F6: https://espura.vercel.app/simulations/#falsify

## Mail 3 — profundidad

- Informe científico general: https://espura.vercel.app/public/informe-espura-tuep.pdf
- F3 / F5 / F6 / dispersión 3D bajo `public/reports/`

## Fuentes editables

| Pieza | Fuente |
|-------|--------|
| Estrategia | [STRATEGY.md](STRATEGY.md) |
| Destinatarios | [TARGETS.md](TARGETS.md) |
| One-pager EN/ES | `one_pager_*.md` + `one_pager_*.html` |
| Regenerar PDF | `python3 docs/outreach/build_one_pagers.py` |

## Regenerar PDFs

```bash
python3 docs/outreach/build_one_pagers.py
```

Salida: `web/public/outreach/*.pdf` (+ espejo en `reports/scientific/` si el script lo copia).

## Automatización (borradores; sin envío automático)

Ver [`automation/README.md`](automation/README.md).

```bash
python3 docs/outreach/automation/scripts/prepare_campaign.py
# revisar outbox/PREVIEW.md y outbox/*.md
python3 docs/outreach/automation/scripts/send_campaign.py   # dry-run
# solo tras OK explícito + .env:
# python3 docs/outreach/automation/scripts/send_campaign.py --send --i-confirm-send
```
