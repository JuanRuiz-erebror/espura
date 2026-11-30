# Simulación — Malla de disfenoides

## Objetivo
Visualizar un panal monohedral de disfenoides tetragonales **rígidos** (vértices fijos) donde la tensión/distensión viaja por caras y aristas.

## Regla vital
Los tetraedros (disfenoides) están acoplados **perfectamente**:
- cara con cara
- arista con arista
- **cero huecos**

Implementación: reflexión de caras sobre la semilla BCC Delaunay (`web/simulations/js/honeycomb.js`). Auditoría: cada cara interior cuenta exactamente 2.

## Estado
Panel en `web/simulations/` → sim **Malla**. HUD muestra `caras×2`.

## Controles
- Capas de crecimiento por espejo
- Excitación: reposo / tren / respirar
- Separar (inspección): solo para ver celdas; en 0 el panal está cerrado
