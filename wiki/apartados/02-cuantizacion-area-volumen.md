---
id: ap-02
title: "02 · Cuantización de área y volumen"
status: complete
group: apartados
report: "§5"
defense: apartados/02-cuantizacion-area-volumen
demo: null
---

# 02 · Cuantización de área y volumen

> Estatus: hipótesis formalizada (PureSpace / TUEP). No constituye validación empírica.

## La idea simple

Ya tenemos el ladrillo y la malla: la forma. Ahora toca el **tamaño**. ¿Puede una cara tener cualquier área, o solo ciertos valores? La propuesta es una escalera: peldaño 1, 2 o 3, pero no el 2,37. Cada cara lleva un «nivel» y a cada nivel le corresponde un área concreta, siempre múltiplo de un mínimo diminuto — del orden de la longitud de Planck al cuadrado.

Esa escalera no la inventa PureSpace: la **toma prestada** de la gravedad cuántica de lazos, que llega a una fórmula de la misma forma. Aquí es **analogía de trabajo**, no identidad: no decimos que la red de TUEP *sea* una red de espín ni que herede sus resultados. Solo usamos ese lenguaje para hablar de niveles de excitación por cara. El contraste con LQG, Regge/CDT y el riesgo de red rígida está en [Tetraedros en gravedad cuántica](tetraedros-gravedad-cuantica.html).

El interior de la celda no es una caja vacía: es **Espacio con más o menos tensión**. Si todas las caras están en el peldaño cero, la celda está en reposo: no hay extensión excitada. Los números de este apartado fijan la escala; aún no son una medición ni una predicción contrastada.

## En una mirada

- Cada cara de la red solo puede estar en **ciertos niveles** de área, no en cualquier valor continuo.
- La forma de esa escalera se **toma prestada** de la gravedad cuántica de lazos; en TUEP es analogía, no la misma teoría.
- Hay un **parámetro libre** (el que en esa literatura se llama tipo Barbero–Immirzi); aquí todavía no está fijado.
- El volumen sigue una idea parecida: a baja excitación es del orden del volumen mínimo del apartado 01.
- El interior de la celda es Espacio tensado, no un recipiente vacío; sin excitación en las caras, no hay «extensión» local manifiesta.

## Dónde encaja en el camino

Viene justo después del **01**: allí la forma rígida del ladrillo; aquí la **escala discreta** de caras y volumen. Seguimos en «cómo está hecho el tablero», sin movimiento todavía.

Lo que prepara: el **03** necesita medir cuánta tensión cabe en cada cara para escribir la regla de la red. Los niveles por cara de este apartado son el vocabulario de esa dinámica.


## Desarrollo

### 1. Para qué sirve este apartado

El apartado 01 da la **forma** del ladrillo (disfenoides tetragonal, rígido). Este apartado le asigna una **magnitud discreta** a caras y celdas, y marca explícitamente que el espectro es un **préstamo matemático**. El papel dentro del sistema es proporcionar:

1. una escala (cuanto de área / volumen) para las cantidades de la dinámica (apartado 03);
2. un lenguaje de «niveles de excitación» por cara compatible con $\mathcal{T}_{ij}$ (flujo de tensión por cara);
3. un puente conceptual hacia la literatura de gravedad cuántica, sin reclamar su aval.

### 2. Espectro de área

Para cada cara triangular $f$ de una celda:

$$
A(j_f)=8\pi\gamma\,\ell_P^{2}\sqrt{j_f(j_f+1)},\qquad \ell_P=\sqrt{\frac{\hbar G}{c^{3}}}\simeq1{,}616\times10^{-35}\,\mathrm{m}.
$$

![Espectro A(j) (datos)](../../web/img/illustrations/eq-area-j.svg)

*Barras con γ=0.2375; A_min en j=1/2.*

Es una **escalera** de valores permitidos: $j=0$ da área nula; $j=\tfrac12$ da el cuanto mínimo no nulo:

$$
A_{\min}=8\pi\gamma\,\ell_P^{2}\sqrt{\tfrac34}=4\pi\sqrt3\,\gamma\,\ell_P^{2}\approx 5{,}17\,\ell_P^{2}\ \ (\gamma=0{,}2375).
$$

![Espectro A(j) (datos)](../../web/img/illustrations/eq-area-j.svg)

*Barras con γ=0.2375; A_min en j=1/2.*

**Comprobación numérica.** Con $\ell_P^{2}\simeq2{,}612\times10^{-70}\,\mathrm{m}^2$:

$$
A_{\min}\approx5{,}17\times2{,}612\times10^{-70}\approx1{,}35\times10^{-69}\ \mathrm{m}^{2}.
$$

![Espectro A(j) (datos)](../../web/img/illustrations/eq-area-j.svg)

*Barras con γ=0.2375; A_min en j=1/2.*

El informe v3 §5.1 escribe «$A_{\min}\sim5\times10^{-70}\,\mathrm{m}^2$». Tomado como **orden de magnitud** ($10^{-70}$–$10^{-69}\ \mathrm{m}^2$) es consistente; el cálculo directo con $\gamma=0{,}2375$ da $\approx1{,}35\times10^{-69}\ \mathrm{m}^2$, así que la cifra «$5\times10^{-70}$» debe leerse como orden de magnitud y no como valor preciso. (Anotado para corrección en la próxima revisión del informe.)

### 3. Analogía, no identidad, con LQG

En LQG el operador de área sobre una superficie atravesada por enlaces con espines $j_i$ tiene espectro $A=8\pi\gamma\ell_P^2\sum_i\sqrt{j_i(j_i+1)}$ (resultado de la cuantización canónica, con sus supuestos propios). TUEP toma **solo la forma matemática** para una cara. Las diferencias de fondo:

| Aspecto | LQG | TUEP (PureSpace) |
|---|---|---|
| Estatus del espacio | Geometría **cuántica** dinámica (red de espín, estados de superposición) | Red **rígida** de disfenoides; dinámica = tensión/distensión |
| Dónde viven los $j$ | Etiquetas de aristas de una red de espín (estados de la gravedad) | Etiquetas de **caras** de una teselación fija |
| Papel de $\gamma$ | Parámetro de ambigüedad de cuantización; se calibra con entropía de agujeros negros | Constante libre; **no hay** todavía programa para fijarla |
| Origen del espectro | Cuantización canónica de $\hat A$ | **Hipótesis de trabajo** etiquetada, tomada por analogía |

Por tanto: usamos el espectro como **herramienta**; no decimos que TUEP «sea» LQG, ni que LQG avale a TUEP, ni que TUEP resuelva ninguno de los problemas abiertos de LQG.

### 4. Un punto de tensión interno que hay que reconocer

En el apartado 01 el área de cada cara es **geométrica y fija** (para el ladrillo del panal BCC, $A_{\text{cara}}=\tfrac{\sqrt2}{4}a^2$). Aquí, en cambio, el área espectral $A(j)$ **varía** con $j$. La lectura compatible con la malla rígida es:

- la **geometría** de la celda es fija (vértices inmóviles);
- $j_f$ **etiqueta el nivel de excitación de tensión** de la cara, no una deformación geométrica;
- $A(j)$ es la «área efectiva manifestada» de esa excitación.

Esa identificación entre geometría fija y espectro de área efectiva **no está derivada**: es un objetivo abierto de TUEP (cómo se relaciona exactamente la cara geométrica con el espectro). Se declara aquí, no se esconde.

### 5. Volumen del disfenoides

Para las cuatro caras con espines $j_1,\dots,j_4$ y generadores $\hat{\mathbf J}_a$ en las representaciones correspondientes, el informe propone la forma operativa:

$$
V=\ell_P^{3}\,\frac{\sqrt2}{3}\sqrt{\left|\epsilon_{ijk}\,\hat J_1^{i}\hat J_2^{j}\hat J_3^{k}\right|}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Escala Planck; forma esquemática tipo LQG / disfenoides.*

Es **esquemática, tipo LQG** (el factor numérico depende de la convención usada y no se ha derivado para el disfenoides de trabajo). En el límite de baja excitación, para la arista característica $\ell_P$ con la métrica BCC del apartado 01,

$$
V_0=\frac{\ell_P^{3}}{12}.
$$

![Volumen elemental V₀](../../../web/img/illustrations/eq-volume-V0.svg)

*Escala Planck; forma esquemática tipo LQG / disfenoides.*

El factor $1/12$ es **convención de métrica**, no un resultado independiente: depende de qué longitud se llame «arista característica». Calcular el **volumen exacto** del disfenoides canónico y reconciliarlo con la forma esquemática es trabajo abierto.

### 6. Interpretación TUEP: el volumen no es una caja

El interior del disfenoides no contiene «otra sustancia». Es **Espacio-sustancia** en estado de tensión. Si todas las caras tienen $j_f=0$, el volumen efectivo excitado se anula: **sin tensión no hay manifestación de extensión local**. El disfenoides es el **cuanto de volumen**, no un recipiente hueco. Esto se alinea con el Axioma I: no hay vacío intersticial.

Cuidado con la lectura sobre-ontológica: «el volumen se anula» no significa que el Espacio desaparezca (la sustancia sigue ahí, con la geometría de la malla fija); significa que **la manifestación física local** (la que cuentan las medidas) se anula. Es una lectura hipotética, no un hecho de la física aceptada.

### 7. Qué no afirmamos

- No afirmamos que la naturaleza posea ese espectro de área (no hay medición de él).
- No afirmamos que $\gamma=0{,}2375$ valga para TUEP: es el valor de convención en LQG.
- No afirmamos que la entropía de agujeros negros se reproduzca en TUEP; esa es una motivación **histórica** de $\gamma$ en LQG, no un logro de TUEP.

## Fórmulas

Espectro de área (analogía operativa con LQG):

$$
A(j)=8\pi\gamma\,\ell_P^{2}\sqrt{j(j+1)},\qquad j\in\left\{0,\tfrac12,1,\tfrac32,\dots\right\}
$$

![Espectro A(j) (datos)](../../web/img/illustrations/eq-area-j.svg)

*Barras con γ=0.2375; A_min en j=1/2.*

Cuanto mínimo ($j=\tfrac12$):

$$
A_{\min}=4\pi\sqrt3\,\gamma\,\ell_P^{2}\;\approx\;5{,}17\,\ell_P^{2}\;(\gamma=0{,}2375)\;\approx\;1{,}35\times10^{-69}\,\mathrm{m}^2
$$

![Espectro A(j) (datos)](../../web/img/illustrations/eq-area-j.svg)

*Barras con γ=0.2375; A_min en j=1/2.*

Volumen (forma esquemática y límite de baja excitación):

$$
V=\ell_P^{3}\,\frac{\sqrt2}{3}\sqrt{\left|\epsilon_{ijk}\,\hat J_1^{i}\hat J_2^{j}\hat J_3^{k}\right|},\qquad
V_0=\frac{\ell_P^{3}}{12}
$$

![Volumen elemental V₀](../../../web/img/illustrations/eq-volume-V0.svg)

*Escala Planck; forma esquemática tipo LQG / disfenoides.*

Longitud de Planck:

$$
\ell_P=\sqrt{\frac{\hbar G}{c^{3}}}\simeq1{,}616\times10^{-35}\ \mathrm{m}
$$

![Longitud de Planck ℓ_P](../../../web/img/illustrations/eq-planck-length.svg)

*Longitud de celda de referencia; no es una medida nueva.*

## Figura

Las figuras van emparejadas con cada bloque de fórmulas arriba.


## Contraste con lo aceptado

| Línea | Relación honesta |
|---|---|
| LQG (Rovelli–Smolin, Ashtekar–Lewandowski) | **Préstamo** de la forma del espectro. No aval; TUEP no hereda resultados de LQG. LQG es a su vez una teoría **no confirmada experimentalmente**. |
| Parámetro de Barbero–Immirzi $\gamma$ | En LQG es ambigüedad de cuantización; su valor $\approx0{,}2375$ se asocia históricamente a la entropía de agujeros negros. En TUEP, **libre**. |
| Entropía de agujeros negros (Bekenstein–Hawking) | Motivación histórica de $\gamma$; **no** se reproduce en este apartado. |
| Escala de Planck | Consenso: es la escala donde se espera que la gravedad cuántica importe; **no hay medición directa** a esa escala. |
| Holometer / pixelación | Restricciones sobre estructuras discretas simples de espacio-tiempo; ver F3. |

## Falsabilidad y riesgos

- **Estatus.** El espectro es **hipótesis de trabajo etiquetada**. No tiene respaldo empírico.
- **F3 (Holometer / ruido holográfico).** Una discretización simple de $\ell_P$ detectable por interferometría está restringida; TUEP debe mostrar que su red no cae en los modelos ya excluidos (informe §14).
- **Riesgos.**
  - Compatibilidad entre la malla **rígida** (geometría fija) y un espectro de área variable (ver sección 4).
  - $\gamma$ sin programa para fijarlo: sin valor, no hay predicción numérica sobre áreas.
  - Importar problemas ya conocidos de LQG (límite semiclásico, dinámica) sin importar sus herramientas.
- **Trabajo abierto.** Volumen exacto del disfenoides de trabajo; programa para fijar $\gamma$; reconciliar la forma esquemática de $V$ con la métrica canónica.
- **Criterio de caída.** Si el espectro de área exigiera una deformación de la malla (violando la rigidez), la analogía se abandonaría o se reformularía.

## Referencias

- Informe científico v3, §5 (Eq. 3, Eq. 4, §5.1–5.2): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Memoria de defensa: [`studies/defense/apartados/02-cuantizacion-area-volumen/memoria.md`](../../studies/defense/apartados/02-cuantizacion-area-volumen/memoria.md).
- Entradas relacionadas: [01 · Geometría del disfenoides](01-geometria-disfenoides.md); [03 · Dinámica de tensión](03-dinamica-tension.md); [Axioma II](../axiomas/II-disfenoides.md).
- Contexto (contraste, no fuente de TUEP): C. Rovelli y L. Smolin, «Discreteness of area and volume in quantum gravity», *Nucl. Phys. B* 442 (1995); A. Ashtekar y J. Lewandowski, «Quantum theory of geometry I: Area operators», *Class. Quantum Grav.* 14 (1997).
