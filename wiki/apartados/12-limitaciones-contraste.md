---
id: ap-12
title: "12 · Limitaciones y contraste"
status: complete
group: apartados
report: "§15–16"
defense: apartados/12-limitaciones-contraste
demo: null
---

# 12 · Limitaciones y contraste

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Aquí se pone todo sobre la mesa. TUEP tiene un **éxito interno** (axiomas coherentes y un conjunto de ecuaciones esquemáticas que encajan) y **ninguno externo todavía**: no hay evidencia experimental a su favor. No es una teoría validada ni sustituye al Modelo Estándar ni a la Relatividad General. Los dos obstáculos más altos son la **mecánica cuántica multipartícula con Bell** y la **invariancia de Lorentz**. Leer esto no debilita el proyecto: es lo que permite usarlo como laboratorio conceptual sin confundir elegancia con evidencia.

## En una mirada

- **Apartado de higiene científica obligatoria:** debe estar visible en cualquier exposición seria del proyecto.
- **Balance en una frase:** TUEP tiene **éxito interno** (cierre axiomático y coherencia de un conjunto de ecuaciones esquemáticas) y **ningún éxito externo** todavía (F1–F6 sin resolver a su favor).
- **Lo que TUEP es hoy:** una propuesta hipotética formalizada, útil como laboratorio conceptual y computacional. **No** es una teoría validada, **no** sustituye al Modelo Estándar ni a la Relatividad General, y **no** hay evidencia experimental a su favor.
- **Cuatro riesgos internos declarados en el informe:** (1) Lorentz efectivo sin ajuste fino; (2) no localidad/contextualidad cuántica en $\mathbb{R}^3$; (3) amplitudes de dispersión comparables al Modelo Estándar; (4) espectro de partículas (masas, mezclas CKM/PMNS).
- **Los dos muros más altos:** **MQ multipartícula + Bell** y **Lorentz (F6 y F1)**. Si cualquiera cae del lado adverso, el modelo se reduce a analogía pedagógica.
- **Recomendación al comité:** pedir predicciones numéricas diferenciales; simulaciones de red a escala intermedia; contrastar F1–F6; **no confundir elegancia ontológica con evidencia empírica**.

## Dónde encaja en el camino

Es el cierre del recorrido 07–12: la unificación ([07](07-unificacion-fuerzas.html)), la gravedad ([08](08-gravedad-subpresion.html)), la dilatación ([09](09-dilatacion-mecanica.html)), las correlaciones cuánticas ([10](10-correlaciones-cuanticas.html)) y las pruebas que podrían refutarlo ([11](11-falsabilidad-F1-F6.html)). Resume lo que falta por hacer y debe acompañar cualquier presentación seria ante comité.

## Desarrollo

### 1. Contraste con el consenso (informe §15)

| Aspecto | TUEP / Espura | Consenso actual |
|---------|---------------|-----------------|
| Espacio | Sustancia / red rígida de disfenoides tetragonales | Geometría dinámica + vacío de la teoría cuántica de campos |
| Tiempo | No dimensional; contador $\tau$ del Presente Global | Parte de $x^\mu$ (espacio-tiempo) |
| Partículas | Solitones y modos de $\sigma_{ij}$ | Excitaciones de campos cuánticos distintos |
| Gravedad | Subpresión + espín 2 sobre la red | Curvatura $g_{\mu\nu}$ |
| Validación | **Hipótesis formalizada** | **Contrastada a alta precisión** (SM + RG) |

Es la última fila la que manda: las demás describen *diferencias de lenguaje ontológico*, no de resultado empírico.

### 2. Riesgos internos declarados (informe §15)

1. **Lorentz efectivo sin ajuste fino.** La red define un marco; hay que explicar por qué ninguna señal física lo delata.
2. **No localidad / contextualidad cuántica en $\mathbb{R}^3$.**
3. **Amplitudes de dispersión** con la precisión de los cálculos del Modelo Estándar.
4. **Espectro exacto de partículas** (masas, mezclas CKM/PMNS) desde $\alpha,\beta,l_P$.

### 3. Problemas abiertos, con sinceridad

**3.1 Mecánica cuántica multipartícula (el muro más alto).**
Un estado de $N$ partículas es una función en un espacio de configuración de $3N$ dimensiones. TUEP representa $\Psi$ como amplitud mecánica «real» en $\mathbb{R}^3$ (§8.3) y la completa con antisimetrización (§8.4). Eso basta para **un electrón en un potencial** (átomo de un electrón, forma de orbitales); **no** está demostrado para estados entrelazados ni para átomos multielectrónicos con correlación. Las salidas conocidas son dos: estados por celda con estructura genuinamente cuántica (entonces la red no es un autómata clásico) o variables ocultas no locales/superdeterministas. Ninguna está desarrollada. Véase [10 · Correlaciones cuánticas](10-correlaciones-cuanticas.html).

**3.2 Bell y contextualidad.**
El informe lo reconoce: las tres lecturas del §13 (onda única, superdeterminismo, presente simultáneo) **no resuelven Bell por sí solas**. Faltan un modelo explícito con estadística CHSH, la regla de Born y el problema de la medida. Sin esto, la red local y determinista es incompatible con los experimentos.

**3.3 Lorentz efectivo (F1, F2, F6).**
La red de disfenoides tetragonales no es isótropa por sí misma, ni invariante de Lorentz. Homogeneidad del panal ≠ isotropía continua: los tetraedros «arriba/abajo» no cancelan los ejes del cristal. Se necesita que la **invariancia emerja**. Justificaciones parciales ya formalizadas: (i) lema de paridad bajo centrosimetría → sin LIV lineal; (ii) límite 1D Eq. 6 → sine-Gordon covariante; (iii) contrato P6/P6b/P6c ($\varepsilon_L\lesssim A_L(\ell_P/\lambda)^{2}$, SME, $\chi=0$). Faltan: $A_L$ desde geometría 3D del disfenoides; contracción de longitudes; transformación de campos; composición de velocidades. La $c$ de ida no basta como test (sincronización). Programa unificado con la unificación por $\sigma$: [Lorentz efectivo + $\sigma$](lorentz-efectivo-sigma.html).

**3.4 Amplitudes y renormalización.**
No hay cálculo de secciones eficaces, de $g-2$ del electrón, de anomalías ni de corrimiento de constantes con la energía. El Modelo Estándar predice con precisión de partes por mil millones en algunos observables (momento magnético del electrón); TUEP no puede hoy comparar ni un solo observable de ese tipo.

**3.5 Espectro de partículas y simetrías internas.**
Masas, tres generaciones, mezclas CKM/PMNS, carga eléctrica cuantizada, quiralidad del sector débil (violación de paridad), color de la QCD: **no derivados** de $\alpha,\beta,l_P$. El solitón tipo Skyrme (§8.1) es un modelo efectivo de nucleones, no la teoría de quarks y gluones.

**3.6 Gravedad más allá del campo débil.**
Lo expuesto en el [apartado 08](08-gravedad-subpresion.html): posible factor 2 pendiente entre Eq. 16 y Eq. 17 (impacta en la deflexión de la luz y en PPN $\gamma$); falta segundo orden (precesión del perihelio), arrastre de marcos, ecuaciones de campo para $h_{+,\times}$, dinámica de horizontes y termodinámica de agujeros negros. La Eq. 15 es una identidad algebraica con $m_P$, no una derivación de $G$.

**3.7 El tensor $\sigma_{ij}$ y el sector vectorial.**
$\sigma_{ij}$ es simétrico; el informe sitúa el espín 1 en una parte «antisimétrica / vectorial del flujo de caras» sin ecuación de campo propia. No hay Maxwell derivado de la red ni cuantización de la carga. Véase [07 · Unificación](07-unificacion-fuerzas.html).

**3.8 Cosmología.**
El informe v3 no desarrolla expansión cosmológica, energía oscura, CMB, nucleosíntesis ni formación de estructura. Una red de **vértices rígidos y fijos** plantea de forma directa la pregunta de cómo se acomoda un universo en expansión (¿crece el número de celdas? ¿se reinterpreta la expansión como patrón de tensión?). Tampoco desarrolla materia oscura ni agujeros negros más allá de lo esquemático (aunque existan visualizaciones didácticas en las simulaciones, que **no** son resultados físicos). Es un frente sin trabajar.

**3.9 Naturaleza de $\tau$ y de la actualización global.**
El Presente Global exige una foliación privilegiada y una regla de actualización simultánea; hay que formalizar la regla de evolución completa $\mathcal{C}(\tau)\to\mathcal{C}(\tau+1)$ y mostrar que respeta la conservación declarada y no permite señal superlumínica.

**3.10 Cálculo ejecutado vs descrito.**
Varias ecuaciones del informe están etiquetadas como *esquemáticas* (p. ej. Eq. 4, Eq. 8) o son relaciones impuestas (p. ej. $2P_0/\rho_0=c^2$). El «sistema cerrado» del §16 es coherencia **axiomática y cualitativa**, no cierre de un cálculo cuantitativo contrastado.

**3.11 Simulaciones.**
Las simulaciones del proyecto (átomo, ondas, gravedad, etc.) son **didácticas**: visualizan las ideas sobre la misma malla rígida, pero no son un motor físico completo ni evidencia.

### 4. Matriz resumen de limitaciones

| Frente | Gravedad del problema | Estado |
|--------|----------------------|--------|
| MQ multipartícula | **Crítica** | Sin solución |
| Bell / medida / Born | **Crítica** | Lecturas especulativas |
| Lorentz efectivo (F1, F6) | **Crítica** | Lemas parciales + P6; emergencia 3D por demostrar |
| Amplitudes / renormalización | Alta | Sin cálculo |
| Espectro y simetrías internas | Alta | Sin derivación |
| Gravedad no lineal / PPN | Alta | Campo débil esquemático |
| Sector vectorial (Maxwell) | Media-alta | Sin ecuación de campo |
| Cosmología | Media-alta | Sin desarrollar |
| F2/F3/F5 sin predicción cuantitativa | Media | Pendiente |

### 5. Conclusiones del informe (§16) y su lectura prudente

| Conclusión del informe | Lectura prudente |
|------------------------|------------------|
| Coherencia interna bajo los Axiomas I–VI | Cierto como sistema axiomático; limitado a lo desarrollado |
| Tetraedro regular no puede ser ladrillo único; el disfenoides tetragonal sí | Resultado geométrico clásico (apartado 01) |
| Cuatro fuerzas como sectores de $\sigma_{ij}$ | Reorganización conceptual; sin constantes ni amplitudes |
| Estatus: hipótesis formalizada, laboratorio conceptual | Sin cambios; es la declaración que debe acompañar cualquier uso |
| Recomendaciones (a)–(d) | Ver siguiente sección |

### 6. Recomendaciones al comité

1. **Solicitar predicciones cuantitativas diferenciales** respecto a SM+RG.
2. **Encargar simulaciones de red a escala intermedia** (más allá de lo didáctico) para comprobar emergencia de isotropía y relación de dispersión 3D.
3. **Contrastar F1–F6** con cotas TUEP-específicas (ver [apartado 11](11-falsabilidad-F1-F6.html)).
4. **No confundir elegancia ontológica con evidencia empírica.**

### 7. Guía de comunicación

| Se puede decir | No se puede decir |
|----------------|-------------------|
| «Hipótesis formalizada, abierta a crítica» | «Teoría validada» / «demostrada experimentalmente» |
| «Propone reinterpretar X; no resuelve aún Y» | «Resuelve Bell / unifica las fuerzas» |
| «Reproduce a nivel de esquema el límite de campo débil» | «Reproduce la RG» |
| «SpaXium es una fuente de intuición citada» | «Espura es SpaXium» / «SpaXium avala el formalismo» |
| «F1–F6 son criterios de falsación» | «TUEP ha superado F1–F6» |

## Fórmulas

**Ecuación maestra (síntesis, no validación):**

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\Big(\frac{l_P}{\Delta\tau}\Big)^{2}
$$

![E = 𝒯 · (ℓ_P/Δτ)² sobre la red](../../../web/img/illustrations/eq-master-network.svg)

*Energía = tensión del Espacio × (ℓ_P/Δτ)².*

**Cota de dispersión de red (relevante para riesgos de Lorentz, Eq. 7):**

$$
v_g\approx c\Big[1-\frac{(k\,l_P)^{2}}{8}\Big],\qquad k\,l_P=\frac{E}{E_P}
$$

![Velocidad de grupo (datos)](../../web/img/illustrations/eq-vg.svg)

*Curva calculada: v_g/c = cos(k ℓ_P/2).*

**Desigualdad CHSH (muro de Bell):**

$$
|S|\le2\ \text{(local-realista)},\qquad |S|_{\mathrm{MQ}}^{\max}=2\sqrt2
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

**Dimensionalidad del estado multipartícula (muro multipartícula):**

$$
\Psi(\mathbf{r}_1,\ldots,\mathbf{r}_N)\ \in\ \mathbb{R}^{3N}\ \ne\ \text{campo único en }\mathbb{R}^3
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*El espacio de configuración 3N no coincide con la malla física.*

**Límite de la métrica de campo débil (punto abierto de consistencia):**

$$
n\approx1-\frac{\Phi}{c^2}\ \ (\text{Eq. 16})\quad\text{vs}\quad n\approx1-\frac{2\Phi}{c^2}\ \ (\text{requerido por la métrica Eq. 17})
$$

![Métrica débil (datos)](../../web/img/illustrations/eq-weak-metric.svg)

*Factores (1±2Φ/c²) con Φ=−G𝒯/r.*

Glosario: **Estatus** = hipótesis formalizada; **éxito interno** = cierre axiomático; **éxito externo** = pendiente F1–F6.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| **Modelo Estándar + Relatividad General (SM+RG)** | Consenso contrastado con alta precisión. TUEP no lo contradice a propósito, pero tampoco lo reproduce más allá de esquemas cualitativos; no hay predicción propia validada. |
| **Mecánica cuántica estándar** | Marco de referencia de la física atómica/molecular. TUEP reinterpreta ondas atómicas; el caso multipartícula está sin resolver. |
| **Programas de unificación (LQG, CDT, cuerdas, gravedad emergente, Shape Dynamics)** | Madurez relativa: son programas con décadas de desarrollo y literatura revisada por pares, también sin confirmación experimental de gravedad cuántica. TUEP está en una fase mucho más temprana y no revisada por pares. |
| **Teoría de Lorentz–Poincaré** | Antecedente histórico de marco privilegiado empíricamente equivalente a SR. Las objeciones de parsimonia que enfrenta se aplican a TUEP. |
| **Éter clásico y Michelson–Morley** | Un medio con efectos observables en $c$ está descartado; TUEP sobrevive solo si su red es inobservable en cinemática (F1). |
| **Obra SpaXium (Mágnum Astron / H. Vélez)** | Referencia conceptual **no revisada por pares**; no aporta aval empírico. |


## Falsabilidad y riesgos

**Criterios de caída:**

- El **criterio de rechazo del §14** (ver [apartado 11](11-falsabilidad-F1-F6.html)): imposibilidad de ocultar el marco de red sin reproducir exactamente RG+QFT ⇒ analogía pedagógica.
- **Abandono metodológico** si se niegan las limitaciones de este apartado o se comunica el modelo como validado.
- Predicciones TUEP que contradigan observaciones aceptadas sin parámetro libre que las repare.

**Trabajo abierto prioritario:**

1. Mantener este apartado **visible** en charlas, web e informes.
2. Priorizar los muros **F6 / Lorentz** y **Bell / multipartícula**.
3. Cotas numéricas diferenciales F1–F6.
4. Formular modelo mínimo (par entrelazado en red; dos electrones en un átomo de helio) como prueba de concepto.
5. Revisar los puntos de consistencia señalados (Eq. 16 vs 17; sector vectorial de $\sigma_{ij}$; Eq. 7 y F2).
6. Cosmología y expansión con red rígida.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §15 (contraste y riesgos), §16 (conclusiones y recomendaciones), §14 (criterio de rechazo), §2.2 (antecedentes), Apéndice D.
- Memoria de defensa: [`studies/defense/apartados/12-limitaciones-contraste/memoria.md`](../../studies/defense/apartados/12-limitaciones-contraste/memoria.md).
- Bell, J. S. (1964). *On the Einstein–Podolsky–Rosen paradox.*
- 't Hooft, G. — *Cellular automaton interpretation of quantum mechanics* (varios).
- Rovelli, C. (2004). *Quantum Gravity.* Cambridge University Press.
- Ambjørn, J., Jurkiewicz, J. & Loll, R. — Causal Dynamical Triangulations.
- Mágnum Astron / Vélez, H. — *SpaXium: Teoría Global del Universo* (obra de referencia conceptual no peer-reviewed).
- Entradas relacionadas: [Comparación Espura ↔ Modelo Estándar](comparacion-espura-modelo-estandar.html), [07](07-unificacion-fuerzas.html), [08](08-gravedad-subpresion.html), [09](09-dilatacion-mecanica.html), [10](10-correlaciones-cuanticas.html), [11](11-falsabilidad-F1-F6.html).
