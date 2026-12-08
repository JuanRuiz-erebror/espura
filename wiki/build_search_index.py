#!/usr/bin/env python3
"""Genera web/search-index.json (wiki + FAQ + secciones landing + sims).

Uso:
  python3 wiki/build_search_index.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
WEB = REPO / "web"
META_PATH = ROOT / "_meta.yaml"
OUT = WEB / "search-index.json"

sys.path.insert(0, str(ROOT))
from lib_md import load_meta_yaml, parse_frontmatter  # noqa: E402

GROUP_LABEL = {
    "es": {
        "meta": "Wiki · Empieza",
        "axiomas": "Wiki · Axiomas",
        "apartados": "Wiki · Apartados",
        "consenso": "Wiki · Modelo Estándar",
        "contraste": "Wiki · Contraste",
        "filosofia": "Wiki · Filosofía",
        "spaxium": "Wiki · Fuentes",
        "faq": "FAQ",
        "web": "Web",
        "sims": "Simulación",
    },
    "en": {
        "meta": "Wiki · Start",
        "axiomas": "Wiki · Axioms",
        "apartados": "Wiki · Sections",
        "consenso": "Wiki · Standard Model",
        "contraste": "Wiki · Contrast",
        "filosofia": "Wiki · Philosophy",
        "spaxium": "Wiki · Sources",
        "faq": "FAQ",
        "web": "Site",
        "sims": "Simulation",
    },
}

LANDING = {
    "es": [
        {
            "id": "web-camino",
            "title": "Empieza aquí · el camino",
            "href": "index.html#camino",
            "keywords": ["camino", "empieza", "ruta", "start"],
        },
        {
            "id": "web-vision",
            "title": "Visión global",
            "href": "index.html#vision",
            "keywords": ["visión", "vision", "cascada", "escalas", "global"],
        },
        {
            "id": "web-idea",
            "title": "La idea · fundamentos",
            "href": "index.html#idea",
            "keywords": ["idea", "fundamentos", "axiomas", "espacio"],
        },
        {
            "id": "web-emerge",
            "title": "Física que emerge",
            "href": "index.html#emerge",
            "keywords": ["física", "emerge", "luz", "materia", "gravedad"],
        },
        {
            "id": "web-informe",
            "title": "Informe científico",
            "href": "index.html#informe",
            "keywords": ["informe", "report", "comité", "pdf", "científico"],
        },
        {
            "id": "web-faq",
            "title": "Preguntas frecuentes",
            "href": "index.html#faq",
            "keywords": ["faq", "preguntas", "dudas"],
        },
        {
            "id": "web-contacto",
            "title": "Contacto",
            "href": "index.html#contacto",
            "keywords": ["contacto", "contact", "email", "correo"],
        },
    ],
    "en": [
        {
            "id": "web-camino",
            "title": "Start here · the path",
            "href": "index.html#camino",
            "keywords": ["path", "start", "camino"],
        },
        {
            "id": "web-vision",
            "title": "Global vision",
            "href": "index.html#vision",
            "keywords": ["vision", "cascade", "scales", "global"],
        },
        {
            "id": "web-idea",
            "title": "The idea · foundations",
            "href": "index.html#idea",
            "keywords": ["idea", "foundations", "axioms", "space"],
        },
        {
            "id": "web-emerge",
            "title": "Emerging physics",
            "href": "index.html#emerge",
            "keywords": ["physics", "light", "matter", "gravity"],
        },
        {
            "id": "web-informe",
            "title": "Scientific report",
            "href": "index.html#informe",
            "keywords": ["report", "committee", "pdf", "scientific"],
        },
        {
            "id": "web-faq",
            "title": "Frequently asked questions",
            "href": "index.html#faq",
            "keywords": ["faq", "questions"],
        },
        {
            "id": "web-contacto",
            "title": "Contact",
            "href": "index.html#contacto",
            "keywords": ["contact", "email"],
        },
    ],
}

SIMS = {
    "es": [
        {
            "id": "sims-hub",
            "title": "Consola de simulación",
            "href": "simulations/",
            "keywords": ["simulación", "consola", "malla", "three.js", "demo"],
        },
        {
            "id": "sims-planck",
            "title": "Simulación · escala Planck / tensión",
            "href": "simulations/#planck",
            "keywords": ["planck", "tensión", "elástica", "disfenoides", "onda"],
        },
        {
            "id": "sims-atom",
            "title": "Simulación · átomo / orbitales",
            "href": "simulations/#atom",
            "keywords": ["átomo", "orbital", "electrón", "nudo"],
        },
        {
            "id": "sims-bridges",
            "title": "Simulación · Puentes TUEP",
            "href": "simulations/#bridges",
            "keywords": ["puentes", "bridges", "lorentz", "inercia", "materia oscura"],
        },
        {
            "id": "sims-falsify",
            "title": "Simulación · F1–F6 falsabilidad",
            "href": "simulations/#falsify",
            "keywords": ["falsabilidad", "f1", "f6", "predicción"],
        },
        {
            "id": "kernel-hub",
            "title": "Núcleo numérico TUEP",
            "href": "kernel/",
            "keywords": [
                "núcleo",
                "nucleo",
                "kernel",
                "tuep-kernel",
                "npm",
                "test",
                "fórmulas",
                "auditable",
                "maxwell",
                "viz",
            ],
        },
        {
            "id": "kernel-viz",
            "title": "Núcleo · visualización 2D",
            "href": "kernel/viz/",
            "keywords": ["núcleo", "nucleo", "kernel", "viz", "onda", "maxwell", "bell", "dispersión"],
        },
    ],
    "en": [
        {
            "id": "sims-hub",
            "title": "Simulation console",
            "href": "simulations/",
            "keywords": ["simulation", "console", "mesh", "demo"],
        },
        {
            "id": "sims-planck",
            "title": "Simulation · Planck / tension scale",
            "href": "simulations/#planck",
            "keywords": ["planck", "tension", "elastic", "disphenoid", "wave"],
        },
        {
            "id": "sims-atom",
            "title": "Simulation · atom / orbitals",
            "href": "simulations/#atom",
            "keywords": ["atom", "orbital", "electron", "knot"],
        },
        {
            "id": "sims-bridges",
            "title": "Simulation · TUEP Bridges",
            "href": "simulations/#bridges",
            "keywords": ["bridges", "lorentz", "inertia", "dark matter"],
        },
        {
            "id": "sims-falsify",
            "title": "Simulation · F1–F6 falsifiability",
            "href": "simulations/#falsify",
            "keywords": ["falsifiability", "f1", "f6", "prediction"],
        },
        {
            "id": "kernel-hub",
            "title": "TUPS numerical core",
            "href": "kernel/",
            "keywords": [
                "core",
                "kernel",
                "tuep-kernel",
                "npm",
                "test",
                "formulas",
                "auditable",
                "maxwell",
                "viz",
            ],
        },
        {
            "id": "kernel-viz",
            "title": "Core · 2D visualization",
            "href": "kernel/viz/",
            "keywords": ["core", "kernel", "viz", "wave", "maxwell", "bell", "dispersion"],
        },
    ],
}


def slug_from_path(rel: str) -> str:
    return Path(rel).stem


def normalize(s: str) -> str:
    s = s.lower()
    repl = (
        ("á", "a"),
        ("é", "e"),
        ("í", "i"),
        ("ó", "o"),
        ("ú", "u"),
        ("ü", "u"),
        ("ñ", "n"),
        ("–", "-"),
        ("—", "-"),
        ("ᵢ", "i"),
        ("ⱼ", "j"),
        ("ℓ", "l"),
        ("𝒯", "t"),
        ("τ", "tau"),
        ("σ", "sigma"),
        ("ψ", "psi"),
    )
    for a, b in repl:
        s = s.replace(a, b)
    return s


def tokens(*parts: str) -> list[str]:
    bag: list[str] = []
    seen: set[str] = set()
    for part in parts:
        if not part:
            continue
        for raw in re.split(r"[^\w.+]+", normalize(part), flags=re.UNICODE):
            t = raw.strip("._")
            if len(t) < 2:
                continue
            if t in seen:
                continue
            seen.add(t)
            bag.append(t)
    return bag


def glance_keywords(md_path: Path) -> list[str]:
    if not md_path.is_file():
        return []
    text = md_path.read_text(encoding="utf-8")
    _, body = parse_frontmatter(text)
    m = re.search(
        r"##\s+En una mirada|##\s+At a glance",
        body,
        re.I,
    )
    if not m:
        return []
    chunk = body[m.end() : m.end() + 600]
    # stop at next heading
    stop = re.search(r"\n##\s+", chunk)
    if stop:
        chunk = chunk[: stop.start()]
    words = tokens(re.sub(r"[`*_\[\]()#>]", " ", chunk))
    return words[:24]


def parse_faq_from_i18n(i18n_path: Path) -> dict[str, list[dict]]:
    text = i18n_path.read_text(encoding="utf-8")
    out: dict[str, list[dict]] = {"es": [], "en": []}

    # Split roughly into es / en blocks by "en: {" after es block
    # Prefer key-by-key extraction with language context via order of object literals
    es_block_m = re.search(r"\bes\s*:\s*\{", text)
    en_block_m = re.search(r"\ben\s*:\s*\{", text)
    if not es_block_m or not en_block_m:
        return out

    es_text = text[es_block_m.end() : en_block_m.start()]
    en_text = text[en_block_m.end() :]

    def js_str(s: str) -> str:
        return (
            s.replace(r"\/", "/")
            .replace(r"\n", "\n")
            .replace(r"\t", "\t")
            .replace(r'\"', '"')
            .replace(r"\\", "\\")
        )

    def extract(block: str, lang: str) -> None:
        qs = {
            int(m.group(1)): js_str(m.group(2))
            for m in re.finditer(
                r'"faq\.q(\d+)"\s*:\s*"((?:\\.|[^"\\])*)"',
                block,
            )
        }
        as_ = {
            int(m.group(1)): js_str(m.group(2))
            for m in re.finditer(
                r'"faq\.a(\d+)"\s*:\s*"((?:\\.|[^"\\])*)"',
                block,
            )
        }
        for n in sorted(qs):
            title = qs[n]
            ans_plain = re.sub(r"<[^>]+>", " ", as_.get(n, ""))
            out[lang].append(
                {
                    "id": f"faq-q{n}",
                    "title": title,
                    "kind": "faq",
                    "group": GROUP_LABEL[lang]["faq"],
                    "href": f"index.html#faq-q{n}",
                    "keywords": tokens(title, ans_plain, f"faq{n}", f"q{n}"),
                }
            )

    extract(es_text, "es")
    extract(en_text, "en")
    return out


def wiki_href(lang: str, slug: str) -> str:
    if lang == "en":
        return f"wiki/en/pages/{slug}.html"
    return f"wiki/pages/{slug}.html"


def build() -> dict:
    meta = load_meta_yaml(META_PATH)
    entries = meta.get("entries") or []
    faq = parse_faq_from_i18n(WEB / "i18n.js")

    index: dict[str, list[dict]] = {"es": [], "en": []}

    for lang in ("es", "en"):
        for item in LANDING[lang]:
            index[lang].append(
                {
                    **item,
                    "kind": "web",
                    "group": GROUP_LABEL[lang]["web"],
                    "keywords": tokens(item["title"], *item.get("keywords", [])),
                }
            )
        for item in SIMS[lang]:
            index[lang].append(
                {
                    **item,
                    "kind": "sims",
                    "group": GROUP_LABEL[lang]["sims"],
                    "keywords": tokens(item["title"], *item.get("keywords", [])),
                }
            )
        index[lang].extend(faq[lang])

        src_root = ROOT if lang == "es" else ROOT / "en"
        for e in entries:
            path = e.get("path") or ""
            slug = slug_from_path(path)
            md_path = src_root / path
            fm: dict = {}
            if md_path.is_file():
                fm, _ = parse_frontmatter(md_path.read_text(encoding="utf-8"))
            title = str(fm.get("title") or e.get("title") or slug)
            group = str(e.get("group") or "meta")
            kw = tokens(
                title,
                slug,
                str(e.get("id") or ""),
                group,
                *glance_keywords(md_path),
            )
            # Aliases útiles
            if "disfenoid" in normalize(title) or "disfenoid" in slug:
                kw.extend(tokens("disfenoides", "disphenoid", "tetraedro", "tetrahedron", "bcc"))
            if "lorentz" in normalize(title):
                kw.extend(tokens("lorentz", "relatividad", "relativity", "SME"))
            if "gravedad" in normalize(title) or "gravity" in normalize(title):
                kw.extend(tokens("gravedad", "gravity", "subpresión", "underpressure", "G"))
            # Tiempo de Planck ≡ Δτ del ciclo (faltas: plank; EN: planck time)
            slug_l = normalize(slug)
            title_l = normalize(title)
            if any(
                s in slug_l or s in title_l
                for s in (
                    "iv-ciclos",
                    "ciclos",
                    "v-velocidad",
                    "velocidad-luz",
                    "velocidad-c",
                    "06-ecuacion",
                    "ecuacion-maestra",
                    "iii-sin-tiempo",
                    "sin-tiempo",
                    "presente-global",
                    "constantes-h",
                    "masa-energia",
                )
            ):
                kw.extend(
                    tokens(
                        "tiempo de planck",
                        "tiempo planck",
                        "planck time",
                        "planck",
                        "plank",
                        "t_p",
                        "delta tau",
                        "deltatau",
                        "ciclo",
                        "ciclos",
                        "tick",
                        "latido",
                    )
                )
            index[lang].append(
                {
                    "id": f"wiki-{e.get('id') or slug}",
                    "title": title,
                    "kind": "wiki",
                    "group": GROUP_LABEL[lang].get(group, group),
                    "href": wiki_href(lang, slug),
                    "keywords": sorted(set(kw)),
                }
            )

    return index


def main() -> int:
    index = build()
    OUT.write_text(
        json.dumps(index, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    n_es = len(index["es"])
    n_en = len(index["en"])
    print(f"Wrote {OUT.relative_to(REPO)} ({n_es} ES + {n_en} EN entries)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
