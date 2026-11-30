---
id: ax-II
title: "Axioma II · Disfenoides rígidos"
status: complete
group: axiomas
report: "§3–4"
demo: mesh
---

# Axioma II · Disfenoides rígidos

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica. La realizabilidad **geométrica** de la teselación está demostrada; su viabilidad **física** no lo está.

## La idea simple

Si el Espacio es una única sustancia, ¿tiene «grano»? Piensa en un muro de ladrillos iguales: de lejos es una superficie lisa, de cerca ves las piezas. TUEP propone que, a una escala diminuta (la escala de Planck), el Espacio está formado por piezas **idénticas** llamadas **disfenoides**: pequeños bloques de cuatro caras triangulares que encajan cara con cara y arista con arista, llenando todo el espacio.

Lo más importante es que **las piezas no se mueven ni se deforman**. La malla es como un muro cuyos ladrillos están soldados en su sitio. Lo que cambia es cuán «apretadas» o «relajadas» están las caras y las aristas. Es como la ola que hace el público en un estadio: nadie se levanta de su sitio para viajar, y aun así la ola recorre toda la grada.

Así se separan dos cosas: el **soporte**, que es fijo, y el **contenido**, que es la tensión que va cambiando sobre él. Casi todo lo que vendrá después (luz, materia, gravedad) es una historia sobre cómo se reparte esa tensión.

## En una mirada

- El Espacio está hecho de **piezas iguales** (disfenoides) que encajan entre sí.
- Las piezas están **fijas**: la malla no se estira ni se mueve.
- Lo que cambia es la **tensión** (más apretado, más relajado) en caras y aristas.
- Es la respuesta a «¿con qué ladrillos se construye el Espacio?».
- Está demostrado que estas piezas **caben geométricamente**; que la naturaleza funcione así no está demostrado.

## Dónde encaja en el camino

Ya sabes por el Axioma I que todo es Espacio. Este axioma añade la **estructura**: el Espacio se compone de celdas rígidas e iguales. Lo que sigue (Axiomas III y IV) explica cómo cambia esa malla sin necesitar un «tiempo» geométrico. Recuerda el hilo: **Espacio → celdas → solo tensión → luz, materia y gravedad**; aquí estamos en el paso «celdas».

## Enunciado

A escala de Planck, el Espacio está particionado en celdas idénticas con forma de disfenoides tetragonal, acopladas cara con cara y arista con arista. Los vértices son geométricamente fijos: no hay estiramiento ni contracción de la malla.

**Formulación** (informe v3, §3). Teselación monohedral rígida de \(\mathcal{E}^3\) en disfenoides tetragonales de escala \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\), con

$$
\dot{\mathbf{x}}_v = 0\quad\forall\,\text{vértice } v.
$$

![Malla rígida: vértices fijos](../../web/img/illustrations/ax-2.svg)

*Dinámica solo en tensión/distensión de caras y aristas.*

## Desarrollo

### Primero en palabras claras

Tres ideas para quedarte, antes de cualquier geometría:

- **Piezas iguales que encajan:** un solo tipo de ladrillo, repetido, que rellena todo.
- **Malla fija:** los vértices no se desplazan; es la regla de oro de las simulaciones del proyecto.
- **Tensión sobre la malla:** lo que «pasa» en el universo es el cambio de tensión en las caras y aristas, no el movimiento de las piezas.

La demo `mesh` de la consola de simulaciones muestra justo esto. Los ángulos y el vocabulario de panales aparecen más abajo; la primera vez puedes saltártelos.

### El argumento, paso a paso

El Axioma I dice que el Espacio es la única sustancia. Para hablar de tensiones, volúmenes y propagación a escala mínima hace falta una **estructura**: un conjunto de piezas elementales idénticas que se acoplan entre sí. TUEP elige el **disfenoides tetragonal**: un poliedro de 4 vértices, 6 aristas y 4 caras triangulares congruentes. Es el 3-símplex mínimo (menor número de vértices y caras que encierra un volumen).

Dos ideas centrales:

1. **Teselación cerrada.** Cada cara interior pertenece exactamente a dos celdas; la tensión pasa de una celda a otra a través de la cara compartida. Nunca atraviesa «nada».
2. **Rigidez.** La malla no se estira ni se comprime. La dinámica es un **campo de tensión sobre una malla fija**: una onda es una cascada de activación (+)↔(−) de caras y aristas, no el desplazamiento de vértices. La «cizalladura» del Axioma VI es un patrón anisotrópico de tensión con geometría fija.

### Por qué no un tetraedro regular

Un tetraedro regular tiene ángulo diedro

$$
\theta=\arccos\!\left(\tfrac13\right)\approx70{,}528779^\circ .
$$

![Cierre diedral del disfenoides](../../web/img/illustrations/eq-kuhn-close.svg)

*El tetraedro regular deja hueco; el disfenoides sella 360°.*

Alrededor de una arista caben cinco: \(5\theta\approx352{,}6439^\circ\neq360^\circ\), con déficit \(\Delta=360^\circ-5\theta\approx7{,}356^\circ\); seis sobran. Por tanto **no existe panal euclidiano monohedral de tetraedros regulares** (Teorema 1 del informe). El panal tetraédrico–octaédrico sí llena el espacio, pero requiere dos piezas distintas (proporción 2:1) y viola la condición de ladrillo único.

### El disfenoides tetragonal como ladrillo

Según el informe (Definición 1 y §4.2), el disfenoides tetragonal admite una realización con aristas en proporción

$$
a:a:b,\qquad b=a\sqrt{2}\quad(\text{forma de Kuhn}),
$$

![Esquema de la malla rígida](../../web/img/illustrations/ax-2.svg)

*Apoyo geométrico didáctico; no es una medida.*

y el panal de disfenoides tetragonales es el único panal isohedral de tetraedros congruentes. Cumple las propiedades que exige el axioma:

- **Minimalidad topológica:** 3-símplex.
- **Monohedralidad:** un único tipo de celda.
- **Isohedralidad:** caras congruentes; cualquier cara acopla con cualquier cara vecina.
- **Cobertura total:** la unión de celdas es \(\mathbb{R}^3\).
- **Cierre diédrico:** combinaciones de ángulos de \(60^\circ\) y \(90^\circ\) permiten cerrar exactamente \(360^\circ\) alrededor de aristas.

### Construcción operativa

Una realización concreta (§4.3): cada celda cúbica auxiliar de arista \(l_P\) se descompone en 6 tetraedros de Kuhn (ortosquemas). Alternativamente, el panal se genera con la red

$$
\Lambda=\bigl\{(x,y,z)\in\mathbb{Z}^3:\; x+y+z\equiv0\pmod 2\bigr\},
$$

![Red generadora BCC / Λ](../../web/img/illustrations/eq-bcc.svg)

*Nodos fijos; las celdas son disfenoides entre ellos.*

con celdas centradas en puntos de \(\Lambda\) y vértices en la red dual apropiada. En ambos casos cada cara interior es compartida por exactamente dos celdas.

**Teorema 2 (informe §4.3).** Existen panales euclidianos formados exclusivamente por disfenoides congruentes; el de disfenoides tetragonales es el único isohedral. Luego el Axioma II es **geométricamente realizable**.

### Cuantización asociada

Cada cara \(f\) lleva un número cuántico \(j_f\) y la celda aporta un volumen discreto. TUEP toma prestada la estructura espectral de LQG como **analogía operativa** (no identifica ontológicamente su red con LQG): véase §5 del informe y la sección de fórmulas. El interior del disfenoides **no** contiene otra sustancia: es Espacio en estado de tensión. Con \(j_f=0\) en todas las caras no hay extensión local excitada: el disfenoides es el cuanto de volumen, no una caja hueca.

### Encaje en el sistema

| Se apoya en | Sirve para |
|-------------|------------|
| Axioma I (sustancia única) | Dinámica de tensión (IV), \(c\) (V), tensor \(\sigma_{ij}\) (VI), simulaciones |
| Geometría 3D | Todos los apartados temáticos |

En las simulaciones del proyecto la malla es siempre rígida y el campo vive como estado sobre ella; a escala atómica las celdas pueden ocultarse visualmente, pero el campo sigue en la red fija.

## Fórmulas

Área cuantizada de una cara (analogía LQG, Eq. 3 del informe):

$$
A(j)=8\pi\gamma\,l_P^{2}\sqrt{j(j+1)},\qquad j\in\{0,\tfrac12,1,\tfrac32,\dots\}
$$

![Espectro A(j) (datos)](../../web/img/illustrations/eq-area-j.svg)

*Barras con γ=0.2375; A_min en j=1/2.*

con \(\gamma\) de tipo Barbero–Immirzi, constante libre a fijar empíricamente. Cuanto mínimo (\(j=\tfrac12\)): \(A_{\min}\sim5\times10^{-70}\,\mathrm{m}^2\).

Volumen (forma esquemática tipo LQG, Eq. 4):

$$
V=l_P^{3}\,\frac{\sqrt2}{3}\sqrt{\bigl|\epsilon_{ijk}\,\hat J_1^{\,i}\hat J_2^{\,j}\hat J_3^{\,k}\bigr|},\qquad V_0\sim\frac{1}{12}\,l_P^{3},
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Escala Planck; forma esquemática tipo LQG / disfenoides.*

donde la normalización exacta de \(V_0\) depende de la métrica interna del disfenoides escogido.

Red generadora (Eq. 2): \(\Lambda=\{(x,y,z)\in\mathbb{Z}^3:x+y+z\equiv0\ (\mathrm{mod}\ 2)\}\).

Rigidez: \(\dot{\mathbf{x}}_v=0\). La dinámica se describe con \(\psi_i(\tau)\), \(\mathcal{T}_{ij}(\tau)\), \(U_i(\tau)\) definidos sobre celdas y caras de la malla fija (Axioma IV).

## Figura

![Disfenoides acoplados cara–cara; la malla es rígida y solo cambia la tensión](../../web/img/illustrations/ax-2.svg)

*Esquema didáctico. La demo `mesh` de la consola de simulaciones muestra la malla rígida con campo sobre ella.*


## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Panal tetraedro–octaedro | Llena el espacio, pero usa dos piezas: no cumple monohedralidad. |
| Panal de tetraedros regulares | No existe (déficit diédrico \(\approx7{,}356^\circ\)). |
| LQG (redes de espín, área y volumen cuantizados) | También cuantiza la geometría; la ontología es distinta (aquí la malla es rígida y la dinámica es tensión sobre ella). Se toman prestados \(A(j)\), \(V\). |
| Triangulación dinámica causal (CDT) | Discretización simplicial afín; aquí 3D + contador \(\tau\), con malla fija. |
| Relatividad General / QFT | Espacio-tiempo continuo; no existe una red fija en el consenso. Una red fija es la fuente principal de riesgo de anisotropía observable. |

## Falsabilidad y riesgos

- **Realizabilidad geométrica:** sí (Teorema 2). No es el punto débil.
- **Viabilidad física:** depende de F1 (isotropía de \(c\)), F3 (Holometer / ruido holográfico: sin pixelación simple detectable) y F6 (posible marco de reposo de la red). Una red fija puede introducir direcciones privilegiadas.
- **Trabajo abierto:**
  - Fijar la variante exacta de disfenoides para cálculos numéricos.
  - Demostrar isotropía efectiva de la luz sobre esa red, y cuantificar la anisotropía residual.
  - Fijar \(\gamma\) y la normalización de \(V_0\).
- **Caída:** si se prueba que ninguna dinámica sobre esta red puede reproducir la isotropía observada sin ajuste fino, el axioma pierde valor físico y queda como analogía pedagógica.

## Referencias

- Informe científico Espura / TUEP v3, §3 (Axioma II), §4 (demostración geométrica; Teoremas 1–2; Eq. 2), §5 (Eq. 3–4), §14.
- Memoria técnica: `studies/defense/axiomas/II-disfenoides/memoria.md`.
- Literatura de panales: tetragonal disphenoid honeycomb (isohedral); Sommerville / Hill; tetraedros de Kuhn (ortosquemas).
- LQG: operadores de área y volumen (referencias en Apéndice E del informe).
