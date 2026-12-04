#!/usr/bin/env python3
"""Genera PDF A4 de los one-pagers TUEP·TUPS (Chrome headless).

Uso (desde la raíz del repo):
  python3 docs/outreach/build_one_pagers.py

Salida (nombre de fichero histórico; título visible = TUEP/TUPS):
  web/public/outreach/Espura_TUEP_one_pager_{en,es}.pdf
  reports/scientific/Espura_TUEP_one_pager_{en,es}.pdf  (espejo)
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SRC = Path(__file__).resolve().parent
OUT_WEB = REPO / "web" / "public" / "outreach"
OUT_REP = REPO / "reports" / "scientific"

PAGES = [
    ("one_pager_en.html", "Espura_TUEP_one_pager_en.pdf"),
    ("one_pager_es.html", "Espura_TUEP_one_pager_es.pdf"),
]


def find_chrome() -> str:
    for name in ("google-chrome-stable", "google-chrome", "chromium", "chromium-browser"):
        path = shutil.which(name)
        if path:
            return path
    raise SystemExit("No se encontró Chrome/Chromium en PATH.")


def html_to_pdf(chrome: str, html: Path, pdf: Path) -> None:
    pdf.parent.mkdir(parents=True, exist_ok=True)
    url = html.resolve().as_uri()
    user_data = Path("/tmp") / f"tuep-chrome-pdf-{pdf.stem}"
    user_data.mkdir(parents=True, exist_ok=True)
    cmd = [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        f"--user-data-dir={user_data}",
        "--allow-file-access-from-files",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf}",
        "--print-to-pdf-no-header",
        url,
    ]
    print("→", pdf.name)
    subprocess.run(cmd, check=True, cwd=str(REPO))


def main() -> None:
    chrome = find_chrome()
    OUT_WEB.mkdir(parents=True, exist_ok=True)
    OUT_REP.mkdir(parents=True, exist_ok=True)
    for html_name, pdf_name in PAGES:
        html = SRC / html_name
        if not html.exists():
            raise SystemExit(f"Falta {html}")
        dest = OUT_WEB / pdf_name
        html_to_pdf(chrome, html, dest)
        mirror = OUT_REP / pdf_name
        shutil.copy2(dest, mirror)
        print("  espejo", mirror.relative_to(REPO))
    print("OK")


if __name__ == "__main__":
    main()
