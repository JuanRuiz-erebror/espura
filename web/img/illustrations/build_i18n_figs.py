#!/usr/bin/env python3
"""Build ES/EN illustration SVGs: labels inside, captions out (HTML)."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent

# Bottom captions removed from SVG → HTML figcaption (keys for reference)
CAPTIONS = {
    "ax-1": {"es": "Espacio = única sustancia", "en": "Space = sole substance"},
    "ax-2": {"es": "Vértices fijos · malla rígida", "en": "Fixed vertices · rigid mesh"},
    "ax-3": {"es": "Solo el ahora de la red", "en": "Only the network’s now"},
    "ax-4": {"es": "Actualización global por ciclo", "en": "Global update per cycle"},
    "ax-5": {"es": "Un salto por ciclo → velocidad límite", "en": "One hop per cycle → speed limit"},
    "ax-6": {"es": "Cuatro regímenes · misma red", "en": "Four regimes · same network"},
    "idea-1": {"es": "Una sola sustancia", "en": "A single substance"},
    "idea-2": {"es": "Cara–cara · vértices fijos", "en": "Face–face · fixed vertices"},
    "idea-3": {"es": "Geometría fija · solo σ", "en": "Fixed geometry · σ only"},
    "idea-4": {"es": "Mismos patrones de σ en la red", "en": "Same σ patterns on the network"},
    "q-discrete": {"es": "Del continuo al cuantizado", "en": "From continuous to quantized"},
    "eq-master": {"es": "Masa · luz · red", "en": "Mass · light · network"},
}

# Exact inner-label replacements ES → EN (captions handled separately)
LABELS = {
    "ax-1": {"vacío": "vacuum"},
    "ax-2": {"cara–cara": "face–face"},
    "ax-3": {
        "no es dimensión": "not a dimension",
        "Presente": "Present",
        "Global": "Global",
    },
    "ax-4": {},
    "ax-5": {
        "salto máximo = una celda": "max hop = one cell",
        "origen": "origin",
        "llegada": "arrival",
        "prohibido": "forbidden",
    },
    "ax-6": {
        "un solo mapa de esfuerzos": "one stress map",
        "fuerte": "strong",
        "débil": "weak",
        "gravedad": "gravity",
    },
    "idea-1": {"vacío": "vacuum"},
    "idea-2": {},
    "idea-3": {},
    "idea-4": {
        "luz": "light",
        "materia": "matter",
        "gravedad": "gravity",
    },
    "q-discrete": {
        "continuo": "continuous",
        "cuantizado": "quantized",
    },
    "eq-master": {
        "tensión  ×  (ℓₚ / Δτ)²": "tension  ×  (ℓₚ / Δτ)²",
        "tensión × (ℓₚ / Δτ)²": "tension × (ℓₚ / Δτ)²",
    },
}

# Caption strings as they appear today in SVG (to strip)
CAPTION_STRINGS = {
    "ax-1": ["Espacio = única sustancia"],
    "ax-2": ["vértices fijos · malla rígida"],
    "ax-3": ["solo el ahora de la red"],
    "ax-4": ["actualización global por ciclo"],
    "ax-5": ["un salto por ciclo → velocidad límite"],
    "ax-6": ["cuatro regímenes · misma red"],
    "idea-1": ["una sola sustancia"],
    "idea-2": ["cara–cara · vértices fijos"],
    "idea-3": ["geometría fija · solo σ"],
    "idea-4": ["mismos patrones de σ en la red"],
    "q-discrete": [],
    "eq-master": ["masa · luz · red"],
}


def strip_caption_texts(svg: str, stem: str) -> str:
    for cap in CAPTION_STRINGS.get(stem, []):
        # Remove whole <text>...</text> whose content equals caption
        pattern = re.compile(
            r"<text\b[^>]*>\s*" + re.escape(cap) + r"\s*</text>\s*",
            re.I,
        )
        svg = pattern.sub("", svg)
    return svg


def replace_labels(svg: str, stem: str, lang: str) -> str:
    if lang == "es":
        return svg
    for es, en in LABELS.get(stem, {}).items():
        # Replace text node content only
        svg = re.sub(
            r"(>)(\s*)" + re.escape(es) + r"(\s*)(</text>)",
            r"\1\2" + en + r"\3\4",
            svg,
        )
    return svg


def ensure_label_class(svg: str) -> str:
    """Mark remaining text as diagram labels (for CSS hooks if inlined later)."""
    def add_class(m: re.Match) -> str:
        tag = m.group(0)
        if 'class="' in tag:
            if "fig-label" in tag:
                return tag
            return re.sub(r'class="([^"]*)"', r'class="\1 fig-label"', tag, count=1)
        return tag.replace("<text", '<text class="fig-label"', 1)

    return re.sub(r"<text\b[^>]*>", add_class, svg)


def fix_positions(svg: str, stem: str) -> str:
    """Pull leftover bottom labels up into the diagram area."""
    fixes = {
        "ax-2": [(r'(cara–cara</text>)', None), (r'y="158"', 'y="132"')],
        "ax-6": [(r'y="72" text-anchor="middle" fill="#8aa0b4"[^>]*>\s*un solo mapa', None)],
    }
    if stem == "ax-2":
        svg = svg.replace('y="158"', 'y="132"', 1)
    if stem == "ax-5":
        # keep origen/llegada/prohibido as labels; they sit above former caption
        pass
    if stem == "eq-master":
        # tension gloss was mid; caption was bottom — nudge gloss
        svg = re.sub(
            r'(font-size="11">)tensión',
            r'\1tensión',
            svg,
        )
    return svg


def process(stem: str) -> None:
    src = ROOT / f"{stem}.svg"
    if not src.exists():
        raise SystemExit(f"missing {src}")
    raw = src.read_text()
    base = strip_caption_texts(raw, stem)
    base = fix_positions(base, stem)
    base = ensure_label_class(base)

    es = replace_labels(base, stem, "es")
    en = replace_labels(base, stem, "en")

    # For idea-2, caption was the only text — add a small face–face label if none left
    if stem == "idea-2" and "<text" not in es:
        # insert label near shared face
        insert = (
            '<text class="fig-label" x="80" y="58" text-anchor="middle" '
            'fill="#d4a35a" font-family="system-ui,sans-serif" font-size="8">cara–cara</text>\n'
        )
        es = es.replace("</svg>", insert + "</svg>")
        en = en.replace(
            "</svg>",
            insert.replace("cara–cara", "face–face") + "</svg>",
        )

    # q-discrete: add caption was empty; labels stay; enlarge viewBox bottom not needed

    # eq-master: after stripping caption, keep formula + tension gloss as labels
    (ROOT / f"{stem}.svg").write_text(es)
    (ROOT / f"{stem}.en.svg").write_text(en)
    print(f"wrote {stem}.svg + {stem}.en.svg")


def main() -> None:
    for stem in CAPTIONS:
        process(stem)
    # dump captions JSON-ish for i18n paste
    print("\n--- captions ---")
    for k, v in CAPTIONS.items():
        print(f'      "fig.{k}.cap": "{v["es"]}",')
    print("--- en ---")
    for k, v in CAPTIONS.items():
        print(f'      "fig.{k}.cap": "{v["en"]}",')


if __name__ == "__main__":
    main()
