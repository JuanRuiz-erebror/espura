---
id: ct-bell
title: "Bell y correlaciones"
status: complete
group: contraste
report: "§13"
demo: null
---

# Bell y correlaciones

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.

## La idea simple

Los experimentos tipo Bell (Nobel 2022) excluyen el realismo local clásico con independencia de medida. La mecánica cuántica aceptada reproduce las estadísticas observadas. TUEP esboza tres lecturas posibles —onda única, superdeterminismo de red, Presente Global— pero **no cierra Bell**: aún no hay modelo en la red con estadística CHSH ni regla de Born. El hueco se declara; no se vende como solución.

## En una mirada

- Hecho experimental: las desigualdades de Bell se violan.
- La MQ aceptada encaja con los datos (correlaciones del singlete, cota de Tsirelson).
- TUEP ofrece tres lecturas especulativas; ninguna basta todavía.
- Coherencia: se declara el muro multipartícula; no se presenta como resultado.

## Desarrollo

### 1. Definiciones (consenso)

**Premisas de Bell:** (i) localidad, (ii) realismo (valores predefinidos), (iii) independencia de medida.

**Desigualdad CHSH:**

$$
|S|=|E(a,b)-E(a,b')+E(a',b)+E(a',b')|\le 2
\quad\text{(local-realista)}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

**MQ:** $|S|_{\max}=2\sqrt2$, $E(a,b)=-\cos(a-b)$ (singlete).

### 2. Definiciones (TUEP)

| Lectura | Premisa que afloja | Estado |
|---------|-------------------|--------|
| $\Psi_{AB}[\mathcal C(\tau)]$ modo colectivo | Separabilidad / realismo de pares | Esquema |
| Superdeterminismo de red | Independencia de medida | Especulativo |
| Presente simultáneo $\tau$ | Localidad dinámica (estado global) | Especulativo |

### 3. Dónde se sitúa TUEP

La objeción habitual es: «una red local 3D no puede llevar entrelazamiento». TUEP **no lo niega como teorema**; propone líneas de reinterpretación y exige, para cerrarlas:

1. Modelo explícito con $E(a,b)=-\cos(a-b)$.
2. Regla de Born.
3. Problema de la medida.
4. Sin señalización >$c$ (Axioma V).

Hasta entonces, el apartado 10 es **hipótesis de trabajo**, no resultado.

**Núcleo hoy.** `entangle.js` calibra CHSH contra la MQ de libro; no deriva correlaciones desde la malla. No confundir el demo de la consola con un cierre de Bell.

## Fórmulas

$$
\Psi_{AB}=\Psi_{AB}\big[\mathcal{C}(\tau)\big]
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

$$
E(a,b)=-\cos(a-b),\qquad |S|_{\max}^{\mathrm{MQ}}=2\sqrt2
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Un solo fotograma \(\mathcal{C}(\tau)\); sin señal superlumínica.*

$$
c=\frac{\ell_P}{\Delta\tau}
\quad\Rightarrow\quad
\text{ninguna perturbación > 1 celda/ciclo (no FTL de señal)}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| MQ / experimentos Bell | Consenso: violación de desigualdades locales-realistas |
| Variables ocultas locales | Excluidas (con lagunas cerradas en lo esencial) |
| TUEP | No reproduce aún CHSH; tres lecturas abiertas |
| Modelo Estándar | Usa MQ; no «explica» la interpretación; TUEP tampoco |

## Falsabilidad y riesgos

- Criterio de caída práctico: si se exige un modelo local-realista ingenuo sobre la red **sin** abandonar ninguna premisa de Bell ⇒ incompatible con experimento.
- Riesgo de comunicación: nunca presentar este tema como «TUEP explica el entrelazamiento».

## Referencias

- Informe v3 §13; [10 · Correlaciones cuánticas](../apartados/10-correlaciones-cuanticas.md); [12 · Limitaciones](../apartados/12-limitaciones-contraste.md).
