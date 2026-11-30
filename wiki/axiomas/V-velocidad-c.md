---
id: ax-V
title: "Axioma V · Origen de c"
status: complete
group: axiomas
report: "§3, §6–7"
demo: wave
---

# Axioma V · Origen de c

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica. Recuperar la invariancia de \(c\) y la isotropía observada sobre una red fija es un reto abierto (F1, F2, F6).

## La idea simple

Si en cada ciclo la información solo puede saltar de una celda a su vecina, entonces hay un **límite de velocidad inevitable**: una celda por ciclo, ni una más. Es lo que pasa en una cadena de personas que se pasan un mensaje de boca en boca: la rapidez máxima la fijan el tamaño del paso y el ritmo con que se pasa el mensaje.

TUEP propone que ese límite es lo que llamamos **velocidad de la luz**, \(c\). En vez de ser un número puesto a mano, sería una consecuencia de cómo está construido el Espacio: tamaño de celda dividido por duración del ciclo.

La luz sería entonces un paquete de ondas de tensión que viaja celda a celda. Las ondas largas (luz visible, radio) se mueven con suavidad y sin sorpresas. Solo a escalas ínfimas, cercanas al tamaño de la celda, el «grano» de la malla se notaría.

Y hay un reto honesto: las medidas dicen que la luz va igual de rápido en todas las direcciones, mientras que una malla fija podría favorecer algunas. Resolver o cuantificar esto es una de las pruebas más duras de la teoría.

## En una mirada

- La información avanza **como mucho una celda por ciclo**: de ahí sale el límite de velocidad.
- Ese límite es \(c\), y viene de la **estructura**, no de una constante añadida a mano.
- Las ondas largas se propagan limpias; a escala de celda aparecen efectos de «grano».
- Un fotón es un **paquete de ondas** de tensión que viaja.
- Una malla fija debe ser compatible con que \(c\) sea igual en todas direcciones: es un riesgo abierto.

## Dónde encaja en el camino

Ya conoces el Espacio único (I), la malla de celdas (II), el contador común (III) y la regla local de actualización (IV). Este axioma extrae la consecuencia directa: **hay una velocidad máxima**. Lo siguiente (Axioma VI) pregunta qué clases de patrones de tensión pueden viajar o quedarse quietos y cómo dan luz, materia y gravedad. Hilo general: **Espacio → celdas → solo tensión → luz, materia y gravedad**.

## Enunciado

Ninguna perturbación de tensión puede saltar más de una celda adyacente por ciclo \(\Delta\tau\). La velocidad máxima de transmisión de información e impulso en la red es el cociente entre tamaño de celda y duración del ciclo.

**Formulación** (informe v3, §3).

$$
c\equiv\frac{l_P}{\Delta\tau}.
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

## Desarrollo

### Primero en palabras claras

En una frase: **\(c\) = tamaño de una celda ÷ duración de un ciclo.**

- Si una perturbación solo puede avanzar una celda por ciclo, ninguna señal puede ir más rápido.
- Dentro de un mismo ciclo no hay «acción a distancia»: todo es entre vecinas.
- Cuando la tensión se acumula mucho en un sitio, la rapidez efectiva local baja; esa es la lectura que TUEP propone para la gravedad y para un horizonte.

Las ecuaciones de dispersión y el fotón como paquete vienen después; son para quien quiera el detalle.

### El argumento, paso a paso

En la física convencional, \(c\) es un postulado (relatividad especial) o una propiedad del espacio-tiempo. En TUEP es una **consecuencia de la estructura**: si la información solo pasa de una celda a una vecina por cada ciclo, hay una velocidad máxima inevitable: una celda por ciclo.

Es el mismo principio que limita la velocidad en cualquier red: en un autómata, la «velocidad de la luz» del autómata es una celda por paso. Aquí el autómata es el Espacio mismo, con \(l_P\) como longitud de celda y \(\Delta\tau\) como duración del ciclo.

### Cota causal

Por ciclo, la influencia de una celda alcanza como máximo a sus vecinas por cara. Por eso la actualización de la red (Axioma IV) es **local**: no hay acción a distancia dentro de un mismo ciclo. La causalidad de TUEP es una propiedad de la red, no una postulación geométrica de conos de luz.

Con \(l_P\simeq1{,}616\times10^{-35}\,\mathrm{m}\) y el valor medido de \(c\) resulta \(\Delta\tau=l_P/c\approx5{,}39\times10^{-44}\,\mathrm{s}\) (valor de referencia derivado, no medible directamente).

### Ondas largas y dispersión de red

Sobre una cadena de caras en régimen lineal, la ecuación de onda discreta (informe Eq. 6) da la relación de dispersión (Eq. 7)

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|.
$$

![Dispersión de la red (datos)](../../web/img/illustrations/eq-dispersion.svg)

*Curva calculada ω(k) frente a ck.*

De ella se obtienen directamente:

- **Velocidad de fase** y **de grupo** (derivación inmediata de la Eq. 7):
$$
v_g=\frac{d\omega}{dk}=c\cos\!\left(\frac{k\,l_P}{2}\right).
$$

![Velocidad de grupo (datos)](../../web/img/illustrations/eq-vg.svg)

*Curva calculada: v_g/c = cos(k ℓ_P/2).*
- **Ondas largas** (\(k\,l_P\ll1\)): \(\omega\approx ck\), sin dispersión apreciable (óptica y radio). La primera corrección es
$$
\omega\simeq ck\Bigl[1-\frac{(k\,l_P)^{2}}{24}\Bigr].
$$

![Límite de onda larga ω ≃ ck](../../web/img/illustrations/eq-dispersion-long.svg)

*Régimen kℓ_P≪1 de la misma curva ω(k).*
- **Corte de Bragg** (\(\lambda\to2l_P\), \(k\,l_P\to\pi\)): \(\omega_{\max}=2c/l_P\) y \(v_g\to0\).

La malla permanece rígida: la onda es la **cascada de activación** (+)↔(−) de caras y aristas, no un desplazamiento de vértices.

### El fotón como paquete de ciclos

Un paquete de \(N\) ciclos espaciales con longitud de onda \(\lambda=Nl_P\) (\(N\gg1\)) tiene frecuencia \(\nu=c/\lambda=1/(N\Delta\tau)\) y transporta energía (Eq. 9)

$$
E_\gamma=h\nu=\mathcal{T}_\gamma\,c^{2},
$$

![Paquete de N ciclos (datos)](../../web/img/illustrations/eq-photon-N.svg)

*Ejemplo N=8: λ=8ℓ_P, ν=1/(8Δτ).*

con \(\mathcal{T}_\gamma\) la tensión total del paquete. El fotón es un **solitón de radiación** (paquete localizado de tensión viajera), no una partícula puntual independiente. Su polarización corresponde al modo dipolar (espín 1) del tensor \(\sigma_{ij}\) (Axioma VI).

### De \(c\) a la ecuación maestra

Como \(c=l_P/\Delta\tau\), la equivalencia masa–energía se lee en términos de red:

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\left(\frac{l_P}{\Delta\tau}\right)^{2}.
$$

![E = 𝒯 · (ℓ_P/Δτ)² sobre la red](../../../web/img/illustrations/eq-master-network.svg)

*Energía = tensión del Espacio × (ℓ_P/Δτ)².*

### Velocidad local y gravedad

En presencia de un solitón, la presión basal baja y la velocidad efectiva de propagación cambia (informe §11.3):

$$
c_{\mathrm{local}}=\frac{c}{n(P)},\qquad n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}(\mathbf{x})}}.
$$

![Índice n(P) (datos)](../../web/img/illustrations/eq-index-n.svg)

*n=√(P₀/P_esp) calculado sobre el perfil de subpresión.*

Si \(P_{\mathrm{esp}}\to0\), entonces \(c_{\mathrm{local}}\to0\): ningún tren escapa (lectura de horizonte). La velocidad **máxima** \(c\) es la del sustrato no perturbado.

### Encaje en el sistema

| Se apoya en | Sirve para |
|-------------|------------|
| Axiomas II y IV | Ondas hertzianas (§7), ecuación maestra (§9), dilatación mecánica (§12), gravedad por subpresión (§11) |
| Isotropía de la red | Contraste F1 y F6 |

## Fórmulas

$$
c\equiv\frac{l_P}{\Delta\tau}.
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

Dispersión y velocidad de grupo:

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|,\qquad v_g=c\cos\!\left(\frac{k\,l_P}{2}\right).
$$

![Dispersión y v_g de la red (datos)](../../web/img/illustrations/eq-dispersion.svg)

*Curvas calculadas: ω(k) (oro) frente a ck; v_g cae hacia el corte de Bragg.*

Paquete fotónico:

$$
\lambda=Nl_P,\qquad \nu=\frac{c}{\lambda}=\frac{1}{N\Delta\tau},\qquad E_\gamma=h\nu=\mathcal{T}_\gamma c^{2}.
$$

![Paquete de N ciclos (datos)](../../web/img/illustrations/eq-photon-N.svg)

*Ejemplo N=8: λ=8ℓ_P, ν=1/(8Δτ).*

Modo dipolar (espín 1), esquema del informe (Eq. 8):

$$
\sigma_{ij}^{(\mathrm{EM})}(\mathbf{x},\tau)=e_i\,k_j\,\mathcal{A}\cos(\mathbf{k}\cdot\mathbf{x}-\omega\tau)+\mathrm{sim.},\qquad \mathbf{e}\perp\hat{\mathbf{k}}.
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Polarización e ⊥ k; malla fija.*

Emisión atómica (batido de orbitales como fuente): \(\nu=(E_i-E_f)/h\).


## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Relatividad especial | \(c\) es invariante entre inerciales (verificada con altísima precisión). TUEP debe recuperarla como \(c\) invariante **efectiva**; no está derivado en general. |
| Michelson–Morley y sucesores | No hallan anisotropía. Una red fija debe reproducir isotropía o cuantificar una anisotropía residual (F1). |
| Fermi-LAT / GRB | Cotas fuertes sobre dispersión simple; la red predice \(\omega\approx ck\) con correcciones \(\sim(kl_P)^2\) (F2). |
| Holometer / ruido holográfico | Modelos simples de pixelación excluidos; la red no debe producir ruido detectable (F3). |
| Medida de la unidireccionalidad de \(c\) | Sin marco de reposo detectado; amenaza crítica (F6). |
| Gravedad emergente / análoga (Unruh, Volovik, Verlinde) | Afinidad: \(c_{\mathrm{local}}=c/n\) es un índice de refracción efectivo. |

## Falsabilidad y riesgos

- **Criterios implicados:** F1 (isotropía de \(c\)), F2 (dispersión de GRB: \(\omega(k)\approx ck\) hasta energías extremas, o retraso \(\propto E/E_P\)), F6 (unidireccionalidad de \(c\)).
- **Estado del consenso:** isotropía verificada con altísima precisión; límites fuertes a dispersión simple; marco de reposo no detectado.
- **Trabajo abierto:**
  - Calcular la anisotropía residual cuantitativa de la red concreta elegida (Axioma II).
  - Separar una **predicción diferencial** de una «ocultación perfecta»: si todo se oculta, no hay física testable.
  - Fijar la dependencia exacta con \(E/E_P\) de las correcciones de dispersión.
- **Criterio de rechazo:** si no existe marco de reposo de red compatible con la relatividad observada y ninguna dinámica de disfenoides puede ocultarlo sin reproducir RG + QFT, TUEP queda como analogía pedagógica (informe §14).

## Referencias

- Informe científico Espura / TUEP v3, §3 (Axioma V), §6.4 (Eq. 7), §7 (Eq. 8–9), §9, §11.3 (Eq. 16), §14.
- Memoria técnica: `studies/defense/axiomas/V-velocidad-c/memoria.md`.
- Michelson–Morley (1887); Einstein (1905); Fermi-LAT (GRB); Holometer; ver Apéndice E del informe.
