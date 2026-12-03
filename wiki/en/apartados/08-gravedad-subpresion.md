---
id: ap-08
title: "08 · Gravity by underpressure"
status: complete
group: apartados
report: "§11"
defense: apartados/08-gravedad-subpresion
demo: gravity
---

# 08 · Gravity by underpressure

> Status: formalized hypothesis (Espura / TUEP). It does not constitute empirical validation.

## The simple idea

Think of a trampoline with a heavy ball: the fabric sinks around it and nearby marbles roll toward the dip. In TUEP the "ball" is confined tension (matter) and the "fabric" is Space itself, which has a background pressure. Matter uses up part of the elastic capacity of its surroundings and leaves a **region of lower pressure** (underpressure). Bodies would not attract each other at a distance: the surroundings, at normal pressure, **push** them toward the valley. It all happens as tension and distension on a disphenoid mesh that does not move. It is a hypothesis: it reproduces the Newtonian form in the weak field, but it is not yet equivalent to full General Relativity.

## At a glance

- **Idea:** a confined tension $\mathcal{T}$ (matter) "spends" the elastic capacity of the lattice around it and creates a local **underpressure** $P_{\mathrm{esp}}<P_0$. Bodies do not attract each other through action at a distance: the surroundings at basal pressure $P_0$ **push** them toward the pressure valley.
- **$P_0$ ≠ QFT vacuum:** $P_0$ is the lattice’s mechanical baseline pressure (ψ = 0), not the SM quantum-field vacuum. Landing FAQ q33.
- **Four levels in this entry:** (1) static mechanics, (2) "quantum" scale with Newtonian form, (3) relativistic scale with effective index and weak-field metric, (4) spin-2 gravitational waves.
- **Rigid mesh always:** the pressure valley and the waves are tension/distension patterns on faces and edges; $\dot{x}_v=0$.
- **What is recovered (at the level of a sketch):** Newton's law, gravitational redshift, weak-field metric, lensing and horizon as qualitative limits.
- **What is NOT demonstrated:** equivalence with General Relativity beyond the weak field; full PPN parameters; horizon dynamics; field equations for $h_+,h_\times$. In addition, the report itself contains a **consistency point to review** between Eq. 16 and Eq. 17 (see Falsifiability and risks).
- **Associated demo:** `gravity` (didactic visualization of the pressure valley on the mesh; not a complete physics engine).

## Where it sits on the path

It follows [07 · Unification](07-unificacion-fuerzas.md), where gravity was one sector of the tensor $\sigma_{ij}$ (pressure $P$ plus spin-2 modes); here that sector is unfolded. It uses the same $\mathcal T$ as the [master equation](06-ecuacion-maestra.md). It prepares [09 · Dilation](09-dilatacion-mecanica.md): if the local pressure drops, clocks oscillate more slowly. Its limits (strong field, horizons, a point to review between Eq. 16 and 17) are collected in [12](12-limitaciones-contraste.md).

## Development

### 1. Mechanics: pressure valley ⇒ push

Unperturbed space has a **basal pressure** $P_0$ (intrinsic rigidity of the lattice). A tension soliton $\mathcal{T}$ sequesters local elastic capacity; the result is an underpressure profile that grows toward the center (Eq. 13). The emergent acceleration is the hydrostatic gradient (Eq. 14):

- a body in a pressure gradient receives a net force toward the region of **lower** pressure (Archimedes analogy);
- the mass that appears in $\mathbf{g}$ is the same $\mathcal{T}$ that generates the underpressure, so inertial and gravitational mass coincide *by construction* (the equivalence principle is built in as an identification, not derived);
- the report compares it to an **elastic Le Sage without dissipative friction**: no flux of ultramundane particles, but static pressure of the lattice itself.

Relation to Newton (Appendix C.3): linearizing Eq. 13, $P_{\mathrm{esp}}\approx P_0-2P_0G\mathcal{T}/(rc^2)$; with $2P_0/\rho_0=c^{2}$ one obtains $\mathbf{g}=-\nabla\Phi$, $\Phi=-G\mathcal{T}/r$.

### 2. "Quantum" scale: Newtonian form

Between two solitons $\mathcal{T}_1,\mathcal{T}_2$, screening at the Planck scale gives the law $F_G=G\,\mathcal{T}_1\mathcal{T}_2/r^2$ (Eq. 15). It expresses gravity as a **residue** after the cancellation of dipolar charges, in contrast to electromagnetism, which would be a direct coupling of face polarization (hence the relative weakness of $G$).

> **Honest reading of Eq. 15:** upon substituting $m_P^2=\hbar c/G$ the equality holds **algebraically**; it is a coherent dimensional matching, not a derivation of $G$ from the lattice dynamics. Predicting the value of $G$ (or the ratio $m_P$/proton mass) remains pending.

### 3. Effective relativity: index and weak-field metric

A **spatial refractive index** $n(P)=\sqrt{P_0/P_{\mathrm{esp}}}$ and a local speed $c_{\mathrm{local}}=c/n$ are defined (Eq. 16). The report connects this to the weak-field Schwarzschild metric in isotropic coordinates (Eq. 17), where $t$ is only a counting parameter ($\tau\Delta\tau$), not a physical dimension (consistent with [Axiom III](../axiomas/III-sin-tiempo.md)). Qualitative consequences:

| Phenomenon | TUEP reading |
|------------|--------------|
| Gravitational time dilation | $\nu_{\mathrm{local}}=\nu_0\sqrt{P_{\mathrm{esp}}/P_0}$ (developed in [entry 09](09-dilatacion-mecanica.md)) |
| Gravitational lensing | Refraction of wave trains toward lower $P$ (Fermat's principle) |
| Horizon | $P_{\mathrm{esp}}\to0\Rightarrow c_{\mathrm{local}}\to0$: no train escapes |

The horizon appears at $r=2G\mathcal{T}/c^{2}$ (Schwarzschild radius) when Eq. 13 vanishes; however, that extrapolation leaves the **linear regime** in which the equation was built, and is therefore a working hypothesis.

### 4. Quantum–gravitational coupling

The report proposes a **Schrödinger–Newton**-type equation (Eq. 18) as an effective coupling. At atomic scale the gravitational term is negligible; at stellar scale it dominates after charge neutralization. The Schrödinger–Newton equation is a *semiclassical* proposal known in the literature, **not** standard quantum mechanics, and it has its own theoretical tensions and experimental bounds; here it is a working effective coupling.

### 5. Spin-2 gravitational waves without moving vertices

A pulse $(h_+,h_\times)$ sweeps the lattice: in one half-cycle, faces and edges along the $x$ axis are in overpressure and those along the $y$ axis in underpressure; in the next, this reverses. Interferometers measure optical phase differences equivalent to that **tension anisotropy**; the Planck mesh is not required to "stretch like rubber".

### 6. Declared working hypothesis

It is postulated that, with the appropriate dynamics of $\sigma_{ij}$, the theory will reproduce GR phenomenology also outside the weak field. **This is not demonstrated**; today it is a program, not a result.

## Formulas

**Underpressure around a confined tension (Eq. 13):**

$$
P_{\mathrm{esp}}(\mathbf{x})=P_0\left(1-\frac{2G\mathcal{T}}{r\,c^{2}}\right)
$$

![P_esp(r) profile (data)](../../../web/img/illustrations/eq-Pesp-r.en.svg)

*P/P₀ = 1 − r_s/r with r_s = 2G𝒯/c².*

**Emergent acceleration (Eq. 14):**

$$
\mathbf{g}=-\frac{1}{\rho_0}\nabla P_{\mathrm{esp}}(\mathbf{x})
$$

![Gradient → g (data)](../../../web/img/illustrations/eq-g-grad.en.svg)

*|g| ∝ |∇P_esp| from the 1−r_s/r profile.*

**Newtonian form at the Planck scale (Eq. 15):**

$$
F_G=\frac{\hbar c}{l_P^{2}}\left(\frac{\mathcal{T}_1\mathcal{T}_2}{m_P^{2}}\right)\frac{l_P^{2}}{r^{2}}=G\frac{\mathcal{T}_1\mathcal{T}_2}{r^{2}},\qquad m_P=\sqrt{\hbar c/G}
$$

![1/r² force (data)](../../../web/img/illustrations/eq-FG.en.svg)

*F_G ∝ 𝒯₁𝒯₂/r² (Newtonian reading).*

**Spatial refractive index (Eq. 16):**

$$
n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}}}=\left(1-\frac{2G\mathcal{T}}{r\,c^{2}}\right)^{-1/2},\qquad c_{\mathrm{local}}=\frac{c}{n(P)}
$$

![Index n(P) (data)](../../../web/img/illustrations/eq-index-n.en.svg)

*n=√(P₀/P_esp) on the underpressure profile.*

**Emergent weak-field metric (Eq. 17):**

$$
ds^{2}=-\Big(1+\frac{2\Phi}{c^{2}}\Big)c^{2}dt^{2}+\Big(1-\frac{2\Phi}{c^{2}}\Big)d\mathbf{x}^{2},\qquad \Phi=-\frac{G\mathcal{T}}{r}
$$

![Weak metric (data)](../../../web/img/illustrations/eq-weak-metric.en.svg)

*Factors (1±2Φ/c²) with Φ=−G𝒯/r.*

**Schrödinger–Newton coupling (Eq. 18):**

$$
i\hbar\,\partial_t\Psi=\Big[-\frac{\hbar^{2}}{2m}\nabla^{2}+V_{\mathrm{EM}}-Gm^{2}\!\int\!\frac{|\Psi(\mathbf{x}',t)|^{2}}{|\mathbf{x}-\mathbf{x}'|}d^{3}x'\Big]\Psi
$$

![Underpressure well (operational reading)](../../../web/img/illustrations/eq-Pesp-r.en.svg)

*V_eff tied to P_esp; QM is not fundamental in TUEP.*

**Stress tensor (spin-2 shear, Eq. 12):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+}&h_{\times}&0\\h_{\times}&P-h_{+}&0\\0&0&P\end{pmatrix}
$$

![σᵢⱼ regime matrix](../../../web/img/illustrations/eq-sigma-matrix.en.svg)

*Pressure, shear and dipole modes in one field.*

Glossary: $P_0$ basal pressure; $P_{\mathrm{esp}}$ local spatial pressure; $\rho_0$ effective density of the medium (relation $2P_0/\rho_0=c^2$ in C.3); $n(P)$ effective index; $\Phi$ Newtonian potential.

## Contrast with accepted physics

| Line | Honest relationship |
|------|---------------------|
| **General Relativity** | Accepted and tested (Mercury's precession, lensing, Shapiro delay, binary pulsars, GW). TUEP only reproduces, at the level of a sketch, the weak-field limit. No Einstein-type field equations are derived from $\sigma_{ij}$, nor a 4D geometry ([Axiom III](../axiomas/III-sin-tiempo.md) excludes it as ontology). |
| **LIGO / Virgo** | GW observations compatible with GR. TUEP limits itself to saying that $h_+,h_\times$ fit in $\sigma_{ij}$ (F4); the propagation equation and the source (quadrupole, energy loss of binaries) are missing. |
| **Le Sage (18th–19th century)** | Historical precedent. The classical criticisms (drag on moving bodies, heating through absorption) do not apply directly because here pressure is a static field of the lattice and not a flux of particles; but this must be **demonstrated** with dynamics (what happens to a knot pattern moving relative to the lattice?). |
| **Analogue gravity** (Unruh, Volovik) | Mathematical borrowing: an effective metric for waves in a medium with index $n(\mathbf{x})$. It is an analogy model in laboratory systems, not a proof of real emergent gravity. |
| **Entropic gravity** (Verlinde) | Conceptual affinity (emergent gravity); a different program, also debated. |
| **Loop quantum gravity / CDT** | Borrowing of area/volume operators (entry [02](02-cuantizacion-area-volumen.md)) and of discretization; they do not constitute endorsement. |


## Falsifiability and risks

**Related tests of the F1–F6 plan** (see [entry 11](11-falsabilidad-F1-F6.md)):

- **F4 (LIGO/Virgo polarizations):** requires dominance of $h_+,h_\times$; the report declares it "compatible if $\sigma_{ij}$ includes shear" (compatibility by design). Risk: the trace $P$ allows scalar waves; observations favor tensor polarizations.
- **F5 (BMV / gravitational entanglement):** requires a quantitative prediction mediated by $P_{\mathrm{esp}}$, not yet formulated. If gravity is a deterministic classical field, the standard argument that "a classical mediator cannot generate entanglement" would require TUEP to specify its proposal.
- **F1/F6:** the value $c_{\mathrm{local}}=c/n$ must coexist with the isotropy of $c$ and with the privileged frame of the lattice.

**Risks and open work:**

1. **Possible factor-2 inconsistency (Eq. 16 vs Eq. 17) — to be verified.** With Eq. 13, $n\approx1+G\mathcal{T}/(rc^2)=1-\Phi/c^2$, which corresponds to $c_{\mathrm{local}}\approx c(1+\Phi/c^2)$. The metric of Eq. 17 requires, for light rays, $n\approx1-2\Phi/c^2$. An index $n=1-\Phi/c^2$ is equivalent to PPN $\gamma=0$, which would give half the light deflection and Shapiro delay of GR and would be excluded by measurements (Cassini). The clock redshift, on the other hand, does coincide with GR. This indicates that the **spatial** part of the metric (the factor $1-2\Phi/c^2$ in $d\mathbf{x}^2$) is missing; without deriving it, gravitational lensing is not recovered quantitatively. Wiki note: this is a reading by the team that should be confirmed against the report before citing it to the committee.
2. **Absence of drag:** demonstrate that a moving knot feels no resistance from the lattice (compatibility with stable orbits).
3. **PPN parameters ($\gamma,\beta$):** only discussed at first order; second order (perihelion precession), frame-dragging effects (Lense–Thirring) and gravitomagnetism are missing.
4. **Dynamical horizons and collapse:** Eq. 13 is linear; the horizon as $P_{\mathrm{esp}}\to0$ is an uncontrolled extrapolation; the singularity/internal structure and the thermodynamics (entropy, Hawking radiation) are missing.
5. **Origin of $G$ and $\rho_0$:** $2P_0/\rho_0=c^2$ is an imposed relation; $G$ enters as input, not as output.
6. **Energy loss of binaries and wave sources:** requires evolution equations for $h_{+,\times}$ and their coupling to the matter quadrupole.
7. **Equivalence principle** as the identification $\mathcal{T}_{\mathrm{inertial}}=\mathcal{T}_{\mathrm{grav}}$: it should be derived, not assumed.

**Failure criteria:** F4 and F5; quantitative discrepancy with light deflection / Shapiro delay / precession without a free parameter that repairs it.

## References

- Scientific report v3 (file `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §11 (11.1–11.5), Eq. 13–18; Appendix C.3; Appendix D.
- Defense memo: [`studies/defense/apartados/08-gravedad-subpresion/memoria.md`](../../../studies/defense/apartados/08-gravedad-subpresion/memoria.md).
- Einstein, A. (1915/1916). *Die Grundlage der allgemeinen Relativitätstheorie.*
- Abbott, B. P. et al. (LIGO/Virgo). *Observation of Gravitational Waves* (2016+).
- Unruh, W. G. (1981). *Experimental black-hole evaporation?*; Volovik, G. E., *Universe in a Helium Droplet*.
- Verlinde, E. (2011). *On the Origin of Gravity and the Laws of Newton.*
- Bertotti, B., Iess, L. & Tortora, P. (2003). *A test of general relativity using radio links with the Cassini spacecraft* (Nature) — bound on PPN $\gamma$.
- Related entries: [Axiom V](../axiomas/V-velocidad-c.md), [07 · Unification](07-unificacion-fuerzas.md), [09 · Dilation](09-dilatacion-mecanica.md), [11 · Falsifiability](11-falsabilidad-F1-F6.md).
