# Cosmología de red · escala efectiva \(a(\tau)\) (v1.8)

| Campo | Valor |
|-------|--------|
| Proyecto | Formalismo **TUEP** / **TUPS** (investigación independiente) |
| Estatus | **Hipótesis formalizada / esbozo** — no validación empírica; no predicción de \(T_{\mathrm{CMB}}\) ni \(C_\ell\) |
| Fecha | 2026-12-07 (v1.8: demo numérica P1–P5 en kernel — sello **PEDAGOGÍA**; no Planck) |
| Anclas | Informe general §15–16; árbitro §6; Axiomas II–V; wiki `cmb-cosmologia-red` |
| Relacionado | `Mecanica_red_disfenoides_v1` · `Maxwell_red_sector_vectorial_v1` · `Ruta_Lorentz_efectivo_sigma_v1` · `F6_Lorentz_quiralidad_v1` |

---

## 1. Tesis en una frase

Con vértices fijos (\(\dot x_v=0\)), la “expansión” cosmológica en TUEP **no** puede ser movimiento de nodos; debe ser una **escala efectiva** \(a(\tau)\) leída en longitudes de onda de trenes, densidades y tiempos de vuelo a \(c\), sobre una red comóvil indexada por celdas.

---

## 2. Separación de capas

| Capa | Qué es | Qué no es |
|------|--------|-----------|
| Geometría de vértices | Fija; \(\ell_P\) por arista de referencia | Un “globo” que se hincha moviendo nodos |
| Coordenadas de red | Índices enteros de celdas / caminos de caras (comóvil) | Coordenadas FRW físicas |
| Escala efectiva \(a(\tau)\) | Factor que convierte “celdas de camino” → longitud física operativa | Predicción del valor numérico de \(H_0\) |
| Dinámica | Tensiones \(\psi\), trenes, nudos \(\mathcal{T}\) en el Presente \(\tau\) | ΛCDM derivado |

**Congruencia.** Homogeneidad de la malla (misma celda en todas partes) puede coexistir con un \(a(\tau)\) global si el vacío efectivo se diluye o se reescala de forma uniforme. Un gradiente de \(a\) sería un modo cosmológico / defecto — hoy no modelado.

---

## 3. Definiciones

### 3.1 Camino comóvil

Sea \(\mathcal{P}\) un camino de caras/aristas entre dos marcas (nudos o frentes de tren). Su longitud **comóvil** es el número de pasos de red:

\[
\chi(\mathcal{P}) \;=\; N_{\mathrm{pasos}}(\mathcal{P})\in\mathbb{N}.
\]

Los vértices no se mueven: \(\chi\) es estable bajo la actualización del Presente si el camino se define por la misma cadena de celdas.

### 3.2 Longitud operativa (física efectiva)

Definimos la longitud operativa a lo largo de \(\mathcal{P}\) en el ciclo \(\tau\) como

\[
L(\mathcal{P},\tau) \;=\; a(\tau)\, \chi(\mathcal{P})\, \ell_P.
\]

Aquí \(a(\tau)>0\) es adimensional (convenio: \(a(\tau_0)=1\) en una época de referencia, p. ej. “hoy”).  
**Interpretación:** \(a\) no estira los vértices; estira la **lectura** de cuánta longitud física corresponde a un paso de red — p. ej. vía el reloj / la longitud de onda de los trenes calibrados.

### 3.3 Velocidad de la luz

Sigue valiendo

\[
c \;\equiv\; \frac{\ell_P}{\Delta\tau}
\]

en unidades de red. Un frente libre avanza como máximo **una celda por ciclo** en la malla. El tiempo de vuelo comóvil entre dos marcas separadas \(\chi\) es \(\Delta\tau_{\mathrm{vuelo}}=\chi\) (a \(c\)), independiente de \(a\).  
La distancia operativa crece con \(a\), pero el número de ciclos para cruzar \(\chi\) celdas **no** cambia: eso es el análogo de “coordenadas comóviles + \(c\) en la métrica conforme” en lenguaje de red, **sin** afirmar equivalencia a FRW.

### 3.4 Tres lecturas equivalentes de \(a(\tau)\) (programa)

Mientras no haya dinámica que fije \(\dot a\), cualquier definición operativa debe ser **consistente** entre sí a leading order:

| Lectura | Definición operativa (esquema) |
|---------|--------------------------------|
| **Onda** | \(\lambda_{\mathrm{op}}(\tau)=a(\tau)\,\lambda_{\mathrm{com}}\) para un tren libre etiquetado por número de celdas por periodo |
| **Densidad de trenes** | \(n_{\gamma}(\tau)\propto a(\tau)^{-3}\) si el número de cuantos de tren en un volumen comóvil se conserva |
| **Energía de radiación** | \(\rho_{\gamma}(\tau)\propto a(\tau)^{-4}\) si además \(E\propto 1/\lambda_{\mathrm{op}}\) (rojo cosmológico) |

**Rojo cosmológico (definición, no predicción de \(z(z_{\mathrm{obs}})\)):**

\[
1+z(\tau_{\mathrm{em}},\tau_{\mathrm{obs}}) \;=\; \frac{a(\tau_{\mathrm{obs}})}{a(\tau_{\mathrm{em}})} \;=\; \frac{\lambda_{\mathrm{op}}(\tau_{\mathrm{obs}})}{\lambda_{\mathrm{op}}(\tau_{\mathrm{em}})}.
\]

Esto **no** deriva el espectro de potencia del CMB; solo fija el lenguaje.

---

## 4. Regla mínima de dilución y ansatz para \(\dot a\) (v1.1)

### 4.1 Capas (no confundir)

| Capa | Contenido | ¿Fija \(\dot a\)? |
|------|-----------|-------------------|
| **D0 · Contabilidad** | Conservación comóvil → cómo escalan \(\rho_\gamma,\rho_m\) *dado* \(a(\tau)\) | No |
| **D1 · Ansatz de cierre** | Relación tipo \(H^2\propto\rho_{\mathrm{tot}}\) con un solo knob | Sí (**pedagogía**; D2c: no teorema elástico) |
| **D2 · Microfundamento** | Derivar D1 desde \(\psi\), caras y \(P_0\) | D2a–c hechos; D2d abierto; D1 **no** derivado |

D0 es casi definición. D1 es el mínimo para hablar de desacoplo con \(\Gamma_{\mathrm{exp}}=\dot a/a\). D2c muestra que D1 **no** sale de Eq. 6 / continuo \(\mathbf{k}=0\).

### 4.2 Contabilidad D0 (sin mover vértices)

Volumen **comóvil** de referencia: \(V_\chi\) fijo (p. ej. \(\chi^3\) celdas).  
Volumen **operativo**: \(V_{\mathrm{op}}(\tau)=a(\tau)^3 V_\chi \ell_P^3\).

**Trenes (radiación).** Si el número de cuantos de tren \(N_\gamma\) en \(V_\chi\) se conserva y \(E\propto 1/\lambda_{\mathrm{op}}\propto a^{-1}\):

\[
n_{\gamma,\mathrm{op}}=\frac{N_\gamma}{V_{\mathrm{op}}}\propto a^{-3},
\qquad
\rho_\gamma(\tau)\;\propto\; n_{\gamma,\mathrm{op}}\langle E\rangle \;\propto\; a^{-4}.
\]

**Nudos (materia de tensión).** Si el número de nudos \(N_m\) en \(V_\chi\) se conserva y cada uno aporta una tensión típica \(\mathcal{T}\) (energia efectiva \(\propto\mathcal{T}c^2\) en el lenguaje del informe):

\[
n_{m,\mathrm{op}}\propto a^{-3},
\qquad
\rho_m(\tau)\;\propto\; n_{m,\mathrm{op}}\,\mathcal{T} \;\propto\; a^{-3}
\]

(si \(\mathcal{T}\) por nudo no escala con \(a\); si \(\mathcal{T}\) diluyera, habría que declararlo).

**Ecuación de estado efectiva (continuo):** con \(H:=\dot a/a\) en tiempo de ciclo (ver 4.3),

\[
\frac{d\rho}{d\tau}+3H(\rho+p)=0
\quad\Rightarrow\quad
p_\gamma=\tfrac13\rho_\gamma,\quad p_m=0
\]

reproduce \(a^{-4}\) y \(a^{-3}\). Esto **no** usa Einstein; solo continuidad + EOS.

### 4.3 Reloj de expansión

En tiempo discreto \(\tau\in\mathbb{N}\):

\[
H(\tau)\;=\;\frac{a(\tau+1)-a(\tau)}{a(\tau)}\,,
\qquad
\Gamma_{\mathrm{exp}}(\tau)\;:=\;H(\tau).
\]

(Convención: \(a>0\), \(H\) pequeño en la época tardía.)  
Ningún frente supera una celda por ciclo: \(\Gamma_{\mathrm{exp}}\) no autoriza señal \(>c\).

### 4.4 Ansatz de cierre D1 (un knob)

Definir densidades adimensionales midiendo \(\rho\) en unidades del vacío de red. Con \(2P_0/\rho_0=c^2\) (`Mecanica_red_disfenoides_v1`):

\[
\hat\rho_i(\tau)\;:=\;\frac{\rho_i(\tau)}{\rho_0}\,.
\]

**Ansatz (hipótesis pedagógica; D2c: no derivada del panal):**

\[
H(\tau)^2 \;=\; \kappa_H^2 \left(\hat\rho_\gamma(\tau)+\hat\rho_m(\tau)+\hat\rho_X(\tau)\right).
\]

(Notación v1.6: \(\kappa_H\) = knob de cierre cosmológico; **no** confundir con \(\kappa_{\mathrm{LF}}=0{,}2\,c^2\) del leapfrog en `elasticMesh`.)

| Símbolo | Rol | Regla de honestidad |
|---------|-----|---------------------|
| \(\kappa_H\) | Un solo factor \(\mathcal{O}(1)\) de empalme pedagógico | **Máximo un knob** (§16); libre tras D2d; no un knob por observable |
| \(\hat\rho_X\) | Sector extra (p. ej. “tardío”) | Por defecto \(\hat\rho_X=0\) en el modelo mínimo |
| \(P_0\), \(\rho_0\) | Vacío mecánico de la red | **No** identificar con \(T_{\mathrm{CMB}}\) ni con \(\rho_\Lambda\) |

**Modelo mínimo (v1.1):** \(\hat\rho_X=0\), \(\hat\rho_\gamma(a)=\hat\rho_{\gamma0}\,a^{-4}\), \(\hat\rho_m(a)=\hat\rho_{m0}\,a^{-3}\), \(a(\tau_0)=1\), y

\[
H(a)^2 \;=\; \kappa_H^2 \left(\hat\rho_{\gamma0}\,a^{-4}+\hat\rho_{m0}\,a^{-3}\right).
\]

Eso determina \(a(\tau)\) por recurrencia una vez fijados \((\kappa_H,\hat\rho_{\gamma0},\hat\rho_{m0})\) y \(a(0)\) o \(a(\tau_0)\).  
**No** predice esos tres números desde disfenoides; predice solo la *forma* dilución + cierre.

### 4.5 Compatibilidad con \(c\), F1, F6

| Requisito | Cómo se respeta en v1.1 |
|-----------|-------------------------|
| \(\dot x_v=0\) | \(a\) no mueve vértices; solo reescala lecturas |
| \(c=\ell_P/\Delta\tau\) | Vuelo comóvil \(\Delta\tau=\chi\); \(H\) no es velocidad de señal |
| Isotropía (F1/F6) | \(\hat\rho_i\) y \(a\) **escalares** homogéneos; sin eje preferente en el fondo |
| Un knob | Solo \(\kappa_H\) (más condiciones iniciales \(\hat\rho_{\gamma0},\hat\rho_{m0}\), como en ΛCDM hay \(\Omega_i\)) |

Las condiciones iniciales \(\hat\rho_{i0}\) son datos del “contenido” del universo efectivo, no un knob por canal SME. Si hiciera falta un \(\kappa_H(\omega)\) o \(\kappa_H(\hat n)\), la rama **falla** el criterio §16.

### 4.6 Qué queda abierto (D2 y espectro)

1. Derivar \(H^2=\kappa_H^2\hat\rho_{\mathrm{tot}}\) desde Eq. 6 / \(\psi\) — **no** (D2c); D1 = pedagogía.  
2. Calibrar \(\kappa_H\) y \(\hat\rho_{i0}\) — **v1.6 / D2d:** \(\kappa_H\) knob libre \(\mathcal{O}(1)\); no único desde panal; empalme con \(H_0\) = circular si se presenta como predicción.  
3. Incluir \(\hat\rho_X\) solo con regla de red, no por gusto.  
4. \(\Gamma_{\mathrm{int}}\) y \(\tau_{\mathrm{dec}}\) operativos; \(f_e(a)\) esquemática — no derivada de red.  
5. Espectro \(C_\ell\): programa P1–P5 (§5.13) + demo kernel (§5.14 / v1.8); **sello pedagogía**, no predicción.

---

## 5. Esbozo de desacoplo (lectura C)

### 5.1 Idea

En ΛCDM, el CMB se desacopla cuando la tasa de Thomson cae por debajo de la expansión. En TUEP, el análogo cualitativo es:

- **Acoplado:** trenes (luz) y nudos / excitaciones cargadas intercambian tensión a una tasa \(\Gamma_{\mathrm{int}}(\tau)\) (por celda o por volumen comóvil).  
- **Desacoplado:** \(\Gamma_{\mathrm{int}}(\tau) \ll \Gamma_{\mathrm{exp}}(\tau)\), donde \(\Gamma_{\mathrm{exp}}\) es una tasa asociada a \(\dot a/a\) (si \(a\) está definido).

Tras el desacoplo, los trenes libres **congelan** su patrón angular comóvil y solo sufren el rojo \(a(\tau_{\mathrm{obs}})/a(\tau_{\mathrm{dec}})\).

### 5.2 \(\Gamma_{\mathrm{int}}\) esquemático (v1.2)

Puente con el sector vectorial (`Maxwell_red_sector_vectorial_v1`): la carga \(\rho\) es **fuente / defecto** acoplada a nudos; los trenes son el modo radiativo. Aún **no** hay sección eficaz Thomson derivada. Se fija un análogo operativo:

\[
\Gamma_{\mathrm{int}}(\tau)
\;=\;
n_{e,\mathrm{op}}(\tau)\;\sigma_{\mathrm{eff}}\;c\,.
\]

| Símbolo | Significado | Regla de honestidad |
|---------|-------------|---------------------|
| \(n_{e,\mathrm{op}}\) | Densidad operativa de centros de scattering (fracción cargada de nudos) | \(n_{e,\mathrm{op}}=f_e\,n_{m,\mathrm{op}}\propto a^{-3}\) si \(f_e\) constante tras “recombinación” esquemática |
| \(\sigma_{\mathrm{eff}}\) | Sección eficaz efectiva | Unidades \(\ell_P^2\); **un** parámetro geométrico \(\hat\sigma=\sigma_{\mathrm{eff}}/\ell_P^2\), no un knob por multipolo |
| \(c\) | \(\ell_P/\Delta\tau\) | Sin superluminalidad |

**Recombinación esquemática (no BBN):** \(f_e(\tau)\) puede pasar de \(\sim 1\) (acoplado) a \(\ll 1\) (neutros) en un intervalo estrecho de \(a\). La forma logística declarada está en §5.7; física nuclear de red sigue **fuera** de alcance.

En unidades \(\ell_P=\Delta\tau=c=1\):

\[
\Gamma_{\mathrm{int}}(a)
\;=\;
f_e(a)\,n_{m0}\,a^{-3}\,\hat\sigma\,,
\]

con \(n_{m0}\) la densidad operativa de nudos a \(a=1\) en celdas\(^{-3}\).

### 5.3 Criterio de desacoplo y \(\tau_{\mathrm{dec}}\)

Con \(H(a)\) del ansatz D1 (§4.4) y \(\Gamma_{\mathrm{int}}(a)\) de §5.2:

\[
\tau_{\mathrm{dec}}
\;:\;
\Gamma_{\mathrm{int}}\big(a(\tau_{\mathrm{dec}})\big)
\;=\;
H\big(a(\tau_{\mathrm{dec}})\big)\,.
\]

**Profundidad óptica comóvil** (esquema, suma sobre ciclos):

\[
\eta(\tau_{\mathrm{obs}},\tau)
\;=\;
\sum_{\tau'=\tau}^{\tau_{\mathrm{obs}}-1}
\Gamma_{\mathrm{int}}(\tau')\,,
\qquad
\tau_{\mathrm{dec}}\;\approx\;\max\{\tau:\eta(\tau_{\mathrm{obs}},\tau)\sim 1\}
\]

(ambas definiciones coinciden en orden de magnitud si \(H\) y \(\Gamma_{\mathrm{int}}\) varían suavemente).

**Qué se obtiene:** un \(a_{\mathrm{dec}}\) y un rojo \(1+z_{\mathrm{dec}}=1/a_{\mathrm{dec}}\) *una vez* fijados \((\kappa_H,\hat\rho_{\gamma0},\hat\rho_{m0},n_{m0},\hat\sigma,f_e)\).  
**Qué no se obtiene:** \(T_{\mathrm{CMB}}\) en kelvin, ni \(C_\ell\), ni justificación de \(\hat\sigma\) desde \(\ell_P\).

### 5.4 Anisotropías (resumen; detalle §5.13)

Las arrugas \(\delta T/T\sim 10^{-5}\) tendrían que nacer de:

- fluctuaciones de densidad de nudos / \(\psi\) en \(\tau_{\mathrm{dec}}\), o  
- anisotropía residual de red (F1/F6) — esta última está **acotada** por el propio CMB y por SME; no puede ser el canal principal si supera cota.

Con D1 + §5.2–5.3 hay **procedimiento** para \(\tau_{\mathrm{dec}}\); los picos acústicos exigen el programa P1–P5 (§5.13) — **sin** \(C_\ell\) calculado en v1.7.

### 5.5 Mapa de trabajo D2 (microfundamento del ansatz \(H^2\))

Objetivo: justificar o refutar \(H^2=\kappa_H^2\hat\rho_{\mathrm{tot}}\) desde la mecánica de red.

| Etapa | Pregunta | Herramienta tentativo | Riesgo |
|-------|----------|----------------------|--------|
| D2a | ¿Existe una energía efectiva \(E[\psi]\) en un bloque de \(N\) celdas con \(\dot x_v=0\)? | **v1.3:** \(E_B\) = `elasticEnergy` (cinética + acoples); \(\hat\rho_\psi=E_B/(N\rho_0)\); nudos aparte | Contar doble bordes; no confundir con \(\mathcal{T}\) |
| D2b | ¿La dilución al reescalar lecturas con \(a\) reproduce continuidad \(d\rho+3H(\rho+p)=0\)? | **v1.4:** reglas R1–R3; nudos \(\propto a^{-3}\) OK; trenes \(a^{-4}\) solo con lectura \(E\propto a^{-1}\) | Modo fantasma / gauge; Eq.6 no conoce \(a\) |
| D2c | ¿Aparece \(H^2\propto\rho\) o más bien otra potencia / log? | **v1.5:** continuo Eq.6 / SG en \(\mathbf{k}=0\) ⇒ **no** Friedmann; D1 no teorema | Corte útil de rama “elástica⇒Friedmann” |
| D2d | ¿Un solo \(\kappa_H\) geométrico sale del panal? | **v1.6:** no; \(\kappa_H\) ≠ \(\kappa_{\mathrm{LF}}\); knob libre \(\mathcal{O}(1)\) | Confundir con acoplo leapfrog; \(\kappa_H(\omega)\) → fallo §16 |

**Lectura honesta:** D2 puede concluir que el ansatz D1 es solo pedagogía. Eso sería un resultado útil (corte de rama), no un fracaso del formalismo entero.

### 5.6 D2a · Energía efectiva \(E_B[\psi]\) en bloque fijo (v1.3)

**Pregunta.** ¿Existe una funcional de energía sobre un bloque comóvil de \(N\) celdas con \(\dot x_v=0\) que pueda alimentar \(\hat\rho\) en D1?

**Respuesta operativa (sí, como monitor del leapfrog).** En el kernel (`elasticMesh.elasticEnergy`), con Dirichlet en borde y aristas contadas una sola vez (\(j>i\)):

\[
E_B[\psi]
\;=\;
\sum_{i\in B^{\mathrm{int}}}
\frac12\bigl(\psi_i^{(\tau)}-\psi_i^{(\tau-1)}\bigr)^2
\;+\;
\sum_{\langle ij\rangle\subset B}
\frac14\,\kappa_{\mathrm{LF}}\,(\psi_j-\psi_i)^2\,.
\]

| Pieza | Lectura | Riesgo |
|-------|---------|--------|
| Término \(\propto(\Delta_\tau\psi)^2\) | “Cinética” discreta del esquema | No es \(E=\mathcal{T}c^2\) de nudos |
| Término \(\propto\kappa_{\mathrm{LF}}(\Delta_{\mathrm{cara}}\psi)^2\) | Acoplo cara–cara (Eq. 6) | Contar doble bordes si se suma mal |
| \(K_{\mathrm{eff}}=2P_0\) | Módulo de vacío (`Mecanica_red…`) | **No** entra como \(\sum\psi^2\) en este monitor |

Densidad adimensional en el bloque (unidades \(\ell_P=\Delta\tau=c=1\), \(V_{\mathrm{celda}}=1\)):

\[
\hat\rho_\psi(\tau)
\;:=\;
\frac{E_B[\psi]}{N\,\rho_0}\,,
\qquad
\rho_0=K_{\mathrm{eff}}=2P_0\,.
\]

**Dos sectores (no mezclar):**

| Sector | Origen de \(\hat\rho\) | Rol cosmológico tentativo |
|--------|----------------------|---------------------------|
| **Ondas / trenes** | \(E_B[\psi]\) arriba | Candidato a \(\hat\rho_\gamma\) si el paquete se diluye como radiación |
| **Nudos** | \(\sum_k\mathcal{T}_k\) vía \(E=\mathcal{T}c^2\) (`energyFromTension`) | Candidato a \(\hat\rho_m\); **no** sale de `elasticEnergy` |

**Hechos inmediatos (sin D2b aún):**

1. Vacío \(\psi\equiv0\) ⇒ \(E_B=0\). Un fondo cosmológico **no** puede ser “presión media \(P_0\)” reinterpretada como densidad: \(P_0\) es rigidez, no \(\rho_\Lambda\).  
2. Modo homogéneo estático \(\psi=\mathrm{const}\neq0\): el acoplo cara–cara se anula; la Eq. 6 homogénea no lo sostiene como fuente de expansión.  
3. \(E_B\) es gauge-sensible al conteo de bordes: para cosmología usar \(B\) grande con capa Dirichlet descartada, o periodizar el bloque.  
4. **D2a no deriva** \(H^2=\kappa_H^2\hat\rho\). Solo fija el numerador \(\hat\rho_\psi\) medible en simulación de red.

**Puente a D2b:** §5.9 — \(a\) no entra en la Eq. 6; la dilución es regla de *lectura* sobre \(E_B\) y \(V_{\mathrm{op}}\).

### 5.7 \(f_e(a)\) logística (input declarado)

Hasta que exista recombinación de red, se fija una curva **única** con tres parámetros de forma (no un knob por multipolo):

\[
f_e(a)
\;=\;
f_{\infty}
\;+\;
\frac{f_0-f_{\infty}}{1+\exp\bigl((a-a_\star)/w\bigr)}\,.
\]

| Símbolo | Rol | Honestidad |
|---------|-----|------------|
| \(f_0\) | Fracción “ionizada” temprana (\(\sim 1\)) | Input |
| \(f_{\infty}\) | Residuo tardío (\(\ll 1\); por defecto \(0\)) | Input |
| \(a_\star\) | Escala donde \(f_e\approx(f_0+f_{\infty})/2\) | Input; **no** predicción de \(z_{\mathrm{rec}}\) |
| \(w\) | Anchura en \(a\) | Input; \(w\to0^+\) ⇒ salto |

Con esto \(\Gamma_{\mathrm{int}}(a)\) de §5.2 queda completamente especificado una vez dados \((n_{m0},\hat\sigma,f_e)\).  
**Fallo §16:** si hiciera falta \(f_e(a,\ell)\) distinto por multipolo para “ajustar” \(C_\ell\), la rama queda descalificada.

### 5.8 Ejemplo numérico de \(\tau_{\mathrm{dec}}\) (pedagogía, no predicción)

Unidades \(\ell_P=\Delta\tau=c=1\). Elegir a propósito números **redondos** (no calibrados a Planck):

| Parámetro | Valor de juguete |
|-----------|------------------|
| \(\kappa_H\) | \(1\) |
| \(\hat\rho_{\gamma0}\) | \(0\) (época “materia-dominada” de juguete) |
| \(\hat\rho_{m0}\) | \(1\) |
| \(n_{m0}\) | \(10^{-2}\) |
| \(\hat\sigma\) | \(10^{2}\) |
| \(f_e\) | salto: \(f_e=1\) si \(a<a_\star=10^{-2}\), else \(0\) |

Entonces \(H(a)=\kappa_H\sqrt{\hat\rho_{m0}}\,a^{-3/2}=a^{-3/2}\) y, mientras \(f_e=1\),

\[
\Gamma_{\mathrm{int}}(a)=n_{m0}\,\hat\sigma\,a^{-3}=a^{-3}\,.
\]

Igualdad \(\Gamma_{\mathrm{int}}=H\):

\[
a^{-3}=a^{-3/2}
\quad\Rightarrow\quad
a_{\mathrm{dec}}=1
\quad(\text{en este juguete; inútil cosmología}).
\]

Con radiación \(\hat\rho_{\gamma0}=1\), \(\hat\rho_{m0}=0\): \(H=\kappa_H a^{-2}\), \(\Gamma_{\mathrm{int}}=n_{m0}\hat\sigma a^{-3}\) ⇒

\[
a_{\mathrm{dec}}=\frac{n_{m0}\hat\sigma}{\kappa_H}
\]

si \(f_e=1\) en esa época. P. ej. \(n_{m0}=10^{-3}\), \(\hat\sigma=10^{2}\), \(\kappa_H=1\) ⇒ \(a_{\mathrm{dec}}=10^{-1}\), \(1+z_{\mathrm{dec}}=10\).

**Lección:** el procedimiento \(\Gamma_{\mathrm{int}}=H\) **funciona** algebraicamente; los números reales exigen calibración no circular (o empalme declarado) y \(f_e(a)\) física. Este ejemplo **no** es \(z\sim 1100\).

### 5.9 D2b · Dilución bajo \(a(\tau)\) (v1.4)

**Pregunta.** Si \(E_B[\psi]\) existe (D2a), ¿el reescalado operativo con \(a\) reproduce \(d\rho+3H(\rho+p)=0\) — en particular \(\rho_\gamma\propto a^{-4}\) y \(\rho_m\propto a^{-3}\)?

**Hecho previo.** La Eq. 6 / leapfrog **no** contiene \(a(\tau)\). Los vértices están fijos; \(\psi_i(\tau)\) vive en la red comóvil. Por tanto \(a\) no puede “estirar” celdas: solo puede entrar como **regla de lectura** que convierte contadores de red en densidades operativas (§3).

Volumen operativo del bloque \(B\) de \(N\) celdas:

\[
V_{\mathrm{op}}(\tau)\;=\;a(\tau)^3\,N\,\ell_P^3
\qquad(\ell_P=1:\ V_{\mathrm{op}}=a^3 N).
\]

#### Tres reglas de lectura (declarar cuál se usa)

| Regla | Qué se fija | Densidad operativa | ¿Sale D0? |
|-------|-------------|--------------------|-----------|
| **R1 · Solo volumen** | \(E_B\) (o \(\sum\mathcal{T}\)) invariante en \(B\); \(\rho_{\mathrm{op}}=E/V_{\mathrm{op}}\) | \(\propto a^{-3}\) | Materia sí; radiación **no** (\(a^{-3}\)≠\(a^{-4}\)) |
| **R2 · Volumen + rojo de cuantos** | Número de trenes en \(B\) conservado; \(E_{\mathrm{cuanto,op}}\propto 1/\lambda_{\mathrm{op}}\propto a^{-1}\) (§3.4) | \(n_{\mathrm{op}}\propto a^{-3}\), \(\rho_\gamma\propto a^{-4}\) | Radiación sí **por definición** de §3.4 |
| **R3 · Rescalar \(\psi\)** | \(\psi_{\mathrm{op}}=a^{-\alpha}\psi_{\mathrm{lat}}\) para forzar potencia | Depende de \(\alpha\) | Gauge peligroso; **desaconsejado** salvo derivación |

#### Sector nudos (materia de tensión)

Con \(N_m\) nudos en \(B\) conservados y \(\mathcal{T}_k\) por nudo **independiente de \(a\)**:

\[
\rho_{m,\mathrm{op}}
\;=\;
\frac{\sum_k\mathcal{T}_k\,c^2}{V_{\mathrm{op}}}
\;\propto\; a^{-3}.
\]

Eso es **R1** y coincide con D0 / \(p_m=0\). No hace falta rojo extra.  
Si \(\mathcal{T}\) diluyera con \(a\), habría que declararlo: hoy **no**.

#### Sector trenes (ondas / \(E_B\))

Para un tren libre en \(B\), el leapfrog conserva aproximadamente \(E_B\) (monitor de §5.6; disipación numérica aparte). Entonces:

\[
\text{R1:}\quad
\rho_{\psi,\mathrm{op}}
\;=\;
\frac{E_B}{V_{\mathrm{op}}\,\rho_0}\,\rho_0
\;\propto\; a^{-3}.
\]

Eso **no** es \(\rho_\gamma\propto a^{-4}\). Conclusión dura:

> **El monitor \(E_B\) + solo volumen no justifica dilución de radiación.**  
> Hace falta R2: identificar cada cuanto de tren con energía operativa \(\propto\nu_{\mathrm{op}}\propto a^{-1}\).

R2 es exactamente la lectura **Onda / Energía de radiación** de §3.4, aplicada encima de D2a. Es **consistente** con D0, pero **no emerge** del leapfrog solo: es una regla de diccionario red↔operativo.

Forma compacta (R2):

\[
\rho_{\gamma,\mathrm{op}}
\;=\;
\frac{N_\gamma}{V_{\mathrm{op}}}\cdot\langle E\rangle_{\mathrm{op}}
\;=\;
\frac{N_\gamma}{a^3 N}\cdot\frac{E_\star}{a}
\;\propto\; a^{-4},
\]

donde \(E_\star\) es una energía de referencia a \(a=1\) (p. ej. proporcional a \(E_B/N_\gamma\) medido hoy). Continuidad con \(p=\rho/3\):

\[
\frac{d\rho_\gamma}{d\tau}+3H\Bigl(\rho_\gamma+\frac13\rho_\gamma\Bigr)=0
\quad\Leftrightarrow\quad
\rho_\gamma\propto a^{-4}.
\]

#### Qué queda falsable / abierto hacia D2c

| Resultado D2b | Lectura |
|---------------|---------|
| Nudos bajo R1 → \(a^{-3}\) | **OK** (contabilidad; no teorema dinámico de \(H\)) |
| Trenes bajo R1 → \(a^{-3}\) | **Choque** con D0 radiación; no usar R1 para fotones |
| Trenes bajo R2 → \(a^{-4}\) | **OK por diccionario**; pendiente: ¿un modo lento de red *deriva* R2? (D2c) |
| R3 con \(\alpha\) libre | **Fallo** si \(\alpha\) se ajusta por observable (§16) |

**Puente a D2c:** §5.10 — el numerador \(\hat\rho(a)\) no basta; falta (o no) la ligadura \(H^2\propto\rho\).

### 5.10 D2c · Continuo \(\mathbf{k}\to 0\): ¿sale \(H^2\propto\rho\)? (v1.5)

**Pregunta.** En el límite de longitudes de onda largas sobre el panal, ¿la dinámica de red impone una ligadura tipo Friedmann \(H^2=\kappa_H^2\hat\rho_{\mathrm{tot}}\)?

**Setup.** Fourier (o Bloch) sobre el grafo cara–cara; modo homogéneo \(\mathbf{k}=0\): \(\psi_i(\tau)=\bar\psi(\tau)\) (mismo valor en todas las celdas interiores). Escala operativa \(a(\tau)\) sigue siendo lectura externa (D2b): no es coordenada del leapfrog.

#### (i) Continuo lineal de la Eq. 6

Informe Apéndice C.1 (rama lineal / KG): a \(\lambda\gg\ell_P\),

\[
\partial_t^2\psi \;=\; c^2\nabla^2\psi
\qquad(\ell_P=\Delta\tau=c=1:\ \partial_\tau^2\psi=\nabla^2\psi).
\]

En \(\mathbf{k}=0\), \(\nabla^2\bar\psi=0\), luego

\[
\partial_\tau^2\bar\psi \;=\; 0
\quad\Rightarrow\quad
\bar\psi(\tau)=A+B\tau.
\]

- \(A\): offset de presión homogéneo — **no** fuente de expansión (D2a: acoplo cara–cara nulo).  
- \(B\tau\): deriva lineal no acotada — inestable / no física como cosmología; se descarta con CI \(\partial_\tau\bar\psi=0\).  

**No aparece** \(\dot a\), ni \(H^2\), ni \(\hat\rho\).

#### (ii) Rama no lineal (sine-Gordon homogéneo)

Misma C.1 con término \(-\omega_0^2\sin\psi\): el modo homogéneo es un **péndulo**

\[
\partial_\tau^2\bar\psi+\omega_0^2\sin\bar\psi=0,
\]

oscilaciones (o libraciones) de \(\bar\psi\), **no** una escala \(a(\tau)\) con \(H^2\propto\rho\). Identificar \(a\) con \(\bar\psi\) sería R3 disfrazado.

#### (iii) Gravedad local (Eq. 13–14) ≠ Friedmann

El pozo de subpresión / \(\Phi\) newtoniano es una **ligadura elíptica** local (\(\nabla P_{\mathrm{esp}}\), lab \(G_{\mathrm{eff}}\)). Cosmología pediría una ligadura **global** entre expansión homogénea y densidad media. Con \(\dot x_v=0\) no hay “radio del universo” geométrico que acelere; \(a\) no es grado de libertad del Hamiltoniano de red lineal.

#### (iv) Qué sí sale a \(\mathbf{k}\to 0\)

| Objeto | ¿Emergente de Eq. 6 / continuo? |
|--------|----------------------------------|
| Propagación \(\omega\approx c|\mathbf{k}|\) | Sí (óptica / F1) |
| Conservación aproximada de \(E_B\) (trenes libres) | Sí (monitor) |
| Continuidad \(d\rho+3H(\rho+p)=0\) | Solo tras fijar lecturas R1/R2 y definir \(H=\dot a/a\) (D2b) |
| \(H^2=\kappa_H^2\hat\rho\) | **No** |

#### Veredicto D2c (corte útil)

> **D1 no es teorema de la mecánica elástica de red.**  
> Es un **ansatz de cierre pedagógico** (un knob \(\kappa_H\)) para hablar de \(\tau_{\mathrm{dec}}\) con un \(H(a)\) explícito.  
> Afirmar “Friedmann desde disfenoides” vía Eq. 6 / C.1 es **falso** a este orden.

Eso **no** tumba \(a(\tau)\), D0, \(\Gamma_{\mathrm{int}}\) ni la cota CMB: tumba la pretensión de microfundamento elástico de D1. Una derivación futura exigiría ingredientes **fuera** de la onda lineal (p. ej. gas de defectos + ligadura global nueva, o gravedad emergente no local) — programa distinto, no v1.5.

**Puente a D2d:** §5.11 — ¿hay un \(\kappa_H\) geométrico único, o knob libre?

### 5.11 D2d · ¿Un \(\kappa_H\) geométrico? (v1.6)

**Pregunta.** Aunque D1 no sea teorema, ¿el panal fija un valor preferido \(\kappa_H=\mathcal{O}(1)\) para demos (p. ej. cociente de momentos / \(\rho_0\))?

#### Dos kappas distintos (no mezclar)

| Símbolo | Dónde vive | Qué fija | ¿Derivado? |
|---------|------------|----------|------------|
| \(\kappa_{\mathrm{LF}}\) | Eq. 6 / `couplingFromMeanDegree` | Estabilidad CFL del leapfrog (\(\approx 0{,}2\,c^2\)) | Calibración numérica del panal, **no** cosmología |
| \(\kappa_H\) | Ansatz D1 \(H^2=\kappa_H^2\hat\rho\) | Reloj de expansión pedagógico | **No** (D2c); D2d pregunta si al menos hay *candidato* geométrico |

Identificar \(\kappa_H:=\kappa_{\mathrm{LF}}\) o \(\kappa_H:=\sqrt{K_{\mathrm{eff}}/\rho_0}=c\) es **abuso**: el primero es acoplo local de grafo; el segundo ya es \(1\) en unidades TUEP y no relaciona \(H\) con \(\hat\rho\).

#### Candidatos tentativos y por qué fallan como “teorema”

| Candidato | Idea | Objeción |
|-----------|------|----------|
| \(\kappa_H=1\) | Unidades naturales | Convención, no derivación; equivalente a absorber \(\kappa_H\) en la definición de \(\hat\rho\) |
| \(\kappa_H\sim 1/\langle\mathrm{deg}\rangle\) | Grado medio BCC/disfenoides (\(\sim 4\)) | Ad hoc; no aparece en la ligadura \(H^2\)–\(\rho\) (que no existe en Eq. 6) |
| \(\kappa_H\sim\sqrt{G_{\mathrm{eff}}\rho_0}\) estilo lab \(G_{\mathrm{eff}}\) | Empalme con gravedad local | Circular / escala distinta (pozo local ≠ fondo cosmológico); multiplica huecos del lab CONST |
| Ajuste a \(H_0\) observado | Empalme fenomenológico | **Permitido** solo si se declara circular; **no** predicción |

#### Veredicto D2d

> **No hay \(\kappa_H\) geométrico único salido del panal a este orden.**  
> \(\kappa_H\) queda **knob libre \(\mathcal{O}(1)\)** del ansatz pedagógico D1.  
> Convención de demos: \(\kappa_H=1\) en unidades \(\ell_P=\Delta\tau=c=1\), con \(\hat\rho_{i0}\) como datos de contenido.  
> Fallo §16 si \(\kappa_H=\kappa_H(\omega)\), \(\kappa_H(\ell)\) o \(\kappa_H(\hat n)\).

### 5.12 Balance del mapa D2 (cierre de programa v1.6)

| Etapa | Resultado | Implicación |
|-------|-----------|-------------|
| D2a | \(E_B[\psi]\) medible; nudos \(\mathcal{T}\) aparte | Numerador de \(\hat\rho\) existe |
| D2b | R1 ⇒ \(a^{-3}\); radiación necesita R2 | Dilución ≠ automática del leapfrog |
| D2c | \(\mathbf{k}=0\) ≠ \(H^2\propto\rho\) | D1 **no** teorema elástico |
| D2d | \(\kappa_H\) libre; ≠ \(\kappa_{\mathrm{LF}}\) | Un knob declarado, no “constante de red” |

**Qué sigue en pie:** \(a(\tau)\), D0, lecturas R1/R2, \(\Gamma_{\mathrm{int}}\to\tau_{\mathrm{dec}}\), cota CMB/F1/F6.  
**Qué es pedagogía:** \(H(a)\) vía D1 + \(\kappa_H\).  
**Qué falta (fuera de D2):** (1) ligadura global *nueva* si se quiere microfundar \(H\); (2) \(f_e\) de red; (3) perturbaciones / \(C_\ell\) — mapa en §5.13.

### 5.13 Programa de perturbaciones hacia \(C_\ell\) (v1.7)

**Estatus.** Esbozo de *qué haría falta* para un espectro de potencias. **No** hay \(C_\ell\) numérico, ni ajuste a Planck, ni afirmación de picos acústicos TUEP.

#### Variables en la red (comóvil)

| Campo | Símbolo | Lectura |
|-------|---------|---------|
| Contraste de nudos | \(\delta_m=\delta n_m/\bar n_m\) | Sobre bloque \(B\) o celda gruesa |
| Contraste de trenes / intensidad | \(\delta_\gamma\) | Fracción de \(E_B\) o conteo de cuantos en \(B\) |
| Velocidad relativa efectiva | \(\mathbf{v}\) | Flujo de trenes / deriva de nudos en índices de red (≤ 1 celda/ciclo) |
| Temperatura operativa | \(\delta T/T\sim\tfrac14\delta_\gamma\) (R2) | Solo tras diccionario onda; no kelvin SI |

Fondo homogéneo: \((a(\tau),H_{\mathrm{ansatz}},f_e)\) de capas previas. Perturbaciones = campos en índices de celda con \(\dot x_v=0\).

#### Cielo de última dispersión

En \(\tau_{\mathrm{dec}}\) (criterio §5.3), los trenes libres congelan un mapa comóvil sobre la 2-esfera de caminos de longitud \(\chi_{\mathrm{dec}}\) (en celdas) desde el observador. El rojo posterior \(1/a\) reescala \(\nu\), no el patrón angular comóvil a leading order (lectura C).

Multipolos: expandir \(\delta T(\hat n)/T\) en \(Y_{\ell m}\) sobre esa esfera. Eso define \(C_\ell\) **si** existe \(\delta T(\hat n)\) — hoy no calculado.

#### Cadena mínima P1–P5

| Paso | Contenido | Dependencias | Estado |
|------|-----------|--------------|--------|
| **P1** | CI de \(\delta_m,\delta_\gamma\) en una época temprana (p. ej. gas gaussiano en celdas gruesas) | Sin inflación TUEP: CI = **input** declarado | **v1.8** demo anillo |
| **P2** | Evolución acoplada trenes↔nudos mientras \(\Gamma_{\mathrm{int}}\gg H\) (fluido efectivo) | \(\hat\sigma\), \(f_e\), EOS; \(c_s\) juguete | **v1.8** acústica Fourier |
| **P3** | Desacoplo: proyectar \(\delta_\gamma(\tau_{\mathrm{dec}})\) → mapa | \(\tau_{\mathrm{dec}}\) / \(a_{\mathrm{dec}}\) | **v1.8** \(\delta T/T=\delta_\gamma/4\) |
| **P4** | Transferencia a \(C_\ell\) | P3; anillo 1D ≠ esfera | **v1.8** \(C_\ell\) de anillo |
| **P5** | Contraste / cota eje de malla | Un solo juego de knobs | **v1.8** chequeo; no victoria §16 |

**Picos acústicos.** En ΛCDM salen del horizonte de sonido antes de \(\tau_{\mathrm{dec}}\). En red haría falta un \(c_s\) efectivo del fluido trenes+nudos (P2). **No** se inventa aquí un \(c_s(\ell)\).

#### Cotas y no-resultados (honestidad)

| Afirmación | ¿Permitida en v1.7? |
|------------|---------------------|
| Isotropía CMB acota eje de malla (F1/F6) | **Sí** (lectura A; ya operativa) |
| \(\ell_{\max}\) grosero \(\sim\chi_{\mathrm{horizon}}\) (celda = 1) | Solo como *escala de corte discreta* cualitativa; **no** predicción de \(C_\ell\) |
| “TUEP predice el primer pico en \(\ell\sim 220\)” | **No** |
| Ajustar P1–P4 con un knob por multipolo | **Fallo** §16 |
| Anisotropía de red como canal principal de \(\delta T/T\sim10^{-5}\) | **No** si supera cota SME/CMB |

#### Relación con D1 pedagógico

P2–P4 pueden *usarse* con \(H_{\mathrm{ansatz}}\) (D1) para demos de código. Eso **no** convierte D1 en teorema (D2c).

### 5.14 Demo numérica P1–P5 (v1.8)

**Implementación:** `simulations/tuep-kernel/src/cosmosPerturb.js` · `runPerturbDemo` · tests `cosmos-perturb.test.js`.  
**Sello:** `COSMOS_PERTURB_STATUS.seal = "PEDAGOGIA"`.

| Pieza | Qué hace el código |
|-------|-------------------|
| Fondo | `hubbleAnsatz`, `gammaInt`, `feLogistic`, `findADec` |
| P1 | `seedGaussianRing(n)` — CI gaussianas, media nula |
| P2 | `evolveTightCoupling` — oscilador \(\delta''+c_s^2 k^2\delta=0\) en DFT |
| P3 | `projectDecoupling` — \(\delta T/T=\delta_\gamma/4\) |
| P4 | `ringPowerSpectrum` — \(C_\ell\) del **anillo 1D** (no HEALPix / no Planck) |
| P5 | `contrastChecks` — RMS; falla si `ampMesh` domina sobre cota |

**Límites declarados:** anillo ≠ esfera; \(c_s=1/\sqrt{3}\) de juguete; CI sin inflación; \(H\) de D1 pedagógico.  
**No afirmar:** “TUEP reproduce los picos acústicos”.

```bash
cd simulations/tuep-kernel && npm test
# o: node -e "import { runPerturbDemo } from './src/index.js'; console.log(runPerturbDemo())"
```

#### Fuera de v1.8

- Esfera 2D / HEALPix; polarización E/B.  
- Ligadura global post-elástica para microfundar \(H\).  
- \(f_e\) desde física nuclear de red.

---

## 6. Relación con el Presente Global

El índice \(\tau\in\mathbb{N}\) ya es una foliación privilegiada. Eso:

- **Ayuda** a hablar de un “cielo de última dispersión” simultáneo.  
- **Obliga** a que Lorentz efectivo (F6) oculte el marco a escalas de lab y de CMB isótropo.

Cosmología de red **no** sustituye F6: la presupone en el régimen observado.

---

## 7. Criterios de fallo de esta rama

1. Imposibilidad de definir \(a(\tau)\) operativo sin \(\dot x_v\neq 0\) ni romper \(c\).  
2. Necesidad de un eje de malla con anisotropía CMB/SME por encima de cota.  
3. Identificación forzada \(P_0\equiv T_{\mathrm{CMB}}\) o \(P_0\equiv\rho_\Lambda\).  
4. (Más adelante) Predicción diferencial de \(C_\ell\) o de \(T_0\) **falsa** frente a Planck/WMAP tras fijar reglas.  
5. Necesidad de \(\hat\sigma(\ell)\) o \(\kappa_H(\omega)\) distintos por canal para “ajustar” el cielo.  
6. Presentar D1 como teorema de Eq. 6 / continuo elástico (cortado en D2c / v1.5).  
7. Presentar \(\kappa_H\) como constante geométrica única del panal (cortado en D2d / v1.6).

---

## 8. Estado y próximos pasos

| Paso | Contenido | Estado (2026-12-07) |
|------|-----------|---------------------|
| 1 | CMB como cota de isotropía | Ficha wiki `cmb-cosmologia-red` |
| 2 | Definición de \(a(\tau)\) y \(L=a\,\chi\,\ell_P\) | **v1** |
| 3 | \(\Gamma_{\mathrm{int}}=n_e\sigma_{\mathrm{eff}}c\) + criterio \(\tau_{\mathrm{dec}}\) | **v1.2** (esquemático) |
| 4 | Dilución D0 + ansatz D1 \(H^2=\kappa_H^2\hat\rho\) | **v1.1** (D1 = pedagogía tras D2c–d) |
| 5 | Mapa D2a–D2d | **v1.2** programa |
| 6 | D2a: \(E_B[\psi]\) + \(\hat\rho_\psi\) + dos sectores | **v1.3** |
| 7 | \(f_e(a)\) logística (input) + ejemplo \(\tau_{\mathrm{dec}}\) | **v1.3** |
| 8 | D2b: dilución R1/R2/R3; \(a^{-4}\) solo con R2 | **v1.4** |
| 9 | D2c: \(\mathbf{k}\to0\) **no** da \(H^2\propto\rho\) | **v1.5** |
| 10 | D2d: \(\kappa_H\) knob libre; ≠ \(\kappa_{\mathrm{LF}}\) | **v1.6** |
| 11 | Balance D2a–d | **v1.6** (mapa cerrado) |
| 12 | Programa perturbaciones P1–P5 hacia \(C_\ell\) | **v1.7** mapa |
| 13 | Demo numérica P1–P5 (anillo, sello PEDAGOGÍA) | **v1.8** |
| 14 | Esfera 2D / \(f_e\) de red / ligadura post-elástica | Abierto |

**No afirmar:** “TUEP explica el CMB”, “Thomson desde \(\ell_P\)”, “Friedmann desde disfenoides”, “\(\kappa_H\) del panal”, ni “predicción de \(C_\ell\) / picos”.  
**Sí afirmar:** \(a\), D0, R1/R2, \(E_B\), \(\Gamma_{\mathrm{int}}\to\tau_{\mathrm{dec}}\); D1+\(\kappa_H\) = pedagogía; D2 cerrado; demo P1–P5 auditable en kernel.

---

## Referencias internas

- Wiki: `wiki/contraste/cmb-cosmologia-red.md` · apartado 12 §3.8.  
- Informe Científico General §15–16; Informe árbitro §6.  
- Mecánica de red: `Mecanica_red_disfenoides_v1.md` (\(\psi=P-P_0\), \(\dot x_v=0\); `elasticEnergy`).  
- Maxwell de red: `Maxwell_red_sector_vectorial_v1.md` (carga como fuente; sin \(\sigma_T\) derivada).  
- Kernel: `elasticMesh.js` (`elasticEnergy`); `cosmosPerturb.js` (`runPerturbDemo`, P1–P5).
