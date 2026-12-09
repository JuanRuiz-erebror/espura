---
id: ct-cmb
title: "CMB and lattice cosmology"
status: complete
group: contraste
report: "§15–16; referee §6"
demo: null
fig: ../img/illustrations/eq-cmb-lattice.svg
---

# CMB and lattice cosmology

> Status: formalized hypothesis (TUPS). The cosmic microwave background is **consensus data**; TUPS does **not** predict it today. This card fixes possible readings and the rigid-mesh wall.

## The simple idea

The microwave sky is almost uniform at ≈ 2.725 K, with wrinkles of one part in a hundred thousand. In accepted physics it is light decoupled after the Big Bang. In TUPS today, the honest move is to use it as an **isotropy bound** (with F1/F6) and to declare **lattice cosmology** an open program — not a result.

![CMB · bound · rigid lattice](../../../web/img/illustrations/eq-cmb-lattice.svg)

## At a glance

- Consensus: blackbody CMB, isotropic at leading order, anisotropies ~10⁻⁵, acoustic peaks, polarization.
- TUPS: **no** model of expansion, BBN or CMB spectrum ([entry 12](../apartados/12-limitaciones-contraste.md)).
- Minimal reading: CMB photons = free trains at \(c\) with microwave \(\nu\) (as in [everyday electromagnetism](electromagnetismo-cotidiano.md)).
- Do not identify \(P_0\) with \(T_{\mathrm{CMB}}\) (\(P_0\neq\) QFT vacuum).
- Lattice cosmology v1.8: D2 closed; P1–P5 kernel demo (1D ring, **PEDAGOGY** seal); not a Planck prediction.

## Where it fits

After [c and relativity](velocidad-luz-relatividad.md), [F1–F6](../apartados/11-falsabilidad-F1-F6.md) and [limitations §3.8](../apartados/12-limitaciones-contraste.md). Complements [LIGO](ligo-ondas-gravitatorias.md) and the [Lorentz route](lorentz-efectivo-sigma.md).

## Development

### 1. What must be reproduced (consensus)

| Observable | Order of magnitude / fact |
|------------|---------------------------|
| Temperature | \(T_0\approx 2.725\,\mathrm{K}\) |
| Spectrum | Blackbody to high precision |
| Isotropy | Kinematic dipole + intrinsic anisotropies \(\delta T/T\sim 10^{-5}\) |
| Peaks | Acoustic power spectrum (ΛCDM) |
| Polarization | E-modes; B-modes = open frontier |

None of these numbers comes from the disphenoid lattice today.

### 2. Three TUPS readings (hypothesis)

| Reading | Idea | Status |
|---------|------|--------|
| **A · Bound** | CMB isotropy squeezes a preferred mesh axis (F1/F6) | Already usable as a qualitative wall |
| **B · Free train** | CMB = a bath of trains at \(c\) in the Present | Compatible with the ontology; **no** \(T(\nu)\) or origin |
| **C · Lattice decoupling** | Dense epoch → later “last scattering” in \(P\), \(\sigma_{ij}\), \(\tau\) language | Needs lattice cosmology (open) |

Reading **A** invents no new dynamics. **B** and **C** are programs, not results.

### 3. Can lattice cosmology be developed?

**Yes, as a research program**, not as a closed chapter. Minimum conditions:

1. **Rigid mesh (\(\dot x_v=0\)) vs expansion.** Vertices do not move. “Expansion” cannot be node drag; it must be *effective*: e.g. an emergent scale \(a(\tau)\) read from wavelengths / train densities / mean pressure, without moving vertex geometry.
2. **Global Present.** A foliation \(\tau\in\mathbb{N}\) already privileges a “now”; that suits the CMB (a last-scattering sky) but clashes with standard SR unless Lorentz emerges at low energy (F6).
3. **Conservation and \(c\).** No information channel >\(c\); the CMB remains light at \(c\), not a “dragged medium”.
4. **Victory criterion.** At least one differential observable (e.g. a predicted deviation of the power spectrum, or a TUPS-specific anisotropy bound tied to lattice axes) — see report §16.

**Work order**

1. ~~CMB as isotropy bound ↔ F1/F6~~ (this card).
2. ~~Define effective \(a(\tau)\)~~ — note [`Cosmologia_red_escala_efectiva_v1`](../../../public/reports/Cosmologia_red_escala_efectiva_v1.md) (§5 below).
3. ~~Decoupling sketch~~ — qualitative in the same note (§6 below).
4. ~~Dilution + ansatz \(H^2=\kappa^2\hat\rho\)~~ — note v1.1 (§7 below); D2 microfoundation **open**.
5. ~~Schematic \(\Gamma_{\mathrm{int}}\) + \(\tau_{\mathrm{dec}}\)~~ — note v1.2 (§6).
6. ~~D2a \(E_B[\psi]\) + logistic \(f_e(a)\)~~ — note v1.3 (§8).
7. ~~D2b R1/R2 dilution~~ — note v1.4 (§9).
8. ~~D2c \(\mathbf{k}\to0\) does not give \(H^2\propto\rho\)~~ — note v1.5 (§10).
9. ~~D2d free \(\kappa_H\) + D2 balance~~ — note v1.6 (§11).
10. ~~P1–P5 program toward \(C_\ell\)~~ — note v1.7 (§12).
11. ~~Numerical P1–P5 demo (kernel)~~ — note v1.8 (§13).
12. 2D sphere / lattice \(f_e\) / new global constraint — **open**.

### 4. What not to do

- Claim TUPS “explains” the CMB or the acoustic peaks.
- Equate \(P_0\) or lattice vacuum energy with \(T_{\mathrm{CMB}}\) or the cosmological constant.
- Treat console visualizations as cosmological evidence.

### 5. Effective scale \(a(\tau)\) (note v1)

![effective a(τ) · fixed vertices](../../../web/img/illustrations/eq-a-tau-effective.svg)

With \(\dot x_v=0\), the operational length of an \(N\)-step lattice path is

$$
L(\mathcal{P},\tau)=a(\tau)\,\chi(\mathcal{P})\,\ell_P,
\qquad \chi=N_{\mathrm{steps}}.
$$

Vertices do not move: \(\chi\) is comoving. \(a(\tau)\) rescales the physical **reading** (train wavelength, densities). Convention: \(a(\tau_0)=1\) “today”.

| Reading | Sketch |
|---------|--------|
| Wave | \(\lambda_{\mathrm{op}}=a\,\lambda_{\mathrm{com}}\) |
| Train density | \(n_\gamma\propto a^{-3}\) (if number is conserved in a comoving volume) |
| Radiation | \(\rho_\gamma\propto a^{-4}\) if \(E\propto 1/\lambda_{\mathrm{op}}\) |
| Redshift | \(1+z=a_{\mathrm{obs}}/a_{\mathrm{em}}\) |

Flight time at \(c\) across \(\chi\) cells remains \(\Delta\tau=\chi\) cycles: \(c\equiv\ell_P/\Delta\tau\) is not broken.

### 6. Decoupling and \(\Gamma_{\mathrm{int}}\) (v1.2)

$$
\Gamma_{\mathrm{int}}=n_{e,\mathrm{op}}\,\sigma_{\mathrm{eff}}\,c,
\qquad
n_{e,\mathrm{op}}=f_e\,n_{m,\mathrm{op}}\propto a^{-3},
\qquad
\tau_{\mathrm{dec}}:\ \Gamma_{\mathrm{int}}(a)=H(a).
$$

\(\hat\sigma=\sigma_{\mathrm{eff}}/\ell_P^2\) = one geometric parameter; \(f_e(a)\) = schematic input (lattice recombination **not** derived). After decoupling: frozen comoving pattern + redshift \(1/a_{\mathrm{dec}}\).  
**No** \(T_{\mathrm{CMB}}\) or \(C_\ell\) from this alone.

### 7. Dilution and \(\dot a\) (v1.1)

**D0 · Bookkeeping** (given \(a\)): trains \(\rho_\gamma\propto a^{-4}\); knots \(\rho_m\propto a^{-3}\) if comoving numbers are conserved.

**D1 · Closure ansatz** (*pedagogy* after D2c; *not* a lattice theorem):

$$
H(\tau)^2=\kappa_H^2\big(\hat\rho_\gamma+\hat\rho_m\big),
\qquad
\hat\rho_i=\rho_i/\rho_0,
\qquad
H=\frac{a(\tau+1)-a(\tau)}{a(\tau)}.
$$

Knob \(\kappa_H\) (≠ leapfrog \(\kappa_{\mathrm{LF}}\)); \(P_0,\rho_0\) = mechanical vacuum — **not** \(T_{\mathrm{CMB}}\) or \(\Lambda\).

**D2 · Microfoundation (closed in v1.6):** D2a–b numerator/\(a^{-n}\); D2c no Friedmann; D2d free \(\kappa_H\). No elastic microfoundation of \(H\).

Operational chain: \(a\to H_{\mathrm{ansatz}}\to\Gamma_{\mathrm{int}}\to\tau_{\mathrm{dec}}\).

### 8. D2a and \(f_e(a)\) (v1.3)

![D2a · E_B energy on a fixed block](../../../web/img/illustrations/eq-e-psi-block.svg)

$$
E_B[\psi]=\sum_i\tfrac12(\Delta_\tau\psi_i)^2+\sum_{\langle ij\rangle}\tfrac14\kappa(\psi_j-\psi_i)^2,
\qquad
\hat\rho_\psi=\frac{E_B}{N\rho_0}.
$$

\(P_0\) = stiffness, **not** \(\rho_\Lambda\) or \(T_{\mathrm{CMB}}\).  
\(f_e(a)=f_\infty+(f_0-f_\infty)/(1+e^{(a-a_\star)/w})\) = declared input (not lattice recombination). Algebraic \(\Gamma_{\mathrm{int}}=H\) example in the note — **not** \(z\sim1100\).

### 9. D2b · dilution under \(a\) (v1.4)

![D2b · R1 and R2 readings](../../../web/img/illustrations/eq-d2b-dilution.svg)

Eq. 6 does **not** know \(a\). With \(V_{\mathrm{op}}=a^3 N\):

| Rule | Result |
|------|--------|
| R1 · volume only | \(\rho\propto a^{-3}\) — OK for knots; **not enough** for radiation |
| R2 · + redshift \(E\propto a^{-1}\) | \(\rho_\gamma\propto a^{-4}\) — consistent with D0; **not** from leapfrog alone |
| R3 · rescaling \(\psi\) by hand | Discouraged (§16) |

### 10. D2c · \(\mathbf{k}=0\) mode (v1.5)

![D2c · k→0 does not give Friedmann](../../../web/img/illustrations/eq-d2c-k0.svg)

Linear continuum: \(\partial_\tau^2\bar\psi=0\). Homogeneous sine-Gordon: pendulum in \(\bar\psi\). Local gravity (Eq. 13–14) ≠ cosmological constraint.  
**Verdict:** do not claim “Friedmann from disphenoids” via Eq. 6; D1 remains a one-knob pedagogical ansatz.

### 11. D2d and balance (v1.6)

![D2d · κ_H ≠ κ_LF](../../../web/img/illustrations/eq-d2d-kappa.svg)

\(\kappa_{\mathrm{LF}}\approx 0.2\,c^2\) = graph CFL coupling. \(\kappa_H\) = knob in \(H^2=\kappa_H^2\hat\rho\) — **free** \(\mathcal{O}(1)\); demos \(\kappa_H=1\). No unique geometric value. D2a–d map **closed**.

### 12. Program toward \(C_\ell\) (v1.7)

![P1–P5 toward C_ℓ](../../../web/img/illustrations/eq-cl-program.svg)

| Step | Idea |
|------|------|
| P1 | ICs for \(\delta_m,\delta_\gamma\) (input; no TUPS inflation) |
| P2 | Coupled fluid while \(\Gamma_{\mathrm{int}}\gg H\) |
| P3 | Project onto the \(\chi_{\mathrm{dec}}\) sphere at \(\tau_{\mathrm{dec}}\) |
| P4 | Transfer → \(C_\ell\) |
| P5 | Differential contrast / F1 bound (§16) |

**No** peak prediction or Planck \(C_\ell\).

### 13. Kernel P1–P5 demo (v1.8)

`runPerturbDemo` in `simulations/tuep-kernel` (`cosmosPerturb.js`): 1D ring, \(c_s=1/\sqrt{3}\), \(a_{\mathrm{dec}}\) from \(\Gamma_{\mathrm{int}}=H\), ring Fourier \(C_\ell\). Seal **PEDAGOGY** — not a sphere, not a data fit.

```bash
cd simulations/tuep-kernel && npm test
```

Full note: [`Cosmologia_red_escala_efectiva_v1.md`](../../../public/reports/Cosmologia_red_escala_efectiva_v1.md) (v1.8).

## Contrast and falsifiability

| Claim | Register |
|-------|----------|
| There is a ≈ 2.7 K nearly isotropic microwave background | **Consensus** (data) |
| That background is decoupled light in ΛCDM | **Consensus** (model) |
| In TUPS, CMB photons are trains at \(c\) | **Hypothesis** of translation |
| TUPS predicts \(T_0\) or \(C_\ell\) | **False today** (gap) |
| CMB isotropy bounds a detectable mesh axis | **Bound** useful for F1/F6 |
| Closed lattice cosmology | **Open** |

*Cosmological failure of the branch:* impossibility of defining effective expansion without breaking \(\dot x_v=0\) or F1/F6; or a lattice anisotropy prediction above CMB/SME.

## Next scene of the journey

The CMB squeezes isotropy; now the fall wall.  
→ [11 · Falsifiability F1–F6](11-falsabilidad-F1-F6.html) · [journey](viaje-del-espacio.html)  
**Risk F#:** F1 / F6; \(a(	au)\) cosmology open.

## References

- Note v1.8: [`Cosmologia_red_escala_efectiva_v1.md`](../../../public/reports/Cosmologia_red_escala_efectiva_v1.md).
- Scientific General Report §15–16; referee brief §6 (cosmology open).
- Wiki: [12 · Limitations](../apartados/12-limitaciones-contraste.md) · [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md) · [c and relativity](velocidad-luz-relatividad.md).
- Consensus: CMB measurements (COBE/WMAP/Planck) — cite papers for committee; here only the frame.
