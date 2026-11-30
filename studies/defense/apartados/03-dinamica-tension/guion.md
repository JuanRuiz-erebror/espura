# Guión de defensa — Apartado 03 · Dinámica de tensión

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

**Pieza:** Apartado 03  
**Duración orientativa:** 10–15 min  
**Pareja técnica:** [`memoria.md`](memoria.md)  
**Fuente canónica:** informe v3 §6

---

## 1. La idea en una frase

La malla no se mueve: lo que evoluciona es la tensión. Cada ciclo, cada celda mira a sus vecinas y actualiza empujes y tirones.

## 2. Por qué importa (1–2 min)

Es la regla de oro de las simulaciones Espura: vértices fijos; el campo pulsa.

## 3. Tres capas (no confundir)

| Capa | Qué dice |
|------|----------|
| Intuición | (+) y (−) se pasan de cara en cara. |
| Formalismo TUEP | Variables de fase y presión; regla de actualización; onda discreta. |
| Consenso | Redes no lineales y ecuaciones tipo onda son herramientas estándar. |

## 4. En castellano primero

Imagina luces en un panel rígido: las bombillas no desplazan el panel; solo cambian de brillo. Aquí el «brillo» es sobrepresión o subpresión.

Si el cambio es suave, aparece una onda que se propaga. Si el potencial es lo bastante no lineal, pueden formarse nudos estables (materia).

### Mini-glosario de esta pieza

| Símbolo o palabra | Significado en TUEP |
|-------------------|---------------------|
| Sobrepresión (+) | La celda «empuja» más de lo basal. |
| Subpresión (−) | La celda «empuja» menos: hundimiento relativo. |
| Vecinas por caras | Las cuatro celdas que comparten una cara con la tuya. |
| Potencial no lineal | Término que permite atrapar nudos (solitones). |

### En fórmula (opcional, para comité)

Actualización local acoplada a vecinas + término que permite nudos. Linealizando, aparece una onda en la red.

## 5. Argumento en 5 pasos (hablables)

1. Listar qué se guarda por celda.
2. Explicar acoplo a vecinas.
3. Introducir nudos vía no linealidad.
4. Pasar a onda suave.
5. Recordar vértices fijos.

## 6. Si te atacan

| Ataque | Respuesta | Límite honesto |
|--------|-----------|----------------|
| «Sin mover nodos no hay onda.» | La onda es la cascada de activaciones, no el baile de puntos. | Mostrar la sim de la web. |
| «¿Se conserva algo?» | La tensión total, salvo topología. | Hay que definir bien la cuenta. |

## 7. Cómo se cae (falsabilidad)

- F2 (dispersión de la onda).
- Inestabilidad numérica ⇒ revisar reglas.

## 8. Cierre

**Frase de cierre:** La malla no baila: la tensión sí.  
**Qué no afirmamos:** No afirmamos un motor físico completo; las sims son didácticas.
