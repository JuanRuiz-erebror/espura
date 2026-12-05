---
id: ct-const
title: "Constantes h, G, ℓ_P en TUEP"
status: complete
group: contraste
report: "§2, §9, §11"
demo: null
sims: "../../web/simulations/index.html#falsify"
fig: ../img/illustrations/eq-constants-status.svg
---

# Constantes $h$, $G$, $\ell_P$ en TUEP

> Estatus: hipótesis formalizada (TUEP). **No** explica hoy el valor numérico de $h$ ni de $G$. No constituye validación empírica.

## La idea simple

En física aceptada, la constante de Planck fija el tamaño de los cuantos de acción y $G$ la intensidad de la gravedad; juntas con $c$ definen la longitud de Planck. TUEP **usa** esas constantes: la longitud de Planck es el tamaño de celda, $c$ es el ritmo máximo de la red, $E=h\nu$ se relee como tensión viajera, y $G$ aparece en la forma newtoniana de la subpresión. Lo que **no** hace todavía es **calcular** por qué $h$ y $G$ valen lo que valen a partir solo de la red de disfenoides.

## En una mirada

- La longitud de Planck se **adopta** como tamaño de celda: viene del consenso, no la calcula TUEP.
- La constante de Planck se **usa** (energía de la luz, espectros de área…), pero **no se deduce** desde la red.
- La constante de Newton entra por **empalme** con la forma newtoniana de la gravedad (apartado 08); tampoco se predice su valor.
- La meta abierta es obtener esas constantes desde la tensión de la red, sin meterlas a mano.
- Criterio de éxito: un número comparable a la medida, sin ajustar de entrada, y compatible con F1–F6.

## Dónde encaja

Tras [masa–energía](masa-energia.md), [gravedad por subpresión](../apartados/08-gravedad-subpresion.md) y junto a [F1–F6](../apartados/11-falsabilidad-F1-F6.md). Complementa [Newton · Planck · Maxwell · Einstein](correlacion-newton-planck-maxwell-einstein.md). Consola: [Simulación → F1–F6 · constantes](../../web/simulations/index.html#falsify).

## Desarrollo

### 1. Tabla de estatus (honesta)

![h · G · ℓ_P · estatus en TUEP](../../web/img/illustrations/eq-constants-status.svg)

| Constante | En consenso | En TUEP hoy | Etiqueta |
|-----------|-------------|-------------|----------|
| $\ell_P$ | $\sqrt{\hbar G/c^{3}}\simeq 1{,}616\times10^{-35}\,\mathrm{m}$ | Tamaño de celda; input de la red | **Adoptada** |
| $c$ | $299\,792\,458\,\mathrm{m/s}$ (definición SI) | $c\equiv\ell_P/\Delta\tau$; $\Delta\tau$ se **obtiene** si se fijan $\ell_P$ y $c$ | Definición de red + dato |
| $h$ / $\hbar$ | Cuanto de acción; $E=h\nu$ | Identificación $E=h\nu=\mathcal{T}_\gamma c^{2}$; aparece en fórmulas de contraste | **Usada / empalme** |
| $G$ | $6{,}674\times10^{-11}\,\mathrm{m}^{3}\mathrm{kg}^{-1}\mathrm{s}^{-2}$ | Forma newtoniana vía $P_{\mathrm{esp}}$; Eq. 15 cuadra al poner $m_P^{2}=\hbar c/G$ | **Empalme** |
| $\gamma$ (área) | Parámetro tipo Barbero–Immirzi en LQG | Libre a fijar empíricamente en TUEP | **Libre** |
| $\kappa$, $\tau_{\mathrm{nudo}}$ | — | Normalización de la ecuación maestra; sin valor propio | **Pendiente** |

### 2. Fórmulas de contraste (no son derivaciones)

Longitud de Planck (consenso, adoptada):

$$
\ell_P=\sqrt{\frac{\hbar G}{c^{3}}}
$$

![Longitud de Planck ℓ_P](../../web/img/illustrations/eq-planck-length.svg)

*Dato de contraste · no validación TUEP.*

Ecuación maestra y cuanto de luz (lectura TUEP):

$$
E=\mathcal{T}\,c^{2},\qquad E=h\nu=\mathcal{T}_\gamma\,c^{2}
$$

![Cuanto de Planck E = hν](../../web/img/illustrations/eq-planck-quantum.svg)

*h entra del consenso; TUEP aporta la lectura en $\mathcal{T}$.*

Gravedad newtoniana (empalme; apartado 08):

$$
F_G=G\frac{\mathcal{T}_1\mathcal{T}_2}{r^{2}},\qquad m_P=\sqrt{\frac{\hbar c}{G}}
$$

![1/r² force (datos)](../../web/img/illustrations/eq-FG.svg)

*Al sustituir $m_P^{2}=\hbar c/G$ la identidad es algebraica — no calcula $G$.*

### 3. Pipeline hipotético para *explicar* el valor

![Pipeline hipotético para explicar valores](../../web/img/illustrations/eq-constants-pipeline.svg)

Orden de trabajo propuesto (abierto):

1. **Dinámica cerrada** de $\sigma_{ij}$ y presión basal $P_0$ en la malla 3D (sin meter $G$).
2. Obtener un **$G_{\mathrm{eff}}$** como acoplo $\mathcal{T}\leftrightarrow\nabla P$ en el límite débil; comparar con $G$ medida.
3. Ligar un **cuanto de acción** $\hbar_{\mathrm{eff}}$ a ciclo/red (acción por actualización, fase por $\Delta\tau$, o espectro de área *calculado*).
4. Entonces $\ell_P=\sqrt{\hbar_{\mathrm{eff}} G_{\mathrm{eff}}/c^{3}}$ dejaría de ser input — **si** el círculo cierra sin ajuste fino prohibido por F1–F6.

Hoy el círculo está **abierto**: se fijan $\ell_P$ y $c$ medido y se reexpresa el resto.

**Lab numérico (consola · F1–F6 · h·G·ℓ_P):** `runGeffLab` en el núcleo fija un nudo de subpresión, relaja Laplace en el grafo (sin $G$), ajusta $\delta P\approx -A/r$ y reporta $G_{\mathrm{eff}}=A c^{2}/(2 P_0\mathcal{T})$ en unidades $\ell_P=c=1$ (donde $G_{\mathrm{Newton}}\equiv 1$). Es el *método* del pipeline, no una predicción CODATA; la conversión SI con $a=\ell_P$ es circular.

### 4. Criterio de que «sí se explicó»

- Número **sin** poner $G$ o $h$ como dato de ajuste primario.
- Comparación cuantitativa con el valor medido (al menos orden de magnitud controlado; idealmente % o mejor).
- Dependencia explícita de parámetros geométricos de la red (aristas del disfenoide, $P_0$, …).
- Región de parámetros **excluida** por F1–F6 publicada.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| CODATA / SI | Fuente de los valores numéricos que TUEP adopta |
| LQG ($\gamma$, espectro $A(j)$) | Inspiración de contraste; $\gamma$ no está fijada en TUEP |
| RG + Newton | $G$ es input; TUEP recupera la **forma** $1/r^{2}$ en esquema, no el valor |
| MQ / $E=h\nu$ | Consenso; TUEP reinterpreta, no deriva $h$ |

## Falsabilidad y riesgos

- Afirmar que TUEP «explica $G$» o «explica $h$» **hoy** sería incorrecto.
- Riesgo de tautología: si $\mathcal{T}\equiv m$ y $G$ se inserta a mano, no hay predicción nueva.
- Si el único modo de cuadrar $G_{\mathrm{eff}}$ exige anisotropía o LIV ya excluidas (F1/F2/F6), esa rama cae.

## Referencias

- Informe v3 §§2, 9, 11; Apéndice sobre empalme $m_P$.
- [02 · Cuantización](../apartados/02-cuantizacion-area-volumen.md), [06 · Ecuación maestra](../apartados/06-ecuacion-maestra.md), [08 · Gravedad](../apartados/08-gravedad-subpresion.md), [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
- [Masa–energía](masa-energia.md), [Newton · Planck · Maxwell · Einstein](correlacion-newton-planck-maxwell-einstein.md).
- Consola: [F1–F6](../../web/simulations/index.html#falsify).
