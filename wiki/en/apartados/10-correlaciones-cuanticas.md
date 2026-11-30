---
id: ap-10
title: "10 · Quantum correlations"
status: complete
group: apartados
report: "§13"
defense: apartados/10-correlaciones-cuanticas
demo: null
---

# 10 · Quantum correlations

> Status: formalized hypothesis (Espura / TUEP). It does not constitute empirical validation.

## The simple idea

Two entangled particles give correlated results even when far apart. According to Bell's theorem and its experiments, an explanation of the "local, with predefined values" kind is not enough, and a lattice of local cells falls, at first sight, in that category. That is why this section is **the most delicate point** of the model. TUEP does not claim to get around Bell; it explores three speculative readings: the pair as **one extended wave**, a **lattice superdeterminism**, or a **simultaneous present** that correlates phases without a traveling signal. None closes the problem on its own, and it must not be presented as an explanation of entanglement.

## At a glance

- **The highest-risk zone of the model.** Bell's theorem and the experiments that followed (recognized with the 2022 Nobel Prize in Physics) exclude **local and realist** hidden variables with statistical freedom of choice. A local lattice of cells with a definite state falls, in principle, under that exclusion.
- **What the report proposes (§13):** TUEP **does not claim to violate Bell**; it proposes to *reinterpret its premises* through three speculative readings:
  1. **Single extended wave:** an entangled pair is a single collective mode $\Psi_{AB}$ over the global configuration $\mathcal{C}(\tau)$, not two objects with separate states.
  2. **Lattice superdeterminism** (akin to 't Hooft): source and detectors share a causal history in the same deterministic lattice; there are no statistically independent choices.
  3. **Simultaneous present:** the global update $\tau$ correlates phases without a traveling signal within the cycle; the correlation "is already" in $\mathcal{C}$.
- **Limit declared by the report itself:** none of the three closes Bell on its own; they show that the hypothesis of a "misreading of nonlocality" is a legitimate line of research, not a solution.
- **Honest status of this wiki:** this is a **working-hypothesis** entry. There is no concrete model on the lattice that reproduces CHSH statistics, the Born rule or the measurement problem.
- **Hygiene obligation:** never communicate this entry as an "explanation of entanglement".

## Where it sits on the path

It comes after [09 · Dilation](09-dilatacion-mecanica.md), where the lattice's privileged frame and the Global Present $\tau$ as a single counter appeared. Here that $\tau$ is used to speak about shared states. It links with wave matter in [05](05-materia-atomos-espin.md) and with F5 (gravitational entanglement). It prepares [11 · Falsifiability](11-falsabilidad-F1-F6.md), which asks how the whole model could fail, and [12](12-limitaciones-contraste.md), where the "multiparticle wall + Bell" ranks among the two highest.

## Development

### 1. The problem to be faced

Bell's theorem (1964): no theory with **(i) locality** (influences do not exceed $c$), **(ii) realism** (predefined values $\lambda$) and **(iii) measurement independence** (detector settings do not depend on $\lambda$) can reproduce the quantum correlations of entangled states. Experiments closing the "loopholes" (detection, locality) have observed the violation of Bell inequalities. Axiom V (propagation bounded to one cell per cycle) and TUEP's rigid lattice are, to begin with, a **local and realist** framework. One must decide which of the three premises is abandoned.

### 2. The report's three readings

| Reading | Bell premise affected | Idea | Honest comment |
|---------|-----------------------|------|----------------|
| **Single extended wave** | Realism / separability | The pair is a single mode $\Psi_{AB}$; there are no "two particles" with states of their own | See the configuration-space problem (below): $\Psi_{AB}$ naturally lives in 6D, not in $\mathbb{R}^3$. |
| **Lattice superdeterminism** | Measurement independence | Everything (source + detectors) is part of the same deterministic lattice; choices are not free/independent | A minority position; its critics point to the need for finely tuned correlations ("conspiracy") and doubts about its scientific/falsifiable character. |
| **Simultaneous present** | Locality (dynamical) | $\mathcal{C}(\tau)$ is single and global; the correlation belongs to the state, not to a signal | A shared global state with simultaneous update works as a de facto **nonlocal** framework (akin to theories with a preferred foliation such as Bohm's). It must be made precise that it transmits no information. |

### 3. What the framework does contribute

- **Global Present and $\tau$:** it gives a single state $\mathcal{C}(\tau)$ to which correlations can be referred without speaking of "influences" between the endpoints.
- **No-signaling:** the local dynamics (one cell per cycle) prevents transmitting information faster than $c$; this is a requirement that any lattice model must respect and that must be checked case by case.
- **Affinity with 't Hooft:** the cellular-automaton interpretation (quantum mechanics as an effective description of a deterministic automaton) is a serious, though minority, program, with which TUEP shares a reading.

### 4. Explicit limit: no reading closes Bell on its own

For one of the readings to be a theory and not a slogan, the following would be needed:

1. An **explicit model** on the disphenoid lattice that generates, for two detectors, the correlation $E(a,b)=-\cos(a-b)$ (CHSH value up to $2\sqrt2$).
2. A justification of the **Born rule** (probabilities as $|\Psi|^2$).
3. A treatment of the **measurement problem** (what happens at the detector).
4. Verification that **there is no effective signal faster than $c$** (no FTL).

None of the four is solved today.

### 5. The configuration-space problem (the multiparticle wall)

A two-particle state is $\Psi(\mathbf{r}_1,\mathbf{r}_2)$: a function on a **6-dimensional** space; for $N$ particles, $3N$. A single tension field in $\mathbb{R}^3$ cannot, in general, contain that information (a product of local fields is always separable). The report uses $\Psi_{AB}$ as a "real" mechanical amplitude in $\mathbb{R}^3$ (§8.3), with the caveat that multi-electron systems require antisymmetrization (§8.4), but it **does not resolve** how genuine entanglement is encoded in a 3D lattice of classical states. This is the same core as the "multiparticle wall" of [entry 12](12-limitaciones-contraste.md). There are only two known ways out: (a) a state per cell with quantum structure (then the lattice is already a quantum system, not a classical automaton), or (b) hidden variables of a nonlocal nature or with superdeterminism.

### 6. Working hypothesis

Make a **3D + $\tau$** lattice compatible with contextuality and entanglement without effective FTL. It is treated as a research program, with lower priority than F1/F6 until a minimal model exists (for example, a pair of coupled chains on the lattice with CHSH statistics).

## Formulas

**Bipartite state as a collective mode:**

$$
\Psi_{AB}=\Psi_{AB}\big[\mathcal{C}(\tau)\big]
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

**Antisymmetrization (Pauli, §8.4):**

$$
\Psi_{\mathrm{total}}(\mathbf{r}_1,\mathbf{r}_2)=\tfrac{1}{\sqrt2}\big[\Psi_a(\mathbf{r}_1)\Psi_b(\mathbf{r}_2)-\Psi_b(\mathbf{r}_1)\Psi_a(\mathbf{r}_2)\big]
$$

![Two-electron antisymmetry](../../../web/img/illustrations/eq-antisym.en.svg)

*Argument swap → sign change.*

**CHSH inequality (consensus reference):**

$$
|S|=|E(a,b)-E(a,b')+E(a',b)+E(a',b')|\le 2\ \text{(local-realist)},\qquad |S|_{\max}^{\mathrm{QM}}=2\sqrt2
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

**Quantum singlet correlation:**

$$
E(a,b)=-\cos(a-b)
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

**Propagation limit on the lattice (Axiom V):**

$$
c=\frac{l_P}{\Delta\tau}\quad\Rightarrow\quad\text{no perturbation advances more than one cell per cycle}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

Glossary: $\Psi_{AB}$ bipartite collective mode; $\mathcal{C}(\tau)$ global configuration of tensions in the present $\tau$; Bell premises: locality + realism + measurement independence; $E$ correlation; $S$ CHSH combination.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **Bell's theorem and experiments (Aspect, Clauser, Zeilinger; Nobel 2022; loophole-free tests since 2015)** | Experimental consensus: violation of Bell inequalities. No experimental result favors TUEP over standard QM; it is only asked not to contradict it. |
| **Standard quantum mechanics** | Describes entanglement with Hilbert space and the Born rule. TUEP does not yet offer a replacement; it is a **speculative reinterpretation**. |
| **Bohm / pilot wave** | An existing example of a **nonlocal** realist theory with a privileged foliation that reproduces QM. The analogy with the "Global Present" is useful, but Bohm resolves Bell by sacrificing locality and requiring explicit nonlocal dynamics. |
| **Superdeterminism ('t Hooft)** | An open and controversial line; it is not formally refuted but is far from consensus. |
| **QM interpretations (Copenhagen, Everett, QBism, objective collapse)** | Contextual framework: the measurement problem remains open; TUEP does not resolve it. |
| **Correlations and no-signaling** | Both standard QM and TUEP must be **non-signaling**; it is a coherence condition, not a new result. |


## Falsifiability and risks

**Related tests of the F1–F6 plan** (see [entry 11](11-falsabilidad-F1-F6.md)):

- **F5 (BMV / gravitational entanglement):** TUEP requires a prediction on entanglement entropy mediated by $P_{\mathrm{esp}}$; there is no quantitative formulation today. An experimental result showing that gravity entangles masses is compatible with standard quantum gravity; TUEP must state what it predicts differently (if anything).
- **Contradiction with QM:** any TUEP prediction that contradicts confirmed quantum results makes the entry fail.

**Risks and open work:**

1. **Concrete models on the lattice:** build an explicit entangled pair (minimal system) and compute CHSH.
2. **Configuration space:** encode $3N$ dimensions in a 3D lattice (see §5).
3. **Born rule and measurement:** no derivation.
4. **Avoiding effective FTL:** demonstrate no-signaling in the model.
5. **Costs of superdeterminism:** finely tuned initial correlations; risk of non-falsifiability.
6. **Tension with Axiom V:** if the correlation is attributed to the Global Present, it must be clarified that it is not equivalent to an instantaneous communication channel.
7. **Communication:** do not use this entry out of context; it is the zone where it is easiest to confuse elegance with evidence.

**Failure criteria:** F5; contradiction with accepted quantum results ⇒ review the entire entry.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §13; §8.3–8.4; Axioms III–V (§3).
- Defense memo: [`studies/defense/apartados/10-correlaciones-cuanticas/memoria.md`](../../../studies/defense/apartados/10-correlaciones-cuanticas/memoria.md).
- Bell, J. S. (1964). *On the Einstein–Podolsky–Rosen paradox.*
- 't Hooft, G. — *Cellular automaton interpretation of quantum mechanics* (various).
- Nobel Committee for Physics 2022 (Aspect, Clauser, Zeilinger) — experiments on entangled states and violation of Bell inequalities.
- Related entries: [Axiom III](../axiomas/III-sin-tiempo.md), [Axiom IV](../axiomas/IV-ciclos.md), [05 · Matter and spin](05-materia-atomos-espin.md), [11 · Falsifiability](11-falsabilidad-F1-F6.md), [12 · Limitations](12-limitaciones-contraste.md).
- Philosophical layer: [Determinism and chance](../filosofia/determinismo-y-azar.md), [Bell and locality](../filosofia/bell-y-localidad.md), [Global present](../filosofia/presente-global.md).
