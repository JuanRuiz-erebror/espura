---
id: ct-em-map
title: "Electromagnetism · Full Maxwell and TUPS modes"
status: complete
group: contraste
report: "§7, §8.5, §10"
demo: wave
fig: ../img/illustrations/eq-maxwell-four.en.svg
---

# Electromagnetism · Full Maxwell and TUPS modes

> Status: formalized hypothesis (TUPS). Not empirical validation.  
> Maxwell’s equations are **tested physics**. TUPS offers a **pedagogical map** of how to read them on the lattice; it does **not** yet derive Maxwell or the \(U(1)\) group.

## The simple idea

Everyday electricity and magnetism — outlets, magnets, radio, light — are already described by Maxwell with enormous precision. TUPS does not try to “replace” those equations today. It asks something else: *if there is only tensed Space, which drawer of the lattice holds \(\mathbf E\), \(\mathbf B\), charge and current?*

This page is a **map**. First, full Maxwell (consensus). Then how TUPS would *read* each piece as a regime of the tensor \(\sigma_{ij}\). What is still missing to call this a theory of electromagnetism is stated clearly at the end.

## At a glance

- Maxwell unifies electricity, magnetism and light in four laws plus continuity.
- \(\mathbf E\) and \(\mathbf B\) are fields; \(\rho\) is charge density; \(\mathbf J\) is current; \(V\) is potential.
- In TUPS, electromagnetism is associated with the **dipolar sector** (spin 1) of the same lattice that carries mass and gravity.
- Potential ≈ difference in the dipolar landscape; current ≈ ordered reconfiguration of modes (shells / carriers).
- Light ≈ a free transverse train at \(c=\ell_P/\Delta\tau\).
- This is a **rereading**. Full Maxwell from the lattice remains **open**.

## Where it sits on the path

After [04 · Hertzian waves](04-ondas-hertzianas.html) and next to [Newton · Planck · Maxwell · Einstein](correlacion-newton-planck-maxwell-einstein.html). Complements [07 · Unification](07-unificacion-fuerzas.html) and [12 · Limitations](12-limitaciones-contraste.html). For day-to-day scenes: [Everyday electromagnetism](electromagnetismo-cotidiano.html).

## Development

### 1. Full Maxwell (consensus)

In vacuum (SI), the canonical system is:

$$
\begin{aligned}
\nabla\cdot\mathbf E &= \frac{\rho}{\varepsilon_0},\\
\nabla\cdot\mathbf B &= 0,\\
\nabla\times\mathbf E &= -\frac{\partial\mathbf B}{\partial t},\\
\nabla\times\mathbf B &= \mu_0\mathbf J + \mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.
\end{aligned}
$$

![Maxwell’s four equations](../../web/img/illustrations/eq-maxwell-four.en.svg)

*Consensus: four laws. Not a TUPS hypothesis.*

Add **continuity** (charge conservation)

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0,
$$

and, without sources, waves at \(c=1/\sqrt{\mu_0\varepsilon_0}\).

In electrostatics, \(\mathbf E=-\nabla V\): the **potential** summarizes work per unit charge between two points. In circuits, **voltage** and **current** are the practical readouts of that same frame.

### 2. What the pieces mean (plain language)

| Symbol | Consensus (what it measures) | One line |
|--------|------------------------------|----------|
| \(\mathbf E\) | Electric field | Pushes charges; “opens” from \(\rho\) |
| \(\mathbf B\) | Magnetic field | Deflects currents; no monopoles |
| \(\rho\) | Charge density | Source of \(\mathbf E\) |
| \(\mathbf J\) | Current density | Charge in motion / flow |
| \(V\) | Scalar potential | Landscape: \(\mathbf E=-\nabla V\) (near-static) |
| \(\partial\mathbf B/\partial t\) | Induction | A changing magnet “makes” loops of \(\mathbf E\) |
| \(\partial\mathbf E/\partial t\) | Displacement current | A changing \(\mathbf E\) “makes” loops of \(\mathbf B\) — and closes light |

### 3. TUPS mode map (hypothesis)

In TUPS there are not four separate “fluids”. There are **regimes** of the same stress map \(\sigma_{ij}\) on a rigid disphenoid lattice (Axiom VI):

| TUPS regime | Polarization / pattern | Electromagnetic reading (map) | Status |
|-------------|------------------------|-------------------------------|--------|
| Dipolar (spin 1) | \(+\)/\(-\) transverse to propagation | Light, radio, effective \(\mathbf E\)/\(\mathbf B\), \(V\), \(\mathbf J\) | Reading hypothesis |
| Pressure (spin 0) | Isotropic compression / distension | Weak gravity (underpressure), not EM | Hypothesis (other sector) |
| Quadrupolar (spin 2) | \(h_+\), \(h_\times\) | Gravitational waves | Hypothesis (other sector) |
| Topological | Closed tension knot | Mass / nucleons; not free current | Hypothesis |

![TUPS modes map](../../web/img/illustrations/eq-em-modes-map.en.svg)

*One lattice; EM is read in the dipolar drawer. Not a derivation.*

The report places spin 1 in the **antisymmetric / vector part of face flux**. A *symmetric* tensor alone is not enough: a proper field variable for the vector sector is still missing. That is a formalization gap, not a result.

### 4. How each Maxwell law would be “translated” (pedagogy)

| Maxwell law (consensus) | Suggested TUPS reading | What is missing |
|-------------------------|------------------------|-----------------|
| \(\nabla\cdot\mathbf E=\rho/\varepsilon_0\) | “Charge” = tension state around a wave figure (shell / knot); \(\mathbf E\) = effective gradient of that dipolar landscape | Quantization of \(e\); derived \(1/r^2\); stable \(\pm\) sign |
| \(\nabla\cdot\mathbf B=0\) | No magnetic monopole defects in the lattice at low energy | Proof from face topology |
| \(\nabla\times\mathbf E=-\partial\mathbf B/\partial t\) | A magnetic dipolar pattern evolving in \(\tau\) forces electric polarization loops | Evolution equation for face flux |
| \(\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial\mathbf E/\partial t\) | \(\mathbf J\) = mode reconfiguration; \(\partial\mathbf E/\partial t\) = train / displacement that closes the wave at \(c\) | Effective Ampère–Maxwell from lattice leapfrog |

![Potential and current](../../web/img/illustrations/eq-em-VJ.en.svg)

*\(\Delta V\): landscape difference. \(\mathbf J\): reconfiguration flow. Didactic hypothesis.*

### 5. Three everyday bridges (before the long sheet)

1. **Voltage.** Two terminals at different potential = two regions with different effective dipolar state. The “jump” is \(\Delta V\), not a Planck-cell hop (that is another scale).
2. **Current.** In a metal, loosely bound electronic modes reconfigure along the crystal; TUPS Space-as-substance is the ultimate medium, not the copper wire seen under a microscope.
3. **Light / radio.** Free transverse train of the dipolar sector; in the atom, a jump between orbitals releases that train (Bohr–Einstein-type rule, already in section 04).

### 6. Proposed formulation (programme)

One can **propose** (not yet prove) lattice Maxwell: face flux \(F\) plus field \(E\), with discrete Faraday/Ampère in \(\tau\) and the continuum limit as the goal. Symmetric \(\sigma_{ij}\) remains the regime map; \(F\) is the missing DOF that dynamizes the dipolar sector.

### 7. What is not claimed

- Maxwell has not been obtained from \(\sigma_{ij}\) alone.
- The face-flux \(F\) formulation is a **programme proposal**; explicit curl/div on the honeycomb and proofs of \(1/r^2\) and isotropy are still missing.
- There is no \(U(1)\) gauge group and no charge quantization.
- QED and electrical engineering are not replaced.
- Console simulations are **didactic**, not a full EM engine.

## Formulas

Transverse dipolar mode (report scheme, Eq. 8):

$$
\sigma^{(\mathrm{EM})}_{ij}\;\propto\;(e_ik_j+e_jk_i),\qquad \mathbf e\perp\mathbf k.
$$

![Transverse polarization e ⊥ k](../../web/img/illustrations/eq-em-dipole.en.svg)

*Hertzian train: polarization orthogonal to the travel direction.*

Propagation cap (Axiom V):

$$
c\equiv\frac{\ell_P}{\Delta\tau}.
$$

![One hop per cycle](../../web/img/illustrations/eq-c-hop.en.svg)

*Consensus recovers measured \(c\); TUPS reads it as a maximum hop rate.*

## Contrast with accepted physics

| Line | Honest relation |
|------|-----------------|
| Maxwell / EM engineering | Operational consensus; TUPS must recover it in the continuum limit |
| QED | Quantum consensus; TUPS does not replace it |
| Dipolar mode of \(\sigma_{ij}\) | Organizational hypothesis |
| Charge \(\pm\), \(U(1)\), Maxwell from the lattice | Open (see 04, 07, 12) |

## Falsifiability and risks

- If the vector sector cannot be stated without breaking low-energy isotropy of \(c\) (F1), the dipolar map falls.
- If there is no path to \(1/r^2\) and charge conservation, the reading of \(\rho\) and \(V\) stays metaphorical.
- Pedagogical risk: confusing **map** with **derivation**. This page is the former.

## Next scene of the journey

Maxwell in \(\sigma\) modes links to light as a train.  
→ [04 · Waves](04-ondas-hertzianas.html) · [journey · light](viaje-del-espacio.html)  
**Risk F#:** vector sector still a program.

## References

- Scientific Report, §7 (Hertzian waves), §8.5 (orbital / charge), §10 (tensor \(\sigma_{ij}\)).
- Wiki: [04 · Hertzian waves](04-ondas-hertzianas.html), [07 · Unification](07-unificacion-fuerzas.html), [12 · Limitations](12-limitaciones-contraste.html), [Everyday electromagnetism](electromagnetismo-cotidiano.html).
- Consensus: J. C. Maxwell (1865); modern differential form in any classical electrodynamics treatise.
