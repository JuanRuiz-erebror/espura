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

> Status: formalized hypothesis (TUPS). It does not constitute empirical validation.

## The simple idea

An idea deserves to be called scientific only if it can be wrong in a testable way. This section lists **six tests (F1–F6)** on which TUPS could fail: if light were anisotropic, if the lattice left traces in gamma rays or interferometers, if gravitational waves had unexpected polarizations, if a gravitational-entanglement experiment did not fit, or if a rest frame were detected.

Today **none** confirms the model: some are constraints it must evade, one is compatible by design, and another awaits experiment. This is the honest way to say how the hypothesis would fall.

## At a glance

- Methodological core of the project: six tests on which the model could **fail**. Without them TUPS would be a narrative; with them it is, at the very least, a hypothesis exposed to refutation.
- Each test is read in three columns: what TUPS requires, what the current experimental status is, and what the consequence of failure would be.
- Honest balance today: none of the six **confirms** TUPS. F1–F3 and F6 are, at best, constraints the model must evade; F4 is compatible by design; F5 awaits experiment.
- Priorities: F1 and F6 (lattice frame / isotropy) are the most dangerous; F2 and F3 depend on dispersion calculations that have not yet been done.
- Coherence program: [effective Lorentz + σ](lorentz-efectivo-sigma.html) — parity lemma, isotropic vacuum versus local regimes.
- There are notes on differential predictions (P1–P6) and an interactive console: [F1–F6](../../../web/simulations/index.html#falsify) tab. Constants card: [\(h\), \(G\), \(\ell_P\)](../contraste/constantes-h-G-ellP.md).

## Where it sits on the path

It gathers the risk points left by earlier sections: isotropy and frame (06, 09), tensor and polarizations (07), gravity (08), entanglement (10). This is the “how it fails” thread.

It prepares [12 · Limitations and contrast](12-limitaciones-contraste.md), which brings these tests together with the open problems and the final balance. Any public use should be read together with that closing.

## Development

### 1. Table F1–F6 (report v3, §14)

| # | Test | What TUPS requires | Current status |
|---|------|--------------------|----------------|
| **F1** | Isotropy of \(c\) / modern Michelson–Morley | Zero residual anisotropy at low energy, or a quantitative bound | Isotropy verified with very high precision |
| **F2** | \(\gamma\) dispersion from GRBs (Fermi-LAT) | Nearly linear dispersion up to extreme energies, or a quadratic delay in \(E/E_P\) | Strong limits on simple dispersion |
| **F3** | Holometer / holographic noise | No detectable simple 2D/3D pixelation | Simple models excluded |
| **F4** | LIGO/Virgo: polarizations | Dominance of spin-2 modes | Compatible if the stress map includes shear |
| **F5** | BMV / gravitational entanglement | Prediction on entanglement entropy mediated by spatial pressure | Under experimental construction |
| **F6** | One-way speed of \(c\) | Possible rest frame of the lattice | Not detected; **critical threat** to the model |

### 2. Test-by-test reading

**F1 — Isotropy of \(c\).**
If space were a fixed lattice, light could travel at a different speed depending on its direction relative to the lattice. Experiments with optical resonators and descendants of Michelson–Morley have found no differences, with bounds of the order of \(10^{-17}\) on \(\Delta c/c\) (an order-of-magnitude value to be checked against the specific literature before citing it to the committee).

*For TUPS:* the lattice of tetragonal disphenoids is **not isotropic** by itself. Isotropy must be **emergent** in the limit of lengths large compared with Planck; if this is not shown, the model is excluded or forced into fine-tuning.

*Failure:* predicted anisotropy above the experimental bound ⇒ model falsified.

**F2 — GRB dispersion.**
If the lattice had granularity, photons of different energy from the same explosion would arrive with different delays. Fermi-LAT has set very demanding bounds: for linear effects in \(E/E_P\) the bounds are of the order of the Planck energy or above.

*For TUPS:* the dispersion relation of the report (Eq. 7) gives a **quadratic** correction in \(E/E_P\), not linear. Under that equation TUPS **trivially passes** F2 at the observed energies, and for the same reason F2 hardly discriminates. A linear term would appear only if the 3D lattice introduces it; this must be **computed**, not assumed.

*Failure:* linear dispersion detected and not predicted, or absence of the dispersion predicted by the full 3D model.

**F3 — Holometer / holographic noise.**
Some models of “pixelated” space predict extra spatial noise in highly sensitive interferometers. The Holometer (Fermilab) has excluded simple models of this type.

*For TUPS:* the mesh is rigid and the dynamics occurs in tension states, not in positional fluctuations of the vertices; there is no prediction of positional “jitter”. This is an advantage with respect to F3, but it also means that **TUPS has not formulated which lattice signal to expect** at interferometer scale.

*Failure:* detection of noise compatible with a pixelation model that TUPS implies; today there is no quantitative prediction.

**F4 — LIGO/Virgo polarizations.**
The measured gravitational waves are quadrupolar (spin 2). The stress map includes shear modes, so they fit.

*For TUPS:* the compatibility is **built in when constructing the map**; it is not an independent prediction. In addition, the hydrostatic part allows scalar waves (breathing mode): multi-detector observations favor tensor polarizations, so TUPS must explain why the scalar coupling is negligible.

*Failure:* significant detection of scalar/vector modes that cannot be suppressed, or disagreement with the GW waveform/speed.

**F5 — BMV / gravitational entanglement.**
These propose measuring whether two small masses in superposition become entangled solely through gravitational interaction (proposals by Bose et al. and Marletto–Vedral, 2017). Still in experimental preparation.

*For TUPS:* the report speaks of a “prediction mediated by spatial pressure” but **does not specify it**. It must give a numerical result distinguishable from that of standard quantum gravity and from that of classical gravity.

*Failure:* an experimental result that contradicts the prediction, once formulated.

**F6 — Lattice rest frame (not bare “measure \(c\)”).**
A fixed lattice defines a possible “rest frame”. Any *detectable wind* of light relative to that frame contradicts observed relativity.

*For TUPS:* this is the **critical threat**, but the didactic (and console) nuance matters:

1. **Both labs reading the same \(c\) does not deny a hidden frame.** If the moving observer’s rods and clocks scale with \(\beta\) (\(\nu/\nu_0\), \(L/L_0\)), both labs can still *read* \(c\) even with a mesh rest frame (neo-Lorentzian / P6 reading). What the laboratory kills is a **detectable wind**: frozen instruments (ignore \(\beta\)) → forward \(\neq\) back.
2. **Doppler ≠ a change of \(c\).** From the rest lab, ship light looks compressed *ahead* of the motion (blue) and stretched *behind* (red); wavefronts still expand at \(c\). That is a frequency shift, not two propagation speeds.
3. **Naive one-way \(c\) is not enough.** One-way speed depends on clock synchronization; Lorentz-type theories with a privileged frame can be empirically equivalent to SR in what is measurable (round-trip ≈ F1). Operational F6 falsifiability runs through **F1 / SME / birefringence / direction signatures**, not through eyeballing a lamp at \(0.99c\).

*Console (hypothesis / didactic):* two views — **rest-lab eyes** (Doppler pattern at constant \(c\)) and **both labs** (isotropic waves at the same \(c\), no Doppler drawing). Open [F1–F6 · F6](../../../web/simulations/index.html#falsify).

*Failure:* detection of a preferred frame with real physical effects (SME/\(\Delta c/c\), \(\chi\neq 0\), …), or the impossibility of hiding it without reproducing GR+QFT exactly.

### 3. Rejection criterion (report §14)

> If it is unequivocally shown that **no lattice rest frame compatible with observed relativity exists** and that **no disphenoid dynamics can hide it without reproducing GR+QFT exactly**, then TUPS is reduced to a **pedagogical analogy** with no ontological value.

*Comment:* this criterion is honest but **hard to trigger** (it requires demonstrating a nonexistence). It is advisable to complement it with operational thresholds: if the full 3D model predicts an anisotropy or dispersion above a known experimental bound, TUPS is falsified in that branch of parameters.

### 4. Demand on the committee and the author

- The committee should demand **differential numerical predictions** before any endorsement.
- The author should publish, test by test, the numerical bound TUPS implies, the dependence on free parameters and which region of parameter space is excluded.
- Prioritize **F1 and F6** (where the model is most vulnerable) and then F2/F3 (dispersion calculation in the 3D lattice), F4 (scalar coupling) and F5 (once a prediction exists).

### 5. Traffic-light summary

| Test | What exists today? | Comment |
|------|--------------------|---------|
| F1 | Strong constraint | Emergence of isotropy to be demonstrated |
| F2 | Strong constraint for linear models | Eq. 7 predicts an undetectable quadratic effect; weakly discriminating |
| F3 | Simple models excluded | No TUPS prediction of a signal |
| F4 | Compatible by design | Review the scalar mode |
| F5 | Experiment pending | TUPS prediction missing |
| F6 | P6 contracts published; threat remains | Contract via F1/SME; one-way \(c\) is not enough |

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

**Anisotropy of \(c\) (quantity to be bounded in F1):**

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

Glossary: F1 isotropy of \(c\); F2 GRB dispersion; F3 pixelation; F4 LIGO polarizations; F5 gravitational entanglement; F6 one-way speed of \(c\).

## Mathematical model bank (console)

To **test what can be tested** without pretending validation, the simulation console has an **Empirical contrast · F1–F6** tab (`web/simulations/#falsify`) with:

| Test | Interactive model | Contrast layer | Explicit gap |
|------|-------------------|----------------|--------------|
| **F1** | P3: raw branch ∼ 0.17 (excluded); emergence \(A_*(\ell_P/\lambda)^2\) | Bound ~\(10^{-17}\) (resonators; order of magnitude) | 3D calculation of \(A_*\) from disphenoids |
| **F2** | P1 / Eq. 7: \(\Delta t=D(E/E_P)^2/(2c)\) vs linear | Fermi-LAT / GRB scale (ceiling on linear; not a vote for) | 3D dispersion (linear term?) |
| **F3** | P4 \(S_x=0\); P4b \(S_L\lesssim\ell_P^4/(c L)\) | Holometer excluded simple pixelation | Exact geometric prefactor |
| **F4** | Scalar vs tensor fraction in \(\sigma_{ij}\) | Multi-detector preference for spin 2 (soft didactic bound) | Quantitative coupling of spatial pressure |
| **F5** | P5 \(\phi=Gm_1m_2\tau/(\hbar d)\); P5b \((\ell_P/d)^2\) | BMV experiment under construction | Discriminate vs other QG at LO |
| **F6** | Demo: same \(c\) ≠ no-frame; Doppler (rest) vs isotropic (both labs); P6 \(\varepsilon_L\); P6b SME; P6c \(\chi=0\) | F1 / SME bounds | Fine demonstration of emergence / \(A_L\) |

**Correct reading:** TUPS curves are **formal hypotheses**; bounds are **consensus data** used as a wall. If a home prediction exceeds the bound → that branch is falsified. If there is no prediction → the gap is declared, not papered over.

Open: [Simulation → F1–F6](../../../web/simulations/index.html#falsify).

## Contrast scheme (how to decide)

$$
\text{TUPS prediction}\ \le\ \text{experimental bound}\ \Rightarrow\ \text{not excluded yet}
$$

![F1–F6 contrast scheme](../../../web/img/illustrations/f-scheme-validate.en.svg)

*Not a validation: “not excluded yet” ≠ “proven”. Without a numerical prediction there is no test.*

| Outcome | Means | Does not mean |
|---------|-------|---------------|
| Not excluded yet | Current reading sits under the bound | That TUPS is true |
| Cannot test yet | Own prediction missing | That the experiment “will go well” |
| Tension / fail | Prediction > bound, or open threat | A minor detail |

## Validation cards F1–F6

Each card fixes: **effect sought · observable · bound · TUPS prediction · failure rule · how to test**. Status: formalized hypothesis.

### F1 — Isotropy of \(c\)

![F1 · beams vs lattice axes](../../../web/img/illustrations/f-f1-iso.en.svg)

| Field | Content |
|-------|---------|
| Effect | \(\Delta c/c\) by direction relative to the lattice |
| Observable | Axis difference (optical resonators / modern MM) |
| Bound | \(\sim 10^{-17}\) (order of magnitude; cite exact refs for committee) |
| TUPS prediction | **P3:** raw branch ∼ 0.17 excluded; emergence \(|\Delta c/c|\le A_*(\ell_P/\lambda)^2\) (optical ≪ \(10^{-17}\)); \(A_*\) 3D missing |
| Failure | Lab anisotropy ≳ \(10^{-17}\) with an absolute axis, or impossibility of emergence |
| How | Rotate apparatus; hunt dipole/quadrupole tied to an absolute axis |

### F2 — GRB dispersion (Fermi bound)

![F2 · soft vs hard photon race](../../../web/img/illustrations/f-f2-grb.en.svg)

| Field | Content |
|-------|---------|
| Effect | Delay of hard vs soft photons from distant GRBs |
| Observable | \(\Delta t(E)\) (Fermi-LAT / future \(\gamma\) telescopes) |
| Bound | Ceiling on linear LIV ∼ \(E_P\) or higher — **ceiling, not a vote for** |
| TUPS prediction | **P1:** \(\Delta t\approx D(E/E_P)^{2}/(2c)\) → ∼ \(3\times 10^{-19}\,\mathrm{s}\) @ 31 GeV·1 Gpc; does not predict linear |
| Failure | Confirmed linear propagation delay, or quadratic with a different coefficient |
| How | Compare arrivals vs energy and distance |

### F3 — Holometer / lattice noise

![F3 · interferometer · missing S(f)](../../../web/img/illustrations/f-f3-holo.en.svg)

| Field | Content |
|-------|---------|
| Effect | Extra noise from spacetime “pixelation” |
| Observable | Arm-correlated spectrum \(S(f)\) |
| Bound | Simple holographic-noise models excluded |
| TUPS prediction | **P4:** \(S_x=0\); **P4b:** \(S_L\lesssim\ell_P^{4}/(c L)\) (ASD ∼ \(10^{-75}\,\mathrm{m/\sqrt{Hz}}\) @ 40 m) |
| Failure | Holographic positional jitter, or tension \(S_L\) above P4b |
| How | Arm-correlated noise; see note `F3_ruido_tension_S_f_v1` |

### F4 — LIGO/Virgo polarizations

![F4 · h₊/hₓ vs scalar breath](../../../web/img/illustrations/f-f4-ligo.en.svg)

| Field | Content |
|-------|---------|
| Effect | Non-tensor (scalar/vector) GW modes |
| Observable | Power fraction outside \(h_+\), \(h_\times\) |
| Bound | Strong spin-2 preference; soft didactic \(f_{\mathrm{scalar}}\lesssim 0.15\) |
| TUPS prediction | **P2:** \(|v_{\mathrm{GW}}-c|/c\sim 10^{-82}\) @ 100 Hz; **P2b:** \(f_{\mathrm{scalar}}\approx 0\) at LO |
| Failure | \(|\Delta v/c|\) above P2 attributable to the lattice, or a robust unsuppressible scalar mode |
| How | Multimessenger \(v_{\mathrm{GW}}\); multi-detector analysis (≥3) |

### F5 — Gravitational entanglement (BMV)

![F5 · two masses · entanglement?](../../../web/img/illustrations/f-f5-bmv.en.svg)

| Field | Content |
|-------|---------|
| Effect | Entanglement mediated only by gravity / spatial pressure |
| Observable | Entanglement witness between two masses (BMV) |
| Bound | Experiment under construction — no operational bound today |
| TUPS prediction | **P5:** \(\phi=G m_1 m_2\tau/(\hbar d)\); **P5b:** \(\delta\phi/\phi\sim(\ell_P/d)^{2}\) |
| Failure | Null with sensitivity to \(\phi\), or a scale different from P5 |
| How | BMV; note `F5_BMV_Pent_v1` |

### F6 — Lattice rest frame

![F6 · same c · Doppler · wind](../../../web/img/illustrations/f-f6-frame.en.svg)

| Field | Content |
|-------|---------|
| Effect | Absolute lattice frame (discrete ether) *hideable* if the moving observer’s meters depend on \(\beta\) |
| Observable | **Not** bare one-way \(c\) (sync); **not** “both read \(c\)” alone; **direction-tied** physical effects (SME, \(\Delta c/c\), \(\chi\)) |
| Bound | Observed SR + SME / F1–F2 bounds; frame undetected |
| TUPS prediction | **P6–P6c:** effective Lorentz \(\varepsilon_L\lesssim A_L(\ell_P/\lambda)^2\); no lab axis; \(\chi=0\) in Kuhn vacuum. Didactic: same local \(c\) if \(\nu/\nu_0\) and \(L/L_0\) scale with \(\beta\); rest-lab Doppler at constant \(c\) |
| Failure | SME/\(\Delta c/c\) ≳ bound, \(\chi\neq 0\) with odd signature, detectable wind (frozen instruments), or emergence impossible |
| How | F6 console (Doppler vs both-labs view); F1+SME+birefringence; note `F6_Lorentz_quiralidad_v1` |

**Console reading (schematic, not a lab certificate):**

| View | What it shows | What it does not show |
|------|---------------|------------------------|
| **Rest-lab eyes** | Doppler pattern: compress ahead of motion (blue), stretch behind (red); wavefronts at \(c\) | A change of propagation speed |
| **Both labs** | Both emit isotropic waves at the same \(c\) | Doppler (that belongs to rest); nor a “proof” that no frame exists |

**How F6 could be “shown” in practice:** (1) \(\Delta c/c\) or clock anisotropy with a cosmic axis; (2) SME direction coefficients ≠ 0 predicted by TUPS; (3) anisotropic 3D-lattice dispersion/birefringence; (4) non-kinematic frame effects that cannot be hidden in a rescaling to SR. A naive one-way-\(c\) test **is not enough**; neither is watching two lamps “read \(c\)”.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **Fermi-LAT, LIGO/Virgo, Holometer, optical resonators** | Real data that constrain the space of models. None has measured anything that **confirms** TUPS; the most that can be said is that TUPS is not (yet) excluded under certain hypotheses. |
| **Non-falsifiable theories** | Methodological contrast: a program that does not declare how it could fail is not testable science. F1–F6 are TUPS’s minimal commitment, but the commitment is only worth something if numerical bounds are published. |
| **Lorentz violation (SME and related)** | General framework of bounds on violation of Lorentz invariance; it is the appropriate language to translate F1/F2/F6 into concrete limits. |
| **Lorentz–Poincaré theory** | Precedent of a privileged frame empirically indistinguishable from SR in kinematics; it illustrates why F6 is subtle. |
| **Quantum gravity programs (LQG, CDT, strings)** | They also face the difficulty of testing Planck-scale effects; TUPS is in neither a better nor a worse position *a priori*. |

## Falsifiability and risks

**The F1–F6 tests themselves are the failure criterion of this entry** (and of the whole model).

**Risks and open work:**

1. **Unpublished TUPS-specific bounds:** pending calculation (memory bank: *Differential numerical bounds F1–F6*).
2. **Prioritize F1 and F6:** define the lattice frame and demonstrate emergence of isotropy and of effective Lorentz invariance.
3. **F2 overvalued in the report:** Eq. 7 predicts a quadratic effect (out of reach); compute the linear term in the real 3D lattice or acknowledge that F2 does not discriminate.
4. **F3 without a prediction:** formulate which lattice signal (if any) would be expected.
5. **F4 by design:** study the scalar coupling of pressure and compare it to limits on non-tensor polarizations.
6. **F5 without a prediction:** make precise the proposal mediated by spatial pressure and distinguish it from classical/standard quantum gravity.
7. **Weak rejection criterion:** add operational thresholds so that the criterion can actually be triggered.
8. **Communication:** never claim empirical validation; the question is what TUPS predicts that SM+GR do not, with numbers.

## Next scene of the journey

Without F1–F6 there is only story. The human layer does not replace contrast.  
→ [Human meaning](sentido-humano.html) · [Hypothetical status](estatus-hipotetico.html) · [journey](viaje-del-espacio.html)  
**Method:** F1–F6 are fall criteria, not medals.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §14 (F1–F6 table and rejection criterion), §6.4 (Eq. 7), §10 (Eq. 12), §11 (Eq. 16); Appendix B.
- Defense memo: [`studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md`](../../../studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md).
- Michelson, A. A. & Morley, E. W. (1887); modern optical resonators (to be cited with an exact reference before formal use).
- Vasileiou, V. et al. / Fermi-LAT — constraints on Lorentz invariance violation.
- Abbott, B. P. et al. (LIGO/Virgo) — GW150914 and subsequent events.
- Fermilab Holometer Collaboration — searches for holographic noise (various).
- Bose, S. et al. (2017) and Marletto, C. & Vedral, V. (2017) — proposals for gravity-mediated entanglement.
- Related entries: [Axiom V](../axiomas/V-velocidad-c.md), [04 · Hertzian waves](04-ondas-hertzianas.md), [08 · Gravity](08-gravedad-subpresion.md), [09 · Dilation](09-dilatacion-mecanica.md), [10 · Correlations](10-correlaciones-cuanticas.md), [12 · Limitations](12-limitaciones-contraste.md).
