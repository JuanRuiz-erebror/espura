---
id: ct-sm
title: "Standard Model + gravity (open problem)"
status: complete
group: contraste
report: "§1–2, §10–11"
demo: tension
---

# Standard Model + gravity (open problem)

> Status: formalized hypothesis (PureSpace / TUPS). Not empirical validation.

## The simple idea

The Standard Model describes three quantum forces and fermionic matter with great success; gravity remains outside. That gap motivates unification programmes, but it **validates none** of them. TUPS proposes that the four forces are four regimes of the same tension tensor on the disphenoid lattice. Today that is a conceptual reorganization: it does not reproduce coupling constants, gauge symmetries or amplitudes.

## At a glance

- The SM covers three quantum forces; gravity lives in classical GR.
- SM map without PureSpace hypotheses: [what it says today](modelo-estandar-hoy.html) · [particles and forces](particulas-y-fuerzas.html) · [what it does not cover](limites-abiertos-del-me.html).
- The open problem motivates candidates; it crowns none of them.
- TUPS: four forces = four regimes of the same tensor (Axiom VI; section 07).
- Honesty: still no couplings, gauge group or amplitudes.

## Development

### 1. Definitions (consensus)

| Sector | Accepted content |
|--------|------------------|
| QCD | Strong interaction; confinement; hadrons |
| Electroweak | $SU(2)_L\times U(1)_Y$ → $U(1)_{\mathrm{EM}}$; $W,Z,\gamma$ |
| QED | Photon; electric charge |
| GR | Gravity as curvature; gravitational waves |
| Gap | No single contrasted SM+quantum-gravity framework |

### 2. Definitions (TUPS)

| Regime of $\sigma_{ij}$ | Associated force (hypothesis) |
|-------------------------|-------------------------------|
| Topological locking | Strong |
| Dipolar mode (spin 1) | Electromagnetism |
| Knot reconfiguration | Weak |
| $\nabla P$ + $(h_+,h_\times)$ | Gravity |

**Hydrostatic pressure:**

$$
P=\tfrac13\mathrm{Tr}\,\sigma
$$

![Pressure as trace of σ](../../../web/img/illustrations/eq-sigma-pressure.en.svg)

*Isotropic sector of the same tensor.*

### 3. What PureSpace contributes (and what remains)

**Contributes (ontologically).** No need for “another substance” for gravity nor fields foreign to Space: one medium, one tensor.

**Still open (quantitative):**

- Gauge groups $SU(3)\times SU(2)\times U(1)$ and the Higgs mechanism.
- Constants $\alpha_s$, $\alpha$, $G_F$, $G$.
- Dipolar sector formalized without contradiction with symmetric $\sigma$ (report gap §10.1).
- GR limit: recover $G_{\mu\nu}=8\pi G T_{\mu\nu}$ from $\nabla P$.

## Formulas

**Stress tensor (Eq. 12, $z$ direction):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

**Schematic EM mode (Eq. 8):**

$$
\sigma^{(\mathrm{EM})}_{ij}(\mathbf{x},\tau)=e_i\,k_j\,\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\mathrm{sym.},
\qquad \mathbf{e}\perp\hat{\mathbf{k}}
$$

![Transverse EM mode](../../../web/img/illustrations/eq-em-dipole.en.svg)

*Polarization e perpendicular to propagation k; fixed lattice.*

**Master equation (mass–energy bridge):**

$$
E=\mathcal T\,c^{2}=\mathcal T\left(\frac{\ell_P}{\Delta\tau}\right)^{2}
$$

![E = 𝒯 · (ℓ_P/Δτ)² on the lattice](../../../web/img/illustrations/eq-master-network.en.svg)

*Energy = Space tension × (ℓ_P/Δτ)².*

## Contrast with accepted physics

| Line | Honest relation |
|------|-----------------|
| SM (three forces + matter) | Contrasted phenomenology; TUPS must recover it |
| GR | Contrasted at classical scales; TUPS offers an under-pressure picture (section 08) |
| SM+gravity unification | Open consensus problem; TUPS is a **hypothetical candidate** |
| Differential prediction | Not yet; see F1–F6 and pending numerical bounds |

## Falsifiability and risks

- If no effective gauge sector emerges, TUPS does not replace the SM.
- F4: LIGO polarizations compatible by design; the scalar mode $P$ must be suppressed.
- Do not claim “demonstrated unification”.

## References

- Report v3 §1–2, §10–11; [PureSpace ↔ Standard Model comparison](comparacion-espura-modelo-estandar.html); [07 · Unification](07-unificacion-fuerzas.html); [08 · Gravity](08-gravedad-subpresion.html); [Axiom VI](VI-tensor-sigma.html).
