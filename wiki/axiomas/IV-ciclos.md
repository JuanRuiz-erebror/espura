---
id: ax-IV
title: "Axioma IV · Ciclos discretos"
status: complete
group: axiomas
report: "§3, §6"
demo: null
---

# Axioma IV · Ciclos discretos

> Estatus: hipótesis formalizada (PureSpace / TUEP). No constituye validación empírica. Las ecuaciones de actualización son un modelo propuesto; su estabilidad numérica y su medida de «tensión total» siguen por fijar.

## La idea simple

Si el universo avanza fotograma a fotograma (Axioma III), hace falta una **regla** que convierta un estado en el siguiente. En cada golpe de un metrónomo universal, cada celda decide su nuevo estado mirando solo a sus vecinas más próximas. Todas deciden a la vez. Ese golpe es un **ciclo**.

Como cada celda solo se entera de lo que ocurre a su lado, un empujón se transmite de vecina en vecina. Así nacen las ondas. La regla también admite «nudos»: patrones que se quedan atrapados y no se deshacen — candidatos a materia. La tensión total no se crea ni se destruye de un ciclo al siguiente; solo se reparte. La malla sigue rígida: lo que se actualiza es la tensión, no la geometría.

## En una mirada

- Todo el Espacio se actualiza **a la vez**, en pasos o ciclos.
- Cada celda solo mira a sus **vecinas** (las que comparten cara).
- De esta regla salen **ondas** que se propagan de celda en celda.
- La regla permite **nudos estables**: candidatos a materia.
- La tensión total se **conserva**; la malla sigue **fija**.

## Dónde encaja en el camino

Tras el Espacio (I), las celdas rígidas (II) y el contador común (III), este axioma pone la **regla del juego**: qué cambia de un ciclo al siguiente, siempre con información local. El Axioma V extraerá la consecuencia inmediata: si la información solo salta de celda en celda, existe una velocidad máxima.

## Enunciado

El cambio se indexa por \(\tau\in\mathbb{N}\). La transición del Presente \(\tau\) al \(\tau+1\) es una actualización simultánea de toda la red, sujeta a conservación global de la tensión elástica total (salvo términos fuente topológicos acotados).

**Formulación** (informe v3, §3).

$$
\mathcal{C}(\tau)\longmapsto\mathcal{C}(\tau+1)\ \text{(simultánea)},\qquad \sum_i\mathcal{H}_i(\tau+1)=\sum_i\mathcal{H}_i(\tau)+S_{\mathrm{top}}.
$$

![Presente global frente a Minkowski](../../web/img/illustrations/eq-presente.svg)

*Lo fundamental es la foto 𝒞(τ) de la red, no una métrica 3+1.*

Aquí \(\mathcal{H}_i\) es la tensión elástica local de la celda \(i\) y \(S_{\mathrm{top}}\) el término fuente topológico acotado. La segunda igualdad es la forma esquemática del enunciado: la definición precisa de \(\mathcal{H}\) es trabajo abierto.

## Desarrollo

El Axioma III elimina el tiempo como dimensión. Un universo sin tiempo geométrico necesita algún generador de cambio. Ese generador es el contador \(\tau\): cada «tic» global actualiza a la vez todas las celdas. No hay una flecha que viaja por una dimensión; hay una regla que transforma un estado en el siguiente.

La regla es **local**: cada celda se actualiza solo con información de sus vecinas inmediatas (las 4 que comparten cara). La **simultaneidad** es de la red (todas se actualizan con el mismo \(\tau\)); la **localidad** es de la información (nada llega más lejos que una celda por ciclo; Axioma V).

En la práctica, cada ciclo hace tres cosas: cada celda lee lo que llega de sus vecinas; combina esas aportaciones con un efecto recuperador que, si es lo bastante fuerte, permite nudos estables; y todas escriben el nuevo estado al mismo tiempo. Las ecuaciones de más abajo son la versión precisa de ese esquema. Conviene decirlo ya: es un modelo propuesto, no uno ajustado a datos; la estabilidad numérica sigue abierta.

### Variables de estado

Para cada celda \(i\) en el Presente \(\tau\) (informe §6.1):

- \(U_i(\tau)\in SU(2)\): orientación / torsión interna (fase).
- \(\Theta_i(\tau)\): ángulo escalar de torsión asociado.
- \(\mathcal{T}_{ij}(\tau)\): flujo de tensión por la cara compartida \(\langle i,j\rangle\).
- \(\psi_i(\tau)\): sobrepresión (+) / subpresión (−) escalar (traza de \(\sigma\)).

### Regla de actualización

La **ecuación maestra de actualización** (Eq. 5 del informe) es

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big).
$$

![Actualización local de la fase interna](../../web/img/illustrations/eq-cycle-U.svg)

*Los flujos de las caras vecinas giran U_i en cada ciclo.*

El primer término suma el flujo recibido por las caras de la celda; el segundo es un potencial periódico no lineal que permite **confinamiento de solitones** (nudos, que luego son la materia: Axioma I, \(m\leftrightarrow\mathcal{T}_{\text{nudo}}\)). \(\alpha\) y \(\beta\) son constantes de acoplo y de no linealidad.

### Ondas

Linealizando en \(\psi_i\) respecto a la presión basal \(P_0\) se obtiene (Eq. 6) el sistema de osciladores acoplados

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}=\frac{c^{2}}{l_P^{2}}\sum_{j\in\partial i}\bigl(\psi_j(\tau)-\psi_i(\tau)\bigr)-\omega_0^{2}\sin\psi_i(\tau).
$$

![Onda continua con término no lineal](../../../web/img/illustrations/eq-wave-sine.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

Como \(c=l_P/\Delta\tau\), el factor \(c^{2}/l_P^{2}=1/\Delta\tau^{2}\). Despejando se obtiene un paso explícito:

$$
\psi_i(\tau+1)=2\psi_i(\tau)-\psi_i(\tau-1)+\sum_{j\in\partial i}\bigl(\psi_j(\tau)-\psi_i(\tau)\bigr)-\Delta\tau^{2}\omega_0^{2}\sin\psi_i(\tau).
$$

![Actualización discreta ψ(τ+1)](../../../web/img/illustrations/eq-wave-update.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

Observaciones:

- La ecuación es de segundo orden en \(\tau\): el estado \(\mathcal{C}(\tau)\) debe incluir \(\psi_i(\tau-1)\) (o una variable conjugada) para que la transición sea de primer orden.
- La malla no se mueve: la «onda» es la cascada de activación de caras y aristas.
- *Nota de esta wiki (a verificar):* con coeficiente de acoplo unidad y grado 4 por celda, un esquema explícito de este tipo puede situarse en el borde o más allá del límite de estabilidad tipo CFL. Por eso la normalización exacta (geometría del disfenoides frente a \(c=l_P/\Delta\tau\)) y la estabilidad numérica figuran como riesgos abiertos.

### Conservación

Sin fuentes topológicas la tensión total se mantiene ciclo a ciclo. Con fuentes, la variación está acotada por \(S_{\mathrm{top}}\). En código, una violación de conservación sin topología se interpreta como **bug**, no como física.

### Encaje en el sistema

| Se apoya en | Sirve para |
|-------------|------------|
| Axiomas I–III | Velocidad \(c\) (V), dinámica de tensión (§6), ondas hertzianas (§7), ecuación maestra \(E=\mathcal{T}c^2\) |
| Vecindad por caras (II) | Propagación acotada |

## Fórmulas

Actualización de la fase interna (Eq. 5):

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big).
$$

![Actualización local de la fase interna](../../web/img/illustrations/eq-cycle-U.svg)

*Los flujos de las caras vecinas giran U_i en cada ciclo.*

Ecuación de onda discreta (Eq. 6) y relación de dispersión lineal (Eq. 7):

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|.
$$

![Dispersión de la red (datos)](../../web/img/illustrations/eq-dispersion.svg)

*Curva calculada ω(k) frente a ck.*

Límite de ondas largas (\(k\,l_P\ll1\)): \(\omega\approx ck\), sin dispersión. Para \(\lambda\to2l_P\): corte de Bragg y velocidad de grupo \(\to0\).

Escala del ciclo (valor de referencia derivado de \(c=l_P/\Delta\tau\), con \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\)):

$$
\Delta\tau=\frac{l_P}{c}\approx5{,}39\times10^{-44}\,\mathrm{s}.
$$

![Esquema de la malla rígida](../../web/img/illustrations/ax-2.svg)

*Apoyo geométrico didáctico; no es una medida.*

(El valor numérico de \(\Delta\tau\) es una consecuencia de adoptar \(c\) medida y \(l_P\) de Planck; el ciclo no es un tiempo físico medible directamente.)

## Figura

![Ciclos τ: actualización simultánea de toda la red](../../web/img/illustrations/ax-4.svg)

*Esquema didáctico de la actualización por ciclos. No es una medida ni una simulación.*


## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Autómatas celulares / superdeterminismo ('t Hooft) | Afinidad determinista: universo como regla local discreta. Compartir estructura no implica compartir validez. |
| Teoría de campos continua (QFT, RG) | Contraste: el consenso usa ecuaciones continuas; aquí se busca el **límite de ondas largas** de la red que las reproduzca. |
| Redes de espín, CDT | Discretizaciones afines; en TUEP el tiempo no es una dimensión de la red. |
| Skyrme / solitones bariónicos | Herramienta: el potencial \(\sin\Theta\) admite kinks y skyrmiones. |
| Sine-Gordon | Modelo de referencia para el término no lineal. |

## Falsabilidad y riesgos

- **Criterio implicado:** F2 (dispersión de rayos gamma de GRB, Fermi-LAT): la red predice \(\omega(k)\approx ck\) a baja energía con correcciones de orden \((k\,l_P)^2\); si la fenomenología observada es más restrictiva que lo que permite la red, la elección de red/regla cae.
- **Relación con F1/F3:** cualquier red discreta fija puede dejar rastros (anisotropía, pixelación) que deben ser compatibles con las cotas actuales.
- **Trabajo abierto:**
  - Estabilidad numérica de la actualización y fijación de \(\alpha\), \(\beta\), \(\omega_0\) y \(\Delta\tau\).
  - Definir bien la medida de «tensión total» \(\mathcal{H}\).
  - Mostrar que el límite continuo es el esperado (Apéndice C.1 del informe).
- **Criterio de bug:** violación de conservación sin topología es error de implementación.

## Referencias

- Informe Científico General PureSpace / TUEP, §3 (Axioma IV), §6 (Eq. 5–7), §8.1 (solitones), Apéndice C.1 (límite continuo), §14.
- Memoria técnica: `studies/defense/axiomas/IV-ciclos/memoria.md`.
- 't Hooft (superdeterminismo, autómatas celulares); Skyrme; ver Apéndice E del informe.
