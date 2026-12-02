# Preview campaña Espura / TUEP

Generado: `2026-12-02T14:39:43Z`  
From: `espura.tuep@gmail.com`  
Borradores: `docs/outreach/automation/outbox`

## Resumen

| id | nombre | email | lang | wave | approved | asunto |
|----|--------|-------|------|------|----------|--------|
| `lehnert` | Ralf Lehnert | ralehner@iu.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `sanchezm` | Miguel Sánchez Caja | sanchezm@ugr.es | es | 1 | NO | Solicitud de revisión crítica: hipótesis Espura/… |

## Antes de enviar

1. Abre cada `outbox/<id>.md` y revisa tono / hook.
2. En `contacts.json`, pon `"approved": true` solo a los que quieras mandar.
3. Dry-run: `python3 docs/outreach/automation/scripts/send_campaign.py`
4. Envío real (requiere `.env` + confirmación explícita):
   `python3 docs/outreach/automation/scripts/send_campaign.py --send --i-confirm-send`

**Nunca** se envía sin `--send --i-confirm-send`.
