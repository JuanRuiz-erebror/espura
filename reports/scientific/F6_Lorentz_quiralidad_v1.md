# F6 · Lorentz efectivo, marco de red y quiralidad Kuhn (v1)

| Campo | Valor |
|-------|--------|
| Proyecto | **Espura** / formalismo **TUEP** |
| Estatus | **Hipótesis formalizada** — no validación empírica |
| Fecha | 2026-12-01 |
| Prueba | F6 (marco de reposo / unidireccionalidad de $c$) |
| Predicciones | **P6** · **P6b** · **P6c** |
| Relacionado | P3 (F1) · dispersión 3D · Prop. 2 del informe v3.1 |

---

## 1. El hueco, sin maquillaje

Una red de vértices fijos define, ontológicamente, un **marco preferente**: el de las celdas en reposo. La relatividad especial (SR) niega que ese marco sea detectable por experimentos locales. Ahí está la amenaza F6.

Matiz obligado: la velocidad de la luz **de ida** no se mide sin una convención de sincronización de relojes. Una teoría tipo «Lorentz con éter» que reproduzca exactamente la cinemática de ida-y-vuelta de SR es, en esa clase de tests, **empíricamente equivalente** a SR. Por tanto F6 **no** se cierra con un único experimento de «$c$ de ida».

La pregunta operativa es otra:

> ¿Quedan **efectos físicos de dirección** (anisotropía, birrefringencia, coeficientes tipo SME, quiralidad de red) por encima de las cotas, o la dinámica de disfenoides los oculta hasta $\mathcal{O}((\ell_P/\lambda)^{2})$?

---

## 2. Tres capas del problema

| Capa | Contenido | Estado v1 |
|------|-----------|-----------|
| Ontológica | Existe un marco de red | Afirmada por axiomas (no negociable en TUEP) |
| Cinemática efectiva | Observables locales = SR a $\lambda\gg\ell_P$ | **Hipótesis P6** (a demostrar en detalle fino) |
| Firmas residuales | Anisotropía / quiralidad / LIV impar | Acotadas por P6b–P6c + F1/F2 |

El criterio de rechazo del informe §14 («demostrar que ningún marco es compatible…») es correcto pero **casi no operativa**. Aquí se sustituye por umbrales falsables.

---

## 3. Mecanismo de emergencia (esquema)

### 3.1 Continuo isótropo

Con acoplos $W(\mathbf{d})=W(-\mathbf{d})$ (nota dispersión 3D), $\omega(\mathbf{k})=\omega(-\mathbf{k})$ y el límite $k\ell_P\to 0$ es una onda isótropa a orden $k^{2}$. Las correcciones empiezan en $(k\ell_P)^{2}$ y anisotropías cuárticas — las mismas que P3.

### 3.2 Frenado mecánico (Prop. 2)

Un patrón que se traslada a velocidad $v$ respecto a la red gasta presupuesto de actualización por ciclo:

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}.
$$

Eso reproduce la dilatación de relojes **sin** dimensión temporal. Es el puente cinemático SR ↔ red: los relojes reales marcan menos ciclos; el Presente Global $\tau$ sigue común.

### 3.3 Sincronización

Cualquier protocolo de Einstein sobre la red mide $c$ de ida-y-vuelta. Mientras P3/P6 mantengan isotropía de ida-vuelta bajo la cota F1, el «viento de éter» clásico queda oculto. F6 colapsa operativamente a **F1 + ausencia de firmas direccionales**.

---

## 4. Quiralidad del panal de Kuhn

El disfenoides tetragonal admite imágenes especulares. La división de Kuhn de un cubo en 6 tetraedros es **centrosimétrica** si se toman ambos enantiómeros en el empaquetado estándar del panal: el conjunto de vectores de arista/cara es estable bajo $\mathbf{d}\to-\mathbf{d}$.

Definimos un orden de quiralidad de celda (esquema):

$$
\chi=\frac{N_L-N_R}{N_L+N_R}\in[-1,1]
$$

($N_L,N_R$: conteos de enantiómeros en un volumen de coarse-graining).

**Hipótesis de panal equilibrado (adoptada en v1):**

$$
\chi=0
\qquad\text{(P6c · sector geométrico)}
$$

en el estado de vacío / red sin defecto topológico macroscópico.

Si $\chi\neq 0$ (crecimiento sesgado, defecto cosmológico, borde), pueden aparecer términos **impares** en la dispersión / birrefringencia circular de orden

$$
\delta\sim |\chi|\,\Bigl(\frac{\ell_P}{\lambda}\Bigr)^{n},\quad n\ge 1.
$$

Eso reabre la rama B de la nota de dispersión 3D.

---

## 5. Predicciones operativas

### P6 — Lorentz efectivo a baja energía

Para todo observable local construido con longitudes $\lambda\gg\ell_P$ (óptica, átomos, LIGO), la cinemática efectiva es la de SR hasta correcciones

$$
\varepsilon_{\mathrm{L}}\;\lesssim\;A_L\left(\frac{\ell_P}{\lambda}\right)^{2}
\qquad\text{(P6)}
$$

con $A_L=\mathcal{O}(1)$. En óptico ($\lambda\sim 1\,\mu\mathrm{m}$): $\varepsilon_L\sim 10^{-58}$ — indetectable.  
**Equivalencia operativa con P3** en el sector electromagnético de ida-vuelta.

### P6b — Sin eje absoluto medible hoy

Coeficientes de violación de Lorentz tipo SME / anisotropía direccional ligados al marco de red cumplen

$$
|c_{\mu\nu\ldots}|_{\mathrm{lab}}\;\le\;\text{cotas experimentales vigentes}
\quad\text{y, bajo P6,}\quad
\sim\bigl(\ell_P/\lambda_{\mathrm{exp}}\bigr)^{2}
\qquad\text{(P6b)}
$$

**Umbral de fallo:** cualquier coeficiente direccional confirmado $\gtrsim 10^{-17}$–$10^{-20}$ (según canal; citar refs SME ante comité) **no** absorbible en un marco local ⇒ tensión grave con P6/P6b.

En la práctica, el test F6 **se ejecuta con los mismos aparatos que F1/F2**, no con un mito de «$c$ de ida».

### P6c — Quiralidad nula en vacío

$$
|\chi|_{\mathrm{vacío}}\;=\;0
\quad\Rightarrow\quad
\text{sin LIV impar / birrefringencia circular de red a LO.}
$$

**Fallo de P6c:** medida de birrefringencia cósmica o de lab atribuible a quiralidad de espacio con $|\chi|$ incompatible con cero tras restar materia/astrofísica; o demostración matemática de que el panal de Kuhn **no puede** equilibrar enantiómeros en $\mathbb{R}^{3}$ sin defecto (entonces hay que cambiar la geometría o aceptar rama B).

---

## 6. Qué F6 **no** pide (anti-trampas)

1. No pedir un experimento de $c$ solo de ida como veredicto.  
2. No declarar «Lorentz demostrado desde la red» — solo **efectividad** acotada.  
3. No confundir Prop. 2 (relojes) con una derivación completa del grupo de Poincaré sobre campos cuánticos.  
4. No usar la equivalencia éter-Lorentz como escudo eterno: P6b obliga a mirar cotas SME / dirección.

---

## 7. Semáforo F6 tras esta nota

| Antes | Ahora |
|-------|--------|
| Amenaza abierta sin umbral | P6/P6b/P6c con números de orden y reglas de fallo |
| Riesgo de no falsabilidad | Falsación operativa vía F1 + SME + quiralidad |
| «Demostrar inexistencia de marco» | «Exhibir firma de marco o de $\chi\neq 0$ por encima de cota» |

F6 sigue siendo el punto **más duro** del programa: la ontología afirma el marco; la física efectiva debe ocultarlo. Esta nota no cierra el problema matemático fino (derivar Poincaré desde el panal); fija el **contrato experimental**.

---

## 8. Programa de trabajo restante (honesto)

1. Demostración (o contraejemplo) de $\chi=0$ estable en el panal de Kuhn 3D.  
2. Cálculo de $A_L$ desde geometría de aristas $a{:}a{:}a\sqrt{2}$.  
3. Diccionario explícito TUEP ↔ coeficientes SME (qué operador de red mapea a qué $c_{\mu\nu}$).  
4. Simulación de reloj en movimiento sobre malla (Prop. 2 numérica).

Hasta (1)–(3), P6 es **hipótesis de emergencia**, no teorema.

---

## 9. Reglas de fallo (resumen)

| Señal | Consecuencia |
|-------|----------------|
| $\Delta c/c$ o SME direccional $\gtrsim$ cota lab | Fallo P6/P6b |
| Birrefringencia / LIV impar con $\chi\neq 0$ | Fallo P6c; abrir rama B |
| Solo cinemática SR exacta para siempre, sin resto | F6 deja de discriminar; el peso cae en F1–F5 y en coherencia interna |
| Imposibilidad matemática de $\chi=0$ + isotropía emergente | Criterio §14 activable → analogía pedagógica |

---

*Espura / TUEP · F6_Lorentz_quiralidad_v1 · hipótesis formalizada.*
