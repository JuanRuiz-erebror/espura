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

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.

## La idea simple

Una idea solo merece llamarse científica si puede equivocarse de forma comprobable. Este apartado lista **seis pruebas (F1–F6)** en las que TUEP podría fallar: si la luz fuera anisótropa, si la red dejara huellas en rayos gamma o en interferómetros, si las ondas gravitatorias tuvieran polarizaciones inesperadas, si un experimento de entrelazamiento gravitatorio no encajara, o si se detectara un marco de reposo.

Hoy **ninguna** confirma el modelo: unas son restricciones que debe esquivar, una es compatible por diseño y otra espera experimento. Es la forma honesta de decir cómo se caería la hipótesis.

## En una mirada

- Núcleo metodológico del proyecto: seis pruebas en las que el modelo podría **fallar**. Sin ellas TUEP sería un relato; con ellas es, como mínimo, una hipótesis expuesta a refutación.
- Cada prueba se lee en tres columnas: qué exige TUEP, cuál es el estado experimental actual y qué consecuencia tendría el fallo.
- Balance honesto hoy: ninguna de las seis **confirma** TUEP. F1–F3 y F6 son, en el mejor caso, restricciones que el modelo debe esquivar; F4 es compatible por diseño; F5 está pendiente de experimento.
- Prioridades: F1 y F6 (marco de la red / isotropía) son las más peligrosas; F2 y F3 dependen de cálculos de dispersión todavía sin hacer.
- Programa de coherencia: [Lorentz efectivo + σ](lorentz-efectivo-sigma.html) — lema de paridad, vacío isótropo frente a regímenes locales.
- Hay notas de predicciones diferenciales (P1–P6) y una consola interactiva: pestaña [F1–F6](../../web/simulations/index.html#falsify). Ficha de constantes: [h, G, ℓ_P](../contraste/constantes-h-G-ellP.md).

## Dónde encaja en el camino

Recoge los puntos de riesgo que dejaron los apartados anteriores: isotropía y marco (06, 09), tensor y polarizaciones (07), gravedad (08), entrelazamiento (10). Es el hilo «cómo falla».

Prepara el [12 · Limitaciones y contraste](12-limitaciones-contraste.md), que reúne esas pruebas con los problemas abiertos y el balance final. Cualquier uso público debe leerse con ese cierre.

## Desarrollo

### 1. Tabla F1–F6 (informe v3, §14)

| # | Prueba | Qué exige TUEP | Estado actual |
|---|--------|----------------|---------------|
| **F1** | Isotropía de \(c\) / Michelson–Morley moderno | Anisotropía residual nula a baja energía, o cota cuantitativa | Isotropía verificada con altísima precisión |
| **F2** | Dispersión \(\gamma\) de GRB (Fermi-LAT) | Relación de dispersión casi lineal hasta energías extremas, o retraso cuadrático en \(E/E_P\) | Límites fuertes sobre dispersión simple |
| **F3** | Holometer / ruido holográfico | Sin pixelación 2D/3D simple detectable | Modelos simples excluidos |
| **F4** | LIGO/Virgo: polarizaciones | Dominancia de modos de espín 2 | Compatible si el mapa de esfuerzos incluye cizalladura |
| **F5** | BMV / entrelazamiento gravitatorio | Predicción sobre entropía de entrelazamiento mediada por la presión espacial | En construcción experimental |
| **F6** | Unidireccionalidad de \(c\) | Posible marco de reposo de la red | No detectado; **amenaza crítica** al modelo |

### 2. Lectura prueba a prueba

**F1 — Isotropía de \(c\).**
Si el espacio fuera una red fija, la luz podría ir a distinta velocidad según la dirección respecto a la red. Los experimentos con resonadores ópticos y descendientes de Michelson–Morley no han hallado diferencias, con cotas del orden de \(10^{-17}\) en \(\Delta c/c\) (orden de magnitud a verificar contra la bibliografía específica antes de citarlo ante el comité).

*Para TUEP:* la red de disfenoides tetragonales **no es isótropa** por sí misma. La isotropía debe ser **emergente** en el límite de longitudes grandes frente a Planck; si no se demuestra, el modelo queda excluido o forzado a ajuste fino.

*Fallo:* anisotropía predicha por encima de la cota experimental ⇒ modelo falsado.

**F2 — Dispersión de GRB.**
Si la red tuviera granularidad, fotones de distinta energía de una misma explosión llegarían con retrasos diferentes. Fermi-LAT ha puesto cotas muy exigentes: para efectos lineales en \(E/E_P\) las cotas son del orden de la energía de Planck o superiores.

*Para TUEP:* la relación de dispersión del informe (Eq. 7) da una corrección **cuadrática** en \(E/E_P\), no lineal. Bajo esa ecuación TUEP **pasa trivialmente** F2 a las energías observadas, y por lo mismo F2 apenas discrimina. Un término lineal solo aparecería si la red 3D lo introduce; hay que **calcularlo**, no suponerlo.

*Fallo:* dispersión lineal detectada y no predicha, o ausencia de la predicha por el modelo 3D completo.

**F3 — Holometer / ruido holográfico.**
Algunos modelos de espacio «pixelado» predicen ruido espacial extra en interferómetros muy sensibles. El Holometer (Fermilab) ha excluido modelos simples de ese tipo.

*Para TUEP:* la malla es rígida y la dinámica ocurre en estados de tensión, no en fluctuaciones de posición de los vértices; no hay una predicción de «jitter» posicional. Esto es una ventaja de cara a F3, pero también significa que **TUEP no ha formulado qué señal de red esperar** a escala de interferómetro.

*Fallo:* detección de ruido compatible con un modelo de pixelación que TUEP implique; hoy no hay predicción cuantitativa.

**F4 — Polarizaciones LIGO/Virgo.**
Las ondas gravitatorias medidas tienen carácter cuadrupolar (espín 2). El mapa de esfuerzos incluye modos de cizalladura, de modo que encajan.

*Para TUEP:* la compatibilidad está **incorporada al construir el mapa**; no es una predicción independiente. Además, la parte hidrostática admite ondas escalares (modo de respiración): observaciones multidetector favorecen polarizaciones tensoriales, de modo que TUEP debe explicar por qué el acoplo escalar es despreciable.

*Fallo:* detección significativa de modos escalares/vectoriales no suprimibles, o desacuerdo con forma de onda/velocidad de GW.

**F5 — BMV / entrelazamiento gravitatorio.**
Proponen medir si dos masas pequeñas en superposición se entrelazan solo por interacción gravitatoria (propuestas Bose et al. y Marletto–Vedral, 2017). Aún en preparación experimental.

*Para TUEP:* el informe habla de una «predicción mediada por la presión espacial» pero **no la especifica**. Debe dar un resultado numérico distinguible del de gravedad cuántica estándar y del de gravedad clásica.

*Fallo:* resultado experimental que contradiga la predicción, una vez formulada.

**F6 — Marco de reposo de la red (no «medir \(c\)» a secas).**
Una red fija define un «marco de reposo» posible. Cualquier *viento detectable* de la luz respecto a ese marco contradice la relatividad observada.

*Para TUEP:* es la **amenaza crítica**, pero el matiz didáctico (y de la consola) importa:

1. **Medir la misma \(c\) en dos labs no niega un marco oculto.** Si los metros y relojes del observador móvil escalan con \(\beta\) (\(\nu/\nu_0\), \(L/L_0\)), ambos labs pueden *leer* \(c\) aunque exista un reposo de malla (lectura neo-lorentziana / P6). Lo que el laboratorio mata es el **viento detectable**: instrumentos congelados (ignoran \(\beta\)) → delante \(\neq\) detrás.
2. **Doppler ≠ cambio de \(c\).** Desde el lab en reposo, la luz de la nave se ve comprimida *delante* del movimiento (azul) y estirada *detrás* (rojo); los frentes siguen expandiéndose a \(c\). Eso es desplazamiento de frecuencia, no dos velocidades de propagación.
3. **\(c\) de ida ingenua no basta.** La velocidad de ida depende de la sincronización de relojes; las teorías tipo Lorentz con marco privilegiado pueden ser empíricamente equivalentes a la RE en lo medible (ida y vuelta ≈ F1). La falsabilidad operativa de F6 corre por **F1 / SME / birrefringencia / firma de dirección**, no por un foco a \(0{,}99c\) leído a ojo.

*Consola (hipótesis / didáctica):* dos vistas — **ojos lab reposo** (patrón Doppler a \(c\) constante) y **los dos labs** (ondas isótropas a la misma \(c\), sin dibujo Doppler). Abrir [F1–F6 · F6](../../web/simulations/index.html#falsify).

*Fallo:* detección de un marco preferente con efectos físicos reales (SME/\(\Delta c/c\), \(\chi\neq 0\), …), o imposibilidad de ocultarlo sin reproducir exactamente RG+QFT.

### 3. Criterio de rechazo (informe §14)

> Si se demuestra de forma inequívoca que **no existe ningún marco de reposo de red compatible con la relatividad observada** y que **ninguna dinámica de disfenoides puede ocultarlo sin reproducir exactamente RG+QFT**, entonces TUEP queda reducido a **analogía pedagógica** sin valor ontológico.

*Comentario:* este criterio es honesto pero **difícil de activar** (exige demostrar una inexistencia). Conviene complementarlo con umbrales operativos: si el modelo 3D completo predice una anisotropía o dispersión por encima de cota experimental conocida, TUEP queda falsado en esa rama de parámetros.

### 4. Exigencia al comité y al autor

- El comité debe exigir **predicciones numéricas diferenciales** antes de cualquier aval.
- El autor debe publicar, prueba por prueba, la cota numérica que TUEP implica, la dependencia en parámetros libres y qué región de parámetros queda excluida.
- Priorizar **F1 y F6** (donde el modelo es más vulnerable) y luego F2/F3 (cálculo de dispersión en la red 3D), F4 (acoplo escalar) y F5 (cuando exista predicción).

### 5. Semáforo de situación (resumen)

| Prueba | ¿Qué hay hoy? | Comentario |
|--------|---------------|-----------|
| F1 | Restricción fuerte | Emergencia de isotropía por demostrar |
| F2 | Restricción fuerte para modelos lineales | Eq. 7 predice efecto cuadrático indetectable; poco discriminante |
| F3 | Modelos simples excluidos | Sin predicción TUEP de señal |
| F4 | Compatible por diseño | Revisar modo escalar |
| F5 | Experimento pendiente | Falta predicción TUEP |
| F6 | Contratos P6 publicados; amenaza sigue | Contrato vía F1/SME; \(c\) de ida no basta |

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

**Anisotropía de \(c\) (cantidad a acotar en F1):**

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

Glosario: F1 isotropía de \(c\); F2 dispersión GRB; F3 pixelación; F4 polarizaciones LIGO; F5 entrelazamiento gravitatorio; F6 unidireccionalidad de \(c\).

## Banco de modelos matemáticos (consola)

Para **comprobar lo comprobable** sin fingir validación, la consola de simulaciones incluye una pestaña **Contraste empírico · F1–F6** (`web/simulations/#falsify`) con:

| Prueba | Modelo interactivo | Capa de contraste | Hueco explícito |
|--------|--------------------|-------------------|-----------------|
| **F1** | P3: rama cruda ∼ 0,17 (excluida); emergencia \(A_*(\ell_P/\lambda)^2\) | Cota ~\(10^{-17}\) (resonadores; orden de magnitud) | Cálculo 3D de \(A_*\) desde disfenoides |
| **F2** | P1 / Eq. 7: \(\Delta t=D(E/E_P)^2/(2c)\) vs lineal | Escala Fermi-LAT / GRB (techo a lineal, no voto a favor) | Dispersión 3D (¿término lineal?) |
| **F3** | P4 \(S_x=0\); P4b \(S_L\lesssim\ell_P^4/(c L)\) | Holometer excluyó pixelación simple | Prefactor geométrico exacto |
| **F4** | Fracción escalar vs tensorial en \(\sigma_{ij}\) | Preferencia multidetector por espín 2 (cota blanda didáctica) | Acoplo cuantitativo de la presión espacial |
| **F5** | P5 \(\phi=Gm_1m_2\tau/(\hbar d)\); P5b \((\ell_P/d)^2\) | Experimento BMV en construcción | Discriminar vs otras QG a LO |
| **F6** | Demo: misma \(c\) ≠ no-marco; Doppler (reposo) vs isótropa (ambos labs); P6 \(\varepsilon_L\); P6b SME; P6c \(\chi=0\) | Cotas F1 / SME | Demostración fina de emergencia / \(A_L\) |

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
| Predicción TUEP | **P3:** rama cruda ∼ 0,17 excluida; emergencia \(|\Delta c/c|\le A_*(\ell_P/\lambda)^2\) (óptico ≪ \(10^{-17}\)); falta \(A_*\) 3D |
| Fallo | Anisotropía de lab ≳ \(10^{-17}\) con eje absoluto, o imposibilidad de emergencia |
| Cómo | Girar aparatos; buscar dipolo/cuadrupolo ligado a un eje absoluto |

### F2 — Dispersión GRB (cota Fermi)

![F2 · carrera fotón blando vs duro](../../web/img/illustrations/f-f2-grb.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Retraso de fotones duros vs blandos en GRB lejanos |
| Observable | \(\Delta t(E)\) (Fermi-LAT / futuros telescopios \(\gamma\)) |
| Cota | Techo a LIV lineal ∼ \(E_P\) o superior — **techo, no voto a favor** |
| Predicción TUEP | **P1:** \(\Delta t\approx D(E/E_P)^{2}/(2c)\) → ∼ \(3\times 10^{-19}\,\mathrm{s}\) @ 31 GeV·1 Gpc; no predice lineal |
| Fallo | Retraso lineal de propagación confirmado, o cuadrático con otro coeficiente |
| Cómo | Comparar llegadas vs energía y distancia |

### F3 — Holometer / ruido de red

![F3 · interferómetro · falta S(f)](../../web/img/illustrations/f-f3-holo.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Ruido extra por «pixelación» del espacio |
| Observable | Espectro \(S(f)\) correlacionado entre brazos |
| Cota | Modelos simples de ruido holográfico excluidos |
| Predicción TUEP | **P4:** \(S_x=0\); **P4b:** \(S_L\lesssim\ell_P^{4}/(c L)\) (ASD ∼ \(10^{-75}\,\mathrm{m/\sqrt{Hz}}\) @ 40 m) |
| Fallo | Jitter posicional holográfico, o \(S_L\) de tensión por encima de P4b |
| Cómo | Correlación de ruido entre brazos; ver nota `F3_ruido_tension_S_f_v1` |

### F4 — Polarizaciones LIGO/Virgo

![F4 · h₊/hₓ vs respiración escalar](../../web/img/illustrations/f-f4-ligo.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Modos no tensoriales (escalar/vector) en GW |
| Observable | Fracción de potencia fuera de \(h_+\), \(h_\times\) |
| Cota | Preferencia fuerte por espín 2; cota blanda didáctica \(f_{\mathrm{escalar}}\lesssim 0{,}15\) |
| Predicción TUEP | **P2:** \(|v_{\mathrm{GW}}-c|/c\sim 10^{-82}\) @ 100 Hz; **P2b:** \(f_{\mathrm{scalar}}\approx 0\) a LO |
| Fallo | \(|\Delta v/c|\) por encima de P2 atribuible a red, o modo escalar robusto no suprimible |
| Cómo | Multimessenger \(v_{\mathrm{GW}}\); análisis multidetector (≥3) |

### F5 — Entrelazamiento gravitatorio (BMV)

![F5 · dos masas · ¿entrelazamiento?](../../web/img/illustrations/f-f5-bmv.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Entrelazamiento mediado solo por gravedad / presión espacial |
| Observable | Testigo de entrelazamiento entre dos masas (BMV) |
| Cota | Experimento en construcción — sin cota operativa hoy |
| Predicción TUEP | **P5:** \(\phi=G m_1 m_2\tau/(\hbar d)\); **P5b:** \(\delta\phi/\phi\sim(\ell_P/d)^{2}\) |
| Fallo | Nulo con sensibilidad a \(\phi\), o escala distinta de P5 |
| Cómo | BMV; nota `F5_BMV_Pent_v1` |

### F6 — Marco de reposo de la red

![F6 · misma c · Doppler · viento](../../web/img/illustrations/f-f6-frame.svg)

| Campo | Contenido |
|-------|-----------|
| Efecto | Marco absoluto de la red (éter discreto) *ocultable* si los medidores del móvil dependen de \(\beta\) |
| Observable | **No** la \(c\) de ida aislada (sincronización); **no** «ambos leen \(c\)» a solas; sí efectos físicos de **dirección** (SME, \(\Delta c/c\), \(\chi\)) |
| Cota | SR observada + cotas SME / F1–F2; marco no detectado |
| Predicción TUEP | **P6–P6c:** Lorentz efectivo \(\varepsilon_L\lesssim A_L(\ell_P/\lambda)^2\); sin eje lab; \(\chi=0\) en vacío Kuhn. Didáctica: misma \(c\) local si \(\nu/\nu_0\) y \(L/L_0\) escalan con \(\beta\); Doppler de reposo a \(c\) constante |
| Fallo | SME/\(\Delta c/c\) ≳ cota, \(\chi\neq 0\) con firma impar, viento detectable (instrumentos congelados), o imposibilidad de emergencia |
| Cómo | Consola F6 (vista Doppler vs ambos labs); F1+SME+birrefringencia; nota `F6_Lorentz_quiralidad_v1` |

**Lectura de la consola (esquema, no certificado de lab):**

| Vista | Qué muestra | Qué no muestra |
|-------|-------------|----------------|
| **Ojos lab reposo** | Patrón Doppler: comprime delante del movimiento (azul), estira detrás (rojo); frentes a \(c\) | Un cambio de la velocidad de propagación |
| **Los dos labs** | Ambos emiten ondas isótropas a la misma \(c\) | El Doppler (eso es del reposo); tampoco «prueba» la ausencia de marco |

**Cómo se podría «demostrar» F6 en la práctica:** (1) anisotropía \(\Delta c/c\) o de relojes con eje cósmico; (2) coeficientes SME de dirección ≠ 0 predichos por TUEP; (3) dispersión/birrefringencia anisótropa de la red 3D; (4) efectos no cinemáticos del marco que no se escondan en un reescalado a SR. Un test ingenuo de \(c\) solo de ida **no basta**; tampoco basta ver que dos focos «leen \(c\)».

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
5. **F4 por diseño:** estudiar el acoplo escalar de la presión y compararlo con límites de polarizaciones no tensoriales.
6. **F5 sin predicción:** precisar la propuesta mediada por la presión espacial y distinguirla de gravedad clásica/cuántica estándar.
7. **Criterio de rechazo débil:** añadir umbrales operativos para que el criterio pueda dispararse.
8. **Comunicación:** no afirmar nunca validación empírica; la pregunta es qué predice TUEP que no predicen SM+RG, con números.

## Siguiente escena del viaje

Sin F1–F6 solo hay relato. La capa humana no sustituye el contraste.  
→ [Sentido humano](sentido-humano.html) · [Estatus hipotético](estatus-hipotetico.html) · [viaje](viaje-del-espacio.html#14--sentido-y-estatus-filosofía--no-física)  
**Método:** F1–F6 son criterios de caída, no medallas.

## Referencias

- Informe científico v3 (archivo `reports/scientific/Informe_Cientifico_Completo_TUEP_SpaXium_v3.md`): §14 (tabla F1–F6 y criterio de rechazo), §6.4 (Eq. 7), §10 (Eq. 12), §11 (Eq. 16); Apéndice B.
- Memoria de defensa: [`studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md`](../../studies/defense/apartados/11-falsabilidad-F1-F6/memoria.md).
- Michelson, A. A. & Morley, E. W. (1887); resonadores ópticos modernos (a citar con referencia exacta antes de uso formal).
- Vasileiou, V. et al. / Fermi-LAT — constraints on Lorentz invariance violation.
- Abbott, B. P. et al. (LIGO/Virgo) — GW150914 y siguientes.
- Fermilab Holometer Collaboration — búsquedas de ruido holográfico (varios).
- Bose, S. et al. (2017) y Marletto, C. & Vedral, V. (2017) — propuestas de entrelazamiento mediado por gravedad.
- Entradas relacionadas: [Axioma V](../axiomas/V-velocidad-c.md), [04 · Ondas hertzianas](04-ondas-hertzianas.md), [08 · Gravedad](08-gravedad-subpresion.md), [09 · Dilatación](09-dilatacion-mecanica.md), [10 · Correlaciones](10-correlaciones-cuanticas.md), [12 · Limitaciones](12-limitaciones-contraste.md).
