---
id: ct-optica
title: "Óptica continua vs red discreta"
status: complete
group: contraste
report: "§6.4, §7, §14"
demo: wave
fig: ../img/illustrations/q-discrete.svg
---

# Óptica continua vs red discreta

> Estatus: hipótesis formalizada (PureSpace / TUEP). No constituye validación empírica.

## La idea simple

La óptica y la QED tratan el vacío como continuo a las escalas que medimos: la luz viaja sin dispersión anómala detectable. TUEP afirma una red con paso de Planck. A longitudes de onda mucho mayores que ese paso, la red debe *parecer* continua; cerca del paso aparece el corte de Bragg. El criterio F2 (GRB / Fermi-LAT) acota con fuerza cualquier dispersión lineal; bajo la Eq. 7 del informe la corrección es cuadrática y, a GeV, minúscula.

## En una mirada

- Consenso: en vacío, $\omega\approx ck$ sin dispersión anómala a escalas accesibles.
- TUEP: red discreta que debe parecer continua lejos de la escala de Planck.
- Hay que recuperar Maxwell efectivo y fotones sin masa en el límite largo.
- F2 acota dispersión lineal; con la Eq. 7 el efecto a GeV es indetectable hoy.

## Desarrollo

### 1. Definiciones (consenso)

| Concepto | Física aceptada |
|----------|-----------------|
| Dispersión en vacío | $\omega=ck$ (fotón sin masa) |
| GRB | Cotas sobre $\Delta t(E)$ entre fotones |
| Óptica | Índice $n\approx1$ en vacío; sin birrefringencia del vacío a baja energía |

### 2. Definiciones (TUEP)

| Concepto | Hipótesis |
|----------|-----------|
| Celda | Disfenoides de escala $\ell_P$ |
| Luz | Tren dipolar de $\sigma_{ij}$ (apartado 04) |
| Límite continuo | $\lambda\gg\ell_P$ |
| Corte | $\lambda\sim 2\ell_P$ (Bragg de red) |

### 3. Por qué la red no se ve a GeV

Si hay red, ¿por qué la luz no se dispersa de forma visible? PureSpace responde:

1. La relación $\omega(k)=\frac{2c}{\ell_P}|\sin(k\ell_P/2)|$ da $v_g\approx c[1-(k\ell_P)^2/8]$.
2. Para $E\sim\mathrm{GeV}$, $E/E_P\sim10^{-19}$ ⇒ corrección $\sim10^{-37}$: **indetectable** con F2 actual.
3. Por tanto F2 apenas discrimina hoy; el trabajo abierto es calcular la dispersión **3D real** de la red tetragonal (anisotropía de cristal).

## Fórmulas

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|
$$

![Dispersión de la red (datos)](../../web/img/illustrations/eq-dispersion.svg)

*Curva calculada ω(k) frente a ck.*

$$
v_g=\frac{\partial\omega}{\partial k}=c\cos\frac{k\ell_P}{2}
\approx c\left(1-\frac{(k\ell_P)^{2}}{8}+\cdots\right)
$$

![Velocidad de grupo (datos)](../../web/img/illustrations/eq-vg.svg)

*Curva calculada: v_g/c = cos(k ℓ_P/2).*

**Condición de óptica continua:**

$$
k\ell_P\ll 1\quad\Leftrightarrow\quad\lambda\gg\ell_P
$$

![Límite de onda larga ω ≃ ck](../../web/img/illustrations/eq-dispersion-long.svg)

*Régimen kℓ_P≪1 de la misma curva ω(k).*

**Retraso acumulado (esquema, camino $L$):**

$$
\Delta t\sim\frac{L}{c}\cdot\frac{(k\ell_P)^{2}}{8}
\quad\text{(orden de magnitud bajo Eq. 7)}
$$

![Desigualdad CHSH](../../../web/img/illustrations/eq-bell-CHSH.svg)

*k ℓ_P = E/E_P marca cuándo la red deja de ser «continua».*

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| QED / óptica en vacío | $\omega=ck$; TUEP debe recuperarlo a baja $k$ |
| Fermi-LAT / GRB | Cotas fuertes a dispersión lineal; TUEP (Eq. 7) es cuadrática |
| Red vs continuo | Hipótesis de granularidad ocultable a escalas humanas |
| Modelo Estándar | No incluye $\ell_P$ en el Lagrangiano efectivo de baja energía |

## Falsabilidad y riesgos

- **F2:** si un cálculo 3D predice término lineal u anisotropía óptica por encima de cotas ⇒ falsación.
- **F1:** birrefringencia / anisotropía de $c$ por la red tetragonal.
- No afirmar que «la red ya está demostrada por la óptica».

## Referencias

- Informe v3 §6.4, §7, §14; [03 · Dinámica](../apartados/03-dinamica-tension.md); [04 · Ondas](../apartados/04-ondas-hertzianas.md); [11 · F1–F6](../apartados/11-falsabilidad-F1-F6.md); [Lorentz efectivo + $\sigma$](lorentz-efectivo-sigma.html) (lema de paridad / P6).
