# Mecánica de red de disfenoides (v1.1)

| Campo | Valor |
|-------|--------|
| Proyecto | **Espura** / formalismo **TUEP** |
| Estatus | **Hipótesis formalizada** — no validación empírica |
| Fecha | 2026-12-03 (v1.1) |
| Código | `simulations/tuep-kernel/src/elasticMesh.js` · consola `web/simulations/js/elasticDisphenoidSim.js` |
| Anclas | Informe §6 (Eq. 6) · Apéndice C.1 · §11 (subpresión) · wiki [03](../../wiki/apartados/03-dinamica-tension.md) |

---

## 1. Objetivo

Demostrar **numéricamente** (números + simulación) cómo una red **acotada** de disfenoides tetragonales con vértices fijos ($\dot x_v=0$) propaga sobrepresión / subpresión como **ondas de tensión**, con un **módulo de volumen efectivo** declarado, y cómo un **cúmulo de tensiones** con condiciones iniciales compatibles con el leapfrog se lee como **tramo de tren** al ampliar la escala.

---

## 2. Grados de libertad (v1)

| Objeto | Rol |
|--------|-----|
| Vértices | Fijos (ontología TUEP) |
| $\psi_i(\tau)=P_i-P_0$ | Desviación de presión **por celda** |
| Caras | Lectura isótropa de $\psi$ (color); no Maxwell dinámico |

No se resuelven aún $h_+$, $h_\times$ ni el sector vectorial.

---

## 3. Reposo, vacío basal y «primera tensión»

**Reposo total** en este modelo ≠ «sin Espacio» ni «presión cero». Es el vacío basal:

$$
\psi_i=0\quad\forall i
\quad\Longleftrightarrow\quad
P_i=P_0\ \text{(uniforme)}.
$$

$P_0$ es la **rigidez intrínseca** del medio (Apéndice C.1). La Eq. 6 linealizada alrededor de ese vacío es homogénea: si $\psi\equiv0$ y no hay fuente, permanece $\psi\equiv0$.

**Hueco ontológico (declarado).** El formalismo **no** deriva aún cómo surgió la primera desviación $\psi\neq0$ a partir del vacío perfecto. No hay un «agente» que ordene activar un disfenoides: en TUEP el Presente Global actualiza **todas** las celdas a la vez; cada $\psi_i(\tau+1)$ se determina por los vecinos en $\tau$ (relevo local), no por un mando externo (Axioma III–IV). Afirmar que la semilla «apareció de la nada» o «fue ordenada» es **especulación fuera del alcance v1**; la simulación inyecta la semilla como **condición inicial** didáctica.

---

## 4. Módulo elástico equivalente

Del informe (Apéndice C.1):

$$
\frac{2P_0}{\rho_0}=c^{2}
\quad\Rightarrow\quad
K_{\mathrm{eff}}\equiv 2P_0,\qquad
c=\sqrt{\frac{K_{\mathrm{eff}}}{\rho_0}}.
$$

- $K_{\mathrm{eff}}$ = **módulo de volumen** análogo del medio de presión (no Young continuum).
- Unidades internas TUEP: $\ell_P=\Delta\tau=c=1$ ⇒ $\rho_0=K_{\mathrm{eff}}=2P_0$ (default $P_0=\tfrac12$).

---

## 5. Dinámica (leapfrog Eq. 6 en el grafo)

Grafo: celdas unidas por **cara compartida**. Leapfrog ($\Delta\tau=1$):

$$
\psi_i^{\tau+1}=2\psi_i^{\tau}-\psi_i^{\tau-1}
+\kappa\sum_{j\sim i}(\psi_j^{\tau}-\psi_i^{\tau}),
\qquad
\kappa=0{,}2\,c^{2}.
$$

$\kappa$ es la calibración **CFL-estable** en el panal BCC acotado. Dirichlet $\psi=0$ en celdas de borde (grado $<4$).

---

## 6. Condición inicial «cúmulo → tren» (exacta respecto al leapfrog)

Para un modo de prueba con laplaciano de grafo de autovalor $\bar\lambda(k)$:

$$
\sin\!\Big(\frac{\omega}{2}\Big)=\frac{\sqrt{\kappa\bar\lambda}}{2}
\quad\Rightarrow\quad
\omega=2\arcsin\!\Big(\frac{\sqrt{\kappa\bar\lambda}}{2}\Big)
$$

(unidades $\Delta\tau=1$). El cúmulo viajero es

$$
\psi(\mathbf x,\tau)=A\,\mathrm{env}(x)\,\cos(kx-\omega\tau),
$$

con $\psi(\cdot,\tau=-1)$ fijado para que el primer paso propague en $+x$. Implementación: `injectWaveTrain` / `injectTensionCluster` en `elasticMesh.js`.

| Parámetro | Lectura |
|-----------|---------|
| $\mathrm{env}(x)$ | **Cúmulo** espacial de tensiones |
| $\cos(kx-\omega\tau)$ | Crestas (+) / valles (−) entre disfenoides vecinos |
| $\omega(\kappa,\bar\lambda)$ | Exacta del esquema leapfrog (no del continuum $\omega=ck$) |

**Impulso local** (alternativa didáctica): gaussiana de $\psi$ sin crestas iniciales; la Eq. 6 reparte la presión. No sustituye al tren multi-cresta.

---

## 7. Consola 3D (Planck · Red elástica / Puentes · Mecánica)

| Vista | Capas (aprox.) | Qué se contempla |
|-------|----------------|------------------|
| ① Cerca | 2 | Pocas celdas — lectura cara a cara de $\psi$ |
| ② Media | 6 | Cúmulo corto |
| ③ Amplia | 16 (~$3\cdot10^3$ celdas) | Tramo de tren (~6 ciclos); render 1-mesh + alpha por vértice |

- Render: caras casi transparentes; contraste en crestas ámbar/cian.
- HUD: $n$, $\omega$, $k$, flips $+/-$, $\bar\lambda$.
- Sello de fidelidad: **EXACTO** para $\psi$, $K_{\mathrm{eff}}$, $\omega$ leapfrog; caras = lectura isótropa.

---

## 8. Observables

| Símbolo | Significado |
|---------|-------------|
| $P_0$, $K_{\mathrm{eff}}$, $\rho_0$ | Parámetros del vacío |
| $\kappa$ | Acoplo leapfrog |
| $\omega$, $\bar\lambda$ | Frecuencia / autovalor de prueba del grafo |
| $c_{\mathrm{eff}}$ | $\Delta R_{\mathrm{masa}}/\Delta\tau$ (paquete; no $v_{\mathrm{phase}}$ plana exacta) |
| flips $+/-$ | Cambios de signo de $\psi$ a lo largo de $x$ |
| $E$ | Energía discreta (monitoreo) |
| $\dot x_v=0$ | Assert de rigidez |

---

## 9. Cómo reproducir

```bash
cd simulations/tuep-kernel && npm test
```

Consola: `/simulations/#min` → **Red elástica** · `/simulations/#bridges` → **Mecánica de red** · `/kernel/viz/` pestaña elastic.

---

## 10. Límites honestos

- No Young / cizalla continuum; solo $K_{\mathrm{eff}}$ de presión.
- No $\sigma_{ij}$ dinámico completo.
- $c_{\mathrm{eff}}$ / flips medidos ≠ demostración de Lorentz 3D.
- Dominio acotado didáctico; semilla $\psi\neq0$ **inyectada** (no cosmogénesis).
- Primera tensión desde reposo perfecto: **abierto** (v1.1).

---

*Espura / TUEP · Mecanica_red_disfenoides_v1.1 · hipótesis formalizada.*
