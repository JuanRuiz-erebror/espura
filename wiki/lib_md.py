#!/usr/bin/env python3
"""Utilidades compartidas: YAML frontmatter mínimo + Markdown → HTML básico."""

from __future__ import annotations

import html
import re
from pathlib import Path
from typing import Any


def parse_frontmatter(text: str) -> tuple[dict[str, Any], str]:
    if not text.startswith("---"):
        return {}, text
    end = text.find("\n---", 3)
    if end < 0:
        return {}, text
    raw = text[3:end].strip()
    body = text[end + 4 :].lstrip("\n")
    meta: dict[str, Any] = {}
    for line in raw.splitlines():
        if not line.strip() or line.strip().startswith("#"):
            continue
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        key = key.strip()
        val = val.strip()
        if val in ("null", "Null", "~"):
            meta[key] = None
        elif val.lower() in ("true", "false"):
            meta[key] = val.lower() == "true"
        elif (val.startswith('"') and val.endswith('"')) or (
            val.startswith("'") and val.endswith("'")
        ):
            meta[key] = val[1:-1]
        else:
            meta[key] = val
    return meta, body


def load_meta_yaml(path: Path) -> dict[str, Any]:
    """Parser YAML mínimo suficiente para _meta.yaml del proyecto."""
    text = path.read_text(encoding="utf-8")
    # Usar PyYAML si está; si no, fallback estructural simple vía regex/entries
    try:
        import yaml  # type: ignore

        return yaml.safe_load(text)
    except Exception:
        pass

    # Fallback: extraer entries como lista de dicts con indentación 2 espacios
    data: dict[str, Any] = {"entries": [], "groups": {}}
    banner_m = re.search(r'^banner:\s*"(.*)"\s*$', text, re.M)
    if banner_m:
        data["banner"] = banner_m.group(1)
    current: dict[str, Any] | None = None
    in_entries = False
    in_groups = False
    for line in text.splitlines():
        if line.startswith("entries:"):
            in_entries = True
            in_groups = False
            continue
        if line.startswith("groups:"):
            in_entries = False
            in_groups = True
            if current:
                data["entries"].append(current)
                current = None
            continue
        if in_groups:
            m = re.match(r"^  (\w+):\s*(.+)$", line)
            if m:
                data["groups"][m.group(1)] = m.group(2).strip().strip('"')
            continue
        if not in_entries:
            continue
        if line.startswith("  - "):
            if current:
                data["entries"].append(current)
            current = {}
            rest = line[4:]
            if ":" in rest:
                k, v = rest.split(":", 1)
                current[k.strip()] = _scalar(v.strip())
        elif current is not None and line.startswith("    "):
            if ":" in line:
                k, v = line.strip().split(":", 1)
                current[k.strip()] = _scalar(v.strip())
    if current:
        data["entries"].append(current)
    return data


def _scalar(v: str) -> Any:
    v = v.strip()
    if v in ("null", "Null", "~"):
        return None
    if (v.startswith('"') and v.endswith('"')) or (v.startswith("'") and v.endswith("'")):
        return v[1:-1]
    return v


def md_to_html(md: str) -> str:
    """Markdown reducido: headings, listas, tablas, code, blockquote, imágenes, párrafos.
    Deja $$...$$ y \\(...\\) intactos para KaTeX.
    """
    lines = md.splitlines()
    out: list[str] = []
    i = 0
    in_code = False
    code_lang = ""
    code_buf: list[str] = []
    in_ul = False
    in_ol = False
    in_table = False
    table_rows: list[list[str]] = []

    def close_lists():
        nonlocal in_ul, in_ol
        if in_ul:
            out.append("</ul>")
            in_ul = False
        if in_ol:
            out.append("</ol>")
            in_ol = False

    def close_table():
        nonlocal in_table, table_rows
        if not in_table:
            return
        if table_rows:
            out.append('<div class="table-wrap"><table>')
            for ti, row in enumerate(table_rows):
                tag = "th" if ti == 0 else "td"
                if ti == 1 and all(re.match(r"^:?-+:?$", c.strip()) for c in row):
                    continue
                cells = "".join(f"<{tag}>{inline(c.strip())}</{tag}>" for c in row)
                out.append(f"<tr>{cells}</tr>")
            out.append("</table></div>")
        in_table = False
        table_rows = []

    def inline(s: str) -> str:
        # images
        s = re.sub(
            r"!\[([^\]]*)\]\(([^)]+)\)",
            r'<figure class="wiki-fig"><img class="fig-zoom" src="\2" alt="\1" loading="lazy" /></figure>',
            s,
        )
        # links
        s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
        # bold / italic
        s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
        s = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", s)
        s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
        return s

    while i < len(lines):
        line = lines[i]

        if line.startswith("```"):
            close_lists()
            close_table()
            if not in_code:
                in_code = True
                code_lang = line[3:].strip()
                code_buf = []
            else:
                cls = f' class="language-{html.escape(code_lang)}"' if code_lang else ""
                out.append(f"<pre><code{cls}>{html.escape(chr(10).join(code_buf))}</code></pre>")
                in_code = False
            i += 1
            continue

        if in_code:
            code_buf.append(line)
            i += 1
            continue

        # math display block $$ — optionally pair with following figure
        if line.strip().startswith("$$"):
            close_lists()
            close_table()
            block = [line]
            if line.strip() != "$$" and line.strip().endswith("$$") and line.strip().count("$$") >= 2:
                math_html = f'<div class="math-block">{line.strip()}</div>'
                i += 1
            else:
                i += 1
                while i < len(lines) and lines[i].strip() != "$$":
                    block.append(lines[i])
                    i += 1
                if i < len(lines):
                    block.append(lines[i])
                math_html = f'<div class="math-block">{chr(10).join(block)}</div>'
                i += 1
            # Skip blank lines, then absorb ![alt](src) (+ optional italic caption)
            while i < len(lines) and not lines[i].strip():
                i += 1
            fig_html = ""
            caption_html = ""
            if i < len(lines):
                img_m = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)\s*$", lines[i].strip())
                if img_m:
                    alt, src = img_m.group(1), img_m.group(2)
                    fig_html = (
                        f'<figure class="wiki-fig">'
                        f'<img class="fig-zoom" src="{html.escape(src)}" alt="{html.escape(alt)}" loading="lazy" />'
                        f"</figure>"
                    )
                    i += 1
                    while i < len(lines) and not lines[i].strip():
                        i += 1
                    if i < len(lines):
                        cap_m = re.match(r"^\*(.+)\*\s*$", lines[i].strip())
                        if cap_m:
                            # Escapar < > & antes de formatear (evita romper el DOM con P_esp < P_0).
                            cap = html.escape(cap_m.group(1), quote=False)
                            cap = re.sub(r"`([^`]+)`", r"<code>\1</code>", cap)
                            cap = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", cap)
                            caption_html = f'<p class="formula-viz__cap">{cap}</p>'
                            i += 1
            if fig_html:
                out.append(
                    '<div class="formula-viz">'
                    f'<div class="formula-viz__math">{math_html}</div>'
                    f'<div class="formula-viz__fig">{fig_html}{caption_html}</div>'
                    "</div>"
                )
            else:
                out.append(math_html)
            continue

        if not line.strip():
            close_lists()
            close_table()
            i += 1
            continue

        if line.startswith("|"):
            close_lists()
            in_table = True
            cells = [c for c in line.strip().strip("|").split("|")]
            table_rows.append(cells)
            i += 1
            continue
        else:
            close_table()

        hm = re.match(r"^(#{1,4})\s+(.*)$", line)
        if hm:
            close_lists()
            level = len(hm.group(1))
            text = hm.group(2).strip()
            slug = re.sub(r"[^\w\-]+", "-", text.lower(), flags=re.U).strip("-")
            out.append(f'<h{level} id="{html.escape(slug)}">{inline(text)}</h{level}>')
            i += 1
            continue

        if line.startswith("> "):
            close_lists()
            out.append(f'<blockquote class="status-banner">{inline(line[2:])}</blockquote>')
            i += 1
            continue

        if re.match(r"^[-*]\s+", line):
            close_table()
            if in_ol:
                out.append("</ol>")
                in_ol = False
            if not in_ul:
                out.append("<ul>")
                in_ul = True
            out.append(f"<li>{inline(re.sub(r'^[-*]\\s+', '', line))}</li>")
            i += 1
            continue

        if re.match(r"^\d+\.\s+", line):
            close_table()
            if in_ul:
                out.append("</ul>")
                in_ul = False
            if not in_ol:
                out.append("<ol>")
                in_ol = True
            out.append(f"<li>{inline(re.sub(r'^\\d+\\.\\s+', '', line))}</li>")
            i += 1
            continue

        close_lists()
        out.append(f"<p>{inline(line)}</p>")
        i += 1

    close_lists()
    close_table()
    return "\n".join(out)
