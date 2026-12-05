# Ruta Lorentz efectivo + unificación por $\sigma_{ij}$ (v1)

| Campo | Valor |
|-------|--------|
| Proyecto | Formalismo **TUEP** / **TUPS** (investigación independiente) |
| Estatus | **Hipótesis formalizada** — no validación empírica |
| Fecha | 2026-12-02 |
| Anclas | §10 · §12 · §15–16 del informe v3.1; F1/F2/F6; P1–P3 · P6–P6c |
| Relacionado | `F6_Lorentz_quiralidad_v1` · `Dispersion_3D_red_disfenoides_v1` · `Predicciones_diferenciales_TUEP_v1` · `Mecanica_red_disfenoides_v1` (ψ / Eq. 6; no cierra Lorentz 3D) |

---

## 1. Tesis en una frase

TUEP **no** postula Lorentz como simetría fundamental de la red; postula una red rígida de disfenoides y exige que, a $\lambda\gg\ell_P$, la cinemática efectiva sea la de la relatividad especial (SR) hasta correcciones $O((\ell_P/\lambda)^2)$, mientras las cuatro fuerzas son **regímenes locales** del mismo tensor $\sigma_{ij}$. Homogeneidad de la malla ≠ isotropía continua; la isotropía debe **emerger**.

---

## 2. Separación de capas (coherencia ontológica)

| Capa | Contenido | Lorentz / isotropía | Unificación |
|------|-----------|---------------------|-------------|
| Ontológica | Vértices fijos; disfenoides; Presente Global $\tau$ | Marco de red **afirmado** | Una sola sustancia |
| Geométrica | Panal Kuhn/BCC; centrosimetría; $\chi=0$ | Simetría **discreta** + inversión $\mathbf{d}\to-\mathbf{d}$ | Caras/aristas compartidas |
| Dinámica de vacío | Acoplos $W(\mathbf{d})=W(-\mathbf{d})$; onda lineal | $\omega(\mathbf{k})=\omega(-\mathbf{k})$; LIV lineal **excluido** | $\sigma$ en reposo equilibrado |
| Efectiva ($\lambda\gg\ell_P$) | Continuo tipo onda / sine-Gordon | Lorentz **efectivo** (P6) | Medios efectivos isótropos |
| Excitada / local | Nudos, dipolos, $\nabla P$, $h_{+}/h_{\times}$ | Rompen isotropía **localmente** (como cualquier campo) | Cuatro regímenes de $\sigma_{ij}$ |

**Congruencia clave.** Que un nudo o un tren dipolar elija una dirección **no** contradice Lorentz del vacío, igual que un cable con corriente no «rompe» SR. Lo que contradiría SR es que el **vacío homogéneo** prefiera un eje de laboratorio por encima de cota.

---

## 3. Justificaciones teóricas en puntos críticos

### 3.1 Homogeneidad ≠ isotropía (cristal BCC)

**Hecho geométrico.** El panal de disfenoides tetragonales generado por BCC/Kuhn es **homogéneo** (misma celda en todas partes) y **anisótropo a escala de red**: el grupo puntual es cúbico discreto, no $SO(3)$. Orientaciones «arriba/abajo» de tetraedros **no** promedian a isotropía continua; dejan ejes preferentes (aristas del cubo, diagonales).

**Consecuencia.** La intuición «al final todo se vuelve isótropo por empaquetado» es **falsa** a escala $\ell_P$. Solo el límite de onda larga + dinámica puede ocultar esos ejes.

### 3.2 Centrosimetría $\Rightarrow$ sin LIV lineal (lema)

Bajo acoplos bidireccionales invariantes por inversión ($\mathbf{d}\to-\mathbf{d}$ con los mismos pesos),

$$
\Lambda(\mathbf{k})=\sum_m W_{0m}\bigl(1-\cos(\mathbf{k}\cdot\mathbf{d}_m)\bigr)
=\Lambda(-\mathbf{k}),
$$

luego $\omega(\mathbf{k})=\omega(-\mathbf{k})$. El desarrollo de baja energía solo admite **potencias pares** de $k$:

$$
\omega(\mathbf{k})=c|\mathbf{k}|\Bigl(
1-\tfrac{\alpha}{2}(\ell_P k)^{2}
+\beta\,\ell_P^{2}\frac{k_x^{4}+k_y^{4}+k_z^{4}}{k^{2}}+\cdots
\Bigr).
$$

- Término $k^{2}$: isótropo (contribuye a $c$ efectiva / dispersión cuadrática → P1/P3).
- Términos cuárticos anisótropos: firma de cristal; deben quedar bajo cotas F1/SME (P6b).

**Estatus.** Lema de paridad: **teorema** bajo las hipótesis de la nota de dispersión 3D. Coeficiente $A_*$ / $\beta$ desde aristas $a{:}a{:}a\sqrt{2}$: **pendiente de cálculo fino**.

### 3.3 Quiralidad nula en vacío (P6c)

El disfenoides admite enantiómeros. El panal de Kuhn estándar, con ambos enantiómeros equilibrados, es centrosimétrico: $\chi=(N_L-N_R)/(N_L+N_R)=0$ en vacío.

- $\chi=0$ $\Rightarrow$ sin LIV impar / birrefringencia circular de red a leading order.
- $\chi\neq 0$ (defecto, borde, sesgo cosmológico) reabre rama B (términos impares).

**Estatus.** Hipótesis geométrica adoptada (P6c); estabilidad dinámica de $\chi=0$ en 3D: **programa abierto**.

### 3.4 Dilatación de relojes (Prop. 2) y puente sine-Gordon

**Esquema operativo (informe §12):** presupuesto de ciclo en cuadratura

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}.
$$

**Justificación más fuerte (Apéndice C.1 / wiki 09):** el límite continuo de la dinámica 1D (Eq. 6) es sine-Gordon / Klein–Gordon no lineal, **covariante** bajo Lorentz con velocidad límite $c$. Los solitones de esa ecuación exhiben exactamente el factor $\sqrt{1-v^{2}/c^{2}}$ en oscilaciones internas.

**Congruencia.** Prop. 2 no es «magia pitagórica» aislada: es el **síntoma** esperado si el continuo efectivo es covariante.  
**Hueco.** Falta: (i) demostrar emergencia de esa covarianza en la red **3D** de disfenoides; (ii) contracción de longitudes, composición de velocidades, transformación de campos.

### 3.5 Unificación por $\sigma_{ij}$ sin romper el vacío isótropo

Proposición 1 (informe §10): las cuatro fuerzas = sectores del mismo $\sigma_{ij}$.

| Régimen | Polarización / topología | ¿Rompe isotropía del vacío? |
|---------|--------------------------|-----------------------------|
| Fuerte (nudo $\beta\sin\Theta$) | Topológica, local | No: defecto local |
| EM (dipolo transversal) | Vectorial, propagante | No: excitación; vacío sin dipolo medio |
| Débil (reconfiguración) | Cambio de clase de nudo | No: proceso local |
| Gravedad ($\nabla P$ + $h_{+}/h_{\times}$) | Escalar + cuadrupolo | Gradiente/onda = perturbación; vacío basal $P_0$ isótropo por hipótesis |

**Justificación teórica mínima.** Un tensor simétrico $\sigma_{ij}$ sobre una red centrosimétrica admite descomposición en traza ($P$), traceless simétrica ($h_{+},h_{\times}$) y, con una variable auxiliar de flujo por caras, sector vectorial (EM). Eso es **álgebra de representaciones** bajo el grupo puntual de la red + límite continuo isótropo — coherente como organización; **no** deriva aún $U(1)\times SU(2)\times SU(3)$ ni constantes de acoplo.

**Laguna declarada.** El espín 1 no vive dentro de un $\sigma_{ij}$ simétrico puro; requiere flujo de caras / campo vectorial en red (wiki 07). Maxwell desde la red: pendiente.

### 3.6 Por qué esto no es ajuste fino «a mano» (criterio)

Se considera **sin ajuste fino** si:

1. Las hipótesis son **estructurales** (centrosimetría, $\chi=0$, hoppings simétricos), no coeficientes tunados por canal experimental.
2. Los residuales escalan como $(\ell_P/\lambda)^{2}$ (o superior) por expansión de red, no como constantes ad hoc $\sim 10^{-17}$.
3. Un único $A_L=\mathcal{O}(1)$ (o un conjunto finito fijado por geometría del disfenoides) alimenta F1/F2/F6.

**Fallo de este criterio:** si hace falta un parámetro distinto por cada cota SME para esconder el marco → el programa cae en ajuste fino (riesgo §16).

---

## 4. Cadena demostrativa (orden de trabajo)

```
Geometría Kuhn/BCC + χ=0
        ↓
Acoplos W(d)=W(−d)  →  lema de paridad (sin LIV lineal)
        ↓
Dispersión 3D: ω ≈ c|k| + O((kℓ_P)²) + anisotropía cuártica
        ↓
Continuo efectivo covariante (sine-Gordon / onda)  →  Prop. 2 como síntoma
        ↓
P6: ε_L ≲ A_L (ℓ_P/λ)² ; P6b SME; F1 isotropía ida-vuelta
        ↓
σ_ij: vacío isótropo + 4 regímenes locales (Prop. 1)
        ↓
Falsación: F1/F2/SME/χ  (no «c de ida» ingenua)
```

---

## 5. Contrato falsable (resumen)

| Señal | Consecuencia |
|-------|----------------|
| $\Delta c/c$ o SME direccional $\gtrsim$ cota lab | Fallo P6/P6b / F1 |
| LIV lineal confirmado en GRB incompatible con P1 | Fallo F2 / hipótesis de centrosimetría |
| Birrefringencia / LIV impar con $\chi\neq 0$ | Fallo P6c; abrir rama B |
| Imposibilidad matemática de isotropía emergente + $\chi=0$ | Criterio §15 → analogía pedagógica |
| Amplitudes / gauge no alcanzables ni en principio | Unificación queda solo organizacional (§16) |

---

## 6. Qué queda abierto (honesto)

1. Cálculo de $A_*$, $\beta$, $A_L$ desde aristas reales del disfenoides.  
2. Demostración (o contraejemplo) de estabilidad $\chi=0$ en 3D.  
3. Diccionario TUEP ↔ operadores SME.  
4. Microderivación 3D de Prop. 2 + contracción / campos.  
5. Ecuación de campo del sector vectorial (Maxwell de red) — **propuesta v1:** `Maxwell_red_sector_vectorial_v1.md` (flujo de caras $F$ + $E$; Faraday/Ampère discretos; límite continuo pendiente de prueba).  
6. Constantes de acoplo y espectro desde $\alpha,\beta,\ell_P$.

Hasta (1)–(4), Lorentz efectivo es **hipótesis de emergencia con lemas parciales**, no teorema global.  
Hasta (5)–(6), la unificación es **reorganización coherente**, no ME derivado.

---

## 7. Uso ante comité / outreach

**Se puede decir:**  
«TUEP sitúa Lorentz como límite efectivo de una red centrosimétrica de disfenoides; ya hay lemas (paridad, ausencia de LIV lineal, contrato P6) y un mapa de fuerzas como regímenes de $\sigma$; la emergencia 3D completa y el ME cuantitativo están abiertos.»

**No se puede decir:**  
«TUEP demuestra Lorentz» / «la malla es isótropa porque los tetraedros apuntan en todos los sentidos» / «las cuatro fuerzas ya están unificadas empíricamente.»

---

*TUEP / TUPS · Ruta_Lorentz_efectivo_sigma_v1 · hipótesis formalizada · 2026-12-02.*
