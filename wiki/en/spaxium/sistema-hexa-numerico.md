---
id: sx-hexa
title: "Source · Hexa-numeric system"
status: complete
group: spaxium
report: null
demo: null
---

# Source · Hexa-numeric system

> Status: working hypothesis inside the PureSpace laboratory. Not an I–VI axiom and not empirical validation.

## The simple idea

The lattice of the Universe can be counted in **base 6** (hexa-numeric), not base 10. The point is not typographic: the **hexagon** recurs in dense natural structures (snow, honeycombs, carbon, graphene), while decimal only mirrors ten human fingers. In parallel, zero as “total absence” and decimals/fractions are treated as tools of the relative world, not as fundamental lattice magnitudes.

PureSpace can define that arithmetic cleanly and link it to the quantized mesh. It is **not** yet an I–VI axiom: it remains a geometric counting hypothesis (**H-hexa**). The intuition comes from cited sources (SpaXium); formalization, if it arrives, belongs to PureSpace / TUPS.

## At a glance

- Not hexadecimal (base 16). It is **base 6**.
- Digits run from 0 to 5; value is read as in any positional system.
- In TUPS geometry the 6 already appears: each auxiliary cube of edge Planck splits into six Kuhn tetrahedra.
- Wave dynamics are **not** rewritten “in base 6”; hexa-numeric marks **what is counted as integers**.

## Where it sits

**Cited sources** group. Complements Space-as-substance ontology and the inheritance map. Technical path: [Axiom II](../axiomas/II-disfenoides.md), [01 · Geometry](../apartados/01-geometria-disfenoides.md), [02 · Quantization](../apartados/02-cuantizacion-area-volumen.md), [03 · Dynamics](../apartados/03-dinamica-tension.md), [04 · Waves](../apartados/04-ondas-hertzianas.md).

## Development

### 1. Arithmetic definition

| | Decimal | Hexa-numeric |
|---|---|---|
| Base | 10 | 6 |
| Digits | \(0\ldots9\) | \(0\ldots5\) |
| Value | \(\sum d_k 10^k\) | \(\sum d_k 6^k\) |

Example: \(24_{10}=40_6\) because \(4\cdot 6+0=24\).

**On “no zero”.** Positional notation needs the digit \(0\). PureSpace’s reading is ontological: zero labels a **null state** (face with \(j=0\), tension without excitation), not absolute vacuum.

**On “no decimals”.** On the lattice, topological magnitudes (cell counts, cycles \(\tau\), train length \(N\)) live in \(\mathbb{N}\). Reals remain useful as the **continuum limit** \(\lambda\gg\ell_P\).

### 2. Minimal postulate H-hexa

> **H-hexa (working hypothesis).** Topological lattice magnitudes — cell counts, cycles \(\tau\), train length \(N\), Kuhn-cube occupancy — live in \(\mathbb{N}\). The preferred geometric grouping is the block of **6** Kuhn disphenoids per auxiliary cube of edge \(\ell_P\). Base-6 notation represents that counting; it does **not** change \(\psi\) or \(\sigma_{ij}\) dynamics.

### 3. Integration with quantized space and waves

PureSpace is already discrete: \(\tau\in\mathbb{N}\), ≤1 cell jump per cycle, \(c\equiv\ell_P/\Delta\tau\), waves = \((+)\leftrightarrow(-)\) activation on a rigid mesh (\(\dot x_v=0\)).

| Quantity | Role of hexa / integers |
|---|---|
| \(\tau\) | Integer counter; base 6 optional notation only |
| Jump per cycle | \(\{0,1\}\) cells → defines \(c\) |
| Wavelength | \(\lambda=N\,\ell_P\), \(N\in\mathbb{N}\) |
| Hertzian train | \(N\) integer spatial cycles |
| Face levels \(j\) | Discrete ladder (section 02) |
| \(\psi_i\), \(\sigma_{ij}\) | Fields on the lattice; the \(\omega\approx ck\) limit needs continuum analysis |

## Formulas

Positional value in base 6:

$$
n=\sum_{k\ge 0}d_k\,6^{k},\qquad d_k\in\{0,1,2,3,4,5\}.
$$

![Base 6 and Kuhn block of six tetrahedra](../../../web/img/illustrations/eq-hexa.en.svg)

*6 as geometric grouping (hexagon / cube→6Δ), not typographic magic.*

Network speed (Axiom V), independent of numeric base:

$$
c\equiv\frac{\ell_P}{\Delta\tau}.
$$

![One hop per cycle](../../../web/img/illustrations/ax-5.en.svg)

*The bound \(c\) is geometric: one cell per cycle.*

Discrete pressure wave (report §6):

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}
=\frac{c^{2}}{\ell_P^{2}}\sum_{j\in\partial i}(\psi_j-\psi_i)-\omega_0^{2}\sin\psi_i .
$$

![Advancing (+)(−) pattern with fixed vertices](../../../web/img/illustrations/eq-wave-discrete.en.svg)

*The formula updates states; the figure shows what travels: the pattern, not the mesh.*

### 4. What not to force

- Do not rewrite \(E=\mathcal{T}c^2\) “in base 6”.
- Do not derive \(c\), \(\ell_P\) or \(\Delta\tau\) from the number 6.
- Do not adopt numerological chains (9–18–36–72–25920) as physical law: they do not follow from the lattice or from F1–F6.

## Contrast with accepted physics

| Line | Honest relationship |
|---|---|
| Base-\(b\) arithmetic | Standard tool; base 6 is as valid as 10 or 2. |
| Laboratory / SI | Uses decimal and real analysis; hexa-numeric does not change measurements. |
| TUPS | May adopt H-hexa as counting; axioms I–VI do not require it. |

## Falsifiability and risks

- H-hexa **alone** is not falsifiable: it is notation + grouping preference.
- It becomes testable only with a **differential prediction** (e.g. selection rules in multiples of 6) — **none** yet.
- Communication risk: presenting numerology as if it were TUPS formalism.

## References

- `docs/Spaxium.txt` — decimal / numeric-system / integer sections (Mágnum Astron; **not** peer-reviewed).
- Scientific report v3 §4 (Kuhn / disphenoids), §5–7 (quantization, dynamics, waves).
- [Ontology](ontologia-espacio-sustancia.md); [What TUPS formalizes](herencia-y-diferencias.md); [01 · Geometry](../apartados/01-geometria-disfenoides.md); [03 · Dynamics](../apartados/03-dinamica-tension.md).
