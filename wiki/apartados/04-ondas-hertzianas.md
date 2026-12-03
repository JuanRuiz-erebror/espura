---
id: ap-04
title: "04 · Ondas hertzianas"
status: complete
group: apartados
report: "§7"
defense: apartados/04-ondas-hertzianas
demo: wave
---

# 04 · Ondas hertzianas

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

¿Qué es la luz si lo único que existe es el Espacio? La respuesta de Espura es sencilla de imaginar: **luz es el propio Espacio temblando de una forma muy concreta**. Piensa en una cuerda tensa: si la sacudes, un pulso corre por ella, pero la cuerda no se va con él. Con la luz, la «cuerda» es la red de celdas del Espacio, y lo que corre es un patrón rítmico de tensión (+) y distensión (−).

Ese temblor es **transversal**: oscila de lado respecto de la dirección en que avanza, igual que una cuerda sacudida arriba y abajo mientras el pulso va hacia delante. Eso encaja con que la luz real tenga dos polarizaciones. Y avanza siempre a la velocidad máxima de la red, $c$, la que ya apareció en el apartado anterior.

Un **fotón** no sería una bolita aparte, sino un **paquete de ciclos**, un «tren» finito de oscilaciones. Y cuando un átomo emite luz, libera tensión que tenía confinada y la convierte en ese tren libre. Todo esto es una **relectura** de lo que ya describen Maxwell y la electrodinámica cuántica; aún no se derivan sus ecuaciones desde la red.

## En una mirada

- **Qué es:** una onda hertziana (luz, radio…) es una excitación **transversal (dipolar, espín 1)** de $\sigma_{ij}$ que propaga tensión (+) / distensión (−) a velocidad $c$ por una cadena de caras.
- **Qué no es:** «algo que viaja por el vacío»; es distensión–compresión rítmica del Espacio, con vértices inmóviles.
- **Fotón:** paquete de $N$ ciclos (tren finito), $E_\gamma=h\nu=\mathcal T_\gamma c^2$, con $\nu=1/(N\Delta\tau)$ — no bolita de luz.
- **Emisión atómica:** tensión confinada (batido entre orbitales) que se libera como tren libre; $\nu=(E_i-E_f)/h$, como en Bohr–Einstein.
- **Vs orbital:** el tren **viaja**; el nudo/orbital **se queda** (mismo Espacio, otro régimen). FAQ landing q30–q32.
- **Rejilla / doble rendija:** prueban **onda** (interferencia), no «solo onda y nada más»; con fotones sueltos hay impactos localizados (dualidad MQ). FAQ q34.
- **Estatus:** reinterpretación ontológica; **no** se han derivado Maxwell, la carga ni el grupo $U(1)$.

## Dónde encaja en el camino

El **03** dio la regla de evolución y mostró que las perturbaciones viajan como cascadas a velocidad máxima $c$. Este apartado toma el **modo transversal** de esa dinámica y le pone nombre: la luz. Es el primer fenómeno «reconocible» que sale del tablero en movimiento.

Lo que prepara: el **05** estudia el caso opuesto de la misma regla: en vez de tensión que viaja, tensión que **se queda atrapada** en nudos (materia). Y el **06** reunirá ambas, la que viaja y la que se queda, bajo una sola ecuación.

Hilo del camino: 01 geometría de celdas → 02 área/volumen cuantizados → 03 dinámica de tensión → **04 ondas de luz** → 05 nudos de materia → 06 ecuación maestra $E=\mathcal T c^2$.

## Desarrollo

### 1. Qué se propone y qué no

La pregunta es: ¿qué es la luz si solo existe el Espacio-sustancia? La respuesta de TUEP: **un modo dinámico del propio Espacio**. Esto deriva (a nivel de **hipótesis de trabajo**) el electromagnetismo de dos ingredientes: (a) el sector **dipolar** del tensor $\sigma_{ij}$ (Axioma VI) y (b) la cota de propagación $c=\ell_P/\Delta\tau$ (Axioma V).

No se propone que la luz «no exista»; no se discuten sus propiedades medidas. Se propone una **lectura distinta del medio** donde se propaga, distinta del éter mecánico clásico (ver sección «Contraste»).

### 2. Definición operativa (Definición 2 del informe)

Un tren de ondas hertziano es una excitación transversal (dipolar, espín 1) del tensor $\sigma_{ij}$ que propaga un patrón de tensión / distensión a velocidad $c$ a lo largo de una cadena de caras, con **polarización ortogonal** a la dirección de propagación y **traza hidrostática nula en promedio**.

Cada ciclo $(+)\leftrightarrow(-)$ activa y relaja caras y aristas consecutivas de la red: **la malla no se deforma**.

### 3. Modo dipolar (Eq. 8, forma de esquema)

Sea $\hat k$ la dirección de propagación y $\mathbf e\perp\hat k$ el vector de polarización. La parte sin traza de $\sigma$ oscila como

$$
\sigma_{ij}^{(\mathrm{EM})}(\mathbf x,\tau)=e_i\,k_j\,\mathcal A\cos(\mathbf k\cdot\mathbf x-\omega\tau)+\text{sim.}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Polarización e ⊥ k; malla fija.*

- $\mathbf e$ codifica la **polarización** (dos grados de libertad transversales, como en la luz real).
- $\mathcal A$ es la amplitud.
- La condición de tipo $\omega\approx ck$ viene de la dispersión del apartado 03 en el límite $\lambda\gg\ell_P$.

**Punto a resolver (honesto).** El informe §10.1 ubica los modos dipolares (espín 1) en la parte **antisimétrica / vectorial** del flujo de caras, mientras que la Eq. 8 se escribe «+ sim.», es decir, con un tensor **simétrico** $e_ik_j+e_jk_i$. Falta fijar con precisión a qué parte del campo pertenece el modo EM y cómo se enlaza con el sector de cizalladura (espín 2, gravedad). Es una de las tareas pendientes del formalismo.

### 4. El fotón como paquete de $N$ ciclos (Eq. 9)

Un paquete de $N$ ciclos espaciales de longitud de onda $\lambda=N\ell_P$ (con $N\gg1$) transporta

$$
E_\gamma=h\nu=\mathcal T_\gamma\,c^{2},\qquad \nu=\frac{c}{\lambda}=\frac{1}{N\Delta\tau},
$$

![Paquete de N ciclos (datos)](../../web/img/illustrations/eq-photon-N.svg)

*Ejemplo N=8: λ=8ℓ_P, ν=1/(8Δτ).*

donde $\mathcal T_\gamma$ es la **tensión total del paquete** (tensión viajera). El fotón es así un **solitón de radiación** (paquete localizado), no una partícula puntual aparte del Espacio.

Órdenes de magnitud (cálculo directo con $\ell_P=1{,}616\times10^{-35}\,\mathrm{m}$, $c=2{,}998\times10^{8}\,\mathrm{m/s}$, $\Delta\tau=\ell_P/c\approx5{,}39\times10^{-44}\,\mathrm{s}$):

| Radiación | $\lambda$ | $N=\lambda/\ell_P$ | $\nu$ | $E_\gamma=h\nu$ | $\mathcal T_\gamma=E_\gamma/c^2$ |
|---|---|---|---|---|---|
| Luz visible | 500 nm | $\approx3{,}1\times10^{28}$ | $\approx6{,}0\times10^{14}$ Hz | $\approx4{,}0\times10^{-19}$ J | $\approx4{,}4\times10^{-36}$ kg |
| Radio FM | 3 m | $\approx1{,}9\times10^{35}$ | $\approx1{,}0\times10^{8}$ Hz | $\approx6{,}6\times10^{-26}$ J | $\approx7{,}4\times10^{-43}$ kg |
| Rayos $\gamma$ | 1 pm | $\approx6{,}2\times10^{22}$ | $\approx3{,}0\times10^{20}$ Hz | $\approx2{,}0\times10^{-13}$ J | $\approx2{,}2\times10^{-30}$ kg |

**Cautelas necesarias.**

- $E_\gamma=\mathcal T_\gamma c^2$ **define** $\mathcal T_\gamma$ a partir de $h\nu$: no es una predicción independiente, es una reexpresión. El contenido está en la **interpretación** («tensión viajera») y en la identidad $\nu=1/(N\Delta\tau)$.
- Esa $\mathcal T_\gamma$ es la **masa equivalente** $E/c^2$ de un fotón en movimiento, **no** una masa en reposo. El fotón sigue siendo sin masa en reposo, como en la física aceptada (la relación $E^2=(pc)^2+(mc^2)^2$ con $m=0$ da $p=E/c$).
- El informe usa $h$ (constante de Planck) como dada; **no** se deriva aquí de la red. Es una de las cantidades que un formalismo completo debería explicar.

### 5. Emisión atómica: salto de modo (informe §7.4)

Cuando un orbital excitado $\Psi_{n\ell m}$ y el fundamental coexisten brevemente, el **batido dipolar** actúa como fuente del modo de la Eq. 8. La frecuencia emitida cumple

$$
\nu=\frac{E_i-E_f}{h},
$$

![Emisión como batido de orbitales](../../web/img/illustrations/eq-orbital.svg)

*Frecuencia = diferencia de energías de modos estacionarios.*

idéntica en forma a la regla de Bohr–Einstein, interpretada en TUEP como liberación de tensión confinada (orbitales, apartado 05) hacia un tren libre en la red.

Aquí hay dos observaciones:

- Es **consistencia de forma**, no derivación: la regla de frecuencias está *adoptada*, no deducida de la red.
- Faltan **reglas cuantitativas** de emisión y absorción (tasas de transición, reglas de selección, vida media), que son lo que haría la teoría contrastable con espectroscopía.

### 6. Rigidez: qué es y qué no es la «onda»

La imagen correcta: sobre una teselación fija de disfenoides, la onda es una **cascada de activación** de caras y aristas con patrón $(+)/(-)$ que se desplaza. **No** hay vértices oscilando, **no** hay una «cosa» que vibra sobre fondo vacío; el medio es el campo de tensiones de la propia red. La demo `wave` del sitio lo muestra con `web/simulations/js/fieldMesh.js`.

### 7. Qué falta para llamarlo electromagnetismo

Para que la propuesta alcance el estatus de teoría del electromagnetismo, habría que obtener, desde la red:

1. las **ecuaciones de Maxwell** (o una teoría gauge $U(1)$ efectiva) en el límite continuo;
2. la **carga eléctrica** y la ley de Coulomb ($\propto1/r^2$) como régimen estático del sector dipolar;
3. el **acoplo luz–materia** (constante de estructura fina, $g$-factores);
4. la **invariancia de Lorentz** emergente a baja energía.

Nada de esto está hecho; son los objetivos del apartado 07 (unificación) y del trabajo abierto.

## Fórmulas

Modo dipolar transversal (Eq. 8, esquema):

$$
\sigma_{ij}^{(\mathrm{EM})}(\mathbf x,\tau)=e_i\,k_j\,\mathcal A\cos(\mathbf k\cdot\mathbf x-\omega\tau)+\text{sim.},\qquad \mathbf e\cdot\mathbf k=0
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Polarización e ⊥ k; malla fija.*

Fotón como paquete de $N$ ciclos (Eq. 9):

$$
E_\gamma=h\nu=\mathcal T_\gamma c^{2},\qquad \lambda=N\ell_P,\qquad \nu=\frac{c}{\lambda}=\frac{1}{N\Delta\tau}
$$

![Paquete de N ciclos (datos)](../../web/img/illustrations/eq-photon-N.svg)

*Ejemplo N=8: λ=8ℓ_P, ν=1/(8Δτ).*

Regla de frecuencias de emisión (forma Bohr–Einstein):

$$
\nu=\frac{E_i-E_f}{h}
$$

![Emisión como batido de orbitales](../../web/img/illustrations/eq-orbital.svg)

*Frecuencia = diferencia de energías de modos estacionarios.*

Dispersión de la red en el límite de onda larga (apartado 03):

$$
\omega\simeq ck\qquad(\lambda\gg\ell_P)
$$

![Límite de onda larga ω ≃ ck](../../web/img/illustrations/eq-dispersion-long.svg)

*Régimen kℓ_P≪1 de la misma curva ω(k).*

## Figura

Las figuras van emparejadas con cada bloque de fórmulas arriba; la demo `wave` ilustra el tren hertziano en vivo.


## Contraste con lo aceptado

| Línea | Relación honesta |
|---|---|
| Maxwell / QED | Fenomenología **bien contrastada** que TUEP debe recuperar; hoy solo hay reinterpretación cualitativa y la forma $\omega\approx ck$. |
| Éter clásico (Michelson–Morley, 1887) | Contraste histórico: un medio **mecánico** con velocidad relativa a la Tierra fue descartado. TUEP propone una red con $c$ máxima de la propia red, **no** un fluido arrastrable; aun así, hereda la presión experimental (F1, F6). |
| Relatividad especial | Predice isotropía de $c$ y ausencia de marco privilegiado; TUEP debe mostrar que una red fija puede **ocultarlo** a baja energía. |
| Fotón en la QFT | Un cuanto del campo electromagnético sin masa en reposo; la lectura «paquete de $N$ ciclos» es una **interpretación**, no una predicción distinta (por ahora). |
| Rejilla / doble rendija (óptica ondulatoria + fotones) | Consenso: el patrón exige **fase/superposición** (onda); la detección débil muestra **cuantos localizados**. No «prueba que la luz sea solo onda». TUEP relee el tren; no sustituye QED. FAQ q34. |
| Electrodinámica con red / lattice gauge theory | Parentesco de método, no de ontología. |

## Falsabilidad y riesgos

- **F1 (isotropía de $c$ / Michelson–Morley moderno).** Una red con direcciones privilegiadas debe producir anisotropía nula (o por debajo de las cotas) a baja energía.
- **F2 (dispersión de GRB, Fermi-LAT).** TUEP exige $\omega\approx ck$ hasta energías extremas o un retraso compatible con los límites; el corte de Bragg a $\lambda\sim2\ell_P$ está muy por encima de cualquier energía medida, pero la **forma** de la dispersión depende del tratamiento de $\tau$ (apartado 03).
- **Riesgos.**
  - Falta de derivación de Maxwell, de la carga y del grupo gauge $U(1)$.
  - Inconsistencia a resolver entre sector simétrico (Eq. 8) y sector antisimétrico (§10.1).
  - Sin reglas cuantitativas de emisión/absorción, la teoría no es contrastable con espectroscopía.
  - Constante $h$ no derivada.
- **Trabajo abierto.** Reglas cuantitativas de emisión y absorción; gauge efectivo $U(1)$; polarización y birrefringencia de la red.
- **Criterio de caída.** F1–F2: si el modelo de red predice anisotropía o dispersión incompatible con las cotas y no puede ocultarla sin ajustes ad hoc.

## Referencias

- Informe científico v3, §7 (Definición 2, Eq. 8–9, §7.1–7.4): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Memoria de defensa: [`studies/defense/apartados/04-ondas-hertzianas/memoria.md`](../../studies/defense/apartados/04-ondas-hertzianas/memoria.md).
- Entradas relacionadas: [03 · Dinámica de tensión](03-dinamica-tension.md); [05 · Materia, átomos y espín ½](05-materia-atomos-espin.md); [Axiomas V](../axiomas/V-velocidad-c.md) y [VI](../axiomas/VI-tensor-sigma.md).
- Contexto (contraste, no fuente de TUEP): J. C. Maxwell (1865); H. Hertz (1887); A. A. Michelson y E. W. Morley (1887); N. Bohr (1913).
