---
id: ct-ligo
title: "LIGO y ondas gravitatorias"
status: complete
group: contraste
report: "§11.5, §14"
demo: gravity
---

# LIGO y ondas gravitatorias

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## En una mirada

- LIGO/Virgo/KAGRA detectan ondas gravitatorias compatibles con **RG**: polarizaciones tensoriales $h_+,h_\times$, velocidad $\approx c$.
- TUEP las lee como **modos cuadrupolares** de $\sigma_{ij}$ sobre malla **fija** (Axioma VI; apartado 08): cizalladura de tensión, no vértices que oscilan.
- Coherencia: F4 exige dominancia de espín 2; el modo escalar $P$ (respiración) debe estar **suprimido** o no observado.
- No es un sustituto calibrado de las plantillas de RG: es una **imagen ontológica** compatible por construcción del tensor.

## Desarrollo

### 1. Definiciones (consenso)

| Cantidad | RG / LIGO |
|----------|-----------|
| $h_+,h_\times$ | Polarizaciones tensoriales (espín 2) |
| $v_{\mathrm{GW}}$ | $\approx c$ (cotas fuertes post-GW170817) |
| Fuente típica | Binarias compactas; forma de onda de RG |

### 2. Definiciones (TUEP)

| Cantidad | Hipótesis |
|----------|-----------|
| $h_+,h_\times$ | Componentes de cizalladura de $\sigma_{ij}$ |
| $P$ | Traza / presión hidrostática (espín 0) |
| Propagación | Actualización de tensión a $\le c=\ell_P/\Delta\tau$ |
| Geometría | $\dot x_v=0$: la «onda» no es desplazamiento de nodos |

### 3. Cómo se cierra el vacío

El vacío entre «gravedad curva el espacio-tiempo» y «red rígida» se aborda así:

1. Lo que viaja es el **patrón de esfuerzos**, no la malla.
2. El carácter cuadrupolar entra en $\sigma_{ij}$ (Eq. 12).
3. La subpresión $\nabla P$ alrededor de $\mathcal T$ da la atracción efectiva (apartado 08).

Queda abierto: recuperar la métrica efectiva $g_{\mu\nu}$ y las amplitudes de RG desde $\sigma_{ij}$.

## Fórmulas

$$
\sigma_{ij}=\begin{pmatrix}P+h_{+} & h_{\times} & 0\\ h_{\times} & P-h_{+} & 0\\ 0&0&P\end{pmatrix}
$$

![Matriz de regímenes σᵢⱼ](../../../web/img/illustrations/eq-sigma-matrix.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

**Exigencia F4 (lectura operativa):**

$$
\text{señal observada}\ \approx\ \text{combinación de }h_{+},h_{\times};
\qquad
\text{acoplo a }P\ \text{despreciable a la sensibilidad actual}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*Presión, cizalladura y modos dipolares en un mismo campo.*

**Cota de velocidad (consenso + Axioma V):**

$$
|v_{\mathrm{GW}}-c|/c\ \text{acotado por multimessenger};\quad
c\equiv\ell_P/\Delta\tau\ \text{en TUEP}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| LIGO/Virgo | Consenso: GW reales, polarización tensorial |
| RG | Teoría calibrada de formas de onda |
| TUEP | Compatible si $\sigma_{ij}$ incluye cizalladura; no calibra plantillas |
| Hueco cerrado | «¿Cómo hay espín 2 sin métrica dinámica?» → modos de $\sigma$ en red fija |
| Hueco abierto | Límite cuantitativo RG ← $\sigma$ |

## Falsabilidad y riesgos

- **F4:** modos escalares/vectoriales significativos no suprimibles ⇒ tensión con TUEP o con datos.
- No citar LIGO como «confirmación de TUEP»: solo compatibilidad cualitativa.

## Referencias

- Informe v3 §11.5, §14; [08 · Gravedad](../apartados/08-gravedad-subpresion.md); [Axioma VI](../axiomas/VI-tensor-sigma.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
