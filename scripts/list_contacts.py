#!/usr/bin/env python3
"""Lista mensajes del formulario de contacto.

Uso:
  python3 scripts/list_contacts.py
  python3 scripts/list_contacts.py --full
"""

from __future__ import annotations

import argparse
import sqlite3
import sys
from pathlib import Path

DB = Path(__file__).resolve().parents[1] / "data" / "contact.db"


def main() -> int:
    parser = argparse.ArgumentParser(description="Listar contactos Espura")
    parser.add_argument("--full", action="store_true", help="Incluir mensaje completo")
    parser.add_argument("--db", type=Path, default=DB, help=f"Ruta SQLite (default: {DB})")
    args = parser.parse_args()

    if not args.db.is_file():
        print(f"No hay base aún: {args.db}", file=sys.stderr)
        print("Arranca serve.sh y envía un mensaje desde el formulario.")
        return 1

    with sqlite3.connect(args.db) as conn:
        conn.row_factory = sqlite3.Row
        rows = conn.execute(
            "SELECT id, created_at, name, email, lang, message FROM contacts ORDER BY id DESC"
        ).fetchall()

    if not rows:
        print("(sin mensajes)")
        return 0

    for r in rows:
        print(f"#{r['id']}  {r['created_at']}  {r['name']}  <{r['email']}>  lang={r['lang'] or '-'}")
        if args.full:
            print(r["message"])
            print("-" * 60)
        else:
            preview = (r["message"] or "").replace("\n", " ")
            if len(preview) > 100:
                preview = preview[:97] + "…"
            print(f"    {preview}")
    print(f"\nTotal: {len(rows)}  ·  {args.db}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
