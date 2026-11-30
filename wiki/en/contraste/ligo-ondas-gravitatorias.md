---
id: ct-ligo
title: "LIGO and gravitational waves"
status: complete
group: contraste
report: "§11.5, §14"
demo: gravity
---

# LIGO and gravitational waves

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## At a glance

- LIGO/Virgo/KAGRA detect gravitational waves compatible with **GR**: tensor polarizations $h_+,h_\times$, speed $\approx c$.
- TUEP reads them as **quadrupolar modes** of $\sigma_{ij}$ on a **fixed** mesh (Axiom VI; section 08): stress shear, not oscillating vertices.
- Consistency: F4 requires spin-2 dominance; the scalar mode $P$ (breathing) must be **suppressed** or unobserved.
- Not a calibrated substitute for GR templates: an **ontological picture** compatible by construction of the tensor.

## Development

### 1. Definitions (consensus)

| Quantity | GR / LIGO |
|----------|-----------|
| $h_+,h_\times$ | Tensor polarizations (spin 2) |
| $v_{\mathrm{GW}}$ | $\approx c$ (strong bounds after GW170817) |
| Typical source | Compact binaries; GR waveform |

### 2. Definitions (TUEP)

| Quantity | Hypothesis |
|----------|------------|
| $h_+,h_\times$ | Shear components of $\sigma_{ij}$ |
| $P$ | Trace / hydrostatic pressure (spin 0) |
| Propagation | Stress update at $\le c=\ell_P/\Delta\tau$ |
| Geometry | $\dot x_v=0$: the “wave” is not node displacement |

### 3. How the gap is closed

The gap between “gravity curves spacetime” and “rigid network” is addressed as follows:

1. What travels is the **stress pattern**, not the mesh.
2. Quadrupolar character enters $\sigma_{ij}$ (Eq. 12).
3. Under-pressure $\nabla P$ around $\mathcal T$ gives effective attraction (section 08).

Still open: recovering the effective metric $g_{\mu\nu}$ and GR amplitudes from $\sigma_{ij}$.

## Formulas

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

$$
\text{observed signal}\ \approx\ \text{combination of }h_{+},h_{\times};
\qquad
\text{coupling to }P\ \text{negligible at current sensitivity}
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*Pressure, shear and dipole modes in one field.*

$$
|v_{\mathrm{GW}}-c|/c\ \text{bounded by multimessenger};\quad
c\equiv\ell_P/\Delta\tau\ \text{in TUEP}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

## Contrast with the accepted

| Line | Honest relation |
|------|-----------------|
| LIGO/Virgo | Consensus: real GWs, tensor polarization |
| GR | Calibrated waveform theory |
| TUEP | Compatible if $\sigma_{ij}$ includes shear; does not calibrate templates |
| Closed gap | “How is there spin 2 without a dynamical metric?” → $\sigma$ modes on a fixed network |
| Open gap | Quantitative GR ← $\sigma$ limit |

## Falsifiability and risks

- **F4:** significant unsuppressible scalar/vector modes ⇒ tension with TUEP or with data.
- Do not cite LIGO as “confirmation of TUEP”: only qualitative compatibility.

## References

- Report v3 §11.5, §14; [08 · Gravity](../apartados/08-gravedad-subpresion.md); [Axiom VI](../axiomas/VI-tensor-sigma.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
