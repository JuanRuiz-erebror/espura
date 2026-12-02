#!/usr/bin/env python3
"""Genera borradores personalizados (NO envía).

Uso (desde la raíz del repo):
  python3 docs/outreach/automation/scripts/prepare_campaign.py
  python3 docs/outreach/automation/scripts/prepare_campaign.py --wave 1
  python3 docs/outreach/automation/scripts/prepare_campaign.py --ids lehnert,sanchezm

Salida:
  docs/outreach/automation/outbox/<id>.md
  docs/outreach/automation/outbox/PREVIEW.md
"""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
AUTO = Path(__file__).resolve().parents[1]
CONTACTS = AUTO / "contacts.json"
TEMPLATES = AUTO / "templates"
OUTBOX = AUTO / "outbox"


def load_contacts() -> dict:
    return json.loads(CONTACTS.read_text(encoding="utf-8"))


def render(template: str, mapping: dict[str, str]) -> str:
    out = template
    for k, v in mapping.items():
        out = out.replace("{" + k + "}", v)
    return out


def split_subject_body(text: str) -> tuple[str, str]:
    lines = text.strip().splitlines()
    if not lines or not lines[0].startswith("SUBJECT:"):
        raise ValueError("Plantilla sin SUBJECT: en la primera línea")
    subject = lines[0][len("SUBJECT:") :].strip()
    body = "\n".join(lines[1:]).lstrip("\n")
    return subject, body


def main() -> None:
    ap = argparse.ArgumentParser(description="Preparar borradores de outreach Espura")
    ap.add_argument("--wave", type=int, default=None, help="Filtrar por oleada (1=ES, 2=EN…)")
    ap.add_argument("--ids", type=str, default="", help="IDs separados por coma")
    ap.add_argument("--only-approved", action="store_true", help="Solo contactos approved=true")
    args = ap.parse_args()

    data = load_contacts()
    meta = data["meta"]
    contacts = data["contacts"]

    id_filter = {x.strip() for x in args.ids.split(",") if x.strip()}
    selected = []
    for c in contacts:
        if id_filter and c["id"] not in id_filter:
            continue
        if args.wave is not None and c.get("wave") != args.wave:
            continue
        if args.only_approved and not c.get("approved"):
            continue
        selected.append(c)

    if not selected:
        raise SystemExit("Ningún contacto seleccionado.")

    OUTBOX.mkdir(parents=True, exist_ok=True)
    # limpia borradores previos de esta corrida (no toca sent/)
    for old in OUTBOX.glob("*.md"):
        if old.name in ("PREVIEW.md", "README.md"):
            continue
        if old.parent.name == "sent":
            continue
        old.unlink()

    preview_rows = []
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    for c in selected:
        lang = c.get("lang", "en")
        tpl_path = TEMPLATES / (f"email_{lang}.txt")
        if not tpl_path.exists():
            raise SystemExit(f"Falta plantilla {tpl_path}")
        tpl = tpl_path.read_text(encoding="utf-8")
        sig_name = f"signature_{lang}.txt"
        sig_path = TEMPLATES / sig_name
        signature = (
            sig_path.read_text(encoding="utf-8").strip()
            if sig_path.exists()
            else f"{meta['from_name']}\n{meta['from_email']}\n{meta['web']}"
        )
        one_url = meta["one_pager_en_url"] if lang == "en" else meta["one_pager_es_url"]
        one_file = meta["one_pager_en"] if lang == "en" else meta["one_pager_es"]
        mapping = {
            "NAME": c["name"],
            "HOOK": c["hook"].strip(),
            "ONE_PAGER_URL": one_url,
            "WEB": meta["web"],
            "GITHUB": meta["github"],
            "FROM_NAME": meta["from_name"],
            "FROM_EMAIL": meta["from_email"],
            "SIGNATURE": signature,
        }
        subject, body = split_subject_body(render(tpl, mapping))
        attach = ROOT / one_file
        draft = f"""---
id: {c["id"]}
to: {c["email"]}
to_name: {c["name"]}
lang: {lang}
wave: {c.get("wave")}
area: {c.get("area")}
affiliation: {c.get("affiliation")}
source: {c.get("source")}
approved: {str(c.get("approved", False)).lower()}
status: {c.get("status", "draft")}
attachment: {attach if attach.exists() else "MISSING — regenerate one-pager"}
generated_at: {now}
subject: {subject}
---

{body}
"""
        out_path = OUTBOX / f"{c['id']}.md"
        out_path.write_text(draft, encoding="utf-8")
        preview_rows.append(
            f"| `{c['id']}` | {c['name']} | {c['email']} | {lang} | {c.get('wave')} | {'YES' if c.get('approved') else 'NO'} | {subject[:48]}… |"
        )
        print(f"draft → {out_path.relative_to(ROOT)}")

    preview = f"""# Preview campaña Espura / TUEP

Generado: `{now}`  
From: `{meta["from_email"]}`  
Borradores: `{OUTBOX.relative_to(ROOT)}`

## Resumen

| id | nombre | email | lang | wave | approved | asunto |
|----|--------|-------|------|------|----------|--------|
{chr(10).join(preview_rows)}

## Antes de enviar

1. Abre cada `outbox/<id>.md` y revisa tono / hook.
2. En `contacts.json`, pon `"approved": true` solo a los que quieras mandar.
3. Dry-run: `python3 docs/outreach/automation/scripts/send_campaign.py`
4. Envío real (requiere `.env` + confirmación explícita):
   `python3 docs/outreach/automation/scripts/send_campaign.py --send --i-confirm-send`

**Nunca** se envía sin `--send --i-confirm-send`.
"""
    (OUTBOX / "PREVIEW.md").write_text(preview, encoding="utf-8")
    print(f"\nPreview → {(OUTBOX / 'PREVIEW.md').relative_to(ROOT)}")
    print(f"{len(selected)} borradores. Revisar antes de send_campaign.py")


if __name__ == "__main__":
    main()
