# Guión de defensa — Axioma IV · Ciclos discretos

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

**Pieza:** Axioma IV  
**Duración orientativa:** 8–12 min  
**Pareja técnica:** [`memoria.md`](memoria.md)  
**Fuente canónica:** informe v3 §3, §6

---

## 1. La idea en una frase

El cambio avanza a saltos enteros: en cada ciclo se actualiza toda la red a la vez, conservando la tensión global (salvo nudos especiales).

## 2. Por qué importa (1–2 min)

Sin reloj de actualización no hay velocidad de la luz como «un salto por ciclo», ni fotones como paquetes de N ciclos. Este axioma es el metrónomo del formalismo.

## 3. Tres capas (no confundir)

| Capa | Qué dice |
|------|----------|
| Intuición | El ahora avanza a tics. |
| Formalismo TUEP | τ = 0,1,2…; actualización simultánea; ecuación de evolución de fases/tensiones. |
| Consenso | Muchas teorías usan tiempo continuo; las redes discretas son herramienta conocida, no dogma. |

## 4. En castellano primero

Piensa en un fotograma de cine global: en cada fotograma cambia el patrón de tensión de *todas* las celdas según reglas locales (cada celda mira a sus vecinas por caras).

La conservación dice: la «cuenta» total de tensión no se inventa ni se pierde, salvo cuando hay topología (nudos) que actúa como fuente acotada.

### Mini-glosario de esta pieza

| Símbolo o palabra | Significado en TUEP |
|-------------------|---------------------|
| Ciclo / τ | Un fotograma de actualización global. |
| Actualización simultánea | No hay «antes» dentro del mismo ciclo entre celdas. |
| Tensión | Estado de sobrepresión (+) o subpresión (−) y flujos entre caras. |
| Conservación | La tensión total se mantiene, salvo términos topológicos controlados. |

### En fórmula (opcional, para comité)

C(τ) → C(τ+1) a la vez en toda la red.

La regla local acopla cada celda a sus cuatro vecinas por caras (ecuación de actualización del informe).

## 5. Argumento en 5 pasos (hablables)

1. Fijar el Presente (Axioma III).
2. Numerar cambios con τ natural.
3. Actualizar todo el tablero a la vez.
4. Imponer conservación de tensión.
5. De ahí salen ondas al mirar pequeñas oscilaciones.

## 6. Si te atacan

| Ataque | Respuesta | Límite honesto |
|--------|-----------|----------------|
| «Discretizar es arbitrario.» | El tamaño del ciclo fija c = tamaño de celda / duración del ciclo. | Hay que mostrar el límite continuo bien controlado. |
| «Simultaneidad es acausal.» | Ninguna señal salta más de una celda por ciclo (Axioma V). | Las correlaciones tipo Bell se tratan aparte (apartado 10). |

## 7. Cómo se cae (falsabilidad)

- Dispersión de ondas (F2).
- Si la conservación falla sin motivo topológico, el formalismo está roto.

## 8. Cierre

**Frase de cierre:** El universo no «fluye»: se actualiza.  
**Qué no afirmamos:** No afirmamos que el tic de Planck sea medible hoy como reloj de laboratorio.
