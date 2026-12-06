# Informe breve para árbitro — TUEP (v1)

| | |
|--|--|
| **Proyecto** | TUEP |
| **Formalismo** | TUEP — Teoría Unificada del Espacio Puro |
| **Estatus** | Hipótesis formalizada · **no** teoría validada |
| **Documento** | Resumen auditable (~15 pp equivalentes) |
| **Canónico largo** | Informe científico v3.1 |
| **Predicciones** | `Predicciones_diferenciales_TUEP_v1.md` (+ PDF) |
| **Dispersión 3D** | `Dispersion_3D_red_disfenoides_v1.md` (+ PDF) — sin LIV lineal si acoplos centrosimétricos |
| **F3 / F5 / F6** | P4–P4b · P5–P5b · **P6–P6c** (`F6_Lorentz_quiralidad_v1`) |
| **Código** | https://github.com/JuanRuiz-erebror/espura |
| **Fecha** | 2026-12-01 |

> Pedido al árbitro: evaluar **coherencia interna**, **falsabilidad operativa** y **calidad de las predicciones diferenciales**. No se solicita aval empírico.

---

## 1. Resumen ejecutivo (1 página)

TUEP formaliza una hipótesis: el universo es **una sola sustancia espacial** cuantizada en **disfenoides tetragonales** rígidos (vértices fijos). La dinámica es solo **tensión (+) / distensión (−)** en caras y aristas. El tiempo no es dimensión física: hay un Presente Global indexado por $\tau\in\mathbb{N}$. La velocidad de la luz es el salto máximo de una celda por ciclo, $c\equiv\ell_P/\Delta\tau$. Masa y energía se condensan en $E=\mathcal{T}\,c^{2}$.

Las cuatro interacciones se leen como **regímenes** de un mismo tensor $\sigma_{ij}$ (presión + cizalladura $h_{+},h_{\times}$ + modos dipolares). SpaXium / Mágnum Astron se citan como **inspiración**, no como marca ni aval.

Este breve fija tres predicciones numéricas (P1–P3) ligadas a F2, F4 y F1; declara huecos (F3, F5, F6); y pide rechazo o seguimiento según reglas explícitas.

**Veredicto que pedimos del árbitro (elige uno):**

1. *Procedente para seguimiento* — formalismo auditable + predicciones mínimas; exigir cálculo 3D / F5.
2. *Insuficiente* — falta derivación o las predicciones no discriminan.
3. *Excluible ya* — contradicción interna o con datos bajo las reglas de P1–P3.

---

## 2. Ontología y axiomas (compacto)

| Ax. | Contenido |
|-----|-----------|
| I | Espacio = sustancia única; sin vacío absoluto |
| II | Ladrillo = disfenoides tetragonal; teselación cerrada |
| III | Vértices fijos ($\dot x_v=0$); dinámica = tensión/distensión |
| IV | Presente Global $\tau$; sin dimensión temporal ontológica |
| V | $c\equiv\ell_P/\Delta\tau$ |
| VI | Unificación en $\sigma_{ij}$ |

**Ecuación maestra**

$$
E=\mathcal{T}\,c^{2}=\mathcal{T}\left(\frac{\ell_P}{\Delta\tau}\right)^{2}
$$

**Por qué el tetraedro regular no basta.** No tesela $\mathbb{R}^{3}$ solo; el disfenoides tetragonal sí admite panales cara–cara / arista–arista. Detalle geométrico: informe v3.1 §4–5 y wiki axioma II.

---

## 3. Dinámica mínima

Onda en red (esquema, Eq. 6–7 del informe largo):

$$
\omega(k)=\frac{2c}{\ell_P}\left|\sin\frac{k\ell_P}{2}\right|,\qquad
v_g=c\cos\frac{k\ell_P}{2}.
$$

Límite $\lambda\gg\ell_P$: $v_g\to c$.  
Materia: solitones de tensión $\mathcal{T}$ (nudos / orbitales).  
Gravedad (esquema): subpresión $P_{\mathrm{esp}}$ + modos $(h_{+},h_{\times})$ sin mover vértices (Eq. 13–17).

Las simulaciones web son **didácticas**, no un motor continuum completo. No deben citarse como evidencia.

---

## 4. Predicciones diferenciales (núcleo evaluable)

Constantes: $\ell_P=1{,}616255\times 10^{-35}\,\mathrm{m}$, $E_P\simeq 1{,}221\times 10^{19}\,\mathrm{GeV}$.

### P1 — F2 · Retraso GRB cuadrático

$$
\Delta t_{\mathrm{TUEP}}\approx\frac{D}{2c}\left(\frac{E}{E_P}\right)^{2}
$$

| Caso | $\Delta t_{\mathrm{TUEP}}$ | $\Delta t$ lineal (no predicho por Eq. 7) |
|------|----------------------------|------------------------------------------|
| 31 GeV, 1 Gpc | $\sim 3\times 10^{-19}\,\mathrm{s}$ | $\sim 0{,}26\,\mathrm{s}$ |

**Lectura:** F2 actual acota LIV lineal; P1 afirma efecto TUEP indetectable a GeV. Discriminación débil hoy; valor = **negación** del lineal como predicción Eq. 7.

**Fallo:** retraso lineal de propagación confirmado, o cuadrático con coeficiente ≠ $D/(2c E_P^{2})$.

### P2 — F4 · $|v_{\mathrm{GW}}-c|/c$ y modo escalar

$$
\left|\frac{v_{\mathrm{GW}}-c}{c}\right|\approx\frac{(k\ell_P)^{2}}{8}
\quad\Rightarrow\quad
\sim 10^{-82}\ \text{a}\ 100\,\mathrm{Hz}.
$$

Compatible con GW170817 ($|\Delta v/c|\lesssim 10^{-15}$).  
A LO: $f_{\mathrm{scalar}}\approx 0$ (presión hidrostática no radiativa). Fallo: modo escalar robusto no suprimible.

### P3 — F1 · Isotropía emergente vs rama cruda

- Rama **cruda** (anisotropía geométrica $\sim 0{,}17$): **excluida** por $|\Delta c/c|\lesssim 10^{-17}$.
- Rama **emergente:** $|\Delta c/c|\le A_{\ast}(\ell_P/\lambda)^{2}$. En óptico queda $\ll 10^{-17}$; F1 no aprieta $A_{\ast}$ aún.

**Fallo:** anisotropía de lab $\gtrsim 10^{-17}$ con eje absoluto, o imposibilidad de emergencia $n\ge 2$.

Detalle numérico: `Predicciones_diferenciales_TUEP_v1.md` y `web/simulations/js/falsifyModels.js`.

---

## 5. Semáforo F1–F6 (honesto)

| | Prueba | Estado con P1–P3 | Nota |
|---|--------|------------------|------|
| F1 | Isotropía $c$ | Rama cruda muerta; emergente viva | Falta cálculo 3D de $A_{\ast}$ |
| F2 | Dispersión GRB | P1 bajo cota; poco discrimina | Hueco: ¿término lineal 3D? |
| F3 | Holometer | **Sin predicción** | Declarado |
| F4 | Polarizaciones / $v_{\mathrm{GW}}$ | P2, P2b compatibles | Testar $f_{\mathrm{scalar}}$ |
| F5 | BMV | **Sin predicción numérica** | Declarado |
| F6 | Marco de red | P6–P6c; amenaza con umbral | Emergencia hipotética; fallo vía SME/χ |

---

## 6. Limitaciones (no negociables en la presentación)

1. No hay espectro de partículas derivado (masas, mezclas).
2. Bell / no localidad: reinterpretación especulativa, no teorema.
3. Cosmología (expansión, CMB, BBN): frente abierto; la red fija no implica aún modelo cosmológico cerrado.
4. Sims = pedagogía.
5. Cotas citadas como **órdenes de magnitud** hasta fijar bibliografía primaria en una nota de refs.

---

## 7. Qué sí es auditable ya

- Separación marca / fuente / consenso.
- Axiomas y ecuación maestra escritos.
- Criterios F1–F6 públicos (wiki §11 + consola `#falsify`).
- Tres predicciones con fórmula, número y regla de fallo (este paquete v1).
- Repositorio clonable.

---

## 8. Criterios de victoria (resumen; detalle en informe general §16)

| Código | Exigencia de entrada | ¿Factible? | Estado |
|--------|----------------------|------------|--------|
| E1 | $A_L$/$\chi$ + mapa SME | Cálculo de red: sí | Parcial (lema sí; número no) |
| E2 | Continuo → SR + EH (o desvío medible) | Programa: sí; cerrado: no | Abierto |
| E3 | Predicción diferencial **alcanzable** (TUEP ≠ consenso en ventana real) | Definible; P1–P3 aún no discriminan | Débil |
| E4 | Note con revisión externa | Editorial: sí | Pendiente |

Victoria empírica = al menos un observable $\mathcal{O}$ donde TUEP diga $X$, el consenso diga otra cosa, y salga $X$. Cosmología CMB / espectro de potencias: frente abierto (§6 de este breve). Lista completa y exclusiones: **Informe general §16** (rev. 06/12/2026).

## 9. Preguntas concretas al árbitro

1. ¿Es P1–P3 un mínimo aceptable de «predicción diferencial», o exige usted al menos un observable donde TUEP y el consenso **difieran dentro del alcance experimental próximo** (E3)?
2. ¿Considera la rama emergente de F1 (P3) una hipótesis legítima, o un ajuste verbal hasta el cálculo 3D de $A_L$ (E1)?
3. ¿Priorizar siguiente entregable: (A) E1 dispersión/$A_L$/SME, (B) $S(f)$ F3, (C) número BMV F5, (D) hito E2 Lorentz→EH, (E) note E4?

---

## 10. Recomendación de uso

| Audiencia | Documento |
|-----------|-----------|
| Árbitro / comité corto | **Este breve** + predicciones v1 |
| Profundización | Informe v3.1 |
| Didáctica | Wiki TUEP + consola |
| Código | GitHub `JuanRuiz-erebror/espura` |

**Frase de cierre.** Si el universo fuera solo Espacio rígido en disfenoides que se tensionan y distensionan, estas ecuaciones dicen cómo podrían emerger luz, materia y gravedad — y P1–P3 + F1–F6 dicen cómo se caería esa idea. Hoy no está demostrada; está **expuesta**.

---

*TUEP · Informe_arbitro_TUEP_breve_v1 · hipótesis formalizada.*
