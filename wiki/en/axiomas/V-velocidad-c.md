---
id: ax-V
title: "Axiom V · Origin of c"
status: complete
group: axiomas
report: "§3, §6–7"
demo: wave
---

# Axiom V · Origin of c

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation. Recovering the invariance of \(c\) and the observed isotropy on a fixed lattice is an open challenge (F1, F2, F6).

## The simple idea

If in each cycle information can only jump from one cell to its neighbour, then there is an **unavoidable speed limit**: one cell per cycle, not one more. It is what happens in a chain of people passing a message by word of mouth: the top speed is set by the size of the step and the rhythm at which the message is passed.

TUEP proposes that this limit is what we call the **speed of light**, \(c\). Instead of being a number put in by hand, it would be a consequence of how Space is built: cell size divided by cycle duration.

Light would then be a packet of tension waves travelling cell to cell. Long waves (visible light, radio) move smoothly and without surprises. Only at tiny scales, close to the size of the cell, would the "grain" of the mesh show up.

And there is an honest challenge: measurements say light goes equally fast in all directions, whereas a fixed mesh might favour some. Resolving or quantifying this is one of the hardest tests of the theory.

## At a glance

- Information advances **at most one cell per cycle**: that gives the speed limit.
- That limit is \(c\), and it comes from the **structure**, not from a constant added by hand.
- Long waves propagate cleanly; at the cell scale "grain" effects appear.
- A photon is a travelling **wave packet** of tension.
- A fixed mesh must be compatible with \(c\) being the same in all directions: an open risk.

## Where it sits on the path

You already know the single Space (I), the mesh of cells (II), the common counter (III) and the local update rule (IV). This axiom draws the direct consequence: **there is a top speed**. What comes next (Axiom VI) asks which kinds of tension patterns can travel or stay still, and how they give light, matter and gravity. Overall thread: **Space → cells → tension only → light, matter and gravity**.

## Statement

No tension perturbation can jump more than one adjacent cell per cycle \(\Delta\tau\). The maximum speed of transmission of information and momentum in the lattice is the ratio of cell size to cycle duration.

**Formulation** (report v3, §3).

$$
c\equiv\frac{l_P}{\Delta\tau}.
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

## Development

### First, in plain words

In one sentence: **\(c\) = size of a cell ÷ duration of a cycle.**

- If a disturbance can only advance one cell per cycle, no signal can go faster.
- Within a single cycle there is no "action at a distance": everything happens between neighbours.
- When tension piles up strongly in one place, the effective local speed drops; that is the reading TUEP proposes for gravity and for a horizon.

The dispersion equations and the photon as a packet come afterwards; they are for those who want the detail.

### The argument, step by step

In conventional physics, \(c\) is a postulate (special relativity) or a property of spacetime. In TUEP it is a **consequence of the structure**: if information passes only from a cell to a neighbour on each cycle, an unavoidable maximum speed exists: one cell per cycle.

It is the same principle that limits speed in any network: in an automaton, the automaton's "speed of light" is one cell per step. Here the automaton is Space itself, with \(l_P\) as the cell length and \(\Delta\tau\) as the cycle duration.

### Causal bound

Per cycle, the influence of a cell reaches at most its face neighbours. This is why the lattice update (Axiom IV) is **local**: there is no action at a distance within a single cycle. The causality of TUEP is a property of the lattice, not a geometric postulate of light cones.

With \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\) and the measured value of \(c\), one obtains \(\Delta\tau=l_P/c\approx5{,}39\times10^{-44}\,\mathrm{s}\) (a derived reference value, not directly measurable).

### Long waves and lattice dispersion

On a chain of faces in the linear regime, the discrete wave equation (report Eq. 6) gives the dispersion relation (Eq. 7)

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|.
$$

![Lattice dispersion (data)](../../../web/img/illustrations/eq-dispersion.en.svg)

*Computed ω(k) vs ck.*

From it one obtains directly:

- **Phase velocity** and **group velocity** (immediate derivation from Eq. 7):
$$
v_g=\frac{d\omega}{dk}=c\cos\!\left(\frac{k\,l_P}{2}\right).
$$

![Group velocity (data)](../../../web/img/illustrations/eq-vg.en.svg)

*Computed curve: v_g/c = cos(k ℓ_P/2).*
- **Long waves** (\(k\,l_P\ll1\)): \(\omega\approx ck\), with no appreciable dispersion (optics and radio). The first correction is
$$
\omega\simeq ck\Bigl[1-\frac{(k\,l_P)^{2}}{24}\Bigr].
$$

![Long-wave limit ω ≃ ck](../../../web/img/illustrations/eq-dispersion-long.en.svg)

*kℓ_P≪1 regime of the same ω(k) curve.*
- **Bragg cutoff** (\(\lambda\to2l_P\), \(k\,l_P\to\pi\)): \(\omega_{\max}=2c/l_P\) and \(v_g\to0\).

The mesh remains rigid: the wave is the **activation cascade** (+)↔(−) of faces and edges, not a displacement of vertices.

### The photon as a packet of cycles

A packet of \(N\) spatial cycles with wavelength \(\lambda=Nl_P\) (\(N\gg1\)) has frequency \(\nu=c/\lambda=1/(N\Delta\tau)\) and carries energy (Eq. 9)

$$
E_\gamma=h\nu=\mathcal{T}_\gamma\,c^{2},
$$

![N-cycle packet (data)](../../../web/img/illustrations/eq-photon-N.en.svg)

*Example N=8: λ=8ℓ_P, ν=1/(8Δτ).*

with \(\mathcal{T}_\gamma\) the total tension of the packet. The photon is a **radiation soliton** (a localized packet of travelling tension), not an independent point particle. Its polarization corresponds to the dipolar mode (spin 1) of the tensor \(\sigma_{ij}\) (Axiom VI).

### From \(c\) to the master equation

Since \(c=l_P/\Delta\tau\), the mass–energy equivalence reads in lattice terms:

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\left(\frac{l_P}{\Delta\tau}\right)^{2}.
$$

![E = 𝒯 · (ℓ_P/Δτ)² on the lattice](../../../web/img/illustrations/eq-master-network.en.svg)

*Energy = Space tension × (ℓ_P/Δτ)².*

### Local speed and gravity

In the presence of a soliton, the basal pressure drops and the effective propagation speed changes (report §11.3):

$$
c_{\mathrm{local}}=\frac{c}{n(P)},\qquad n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}(\mathbf{x})}}.
$$

![Index n(P) (data)](../../../web/img/illustrations/eq-index-n.en.svg)

*n=√(P₀/P_esp) on the underpressure profile.*

If \(P_{\mathrm{esp}}\to0\), then \(c_{\mathrm{local}}\to0\): no wave train escapes (horizon reading). The **maximum** speed \(c\) is that of the unperturbed substrate.

### Fit within the system

| Rests on | Serves for |
|-------------|------------|
| Axioms II and IV | Hertzian waves (§7), master equation (§9), mechanical dilation (§12), gravity by underpressure (§11) |
| Lattice isotropy | Contrast F1 and F6 |

## Formulas

$$
c\equiv\frac{l_P}{\Delta\tau}.
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

Dispersion and group velocity:

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|,\qquad v_g=c\cos\!\left(\frac{k\,l_P}{2}\right).
$$

![Lattice dispersion and v_g (data)](../../../web/img/illustrations/eq-dispersion.en.svg)

*Computed curves: ω(k) (gold) vs ck; v_g drops toward the Bragg cutoff.*

Photon packet:

$$
\lambda=Nl_P,\qquad \nu=\frac{c}{\lambda}=\frac{1}{N\Delta\tau},\qquad E_\gamma=h\nu=\mathcal{T}_\gamma c^{2}.
$$

![N-cycle packet (data)](../../../web/img/illustrations/eq-photon-N.en.svg)

*Example N=8: λ=8ℓ_P, ν=1/(8Δτ).*

Dipolar mode (spin 1), outline from the report (Eq. 8):

$$
\sigma_{ij}^{(\mathrm{EM})}(\mathbf{x},\tau)=e_i\,k_j\,\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\mathrm{sim.},\qquad \mathbf{e}\perp\hat{\mathbf{k}}.
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Polarization e ⊥ k; fixed lattice.*

Atomic emission (orbital beating as the source): \(\nu=(E_i-E_f)/h\).


## Contrast with accepted physics

| Line | Honest relationship |
|-------|------------------|
| Special relativity | \(c\) is invariant between inertial frames (verified with very high precision). TUEP must recover it as an **effective** invariant \(c\); this is not derived in general. |
| Michelson–Morley and successors | They find no anisotropy. A fixed lattice must reproduce isotropy or quantify a residual anisotropy (F1). |
| Fermi-LAT / GRB | Strong bounds on simple dispersion; the lattice predicts \(\omega\approx ck\) with corrections \(\sim(kl_P)^2\) (F2). |
| Holometer / holographic noise | Simple pixelation models are excluded; the lattice must not produce detectable noise (F3). |
| Measurement of the one-way speed of \(c\) | No rest frame detected; a critical threat (F6). |
| Emergent / analogue gravity (Unruh, Volovik, Verlinde) | Affinity: \(c_{\mathrm{local}}=c/n\) is an effective refractive index. |

## Falsifiability and risks

- **Criteria involved:** F1 (isotropy of \(c\)), F2 (GRB dispersion: \(\omega(k)\approx ck\) up to extreme energies, or a delay \(\propto E/E_P\)), F6 (one-way speed of \(c\)).
- **State of the consensus:** isotropy verified with very high precision; strong limits on simple dispersion; rest frame not detected.
- **Open work:**
  - Compute the quantitative residual anisotropy of the specific lattice chosen (Axiom II).
  - Separate a **differential prediction** from a "perfect concealment": if everything is hidden, there is no testable physics.
  - Fix the exact \(E/E_P\) dependence of the dispersion corrections.
- **Criterion of rejection:** if no lattice rest frame compatible with observed relativity exists and no disphenoid dynamics can hide it without reproducing GR + QFT, TUEP remains a pedagogical analogy (report §14).

## References

- Espura / TUEP scientific report v3, §3 (Axiom V), §6.4 (Eq. 7), §7 (Eq. 8–9), §9, §11.3 (Eq. 16), §14.
- Technical memorandum: `studies/defense/axiomas/V-velocidad-c/memoria.md`.
- Michelson–Morley (1887); Einstein (1905); Fermi-LAT (GRB); Holometer; see Appendix E of the report.
