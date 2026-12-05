---
id: ap-07
title: "07 · Unificación de fuerzas"
status: complete
group: apartados
report: "§10"
defense: apartados/07-unificacion-fuerzas
demo: tension
---

# 07 · Unificación de fuerzas

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.

## La idea simple

Imagina una misma sábana tensada. En ella aparecen cuatro tipos de arrugas: unas largas y suaves, otras cortas y muy duras, otras que se deshacen y se rehacen, otras que solo se notan en el entorno. Parecen cosas distintas, pero todas son la sábana.

En TUEP ocurre algo parecido con las cuatro fuerzas conocidas. No serían cuatro «sustancias» metidas en el Espacio, sino **cuatro maneras de repartirse la tensión** sobre la misma red de disfenoides. La malla no se mueve; lo que cambia es cómo se reparte la tensión (+) y la distensión (−) entre caras y aristas.

Es una hipótesis de organización conceptual. Todavía no reproduce el Modelo Estándar: ni sus constantes de acoplo, ni sus simetrías gauge, ni sus amplitudes.

## En una mirada

- Las cuatro interacciones serían **regímenes del mismo mapa de esfuerzos** sobre la red, no ingredientes aparte.
- Lo que distingue a cada fuerza es el **patrón** (escalar, dipolar, cuadrupolar, topológico), el alcance y la polarización. El medio es el mismo.
- La malla es **rígida**: todo ocurre como tensión y distensión en caras y aristas compartidas.
- «Cizalladura» aquí significa **anisotropía de tensión** en geometría fija, no vértices que se desplazan.
- Es la Proposición 1 del informe: una *reorganización conceptual* coherente con los Axiomas I–VI. **No** deriva aún el Modelo Estándar.
- Los cuatro regímenes son **locales** (defectos u ondas); el vacío homogéneo debe seguir siendo isótropo a escalas grandes ([ruta Lorentz + σ](lorentz-efectivo-sigma.html)).
- Demo asociada: `tension` (visualización didáctica; no es un motor físico completo).

## Dónde encaja en el camino

Viene justo después de la [ecuación maestra (06)](06-ecuacion-maestra.md): allí se dijo que toda la física es tensión de una sola sustancia —que puede viajar, quedar atrapada o deformar su entorno—. Aquí se pregunta **qué patrón de tensión corresponde a cada fuerza**.

Prepara el [08 · Gravedad](08-gravedad-subpresion.md), que desarrolla el cuarto sector (la presión alrededor de la tensión confinada). Deja abiertas dos tareas que se retoman en el [11](11-falsabilidad-F1-F6.md) (F4, F5) y en el [12](12-limitaciones-contraste.md) (constantes de acoplo, espín 1, quiralidad).

## Desarrollo

### 1. De qué parte el apartado

El [Axioma VI](../axiomas/VI-tensor-sigma.md) afirma que todas las interacciones fundamentales son regímenes de un único campo de esfuerzos. Este apartado lo desarrolla de forma operativa: dónde vive cada fuerza dentro de ese mapa y qué mecanismo de red se le asocia.

Con presión escalar sola (espín 0) no se podría describir lo que sí se observa: las ondas gravitatorias medidas por LIGO/Virgo tienen carácter **cuadrupolar** (espín 2). Por eso el informe introduce un tensor simétrico de 3×3 con parte hidrostática y parte de cizalladura.

### 2. El mapa de esfuerzos y sus sectores

El informe (§10.1) descompone el campo, para una dirección de propagación fija, en tres piezas:

- una **presión hidrostática** — compresión o distensión isótropa (espín 0);
- dos **polarizaciones de cizalladura** a volumen casi constante (espín 2), las mismas que detectan los interferómetros;
- **modos dipolares** (espín 1), situados en la «parte antisimétrica / vectorial del flujo de caras» y asociados al electromagnetismo.

> **Nota de rigor.** Un tensor *simétrico* no contiene parte antisimétrica. El sector de espín 1 requiere por tanto una variable adicional (flujo por caras / campo vectorial sobre la red) que el informe menciona pero no formaliza aún con una ecuación propia. Es una laguna de formalización, no un resultado.

### 3. Las cuatro fuerzas como regímenes

| Fuerza | Régimen | Mecanismo en la red | Alcance |
|--------|---------|---------------------|---------|
| Nuclear fuerte | Enclavamiento topológico no lineal | Nudo cerrado con número bariónico entero entre celdas adyacentes; máxima rigidez de fase | ∼10⁻¹⁵ m |
| Electromagnetismo | Modo dipolar transversal (espín 1) | Trenes de tensión/distensión polarizada propagándose a \(c\) | Largo; ∝ 1/r² |
| Nuclear débil | Reconfiguración topológica / cambio de clase de nudo | Desenredo parcial inestable con emisión de paquetes (análogo cualitativo a \(W/Z\)) | Subnuclear |
| Gravedad | Gradiente de presión (subpresión) + modos de espín 2 | Déficit de presión basal alrededor de la tensión confinada; ondas cuadrupolares | Universal |

**Lectura en una frase cada una:**

- *Fuerte*: la tensión queda atrapada en un nudo muy rígido; es el sector «más material».
- *Electromagnética*: la tensión viaja como onda transversal; es el sector «de la luz».
- *Débil*: un nudo cambia de tipo y suelta paquetes; es el sector «de la transformación».
- *Gravitatoria*: la tensión confinada resta capacidad elástica a su entorno; es el sector «de la presión alrededor».

### 4. Proposición 1 (unificación operativa)

> Bajo los Axiomas I–VI no existen cuatro interacciones ontológicamente distintas: existen cuatro **sectores** del mismo campo de esfuerzos sobre la red de disfenoides, discriminados por alcance, polarización y topología.

«Sector» aquí es un lenguaje de organización. La proposición es **consistente con los axiomas por construcción**; que describa la naturaleza depende de cálculos que todavía no están hechos.

### 5. Vacío isótropo frente a regímenes locales

Unificar las fuerzas en un solo mapa **no** exige un vacío anisótropo. La separación correcta es:

| Sector | Qué es | Relación con isotropía |
|--------|--------|------------------------|
| Vacío / presión basal | Red equilibrada, sin dipolo medio | Debe ser isótropo a baja energía (F1) |
| Fuerte / débil | Nudos y reconfiguraciones | Defectos **locales** |
| EM | Trenes dipolares | Excitaciones que se propagan |
| Gravedad | Gradiente de presión + cizalladura | Perturbaciones; no propiedad del vacío basal |

Un tensor simétrico sobre una red centrosimétrica admite traza (presión), cizalladura y —con flujo de caras— un sector vectorial. Eso es una descomposición de representaciones, **no** todavía el grupo gauge del Modelo Estándar. Detalle del programa: [Lorentz efectivo + σ](lorentz-efectivo-sigma.html).

### 6. Por qué importa la rigidez de la malla

Los cuatro tipos de modo se distinguen **sin mover un solo vértice**:

| Modo | Patrón de tensión en caras y aristas |
|------|--------------------------------------|
| Hidrostático | Todas las caras del entorno en sobrepresión o subpresión a la vez |
| Dipolar | Tensión (+) y distensión (−) alternadas a lo largo de la cadena, polarizadas ⟂ a la propagación |
| Cuadrupolar | Un eje en (+) y el perpendicular en (−), invirtiéndose cada semiciclo |
| Topológico | Ciclo cerrado de tensión que no puede deshacerse localmente (nudo) |

Esto respeta la regla del proyecto: disfenoides acoplados cara–cara y arista–arista; dinámica únicamente por tensión y distensión.

## Fórmulas

**Tensor de esfuerzos espaciales (Eq. 12 del informe):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![Matriz de regímenes σᵢⱼ](../../../web/img/illustrations/eq-sigma-matrix.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

**Presión hidrostática:**

$$
P=\tfrac13\,\mathrm{Tr}\,\sigma
$$

![Presión como traza de σ](../../../web/img/illustrations/eq-sigma-pressure.svg)

*Sector isótropo del mismo tensor.*

**Modo electromagnético esquemático (Eq. 8):**

$$
\sigma^{(\mathrm{EM})}_{ij}(\mathbf{x},\tau)=e_i\,k_j\,\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\text{sim.},\qquad \mathbf{e}\perp\hat{\mathbf{k}}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Polarización e perpendicular a la propagación k; malla fija.*

**Actualización de fase por celda (Eq. 5), de la que salen el sector topológico (fuerte/débil):**

$$
U_i(\tau+1)=U_i(\tau)\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big)
$$

![Actualización local de la fase interna](../../web/img/illustrations/eq-cycle-U.svg)

*Los flujos de las caras vecinas giran U_i en cada ciclo.*

**Número bariónico como invariante topológico (Eq. 10):**

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb{R}^3}\epsilon_{ijk}\,\mathrm{Tr}\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]d^3x\in\mathbb{Z}
$$

![Nudo topológico (número bariónico)](../../web/img/illustrations/eq-knot-B.svg)

*Entero topológico; masa = tensión confinada en el nudo.*

**Ecuación maestra (síntesis energética):**

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\Big(\frac{l_P}{\Delta\tau}\Big)^{2}
$$

![E = 𝒯 · (ℓ_P/Δτ)² sobre la red](../../../web/img/illustrations/eq-master-network.svg)

*Energía = tensión del Espacio × (ℓ_P/Δτ)².*

Glosario mínimo: \(\sigma_{ij}\) mapa de esfuerzos; \(P\) presión; \(h_+,h_\times\) polarizaciones LIGO; \(U_i\in SU(2)\) torsión interna de la celda \(i\); \(\mathcal{T}\) tensión topológica confinada.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| **Modelo Estándar** (gauge \(SU(3)\times SU(2)\times U(1)\)) | Es la descripción aceptada y contrastada con altísima precisión de las tres fuerzas no gravitatorias. TUEP **no deriva** ese grupo gauge, ni los tres colores, ni las constantes de acoplo, ni su «corrimiento» con la energía. Hoy es una *reclasificación cualitativa*, no una teoría competidora con capacidad predictiva equivalente. |
| **Unificación electrodébil** | Ya existe en el SM (Higgs, \(W^\pm,Z\)). TUEP la sustituye por «reconfiguración de nudo» sin calcular masas de \(W/Z\), mezcla de Weinberg ni la **violación de paridad** del sector débil (quiralidad). Es un déficit explícito. |
| **QCD y confinamiento** | El sector fuerte aquí se apoya en solitones tipo **Skyrme**, que son un modelo *efectivo* de nucleones a baja energía, no la teoría fundamental (cromodinámica). Libertad asintótica y estructura de quarks no están reproducidas. |
| **GUTs / supersimetría / cuerdas** | Son programas de unificación con predicciones propias (algunas ya excluidas, p. ej. decaimiento protónico en ciertos modelos mínimos). TUEP no los sustituye: comparte con ellos el estatus de programa no validado. |
| **Fotón y gravitón emergentes** | Que partículas sin masa emerjan de una red es una idea con antecedentes académicos (p. ej. redes tipo Levin–Wen para fotones; gravedad análoga). Esos trabajos son *modelos de materia condensada*, no avales de TUEP. |
| **Gravedad como curvatura** (RG) | El sector gravitatorio se desarrolla en el [apartado 08](08-gravedad-subpresion.md); aquí solo se indica su lugar dentro del mapa de esfuerzos. |

## Falsabilidad y riesgos

**Pruebas del plan F1–F6 que tocan este apartado** (detalle en el [apartado 11](11-falsabilidad-F1-F6.md)):

- **F4 (polarizaciones LIGO/Virgo):** el informe lo marca como «compatible si el mapa incluye cizalladura». Esa compatibilidad está **incorporada por diseño** (se añadieron \(h_+,h_\times\) *porque* se observan modos de espín 2); no es una predicción independiente. Además, la traza de presión admite ondas escalares (modo «de respiración»): TUEP debe explicar por qué su acoplo es despreciable, pues las observaciones multi-detector favorecen polarizaciones tensoriales puras.
- **F5 (entrelazamiento gravitatorio):** depende del sector gravitatorio y de la mediación por la presión espacial.

**Riesgos y trabajo abierto:**

1. **Constantes de acoplo:** no se derivan \(\alpha_{\mathrm{em}}\approx1/137\), \(\alpha_s\), \(G\) ni su jerarquía (la gravedad es ∼10³⁶ veces más débil que el electromagnetismo entre protones; el informe lo atribuye a «cancelaciones», sin cálculo).
2. **Espín 1 en un tensor simétrico:** falta una ecuación de campo para el sector vectorial (Maxwell sobre la red: cargas, signo, conservación, \(1/r^2\) derivado). Mapa pedagógico y lectura cotidiana: [Maxwell completo y modos TUEP](electromagnetismo-maxwell-tuep.html), [electromagnetismo cotidiano](electromagnetismo-cotidiano.html).
3. **Amplitudes:** sin amplitudes de dispersión comparables al Modelo Estándar (ver [apartado 12](12-limitaciones-contraste.md)).
4. **Quiralidad y violación de paridad** del sector débil: sin mecanismo.
5. **Cargas discretas:** cuantización y signo de la carga eléctrica sin construcción.
6. **Criterio de caída:** F4 y F5; y, de forma transversal, incapacidad de reproducir el espectro de interacciones sin ajuste fino.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`, nombre histórico conservado): §10, Eq. 12, Proposición 1; Apéndices A y D. Contexto: §3 (Axioma VI), §6 (Eq. 5), §8 (Eq. 10).
- Memoria de defensa: [`studies/defense/apartados/07-unificacion-fuerzas/memoria.md`](../../studies/defense/apartados/07-unificacion-fuerzas/memoria.md).
- Skyrme, T. H. R. (1961). *A non-linear field theory of strong interactions.*
- Abbott, B. P. et al. (LIGO/Virgo). *Observation of Gravitational Waves* (2016+).
- Unruh (1981); Volovik, *Universe in a Helium Droplet* — gravedad análoga (préstamo matemático).
- Levin, M. & Wen, X.-G. (2005). *Colloquium: Photons and electrons as emergent phenomena* (Rev. Mod. Phys.) — antecedente de campos de gauge emergentes en redes.
- Entradas relacionadas: [Axioma VI](../axiomas/VI-tensor-sigma.md), [05 · Materia](05-materia-atomos-espin.md), [06 · Ecuación maestra](06-ecuacion-maestra.md), [08 · Gravedad](08-gravedad-subpresion.md).
