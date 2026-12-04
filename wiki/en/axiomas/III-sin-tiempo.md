---
id: ax-III
title: "Axiom III · No Dimensional Time"
status: complete
group: axiomas
report: "§3, §12"
demo: null
---

# Axiom III · No Dimensional Time

> Status: formalized hypothesis (PureSpace / TUPS). Does not constitute empirical validation. Recovery of the relativistic formulas is, today, a **working outline**, not a closed derivation.

## The simple idea

We usually picture time as a river, or as a fourth dimension like the three of space. TUPS proposes another reading: the universe advances **frame by frame**. In each frame, all of Space has a definite state at once. What we call “time” would be counting those frames, not travelling along a dimension.

A clock does not measure any river: it counts oscillations. If we move fast and the clock ticks less, TUPS seeks a mechanical account: part of the update budget is spent shifting the pattern through the lattice, leaving less for the internal ticks. Relativity’s data (muons, GPS…) are not disputed: the aim is to reproduce them with a different interpretation.

That there is no time as a dimension **does not mean there is no change**. There is change, ordered by a common counter. This is the most delicate part against relativity, and today it is a working outline, not a closed derivation.

## At a glance

- Time **is not a dimension** that mixes with space.
- There is a **Global Present**: the complete state of Space at this instant.
- Change is counted with a whole number of steps (in the formulas, τ).
- Slower clocks are read as a **mechanical** effect (fewer internal cycles per step), not as the geometry of time.
- It is the axiom most exposed to comparison with relativity.

## Where it sits on the path

After single Space (I) and the rigid mesh (II), this axiom adds a **shared counter of change**, with no geometric time. Axiom IV will give the rule that passes from one frame to the next.

## Statement

The parameter \(t\) of relativity is not a real geometric coordinate that can be mixed with the spatial coordinates. Only the simultaneous Global Present exists: the configuration of tensions of all the cells.

**Formulation** (report, §3).

$$
ds^{2}=-c^{2}dt^{2}+d\mathbf{x}^{2}\quad\text{(not fundamental in TUPS)},\qquad \text{there exists } \mathcal{C}(\tau),\ \tau\in\mathbb{N}.
$$

![Global Present vs Minkowski](../../../web/img/illustrations/eq-presente.en.svg)

*What is fundamental is the lattice snapshot 𝒞(τ), not a 3+1 metric.*

## Development

If Space is the only substance (Axiom I), adding a temporal dimension that mixes with the spatial ones dilutes that substance into a four-dimensional “spacetime”. To keep the ontology clean, TUPS forbids that mixing as a fundamental entity.

In its place it postulates a **Global Present**: at each step \(\tau\), the whole lattice has a definite, shared state, \(\mathcal{C}(\tau)\). There are no physical “past” or “future” existing as regions of the universe; only the current state exists, together with the rule that updates it (Axiom IV). Change is **counted**, not “travelled through”.

Working vocabulary:

- **Global Present:** the complete configuration of all cells at one and the same step.
- **Counter τ:** the order number of that configuration (1, 2, 3…). It only indexes.
- **Clock time \(t\):** an approximate continuous measure of that count; it is not a dimension.
- **Slow clock:** one that, through motion or gravity, completes fewer internal cycles between two global steps.

### What is forbidden and what is kept

- **Ontological prohibition.** The Minkowski metric is rejected as “what there is”. Using it as an effective tool is not forbidden, if it turns out to be recoverable.
- **Operational conservation.** Clocks, measurements and relativistic experimental results are facts to be reproduced. TUPS does not dispute the data (muon dilation, GPS, etc.); it disputes their ontological interpretation.
- **Effective parameter.** \(t\) remains as an approximate continuous measure of the count \(\tau\,\Delta\tau\); in the emergent metric of the report (Eq. 17) \(t\) is “only an effective continuous counting parameter”, not a dimension.

### Dilation without a temporal dimension (outline in report §12)

If the Present is global, why does a moving clock read less? The report proposes (Proposition 2) that an atom — a knot plus orbitals — advancing with velocity \(v\) relative to the lattice **spends part of its update budget** per cycle on translating its pattern from cell to cell; less is left for its internal oscillation. By a Pythagorean balance of lattice steps:

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}.
$$

![Motion dilation (data)](../../../web/img/illustrations/eq-nu-v.en.svg)

*Computed curve ν(v)/ν₀ = √(1−v²/c²).*

Time does not dilate: the oscillator completes fewer internal cycles per global pulse \(\tau\). Analogously, under gravitational underpressure the effective stiffness drops and the local frequency decreases:

$$
\nu_{\mathrm{local}}=\nu_0\sqrt{\frac{P_{\mathrm{esp}}}{P_0}}.
$$

![Gravitational dilation (data)](../../../web/img/illustrations/eq-nu-local.en.svg)

*Curve ν_local/ν₀ = √(P_esp/P₀) and 1+Φ/c² approx.*

**Honesty label:** this reproduces the relativistic *numerical formulas* as a working hypothesis; it does not demonstrate that the lattice implies effective Lorentz invariance, nor does it remove all difficulties (operational synchronization, transformations between observers). Those questions remain open.

### Synchronization: lattice Present versus operational synchronization

There is a delicate distinction. Relativity defines simultaneity operationally (light signals, Einstein’s convention). TUPS postulates a simultaneity **of the lattice** (the same \(\tau\) for all cells), potentially inaccessible to an internal observer. If that simultaneity were observable, it would amount to a **rest frame of the lattice** (threat F6). If it is not, one must show *why* it remains hidden without fine-tuning.

### Fit within the system

| Rests on | Serves for |
|----------|------------|
| Axioms I–II | Cycles (IV), \(c\) (V), mechanical dilation (§12), correlations (§13) |
| Shape Dynamics (inspiration) | Conceptual support for a possible global simultaneity |

## Formulas

The Minkowski metric is **not** fundamental; what exists is the global lattice snapshot \(\mathcal{C}(\tau)\):

$$
ds^{2}=-c^{2}dt^{2}+d\mathbf{x}^{2}\ \ (\text{not fundamental}),\qquad
\mathcal{C}(\tau)=\{\,U_i(\tau),\ \mathcal{T}_{ij}(\tau),\ \psi_i(\tau)\,\}_{i}.
$$

![ds² not fundamental](../../../web/img/illustrations/eq-minkowski-reject.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

Effective parameter (“time” in seconds is only a frame count):

$$
t_{\mathrm{ef}}\approx\tau\,\Delta\tau.
$$

![Frames τ and duration Δτ](../../../web/img/illustrations/eq-tau-frames.en.svg)

*Each cycle updates the whole lattice at once; \(t_{\mathrm{ef}}\) only labels the frame count.*

Dilation by motion (Proposition 2, outline): part of the cycle budget is spent hopping cells:

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}.
$$

![Motion dilation (data)](../../../web/img/illustrations/eq-nu-v.en.svg)

*Computed curve ν(v)/ν₀ = √(1−v²/c²).*

Dilation by underpressure (and effective weak metric, Eq. 17, outline only):

$$
\nu_{\mathrm{local}}=\nu_0\sqrt{\frac{P_{\mathrm{esp}}}{P_0}},\qquad
ds^{2}=-\Bigl(1+\tfrac{2\Phi}{c^{2}}\Bigr)c^{2}dt^{2}+\Bigl(1-\tfrac{2\Phi}{c^{2}}\Bigr)d\mathbf{x}^{2},\quad
\Phi=-\frac{G\mathcal{T}}{r}.
$$

![Gravitational dilation (data)](../../../web/img/illustrations/eq-nu-local.en.svg)

*Curve ν_local/ν₀ = √(P_esp/P₀) and 1+Φ/c² approx.*


## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| Special and General Relativity | Operational consensus tested with high precision; its predictions (dilation, gravitational redshift, lensing) must be **reproduced**. TUPS reinterprets them; it does not deny them. |
| Minkowski spacetime | Here it is not fundamental; it could be an effective descriptor if it were derived. |
| Shape Dynamics, emergent time | Affinity: a possible global simultaneity without contradicting local observations. |
| Philosophical presentism | Ontological affinity; not a physical argument. |
| QFT and quantum foundations | A global Present is linked to the reading of correlations (report §13); still speculative. |

## Falsifiability and risks

- **Criteria involved:** mainly F1 and F6. F6 (one-way speed of \(c\)): if a rest frame were detected, the lattice Present would have an observable signature; if not, the theory must explain its concealment without fine-tuning.
- **Practical failure:** failure of the dilations (motion and gravity) ⇒ practical failure of the axiom.
- **Open work:**
  - Derive effective Lorentz **without** smuggling in a geometric \(t\).
  - Clarify operational synchronization versus the lattice Present.
  - Reproduce general relativity beyond the weak field.
- **Risk of misreading:** “no time” does not mean “no change”: it means change indexed by a discrete counter, with no geometric temporal dimension.

## References

- PureSpace / TUPS Scientific General Report, §3 (Axiom III), §11.3 (Eq. 16–17), §12 (mechanical dilation; Proposition 2), §13, §14.
- Technical memorandum: `studies/defense/axiomas/III-sin-tiempo/memoria.md`.
- Shape Dynamics (Barbour et al.); Einstein (1905); see Appendix E of the report.
