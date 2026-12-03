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

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Si la luz es tensión que **viaja**, la materia sería tensión que **se queda**. Imagina atar un nudo en una cuerda: no hace falta pegarlo a nada, y deshacerlo exige un esfuerzo. Con la regla de evolución del apartado 03, la red admite «nudos» de tensión que no se disipan y quedan confinados. Un protón o un neutrón sería uno de esos nudos, y lo que lo hace estable es un **número entero**, una especie de «número de vueltas» que no puede cambiar de forma suave.

El electrón y los átomos entran como **ondas estacionarias**, igual que las notas de una cuerda de guitarra: solo ciertos patrones encajan alrededor del núcleo. Las formas de los orbitales ($s$ esférico, $p$ en forma de mancuerna…) serían esos patrones.

Para el famoso **espín ½**, esta página usa una imagen: algo conectado a su entorno por hilos no queda igual tras una vuelta completa, sino tras **dos** (el truco del cinturón). La **exclusión de Pauli** aquí se *adopta*, no se deduce. Es la parte **más especulativa** de los apartados 01–06: masas, momentos magnéticos y átomos con varios electrones siguen abiertos. A escala atómica la red de celdas puede ocultarse en el dibujo, pero el campo sigue viviendo en ella, rígida.

## En una mirada

- **Nucleones:** nudos topológicos (solitones tipo skyrmión) de la tensión; su identidad la fija el número bariónico $B\in\mathbb Z$. La masa es tensión confinada $\mathcal T_{\text{nudo}}$ (apartado 06).
- **Espín ½:** por analogía de anclaje (cinturón de Dirac), el nudo recupera su estado tras $720^\circ$, no $360^\circ$; así $\Psi(\phi+2\pi)=-\Psi(\phi)$.
- **Orbitales:** modos estacionarios 3D $\Psi_{n\ell m}=R_{n\ell}(r)\,Y_\ell^m$ de las excitaciones periféricas: $s$ (pulsación esférica), $p$ (dipolo), $d$, $f$.
- **Vs tren libre:** orbital/nudo localizado (masa); tren libre = luz que se propaga. FAQ q32.
- **Carga ± (lectura):** estado de tensión del Espacio alrededor de la figura — no U(1) derivado. FAQ q31.
- **Pauli:** antisimetrización habitual; en TUEP **se adopta**, no se deduce.
- **Escala atómica:** las celdas de Planck pueden ocultarse en la representación; el campo vive en la red fija.
- **Estatus:** parte más especulativa del bloque 01–06.

## Dónde encaja en el camino

El **03** dejó dos posibilidades para la tensión: que viaje o que quede atrapada. El **04** exploró la primera (la luz); este apartado explora la **segunda**: nudos y ondas estacionarias que forman la materia y los átomos. Es la misma regla de evolución, en otro régimen.

Lo que prepara: el **06** juntará todo el hilo. Aquí la masa aparece como «tensión confinada»; allí se verá que esa tensión, medida con el ritmo máximo de la red, da la energía, y que luz y materia son dos maneras de ser de la misma cosa.

Hilo del camino: 01 geometría de celdas → 02 área/volumen cuantizados → 03 dinámica de tensión → 04 ondas de luz → **05 nudos de materia** → 06 ecuación maestra $E=\mathcal T c^2$.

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

## Referencias

- Informe científico v3, §8 (Eq. 10–11, §8.1–8.4) y §13 (correlaciones): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Memoria de defensa: [`studies/defense/apartados/05-materia-atomos-espin/memoria.md`](../../studies/defense/apartados/05-materia-atomos-espin/memoria.md).
- Entradas relacionadas: [03 · Dinámica de tensión](03-dinamica-tension.md); [04 · Ondas hertzianas](04-ondas-hertzianas.md); [06 · Ecuación maestra](06-ecuacion-maestra.md); [10 · Correlaciones cuánticas](10-correlaciones-cuanticas.md); [Axioma VI](../axiomas/VI-tensor-sigma.md).
- Contexto (contraste, no fuente de TUEP): T. H. R. Skyrme (1961); E. Witten (1983); G. S. Adkins, C. R. Nappi y E. Witten (1983); D. Finkelstein y J. Rubinstein (1968).
