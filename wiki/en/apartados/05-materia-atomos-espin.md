---
id: ap-05
title: "05 · Matter, atoms and spin ½"
status: complete
group: apartados
report: "§8"
defense: apartados/05-materia-atomos-espin
demo: knot
---

# 05 · Matter, atoms and spin ½

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## The simple idea

If light is tension that **travels**, matter would be tension that **stays**. Imagine tying a knot in a rope: it does not need to be glued to anything, and undoing it takes effort. With the evolution rule of section 03, the lattice admits "knots" of tension that do not dissipate and remain confined. A proton or a neutron would be one of those knots, and what makes it stable is an **integer number**, a kind of "winding number" that cannot change smoothly.

The electron and atoms enter as **standing waves**, like the notes of a guitar string: only certain patterns fit around the nucleus. The shapes of the orbitals ($s$ spherical, $p$ dumbbell-like…) would be those patterns.

For the famous **spin ½**, this page uses an image: something connected to its surroundings by threads does not return to the same state after one full turn, but after **two** (the belt trick). The **Pauli exclusion** here is *adopted*, not derived. This is the **most speculative** part of sections 01–06: masses, magnetic moments and atoms with several electrons remain open. At the atomic scale the lattice of cells may be hidden in the drawing, but the field still lives in it, rigid.

## At a glance

- **Nucleons:** topological knots (skyrmion-type solitons) of the tension; their identity is fixed by the baryon number $B\in\mathbb Z$. Mass is confined tension $\mathcal T_{\text{knot}}$ (section 06).
- **Spin ½:** by an anchoring analogy (Dirac belt), the knot recovers its state after $720^\circ$, not $360^\circ$; hence $\Psi(\phi+2\pi)=-\Psi(\phi)$.
- **Orbitals:** 3D standing modes $\Psi_{n\ell m}=R_{n\ell}(r)\,Y_\ell^m$ of the peripheral excitations: $s$ (spherical pulsation), $p$ (dipole), $d$, $f$.
- **Vs free train:** orbital/knot localised (mass); free train = light that propagates. FAQ q32.
- **± charge (reading):** tension state of Space around the figure — not a derived U(1). FAQ q31.
- **Pauli:** the usual antisymmetrization; in TUEP it is **adopted**, not derived.
- **Atomic scale:** Planck cells may be hidden in the representation; the field lives in the fixed lattice.
- **Status:** the most speculative part of the 01–06 block.

## Where it sits on the path

**03** left two possibilities for tension: that it travels or that it stays trapped. **04** explored the first (light); this section explores the **second**: knots and standing waves that make up matter and atoms. It is the same evolution rule, in a different regime.

What it prepares: **06** will bring the whole thread together. Here mass appears as "confined tension"; there it will be seen that this tension, measured with the maximum rhythm of the lattice, gives energy, and that light and matter are two ways of being of the same thing.

Thread of the path: 01 geometry of cells → 02 quantized area/volume → 03 tension dynamics → 04 light waves → **05 matter knots** → 06 master equation $E=\mathcal T c^2$.

## Development

### 1. Material sector of the stress map

If everything is Space-substance (Axiom I), **matter** must be a regime of the tension field: that configuration which **does not dissipate** but remains confined in a closed cycle (section 06: "if $\mathcal T$ is trapped in a closed cycle → matter"). The nonlinear dynamics of section 03 — with the periodic potential $\beta\sin\Theta$ — allows **localized, stable solutions**.

### 2. Nucleons as topological solitons (Eq. 10)

The potential $\sin\Theta$ admits **kink / skyrmion**-type solutions. With $U:\mathbb R^3\to SU(2)\cong S^3$ and suitable boundary conditions, the **baryon number**

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb R^{3}}\epsilon_{ijk}\,\mathrm{Tr}\!\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]\,d^{3}x\in\mathbb Z
$$

![Topological knot (baryon number)](../../../web/img/illustrations/eq-knot-B.en.svg)

*Topological integer; mass = tension trapped in the knot.*

is a topological invariant (the degree of the map, $\pi_3(S^3)=\mathbb Z$). It **cannot change** under continuous evolution: it gives the particle **stability** and **quantizes** its identity. The overall sign depends on the orientation convention.

**Mass** is confined deformation energy:

$$
m=\frac{1}{c^{2}}\sum_{i\in\text{solitón}}\mathcal H_i=\mathcal T_{\text{nudo}} .
$$

![Mass as confined tension](../../../web/img/illustrations/eq-mass-T.en.svg)

*The soliton is not a point particle on empty space.*

**Caveats.**

- On the **discrete** lattice, derivatives are replaced by differences between neighboring cells; defining an integer $B$ **on the lattice** (and not only in the continuum) requires a discrete version of the degree, which has not been developed.
- The reading "the mass of the nucleon is, for the most part, the energy of a confined field" is **qualitatively akin** to what QCD already says (the mass of the valence quarks is only ~1% of that of the proton). This is **context**, not validation of TUEP.
- No mass has been calculated. A serious differential test would require reproducing, for example, $m_p\approx938{,}27$ MeV$/c^2$, the ratio $m_n/m_p\approx1{,}00138$ and the difference $m_n-m_p\approx1{,}293$ MeV; today this is a pending goal.

### 3. Spin ½ through $720^\circ$ torsion

A disphenoid anchored to 4 neighbors does not recover its configuration of link tensions after a rotation of $360^\circ$: the connections are left **twisted**. After $720^\circ$ the twisting is **undone** (an analogue of the *Dirac belt* or the Balinese plate). The natural state of such an anchored knot is **spin ½**:

$$
\Psi(\phi+2\pi)=-\Psi(\phi),\qquad \Psi(\phi+4\pi)=\Psi(\phi).
$$

![Spin ½: 4π period](../../../web/img/illustrations/eq-spin4pi.en.svg)

*A 2π turn flips the sign; 4π restores the identity.*

**What it shows and what it does not.** The analogy illustrates that the **topological structure** $\pi_1(SO(3))=\mathbb Z_2$ is compatible with a system anchored to an environment. But it does **not** by itself deduce that the wave function acquires the sign $-1$, nor the spin–statistics relation. In the standard Skyrme model, the fermionic character of skyrmions is obtained by **quantizing** the collective modes with Finkelstein–Rubinstein-type constraints, not from a geometric picture; in TUEP that specific quantization **has not been done**.

### 4. Orbitals as stationary modes (Eq. 11)

The nuclear knot imposes an **effective tension potential**; the stable peripheral excitations are stationary modes:

$$
\Psi_{n\ell m}(r,\theta,\phi)=R_{n\ell}(r)\,Y_\ell^{m}(\theta,\phi)
$$

![Orbitals nℓ on the lattice](../../../web/img/illustrations/eq-orbital.en.svg)

*Stationary tension modes; not point-particle orbits.*

| $\ell$ | Name | Shape | Number of orbitals ($2\ell+1$) |
|---|---|---|---|
| 0 | $s$ | Spherical pulsation | 1 |
| 1 | $p$ | Dipole: two lobes | 3 |
| 2 | $d$ | Quadrupole | 5 |
| 3 | $f$ | Octupole | 7 |

With spin ½ (two states), each level $n$ has $2n^2$ states, as in the usual periodic table.

In TUEP, $\Psi$ is interpreted as a **real mechanical amplitude** of tension–distension of the medium and not only as a probability amplitude. This is a **labeled working hypothesis**, with a hard consequence that must be stated clearly: the multi-electron wave function lives, in standard theory, in a $3N$-dimensional configuration space; a physical 3D medium with a single field $\Psi(\mathbf x)$ does not directly reproduce those states (in particular the **entangled** ones). This is a central open problem (see section 10).

### 5. Pauli and hybridization

Two identical modes in the same spatial state cancel by antisymmetry:

$$
\Psi_{\text{total}}(\mathbf r_1,\mathbf r_2)=\frac{1}{\sqrt2}\big[\Psi_a(\mathbf r_1)\Psi_b(\mathbf r_2)-\Psi_b(\mathbf r_1)\Psi_a(\mathbf r_2)\big].
$$

![Two-electron antisymmetry](../../../web/img/illustrations/eq-antisym.en.svg)

*Argument swap → sign change.*

Only **opposite internal torsion** ($\uparrow\downarrow$) allows double occupation of a spatial orbital. This is the standard statement; TUEP **adopts** it (the antisymmetry is **not** deduced from the lattice). **Hybridization** is a linear superposition $\sum_kc_k\Psi_k$ ($\sigma$, $\pi$ bonds): it is mode algebra, compatible with any wave description.

### 6. Atomic scale and representation

At the atomic scale ($\sim10^{-10}$ m $\sim10^{25}\,\ell_P$) there are on the order of $10^{75}$–$10^{76}$ cells per atomic volume. In the visualization, the Planck cells **may be hidden**, but the field $\Psi$ lives on the **fixed lattice**; the site's `knot` demo shows a tension pattern on the rigid mesh (`web/simulations/js/fieldMesh.js`), without deforming vertices.

### 7. Relation to light emission

Orbitals are the states between which the atom jumps when emitting (section 04): the beating of two modes acts as a dipolar source. The coherence between both sections is **qualitative**; there are as yet no transition rates.

## Formulas

Baryon number (Eq. 10):

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb R^{3}}\epsilon_{ijk}\,\mathrm{Tr}\!\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]\,d^{3}x\in\mathbb Z
$$

![Topological knot (baryon number)](../../../web/img/illustrations/eq-knot-B.en.svg)

*Topological integer; mass = tension trapped in the knot.*

Mass as confined tension:

$$
m=\frac{1}{c^{2}}\sum_{i\in\text{solitón}}\mathcal H_i=\mathcal T_{\text{nudo}}
$$

![Mass as confined tension](../../../web/img/illustrations/eq-mass-T.en.svg)

*The soliton is not a point particle on empty space.*

Spin ½:

$$
\Psi(\phi+2\pi)=-\Psi(\phi),\qquad \Psi(\phi+4\pi)=\Psi(\phi)
$$

![Spin ½: 4π period](../../../web/img/illustrations/eq-spin4pi.en.svg)

*A 2π turn flips the sign; 4π restores the identity.*

Orbitals (Eq. 11):

$$
\Psi_{n\ell m}(r,\theta,\phi)=R_{n\ell}(r)\,Y_\ell^{m}(\theta,\phi)
$$

![Orbitals nℓ on the lattice](../../../web/img/illustrations/eq-orbital.en.svg)

*Stationary tension modes; not point-particle orbits.*

Antisymmetrization of two electrons:

$$
\Psi_{\text{total}}(\mathbf r_1,\mathbf r_2)=\tfrac{1}{\sqrt2}\big[\Psi_a(\mathbf r_1)\Psi_b(\mathbf r_2)-\Psi_b(\mathbf r_1)\Psi_a(\mathbf r_2)\big]
$$

![Two-electron antisymmetry](../../../web/img/illustrations/eq-antisym.en.svg)

*Argument swap → sign change.*

## Figure

Figures are paired with each formula block above; the `knot` demo shows the live knot.


## Contrast with accepted physics

| Line | Honest relation |
|---|---|
| Quantum mechanics / QFT | **Solidly tested** phenomenology that TUEP must recover; here it is only reinterpreted qualitatively. |
| Skyrme model (1961; large-$N_c$ limit of QCD, Witten 1983) | **Direct mathematical analogy**: baryons as topological solitons; a known effective model, **not** an equivalence with TUEP. |
| Dirac belt / Balinese plate | **Analogy** for spin ½ ($\pi_1(SO(3))=\mathbb Z_2$); not a deduction of the spin–statistics relation. |
| Standard Model (quarks, gluons, particle spin) | TUEP does not reproduce its structure (colors, flavors). Any replacement requires matching its precision. |
| Knot field theory / "particles as knots" ideas (Kelvin) | Historical context of affinity. |

## Falsifiability and risks

- **If an irreducible point particle is required** (for example, evidence of truly structureless components at all relevant scales that cannot be reinterpreted), there would be tension with Axiom I (single substantiality).
- **Gaps in quantum mechanics.** Multi-electron antisymmetry, entanglement and statistics must be reproduced without ad hoc assumptions. Today this is not achieved.
- **Pending differential predictions.** Mass spectrum, magnetic moments, nuclear size, ratio $m_n/m_p$.
- **Risks.** Interpreting $\Psi$ as real mechanics clashes with multi-particle configuration states; the discretization of the baryon number is not developed; spin is not derived.
- **Open work.** Masses and moments; multi-electron antisymmetrization; quantization of the collective modes of the knot; discrete version of $B$.
- **Failure criteria.** Coherence with F1–F6 (report §14) and with the experimental contrast of sections 04 and 10.

## References

- Scientific report v3, §8 (Eq. 10–11, §8.1–8.4) and §13 (correlations): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Defense memo: [`studies/defense/apartados/05-materia-atomos-espin/memoria.md`](../../../studies/defense/apartados/05-materia-atomos-espin/memoria.md).
- Related entries: [03 · Tension dynamics](03-dinamica-tension.md); [04 · Hertzian waves](04-ondas-hertzianas.md); [06 · Master equation](06-ecuacion-maestra.md); [10 · Quantum correlations](10-correlaciones-cuanticas.md); [Axiom VI](../axiomas/VI-tensor-sigma.md).
- Context (contrast, not a TUEP source): T. H. R. Skyrme (1961); E. Witten (1983); G. S. Adkins, C. R. Nappi and E. Witten (1983); D. Finkelstein and J. Rubinstein (1968).
