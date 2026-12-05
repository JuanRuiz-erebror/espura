# Maxwell de red · sector vectorial (propuesta v1)

| Campo | Valor |
|-------|--------|
| Proyecto | Formalismo **TUEP** / **TUPS** (investigación independiente) |
| Estatus | **Propuesta de formalización** — hipótesis de trabajo; **no** validación empírica ni derivación cerrada |
| Fecha | 2026-12-04 |
| Anclas | Informe §7 (Eq. 8) · §8.5 · §10 · wiki 04 / 07 / 12 · `Ruta_Lorentz_efectivo_sigma_v1` (ítem 5 abierto) · `Mecanica_red_disfenoides_v1` (presión; sin EM) |
| Relacionado | Wiki [Maxwell · modos TUEP](../../wiki/contraste/electromagnetismo-maxwell-tuep.md) |

---

## 1. Tesis en una frase

Para obtener Maxwell desde TUEP hace falta **añadir** al mapa simétrico \(\sigma_{ij}\) una variable de **flujo orientado por caras** \(F\), con dinámica en el Presente Global \(\tau\), centrosimétrica, y tomar el límite \(\lambda\gg\ell_P\). El \(\sigma_{ij}\) actual **organiza** el cajón dipolar; \(F\) lo **dinamiza**.

---

## 2. Por qué \(\sigma\) simétrico no basta

Descomposición bajo el grupo puntual de la red (centrosimétrica):

| Pieza | DOF | Fuerza asociada (mapa) |
|-------|-----|------------------------|
| Traza \(P=\tfrac13\mathrm{Tr}\,\sigma\) | Escalar por celda | Gravedad débil / subpresión |
| Traceless simétrica \(h_+,h_\times\) | Cizalladura | Ondas G |
| **Flujo de caras \(F\)** (nuevo) | Vectorial / 1-forma discreta | Electromagnetismo |

Un tensor simétrico **no** contiene parte antisimétrica. El espín 1 del informe («flujo de caras») debe ser un campo **aparte**, acoplado a \(\sigma\) pero no absorbido en él.

---

## 3. Geometría discreta (notación)

- Celdas (disfenoides): \(i\in\mathcal C\).
- Caras interiores: \(f=\langle i,j\rangle\), orientadas (de \(i\) hacia \(j\) o con signo \(s_{i\to f}=\pm1\)).
- Vértices fijos: \(\dot x_v=0\) (ontología intacta).
- Ciclo discreto: \(\tau\in\mathbb N\), \(\Delta\tau=1\) en unidades de red; \(c\equiv\ell_P/\Delta\tau\).

**Operadores** (esquema; la realización fina depende del panal BCC/Kuhn):

$$
\begin{aligned}
(\mathrm{div}\,F)_i
&=\sum_{f\ni i}s_{i\to f}\,F_f,
\\[0.4em]
(\mathrm{curl}\,A)_f
&=\sum_{e\subset\partial f}\varepsilon_{f,e}\,A_e
\quad\text{(si se usa potencial de arista \(A\))},
\\[0.4em]
(\mathrm{grad}\,V)_f
&=V_j-V_i
\quad(f=\langle i,j\rangle).
\end{aligned}
$$

Identidades objetivo (discretas): \(\mathrm{div}\,\mathrm{curl}=0\), \(\mathrm{curl}\,\mathrm{grad}=0\).

---

## 4. Campos propuestos (Maxwell de red)

### 4.1 Variables primarias

| Campo | Soporte | Lectura |
|-------|---------|---------|
| \(F_f(\tau)\) | Cara | Flujo de polarización / «inducción» de red |
| \(E_f(\tau)\) | Cara | Intensidad eléctrica de red (polarización de tensión transversal) |
| \(V_i(\tau)\) | Celda (opcional / gauge) | Potencial escalar |
| \(\rho_i(\tau)\) | Celda | Carga = defecto de flujo (definida abajo) |
| \(J_f(\tau)\) | Cara | Corriente = reconfiguración de modos a través de \(f\) |

En la versión **mínima** (sin potencial de arista aún):

$$
\rho_i(\tau)\;:=\;(\mathrm{div}\,F)_i(\tau),
\qquad
B_f(\tau)\;:=\;F_f(\tau)
\quad\text{(identificación de trabajo en v1)}.
$$

> **Nota.** Identificar \(B\equiv F\) es la opción más corta para un primer sistema cerrado. Una versión con potencial \(A_e\) en aristas (\(B=\mathrm{curl}\,A\)) es preferible a medio plazo (gauge \(U(1)\) discreto); v1 prioriza ecuaciones de evolución legibles.

### 4.2 Diccionario → continuo (límite \(\lambda\gg\ell_P\))

| Red | Continuo |
|-----|----------|
| \(E_f/\ell_P\) (promedio) | \(\mathbf E\) |
| \(F_f/\ell_P^{2}\) | \(\mathbf B\) (o \(F\sim\varepsilon_0 c\,\ldots\) tras calibración) |
| \(\rho_i/\ell_P^{3}\) | \(\rho\) |
| \(J_f/\ell_P^{2}\Delta\tau\) | \(\mathbf J\) |
| \(V_i\) | \(V\) con \(\mathbf E\approx-\nabla V\) en cuasiestática |

Constantes \(\varepsilon_0,\mu_0\) emergen como **empalmes dimensionales** del medio (\(P_0\), \(\rho_0\), \(c\)), no como inputs independientes del vacío de red — a fijar en v1.1.

---

## 5. Ecuaciones de red (propuesta)

Unidades \(\ell_P=\Delta\tau=c=1\) salvo donde se indique. \(\kappa_E,\kappa_B>0\) son acoplos de red (CFL a calibrar, análogos a \(\kappa\) en la mecánica de presión).

### 5.1 Gauss eléctrico (definición + dinámica de \(E\))

**Ligadura / definición de carga:**

$$
(\mathrm{div}\,E)_i(\tau)=\alpha_\rho\,\rho_i(\tau)
\tag{G$_E$}
$$

con \(\alpha_\rho\) constante de red (\(\to 1/\varepsilon_0\) en el continuo). En la práctica, \(\rho\) puede tomarse como fuente externa (materia cargada / defecto) o como \(\mathrm{div}\,F\) si se elige otra normalización; v1 fija \(\rho\) como **fuente** y exige (G\(_E\)) como ligadura preservada por la evolución.

### 5.2 Gauss magnético

$$
(\mathrm{div}\,F)_i(\tau)=0
\quad\text{en vacío sin monopolos}.
\tag{G$_B$}
$$

Si se usa \(B=\mathrm{curl}\,A\), (G\(_B\)) es identidad. Con \(B\equiv F\), (G\(_B\)) es **ligadura** que la actualización debe preservar (proyección o esquema que conserve \(\mathrm{div}\,F\)).

### 5.3 Faraday de red

$$
E_f(\tau+1)-E_f(\tau)
=-\,\kappa_B\bigl(\mathrm{curl}^\ast F\bigr)_f(\tau)
\tag{Far}
$$

donde \(\mathrm{curl}^\ast\) es el rotacional dual que actúa sobre flujos de cara y produce un campo de cara (o se formula en aristas y se proyecta). En 1D efectivo a lo largo de una cadena transversal, se reduce a la diferencia finita que genera la onda \(+/-\).

### 5.4 Ampère–Maxwell de red

$$
F_f(\tau+1)-F_f(\tau)
=\kappa_E\bigl(\mathrm{curl}\,E\bigr)_f(\tau)
+\kappa_J\,J_f(\tau)
\tag{Amp}
$$

El término \(J_f\) es la **corriente de red** (reconfiguración de modos electrónicos / portadores a través de la cara). El término en \(E\) es la **corriente de desplazamiento** discreta.

### 5.5 Continuidad

$$
\rho_i(\tau+1)-\rho_i(\tau)
+(\mathrm{div}\,J)_i(\tau)=0.
\tag{Cont}
$$

Debe ser **teorema** del esquema (no un postulado aparte) si (G\(_E\)), (Far) y (Amp) están bien planteados — como en Maxwell continuo.

### 5.6 Cuasiestática (potencial)

Si \(\partial_\tau F\approx0\) y \(J=0\),

$$
E_f\approx-(\mathrm{grad}\,V)_f,
\qquad
(\mathrm{div}\,\mathrm{grad}\,V)_i=-\alpha_\rho\,\rho_i,
$$

es decir, Poisson de red → Coulomb \(1/r^2\) en el límite isótropo de onda larga (a demostrar; no es automático en un cristal BCC).

---

## 6. Ondas libres y vínculo con Eq. 8

En vacío (\(J=0\), \(\rho=0\)), eliminando \(F\) entre (Far) y (Amp) se busca

$$
E_f(\tau+1)-2E_f(\tau)+E_f(\tau-1)
=-\,c_{\mathrm{eff}}^{2}\,(\Delta_{\mathrm{face}}E)_f(\tau),
$$

con \(c_{\mathrm{eff}}^{2}\propto\kappa_E\kappa_B\). Exigencia de coherencia con Axioma V:

$$
c_{\mathrm{eff}}\to c=\frac{\ell_P}{\Delta\tau}
\quad(\lambda\gg\ell_P).
$$

El tren transversal del informe (Eq. 8)

$$
\sigma_{ij}^{(\mathrm{EM})}=e_ik_j\mathcal A\cos(\mathbf k\cdot\mathbf x-\omega\tau)+\mathrm{sim.}
$$

se reinterpreta como **lectura** del patrón \((E,F)\) proyectado sobre caras (polarización \(\mathbf e\perp\mathbf k\)), no como único DOF dinámico.

---

## 7. Materia, carga \(\pm\) y \(J\) (puente ontológico)

| Concepto | Propuesta v1 |
|----------|----------------|
| Carga \(\rho\) | Fuente / defecto acoplado a nudos o cáscaras (estado de tensión alrededor de la figura) |
| Signo \(\pm\) | Orientación del defecto de flujo respecto a la polarización local (lectura; no \(U(1)\) cuantizado aún) |
| Corriente \(J\) | Tasa de reconfiguración de modos a través de caras (metales: modos poco ligados) |
| Orbital → fotón | Cambio de modo estacionario inyecta \(J\) radiativo / paquete \((E,F)\) libre |

Esto **no** sustituye QED. Solo indica dónde engancharía la materia al Maxwell de red.

---

## 8. Límite continuo objetivo

Si el vacío es centrosimétrico (\(W(\mathbf d)=W(-\mathbf d)\), \(\chi=0\)) y \(\lambda\gg\ell_P\), el objetivo es recuperar

$$
\begin{aligned}
\nabla\cdot\mathbf E&=\rho/\varepsilon_0,\\
\nabla\cdot\mathbf B&=0,\\
\nabla\times\mathbf E&=-\partial_t\mathbf B,\\
\nabla\times\mathbf B&=\mu_0\mathbf J+\mu_0\varepsilon_0\partial_t\mathbf E,
\end{aligned}
$$

con \(c=1/\sqrt{\mu_0\varepsilon_0}=\ell_P/\Delta\tau\) tras empalme. Hasta no existir:

1. operadores \(\mathrm{curl}/\mathrm{div}\) explícitos en el panal Kuhn,
2. prueba de conservación de (G\(_B\)) y (Cont),
3. isotropía emergente de la propagación EM (F1),

esta nota es **propuesta**, no teorema.

---

## 9. Relación con la mecánica de presión ya implementada

| Capa | DOF | Código hoy |
|------|-----|------------|
| Presión | \(\psi_i=P_i-P_0\) | `elasticMesh.js` (EXACTO leapfrog) |
| Cizalladura | \(h_+,h_\times\) | `shearWave.js` (leapfrog 1D; stub) |
| **Vectorial EM** | \(E_f,F_f\) (esta nota) | `maxwellLattice.js` P1–P4 (cadena/cúbico; panal Kuhn pendiente) |

No mezclar: un color de cara isótropo de \(\psi\) **no** es Maxwell. EM exige DOF **orientados** por cara y rotacionales.

---

## 10. Plan de cierre (falsable internamente)

| Paso | Entregable | Criterio de éxito |
|------|------------|-------------------|
| P1 | Definir grafo dual de caras/aristas del panal | \(\mathrm{div}\,\mathrm{curl}=0\) numérico |
| P2 | Integrador (Far)+(Amp) + proyección (G\(_B\)) | Energía de red acotada; CFL estable |
| P3 | Dispersión \(\omega(k)\) del sector \(E,F\) | \(\omega\approx ck\) + \(O((k\ell_P)^2)\) |
| P4 | Fuente estática \(\rho\) | \(E\sim 1/r^2\) en promedio angular (o fallo documentado) |
| P5 | Empalme \(\varepsilon_0,\mu_0\) vía \(P_0,\rho_0,c\) | Una sola calibración, no por canal |
| P6 | Potencial \(A_e\) + gauge | \(\mathrm{curl}\,A=F\); libertad gauge discreta |

Fallo de P3/P4 bajo centrosimetría → el programa EM-desde-red cae o exige DOF distintos (criterio §15–16 del informe).

---

## 11. Qué se puede y no se puede decir

**Se puede:**  
«TUEP propone un Maxwell de red: flujo de caras \(F\) + campo \(E\) con Faraday/Ampère discretos; el límite continuo es el objetivo del sector vectorial.»

**No se puede:**  
«TUEP ya deriva Maxwell» / «\(\sigma_{ij}\) simétrico contiene el fotón» / «la carga está cuantizada desde \(\ell_P\)».

---

## 12. Referencias internas

- Informe Científico General, §7, §8.5, §10, §12.1, §15–16.
- `Ruta_Lorentz_efectivo_sigma_v1.md` — ítem abierto (5): ecuación de campo del sector vectorial.
- `Mecanica_red_disfenoides_v1.md` — precedente leapfrog de presión.
- Wiki: `electromagnetismo-maxwell-tuep.md`, `04-ondas-hertzianas.md`, `07-unificacion-fuerzas.md`, `12-limitaciones-contraste.md`.

---

*TUEP / TUPS · Maxwell_red_sector_vectorial_v1 · propuesta de formalización · 2026-12-04.*
