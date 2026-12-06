---
id: glosario
title: "Glosario TUEP"
status: complete
group: meta
report: "Apéndice A"
demo: null
---

# Glosario TUEP

> Estatus: hipótesis formalizada (TUEP). No constituye validación empírica.

## La idea simple

Vocabulario operativo de TUEP en lenguaje llano. Las definiciones formales y referencias viven en el Apéndice A del informe; esta página es el mapa de lectura de la wiki.

## En una mirada

- Formalismo: **TUEP** (ES) / **TUPS** (EN) — investigación independiente, sin marca-producto.
- Pieza mínima: **disfenoides**; malla **rígida** (\(\dot{\mathbf{x}}_v=0\)).
- Cambio indexado por ciclos \(\tau\); tope \(c=\ell_P/\Delta\tau\).
- Campo de esfuerzos \(\sigma_{ij}\); tensión \(\mathcal{T}\); **Presente Global**.
- Criterios de caída: **F1–F6**.

## Desarrollo

### Ontología y geometría

- **Espacio:** única sustancia postulada; sin vacío absoluto. La pregunta «¿por qué existe?» no tiene causa anterior en TUEP: véase [¿Por qué existe el Espacio?](por-que-el-espacio.html) (ontología mínima, no teleología).
- **Fondo / figura (sentido):** distinción ontológica entre Espacio (sustancia, fondo) y configuraciones finitas —organismos, estructuras— (figura). Véase [Sentido humano](sentido-humano.html).
- **Disfenoides:** celda mínima (tetraedro especial) que tesela el volumen; en copy pública se dice *disfenoides*, sin coletillas.
- **Malla rígida:** los vértices no se mueven; solo cambia la tensión en caras y aristas.
- **Acoplamiento cara–cara / arista–arista:** teselación cerrada; la dinámica se propaga entre celdas vecinas.
- **Presente Global:** configuración completa de la red en un mismo paso \(\tau\).
- **Ciclo (\(\tau\)):** actualización simultánea de toda la red; el tiempo no es dimensión física.

### Dinámica y escalas

- **\(c\):** velocidad máxima = una celda por ciclo (\(\ell_P/\Delta\tau\)).
- **\(\mathcal{T}\) (tensión):** magnitud de esfuerzo del Espacio; entra en \(E=\mathcal{T}\,c^{2}\).
- **\(P_0\):** presión de reposo de la red (fondo); las ondas se leen sobre \(\psi=P-P_0\).
- **\(\sigma_{ij}\):** tensor de esfuerzos; regímenes (presión, \(h_+\), \(h_\times\), dipolos…) se leen como las cuatro fuerzas — reinterpretación operativa, no teoría validada.
- **Sector dipolar (espín 1):** cajón de \(\sigma\) / flujo de caras asociado al electromagnetismo (luz, \(V\), \(\mathbf J\)); mapa pedagógico, **no** Maxwell derivado. Véase [Maxwell · modos TUEP](electromagnetismo-maxwell-tuep.html).
- **Carga \(\pm\) (lectura):** estado de tensión alrededor de una figura de onda; no es el \(U(1)\) de QED ni \(e\) cuantizada desde la red.
- **Potencial / corriente (lectura):** \(\Delta V\) ≈ desnivel del paisaje dipolar; \(\mathbf J\) ≈ reconfiguración ordenada de modos (cáscaras / portadores). Escenas: [electromagnetismo cotidiano](electromagnetismo-cotidiano.html).
- **Tren de onda:** patrón \(+/-\) que avanza; en la consola, la **red elástica** (Eq. 6 leapfrog) es la demo EXACTA cara–cara; los trenes GPU continuos son PARCIALES.
- **Lapso \(\alpha=\sqrt{P/P_0}\):** lectura didáctica de dilatación / horizonte análogo (Eq. 13–16).

### Contraste y método

- **F1–F6:** criterios de falsabilidad (isotropía, dispersión, Holometer, polarización GW, BMV, marco Lorentz/SME).
- **Cota de consenso:** límite experimental aceptado; **no** es un «sí» a TUEP.
- **Predicción TUEP:** número o escala que el formalismo propone (hipótesis); debe contrastarse con la cota. Si la UI marca *hueco*, aún no hay predicción propia cerrada.
- **Lorentz efectivo:** SR como límite de onda larga (\(\lambda\gg\ell_P\)), no simetría fundamental de la red; lemas parciales (paridad / sin LIV lineal); emergencia 3D **abierta**.
- **Diccionario SME:** mapa TUEP ↔ operadores del Standard-Model Extension; contrato experimental (P6), aún no teorema.
- **EXACTO / PARCIAL / METÁFORA:** sellos de fidelidad de las sims (fórmula vs dibujo).
- **SpaXium / Mágnum Astron:** fuentes o inspiración citadas; no son el nombre del formalismo ni marca del trabajo.

## Fórmulas

$$
c\equiv\frac{\ell_P}{\Delta\tau},\qquad E=\mathcal{T}\,c^{2},\qquad \dot{\mathbf{x}}_v=0,\qquad \alpha=\sqrt{P/P_0}.
$$

## Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Consenso experimental (SM+RG, cotas) | Se respeta como contraste; TUEP no lo sustituye. |
| Hipótesis TUEP | Se declara siempre como tal; F1–F6 marcan cómo puede caer. |
| Otras unificaciones (LQG, cuerdas, …) | Contraste geométrico/conceptual; no se afirma superioridad empírica. |

## Falsabilidad y riesgos

- Usar este glosario junto a [F1–F6](11-falsabilidad-F1-F6.html) y [limitaciones](12-limitaciones-contraste.html).
- Riesgo de lectura: tomar definiciones didácticas como catálogo cerrado o como validación.

## Referencias

- Informe Científico General TUEP, Apéndice A.
- Wiki índice: [Empieza aquí](00-indice.html).
