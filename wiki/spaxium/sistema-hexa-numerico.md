---
id: sx-hexa
title: "Fuente · Sistema hexa-numérico"
status: complete
group: spaxium
report: null
demo: null
---

# Fuente · Sistema hexa-numérico

> Estatus: hipótesis de trabajo dentro del laboratorio PureSpace. No es axioma I–VI ni validación empírica.

## La idea simple

Se puede contar la red del Universo en **base 6** (hexa-numérico), no en base 10. El motivo no es tipográfico: el **hexágono** aparece una y otra vez en estructuras naturales densas (nieve, panales, carbono, grafeno), y el decimal solo refleja que el ser humano tiene diez dedos. En paralelo, el cero como «ausencia total» y los decimales/quebrados se tratan como útiles del mundo relativo, no como magnitudes fundamentales de la red.

PureSpace puede definir esa aritmética con rigor y enlazarla a la malla cuantizada. **Todavía no** es un axioma I–VI: queda como hipótesis de conteo geométrico (**H-hexa**). La intuición proviene de fuentes citadas (SpaXium); la formalización, si llega, es de PureSpace / TUEP.

## En una mirada

- No es hexadecimal (base 16). Es **base 6**.
- Los dígitos van del 0 al 5; el valor se lee como en cualquier sistema posicional.
- En la geometría TUEP el 6 ya aparece: cada cubo auxiliar de arista Planck se parte en seis tetraedros de Kuhn.
- La dinámica de ondas **no** se reescribe «en base 6»; el hexa-numérico marca **qué se cuenta en enteros**.

## Dónde encaja

Grupo **Fuentes citadas**. Complementa la ontología del Espacio-sustancia y el mapa de herencia. En el camino técnico: [Axioma II](../axiomas/II-disfenoides.md), [01 · Geometría](../apartados/01-geometria-disfenoides.md), [02 · Cuantización](../apartados/02-cuantizacion-area-volumen.md), [03 · Dinámica](../apartados/03-dinamica-tension.md), [04 · Ondas](../apartados/04-ondas-hertzianas.md).

## Desarrollo

### 1. Definición aritmética

| | Decimal | Hexa-numérico |
|---|---|---|
| Base | 10 | 6 |
| Dígitos | \(0\ldots9\) | \(0\ldots5\) |
| Valor | \(\sum d_k 10^k\) | \(\sum d_k 6^k\) |

Ejemplo: \(24_{10}=40_6\) porque \(4\cdot 6+0=24\).

**Sobre el «sin cero».** En notación posicional el dígito \(0\) es indispensable. La lectura PureSpace es ontológica: el cero etiqueta un **estado nulo** (cara en \(j=0\), tensión sin excitación), no «vacío absoluto».

**Sobre el «sin decimales».** En la red, las magnitudes topológicas (número de celdas, ciclos \(\tau\), longitud de tren \(N\)) viven en \(\mathbb{N}\). Los reales siguen siendo útiles como **límite continuo** \(\lambda\gg\ell_P\).

### 2. Postulado mínimo H-hexa

> **H-hexa (hipótesis de trabajo).** Las magnitudes topológicas de la red —número de celdas, ciclos \(\tau\), longitud de tren \(N\), ocupación por cubo Kuhn— viven en \(\mathbb{N}\). La unidad de agrupación geométrica preferente es el bloque de **6** disfenoides de Kuhn por cubo auxiliar de arista \(\ell_P\). La notación en base 6 representa ese conteo; **no altera** la dinámica de \(\psi\) ni de \(\sigma_{ij}\).

### 3. Integración con espacio cuantizado y ondas

PureSpace ya es discreto: \(\tau\in\mathbb{N}\), salto ≤ 1 celda por ciclo, \(c\equiv\ell_P/\Delta\tau\), ondas = activación \((+)\leftrightarrow(-)\) en malla rígida (\(\dot x_v=0\)).

| Cantidad | Rol del hexa / enteros |
|---|---|
| \(\tau\) | Contador entero; base 6 solo notación opcional |
| Salto por ciclo | \(\{0,1\}\) celdas → define \(c\) |
| Longitud de onda | \(\lambda=N\,\ell_P\), \(N\in\mathbb{N}\) |
| Tren hertziano | \(N\) ciclos espaciales enteros |
| Niveles de cara \(j\) | Escalera discreta (apartado 02) |
| \(\psi_i\), \(\sigma_{ij}\) | Campos sobre la red; el límite \(\omega\approx ck\) pide análisis continuo |

## Fórmulas

Valor posicional en base 6:

$$
n=\sum_{k\ge 0}d_k\,6^{k},\qquad d_k\in\{0,1,2,3,4,5\}.
$$

![Base 6 y bloque Kuhn de seis tetraedros](../../web/img/illustrations/eq-hexa.svg)

*El 6 como agrupación geométrica (hexágono / cubo→6Δ), no como magia tipográfica.*

Velocidad de la red (Axioma V), independiente de la base numérica:

$$
c\equiv\frac{\ell_P}{\Delta\tau}.
$$

![Un salto por ciclo](../../web/img/illustrations/ax-5.svg)

*La cota \(c\) es geométrica: una celda por ciclo.*

Onda discreta de presión (informe §6):

$$
\frac{\psi_i(\tau+1)-2\psi_i(\tau)+\psi_i(\tau-1)}{\Delta\tau^{2}}
=\frac{c^{2}}{\ell_P^{2}}\sum_{j\in\partial i}(\psi_j-\psi_i)-\omega_0^{2}\sin\psi_i .
$$

![Patrón (+)(−) que avanza con vértices fijos](../../web/img/illustrations/eq-wave-discrete.svg)

*La fórmula describe la actualización; el dibujo muestra qué viaja: el patrón, no la malla.*

### 4. Qué no forzar

- No reescribir \(E=\mathcal{T}c^2\) «en base 6».
- No derivar \(c\), \(\ell_P\) o \(\Delta\tau\) del número 6.
- No adoptar cadenas numerológicas (9–18–36–72–25920) como ley física: no derivan de la malla ni de F1–F6.

## Contraste con lo aceptado

| Línea | Relación honesta |
|---|---|
| Aritmética en base \(b\) | Herramienta estándar; base 6 es tan válida como 10 o 2. |
| Laboratorio / SI | Usa decimal y análisis real; el hexa-numérico no cambia mediciones. |
| TUEP | Puede adoptar H-hexa como conteo; los axiomas I–VI no lo exigen. |

## Falsabilidad y riesgos

- H-hexa **por sí sola** no es falsable: es notación + preferencia de agrupación.
- Se vuelve contrastable solo con una **predicción diferencial** (p. ej. reglas de selección en múltiplos de 6) — hoy **no** existe.
- Riesgo de comunicación: presentar numerología como si fuera formalismo TUEP.

## Referencias

- `docs/Spaxium.txt` — secciones sobre sistema decimal / sistema numérico / enteros (obra de Mágnum Astron; **no** peer-reviewed).
- Informe científico v3 §4 (Kuhn / disfenoides), §5–7 (cuantización, dinámica, ondas).
- [Ontología](ontologia-espacio-sustancia.md); [Qué se formaliza](herencia-y-diferencias.md); [01 · Geometría](../apartados/01-geometria-disfenoides.md); [03 · Dinámica](../apartados/03-dinamica-tension.md).
