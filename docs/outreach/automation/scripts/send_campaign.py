#!/usr/bin/env python3
"""Envío de la campaña (dry-run por defecto).

Dry-run (solo lista qué se enviaría):
  python3 docs/outreach/automation/scripts/send_campaign.py

Enviar de verdad (Gmail SMTP + App Password):
  1. Copia .env.example → .env y rellena ESPURA_SMTP_*
  2. Marca approved=true en contacts.json
  3. python3 docs/outreach/automation/scripts/prepare_campaign.py --only-approved
  4. python3 docs/outreach/automation/scripts/send_campaign.py --send --i-confirm-send

Límites de seguridad:
  - Sin --send: nunca conecta a SMTP.
  - --send exige --i-confirm-send.
  - Solo envía drafts con approved: true en el frontmatter.
  - Rate limit por defecto 45 s entre mensajes.
"""

from __future__ import annotations

import argparse
import os
import re
import smtplib
import time
from email.message import EmailMessage
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
AUTO = Path(__file__).resolve().parents[1]
OUTBOX = AUTO / "outbox"
SENT = OUTBOX / "sent"
ENV_FILE = AUTO / ".env"

FRONT_RE = re.compile(r"^---\n(.*?)\n---\n(.*)$", re.S)


def load_dotenv(path: Path) -> None:
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


def parse_draft(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = FRONT_RE.match(text)
    if not m:
        raise ValueError(f"Draft sin frontmatter: {path}")
    meta: dict[str, str] = {}
    for line in m.group(1).splitlines():
        if ":" not in line:
            continue
        k, v = line.split(":", 1)
        meta[k.strip()] = v.strip()
    meta["body"] = m.group(2).lstrip("\n")
    meta["_path"] = str(path)
    return meta


def list_drafts() -> list[dict]:
    drafts = []
    for p in sorted(OUTBOX.glob("*.md")):
        if p.name in ("PREVIEW.md", "README.md"):
            continue
        drafts.append(parse_draft(p))
    return drafts


def html_escape(s: str) -> str:
    return (
        s.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def body_to_html(plain: str, signature_html: str | None) -> str:
    """Convierte el cuerpo texto a HTML simple + firma HTML opcional."""
    # Separa firma tipográfica (línea que empieza por —) si existe
    parts = plain.rsplit("\n—\n", 1)
    main = parts[0].rstrip()
    paragraphs = []
    for block in main.split("\n\n"):
        block = block.strip("\n")
        if not block:
            continue
        paragraphs.append(
            "<p style=\"margin:0 0 12px;font-family:Segoe UI,Helvetica,Arial,sans-serif;"
            f"font-size:14px;line-height:1.45;color:#1a2430;\">{html_escape(block).replace(chr(10), '<br>')}</p>"
        )
    html_main = "\n".join(paragraphs)
    if signature_html:
        html_sig = signature_html
    elif len(parts) > 1:
        html_sig = (
            "<pre style=\"margin:16px 0 0;font-family:Segoe UI,Helvetica,Arial,sans-serif;"
            f"font-size:13px;line-height:1.35;color:#5a6b7a;white-space:pre-wrap;\">—\n"
            f"{html_escape(parts[1].strip())}</pre>"
        )
    else:
        html_sig = ""
    return (
        '<!DOCTYPE html><html><body style="margin:0;padding:16px;">'
        f'{html_main}<div style="margin-top:20px;padding-top:14px;border-top:1px solid #d5e0e8;">{html_sig}</div></body></html>'
    )


def build_message(d: dict, from_email: str, from_name: str) -> EmailMessage:
    msg = EmailMessage()
    msg["Subject"] = d["subject"]
    msg["From"] = f"{from_name} <{from_email}>"
    msg["To"] = d["to"]
    msg["Reply-To"] = from_email
    plain = d["body"]
    msg.set_content(plain)

    sig_html_path = AUTO / os.environ.get("ESPURA_SIGNATURE_HTML", "templates/signature.html")
    sig_html = sig_html_path.read_text(encoding="utf-8") if sig_html_path.exists() else None

    # Icono inline (CID) para que se vea sin depender de Vercel
    icon_path = ROOT / "web/public/outreach/disphenoid-icon.png"
    if sig_html and icon_path.exists():
        sig_html = sig_html.replace(
            "https://espura.vercel.app/public/outreach/disphenoid-icon.png",
            "cid:espura-disphenoid",
        )

    msg.add_alternative(body_to_html(plain, sig_html), subtype="html")
    if icon_path.exists():
        html_part = msg.get_body(preferencelist=("html",))
        if html_part is not None:
            html_part.add_related(
                icon_path.read_bytes(),
                maintype="image",
                subtype="png",
                cid="espura-disphenoid",
            )

    attach = d.get("attachment", "")
    if attach and not attach.startswith("MISSING") and Path(attach).exists():
        data = Path(attach).read_bytes()
        msg.add_attachment(
            data,
            maintype="application",
            subtype="pdf",
            filename=Path(attach).name,
        )
    return msg


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--send", action="store_true", help="Activar envío real (aún requiere --i-confirm-send)")
    ap.add_argument(
        "--i-confirm-send",
        action="store_true",
        help="Confirmación explícita de que revisaste los borradores",
    )
    ap.add_argument("--delay", type=float, default=45.0, help="Segundos entre envíos")
    ap.add_argument("--include-unapproved", action="store_true", help="Peligroso: ignora approved=false")
    args = ap.parse_args()

    load_dotenv(ENV_FILE)
    drafts = list_drafts()
    if not drafts:
        raise SystemExit("No hay borradores en outbox/. Ejecuta prepare_campaign.py primero.")

    todo = []
    for d in drafts:
        approved = d.get("approved", "false").lower() in ("true", "1", "yes")
        if not approved and not args.include_unapproved:
            continue
        todo.append(d)

    mode = "SEND" if args.send and args.i_confirm_send else "DRY-RUN"
    print(f"Modo: {mode}")
    print(f"Borradores en outbox: {len(drafts)} | candidatos: {len(todo)}")
    if not todo:
        print("Nada que enviar. Marca approved: true en contacts.json y regenera con --only-approved.")
        return

    for d in todo:
        att = Path(d.get("attachment", ""))
        att_ok = att.exists() and not str(att).startswith("MISSING")
        print(
            f"- {d.get('id')}: → {d['to']} | lang={d.get('lang')} | "
            f"attach={'OK' if att_ok else 'NO'} | {d['subject'][:60]}"
        )

    if not (args.send and args.i_confirm_send):
        print("\nDry-run completo. Para enviar de verdad:")
        print("  1) Revisar outbox/*.md y PREVIEW.md")
        print("  2) approved=true en contacts.json + prepare_campaign.py --only-approved")
        print("  3) Configurar docs/outreach/automation/.env (ver .env.example)")
        print("  4) python3 .../send_campaign.py --send --i-confirm-send")
        return

    from_email = os.environ.get("ESPURA_SMTP_USER") or os.environ.get("ESPURA_FROM_EMAIL")
    from_pass = os.environ.get("ESPURA_SMTP_PASS")
    from_name = os.environ.get("ESPURA_FROM_NAME", "Espura / TUEP")
    host = os.environ.get("ESPURA_SMTP_HOST", "smtp.gmail.com")
    port = int(os.environ.get("ESPURA_SMTP_PORT", "587"))
    if not from_email or not from_pass:
        raise SystemExit("Faltan ESPURA_SMTP_USER / ESPURA_SMTP_PASS en .env")
    if "PEGAR_AQUI" in from_pass or from_pass.startswith("xxxx"):
        raise SystemExit(
            "ESPURA_SMTP_PASS sigue siendo placeholder.\n"
            "Crea un App Password en https://myaccount.google.com/apppasswords\n"
            "y pégalo en docs/outreach/automation/.env"
        )

    SENT.mkdir(parents=True, exist_ok=True)
    with smtplib.SMTP(host, port, timeout=60) as smtp:
        smtp.starttls()
        smtp.login(from_email, from_pass)
        for i, d in enumerate(todo):
            msg = build_message(d, from_email, from_name)
            smtp.send_message(msg)
            print(f"SENT {d.get('id')} → {d['to']}")
            src = Path(d["_path"])
            dest = SENT / src.name
            dest.write_text(src.read_text(encoding="utf-8"), encoding="utf-8")
            src.unlink(missing_ok=True)
            if i < len(todo) - 1:
                time.sleep(max(0.0, args.delay))

    print("Campana enviada. Copias en outbox/sent/")


if __name__ == "__main__":
    main()
