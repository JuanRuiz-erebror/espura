"""Renderizado de fórmulas LaTeX para PDF (matplotlib mathtext + fallback Unicode)."""

from __future__ import annotations

import hashlib
import os
import re
import tempfile
from pathlib import Path

# Cache de PNGs por hash de fórmula (evita re-render en build completo)
_CACHE: dict[str, Path] = {}
_CACHE_DIR: Path | None = None


def _cache_dir() -> Path:
    global _CACHE_DIR
    if _CACHE_DIR is None:
        base = Path(tempfile.gettempdir()) / "espura-wiki-math"
        base.mkdir(parents=True, exist_ok=True)
        os.environ.setdefault("MPLCONFIGDIR", str(base / "mplconfig"))
        (base / "mplconfig").mkdir(exist_ok=True)
        _CACHE_DIR = base
    return _CACHE_DIR


def prepare_mathtext(tex: str) -> str:
    """Normaliza LaTeX de la wiki a un subconjunto que entiende mathtext."""
    s = tex.strip()
    s = s.replace("\n", " ")
    s = re.sub(r"\s+", " ", s)

    # Delimitadores de tamaño → paréntesis normales
    for cmd in (
        r"\Bigl",
        r"\Bigr",
        r"\biggl",
        r"\biggr",
        r"\left",
        r"\right",
        r"\big",
        r"\Big",
        r"\bigg",
        r"\Bigg",
        r"\lvert",
        r"\rvert",
        r"\lVert",
        r"\rVert",
    ):
        s = s.replace(cmd, "")

    s = s.replace(r"\tfrac", r"\frac")
    s = s.replace(r"\dfrac", r"\frac")
    s = s.replace(r"\leqslant", r"\leq")
    s = s.replace(r"\geqslant", r"\geq")
    s = s.replace(r"\neq", r"\ne")
    s = s.replace(r"\cdots", r"\ldots")
    s = s.replace(r"\dots", r"\ldots")
    s = s.replace(r"\colon", ":")
    s = s.replace(r"\,", r"\! ")
    s = s.replace(r"\;", " ")
    s = s.replace(r"\:", " ")
    s = s.replace(r"\!", "")

    # \text{...} → \mathrm{...} con espacios escapados
    def _text_to_rm(m: re.Match) -> str:
        inner = m.group(1).replace(" ", r"\ ")
        return rf"\mathrm{{{inner}}}"

    s = re.sub(r"\\text\{([^{}]*)\}", _text_to_rm, s)
    s = re.sub(r"\\textbf\{([^{}]*)\}", r"\\mathbf{\1}", s)
    s = re.sub(r"\\textit\{([^{}]*)\}", r"\\mathit{\1}", s)

    # \mathbb{N} ok en mathtext reciente; algunos fallan → Unicode en fallback
    return s


# Subíndices Unicode (DejaVu: dígitos + latinos frecuentes; P/E/H mayúsculas)
_SUB = str.maketrans(
    "0123456789+-=()nijkxyzabcmstuvpehPEH",
    "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₙᵢⱼₖₓᵧ₂ₐᵦᶜₘₛₜᵤᵥₚₑₕₚₑₕ",
)
_SUP = str.maketrans("0123456789+-=()ni", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱ")

_CMD_UNI = {
    r"\alpha": "α",
    r"\beta": "β",
    r"\gamma": "γ",
    r"\delta": "δ",
    r"\epsilon": "ε",
    r"\varepsilon": "ε",
    r"\zeta": "ζ",
    r"\eta": "η",
    r"\theta": "θ",
    r"\iota": "ι",
    r"\kappa": "κ",
    r"\lambda": "λ",
    r"\mu": "μ",
    r"\nu": "ν",
    r"\xi": "ξ",
    r"\pi": "π",
    r"\rho": "ρ",
    r"\sigma": "σ",
    r"\tau": "τ",
    r"\phi": "φ",
    r"\varphi": "φ",
    r"\chi": "χ",
    r"\psi": "ψ",
    r"\omega": "ω",
    r"\Gamma": "Γ",
    r"\Delta": "Δ",
    r"\Theta": "Θ",
    r"\Lambda": "Λ",
    r"\Xi": "Ξ",
    r"\Pi": "Π",
    r"\Sigma": "Σ",
    r"\Phi": "Φ",
    r"\Psi": "Ψ",
    r"\Omega": "Ω",
    # DejaVu: ℓ OK; script letters (𝒯…) faltan → ASCII en fallback
    r"\ell": "ℓ",
    r"\hbar": "ħ",
    r"\mathcal{T}": "T",
    r"\mathcal{C}": "C",
    r"\mathbb{N}": "ℕ",
    r"\mathbb{R}": "ℝ",
    r"\mathbb{Z}": "ℤ",
    r"\partial": "∂",
    r"\nabla": "∇",
    r"\infty": "∞",
    r"\cdot": "·",
    r"\times": "×",
    r"\pm": "±",
    r"\mp": "∓",
    r"\leq": "≤",
    r"\geq": "≥",
    r"\le": "≤",
    r"\ge": "≥",
    r"\ne": "≠",
    r"\neq": "≠",
    r"\approx": "≈",
    r"\equiv": "≡",
    r"\sim": "∼",
    r"\propto": "∝",
    r"\perp": "⊥",
    r"\ll": "≪",
    r"\gg": "≫",
    r"\in": "∈",
    r"\notin": "∉",
    r"\subset": "⊂",
    r"\supset": "⊃",
    r"\cup": "∪",
    r"\cap": "∩",
    r"\emptyset": "∅",
    r"\forall": "∀",
    r"\exists": "∃",
    r"\rightarrow": "→",
    r"\leftarrow": "←",
    r"\leftrightarrow": "↔",
    r"\Rightarrow": "⇒",
    r"\to": "→",
    r"\ldots": "…",
    r"\cdots": "⋯",
    r"\quad": "  ",
    r"\qquad": "   ",
    r"\ ": " ",
    r"\,": " ",
    r"\;": " ",
    r"\:": " ",
    r"\!": "",
    r"\%": "%",
    r"\&": "&",
    r"\_": "_",
    r"\{": "{",
    r"\}": "}",
}


def latex_to_unicode(tex: str) -> str:
    """Aproxima LaTeX a Unicode legible (inline y fallback de display)."""
    s = prepare_mathtext(tex)

    # \frac{a}{b} → (a)/(b)
    for _ in range(12):
        nxt = re.sub(
            r"\\frac\{([^{}]*)\}\{([^{}]*)\}",
            lambda m: f"({latex_to_unicode(m.group(1))})/({latex_to_unicode(m.group(2))})",
            s,
        )
        if nxt == s:
            break
        s = nxt

    # \sqrt{...}
    for _ in range(8):
        nxt = re.sub(
            r"\\sqrt\{([^{}]*)\}",
            lambda m: f"√({latex_to_unicode(m.group(1))})",
            s,
        )
        if nxt == s:
            break
        s = nxt

    # \mathrm{x}, \mathbf{x}, \mathit{x}, \mathcal{X}
    s = re.sub(r"\\mathrm\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\mathbf\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\mathit\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\mathsf\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\mathcal\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\mathbb\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\boldsymbol\{([^{}]*)\}", r"\1", s)

    # Superíndices / subíndices simples
    s = re.sub(r"\^\{([^{}]+)\}", lambda m: m.group(1).translate(_SUP), s)
    s = re.sub(r"_\{([^{}]+)\}", lambda m: m.group(1).translate(_SUB), s)
    s = re.sub(r"\^([A-Za-z0-9])", lambda m: m.group(1).translate(_SUP), s)
    s = re.sub(r"_([A-Za-z0-9])", lambda m: m.group(1).translate(_SUB), s)

    for cmd, uni in sorted(_CMD_UNI.items(), key=lambda kv: -len(kv[0])):
        s = s.replace(cmd, uni)

    s = s.replace("~", " ")
    s = re.sub(r"\\[a-zA-Z]+", "", s)  # comandos residuales
    s = s.replace("{", "").replace("}", "")
    s = re.sub(r"\s+", " ", s).strip()
    return s


def render_display_png(tex: str, dpi: int = 200) -> Path | None:
    """Renderiza fórmula display a PNG. None si falla."""
    prepared = prepare_mathtext(tex)
    key = hashlib.sha1(f"{dpi}|{prepared}".encode("utf-8")).hexdigest()[:16]
    if key in _CACHE and _CACHE[key].exists():
        return _CACHE[key]
    out = _cache_dir() / f"{key}.png"
    if out.exists():
        _CACHE[key] = out
        return out
    try:
        import matplotlib

        matplotlib.use("Agg")
        from matplotlib import mathtext

        expr = prepared if prepared.startswith("$") else f"${prepared}$"
        mathtext.math_to_image(expr, str(out), dpi=dpi, format="png")
        _CACHE[key] = out
        return out
    except Exception:
        if out.exists():
            out.unlink(missing_ok=True)
        return None


def replace_inline_math(text: str) -> str:
    """Sustituye $...$ y \\(...\\) por Unicode en texto plano."""

    def _repl_dollar(m: re.Match) -> str:
        return latex_to_unicode(m.group(1))

    def _repl_paren(m: re.Match) -> str:
        return latex_to_unicode(m.group(1))

    text = re.sub(r"\\\((.+?)\\\)", _repl_paren, text)
    text = re.sub(r"(?<!\$)\$(?!\$)(.+?)(?<!\$)\$(?!\$)", _repl_dollar, text)
    return text
