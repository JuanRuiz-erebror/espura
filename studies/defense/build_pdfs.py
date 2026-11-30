#!/usr/bin/env python3
"""Genera PDFs de la batería studies/defense (guiones + memorias + volumen completo).

Uso:
  python3 studies/defense/build_pdfs.py

Salida:
  studies/defense/pdf/piezas/…/*.pdf
  studies/defense/pdf/Espura_TUEP_Bateria_Defensa_completa.pdf
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parent
PDF_ROOT = ROOT / "pdf"
PIEZAS = PDF_ROOT / "piezas"
COMBINED = PDF_ROOT / "Espura_TUEP_Bateria_Defensa_completa.pdf"

FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

BANNER = "Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica."

ORDER = [
    "axiomas/I-sustancialidad",
    "axiomas/II-disfenoides",
    "axiomas/III-sin-tiempo",
    "axiomas/IV-ciclos",
    "axiomas/V-velocidad-c",
    "axiomas/VI-tensor-sigma",
    "apartados/01-geometria-disfenoides",
    "apartados/02-cuantizacion-area-volumen",
    "apartados/03-dinamica-tension",
    "apartados/04-ondas-hertzianas",
    "apartados/05-materia-atomos-espin",
    "apartados/06-ecuacion-maestra",
    "apartados/07-unificacion-fuerzas",
    "apartados/08-gravedad-subpresion",
    "apartados/09-dilatacion-mecanica",
    "apartados/10-correlaciones-cuanticas",
    "apartados/11-falsabilidad-F1-F6",
    "apartados/12-limitaciones-contraste",
]


def clean_md(text: str) -> str:
    text = text.replace("\u00a0", " ")
    # drop markdown links keep label
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    # bold/italic
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    # soft-wrap ultra-long tokens (math)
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
    # break any remaining ultra-long tokens
    parts = []
    for token in text.split(" "):
        while pdf.get_string_width(token) > width - 1 and len(token) > 1:
            # binary split
            cut = max(1, int(len(token) * (width - 1) / max(pdf.get_string_width(token), 1)))
            parts.append(token[:cut])
            token = token[cut:]
        parts.append(token)
    text = " ".join(parts)
    pdf.multi_cell(width, h, text, new_x="LMARGIN", new_y="NEXT", **kwargs)


class DefensePDF(FPDF):
    def __init__(self):
        super().__init__(format="A4", unit="mm")
        self.set_auto_page_break(auto=True, margin=18)
        self.add_font("Body", "", FONT_REG)
        self.add_font("Body", "B", FONT_BOLD)
        self.add_font("Mono", "", FONT_MONO)
        self.set_margins(18, 16, 18)

    def footer(self):
        self.set_y(-12)
        self.set_font("Body", "", 8)
        self.set_text_color(110, 120, 130)
        self.cell(0, 8, f"Espura / TUEP · defensa · {self.page_no()}", align="C")

    def header_banner(self):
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

    def add_markdown(self, md: str, title_fallback: str = ""):
        self.add_page()
        self.header_banner()
        lines = md.splitlines()
        i = 0
        in_code = False
        code_buf: list[str] = []
        table_buf: list[str] = []

        def flush_table():
            nonlocal table_buf
            if not table_buf:
                return
            rows = []
            for row in table_buf:
                if re.match(r"^\|?\s*:?-+", row.replace("|", " ").strip()) or set(row.replace("|", "").strip()) <= set("-: "):
                    continue
                cells = [clean_md(c.strip()) for c in row.strip().strip("|").split("|")]
                rows.append(cells)
            table_buf = []
            if not rows:
                return
            self.set_font("Body", "", 9)
            self.set_text_color(40, 50, 60)
            for cells in rows:
                line = "  ·  ".join(cells)
                safe_multicell(self, 4.5, line)
            self.ln(2)
            self.set_text_color(20, 28, 36)

        def flush_code():
            nonlocal code_buf
            if not code_buf:
                return
            block = clean_md("\n".join(code_buf))
            code_buf = []
            self.set_fill_color(245, 247, 250)
            self.set_font("Mono", "", 8.5)
            self.set_text_color(30, 40, 50)
            safe_multicell(self, 4.2, block, fill=True)
            self.ln(2)
            self.set_text_color(20, 28, 36)

        first_h1 = True
        while i < len(lines):
            raw = lines[i]
            i += 1

            if raw.strip().startswith("```"):
                if in_code:
                    flush_code()
                    in_code = False
                else:
                    flush_table()
                    in_code = True
                    code_buf = []
                continue

            if in_code:
                code_buf.append(raw)
                continue

            if raw.strip().startswith("|"):
                table_buf.append(raw)
                continue
            else:
                flush_table()

            if raw.strip().startswith("> "):
                self.set_font("Body", "", 9)
                self.set_text_color(150, 110, 50)
                safe_multicell(self, 4.5, raw.strip()[2:])
                self.ln(1)
                self.set_text_color(20, 28, 36)
                continue

            if raw.startswith("# "):
                flush_table()
                t = raw[2:].strip()
                if first_h1:
                    first_h1 = False
                else:
                    self.ln(2)
                self.set_font("Body", "B", 16)
                safe_multicell(self, 7, t)
                self.ln(2)
                continue

            if raw.startswith("## "):
                self.ln(2)
                self.set_font("Body", "B", 12)
                self.set_text_color(30, 70, 95)
                safe_multicell(self, 6, raw[3:].strip())
                self.ln(1)
                self.set_text_color(20, 28, 36)
                continue

            if raw.startswith("### "):
                self.ln(1.5)
                self.set_font("Body", "B", 10.5)
                safe_multicell(self, 5.2, raw[4:].strip())
                self.ln(0.8)
                continue

            if raw.strip() == "---":
                self.ln(1)
                y = self.get_y()
                self.set_draw_color(200, 210, 220)
                self.line(18, y, 192, y)
                self.ln(3)
                continue

            if raw.strip().startswith("- ") or re.match(r"^\d+\.\s", raw.strip()):
                self.set_font("Body", "", 10)
                safe_multicell(self, 5, "• " + re.sub(r"^(\d+\.\s|- )", "", raw.strip()))
                continue

            if not raw.strip():
                self.ln(1.5)
                continue

            # math-ish display lines
            if raw.strip().startswith("$$") or (raw.strip().startswith("$") and raw.strip().endswith("$") and len(raw.strip()) > 2):
                self.set_font("Mono", "", 9)
                self.set_text_color(50, 60, 70)
                safe_multicell(self, 4.5, raw.strip().strip("$"))
                self.set_text_color(20, 28, 36)
                self.ln(1)
                continue

            self.set_font("Body", "", 10)
            safe_multicell(self, 5, raw)

        flush_table()
        flush_code()
        if first_h1 and title_fallback:
            # empty? still ok
            pass


def collect_sources() -> list[tuple[str, Path]]:
    out: list[tuple[str, Path]] = []
    for rel in ORDER:
        folder = ROOT / rel
        for name in ("guion.md", "memoria.md"):
            p = folder / name
            if p.exists():
                out.append((f"{rel}/{name}", p))
    return out


def write_piece_pdf(rel: str, src: Path) -> Path:
    dest = PIEZAS / Path(rel).with_suffix(".pdf")
    dest.parent.mkdir(parents=True, exist_ok=True)
    pdf = DefensePDF()
    pdf.add_markdown(src.read_text(encoding="utf-8"), title_fallback=rel)
    pdf.output(str(dest))
    return dest


def write_combined(sources: list[tuple[str, Path]]) -> Path:
    PDF_ROOT.mkdir(parents=True, exist_ok=True)
    pdf = DefensePDF()
    # cover
    pdf.add_page()
    pdf.header_banner()
    pdf.ln(20)
    pdf.set_font("Body", "B", 22)
    pdf.multi_cell(0, 10, "Espura / TUEP", align="C")
    pdf.ln(4)
    pdf.set_font("Body", "B", 14)
    pdf.multi_cell(0, 7, "Batería de estudios de defensa", align="C")
    pdf.ln(3)
    pdf.set_font("Body", "", 11)
    pdf.multi_cell(0, 6, "Guiones orales + memorias técnicas\nAxiomas I–VI y apartados 01–12", align="C")
    pdf.ln(8)
    pdf.set_font("Body", "", 9)
    pdf.set_text_color(100, 110, 120)
    pdf.multi_cell(
        0,
        5,
        "Hipótesis formalizada. No constituye validación empírica.\nFuente: informe científico v3.",
        align="C",
    )
    pdf.set_text_color(20, 28, 36)

    for rel, src in sources:
        pdf.add_markdown(src.read_text(encoding="utf-8"), title_fallback=rel)

    pdf.output(str(COMBINED))
    return COMBINED


def main() -> int:
    if not Path(FONT_REG).exists():
        print("Falta DejaVuSans.ttf", file=sys.stderr)
        return 1
    sources = collect_sources()
    if not sources:
        print("No hay fuentes .md", file=sys.stderr)
        return 1
    print(f"Piezas: {len(sources)}")
    for rel, src in sources:
        dest = write_piece_pdf(rel, src)
        print(" ", dest.relative_to(ROOT))
    combined = write_combined(sources)
    print("Completa:", combined.relative_to(ROOT))
    # espejo web
    web_pub = ROOT.parents[1] / "web" / "public"
    if web_pub.is_dir():
        target = web_pub / "batería-defensa-tuep.pdf".encode("utf-8").decode("utf-8")
        # avoid weird unicode filename issues
        target = web_pub / "bateria-defensa-tuep.pdf"
        target.write_bytes(combined.read_bytes())
        print("Web:", target)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
