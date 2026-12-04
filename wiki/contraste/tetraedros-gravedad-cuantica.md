---
id: ct-tetra
title: "Tetraedros en gravedad cuántica · LQG, Regge/CDT y TUEP"
status: complete
group: contraste
report: "§4–5, §15"
demo: disphenoid3d
---

# Tetraedros en gravedad cuántica · LQG, Regge/CDT y TUEP

> Estatus: hipótesis formalizada (PureSpace / TUEP). No constituye validación empírica. Esta ficha **verifica** afirmaciones sobre la literatura; **no** afirma que TUEP esté validada ni que «supere» a LQG o a CDT.

## La idea simple

La física académica **sí** ha estudiado a fondo la idea de que el espacio (o el espaciotiempo) esté hecho de piezas tetraédricas a escala de Planck. Eso no significa que el **disfenoides rígido** de PureSpace sea el ladrillo aceptado: esa elección concreta **no** forma parte del consenso. Sí significa que TUEP no inventa el tema de la cero: se sitúa en una **familia de programas** ya trabajados (LQG, cálculo de Regge, triangulaciones dinámicas causales) y declara con claridad dónde se **separa** de ellos.

La distinción clave: en esos programas los tetraedros suelen ser **dinámicos, cuánticos o combinatorios**; en TUEP el disfenoides tetragonal es un **ladrillo geométrico fijo** (vértices inmóviles) y la dinámica vive solo en la tensión de caras y aristas. Esa rígidez es a la vez la apuesta ontológica de PureSpace y su riesgo principal frente a la invariancia de Lorentz.

![Tres papeles del tetraedro: LQG, Regge/CDT y TUEP](../../web/img/illustrations/eq-tetra-compare.svg)

## En una mirada

- No hay teoría aceptada que proponga el disfenoides tetragonal rígido como tesela cristalina del Espacio a escala de Planck.
- Sí hay geometría tetraédrica o simplicial en LQG, cálculo de Regge y CDT.
- Una red fija tipo cristal rompe Lorentz a priori; por eso la literatura suele evitar empaquetamientos rígidos euclidianos como geometría fundamental.
- Fuera de consenso: el programa de *Emergence Theory* (Quantum Gravity Research / Klee Irwin) con cuasicristales tetraédricos.
- PureSpace gana genealogía conceptual (el tema está estudiado); no gana aval empírico ni prioridad académica sobre LQG/CDT.

## Dónde encaja en el camino

Tras [01 · Geometría del disfenoides](01-geometria-disfenoides.html) y [02 · Cuantización de área y volumen](02-cuantizacion-area-volumen.html) (allí el espectro de área ya se declara préstamo de LQG). Complementa [Modelo Estándar + gravedad](modelo-estandar-gravedad.html), [c y relatividad](velocidad-luz-relatividad.html) y [12 · Limitaciones](12-limitaciones-contraste.html). En el índice: paso 6 · Física de contraste.

## Desarrollo

### 1. Qué se verifica (y qué no)

| Afirmación | Veredicto | Notas |
|------------|-----------|--------|
| No hay teoría aceptada con disfenoides **rígido** como ladrillo estático de Planck | **Correcta** | El consenso no adopta una teselación cristalina fija de ese tipo |
| «El espacio cuantizado en tetraedros» es tema real de gravedad cuántica | **Correcta (con matices)** | En LQG/CDT/Regge la pieza es tetraédrica/simplicial, pero no como azulejo euclidiano rígido |
| Una red fija amenaza la invariancia de Lorentz | **Correcta como preocupación estándar** | Anisotropía / marco preferido / violación de Lorentz a escala de red |
| LQG = tetraedros cuánticos en nodos de redes de espín | **Correcta en la lectura geométrica habitual** | Nodo 4-valente ↔ tetraedro; área/volumen cuantizados |
| Los tetraedros de LQG no son rígidos como un cristal | **Correcta** | Superposición / «twisted geometries»; relaciones de adyacencia, no panal euclidiano fijo |
| Regge (1961) aproxima RG con símplices; CDT pega 4-símplices con causalidad | **Correcta** | Programa activo (Ambjørn, Jurkiewicz, Loll et al.) |
| Irwin / QGR ≈ empaquetamiento tetraédrico desde $E_8$ | **Parcialmente correcta como descripción del grupo** | **No** es consenso científico; especulativo |

### 2. Gravedad cuántica de bucles (LQG)

Formulada en la línea de Ashtekar, Rovelli, Smolin y muchos otros, LQG cuantiza la geometría sin métrica de fondo. Los estados cinemáticos son **redes de espín**:

- cada **enlace** lleva un espín $j$ y contribuye a un **cuanto de área**;
- cada **nodo** (entrelazador) contribuye a un **cuanto de volumen**.

Un nodo **4-valente** se interpreta geométricamente como un **tetraedro** cuyas cuatro caras corresponden a los cuatro enlaces. El volumen asociado a nodos trivalentes se anula; el espectro de volumen no trivial aparece a partir de valencia ≥ 4. Hay una literatura amplia de «polyhedral / twisted geometries» que hace precisa esa lectura.

![LQG: red de espín y tetraedro en un nodo 4-valente](../../web/img/illustrations/eq-lqg-spinnet.svg)

![Espectro de área A(j) (analogía operativa)](../../web/img/illustrations/eq-area-j.svg)

**Diferencia con TUEP:** en LQG la geometría es un **estado cuántico** (puede fluctuar; no hay un panal euclidiano fijo de disfenoides). En TUEP la malla es **rígida** ($\dot x_v=0$) y solo cambia $\sigma_{ij}$. El espectro de área $A(j)=8\pi\gamma\ell_P^2\sqrt{j(j+1)}$ que usa PureSpace en el apartado 02 es **analogía operativa**, no identidad con LQG ni aval de LQG a TUEP.

### 3. Cálculo de Regge y triangulaciones dinámicas causales (CDT)

**Cálculo de Regge (1961).** Tullio Regge mostró que se puede aproximar la relatividad general sustituyendo el espaciotiempo curvo por una variedad **lineal a trozos** hecha de símplices. En 4D el bloque es el **4-símplice** (análogo 4D del tetraedro); sus caras 3D son tetraedros. La curvatura se concentra en ángulos de déficit; no hace falta un sistema de coordenadas continuo en cada celda.

**CDT.** Renate Loll, Jan Ambjørn, Jerzy Jurkiewicz y colaboradores construyen una suma de caminos no perturbativa pegando 4-símplices de tamaño de red bajo reglas de **causalidad** (hojas espaciales sucesivas). El objetivo es que, a gran escala, emerja un espaciotiempo suave tipo de Sitter. Los bloques no son «disfenoides rígidos de Espacio-sustancia»: son piezas de una **integral de camino** sobre geometrías.

![Regge: 4-símplice · CDT: hojas espaciales con causalidad](../../web/img/illustrations/eq-regge-cdt.svg)

**Diferencia con TUEP:** Regge/CDT cuantizan o suman **geometrías**; TUEP fija una geometría de red y cuantiza (hipotéticamente) la **tensión** sobre ella.

### 4. Por qué la física evita un cristal rígido

Una teselación cristalina fija del espacio elige direcciones privilegiadas y un marco en reposo. Eso choca, a priori, con la **invariancia de Lorentz** (las leyes no deberían depender de la velocidad u orientación respecto a esa red). Por eso:

- LQG insiste en ausencia de métrica de fondo y en difeomorfismos;
- CDT permite muchas triangulaciones y busca un límite continuo isótropo;
- los modelos de «espacio cuadriculado» rígido suelen predecir **violación de Lorentz** detectable (cotas fuertes de astrofísica / resonadores).

![Cristal rígido (ejes privilegiados) frente a isotropía emergente](../../web/img/illustrations/eq-crystal-lorentz.svg)

TUEP **asume** esa tensión: la red de disfenoides tetragonales **no** es isótropa por sí sola (homogénea sí; isótropa continua no). La salida declarada es que la invariancia de Lorentz / isotropía de $c$ sea **emergente** a longitudes $\lambda\gg\ell_P$ (criterios F1, F2, F6), con lemas parciales (centrosimetría, P6) recogidos en [Lorentz efectivo + $\sigma$](lorentz-efectivo-sigma.html). Hasta cerrar la emergencia 3D, es un **riesgo crítico**, no un detalle menor. Véase también [12 · Limitaciones](12-limitaciones-contraste.html) y [c y relatividad](velocidad-luz-relatividad.html).

### 5. Emergence Theory (Klee Irwin / Quantum Gravity Research)

Este grupo independiente propone un cuasicristal 3D de «píxeles» tetraédricos a escala de Planck, obtenido proyectando estructura relacionada con la red $E_8$. Hay materiales propios del grupo y alguna geometría publicada en revistas de cristalografía; **no** constituye un programa de gravedad cuántica del consenso académico (no está al nivel de LQG/CDT en aceptación, predicciones contrastadas ni uso estándar en la comunidad).

**Uso en PureSpace:** se puede citar como **ejemplo de intuición** cercana a un empaquetamiento tetraédrico; **no** como aval ni como precedente peer-reviewed equivalente a LQG.

### 6. Qué aporta esto a la «solidez» de PureSpace / TUEP

Lectura **honesta** (la que debe usarse ante comité o en la web):

| Tipo de solidez | ¿La da esta ficha? |
|-----------------|--------------------|
| Genealogía: «el tema tetraédrico/discreto está estudiado» | **Sí** |
| Coherencia interna de axiomas TUEP | **Parcial** (ya documentada en el informe; independiente de esta ficha) |
| Aval de LQG/CDT a TUEP | **No** |
| Evidencia empírica a favor de TUEP | **No** |
| Superioridad teórica frente a LQG/CDT | **No** — esos programas son más maduros en formalismo cuántico y literatura |

PureSpace no está «sola inventando tetraedros». Está **eligiendo una hipótesis distinta** (ladrillo rígido + tensión) dentro de un paisaje donde los tetraedros ya importan. Eso refuerza la **seriedad del tema**, no la **validación del modelo**.

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| LQG | Misma familia geométrica (tetraedro / cuantos de área-volumen); ontología y dinámica distintas; PureSpace **toma prestada** la forma del espectro de área |
| Regge / CDT | Misma idea de bloques simpliciales; en CDT el espaciotiempo se **suma**, no se fija un cristal |
| Relatividad especial / Lorentz | Consenso: no hay marco preferido observable; TUEP debe lograr isotropía emergente o caer en F1/F6 |
| Irwin / QGR | Afinidad superficial (tetraedros / Planck); **fuera de consenso**; no citar como respaldo científico fuerte |

## Falsabilidad y riesgos

- Si la red rígida produce anisotropía de $c$ o violación de Lorentz por encima de las cotas → TUEP queda en analogía pedagógica (F1, F6).
- Confundir «LQG usa tetraedros» con «LQG avala el disfenoides rígido» es un error de atribución: debe evitarse en outreach.
- Esta ficha **no** sustituye predicciones diferenciales numéricas (F1–F6).

## Referencias

- Rovelli & Smolin, *Discreteness of area and volume in quantum gravity*, Nucl. Phys. B (1995) — espectro discreto; redes de espín.
- Ashtekar & Lewandowski (y revisiones posteriores) — operadores de área/volumen; geometría cuántica.
- Speziale et al. / literatura de *twisted geometries* — nodos ↔ poliedros / tetraedros.
- C. Rovelli, *An invitation to loop quantum gravity*, arXiv:hep-th/0408048 — panorama.
- T. Regge, *General relativity without coordinates*, Nuovo Cimento (1961).
- Ambjørn, Jurkiewicz, Loll — CDT; p. ej. arXiv:2401.09399 (*Causal Dynamical Triangulations: Gateway to Nonperturbative Quantum Gravity*).
- Quantum Gravity Research / Klee Irwin — *Emergence Theory* (materiales del grupo); estatus: **especulativo, no consenso**.
- Informe científico PureSpace / TUEP v3 (§4–5, §15): disfenoides; analogía LQG; riesgos Lorentz.
- Wiki PureSpace: [02 · Cuantización](02-cuantizacion-area-volumen.html), [12 · Limitaciones](12-limitaciones-contraste.html), [Axioma II](II-disfenoides.html).
