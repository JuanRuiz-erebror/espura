# F3 · Ruido de tensión y espectro $S(f)$ (v1)

| Campo | Valor |
|-------|--------|
| Proyecto | **Espura** / formalismo **TUEP** |
| Estatus | **Hipótesis formalizada** — no validación empírica |
| Fecha | 2026-12-01 |
| Prueba | F3 (Holometer / ruido de «pixelación») |
| Predicciones | **P4** (nula posicional) · **P4b** (cota de tensión) |

---

## 1. Qué excluía el Holometer

Modelos de espacio «holográfico / pixelado» predicen ruido de **posición** correlacionado entre brazos, con densidades espectrales del tipo

$$
S_x(f)\sim \frac{\ell_P\,L}{f}
\quad\text{(esquema holográfico 2D; orden de magnitud)}
$$

en un interferómetro de longitud $L$. El Holometer (Fermilab) ha **excluido** esas familias simples. Eso no confirma TUEP; solo mata esas alternativas.

---

## 2. Predicción P4 — canal posicional nulo

TUEP impone $\dot x_v=0$: los vértices de la red **no fluctúan**. Por tanto

$$
S_x^{\mathrm{(TUEP)}}(f)=0
\qquad\text{(P4)}
$$

en el sentido de ruido de **geometría de vértices**. Cualquier señal del tipo holográfico-posicional **no** es predicción TUEP.

**Estado:** compatible con el resultado Holometer (esos modelos quedaron fuera; TUEP no los afirmaba).  
**Fallo de P4:** evidencia robusta de jitter posicional de red a escala $\ell_P$ que exija $\dot x_v\neq 0$.

---

## 3. Predicción P4b — si hay ruido, es de tensión

La dinámica vive en $\sigma_{ij}$ (caras/aristas). Un canal residual sería ruido de **tensión**, no de posición. Hipótesis operativa v1 (cota, no detección esperada):

Cada modo de cara en un volumen $\sim L^{3}$ aporta como mucho energía de punto cero $\sim\tfrac12\hbar\omega$ hasta un corte $\omega_c\le c/\ell_P$. El acoplamiento a la fase óptica de un brazo es a través de la variación relativa de índice/presión

$$
\frac{\delta\phi}{2\pi}\sim \frac{L}{\lambda}\,\frac{\delta P}{P_0}.
$$

Traducido a densidad espectral equivalente de longitud (blanca, tras promediar $N\sim L/\ell_P$ celdas a lo largo del brazo):

$$
S_L^{\mathrm{(tens)}}(f)\;\lesssim\;\frac{\ell_P^{4}}{c\,L}
\qquad\text{(P4b · cota superior esquemática)}
$$

(dimensiones $\mathrm{m}^{2}/\mathrm{Hz}$; el factor $1/N$ es el promedio espacial; el prefactor $\mathcal{O}(1)$ geométrico del disfenoides queda abierto).

### Número de referencia

Holometer: $L\sim 40\,\mathrm{m}$:

$$
S_L^{1/2}\lesssim\sqrt{\frac{\ell_P^{4}}{c L}}\sim 2\times 10^{-75}\,\mathrm{m/\sqrt{Hz}}
$$

irrisorio frente al ruido de disparo típico ($\sim 10^{-18}$–$10^{-16}\,\mathrm{m/\sqrt{Hz}}$).  
**Consecuencia:** P4b **no** predice señal Holometer detectable; F3 sigue poco discriminante en el canal de tensión, pero ya no es un hueco vacío: hay **nula posicional** + **cota de tensión**.

---

## 4. Reglas de fallo

| Observación | Lectura |
|-------------|---------|
| Señal holográfica-posicional tipo $S_x\sim \ell_P L/f$ | Contradice P4 ($\dot x_v=0$) |
| Señal de tensión con $S_L$ por encima de P4b y atribuible a red | Rama de fluctuaciones de $\sigma$ demasiado fuerte → recalibrar o falsar |
| Nulo hasta ruido de disparo | Compatible con P4 + P4b |

---

## 5. Relación con F2 / dispersión 3D

La misma centrosimetría que impide LIV lineal (nota dispersión 3D) hace que el ruido de tensión, si es estacionario e isótropo emergente, no fije un eje absoluto a baja energía. Un espectro anisótropo ligado a la red reabriría F1/F6.

---

## 6. Para el árbitro

- **Antes:** F3 = «sin predicción».  
- **Ahora:** P4 (nula posicional) + P4b (cota $S_L$ irrisoria a kHz).  
- **Honestidad:** no se reclama que Holometer «apoye» TUEP; solo que TUEP no afirmaba lo excluido, y que el canal de tensión queda acotado por debajo de lo medible hoy.

*Espura / TUEP · F3_ruido_tension_S_f_v1 · hipótesis formalizada.*
