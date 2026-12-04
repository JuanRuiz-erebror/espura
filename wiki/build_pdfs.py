#!/usr/bin/env python3
"""Genera PDF por entrada de la wiki + PDF completo (fpdf2 + mathtext).

Uso:
  python3 wiki/build_pdfs.py

Salida:
  web/wiki/pdf/<slug>.pdf
  web/wiki/pdf/Espura_TUEP_Wiki_completa.pdf
  web/wiki/pdf/en/<slug>.pdf
  web/wiki/pdf/en/Espura_TUEP_Wiki_completa.pdf

Requisitos: fpdf2, matplotlib (fórmulas), ImageMagick `convert` (figuras SVG→PNG).
"""

from __future__ import annotations

import re
import sys
import tempfile
from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
OUT = REPO / "web" / "wiki" / "pdf"
META_PATH = ROOT / "_meta.yaml"
WEB_IMG = REPO / "web" / "img" / "illustrations"

sys.path.insert(0, str(ROOT))
from lib_md import load_meta_yaml, parse_frontmatter  # noqa: E402
from lib_math_pdf import (  # noqa: E402
    latex_to_unicode,
    render_display_png,
    replace_inline_math,
)

FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
FONT_ITAL = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf"

BANNER = "Estatus: hipótesis formalizada (TUEP / TUPS). No constituye validación empírica."

COMBINED_NAME = "Espura_TUEP_Wiki_completa.pdf"


def _png_size(path: Path) -> tuple[int, int]:
    import struct

    with path.open("rb") as f:
        sig = f.read(8)
        if sig[:4] != b"\x89PNG":
            raise ValueError("not png")
        while True:
            hdr = f.read(8)
            if len(hdr) < 8:
                break
            length, ctype = struct.unpack(">I4s", hdr)
            data = f.read(length)
            f.read(4)  # crc
            if ctype == b"IHDR":
                return struct.unpack(">II", data[:8])
    raise ValueError("no IHDR")


_GLYPH_FIX = str.maketrans(
    {
        # Mathematical script / italic letters missing in DejaVu
        "\U0001d49e": "C",  # 𝒞
        "\U0001d4af": "T",  # 𝒯
        "\U0001d4c1": "ℓ",  # 𝓁 → ℓ (presente en DejaVu)
        "\U0001d4b3": "P",  # 𝒫
        "\U0001d4ae": "S",  # 𝒮
        "\U0001d4a2": "G",  # 𝒢
        "\U0001d4a9": "N",  # 𝒩
        "\U0001d4b0": "U",  # 𝒰
        "\u27c2": "⊥",  # ⟂ → ⊥ (DejaVu)
        "\u22a5": "⊥",
    }
)


def clean_md(text: str) -> str:
    text = text.replace("\u00a0", " ")
    text = re.sub(r"!\[([^\]]*)\]\([^)]+\)", r"[Figura: \1]", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = replace_inline_math(text)
    text = text.translate(_GLYPH_FIX)
    text = re.sub(r"(\S{70})", r"\1 ", text)
    return text


def safe_multicell(pdf: FPDF, h: float, text: str, **kwargs):
    text = clean_md(text) if text else ""
    if not text.strip():
        pdf.ln(h * 0.4)
        return
    if pdf.get_y() > pdf.h - pdf.b_margin - h - 2:
        pdf.add_page()
        pdf.header_banner()
    pdf.set_x(pdf.l_margin)
    width = pdf.w - pdf.l_margin - pdf.r_margin
    parts = []
    for token in text.split(" "):
        while pdf.get_string_width(token) > width - 1 and len(token) > 1:
            cut = max(1, int(len(token) * (width - 1) / max(pdf.get_string_width(token), 1)))
            parts.append(token[:cut])
            token = token[cut:]
        parts.append(token)
    text = " ".join(parts)
    pdf.multi_cell(width, h, text, new_x="LMARGIN", new_y="NEXT", **kwargs)


def extract_display_math(buf_lines: list[str]) -> str:
    raw = "\n".join(buf_lines)
    m = re.search(r"\$\$(.*)\$\$", raw, flags=re.S)
    if m:
        return m.group(1).strip()
    return raw.replace("$$", "").strip()


_IMG_OK = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}
_FIG_CACHE = Path(tempfile.gettempdir()) / "espura-wiki-figs"
_FIG_CACHE.mkdir(parents=True, exist_ok=True)


def resolve_figure(src: str) -> Path | None:
    name = Path(src).name
    cand = WEB_IMG / name
    if cand.exists() and cand.suffix.lower() in _IMG_OK:
        return cand
    # rutas relativas típicas del md
    for base in (REPO, ROOT, WEB_IMG):
        p = (base / src).resolve() if not Path(src).is_absolute() else Path(src)
        try:
            if p.exists() and p.suffix.lower() in _IMG_OK:
                return p
        except OSError:
            continue
    return None


def rasterize_for_pdf(path: Path, dpi: int = 180) -> Path | None:
    """Convierte SVG (u otros) a PNG cacheado para fpdf2. PNG/JPG se usan tal cual."""
    suf = path.suffix.lower()
    if suf in {".png", ".jpg", ".jpeg", ".gif", ".webp"}:
        return path
    if suf != ".svg":
        return None
    import hashlib
    import subprocess

    key = hashlib.sha1(f"{path.resolve()}|{path.stat().st_mtime_ns}|{dpi}".encode()).hexdigest()[:18]
    out = _FIG_CACHE / f"{key}.png"
    if out.exists() and out.stat().st_size > 0:
        return out
    # ImageMagick (disponible en el entorno Espura)
    try:
        r = subprocess.run(
            ["convert", "-density", str(dpi), "-background", "white", str(path), str(out)],
            capture_output=True,
            text=True,
            timeout=60,
        )
        if r.returncode == 0 and out.exists() and out.stat().st_size > 0:
            return out
    except (OSError, subprocess.TimeoutExpired):
        pass
    # Inkscape (fallback)
    try:
        r = subprocess.run(
            [
                "inkscape",
                str(path),
                f"--export-filename={out}",
                f"--export-dpi={dpi}",
            ],
            capture_output=True,
            text=True,
            timeout=90,
        )
        if r.returncode == 0 and out.exists() and out.stat().st_size > 0:
            return out
    except (OSError, subprocess.TimeoutExpired):
        pass
    if out.exists():
        out.unlink(missing_ok=True)
    return None


class WikiPDF(FPDF):
    def __init__(self, page_label: str = "", show_banner_every_page: bool = True):
        super().__init__(format="A4", unit="mm")
        self.page_label = page_label
        self.show_banner_every_page = show_banner_every_page
        self._first_content = True
        self.set_auto_page_break(auto=True, margin=18)
        self.add_font("Body", "", FONT_REG)
        self.add_font("Body", "B", FONT_BOLD)
        self.add_font("Body", "I", FONT_ITAL)
        self.add_font("Mono", "", FONT_MONO)
        self.set_margins(18, 16, 18)

    def footer(self):
        self.set_y(-12)
        self.set_font("Body", "", 8)
        self.set_text_color(110, 120, 130)
        label = self.page_label or "wiki"
        self.cell(0, 8, f"TUEP / TUPS · wiki · {label} · {self.page_no()}", align="C")

    def header_banner(self):
        if not self.show_banner_every_page and not self._first_content:
            return
        self._first_content = False
        self.set_font("Body", "", 8)
        self.set_text_color(150, 110, 50)
        safe_multicell(self, 4.2, BANNER)
        self.ln(2)
        self.set_draw_color(180, 210, 230)
        self.set_line_width(0.2)
        y = self.get_y()
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.ln(4)
        self.set_text_color(20, 28, 36)
        self.set_x(self.l_margin)

    def ensure_space(self, h: float):
        if self.get_y() > self.h - self.b_margin - h:
            self.add_page()
            self.header_banner()

    def add_formula(self, tex: str):
        """Inserta fórmula display como imagen (o Unicode de respaldo)."""
        self.ln(1.5)
        png = render_display_png(tex, dpi=220)
        max_w = self.w - self.l_margin - self.r_margin
        if png is not None:
            try:
                pw, ph = _png_size(png)
                w_mm = min(max_w * 0.92, pw * 25.4 / 220)
                h_mm = ph * (w_mm / max(pw, 1))
                if h_mm > 55:
                    scale = 55 / h_mm
                    w_mm *= scale
                    h_mm *= scale
                self.ensure_space(h_mm + 4)
                x = self.l_margin + (max_w - w_mm) / 2
                self.image(str(png), x=x, w=w_mm)
                self.ln(2)
                self.set_text_color(20, 28, 36)
                return
            except Exception:
                pass
        # Fallback Unicode
        pretty = latex_to_unicode(tex)
        self.set_font("Body", "I", 11)
        self.set_text_color(30, 60, 85)
        self.ensure_space(10)
        safe_multicell(self, 5.2, pretty, align="C")
        self.set_text_color(20, 28, 36)
        self.set_font("Body", "", 10)
        self.ln(1)

    def add_figure_file(self, path: Path, caption: str = ""):
        raster = rasterize_for_pdf(path)
        if raster is None:
            self.set_font("Body", "I", 9)
            self.set_text_color(90, 100, 110)
            safe_multicell(self, 4.2, f"[Figura: {caption or path.stem}]")
            self.set_text_color(20, 28, 36)
            self.set_font("Body", "", 10)
            return
        try:
            max_w = self.w - self.l_margin - self.r_margin
            pw, ph = _png_size(raster) if raster.suffix.lower() == ".png" else (1200, 700)
            w_mm = min(max_w * 0.92, 145)
            h_mm = ph * (w_mm / max(pw, 1))
            if h_mm > 95:
                scale = 95 / h_mm
                w_mm *= scale
                h_mm *= scale
            self.ensure_space(h_mm + 8)
            x = self.l_margin + (max_w - w_mm) / 2
            self.image(str(raster), x=x, w=w_mm)
            self.ln(1.5)
            if caption:
                self.set_font("Body", "I", 8)
                self.set_text_color(90, 100, 110)
                safe_multicell(self, 3.8, caption, align="C")
                self.set_text_color(20, 28, 36)
                self.set_font("Body", "", 10)
            self.ln(1)
        except Exception:
            self.set_font("Body", "I", 9)
            self.set_text_color(90, 100, 110)
            safe_multicell(self, 4.2, f"[Figura: {caption or path.name}]")
            self.set_text_color(20, 28, 36)
            self.set_font("Body", "", 10)

    def add_markdown(self, md: str, *, new_page: bool = True):
        if new_page:
            self.add_page()
            self.header_banner()
        lines = md.splitlines()
        i = 0
        in_code = False
        while i < len(lines):
            line = lines[i]
            if line.startswith("```"):
                in_code = not in_code
                i += 1
                continue
            if in_code:
                self.set_font("Mono", "", 8)
                safe_multicell(self, 4.0, line)
                self.set_font("Body", "", 10)
                i += 1
                continue
            if line.strip().startswith("$$"):
                buf = [line]
                if not (line.strip() != "$$" and line.strip().endswith("$$")):
                    i += 1
                    while i < len(lines) and lines[i].strip() != "$$":
                        buf.append(lines[i])
                        i += 1
                    if i < len(lines):
                        buf.append(lines[i])
                tex = extract_display_math(buf)
                self.add_formula(tex)
                i += 1
                continue
            # Imagen markdown
            img_m = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)\s*$", line.strip())
            if img_m:
                cap, src = img_m.group(1), img_m.group(2)
                path = resolve_figure(src)
                if path:
                    self.add_figure_file(path, cap)
                else:
                    self.set_font("Body", "I", 9)
                    self.set_text_color(90, 100, 110)
                    safe_multicell(self, 4.2, f"[Figura: {cap}]")
                    self.set_text_color(20, 28, 36)
                    self.set_font("Body", "", 10)
                i += 1
                continue
            if line.startswith("# "):
                self.set_font("Body", "B", 16)
                safe_multicell(self, 7, line[2:])
                self.ln(2)
                self.set_font("Body", "", 10)
            elif line.startswith("## "):
                self.ln(2)
                self.set_font("Body", "B", 12)
                safe_multicell(self, 6, line[3:])
                self.ln(1)
                self.set_font("Body", "", 10)
            elif line.startswith("### "):
                self.set_font("Body", "B", 11)
                safe_multicell(self, 5.5, line[4:])
                self.set_font("Body", "", 10)
            elif line.startswith("> "):
                self.set_text_color(150, 110, 50)
                self.set_font("Body", "", 9)
                safe_multicell(self, 4.5, line[2:])
                self.set_text_color(20, 28, 36)
                self.set_font("Body", "", 10)
            elif line.startswith("|"):
                self.set_font("Body", "", 9)
                safe_multicell(self, 4.2, replace_inline_math(line.replace("|", " · ")))
                self.set_font("Body", "", 10)
            elif re.match(r"^[-*]\s+", line):
                safe_multicell(self, 5, "• " + re.sub(r"^[-*]\s+", "", line))
            elif re.match(r"^\d+\.\s+", line):
                safe_multicell(self, 5, line)
            elif not line.strip():
                self.ln(2)
            else:
                safe_multicell(self, 5, line)
            i += 1


def entry_body(lang: str, e: dict) -> tuple[str, str, str] | None:
    """Devuelve (slug, title, body) o None si falta el md."""
    src_root = ROOT if lang == "es" else ROOT / "en"
    md_path = src_root / e["path"]
    if not md_path.exists():
        print("MISSING", md_path, file=sys.stderr)
        return None
    raw = md_path.read_text(encoding="utf-8")
    fm, body = parse_frontmatter(raw)
    title = fm.get("title") or e.get("title") or md_path.stem
    slug = Path(e["path"]).stem
    if not body.lstrip().startswith("# "):
        body = f"# {title}\n\n{body}"
    return slug, str(title), body


def build_lang(lang: str, entries: list) -> int:
    out_dir = OUT if lang == "es" else OUT / "en"
    out_dir.mkdir(parents=True, exist_ok=True)
    n = 0
    for e in entries:
        got = entry_body(lang, e)
        if not got:
            continue
        slug, _title, body = got
        pdf = WikiPDF(page_label=f"{lang}/{slug}")
        pdf.add_markdown(body)
        out = out_dir / f"{slug}.pdf"
        pdf.output(str(out))
        n += 1
        print("PDF", out.relative_to(REPO))
    return n


def build_combined(lang: str, entries: list) -> Path:
    out_dir = OUT if lang == "es" else OUT / "en"
    out_dir.mkdir(parents=True, exist_ok=True)
    label = "completa" if lang == "es" else "complete"
    pdf = WikiPDF(page_label=f"{lang}/{label}", show_banner_every_page=False)

    # Portada
    pdf.add_page()
    pdf.set_font("Body", "B", 22)
    pdf.ln(28)
    pdf.multi_cell(0, 10, "TUEP / TUPS", align="C")
    pdf.ln(4)
    pdf.set_font("Body", "B", 14)
    title = "Wiki completa" if lang == "es" else "Complete wiki"
    pdf.multi_cell(0, 7, title, align="C")
    pdf.ln(6)
    pdf.set_font("Body", "", 10)
    pdf.set_text_color(150, 110, 50)
    pdf.multi_cell(0, 5, BANNER, align="C")
    pdf.set_text_color(20, 28, 36)
    pdf.ln(10)
    pdf.set_font("Body", "", 10)
    toc_h = "Contenido" if lang == "es" else "Contents"
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Body", "B", 12)
    pdf.multi_cell(0, 6, toc_h, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Body", "", 10)
    pdf.ln(2)
    for e in entries:
        got = entry_body(lang, e)
        if not got:
            continue
        _slug, title, _body = got
        if pdf.get_y() > pdf.h - pdf.b_margin - 10:
            pdf.add_page()
        pdf.set_x(pdf.l_margin)
        pdf.multi_cell(
            0, 5, f"- {title.translate(_GLYPH_FIX)}", new_x="LMARGIN", new_y="NEXT"
        )

    for e in entries:
        got = entry_body(lang, e)
        if not got:
            continue
        slug, _title, body = got
        pdf.page_label = f"{lang}/{slug}"
        pdf._first_content = True
        pdf.add_markdown(body, new_page=True)

    out = out_dir / COMBINED_NAME
    pdf.output(str(out))
    print("PDF", out.relative_to(REPO))
    return out


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    meta = load_meta_yaml(META_PATH)
    entries = meta.get("entries") or []
    n = 0
    for lang in ("es", "en"):
        n += build_lang(lang, entries)
        build_combined(lang, entries)
        n += 1
    print(f"Generated {n} PDFs → {OUT} (+ en/ + completa)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
