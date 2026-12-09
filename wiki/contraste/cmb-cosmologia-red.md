---
id: ct-cmb
title: "CMB y cosmología de red"
status: complete
group: contraste
report: "§15–16; árbitro §6"
demo: null
fig: ../img/illustrations/eq-cmb-lattice.svg
---

# CMB y cosmología de red

> Estatus: hipótesis formalizada (TUEP). El fondo cósmico de microondas es **dato de consenso**; TUEP **no** lo predice hoy. Esta ficha fija lecturas posibles y el muro de la malla rígida.

## La idea simple

El cielo de microondas es casi uniforme a ≈ 2,725 K, con arrugas de una parte en cien mil. En física aceptada es luz desacoplada tras el Big Bang. En TUEP, hoy, lo más honesto es usarlo como **cota de isotropía** (junto a F1/F6) y declarar la **cosmología de red** como programa abierto — no como resultado.

![CMB · cota · red rígida](../../web/img/illustrations/eq-cmb-lattice.svg)

## En una mirada

- Consenso: CMB negro, isótropo a primer orden, anisotropías ~10⁻⁵, picos acústicos, polarización.
- TUEP: **sin** modelo de expansión, BBN ni espectro CMB (apartado [12](../apartados/12-limitaciones-contraste.md)).
- Lectura mínima: fotones CMB = trenes libres a \(c\) con \(\nu\) de microondas (como en [electromagnetismo cotidiano](electromagnetismo-cotidiano.md)).
- No identificar \(P_0\) con \(T_{\mathrm{CMB}}\) (\(P_0\neq\) vacío QFT).
- Cosmología de red v1.8: D2 cerrado; demo P1–P5 en kernel (anillo, sello **PEDAGOGÍA**); no predicción Planck.

## Dónde encaja

Tras [c y relatividad](velocidad-luz-relatividad.md), [F1–F6](../apartados/11-falsabilidad-F1-F6.md) y [limitaciones §3.8](../apartados/12-limitaciones-contraste.md). Complementa [LIGO](ligo-ondas-gravitatorias.md) (otro fondo de ondas) y la [ruta Lorentz](lorentz-efectivo-sigma.md).

## Desarrollo

### 1. Qué hay que reproducir (consenso)

| Observable | Orden de magnitud / hecho |
|------------|---------------------------|
| Temperatura | \(T_0\approx 2{,}725\,\mathrm{K}\) |
| Espectro | Cuerpo negro a alta precisión |
| Isotropía | Dipolo cinemático + anisotropías intrínsecas \(\delta T/T\sim 10^{-5}\) |
| Picos | Espectro de potencias acústico (ΛCDM) |
| Polarización | E-modes; B-modes = frontera abierta |

Ninguno de estos números sale hoy de la red de disfenoides.

### 2. Tres lecturas TUEP (hipótesis)

| Lectura | Idea | Estado |
|---------|------|--------|
| **A · Cota** | La isotropía del CMB aprieta un eje preferente de malla (F1/F6) | Operativa ya como muro cualitativo |
| **B · Tren libre** | CMB = baño de trenes a \(c\) en el Presente | Compatible con ontología; **sin** \(T(\nu)\) ni origen |
| **C · Desacoplo de red** | Época densa → luego “last scattering” en lenguaje \(P\), \(\sigma_{ij}\), \(\tau\) | Requiere cosmología de red (abierta) |

La lectura **A** es la única que no inventa dinámica nueva. **B** y **C** son programas, no resultados.

### 3. ¿Se puede desarrollar cosmología de red?

**Sí, como programa de investigación**, no como capítulo cerrado. Condiciones mínimas:

1. **Malla rígida (\(\dot x_v=0\)) vs expansión.** Los vértices no se mueven. La “expansión” no puede ser arrastre de nodos; tiene que ser *efectiva*: por ejemplo escala emergente \(a(\tau)\) leída en longitudes de onda / densidades de trenes / presión media, sin mover la geometría de vértices.
2. **Presente Global.** Una foliación \(\tau\in\mathbb{N}\) ya privilegia un “ahora”; conviene al CMB (un cielo de última dispersión) pero choca con la RE estándar si no emerge Lorentz a baja energía (F6).
3. **Conservación y \(c\).** Ningún canal de información >\(c\); el CMB sigue siendo luz a \(c\), no un “medio arrastrado”.
4. **Criterio de victoria.** Al menos un observable diferencial (p. ej. desviación predicha del espectro de potencias, o cota TUEP-específica de anisotropía ligada a ejes de red) — ver informe §16.

**Orden de trabajo**

1. ~~CMB como cota de isotropía ↔ F1/F6~~ (esta ficha).
2. ~~Definir \(a(\tau)\) efectivo~~ — nota [`Cosmologia_red_escala_efectiva_v1`](../../public/reports/Cosmologia_red_escala_efectiva_v1.md) (§5 abajo).
3. ~~Esbozo de desacoplo~~ — cualitativo en la misma nota (§6 abajo).
4. ~~Dilución + ansatz \(H^2=\kappa^2\hat\rho\)~~ — nota v1.1 (§7 abajo); microfundamento D2 **abierto**.
5. ~~\(\Gamma_{\mathrm{int}}\) esquemático + \(\tau_{\mathrm{dec}}\)~~ — nota v1.2 (§6).
6. ~~D2a \(E_B[\psi]\) + \(f_e(a)\) logística~~ — nota v1.3 (§8).
7. ~~D2b dilución R1/R2~~ — nota v1.4 (§9).
8. ~~D2c \(\mathbf{k}\to0\) no da \(H^2\propto\rho\)~~ — nota v1.5 (§10).
9. ~~D2d \(\kappa_H\) libre + balance D2~~ — nota v1.6 (§11).
10. ~~Programa P1–P5 hacia \(C_\ell\)~~ — nota v1.7 (§12).
11. ~~Demo numérica P1–P5 (kernel)~~ — nota v1.8 (§13).
12. Esfera 2D / \(f_e\) de red / ligadura global nueva — **abierto**.

### 4. Qué no hacer

- Decir que TUEP “explica” el CMB o los picos acústicos.
- Equivaler \(P_0\) o la energía del vacío de red con \(T_{\mathrm{CMB}}\) o con la constante cosmológica.
- Usar visualizaciones didácticas de la consola como evidencia cosmológica.

### 5. Escala efectiva \(a(\tau)\) (nota v1)

![a(τ) efectivo · vértices fijos](../../web/img/illustrations/eq-a-tau-effective.svg)

Con \(\dot x_v=0\), la longitud operativa de un camino de \(N\) pasos de red es

$$
L(\mathcal{P},\tau)=a(\tau)\,\chi(\mathcal{P})\,\ell_P,
\qquad \chi=N_{\mathrm{pasos}}.
$$

Los vértices no se mueven: \(\chi\) es comóvil. \(a(\tau)\) reescala la **lectura** física (longitud de onda de trenes, densidades). Convenio: \(a(\tau_0)=1\) «hoy».

| Lectura | Esquema |
|---------|---------|
| Onda | \(\lambda_{\mathrm{op}}=a\,\lambda_{\mathrm{com}}\) |
| Densidad de trenes | \(n_\gamma\propto a^{-3}\) (si se conserva el número en volumen comóvil) |
| Radiación | \(\rho_\gamma\propto a^{-4}\) si \(E\propto 1/\lambda_{\mathrm{op}}\) |
| Rojo | \(1+z=a_{\mathrm{obs}}/a_{\mathrm{em}}\) |

El tiempo de vuelo a \(c\) entre dos marcas separadas \(\chi\) celdas sigue siendo \(\Delta\tau=\chi\) ciclos: \(c\equiv\ell_P/\Delta\tau\) no se rompe.

### 6. Desacoplo y \(\Gamma_{\mathrm{int}}\) (v1.2)

$$
\Gamma_{\mathrm{int}}=n_{e,\mathrm{op}}\,\sigma_{\mathrm{eff}}\,c,
\qquad
n_{e,\mathrm{op}}=f_e\,n_{m,\mathrm{op}}\propto a^{-3},
\qquad
\tau_{\mathrm{dec}}:\ \Gamma_{\mathrm{int}}(a)=H(a).
$$

\(\hat\sigma=\sigma_{\mathrm{eff}}/\ell_P^2\) = un parámetro geométrico; \(f_e(a)\) = input esquemático (recombinación de red **no** derivada). Tras el desacoplo: patrón comóvil congelado + rojo \(1/a_{\mathrm{dec}}\).  
**No** hay \(T_{\mathrm{CMB}}\) ni \(C_\ell\) desde esto.

### 7. Dilución y \(\dot a\) (v1.1)

**D0 · Contabilidad** (dado \(a\)): trenes \(\rho_\gamma\propto a^{-4}\); nudos \(\rho_m\propto a^{-3}\) si se conservan números comóviles.

**D1 · Ansatz de cierre** (*pedagogía* tras D2c; *no* teorema del panal):

$$
H(\tau)^2=\kappa_H^2\big(\hat\rho_\gamma+\hat\rho_m\big),
\qquad
\hat\rho_i=\rho_i/\rho_0,
\qquad
H=\frac{a(\tau+1)-a(\tau)}{a(\tau)}.
$$

Knob \(\kappa_H\) (≠ \(\kappa_{\mathrm{LF}}\) del leapfrog); \(P_0,\rho_0\) = vacío mecánico — **no** \(T_{\mathrm{CMB}}\) ni \(\Lambda\).

**D2 · Microfundamento (cerrado v1.6):** D2a–b numerador/\(a^{-n}\); D2c no Friedmann; D2d \(\kappa_H\) libre. Sin microfundamento elástico de \(H\).

Cadena operativa: \(a\to H_{\mathrm{ansatz}}\to\Gamma_{\mathrm{int}}\to\tau_{\mathrm{dec}}\).

### 8. D2a y \(f_e(a)\) (v1.3)

![D2a · energía E_B en bloque fijo](../../web/img/illustrations/eq-e-psi-block.svg)

$$
E_B[\psi]=\sum_i\tfrac12(\Delta_\tau\psi_i)^2+\sum_{\langle ij\rangle}\tfrac14\kappa(\psi_j-\psi_i)^2,
\qquad
\hat\rho_\psi=\frac{E_B}{N\rho_0}.
$$

\(P_0\) = rigidez, **no** \(\rho_\Lambda\) ni \(T_{\mathrm{CMB}}\).  
\(f_e(a)=f_\infty+(f_0-f_\infty)/(1+e^{(a-a_\star)/w})\) = input declarado (no recombinación de red). Ejemplo algebraico \(\Gamma_{\mathrm{int}}=H\) en la nota — **no** \(z\sim1100\).

### 9. D2b · dilución bajo \(a\) (v1.4)

![D2b · lecturas R1 y R2](../../web/img/illustrations/eq-d2b-dilution.svg)

La Eq. 6 **no** conoce \(a\). Con \(V_{\mathrm{op}}=a^3 N\):

| Regla | Resultado |
|-------|-----------|
| R1 · solo volumen | \(\rho\propto a^{-3}\) — OK nudos; **insuficiente** para radiación |
| R2 · + rojo \(E\propto a^{-1}\) | \(\rho_\gamma\propto a^{-4}\) — coherente con D0; **no** sale del leapfrog solo |
| R3 · rescalar \(\psi\) a dedo | Desaconsejado (§16) |

### 10. D2c · modo \(\mathbf{k}=0\) (v1.5)

![D2c · k→0 no da Friedmann](../../web/img/illustrations/eq-d2c-k0.svg)

Continuo lineal: \(\partial_\tau^2\bar\psi=0\). Sine-Gordon homogéneo: péndulo en \(\bar\psi\). Gravedad local (Eq. 13–14) ≠ ligadura cosmológica.  
**Veredicto:** no afirmar «Friedmann desde disfenoides» vía Eq. 6; D1 queda ansatz pedagógico de un knob.

### 11. D2d y balance (v1.6)

![D2d · κ_H ≠ κ_LF](../../web/img/illustrations/eq-d2d-kappa.svg)

\(\kappa_{\mathrm{LF}}\approx 0{,}2\,c^2\) = acoplo CFL del grafo. \(\kappa_H\) = knob de \(H^2=\kappa_H^2\hat\rho\) — **libre** \(\mathcal{O}(1)\); demos \(\kappa_H=1\). No hay valor geométrico único. Mapa D2a–d **cerrado**.

### 12. Programa hacia \(C_\ell\) (v1.7)

![P1–P5 hacia C_ℓ](../../web/img/illustrations/eq-cl-program.svg)

| Paso | Idea |
|------|------|
| P1 | CI de \(\delta_m,\delta_\gamma\) (input; sin inflación TUEP) |
| P2 | Fluido acoplado mientras \(\Gamma_{\mathrm{int}}\gg H\) |
| P3 | Proyectar en la esfera \(\chi_{\mathrm{dec}}\) en \(\tau_{\mathrm{dec}}\) |
| P4 | Transferencia → \(C_\ell\) |
| P5 | Contraste diferencial / cota F1 (§16) |

**No** hay predicción de picos ni \(C_\ell\) de Planck.

### 13. Demo kernel P1–P5 (v1.8)

`runPerturbDemo` en `simulations/tuep-kernel` (`cosmosPerturb.js`): anillo 1D, \(c_s=1/\sqrt{3}\), \(a_{\mathrm{dec}}\) por \(\Gamma_{\mathrm{int}}=H\), \(C_\ell\) de Fourier del anillo. Sello **PEDAGOGÍA** — no esfera, no ajuste a datos.

```bash
cd simulations/tuep-kernel && npm test
```

Nota completa: [`Cosmologia_red_escala_efectiva_v1.md`](../../public/reports/Cosmologia_red_escala_efectiva_v1.md) (v1.8).

## Contraste y falsabilidad

| Afirmación | Registro |
|------------|----------|
| Existe un fondo de microondas ≈ 2,7 K casi isótropo | **Consenso** (dato) |
| Ese fondo es luz desacoplada en ΛCDM | **Consenso** (modelo) |
| En TUEP los fotones CMB son trenes a \(c\) | **Hipótesis** de traducción |
| TUEP predice \(T_0\) o \(C_\ell\) | **Falso hoy** (hueco) |
| Isotropía CMB acota un eje de malla detectable | **Cota** útil para F1/F6 |
| Cosmología de red cerrada | **Abierta** |

*Fallo cosmológico de la rama:* imposibilidad de definir expansión efectiva sin romper \(\dot x_v=0\) o F1/F6; o predicción de anisotropía de red por encima del CMB/SME.

## Siguiente escena del viaje

El CMB aprieta isotropía; ahora el muro de caída.  
→ [11 · Falsabilidad F1–F6](11-falsabilidad-F1-F6.html) · [viaje](viaje-del-espacio.html#13--falsabilidad-f1f6-método)  
**Riesgo F#:** F1 / F6; cosmología \(a(	au)\) abierta.

## Referencias

- Nota v1.8: [`Cosmologia_red_escala_efectiva_v1.md`](../../public/reports/Cosmologia_red_escala_efectiva_v1.md).
- Informe Científico General §15–16; Informe árbitro §6 (cosmología abierta).
- Wiki: [12 · Limitaciones](../apartados/12-limitaciones-contraste.md) · [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md) · [c y relatividad](velocidad-luz-relatividad.md).
- Consenso: mediciones CMB (COBE/WMAP/Planck) — citar papers al comité; aquí solo el marco.
