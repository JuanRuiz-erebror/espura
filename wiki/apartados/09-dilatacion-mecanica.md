---
id: ap-09
title: "09 · Dilatación mecánica"
status: complete
group: apartados
report: "§12"
defense: apartados/09-dilatacion-mecanica
demo: null
---

# 09 · Dilatación mecánica

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Si el tiempo no es una dimensión física, ¿por qué un reloj en movimiento o en un campo gravitatorio marca menos? TUEP responde que el tiempo **no se estira**: hay un único pulso global $\tau$ para todos, y lo que cambia es **cuántas oscilaciones internas** logra completar un reloj en cada pulso. Si el patrón gasta parte de su «presupuesto» en desplazarse por la red, le queda menos para oscilar; si está en una zona de menor presión, su rigidez efectiva baja y oscila más despacio. Es una lectura mecánica de fórmulas ya conocidas, pensada como hipótesis: el esquema reproduce los números de la Relatividad Especial porque está construido para ello, y su derivación completa sigue pendiente.

## En una mirada

- **Pregunta:** si existe un Presente Global indexado por $\tau$ y el tiempo no es una dimensión física, ¿por qué los relojes en movimiento (o en un campo gravitatorio) marcan menos ciclos?
- **Respuesta TUEP:** el tiempo **no** se dilata. Lo que cambia es cuántos **ciclos internos** completa un oscilador (átomo = nudo + orbitales) por cada pulso global $\tau$:
  - si el patrón **se traslada** respecto a la red, parte de su «presupuesto de actualización» se gasta en moverse y queda menos para oscilar;
  - si está en **subpresión** (potencial gravitatorio), la rigidez efectiva baja y $\nu$ disminuye.
- **Resultado a recuperar:** $\nu(v)=\nu_0\sqrt{1-v^2/c^2}$ y $\nu_{\mathrm{local}}=\nu_0\sqrt{P_{\mathrm{esp}}/P_0}$: las fórmulas relativistas como efectos mecánicos sobre relojes reales, no como geometría del tiempo.
- **Estatus honesto:** el argumento del informe es un **esquema** (balance pitagórico). Reproduce los números de la Relatividad Especial porque está construido para ello; la microderivación completa (incluyendo contracción de longitudes y transformación de campos) está **pendiente**.
- **Coste ontológico explícito:** la red define un **marco privilegiado**; la reciprocidad relativista debe emerger como efecto no observable de esa asimetría (ver F1/F6).

## Dónde encaja en el camino

Viene después del [08 · Gravedad](08-gravedad-subpresion.md): la subpresión explica la dilatación gravitatoria, y el movimiento aporta la parte cinemática. Retoma los [Axiomas III–V](../axiomas/III-sin-tiempo.md) (sin tiempo dimensional, ciclos, $c$ como cota) y el punto abierto de la [ecuación maestra (06)](06-ecuacion-maestra.md): derivar la inercia. Prepara el [10 · Correlaciones](10-correlaciones-cuanticas.md) y las pruebas F1/F6 del [11](11-falsabilidad-F1-F6.md), porque la red define un marco privilegiado que debe quedar oculto.

## Desarrollo

### 1. Puente entre «sin tiempo dimensional» y los datos relativistas

El [Axioma III](../axiomas/III-sin-tiempo.md) elimina el tiempo como coordenada geométrica; el [Axioma IV](../axiomas/IV-ciclos.md) lo sustituye por un contador discreto $\tau\in\mathbb{N}$ de actualizaciones globales; el [Axioma V](../axiomas/V-velocidad-c.md) fija $c=l_P/\Delta\tau$ como máximo desplazamiento (una celda) por ciclo. Pero los experimentos con relojes muestran dilatación. Este apartado explica cómo conviven ambas cosas: el contador $\tau$ es único y global; lo que varía es la **tasa de eventos internos** de cada sistema por $\tau$.

### 2. Argumento mecánico para el movimiento (Proposición 2)

Esquema del informe (§12):

1. En cada ciclo $\Delta\tau$ un patrón puede, como máximo, avanzar una celda: presupuesto total $\leftrightarrow c$.
2. Si el patrón (nudo + orbitales) se mueve a velocidad $v$ respecto a la red, dedica una fracción $v/c$ de ese presupuesto a **trasladarse** de celda en celda.
3. El resto queda para su **dinámica interna** (oscilación del orbital). Si los dos «canales» se combinan en cuadratura (balance pitagórico):

$$
\text{interno}^2+\text{traslación}^2=\text{presupuesto}^2\ \Rightarrow\ \frac{\nu}{\nu_0}=\sqrt{1-\frac{v^2}{c^2}}
$$

![Presupuesto de ciclo (datos)](../../web/img/illustrations/eq-nu-v.svg)

*Misma relación: interno² + traslación² = 1.*

4. Conclusión: no hay tiempo que dilatar; el oscilador completa menos ciclos por pulso global.

> **Lectura honesta:** el paso 3 es exactamente la geometría del «reloj de luz» reescrita como presupuesto. La cuadratura se **postula**; no se deduce de la dinámica de la red. Por eso el apartado de defensa pide evitar la **circularidad** (usar la fórmula de Lorentz para justificar la fórmula de Lorentz).

### 3. Ruta mejor fundamentada (propuesta de trabajo, no resultado del informe)

El propio informe da una pista más sólida en el Apéndice C.1: el límite continuo de la Eq. 6 es la ecuación **sine-Gordon / Klein–Gordon no lineal**,

$$
\partial_t^{2}\psi=c^{2}\nabla^{2}\psi-\omega_0^{2}\sin\psi,
$$

![Onda continua con término no lineal](../../../web/img/illustrations/eq-wave-sine.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

que es **covariante bajo transformaciones de Lorentz con velocidad límite $c$**. Es conocido que los solitones de esa ecuación (kinks, *breathers*) se contraen y sus oscilaciones internas se ralentizan exactamente con el factor $\sqrt{1-v^2/c^2}$. Si el modelo de red se acerca a esa ecuación en el régimen $\lambda\gg l_P$, la dilatación sería una **consecuencia** de la simetría emergente del continuo, no un postulado aparte. Esto convierte el problema en otro: demostrar que dicha simetría emerge **sin ajuste fino** para toda la dinámica relevante (no solo la cadena 1D) y con las correcciones a escala de red dentro de los límites experimentales (ver F2).

**Congruencia con el programa Lorentz + $\sigma$.** Prop. 2 se lee entonces como *síntoma* esperado de un continuo covariante, no como magia pitagórica aislada. Encaja con el lema de paridad (sin LIV lineal bajo centrosimetría) y con el contrato P6: residuales $\lesssim A_L(\ell_P/\lambda)^{2}$. La cadena completa —geometría → dispersión 3D → continuo → relojes → F1/SME— está en [Lorentz efectivo + $\sigma$](lorentz-efectivo-sigma.html). Pendiente explícito: microderivación en la red **3D** de disfenoides (no solo 1D) más contracción de longitudes y transformación de campos.

### 4. Gravitatorio: menor presión ⇒ menor frecuencia

Bajo subpresión gravitatoria (Eq. 13) la rigidez efectiva cae y $\nu_{\mathrm{local}}=\nu_0\sqrt{P_{\mathrm{esp}}/P_0}$ (índice de la Eq. 16, [apartado 08](08-gravedad-subpresion.md)). En primer orden $\nu_{\mathrm{local}}\approx\nu_0(1+\Phi/c^2)$, el corrimiento gravitatorio usual. Con ambos efectos, el desfase neto de un reloj orbital combina el término gravitatorio (reloj más rápido arriba) y el cinemático (más lento al moverse).

### 5. Qué falta para que sea una derivación completa

| Elemento | Estado |
|----------|--------|
| Dilatación por velocidad (factor $\sqrt{1-v^2/c^2}$) | Esquema; cuadratura postulada |
| Contracción de longitudes de los patrones | **No** desarrollada en el informe |
| Transformaciones de $\mathbf{E},\mathbf{B}$ (campos del dipolo) | No desarrolladas |
| Composición de velocidades y relatividad de simultaneidad | No tratadas; la red tiene simultaneidad absoluta |
| Dilatación gravitatoria | Fórmula de primer orden; coincide con RG en campo débil |
| Mezcla de ambos efectos (órbitas, GPS) | Dependiente de la parte espacial de la métrica (ver [apartado 08](08-gravedad-subpresion.md)) |

### 6. Etiqueta de trabajo

Todo el apartado es **esquema / hipótesis de trabajo** hasta tener microderivación sobre la red de disfenoides. Hasta entonces no debe presentarse como «explicación mecánica de la relatividad» probada.

## Fórmulas

**Presupuesto de ciclo (límite de red):**

$$
c=\frac{l_P}{\Delta\tau}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

**Dilatación por movimiento (Proposición 2):**

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}
$$

![Dilatación por movimiento (datos)](../../web/img/illustrations/eq-nu-v.svg)

*Curva ν(v)/ν₀ = √(1−v²/c²) calculada.*

**Dilatación gravitatoria:**

$$
\nu_{\mathrm{local}}=\nu_0\sqrt{\frac{P_{\mathrm{esp}}}{P_0}}\approx\nu_0\Big(1+\frac{\Phi}{c^{2}}\Big),\qquad \Phi=-\frac{G\mathcal{T}}{r}
$$

![Dilatación gravitatoria (datos)](../../web/img/illustrations/eq-nu-local.svg)

*Curva ν_local/ν₀ = √(P_esp/P₀) y aproximación 1+Φ/c².*

**Ecuación efectiva del continuo (Apéndice C.1):**

$$
\partial_t^{2}\psi=c^{2}\nabla^{2}\psi-\omega_0^{2}\sin\psi
$$

![Onda continua con término no lineal](../../../web/img/illustrations/eq-wave-sine.svg)

*La geometría no se mueve; viaja el patrón de presión ψ.*

**Reloj combinado (esquema, ambos efectos independientes en primer orden):**

$$
\nu\approx\nu_0\Big(1+\frac{\Phi}{c^{2}}-\frac{v^{2}}{2c^{2}}\Big)
$$

![Reloj combinado (datos)](../../web/img/illustrations/eq-nu-combined.svg)

*Curvas a 1er orden en Φ y v²/c².*

Glosario: $\nu_0$ frecuencia de reposo respecto a la red; $v$ velocidad del patrón respecto a la red; $\Delta\tau$ duración de un ciclo global; $P_{\mathrm{esp}},P_0$ presión local y basal.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| **Relatividad Especial (SR)** | Dilatación del tiempo contrastada (vida media de muones, experimentos tipo Ives–Stilwell, relojes atómicos en aviones y satélites). TUEP debe **recuperar los mismos números**. En SR la dilatación es recíproca y no hay marco preferido; en TUEP la ralentización depende de $v$ respecto a la red, por lo que la reciprocidad debe surgir como apariencia. |
| **Relatividad General (RG)** | Corrimiento al rojo gravitatorio medido (Pound–Rebka, GPS, relojes ópticos). La fórmula de primer orden coincide; el acuerdo cuantitativo completo depende del punto abierto del [apartado 08](08-gravedad-subpresion.md). |
| **Teoría de Lorentz–Poincaré (éter con contracción)** | Es el precedente histórico más cercano: marco privilegiado + dilatación y contracción mecánicas, empíricamente equivalente a SR con simultaneidad convencional. TUEP se sitúa en esa familia; hereda su crítica (parsimonia: el marco preferido resulta inobservable) y sus ventajas (mecanismo explícito). |
| **Éter arrastrable / estacionario** | Descartado experimentalmente como medio que modifique $c$ con el movimiento terrestre (Michelson–Morley y sucesores). TUEP no postula arrastre: la red es rígida y fija. |
| **Sine-Gordon** | Las propiedades relativistas de sus solitones están demostradas matemáticamente para esa ecuación; que describan átomos o relojes reales es parte de la hipótesis. |


## Falsabilidad y riesgos

**Pruebas del plan F1–F6 relacionadas** (ver [apartado 11](11-falsabilidad-F1-F6.md)):

- **F1 (isotropía de $c$):** la dilatación mecánica solo es consistente con los experimentos si la red es inobservable como marco: cualquier anisotropía residual en $c$ o en la dilatación $\nu(v,\hat{v})$ es una predicción falsable. Nota: la red de disfenoides tetragonales no es isótropa por sí sola; la isotropía debe ser **emergente**.
- **F6 (unidireccionalidad de $c$):** es la amenaza crítica del modelo; la dilatación recíproca de SR frente a la ralentización absoluta de TUEP debe quedar sin diferencia observable.
- **Desacuerdo cuantitativo con SR/RG** (por ejemplo en muones o GPS) ⇒ el apartado cae.

**Riesgos y trabajo abierto:**

1. **Circularidad:** justificar la cuadratura sin presuponer ya Lorentz (ver ruta sine-Gordon).
2. **Simetría emergente sin ajuste fino:** la red rompe Lorentz a orden $(kl_P)^2$; hay que mostrar que no aparecen términos que violen invariancia de forma detectable (cotas de Fermi-LAT/resonadores).
3. **Campos electromagnéticos:** transformación de $\mathbf{E},\mathbf{B}$ y de las ecuaciones de Maxwell en el sector dipolar.
4. **Contracción de longitudes y simultaneidad:** sin contracción no se recupera, por ejemplo, el resultado nulo de Michelson–Morley en un interferómetro en movimiento.
5. **Reciprocidad aparente:** explicar por qué cada observador ve al otro lento si la ralentización es absoluta respecto a la red.
6. **Velocidades cuantizadas por celdas/ciclo:** discretización de $v$ y su efecto en cotas actuales.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §12 (Proposición 2), §11.3 (Eq. 16), Apéndice C.1; Axiomas III–V (§3).
- Memoria de defensa: [`studies/defense/apartados/09-dilatacion-mecanica/memoria.md`](../../studies/defense/apartados/09-dilatacion-mecanica/memoria.md).
- Einstein, A. (1905). *Zur Elektrodynamik bewegter Körper.*
- Michelson, A. A. & Morley, E. W. (1887). *On the Relative Motion of the Earth and the Luminiferous Ether.*
- Barbour, J. et al. — Shape Dynamics (soporte conceptual a simultaneidad global).
- Entradas relacionadas: [Axioma III](../axiomas/III-sin-tiempo.md), [Axioma IV](../axiomas/IV-ciclos.md), [Axioma V](../axiomas/V-velocidad-c.md), [04 · Ondas hertzianas](04-ondas-hertzianas.md), [08 · Gravedad](08-gravedad-subpresion.md).
