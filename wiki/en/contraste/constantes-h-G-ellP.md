---
id: ct-const
title: "Constants h, G, ℓ_P in TUPS"
status: complete
group: contraste
report: "§2, §9, §11"
demo: null
sims: "../../../web/simulations/index.html#falsify"
fig: ../../img/illustrations/eq-constants-status.svg
---

# Constants $h$, $G$, $\ell_P$ in TUPS

> Status: formalized hypothesis (TUPS). It does **not** explain today the numerical value of $h$ or $G$. Not empirical validation.

## The simple idea

In accepted physics, Planck’s constant sets the size of action quanta and $G$ the strength of gravity; together with $c$ they define the Planck length. TUPS **uses** those constants: the Planck length is the cell size, $c$ is the network’s maximum rate, $E=h\nu$ is reread as travelling tension, and $G$ appears in the Newtonian under-pressure form. What it does **not** do yet is **compute** why $h$ and $G$ have the values they have from the disphenoid lattice alone.

## At a glance

- The Planck length is **adopted** as cell size: it comes from consensus; TUPS does not calculate it.
- Planck’s constant is **used** (light energy, area spectra…), but **not deduced** from the lattice.
- Newton’s constant enters by **matching** to the Newtonian form of gravity (section 08); its value is not predicted either.
- The open goal is to obtain those constants from lattice tension, without putting them in by hand.
- Success criterion: a number comparable to measurement, not fitted as input, and compatible with F1–F6.

## Where it sits

After [mass–energy](masa-energia.md), [gravity from underpressure](../apartados/08-gravedad-subpresion.md) and next to [F1–F6](../apartados/11-falsabilidad-F1-F6.md). Complements [Newton · Planck · Maxwell · Einstein](correlacion-newton-planck-maxwell-einstein.md). Console: [Simulation → F1–F6 · constants](../../../web/simulations/index.html#falsify).

## Development

### 1. Status table (honest)

![h · G · ℓ_P · status in TUPS](../../../web/img/illustrations/eq-constants-status.en.svg)

| Constant | In consensus | In TUPS today | Tag |
|----------|--------------|---------------|-----|
| $\ell_P$ | $\sqrt{\hbar G/c^{3}}\simeq 1{,}616\times10^{-35}\,\mathrm{m}$ | Cell size; lattice input | **Adopted** |
| $c$ | $299\,792\,458\,\mathrm{m/s}$ (SI definition) | $c\equiv\ell_P/\Delta\tau$; $\Delta\tau$ is **obtained** if $\ell_P$ and $c$ are fixed | Lattice definition + datum |
| $h$ / $\hbar$ | Action quantum; $E=h\nu$ | Identification $E=h\nu=\mathcal{T}_\gamma c^{2}$; appears in contrast formulas | **Used / matching** |
| $G$ | $6{,}674\times10^{-11}\,\mathrm{m}^{3}\mathrm{kg}^{-1}\mathrm{s}^{-2}$ | Newtonian form via $P_{\mathrm{esp}}$; Eq. 15 matches once $m_P^{2}=\hbar c/G$ | **Matching** |
| $\gamma$ (area) | Barbero–Immirzi-like in LQG | Free to fix empirically in TUPS | **Free** |
| $\kappa$, $\tau_{\mathrm{knot}}$ | — | Master-equation normalization; no proper value | **Pending** |

### 2. Contrast formulas (not derivations)

Planck length (consensus, adopted):

$$
\ell_P=\sqrt{\frac{\hbar G}{c^{3}}}
$$

![Planck length ℓ_P](../../../web/img/illustrations/eq-planck-length.en.svg)

*Contrast datum · not a TUPS validation.*

Master equation and light quantum (TUPS reading):

$$
E=\mathcal{T}\,c^{2},\qquad E=h\nu=\mathcal{T}_\gamma\,c^{2}
$$

![Planck quantum E = hν](../../../web/img/illustrations/eq-planck-quantum.en.svg)

*$h$ comes from consensus; TUPS adds the $\mathcal{T}$ reading.*

Newtonian gravity (matching; section 08):

$$
F_G=G\frac{\mathcal{T}_1\mathcal{T}_2}{r^{2}},\qquad m_P=\sqrt{\frac{\hbar c}{G}}
$$

![1/r² force (data)](../../../web/img/illustrations/eq-FG.en.svg)

*Substituting $m_P^{2}=\hbar c/G$ makes the identity algebraic — it does not compute $G$.*

### 3. Hypothetical pipeline to *explain* the value

![Hypothetical pipeline to explain values](../../../web/img/illustrations/eq-constants-pipeline.en.svg)

Proposed work order (open):

1. **Closed dynamics** of $\sigma_{ij}$ and baseline pressure $P_0$ on the 3D mesh (without inserting $G$).
2. Obtain an effective **$G_{\mathrm{eff}}$** as the $\mathcal{T}\leftrightarrow\nabla P$ coupling in the weak limit; compare to measured $G$.
3. Tie an **action quantum** $\hbar_{\mathrm{eff}}$ to cycle/lattice (action per update, phase per $\Delta\tau$, or a *computed* area spectrum).
4. Then $\ell_P=\sqrt{\hbar_{\mathrm{eff}} G_{\mathrm{eff}}/c^{3}}$ would cease to be an input — **if** the loop closes without fine-tuning forbidden by F1–F6.

Today the loop is **open**: $\ell_P$ and measured $c$ are fixed and the rest is re-expressed.

**Numeric lab (console · F1–F6 · h·G·ℓ_P):** kernel `runGeffLab` pins an under-pressure knot, relaxes graph Laplace (no $G$), fits $\delta P\approx -A/r$, and reports $G_{\mathrm{eff}}=A c^{2}/(2 P_0\mathcal{T})$ in $\ell_P=c=1$ units (where $G_{\mathrm{Newton}}\equiv 1$). That is the pipeline *method*, not a CODATA prediction; SI conversion with $a=\ell_P$ is circular.

### 4. Criterion that it “was explained”

- A number **without** putting $G$ or $h$ as primary fit data.
- Quantitative comparison to the measured value (at least a controlled order of magnitude; ideally % or better).
- Explicit dependence on lattice geometric parameters (disphenoid edges, $P_0$, …).
- Parameter region **excluded** by F1–F6 published.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| CODATA / SI | Source of the numerical values TUPS adopts |
| LQG ($\gamma$, $A(j)$ spectrum) | Contrast inspiration; $\gamma$ is not fixed in TUPS |
| GR + Newton | $G$ is an input; TUPS recovers the $1/r^{2}$ **form** schematically, not the value |
| QM / $E=h\nu$ | Consensus; TUPS reinterprets, does not derive $h$ |

## Falsifiability and risks

- Claiming that TUPS “explains $G$” or “explains $h$” **today** would be incorrect.
- Tautology risk: if $\mathcal{T}\equiv m$ and $G$ is inserted by hand, there is no new prediction.
- If the only way to match $G_{\mathrm{eff}}$ requires anisotropy or LIV already excluded (F1/F2/F6), that branch falls.

## References

- Report v3 §§2, 9, 11; appendix on $m_P$ matching.
- [02 · Quantization](../apartados/02-cuantizacion-area-volumen.md), [06 · Master equation](../apartados/06-ecuacion-maestra.md), [08 · Gravity](../apartados/08-gravedad-subpresion.md), [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
- [Mass–energy](masa-energia.md), [Newton · Planck · Maxwell · Einstein](correlacion-newton-planck-maxwell-einstein.md).
- Console: [F1–F6](../../../web/simulations/index.html#falsify).
