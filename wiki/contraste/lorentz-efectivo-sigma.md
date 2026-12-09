---
id: ct-lorentz-sigma
title: "Lorentz efectivo + σ · ruta de coherencia"
status: complete
group: contraste
report: "§10, §12, §15–16"
demo: tension
---

# Lorentz efectivo + σ · ruta de coherencia

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica. Esta ficha fija el **programa** que conecta red de disfenoides, isotropía efectiva y unificación por tensión; no afirma que Lorentz ni el Modelo Estándar estén demostrados desde TUEP.

## La idea simple

La red fija de TUEP **elige** un marco. La relatividad observada exige que ese marco no se note. La salida coherente no es fingir que el panal es isótropo «porque hay tetraedros en todas direcciones» (eso es falso: es un cristal), sino mostrar que, a longitudes mucho mayores que la celda, la dinámica de tensión se comporta como un medio efectivo con una sola $c$ y sin eje de laboratorio detectable — mientras las cuatro fuerzas son **patrones locales** de la misma tensión, no cuatro vacíos distintos.

![Capas Lorentz sobre la red](../../web/img/illustrations/eq-lorentz-layers.svg)

## En una mirada

- Homogeneidad no es isotropía: la malla es homogénea, pero a escala de celda sigue teniendo ejes preferentes.
- Con centrosimetría no hay violación lineal de Lorentz; solo correcciones pares y anisotropía de orden superior.
- El residual Lorentz debe caer como el cuadrado de (celda / longitud de onda); el contrato pasa por F1 y SME.
- Las cuatro fuerzas serían regímenes locales de tensión sobre un vacío que debe permanecer isótropo.
- Estatus: lemas parciales y un programa; la emergencia 3D completa y el ME cuantitativo siguen abiertos.

## Dónde encaja en el camino

Tras [07 · Unificación](07-unificacion-fuerzas.html), [09 · Dilatación](09-dilatacion-mecanica.html), [c y relatividad](velocidad-luz-relatividad.html) y [11 · F1–F6](11-falsabilidad-F1-F6.html). Complementa [tetraedros en GQ](tetraedros-gravedad-cuantica.html) y [12 · Limitaciones](12-limitaciones-contraste.html). Nota canónica: `reports/scientific/Ruta_Lorentz_efectivo_sigma_v1.md`.

## Desarrollo

### 1. Lorentz y unificación sobre la misma red

| Pregunta | Respuesta TUEP (hipótesis) |
|----------|----------------------------|
| ¿Cómo no rompe Lorentz una red fija? | Lorentz **efectivo** a $\lambda\gg\ell_P$; marco ontológico oculto bajo cotas |
| ¿Cómo unifican las fuerzas? | Mismos disfenoides; distintos **regímenes** de $\sigma_{ij}$ |

La coherencia exige que el vacío homogéneo no elija eje de laboratorio, y que las fuerzas sean excitaciones o defectos sobre ese vacío — no propiedades anisótropas del vacío mismo.

### 2. Capas

| Capa | Lorentz / isotropía | $\sigma$ / fuerzas |
|------|---------------------|--------------------|
| Ontología | Marco de red afirmado | Una sustancia |
| Geometría | Simetría cúbica discreta; $\chi=0$ | Caras compartidas |
| Vacío dinámico | $\omega(\mathbf{k})=\omega(-\mathbf{k})$ | $P_0$ equilibrado |
| Límite largo | P6 / Prop. 2 | Medio efectivo isótropo |
| Local | Perturbaciones direccionales OK | Nudo, dipolo, $\nabla P$, $h_{+}/h_{\times}$ |

### 3. Puntos críticos con justificación teórica

**3.1 Empaquetado «arriba/abajo».**  
No basta para isotropía continua. Justificación: grupo puntual del cristal ≠ $SO(3)$. Ver [01 · Geometría](01-geometria-disfenoides.html).

**3.2 Lema de paridad (sin LIV lineal).**  
Si el conjunto de enlaces es estable bajo $\mathbf{d}\to-\mathbf{d}$ con los mismos pesos, $\Lambda(\mathbf{k})=\Lambda(-\mathbf{k})$ y solo entran potencias pares de $k$. Justificación: álgebra de Fourier en grafo centrado (nota dispersión 3D). Eso conecta F2 (P1 cuadrática) con la geometría del panal.

**3.3 Prop. 2 y sine-Gordon.**  
La cuadratura del presupuesto de ciclo reproduce $\sqrt{1-v^{2}/c^{2}}$; el puente más limpio es el límite continuo covariante (Eq. 6 → sine-Gordon). Justificación: solitones de esa ecuación **sí** dilatan/contraten con el factor Lorentz. Pendiente: demostrarlo desde la red **3D**.

**3.4 Vacío isótropo vs regímenes de fuerza.**  
Un tensor $\sigma_{ij}$ simétrico se descompone en traza ($P$), cizalladura ($h_{+},h_{\times}$) y, con flujo de caras, sector vectorial. Justificación mínima: descomposición de representaciones bajo el grupo puntual + límite isótropo. No deriva el grupo gauge del ME.

**3.5 Criterio anti–ajuste fino.**  
Residuales $\propto(\ell_P/\lambda)^{2}$ con $A_L=\mathcal{O}(1)$ fijado por geometría; no un knob por cada cota SME.

### 4. Cadena demostrativa

1. Kuhn/BCC + $\chi=0$  
2. $W(\mathbf{d})=W(-\mathbf{d})$ → lema de paridad  
3. Dispersión 3D → $c$ + $O((k\ell_P)^{2})$ + cuárticos  
4. Continuo covariante → Prop. 2 como síntoma  
5. P6 / P6b / F1  
6. Prop. 1: cuatro regímenes locales sobre vacío isótropo  
7. Falsación operativa: F1 + F2 + SME + $\chi$

## Fórmulas

**Dispersión efectiva (esquema):**

$$
\omega(\mathbf{k})=c|\mathbf{k}|\left(
1-\frac{\alpha}{2}(\ell_P k)^{2}
+\beta\,\ell_P^{2}\frac{k_x^{4}+k_y^{4}+k_z^{4}}{k^{2}}+\cdots
\right)
$$

![Velocidad de grupo (datos)](../../web/img/illustrations/eq-vg.svg)

*El término $k^{2}$ es isótropo; la anisotropía entra en órdenes superiores.*

**Contrato P6:**

$$
\varepsilon_{\mathrm{L}}\;\lesssim\;A_L\left(\frac{\ell_P}{\lambda}\right)^{2},\qquad A_L=\mathcal{O}(1)
$$

**Prop. 2 (relojes):**

$$
\nu(v)=\nu_0\sqrt{1-\frac{v^{2}}{c^{2}}}
$$

![Presupuesto de ciclo (datos)](../../web/img/illustrations/eq-nu-v.svg)

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| SR / Lorentz | Consenso cinemático; TUEP lo **recupera** como límite (abierto en 3D) |
| SME / LIV | Lenguaje de cotas para F1/F6; P6b |
| LQG / CDT | Evitan cristal rígido; TUEP asume el riesgo y exige emergencia |
| ME gauge | Unificación TUEP = organización por $\sigma$; **no** ME derivado |

![Cristal rígido vs isotropía emergente](../../web/img/illustrations/eq-crystal-lorentz.svg)

## Hueco de formalismo (post-P6)

Esto **no** es un hueco de CSS ni de copy: falta trabajo teórico.

1. **Emergencia 3D completa** de isotropía efectiva (Prop. 2 + campos) desde la red rígida.  
2. **Diccionario TUEP ↔ operadores SME** con umbrales numéricos, no solo el contrato P6.  
3. Coeficientes $A_*$, $\beta$, $A_L$ desde geometría real del disfenoides.  
4. Estabilidad $\chi=0$ en vacío 3D (o contraejemplo).

Hasta (1)–(4), Lorentz efectivo es **hipótesis de emergencia con lemas parciales**, no teorema. Ver nota `Ruta_Lorentz_efectivo_sigma_v1`.

## Falsabilidad y riesgos

- Fallo si $\Delta c/c$ o SME direccional superan cota (F1/P6b).  
- Fallo si LIV lineal (rompe lema / centrosimetría).  
- Fallo si $\chi\neq 0$ produce birrefringencia incompatible (P6c).  
- Si solo se reproduce SR exacta para siempre, F6 deja de discriminar; el peso cae en F1–F5 y en coherencia interna.  
- Unificación sin amplitudes/constantes sigue siendo hipótesis organizacional ([12](12-limitaciones-contraste.html)).

## Siguiente escena del viaje

Misma \(c\) ≠ no-marco. Siguiente: correlaciones y cielo.  
→ [10 · Correlaciones](10-correlaciones-cuanticas.html) · [CMB](cmb-cosmologia-red.html) · [viaje](viaje-del-espacio.html#11--bell-y-correlaciones-hipótesis--hueco-declarado)  
**Riesgo F#:** F6 (emergencia Lorentz no es teorema).

## Referencias

- Nota `Ruta_Lorentz_efectivo_sigma_v1` · `F6_Lorentz_quiralidad_v1` · `Dispersion_3D_red_disfenoides_v1` · `Mecanica_red_disfenoides_v1` (v1.1: cúmulo→tren, $\omega$ leapfrog).  
- Informe v3.1 §6.5, §10, §12, §15–16.  
- Simulación: consola Planck · Red elástica / Puentes · Mecánica (`elasticMesh`; vistas ①②③, CI exacta Eq. 6). Demuestra propagación $\psi$ en red rígida; **no** cierra Lorentz 3D ni $A_L$.  
- Wiki: [03](03-dinamica-tension.html) · [07](07-unificacion-fuerzas.html) · [09](09-dilatacion-mecanica.html) · [11](11-falsabilidad-F1-F6.html) · [c](velocidad-luz-relatividad.html) · [óptica/dispersión](optica-dispersion.html).
