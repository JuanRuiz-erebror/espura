---
id: ct-em-map
title: "Electromagnetismo · Maxwell completo y modos TUEP"
status: complete
group: contraste
report: "§7, §8.5, §10"
demo: wave
fig: ../img/illustrations/eq-maxwell-four.svg
---

# Electromagnetismo · Maxwell completo y modos TUEP

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.  
> Las ecuaciones de Maxwell son **física contrastada**. TUEP ofrece un **mapa pedagógico** de lectura sobre la red; **no** deriva aún Maxwell ni el grupo \(U(1)\).

## La idea simple

La electricidad y el magnetismo de la vida diaria —enchufe, imán, radio, luz— ya están descritos por Maxwell con una precisión enorme. TUEP no intenta «sustituir» esas ecuaciones hoy. Pregunta otra cosa: *si solo hay Espacio tensado, ¿en qué cajón de la red caben \(\mathbf E\), \(\mathbf B\), la carga y la corriente?*

Esta página es un **mapa**. Primero Maxwell completo (consenso). Después, cómo TUEP *leería* cada pieza como régimen del tensor \(\sigma_{ij}\). Lo que falta para llamarlo teoría del electromagnetismo está dicho con claridad al final.

## En una mirada

- Maxwell unifica electricidad, magnetismo y luz en cuatro leyes + continuidad.
- \(\mathbf E\) y \(\mathbf B\) son campos; \(\rho\) es densidad de carga; \(\mathbf J\) es corriente; \(V\) es potencial.
- En TUEP, el electromagnetismo se asocia al **sector dipolar** (espín 1) de la misma red que porta masa y gravedad.
- Potencial ≈ diferencia de paisaje dipolar; corriente ≈ reconfiguración ordenada de modos (cáscaras / portadores).
- Luz ≈ tren libre transversal a \(c=\ell_P/\Delta\tau\).
- Esto es **relectura**. Maxwell completo desde la red sigue **abierto**.

## Dónde encaja en el camino

Tras [04 · Ondas hertzianas](04-ondas-hertzianas.html) y junto a la [correlación Newton · Planck · Maxwell · Einstein](correlacion-newton-planck-maxwell-einstein.html). Complementa [07 · Unificación](07-unificacion-fuerzas.html) y [12 · Limitaciones](12-limitaciones-contraste.html). Para escenas del día a día: [Electromagnetismo cotidiano](electromagnetismo-cotidiano.html).

## Desarrollo

### 1. Maxwell completo (consenso)

En el vacío (SI), el sistema canónico es:

$$
\begin{aligned}
\nabla\cdot\mathbf E &= \frac{\rho}{\varepsilon_0},\\
\nabla\cdot\mathbf B &= 0,\\
\nabla\times\mathbf E &= -\frac{\partial\mathbf B}{\partial t},\\
\nabla\times\mathbf B &= \mu_0\mathbf J + \mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.
\end{aligned}
$$

![Las cuatro ecuaciones de Maxwell](../../web/img/illustrations/eq-maxwell-four.svg)

*Consenso: cuatro leyes. No son hipótesis de TUEP.*

A eso se suma la **continuidad** (conservación de carga)

$$
\frac{\partial\rho}{\partial t}+\nabla\cdot\mathbf J=0,
$$

y, en ausencia de fuentes, las ondas a velocidad \(c=1/\sqrt{\mu_0\varepsilon_0}\).

En electrostática, \(\mathbf E=-\nabla V\): el **potencial** resume el trabajo por unidad de carga entre dos puntos. En circuitos, la **diferencia de potencial** (voltaje) y la **corriente** son las lecturas prácticas de ese mismo marco.

### 2. Qué significan las piezas (lenguaje llano)

| Símbolo | Consenso (qué mide) | Una frase |
|---------|---------------------|-----------|
| \(\mathbf E\) | Campo eléctrico | Empuja cargas; se «abre» desde \(\rho\) |
| \(\mathbf B\) | Campo magnético | Desvía corrientes; no tiene monopolos |
| \(\rho\) | Densidad de carga | Fuente de \(\mathbf E\) |
| \(\mathbf J\) | Densidad de corriente | Carga en movimiento / flujo |
| \(V\) | Potencial escalar | Paisaje: \(\mathbf E=-\nabla V\) (casi estático) |
| \(\partial\mathbf B/\partial t\) | Inducción | Un imán que cambia «crea» bucles de \(\mathbf E\) |
| \(\partial\mathbf E/\partial t\) | Corriente de desplazamiento | Un \(\mathbf E\) que cambia «crea» bucles de \(\mathbf B\) — y cierra la luz |

### 3. Mapa de modos TUEP (hipótesis)

En TUEP no hay cuatro «fluidos» aparte. Hay **regímenes** del mismo mapa de esfuerzos \(\sigma_{ij}\) sobre una red rígida de disfenoides (Axioma VI):

| Régimen TUEP | Polarización / patrón | Lectura electromagnética (mapa) | Estatus |
|--------------|----------------------|----------------------------------|---------|
| Dipolar (espín 1) | \(+\)/\(-\) transversal a la propagación | Luz, radio, \(\mathbf E\)/\(\mathbf B\) efectivos, \(V\), \(\mathbf J\) | Hipótesis de lectura |
| Presión (espín 0) | Compresión / distensión isótropa | Gravedad débil (subpresión), no EM | Hipótesis (otro sector) |
| Cuadrupolar (espín 2) | \(h_+\), \(h_\times\) | Ondas gravitatorias | Hipótesis (otro sector) |
| Topológico | Nudo cerrado de tensión | Masa / nucleones; no es corriente libre | Hipótesis |

![Mapa de modos TUEP](../../web/img/illustrations/eq-em-modes-map.svg)

*Una red; el EM se lee en el cajón dipolar. No es una derivación.*

El informe sitúa el espín 1 en la parte **antisimétrica / vectorial del flujo de caras**. Un tensor *simétrico* solo no basta: falta aún una variable de campo propia para el sector vectorial. Eso es una laguna de formalización, no un resultado.

### 4. Cómo se «traduciría» cada ley de Maxwell (pedagogía)

| Ley de Maxwell (consenso) | Lectura TUEP sugerida | Qué falta |
|---------------------------|----------------------|-----------|
| \(\nabla\cdot\mathbf E=\rho/\varepsilon_0\) | La «carga» = estado de tensión alrededor de una figura de onda (cáscara / nudo); \(\mathbf E\) = gradiente efectivo de ese paisaje dipolar | Cuantización de \(e\); \(1/r^2\) derivado; signo \(\pm\) estable |
| \(\nabla\cdot\mathbf B=0\) | No hay defectos monopolares magnéticos en la red a baja energía | Demostración desde la topología de caras |
| \(\nabla\times\mathbf E=-\partial\mathbf B/\partial t\) | Un patrón dipolar magnético que evoluciona en \(\tau\) fuerza bucles de polarización eléctrica | Ecuación de evolución del flujo de caras |
| \(\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial\mathbf E/\partial t\) | \(\mathbf J\) = reconfiguración de modos; \(\partial\mathbf E/\partial t\) = tren / desplazamiento que cierra la onda a \(c\) | Ampère–Maxwell efectivo desde leapfrog de red |

![Potencial y corriente](../../web/img/illustrations/eq-em-VJ.svg)

*\(\Delta V\): diferencia de paisaje. \(\mathbf J\): flujo de reconfiguración. Hipótesis didáctica.*

### 5. Tres puentes cotidianos (antes de la ficha larga)

1. **Voltaje.** Dos bornes a distinto potencial = dos regiones con distinto estado dipolar efectivo. El «salto» es \(\Delta V\), no un salto de celdas Planck (eso es otra escala).
2. **Corriente.** En un metal, modos electrónicos poco ligados se reconfiguran a lo largo del cristal; la red de Espacio de TUEP es el medio último, no el cable de cobre visto al microscopio.
3. **Luz / radio.** Tren libre transversal del sector dipolar; en el átomo, un salto entre orbitales libera ese tren (regla tipo Bohr–Einstein, ya en el apartado 04).

### 6. Propuesta de formulación (programa)

Se puede **proponer** (no demostrar aún) un Maxwell de red: variable de flujo por caras \(F\) + campo \(E\), con Faraday/Ampère discretos en \(\tau\) y límite continuo como objetivo. El \(\sigma_{ij}\) simétrico sigue siendo el mapa de regímenes; \(F\) es el DOF que faltaba para dinamizar el sector dipolar.

### 7. Qué no se afirma

- No se ha obtenido Maxwell desde \(\sigma_{ij}\) solo.
- La formulación con flujo de caras \(F\) es **propuesta de programa**; faltan operadores curl/div explícitos en el panal y pruebas de \(1/r^2\) e isotropía.
- No hay grupo gauge \(U(1)\) ni cuantización de la carga.
- No se sustituye QED ni la ingeniería eléctrica.
- Las simulaciones de la consola son **didácticas**, no un motor EM completo.

## Fórmulas

Modo dipolar transversal (esquema del informe, Eq. 8):

$$
\sigma^{(\mathrm{EM})}_{ij}\;\propto\;(e_ik_j+e_jk_i),\qquad \mathbf e\perp\mathbf k.
$$

![Polarización transversal e ⊥ k](../../web/img/illustrations/eq-em-dipole.svg)

*Tren hertziano: polarización ortogonal a la dirección de marcha.*

Tope de propagación (Axioma V):

$$
c\equiv\frac{\ell_P}{\Delta\tau}.
$$

![Un salto por ciclo](../../web/img/illustrations/eq-c-hop.svg)

*Consenso recupera \(c\) medida; TUEP la lee como tasa máxima de salto.*

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Maxwell / ingeniería EM | Consenso operativo; TUEP debe recuperarlo en el límite continuo |
| QED | Consenso cuántico; TUEP no lo sustituye |
| Modo dipolar de \(\sigma_{ij}\) | Hipótesis de organización |
| Carga \(\pm\), \(U(1)\), Maxwell desde la red | Abierto (véase 04, 07, 12) |

## Falsabilidad y riesgos

- Si el sector vectorial no puede formularse sin romper isotropía de \(c\) a baja energía (F1), el mapa dipolar cae.
- Si no hay camino a \(1/r^2\) y conservación de carga, la lectura de \(\rho\) y \(V\) queda metafórica.
- El riesgo pedagógico: confundir **mapa** con **derivación**. Esta página es lo primero.

## Siguiente escena del viaje

Maxwell en modos de \(\sigma\) conecta con la luz como tren.  
→ [04 · Ondas](04-ondas-hertzianas.html) · [viaje · escena luz](viaje-del-espacio.html#6--luz--tren-de-tensión-hipótesis)  
**Riesgo F#:** sector vectorial aún programa (no ME completo).

## Referencias

- Informe Científico General, §7 (ondas hertzianas), §8.5 (orbital / carga), §10 (tensor \(\sigma_{ij}\)).
- Wiki: [04 · Ondas hertzianas](04-ondas-hertzianas.html), [07 · Unificación](07-unificacion-fuerzas.html), [12 · Limitaciones](12-limitaciones-contraste.html), [Electromagnetismo cotidiano](electromagnetismo-cotidiano.html).
- Consenso: J. C. Maxwell (1865); formulación diferencial moderna en cualquier tratado de electrodinámica clásica.
