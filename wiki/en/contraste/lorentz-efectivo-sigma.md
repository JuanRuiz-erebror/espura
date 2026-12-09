---
id: ct-lorentz-sigma
title: "Effective Lorentz + σ · coherence route"
status: complete
group: contraste
report: "§10, §12, §15–16"
demo: tension
---

# Effective Lorentz + σ · coherence route

> Status: formalized hypothesis (TUPS). Not empirical validation. This page states the **programme** that connects the disphenoid lattice, effective isotropy and unification by tension; it does not claim that Lorentz or the Standard Model are derived from TUPS.

## The simple idea

TUPS’s fixed lattice **picks** a frame. Observed relativity requires that frame to stay invisible. The coherent way out is not to pretend the honeycomb is isotropic “because tetrahedra point every which way” (false: it is a crystal), but to show that at lengths much larger than the cell, tension dynamics behave as an effective medium with a single $c$ and no detectable lab axis — while the four forces are **local patterns** of the same tension, not four different vacua.

![Lorentz layers on the lattice](../../../web/img/illustrations/eq-lorentz-layers.en.svg)

## At a glance

- Homogeneity is not isotropy: the mesh is homogeneous, but at cell scale it still has preferred axes.
- With centrosymmetry there is no linear Lorentz violation; only even corrections and higher-order anisotropy.
- The Lorentz residual should fall as the square of (cell / wavelength); the contract runs through F1 and SME.
- The four forces would be local tension regimes on a vacuum that must stay isotropic.
- Status: partial lemmas and a programme; full 3D emergence and a quantitative SM remain open.

## Where it fits on the path

After [07 · Unification](07-unificacion-fuerzas.html), [09 · Dilation](09-dilatacion-mecanica.html), [c and relativity](velocidad-luz-relatividad.html) and [11 · F1–F6](11-falsabilidad-F1-F6.html). Complements [tetrahedra in QG](tetraedros-gravedad-cuantica.html) and [12 · Limitations](12-limitaciones-contraste.html). Canonical note: `reports/scientific/Ruta_Lorentz_efectivo_sigma_v1.md`.

## Development

### 1. Lorentz and unification on the same lattice

| Question | TUPS answer (hypothesis) |
|----------|--------------------------|
| How does a fixed lattice not break Lorentz? | **Effective** Lorentz at $\lambda\gg\ell_P$; ontological frame hidden under bounds |
| How do the forces unify? | Same disphenoids; different **regimes** of $\sigma_{ij}$ |

Coherence requires that the homogeneous vacuum choose no lab axis, and that the forces be excitations or defects on that vacuum — not anisotropic properties of the vacuum itself.

### 2. Layers

| Layer | Lorentz / isotropy | $\sigma$ / forces |
|-------|--------------------|-------------------|
| Ontology | Network frame affirmed | One substance |
| Geometry | Discrete cubic symmetry; $\chi=0$ | Shared faces |
| Dynamical vacuum | $\omega(\mathbf{k})=\omega(-\mathbf{k})$ | Balanced $P_0$ |
| Long-wavelength limit | P6 / Prop. 2 | Isotropic effective medium |
| Local | Directional perturbations OK | Knot, dipole, $\nabla P$, $h_{+}/h_{\times}$ |

### 3. Critical points with theoretical justification

**3.1 “Up/down” packing.**  
Not enough for continuous isotropy. Justification: crystal point group ≠ $SO(3)$. See [01 · Geometry](01-geometria-disfenoides.html).

**3.2 Parity lemma (no linear LIV).**  
If the link set is stable under $\mathbf{d}\to-\mathbf{d}$ with equal weights, $\Lambda(\mathbf{k})=\Lambda(-\mathbf{k})$ and only even powers of $k$ enter. Justification: Fourier algebra on a centred graph (3D dispersion note). Ties F2 (quadratic P1) to honeycomb geometry.

**3.3 Prop. 2 and sine-Gordon.**  
Cycle-budget quadrature reproduces $\sqrt{1-v^{2}/c^{2}}$; the cleaner bridge is the covariant continuum limit (Eq. 6 → sine-Gordon). Justification: solitons of that equation **do** dilate/contract with the Lorentz factor. Pending: prove it from the **3D** network.

**3.4 Isotropic vacuum vs force regimes.**  
A symmetric $\sigma_{ij}$ splits into trace ($P$), shear ($h_{+},h_{\times}$) and, with face flux, a vector sector. Minimal justification: representation split under the point group + isotropic limit. Does not derive the SM gauge group.

**3.5 Anti–fine-tuning criterion.**  
Residuals $\propto(\ell_P/\lambda)^{2}$ with geometry-fixed $A_L=\mathcal{O}(1)$; not one knob per SME bound.

### 4. Demonstrative chain

1. Kuhn/BCC + $\chi=0$  
2. $W(\mathbf{d})=W(-\mathbf{d})$ → parity lemma  
3. 3D dispersion → $c$ + $O((k\ell_P)^{2})$ + quartics  
4. Covariant continuum → Prop. 2 as symptom  
5. P6 / P6b / F1  
6. Prop. 1: four local regimes on isotropic vacuum  
7. Operational falsification: F1 + F2 + SME + $\chi$

## Formulas

**Effective dispersion (schema):**

$$
\omega(\mathbf{k})=c|\mathbf{k}|\left(
1-\frac{\alpha}{2}(\ell_P k)^{2}
+\beta\,\ell_P^{2}\frac{k_x^{4}+k_y^{4}+k_z^{4}}{k^{2}}+\cdots
\right)
$$

![Group velocity (data)](../../../web/img/illustrations/eq-vg.svg)

*The $k^{2}$ term is isotropic; anisotropy enters at higher order.*

**P6 contract:**

$$
\varepsilon_{\mathrm{L}}\;\lesssim\;A_L\left(\frac{\ell_P}{\lambda}\right)^{2},\qquad A_L=\mathcal{O}(1)
$$

**Prop. 2 (clocks):**

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}
$$

![Cycle budget (data)](../../../web/img/illustrations/eq-nu-v.svg)

## Contrast with accepted physics

| Line | Honest relation |
|------|-----------------|
| SR / Lorentz | Kinematic consensus; TUPS **recovers** it as a limit (open in 3D) |
| SME / LIV | Bound language for F1/F6; P6b |
| LQG / CDT | Avoid a rigid crystal; TUPS owns the risk and requires emergence |
| SM gauge | TUPS unification = organisation by $\sigma$; **not** a derived SM |

## Formalism gap (post-P6)

This is **not** a CSS or copy gap: theoretical work is missing.

1. **Full 3D emergence** of effective isotropy (Prop. 2 + fields) from the rigid lattice.  
2. **TUPS ↔ SME operator dictionary** with numerical thresholds, not only the P6 contract.  
3. Coefficients $A_*$, $\beta$, $A_L$ from real disphenoid geometry.  
4. Stability of $\chi=0$ in 3D vacuum (or a counterexample).

Until (1)–(4), effective Lorentz is an **emergence hypothesis with partial lemmas**, not a global theorem. See note `Ruta_Lorentz_efectivo_sigma_v1`.

## Falsifiability and risks

![Rigid crystal vs emergent isotropy](../../../web/img/illustrations/eq-crystal-lorentz.en.svg)

- Fail if $\Delta c/c$ or directional SME exceed bounds (F1/P6b).  
- Fail if linear LIV (breaks lemma / centrosymmetry).  
- Fail if $\chi\neq 0$ yields incompatible birefringence (P6c).  
- If only exact SR forever, F6 stops discriminating; weight falls on F1–F5 and internal coherence.  
- Unification without amplitudes/constants remains organisational ([12](12-limitaciones-contraste.html)).

## Next scene of the journey

Same \(c\) ≠ no-frame. Next: correlations and the sky.  
→ [10 · Correlations](10-correlaciones-cuanticas.html) · [CMB](cmb-cosmologia-red.html) · [journey](viaje-del-espacio.html)  
**Risk F#:** F6 (Lorentz emergence is not a theorem).

## References

- Notes `Ruta_Lorentz_efectivo_sigma_v1` · `F6_Lorentz_quiralidad_v1` · `Dispersion_3D_red_disfenoides_v1` · `Mecanica_red_disfenoides_v1` (v1.1: cluster→train, leapfrog $\omega$).
- Report v3.1 §6.5, §10, §12, §15–16.
- Simulation: console Planck · Elastic lattice / Bridges · Mechanics (`elasticMesh`; views ①②③, Eq. 6–exact IC). Shows $\psi$ propagation on a rigid lattice; it does **not** close 3D Lorentz or $A_L$.
- Wiki: [03](03-dinamica-tension.html) · [07](07-unificacion-fuerzas.html) · [09](09-dilatacion-mecanica.html) · [11](11-falsabilidad-F1-F6.html) · [c](velocidad-luz-relatividad.html) · [optics/dispersion](optica-dispersion.html).
