#!/usr/bin/env python3
"""Compila wiki (ES + EN) → web/wiki/ y web/wiki/en/

Uso:
  python3 wiki/build_wiki.py
"""

from __future__ import annotations

import hashlib
import html
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
WEB = REPO / "web" / "wiki"
META_PATH = ROOT / "_meta.yaml"
SITE = "https://espura.vercel.app"


def asset_v(rel_under_web_wiki: str) -> str:
    """Query ?v=… para invalidar caché de CSS/JS al cambiar el fichero."""
    path = WEB / rel_under_web_wiki
    if not path.is_file():
        return "0"
    return hashlib.md5(path.read_bytes()).hexdigest()[:10]


def with_v(href: str, version: str) -> str:
    sep = "&" if "?" in href else "?"
    return f"{href}{sep}v={version}"

sys.path.insert(0, str(ROOT))
from lib_md import load_meta_yaml, md_to_html, parse_frontmatter  # noqa: E402

UI = {
    "es": {
        "html_lang": "es",
        "meta_desc": "{title} — wiki TUEP (Teoría Unificada del Espacio Puro). Hipótesis formalizada de espacio cuantizado; no validación empírica.",
        "hub_desc": "Wiki didáctica de TUEP: axiomas, apartados y contraste con la física aceptada (Modelo Estándar, RG, experimentos).",
        "hub_title": "Wiki TUEP",
        "hub_h1": "Wiki TUEP",
        "wiki_label": "Wiki TUEP",
        "hub_kicker": "Teoría Unificada del Espacio Puro",
        "hub_lede": "Sigue el camino de la izquierda, de lo más básico a lo completo. Cada página empieza en lenguaje sencillo; el detalle técnico viene después. Hipótesis formalizada — no validación empírica.",
        "menu": "Abrir índice",
        "landing": "Inicio",
        "sims": "Simulaciones",
        "pdf": "PDF",
        "pdf_all": "PDF completo",
        "side_foot": "Hipótesis formalizada · sin validación empírica",
        "prev": "Anterior",
        "next": "Siguiente",
        "demo_h": "Demostración gráfica",
        "demo_note": "Mini-demo didáctica — no es un motor físico completo.",
        "report": "Informe canónico:",
        "nav.start": "Empieza",
        "nav.foundations": "Idea",
        "nav.physics": "Física",
        "nav.report": "Informe",
        "nav.wiki": "Wiki",
        "nav.sims": "Simulación",
        "groups": {
            "meta": "Empieza aquí",
            "axiomas": "1 · Axiomas (la base)",
            "apartados": "2 · Apartados (el desarrollo)",
            "consenso": "3 · Modelo Estándar (consenso)",
            "contraste": "4 · Física de contraste",
            "filosofia": "5 · Filosofía / ontología",
            "spaxium": "Fuentes citadas",
        },
    },
    "en": {
        "html_lang": "en",
        "meta_desc": "{title} — TUPS wiki (Theory of Unified Pure Space). Formalized quantized-space hypothesis; not empirical validation.",
        "hub_desc": "Didactic TUPS wiki: axioms, sections, and contrast with accepted physics (Standard Model, GR, experiments).",
        "hub_title": "Wiki TUPS",
        "hub_h1": "Wiki TUPS",
        "wiki_label": "Wiki TUPS",
        "hub_kicker": "Theory of Unified Pure Space",
        "hub_lede": "Follow the left path from the basics to the full picture. Every page starts in plain language; technical detail comes later. Formalized hypothesis — not empirical validation.",
        "menu": "Open index",
        "landing": "Home",
        "sims": "Simulations",
        "pdf": "PDF",
        "pdf_all": "Full PDF",
        "side_foot": "Formalized hypothesis · no empirical validation claimed",
        "prev": "Previous",
        "next": "Next",
        "demo_h": "Graphic demonstration",
        "demo_note": "Didactic mini-demo — not a full physical engine.",
        "report": "Canonical report:",
        "nav.start": "Start",
        "nav.foundations": "Idea",
        "nav.physics": "Physics",
        "nav.report": "Report",
        "nav.wiki": "Wiki",
        "nav.sims": "Simulation",
        "groups": {
            "meta": "Start here",
            "axiomas": "1 · Axioms (the ground)",
            "apartados": "2 · Sections (the build-up)",
            "consenso": "3 · Standard Model (consensus)",
            "contraste": "4 · Physics contrast",
            "filosofia": "5 · Philosophy / ontology",
            "spaxium": "Cited sources",
        },
    },
}


def slug_from_path(rel: str) -> str:
    return Path(rel).stem


def pdf_anchor(href: str, label: str, *, cls: str) -> str:
    """Enlace PDF que fuerza descarga y no navega fuera de la wiki."""
    filename = Path(href).name
    return (
        f'<a class="{cls}" href="{href}" download="{html.escape(filename)}" '
        f'rel="noopener">{html.escape(label)}</a>'
    )


def header_asset_href(css_wiki: str, name: str) -> str:
    """Ruta a un asset en web/ (site-header.css|js) relativa al HTML generado."""
    depth = css_wiki.count("../")
    if depth == 0:
        return f"../{name}"
    return ("../" * (depth + 1)) + name


def header_css_href(css_wiki: str) -> str:
    return header_asset_href(css_wiki, "site-header.css") + "?v=acad1"


def header_js_href(css_wiki: str) -> str:
    return header_asset_href(css_wiki, "site-header.js") + "?v=search-fuzzy1"


def rewrite_img_src(body_html: str, img_prefix: str) -> str:
    """Normaliza cualquier ruta a illustrations/ o img/*.svg → prefijo del build.

    Importante: no usar replace de subcadenas cortas tipo ``../web/img/…`` sobre
    ``../../web/img/…`` (generaba ``../../../img/`` y rompía las páginas EN).
    """
    body_html = re.sub(
        r"(?:\.\./)*(?:web/)?img/illustrations/",
        img_prefix,
        body_html,
    )
    body_html = re.sub(
        r"(?:\.\./)+img/(?=[A-Za-z0-9_.-]+\.svg)",
        img_prefix,
        body_html,
    )
    return body_html


def source_root(lang: str) -> Path:
    return ROOT if lang == "es" else ROOT / "en"


def out_dirs(lang: str) -> tuple[Path, Path]:
    if lang == "es":
        return WEB, WEB / "pages"
    return WEB / "en", WEB / "en" / "pages"


def asset_prefix(lang: str) -> dict[str, str]:
    """Rutas relativas desde pages/*.html hacia assets compartidos."""
    if lang == "es":
        return {
            "css": "../css/wiki.css",
            "js": "../js/wiki.js",
            "demo_js": "../js/demos/",
            "img": "../img/",
            "pdf": "../pdf/",
            "hub": "../index.html",
            "landing": "../../index.html",
            "sims": "../../simulations/",
            "other_hub": "../en/index.html",
            "other_page": "../en/pages/",
        }
    return {
        "css": "../../css/wiki.css",
        "js": "../../js/wiki.js",
        "demo_js": "../../js/demos/",
        "img": "../../img/",
        "pdf": "../../pdf/en/",
        "hub": "../index.html",
        "landing": "../../../index.html",
        "sims": "../../../simulations/",
        "other_hub": "../../index.html",
        "other_page": "../../pages/",
    }


def ensure_assets():
    WEB.mkdir(parents=True, exist_ok=True)
    (WEB / "pages").mkdir(parents=True, exist_ok=True)
    (WEB / "en" / "pages").mkdir(parents=True, exist_ok=True)
    img = WEB / "img"
    img.mkdir(parents=True, exist_ok=True)
    src = REPO / "web" / "img" / "illustrations"
    if src.is_dir():
        from xml.etree import ElementTree as ET

        bad: list[str] = []
        for f in src.glob("*.svg"):
            try:
                ET.parse(f)
            except ET.ParseError as exc:
                bad.append(f"{f.name}: {exc}")
                continue
            dest = img / f.name
            if dest.exists() or dest.is_symlink():
                dest.unlink()
            # Copia real (no symlink): algunos servidores locales no siguen enlaces.
            shutil.copy2(f, dest)
        if bad:
            print("WARN SVG XML inválido (no copiados):")
            for line in bad:
                print(" ", line)


def load_entry_meta(lang: str, rel_path: str, fallback: dict) -> dict:
    path = source_root(lang) / rel_path
    if not path.exists():
        return dict(fallback)
    fm, _ = parse_frontmatter(path.read_text(encoding="utf-8"))
    merged = dict(fallback)
    merged.update({k: v for k, v in fm.items() if v is not None})
    return merged


def build_sidebar(
    entries: list[dict],
    groups: dict,
    current_id: str,
    *,
    href_prefix: str,
    lang: str,
) -> str:
    parts = ['<nav class="wiki-toc">']
    by_group: dict[str, list] = {}
    for e in entries:
        by_group.setdefault(e.get("group") or "meta", []).append(e)
    order = ["meta", "axiomas", "apartados", "consenso", "contraste", "filosofia", "spaxium"]
    for g in order:
        if g not in by_group:
            continue
        parts.append(f'<p class="wiki-toc-group">{html.escape(groups.get(g, g))}</p>')
        parts.append("<ul>")
        for e in by_group[g]:
            meta = load_entry_meta(lang, e["path"], e)
            slug = slug_from_path(e["path"])
            href = f"{href_prefix}{slug}.html"
            title = meta.get("title") or e.get("title") or slug
            cls = ' class="is-active"' if e.get("id") == current_id else ""
            stub = (
                ' <span class="stub-tag">stub</span>'
                if (meta.get("status") or e.get("status")) == "stub"
                else ""
            )
            parts.append(
                f'<li{cls}><a href="{href}">{html.escape(str(title))}</a>{stub}</li>'
            )
        parts.append("</ul>")
    parts.append("</nav>")
    return "\n".join(parts)


def build_pager(entries: list[dict], idx: int, lang: str, ui: dict) -> str:
    prev_e = entries[idx - 1] if idx > 0 else None
    next_e = entries[idx + 1] if idx < len(entries) - 1 else None
    chunks = []
    if prev_e:
        meta = load_entry_meta(lang, prev_e["path"], prev_e)
        chunks.append(
            f'<a class="pager-prev" href="{slug_from_path(prev_e["path"])}.html">'
            f'<span>{html.escape(ui["prev"])}</span>'
            f'<strong>{html.escape(str(meta.get("title") or prev_e["title"]))}</strong></a>'
        )
    else:
        chunks.append("<span></span>")
    if next_e:
        meta = load_entry_meta(lang, next_e["path"], next_e)
        chunks.append(
            f'<a class="pager-next" href="{slug_from_path(next_e["path"])}.html">'
            f'<span>{html.escape(ui["next"])}</span>'
            f'<strong>{html.escape(str(meta.get("title") or next_e["title"]))}</strong></a>'
        )
    return "\n".join(chunks)


MODULE_DEMOS = {"disphenoid3d"}

IMPORTMAP = """  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
    }
  }
  </script>"""


def demo_block(demo: str | None, ui: dict, assets: dict) -> tuple[str, str]:
    if not demo or demo in ("null", "None"):
        return "", ""
    # alias legacy name
    if demo == "mesh":
        demo = "disphenoid3d"
    slot = f'''
      <section class="wiki-demo" data-demo-root="{html.escape(demo)}" aria-label="{html.escape(ui["demo_h"])}">
        <h2>{html.escape(ui["demo_h"])}</h2>
        <p class="wiki-demo-note">{html.escape(ui["demo_note"])}</p>
        <div class="wiki-demo-stage" id="demo-stage"></div>
      </section>'''
    src = f'{assets["demo_js"]}{html.escape(demo)}.js'
    if demo in MODULE_DEMOS:
        script = IMPORTMAP + f'\n  <script type="module" src="{src}"></script>'
    else:
        script = f'<script defer src="{src}"></script>'
    return slot, script


def site_header_mount(
    *,
    base: str,
    lang: str,
    menu_label: str,
    lang_es: str,
    lang_en: str,
    pdf: str,
    pdf_label: str,
    header_js: str,
) -> str:
    """Placeholder + site-header.js (mismo componente que landing/sims)."""
    return (
        f'<div id="site-header" data-base="{html.escape(base)}" data-active="wiki" '
        f'data-menu="1" data-menu-label="{html.escape(menu_label)}" '
        f'data-lang="{html.escape(lang)}" '
        f'data-lang-es="{html.escape(lang_es)}" data-lang-en="{html.escape(lang_en)}" '
        f'data-pdf="{html.escape(pdf)}" data-pdf-label="{html.escape(pdf_label)}"></div>\n'
        f'  <script type="module" src="{html.escape(header_js)}"></script>'
    )


PAGE_TEMPLATE = """<!DOCTYPE html>
<html lang="{html_lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title} — {wiki_label}</title>
  <meta name="description" content="{meta_desc}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="{canonical}" />
  <link rel="alternate" hreflang="es" href="{url_es}" />
  <link rel="alternate" hreflang="en" href="{url_en}" />
  <link rel="alternate" hreflang="x-default" href="{url_es}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="TUEP / TUPS" />
  <meta property="og:locale" content="{og_locale}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:title" content="{title} — {wiki_label}" />
  <meta property="og:description" content="{meta_desc}" />
  <meta property="og:image" content="https://espura.vercel.app/og-default.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{title} — {wiki_label}" />
  <meta name="twitter:description" content="{meta_desc}" />
  <meta name="twitter:image" content="https://espura.vercel.app/og-default.png" />
  <link rel="icon" href="{favicon}" type="image/svg+xml" />
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "{title}",
    "description": "{meta_desc}",
    "inLanguage": "{html_lang}",
    "url": "{canonical}",
    "isPartOf": {{
      "@type": "WebSite",
      "name": "TUEP / TUPS",
      "url": "https://espura.vercel.app/"
    }},
    "publisher": {{
      "@type": "Organization",
      "name": "TUEP / TUPS",
      "url": "https://espura.vercel.app/"
    }},
    "image": "https://espura.vercel.app/og-default.png",
    "creativeWorkStatus": "Incomplete"
  }}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <link rel="stylesheet" href="{header_css}" />
  <link rel="stylesheet" href="{css}" />
  {head_extra}
</head>
<body class="wiki-page" data-demo="{demo}" data-lang="{html_lang}">
  {site_header_mount}
  <div class="wiki-app">
    <aside class="wiki-side" aria-label="Wiki index">
      <div class="wiki-side-scroll">
        {sidebar}
      </div>
      <p class="wiki-side-foot">{side_foot}</p>
    </aside>

    <main class="wiki-main">
      <article class="wiki-article">
        <header class="wiki-article-head">
          <p class="wiki-kicker">{group_label}{status_badge}</p>
          <h1>{title}</h1>
          {report_line}
        </header>
        <div class="wiki-body">
          {body}
        </div>
        {demo_slot}
        <nav class="wiki-pager" aria-label="Neighbors">
          {pager}
        </nav>
      </article>
    </main>
  </div>

  <div class="wiki-backdrop" data-wiki-backdrop hidden></div>

  <div class="fig-modal" id="fig-modal" hidden>
    <div class="fig-modal__backdrop" data-fig-close tabindex="-1"></div>
    <div class="fig-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="fig-modal-title">
      <button type="button" class="fig-modal__close" data-fig-close aria-label="Close"><span aria-hidden="true">×</span></button>
      <h2 id="fig-modal-title" class="fig-modal__title"></h2>
      <img class="fig-modal__img" alt="" />
    </div>
  </div>

  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script defer src="{js}"></script>
  {demo_script}
</body>
</html>
"""  # noqa: E501 — plantilla HTML; css/js llevan ?v= hash

INDEX_TEMPLATE = """<!DOCTYPE html>
<html lang="{html_lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{hub_title}</title>
  <meta name="description" content="{hub_desc}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="{canonical}" />
  <link rel="alternate" hreflang="es" href="{url_es}" />
  <link rel="alternate" hreflang="en" href="{url_en}" />
  <link rel="alternate" hreflang="x-default" href="{url_es}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="TUEP / TUPS" />
  <meta property="og:locale" content="{og_locale}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:title" content="{hub_title}" />
  <meta property="og:description" content="{hub_desc}" />
  <meta property="og:image" content="https://espura.vercel.app/og-default.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{hub_title}" />
  <meta name="twitter:description" content="{hub_desc}" />
  <meta name="twitter:image" content="https://espura.vercel.app/og-default.png" />
  <link rel="icon" href="{favicon}" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{header_css}" />
  <link rel="stylesheet" href="{css}" />
</head>
<body class="wiki-hub" data-lang="{html_lang}">
  {site_header_mount}
  <div class="wiki-app">
    <aside class="wiki-side" aria-label="Wiki index">
      <div class="wiki-side-scroll">
        {sidebar}
      </div>
      <p class="wiki-side-foot">{side_foot}</p>
    </aside>

    <main class="wiki-main">
      <div class="wiki-hub-main">
        <p class="wiki-kicker">{hub_kicker}</p>
        <h1>{hub_h1}</h1>
        <p class="wiki-lede">{hub_lede}</p>
        <p class="wiki-pdf-row">{pdf_all_link_body} <span class="wiki-pdf-hint">{pdf_hint}</span></p>
        {groups_html}
      </div>
    </main>
  </div>

  <div class="wiki-backdrop" data-wiki-backdrop hidden></div>
  <script defer src="{js}"></script>
</body>
</html>
"""


def build_lang(lang: str, entries: list[dict]) -> int:
    ui = UI[lang]
    groups = ui["groups"]
    assets = asset_prefix(lang)
    hub_dir, pages_dir = out_dirs(lang)
    pages_dir.mkdir(parents=True, exist_ok=True)
    src_root = source_root(lang)

    # Hub groups
    by_group: dict[str, list] = {}
    for e in entries:
        by_group.setdefault(e.get("group") or "meta", []).append(e)

    groups_html = []
    for g in ["meta", "axiomas", "apartados", "consenso", "contraste", "filosofia", "spaxium"]:
        if g not in by_group:
            continue
        items = []
        for e in by_group[g]:
            meta = load_entry_meta(lang, e["path"], e)
            slug = slug_from_path(e["path"])
            stub = (
                ' <span class="stub-tag">stub</span>'
                if (meta.get("status") or e.get("status")) == "stub"
                else ""
            )
            pdf_href = f'{assets["pdf"].replace("../pdf/", "pdf/").replace("../../pdf/en/", "pdf/")}'  # hub-relative
            # From hub index.html
            if lang == "es":
                page_href = f"pages/{slug}.html"
                pdf_href = f"pdf/{slug}.pdf"
            else:
                page_href = f"pages/{slug}.html"
                pdf_href = f"../pdf/en/{slug}.pdf"
            items.append(
                f'<li><a href="{page_href}">{html.escape(str(meta.get("title") or e["title"]))}</a>{stub}'
                f" {pdf_anchor(pdf_href, 'PDF', cls='pdf-mini')}</li>"
            )
        groups_html.append(
            f'<section class="wiki-index-group">'
            f"<h2>{html.escape(groups.get(g, g))}</h2>"
            f'<ul class="wiki-index-list">{"".join(items)}</ul></section>'
        )

    hub_sidebar = build_sidebar(
        entries, groups, "indice", href_prefix="pages/", lang=lang
    )
    css_ver, js_ver = asset_v("css/wiki.css"), asset_v("js/wiki.js")
    if lang == "es":
        hub_css, hub_js = with_v("css/wiki.css", css_ver), with_v("js/wiki.js", js_ver)
        hub_base = "../"
        hub_lang_es, hub_lang_en = "#", "en/index.html"
        pdf_all_href = "pdf/TUEP_Wiki_completa.pdf"
        pdf_hint = "También hay un PDF en cada entrada del índice."
        hub_css_for_header = "css/wiki.css"
    else:
        hub_css, hub_js = (
            with_v("../css/wiki.css", css_ver),
            with_v("../js/wiki.js", js_ver),
        )
        hub_base = "../../"
        hub_lang_es, hub_lang_en = "../index.html", "#"
        pdf_all_href = "../pdf/en/TUEP_Wiki_completa.pdf"
        pdf_hint = "Each entry in the index also has its own PDF."
        hub_css_for_header = "../css/wiki.css"
    pdf_all_link_body = pdf_anchor(pdf_all_href, ui["pdf_all"], cls="wiki-pdf-btn")
    hub_url_es = f"{SITE}/wiki/"
    hub_url_en = f"{SITE}/wiki/en/"
    hub_canonical = hub_url_es if lang == "es" else hub_url_en
    hub_favicon = "../favicon.svg" if lang == "es" else "../../favicon.svg"
    hub_html = INDEX_TEMPLATE.format(
        html_lang=ui["html_lang"],
        hub_title=ui["hub_title"],
        hub_desc=ui["hub_desc"],
        canonical=hub_canonical,
        url_es=hub_url_es,
        url_en=hub_url_en,
        og_locale="es_ES" if lang == "es" else "en_US",
        favicon=hub_favicon,
        css=hub_css,
        header_css=header_css_href(hub_css_for_header),
        js=hub_js,
        side_foot=ui["side_foot"],
        hub_kicker=ui["hub_kicker"],
        hub_h1=ui["hub_h1"],
        hub_lede=ui["hub_lede"],
        groups_html="\n".join(groups_html),
        sidebar=hub_sidebar,
        site_header_mount=site_header_mount(
            base=hub_base,
            lang=lang,
            menu_label=ui["menu"],
            lang_es=hub_lang_es,
            lang_en=hub_lang_en,
            pdf=pdf_all_href,
            pdf_label=ui["pdf_all"],
            header_js=header_js_href(hub_css),
        ),
        pdf_all_link_body=pdf_all_link_body,
        pdf_hint=html.escape(pdf_hint),
    )

    (hub_dir / "index.html").write_text(hub_html, encoding="utf-8")

    built = 0
    for idx, e in enumerate(entries):
        md_path = src_root / e["path"]
        if not md_path.exists():
            print(f"MISSING [{lang}] {md_path}", file=sys.stderr)
            continue
        raw = md_path.read_text(encoding="utf-8")
        fm, body_md = parse_frontmatter(raw)
        title = fm.get("title") or e.get("title") or md_path.stem
        eid = fm.get("id") or e.get("id")
        # Catálogo _meta.yaml manda sobre el demo (ilustraciones de fórmulas)
        demo = e.get("demo")
        report = fm.get("report") if "report" in fm else e.get("report")
        status = fm.get("status") or e.get("status") or "complete"
        group = fm.get("group") or e.get("group") or "meta"

        body_md_stripped = body_md
        first_lines = body_md.splitlines()
        if first_lines and first_lines[0].startswith("# "):
            body_md_stripped = "\n".join(first_lines[1:]).lstrip("\n")

        body = rewrite_img_src(md_to_html(body_md_stripped), assets["img"])
        status_badge = ' <span class="stub-tag">stub</span>' if status == "stub" else ""
        report_line = (
            f'<p class="wiki-report">{html.escape(ui["report"])} {html.escape(str(report))}</p>'
            if report
            else ""
        )
        slug = slug_from_path(e["path"])
        pdf_href = f'{assets["pdf"]}{slug}.pdf'
        demo_slot, demo_script = demo_block(
            demo if isinstance(demo, str) else None, ui, assets
        )
        other_page = f'{assets["other_page"]}{slug}.html'
        if lang == "es":
            page_lang_es, page_lang_en = "#", other_page
            page_base = "../../"
        else:
            page_lang_es, page_lang_en = other_page, "#"
            page_base = "../../../"
        head_extra = ""
        # importmap goes in head when using Three.js modules
        if demo in MODULE_DEMOS or demo == "mesh":
            head_extra = IMPORTMAP
            # avoid duplicating importmap in body scripts
            demo_script = demo_script.replace(IMPORTMAP, "").strip()

        page_css = with_v(assets["css"], asset_v("css/wiki.css"))
        page_js = with_v(assets["js"], asset_v("js/wiki.js"))
        url_es = f"{SITE}/wiki/pages/{slug}.html"
        url_en = f"{SITE}/wiki/en/pages/{slug}.html"
        canonical = url_es if lang == "es" else url_en
        favicon = "../../favicon.svg" if lang == "es" else "../../../favicon.svg"
        page = PAGE_TEMPLATE.format(
            html_lang=ui["html_lang"],
            title=html.escape(str(title)),
            wiki_label=html.escape(ui["wiki_label"]),
            meta_desc=html.escape(ui["meta_desc"].format(title=title)),
            canonical=canonical,
            url_es=url_es,
            url_en=url_en,
            og_locale="es_ES" if lang == "es" else "en_US",
            favicon=favicon,
            demo=html.escape(str(demo or "")),
            css=page_css,
            header_css=header_css_href(assets["css"]),
            js=page_js,
            side_foot=ui["side_foot"],
            sidebar=build_sidebar(entries, groups, str(eid), href_prefix="", lang=lang),
            group_label=html.escape(groups.get(group, str(group))),
            status_badge=status_badge,
            report_line=report_line,
            body=body,
            demo_slot=demo_slot,
            pager=build_pager(entries, idx, lang, ui),
            demo_script=demo_script,
            site_header_mount=site_header_mount(
                base=page_base,
                lang=lang,
                menu_label=ui["menu"],
                lang_es=page_lang_es,
                lang_en=page_lang_en,
                pdf=pdf_href,
                pdf_label=ui["pdf"],
                header_js=header_js_href(page_css),
            ),
            head_extra=head_extra,
        )
        out = pages_dir / f"{slug}.html"
        out.write_text(page, encoding="utf-8")
        built += 1
        print("OK", lang, out.relative_to(REPO))

    return built


def main() -> int:
    ensure_assets()
    meta = load_meta_yaml(META_PATH)
    entries = meta.get("entries") or []
    if not entries:
        print("No entries in _meta.yaml", file=sys.stderr)
        return 1

    total = 0
    for lang in ("es", "en"):
        total += build_lang(lang, entries)
    print(f"Built {total} pages (ES+EN)")

    try:
        from build_search_index import main as build_search

        build_search()
    except Exception as exc:  # noqa: BLE001
        print(f"WARN search-index: {exc}", file=sys.stderr)

    try:
        from build_sitemap import main as build_sitemap

        build_sitemap()
    except Exception as exc:  # noqa: BLE001
        print(f"WARN sitemap: {exc}", file=sys.stderr)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
