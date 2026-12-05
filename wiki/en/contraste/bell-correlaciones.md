---
id: ct-bell
title: "Bell and correlations"
status: complete
group: contraste
report: "§13"
demo: null
---

# Bell and correlations

> Status: formalized hypothesis (TUPS). Not empirical validation.

## The simple idea

Bell-type experiments (Nobel 2022) rule out classical local realism with measurement independence. Accepted quantum mechanics reproduces the observed statistics. TUPS sketches three possible readings — single wave, network superdeterminism, Global Present — but **does not close Bell**: there is not yet a network model with CHSH statistics or the Born rule. The gap is declared; it is not sold as a solution.

## At a glance

- Experimental fact: Bell inequalities are violated.
- Accepted QM matches the data (singlet correlations, Tsirelson bound).
- TUPS offers three speculative readings; none yet sufficient.
- Consistency: the multiparticle wall is declared; it is not presented as a result.

## Development

### 1. Definitions (consensus)

**Bell premises:** (i) locality, (ii) realism (predefined values), (iii) measurement independence.

**CHSH inequality:**

$$
|S|=|E(a,b)-E(a,b')+E(a',b)+E(a',b')|\le 2
\quad\text{(local-realist)}
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

**QM:** $|S|_{\max}=2\sqrt2$, $E(a,b)=-\cos(a-b)$ (singlet).

### 2. Definitions (TUPS)

| Reading | Premise loosened | Status |
|---------|------------------|--------|
| $\Psi_{AB}[\mathcal C(\tau)]$ collective mode | Pair separability / realism | Sketch |
| Network superdeterminism | Measurement independence | Speculative |
| Simultaneous present $\tau$ | Dynamical locality (global state) | Speculative |

### 3. Where TUPS sits

The usual objection is: “a local 3D network cannot carry entanglement”. TUPS does **not** deny that as a theorem; it proposes reinterpretation lines and requires, to close them:

1. Explicit model with $E(a,b)=-\cos(a-b)$.
2. Born rule.
3. Measurement problem.
4. No signalling >$c$ (Axiom V).

Until then, section 10 is a **working hypothesis**, not a result.

**Numerical core today.** `entangle.js` calibrates CHSH against textbook QM; it does not derive correlations from the mesh. Do not confuse the console demo with a Bell closure.

## Formulas

$$
\Psi_{AB}=\Psi_{AB}\big[\mathcal{C}(\tau)\big]
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

$$
E(a,b)=-\cos(a-b),\qquad |S|_{\max}^{\mathrm{QM}}=2\sqrt2
$$

![CHSH inequality](../../../web/img/illustrations/eq-bell-CHSH.en.svg)

*One shared frame \(\mathcal{C}(\tau)\); no superluminal signal.*

$$
c=\frac{\ell_P}{\Delta\tau}
\quad\Rightarrow\quad
\text{no perturbation > 1 cell/cycle (no signalling FTL)}
$$

![Cell train: c = ℓ_P/Δτ](../../../web/img/illustrations/eq-c-train.en.svg)

*At most 1 cell per cycle Δτ.*

## Contrast with accepted physics

| Line | Honest relation |
|------|-----------------|
| QM / Bell experiments | Consensus: violation of local-realist inequalities |
| Local hidden variables | Ruled out (loopholes closed in essentials) |
| TUPS | Does not yet reproduce CHSH; three open readings |
| Standard Model | Uses QM; does not “explain” the interpretation; neither does TUPS |

## Falsifiability and risks

- Practical failure criterion: requiring a naive local-realist network model **without** dropping any Bell premise ⇒ incompatible with experiment.
- Communication risk: never present this topic as “TUPS explains entanglement”.

## References

- Report v3 §13; [10 · Quantum correlations](../apartados/10-correlaciones-cuanticas.md); [12 · Limitations](../apartados/12-limitaciones-contraste.md).
