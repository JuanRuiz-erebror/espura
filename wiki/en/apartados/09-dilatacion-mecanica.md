---
id: ap-09
title: "09 · Mechanical dilation"
status: complete
group: apartados
report: "§12"
defense: apartados/09-dilatacion-mecanica
demo: null
---

# 09 · Mechanical dilation

> Status: formalized hypothesis (Espura / TUEP). It does not constitute empirical validation.

## The simple idea

If time is not a physical dimension, why does a clock in motion, or in a gravitational field, tick less? TUEP answers that time **does not stretch**: there is a single global pulse $\tau$ for everyone, and what changes is **how many internal oscillations** a clock manages to complete per pulse. If the pattern spends part of its "budget" moving across the lattice, less is left for oscillating; if it sits in a region of lower pressure, its effective stiffness drops and it oscillates more slowly. It is a mechanical reading of already-known formulas, offered as a hypothesis: the scheme reproduces the numbers of Special Relativity because it is built to, and its full derivation remains pending.

## At a glance

- **Question:** if there is a Global Present indexed by $\tau$ and time is not a physical dimension, why do clocks in motion (or in a gravitational field) tick fewer cycles?
- **TUEP answer:** time is **not** dilated. What changes is how many **internal cycles** an oscillator (atom = knot + orbitals) completes per global pulse $\tau$:
  - if the pattern **translates** relative to the lattice, part of its "update budget" is spent on moving and less is left for oscillating;
  - if it sits in **underpressure** (gravitational potential), the effective rigidity drops and $\nu$ decreases.
- **Result to be recovered:** $\nu(v)=\nu_0\sqrt{1-v^2/c^2}$ and $\nu_{\mathrm{local}}=\nu_0\sqrt{P_{\mathrm{esp}}/P_0}$: the relativistic formulas as mechanical effects on real clocks, not as time geometry.
- **Honest status:** the report's argument is a **sketch** (Pythagorean balance). It reproduces the numbers of Special Relativity because it is built to do so; the full microderivation (including length contraction and field transformation) is **pending**.
- **Explicit ontological cost:** the lattice defines a **privileged frame**; relativistic reciprocity must emerge as an unobservable effect of that asymmetry (see F1/F6).

## Where it sits on the path

It comes after [08 · Gravity](08-gravedad-subpresion.md): underpressure explains gravitational dilation, and motion supplies the kinematic part. It takes up [Axioms III–V](../axiomas/III-sin-tiempo.md) (no dimensional time, cycles, $c$ as a bound) and the open point of the [master equation (06)](06-ecuacion-maestra.md): deriving inertia. It prepares [10 · Correlations](10-correlaciones-cuanticas.md) and tests F1/F6 of [11](11-falsabilidad-F1-F6.md), because the lattice defines a privileged frame that must stay hidden.

## Development

### 1. A bridge between "no dimensional time" and relativistic data

[Axiom III](../axiomas/III-sin-tiempo.md) removes time as a geometric coordinate; [Axiom IV](../axiomas/IV-ciclos.md) replaces it with a discrete counter $\tau\in\mathbb{N}$ of global updates; [Axiom V](../axiomas/V-velocidad-c.md) fixes $c=l_P/\Delta\tau$ as the maximum displacement (one cell) per cycle. But clock experiments show dilation. This entry explains how the two coexist: the counter $\tau$ is single and global; what varies is the **rate of internal events** of each system per $\tau$.

### 2. Mechanical argument for motion (Proposition 2)

Sketch of the report (§12):

1. In each cycle $\Delta\tau$ a pattern can advance at most one cell: total budget $\leftrightarrow c$.
2. If the pattern (knot + orbitals) moves at velocity $v$ relative to the lattice, it devotes a fraction $v/c$ of that budget to **translating** from cell to cell.
3. The remainder is left for its **internal dynamics** (orbital oscillation). If the two "channels" combine in quadrature (Pythagorean balance):

$$
\text{internal}^2+\text{translation}^2=\text{budget}^2\ \Rightarrow\ \frac{\nu}{\nu_0}=\sqrt{1-\frac{v^2}{c^2}}
$$

![Rigid-lattice sketch](../../../web/img/illustrations/ax-2.en.svg)

*Didactic geometric support; not a measurement.*

4. Conclusion: there is no time to dilate; the oscillator completes fewer cycles per global pulse.

> **Honest reading:** step 3 is exactly the "light clock" geometry rewritten as a budget. The quadrature is **postulated**; it is not deduced from the lattice dynamics. This is why the defense entry asks to avoid **circularity** (using the Lorentz formula to justify the Lorentz formula).

### 3. A better-founded route (working proposal, not a result of the report)

The report itself gives a more solid hint in Appendix C.1: the continuum limit of Eq. 6 is the **sine-Gordon / nonlinear Klein–Gordon** equation,

$$
\partial_t^{2}\psi=c^{2}\nabla^{2}\psi-\omega_0^{2}\sin\psi,
$$

![Continuous wave with nonlinear term](../../../web/img/illustrations/eq-wave-sine.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

which is **covariant under Lorentz transformations with limiting velocity $c$**. It is known that the solitons of this equation (kinks, *breathers*) contract and their internal oscillations slow down exactly by the factor $\sqrt{1-v^2/c^2}$. If the lattice model approaches that equation in the regime $\lambda\gg l_P$, dilation would be a **consequence** of the emergent symmetry of the continuum, not a separate postulate. This turns the problem into a different one: showing that this symmetry emerges **without fine-tuning** for all the relevant dynamics (not only the 1D chain) and with lattice-scale corrections within experimental bounds (see F2).

**Congruence with the Lorentz + $\sigma$ program.** Prop. 2 is then read as an expected *symptom* of a covariant continuum, not as isolated Pythagorean magic. It fits the parity lemma (no linear LIV under centrosymmetry) and the P6 contract: residuals $\lesssim A_L(\ell_P/\lambda)^{2}$. The full chain — geometry → 3D dispersion → continuum → clocks → F1/SME — is in [effective Lorentz + $\sigma$](lorentz-efectivo-sigma.html). Explicit pending work: microderivation on the **3D** disphenoid network (not only 1D) plus length contraction and field transformation.

### 4. Gravitational: lower pressure ⇒ lower frequency

Under gravitational underpressure (Eq. 13) the effective rigidity falls and $\nu_{\mathrm{local}}=\nu_0\sqrt{P_{\mathrm{esp}}/P_0}$ (index of Eq. 16, [entry 08](08-gravedad-subpresion.md)). To first order $\nu_{\mathrm{local}}\approx\nu_0(1+\Phi/c^2)$, the usual gravitational shift. With both effects, the net phase offset of an orbiting clock combines the gravitational term (clock faster higher up) and the kinematic one (slower when moving).

### 5. What is missing for a complete derivation

| Element | Status |
|---------|--------|
| Dilation by velocity (factor $\sqrt{1-v^2/c^2}$) | Sketch; quadrature postulated |
| Length contraction of the patterns | **Not** developed in the report |
| Transformation of $\mathbf{E},\mathbf{B}$ (dipole fields) | Not developed |
| Velocity composition and relativity of simultaneity | Not addressed; the lattice has absolute simultaneity |
| Gravitational dilation | First-order formula; coincides with GR in the weak field |
| Mixture of both effects (orbits, GPS) | Depends on the spatial part of the metric (see [entry 08](08-gravedad-subpresion.md)) |

### 6. Working label

The whole entry is a **sketch / working hypothesis** until a microderivation on the disphenoid lattice exists. Until then it must not be presented as a proven "mechanical explanation of relativity".

## Formulas

**Cycle budget (lattice limit):**

$$
c=\frac{l_P}{\Delta\tau}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

**Dilation by motion (Proposition 2):**

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}
$$

![Motion dilation (data)](../../../web/img/illustrations/eq-nu-v.en.svg)

*Computed curve ν(v)/ν₀ = √(1−v²/c²).*

**Gravitational dilation:**

$$
\nu_{\mathrm{local}}=\nu_0\sqrt{\frac{P_{\mathrm{esp}}}{P_0}}\approx\nu_0\Big(1+\frac{\Phi}{c^{2}}\Big),\qquad \Phi=-\frac{G\mathcal{T}}{r}
$$

![Gravitational dilation (data)](../../../web/img/illustrations/eq-nu-local.en.svg)

*Curve ν_local/ν₀ = √(P_esp/P₀) and 1+Φ/c² approx.*

**Effective continuum equation (Appendix C.1):**

$$
\partial_t^{2}\psi=c^{2}\nabla^{2}\psi-\omega_0^{2}\sin\psi
$$

![Continuous wave with nonlinear term](../../../web/img/illustrations/eq-wave-sine.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

**Combined clock (sketch, both effects independent at first order):**

$$
\nu\approx\nu_0\Big(1+\frac{\Phi}{c^{2}}-\frac{v^{2}}{2c^{2}}\Big)
$$

![Combined clock (data)](../../../web/img/illustrations/eq-nu-combined.en.svg)

*First-order curves in Φ and v²/c².*

Glossary: $\nu_0$ rest frequency relative to the lattice; $v$ velocity of the pattern relative to the lattice; $\Delta\tau$ duration of one global cycle; $P_{\mathrm{esp}},P_0$ local and basal pressure.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **Special Relativity (SR)** | Time dilation is tested (muon lifetimes, Ives–Stilwell-type experiments, atomic clocks on aircraft and satellites). TUEP must **recover the same numbers**. In SR dilation is reciprocal and there is no preferred frame; in TUEP the slowing depends on $v$ relative to the lattice, so reciprocity must arise as an appearance. |
| **General Relativity (GR)** | Gravitational redshift is measured (Pound–Rebka, GPS, optical clocks). The first-order formula coincides; full quantitative agreement depends on the open point of [entry 08](08-gravedad-subpresion.md). |
| **Lorentz–Poincaré theory (ether with contraction)** | The closest historical precedent: privileged frame + mechanical dilation and contraction, empirically equivalent to SR with conventional simultaneity. TUEP sits in that family; it inherits its criticism (parsimony: the preferred frame turns out to be unobservable) and its advantages (explicit mechanism). |
| **Drag-able / stationary ether** | Experimentally ruled out as a medium that modifies $c$ with Earth's motion (Michelson–Morley and successors). TUEP postulates no drag: the lattice is rigid and fixed. |
| **Sine-Gordon** | The relativistic properties of its solitons are mathematically proven for that equation; whether they describe real atoms or clocks is part of the hypothesis. |


## Falsifiability and risks

**Related tests of the F1–F6 plan** (see [entry 11](11-falsabilidad-F1-F6.md)):

- **F1 (isotropy of $c$):** mechanical dilation is consistent with experiments only if the lattice is unobservable as a frame: any residual anisotropy in $c$ or in the dilation $\nu(v,\hat{v})$ is a falsifiable prediction. Note: the lattice of tetragonal disphenoids is not isotropic by itself; isotropy must be **emergent**.
- **F6 (one-way speed of $c$):** this is the critical threat to the model; the reciprocal dilation of SR versus the absolute slowing of TUEP must leave no observable difference.
- **Quantitative disagreement with SR/GR** (for example in muons or GPS) ⇒ the entry fails.

**Risks and open work:**

1. **Circularity:** justify the quadrature without already presupposing Lorentz (see the sine-Gordon route).
2. **Emergent symmetry without fine-tuning:** the lattice breaks Lorentz at order $(kl_P)^2$; it must be shown that no terms appear that violate invariance in a detectable way (Fermi-LAT/resonator bounds).
3. **Electromagnetic fields:** transformation of $\mathbf{E},\mathbf{B}$ and of Maxwell's equations in the dipolar sector.
4. **Length contraction and simultaneity:** without contraction, the null result of Michelson–Morley in a moving interferometer is not recovered, for example.
5. **Apparent reciprocity:** explain why each observer sees the other as slow if the slowing is absolute with respect to the lattice.
6. **Velocities quantized by cells/cycle:** discretization of $v$ and its effect on current bounds.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §12 (Proposition 2), §11.3 (Eq. 16), Appendix C.1; Axioms III–V (§3).
- Defense memo: [`studies/defense/apartados/09-dilatacion-mecanica/memoria.md`](../../../studies/defense/apartados/09-dilatacion-mecanica/memoria.md).
- Einstein, A. (1905). *Zur Elektrodynamik bewegter Körper.*
- Michelson, A. A. & Morley, E. W. (1887). *On the Relative Motion of the Earth and the Luminiferous Ether.*
- Barbour, J. et al. — Shape Dynamics (conceptual support for global simultaneity).
- Related entries: [Axiom III](../axiomas/III-sin-tiempo.md), [Axiom IV](../axiomas/IV-ciclos.md), [Axiom V](../axiomas/V-velocidad-c.md), [04 · Hertzian waves](04-ondas-hertzianas.md), [08 · Gravity](08-gravedad-subpresion.md).
