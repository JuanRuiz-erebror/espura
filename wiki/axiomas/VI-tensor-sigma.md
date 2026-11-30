---
id: ax-VI
title: "Axioma VI · Tensor σᵢⱼ"
status: complete
group: axiomas
report: "§3, §10"
demo: tension
---

# Axioma VI · Tensor σᵢⱼ

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica. La unificación es **operativa** (por sectores del mismo campo), no una derivación de los grupos gauge ni de las constantes de acoplamiento.

## La idea simple

Si todo es tensión sobre una malla fija, ¿por qué existen cosas tan distintas como la luz, la gravedad o las fuerzas nucleares? Por las **formas** que puede adoptar esa tensión. Piensa en una tela tensada. Puedes tirar de ella en todas direcciones a la vez (presión); hacer que una vibración la cruce (una onda que pasa); estirarla en un sentido y relajarla en el perpendicular, alternando (una ondulación de «apretar y soltar»); o atarle un nudo que no se deshace.

TUEP propone que cada forma corresponde a una de las fuerzas que conocemos: una vibración transversal sería la luz; el apretar y soltar alternado, las ondas gravitatorias; el nudo, la materia y la fuerza nuclear; la presión que se reparte alrededor de la masa, la gravedad. **Un solo «material», varias maneras de tensarlo.**

Para describir cómo está tensado un punto en cada dirección se usa una pequeña tabla de números llamada **tensor \(\sigma_{ij}\)**. No hace falta saber manejarla para seguir la idea. Y, como siempre, la malla no se mueve: «estirar» aquí significa más tensión en un eje y menos en otro.

Esta unificación es **operativa**: reinterpreta el reparto de las fuerzas, pero aún no deriva sus intensidades ni las partículas del Modelo Estándar.

## En una mirada

- Las cuatro fuerzas serían **cuatro maneras de estar tensado** un mismo campo del Espacio.
- Presión, vibración transversal, «apretar y soltar» y nudos: cada patrón corresponde a un fenómeno conocido.
- No hay fuerzas hechas de materiales distintos: cambian la forma, el alcance y la topología.
- La malla sigue **rígida**: «estirar» es reparto de tensión, no movimiento de vértices.
- Falta derivar las constantes y las partículas concretas; la idea es una reinterpretación, no una teoría de todo.

## Dónde encaja en el camino

Con el Axioma I tienes un único Espacio, con II una malla de celdas rígidas, con III–IV un contador y una regla local, y con V una velocidad máxima. Este último axioma **reúne todo** en un solo campo de tensiones y lo lee de cuatro maneras. Es el cierre del hilo: **Espacio → celdas → solo tensión → luz, materia y gravedad**. Lo que viene después es aplicar este marco a los temas del informe (átomo, gravedad, agujeros negros, entrelazamiento…) y someterlo a los criterios de falsabilidad.

## Enunciado

Todas las interacciones fundamentales son regímenes del mismo campo de esfuerzos \(\sigma_{ij}\): presión hidrostática, dipolos transversales, cizalladura cuadrupolar y enclavamiento topológico. No hay fuerzas de distinta sustancia.

**Formulación** (informe v3, §3 y Proposición 1, §10). Bajo los Axiomas I–VI no existen cuatro interacciones ontológicamente distintas: existen **cuatro sectores espectrales** del mismo campo \(\sigma_{ij}\) sobre la red de disfenoides, discriminados por alcance, polarización y topología.

## Desarrollo

### Primero en palabras claras

Una tabla de equivalencias, sin fórmulas:

| Si la tensión… | …entonces es |
|----------------|--------------|
| se reparte por igual en todas direcciones | presión |
| forma una vibración transversal que viaja | luz (electromagnetismo) |
| alterna entre apretar un eje y relajar el otro | ondas gravitatorias |
| queda atada en un nudo cerrado | materia y fuerza nuclear |
| rebaja la presión alrededor de una masa | gravedad |

La tabla detallada y las ecuaciones vienen más abajo. Estas correspondencias son una lectura propuesta por TUEP, no resultados verificados.

### El argumento, paso a paso

Si el Espacio es lo único que existe (Axioma I) y se estructura en una malla rígida (Axioma II), solo puede cambiar su **estado de tensión**. Ese estado, en cada punto, queda descrito por un tensor simétrico de esfuerzos \(\sigma_{ij}\). Todo lo que llamamos «fuerza» sería un régimen distinto de ese mismo tensor:

- **Presión (traza, espín 0):** compresión o distensión isótropa.
- **Dipolos (espín 1):** patrones transversales que viajan a \(c\): luz y electromagnetismo.
- **Cizalladura (espín 2):** \(h_+\), \(h_\times\): ondas gravitatorias.
- **Enclavamiento topológico:** nudos no lineales: materia y fuerza nuclear.

### El tensor

La presión escalar no basta: LIGO observa polarizaciones cuadrupolares. Se introduce (Eq. 12 del informe, ejemplo para propagación a lo largo de \(z\))

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix},\qquad P=\tfrac13\,\mathrm{Tr}\,\sigma .
$$

![Presión como traza de σ](../../../web/img/illustrations/eq-sigma-pressure.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

- \(P\): presión hidrostática.
- \(h_+,h_\times\): polarizaciones de espín 2, cizalladura a volumen casi constante.
- Modos dipolares (espín 1): viven en la parte antisimétrica / vectorial del flujo por caras (electromagnetismo).

**Aclaración geométrica esencial.** «Cizalladura» no es que los vértices se muevan: es un campo con alta tensión en un eje y distensión en el perpendicular, con la geometría fija del disfenoides. Es un campo sobre malla rígida, no un sólido deformable clásico. Por ello la hipótesis es compatible con la regla del proyecto \(\dot{\mathbf{x}}_v=0\).

### Tabla de unificación (informe §10.2)

| Fuerza | Régimen de \(\sigma_{ij}\) | Mecanismo en la red | Alcance |
|--------|----------------------------|---------------------|---------|
| Nuclear fuerte | Enclavamiento topológico no lineal (\(\beta\sin\Theta\) saturado) | Nudo cerrado \(B\ge1\) entre celdas adyacentes; máxima rigidez de fase | \(\sim10^{-15}\,\mathrm{m}\) |
| Electromagnetismo | Modo dipolar transversal (espín 1) | Trenes de tensión/distensión polarizada a \(c\) | Largo; \(1/r^{2}\) |
| Nuclear débil | Reconfiguración topológica / cambio de clase de nudo | Desenredo parcial inestable con emisión de paquetes (análogo a \(W/Z\)) | Subnuclear |
| Gravedad | \(\nabla P\) (subpresión) + \((h_+,h_\times)\) (espín 2) | Déficit de presión basal alrededor de \(\mathcal{T}\); ondas cuadrupolares | Universal |

### Ecuación maestra: una sola lectura energética

Una vez que todo es tensión sobre la red:

- si \(\mathcal{T}\) **se propaga** de celda en celda: radiación;
- si **queda atrapada** en un ciclo cerrado: materia;
- si **deforma la presión basal vecina**: gravedad.

Y en todos los casos

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\left(\frac{l_P}{\Delta\tau}\right)^{2}.
$$

![E = 𝒯 · (ℓ_P/Δτ)² sobre la red](../../../web/img/illustrations/eq-master-network.svg)

*Energía = tensión del Espacio × (ℓ_P/Δτ)².*

### Gravedad como sector de \(\sigma_{ij}\)

La subpresión alrededor de un solitón de tensión \(\mathcal{T}\) (informe §11):

$$
P_{\mathrm{esp}}(\mathbf{x})=P_0\left(1-\frac{2G\mathcal{T}}{r\,c^{2}}\right),\qquad \mathbf{g}=-\frac{1}{\rho_0}\nabla P_{\mathrm{esp}}(\mathbf{x}).
$$

![Gradiente → g (datos)](../../web/img/illustrations/eq-g-grad.svg)

*|g| ∝ |∇P_esp| calculado del perfil 1−r_s/r.*

Entre dos solitones se reproduce la forma newtoniana (Eq. 15): \(F_G=G\,\mathcal{T}_1\mathcal{T}_2/r^{2}\). La debilidad de la gravedad frente al electromagnetismo se explica como residuo promedio de presión tras cancelación de cargas dipolares. En campo débil el índice de refracción espacial \(n(P)=\sqrt{P_0/P_{\mathrm{esp}}}\) conduce a una métrica emergente tipo Schwarzschild isótropo (Eq. 16–17). **Estas expresiones son esquemas de TUEP**, no resultados verificados.

Las ondas gravitacionales (espín 2) se leen sin mover vértices: en un semi-ciclo caras y aristas del eje \(x\) en sobrepresión y del eje \(y\) en subpresión; al semi-ciclo siguiente se invierte (§11.5).

### Qué queda sin derivar

La unificación es **cualitativa-operativa**:

- Los grupos gauge del Modelo Estándar (\(SU(3)\times SU(2)\times U(1)\)) **no se derivan** de \(\sigma_{ij}\).
- Las **constantes de acoplamiento** y el **espectro de masas** no se obtienen aún desde \(\alpha,\beta,l_P\).
- Amplitudes de dispersión con precisión comparable al Modelo Estándar: pendientes.

### Encaje en el sistema

| Se apoya en | Sirve para |
|-------------|------------|
| Axiomas I–V | Apartados de unificación (§10), gravedad (§11), falsabilidad (§14) |
| Ecuación maestra | Lectura energética unificada |

## Fórmulas

Tensor de esfuerzos (Eq. 12):

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}.
$$

![Matriz de regímenes σᵢⱼ](../../../web/img/illustrations/eq-sigma-matrix.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

Número bariónico (solitón topológico, Eq. 10), sector «materia / nuclear»:

$$
B=-\frac{1}{24\pi^{2}}\int_{\mathbb{R}^{3}}\epsilon_{ijk}\,\mathrm{Tr}\!\big[(U^\dagger\partial_iU)(U^\dagger\partial_jU)(U^\dagger\partial_kU)\big]\,d^{3}x\in\mathbb{Z}.
$$

![Nudo topológico (número bariónico)](../../web/img/illustrations/eq-knot-B.svg)

*Entero topológico; masa = tensión confinada en el nudo.*

Modo electromagnético (esquema, Eq. 8): \(\sigma_{ij}^{(\mathrm{EM})}=e_i k_j\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\mathrm{sim.}\), con \(\mathbf{e}\perp\hat{\mathbf{k}}\).

Gravedad (Eq. 13–16):

$$
P_{\mathrm{esp}}=P_0\Bigl(1-\frac{2G\mathcal{T}}{rc^{2}}\Bigr),\qquad \mathbf{g}=-\frac{\nabla P_{\mathrm{esp}}}{\rho_0},\qquad n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}}}.
$$

![Gradiente → g (datos)](../../web/img/illustrations/eq-g-grad.svg)

*|g| ∝ |∇P_esp| calculado del perfil 1−r_s/r.*

Ecuación maestra: \(E=\mathcal{T}c^{2}\).

## Figura

![Tensor σᵢⱼ: presión, dipolos, cizalladura y nudos como regímenes de un mismo campo](../../web/img/illustrations/ax-6.svg)

*Esquema didáctico. La demo `tension` de la consola de simulaciones muestra campo de tensión sobre malla rígida; ilustra la idea, no la valida.*


## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Modelo Estándar | Consenso experimental de altísima precisión. Los grupos de gauge y constantes **no** están derivados en TUEP. |
| Relatividad General | Gravedad como curvatura de \(g_{\mu\nu}\); TUEP propone subpresión + espín 2 sobre una red rígida, con métrica efectiva solo en campo débil. |
| LIGO / Virgo | Observan polarizaciones cuadrupolares; TUEP las admite si \(\sigma_{ij}\) incluye cizalladura (F4); no es una predicción propia. |
| Gravedad emergente / análoga (Unruh, Volovik, Verlinde) | Afinidad conceptual: geometría efectiva desde un medio. |
| Skyrme / solitones | Herramienta para el sector nuclear (número bariónico \(B\)). |
| Teorías de gran unificación | Contraste: buscan unificar acoplamientos a alta energía; TUEP reinterpreta ontológicamente sin derivar los acoplamientos. |

## Falsabilidad y riesgos

- **Criterios implicados:** F4 (polarizaciones en LIGO/Virgo: dominancia \(h_+,h_\times\) de espín 2; compatible si \(\sigma_{ij}\) incluye cizalladura) y F5 (entrelazamiento gravitatorio / BMV: predicción sobre entropía de entrelazamiento mediada por \(P_{\mathrm{esp}}\); aún en construcción experimental).
- **Criterio de caída:** si se demostraran campos de sustancia distinta del Espacio, o si la fenomenología gravitatoria exigiera ingredientes que \(\sigma_{ij}\) no puede incluir, el axioma cae.
- **Trabajo abierto:**
  - Derivar constantes de acoplamiento y el espectro de partículas (masas, mezclas CKM/PMNS) desde \(\alpha,\beta,l_P\).
  - Preservar Lorentz efectivo sin ajuste fino y recuperar amplitudes del Modelo Estándar.
  - Reproducir no localidad y contextualidad cuánticas (informe §13: líneas especulativas, no resueltas).
- **Riesgo de lectura:** «unificación» aquí es una **reinterpretación operativa** con predicciones cuantitativas pendientes; no es una teoría de todo validada. El comité debería exigir predicciones diferenciales antes de cualquier aval.

## Referencias

- Informe científico Espura / TUEP v3, §3 (Axioma VI), §10 (Eq. 12; tabla de unificación; Proposición 1), §8.1 (Eq. 10), §9, §11 (Eq. 13–17), §14–16.
- Memoria técnica: `studies/defense/axiomas/VI-tensor-sigma/memoria.md`.
- LIGO / Virgo (polarizaciones); Skyrme; Unruh, Volovik, Verlinde; ver Apéndice E del informe.
