---
id: ct-ligo
title: "LIGO and gravitational waves"
status: complete
group: contraste
report: "§11.5, §14"
demo: gravity
---

# LIGO and gravitational waves

> Status: formalized hypothesis (PureSpace / TUPS). Not empirical validation.

## The simple idea

LIGO, Virgo and KAGRA detect gravitational waves compatible with general relativity: tensor polarizations, speed ≈ $c$. TUPS reads them as quadrupolar tension modes on a fixed mesh — shear, not oscillating vertices. That is an ontological picture compatible by construction of the tensor, not a calibrated substitute for GR templates.

## At a glance

- Detectors see waves compatible with GR (spin 2, speed ≈ $c$).
- TUPS interprets them as tension shear on the fixed lattice (Axiom VI; section 08).
- F4 requires spin-2 dominance; the scalar pressure mode must be suppressed or unobserved.
- Qualitative compatibility ≠ confirmation of TUPS.

## Development

### 1. Definitions (consensus)

| Quantity | GR / LIGO |
|----------|-----------|
| $h_+,h_\times$ | Tensor polarizations (spin 2) |
| $v_{\mathrm{GW}}$ | $\approx c$ (strong bounds after GW170817) |
| Typical source | Compact binaries; GR waveform |

### 2. Definitions (TUPS)

| Quantity | Hypothesis |
|----------|------------|
| $h_+,h_\times$ | Shear components of $\sigma_{ij}$ |
| $P$ | Trace / hydrostatic pressure (spin 0) |
| Propagation | Stress update at $\le c=\ell_P/\Delta\tau$ |
| Geometry | $\dot x_v=0$: the “wave” is not node displacement |

### 3. How the wave is read on a fixed lattice

Between “gravity curves spacetime” and “the lattice is rigid” TUPS proposes:

1. What travels is the **stress pattern**, not the mesh.
2. Quadrupolar character enters $\sigma_{ij}$ (Eq. 12).
3. Under-pressure around confined tension gives effective attraction (section 08).

Still open: recovering the effective metric $g_{\mu\nu}$ and GR amplitudes from $\sigma_{ij}$.

## Formulas

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

**F4 requirement (operational reading):**

$$
\text{observed signal}\ \approx\ \text{combination of }h_{+},h_{\times};
\qquad
\text{coupling to }P\ \text{negligible at current sensitivity}
$$

![σ regimes reminder](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Pressure, shear and dipole modes in one field.*

**Speed bound (consensus + Axiom V):**

$$
|v_{\mathrm{GW}}-c|/c\ \text{bounded by multimessenger};\quad
c\equiv\ell_P/\Delta\tau\ \text{in TUPS}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

## Contrast with accepted physics

| Line | Honest relation |
|------|-----------------|
| LIGO/Virgo | Consensus: real GWs, tensor polarization |
| GR | Calibrated waveform theory |
| TUPS | Compatible if $\sigma_{ij}$ includes shear; does not calibrate templates |
| Closed gap | “How is there spin 2 without a dynamical metric?” → $\sigma$ modes on a fixed network |
| Open gap | Quantitative GR ← $\sigma$ limit |

## Falsifiability and risks

- **F4:** significant unsuppressible scalar/vector modes ⇒ tension with TUPS or with data.
- Do not cite LIGO as “confirmation of TUPS”: only qualitative compatibility.

## References

- Report v3 §11.5, §14; [08 · Gravity](../apartados/08-gravedad-subpresion.md); [Axiom VI](../axiomas/VI-tensor-sigma.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
