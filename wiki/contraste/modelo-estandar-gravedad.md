---
id: ct-sm
title: "Modelo Estándar + gravedad (problema abierto)"
status: complete
group: contraste
report: "§1–2, §10–11"
demo: tension
---

# Modelo Estándar + gravedad (problema abierto)

> Estatus: hipótesis formalizada (PureSpace / TUEP). No constituye validación empírica.

## La idea simple

El Modelo Estándar describe con gran éxito tres fuerzas cuánticas y la materia fermiónica; la gravedad queda fuera. Ese hueco motiva programas de unificación, pero **no valida** ninguno de ellos. TUEP propone que las cuatro fuerzas sean cuatro regímenes del mismo tensor de tensión sobre la red de disfenoides. Hoy es reorganización conceptual: no reproduce constantes de acoplo, simetrías gauge ni amplitudes.

## En una mirada

- El ME cubre tres fuerzas cuánticas; la gravedad vive en la RG clásica.
- Mapa del ME sin hipótesis PureSpace: [qué dice hoy](modelo-estandar-hoy.html) · [partículas y fuerzas](particulas-y-fuerzas.html) · [lo que no cubre](limites-abiertos-del-me.html).
- El problema abierto motiva candidatas; no corona a ninguna.
- TUEP: cuatro fuerzas = cuatro regímenes del mismo tensor (Axioma VI; apartado 07).
- Honestidad: aún no hay constantes, gauge ni amplitudes.

## Desarrollo

### 1. Definiciones (consenso)

| Sector | Contenido aceptado |
|--------|--------------------|
| QCD | Interacción fuerte; confinamiento; hadrones |
| Electrodébil | $SU(2)_L\times U(1)_Y$ → $U(1)_{\mathrm{EM}}$; $W,Z,\gamma$ |
| QED | Fotón; carga eléctrica |
| RG | Gravedad como curvatura; ondas gravitatorias |
| Hueco | No hay marco único ME+gravedad cuantizada contrastado |

### 2. Definiciones (TUEP)

| Régimen de $\sigma_{ij}$ | Fuerza asociada (hipótesis) |
|--------------------------|-----------------------------|
| Enclavamiento topológico | Fuerte |
| Modo dipolar (espín 1) | Electromagnetismo |
| Reconfiguración de nudo | Débil |
| $\nabla P$ + $(h_+,h_\times)$ | Gravedad |

**Presión hidrostática:**

$$
P=\tfrac13\mathrm{Tr}\,\sigma
$$

![Presión como traza de σ](../../../web/img/illustrations/eq-sigma-pressure.svg)

*Sector isótropo del mismo tensor.*

### 3. Qué aporta PureSpace (y qué queda)

**Aporta (ontológico).** No hace falta «otra sustancia» para la gravedad ni campos ajenos al Espacio: un solo medio, un solo tensor.

**Queda abierto (cuantitativo):**

- Grupos gauge $SU(3)\times SU(2)\times U(1)$ y mecanismo de Higgs.
- Constantes $\alpha_s$, $\alpha$, $G_F$, $G$.
- Sector dipolar formalizado sin contradicción con $\sigma$ simétrico (laguna del informe §10.1).
- Límite RG: recuperar $G_{\mu\nu}=8\pi G T_{\mu\nu}$ desde $\nabla P$.

## Fórmulas

**Tensor de esfuerzos (Eq. 12, dirección $z$):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![Matriz de regímenes σᵢⱼ](../../../web/img/illustrations/eq-sigma-matrix.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

**Modo EM esquemático (Eq. 8):**

$$
\sigma^{(\mathrm{EM})}_{ij}(\mathbf{x},\tau)=e_i\,k_j\,\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\mathrm{sim.},
\qquad \mathbf{e}\perp\hat{\mathbf{k}}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Polarización e perpendicular a la propagación k; malla fija.*

**Ecuación maestra (puente masa–energía):**

$$
E=\mathcal T\,c^{2}=\mathcal T\left(\frac{\ell_P}{\Delta\tau}\right)^{2}
$$

![E = 𝒯 · (ℓ_P/Δτ)² sobre la red](../../../web/img/illustrations/eq-master-network.svg)

*Energía = tensión del Espacio × (ℓ_P/Δτ)².*

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| ME (tres fuerzas + materia) | Fenomenología contrastada; TUEP debe recuperarla |
| RG | Contrastada a escalas clásicas; TUEP ofrece imagen de subpresión (apartado 08) |
| Unificación ME+gravedad | Problema abierto del consenso; TUEP es **candidata hipotética** |
| Predicción diferencial | Aún no; ver F1–F6 y cotas numéricas pendientes |

## Falsabilidad y riesgos

- Si no emerge un sector gauge efectivo, TUEP no sustituye al ME.
- F4: polarizaciones LIGO compatibles por diseño; el modo escalar $P$ debe estar suprimido.
- No afirmar «unificación demostrada».

## Referencias

- Informe v3 §1–2, §10–11; [Comparación PureSpace ↔ Modelo Estándar](comparacion-espura-modelo-estandar.html); [07 · Unificación](07-unificacion-fuerzas.html); [08 · Gravedad](08-gravedad-subpresion.html); [Axioma VI](VI-tensor-sigma.html).
