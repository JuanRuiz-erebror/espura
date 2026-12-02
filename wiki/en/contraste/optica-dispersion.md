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

> Status: formalized hypothesis (Espura / TUEP). Does not constitute empirical validation.

## At a glance

- Accepted optics and QED treat the vacuum as **continuous** at accessible scales: $\omega\approx ck$ with no detectable anomalous dispersion.
- TUEP asserts a network with step $\ell_P$: at $\lambda\gg\ell_P$ it must **look** continuous; near $\lambda\sim\ell_P$ a Bragg cutoff / lattice dispersion appears.
- Consistency with the Standard Model / QED: recover effective Maxwell and massless photons in the long-wavelength limit.
- Criterion **F2** (GRB / Fermi-LAT): any linear dispersion in $E/E_P$ is strongly bounded; under the report’s Eq. 7 the correction is **quadratic** and tiny at GeV.

## Development

### 1. Definitions (consensus)

| Concept | Accepted physics |
|---------|------------------|
| Vacuum dispersion | $\omega=ck$ (massless photon) |
| GRB | Bounds on $\Delta t(E)$ between photons |
| Optics | Index $n\approx1$ in vacuum; no low-energy vacuum birefringence |

### 2. Definitions (TUEP)

| Concept | Hypothesis |
|---------|------------|
| Cell | Disphenoid of scale $\ell_P$ |
| Light | Dipolar train of $\sigma_{ij}$ (section 04) |
| Continuum limit | $\lambda\gg\ell_P$ |
| Cutoff | $\lambda\sim 2\ell_P$ (network Bragg) |

### 3. How the gap is closed

The gap would be: “if there is a network, light disperses and it shows”. Espura answers:

1. The relation $\omega(k)=\frac{2c}{\ell_P}|\sin(k\ell_P/2)|$ gives $v_g\approx c[1-(k\ell_P)^2/8]$.
2. For $E\sim\mathrm{GeV}$, $E/E_P\sim10^{-19}$ ⇒ correction $\sim10^{-37}$: **undetectable** with current F2.
3. Thus F2 barely discriminates today; the open work is computing the **real 3D** dispersion of the tetragonal network (crystal anisotropy).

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

$$
k\ell_P\ll 1\quad\Leftrightarrow\quad\lambda\gg\ell_P
$$

![Long-wave limit ω ≃ ck](../../../web/img/illustrations/eq-dispersion-long.en.svg)

*kℓ_P≪1 regime of the same ω(k) curve.*

$$
\Delta t\sim\frac{L}{c}\cdot\frac{(k\ell_P)^{2}}{8}
\quad\text{(order of magnitude under Eq. 7)}
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*k ℓ_P = E/E_P marks when the lattice ceases to look continuous.*

## Contrast with the accepted

| Line | Honest relation |
|------|-----------------|
| QED / vacuum optics | $\omega=ck$; TUEP must recover it at low $k$ |
| Fermi-LAT / GRB | Strong bounds on linear dispersion; TUEP (Eq. 7) is quadratic |
| Network vs continuum | Hypothesis of granularity hideable at human scales |
| Standard Model | Does not include $\ell_P$ in the low-energy effective Lagrangian |

## Falsifiability and risks

- **F2:** if a 3D calculation predicts a linear term or optical anisotropy above bounds ⇒ falsification.
- **F1:** birefringence / $c$ anisotropy from the tetragonal network.
- Do not claim “the network is already proven by optics”.

## References

- Report v3 §6.4, §7, §14; [03 · Dynamics](../apartados/03-dinamica-tension.md); [04 · Waves](../apartados/04-ondas-hertzianas.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md); [effective Lorentz + $\sigma$](lorentz-efectivo-sigma.html) (parity lemma / P6).
