#!/usr/bin/env python3
"""Genera web/sitemap.xml a partir de la landing, wiki ES/EN y consola.

Uso:
  python3 wiki/build_sitemap.py
"""

from __future__ import annotations

from datetime import date
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
WEB = REPO / "web"
META_PATH = ROOT / "_meta.yaml"
SITE = "https://espura.vercel.app"

sys.path.insert(0, str(ROOT))
from lib_md import load_meta_yaml  # noqa: E402


def slug_from_path(path: str) -> str:
    return Path(path).stem


def urls() -> list[tuple[str, str, str, str]]:
    """(loc, lastmod, changefreq, priority)"""
    today = date.today().isoformat()
    out: list[tuple[str, str, str, str]] = []

    def add(path: str, freq: str, pri: str) -> None:
        loc = f"{SITE}/{path.lstrip('/')}" if path else f"{SITE}/"
        out.append((loc, today, freq, pri))

    add("", "weekly", "1.0")
    add("?lang=en", "weekly", "0.9")
    add("wiki/", "weekly", "0.9")
    add("wiki/en/", "weekly", "0.9")
    add("simulations/", "weekly", "0.8")
    add("kernel/", "monthly", "0.6")
    add("public/informe-espura-tuep.pdf", "monthly", "0.7")

    meta = load_meta_yaml(META_PATH)
    entries = meta.get("entries") or []
    for e in entries:
        path = e.get("path") or ""
        if not path.endswith(".md"):
            continue
        slug = slug_from_path(path)
        add(f"wiki/pages/{slug}.html", "monthly", "0.7")
        add(f"wiki/en/pages/{slug}.html", "monthly", "0.7")

    # dedupe preserving order
    seen: set[str] = set()
    uniq: list[tuple[str, str, str, str]] = []
    for row in out:
        if row[0] in seen:
            continue
        seen.add(row[0])
        uniq.append(row)
    return uniq


def render(rows: list[tuple[str, str, str, str]]) -> str:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
        '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ]
    # Build ES/EN pairs for wiki pages
    by_path = {r[0]: r for r in rows}
    for loc, lastmod, freq, pri in rows:
        lines.append("  <url>")
        lines.append(f"    <loc>{loc}</loc>")
        lines.append(f"    <lastmod>{lastmod}</lastmod>")
        lines.append(f"    <changefreq>{freq}</changefreq>")
        lines.append(f"    <priority>{pri}</priority>")
        if "/wiki/pages/" in loc:
            en = loc.replace("/wiki/pages/", "/wiki/en/pages/")
            if en in by_path:
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="es" href="{loc}" />'
                )
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="en" href="{en}" />'
                )
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="x-default" href="{loc}" />'
                )
        elif "/wiki/en/pages/" in loc:
            es = loc.replace("/wiki/en/pages/", "/wiki/pages/")
            if es in by_path:
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="es" href="{es}" />'
                )
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="en" href="{loc}" />'
                )
                lines.append(
                    f'    <xhtml:link rel="alternate" hreflang="x-default" href="{es}" />'
                )
        elif loc.rstrip("/") == SITE or loc.endswith("/?lang=en") or loc.endswith("?lang=en"):
            lines.append(
                f'    <xhtml:link rel="alternate" hreflang="es" href="{SITE}/" />'
            )
            lines.append(
                f'    <xhtml:link rel="alternate" hreflang="en" href="{SITE}/?lang=en" />'
            )
            lines.append(
                f'    <xhtml:link rel="alternate" hreflang="x-default" href="{SITE}/" />'
            )
        lines.append("  </url>")
    lines.append("</urlset>")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    rows = urls()
    xml = render(rows)
    out = WEB / "sitemap.xml"
    out.write_text(xml, encoding="utf-8")
    print(f"Wrote {out.relative_to(REPO)} ({len(rows)} URLs)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
