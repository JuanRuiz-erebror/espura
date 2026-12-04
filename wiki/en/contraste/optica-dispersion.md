---
id: ct-optica
title: "Continuous optics vs discrete network"
status: complete
group: contraste
report: "§6.4, §7, §14"
demo: wave
fig: ../img/illustrations/q-discrete.svg
---

# Continuous optics vs discrete network

> Status: formalized hypothesis (PureSpace / TUPS). Not empirical validation.

## The simple idea

Optics and QED treat the vacuum as continuous at the scales we measure: light travels with no detectable anomalous dispersion. TUPS asserts a lattice with a Planck step. At wavelengths much larger than that step, the lattice must *look* continuous; near the step a Bragg cutoff appears. Criterion F2 (GRB / Fermi-LAT) strongly bounds any linear dispersion; under the report’s Eq. 7 the correction is quadratic and, at GeV, tiny.

## At a glance

- Consensus: in vacuum, $\omega\approx ck$ with no anomalous dispersion at accessible scales.
- TUPS: a discrete lattice that must look continuous far from the Planck scale.
- Effective Maxwell and massless photons must be recovered in the long-wavelength limit.
- F2 bounds linear dispersion; under Eq. 7 the GeV effect is undetectable today.

## Development

### 1. Definitions (consensus)

| Concept | Accepted physics |
|---------|------------------|
| Vacuum dispersion | $\omega=ck$ (massless photon) |
| GRB | Bounds on $\Delta t(E)$ between photons |
| Optics | Index $n\approx1$ in vacuum; no low-energy vacuum birefringence |

### 2. Definitions (TUPS)

| Concept | Hypothesis |
|---------|------------|
| Cell | Disphenoid of scale $\ell_P$ |
| Light | Dipolar train of $\sigma_{ij}$ (section 04) |
| Continuum limit | $\lambda\gg\ell_P$ |
| Cutoff | $\lambda\sim 2\ell_P$ (network Bragg) |

### 3. Why the lattice is unseen at GeV

If there is a lattice, why does light not disperse visibly? PureSpace answers:

1. The relation $\omega(k)=\frac{2c}{\ell_P}|\sin(k\ell_P/2)|$ gives $v_g\approx c[1-(k\ell_P)^2/8]$.
2. For $E\sim\mathrm{GeV}$, $E/E_P\sim10^{-19}$ ⇒ correction $\sim10^{-37}$: **undetectable** with current F2.
3. Thus F2 barely discriminates today; the open work is computing the **real 3D** dispersion of the tetragonal lattice (crystal anisotropy).

## Formulas

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|
$$

![Lattice dispersion (data)](../../../web/img/illustrations/eq-dispersion.en.svg)

*Computed ω(k) vs ck.*

$$
v_g=\frac{\partial\omega}{\partial k}=c\cos\frac{k\ell_P}{2}
\approx c\left(1-\frac{(k\ell_P)^{2}}{8}+\cdots\right)
$$

![Group velocity (data)](../../../web/img/illustrations/eq-vg.en.svg)

*Computed curve: v_g/c = cos(k ℓ_P/2).*

**Continuous-optics condition:**

$$
k\ell_P\ll 1\quad\Leftrightarrow\quad\lambda\gg\ell_P
$$

![Long-wave limit ω ≃ ck](../../../web/img/illustrations/eq-dispersion-long.en.svg)

*kℓ_P≪1 regime of the same ω(k) curve.*

**Accumulated delay (sketch, path $L$):**

$$
\Delta t\sim\frac{L}{c}\cdot\frac{(k\ell_P)^{2}}{8}
\quad\text{(order of magnitude under Eq. 7)}
$$

![Scale marker for lattice continuum](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*k ℓ_P = E/E_P marks when the lattice ceases to look continuous.*

## Contrast with accepted physics

| Line | Honest relation |
|------|-----------------|
| QED / vacuum optics | $\omega=ck$; TUPS must recover it at low $k$ |
| Fermi-LAT / GRB | Strong bounds on linear dispersion; TUPS (Eq. 7) is quadratic |
| Network vs continuum | Hypothesis of granularity hideable at human scales |
| Standard Model | Does not include $\ell_P$ in the low-energy effective Lagrangian |

## Falsifiability and risks

- **F2:** if a 3D calculation predicts a linear term or optical anisotropy above bounds ⇒ falsification.
- **F1:** birefringence / $c$ anisotropy from the tetragonal network.
- Do not claim “the network is already proven by optics”.

## References

- Report v3 §6.4, §7, §14; [03 · Dynamics](../apartados/03-dinamica-tension.md); [04 · Waves](../apartados/04-ondas-hertzianas.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md); [effective Lorentz + $\sigma$](lorentz-efectivo-sigma.html) (parity lemma / P6).
