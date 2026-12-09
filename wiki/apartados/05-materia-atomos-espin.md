---
id: ap-05
title: "05 · Materia, átomos y espín ½"
status: complete
group: apartados
report: "§8"
defense: apartados/05-materia-atomos-espin
demo: knot
---

# 05 · Materia, átomos y espín ½

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.

## La idea simple

Si la luz es tensión que **viaja**, la materia sería tensión que **se queda**. Atas un nudo en una cuerda: no hace falta pegarlo a nada, y deshacerlo cuesta. Con la regla del apartado 03, la red admite nudos de tensión que no se disipan. Un protón o un neutrón sería uno de ellos; lo que lo estabiliza es un **número entero** — una especie de «número de vueltas» que no cambia de golpe suave.

El electrón y los átomos entran como **ondas estacionarias**, como las notas de una guitarra: solo ciertos patrones encajan alrededor del núcleo. Las formas de los orbitales (esférico, en mancuerna…) serían esos patrones.

Para el **espín ½** usamos una imagen: algo anclado a su entorno por hilos no queda igual tras una vuelta completa, sino tras **dos** (el truco del cinturón). La exclusión de Pauli aquí se *adopta*, no se deduce. Es la parte **más especulativa** del bloque 01–06: masas, momentos magnéticos y átomos con varios electrones siguen abiertos. A escala atómica las celdas pueden ocultarse en el dibujo; el campo sigue viviendo en la red rígida.

## En una mirada

- Protón y neutrón serían **nudos** de tensión que no se deshacen; un entero topológico fija su identidad. La masa es esa tensión confinada (apartado 06).
- El espín ½ se lee por analogía: hace falta **dar dos vueltas** para recuperar el estado, no una.
- Los orbitales serían **modos estacionarios** alrededor del núcleo (formas esféricas, de mancuerna, etc.).
- Nudo u orbital **localizado** (masa); tren libre = luz que se propaga.
- La carga se lee como estado de tensión alrededor de la figura — aún sin derivar el electromagnetismo completo ([mapa Maxwell · modos](electromagnetismo-maxwell-tuep.html)).
- La exclusión de Pauli aquí se **adopta**, no se deduce.
- A escala atómica las celdas mínimas pueden ocultarse en el dibujo; el campo sigue en la red fija.
- Estatus: la parte más especulativa del bloque 01–06.

## Dónde encaja en el camino

El **03** dejó dos caminos para la tensión: viajar o quedar atrapada. El **04** tomó el primero (luz); este apartado toma el **segundo**: nudos y ondas estacionarias — materia y átomos. Misma regla, otro régimen.

Lo que prepara: el **06** cierra el hilo. Aquí la masa es tensión confinada; allí esa tensión, medida con el ritmo máximo de la red, se lee como energía: luz y materia como dos maneras de lo mismo.


## Desarrollo

### 1. Sector material del mapa de esfuerzos

Si todo es Espacio-sustancia (Axioma I), la **materia** debe ser un régimen del campo de tensiones: aquella configuración que **no se disipa** sino que queda confinada en un ciclo cerrado (apartado 06: «si $\mathcal T$ queda atrapada en ciclo cerrado → materia»). La dinámica no lineal del apartado 03 —con el potencial periódico $\beta\sin\Theta$— permite **soluciones localizadas y estables**.

### 2. Nucleones como solitones topológicos (Eq. 10)

El potencial $\sin\Theta$ admite soluciones tipo **kink / skyrmión**. Con $U:\mathbb R^3\to SU(2)\cong S^3$ y condiciones de contorno adecuadas, el **número bariónico**

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb R^{3}}\epsilon_{ijk}\,\mathrm{Tr}\!\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]\,d^{3}x\in\mathbb Z
$$

![Nudo topológico (número bariónico)](../../web/img/illustrations/eq-knot-B.svg)

*Entero topológico; masa = tensión confinada en el nudo.*

es un invariante topológico (grado de la aplicación, $\pi_3(S^3)=\mathbb Z$). **No puede cambiar** por evolución continua: da **estabilidad** a la partícula y **cuantiza** su identidad. El signo global depende de la convención de orientación.

La **masa** es energía de deformación confinada:

$$
m=\frac{1}{c^{2}}\sum_{i\in\text{solitón}}\mathcal H_i=\mathcal T_{\text{nudo}} .
$$

![Masa como tensión confinada](../../../web/img/illustrations/eq-mass-T.svg)

*El solitón no es una partícula puntual sobre el vacío.*

**Cautelas.**

- En la red **discreta**, las derivadas se sustituyen por diferencias entre celdas vecinas; definir un $B$ entero **en la red** (y no solo en el continuo) requiere una versión discreta del grado, que no está desarrollada.
- La lectura «la masa del nucleón es, en su mayor parte, energía de un campo confinado» es **cualitativamente afín** a lo que la QCD ya dice (la masa de los quarks de valencia es solo ~1 % de la del protón). Esto es **contexto**, no validación de TUEP.
- No se ha calculado ninguna masa. Un test diferencial serio exigiría reproducir, por ejemplo, $m_p\approx938{,}27$ MeV$/c^2$, la razón $m_n/m_p\approx1{,}00138$ y la diferencia $m_n-m_p\approx1{,}293$ MeV; hoy es objetivo pendiente.

### 3. Espín ½ por torsión de $720^\circ$

Un disfenoides anclado a 4 vecinas no recupera su configuración de tensiones de enlace tras una rotación de $360^\circ$: las conexiones quedan **retorcidas**. Tras $720^\circ$ el retorcimiento se **deshace** (análogo del *cinturón de Dirac* o de la placa de Balinese). El estado natural de un nudo así anclado es de **espín ½**:

$$
\Psi(\phi+2\pi)=-\Psi(\phi),\qquad \Psi(\phi+4\pi)=\Psi(\phi).
$$

![Espín ½: periodo 4π](../../web/img/illustrations/eq-spin4pi.svg)

*Una vuelta de 2π cambia el signo; 4π recupera la identidad.*

**Qué muestra y qué no.** La analogía ilustra que la **estructura topológica** $\pi_1(SO(3))=\mathbb Z_2$ es compatible con un sistema anclado a un entorno. Pero **no deduce** por sí sola que la función de onda adquiera el signo $-1$, ni la relación espín–estadística. En el modelo de Skyrme estándar, el carácter fermiónico de los skyrmiones se obtiene al **cuantizar** los modos colectivos con restricciones tipo Finkelstein–Rubinstein, no de una imagen geométrica; en TUEP esa cuantización específica **no está hecha**.

### 4. Orbitales como modos estacionarios (Eq. 11)

El nudo nuclear impone un **potencial efectivo de tensión**; las excitaciones periféricas estables son modos estacionarios:

$$
\Psi_{n\ell m}(r,\theta,\phi)=R_{n\ell}(r)\,Y_\ell^{m}(\theta,\phi)
$$

![Orbitales nℓ sobre la red](../../web/img/illustrations/eq-orbital.svg)

*Modos estacionarios de tensión; no órbitas de puntos.*

| $\ell$ | Nombre | Forma | Nº de orbitales ($2\ell+1$) |
|---|---|---|---|
| 0 | $s$ | Pulsación esférica | 1 |
| 1 | $p$ | Dipolo: dos lóbulos | 3 |
| 2 | $d$ | Cuadrupolo | 5 |
| 3 | $f$ | Octupolo | 7 |

Con el espín ½ (dos estados), cada nivel $n$ tiene $2n^2$ estados, como en la tabla periódica habitual.

En TUEP, $\Psi$ se interpreta como **amplitud mecánica real** de tensión–distensión del medio y no solo como amplitud de probabilidad. Es una **hipótesis de trabajo etiquetada**, con una consecuencia dura que hay que decir con claridad: la función de onda multi-electrón vive, en la teoría estándar, en un espacio de configuración de $3N$ dimensiones; un medio físico en 3D con un único campo $\Psi(\mathbf x)$ no reproduce directamente esos estados (en particular los **entrelazados**). Ese es un problema abierto central (ver apartado 10).

### 5. Pauli e hibridación

Dos modos idénticos en el mismo estado espacial se anulan por antisimetría:

$$
\Psi_{\text{total}}(\mathbf r_1,\mathbf r_2)=\frac{1}{\sqrt2}\big[\Psi_a(\mathbf r_1)\Psi_b(\mathbf r_2)-\Psi_b(\mathbf r_1)\Psi_a(\mathbf r_2)\big].
$$

![Antisimetría de dos electrones](../../web/img/illustrations/eq-antisym.svg)

*Intercambio de argumentos → cambio de signo.*

Solo la **torsión interna opuesta** ($\uparrow\downarrow$) permite ocupación doble de un orbital espacial. Es el enunciado estándar; TUEP lo **adopta** (la antisimetría **no** se deduce de la red). La **hibridación** es una superposición lineal $\sum_kc_k\Psi_k$ (enlaces $\sigma$, $\pi$): es álgebra de modos, compatible con cualquier descripción ondulatoria.

### 6. Escala atómica y representación

A escala atómica ($\sim10^{-10}$ m $\sim10^{25}\,\ell_P$) hay del orden de $10^{75}$–$10^{76}$ celdas por volumen atómico. En la visualización, las celdas de Planck **pueden ocultarse**, pero el campo $\Psi$ vive en la **red fija**; la demo `knot` del sitio muestra un patrón de tensión sobre la malla rígida (`web/simulations/js/fieldMesh.js`), sin deformar vértices.

### 7. Relación con la emisión de luz

Los orbitales son los estados entre los que salta el átomo al emitir (apartado 04): el batido de dos modos actúa como fuente dipolar. La coherencia de ambos apartados es **cualitativa**; no hay aún tasas de transición.

## Fórmulas

Número bariónico (Eq. 10):

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb R^{3}}\epsilon_{ijk}\,\mathrm{Tr}\!\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]\,d^{3}x\in\mathbb Z
$$

![Nudo topológico (número bariónico)](../../web/img/illustrations/eq-knot-B.svg)

*Entero topológico; masa = tensión confinada en el nudo.*

Masa como tensión confinada:

$$
m=\frac{1}{c^{2}}\sum_{i\in\text{solitón}}\mathcal H_i=\mathcal T_{\text{nudo}}
$$

![Masa como tensión confinada](../../../web/img/illustrations/eq-mass-T.svg)

*El solitón no es una partícula puntual sobre el vacío.*

Espín ½:

$$
\Psi(\phi+2\pi)=-\Psi(\phi),\qquad \Psi(\phi+4\pi)=\Psi(\phi)
$$

![Espín ½: periodo 4π](../../web/img/illustrations/eq-spin4pi.svg)

*Una vuelta de 2π cambia el signo; 4π recupera la identidad.*

Orbitales (Eq. 11):

$$
\Psi_{n\ell m}(r,\theta,\phi)=R_{n\ell}(r)\,Y_\ell^{m}(\theta,\phi)
$$

![Orbitales nℓ sobre la red](../../web/img/illustrations/eq-orbital.svg)

*Modos estacionarios de tensión; no órbitas de puntos.*

Antisimetrización de dos electrones:

$$
\Psi_{\text{total}}(\mathbf r_1,\mathbf r_2)=\tfrac{1}{\sqrt2}\big[\Psi_a(\mathbf r_1)\Psi_b(\mathbf r_2)-\Psi_b(\mathbf r_1)\Psi_a(\mathbf r_2)\big]
$$

![Antisimetría de dos electrones](../../web/img/illustrations/eq-antisym.svg)

*Intercambio de argumentos → cambio de signo.*

## Figura

Las figuras van emparejadas con cada bloque de fórmulas arriba; la demo `knot` ilustra el nudo en vivo.


## Contraste con lo aceptado

| Línea | Relación honesta |
|---|---|
| Mecánica cuántica / QFT | Fenomenología **sólidamente contrastada** que TUEP debe recuperar; aquí solo se reinterpreta cualitativamente. |
| Modelo de Skyrme (1961; límite $N_c$ grande de QCD, Witten 1983) | Analogía **matemática directa**: baryones como solitones topológicos; modelo efectivo conocido, **no** equivalencia con TUEP. |
| Cinturón de Dirac / placa de Balinese | **Analogía** de espín ½ ($\pi_1(SO(3))=\mathbb Z_2$); no deducción de la relación espín–estadística. |
| Modelo Estándar (quarks, gluones, espín de partículas) | TUEP no reproduce su estructura (colores, sabores). Cualquier sustitución exige igualar su precisión. |
| Teoría de campos de nudos / ideas de «partículas como nudos» (Kelvin) | Contexto histórico de afinidad. |

## Falsabilidad y riesgos

- **Si se exige una partícula puntual irreducible** (por ejemplo, evidencia de componentes verdaderamente sin estructura a todas las escalas relevantes y no reinterpretables), habría tensión con el Axioma I (sustancialidad única).
- **Huecos de la mecánica cuántica.** Debe reproducirse antisimetría multi-electrón, entrelazamiento y estadísticas sin ad hoc. Hoy no se logra.
- **Predicciones diferenciales pendientes.** Espectro de masas, momentos magnéticos, tamaño del núcleo, razón $m_n/m_p$.
- **Riesgos.** Interpretar $\Psi$ como mecánica real choca con los estados de configuración multi-partícula; la discretización del número bariónico no está desarrollada; el espín no está derivado.
- **Trabajo abierto.** Masas y momentos; antisimetrización multi-electrón; cuantización de modos colectivos del nudo; versión discreta de $B$.
- **Criterios de caída.** Coherencia con F1–F6 (informe §14) y con el contraste experimental de los apartados 04 y 10.

## Siguiente escena del viaje

Nudo = masa. Un solo tensor debe unificar regímenes de fuerza.  
→ [07 · Unificación](07-unificacion-fuerzas.html) · [06 · Ecuación maestra](06-ecuacion-maestra.html) · [viaje](viaje-del-espacio.html#8--cuatro-fuerzas--regímenes-de-sigma_ij-hipótesis--parcial)  
**Riesgo F#:** catálogo de partículas aún no derivado.

## Referencias

- Informe científico v3, §8 (Eq. 10–11, §8.1–8.4) y §13 (correlaciones): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Memoria de defensa: [`studies/defense/apartados/05-materia-atomos-espin/memoria.md`](../../studies/defense/apartados/05-materia-atomos-espin/memoria.md).
- Entradas relacionadas: [03 · Dinámica de tensión](03-dinamica-tension.md); [04 · Ondas hertzianas](04-ondas-hertzianas.md); [06 · Ecuación maestra](06-ecuacion-maestra.md); [10 · Correlaciones cuánticas](10-correlaciones-cuanticas.md); [Axioma VI](../axiomas/VI-tensor-sigma.md); [Maxwell · modos TUEP](electromagnetismo-maxwell-tuep.html); [EM cotidiano](electromagnetismo-cotidiano.html).
- Contexto (contraste, no fuente de TUEP): T. H. R. Skyrme (1961); E. Witten (1983); G. S. Adkins, C. R. Nappi y E. Witten (1983); D. Finkelstein y J. Rubinstein (1968).
