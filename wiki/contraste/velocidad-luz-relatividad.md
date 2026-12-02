---
id: ct-c
title: "c y relatividad (lo medido vs TUEP)"
status: complete
group: contraste
report: "§3, §12, §14"
demo: wave
---

# $c$ y relatividad (lo medido vs TUEP)

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

## En una mirada

- En física aceptada, $c=299\,792\,458$ m/s es **definitorio** del metro y aparece como invariante de la relatividad especial (RE) y como velocidad de las ondas gravitatorias en RG (dentro de cotas).
- TUEP **define** $c\equiv\ell_P/\Delta\tau$: el ritmo máximo de la red (Axioma V). Si se toma el $c$ medido, se obtiene $\Delta\tau=\ell_P/c$ (tiempo de Planck): es **definición**, no predicción independiente.
- La relatividad observada (dilatación, isotropía, no señalización >$c$) debe recuperarse como **límite efectivo** de la dinámica de red (apartado 09; F1/F6).
- Coherencia: TUEP no compite con el valor numérico de $c$; compite con la **ontología** (¿invariante de métrica o cota de salto de celda?).

## Desarrollo

### 1. Definiciones (consenso)

| Símbolo | Física aceptada |
|---------|-----------------|
| $c$ | Velocidad de la luz en vacío; invariante de Lorentz |
| RE | Transformaciones de Lorentz; $E^2=(pc)^2+m^2c^4$ |
| Señalización | Ningún canal de información supera $c$ |

### 2. Definiciones (TUEP)

| Símbolo | Hipótesis Espura / TUEP |
|---------|-------------------------|
| $\ell_P$ | Escala de celda (longitud de Planck como tamaño de disfenoides) |
| $\Delta\tau$ | Duración de un ciclo de actualización global |
| $c$ | $c\equiv\ell_P/\Delta\tau$: como máximo **una celda por ciclo** |
| $\tau$ | Contador entero del Presente Global (Axioma III–IV); no es dimensión $t$ |

### 3. Cómo se cierra el vacío

El vacío sería: «una red fija rompe Lorentz». Espura responde en dos capas:

1. **Cinemática efectiva:** a $\lambda\gg\ell_P$, la red debe parecer isótropa y con $c$ única (F1); la dilatación se lee como dinámica de tensión (apartado 09), no como «tiempo propio» fundamental.
2. **No señalización:** Axioma V impide saltos >1 celda/ciclo ⇒ cota dura $c$ para perturbaciones de $\sigma_{ij}$.

**Justificaciones parciales (2026-12):** lema de paridad bajo centrosimetría (sin LIV lineal); contrato P6 $\varepsilon_L\lesssim A_L(\ell_P/\lambda)^{2}$; Prop. 2 como síntoma de continuo tipo sine-Gordon. Homogeneidad del panal **no** implica isotropía continua. Programa completo: [Lorentz efectivo + $\sigma$](lorentz-efectivo-sigma.html).

Lo que **aún no está cerrado**: derivación completa del grupo de Lorentz desde la red **3D**; coeficiente $A_L$ geométrico; F6 operativo vía F1+SME (no «$c$ de ida» ingenua).

## Fórmulas

$$
c\equiv\frac{\ell_P}{\Delta\tau}
\qquad\Rightarrow\qquad
\Delta\tau=\frac{\ell_P}{c}\approx 5{,}39\times 10^{-44}\,\mathrm{s}
\quad\text{(si $c$ y $\ell_P$ son los valores Planck/aceptados)}
$$

![Tren de celdas: c = ℓ_P/Δτ](../../web/img/illustrations/eq-c-train.svg)

*Como máximo 1 celda por ciclo Δτ.*

**Relación energía–momento (consenso; TUEP debe recuperar en límite):**

$$
E^{2}=(pc)^{2}+m^{2}c^{4}
$$

![Límite de reposo / relativista efectivo](../../../web/img/illustrations/eq-master-rest.svg)

*Si 𝒯 ≡ m en reposo, se recupera E=mc² como lectura operativa.*

**Dispersión de red (Eq. 7 del informe, esquema 1D):**

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|
\qquad\Rightarrow\qquad
v_g=c\cos\frac{k\ell_P}{2}\approx c\left[1-\frac{(k\ell_P)^{2}}{8}\right]
$$

![Velocidad de grupo (datos)](../../web/img/illustrations/eq-vg.svg)

*Curva calculada: v_g/c = cos(k ℓ_P/2).*

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Valor de $c$ | Consenso; TUEP lo **adopta**, no lo predice |
| RE / Lorentz | Consenso cinemático; TUEP debe emergerlo (abierto) |
| $c$ de GW (LIGO) | Compatible con $c$ electromagnética dentro de cotas |
| TUEP | Ontología de red; riesgo F1/F6 si el marco no se oculta |

## Falsabilidad y riesgos

- **F1 / F6:** fallo si aparece marco privilegiado o anisotropía incompatible.
- **F2:** si la dispersión de red no es compatible con GRB (hoy, bajo Eq. 7, el efecto es minúsculo a GeV).
- No presentar $\Delta\tau=\ell_P/c$ como «éxito predictivo».

## Referencias

- Informe v3 §3, §12, §14; [Axioma V](../axiomas/V-velocidad-c.md); [09 · Dilatación mecánica](../apartados/09-dilatacion-mecanica.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md).
