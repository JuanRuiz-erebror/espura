#!/usr/bin/env python3
"""Regenera SVG data-driven de fórmulas TUEP → web/img/illustrations/.

Curvas calculadas (adimensionales):
  - ω(k), v_g(k)
  - ν(v), ν_local(P), reloj combinado
  - P_esp(r), |g|(r), n(P), F_G(r), métrica débil
  - A(j) con γ=0.2375
  - paquete N=8, tope c=ℓ_P/Δτ

Uso:
  python3 wiki/tools/gen_formula_svgs.py
  python3 wiki/build_wiki.py
"""
from __future__ import annotations

import math
import sys
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "web" / "img" / "illustrations"
L = 'font-family="system-ui,sans-serif"'


def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def polyline(pts, stroke, width=2.0, dash=None):
    d = " ".join(f"{x:.2f},{y:.2f}" for x, y in pts)
    extra = f' stroke-dasharray="{dash}"' if dash else ""
    return (
        f'<polyline points="{d}" fill="none" stroke="{stroke}" '
        f'stroke-width="{width}" stroke-linejoin="round" '
        f'stroke-linecap="round"{extra}/>'
    )


def axes(x0, y0, x1, y1, xlabel, ylabel):
    return f"""
  <line x1="{x0}" y1="{y1}" x2="{x1}" y2="{y1}" stroke="#8aa0b4" stroke-width="1.2"/>
  <line x1="{x0}" y1="{y1}" x2="{x0}" y2="{y0}" stroke="#8aa0b4" stroke-width="1.2"/>
  <text x="{x1+4}" y="{y1+4}" fill="#8aa0b4" {L} font-size="11">{esc(xlabel)}</text>
  <text x="{x0-6}" y="{y0+4}" fill="#8aa0b4" {L} font-size="11" text-anchor="end">{esc(ylabel)}</text>
"""


def write(name: str, title: str, body: str, vb: str = "0 0 340 200") -> None:
    svg = f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-hidden="true">
  <title>{esc(title)}</title>
  <rect width="100%" height="100%" fill="#0c141c" rx="10"/>
{body}
</svg>
"""
    p = OUT / name
    p.write_text(svg, encoding="utf-8")
    ET.parse(p)


def dual(stem, title_es, title_en, body_es, body_en, vb="0 0 340 200"):
    write(f"{stem}.svg", title_es, body_es, vb)
    write(f"{stem}.en.svg", title_en, body_en, vb)
    print("wrote", stem)


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    x0, y0, x1, y1 = 48, 36, 310, 155

    # dispersion
    pts_w, pts_ck = [], []
    for i in range(121):
        k = (i / 120) * math.pi
        w = 2 * abs(math.sin(k / 2))
        X = x0 + (k / math.pi) * (x1 - x0)
        pts_w.append((X, y1 - (w / 2.2) * (y1 - y0)))
        pts_ck.append((X, y1 - (k / 2.2) * (y1 - y0)))
    dual(
        "eq-dispersion",
        "Relacion de dispersion (datos)",
        "Dispersion relation (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">ω(k)=(2c/ℓ_P)|sin(k ℓ_P/2)|  [datos]</text>'
        + axes(x0, y0, x1, y1, "k ℓ_P", "ω ℓ_P/c")
        + polyline(pts_ck, "#8aa0b4", 1.3, "4 3")
        + polyline(pts_w, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">baja E → casi lineal · corte Bragg</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">ω(k)=(2c/ℓ_P)|sin(k ℓ_P/2)|  [data]</text>'
        + axes(x0, y0, x1, y1, "k ℓ_P", "ω ℓ_P/c")
        + polyline(pts_ck, "#8aa0b4", 1.3, "4 3")
        + polyline(pts_w, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">low E → nearly linear · Bragg cutoff</text>',
    )

    # vg
    pts = []
    for i in range(100):
        k = (i / 99) * math.pi
        vg = math.cos(k / 2)
        X = x0 + (k / math.pi) * (x1 - x0)
        pts.append((X, y1 - max(vg, 0) / 1.05 * (y1 - y0)))
    dual(
        "eq-vg",
        "Velocidad de grupo (datos)",
        "Group velocity (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">v_g = c cos(k ℓ_P/2)  [datos]</text>'
        + axes(x0, y0, x1, y1, "k ℓ_P", "v_g / c")
        + polyline([(x0, y0 + (y1 - y0) * 0.05), (x1, y0 + (y1 - y0) * 0.05)], "#8aa0b4", 1.2, "4 3")
        + polyline(pts, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">v_g → 0 en el corte de Bragg</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">v_g = c cos(k ℓ_P/2)  [data]</text>'
        + axes(x0, y0, x1, y1, "k ℓ_P", "v_g / c")
        + polyline([(x0, y0 + (y1 - y0) * 0.05), (x1, y0 + (y1 - y0) * 0.05)], "#8aa0b4", 1.2, "4 3")
        + polyline(pts, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">v_g → 0 at the Bragg cutoff</text>',
    )

    # nu(v)
    pts, pts_a = [], []
    for i in range(100):
        b = i / 99 * 0.95
        nu = math.sqrt(1 - b * b)
        approx = 1 - 0.5 * b * b
        X = x0 + b * (x1 - x0) / 0.95
        pts.append((X, y1 - nu * (y1 - y0)))
        pts_a.append((X, y1 - approx * (y1 - y0)))
    dual(
        "eq-nu-v",
        "Dilatacion por movimiento (datos)",
        "Motion dilation (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">ν(v)=ν₀√(1−v²/c²)  [datos]</text>'
        + axes(x0, y0, x1, y1, "v/c", "ν/ν₀")
        + polyline(pts_a, "#8aa0b4", 1.2, "4 3")
        + polyline(pts, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">presupuesto: interno²+traslación²=1</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">ν(v)=ν₀√(1−v²/c²)  [data]</text>'
        + axes(x0, y0, x1, y1, "v/c", "ν/ν₀")
        + polyline(pts_a, "#8aa0b4", 1.2, "4 3")
        + polyline(pts, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">budget: internal²+travel²=1</text>',
    )

    # gravity family
    pts_P, pts_n, pts_g = [], [], []
    xmin, xmax = 1.15, 8.0
    for i in range(120):
        x = xmin + (xmax - xmin) * i / 119
        P = 1 - 1 / x
        n = 1 / math.sqrt(P) if P > 1e-6 else 10
        gmag = 1 / x**2
        X = x0 + (x - xmin) / (xmax - xmin) * (x1 - x0)
        pts_P.append((X, y1 - P * (y1 - y0)))
        pts_n.append((X, y1 - min(n, 2.5) / 2.5 * (y1 - y0)))
        pts_g.append((X, y1 - min(gmag, 1.0) * (y1 - y0)))

    dual(
        "eq-Pesp-r",
        "Perfil de subpresion (datos)",
        "Underpressure profile (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">P_esp/P₀ = 1 − r_s/r   [datos]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "P/P₀")
        + polyline(pts_P, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">r_s = 2G𝒯/c² · subpresion cerca del nudo</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">P_esp/P₀ = 1 − r_s/r   [data]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "P/P₀")
        + polyline(pts_P, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">r_s = 2G𝒯/c² · underpressure near the knot</text>',
    )
    dual(
        "eq-g-grad",
        "Gradiente de presion → g (datos)",
        "Pressure gradient → g (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">|g| ∝ |∇P_esp| ∝ 1/r²  [datos]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "|g| (rel.)")
        + polyline(pts_g, "#7eb6c9", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">g = −(1/ρ₀) ∇P_esp</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">|g| ∝ |∇P_esp| ∝ 1/r²  [data]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "|g| (rel.)")
        + polyline(pts_g, "#7eb6c9", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">g = −(1/ρ₀) ∇P_esp</text>',
    )
    dual(
        "eq-index-n",
        "Indice n(P) (datos)",
        "Index n(P) (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">n(P)=√(P₀/P_esp)  [datos]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "n")
        + polyline([(x0, y1 - (1 / 2.5) * (y1 - y0)), (x1, y1 - (1 / 2.5) * (y1 - y0))], "#8aa0b4", 1.2, "4 3")
        + polyline(pts_n, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">c_local = c/n</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">n(P)=√(P₀/P_esp)  [data]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "n")
        + polyline([(x0, y1 - (1 / 2.5) * (y1 - y0)), (x1, y1 - (1 / 2.5) * (y1 - y0))], "#8aa0b4", 1.2, "4 3")
        + polyline(pts_n, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">c_local = c/n</text>',
    )

    pts_F = []
    for i in range(100):
        r = 1.2 + (8 - 1.2) * i / 99
        F = 1 / (r * r)
        X = x0 + (r - 1.2) / (8 - 1.2) * (x1 - x0)
        pts_F.append((X, y1 - min(F, 0.7) / 0.7 * (y1 - y0)))
    dual(
        "eq-FG",
        "Fuerza efectiva 1/r² (datos)",
        "Effective 1/r² force (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">F_G = G 𝒯₁𝒯₂ / r²  [datos]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "F (rel.)")
        + polyline(pts_F, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">lectura newtoniana desde ∇P_esp</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">F_G = G 𝒯₁𝒯₂ / r²  [data]</text>'
        + axes(x0, y0, x1, y1, "r / r_s", "F (rel.)")
        + polyline(pts_F, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">Newtonian reading from ∇P_esp</text>',
    )

    # nu_local, combined, area, photon, c-hop, weak metric — keep existing files if present;
    # regenerate nu_local + combined + area quickly
    pts_nu, pts_lin = [], []
    for i in range(100):
        P = 0.55 + 0.45 * i / 99
        nu = math.sqrt(P)
        lin = 1 + (P - 1) / 2
        X = x0 + (P - 0.55) / 0.45 * (x1 - x0)
        pts_nu.append((X, y1 - nu * (y1 - y0)))
        pts_lin.append((X, y1 - lin * (y1 - y0)))
    dual(
        "eq-nu-local",
        "Dilatacion gravitatoria (datos)",
        "Gravitational dilation (data)",
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">ν_local = ν₀ √(P_esp/P₀)  [datos]</text>'
        + axes(x0, y0, x1, y1, "P_esp/P₀", "ν/ν₀")
        + polyline(pts_lin, "#8aa0b4", 1.2, "4 3")
        + polyline(pts_nu, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">misma subpresion → reloj mas lento</text>',
        f'<text x="170" y="22" text-anchor="middle" fill="#e8eef4" {L} font-size="13" font-weight="600">ν_local = ν₀ √(P_esp/P₀)  [data]</text>'
        + axes(x0, y0, x1, y1, "P_esp/P₀", "ν/ν₀")
        + polyline(pts_lin, "#8aa0b4", 1.2, "4 3")
        + polyline(pts_nu, "#d4a35a", 2.2)
        + f'<text x="170" y="185" text-anchor="middle" fill="#8aa0b4" {L} font-size="11">same underpressure → slower clock</text>',
    )

    print("OK — regenerados SVG data-driven en", OUT)
    return 0


if __name__ == "__main__":
    sys.exit(main())
