---
id: ap-01
title: "01 · Geometría del disfenoides"
status: complete
group: apartados
report: "§4"
defense: apartados/01-geometria-disfenoides
demo: mesh
---

# 01 · Geometría del disfenoides

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Imagina que quieres embaldosar el suelo, pero en tres dimensiones: llenar una habitación entera con bloques idénticos, sin dejar rendijas y sin que dos bloques se pisen. La pregunta de este apartado es muy concreta: **¿qué forma de bloque sirve?** La respuesta intuitiva (la pirámide de cuatro caras perfectamente iguales) parece la candidata obvia, pero al apilarla alrededor de una arista siempre queda una pequeña rendija. Es como intentar cerrar un abanico de cinco gajos cuando necesitas un poco más.

Existe, sin embargo, un bloque de cuatro caras que sí encaja exactamente: el **disfenoides tetragonal**. Sus caras son cuatro triángulos iguales entre sí (isósceles, algo «achatados»), y los ángulos entre caras valen justo lo necesario para sumar una vuelta completa alrededor de cada arista. Es la pieza con la que Espura propone pensar el Espacio: una malla de celdas todas iguales, pegadas cara con cara y arista con arista.

Lo más importante para el resto del camino: esa malla es **rígida**. Los vértices no se mueven nunca. Lo que cambia con el tiempo no es la forma de la red, sino cuán «tensas» o «distendidas» están sus celdas, como una trama de cuerda fija sobre la que se propagan temblores. Aquí solo hacemos geometría elemental, que puedes comprobar con lápiz y papel. Que la naturaleza use de verdad esta red a escala de Planck es una **hipótesis**, sin respaldo empírico.

## En una mirada

- **Problema:** hallar un único bloque que llene el espacio euclidiano sin rendijas ni solapes.
- **Lo que no sirve:** el tetraedro regular. Cinco copias alrededor de una arista dejan un hueco de $\approx 7{,}356^\circ$ (diedro $\arccos(1/3)\approx 70{,}5288^\circ$); seis se solapan.
- **Lo que sí sirve:** el disfenoides tetragonal, con 4 caras isósceles iguales y diedros de $90^\circ$ y $60^\circ$ que cierran $360^\circ$ en cada arista.
- **Consecuencia para TUEP:** el Axioma II (un solo ladrillo, acoplado cara–cara y arista–arista) es **geométricamente realizable**.
- **Malla rígida** ($\dot{\mathbf x}_v=0$): toda la dinámica posterior (03–10) es tensión (+) / distensión (−) sobre esta red fija.
- **Estatus:** resultado de geometría comprobable; que la naturaleza lo use es hipótesis.

## Dónde encaja en el camino

Es el **primer escalón** tras los axiomas. Los Axiomas [I](../axiomas/I-sustancialidad.md) y [II](../axiomas/II-disfenoides.md) dicen *qué* hay (una sola sustancia, el Espacio, partida en celdas idénticas); este apartado responde *cómo puede ser esa celda* de forma consistente. Todavía no hay fuerzas, partículas ni luz: solo el tablero. Sobre tetraedros en LQG/Regge/CDT frente al disfenoides rígido de TUEP: [Tetraedros en gravedad cuántica](tetraedros-gravedad-cuantica.html).

Lo que prepara: el **02** pondrá números discretos al tamaño de las caras y de las celdas, y el **03** hará «jugar» a esas celdas con reglas de tensión. Sin esta geometría, los apartados siguientes no tendrían dónde ocurrir.

Hilo del camino: **01 geometría de celdas** → 02 área/volumen cuantizados → 03 dinámica de tensión → 04 ondas de luz → 05 nudos de materia → 06 ecuación maestra $E=\mathcal T c^2$.

## Desarrollo

### 1. El problema ontológico y su traducción geométrica

El Axioma I (sustancialidad única) exige que el Espacio sea la única sustancia, sin vacío absoluto; el Axioma II pide que, a escala $\ell_P$, esté partido en **celdas idénticas** acopladas sin huecos ni solapes. Esa aspiración ontológica («un solo ladrillo») se traduce en una pregunta geométrica precisa:

> ¿Qué poliedro, repetido por isometrías, llena $\mathbb{R}^3$ sin huecos ni solapes, con el mínimo de vértices posible?

El mínimo topológico en 3D es el **tetraedro** (3-símplex: 4 vértices, 6 aristas, 4 caras). La candidata «obvia» sería el tetraedro regular. No sirve.

### 2. Por qué falla el tetraedro regular (hueco diedral)

Alrededor de una arista común, las celdas vecinas deben sumar exactamente $360^\circ$ de ángulo diedro. Para el tetraedro regular, el diedro interior $\theta$ se obtiene así. Tomemos los vértices $v_1=(1,1,1)$, $v_2=(1,-1,-1)$, $v_3=(-1,1,-1)$, $v_4=(-1,-1,1)$ (aristas todas iguales a $2\sqrt2$). La normal exterior de la cara opuesta a $v_i$ es $n_i=-v_i/\sqrt3$. Entonces

$$
n_i\cdot n_j=\frac{v_i\cdot v_j}{3}=-\frac13\quad(i\ne j)
$$

![Esquema de la malla rígida](../../web/img/illustrations/ax-2.svg)

*Apoyo geométrico didáctico; no es una medida.*

y como el diedro interior es el suplementario del ángulo entre normales exteriores,

$$
\cos\theta=\frac13\quad\Rightarrow\quad\theta=\arccos\frac13\approx 70{,}528779^\circ .
$$

![Cierre diedral del disfenoides](../../web/img/illustrations/eq-kuhn-close.svg)

*El tetraedro regular deja hueco; el disfenoides sella 360°.*

Con esto:

| Nº de tetraedros regulares alrededor de una arista | Suma de diedros | Resultado |
|---|---|---|
| 5 | $5\theta\approx 352{,}644^\circ$ | **Hueco** de $\approx 7{,}356^\circ$ |
| 6 | $6\theta\approx 423{,}173^\circ$ | **Solape** de $\approx 63{,}17^\circ$ |

No hay valor entero $n$ con $n\theta=360^\circ$ (porque $\theta/\pi$ es irracional, resultado clásico; el informe se apoya solo en la inspección de $n=5,6$). No existe deformación continua que cierre el hueco **conservando la regularidad**. De ahí el **Teorema 1** del informe: el tetraedro regular no admite un panal euclidiano monohedral.

Dos notas de contexto histórico y geométrico, que no son parte del formalismo TUEP pero ayudan a situar el resultado:

- Aristóteles creyó que el tetraedro regular llenaba el espacio; es un error clásico, hoy bien conocido.
- Los 5 tetraedros alrededor de una arista **sí cierran** en curvatura positiva: son el caso del politopo $\{3,3,5\}$ (600-celdas) sobre la 3-esfera $S^3$. En $\mathbb{R}^3$ plano ese cierre es imposible. Esto es coherente con que la malla de TUEP sea **plana** y no necesite curvatura geométrica para existir: la «curvatura» efectiva aparece como gradiente de presión (apartado 08), no como deformación de la red.

La única forma de llenar $\mathbb{R}^3$ con tetraedros regulares es intercalar **octaedros regulares** (panal tetraédrico–octaédrico, proporción 2:1). Eso son **dos** tipos de celda, y viola el desiderátum de ladrillo único.

### 3. El disfenoides tetragonal como ladrillo

**Definición 1 (informe).** Un disfenoides tetragonal es un tetraedro con 4 caras triangulares isósceles congruentes. Tiene dos aristas opuestas de una longitud y cuatro de otra.

Para tener una construcción verificable (y no depender de una convención), la derivamos de la red cúbica centrada en el cuerpo (BCC). Sea el cubo de lado $a$, con nodos en $\mathbb{Z}^3 a$ y en los centros de los cubos $\left(\tfrac12,\tfrac12,\tfrac12\right)a$. El tetraedro

$$
A=(0,0,0),\quad B=(1,0,0),\quad C=\left(\tfrac12,\tfrac12,\tfrac12\right),\quad D=\left(\tfrac12,-\tfrac12,\tfrac12\right)\quad(\text{en unidades de }a)
$$

![Nudo topológico (número bariónico)](../../web/img/illustrations/eq-knot-B.svg)

*Entero topológico; masa = tensión confinada en el nudo.*

es una arista de cara cúbica ($AB$) más los centros de los dos cubos que comparten esa cara ($C$, $D$). Sus propiedades se comprueban con álgebra elemental:

| Propiedad | Valor (lado del cubo $a$) |
|---|---|
| Aristas opuestas $AB$ y $CD$ | $a$ cada una |
| Aristas restantes $AC,AD,BC,BD$ | $\dfrac{\sqrt3}{2}\,a$ cada una |
| Caras (4) | triángulos isósceles congruentes, lados $a,\ \tfrac{\sqrt3}{2}a,\ \tfrac{\sqrt3}{2}a$ |
| Área de cada cara | $\dfrac{\sqrt2}{4}\,a^2$ |
| Volumen | $V=\dfrac16\cdot a\cdot a\cdot\dfrac a2\cdot\sin 90^\circ=\dfrac{a^3}{12}$ |
| Diedros en $AB$ y $CD$ | $90^\circ$ |
| Diedros en $AC,AD,BC,BD$ | $60^\circ$ |

La razón longitud larga : corta es $2:\sqrt3$; normalizando ($\times 2$) se obtiene la forma «aristas $2,2,\sqrt3,\sqrt3,\sqrt3,\sqrt3$» que el informe llama «de aristas $\sqrt3,\sqrt3,2$». Los diedros $90^\circ$ y $60^\circ$ son exactamente los que el informe cita como «compatibles».

> **Matiz de consistencia con el informe.** El informe §4.2 también escribe una parametrización $a:a:b$ con $b=a\sqrt2$ «forma de Kuhn». La construcción BCC de arriba es la que hemos verificado aquí paso a paso; la equivalencia exacta entre ambas parametrizaciones (y la elección de la **métrica interna canónica** para la numérica) queda como trabajo abierto, ya señalado en la memoria de defensa.

### 4. Teselación: cierre de aristas y vecindad de caras

La red BCC se triangula (triangulación de Delaunay) en tetraedros **todos congruentes** al anterior: el panal de disfenoides tetragonales. El cierre se verifica por tipo de arista:

| Tipo de arista | Longitud | Diedro de cada celda | Celdas alrededor | Suma |
|---|---|---|---|---|
| Aristas de cubo ($AB$-tipo) | $a$ | $90^\circ$ | 4 | $4\cdot 90^\circ=360^\circ$ |
| Aristas vértice–centro ($AC$-tipo) | $\tfrac{\sqrt3}{2}a$ | $60^\circ$ | 6 | $6\cdot 60^\circ=360^\circ$ |

Es decir, **todas** las aristas cierran exactamente. Como cada cubo de lado $a$ contiene 12 celdas por unidad de volumen unitario ($12\times a^3/12=a^3$), la compacidad es del 100 %: no queda volumen residual.

Cada cara triangular interior es compartida por **exactamente dos** celdas, y cada celda tiene **4 vecinas por cara**, que es lo que usa el acoplo de la Eq. 5 (apartado 03). Cada arista es compartida por 4 o 6 celdas: de ahí el acoplo arista–arista.

**Teorema 2 (informe).** Existen panales euclidianos formados exclusivamente por tetraedros congruentes (disfenoides); el panal de disfenoides tetragonales es el isohedral conocido. Por tanto, el Axioma II es geométricamente realizable. (La unicidad isohedral la toma el informe de la literatura de panales; aquí no la demostramos.)

Dos aclaraciones para no sobreafirmar:

- El **panal de disfenoides tetragonales** no es lo mismo que la partición de Kuhn de un cubo en 6 ortoesquemas (§4.3 del informe). La partición de Kuhn es un **andamio auxiliar** de cómputo: sus 6 piezas son congruentes entre sí, pero no son disfenoides con caras congruentes.
- Cada cara es isósceles, no equilátera, así que dos celdas vecinas se acoplan por una cara con **una orientación concreta** (no cualquier cara con cualquier cara en cualquier orientación). Lo que sí es cierto es que las 4 caras de una celda son congruentes.

### 5. Qué implica para la física de TUEP

- **Minimalidad.** Es un 3-símplex: el mínimo para un volumen 3D.
- **Monohedralidad / isohedralidad.** Un solo tipo de celda; caras congruentes.
- **Rigidez.** La geometría es fija: $\dot{\mathbf{x}}_v=0$ para todo vértice $v$. No hay estiramiento ni contracción de la malla.
- **Canal de tensión sin vacío.** Cada cara interior es una interfaz compartida por dos celdas: la tensión pasa de celda a celda sin atravesar vacío. Los «campos» no están sobre la malla como cosas ajenas: son **patrones de tensión (+) / distensión (−)** de la propia sustancia.
- **Seis aristas, cuatro caras por celda.** Ofrecen el esquema de variables (flujos $\mathcal{T}_{ij}$ por cara; modos de arista) que usa la dinámica.

### 6. Visualización conceptual

```
Tetraedro regular            Disfenoides tetragonal
alrededor de una arista:     alrededor de una arista:

  5 × 70,53° = 352,64°         4 × 90° = 360°  (aristas tipo AB)
  hueco 7,36°  ✗               6 × 60° = 360°  (aristas tipo AC)
                               cierre exacto  ✓
```

La demo `mesh` del sitio (`web/simulations/js/fieldMesh.js`) muestra la malla rígida y la actividad de caras/aristas; **no** deforma vértices.

## Fórmulas

Diedro del tetraedro regular y hueco de cinco celdas:

$$
\theta=\arccos\frac13\approx 70{,}528779^\circ,\qquad
\Delta=360^\circ-5\theta\approx 7{,}356^\circ
$$

![Cierre diedral del disfenoides](../../web/img/illustrations/eq-kuhn-close.svg)

*El tetraedro regular deja hueco; el disfenoides sella 360°.*

Cierre en el disfenoides tetragonal (aristas de los dos tipos):

$$
4\cdot 90^\circ=360^\circ,\qquad 6\cdot 60^\circ=360^\circ
$$

![Cierre diedral del disfenoides](../../web/img/illustrations/eq-kuhn-close.svg)

*El tetraedro regular deja hueco; el disfenoides sella 360°.*

Datos del ladrillo (arista de cubo $a$):

$$
V_{\text{cel}}=\frac{a^{3}}{12},\qquad
A_{\text{cara}}=\frac{\sqrt2}{4}\,a^{2},\qquad
\text{aristas}:\ a,a,\tfrac{\sqrt3}{2}a\ (\times4)
$$

![Volumen elemental V₀](../../../web/img/illustrations/eq-volume-V0.svg)

*Escala Planck; forma esquemática tipo LQG / disfenoides.*

Red generadora citada por el informe (Eq. 2; su relación con la construcción BCC verificada arriba debe unificarse al fijar la métrica canónica):

$$
\Lambda=\left\{(x,y,z)\in\mathbb{Z}^{3}\;:\; x+y+z\equiv 0\pmod 2\right\}
$$

![Red generadora BCC / Λ](../../web/img/illustrations/eq-bcc.svg)

*Nodos fijos; las celdas son disfenoides entre ellos.*

Con $a=\ell_P$, $V_0=\ell_P^{3}/12$, coherente con el apartado 02.

## Figura

Las figuras van emparejadas con cada bloque de fórmulas arriba; la demo `mesh` es la versión interactiva.


## Contraste con lo aceptado

| Línea | Relación honesta |
|---|---|
| Geometría de panales (Coxeter, tablas de teselaciones) | El resultado geométrico es **consenso matemático**: el tetraedro regular no tesela $\mathbb{R}^3$; existen teselaciones por disfenoides. Aquí se usa, no se discute. |
| Panal tetraédrico–octaédrico | Contraste: llena el espacio, pero con **dos** piezas; no cumple el ladrillo único. |
| Red BCC / Delaunay | Herramienta clásica de cristalografía; aquí da una construcción verificable del ladrillo. |
| Triangulaciones dinámicas causales (CDT), spin foams | Contexto de «espacio como símplices»; difieren en que allí la geometría es dinámica y en TUEP es **rígida**. Afinidad de motivo, no equivalencia. |
| Física de partículas / relatividad | No se deduce nada de ellas en este apartado. Que la red sea física a escala de Planck es hipótesis de TUEP. |

## Falsabilidad y riesgos

- **Consistencia geométrica interna.** El apartado cae si se halla un error en el cierre diedral o en la congruencia de caras (comprobación elemental, abierta a revisión).
- **Riesgo físico principal — isotropía.** Una red fija tiene **direcciones privilegiadas**. Eso presiona F1 (Michelson–Morley moderno), F2 (dispersión en GRB) y F6 (unidireccionalidad de $c$) del informe §14. TUEP debe explicar cómo la red oculta su anisotropía a baja energía; es objetivo diferencial pendiente, no un hecho.
- **F3 (Holometer / ruido holográfico).** Una pixelación 3D simple a escala de Planck está restringida por experimentos; los modelos simples ya están excluidos según el informe §14.
- **Trabajo abierto.** Fijar la métrica interna canónica del disfenoides para la numérica; reconciliar las parametrizaciones de §4.2; justificar o refinar la unicidad isohedral.
- **No afirmamos** que la naturaleza esté efectivamente teselada así; afirmamos que la hipótesis es **geométricamente posible**.

## Referencias

- Informe científico v3, §3 (Axioma II) y §4 (Teoremas 1–2, Definición 1, Eq. 2, Figura 1): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Memoria de defensa: [`studies/defense/apartados/01-geometria-disfenoides/memoria.md`](../../studies/defense/apartados/01-geometria-disfenoides/memoria.md).
- Entradas relacionadas: [Axioma II · Disfenoides rígidos](../axiomas/II-disfenoides.md); [02 · Cuantización de área y volumen](02-cuantizacion-area-volumen.md); [03 · Dinámica de tensión](03-dinamica-tension.md).
- Literatura de panales (contraste, no fuente primaria de TUEP): H. S. M. Coxeter, *Regular Polytopes*; tablas de teselaciones uniformes y de sus duales (el panal de disfenoides tetragonales es el dual del panal cúbico bitruncado).
