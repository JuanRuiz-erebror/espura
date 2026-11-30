---
id: ax-III
title: "Axioma III · Sin tiempo dimensional"
status: complete
group: axiomas
report: "§3, §12"
demo: null
---

# Axioma III · Sin tiempo dimensional

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica. La recuperación de las fórmulas relativistas es, hoy, un **esquema de trabajo**, no una derivación cerrada.

## La idea simple

Solemos imaginar el tiempo como un río por el que viajamos, o como una cuarta dimensión parecida a las tres del espacio. TUEP propone otra imagen: el universo se parece más a una película que se proyecta **fotograma a fotograma**. En cada fotograma, todo el Espacio tiene un estado definido, **a la vez**. Lo que llamamos «tiempo» sería simplemente **contar fotogramas**, no recorrer una dimensión.

Un reloj, de hecho, no mide ningún río: cuenta oscilaciones. Si vamos rápido y nuestro reloj marca menos, TUEP busca explicarlo como un asunto mecánico: parte del «esfuerzo» del reloj se gasta en desplazar su patrón por el Espacio y le queda menos para hacer sus propios tics. Los datos de la relatividad (muones, GPS…) no se discuten: se trata de reproducirlos con otra interpretación.

Que no haya tiempo como dimensión **no significa que no haya cambio**. Hay cambio, y está ordenado por un contador común. Esta parte es la más delicada de comparar con la relatividad y hoy es un **esquema de trabajo**, no una derivación cerrada.

## En una mirada

- El tiempo **no es una dimensión** que se mezcle con el espacio.
- Lo que existe es el **Presente Global**: la «foto» completa del Espacio en este instante.
- El cambio se cuenta con un número entero de «fotogramas» (en las fórmulas, \(\tau\)).
- Los relojes que van más lentos se explican como un efecto **mecánico** (menos tics por fotograma), no como geometría del tiempo.
- Es el axioma más expuesto a la comparación con la relatividad.

## Dónde encaja en el camino

Ya conoces el Espacio único (I) y su malla rígida (II). Este axioma añade que la malla comparte un **mismo contador de cambio**, sin tiempo geométrico. Lo siguiente (Axioma IV) da la regla concreta que pasa de un fotograma al siguiente. Hilo general: **Espacio → celdas → solo tensión → luz, materia y gravedad**; aquí aparece el «reloj común» que hace posible la dinámica.

## Enunciado

El parámetro \(t\) de la relatividad no es una coordenada geométrica real mezclable con las coordenadas espaciales. Solo existe el Presente Global simultáneo: la configuración de tensiones de todas las celdas.

**Formulación** (informe v3, §3).

$$
ds^{2}=-c^{2}dt^{2}+d\mathbf{x}^{2}\quad\text{(no fundamental en TUEP)},\qquad \text{existe } \mathcal{C}(\tau),\ \tau\in\mathbb{N}.
$$

![Presente global frente a Minkowski](../../web/img/illustrations/eq-presente.svg)

*Lo fundamental es la foto 𝒞(τ) de la red, no una métrica 3+1.*

## Desarrollo

### Primero en palabras claras

Un pequeño vocabulario, sin fórmulas:

- **Presente Global:** la fotografía completa de todas las celdas en un mismo instante.
- **Fotograma número τ:** el número de orden de esa fotografía (1, 2, 3…). Es solo un contador.
- **Tiempo \(t\) de los relojes:** una forma cómoda de medir ese contador en segundos; no es una dimensión.
- **Reloj lento:** un reloj que, por moverse o por estar bajo gravedad, completa menos ciclos internos entre dos fotogramas.

Las ecuaciones aparecen más abajo y son un esquema; entender la idea no las necesita.

### El argumento, paso a paso

Si el Espacio es la única sustancia (Axioma I), añadir una dimensión temporal que se mezcle con las espaciales **diluye** esa sustancia en un «espacio-tiempo» de cuatro dimensiones. Para mantener la ontología limpia, TUEP prohíbe esa mezcla como entidad fundamental.

En su lugar postula un **Presente Global**: en cada paso \(\tau\), toda la red tiene un estado definido y compartido, \(\mathcal{C}(\tau)\). No hay «pasado» ni «futuro» físicos que existan como regiones del universo; solo existe el estado actual y la regla que lo actualiza (Axioma IV). El cambio se **cuenta**, no se «recorre».

### Qué se prohíbe y qué se conserva

- **Prohibición ontológica.** Se rechaza la métrica de Minkowski como «lo que hay». No se prohíbe usarla como **herramienta efectiva** si resulta recuperable.
- **Conservación operacional.** Los relojes, las mediciones y los resultados experimentales relativistas son hechos a reproducir. TUEP no discute los datos (dilatación de muones, GPS, etc.), discute su interpretación ontológica.
- **Parámetro efectivo.** \(t\) queda como una medida continua aproximada del conteo \(\tau\,\Delta\tau\); en la métrica emergente del informe (Eq. 17) \(t\) es «solo un parámetro de conteo continuo efectivo», no una dimensión.

### Dilatación sin dimensión temporal (esquema del informe §12)

Si el Presente es global, ¿por qué un reloj en movimiento marca menos? El informe propone (Proposición 2) que un átomo —nudo más orbitales— que avanza con velocidad \(v\) respecto a la red **gasta parte de su presupuesto de actualización** por ciclo en trasladar su patrón de celda en celda; queda menos para su oscilación interna. Por un balance pitagórico de pasos de red:

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}.
$$

![Dilatación por movimiento (datos)](../../web/img/illustrations/eq-nu-v.svg)

*Curva ν(v)/ν₀ = √(1−v²/c²) calculada.*

El tiempo no se dilata: el oscilador completa menos ciclos internos por pulso global \(\tau\). Análogamente, bajo subpresión gravitatoria la rigidez efectiva cae y la frecuencia local disminuye:

$$
\nu_{\mathrm{local}}=\nu_0\sqrt{\frac{P_{\mathrm{esp}}}{P_0}}.
$$

![Dilatación gravitatoria (datos)](../../web/img/illustrations/eq-nu-local.svg)

*Curva ν_local/ν₀ = √(P_esp/P₀) y aproximación 1+Φ/c².*

**Etiqueta de honestidad:** esto reproduce las *fórmulas numéricas* relativistas como hipótesis de trabajo; no demuestra que la red implique invariancia de Lorentz efectiva ni elimina todas las dificultades (sincronización operacional, transformaciones entre observadores). Esas cuestiones siguen abiertas.

### Sincronización: Presente de red frente a sincronización operacional

Existe una distinción delicada. La relatividad define simultaneidad operacionalmente (señales luminosas, convención de Einstein). TUEP postula una simultaneidad **de la red** (el mismo \(\tau\) para todas las celdas), potencialmente no accesible a un observador interno. Si esa simultaneidad fuera observable, equivaldría a un **marco de reposo de la red** (amenaza F6). Si no lo es, hay que mostrar *por qué* queda oculta sin ajuste fino.

### Encaje en el sistema

| Se apoya en | Sirve para |
|-------------|------------|
| Axiomas I–II | Ciclos (IV), \(c\) (V), dilatación mecánica (§12), correlaciones (§13) |
| Shape Dynamics (inspiración) | Soporte conceptual de simultaneidad global posible |

## Fórmulas

La métrica de Minkowski **no** es fundamental; lo que existe es la foto global de la red \(\mathcal{C}(\tau)\):

$$
ds^{2}=-c^{2}dt^{2}+d\mathbf{x}^{2}\ \ (\text{no fundamental}),\qquad
\mathcal{C}(\tau)=\{\,U_i(\tau),\ \mathcal{T}_{ij}(\tau),\ \psi_i(\tau)\,\}_{i}.
$$

![ds² no fundamental](../../../web/img/illustrations/eq-minkowski-reject.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

Parámetro efectivo (el «tiempo» en segundos es solo un contador de fotogramas):

$$
t_{\mathrm{ef}}\approx\tau\,\Delta\tau.
$$

![Fotogramas τ y duración Δτ](../../web/img/illustrations/eq-tau-frames.svg)

*Cada ciclo actualiza toda la red a la vez; \(t_{\mathrm{ef}}\) solo etiqueta el número de ciclos.*

Dilatación por movimiento (Proposición 2, esquema): parte del presupuesto del ciclo se gasta en saltar celdas:

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}.
$$

![Dilatación por movimiento (datos)](../../web/img/illustrations/eq-nu-v.svg)

*Curva ν(v)/ν₀ = √(1−v²/c²) calculada.*

Dilatación por subpresión (y métrica débil efectiva, Eq. 17, solo esquema):

$$
\nu_{\mathrm{local}}=\nu_0\sqrt{\frac{P_{\mathrm{esp}}}{P_0}},\qquad
ds^{2}=-\Bigl(1+\tfrac{2\Phi}{c^{2}}\Bigr)c^{2}dt^{2}+\Bigl(1-\tfrac{2\Phi}{c^{2}}\Bigr)d\mathbf{x}^{2},\quad
\Phi=-\frac{G\mathcal{T}}{r}.
$$

![Dilatación gravitatoria (datos)](../../web/img/illustrations/eq-nu-local.svg)

*Curva ν_local/ν₀ = √(P_esp/P₀) y aproximación 1+Φ/c².*


## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Relatividad especial y general | Consenso operacional contrastado con alta precisión; hay que **reproducir** sus predicciones (dilatación, corrimiento al rojo gravitatorio, lentes). TUEP las reinterpreta, no las niega. |
| Espacio-tiempo de Minkowski | Aquí no es fundamental; sí podría ser un descriptor efectivo si se derivara. |
| Shape Dynamics, tiempo emergente | Afinidad: simultaneidad global posible sin contradecir observaciones locales. |
| Presentismo filosófico | Afinidad ontológica; no es argumento físico. |
| QFT y fundamentos cuánticos | Un Presente global se vincula con la lectura de correlaciones (informe §13); aún especulativo. |

## Falsabilidad y riesgos

- **Criterios implicados:** F1 y F6 principalmente. F6 (unidireccionalidad de \(c\)): si se detectara un marco de reposo, el Presente de red tendría una firma observable; si no, la teoría debe explicar su ocultación sin ajuste fino.
- **Criterio de caída práctica:** fallo en las dilataciones (movimiento y gravedad) ⇒ caída práctica del axioma.
- **Trabajo abierto:**
  - Derivar Lorentz efectivo **sin** contrabandear un \(t\) geométrico.
  - Aclarar la sincronización operacional frente al Presente de red.
  - Reproducir la relatividad general más allá del campo débil.
- **Riesgo de lectura:** «sin tiempo» no significa «sin cambio»: significa cambio indexado por un contador discreto, sin dimensión temporal geométrica.

## Referencias

- Informe científico Espura / TUEP v3, §3 (Axioma III), §11.3 (Eq. 16–17), §12 (dilatación mecánica; Proposición 2), §13, §14.
- Memoria técnica: `studies/defense/axiomas/III-sin-tiempo/memoria.md`.
- Shape Dynamics (Barbour et al.); Einstein (1905); ver Apéndice E del informe.
