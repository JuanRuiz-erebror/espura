---
id: ap-02
title: "02 · Quantization of area and volume"
status: complete
group: apartados
report: "§5"
defense: apartados/02-cuantizacion-area-volumen
demo: null
---

# 02 · Quantization of area and volume

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## The simple idea

In the previous section we have the brick and the mesh: a shape. Now we ask about **size**. Can a face of a cell have any area at all, or only certain allowed values? The proposal is that only certain values are allowed, like a staircase: you can stand on step 1, 2 or 3, but not on step 2.37. Each face has a "step" (a number $j$), and each step corresponds to a concrete area, always a multiple of a tiny minimum size, of the order of the Planck length squared.

Espura does not invent this staircase: it **borrows** it from loop quantum gravity, which obtains a formula of the same form. Here it is used as a **working analogy**, not as an identity: we do not say that Espura's lattice *is* a spin network or that it inherits the results of that theory. We only make use of its language to talk about "excitation levels" per face. The verified contrast with LQG, Regge/CDT and the rigid-lattice risk is in [Tetrahedra in quantum gravity](tetraedros-gravedad-cuantica.html).

And one image for the inside of the cell: it is not an empty box filled with nothing, it is **Space itself with more or less tension**. If all faces sit on step zero, the cell is "at rest": there is no excited extension. The numbers in this section set the scale; they are not yet a measurement or a tested prediction.

## At a glance

- **Idea:** each face has a quantum number $j_f\in\{0,\tfrac12,1,\tfrac32,\dots\}$ and a discrete area $A(j)=8\pi\gamma\,\ell_P^{2}\sqrt{j(j+1)}$.
- **Origin:** same form as the area spectrum of loop quantum gravity (LQG); in TUEP it is an **operational analogy, not an identity**.
- **Free parameter:** $\gamma$ (Barbero–Immirzi type). In LQG it is usually taken as $\gamma\approx0{,}2375$; in TUEP it **remains to be fixed**.
- **Volume:** analogous (schematic) form; at low excitation it is of order $\ell_P^3$, with $V_0=\ell_P^3/12$ from section 01.
- **TUEP reading:** the inside of the cell is tensioned Space, not an empty box; with all $j_f=0$ there is no local excitation.

## Where it sits on the path

It comes right after **01**: there we fixed the rigid shape of the brick; here we give its faces and volume a **discrete scale**. We are still in the territory of "how the board is built", with no motion yet.

What it prepares: **03** needs a measure of how much tension fits on each face in order to write the lattice update rule. The "levels per face" of this section are the vocabulary that dynamics will use.

Thread of the path: 01 geometry of cells → **02 quantized area/volume** → 03 tension dynamics → 04 light waves → 05 matter knots → 06 master equation $E=\mathcal T c^2$.

## Development

### 1. What this section is for

Section 01 gives the **shape** of the brick (tetragonal disphenoid, rigid). This section assigns a **discrete magnitude** to faces and cells, and explicitly marks the spectrum as a **mathematical borrowing**. Its role within the system is to provide:

1. a scale (quantum of area / volume) for the quantities of the dynamics (section 03);
2. a language of per-face "excitation levels" compatible with $\mathcal{T}_{ij}$ (tension flux per face);
3. a conceptual bridge to the quantum gravity literature, without claiming its endorsement.

### 2. Area spectrum

For each triangular face $f$ of a cell:

$$
A(j_f)=8\pi\gamma\,\ell_P^{2}\sqrt{j_f(j_f+1)},\qquad \ell_P=\sqrt{\frac{\hbar G}{c^{3}}}\simeq1{,}616\times10^{-35}\,\mathrm{m}.
$$

![A(j) spectrum (data)](../../../web/img/illustrations/eq-area-j.en.svg)

*Bars with γ=0.2375; A_min at j=1/2.*

It is a **ladder** of allowed values: $j=0$ gives zero area; $j=\tfrac12$ gives the minimum nonzero quantum:

$$
A_{\min}=8\pi\gamma\,\ell_P^{2}\sqrt{\tfrac34}=4\pi\sqrt3\,\gamma\,\ell_P^{2}\approx 5{,}17\,\ell_P^{2}\ \ (\gamma=0{,}2375).
$$

![A(j) spectrum (data)](../../../web/img/illustrations/eq-area-j.en.svg)

*Bars with γ=0.2375; A_min at j=1/2.*

**Numerical check.** With $\ell_P^{2}\simeq2{,}612\times10^{-70}\,\mathrm{m}^2$:

$$
A_{\min}\approx5{,}17\times2{,}612\times10^{-70}\approx1{,}35\times10^{-69}\ \mathrm{m}^{2}.
$$

![A(j) spectrum (data)](../../../web/img/illustrations/eq-area-j.en.svg)

*Bars with γ=0.2375; A_min at j=1/2.*

Report v3 §5.1 writes "$A_{\min}\sim5\times10^{-70}\,\mathrm{m}^2$". Taken as an **order of magnitude** ($10^{-70}$–$10^{-69}\ \mathrm{m}^2$) it is consistent; the direct calculation with $\gamma=0{,}2375$ gives $\approx1{,}35\times10^{-69}\ \mathrm{m}^2$, so the figure "$5\times10^{-70}$" should be read as an order of magnitude and not as a precise value. (Noted for correction in the next revision of the report.)

### 3. Analogy, not identity, with LQG

In LQG the area operator on a surface pierced by links with spins $j_i$ has spectrum $A=8\pi\gamma\ell_P^2\sum_i\sqrt{j_i(j_i+1)}$ (a result of canonical quantization, with its own assumptions). TUEP takes **only the mathematical form** for a single face. The fundamental differences:

| Aspect | LQG | TUEP (Espura) |
|---|---|---|
| Status of space | Dynamical **quantum** geometry (spin network, superposition states) | **Rigid** lattice of disphenoids; dynamics = tension/distension |
| Where the $j$ live | Labels on the edges of a spin network (states of gravity) | Labels on the **faces** of a fixed tessellation |
| Role of $\gamma$ | Quantization ambiguity parameter; calibrated with black hole entropy | Free constant; there is **as yet no** program to fix it |
| Origin of the spectrum | Canonical quantization of $\hat A$ | Labeled **working hypothesis**, taken by analogy |

Therefore: we use the spectrum as a **tool**; we do not say that TUEP "is" LQG, nor that LQG endorses TUEP, nor that TUEP solves any of the open problems of LQG.

### 4. An internal tension point that must be acknowledged

In section 01 the area of each face is **geometric and fixed** (for the brick of the BCC honeycomb, $A_{\text{cara}}=\tfrac{\sqrt2}{4}a^2$). Here, by contrast, the spectral area $A(j)$ **varies** with $j$. The reading compatible with the rigid mesh is:

- the **geometry** of the cell is fixed (immobile vertices);
- $j_f$ **labels the tension excitation level** of the face, not a geometric deformation;
- $A(j)$ is the "effective manifested area" of that excitation.

That identification between fixed geometry and effective-area spectrum **has not been derived**: it is an open goal of TUEP (how exactly the geometric face relates to the spectrum). It is declared here, not hidden.

### 5. Volume of the disphenoid

For the four faces with spins $j_1,\dots,j_4$ and generators $\hat{\mathbf J}_a$ in the corresponding representations, the report proposes the operational form:

$$
V=\ell_P^{3}\,\frac{\sqrt2}{3}\sqrt{\left|\epsilon_{ijk}\,\hat J_1^{i}\hat J_2^{j}\hat J_3^{k}\right|}
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Planck scale; schematic LQG / disphenoid form.*

It is **schematic, LQG-type** (the numerical factor depends on the convention used and has not been derived for the working disphenoid). In the low-excitation limit, for the characteristic edge $\ell_P$ with the BCC metric of section 01,

$$
V_0=\frac{\ell_P^{3}}{12}.
$$

![Elementary volume V₀](../../../web/img/illustrations/eq-volume-V0.en.svg)

*Planck scale; schematic LQG / disphenoid form.*

The factor $1/12$ is a **metric convention**, not an independent result: it depends on which length is called the "characteristic edge". Computing the **exact volume** of the canonical disphenoid and reconciling it with the schematic form is open work.

### 6. TUEP interpretation: the volume is not a box

The interior of the disphenoid does not contain "another substance". It is **Space-substance** in a state of tension. If all faces have $j_f=0$, the effective excited volume vanishes: **without tension there is no manifestation of local extension**. The disphenoid is the **quantum of volume**, not a hollow container. This aligns with Axiom I: there is no interstitial void.

Beware of the over-ontological reading: "the volume vanishes" does not mean that Space disappears (the substance is still there, with the geometry of the fixed mesh); it means that the **local physical manifestation** (the one that measurements count) vanishes. This is a hypothetical reading, not a fact of accepted physics.

### 7. What we do not claim

- We do not claim that nature possesses this area spectrum (there is no measurement of it).
- We do not claim that $\gamma=0{,}2375$ holds for TUEP: it is the conventional value in LQG.
- We do not claim that black hole entropy is reproduced in TUEP; that is a **historical** motivation of $\gamma$ in LQG, not an achievement of TUEP.

## Formulas

Area spectrum (operational analogy with LQG):

$$
A(j)=8\pi\gamma\,\ell_P^{2}\sqrt{j(j+1)},\qquad j\in\left\{0,\tfrac12,1,\tfrac32,\dots\right\}
$$

![A(j) spectrum (data)](../../../web/img/illustrations/eq-area-j.en.svg)

*Bars with γ=0.2375; A_min at j=1/2.*

Minimum quantum ($j=\tfrac12$):

$$
A_{\min}=4\pi\sqrt3\,\gamma\,\ell_P^{2}\;\approx\;5{,}17\,\ell_P^{2}\;(\gamma=0{,}2375)\;\approx\;1{,}35\times10^{-69}\,\mathrm{m}^2
$$

![A(j) spectrum (data)](../../../web/img/illustrations/eq-area-j.en.svg)

*Bars with γ=0.2375; A_min at j=1/2.*

Volume (schematic form and low-excitation limit):

$$
V=\ell_P^{3}\,\frac{\sqrt2}{3}\sqrt{\left|\epsilon_{ijk}\,\hat J_1^{i}\hat J_2^{j}\hat J_3^{k}\right|},\qquad
V_0=\frac{\ell_P^{3}}{12}
$$

![Elementary volume V₀](../../../web/img/illustrations/eq-volume-V0.en.svg)

*Planck scale; schematic LQG / disphenoid form.*

Planck length:

$$
\ell_P=\sqrt{\frac{\hbar G}{c^{3}}}\simeq1{,}616\times10^{-35}\ \mathrm{m}
$$

![Planck length ℓ_P](../../../web/img/illustrations/eq-planck-length.en.svg)

*Reference cell length; not a new measurement.*

## Figure

Figures are paired with each formula block above.


## Contrast with accepted physics

| Line | Honest relation |
|---|---|
| LQG (Rovelli–Smolin, Ashtekar–Lewandowski) | **Borrowing** of the form of the spectrum. Not an endorsement; TUEP does not inherit results from LQG. LQG is itself a theory **not confirmed experimentally**. |
| Barbero–Immirzi parameter $\gamma$ | In LQG it is a quantization ambiguity; its value $\approx0{,}2375$ is historically associated with black hole entropy. In TUEP, **free**. |
| Black hole entropy (Bekenstein–Hawking) | Historical motivation of $\gamma$; it is **not** reproduced in this section. |
| Planck scale | Consensus: it is the scale where quantum gravity is expected to matter; there is **no direct measurement** at that scale. |
| Holometer / pixelation | Constraints on simple discrete structures of spacetime; see F3. |

## Falsifiability and risks

- **Status.** The spectrum is a **labeled working hypothesis**. It has no empirical support.
- **F3 (Holometer / holographic noise).** A simple discretization of $\ell_P$ detectable by interferometry is constrained; TUEP must show that its lattice does not fall into the models already excluded (report §14).
- **Risks.**
  - Compatibility between the **rigid** mesh (fixed geometry) and a variable area spectrum (see section 4).
  - $\gamma$ with no program to fix it: without a value, there is no numerical prediction for areas.
  - Importing already-known problems of LQG (semiclassical limit, dynamics) without importing its tools.
- **Open work.** Exact volume of the working disphenoid; a program to fix $\gamma$; reconcile the schematic form of $V$ with the canonical metric.
- **Failure criterion.** If the area spectrum required a deformation of the mesh (violating rigidity), the analogy would be abandoned or reformulated.

## References

- Scientific report v3, §5 (Eq. 3, Eq. 4, §5.1–5.2): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Defense memo: [`studies/defense/apartados/02-cuantizacion-area-volumen/memoria.md`](../../../studies/defense/apartados/02-cuantizacion-area-volumen/memoria.md).
- Related entries: [01 · Geometry of the disphenoid](01-geometria-disfenoides.md); [03 · Tension dynamics](03-dinamica-tension.md); [Axiom II](../axiomas/II-disfenoides.md).
- Context (contrast, not a TUEP source): C. Rovelli and L. Smolin, "Discreteness of area and volume in quantum gravity", *Nucl. Phys. B* 442 (1995); A. Ashtekar and J. Lewandowski, "Quantum theory of geometry I: Area operators", *Class. Quantum Grav.* 14 (1997).
