---
id: ax-VI
title: "Axiom VI · Tensor σᵢⱼ"
status: complete
group: axiomas
report: "§3, §10"
demo: tension
---

# Axiom VI · Tensor σᵢⱼ

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation. The unification is **operational** (by sectors of the same field), not a derivation of the gauge groups or of the coupling constants.

## The simple idea

If everything is tension on a fixed mesh, why do such different things as light, gravity or nuclear forces exist? Because of the **shapes** that tension can take. Think of a stretched cloth. You can pull it in all directions at once (pressure); send a vibration across it (a passing wave); stretch it one way and relax it the perpendicular way, alternating (a "squeeze and release" ripple); or tie a knot in it that does not come undone.

TUEP proposes that each shape corresponds to one of the forces we know: a transverse vibration would be light; the alternating squeeze and release, gravitational waves; the knot, matter and the nuclear force; the pressure spread around a mass, gravity. **A single "material", several ways of tensioning it.**

To describe how a point is tensioned in each direction, a small table of numbers called the **tensor \(\sigma_{ij}\)** is used. You do not need to know how to handle it to follow the idea. And, as always, the mesh does not move: "stretching" here means more tension along one axis and less along another.

This unification is **operational**: it reinterprets how the forces are distributed, but it does not yet derive their strengths or the particles of the Standard Model.

## At a glance

- The four forces would be **four ways of being tensioned** of one and the same field of Space.
- Pressure, transverse vibration, "squeeze and release", and knots: each pattern corresponds to a known phenomenon.
- There are no forces made of different materials: shape, range and topology change.
- The mesh stays **rigid**: "stretching" is a distribution of tension, not a movement of vertices.
- The constants and the specific particles remain to be derived; the idea is a reinterpretation, not a theory of everything.

## Where it sits on the path

With Axiom I you have a single Space, with II a mesh of rigid cells, with III–IV a counter and a local rule, and with V a top speed. This last axiom **gathers everything** into one field of stresses and reads it in four ways. It closes the thread: **Space → cells → tension only → light, matter and gravity**. What comes afterwards is applying this framework to the topics of the report (atom, gravity, black holes, entanglement…) and subjecting it to the falsifiability criteria.

## Statement

All fundamental interactions are regimes of the same stress field \(\sigma_{ij}\): hydrostatic pressure, transverse dipoles, quadrupolar shear and topological interlocking. There are no forces of a different substance.

**Formulation** (report v3, §3 and Proposition 1, §10). Under Axioms I–VI there are no four ontologically distinct interactions: there are **four spectral sectors** of the same field \(\sigma_{ij}\) on the disphenoid lattice, discriminated by range, polarization and topology.

## Development

### First, in plain words

A table of equivalences, with no formulas:

| If the tension… | …then it is |
|-----------------|-------------|
| spreads equally in all directions | pressure |
| forms a travelling transverse vibration | light (electromagnetism) |
| alternates between squeezing one axis and relaxing the other | gravitational waves |
| stays tied in a closed knot | matter and the nuclear force |
| lowers the pressure around a mass | gravity |

The detailed table and the equations come further down. These correspondences are a reading proposed by TUEP, not verified results.

### The argument, step by step

If Space is all that exists (Axiom I) and it is structured as a rigid mesh (Axiom II), only its **tension state** can change. That state, at each point, is described by a symmetric stress tensor \(\sigma_{ij}\). Everything we call a "force" would be a different regime of that same tensor:

- **Pressure (trace, spin 0):** isotropic compression or distension.
- **Dipoles (spin 1):** transverse patterns travelling at \(c\): light and electromagnetism.
- **Shear (spin 2):** \(h_+\), \(h_\times\): gravitational waves.
- **Topological interlocking:** nonlinear knots: matter and the nuclear force.

### The tensor

Scalar pressure is not enough: LIGO observes quadrupolar polarizations. One introduces (Eq. 12 of the report, example for propagation along \(z\))

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix},\qquad P=\tfrac13\,\mathrm{Tr}\,\sigma .
$$

![Pressure as trace of σ](../../../web/img/illustrations/eq-sigma-pressure.en.svg)

*Pressure, shear and dipole modes in one field.*

- \(P\): hydrostatic pressure.
- \(h_+,h_\times\): spin-2 polarizations, shear at nearly constant volume.
- Dipolar modes (spin 1): live in the antisymmetric / vector part of the flux through faces (electromagnetism).

**Essential geometric clarification.** "Shear" does not mean that the vertices move: it is a field with high tension along one axis and distension along the perpendicular one, with the fixed geometry of the disphenoid. It is a field on a rigid mesh, not a classical deformable solid. For this reason the hypothesis is compatible with the project rule \(\dot{\mathbf{x}}_v=0\).

### Unification table (report §10.2)

| Force | Regime of \(\sigma_{ij}\) | Mechanism in the lattice | Range |
|--------|----------------------------|---------------------|---------|
| Strong nuclear | Nonlinear topological interlocking (saturated \(\beta\sin\Theta\)) | Closed knot \(B\ge1\) between adjacent cells; maximum phase rigidity | \(\sim10^{-15}\,\mathrm{m}\) |
| Electromagnetism | Transverse dipolar mode (spin 1) | Polarized tension/distension trains at \(c\) | Long; \(1/r^{2}\) |
| Weak nuclear | Topological reconfiguration / change of knot class | Unstable partial unknotting with emission of packets (analogue of \(W/Z\)) | Subnuclear |
| Gravity | \(\nabla P\) (underpressure) + \((h_+,h_\times)\) (spin 2) | Basal pressure deficit around \(\mathcal{T}\); quadrupolar waves | Universal |

### Master equation: a single energetic reading

Once everything is tension on the lattice:

- if \(\mathcal{T}\) **propagates** from cell to cell: radiation;
- if it **stays trapped** in a closed cycle: matter;
- if it **deforms the neighbouring basal pressure**: gravity.

And in all cases

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\left(\frac{l_P}{\Delta\tau}\right)^{2}.
$$

![E = 𝒯 · (ℓ_P/Δτ)² on the lattice](../../../web/img/illustrations/eq-master-network.en.svg)

*Energy = Space tension × (ℓ_P/Δτ)².*

### Gravity as a sector of \(\sigma_{ij}\)

The underpressure around a tension soliton \(\mathcal{T}\) (report §11):

$$
P_{\mathrm{esp}}(\mathbf{x})=P_0\left(1-\frac{2G\mathcal{T}}{r\,c^{2}}\right),\qquad \mathbf{g}=-\frac{1}{\rho_0}\nabla P_{\mathrm{esp}}(\mathbf{x}).
$$

![Gradient → g (data)](../../../web/img/illustrations/eq-g-grad.en.svg)

*|g| ∝ |∇P_esp| from the 1−r_s/r profile.*

Between two solitons the Newtonian form is reproduced (Eq. 15): \(F_G=G\,\mathcal{T}_1\mathcal{T}_2/r^{2}\). The weakness of gravity relative to electromagnetism is explained as an average pressure residue after cancellation of dipolar charges. In the weak field the spatial refractive index \(n(P)=\sqrt{P_0/P_{\mathrm{esp}}}\) leads to an emergent isotropic Schwarzschild-type metric (Eq. 16–17). **These expressions are TUEP outlines**, not verified results.

Gravitational waves (spin 2) are read without moving vertices: in one half-cycle faces and edges along the \(x\) axis are in overpressure and those along the \(y\) axis in underpressure; in the next half-cycle this is reversed (§11.5).

### What remains underived

The unification is **qualitative-operational**:

- The gauge groups of the Standard Model (\(SU(3)\times SU(2)\times U(1)\)) are **not derived** from \(\sigma_{ij}\).
- The **coupling constants** and the **mass spectrum** are not yet obtained from \(\alpha,\beta,l_P\).
- Scattering amplitudes with precision comparable to the Standard Model: pending.

### Fit within the system

| Rests on | Serves for |
|-------------|------------|
| Axioms I–V | Unification sections (§10), gravity (§11), falsifiability (§14) |
| Master equation | Unified energetic reading |

## Formulas

Stress tensor (Eq. 12):

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}.
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

Baryon number (topological soliton, Eq. 10), "matter / nuclear" sector:

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb{R}^{3}}\epsilon_{ijk}\,\mathrm{Tr}\!\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]\,d^{3}x\in\mathbb{Z}.
$$

![Topological knot (baryon number)](../../../web/img/illustrations/eq-knot-B.en.svg)

*Topological integer; mass = tension trapped in the knot.*

Electromagnetic mode (outline, Eq. 8): \(\sigma_{ij}^{(\mathrm{EM})}=e_i k_j\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\mathrm{sim.}\), with \(\mathbf{e}\perp\hat{\mathbf{k}}\).

Gravity (Eq. 13–16):

$$
P_{\mathrm{esp}}=P_0\Bigl(1-\frac{2G\mathcal{T}}{rc^{2}}\Bigr),\qquad \mathbf{g}=-\frac{\nabla P_{\mathrm{esp}}}{\rho_0},\qquad n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}}}.
$$

![Gradient → g (data)](../../../web/img/illustrations/eq-g-grad.en.svg)

*|g| ∝ |∇P_esp| from the 1−r_s/r profile.*

Master equation: \(E=\mathcal{T}c^{2}\).

## Figure

![Tensor σᵢⱼ: presión, dipolos, cizalladura y nudos como regímenes de un mismo campo](../../../web/img/illustrations/ax-6.svg)

*Didactic sketch. The `tension` demo in the simulation console shows a tension field on a rigid mesh; it illustrates the idea, it does not validate it.*


## Contrast with accepted physics

| Line | Honest relationship |
|-------|------------------|
| Standard Model | Experimental consensus of very high precision. The gauge groups and constants are **not** derived in TUEP. |
| General Relativity | Gravity as curvature of \(g_{\mu\nu}\); TUEP proposes underpressure + spin 2 on a rigid lattice, with an effective metric only in the weak field. |
| LIGO / Virgo | They observe quadrupolar polarizations; TUEP admits them if \(\sigma_{ij}\) includes shear (F4); this is not a prediction of its own. |
| Emergent / analogue gravity (Unruh, Volovik, Verlinde) | Conceptual affinity: effective geometry from a medium. |
| Skyrme / solitons | Tool for the nuclear sector (baryon number \(B\)). |
| Grand unified theories | Contrast: they seek to unify couplings at high energy; TUEP reinterprets ontologically without deriving the couplings. |

## Falsifiability and risks

- **Criteria involved:** F4 (polarizations in LIGO/Virgo: dominance of spin-2 \(h_+,h_\times\); compatible if \(\sigma_{ij}\) includes shear) and F5 (gravitational entanglement / BMV: a prediction on entanglement entropy mediated by \(P_{\mathrm{esp}}\); still under experimental construction).
- **Criterion of failure:** if fields of a substance distinct from Space were demonstrated, or if gravitational phenomenology required ingredients that \(\sigma_{ij}\) cannot include, the axiom falls.
- **Open work:**
  - Derive coupling constants and the particle spectrum (masses, CKM/PMNS mixings) from \(\alpha,\beta,l_P\).
  - Preserve effective Lorentz without fine-tuning and recover Standard Model amplitudes.
  - Reproduce quantum nonlocality and contextuality (report §13: speculative lines, unresolved).
- **Risk of misreading:** "unification" here is an **operational reinterpretation** with quantitative predictions still pending; it is not a validated theory of everything. The committee should demand differential predictions before any endorsement.

## References

- Espura / TUEP scientific report v3, §3 (Axiom VI), §10 (Eq. 12; unification table; Proposition 1), §8.1 (Eq. 10), §9, §11 (Eq. 13–17), §14–16.
- Technical memorandum: `studies/defense/axiomas/VI-tensor-sigma/memoria.md`.
- LIGO / Virgo (polarizations); Skyrme; Unruh, Volovik, Verlinde; see Appendix E of the report.
