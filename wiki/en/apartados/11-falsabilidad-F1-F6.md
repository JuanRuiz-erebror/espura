---
id: ap-11
title: "11 · Falsifiability F1–F6"
status: complete
group: apartados
report: "§14"
defense: apartados/11-falsabilidad-F1-F6
demo: null
sims: "../../../web/simulations/index.html#falsify"
---

# 11 · Falsifiability F1–F6

> Status: formalized hypothesis (Espura / TUEP). It does not constitute empirical validation.

## The simple idea

An idea deserves to be called scientific only if it can be wrong in a testable way. This section lists **six tests (F1–F6)** on which TUEP could fail: if light were anisotropic, if the lattice left traces in gamma rays or interferometers, if gravitational waves had unexpected polarizations, if a gravitational-entanglement experiment did not fit, or if a rest frame were detected. Today **none** confirms the model: some are constraints it must evade, one is compatible by design, and another awaits experiment. This is the honest way to say how the hypothesis would fall.

## At a glance

- **Methodological core of the project:** six tests (F1–F6) on which the model could **fail**. Without them TUEP would be a narrative; with them it is, at the very least, a hypothesis exposed to refutation.
- **Each test is read in three columns:** what TUEP requires, what the current experimental status is, and what the consequence of failure would be.
- **Honest balance today:** none of the six tests **confirms** TUEP. F1–F3 and F6 are, at best, constraints the model must evade; F4 is compatible by design; F5 awaits experiment.
- **Priorities:** F1 and F6 (lattice frame / isotropy) are the most dangerous; F2 and F3 depend on lattice scattering calculations that have not yet been done.
- **Coherence program:** [effective Lorentz + $\sigma$](lorentz-efectivo-sigma.html) — parity lemma, P6–P6c, isotropic vacuum vs local unification regimes.
- **Differential predictions v1 (2026-12-01):** P1 (F2, quadratic Δt), P2 (F4, $|v_{\mathrm{GW}}-c|/c$ + $f_{\mathrm{scalar}}\approx 0$), P3 (F1, raw branch excluded / emergent $(\ell_P/\lambda)^2$). Referee brief + PDFs in `reports/scientific/` and `web/public/reports/`.
- **3D dispersion v1:** centrosymmetric couplings ⇒ $\omega(\mathbf{k})=\omega(-\mathbf{k})$ ⇒ **no linear LIV**; P1 reinforced (`Dispersion_3D_red_disfenoides_v1`). Chiral branch = controlled gap.
- **F3 / F5 v1:** P4–P4b (noise) and P5–P5b (BMV); PDFs under `web/public/reports/`.
- **F6 v1:** P6–P6c (effective Lorentz, SME/direction, Kuhn $\chi=0$); emergence is **hypothetical**, not a theorem; `F6_Lorentz_quiralidad_v1`.
- **Console:** [F1–F6](../../../web/simulations/index.html#falsify) tab with interactive models + contrast bounds + declared gaps; card [constants $h$, $G$, $\ell_P$](../contraste/constantes-h-G-ellP.md) (adopted / matching / pending).

## Where it sits on the path

It gathers the risk points left by earlier sections: isotropy and frame (06, 09), tensor and polarizations (07), gravity (08), entanglement (10). This is the "how it fails" thread. It prepares [12 · Limitations and contrast](12-limitaciones-contraste.md), which brings these tests together with the open problems and the final balance. Any public use should be read together with that closing.

## Development

### 1. Table F1–F6 (report v3, §14)

| # | Test | What TUEP requires | Current status |
|---|------|--------------------|----------------|
| **F1** | Isotropy of $c$ / modern Michelson–Morley | Zero residual anisotropy at low energy, or a quantitative bound | Isotropy verified with very high precision |
| **F2** | $\gamma$ dispersion from GRBs (Fermi-LAT) | $\omega(k)\approx ck$ up to extreme $E$, or delay $\propto E/E_P$ | Strong limits on simple dispersion |
| **F3** | Holometer / holographic noise | No detectable simple 2D/3D pixelation | Simple models excluded |
| **F4** | LIGO/Virgo: polarizations | Dominance of $h_+,h_\times$ (spin 2) | Compatible if $\sigma_{ij}$ includes shear |
| **F5** | BMV / gravitational entanglement | Prediction on entanglement entropy mediated by $P_{\mathrm{esp}}$ | Under experimental construction |
| **F6** | One-way speed of $c$ | Possible rest frame of the lattice | Not detected; **critical threat** to the model |

### 2. Test-by-test reading

**F1 — Isotropy of $c$.**
If space were a fixed lattice, light could travel at a different speed depending on its direction relative to the lattice. Experiments with optical resonators and descendants of Michelson–Morley have found no differences, with bounds of the order of $10^{-17}$ on $\Delta c/c$ (an order-of-magnitude value to be checked against the specific literature before citing it to the committee).
*For TUEP:* the lattice of tetragonal disphenoids is **not isotropic** by itself (edges of different lengths, e.g. $a:a:b$ with $b=a\sqrt2$ in the Kuhn construction). Isotropy must be **emergent** in the limit $\lambda\gg l_P$; if this is not shown, the model is excluded or forced into fine-tuning.
*Failure:* a nonzero anisotropy predicted by TUEP above the experimental bound ⇒ model falsified.

**F2 — GRB dispersion.**
If the lattice had granularity, photons of different energy from the same explosion would arrive with different delays. Fermi-LAT (e.g. GRB 090510) has set very demanding bounds: for linear effects in $E/E_P$ the bounds are of the order of the Planck energy or above.
*For TUEP:* the dispersion relation of the report (Eq. 7) is $\omega(k)=\tfrac{2c}{l_P}|\sin(kl_P/2)|$, so the group velocity is $v_g=c\cos(kl_P/2)\approx c\,[1-(kl_P)^2/8]$. The correction is **quadratic** in $E/E_P$, not linear. Differential prediction **P1:** $\Delta t\approx D(E/E_P)^{2}/(2c)$ ⇒ $\sim 3\times 10^{-19}\,\mathrm{s}$ at $31\,\mathrm{GeV}$ and $1\,\mathrm{Gpc}$ (vs $\sim 0.26\,\mathrm{s}$ if the effect were linear). Under Eq. 7 TUEP **trivially passes** F2 at the observed energies, and for the same reason F2 hardly discriminates. A linear term would appear only if the real 3D lattice introduces it; this must be **computed**, not assumed.
*Failure:* linear dispersion detected and not predicted, or absence of the dispersion predicted by the full 3D model.

**F3 — Holometer / holographic noise.**
Some models of "pixelated" space predict extra spatial noise in highly sensitive interferometers. The Holometer (Fermilab) has excluded simple models of this type.
*For TUEP:* the mesh is rigid and the dynamics occurs in tension states, not in positional fluctuations of the vertices ($\dot{x}_v=0$); there is no prediction of positional "jitter". This is an advantage with respect to F3, but it also means that **TUEP has not formulated which lattice signal to expect** at interferometer scale.
*Failure:* detection of noise compatible with a pixelation model that TUEP implies; today there is no quantitative prediction.

**F4 — LIGO/Virgo polarizations.**
The measured gravitational waves are quadrupolar (spin 2). The tensor $\sigma_{ij}$ includes modes $h_+,h_\times$, so they fit.
*For TUEP:* the compatibility is **built in when constructing $\sigma_{ij}$**; it is not an independent prediction. In addition, the hydrostatic part $P$ allows scalar waves (breathing mode): multi-detector observations favor tensor polarizations, so TUEP must explain why the scalar coupling is negligible.
*Failure:* significant detection of scalar/vector modes that cannot be suppressed, or disagreement with the GW waveform/speed.

**F5 — BMV / gravitational entanglement.**
These propose measuring whether two small masses in superposition become entangled solely through gravitational interaction (proposals by Bose et al. and Marletto–Vedral, 2017). Still in experimental preparation.
*For TUEP:* the report speaks of a "prediction mediated by $P_{\mathrm{esp}}$" but **does not specify it**. It must give a numerical result distinguishable from that of standard quantum gravity and from that of classical gravity.
*Failure:* an experimental result that contradicts the prediction, once formulated.

**F6 — One-way speed of $c$.**
A fixed lattice defines a possible "rest frame". Any speed of light that depends on absolute direction contradicts observed relativity.
*For TUEP:* this is the **critical threat**. An important point of rigor: the **one-way** speed of light cannot be measured independently of a clock-synchronization convention; Lorentz-type theories with a privileged frame are empirically equivalent to SR in what can be measured (the round-trip speed, F1). F6 therefore risks being **non-falsifiable in the strict sense** if TUEP reproduces the whole kinematics of SR exactly. The real falsifiability of TUEP then rests on F1/F2 and on Lorentz deviations (violation bounds), and not on detecting a privileged frame with a direct test.
*Failure:* detection of a preferred frame with real physical effects, or the impossibility of hiding it.

### 3. Rejection criterion (report §14)

> If it is unequivocally shown that **no lattice rest frame compatible with observed relativity exists** and that **no disphenoid dynamics can hide it without reproducing GR+QFT exactly**, then TUEP is reduced to a **pedagogical analogy** with no ontological value.

*Comment:* this criterion is honest but **hard to trigger** (it requires demonstrating a nonexistence). It is advisable to complement it with operational thresholds: if the full 3D model predicts an anisotropy/dispersion above a known experimental bound, TUEP is falsified in that branch of parameters.

### 4. Demand on the committee and the author

- The committee should demand **differential numerical predictions** before any endorsement.
- The author should publish, test by test, the numerical bound TUEP implies, the dependence on free parameters ($\alpha,\beta,\gamma$, etc.) and which region of parameter space is excluded.
- Prioritize **F1 and F6** (because that is where the model is most vulnerable and because the lattice defines a frame) and then F2/F3 (dispersion calculation in the 3D lattice), F4 (scalar coupling) and F5 (once a prediction exists).

### 5. Traffic-light summary

| Test | What exists today? | Comment |
|------|--------------------|---------|
| F1 | Strong constraint | Emergence of isotropy to be demonstrated |
| F2 | Strong constraint for linear models | Eq. 7 predicts an undetectable quadratic effect; weakly discriminating |
| F3 | Simple models excluded | No TUEP prediction of a signal |
| F4 | Compatible by design | Review the scalar mode |
| F5 | Experiment pending | TUEP prediction missing |
| F6 | Not detected; risk of strict non-falsifiability | Core of the Lorentz wall |

## Formulas

**Lattice limiting speed and master equation:**

$$
c\equiv\frac{l_P}{\Delta\tau},\qquad E=\mathcal{T}\,c^{2}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

**Dispersion relation of the face chain (Eq. 7), used in F2:**

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|,\qquad v_g=\frac{d\omega}{dk}=c\cos\!\Big(\frac{k\,l_P}{2}\Big)\approx c\Big[1-\frac{(k\,l_P)^{2}}{8}\Big]
$$

![Group velocity (data)](../../../web/img/illustrations/eq-vg.en.svg)

*Computed curve: v_g/c = cos(k ℓ_P/2).*

**Planck energy as a comparison scale:**

$$
E_P=\frac{\hbar c}{l_P},\qquad k\,l_P=\frac{E}{E_P}
$$

![Planck scale in dispersion](../../../web/img/illustrations/eq-dispersion-Ep.en.svg)

*k ℓ_P = E/E_P marks when the lattice ceases to look continuous.*

**Anisotropy of $c$ (quantity to be bounded in F1):**

$$
\frac{\Delta c}{c}=\frac{c(\hat{n}_1)-c(\hat{n}_2)}{c}
$$

![Effective isotropy of c](../../../web/img/illustrations/ax-5.en.svg)

*At low energy the lattice looks isotropic; F6 watches for anisotropies.*

**Stress tensor (F4):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+}&h_{\times}&0\\h_{\times}&P-h_{+}&0\\0&0&P\end{pmatrix}
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

**Local speed from underpressure (related to F1/F6 and gravity):**

$$
c_{\mathrm{local}}=\frac{c}{n(P)},\qquad n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}}}
$$

![Index n(P) (data)](../../../web/img/illustrations/eq-index-n.en.svg)

*n=√(P₀/P_esp) on the underpressure profile.*

Glossary: F1 isotropy of $c$; F2 GRB dispersion; F3 pixelation; F4 LIGO polarizations; F5 gravitational entanglement; F6 one-way speed of $c$.

## Mathematical model bank (console)

To **test what can be tested** without pretending validation, the simulation console has an **Empirical contrast · F1–F6** tab (`web/simulations/#falsify`) with:

| Test | Interactive model | Contrast layer | Explicit gap |
|------|-------------------|----------------|--------------|
| **F1** | Schematic residual \(\Delta c/c \propto (E/E_P)^2\) | Bound ~\(10^{-17}\) (resonators; order of magnitude) | \(\Delta c/c\) from the real 3D disphenoid mesh |
| **F2** | Eq. 7: \(v_g/c=\cos(k\ell_P/2)\); quadratic vs linear \(\Delta t\) | Fermi-LAT / GRB scale (the “Fermi bound”: an upper limit on delays, not a vote for TUEP) | Real 3D dispersion (linear term?) |
| **F3** | — | Holometer excluded simple pixelation | Tension-noise spectrum \(S(f)\) |
| **F4** | Scalar vs tensor fraction in \(\sigma_{ij}\) | Multi-detector preference for spin 2 (soft didactic bound) | Quantitative \(P_{\mathrm{esp}}\) coupling |
| **F5** | — | BMV experiment under construction | Numerical \(S_{\mathrm{ent}}[P_{\mathrm{esp}}]\) |
| **F6** | Lattice-frame sketch | Two-way bounds (F1) | Lorentz emergence / operational threshold |

**Correct reading:** TUEP curves are **formal hypotheses**; bounds are **consensus data** used as a wall. If a home prediction exceeds the bound → that branch is falsified. If there is no prediction → the gap is declared, not papered over.

Open: [Simulation → F1–F6](../../../web/simulations/index.html#falsify).

## Contrast scheme (how to decide)

$$
\text{TUEP prediction}\ \le\ \text{experimental bound}\ \Rightarrow\ \text{not excluded yet}
$$

![F1–F6 contrast scheme](../../../web/img/illustrations/f-scheme-validate.en.svg)

*Not a validation: “not excluded yet” ≠ “proven”. Without a numerical prediction there is no test.*

| Outcome | Means | Does not mean |
|---------|-------|---------------|
| Not excluded yet | Current reading sits under the bound | That TUEP is true |
| Cannot test yet | Own prediction missing | That the experiment “will go well” |
| Tension / fail | Prediction > bound, or open threat | A minor detail |

## Validation cards F1–F6

Each card fixes: **effect sought · observable · bound · TUEP prediction · failure rule · how to test**. Status: formalized hypothesis.

### F1 — Isotropy of \(c\)

![F1 · beams vs lattice axes](../../../web/img/illustrations/f-f1-iso.en.svg)

| Field | Content |
|-------|---------|
| Effect | \(\Delta c/c\) by direction relative to the lattice |
| Observable | Axis difference (optical resonators / modern MM) |
| Bound | \(\sim 10^{-17}\) (order of magnitude; cite exact refs for committee) |
| TUEP prediction | Must emerge \(\Delta c/c\approx 0\) for \(\lambda\gg\ell_P\); **3D calc missing** |
| Failure | Prediction above the bound → branch falsified |
| How | Rotate apparatus; hunt dipole/quadrupole tied to an absolute axis |

### F2 — GRB dispersion (Fermi bound)

![F2 · soft vs hard photon race](../../../web/img/illustrations/f-f2-grb.en.svg)

| Field | Content |
|-------|---------|
| Effect | Delay of hard vs soft photons from distant GRBs |
| Observable | \(\Delta t(E)\) (Fermi-LAT / future \(\gamma\) telescopes) |
| Bound | Ceiling on linear LIV \(\sim E_P\) or higher — **ceiling, not a vote for** |
| TUEP prediction | Eq. 7 → **quadratic** correction almost undetectable at GeV; 3D dispersion missing |
| Failure | Linear delay seen and unpredicted, or missing 3D-predicted delay |
| How | Compare arrivals vs energy and distance |

### F3 — Holometer / lattice noise

![F3 · interferometer · missing S(f)](../../../web/img/illustrations/f-f3-holo.en.svg)

| Field | Content |
|-------|---------|
| Effect | Extra noise from spacetime “pixelation” |
| Observable | Arm-correlated spectrum \(S(f)\) |
| Bound | Simple holographic-noise models excluded |
| TUEP prediction | **None** (\(\dot x_v=0\)); tension-noise \(S(f)\) still unformulated |
| Failure | Signal matching an \(S(f)\) that TUEP implies and mishandles |
| How | Measure correlated noise; compare to theoretical \(S(f)\) |

### F4 — LIGO/Virgo polarizations

![F4 · h₊/hₓ vs scalar breath](../../../web/img/illustrations/f-f4-ligo.en.svg)

| Field | Content |
|-------|---------|
| Effect | Non-tensor (scalar/vector) GW modes |
| Observable | Power fraction outside \(h_+\), \(h_\times\) |
| Bound | Strong spin-2 preference; soft didactic \(f_{\mathrm{scalar}}\lesssim 0.15\) |
| TUEP prediction | \(h_+\), \(h_\times\) by design in \(\sigma\); \(P\) coupling suppressed (**number pending**) |
| Failure | Significant unsuppressible scalar/vector modes |
| How | Multi-detector analysis (≥3); compare waveforms |

### F5 — Gravitational entanglement (BMV)

![F5 · two masses · entanglement?](../../../web/img/illustrations/f-f5-bmv.en.svg)

| Field | Content |
|-------|---------|
| Effect | Entanglement mediated only by gravity / \(P_{\mathrm{esp}}\) |
| Observable | Entanglement witness between two masses (BMV) |
| Bound | Experiment under construction — no operational bound today |
| TUEP prediction | **Unpublished**; need distinguishable \(S_{\mathrm{ent}}[P_{\mathrm{esp}}]\) |
| Failure | Outcome contradicting the prediction once fixed |
| How | Masses in superposition; non-classical correlations |

### F6 — Lattice rest frame

![F6 · preferred lattice frame](../../../web/img/illustrations/f-f6-frame.en.svg)

| Field | Content |
|-------|---------|
| Effect | Absolute lattice frame (discrete ether) |
| Observable | **Not** bare one-way \(c\) (sync); **direction-tied** physical effects |
| Bound | Observed SR + SME / F1–F2 bounds; frame undetected |
| TUEP prediction | **P6–P6c:** effective Lorentz $\varepsilon_L\lesssim A_L(\ell_P/\lambda)^2$; no lab axis; $\chi=0$ in Kuhn vacuum |
| Failure | SME/$\Delta c/c$ ≳ bound, $\chi\neq 0$ with odd signature, or emergence impossible |
| How | F1+SME+birefringence; note `F6_Lorentz_quiralidad_v1` (not one-way $c$ alone) |

**How F6 could be “shown” in practice:** (1) \(\Delta c/c\) or clock anisotropy with a cosmic axis; (2) SME direction coefficients ≠ 0 predicted by TUEP; (3) anisotropic 3D-lattice dispersion/birefringence; (4) non-kinematic frame effects that cannot be hidden in a rescaling to SR. A naive one-way-\(c\) test **is not enough**.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **Fermi-LAT, LIGO/Virgo, Holometer, optical resonators** | Real data that constrain the space of models. None has measured anything that **confirms** TUEP; the most that can be said is that TUEP is not (yet) excluded under certain hypotheses. |
| **Non-falsifiable theories** | Methodological contrast: a program that does not declare how it could fail is not testable science. F1–F6 are TUEP's minimal commitment, but the commitment is only worth something if numerical bounds are published. |
| **Lorentz violation (SME and related)** | General framework of bounds on violation of Lorentz invariance; it is the appropriate language to translate F1/F2/F6 into concrete limits. |
| **Lorentz–Poincaré theory** | Precedent of a privileged frame empirically indistinguishable from SR in kinematics; it illustrates why F6 is subtle. |
| **Quantum gravity programs (LQG, CDT, strings)** | They also face the difficulty of testing Planck-scale effects; TUEP is in neither a better nor a worse position *a priori*. |


## Falsifiability and risks

**The F1–F6 tests themselves are the failure criterion of this entry** (and of the whole model).

**Risks and open work:**

1. **Unpublished TUEP-specific bounds:** pending calculation (memory bank: *Differential numerical bounds F1–F6*).
2. **Prioritize F1 and F6:** define the lattice frame and demonstrate emergence of isotropy and of effective Lorentz invariance.
3. **F2 overvalued in the report:** Eq. 7 predicts a quadratic effect (out of reach); compute the linear term in the real 3D lattice or acknowledge that F2 does not discriminate.
4. **F3 without a prediction:** formulate which lattice signal (if any) would be expected.
5. **F4 by design:** study the scalar coupling of $P$ and compare it to limits on non-tensor polarizations.
6. **F5 without a prediction:** make precise the proposal mediated by $P_{\mathrm{esp}}$ and distinguish it from classical/standard quantum gravity.
7. **Weak rejection criterion:** add operational thresholds so that the criterion can actually be triggered.
8. **Communication:** never claim empirical validation; the question is what TUEP predicts that SM+GR do not, with numbers.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §14 (F1–F6 table and rejection criterion), §6.4 (Eq. 7), §10 (Eq. 12), §11 (Eq. 16); Appendix B.
- Defense memo: [`studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md`](../../../studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md).
- Michelson, A. A. & Morley, E. W. (1887); modern optical resonators (to be cited with an exact reference before formal use).
- Vasileiou, V. et al. / Fermi-LAT — constraints on Lorentz invariance violation.
- Abbott, B. P. et al. (LIGO/Virgo) — GW150914 and subsequent events.
- Fermilab Holometer Collaboration — searches for holographic noise (various).
- Bose, S. et al. (2017) and Marletto, C. & Vedral, V. (2017) — proposals for gravity-mediated entanglement.
- Related entries: [Axiom V](../axiomas/V-velocidad-c.md), [04 · Hertzian waves](04-ondas-hertzianas.md), [08 · Gravity](08-gravedad-subpresion.md), [09 · Dilation](09-dilatacion-mecanica.md), [10 · Correlations](10-correlaciones-cuanticas.md), [12 · Limitations](12-limitaciones-contraste.md).
