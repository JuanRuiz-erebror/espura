---
id: ap-08
title: "08 · Gravedad por subpresión"
status: complete
group: apartados
report: "§11"
defense: apartados/08-gravedad-subpresion
demo: gravity
---

# 08 · Gravedad por subpresión

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Piensa en una cama elástica con una bola pesada: la tela se hunde alrededor y las canicas cercanas ruedan hacia el hueco. En TUEP la «bola» es tensión confinada (materia) y la «tela» es el propio Espacio, que tiene una presión de fondo. La materia gasta parte de la capacidad elástica de su entorno, y deja una **zona de menor presión** (subpresión). Los cuerpos no se atraerían a distancia: el entorno, a presión normal, los **empuja** hacia el valle. Todo ocurre como tensión y distensión sobre una malla de disfenoides que no se mueve. Es una hipótesis: reproduce la forma newtoniana en el campo débil, pero todavía no equivale a la Relatividad General completa.

## En una mirada

- **Idea:** una tensión confinada $\mathcal{T}$ (materia) «gasta» capacidad elástica de la red a su alrededor y crea una **subpresión** local $P_{\mathrm{esp}}<P_0$. Los cuerpos no se atraen por acción a distancia: el entorno a presión basal $P_0$ los **empuja** hacia el valle de presión.
- **$P_0$ ≠ vacío QFT:** $P_0$ es presión basal mecánica de la red (ψ = 0), no el vacío de campos cuánticos del ME. FAQ landing q33.
- **Cuatro niveles del apartado:** (1) mecánica estática, (2) escala «cuántica» con forma newtoniana, (3) escala relativista con índice efectivo y métrica débil, (4) ondas gravitatorias de espín 2.
- **Malla rígida siempre:** el valle de presión y las ondas son patrones de tensión/distensión en caras y aristas; $\dot{x}_v=0$.
- **Qué se recupera (a nivel de esquema):** ley de Newton, corrimiento al rojo gravitatorio, métrica de campo débil, lente y horizonte como límites cualitativos.
- **Qué NO está demostrado:** equivalencia con la Relatividad General más allá del campo débil; parámetros PPN completos; dinámica de horizontes; ecuaciones de campo para $h_+,h_\times$. Además, el propio informe contiene un **punto de consistencia a revisar** entre Eq. 16 y Eq. 17 (ver Falsabilidad y riesgos).
- **Demo asociada:** `gravity` (visualización didáctica del valle de presión sobre la malla; no es motor físico completo).

## Dónde encaja en el camino

Sigue al [07 · Unificación](07-unificacion-fuerzas.md), donde la gravedad era un sector del tensor $\sigma_{ij}$ (presión $P$ más modos de espín 2); aquí se despliega ese sector. Usa la misma $\mathcal T$ de la [ecuación maestra](06-ecuacion-maestra.md). Prepara el [09 · Dilatación](09-dilatacion-mecanica.md): si la presión local baja, los relojes oscilan más despacio. Sus límites (campo fuerte, horizontes, un punto a revisar entre Eq. 16 y 17) se recogen en el [12](12-limitaciones-contraste.md).

## Desarrollo

### 1. Mecánica: valle de presión ⇒ empuje

El espacio sin perturbar tiene una **presión basal** $P_0$ (rigidez intrínseca de la red). Un solitón de tensión $\mathcal{T}$ secuestra capacidad elástica local; el resultado es un perfil de subpresión que crece hacia el centro (Eq. 13). La aceleración emergente es el gradiente hidrostático (Eq. 14):

- un cuerpo en un gradiente de presión recibe una fuerza neta hacia la zona de **menor** presión (analogía de Arquímedes);
- la masa que aparece en $\mathbf{g}$ es la misma $\mathcal{T}$ que genera la subpresión, de modo que masa inercial y gravitatoria coinciden *por construcción* (principio de equivalencia incorporado como identificación, no derivado);
- el informe lo compara con un **Le Sage elástico sin fricción disipativa**: sin flujo de partículas ultramundanas, sino presión estática de la propia red.

Relación con Newton (Apéndice C.3): linealizando Eq. 13, $P_{\mathrm{esp}}\approx P_0-2P_0G\mathcal{T}/(rc^2)$; con $2P_0/\rho_0=c^{2}$ se obtiene $\mathbf{g}=-\nabla\Phi$, $\Phi=-G\mathcal{T}/r$.

### 2. Escala «cuántica»: forma newtoniana

Entre dos solitones $\mathcal{T}_1,\mathcal{T}_2$ el apantallamiento a escala de Planck da la ley $F_G=G\,\mathcal{T}_1\mathcal{T}_2/r^2$ (Eq. 15). Es la expresión de la gravedad como **residuo** tras la cancelación de cargas dipolares, frente al electromagnetismo, que sería acoplo directo de polarización de caras (de ahí la debilidad relativa de $G$).

> **Lectura honesta de Eq. 15:** al sustituir $m_P^2=\hbar c/G$ la igualdad se cumple **algebraicamente**; es un empalme dimensional coherente, no una derivación de $G$ desde la dinámica de la red. Predecir el valor de $G$ (o la razón $m_P$/masa del protón) sigue pendiente.

### 3. Relatividad efectiva: índice y métrica débil

Se define un **índice de refracción espacial** $n(P)=\sqrt{P_0/P_{\mathrm{esp}}}$ y una velocidad local $c_{\mathrm{local}}=c/n$ (Eq. 16). El informe lo conecta con la métrica de campo débil de Schwarzschild en coordenadas isótropas (Eq. 17), donde $t$ es solo un parámetro de conteo ($\tau\Delta\tau$), no dimensión física (coherente con el [Axioma III](../axiomas/III-sin-tiempo.md)). Consecuencias cualitativas:

| Fenómeno | Lectura TUEP |
|----------|--------------|
| Dilatación gravitatoria | $\nu_{\mathrm{local}}=\nu_0\sqrt{P_{\mathrm{esp}}/P_0}$ (desarrollado en el [apartado 09](09-dilatacion-mecanica.md)) |
| Lente gravitacional | Refracción de trenes de onda hacia $P$ menor (principio de Fermat) |
| Horizonte | $P_{\mathrm{esp}}\to0\Rightarrow c_{\mathrm{local}}\to0$: ningún tren escapa |

El horizonte aparece en $r=2G\mathcal{T}/c^{2}$ (radio de Schwarzschild) al anularse la Eq. 13; sin embargo esa extrapolación sale **del régimen lineal** donde la ecuación fue construida, y por eso es una hipótesis de trabajo.

### 4. Acoplo cuántico–gravitatorio

El informe propone una ecuación tipo **Schrödinger–Newton** (Eq. 18) como acoplo efectivo. A escala atómica el término gravitatorio es despreciable; a escala estelar domina tras neutralización de cargas. La ecuación de Schrödinger–Newton es una propuesta *semiclásica* conocida en la literatura, **no** la mecánica cuántica estándar, y tiene sus propias tensiones teóricas y cotas experimentales; aquí es un acoplo efectivo de trabajo.

### 5. Ondas gravitatorias de espín 2 sin mover vértices

Un pulso $(h_+,h_\times)$ barre la red: en un semiciclo, caras y aristas del eje $x$ están en sobrepresión y las del eje $y$ en subpresión; en el siguiente se invierte. Los interferómetros miden diferencias de fase ópticas equivalentes a esa **anisotropía de tensión**; no se exige que la malla de Planck «se estire como caucho».

### 6. Hipótesis de trabajo declarada

Se postula que, con la dinámica adecuada de $\sigma_{ij}$, la teoría reproducirá la fenomenología de la RG también fuera del campo débil. **Esto no está demostrado**; hoy es un programa, no un resultado.

## Fórmulas

**Subpresión alrededor de una tensión confinada (Eq. 13):**

$$
P_{\mathrm{esp}}(\mathbf{x})=P_0\left(1-\frac{2G\mathcal{T}}{r\,c^{2}}\right)
$$

![Perfil P_esp(r) (datos)](../../web/img/illustrations/eq-Pesp-r.svg)

*P/P₀ = 1 − r_s/r con r_s = 2G𝒯/c².*

**Aceleración emergente (Eq. 14):**

$$
\mathbf{g}=-\frac{1}{\rho_0}\nabla P_{\mathrm{esp}}(\mathbf{x})
$$

![Gradiente → g (datos)](../../web/img/illustrations/eq-g-grad.svg)

*|g| ∝ |∇P_esp| calculado del perfil 1−r_s/r.*

**Forma newtoniana a escala de Planck (Eq. 15):**

$$
F_G=\frac{\hbar c}{l_P^{2}}\left(\frac{\mathcal{T}_1\mathcal{T}_2}{m_P^{2}}\right)\frac{l_P^{2}}{r^{2}}=G\frac{\mathcal{T}_1\mathcal{T}_2}{r^{2}},\qquad m_P=\sqrt{\hbar c/G}
$$

![Fuerza 1/r² (datos)](../../web/img/illustrations/eq-FG.svg)

*F_G ∝ 𝒯₁𝒯₂/r² (lectura newtoniana).*

**Índice de refracción espacial (Eq. 16):**

$$
n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}}}=\left(1-\frac{2G\mathcal{T}}{r\,c^{2}}\right)^{-1/2},\qquad c_{\mathrm{local}}=\frac{c}{n(P)}
$$

![Índice n(P) (datos)](../../web/img/illustrations/eq-index-n.svg)

*n=√(P₀/P_esp) calculado sobre el perfil de subpresión.*

**Métrica emergente de campo débil (Eq. 17):**

$$
ds^{2}=-\Big(1+\frac{2\Phi}{c^{2}}\Big)c^{2}dt^{2}+\Big(1-\frac{2\Phi}{c^{2}}\Big)d\mathbf{x}^{2},\qquad \Phi=-\frac{G\mathcal{T}}{r}
$$

![Métrica débil (datos)](../../web/img/illustrations/eq-weak-metric.svg)

*Factores (1±2Φ/c²) con Φ=−G𝒯/r.*

**Acoplo Schrödinger–Newton (Eq. 18):**

$$
i\hbar\,\partial_t\Psi=\Big[-\frac{\hbar^{2}}{2m}\nabla^{2}+V_{\mathrm{EM}}-Gm^{2}\!\int\!\frac{|\Psi(\mathbf{x}',t)|^{2}}{|\mathbf{x}-\mathbf{x}'|}d^{3}x'\Big]\Psi
$$

![Pozo de subpresión (lectura operativa)](../../web/img/illustrations/eq-Pesp-r.svg)

*V_eff ligado a P_esp; no es MQ fundamental en TUEP.*

**Tensor de esfuerzos (cizalladura de espín 2, Eq. 12):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+}&h_{\times}&0\\h_{\times}&P-h_{+}&0\\0&0&P\end{pmatrix}
$$

![Matriz de regímenes σᵢⱼ](../../../web/img/illustrations/eq-sigma-matrix.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

Glosario: $P_0$ presión basal; $P_{\mathrm{esp}}$ presión espacial local; $\rho_0$ densidad efectiva del medio (relación $2P_0/\rho_0=c^2$ en C.3); $n(P)$ índice efectivo; $\Phi$ potencial newtoniano.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| **Relatividad General** | Aceptada y contrastada (precesión de Mercurio, lente, Shapiro, púlsares binarios, GW). TUEP solo reproduce, a nivel de esquema, el límite de campo débil. No hay ecuaciones de campo tipo Einstein derivadas desde $\sigma_{ij}$, ni geometría 4D (el [Axioma III](../axiomas/III-sin-tiempo.md) la excluye como ontología). |
| **LIGO / Virgo** | Observaciones de GW compatibles con RG. TUEP se limita a decir que $h_+,h_\times$ caben en $\sigma_{ij}$ (F4); falta la ecuación de propagación y la fuente (cuadrupolo, pérdida de energía de binarias). |
| **Le Sage (siglo XVIII–XIX)** | Antecedente histórico. Las críticas clásicas (arrastre/«drag» sobre cuerpos en movimiento, calentamiento por absorción) no aplican directamente porque aquí la presión es un campo estático de la red y no un flujo de partículas; pero hay que **demostrarlo** con dinámica (¿qué pasa con un patrón de nudo en movimiento respecto a la red?). |
| **Gravedad análoga** (Unruh, Volovik) | Préstamo matemático: una métrica efectiva para ondas en un medio con índice $n(\mathbf{x})$. Es un modelo de analogía en sistemas de laboratorio, no una prueba de gravedad emergente real. |
| **Gravedad entrópica** (Verlinde) | Afinidad conceptual (gravedad emergente); programa distinto y también discutido. |
| **Gravedad cuántica de bucles / CDT** | Préstamo de operadores de área/volumen (apartado [02](02-cuantizacion-area-volumen.md)) y de discretización; no constituyen aval. |


## Falsabilidad y riesgos

**Pruebas del plan F1–F6 relacionadas** (ver [apartado 11](11-falsabilidad-F1-F6.md)):

- **F4 (polarizaciones LIGO/Virgo):** exige dominancia de $h_+,h_\times$; el informe la declara «compatible si $\sigma_{ij}$ incluye cizalladura» (compatibilidad por diseño). Riesgo: la traza $P$ admite ondas escalares; las observaciones favorecen polarizaciones tensoriales.
- **F5 (BMV / entrelazamiento gravitatorio):** requiere una predicción cuantitativa mediada por $P_{\mathrm{esp}}$, todavía no formulada. Si la gravedad es un campo clásico determinista, el argumento estándar de «un mediador clásico no puede generar entrelazamiento» exigiría que TUEP precise su propuesta.
- **F1/F6:** el valor $c_{\mathrm{local}}=c/n$ debe convivir con isotropía de $c$ y con el marco privilegiado de la red.

**Riesgos y trabajo abierto:**

1. **Posible inconsistencia factor 2 (Eq. 16 vs Eq. 17) — a verificar.** Con Eq. 13, $n\approx1+G\mathcal{T}/(rc^2)=1-\Phi/c^2$, lo que corresponde a $c_{\mathrm{local}}\approx c(1+\Phi/c^2)$. La métrica Eq. 17 exige, para rayos de luz, $n\approx1-2\Phi/c^2$. Un índice $n=1-\Phi/c^2$ equivale a PPN $\gamma=0$, que daría la mitad de la deflexión de la luz y del retardo de Shapiro de la RG y estaría excluido por las medidas (Cassini). El corrimiento al rojo del reloj, en cambio, sí coincide con RG. Esto señala que falta la parte **espacial** de la métrica (el factor $1-2\Phi/c^2$ en $d\mathbf{x}^2$); sin derivarla, la lente gravitatoria no se recupera cuantitativamente. Nota del wiki: es una lectura del equipo que conviene confirmar contra el informe antes de citarla ante el comité.
2. **Ausencia de drag / arrastre:** demostrar que un nudo en movimiento no siente resistencia de la red (compatibilidad con órbitas estables).
3. **Parámetros PPN ($\gamma,\beta$):** solo se han discutido en primer orden; faltan segundo orden (precesión del perihelio), efectos de arrastre de marcos (Lense–Thirring) y gravitomagnetismo.
4. **Horizontes dinámicos y colapso:** Eq. 13 es lineal; el horizonte como $P_{\mathrm{esp}}\to0$ es extrapolación no controlada; falta la singularidad/estructura interna y la termodinámica (entropía, radiación de Hawking).
5. **Origen de $G$ y de $\rho_0$:** $2P_0/\rho_0=c^2$ es una relación impuesta; $G$ entra como dato, no como salida.
6. **Pérdida de energía de binarias y fuentes de ondas:** requiere ecuaciones de evolución para $h_{+,\times}$ y su acoplo al cuadrupolo de la materia.
7. **Principio de equivalencia** como identificación $\mathcal{T}_{\mathrm{inercial}}=\mathcal{T}_{\mathrm{grav}}$: conviene derivarlo, no asumirlo.

**Criterios de caída:** F4 y F5; discrepancia cuantitativa con deflexión de la luz / Shapiro / precesión sin parámetro libre que la repare.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §11 (11.1–11.5), Eq. 13–18; Apéndice C.3; Apéndice D.
- Memoria de defensa: [`studies/defense/apartados/08-gravedad-subpresion/memoria.md`](../../studies/defense/apartados/08-gravedad-subpresion/memoria.md).
- Einstein, A. (1915/1916). *Die Grundlage der allgemeinen Relativitätstheorie.*
- Abbott, B. P. et al. (LIGO/Virgo). *Observation of Gravitational Waves* (2016+).
- Unruh, W. G. (1981). *Experimental black-hole evaporation?*; Volovik, G. E., *Universe in a Helium Droplet*.
- Verlinde, E. (2011). *On the Origin of Gravity and the Laws of Newton.*
- Bertotti, B., Iess, L. & Tortora, P. (2003). *A test of general relativity using radio links with the Cassini spacecraft* (Nature) — cota sobre PPN $\gamma$.
- Entradas relacionadas: [Axioma V](../axiomas/V-velocidad-c.md), [07 · Unificación](07-unificacion-fuerzas.md), [09 · Dilatación](09-dilatacion-mecanica.md), [11 · Falsabilidad](11-falsabilidad-F1-F6.md).
