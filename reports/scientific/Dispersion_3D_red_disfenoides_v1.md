# Dispersión 3D en la red de disfenoides (v1)

| Campo | Valor |
|-------|--------|
| Proyecto | **Espura** |
| Formalismo | **TUEP** |
| Estatus | **Hipótesis formalizada** — no validación empírica |
| Fecha | 2026-12-01 |
| Relacionado | Predicciones P1–P3 · Informe árbitro breve v1 · Eq. 7 del informe v3.1 |
| Pregunta | ¿La red 3D de disfenoides introduce un término **lineal** en $E/E_P$ (LIV lineal), o solo correcciones **pares**? |

---

## 1. Motivación

La predicción **P1** (F2) usa la cadena 1D (Eq. 7):

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|
\quad\Rightarrow\quad
\Delta t\approx\frac{D}{2c}\left(\frac{E}{E_P}\right)^{2}.
$$

Fermi-LAT acota sobre todo el LIV **lineal**. Si la red 3D real generara un término $\propto E/E_P$, P1 cambiaría de régimen y F2 pasaría a ser discriminante. Esta nota fija el resultado **bajo hipótesis de acoplos simétricos**.

---

## 2. Hipótesis de red (rama A)

1. Vértices fijos ($\dot x_v=0$); la onda vive en la tensión de caras/aristas.
2. Acoplo **bidireccional** e **invariante bajo inversión** $\mathbf{r}\to-\mathbf{r}$ (misma constante hacia $\pm$ vecinos).
3. Teselación por disfenoides tetragonales (panal tipo Kuhn / BCC auxiliar de paso $\ell_P$).
4. Límite de baja amplitud: laplaciano discreto lineal sobre el grafo de vecinos.

No se asume quiralidad de celda, corriente preferente ni hoppings complejos.

---

## 3. Dispersión en grafo centrado

Sea $\psi_n(\tau)$ la tensión en el nodo $n$. El esquema de onda (informe Eq. 6, continuo en $\tau$ efectivo) es

$$
\partial_t^{2}\psi_n=c^{2}\sum_{m\in\langle n\rangle}W_{nm}\,(\psi_m-\psi_n),
$$

con $W_{nm}=W_{mn}\ge 0$. En Fourier $\psi\sim e^{i(\mathbf{k}\cdot\mathbf{r}-\omega t)}$:

$$
\omega^{2}(\mathbf{k})=c^{2}\,\Lambda(\mathbf{k}),\qquad
\Lambda(\mathbf{k})=\sum_{m}W_{0m}\bigl(1-\cos(\mathbf{k}\cdot\mathbf{d}_m)\bigr).
$$

**Lema (paridad).** Si el conjunto de vectores de enlace $\{\mathbf{d}_m\}$ es estable bajo $\mathbf{d}\to-\mathbf{d}$ con los mismos pesos, entonces $\Lambda(\mathbf{k})=\Lambda(-\mathbf{k})$ y

$$
\omega(\mathbf{k})=\omega(-\mathbf{k}).
$$

Por tanto el desarrollo en potencias de $k$ solo contiene **potencias pares**:

$$
\omega(\mathbf{k})=c|\mathbf{k}|\left(
1-\frac{\alpha}{2}(\ell_P k)^{2}
+\beta\,\ell_P^{2}\frac{k_x^{4}+k_y^{4}+k_z^{4}}{k^{2}}
+\cdots
\right)
\quad (k\ell_P\ll 1).
$$

No aparece término $\propto k$ en $\omega-ck$, ni retraso de viaje $\propto E/E_P$ a orden líder.

### Corolario para F2

Bajo la rama A, la 3D **no** genera LIV lineal. El retraso sigue siendo de clase **cuadrática** (como P1), con coeficiente renormalizado $\alpha_{\mathrm{3D}}$ y posible anisotropía cuártica (puente a F1).

---

## 4. Estimación de $\alpha$ en BCC auxiliar

Para una red BCC de vecinos a distancia $a=\ell_P\sqrt{3}/2$ (8 vecinos del tipo $(\pm1,\pm1,\pm1)a/\sqrt{3}$ en coordenadas cúbicas de arista $\ell_P$), el laplaciano normalizado da, a orden bajo,

$$
\Lambda(\mathbf{k})\approx k^{2}-\frac{a^{2}}{12}(k_x^{4}+k_y^{4}+k_z^{4})+\cdots
$$

(esquema; el prefactor exacto depende de la normalización a $c$). Identificando con Eq. 7 en 1D ($\alpha_{\mathrm{1D}}=1/8$ en $v_g/c\approx 1-(k\ell_P)^{2}/8$):

| Modelo | Corrección líder a $v_g$ | ¿Lineal en $E$? |
|--------|--------------------------|-----------------|
| Cadena 1D (Eq. 7) | $(k\ell_P)^{2}/8$ | No |
| BCC/Kuhn simétrico 3D | $\mathcal{O}((k\ell_P)^{2})$ + anisotropía $k^{4}$ | No |
| Red con hoppings dirigidos / quiralidad | posible $\mathcal{O}(k\ell_P)$ | **Sí (rama B)** |

### Número de contraste (misma P1)

A $E=31\,\mathrm{GeV}$, $D=1\,\mathrm{Gpc}$, el $\Delta t$ cuadrático sigue $\sim 3\times 10^{-19}\,\mathrm{s}$ si $\alpha_{\mathrm{3D}}\sim\alpha_{\mathrm{1D}}$. Variar $\alpha$ en un factor 2–10 **no** acerca el efecto a la resolución típica de GRB ($\mathrm{ms}$).

---

## 5. Rama B — cuándo sí habría lineal

Un término impar requiere romper la hipótesis 2, por ejemplo:

- pesos $W(\mathbf{d})\neq W(-\mathbf{d})$ (corriente preferente en la red);
- fase geométrica / quiralidad de empaquetado de disfenoides que sobreviva al promedio angular;
- acoplos a un campo externo que fije un eje (entonces F1/F6 ya están en tensión).

**Estado v1:** Espura **no** adopta la rama B como predicción. Queda como **hueco controlado**: si un cálculo geométrico fino del panal de Kuhn demostrara quiralidad residual no promediable, habría que publicar un coeficiente $\eta$ en

$$
\Delta t_{\mathrm{B}}\approx\eta\frac{D}{c}\frac{E}{E_P}
$$

y someterlo a Fermi-LAT. Hasta entonces, **P1 permanece**.

---

## 6. Anisotropía cuártica y F1

El término $\propto(k_x^{4}+k_y^{4}+k_z^{4})$ implica pequeña dependencia direccional de $v_g$ a orden $(k\ell_P)^{2}$. A energías ópticas es irrelevante frente a $10^{-17}$. Puede contribuir a $A_*$ en P3 solo cerca de escalas donde $E/E_P$ no sea minúsculo — coherente con que F1 óptico no apriete $A_*$.

---

## 7. Reglas de fallo (actualización)

| Si se observa… | Entonces… |
|----------------|-----------|
| Retraso **lineal** de propagación robusto | O bien rama B con $\eta$ medible, o P1/Eq.7 insuficientes → formalismo en tensión |
| Retraso **cuadrático** con $|\alpha-\alpha_{\mathrm{1D}}|\gg 1$ | Renormalizar $\alpha_{\mathrm{3D}}$; no invalida la clase |
| Nada hasta TeV–PeV | Compatible con A; F2 sigue poco discriminante |

---

## 8. Conclusión para el árbitro

1. Con acoplos **centrosimétricos** en la red de disfenoides, la dispersión 3D **no** introduce LIV lineal.
2. **P1 se refuerza** (misma clase cuadrática); F2 permanece débil como test.
3. El siguiente cálculo fino no es «buscar $\eta$ a la fuerza», sino: (i) fijar $\alpha_{\mathrm{3D}}$ y el tensor cuártico del panal de Kuhn; (ii) demostrar o refutar quiralidad residual (puerta a rama B / F6).

**Implementación:** fórmulas 1D siguen en `web/simulations/js/falsifyModels.js`. Esta nota declara el resultado 3D cualitativo v1; un módulo numérico de $\Lambda(\mathbf{k})$ en BCC puede añadirse después sin cambiar la conclusión de paridad.

---

*Espura / TUEP · Dispersion_3D_red_disfenoides_v1 · hipótesis formalizada.*
