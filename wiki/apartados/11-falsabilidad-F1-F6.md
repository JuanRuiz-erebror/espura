---
id: ap-11
title: "11 · Falsabilidad F1–F6"
status: complete
group: apartados
report: "§14"
defense: apartados/11-falsabilidad-F1-F6
demo: null
sims: "../../web/simulations/index.html#falsify"
---

# 11 · Falsabilidad F1–F6

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## La idea simple

Una idea solo merece llamarse científica si puede equivocarse de forma comprobable. Este apartado lista **seis pruebas (F1–F6)** en las que TUEP podría fallar: si la luz fuera anisótropa, si la red dejara huellas en rayos gamma o en interferómetros, si las ondas gravitatorias tuvieran polarizaciones inesperadas, si un experimento de entrelazamiento gravitatorio no encajara, o si se detectara un marco de reposo. Hoy **ninguna** confirma el modelo: unas son restricciones que debe esquivar, una es compatible por diseño y otra espera experimento. Es la forma honesta de decir cómo se caería la hipótesis.

## En una mirada

- **Núcleo metodológico del proyecto:** seis pruebas (F1–F6) en las que el modelo podría **fallar**. Sin ellas TUEP sería un relato; con ellas es, como mínimo, una hipótesis expuesta a refutación.
- **Cada prueba se lee en tres columnas:** qué exige TUEP, cuál es el estado experimental actual y qué consecuencia tendría el fallo.
- **Balance honesto hoy:** ninguna de las seis pruebas **confirma** TUEP. F1–F3 y F6 son, en el mejor caso, restricciones que el modelo debe esquivar; F4 es compatible por diseño; F5 está pendiente de experimento.
- **Prioridades:** F1 y F6 (marco de la red / isotropía) son las más peligrosas; F2 y F3 dependen de cálculos de dispersión de red todavía sin hacer.
- **Pendiente crítico:** publicar **cotas numéricas diferenciales** específicas de TUEP para cada prueba antes de pedir ningún aval (también registrado en el memory bank del proyecto).
- **Consola:** pestaña [F1–F6](../../web/simulations/index.html#falsify) con modelos interactivos + cotas de contraste + huecos declarados; ficha [constantes $h$, $G$, $\ell_P$](../contraste/constantes-h-G-ellP.md) (adoptadas / empalme / pendientes).

## Dónde encaja en el camino

Recoge los puntos de riesgo que dejaron los apartados anteriores: isotropía y marco (06, 09), tensor y polarizaciones (07), gravedad (08), entrelazamiento (10). Es el hilo «cómo falla». Prepara el [12 · Limitaciones y contraste](12-limitaciones-contraste.md), que reúne esas pruebas con los problemas abiertos y el balance final. Cualquier uso público debe leerse con ese cierre.

## Desarrollo

### 1. Tabla F1–F6 (informe v3, §14)

| # | Prueba | Qué exige TUEP | Estado actual |
|---|--------|----------------|---------------|
| **F1** | Isotropía de $c$ / Michelson–Morley moderno | Anisotropía residual nula a baja energía, o cota cuantitativa | Isotropía verificada con altísima precisión |
| **F2** | Dispersión $\gamma$ de GRB (Fermi-LAT) | $\omega(k)\approx ck$ hasta $E$ extremas, o retraso $\propto E/E_P$ | Límites fuertes sobre dispersión simple |
| **F3** | Holometer / ruido holográfico | Sin pixelación 2D/3D simple detectable | Modelos simples excluidos |
| **F4** | LIGO/Virgo: polarizaciones | Dominancia $h_+,h_\times$ (espín 2) | Compatible si $\sigma_{ij}$ incluye cizalladura |
| **F5** | BMV / entrelazamiento gravitatorio | Predicción sobre entropía de entrelazamiento mediada por $P_{\mathrm{esp}}$ | En construcción experimental |
| **F6** | Unidireccionalidad de $c$ | Posible marco de reposo de la red | No detectado; **amenaza crítica** al modelo |

### 2. Lectura prueba a prueba

**F1 — Isotropía de $c$.**
si el espacio fuera una red fija, la luz podría ir a distinta velocidad según la dirección respecto a la red. Los experimentos con resonadores ópticos y descendientes de Michelson–Morley no han hallado diferencias, con cotas del orden de $10^{-17}$ en $\Delta c/c$ (valor de orden de magnitud a verificar contra la bibliografía específica antes de citarlo ante el comité).
*Para TUEP:* la red de disfenoides tetragonales **no es isótropa** por sí misma (aristas de longitudes distintas, p. ej. $a:a:b$ con $b=a\sqrt2$ en la construcción de Kuhn). La isotropía debe ser **emergente** en el límite $\lambda\gg l_P$; si no se demuestra, el modelo queda excluido o forzado a ajuste fino.
*Fallo:* anisotropía ≠ 0 predicha por TUEP por encima de la cota experimental ⇒ modelo falsado.

**F2 — Dispersión de GRB.**
si la red tuviera granularidad, fotones de distinta energía de una misma explosión llegarían con retrasos diferentes. Fermi-LAT (p. ej. GRB 090510) ha puesto cotas muy exigentes: para efectos lineales en $E/E_P$ las cotas son del orden de la energía de Planck o superiores.
*Para TUEP:* la relación de dispersión del informe (Eq. 7) es $\omega(k)=\tfrac{2c}{l_P}|\sin(kl_P/2)|$, de modo que la velocidad de grupo es $v_g=c\cos(kl_P/2)\approx c\,[1-(kl_P)^2/8]$. La corrección es **cuadrática** en $E/E_P$, no lineal, y para fotones de GeV ($E/E_P\sim10^{-19}$) es indetectable ($\sim10^{-37}$). Es decir: bajo Eq. 7 TUEP **pasa trivialmente** F2 a las energías observadas, y por lo mismo F2 apenas discrimina. La alternativa del informe («retraso $\propto E/E_P$») solo sería predicha si la red 3D real introdujera un término lineal; hay que **calcularlo**, no suponerlo.
*Fallo:* dispersión lineal detectada y no predicha, o ausencia de la predicha por el modelo 3D completo.

**F3 — Holometer / ruido holográfico.**
algunos modelos de espacio «pixelado» predicen ruido espacial extra en interferómetros muy sensibles. El Holometer (Fermilab) ha excluido modelos simples de ese tipo.
*Para TUEP:* la malla es rígida y la dinámica ocurre en estados de tensión, no en fluctuaciones de posición de los vértices ($\dot{x}_v=0$); no hay una predicción de «jitter» posicional. Esto es una ventaja de cara a F3, pero también significa que **TUEP no ha formulado qué señal de red esperar** a escala de interferómetro.
*Fallo:* detección de ruido compatible con un modelo de pixelación que TUEP implique; hoy no hay predicción cuantitativa.

**F4 — Polarizaciones LIGO/Virgo.**
las ondas gravitatorias medidas tienen carácter cuadrupolar (espín 2). El tensor $\sigma_{ij}$ incluye modos $h_+,h_\times$, de modo que encajan.
*Para TUEP:* la compatibilidad está **incorporada al construir $\sigma_{ij}$**; no es una predicción independiente. Además, la parte hidrostática $P$ admite ondas escalares (modo de respiración): observaciones multidetector favorecen polarizaciones tensoriales, de modo que TUEP debe explicar por qué el acoplo escalar es despreciable.
*Fallo:* detección significativa de modos escalares/vectoriales no suprimibles, o desacuerdo con forma de onda/velocidad de GW.

**F5 — BMV / entrelazamiento gravitatorio.**
proponen medir si dos masas pequeñas en superposición se entrelazan solo por interacción gravitatoria (propuestas Bose et al. y Marletto–Vedral, 2017). Aún en preparación experimental.
*Para TUEP:* el informe habla de una «predicción mediada por $P_{\mathrm{esp}}$» pero **no la especifica**. Debe dar un resultado numérico distinguible del de gravedad cuántica estándar y del de gravedad clásica.
*Fallo:* resultado experimental que contradiga la predicción, una vez formulada.

**F6 — Unidireccionalidad de $c$.**
una red fija define un «marco de reposo» posible. Cualquier velocidad de la luz que dependa de la dirección absoluta contradice la relatividad observada.
*Para TUEP:* es la **amenaza crítica**. Matiz importante de rigor: la velocidad **de ida** de la luz no puede medirse independientemente de una convención de sincronización de relojes; las teorías tipo Lorentz con marco privilegiado son empíricamente equivalentes a SR en lo que se puede medir (la velocidad de ida y vuelta, F1). Por tanto F6 corre el riesgo de ser **no falsable en sentido estricto** si TUEP reproduce exactamente toda la cinemática de SR. La falsabilidad real de TUEP descansa entonces en F1/F2 y en desviaciones de Lorentz (cotas de violación) y no en detectar un marco privilegiado con un test directo.
*Fallo:* detección de un marco preferente con efectos físicos reales, o imposibilidad de ocultarlo.

### 3. Criterio de rechazo (informe §14)

> Si se demuestra de forma inequívoca que **no existe ningún marco de reposo de red compatible con la relatividad observada** y que **ninguna dinámica de disfenoides puede ocultarlo sin reproducir exactamente RG+QFT**, entonces TUEP queda reducido a **analogía pedagógica** sin valor ontológico.

*Comentario:* este criterio es honesto pero **difícil de activar** (exige demostrar una inexistencia). Conviene complementarlo con umbrales operativos: si el modelo 3D completo predice una anisotropía/dispersión por encima de cota experimental conocida, TUEP queda falsado en esa rama de parámetros.

### 4. Exigencia al comité y al autor

- El comité debe exigir **predicciones numéricas diferenciales** antes de cualquier aval.
- El autor debe publicar, prueba por prueba, la cota numérica que TUEP implica, la dependencia en parámetros libres ($\alpha,\beta,\gamma$, etc.) y qué región de parámetros queda excluida.
- Priorizar **F1 y F6** (por ser donde el modelo es más vulnerable y porque la red define un marco) y luego F2/F3 (cálculo de dispersión en la red 3D), F4 (acoplo escalar) y F5 (cuando exista predicción).

### 5. Semáforo de situación (resumen)

| Prueba | ¿Qué hay hoy? | Comentario |
|--------|---------------|-----------|
| F1 | Restricción fuerte | Emergencia de isotropía por demostrar |
| F2 | Restricción fuerte para modelos lineales | Eq. 7 predice efecto cuadrático indetectable; poco discriminante |
| F3 | Modelos simples excluidos | Sin predicción TUEP de señal |
| F4 | Compatible por diseño | Revisar modo escalar |
| F5 | Experimento pendiente | Falta predicción TUEP |
| F6 | No detectado; riesgo de no falsabilidad estricta | Núcleo del muro de Lorentz |

## Fórmulas

**Velocidad límite de red y ecuación maestra:**

$$
c\equiv\frac{l_P}{\Delta\tau},\qquad E=\mathcal{T}\,c^{2}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

**Relación de dispersión de la cadena de caras (Eq. 7), usada en F2:**

$$
\omega(k)=\frac{2c}{l_P}\left|\sin\!\left(\frac{k\,l_P}{2}\right)\right|,\qquad v_g=\frac{d\omega}{dk}=c\cos\!\Big(\frac{k\,l_P}{2}\Big)\approx c\Big[1-\frac{(k\,l_P)^{2}}{8}\Big]
$$

![Velocidad de grupo (datos)](../../web/img/illustrations/eq-vg.svg)

*Curva calculada: v_g/c = cos(k ℓ_P/2).*

**Energía de Planck como escala de comparación:**

$$
E_P=\frac{\hbar c}{l_P},\qquad k\,l_P=\frac{E}{E_P}
$$

![Escala de Planck en la dispersión](../../../web/img/illustrations/eq-dispersion-Ep.svg)

*k ℓ_P = E/E_P marca cuándo la red deja de ser «continua».*

**Anisotropía de $c$ (cantidad a acotar en F1):**

$$
\frac{\Delta c}{c}=\frac{c(\hat{n}_1)-c(\hat{n}_2)}{c}
$$

![Isotropía efectiva de c](../../web/img/illustrations/ax-5.svg)

*A baja energía la red se ve isótropa; F6 vigila anisotropías.*

**Tensor de esfuerzos (F4):**

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+}&h_{\times}&0\\h_{\times}&P-h_{+}&0\\0&0&P\end{pmatrix}
$$

![Matriz de regímenes σᵢⱼ](../../../web/img/illustrations/eq-sigma-matrix.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

**Velocidad local por subpresión (relacionada con F1/F6 y gravedad):**

$$
c_{\mathrm{local}}=\frac{c}{n(P)},\qquad n(P)=\sqrt{\frac{P_0}{P_{\mathrm{esp}}}}
$$

![Índice n(P) (datos)](../../web/img/illustrations/eq-index-n.svg)

*n=√(P₀/P_esp) calculado sobre el perfil de subpresión.*

Glosario: F1 isotropía de $c$; F2 dispersión GRB; F3 pixelación; F4 polarizaciones LIGO; F5 entrelazamiento gravitatorio; F6 unidireccionalidad de $c$.

## Banco de modelos matemáticos (consola)

Para **comprobar lo comprobable** sin fingir validación, la consola de simulaciones incluye una pestaña **Contraste empírico · F1–F6** (`web/simulations/#falsify`) con:

| Prueba | Modelo interactivo | Capa de contraste | Hueco explícito |
|--------|--------------------|-------------------|-----------------|
| **F1** | Residual esquemático \(\Delta c/c \propto (E/E_P)^2\) | Cota ~\(10^{-17}\) (resonadores; orden de magnitud) | \(\Delta c/c\) desde malla 3D real de disfenoides |
| **F2** | Eq. 7: \(v_g/c=\cos(k\ell_P/2)\); \(\Delta t\) cuadrático vs lineal | Escala Fermi-LAT / GRB (qué es la «cota Fermi»: límite superior a retrasos, no un voto a favor) | Dispersión 3D (¿término lineal?) |
| **F3** | — | Holometer excluyó pixelación simple | Espectro \(S(f)\) de ruido de tensión |
| **F4** | Fracción escalar vs tensorial en \(\sigma_{ij}\) | Preferencia multidetector por espín 2 (cota blanda didáctica) | Acoplo cuantitativo de \(P_{\mathrm{esp}}\) |
| **F5** | — | Experimento BMV en construcción | \(S_{\mathrm{ent}}[P_{\mathrm{esp}}]\) numérica |
| **F6** | Esquema de marco de red | Cotas de ida-vuelta (F1) | Emergencia Lorentz / umbral operativo |

**Lectura correcta:** las curvas TUEP son **hipótesis formales**; las cotas son **datos de consenso** usados como muro. Si la predicción propia supera la cota → la rama queda falsada. Si no hay predicción → el hueco se declara, no se maquilla.

Abrir: [Simulación → F1–F6](../../web/simulations/index.html#falsify).

## Esquema de contraste (cómo decidir)

$$
\text{predicción TUEP}\ \le\ \text{cota experimental}\ \Rightarrow\ \text{aún no excluido}
$$

![Esquema de contraste F1–F6](../../web/img/illustrations/f-scheme-validate.svg)

*No es validación: «aún no excluido» ≠ «demostrado». Sin predicción numérica no hay test.*

| Resultado | Significa | No significa |
|-----------|-----------|--------------|
| Aún no excluido | La lectura actual queda bajo la cota | Que TUEP sea verdad |
| Aún no se puede probar | Falta predicción propia | Que el experimento «salga bien» |
| Tensión / fallo | Predicción > cota, o amenaza abierta | Un detalle menor |

## Fichas de validación F1–F6

Cada ficha fija: **efecto buscado · observable · cota · predicción TUEP · regla de fallo · cómo contrastar**. Estatus: hipótesis formalizada.

### F1 — Isotropía de \(c\)

![F1 · haces vs ejes de la red](../../web/img/illustrations/f-f1-iso.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | \(\Delta c/c\) según dirección respecto a la red |
| Observable | Diferencia entre ejes (resonadores ópticos / MM moderno) |
| Cota | \(\sim 10^{-17}\) (orden de magnitud; citar refs exactas ante comité) |
| Predicción TUEP | Debe emerger \(\Delta c/c\approx 0\) a \(\lambda\gg\ell_P\); **falta cálculo 3D** |
| Fallo | Predicción por encima de la cota → rama falsada |
| Cómo | Girar aparatos; buscar dipolo/cuadrupolo ligado a un eje absoluto |

### F2 — Dispersión GRB (cota Fermi)

![F2 · carrera fotón blando vs duro](../../web/img/illustrations/f-f2-grb.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Retraso de fotones duros vs blandos en GRB lejanos |
| Observable | \(\Delta t(E)\) (Fermi-LAT / futuros telescopios \(\gamma\)) |
| Cota | Techo a LIV lineal \(\sim E_P\) o superior — **techo, no voto a favor** |
| Predicción TUEP | Eq. 7 → corrección **cuadrática** casi indetectable a GeV; falta dispersión 3D |
| Fallo | Retraso lineal visto y no predicho, o ausencia del predicho 3D |
| Cómo | Comparar llegadas vs energía y distancia |

### F3 — Holometer / ruido de red

![F3 · interferómetro · falta S(f)](../../web/img/illustrations/f-f3-holo.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Ruido extra por «pixelación» del espacio |
| Observable | Espectro \(S(f)\) correlacionado entre brazos |
| Cota | Modelos simples de ruido holográfico excluidos |
| Predicción TUEP | **Ninguna** (\(\dot x_v=0\)); falta formular ruido de tensión si lo hubiera |
| Fallo | Señal compatible con un \(S(f)\) que TUEP implique y no maneje bien |
| Cómo | Medir correlación de ruido; contrastar con \(S(f)\) teórico |

### F4 — Polarizaciones LIGO/Virgo

![F4 · h₊/hₓ vs respiración escalar](../../web/img/illustrations/f-f4-ligo.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Modos no tensoriales (escalar/vector) en GW |
| Observable | Fracción de potencia fuera de \(h_+\), \(h_\times\) |
| Cota | Preferencia fuerte por espín 2; cota blanda didáctica \(f_{\mathrm{escalar}}\lesssim 0{,}15\) |
| Predicción TUEP | \(h_+\), \(h_\times\) por diseño en \(\sigma\); acoplo de \(P\) reprimido (**número pendiente**) |
| Fallo | Modos escalares/vectoriales significativos no suprimibles |
| Cómo | Análisis multidetector (≥3); comparar formas de onda |

### F5 — Entrelazamiento gravitatorio (BMV)

![F5 · dos masas · ¿entrelazamiento?](../../web/img/illustrations/f-f5-bmv.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Entrelazamiento mediado solo por gravedad / \(P_{\mathrm{esp}}\) |
| Observable | Testigo de entrelazamiento entre dos masas (BMV) |
| Cota | Experimento en construcción — sin cota operativa hoy |
| Predicción TUEP | **No publicada**; hace falta \(S_{\mathrm{ent}}[P_{\mathrm{esp}}]\) distinguible |
| Fallo | Resultado que contradiga la predicción, una vez fijada |
| Cómo | Masas en superposición; correlaciones no clásicas |

### F6 — Marco de reposo de la red

![F6 · marco preferente de la red](../../web/img/illustrations/f-f6-frame.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Marco absoluto de la red (éter discreto) |
| Observable | **No** la \(c\) de ida aislada (sincronización); sí efectos físicos de **dirección** |
| Cota | SR observada + cotas SME / F1–F2; marco no detectado |
| Predicción TUEP | Amenaza abierta: Lorentz debe **emerger** o el modelo cae |
| Fallo | Efecto de marco real, o imposibilidad de ocultarlo sin = SR+RG exactos |
| Cómo | Firmas de dirección (F1/F2/SME); no confiar en un solo test de ida |

**Cómo se podría «demostrar» F6 en la práctica:** (1) anisotropía \(\Delta c/c\) o de relojes con eje cósmico; (2) coeficientes SME de dirección ≠ 0 predichos por TUEP; (3) dispersión/birrefringencia anisótropa de la red 3D; (4) efectos no cinemáticos del marco que no se escondan en un reescalado a SR. Un test ingenuo de \(c\) solo de ida **no basta**.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| **Fermi-LAT, LIGO/Virgo, Holometer, resonadores ópticos** | Datos reales que acotan el espacio de modelos. Ninguno ha medido nada que **confirme** TUEP; lo máximo que se puede decir es que TUEP no está (aún) excluido bajo ciertas hipótesis. |
| **Teorías no falsables** | Contraste metodológico: un programa que no declara cómo podría fallar no es ciencia contrastable. F1–F6 son el compromiso mínimo de TUEP, pero el compromiso solo vale si se publican cotas numéricas. |
| **Violación de Lorentz (SME y afines)** | Marco general de cotas de violación de invariancia de Lorentz; es el lenguaje adecuado para traducir F1/F2/F6 en límites concretos. |
| **Teoría de Lorentz–Poincaré** | Precedente de marco privilegiado empíricamente indistinguible de SR en la cinemática; ilustra por qué F6 es sutil. |
| **Programas de gravedad cuántica (LQG, CDT, cuerdas)** | También enfrentan la dificultad de contrastar efectos a escala de Planck; TUEP no está en mejor ni peor posición *a priori*. |


## Falsabilidad y riesgos

**Las propias pruebas F1–F6 son el criterio de caída del apartado** (y de todo el modelo).

**Riesgos y trabajo abierto:**

1. **Cotas TUEP-específicas no publicadas:** pendiente de calcular (memory bank: *Cotas numéricas diferenciales F1–F6*).
2. **Priorizar F1 y F6:** definir el marco de red y demostrar emergencia de isotropía y de invariancia de Lorentz efectiva.
3. **F2 sobrevalorado en el informe:** la Eq. 7 predice un efecto cuadrático (fuera de alcance); calcular el término lineal en la red 3D real o reconocer que F2 no discrimina.
4. **F3 sin predicción:** formular qué señal de red (si alguna) se esperaría.
5. **F4 por diseño:** estudiar el acoplo escalar de $P$ y compararlo con límites de polarizaciones no tensoriales.
6. **F5 sin predicción:** precisar la propuesta mediada por $P_{\mathrm{esp}}$ y distinguirla de gravedad clásica/cuántica estándar.
7. **Criterio de rechazo débil:** añadir umbrales operativos para que el criterio pueda dispararse.
8. **Comunicación:** no afirmar nunca validación empírica; la pregunta es qué predice TUEP que no predicen SM+RG, con números.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §14 (tabla F1–F6 y criterio de rechazo), §6.4 (Eq. 7), §10 (Eq. 12), §11 (Eq. 16); Apéndice B.
- Memoria de defensa: [`studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md`](../../studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md).
- Michelson, A. A. & Morley, E. W. (1887); resonadores ópticos modernos (a citar con referencia exacta antes de uso formal).
- Vasileiou, V. et al. / Fermi-LAT — constraints on Lorentz invariance violation.
- Abbott, B. P. et al. (LIGO/Virgo) — GW150914 y siguientes.
- Fermilab Holometer Collaboration — búsquedas de ruido holográfico (varios).
- Bose, S. et al. (2017) y Marletto, C. & Vedral, V. (2017) — propuestas de entrelazamiento mediado por gravedad.
- Entradas relacionadas: [Axioma V](../axiomas/V-velocidad-c.md), [04 · Ondas hertzianas](04-ondas-hertzianas.md), [08 · Gravedad](08-gravedad-subpresion.md), [09 · Dilatación](09-dilatacion-mecanica.md), [10 · Correlaciones](10-correlaciones-cuanticas.md), [12 · Limitaciones](12-limitaciones-contraste.md).
