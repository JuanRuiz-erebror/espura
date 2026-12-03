---
id: ap-03
title: "03 · Dinámica de tensión / distensión"
status: complete
group: apartados
report: "§6"
defense: apartados/03-dinamica-tension
demo: tension
---

# 03 · Dinámica de tensión / distensión

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Hasta ahora teníamos un tablero fijo y una escala. Falta lo que lo hace vivo: **que algo ocurra**. En Espura, el «movimiento» no es que las piezas se desplacen; es como una gran pantalla de píxeles donde cada celda cambia su nivel de tensión en cada «fotograma». En cada ciclo, todas las celdas miran a sus cuatro vecinas por cara y actualizan su estado a la vez, siguiendo una misma regla.

Una **onda**, por tanto, no es nada que viaje por un espacio vacío: es el **relevo** de un patrón de tensión (+) y distensión (−) que pasa de celda en celda, como la ola de un estadio, donde nadie corre por las gradas pero la ola da la vuelta. La red nunca se deforma ni sus vértices se mueven.

Dos cosas salen de esta regla. Primero, un **límite de velocidad natural**: como una perturbación solo puede avanzar una celda por ciclo, existe una velocidad máxima $c$. Segundo, la regla tiene un «resorte» no lineal que permite **nudos estables** de tensión: serán la semilla de la materia (apartado 05). Este apartado es un **modelo propuesto**: los parámetros no están calibrados y falta completar una derivación.

## En una mirada

- **Tiempo:** actualización discreta y simultánea $\mathcal{C}(\tau)\to\mathcal{C}(\tau+1)$ de todas las celdas, con $\tau\in\mathbb N$ (Presente Global); el tiempo no es dimensión física.
- **Qué cambia:** no los vértices ($\dot{\mathbf x}_v=0$), sino el estado de cada celda: fase $U_i$, flujos por cara $\mathcal T_{ij}$, desviación de presión $\psi_i$.
- **Onda:** cascada de activación (+) ↔ (−) de caras y aristas, no desplazamiento de la malla.
- **Acoplo:** cada celda con sus 4 vecinas por cara (apartado 01); el potencial periódico $\beta\sin\Theta_i$ admite **solitones** (base del 05).
- **Velocidad:** linealizando aparece una ecuación de onda discreta con máximo $c=\ell_P/\Delta\tau$ (Axioma V); para $\lambda\gg\ell_P$, $\omega\approx ck$.
- **Estatus:** modelo propuesto; $\alpha,\beta,\omega_0$ sin calibrar y derivación de Eq. 6 desde Eq. 5 incompleta.
- **Tensión → onda:** la malla no se deforma; la onda es el relevo de $\psi$ (o de caras ±) entre vecinos — ola del estadio. Ver §7a.
- **Simulación mecánica (v1.1):** panal acotado con $\psi=P-P_0$, $K_{\mathrm{eff}}=2P_0$ y leapfrog Eq. 6 (`elasticMesh`); CI «cúmulo → tren» con $\omega$ exacta del esquema; vistas ①②③ (hasta ~$3\cdot10^3$ celdas, render cristal); reposo = $P_0$ uniforme. Nota: `Mecanica_red_disfenoides_v1`.

## Dónde encaja en el camino

Aquí termina el «tablero» y empieza el «juego». El **01** dio la red rígida y el **02** su escala discreta; este apartado añade la **regla de evolución**, apoyándose en los Axiomas [IV](../axiomas/IV-ciclos.md) (ciclos discretos), [V](../axiomas/V-velocidad-c.md) (salto máximo, $c$) y [VI](../axiomas/VI-tensor-sigma.md) (un solo campo de esfuerzos). La demo numérica de presión/ondas está enlazada desde [Lorentz efectivo + $\sigma$](lorentz-efectivo-sigma.html).

Lo que prepara, justo lo que sigue: el **04** estudia las ondas de tipo transversal (la luz) como un modo de esta dinámica, y el **05** los nudos estables como materia. Ambos son casos de la misma regla.

Hilo del camino: 01 geometría de celdas → 02 área/volumen cuantizados → **03 dinámica de tensión** → 04 ondas de luz → 05 nudos de materia → 06 ecuación maestra $E=\mathcal T c^2$.

## Desarrollo

### 1. Qué operan los axiomas aquí

Este apartado «pone en marcha» la red del apartado 01 usando tres axiomas: el **IV** (evolución secuencial discreta, conservación global de tensión), el **V** (un salto de celda por ciclo como máximo; $c\equiv\ell_P/\Delta\tau$) y el **VI** (todas las interacciones son regímenes de un solo campo de esfuerzos $\sigma_{ij}$). Aquí solo se trabaja el sector **escalar** (presión) y de **fase**; el tensor completo se trata en el apartado 07.

### 2. Variables de estado (por celda $i$ en el presente $\tau$)

| Variable | Significado | Papel |
|---|---|---|
| $U_i(\tau)\in SU(2)$ | Orientación / torsión interna (fase) | Soporta la materia (nudos, espín ½) |
| $\Theta_i(\tau)$ | Ángulo escalar asociado ($\arg$ de un invariante de $U_i$) | Entra en el potencial no lineal |
| $\mathcal{T}_{ij}(\tau)$ | Flujo de tensión a través de la cara compartida $\langle i,j\rangle$ | Acopla celdas vecinas |
| $\psi_i(\tau)$ | Sobrepresión (+) / subpresión (−), traza de $\sigma$ | Ondas de presión; base de la gravedad |

Todas son **campos sobre la red fija**: no son posiciones de vértices.

### 3. Regla de actualización (Eq. 5)

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big)
$$

![Actualización local de la fase interna](../../web/img/illustrations/eq-cycle-U.svg)

*Los flujos de las caras vecinas giran U_i en cada ciclo.*

- El sumatorio $\sum_{j\in\partial i}$ recorre las 4 celdas vecinas por cara: es el **acoplo local**.
- $\beta\sin\Theta_i$ es un **potencial periódico no lineal** (tipo sine-Gordon): permite configuraciones localizadas estables (kinks, skyrmiones) que modelan el confinamiento de tensión.
- La actualización es **simultánea** en toda la red (Presente Global), con conservación global de la tensión elástica total, salvo términos fuente topológicos acotados.

**Nota de notación (a precisar).** Como $U_i\in SU(2)$, el exponente de Eq. 5 debe leerse como un elemento del álgebra $\mathfrak{su}(2)$ (p. ej. el escalar multiplicado por un generador adecuado); tal como está escrito, el argumento es un escalar y daría solo una fase $U(1)$. La formulación explícita en $\mathfrak{su}(2)$ es trabajo pendiente y no afecta al argumento cualitativo.

### 4. Onda discreta de presión (Eq. 6)

Linealizando en la desviación $\psi_i$ respecto a la presión basal $P_0$ se obtiene un sistema de osciladores acoplados:

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}
=\frac{c^{2}}{\ell_P^{2}}\sum_{j\in\partial i}\big(\psi_j(\tau)-\psi_i(\tau)\big)-\omega_0^{2}\sin\psi_i(\tau)
$$

![Onda continua con término no lineal](../../../web/img/illustrations/eq-wave-sine.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

El primer término del lado derecho es un **laplaciano discreto** sobre la red de celdas; el segundo, un término local no lineal (tipo sine-Gordon), con $\omega_0$ una frecuencia de «anclaje». Para el modo electromagnético y la luz libre, el análisis del apartado 04 usa $\omega_0\to0$ (sin hueco de frecuencia).

**Qué está y qué no está probado.** El informe presenta Eq. 6 como el resultado de linealizar la dinámica, pero **no muestra la derivación** que lleva de Eq. 5 (fase en $SU(2)$) a Eq. 6 (presión escalar). Aquí se trata como **ecuación del modelo**, con la derivación pendiente. Es un punto honesto a declarar ante un comité.

### 5. Dispersión y corte de Bragg (Eq. 7)

Para una cadena de caras (red efectiva 1D) en régimen lineal ($\sin\psi\approx\psi$, $\omega_0\to0$) y tiempo tratado como continuo:

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\!\left(\frac{k\ell_P}{2}\right)\right|
$$

![Dispersión de la red (datos)](../../web/img/illustrations/eq-dispersion.svg)

*Curva calculada ω(k) frente a ck.*

| Régimen | Resultado | Lectura |
|---|---|---|
| $\lambda\gg\ell_P$ ($k\ell_P\ll1$) | $\omega\approx ck$ | Límite continuo sin dispersión: óptica y radio |
| $\lambda\to2\ell_P$ | $\omega\to2c/\ell_P$, velocidad de grupo $\to0$ | **Corte de Bragg** de la red; no hay modos más cortos |

La velocidad de fase para $\lambda\gg\ell_P$ es $c$; la **velocidad máxima de propagación** de información es $c$ (Axioma V). La corrección de primer orden es $\omega\approx ck\left[1-\tfrac{(k\ell_P)^2}{24}+\dots\right]$: **cuadrática** en $k\ell_P$, lo que la hace extraordinariamente pequeña para cualquier longitud de onda experimental (p. ej. $k\ell_P\sim10^{-28}$ para luz visible).

### 6. Tres comentarios de rigor (análisis propio, abiertos a revisión)

1. **Discreto vs. continuo en $\tau$.** Eq. 7 supone $\Delta\tau\to0$ (tiempo continuo) con paso espacial $\ell_P$ fijo. Si se mantiene el tiempo **discreto** con $c\Delta\tau=\ell_P$ en una cadena 1D, el esquema de Eq. 6 es exactamente el esquema de diferencias centradas de la ecuación de ondas con número de Courant igual a 1, que resulta **exacto** ($\omega=ck$ para todo $k$, sin dispersión). Es decir, la dispersión de Eq. 7 depende de cómo se trate $\tau$; la forma física correcta (y por tanto la predicción para F2) **no está fijada** y debe decidirse.
2. **Isotropía.** En una red 3D con cuatro vecinas por celda, el límite continuo tiene la forma $\omega^2\approx\tfrac{c^2}{\ell_P^2}\sum_\delta(\mathbf k\cdot\boldsymbol\delta)^2$. La simetría cúbica global del panal garantiza que el tensor de orden 2 sea isotrópico (≈ $c$ igual en todas direcciones a orden $k^2$), pero **no a orden $k^4$**, donde aparecen anisotropías cúbicas suprimidas por $(k\ell_P)^2$. Es un riesgo relevante para F1 y F2 (ver abajo). No está demostrado para el modelo completo.
3. **Término de fuente.** La conservación global exacta en la actualización simultánea depende de la forma concreta de la regla (las reglas simplécticas conservan una energía modificada). Falta una demostración de conservación para Eq. 5–6.

### 7. Representación: la malla no se mueve

```
τ      :  ( + )   ( − )   ( + )   ( − )     ← patrón de tensión por cara
τ + 1  :  ( − )   ( + )   ( − )   ( + )     ← mismo pie fijo, patrón desplazado
          ┌───┐   ┌───┐   ┌───┐   ┌───┐
          │ ▲ │───│ ▲ │───│ ▲ │───│ ▲ │     celdas (disfenoides): vértices
          └───┘   └───┘   └───┘   └───┘     fijos; solo cambia (+)/(−)
```

La demo `tension` del sitio (basada en `web/simulations/js/fieldMesh.js`) visualiza este régimen: caras y aristas se activan y relajan, con la geometría de la red inmutable.

### 7a. De la tensión a la onda (lectura canónica)

**La geometría del disfenoides no se ondula.** Los vértices permanecen fijos ($\dot x_v=0$). Lo que viaja es solo el **estado** de cada celda.

Cadena didáctica (hipótesis TUEP):

1. Cada disfenoides lleva una desviación de presión $\psi=P-P_0$ (o un patrón en sus caras).
2. Cada celda tiene **4 vecinas por cara**; en cada latido $\tau$ actualiza $\psi$ mirando a esas vecinas (Eq. 6).
3. Un **cúmulo** con crestas (+) y valles (−) ordenados se **releva** a lo largo del grafo.
4. Ese relevo es lo que llamamos **tren de onda**. Como la ola del estadio: nadie cambia de asiento; cambia quién está de pie.

Papel de la geometría: fija **quién toca a quién** (panal BCC, 4 caras) y por tanto la forma de la dispersión / $c$ efectiva. No «escultura» una ondulación del sólido.

Demo: consola Planck · **Red elástica** (vistas cerca → amplia). FAQ landing: *¿Cómo se genera una onda a partir de tensiones?* Wiki [04 · Ondas hertzianas](04-ondas-hertzianas.md) para el modo transversal (luz).

### 7bis. Mecánica de red (v1.1) — cúmulo → tren

Además de la demo didáctica de caras, el kernel implementa Eq. 6 en el **grafo de celdas** (adyacencia cara–cara) con leapfrog y $\kappa=0{,}2\,c^{2}$ (CFL-estable en el panal BCC acotado):

$$
\psi_i^{\tau+1}=2\psi_i^{\tau}-\psi_i^{\tau-1}
+\kappa\sum_{j\sim i}(\psi_j^{\tau}-\psi_i^{\tau}).
$$

| Idea | Lectura |
|------|---------|
| Reposo | $\psi\equiv0$ $\Leftrightarrow$ $P=P_0$ uniforme; no es «presión cero» ni vacío absoluto |
| $K_{\mathrm{eff}}\equiv 2P_0$ | Módulo de volumen análogo; $2P_0/\rho_0=c^{2}$ (Apéndice C.1) |
| CI «cúmulo → tren» | Envolvente espacial × $\cos(kx-\omega\tau)$ con $\omega=2\arcsin(\sqrt{\kappa\bar\lambda}/2)$ exacta del leapfrog |
| Consola | Planck · Red elástica / Puentes · Mecánica: vistas ①②③ (2 / 6 / 16 capas); vista amplia ~3025 celdas, caras cristalinas |
| Primera semilla | Inyectada como CI didáctica; el formalismo **no** deriva aún cosmogénesis desde $\psi\equiv0$ |
| Quién activa | No hay agente externo: el Presente Global actualiza **todas** las celdas a la vez; cada celda solo «ve» vecinos |

Sello de fidelidad: **EXACTO** para $\psi$, $K_{\mathrm{eff}}$ y $\omega$ del esquema; caras = lectura isótropa de $\psi$ (no Maxwell dinámico). Nota: `Mecanica_red_disfenoides_v1`.

### 8. Lugar en el sistema

- Es la **dinámica de fondo** para la luz (apartado 04), la materia (05), la unificación de fuerzas (07) y la gravedad por subpresión (08).
- Es el lugar donde se **calibrarían** $\alpha$, $\beta$, $\omega_0$ con simulaciones a escala intermedia; hoy no lo están.
- La simulación mecánica v1.1 demuestra **numéricamente** la cascada $\psi$ en red rígida; no cierra aún el sector tensorial ni Lorentz 3D.

## Fórmulas

Actualización de fase (Eq. 5) — la tensión en las caras vecinas gira el estado local:

$$
U_i(\tau+1)=U_i(\tau)\cdot\exp\!\Big(-i\alpha\sum_{j\in\partial i}\mathcal{T}_{ij}(\tau)-i\beta\sin\Theta_i(\tau)\Big)
$$

![Malla rígida: solo cambia la tensión](../../web/img/illustrations/ax-2.svg)

*Vértices fijos; la dinámica vive en caras y aristas.*

Onda discreta de presión (Eq. 6):

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}
=\frac{c^{2}}{\ell_P^{2}}\sum_{j\in\partial i}\big(\psi_j-\psi_i\big)-\omega_0^{2}\sin\psi_i
$$

![Onda continua con término no lineal](../../../web/img/illustrations/eq-wave-sine.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

Dispersión (Eq. 7) y su expansión a baja energía:

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|\simeq ck\left[1-\frac{(k\ell_P)^{2}}{24}\right]
$$

![Dispersión de la red (datos)](../../web/img/illustrations/eq-dispersion.svg)

*Curva calculada ω(k) frente a ck.*

Velocidad máxima de la red (Axioma V):

$$
c\equiv\frac{\ell_P}{\Delta\tau}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*


## Contraste con lo aceptado

| Línea | Relación honesta |
|---|---|
| Ecuación de onda / elasticidad | Límite continuo: la misma forma que una onda con velocidad $c$; es **consistencia**, no validación. |
| Sine-Gordon / modelo de Skyrme | Analogía de **confinamiento** y de solitones topológicos; TUEP toma su estructura matemática (apartado 05). |
| Autómatas celulares / redes de osciladores | Afinidad estructural (actualización local y simultánea). |
| Teorías de campos en retículo (lattice QFT) | Parentesco de método (red + límite continuo); allí el retículo es **herramienta de cálculo**, aquí es hipótesis ontológica. |
| Relatividad especial | La invariancia de Lorentz es **simetría emergente** a baja energía en TUEP; no se ha demostrado que la red la reproduzca (ver F1, F6). |
| Dispersión observada (GRB, Fermi-LAT) | Los límites actuales sobre dispersión son estrictos; TUEP debe mostrar que Eq. 7 o su variante discreta es compatible (F2). |

## Falsabilidad y riesgos

- **F2 (dispersión de $\gamma$ en GRB, Fermi-LAT).** TUEP exige $\omega(k)\approx ck$ hasta energías extremas o, si hay corrección, que sea compatible con los límites. La corrección de Eq. 7 es cuadrática en $k\ell_P$ (muy suprimida), pero el comentario 1 de la sección 6 muestra que la forma depende del tratamiento de $\tau$.
- **F1 (isotropía de $c$).** La red tiene direcciones privilegiadas; hay que mostrar que la anisotropía a orden $k^4$ está por debajo de las cotas.
- **Conservación.** Debe demostrarse la conservación de tensión total (Axioma IV) en la regla discreta.
- **Riesgos.** Parámetros sin calibrar; derivación pendiente de Eq. 6 a partir de Eq. 5; notación en $\mathfrak{su}(2)$ por precisar; estabilidad numérica de las simulaciones a escala intermedia.
- **Trabajo abierto.** Calibrar $\alpha,\beta,\omega_0$; simulaciones a escala intermedia (siempre con malla rígida, vía `fieldMesh.js`); cuantificar la anisotropía cúbica de la red.
- **Criterio de caída.** Una dinámica que no pueda reproducir la isotropía y la ausencia de dispersión observadas a baja energía, sin ajustes ad hoc.

## Referencias

- Informe científico v3, §6 (Eq. 5–7, §6.1–6.4, Figura 2): `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`.
- Nota `Mecanica_red_disfenoides_v1` (v1.1) · kernel `elasticMesh.js` · consola `/simulations/#min` (Red elástica) y `/simulations/#bridges` · viz `/kernel/viz/` (pestaña elastic).
- Informe §6.5 · Apéndice C.1 · [Lorentz efectivo + σ](../contraste/lorentz-efectivo-sigma.md) · [Presente global](../filosofia/presente-global.md).
- Memoria de defensa: [`studies/defense/apartados/03-dinamica-tension/memoria.md`](../../studies/defense/apartados/03-dinamica-tension/memoria.md).
- Entradas relacionadas: [01 · Geometría](01-geometria-disfenoides.md); [04 · Ondas hertzianas](04-ondas-hertzianas.md); [05 · Materia, átomos y espín ½](05-materia-atomos-espin.md); [Axiomas IV–V](../axiomas/IV-ciclos.md), [V](../axiomas/V-velocidad-c.md).
- Contexto (contraste, no fuente de TUEP): modelo sine-Gordon y solitones; T. H. R. Skyrme (1961); teorías de campos en retículo (K. Wilson, 1974).
