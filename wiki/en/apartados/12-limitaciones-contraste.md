---
id: ap-12
title: "12 · Limitations and contrast"
status: complete
group: apartados
report: "§15–16"
defense: apartados/12-limitaciones-contraste
demo: null
---

# 12 · Limitations and contrast

> Status: formalized hypothesis (TUPS). It does not constitute empirical validation.

## The simple idea

Here everything is put on the table. TUPS has an **internal success**—coherent axioms and a set of schematic equations that fit together—and **no external one yet**: there is no experimental evidence in its favor. It is not a validated theory, nor does it replace the Standard Model or General Relativity.

The two highest obstacles are **multiparticle quantum mechanics with Bell** and **Lorentz invariance**. Reading this does not weaken the project: it is what lets it be used as a conceptual laboratory without mistaking elegance for evidence.

## At a glance

- Mandatory scientific-hygiene entry: it must be visible in any serious presentation of the project.
- Balance in one sentence: **internal** success (axiomatic closure) and no **external** success yet (F1–F6 unresolved in its favor).
- Today it is a formalized hypothetical proposal, useful as a conceptual and computational laboratory. It is **not** a validated theory, it does **not** replace SM or GR, and there is **no** experimental evidence in its favor.
- Four declared internal risks: effective Lorentz without fine-tuning; nonlocality/contextuality in \(\mathbb{R}^3\); amplitudes comparable to the Standard Model; particle spectrum.
- The two highest walls: **multiparticle QM + Bell** and **Lorentz (F6 and F1)**. If either falls on the adverse side, the model is reduced to a pedagogical analogy.
- Recommendation to the committee: ask for differential numerical predictions; intermediate-scale lattice simulations; test F1–F6; **do not confuse ontological elegance with empirical evidence**.

## Where it sits on the path

It closes the 07–12 stretch: unification ([07](07-unificacion-fuerzas.html)), gravity ([08](08-gravedad-subpresion.html)), dilation ([09](09-dilatacion-mecanica.html)), quantum correlations ([10](10-correlaciones-cuanticas.html)) and the tests that could refute it ([11](11-falsabilidad-F1-F6.html)). It summarizes what remains to be done and must accompany any serious presentation to a committee.

**Wiki ↔ canonical report (committee):** entries 07–12 track the Scientific General Report (§10–§16): unification = reorganization via \(\sigma_{ij}\) (not a derived SM); gravity = schematic under-pressure; dilation = Prop. 2 / cycle budget; Bell = speculative readings without closure; F1–F6 = criteria, not results; limitations = §15–16 hygiene. If wording conflicts, the report PDF wins over didactic wiki prose.

## Development

### 1. Contrast with the consensus (report §15)

| Aspect | TUPS (hypothesis) | Current consensus |
|--------|------------------|-------------------|
| Space | Substance / rigid lattice of tetragonal disphenoids | Dynamical geometry + quantum-field-theory vacuum |
| Time | Non-dimensional; Global Present counter | Part of \(x^\mu\) (spacetime) |
| Particles | Solitons and modes of the stress map | Excitations of distinct quantum fields |
| Gravity | Underpressure + spin 2 on the lattice | Curvature \(g_{\mu\nu}\) |
| Validation | **Formalized hypothesis** | **Tested at high precision** (SM + GR) |

The last row is the one that rules: the others describe *differences of ontological language*, not of empirical outcome.

### 2. Declared internal risks (report §15)

1. **Effective Lorentz invariance without fine-tuning.** The lattice defines a frame; one must explain why no physical signal reveals it.
2. **Quantum nonlocality / contextuality in \(\mathbb{R}^3\).**
3. **Scattering amplitudes** with the precision of Standard Model calculations.
4. **Exact particle spectrum** (masses, CKM/PMNS mixings) from the lattice parameters.

### 3. Open problems, candidly

**3.1 Multiparticle quantum mechanics (the highest wall).**
An \(N\)-particle state is a function on a configuration space of \(3N\) dimensions. TUPS represents the amplitude as a “real” mechanical field in \(\mathbb{R}^3\) and completes it with antisymmetrization. That suffices for **one electron in a potential**; it is **not** demonstrated for entangled states or for multi-electron atoms with correlation. The known ways out are two: states per cell with genuinely quantum structure (then the lattice is not a classical automaton) or nonlocal/superdeterministic hidden variables. Neither is developed. See [10 · Quantum correlations](10-correlaciones-cuanticas.html).

**3.2 Bell and contextuality.**
The report acknowledges it: the three readings of §13 (single wave, superdeterminism, simultaneous present) **do not resolve Bell on their own**. An explicit model with CHSH statistics, the Born rule and the measurement problem are missing. Without these, the local deterministic lattice is incompatible with the experiments.

**3.3 Effective Lorentz invariance (F1, F2, F6).**
The lattice of tetragonal disphenoids is neither isotropic nor Lorentz-invariant by itself. Honeycomb homogeneity ≠ continuous isotropy. Invariance must **emerge**. Partial justifications already formalized: parity lemma under centrosymmetry; covariant 1D limit; contracts of small residuals. Missing: the coefficient from 3D geometry, length contraction, field transformation and velocity composition. One-way \(c\) is not enough as a test. Unified program: [effective Lorentz + σ](lorentz-efectivo-sigma.html).

**3.4 Amplitudes and renormalization.**
There is no calculation of cross sections, of the electron \(g-2\), of anomalies or of the running of constants with energy. The Standard Model predicts with precision of parts per billion for some observables; TUPS cannot today compare even a single observable of that kind.

**3.5 Particle spectrum and internal symmetries.**
Masses, three generations, CKM/PMNS mixings, quantized electric charge, chirality of the weak sector, QCD color: **not derived**. The Skyrme-type soliton is an effective model of nucleons, not the theory of quarks and gluons.

**3.6 Gravity beyond the weak field.**
What is set out in [entry 08](08-gravedad-subpresion.html): a possible pending factor 2 between Eqs. 16 and 17 (affecting light deflection and PPN \(\gamma\)); second order is missing, as are frame dragging, field equations for shear, horizon dynamics and black-hole thermodynamics. The Newtonian form at the Planck scale is an algebraic identity with the Planck mass, not a derivation of \(G\).

**3.7 The stress map and the vector sector.**
The tensor is symmetric; the report places spin 1 in an “antisymmetric / vector part of the face flux”. There is **no** continuum Maxwell derived nor quantised charge. There is: (i) a pedagogical Maxwell↔TUPS-modes map; (ii) a numerical P1–P4 programme in the kernel (`maxwellLattice`: DEC identities, E,F leapfrog, ω(k), 3D Coulomb Jacobi) and a shear stub `h₊/hₓ` (`shearWave`); (iii) a PARTIAL demo in console · Bridges · Lattice Maxwell (1D chain, not Kuhn honeycomb). Public kernel: [/kernel/](/kernel/) (hub + viz + `npm test`). Wiring to the honeycomb, continuum limit and U(1) remain open. See [07 · Unification](07-unificacion-fuerzas.html), [full Maxwell and TUPS modes](electromagnetismo-maxwell-tuep.html).

**3.8 Cosmology.**
Report v3 does not develop cosmological expansion, dark energy, the CMB, nucleosynthesis or structure formation. A lattice of **rigid, fixed vertices** directly raises the question of how an expanding universe is accommodated. Nor does it develop dark matter or black holes beyond the schematic (although there are didactic visualizations in the simulations, which are **not** physical results). It is an unworked front. Operational CMB reading (isotropy bound + lattice-cosmology program): card [CMB and lattice cosmology](../contraste/cmb-cosmologia-red.md). Effective scale \(a(\tau)\) without \(\dot x_v\neq 0\): note [`Cosmologia_red_escala_efectiva_v1`](../../../reports/scientific/Cosmologia_red_escala_efectiva_v1.md) (v1.8: D2 closed; P1–P5 kernel demo with pedagogy seal; no \(C_\ell\) prediction).

**3.9 Nature of the Global Present and of the update.**
The Global Present requires a privileged foliation and a simultaneous update rule; the full evolution rule must be formalized and shown to respect the declared conservation and to allow no superluminal signal.

**3.10 Calculation executed vs described.**
Several equations in the report are labeled *schematic* or are imposed relations. The “closed system” of §16 is **axiomatic and qualitative** coherence, not the closure of a tested quantitative calculation.

**3.11 Simulations.**
The project’s simulations are **didactic**: they visualize the ideas on the same rigid mesh, but they are not a complete physics engine and not evidence.

### 4. Summary matrix of limitations

| Front | Severity of the problem | Status |
|-------|-------------------------|--------|
| Multiparticle QM | **Critical** | No solution |
| Bell / measurement / Born | **Critical** | Speculative readings |
| Effective Lorentz invariance (F1, F6) | **Critical** | Partial lemmas; 3D emergence to be demonstrated |
| Amplitudes / renormalization | High | No calculation |
| Spectrum and internal symmetries | High | No derivation |
| Nonlinear gravity / PPN | High | Schematic weak field |
| Vector sector (Maxwell) | Medium-high | Map + kernel P1–P4 (1D/cubic lab); honeycomb/continuum open |
| Bell / multiparticle (kernel) | **Critical** | Textbook CHSH in `entangle.js` ≠ lattice closure |
| Cosmology | Medium-high | Not developed |
| F2/F3/F5 without quantitative prediction | Medium | Pending |

### 5. Conclusions of the report (§16) and their cautious reading

| Conclusion of the report | Cautious reading |
|--------------------------|------------------|
| Internal coherence under Axioms I–VI | True as an axiomatic system; limited to what has been developed |
| The regular tetrahedron cannot be the sole brick; the tetragonal disphenoid can | Classical geometric result (entry 01) |
| Four forces as sectors of the stress map | Conceptual reorganization; without constants or amplitudes |
| Status: formalized hypothesis, conceptual laboratory | Unchanged; it is the declaration that must accompany any use |
| Recommendations (a)–(d) | See next section |

### 6. Recommendations to the committee

1. **Request differential quantitative predictions** relative to SM+GR.
2. **Commission intermediate-scale lattice simulations** (beyond the didactic) to check emergence of isotropy and the 3D dispersion relation.
3. **Test F1–F6** with TUPS-specific bounds (see [entry 11](11-falsabilidad-F1-F6.html)).
4. **Do not confuse ontological elegance with empirical evidence.**

### 7. Communication guide

| Can be said | Cannot be said |
|-------------|----------------|
| “Formalized hypothesis, open to criticism” | “Validated theory” / “experimentally demonstrated” |
| “Proposes to reinterpret X; does not yet resolve Y” | “Resolves Bell / unifies the forces” |
| “Reproduces the weak-field limit at the level of a sketch” | “Reproduces GR” |
| “SpaXium is a cited source of intuition” | “TUPS is SpaXium” / “SpaXium endorses the formalism” |
| “F1–F6 are falsification criteria” | “TUPS has passed F1–F6” |

## Formulas

**Master equation (synthesis, not validation):**

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\Big(\frac{l_P}{\Delta\tau}\Big)^{2}
$$

![E = 𝒯 · (ℓ_P/Δτ)² on the lattice](../../../web/img/illustrations/eq-master-network.en.svg)

*Energy = Space tension × (ℓ_P/Δτ)².*

**Lattice dispersion bound (relevant to Lorentz risks, Eq. 7):**

$$
v_g\approx c\Big[1-\frac{(k\,l_P)^{2}}{8}\Big],\qquad k\,l_P=\frac{E}{E_P}
$$

![Group velocity (data)](../../../web/img/illustrations/eq-vg.en.svg)

*Computed curve: v_g/c = cos(k ℓ_P/2).*

**CHSH inequality (Bell wall):**

$$
|S|\le2\ \text{(local-realist)},\qquad |S|_{\mathrm{QM}}^{\max}=2\sqrt2
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

**Dimensionality of the multiparticle state (multiparticle wall):**

$$
\Psi(\mathbf{r}_1,\ldots,\mathbf{r}_N)\ \in\ \mathbb{R}^{3N}\ \ne\ \text{single field in }\mathbb{R}^3
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*The 3N configuration space is not the physical lattice.*

**Weak-field metric limit (open consistency point):**

$$
n\approx1-\frac{\Phi}{c^2}\ \ (\text{Eq. 16})\quad\text{vs}\quad n\approx1-\frac{2\Phi}{c^2}\ \ (\text{required by the metric of Eq. 17})
$$

![Weak metric (data)](../../../web/img/illustrations/eq-weak-metric.en.svg)

*Factors (1±2Φ/c²) with Φ=−G𝒯/r.*

Glossary: **Status** = formalized hypothesis; **internal success** = axiomatic closure; **external success** = pending F1–F6.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **Standard Model + General Relativity (SM+GR)** | Consensus tested at high precision. TUPS does not contradict it on purpose, but neither does it reproduce it beyond qualitative sketches; there is no validated prediction of its own. |
| **Standard quantum mechanics** | Reference framework of atomic/molecular physics. TUPS reinterprets atomic waves; the multiparticle case is unresolved. |
| **Unification programs (LQG, CDT, strings, emergent gravity, Shape Dynamics)** | Relative maturity: these are programs with decades of development and peer-reviewed literature, also without experimental confirmation of quantum gravity. TUPS is at a much earlier stage and is not peer reviewed. |
| **Lorentz–Poincaré theory** | Historical precedent of a privileged frame empirically equivalent to SR. The parsimony objections it faces apply to TUPS. |
| **Classical ether and Michelson–Morley** | A medium with observable effects on \(c\) is ruled out; TUPS survives only if its lattice is unobservable in kinematics (F1). |
| **SpaXium work (Mágnum Astron / H. Vélez)** | Conceptual reference **not peer reviewed**; it provides no empirical endorsement. |

## Falsifiability and risks

**Failure criteria:**

- The **rejection criterion of §14** (see [entry 11](11-falsabilidad-F1-F6.html)): the impossibility of hiding the lattice frame without reproducing GR+QFT exactly ⇒ pedagogical analogy.
- **Methodological abandonment** if the limitations of this entry are denied or the model is communicated as validated.
- TUPS predictions that contradict accepted observations without a free parameter that repairs them.

**Priority open work:**

1. Keep this entry **visible** in talks, web and reports.
2. Prioritize the **F6 / Lorentz** and **Bell / multiparticle** walls.
3. Differential numerical bounds F1–F6.
4. Formulate a minimal model (entangled pair on the lattice; two electrons in a helium atom) as a proof of concept.
5. Review the flagged consistency points (Eq. 16 vs 17; vector sector; Eq. 7 and F2).
6. Cosmology and expansion with a rigid lattice.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §15 (contrast and risks), §16 (conclusions and recommendations), §14 (rejection criterion), §2.2 (background), Appendix D.
- Defense memo: [`studies/defense/apartados/12-limitaciones-contraste/memoria.md`](../../../studies/defense/apartados/12-limitaciones-contraste/memoria.md).
- Bell, J. S. (1964). *On the Einstein–Podolsky–Rosen paradox.*
- ’t Hooft, G. — *Cellular automaton interpretation of quantum mechanics* (various).
- Rovelli, C. (2004). *Quantum Gravity.* Cambridge University Press.
- Ambjørn, J., Jurkiewicz, J. & Loll, R. — Causal Dynamical Triangulations.
- Mágnum Astron / Vélez, H. — *SpaXium: Teoría Global del Universo* (conceptual reference work, not peer reviewed).
- Related entries: [TUPS ↔ Standard Model comparison](comparacion-tuep-modelo-estandar.html), [07](07-unificacion-fuerzas.html), [08](08-gravedad-subpresion.html), [09](09-dilatacion-mecanica.html), [10](10-correlaciones-cuanticas.html), [11](11-falsabilidad-F1-F6.html).
