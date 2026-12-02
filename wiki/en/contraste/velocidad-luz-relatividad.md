---
id: ct-c
title: "c and relativity (measured vs TUEP)"
status: complete
group: contraste
report: "§3, §12, §14"
demo: wave
---

# $c$ and relativity (measured vs TUEP)

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## At a glance

- In accepted physics, $c=299\,792\,458$ m/s is **definitional** for the metre and appears as the invariant of special relativity (SR) and as the speed of gravitational waves in GR (within bounds).
- TUEP **defines** $c\equiv\ell_P/\Delta\tau$: the network’s maximum rate (Axiom V). Taking the measured $c$ yields $\Delta\tau=\ell_P/c$ (Planck time): that is a **definition**, not an independent prediction.
- Observed relativity (dilation, isotropy, no signalling >$c$) must be recovered as an **effective limit** of network dynamics (section 09; F1/F6).
- Consistency: TUEP does not compete with the numerical value of $c$; it competes on **ontology** (metric invariant vs cell-hop bound?).

## Development

### 1. Definitions (consensus)

| Symbol | Accepted physics |
|--------|------------------|
| $c$ | Speed of light in vacuum; Lorentz invariant |
| SR | Lorentz transformations; $E^2=(pc)^2+m^2c^4$ |
| Signalling | No information channel exceeds $c$ |

### 2. Definitions (TUEP)

| Symbol | Espura / TUEP hypothesis |
|--------|--------------------------|
| $\ell_P$ | Cell scale (Planck length as disphenoid size) |
| $\Delta\tau$ | Duration of one global update cycle |
| $c$ | $c\equiv\ell_P/\Delta\tau$: at most **one cell per cycle** |
| $\tau$ | Integer counter of the Global Present (Axioms III–IV); not a dimension $t$ |

### 3. How the gap is closed

The gap would be: “a fixed lattice breaks Lorentz”. Espura answers in two layers:

1. **Effective kinematics:** at $\lambda\gg\ell_P$, the network must look isotropic with a unique $c$ (F1); dilation is read as stress dynamics (section 09), not as a fundamental “proper time”.
2. **No signalling:** Axiom V forbids hops >1 cell/cycle ⇒ hard bound $c$ for $\sigma_{ij}$ perturbations.

**Partial justifications (2026-12):** parity lemma under centrosymmetry (no linear LIV); P6 contract $\varepsilon_L\lesssim A_L(\ell_P/\lambda)^{2}$; Prop. 2 as a symptom of a sine-Gordon-like continuum. Honeycomb homogeneity does **not** imply continuous isotropy. Full program: [effective Lorentz + $\sigma$](lorentz-efectivo-sigma.html).

Still open: full derivation of the Lorentz group from the **3D** network; geometric $A_L$; operational F6 via F1+SME (not a naive one-way $c$).

## Formulas

$$
c\equiv\frac{\ell_P}{\Delta\tau}
\qquad\Rightarrow\qquad
\Delta\tau=\frac{\ell_P}{c}\approx 5{,}39\times 10^{-44}\,\mathrm{s}
\quad\text{(if $c$ and $\ell_P$ are the accepted/Planck values)}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

$$
E^{2}=(pc)^{2}+m^{2}c^{4}
$$

![Rest / effective relativistic limit](../../../web/img/illustrations/eq-master-rest.en.svg)

*If 𝒯 ≡ m at rest, E=mc² is recovered as an operational reading.*

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|
\qquad\Rightarrow\qquad
v_g=c\cos\frac{k\ell_P}{2}\approx c\left[1-\frac{(k\ell_P)^{2}}{8}\right]
$$

![Group velocity (data)](../../../web/img/illustrations/eq-vg.en.svg)

*Computed curve: v_g/c = cos(k ℓ_P/2).*

## Contrast with the accepted

| Line | Honest relation |
|------|-----------------|
| Value of $c$ | Consensus; TUEP **adopts** it, does not predict it |
| SR / Lorentz | Kinematic consensus; TUEP must emerge it (open) |
| GW speed (LIGO) | Compatible with EM $c$ within bounds |
| TUEP | Network ontology; F1/F6 risk if the frame cannot be hidden |

## Falsifiability and risks

- **F1 / F6:** failure if a preferred frame or incompatible anisotropy appears.
- **F2:** if network dispersion is incompatible with GRBs (under Eq. 7, the effect is tiny at GeV).
- Do not present $\Delta\tau=\ell_P/c$ as a “predictive success”.

## References

- Report v3 §3, §12, §14; [Axiom V](../axiomas/V-velocidad-c.md); [09 · Mechanical dilation](../apartados/09-dilatacion-mecanica.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
