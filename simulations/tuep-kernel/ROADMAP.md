# Hoja de ruta — fidelidad matemática

**Kernel 0.5.x** · ver también [FIDELITY.md](./FIDELITY.md)

La consola visual **debe** tomar ω, P_esp, strains, S, a(τ), etc. de este kernel (`tuepBacking.js` / `kernelBridge.js`). Three.js solo pinta.

## Hecho
- Eq. 7 → `uOmega` en ondas Planck y gwaves (`omegaSim`)
- HUD min/átomo/macro/puentes con números kernel
- Dilatación, inercia, c-cap, cosmos, detector h₊/hₓ, Bell S, falsify
- Disfenoides / átomo / colisión / cosmos módulos + viz
- **σ · 4 fuerzas:** `sigmaMatrix`, `FOUR_FORCES`, `faceStressPattern` + disfenoides en Puentes
- Sello honesto: trenes/átomo = PARCIAL (ω/orbitales exactos; no cascada cara–cara)

## Siguiente (sin romper mallas)
1. Átomo 3D: muestrear `hydrogenAmplitude` en más puntos del campo (hoy HUD exacto; nube aún estilo)
2. AH: lapso α desde `lapseFromPressure` en el tick visual
3. Propagación de onda como cadena de tensiones cara–cara (subir trenes hacia EXACTO)
