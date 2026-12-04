---
id: ap-03
title: "03 · Tension / distension dynamics"
status: complete
group: apartados
report: "§6"
defense: apartados/03-dinamica-tension
demo: tension
---

# 03 · Tension / distension dynamics

> Status: formalized hypothesis (PureSpace / TUPS). Does not constitute empirical validation.

## The simple idea

So far there was a fixed board and a scale. What is missing is what makes it alive: **something has to happen**. In PureSpace / TUPS, “motion” does not move pieces around: it is like a screen of pixels where each cell changes its tension level every frame. At each cycle, all cells look at their four face neighbors and update at once, with the same rule.

A **wave** does not travel through a vacuum: it is the **relay** of a pattern of tension and distension from cell to cell — the stadium wave: nobody runs along the stands, yet the wave goes all the way around. The lattice does not deform; the vertices do not move.

Two things come out of that rule. First: a natural **speed limit**, because a disturbance can advance only one cell per cycle. Second: a nonlinear “spring” that allows **stable knots** of tension — the seed of matter (section 05). This is a **proposed model**: the parameters are not calibrated and one derivation still needs closing.

## At a glance

- Time here is a shared **cycle counter**: all cells advance together. It is not a physical dimension.
- The vertices **do not move**. Only each cell’s state changes: how tense or relaxed it is, and how it pushes its neighbors.
- A wave is that pattern **passed from neighbor to neighbor**, not an object crossing empty space and not a mesh that undulates.
- Each cell talks to **four neighbors** (the face ones). The rule admits knots that do not come undone: the basis of matter in section 05.
- Because only one cell is jumped per cycle, there is a **maximum speed** (the speed of light in this framework). At lengths much larger than a cell, the behavior looks like an ordinary continuous wave.
- The wave is the relay of tension — again the stadium wave. Detail in §7a.
- There is a **mechanical simulation** showing how a pressure cluster becomes a wave train on the rigid lattice; rest is uniform baseline pressure, not “vacuum”.
- Status: proposed model. Parameters still need calibrating, and the derivation between the report’s equations is not fully closed.

## Where it sits on the path

Here the “board” ends and the “game” begins. **01** gave the rigid lattice and **02** its scale; this section adds the **evolution rule**, with Axioms [IV](../axiomas/IV-ciclos.md) (cycles), [V](../axiomas/V-velocidad-c.md) (maximum jump) and [VI](../axiomas/VI-tensor-sigma.md) (a single stress field). The pressure-and-waves demo is in [Effective Lorentz + σ](lorentz-efectivo-sigma.html).

Right after: **04** takes the transverse mode (light) and **05** the stable knots (matter). Both are the same rule, in different regimes.


## Development

### 1. What the axioms do here

This section “sets in motion” the lattice of section 01 using three axioms: **IV** (discrete sequential evolution, global conservation of tension), **V** (at most one cell jump per cycle; $c\equiv\ell_P/\Delta\tau$) and **VI** (all interactions are regimes of a single stress field $\sigma_{ij}$). Only the **scalar** (pressure) and **phase** sectors are worked here; the full tensor is treated in section 07.

### 2. State variables (per cell $i$ at present $\tau$)

| Variable | Meaning | Role |
|---|---|---|
| $U_i(\tau)\in SU(2)$ | Internal orientation / torsion (phase) | Supports matter (knots, spin ½) |
| $\Theta_i(\tau)$ | Associated scalar angle ($\arg$ of an invariant of $U_i$) | Enters the nonlinear potential |
| $\mathcal{T}_{ij}(\tau)$ | Tension flux through the shared face $\langle i,j\rangle$ | Couples neighboring cells |
| $\psi_i(\tau)$ | Overpressure (+) / underpressure (−), trace of $\sigma$ | Pressure waves; basis of gravity |

All of them are **fields on the fixed lattice**: they are not vertex positions.

### 3. Update rule (Eq. 5)

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big)
$$

![Local update of the internal phase](../../../web/img/illustrations/eq-cycle-U.en.svg)

*Neighbor face fluxes rotate U_i each cycle.*

- The sum $\sum_{j\in\partial i}$ runs over the 4 face-neighbor cells: it is the **local coupling**.
- $\beta\sin\Theta_i$ is a **nonlinear periodic potential** (sine-Gordon type): it allows stable localized configurations (kinks, skyrmions) that model the confinement of tension.
- The update is **simultaneous** across the whole lattice (Global Present), with global conservation of the total elastic tension, apart from bounded topological source terms.

**Notation note (to be made precise).** Since $U_i\in SU(2)$, the exponent of Eq. 5 must be read as an element of the algebra $\mathfrak{su}(2)$ (e.g. the scalar multiplied by a suitable generator); as written, the argument is a scalar and would give only a $U(1)$ phase. The explicit formulation in $\mathfrak{su}(2)$ is pending work and does not affect the qualitative argument.

### 4. Discrete pressure wave (Eq. 6)

Linearizing in the deviation $\psi_i$ from the baseline pressure $P_0$ gives a system of coupled oscillators:

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}
=\frac{c^{2}}{\ell_P^{2}}\sum_{j\in\partial i}\big(\psi_j(\tau)-\psi_i(\tau)\big)-\omega_0^{2}\sin\psi_i(\tau)
$$

![Continuous wave with nonlinear term](../../../web/img/illustrations/eq-wave-sine.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

The first term on the right-hand side is a **discrete Laplacian** over the lattice of cells; the second is a local nonlinear term (sine-Gordon type), with $\omega_0$ an “anchoring” frequency. For the electromagnetic mode and free light, the analysis of section 04 uses $\omega_0\to0$ (no frequency gap).

**What is and is not proven.** The report presents Eq. 6 as the result of linearizing the dynamics, but it **does not show the derivation** leading from Eq. 5 ($SU(2)$ phase) to Eq. 6 (scalar pressure). Here it is treated as a **model equation**, with the derivation pending. This is an honest point to declare before a committee.

### 5. Dispersion and Bragg cutoff (Eq. 7)

For a chain of faces (effective 1D lattice) in the linear regime ($\sin\psi\approx\psi$, $\omega_0\to0$) and with time treated as continuous:

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\!\left(\frac{k\ell_P}{2}\right)\right|
$$

![Lattice dispersion (data)](../../../web/img/illustrations/eq-dispersion.en.svg)

*Computed ω(k) vs ck.*

| Regime | Result | Reading |
|---|---|---|
| $\lambda\gg\ell_P$ ($k\ell_P\ll1$) | $\omega\approx ck$ | Continuum limit without dispersion: optics and radio |
| $\lambda\to2\ell_P$ | $\omega\to2c/\ell_P$, group velocity $\to0$ | **Bragg cutoff** of the lattice; there are no shorter modes |

The phase velocity for $\lambda\gg\ell_P$ is $c$; the **maximum propagation speed** of information is $c$ (Axiom V). The first-order correction is $\omega\approx ck\left[1-\tfrac{(k\ell_P)^2}{24}+\dots\right]$: **quadratic** in $k\ell_P$, which makes it extraordinarily small for any experimental wavelength (e.g. $k\ell_P\sim10^{-28}$ for visible light).

### 6. Three rigor remarks (own analysis, open to review)

1. **Discrete vs. continuous in $\tau$.** Eq. 7 assumes $\Delta\tau\to0$ (continuous time) with a fixed spatial step $\ell_P$. If time is kept **discrete** with $c\Delta\tau=\ell_P$ on a 1D chain, the scheme of Eq. 6 is exactly the centered-difference scheme of the wave equation with Courant number equal to 1, which turns out to be **exact** ($\omega=ck$ for every $k$, with no dispersion). That is, the dispersion of Eq. 7 depends on how $\tau$ is treated; the correct physical form (and hence the prediction for F2) **is not fixed** and must be decided.
2. **Isotropy.** In a 3D lattice with four neighbors per cell, the continuum limit has the form $\omega^2\approx\tfrac{c^2}{\ell_P^2}\sum_\delta(\mathbf k\cdot\boldsymbol\delta)^2$. The global cubic symmetry of the honeycomb guarantees that the rank-2 tensor is isotropic (≈ equal $c$ in all directions at order $k^2$), but **not at order $k^4$**, where cubic anisotropies suppressed by $(k\ell_P)^2$ appear. This is a relevant risk for F1 and F2 (see below). It has not been proven for the full model.
3. **Source term.** The exact global conservation under simultaneous update depends on the specific form of the rule (symplectic rules conserve a modified energy). A conservation proof for Eq. 5–6 is missing.

### 7. Representation: the mesh does not move

```
τ      :  ( + )   ( − )   ( + )   ( − )     ← per-face tension pattern
τ + 1  :  ( − )   ( + )   ( − )   ( + )     ← same fixed base, shifted pattern
          ┌───┐   ┌───┐   ┌───┐   ┌───┐
          │ ▲ │───│ ▲ │───│ ▲ │───│ ▲ │     cells (disphenoids): fixed
          └───┘   └───┘   └───┘   └───┘     vertices; only (+)/(−) changes
```

The site's `tension` demo (based on `web/simulations/js/fieldMesh.js`) visualizes this regime: faces and edges activate and relax, with the lattice geometry unchanged.

### 7a. From tension to wave (canonical reading)

**The disphenoid geometry does not undulate.** Vertices stay fixed ($\dot x_v=0$). What travels is only each cell’s **state**.

Didactic chain (TUPS hypothesis):

1. Each disphenoid carries a pressure deviation $\psi=P-P_0$ (or a pattern on its faces).
2. Each cell has **4 face neighbours**; at every beat $\tau$ it updates $\psi$ from those neighbours (Eq. 6).
3. A **cluster** with ordered crests (+) and troughs (−) is **relayed** along the graph.
4. That relay is what we call a **wave train**. Like a stadium wave: nobody changes seats; who is standing changes.

Role of geometry: it fixes **who touches whom** (BCC honeycomb, 4 faces) and thus the shape of dispersion / effective $c$. It does not “sculpt” a solid undulation.

Demo: console Planck · **Elastic lattice** (close → wide views). Landing FAQ: *How does a wave arise from tensions?* Wiki [04 · Hertzian waves](04-ondas-hertzianas.md) for the transverse (light) mode.

### 7bis. Lattice mechanics (v1.1) — cluster → train

Beyond the face-colour didactic demo, the kernel implements Eq. 6 on the **cell graph** (face–face adjacency) with leapfrog and $\kappa=0.2\,c^{2}$ (CFL-stable on the bounded BCC honeycomb):

$$
\psi_i^{\tau+1}=2\psi_i^{\tau}-\psi_i^{\tau-1}
+\kappa\sum_{j\sim i}(\psi_j^{\tau}-\psi_i^{\tau}).
$$

| Idea | Reading |
|------|---------|
| Rest | $\psi\equiv0$ $\Leftrightarrow$ uniform $P=P_0$; not “zero pressure” nor absolute void |
| $K_{\mathrm{eff}}\equiv 2P_0$ | Analog bulk modulus; $2P_0/\rho_0=c^{2}$ (Appendix C.1) |
| “Cluster → train” IC | Spatial envelope × $\cos(kx-\omega\tau)$ with leapfrog-exact $\omega=2\arcsin(\sqrt{\kappa\bar\lambda}/2)$ |
| Console | Planck · Elastic lattice / Bridges · Mechanics: views ①②③ (2 / 6 / 16 layers); wide view ~3025 cells, glass faces |
| First seed | Injected as a didactic IC; the formalism does **not** yet derive cosmogenesis from $\psi\equiv0$ |
| Who activates | No external agent: the Global Present updates **all** cells at once; each cell only “sees” neighbours |

Fidelity seal: **EXACT** for $\psi$, $K_{\mathrm{eff}}$ and scheme $\omega$; faces = isotropic $\psi$ readout (not dynamical Maxwell). Note: `Mecanica_red_disfenoides_v1`.

### 8. Place in the system

- It is the **background dynamics** for light (section 04), matter (05), the unification of forces (07) and gravity by underpressure (08).
- It is where $\alpha$, $\beta$, $\omega_0$ would be **calibrated** with intermediate-scale simulations; today they are not.
- Lattice mechanics v1.1 shows the $\psi$ cascade on a rigid mesh **numerically**; it does not yet close the tensor sector or 3D Lorentz.

## Formulas

Phase update (Eq. 5) — neighbour-face tension rotates the local state:

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big)
$$

![Rigid mesh: only tension changes](../../../web/img/illustrations/ax-2.en.svg)

*Fixed vertices; dynamics lives on faces and edges.*

Discrete pressure wave (Eq. 6):

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}
=\frac{c^{2}}{\ell_P^{2}}\sum_{j\in\partial i}\big(\psi_j-\psi_i\big)-\omega_0^{2}\sin\psi_i
$$

![Continuous wave with nonlinear term](../../../web/img/illustrations/eq-wave-sine.en.svg)

*Geometry does not move; the pressure pattern ψ travels.*

Dispersion (Eq. 7) and its low-energy expansion:

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|\simeq ck\left[1-\frac{(k\ell_P)^{2}}{24}\right]
$$

![Lattice dispersion (data)](../../../web/img/illustrations/eq-dispersion.en.svg)

*Computed ω(k) vs ck.*

Maximum speed of the lattice (Axiom V):

$$
c\equiv\frac{\ell_P}{\Delta\tau}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*


## Contrast with accepted physics

| Line | Honest relation |
|---|---|
| Wave equation / elasticity | Continuum limit: the same form as a wave with speed $c$; this is **consistency**, not validation. |
| Sine-Gordon / Skyrme model | Analogy of **confinement** and topological solitons; TUPS takes their mathematical structure (section 05). |
| Cellular automata / oscillator networks | Structural affinity (local, simultaneous update). |
| Lattice field theories (lattice QFT) | Kinship of method (lattice + continuum limit); there the lattice is a **computational tool**, here it is an ontological hypothesis. |
| Special relativity | Lorentz invariance is an **emergent symmetry** at low energy in TUPS; it has not been shown that the lattice reproduces it (see F1, F6). |
| Observed dispersion (GRB, Fermi-LAT) | Current limits on dispersion are strict; TUPS must show that Eq. 7 or its discrete variant is compatible (F2). |

## Falsifiability and risks

- **F2 (dispersion of $\gamma$ in GRB, Fermi-LAT).** TUPS requires $\omega(k)\approx ck$ up to extreme energies or, if there is a correction, that it be compatible with the limits. The correction in Eq. 7 is quadratic in $k\ell_P$ (heavily suppressed), but remark 1 of section 6 shows that the form depends on the treatment of $\tau$.
- **F1 (isotropy of $c$).** The lattice has privileged directions; it must be shown that the anisotropy at order $k^4$ is below the bounds.
- **Conservation.** The conservation of total tension (Axiom IV) must be proven for the discrete rule.
- **Risks.** Uncalibrated parameters; pending derivation of Eq. 6 from Eq. 5; $\mathfrak{su}(2)$ notation to be made precise; numerical stability of the intermediate-scale simulations.
- **Open work.** Calibrate $\alpha,\beta,\omega_0$; intermediate-scale simulations (always with a rigid mesh, via `fieldMesh.js`); quantify the cubic anisotropy of the lattice.
- **Failure criterion.** A dynamics that cannot reproduce the observed isotropy and absence of dispersion at low energy, without ad hoc adjustments.

## References

- Scientific report v3, §6 (Eq. 5–7, §6.1–6.4, Figure 2): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Note `Mecanica_red_disfenoides_v1` (v1.1) · kernel `elasticMesh.js` · console `/simulations/#min` (Elastic lattice) and `/simulations/#bridges` · viz `/kernel/viz/` (elastic tab).
- Report §6.5 · Appendix C.1 · [Effective Lorentz + σ](../contraste/lorentz-efectivo-sigma.md) · [Global Present](../filosofia/presente-global.md).
- Defense memo: [`studies/defense/apartados/03-dinamica-tension/memoria.md`](../../../studies/defense/apartados/03-dinamica-tension/memoria.md).
- Related entries: [01 · Geometry](01-geometria-disfenoides.md); [04 · Hertzian waves](04-ondas-hertzianas.md); [05 · Matter, atoms and spin ½](05-materia-atomos-espin.md); [Axioms IV–V](../axiomas/IV-ciclos.md), [V](../axiomas/V-velocidad-c.md).
- Context (contrast, not a TUPS source): sine-Gordon model and solitons; T. H. R. Skyrme (1961); lattice field theories (K. Wilson, 1974).
