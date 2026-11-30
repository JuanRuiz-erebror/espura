---
id: ax-IV
title: "Axiom IV · Discrete Cycles"
status: complete
group: axiomas
report: "§3, §6"
demo: null
---

# Axiom IV · Discrete Cycles

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation. The update equations are a proposed model; their numerical stability and their measure of "total tension" remain to be fixed.

## The simple idea

If the universe advances frame by frame (Axiom III), we need a **rule** that turns one frame into the next. Imagine an enormous grid of light bulbs where, at each beat of a universal metronome, every bulb decides its new state by looking **only at its closest neighbours**. All decide at once. That beat of the metronome is a **cycle**.

Since each cell only learns what happens right beside it, a push at one point is passed on from neighbour to neighbour, just as a wave makes its way across a pond. That is how waves arise. The rule also allows "knots": patterns that stay trapped and do not come undone, and that will later be matter.

There is one accounting detail: the total tension is neither created nor destroyed from one cycle to the next, it is only redistributed, like money moving from one account to another. The mesh, remember, stays rigid: what is updated is the tension, not the geometry.

## At a glance

- All of Space updates **at once**, in steps or **cycles**.
- Each cell only looks at its **neighbours** (those that share a face with it).
- From this rule **waves** emerge that travel from cell to cell.
- The rule allows **stable knots**: candidates for matter.
- The total tension is **conserved**; the mesh stays **fixed**.

## Where it sits on the path

You already know that everything is Space (I), made of rigid cells (II) and ordered by a common counter (III). This axiom sets the **rules of the game**: what changes from one cycle to the next, always with local information. The next one (Axiom V) shows an immediate consequence: if information only jumps from cell to cell, there is a top speed, that of light. Overall thread: **Space → cells → tension only → light, matter and gravity**.

## Statement

Change is indexed by \(\tau\in\mathbb{N}\). The transition from Present \(\tau\) to \(\tau+1\) is a simultaneous update of the whole lattice, subject to global conservation of the total elastic tension (apart from bounded topological source terms).

**Formulation** (report v3, §3).

$$
\mathcal{C}(\tau)\longmapsto\mathcal{C}(\tau+1)\ \text{(simultánea)},\qquad \sum_i\mathcal{H}_i(\tau+1)=\sum_i\mathcal{H}_i(\tau)+S_{\mathrm{top}}.
$$

![Global Present vs Minkowski](../../../web/img/illustrations/eq-presente.en.svg)

*What is fundamental is the lattice snapshot 𝒞(τ), not a 3+1 metric.*

Here \(\mathcal{H}_i\) is the local elastic tension of cell \(i\) and \(S_{\mathrm{top}}\) the bounded topological source term. The second equality is the schematic form of the statement: the precise definition of \(\mathcal{H}\) is open work.

## Development

### First, in plain words

The rule of each cycle, in three steps:

1. **Look:** each cell reads what reaches it from its four face neighbours.
2. **Combine:** it adds up those contributions and applies a "restoring" effect that, when strong enough, allows stable knots to form.
3. **Update:** all cells write their new state at the same time.

The equations below are the precise version of these three steps. There is still open work with them (for example, numerical stability), and it is worth saying so now: this is a proposed model, not one fitted to data.

### The argument, step by step

Axiom III removes time as a dimension. But a universe without geometric time needs **some generator of change**. That generator is the counter \(\tau\): each global "tick" updates all cells at once. There is no arrow travelling along a dimension; there is a rule that transforms one state into the next.

The rule is **local**: each cell is updated using only information from its immediate neighbours (the 4 that share a face). The **simultaneity** belongs to the lattice (all cells are updated with the same \(\tau\)); the **locality** belongs to the information (nothing reaches farther than one cell per cycle; Axiom V).

### State variables

For each cell \(i\) in Present \(\tau\) (report §6.1):

- \(U_i(\tau)\in SU(2)\): internal orientation / torsion (phase).
- \(\Theta_i(\tau)\): associated scalar torsion angle.
- \(\mathcal{T}_{ij}(\tau)\): tension flux through the shared face \(\langle i,j\rangle\).
- \(\psi_i(\tau)\): scalar overpressure (+) / underpressure (−) (trace of \(\sigma\)).

### Update rule

The **master update equation** (Eq. 5 of the report) is

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big).
$$

![Local update of the internal phase](../../../web/img/illustrations/eq-cycle-U.en.svg)

*Neighbor face fluxes rotate U_i each cycle.*

The first term sums the flux received through the faces of the cell; the second is a nonlinear periodic potential that allows **soliton confinement** (knots, which then are matter: Axiom I, \(m\leftrightarrow\mathcal{T}_{\text{nudo}}\)). \(\alpha\) and \(\beta\) are the coupling and nonlinearity constants.

### Waves

Linearizing in \(\psi_i\) about the basal pressure \(P_0\) gives (Eq. 6) the system of coupled oscillators

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}=\frac{c^{2}}{l_P^{2}}\sum_{j\in\partial i}\bigl(\psi_j(\tau)-\psi_i(\tau)\bigr)-\omega_0^{2}\sin\psi_i(\tau).
$$

![Continuous wave with nonlinear term](../../../web/img/illustrations/eq-wave-sine.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

Since \(c=l_P/\Delta\tau\), the factor \(c^{2}/l_P^{2}=1/\Delta\tau^{2}\). Solving for the next step gives an explicit step:

$$
\psi_i(\tau+1)=2\psi_i(\tau)-\psi_i(\tau-1)+\sum_{j\in\partial i}\bigl(\psi_j(\tau)-\psi_i(\tau)\bigr)-\Delta\tau^{2}\omega_0^{2}\sin\psi_i(\tau).
$$

![Discrete update ψ(τ+1)](../../../web/img/illustrations/eq-wave-update.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

Remarks:

- The equation is second order in \(\tau\): the state \(\mathcal{C}(\tau)\) must include \(\psi_i(\tau-1)\) (or a conjugate variable) for the transition to be first order.
- The mesh does not move: the "wave" is the activation cascade of faces and edges.
- *Note from this wiki (to be verified):* with unit coupling coefficient and degree 4 per cell, an explicit scheme of this type may sit at or beyond the edge of the CFL-type stability limit. For that reason the exact normalization (disphenoid geometry versus \(c=l_P/\Delta\tau\)) and the numerical stability are listed as open risks.

### Conservation

Without topological sources the total tension is maintained from cycle to cycle. With sources, the variation is bounded by \(S_{\mathrm{top}}\). In code, a conservation violation without topology is interpreted as a **bug**, not as physics.

### Fit within the system

| Rests on | Serves for |
|-------------|------------|
| Axioms I–III | Speed \(c\) (V), tension dynamics (§6), Hertzian waves (§7), master equation \(E=\mathcal{T}c^2\) |
| Face adjacency (II) | Bounded propagation |

## Formulas

Update of the internal phase (Eq. 5):

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big).
$$

![Local update of the internal phase](../../../web/img/illustrations/eq-cycle-U.en.svg)

*Neighbor face fluxes rotate U_i each cycle.*

Discrete wave equation (Eq. 6) and linear dispersion relation (Eq. 7):

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|.
$$

![Lattice dispersion (data)](../../../web/img/illustrations/eq-dispersion.en.svg)

*Computed ω(k) vs ck.*

Long-wave limit (\(k\,l_P\ll1\)): \(\omega\approx ck\), with no dispersion. For \(\lambda\to2l_P\): Bragg cutoff and group velocity \(\to0\).

Cycle scale (reference value derived from \(c=l_P/\Delta\tau\), with \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\)):

$$
\Delta\tau=\frac{l_P}{c}\approx5{,}39\times10^{-44}\,\mathrm{s}.
$$

![Rigid-lattice sketch](../../../web/img/illustrations/ax-2.en.svg)

*Didactic geometric support; not a measurement.*

(The numerical value of \(\Delta\tau\) is a consequence of adopting the measured \(c\) and the Planck \(l_P\); the cycle is not a directly measurable physical time.)

## Figure

![Ciclos τ: actualización simultánea de toda la red](../../../web/img/illustrations/ax-4.svg)

*Didactic sketch of the cycle-by-cycle update. It is neither a measurement nor a simulation.*


## Contrast with accepted physics

| Line | Honest relationship |
|-------|------------------|
| Cellular automata / superdeterminism ('t Hooft) | Deterministic affinity: universe as a discrete local rule. Sharing structure does not imply sharing validity. |
| Continuous field theory (QFT, GR) | Contrast: the consensus uses continuous equations; here the **long-wave limit** of the lattice is sought to reproduce them. |
| Spin networks, CDT | Related discretizations; in TUEP time is not a dimension of the lattice. |
| Skyrme / baryonic solitons | Tool: the potential \(\sin\Theta\) admits kinks and skyrmions. |
| Sine-Gordon | Reference model for the nonlinear term. |

## Falsifiability and risks

- **Criterion involved:** F2 (dispersion of GRB gamma rays, Fermi-LAT): the lattice predicts \(\omega(k)\approx ck\) at low energy with corrections of order \((k\,l_P)^2\); if the observed phenomenology is more restrictive than what the lattice allows, the choice of lattice/rule falls.
- **Relation to F1/F3:** any fixed discrete lattice may leave traces (anisotropy, pixelation) that must be compatible with current bounds.
- **Open work:**
  - Numerical stability of the update and fixing of \(\alpha\), \(\beta\), \(\omega_0\) and \(\Delta\tau\).
  - Define properly the measure of "total tension" \(\mathcal{H}\).
  - Show that the continuum limit is the expected one (Appendix C.1 of the report).
- **Bug criterion:** a conservation violation without topology is an implementation error.

## References

- Espura / TUEP scientific report v3, §3 (Axiom IV), §6 (Eq. 5–7), §8.1 (solitons), Appendix C.1 (continuum limit), §14.
- Technical memorandum: `studies/defense/axiomas/IV-ciclos/memoria.md`.
- 't Hooft (superdeterminism, cellular automata); Skyrme; see Appendix E of the report.
