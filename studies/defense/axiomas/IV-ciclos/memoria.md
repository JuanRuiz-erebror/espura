# Memoria técnica — Axioma IV · Ciclos discretos

> Estatus: hipótesis formalizada (Espura / TUEP). No constituye validación empírica.

**Pieza:** Axioma IV  
**Pareja oral:** [`guion.md`](guion.md)  
**Fuente canónica:** informe v3 §3, §6  
**Marca / formalismo:** Espura / TUEP

---

## 1. Enunciado (castellano + formal)

**En castellano:** El cambio se cuenta con τ = 0,1,2… Cada ciclo actualiza toda la red a la vez, con conservación global de tensión salvo fuentes topológicas.  
**Formal:** Transición C(τ)→C(τ+1) simultánea; conservación elástica global (salvo topología).

## 2. Glosario de esta pieza

| Símbolo o término | Significado |
|-------------------|-------------|
| τ | Contador de ciclos |
| U_i | Fase / orientación interna de la celda i |
| Flujo de tensión | Lo que atraviesa una cara compartida |
| ψ | Sobrepresión (+) / subpresión (−) escalar |

## 3. Justificación conceptual

Complementa el Axioma III: sin dimensión temporal hace falta un generador de cambio. τ es ese generador.

## 4. Desarrollo (con traducción)

### Regla de actualización
Cada celda combina lo que recibe de sus vecinas y un potencial que permite nudos (tipo «muelle no lineal»).

### Ondas
Si la presión se desvía poco del reposo, aparece una ecuación de onda en la red.

### Conservación
Sin topología, la tensión total se mantiene ciclo a ciclo.

## 5. Encaje en el sistema

| Se apoya en | Sirve para |
|-------------|------------|
| Axiomas I–III | Velocidad c; dinámica; ecuación maestra |
| Vecindad por caras | Propagación acotada |

## 6. Contraste con lo aceptado

| Línea | Relación honesta |
|-------|------------------|
| Autómatas celulares | Afinidad determinista |
| Teoría de campos continua | Contraste; se busca el límite de ondas largas |

## 7. Riesgos y trabajo abierto

- Estabilidad numérica en simulaciones.
- Definir bien la medida de «tensión total».

## 8. Criterios de caída

- F2.
- Violación de conservación sin topología ⇒ bug.

## 9. Referencias

- Informe v3 §3, §6.
