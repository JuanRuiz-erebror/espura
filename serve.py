#!/usr/bin/env python3
"""Servidor local Espura: estáticos en web/ + POST /api/contact → SQLite.

Base de datos:
  /home/erebror/Projects/Espura/data/contact.db

Consulta rápida:
  python3 scripts/list_contacts.py
  sqlite3 data/contact.db 'SELECT id, created_at, name, email FROM contacts;'
"""

from __future__ import annotations

import json
import re
import sqlite3
import sys
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
KERNEL = ROOT / "simulations" / "tuep-kernel"
DATA = ROOT / "data"
DB_PATH = DATA / "contact.db"
PORT = int(__import__("os").environ.get("PORT", "8765"))

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
MAX_NAME = 120
MAX_EMAIL = 200
MAX_MESSAGE = 4000


def init_db() -> None:
    DATA.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS contacts (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              created_at TEXT NOT NULL,
              name TEXT NOT NULL,
              email TEXT NOT NULL,
              message TEXT NOT NULL,
              lang TEXT,
              user_agent TEXT,
              ip TEXT
            )
            """
        )
        conn.commit()


def insert_contact(
    *,
    name: str,
    email: str,
    message: str,
    lang: str | None,
    user_agent: str | None,
    ip: str | None,
) -> int:
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    with sqlite3.connect(DB_PATH) as conn:
        cur = conn.execute(
            """
            INSERT INTO contacts (created_at, name, email, message, lang, user_agent, ip)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (now, name, email, message, lang, user_agent, ip),
        )
        conn.commit()
        return int(cur.lastrowid)


def json_response(handler: SimpleHTTPRequestHandler, status: int, payload: dict) -> None:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Cache-Control", "no-store")
    handler.end_headers()
    handler.wfile.write(body)


class EspuraHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WEB), **kwargs)

    def end_headers(self):
        # Evitar caché agresiva en desarrollo local
        if self.path.startswith("/api/") or self.path.startswith("/kernel"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        if self._serve_kernel():
            return
        return super().do_GET()

    def do_HEAD(self):
        if self._serve_kernel(head_only=True):
            return
        return super().do_HEAD()

    def _serve_kernel(self, head_only: bool = False) -> bool:
        parsed = urlparse(self.path)
        path = parsed.path
        if path == "/kernel":
            self.send_response(302)
            self.send_header("Location", "/kernel/")
            self.end_headers()
            return True
        if path == "/kernel/":
            index = KERNEL / "index.html"
            if index.is_file():
                self._send_file(index, head_only=head_only)
                return True
            self.send_response(302)
            self.send_header("Location", "/kernel/viz/")
            self.end_headers()
            return True
        if not path.startswith("/kernel/"):
            return False
        rel = path[len("/kernel/") :]
        target = (KERNEL / rel).resolve()
        try:
            target.relative_to(KERNEL.resolve())
        except ValueError:
            self.send_error(403)
            return True
        if target.is_dir():
            index = target / "index.html"
            if index.is_file():
                target = index
            else:
                self.send_error(404)
                return True
        if not target.is_file():
            self.send_error(404)
            return True
        self._send_file(target, head_only=head_only)
        return True

    def _send_file(self, path: Path, head_only: bool = False) -> None:
        suffix = path.suffix.lower()
        ctype = {
            ".html": "text/html; charset=utf-8",
            ".js": "text/javascript; charset=utf-8",
            ".mjs": "text/javascript; charset=utf-8",
            ".css": "text/css; charset=utf-8",
            ".md": "text/markdown; charset=utf-8",
            ".json": "application/json; charset=utf-8",
            ".svg": "image/svg+xml",
        }.get(suffix) or (self.guess_type(str(path)) or "application/octet-stream")
        try:
            data = path.read_bytes()
        except OSError:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        if not head_only:
            self.wfile.write(data)

    def do_OPTIONS(self):
        if urlparse(self.path).path == "/api/contact":
            self.send_response(204)
            self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        self.send_error(404)

    def do_POST(self):
        path = urlparse(self.path).path
        if path != "/api/contact":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            json_response(self, 400, {"ok": False, "error": "bad_length"})
            return
        if length <= 0 or length > 50_000:
            json_response(self, 400, {"ok": False, "error": "bad_length"})
            return
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            json_response(self, 400, {"ok": False, "error": "bad_json"})
            return

        # Honeypot: bots rellenan "website"
        if str(data.get("website") or "").strip():
            json_response(self, 200, {"ok": True, "id": 0})
            return

        name = str(data.get("name") or "").strip()
        email = str(data.get("email") or "").strip()
        message = str(data.get("message") or "").strip()
        lang = str(data.get("lang") or "").strip()[:8] or None

        if not name or len(name) > MAX_NAME:
            json_response(self, 400, {"ok": False, "error": "name"})
            return
        if not email or len(email) > MAX_EMAIL or not EMAIL_RE.match(email):
            json_response(self, 400, {"ok": False, "error": "email"})
            return
        if not message or len(message) > MAX_MESSAGE:
            json_response(self, 400, {"ok": False, "error": "message"})
            return

        ua = (self.headers.get("User-Agent") or "")[:300] or None
        ip = self.client_address[0] if self.client_address else None
        try:
            row_id = insert_contact(
                name=name,
                email=email,
                message=message,
                lang=lang,
                user_agent=ua,
                ip=ip,
            )
        except sqlite3.Error as exc:
            print(f"[contact] db error: {exc}", file=sys.stderr)
            json_response(self, 500, {"ok": False, "error": "db"})
            return

        json_response(self, 200, {"ok": True, "id": row_id})

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("%s - - [%s] %s\n" % (self.address_string(), self.log_date_time_string(), fmt % args))


def main() -> None:
    if not WEB.is_dir():
        print(f"No existe {WEB}", file=sys.stderr)
        sys.exit(1)
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), EspuraHandler)
    print(f"Espura → http://127.0.0.1:{PORT}/")
    print(f"  wiki  → http://127.0.0.1:{PORT}/wiki/")
    print(f"  sims  → http://127.0.0.1:{PORT}/simulations/")
    print(f"  kernel→ http://127.0.0.1:{PORT}/kernel/viz/")
    print(f"  API   → POST http://127.0.0.1:{PORT}/api/contact")
    print(f"  SQLite→ {DB_PATH}")
    print("Ctrl+C para parar.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nParado.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
