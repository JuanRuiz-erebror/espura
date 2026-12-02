# Predicciones diferenciales TUEP (v1)

| Campo | Valor |
|-------|--------|
| Proyecto | **Espura** |
| Formalismo | **TUEP** (Teoría Unificada del Espacio Puro) |
| Estatus | **Hipótesis formalizada** — no validación empírica |
| Fecha | 2026-12-01 |
| Informe padre | Informe científico v3.1 |
| Objeto | Tres predicciones **numéricas** atadas a F1, F2 y F4, contrastables con datos de consenso |

**Nota metodológica.** SpaXium / Mágnum Astron = fuentes citadas, no marca. Las cotas experimentales son del consenso; las fórmulas TUEP son hipótesis. «Aún no excluido» ≠ «demostrado».

---

## 0. Constantes adoptadas (consenso)

$$
c=299\,792\,458\,\mathrm{m\,s^{-1}},\quad
\ell_P=1{,}616255\times 10^{-35}\,\mathrm{m},\quad
\hbar=1{,}054571817\times 10^{-34}\,\mathrm{J\,s}
$$

$$
E_P=\frac{\hbar c}{\ell_P}\simeq 1{,}221\times 10^{19}\,\mathrm{GeV}
$$

Relación de dispersión de cadena de caras (informe Eq. 7):

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\!\left(\frac{k\ell_P}{2}\right)\right|,\qquad
v_g=c\cos\!\left(\frac{k\ell_P}{2}\right)\approx c\left[1-\frac{(k\ell_P)^2}{8}\right]
$$

con $k\ell_P=E/E_P$ para un fotón (o modo ultrarelativista análogo).

---

## P1 · F2 — Retraso de fotones GRB (cuadrático vs lineal)

### Predicción

Bajo Eq. 7, el retraso de un fotón de energía $E$ respecto de uno blando ($E\to 0$), a distancia de luminosidad $D$, es **cuadrático**:

$$
\Delta t_{\mathrm{TUEP}}\approx\frac{D}{2c}\left(\frac{E}{E_P}\right)^{2}
\qquad\text{(P1)}
$$

No se predice el retraso lineal genérico de violación de Lorentz (LIV)

$$
\Delta t_{\mathrm{lin}}\approx\frac{D}{c}\frac{E}{E_P}
$$

salvo que un cálculo 3D futuro de la red de disfenoides introduzca un término impar en $k$ (hoy: **hueco declarado**, no predicción).

### Números de referencia (D = 1 Gpc)

| $E$ | $\Delta t_{\mathrm{TUEP}}$ (P1) | $\Delta t_{\mathrm{lin}}$ (no-TUEP) |
|-----|----------------------------------|--------------------------------------|
| 31 GeV (orden GRB 090510) | $\sim 3{,}3\times 10^{-19}\,\mathrm{s}$ | $\sim 0{,}26\,\mathrm{s}$ |
| 100 GeV | $\sim 3{,}5\times 10^{-18}\,\mathrm{s}$ | $\sim 0{,}84\,\mathrm{s}$ |
| 1 TeV | $\sim 3{,}5\times 10^{-16}\,\mathrm{s}$ | $\sim 8{,}4\,\mathrm{s}$ |

A $D=3\,\mathrm{Gpc}$ los retrasos escalan $\times 3$.

### Contraste diferencial

- Fermi-LAT / GRB ponen **techos** fuertes a LIV **lineal** ($\Delta t_{\mathrm{lin}}$). Eso **no vota a favor** de TUEP: solo mata ramas lineales.
- P1 afirma que el efecto TUEP a GeV–TeV está **muchos órdenes por debajo** de la resolución temporal típica de GRB ($\sim\mathrm{ms}$–$\mathrm{s}$). Por tanto F2, con Eq. 7, **apenas discrimina** hoy: TUEP queda «aún no excluido» de forma trivial.
- **Fallo de P1:** (a) detección fiable de retraso **lineal** atribuible a propagación (no a astrofísica de fuente) ⇒ la rama «solo Eq. 7» queda incompleta o falsa; (b) medición futura de retraso **cuadrático** con coeficiente distinto de $D/(2c E_P^{2})$ ⇒ hay que corregir la red efectiva.
- **Actualización 3D (v1):** con acoplos centrosimétricos en la red de disfenoides, $\omega(\mathbf{k})=\omega(-\mathbf{k})$ ⇒ **no** aparece LIV lineal; P1 se **refuerza**. Detalle: `Dispersion_3D_red_disfenoides_v1.md`.

### Qué aporta al árbitro

Un número concreto ($\Delta t\sim 10^{-19}\,\mathrm{s}$ a 31 GeV · 1 Gpc) y una **negación** clara: TUEP-Eq.7 **no** predice el $\Delta t$ lineal que Fermi acota.

---

## P2 · F4 / GW — Velocidad de modos de cizalladura $= c$ hasta corrección $(\,k\ell_P\,)^{2}/8$

### Predicción

Los pulsos $(h_{+},h_{\times})$ son modos de cizalladura de $\sigma_{ij}$ sobre la **misma** red (informe §11.5). Hipótesis operativa v1: su dispersión sigue la misma forma líder que Eq. 7. Entonces

$$
\left|\frac{v_{\mathrm{GW}}-c}{c}\right|\approx\frac{(k\ell_P)^{2}}{8},\qquad k=\frac{2\pi f}{c}
\qquad\text{(P2)}
$$

### Número

Para $f=100\,\mathrm{Hz}$ (banda LIGO):

$$
k\ell_P\sim 3{,}4\times 10^{-41},\qquad
\left|\frac{v_{\mathrm{GW}}-c}{c}\right|\sim 1{,}4\times 10^{-82}
$$

La cota multimessenger de GW170817 es del orden $|\Delta v/c|\lesssim 10^{-15}$. P2 queda $\sim 10^{67}$ veces por debajo: **aún no excluido**, y de nuevo poco discriminante a frecuencias actuales.

### Contraste diferencial

- Compatible con $v_{\mathrm{GW}}\approx c$ observado.
- **Fallo de P2:** medición de $|v_{\mathrm{GW}}-c|/c$ por encima de P2 **y** atribuible a propagación de red (no a medio astrofísico) en una banda donde $(k\ell_P)^{2}/8$ sea alcanzable — en la práctica, fuera del alcance experimental previsible; el valor de P2 es cerrar el formalismo, no ganar un test próximo.
- Complemento F4 (polarizaciones): a orden líder, el sector hidrostático $P$ se trata como **no radiativo** (ajuste instantáneo de presión basal). Predicción operativa:

$$
f_{\mathrm{scalar}}\equiv\frac{\text{potencia en modo respiración}}{\text{potencia tensorial}}\approx 0
\quad\text{a LO}
\qquad\text{(P2b)}
$$

Cota blanda de contraste (análisis multidetector, orden de magnitud didáctico): $f_{\mathrm{scalar}}\lesssim 0{,}15$. **Fallo de P2b:** evidencia robusta de modo escalar/vectorial no suprimible en coalescencias.

---

## P3 · F1 — Dos ramas; solo una sobrevive a isotropía

### Geometría cruda (rama excluida)

El disfenoides tetragonal (aristas tipo $a{:}a{:}a\sqrt{2}$ en la construcción de Kuhn) **no** es isótropo. Una lectura «luz sigue aristas» da anisotropía geométrica de orden

$$
\left|\frac{\Delta c}{c}\right|_{\mathrm{cruda}}\sim\frac{\sqrt{2}-1}{\sqrt{2}+1}\approx 0{,}17
\qquad\text{(P3-cruda)}
$$

muy por encima de la cota de resonadores ópticos modernos $|\Delta c/c|\lesssim 10^{-17}$ (orden de magnitud; citar refs exactas ante comité).  
**Consecuencia:** la rama sin emergencia de isotropía está **falsada** por F1.

### Rama emergente (hipótesis viva)

$$
\left|\frac{\Delta c}{c}\right|(\lambda)\le A_{\ast}\left(\frac{\ell_P}{\lambda}\right)^{2}
\qquad\text{(P3)}
$$

con $A_{\ast}=\mathcal{O}(1)$ (anisotropía de celda residual). A $\lambda=1\,\mu\mathrm{m}$:

$$
\left(\frac{\ell_P}{\lambda}\right)^{2}\sim 2{,}6\times 10^{-58}
\quad\Rightarrow\quad
\left|\frac{\Delta c}{c}\right|\ll 10^{-17}
$$

para cualquier $A_{\ast}$ razonable. Por tanto **F1 actual no acota $A_{\ast}$** bajo P3; solo obliga a que la isotropía sea emergente.

Umbral donde $A_{\ast}=1$ alcanzaría $10^{-17}$:

$$
E\sim 4\times 10^{10}\,\mathrm{GeV}
$$

(energías inaccesibles hoy). El test próximo no es óptico: es alta energía / cálculo 3D de la red.

### Fallo de P3

- Confirmar anisotropía de laboratorio $\gtrsim 10^{-17}$ ligada a un eje absoluto ⇒ falla también la rama emergente (o su exponente $n$).
- Demostrar que **ningún** mecanismo de promedio angular sobre disfenoides puede producir $n\ge 2$ con $A_{\ast}$ finito ⇒ el formalismo queda en tensión ontológica con F1/F6.

---

## Resumen para falsación operativa

| ID | Prueba | Fórmula | Número clave | ¿Excluido hoy? |
|----|--------|---------|--------------|----------------|
| P1 | F2 | $\Delta t=D(E/E_P)^{2}/(2c)$ | $\sim 3\times 10^{-19}\,\mathrm{s}$ @ 31 GeV · 1 Gpc | No (efecto indetectable) |
| P2 | F4 / $v_{\mathrm{GW}}$ | $|v-c|/c=(k\ell_P)^{2}/8$ | $\sim 10^{-82}$ @ 100 Hz | No |
| P2b | F4 polarización | $f_{\mathrm{scalar}}\approx 0$ (LO) | vs cota $\sim 0{,}15$ | No (compatible) |
| P3-cruda | F1 | $\Delta c/c\sim 0{,}17$ | — | **Sí — rama muerta** |
| P3 | F1 | $A_{\ast}(\ell_P/\lambda)^{2}$ | $\ll 10^{-17}$ óptico | No; F1 no aprieta $A_{\ast}$ |
| P4 | F3 | $S_x=0$ | Holometer compatible | No (no afirmaba lo excluido) |
| P4b | F3 | $S_L\lesssim\ell_P^{4}/(c L)$ | ASD $\sim 10^{-75}$ @ 40 m | No (indetectable) |
| P5 | F5 | $\phi=G m_1 m_2\tau/(\hbar d)$ | espera BMV | Pendiente de experimento |
| P5b | F5 | $\delta\phi/\phi\sim(\ell_P/d)^{2}$ | $\sim 10^{-58}$ | No discriminante |
| P6 | F6 | $\varepsilon_L\lesssim A_L(\ell_P/\lambda)^{2}$ | $\sim 10^{-58}$ óptico | No (indetectable) |
| P6b | F6 | sin eje SME/lab a cotas vigentes | — | Fallo si SME direccional ≳ cota |
| P6c | F6 | $\chi=0$ vacío Kuhn | — | Fallo si $\chi\neq 0$ con firma impar |

### Huecos que **no** se maquillan

- Demostración **matemática** de emergencia Lorentz / valor de $A_L$ (P6 es hipótesis).
- Estabilidad fina de $\chi=0$ en el panal de Kuhn.
- Prefactor geométrico exacto de P4b.
- Discriminación F5 vs otras QG linealizadas (a LO idénticas).
- Rama B (quiralidad / LIV lineal) si $\chi\neq 0$.

### Implementación reproducible

- **Kernel auditable (recomendado):** `simulations/tuep-kernel/` — Node ESM + `npm test` (Eq. 7, Prop. 2, onda 1D con $\dot x_v=0$). Reproduce P1 @ 31 GeV·1 Gpc = $3.318\times10^{-19}$ s.
- **Consola didáctica:** mismas fórmulas en `web/simulations/js/falsifyModels.js` y panel `#falsify` (Three.js = visualización; no sustituye al kernel).

---

*Documento v1 · Espura / TUEP · para contrastar con el informe v3.1 y el apartado wiki 11.*
