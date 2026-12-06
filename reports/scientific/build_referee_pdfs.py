#!/usr/bin/env python3
"""PDF tipográfico del paquete árbitro TUEP (fpdf2 + mathtext).

Uso (desde la raíz del repo):
  python3 reports/scientific/build_referee_pdfs.py

Salida:
  reports/scientific/*.pdf
  web/public/reports/*.pdf
"""

from __future__ import annotations

import os
import re
import sys
import tempfile
from pathlib import Path

from fpdf import FPDF

REPO = Path(__file__).resolve().parents[2]
SRC = Path(__file__).resolve().parent
OUT_WEB = REPO / "web" / "public" / "reports"
WIKI = REPO / "wiki"

sys.path.insert(0, str(WIKI))
os.environ.setdefault("MPLCONFIGDIR", str(Path(tempfile.gettempdir()) / "tuep-mpl"))
Path(os.environ["MPLCONFIGDIR"]).mkdir(parents=True, exist_ok=True)

from lib_math_pdf import render_display_png, replace_inline_math  # noqa: E402

FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_ITAL = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Oblique.ttf"
FONT_MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

BANNER = "Estatus: hipótesis formalizada (TUEP). No constituye validación empírica."

DOCS = [
    "Informe_Cientifico_General_TUEP.md",
    "Informe_arbitro_TUEP_breve_v1.md",
    "Predicciones_diferenciales_TUEP_v1.md",
    "Dispersion_3D_red_disfenoides_v1.md",
    "F3_ruido_tension_S_f_v1.md",
    "F5_BMV_Pent_v1.md",
    "F6_Lorentz_quiralidad_v1.md",
    "Ruta_Lorentz_efectivo_sigma_v1.md",
    "Mecanica_red_disfenoides_v1.md",
]

_GLYPH_FIX = str.maketrans(
    {
        "\U0001d49e": "C",
        "\U0001d4af": "T",
        "\u27c2": "⊥",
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


def strip_front_table_noise(md: str) -> str:
    # quita bloque YAML si lo hubiera
    if md.startswith("---"):
        parts = md.split("---", 2)
        if len(parts) >= 3:
            md = parts[2].lstrip("\n")
    return md


class ReportPDF(FPDF):
    def __init__(self, label: str):
        super().__init__(format="A4", unit="mm")
        self.label = label
        self.set_auto_page_break(auto=True, margin=16)
        self.add_font("Body", "", FONT_REG)
        self.add_font("Body", "B", FONT_BOLD)
        self.add_font("Body", "I", FONT_ITAL)
        self.add_font("Mono", "", FONT_MONO)
        self.set_margins(16, 16, 16)

    def header(self):
        self.set_font("Body", "", 8)
        self.set_text_color(90, 110, 125)
        self.cell(0, 5, BANNER, new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(180, 200, 210)
        self.line(self.l_margin, self.get_y(), self.w - self.r_margin, self.get_y())
        self.ln(3)
        self.set_text_color(20, 28, 36)

    def footer(self):
        self.set_y(-12)
        self.set_font("Body", "", 8)
        self.set_text_color(120, 130, 140)
        self.cell(0, 8, f"{self.label}  ·  p. {self.page_no()}", align="C")


def safe_multicell(pdf: FPDF, h: float, text: str):
    text = clean_md(text) if text else ""
    if not text.strip():
        pdf.ln(h * 0.35)
        return
    pdf.set_x(pdf.l_margin)
    width = pdf.w - pdf.l_margin - pdf.r_margin
    parts = []
    for token in text.split(" "):
        while pdf.get_string_width(token) > width - 1 and len(token) > 1:
            cut = max(1, int(len(token) * (width - 1) / max(pdf.get_string_width(token), 1)))
            parts.append(token[:cut])
            token = token[cut:]
        parts.append(token)
    pdf.multi_cell(width, h, " ".join(parts), new_x="LMARGIN", new_y="NEXT")


def add_display_math(pdf: ReportPDF, tex: str):
    try:
        png = render_display_png(tex, dpi=180)
    except Exception:
        png = None
    if not png or not Path(png).exists():
        pdf.set_font("Mono", "", 9)
        safe_multicell(pdf, 4.2, tex)
        pdf.set_font("Body", "", 10)
        return
    max_w = pdf.w - pdf.l_margin - pdf.r_margin
    from PIL import Image

    im = Image.open(png)
    w_px, h_px = im.size
    w_mm = min(max_w * 0.92, w_px * 25.4 / 180)
    h_mm = h_px * (w_mm / max(w_px, 1))
    if pdf.get_y() + h_mm > pdf.h - pdf.b_margin - 8:
        pdf.add_page()
    x = pdf.l_margin + (max_w - w_mm) / 2
    pdf.image(str(png), x=x, w=w_mm)
    pdf.ln(2)


def render_md(pdf: ReportPDF, md: str):
    lines = md.splitlines()
    i = 0
    in_code = False
    math_buf: list[str] = []
    in_math = False
    table_rows: list[list[str]] = []

    def flush_table():
        nonlocal table_rows
        if not table_rows:
            return
        # simple: cada fila como texto
        pdf.set_font("Body", "", 9)
        for row in table_rows:
            if all(re.match(r"^:?-+:?$", c.strip() or "") for c in row):
                continue
            safe_multicell(pdf, 4.0, " | ".join(c.strip() for c in row))
        pdf.ln(1)
        pdf.set_font("Body", "", 10)
        table_rows = []

    while i < len(lines):
        raw = lines[i]
        line = raw.rstrip()

        if line.strip().startswith("$$"):
            flush_table()
            if in_math:
                math_buf.append(line)
                tex = "\n".join(math_buf)
                m = re.search(r"\$\$(.*)\$\$", tex, flags=re.S)
                add_display_math(pdf, (m.group(1) if m else tex.replace("$$", "")).strip())
                math_buf = []
                in_math = False
            else:
                in_math = True
                math_buf = [line]
                if line.strip().count("$$") >= 2 and len(line.strip()) > 3:
                    m = re.search(r"\$\$(.*)\$\$", line)
                    add_display_math(pdf, (m.group(1) if m else "").strip())
                    math_buf = []
                    in_math = False
            i += 1
            continue

        if in_math:
            math_buf.append(line)
            i += 1
            continue

        if line.strip().startswith("```"):
            flush_table()
            in_code = not in_code
            i += 1
            continue

        if in_code:
            pdf.set_font("Mono", "", 8)
            safe_multicell(pdf, 3.6, line)
            pdf.set_font("Body", "", 10)
            i += 1
            continue

        if "|" in line and line.strip().startswith("|"):
            cells = [c for c in line.strip().strip("|").split("|")]
            table_rows.append(cells)
            i += 1
            # si la siguiente no es tabla, flush
            if i >= len(lines) or "|" not in lines[i]:
                flush_table()
            continue
        else:
            flush_table()

        if not line.strip():
            pdf.ln(2)
            i += 1
            continue

        if line.startswith("# "):
            pdf.set_font("Body", "B", 16)
            safe_multicell(pdf, 7, line[2:].strip())
            pdf.ln(2)
            pdf.set_font("Body", "", 10)
        elif line.startswith("## "):
            pdf.set_font("Body", "B", 13)
            safe_multicell(pdf, 6, line[3:].strip())
            pdf.ln(1.5)
            pdf.set_font("Body", "", 10)
        elif line.startswith("### "):
            pdf.set_font("Body", "B", 11)
            safe_multicell(pdf, 5.2, line[4:].strip())
            pdf.ln(1)
            pdf.set_font("Body", "", 10)
        elif line.startswith("> "):
            pdf.set_font("Body", "I", 10)
            safe_multicell(pdf, 4.6, line[2:].strip())
            pdf.set_font("Body", "", 10)
        elif re.match(r"^[-*] ", line):
            safe_multicell(pdf, 4.6, "• " + line[2:].strip())
        elif re.match(r"^\d+\.\s", line):
            safe_multicell(pdf, 4.6, line.strip())
        elif line.startswith("---"):
            pdf.ln(1)
            y = pdf.get_y()
            pdf.set_draw_color(190, 205, 215)
            pdf.line(pdf.l_margin, y, pdf.w - pdf.r_margin, y)
            pdf.ln(3)
        else:
            safe_multicell(pdf, 4.8, line)
        i += 1

    flush_table()


def build_one(name: str) -> Path:
    md_path = SRC / name
    if not md_path.exists():
        raise FileNotFoundError(md_path)
    md = strip_front_table_noise(md_path.read_text(encoding="utf-8"))
    label = name.replace(".md", "")
    pdf = ReportPDF(label=label)
    pdf.add_page()
    pdf.set_font("Body", "", 10)
    render_md(pdf, md)

    out_local = SRC / name.replace(".md", ".pdf")
    OUT_WEB.mkdir(parents=True, exist_ok=True)
    out_web = OUT_WEB / name.replace(".md", ".pdf")
    pdf.output(str(out_local))
    out_web.write_bytes(out_local.read_bytes())
    return out_web


def main() -> int:
    # Pillow opcional: si falta, add_display_math usa fallback
    try:
        import PIL  # noqa: F401
    except ImportError:
        print("Aviso: Pillow no instalado; las fórmulas display usarán fallback texto.")

    built = []
    for name in DOCS:
        if not (SRC / name).exists():
            print(f"SKIP (no existe): {name}")
            continue
        p = build_one(name)
        built.append(p)
        print(f"OK {p}")
    print(f"Hechos {len(built)} PDF")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
