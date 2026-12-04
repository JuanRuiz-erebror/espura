# Preview campaña Espura / TUEP

Generado: `2026-12-03T23:49:46Z`  
From: `espura.tuep@gmail.com`  
Borradores: `docs/outreach/automation/outbox`

## Resumen

| id | nombre | email | lang | wave | approved | asunto |
|----|--------|-------|------|------|----------|--------|
| `lehnert` | Ralf Lehnert | ralehner@iu.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `mewes` | Matthew Mewes | mmewes@calpoly.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `altschul` | Brett D. Altschul | altschul@mailbox.sc.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `ding` | Yunhua Ding | yding@owu.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `bailey` | Quentin G. Bailey | baileyq@erau.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `tasson` | Jay D. Tasson | jtasson@carleton.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `vitale` | Salvatore Vitale | salvatore.vitale@ligo.mit.edu | en | 2 | NO | Request for critical review: lattice-space hypot… |
| `sanchezm` | Miguel Sánchez Caja | sanchezm@ugr.es | es | 1 | NO | Solicitud de revisión crítica: hipótesis PureSpa… |
| `senovilla` | José M. Martín Senovilla | josemm.senovilla@ehu.eus | es | 1 | NO | Solicitud de revisión crítica: hipótesis PureSpa… |
| `alvarez` | Enrique Álvarez Vázquez | enrique.alvarez@uam.es | es | 1 | NO | Solicitud de revisión crítica: hipótesis PureSpa… |

## Antes de enviar

1. Abre cada `outbox/<id>.md` y revisa tono / hook.
2. En `contacts.json`, pon `"approved": true` solo a los que quieras mandar.
3. Dry-run: `python3 docs/outreach/automation/scripts/send_campaign.py`
4. Envío real (requiere `.env` + confirmación explícita):
   `python3 docs/outreach/automation/scripts/send_campaign.py --send --i-confirm-send`

**Nunca** se envía sin `--send --i-confirm-send`.
