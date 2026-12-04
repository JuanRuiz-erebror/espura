---
id: ax-II
title: "Axioma II · Disfenoides rígidos"
status: complete
group: axiomas
report: "§3–4"
demo: mesh
---

# Axioma II · Disfenoides rígidos

> Estatus: hipótesis formalizada (PureSpace / TUEP). No constituye validación empírica. La realizabilidad **geométrica** de la teselación está demostrada; su viabilidad **física** no lo está.

## La idea simple

Si el Espacio es una sola sustancia, ¿tiene grano? De lejos un muro parece liso; de cerca ves los ladrillos. TUEP propone que, a la escala de Planck, el Espacio está hecho de piezas idénticas —**disfenoides**—: bloques de cuatro caras triangulares que encajan cara con cara y arista con arista.

Lo decisivo: **las piezas no se mueven ni se deforman**. Quedan fijas. Lo que cambia es cuán apretadas o relajadas están las caras y las aristas — como la ola del público en un estadio: nadie abandona su asiento y, aun así, la ola recorre la grada.

Así se separan el **soporte** (fijo) y el **contenido** (la tensión que cambia). Luz, materia y gravedad serán, más adelante, historias sobre esa tensión.

## En una mirada

- El Espacio estaría hecho de **piezas iguales** (disfenoides) que encajan entre sí.
- Esas piezas están **fijas**: la malla no se estira ni se mueve.
- Lo que cambia es la **tensión** en caras y aristas (más apretado / más relajado).
- Responde a: ¿con qué ladrillos se construye el Espacio?
- Está demostrado que estas piezas **caben en geometría euclídea**; que la naturaleza funcione así **no** está demostrado.

## Dónde encaja en el camino

El Axioma I dijo que todo es Espacio. Aquí se añade la estructura: celdas rígidas e iguales. Los axiomas siguientes explican cómo cambia esa malla sin tratar el tiempo como una dimensión física más.

## Enunciado

A escala de Planck, el Espacio está particionado en celdas idénticas con forma de disfenoides tetragonal, acopladas cara con cara y arista con arista. Los vértices son geométricamente fijos: no hay estiramiento ni contracción de la malla.

**Formulación** (informe v3, §3). Teselación monohedral rígida de \(\mathcal{E}^3\) en disfenoides tetragonales de escala \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\), con

$$
\dot{\mathbf{x}}_v = 0\quad\forall\,\text{vértice } v.
$$

![Malla rígida: vértices fijos](../../web/img/illustrations/ax-2.svg)

*Dinámica solo en tensión/distensión de caras y aristas.*

## Desarrollo

Para hablar de tensiones y propagación a escala mínima hace falta una estructura: piezas elementales idénticas acopladas entre sí. TUEP elige el **disfenoides tetragonal** (cuatro vértices, seis aristas, cuatro caras triangulares). Es la pieza más simple que encierra volumen en tres dimensiones.

Dos ideas centrales:

1. **Teselación cerrada.** Cada cara interior pertenece a exactamente dos celdas; la tensión pasa de una a otra por esa cara compartida, nunca a través de «nada».
2. **Rigidez.** La malla no se estira. Una onda es un relevo de tensión (+) / distensión (−) entre vecinos, no el desplazamiento de vértices. La demo `mesh` de la consola muestra esa malla fija.

Los ángulos y el vocabulario de panales vienen a continuación; en la primera lectura puedes saltarlos.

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

- Informe Científico General PureSpace / TUEP, §3 (Axioma II), §4 (demostración geométrica; Teoremas 1–2), §5, §14.
- Memoria técnica: `studies/defense/axiomas/II-disfenoides/memoria.md`.
- Literatura de panales: tetragonal disphenoid honeycomb (isohedral); Sommerville / Hill; tetraedros de Kuhn (ortosquemas).
- LQG: operadores de área y volumen (referencias en Apéndice E del informe).
