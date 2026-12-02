# Automatización de outreach (revisión antes de enviar)

Flujo seguro por defecto: **siempre dry-run**. No se manda nada sin `--send --i-confirm-send`.

## Piezas

| Archivo | Rol |
|---------|-----|
| `contacts.json` | Lista seed (emails públicos + fuente + hook) |
| `templates/email_{en,es}.txt` | Plantillas |
| `scripts/prepare_campaign.py` | Genera `outbox/*.md` personalizados |
| `scripts/send_campaign.py` | Dry-run / envío SMTP |
| `.env.example` | Credenciales Gmail (copiar a `.env`) |

One-pagers: `web/public/outreach/Espura_TUEP_one_pager_{en,es}.pdf`

## Firma

- Texto: `templates/signature_es.txt` / `signature_en.txt` (va en los borradores)
- HTML (Gmail UI o multipart): `templates/signature.html`

## Credenciales Gmail (`.env`)

Ya existe `docs/outreach/automation/.env` (gitignored). Solo falta el **App Password**:

1. https://myaccount.google.com/ con `espura.tuep@gmail.com`
2. 2FA activo
3. https://myaccount.google.com/apppasswords → crear clave
4. Pegar en `ESPURA_SMTP_PASS=....`

## Paso a paso

```bash
# 1) Asegurar PDFs
python3 docs/outreach/build_one_pagers.py

# 2) Generar borradores de toda la lista
python3 docs/outreach/automation/scripts/prepare_campaign.py

# 3) Revisar
#    - docs/outreach/automation/outbox/PREVIEW.md
#    - docs/outreach/automation/outbox/<id>.md

# 4) Aprobar contactos en contacts.json → "approved": true

# 5) Regenerar solo aprobados
python3 docs/outreach/automation/scripts/prepare_campaign.py --only-approved

# 6) Dry-run (lista qué se enviaría; NO manda)
python3 docs/outreach/automation/scripts/send_campaign.py

# 7) Solo cuando digas OK explícito + App Password en .env:
#    python3 docs/outreach/automation/scripts/send_campaign.py --send --i-confirm-send
```

## Oleadas

```bash
python3 docs/outreach/automation/scripts/prepare_campaign.py --wave 1   # ES
python3 docs/outreach/automation/scripts/prepare_campaign.py --wave 2   # EN
```

## Ética / límites

- Contactos = emails ya publicados en páginas institucionales (campo `source`).
- No scrapear ni ampliar la lista en masa sin revisión humana.
- Ritmo: delay 45 s entre mails; 8–15/semana (ver `STRATEGY.md`).
- Pedir revisión crítica, no aval.

## Estado actual

Tras `prepare_campaign.py`, todos los contactos quedan con `approved: false` hasta que tú marques cuáles sí.
