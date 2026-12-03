---
id: ap-04
title: "04 · Hertzian waves"
status: complete
group: apartados
report: "§7"
defense: apartados/04-ondas-hertzianas
demo: wave
---

# 04 · Hertzian waves

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## The simple idea

What is light if the only thing that exists is Space? Espura's answer is easy to picture: **light is Space itself trembling in a very specific way**. Think of a taut rope: if you shake it, a pulse runs along it, but the rope does not leave with the pulse. With light, the "rope" is the lattice of cells of Space, and what runs is a rhythmic pattern of tension (+) and distension (−).

That tremor is **transverse**: it oscillates sideways with respect to the direction in which it advances, just like a rope shaken up and down while the pulse goes forward. This fits the fact that real light has two polarizations. And it always advances at the maximum speed of the lattice, $c$, the one that appeared in the previous section.

A **photon** would not be a separate little ball, but a **packet of cycles**, a finite "train" of oscillations. And when an atom emits light, it releases tension it had confined and turns it into that free train. All this is a **re-reading** of what Maxwell and quantum electrodynamics already describe; their equations are not yet derived from the lattice.

## At a glance

- **What it is:** a hertzian wave (light, radio…) is a **transverse (dipolar, spin 1)** excitation of $\sigma_{ij}$ that propagates tension (+) / distension (−) at speed $c$ along a chain of faces.
- **What it is not:** "something travelling through a vacuum"; it is rhythmic distension–compression of Space, with immobile vertices.
- **Photon:** a packet of $N$ cycles (finite train), $E_\gamma=h\nu=\mathcal T_\gamma c^2$, with $\nu=1/(N\Delta\tau)$ — not a little ball of light.
- **Atomic emission:** confined tension (beating between orbitals) released as a free train; $\nu=(E_i-E_f)/h$, as in Bohr–Einstein.
- **Vs orbital:** the train **travels**; the knot/orbital **stays** (same Space, other regime). Landing FAQ q30–q32.
- **Grating / double slit:** show **wave** behaviour (interference), not «wave only and nothing else»; single-photon hits rebuild the pattern (QM duality). FAQ q34.
- **Status:** ontological reinterpretation; Maxwell, charge and the $U(1)$ group have **not** been derived.

## Where it sits on the path

**03** gave the evolution rule and showed that disturbances travel as cascades at maximum speed $c$. This section takes the **transverse mode** of that dynamics and gives it a name: light. It is the first "recognizable" phenomenon to come out of the board in motion.

What it prepares: **05** studies the opposite case of the same rule: instead of tension that travels, tension that **stays trapped** in knots (matter). And **06** will bring both together, the one that travels and the one that stays, under a single equation.

Thread of the path: 01 geometry of cells → 02 quantized area/volume → 03 tension dynamics → **04 light waves** → 05 matter knots → 06 master equation $E=\mathcal T c^2$.

## Development

### 1. What is proposed and what is not

The question is: what is light if only Space-substance exists? TUEP's answer: **a dynamical mode of Space itself**. This derives (at the level of a **working hypothesis**) electromagnetism from two ingredients: (a) the **dipolar** sector of the tensor $\sigma_{ij}$ (Axiom VI) and (b) the propagation bound $c=\ell_P/\Delta\tau$ (Axiom V).

It is not proposed that light "does not exist"; its measured properties are not under discussion. What is proposed is a **different reading of the medium** in which it propagates, distinct from the classical mechanical aether (see the "Contrast" section).

### 2. Operational definition (Definition 2 of the report)

A Hertzian wave train is a transverse (dipolar, spin 1) excitation of the tensor $\sigma_{ij}$ that propagates a tension / distension pattern at speed $c$ along a chain of faces, with **polarization orthogonal** to the direction of propagation and **zero hydrostatic trace on average**.

Each $(+)\leftrightarrow(-)$ cycle activates and relaxes consecutive faces and edges of the lattice: **the mesh does not deform**.

### 3. Dipolar mode (Eq. 8, schematic form)

Let $\hat k$ be the direction of propagation and $\mathbf e\perp\hat k$ the polarization vector. The traceless part of $\sigma$ oscillates as

$$
\sigma_{ij}^{(\mathrm{EM})}(\mathbf x,\tau)=e_i\,k_j\,\mathcal A\cos(\mathbf k\cdot\mathbf x-\omega\tau)+\text{sim.}
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Polarization e ⊥ k; fixed lattice.*

- $\mathbf e$ encodes the **polarization** (two transverse degrees of freedom, as in real light).
- $\mathcal A$ is the amplitude.
- The condition of the type $\omega\approx ck$ comes from the dispersion of section 03 in the limit $\lambda\gg\ell_P$.

**Point to be resolved (honestly).** Report §10.1 places the dipolar (spin 1) modes in the **antisymmetric / vector** part of the face flux, while Eq. 8 is written "+ sym.", that is, with a **symmetric** tensor $e_ik_j+e_jk_i$. It remains to establish precisely which part of the field the EM mode belongs to and how it links to the shear sector (spin 2, gravity). This is one of the pending tasks of the formalism.

### 4. The photon as a packet of $N$ cycles (Eq. 9)

A packet of $N$ spatial cycles of wavelength $\lambda=N\ell_P$ (with $N\gg1$) carries

$$
E_\gamma=h\nu=\mathcal T_\gamma\,c^{2},\qquad \nu=\frac{c}{\lambda}=\frac{1}{N\Delta\tau},
$$

![N-cycle packet (data)](../../../web/img/illustrations/eq-photon-N.en.svg)

*Example N=8: λ=8ℓ_P, ν=1/(8Δτ).*

where $\mathcal T_\gamma$ is the **total tension of the packet** (traveling tension). The photon is thus a **radiation soliton** (a localized packet), not a point particle separate from Space.

Orders of magnitude (direct calculation with $\ell_P=1{,}616\times10^{-35}\,\mathrm{m}$, $c=2{,}998\times10^{8}\,\mathrm{m/s}$, $\Delta\tau=\ell_P/c\approx5{,}39\times10^{-44}\,\mathrm{s}$):

| Radiation | $\lambda$ | $N=\lambda/\ell_P$ | $\nu$ | $E_\gamma=h\nu$ | $\mathcal T_\gamma=E_\gamma/c^2$ |
|---|---|---|---|---|---|
| Visible light | 500 nm | $\approx3{,}1\times10^{28}$ | $\approx6{,}0\times10^{14}$ Hz | $\approx4{,}0\times10^{-19}$ J | $\approx4{,}4\times10^{-36}$ kg |
| FM radio | 3 m | $\approx1{,}9\times10^{35}$ | $\approx1{,}0\times10^{8}$ Hz | $\approx6{,}6\times10^{-26}$ J | $\approx7{,}4\times10^{-43}$ kg |
| $\gamma$ rays | 1 pm | $\approx6{,}2\times10^{22}$ | $\approx3{,}0\times10^{20}$ Hz | $\approx2{,}0\times10^{-13}$ J | $\approx2{,}2\times10^{-30}$ kg |

**Necessary caveats.**

- $E_\gamma=\mathcal T_\gamma c^2$ **defines** $\mathcal T_\gamma$ from $h\nu$: it is not an independent prediction, it is a re-expression. The content lies in the **interpretation** ("traveling tension") and in the identity $\nu=1/(N\Delta\tau)$.
- That $\mathcal T_\gamma$ is the **equivalent mass** $E/c^2$ of a moving photon, **not** a rest mass. The photon remains massless at rest, as in accepted physics (the relation $E^2=(pc)^2+(mc^2)^2$ with $m=0$ gives $p=E/c$).
- The report takes $h$ (Planck's constant) as given; it is **not** derived here from the lattice. It is one of the quantities that a complete formalism should explain.

### 5. Atomic emission: mode jump (report §7.4)

When an excited orbital $\Psi_{n\ell m}$ and the ground one briefly coexist, the **dipolar beating** acts as the source of the mode in Eq. 8. The emitted frequency satisfies

$$
\nu=\frac{E_i-E_f}{h},
$$

![Emission as an orbital beat](../../../web/img/illustrations/eq-orbital.en.svg)

*Frequency = energy difference of stationary modes.*

identical in form to the Bohr–Einstein rule, interpreted in TUEP as the release of confined tension (orbitals, section 05) into a free train on the lattice.

Here there are two observations:

- It is **consistency of form**, not derivation: the frequency rule is *adopted*, not deduced from the lattice.
- **Quantitative rules** for emission and absorption are missing (transition rates, selection rules, lifetimes), which are what would make the theory testable with spectroscopy.

### 6. Rigidity: what the "wave" is and is not

The correct picture: on a fixed tessellation of disphenoids, the wave is a **cascade of activation** of faces and edges with a $(+)/(-)$ pattern that shifts. There are **no** oscillating vertices, **no** "thing" vibrating on an empty background; the medium is the tension field of the lattice itself. The site's `wave` demo shows it with `web/simulations/js/fieldMesh.js`.

### 7. What is missing to call it electromagnetism

For the proposal to reach the status of a theory of electromagnetism, one would have to obtain, from the lattice:

1. the **Maxwell equations** (or an effective $U(1)$ gauge theory) in the continuum limit;
2. the **electric charge** and Coulomb's law ($\propto1/r^2$) as the static regime of the dipolar sector;
3. the **light–matter coupling** (fine-structure constant, $g$-factors);
4. emergent **Lorentz invariance** at low energy.

None of this has been done; these are the goals of section 07 (unification) and of the open work.

## Formulas

Transverse dipolar mode (Eq. 8, schematic):

$$
\sigma_{ij}^{(\mathrm{EM})}(\mathbf x,\tau)=e_i\,k_j\,\mathcal A\cos(\mathbf k\cdot\mathbf x-\omega\tau)+\text{sim.},\qquad \mathbf e\cdot\mathbf k=0
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Polarization e ⊥ k; fixed lattice.*

Photon as a packet of $N$ cycles (Eq. 9):

$$
E_\gamma=h\nu=\mathcal T_\gamma c^{2},\qquad \lambda=N\ell_P,\qquad \nu=\frac{c}{\lambda}=\frac{1}{N\Delta\tau}
$$

![N-cycle packet (data)](../../../web/img/illustrations/eq-photon-N.en.svg)

*Example N=8: λ=8ℓ_P, ν=1/(8Δτ).*

Emission frequency rule (Bohr–Einstein form):

$$
\nu=\frac{E_i-E_f}{h}
$$

![Emission as an orbital beat](../../../web/img/illustrations/eq-orbital.en.svg)

*Frequency = energy difference of stationary modes.*

Lattice dispersion in the long-wavelength limit (section 03):

$$
\omega\simeq ck\qquad(\lambda\gg\ell_P)
$$

![Long-wave limit ω ≃ ck](../../../web/img/illustrations/eq-dispersion-long.en.svg)

*kℓ_P≪1 regime of the same ω(k) curve.*

## Figure

Figures are paired with each formula block above; the `wave` demo shows the Hertzian train live.


## Contrast with accepted physics

| Line | Honest relation |
|---|---|
| Maxwell / QED | **Well-tested** phenomenology that TUEP must recover; today there is only a qualitative reinterpretation and the form $\omega\approx ck$. |
| Classical aether (Michelson–Morley, 1887) | Historical contrast: a **mechanical** medium with velocity relative to the Earth was ruled out. TUEP proposes a lattice with $c$ as the lattice's own maximum, **not** a drag-able fluid; even so, it inherits the experimental pressure (F1, F6). |
| Special relativity | Predicts isotropy of $c$ and no privileged frame; TUEP must show that a fixed lattice can **hide** this at low energy. |
| Photon in QFT | A quantum of the electromagnetic field with no rest mass; the "packet of $N$ cycles" reading is an **interpretation**, not a different prediction (for now). |
| Grating / double slit (wave optics + photons) | Consensus: the pattern needs **phase/superposition** (wave); weak detection shows **localised quanta**. Not a proof that light is «only a wave». TUEP re-reads the train; it does not replace QED. FAQ q34. |
| Electrodynamics on a lattice / lattice gauge theory | Kinship of method, not of ontology. |

## Falsifiability and risks

- **F1 (isotropy of $c$ / modern Michelson–Morley).** A lattice with privileged directions must produce zero anisotropy (or below the bounds) at low energy.
- **F2 (GRB dispersion, Fermi-LAT).** TUEP requires $\omega\approx ck$ up to extreme energies or a delay compatible with the limits; the Bragg cutoff at $\lambda\sim2\ell_P$ lies far above any measured energy, but the **form** of the dispersion depends on the treatment of $\tau$ (section 03).
- **Risks.**
  - Lack of a derivation of Maxwell, of the charge and of the $U(1)$ gauge group.
  - Inconsistency to be resolved between the symmetric sector (Eq. 8) and the antisymmetric sector (§10.1).
  - Without quantitative emission/absorption rules, the theory is not testable with spectroscopy.
  - Constant $h$ not derived.
- **Open work.** Quantitative rules for emission and absorption; effective $U(1)$ gauge; polarization and birefringence of the lattice.
- **Failure criterion.** F1–F2: if the lattice model predicts anisotropy or dispersion incompatible with the bounds and cannot hide it without ad hoc adjustments.

## References

- Scientific report v3, §7 (Definition 2, Eq. 8–9, §7.1–7.4): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Defense memo: [`studies/defense/apartados/04-ondas-hertzianas/memoria.md`](../../../studies/defense/apartados/04-ondas-hertzianas/memoria.md).
- Related entries: [03 · Tension dynamics](03-dinamica-tension.md); [05 · Matter, atoms and spin ½](05-materia-atomos-espin.md); [Axioms V](../axiomas/V-velocidad-c.md) and [VI](../axiomas/VI-tensor-sigma.md).
- Context (contrast, not a TUEP source): J. C. Maxwell (1865); H. Hertz (1887); A. A. Michelson and E. W. Morley (1887); N. Bohr (1913).
