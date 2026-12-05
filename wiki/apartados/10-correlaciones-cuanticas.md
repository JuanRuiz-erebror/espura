---
id: ap-10
title: "10 · Correlaciones cuánticas"
status: complete
group: apartados
report: "§13"
defense: apartados/10-correlaciones-cuanticas
demo: null
---

# 10 · Correlaciones cuánticas

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.

## La idea simple

Dos partículas entrelazadas dan resultados correlacionados aunque estén muy lejos. Según el teorema de Bell y sus experimentos, una explicación «local con valores ya definidos» no basta, y una red de celdas locales cae, de entrada, en ese caso. Por eso este apartado es **el punto más delicado** del modelo.

TUEP no pretende saltarse a Bell. Explora tres lecturas especulativas: el par como **una sola onda extendida**, un **superdeterminismo de red**, o un **presente simultáneo** que correlaciona fases sin señal viajera. Ninguna cierra el problema por sí sola, y no debe presentarse como explicación del entrelazamiento.

## En una mirada

- Zona de **mayor riesgo** del modelo. Bell y los experimentos (Nobel 2022) excluyen variables ocultas locales y realistas con libertad de elección estadística. Una red local con estado definido cae, en principio, bajo esa exclusión.
- TUEP **no pretende violar Bell**; propone reinterpretar sus premisas con tres lecturas especulativas: onda única extendida, superdeterminismo de red, presente simultáneo.
- Ninguna de las tres cierra Bell por sí sola: son líneas de investigación, no una solución.
- Este wiki lo trata como **hipótesis de trabajo**. No hay un modelo concreto en la red que reproduzca estadística CHSH, regla de Born ni el problema de medida.
- Obligación de higiene: **no** comunicar nunca este apartado como «explicación del entrelazamiento».

## Dónde encaja en el camino

Viene después del [09 · Dilatación](09-dilatacion-mecanica.md), donde apareció el marco privilegiado de la red y el Presente Global como contador único. Aquí ese contador se usa para hablar de estados compartidos.

Enlaza con la materia ondulatoria de [05](05-materia-atomos-espin.md) y con F5 (entrelazamiento gravitatorio). Prepara el [11 · Falsabilidad](11-falsabilidad-F1-F6.md), que pregunta cómo podría fallar todo el modelo, y el [12](12-limitaciones-contraste.md), donde el «muro multipartícula + Bell» figura entre los dos más altos.

## Desarrollo

### 1. El problema que hay que afrontar

Teorema de Bell (1964): ninguna teoría con **localidad** (influencias no superan \(c\)), **realismo** (valores predefinidos) e **independencia de medida** (los ajustes de los detectores no dependen de esas variables) puede reproducir las correlaciones cuánticas de estados entrelazados. Los experimentos con cierre de «lagunas» han observado la violación de las desigualdades de Bell.

El Axioma V (propagación acotada a una celda por ciclo) y la red rígida de TUEP son, de entrada, un marco **local y realista**. Hay que decidir cuál de las tres premisas se abandona.

### 2. Las tres lecturas del informe

| Lectura | Premisa de Bell que afecta | Idea | Comentario honesto |
|---------|----------------------------|------|--------------------|
| **Onda única extendida** | Realismo / separabilidad | El par es un único modo colectivo; no hay «dos partículas» con estados propios | El modo colectivo vive naturalmente en un espacio de configuración de más dimensiones, no en \(\mathbb{R}^3\). |
| **Superdeterminismo de red** | Independencia de medida | Fuente y detectores comparten historia causal en la misma red determinista; las elecciones no son libres/independientes | Posición minoritaria; sus críticos señalan correlaciones finamente ajustadas («conspiración») y dudas sobre su carácter científico/falsable. |
| **Presente simultáneo** | Localidad (dinámica) | La configuración global es única; la correlación es del estado, no de una señal | Un estado global compartido con actualización simultánea funciona como un marco **no local** de hecho (afín a teorías con foliación preferente tipo Bohm). Debe precisarse que no transmite información. |

### 3. Lo que sí aporta el marco

- **Presente Global:** da un estado único al que referir correlaciones sin hablar de «influencias» entre extremos.
- **No señalización:** la dinámica local (una celda por ciclo) impide transmitir información a mayor velocidad que \(c\); es un requisito que cualquier modelo de red debe respetar y que debe comprobarse caso por caso.
- **Afinidad con 't Hooft:** la interpretación de autómata celular (la mecánica cuántica como descripción efectiva de un autómata determinista) es un programa serio, aunque minoritario, con el que TUEP comparte lectura.

### 4. Límite explícito: ninguna lectura cierra Bell por sí sola

Para que una de las lecturas sea una teoría y no un eslogan haría falta:

1. Un **modelo explícito** sobre la red de disfenoides que genere para dos detectores la correlación cuántica canónica (valor CHSH hasta \(2\sqrt2\)).
2. Una justificación de la **regla de Born** (probabilidades como \(|\Psi|^2\)).
3. Un tratamiento del **problema de la medida** (qué ocurre en el detector).
4. Verificación de que **no hay señal efectiva más rápida que \(c\)**.

Ninguno de los cuatro está resuelto hoy.

### 5. El problema del espacio de configuración (muro multipartícula)

Un estado de dos partículas es una función en un espacio de **seis dimensiones**; para \(N\) partículas, \(3N\). Un solo campo de tensión en \(\mathbb{R}^3\) no puede, en general, contener esa información (el producto de campos locales siempre es separable).

El informe usa una amplitud mecánica «real» en \(\mathbb{R}^3\) con la salvedad de que lo multielectrónico requiere antisimetrización, pero **no resuelve** cómo se codifica el entrelazamiento genuino en una red 3D de estados clásicos. Este es el mismo núcleo del «muro multipartícula» del [apartado 12](12-limitaciones-contraste.md).

Solo hay dos salidas conocidas: (a) estado por celda con estructura cuántica (entonces la red ya es un sistema cuántico, no un autómata clásico), o (b) variables ocultas de naturaleza no local o con superdeterminismo.

### 6. Hipótesis de trabajo

Compatibilizar una red 3D con Presente Global frente a contextualidad y entrelazamiento, sin señalización efectiva. Se trata como programa de investigación, con prioridad baja respecto a F1/F6 hasta que exista un modelo mínimo (por ejemplo, un par de cadenas acopladas en la red con estadística CHSH).

### 6bis. Qué hace (y no hace) el kernel hoy

El módulo `entangle.js` del tuep-kernel reproduce números de **MQ de libro** (Φ⁺, correlación, cota CHSH \(2\sqrt2\)). Eso es un **calibrador didáctico** frente al consenso, **no** una derivación desde la red de disfenoides ni un cierre de Bell. La consola · Puentes · Entrelazo τ dibuja sincronía compartida; el sello es PARCIAL y la geometría de nudos es metáfora. Hasta existir un modelo de red con Born + medida + no señalización, este apartado permanece **abierto y crítico**.

## Fórmulas

**Estado bipartito como modo colectivo:**

$$
\Psi_{AB}=\Psi_{AB}\big[\mathcal{C}(\tau)\big]
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

**Antisimetrización (Pauli, §8.4):**

$$
\Psi_{\mathrm{total}}(\mathbf{r}_1,\mathbf{r}_2)=\tfrac{1}{\sqrt2}\big[\Psi_a(\mathbf{r}_1)\Psi_b(\mathbf{r}_2)-\Psi_b(\mathbf{r}_1)\Psi_a(\mathbf{r}_2)\big]
$$

![Antisimetría de dos electrones](../../web/img/illustrations/eq-antisym.svg)

*Intercambio de argumentos → cambio de signo.*

**Desigualdad CHSH (referencia de consenso):**

$$
|S|=|E(a,b)-E(a,b')+E(a',b)+E(a',b')|\le 2\ \text{(local-realista)},\qquad |S|_{\max}^{\mathrm{MQ}}=2\sqrt2
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

**Correlación singlete cuántica:**

$$
E(a,b)=-\cos(a-b)
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

**Límite de propagación en la red (Axioma V):**

$$
c=\frac{l_P}{\Delta\tau}\quad\Rightarrow\quad\text{ninguna perturbación avanza más de una celda por ciclo}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

Glosario: \(\Psi_{AB}\) modo colectivo bipartito; \(\mathcal{C}(\tau)\) configuración global de tensiones en el presente \(\tau\); premisas de Bell: localidad + realismo + independencia de medida; \(E\) correlación; \(S\) combinación CHSH.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| **Teorema de Bell y experimentos (Aspect, Clauser, Zeilinger; Nobel 2022; tests sin lagunas desde 2015)** | Consenso experimental: violación de las desigualdades de Bell. Ningún resultado experimental favorece a TUEP frente a MQ estándar; solo se pide que no la contradiga. |
| **Mecánica cuántica estándar** | Describe el entrelazamiento con espacio de Hilbert y regla de Born. TUEP no ofrece aún un sustituto; es una **reinterpretación especulativa**. |
| **Bohm / onda piloto** | Ejemplo existente de teoría realista **no local** con foliación privilegiada que reproduce la MQ. La analogía con el «Presente Global» es útil, pero Bohm resuelve Bell sacrificando localidad y exigiendo dinámica no local explícita. |
| **Superdeterminismo ('t Hooft)** | Línea abierta y controvertida; no está refutada formalmente pero está lejos de ser consenso. |
| **Interpretaciones MQ (Copenhague, Everett, QBism, colapso objetivo)** | Marco de contexto: el problema de la medida sigue abierto; TUEP no lo resuelve. |
| **Correlaciones y no señalización** | Tanto MQ estándar como TUEP deben ser **no señalizantes**; es una condición de coherencia, no un resultado nuevo. |

## Falsabilidad y riesgos

**Pruebas del plan F1–F6 relacionadas** (ver [apartado 11](11-falsabilidad-F1-F6.md)):

- **F5 (BMV / entrelazamiento gravitatorio):** TUEP exige una predicción sobre entropía de entrelazamiento mediada por la presión espacial; hoy no hay formulación cuantitativa. Un resultado experimental que muestre que la gravedad entrelaza masas es compatible con gravedad cuántica estándar; TUEP debe indicar qué predice distinto (si algo).
- **Contradicción con MQ:** cualquier predicción TUEP que contradiga los resultados cuánticos confirmados hace caer el apartado.

**Riesgos y trabajo abierto:**

1. **Modelos concretos en la red:** construir un par entrelazado explícito (sistema mínimo) y calcular CHSH.
2. **Espacio de configuración:** codificar \(3N\) dimensiones en una red 3D.
3. **Regla de Born y medida:** sin derivación.
4. **Evitar señalización efectiva:** demostrar no señalización en el modelo.
5. **Costes de superdeterminismo:** correlaciones iniciales finamente sintonizadas; riesgo de no falsabilidad.
6. **Tensión con el Axioma V:** si la correlación se atribuye al Presente Global, hay que aclarar que no equivale a un canal de comunicación instantáneo.
7. **Comunicación:** no usar este apartado fuera de contexto; es la zona donde más fácil resulta confundir elegancia con evidencia.

**Criterios de caída:** F5; contradicción con resultados cuánticos aceptados ⇒ revisar el apartado entero.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §13; §8.3–8.4; Axiomas III–V (§3).
- Memoria de defensa: [`studies/defense/apartados/10-correlaciones-cuanticas/memoria.md`](../../studies/defense/apartados/10-correlaciones-cuanticas/memoria.md).
- Bell, J. S. (1964). *On the Einstein–Podolsky–Rosen paradox.*
- 't Hooft, G. — *Cellular automaton interpretation of quantum mechanics* (varios).
- Comité Nobel de Física 2022 (Aspect, Clauser, Zeilinger) — experimentos sobre estados entrelazados y violación de desigualdades de Bell.
- Entradas relacionadas: [Axioma III](../axiomas/III-sin-tiempo.md), [Axioma IV](../axiomas/IV-ciclos.md), [05 · Materia y espín](05-materia-atomos-espin.md), [11 · Falsabilidad](11-falsabilidad-F1-F6.md), [12 · Limitaciones](12-limitaciones-contraste.md).
- Capa filosófica: [Determinismo y azar](../filosofia/determinismo-y-azar.md), [Bell y localidad](../filosofia/bell-y-localidad.md), [Presente global](../filosofia/presente-global.md).
