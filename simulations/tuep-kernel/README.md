# TUEP kernel — núcleo numérico reproducible

**Estatus:** hipótesis formalizada (TUEP / TUPS). **No** constituye validación empírica.

Este paquete integra las fórmulas canónicas del informe en código puro (sin Three.js), con tests que un tercero puede ejecutar tras clonar el repo.

La consola web (`web/simulations/`) **sigue** usando Three.js como capa visual didáctica. Este kernel **no la sustituye**: es la capa de cálculo auditable. La meta a medio plazo es que **todas** las sims Three.js tengan su contraparte fiel en este kernel ([ROADMAP.md](./ROADMAP.md)).

## Enlace claro (web) — **Núcleo numérico** / **Numerical core**

| Dónde | URL |
|-------|-----|
| **Hub** | [/kernel/](/kernel/) (nav: Núcleo / Core) |
| Viz 2D | [/kernel/viz/](/kernel/viz/) |
| GitHub | [simulations/tuep-kernel](https://github.com/JuanRuiz-erebror/espura/tree/main/simulations/tuep-kernel) |
| Consola · Maxwell | [/simulations/#bridges](/simulations/#bridges) (chip *Maxwell de red*) |

## Requisitos

- Node.js ≥ 18
- Servidor del repo (`bash serve.sh`) para la viz

## Uso

```bash
cd simulations/tuep-kernel
npm test
npm run demo:dispersion
npm run demo:wave1d
```

### Ver visualmente

Con el servidor del repo en marcha:

→ **http://127.0.0.1:8765/kernel/** (hub) · **…/kernel/viz/** (pestañas)

Pestañas: onda 1D/2D, Eq. 7, Prop. 2, mecánica de red, **Maxwell · h₊**, átomo, Bell, …

## Módulos

| Archivo | Contenido |
|---------|-----------|
| `src/constants.js` | $c$, $\ell_P$, $\hbar$, $E_P$, $G$ (valores de consenso adoptados) |
| `src/dispersion.js` | Eq. 7: $\omega(k)$, $v_g$, retrasos P1 |
| `src/clock.js` | Prop. 2: $\nu(v)=\nu_0\sqrt{1-v^2/c^2}$ |
| `src/master.js` | $c\equiv\ell_P/\Delta\tau$, $E=\mathcal{T}c^2$ |
| `src/gravity.js` | Eq. 13–16: $P_{\mathrm{esp}}$, $g$, $r_h$, $\alpha$, $\nu_{\mathrm{loc}}$ |
| `src/sigma.js` | Polarización $h_+$, $h_\times$, cota F4 |
| `src/predictions.js` | P1–P6c, F3/F5/F6, `MAXWELL_PROGRAM` |
| `src/maxwellLattice.js` | Sector vectorial E,F (P1–P4 lab cúbico/cadena) |
| `src/shearWave.js` | Cizalladura $h_+/h_\times$ leapfrog 1D |
| `src/wave1d.js` / `wave2d.js` | Redes rígidas 1D/2D, $\dot x_v=0$ |
| `src/disphenoid.js` | Panal BCC (= `honeycomb.js`); tensión cara–cara |
| `src/atom.js` | Orbitales $R_{n\ell}Y_{\ell m}$ en centroides |
| `src/entangle.js` | Bell Φ⁺ / CHSH |
| `src/cosmos.js` | Contraste $a_{\mathrm{red}}\equiv1$ vs $a_{\mathrm{FLRW}}$ |
| `src/cosmosPerturb.js` | Demo P1–P5 hacia $C_\ell$ (anillo; sello PEDAGOGÍA) |
| `src/collide.js` | Colisión 1D de paquetes (malla rígida) |
| `src/invariants.js` | Vértices fijos, $c=\ell_P/\Delta\tau$ |
| `viz/` | Canvas 2D sobre el mismo `src/` |

## Relación con la web

- Consola Three.js: pedagogía / exploración 3D.
- Este kernel: números reproducibles + tests + viz 2D.
- Informes P1–P6c: las cifras de dispersión deben coincidir con `dispersion.js` (los tests lo exigen).
- Plan de fidelidad sim-a-sim: [ROADMAP.md](./ROADMAP.md).

## Licencia / cita

Formalismo TUEP / TUPS (investigación independiente). SpaXium solo como fuente citada.
