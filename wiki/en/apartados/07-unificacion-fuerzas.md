---
id: ap-07
title: "07 · Unification of forces"
status: complete
group: apartados
report: "§10"
defense: apartados/07-unificacion-fuerzas
demo: tension
---

# 07 · Unification of forces

> Status: formalized hypothesis (TUPS). It does not constitute empirical validation.

## The simple idea

Picture one stretched sheet. Four kinds of wrinkles appear on it: some long and soft, some short and very hard, some that come undone and re-form, some felt only in their surroundings. They look like different things, yet all are the sheet.

In TUPS something similar happens with the four known forces. They would not be four separate “substances” placed inside Space, but **four ways of distributing tension** over the same lattice of disphenoids. The mesh does not move; what changes is how tension (+) and distension (−) are shared among faces and edges.

It is a hypothesis of conceptual organization. It does not yet reproduce the Standard Model: neither its coupling constants, nor its gauge symmetries, nor its amplitudes.

## At a glance

- The four interactions would be **regimes of the same stress map** on the lattice, not separate ingredients.
- What distinguishes each force is the **pattern** (scalar, dipolar, quadrupolar, topological), its range and its polarization. The medium is the same.
- The mesh is **rigid**: everything happens as tension and distension on shared faces and edges.
- “Shear” here means **tension anisotropy** on a fixed geometry, not vertices that move.
- This is Proposition 1 of the report: a *conceptual reorganization* consistent with Axioms I–VI. It does **not** yet derive the Standard Model.
- The four regimes are **local** (defects or waves); the homogeneous vacuum must remain isotropic at large scales ([Lorentz + σ route](lorentz-efectivo-sigma.html)).
- Associated demo: `tension` (didactic visualization; not a complete physics engine).

## Where it sits on the path

It comes right after the [master equation (06)](06-ecuacion-maestra.md): there it was said that all physics is tension of a single substance—able to travel, stay trapped, or deform its surroundings. Here the question is **which tension pattern corresponds to each force**.

It prepares [08 · Gravity](08-gravedad-subpresion.md), which develops the fourth sector (the pressure around confined tension). It leaves two open tasks taken up in [11](11-falsabilidad-F1-F6.md) (F4, F5) and [12](12-limitaciones-contraste.md) (coupling constants, spin 1, chirality).

## Development

### 1. Starting point

[Axiom VI](../axiomas/VI-tensor-sigma.md) states that all fundamental interactions are regimes of a single stress field. This entry develops that claim operationally: where each force lives inside that map, and which lattice mechanism is associated with it.

Scalar pressure alone (spin 0) could not describe what is observed: the gravitational waves measured by LIGO/Virgo are **quadrupolar** (spin 2). That is why the report introduces a symmetric 3×3 tensor with a hydrostatic part and a shear part.

### 2. The stress map and its sectors

The report (§10.1) decomposes the field, for a fixed propagation direction, into three pieces:

- a **hydrostatic pressure** — isotropic compression or distension (spin 0);
- two **shear polarizations** at nearly constant volume (spin 2), the same ones interferometers detect;
- **dipolar modes** (spin 1), placed in the “antisymmetric / vector part of the face flux” and associated with electromagnetism.

> **Rigor note.** A *symmetric* tensor has no antisymmetric part. The spin-1 sector therefore needs an additional variable (face flux / vector field on the lattice) that the report mentions but does not yet formalize with an equation of its own. This is a formalization gap, not a result.

### 3. The four forces as regimes

| Force | Regime | Lattice mechanism | Range |
|-------|--------|-------------------|-------|
| Strong nuclear | Nonlinear topological interlocking | Closed knot with integer baryon number between adjacent cells; maximal phase rigidity | ∼10⁻¹⁵ m |
| Electromagnetism | Transverse dipolar mode (spin 1) | Polarized tension/distension trains propagating at \(c\) | Long; ∝ 1/r² |
| Weak nuclear | Topological reconfiguration / change of knot class | Partial unstable unknotting with emission of packets (qualitative analogue of \(W/Z\)) | Subnuclear |
| Gravity | Pressure gradient (underpressure) + spin-2 modes | Basal pressure deficit around the confined tension; quadrupolar waves | Universal |

**One-line reading each:**

- *Strong*: tension is trapped in a very rigid knot; the “most material” sector.
- *Electromagnetic*: tension travels as a transverse wave; the “light” sector.
- *Weak*: a knot changes type and sheds packets; the “transformation” sector.
- *Gravitational*: confined tension removes elastic capacity from its surroundings; the “pressure around it” sector.

### 4. Proposition 1 (operational unification)

> Under Axioms I–VI there are no four ontologically distinct interactions: there are four **sectors** of the same stress field on the disphenoid lattice, discriminated by range, polarization and topology.

“Sector” is organizing language here. The proposition is **consistent with the axioms by construction**; whether it describes nature depends on calculations that have not yet been done.

### 5. Isotropic vacuum versus local regimes

Unifying the forces in a single map does **not** require an anisotropic vacuum. The right split is:

| Sector | What it is | Relation to isotropy |
|--------|------------|----------------------|
| Vacuum / basal pressure | Balanced network, no mean dipole | Must be isotropic at low energy (F1) |
| Strong / weak | Knots and reconfigurations | **Local** defects |
| EM | Dipolar trains | Propagating excitations |
| Gravity | Pressure gradient + shear | Perturbations; not a property of basal vacuum |

A symmetric tensor on a centrosymmetric network admits a trace (pressure), shear, and—with face flux—a vector sector. That is a representation split, **not** yet the Standard Model gauge group. Program detail: [effective Lorentz + σ](lorentz-efectivo-sigma.html).

### 6. Why mesh rigidity matters here

The four mode types are distinguished **without moving a single vertex**:

| Mode | Tension pattern on faces and edges |
|------|-------------------------------------|
| Hydrostatic | All faces in the surroundings in over- or underpressure at once |
| Dipolar | Alternating tension (+) and distension (−) along the chain, polarized ⟂ to propagation |
| Quadrupolar | One axis in (+), the perpendicular axis in (−), reversing every half-cycle |
| Topological | Closed tension loop that cannot be undone locally (knot) |

This respects the project rule: disphenoids coupled face–face and edge–edge; dynamics solely through tension and distension.

## Formulas

**Spatial stress tensor (report Eq. 12):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

**Hydrostatic pressure:**

$$
P=\tfrac13\,\mathrm{Tr}\,\sigma
$$

![Pressure as trace of σ](../../../web/img/illustrations/eq-sigma-pressure.en.svg)

*Isotropic sector of the same tensor.*

**Schematic electromagnetic mode (Eq. 8):**

$$
\sigma^{(\mathrm{EM})}_{ij}(\mathbf{x},\tau)=e_i\,k_j\,\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\text{sym.},\qquad \mathbf{e}\perp\hat{\mathbf{k}}
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Polarization e perpendicular to propagation k; fixed lattice.*

**Per-cell phase update (Eq. 5), from which the topological (strong/weak) sector arises:**

$$
U_i(\tau+1)=U_i(\tau)\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big)
$$

![Local update of the internal phase](../../../web/img/illustrations/eq-cycle-U.en.svg)

*Neighbor face fluxes rotate U_i each cycle.*

**Baryon number as a topological invariant (Eq. 10):**

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb{R}^3}\epsilon_{ijk}\,\mathrm{Tr}\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]d^3x\in\mathbb{Z}
$$

![Topological knot (baryon number)](../../../web/img/illustrations/eq-knot-B.en.svg)

*Topological integer; mass = tension trapped in the knot.*

**Master equation (energy synthesis):**

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\Big(\frac{l_P}{\Delta\tau}\Big)^{2}
$$

![E = 𝒯 · (ℓ_P/Δτ)² on the lattice](../../../web/img/illustrations/eq-master-network.en.svg)

*Energy = Space tension × (ℓ_P/Δτ)².*

Minimal glossary: \(\sigma_{ij}\) stress map; \(P\) pressure; \(h_+,h_\times\) LIGO polarizations; \(U_i\in SU(2)\) internal twist of cell \(i\); \(\mathcal{T}\) confined topological tension.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **Standard Model** (gauge \(SU(3)\times SU(2)\times U(1)\)) | It is the accepted, high-precision description of the three non-gravitational forces. TUPS **does not derive** that gauge group, nor the three colors, nor the coupling constants, nor their energy “running”. Today it is a *qualitative reclassification*, not a competing theory with equivalent predictive power. |
| **Electroweak unification** | It already exists in the SM (Higgs, \(W^\pm,Z\)). TUPS replaces it with “knot reconfiguration” without computing \(W/Z\) masses, the Weinberg mixing angle or the **parity violation** of the weak sector (chirality). This is an explicit shortfall. |
| **QCD and confinement** | The strong sector here rests on **Skyrme**-type solitons, an *effective* model of nucleons at low energy, not the fundamental theory (chromodynamics). Asymptotic freedom and quark structure are not reproduced. |
| **GUTs / supersymmetry / strings** | Unification programs with their own predictions (some already excluded, e.g. proton decay in certain minimal models). TUPS does not replace them: it shares with them the status of an unvalidated program. |
| **Emergent photon and graviton** | That massless particles can emerge from a lattice has academic precedents (e.g. Levin–Wen string-net models for photons; analogue gravity). Those works are *condensed-matter models*, not endorsements of TUPS. |
| **Gravity as curvature** (GR) | The gravitational sector is developed in [entry 08](08-gravedad-subpresion.md); here only its place within the stress map is indicated. |

## Falsifiability and risks

**Tests of the F1–F6 plan that bear on this entry** (details in [entry 11](11-falsabilidad-F1-F6.md)):

- **F4 (LIGO/Virgo polarizations):** the report marks it as “compatible if the map includes shear”. That compatibility is **built in by design** (\(h_+,h_\times\) were added *because* spin-2 modes are observed); it is not an independent prediction. In addition, the pressure trace allows scalar waves (the “breathing” mode): TUPS must explain why its coupling is negligible, since multi-detector observations favor purely tensor polarizations.
- **F5 (gravitational entanglement):** depends on the gravitational sector and on mediation by spatial pressure.

**Risks and open work:**

1. **Coupling constants:** \(\alpha_{\mathrm{em}}\approx1/137\), \(\alpha_s\), \(G\) and their hierarchy are not derived (gravity is ∼10³⁶ times weaker than electromagnetism between protons; the report attributes this to “cancellations”, without a calculation).
2. **Spin 1 in a symmetric tensor:** a field equation for the vector sector is missing (Maxwell on the lattice: charges, sign, conservation, derived \(1/r^2\)). Pedagogical map and everyday reading: [full Maxwell and TUPS modes](electromagnetismo-maxwell-tuep.html), [everyday electromagnetism](electromagnetismo-cotidiano.html).
3. **Amplitudes:** no scattering amplitudes comparable to the Standard Model (see [entry 12](12-limitaciones-contraste.md)).
4. **Chirality and parity violation** of the weak sector: no mechanism.
5. **Discrete charges:** quantization and sign of electric charge have no construction.
6. **Failure criterion:** F4 and F5; and, transversally, the inability to reproduce the spectrum of interactions without fine-tuning.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`, historical name retained): §10, Eq. 12, Proposition 1; Appendices A and D. Context: §3 (Axiom VI), §6 (Eq. 5), §8 (Eq. 10).
- Defense memo: [`studies/defense/apartados/07-unificacion-fuerzas/memoria.md`](../../../studies/defense/apartados/07-unificacion-fuerzas/memoria.md).
- Skyrme, T. H. R. (1961). *A non-linear field theory of strong interactions.*
- Abbott, B. P. et al. (LIGO/Virgo). *Observation of Gravitational Waves* (2016+).
- Unruh (1981); Volovik, *Universe in a Helium Droplet* — analogue gravity (mathematical borrowing).
- Levin, M. & Wen, X.-G. (2005). *Colloquium: Photons and electrons as emergent phenomena* (Rev. Mod. Phys.) — precedent for emergent gauge fields on lattices.
- Related entries: [Axiom VI](../axiomas/VI-tensor-sigma.md), [05 · Matter](05-materia-atomos-espin.md), [06 · Master equation](06-ecuacion-maestra.md), [08 · Gravity](08-gravedad-subpresion.md).
