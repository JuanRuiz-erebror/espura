# ¿Puede Three.js reflejar exactamente la matemática TUEP?

**Sí — cuando hay fórmula cerrada y el sello es EXACTO.**  
Three.js no calcula física: solo pinta. El kernel calcula; la consola inyecta esos números en uniforms/geometría.

| Sello | Significado |
|-------|-------------|
| **EXACTO** | Lo que mueve el 3D (ω, α, strain, E, …) sale del kernel con la fórmula citada. |
| **PARCIAL** | Hay núcleo exacto + estilo visual o extensión no cerrada (p. ej. átomo SpaXium, AH RT). |
| **METÁFORA** | Imagen pedagógica; no afirma igualdad con una ecuación. |

## Dónde verlo

Consola → http://127.0.0.1:8765/simulations/  
Bloque **«3D ↔ kernel»** + franja bajo el canvas (`EXACTO · …`).

Mapa en código: `web/simulations/js/fidelityMap.js`.

## Trenes de onda / átomo ¿siguen tensiones de disfenoides?

**No del todo — y el sello lo dice.**

| Demo | Qué sí es math TUEP | Qué aún no |
|------|---------------------|------------|
| Trenes Planck (plana/radial/estacionaria) | `ω(k)`, `v_g` = **Eq. 7** en el shader | Cascada cara–cara de σ en cada disfenoide |
| Átomo | `Rₙℓ`, `Yℓₘ`, `r_mp` del kernel | Resolver σᵢⱼ en la red Planck; trenes = estilo SpaXium |
| Ondas G macro | Eq. 7 + polarización h₊/hₓ | Tensor completo por arista en GPU |
| **Puentes · 4 fuerzas (σ)** | Eq. 12 + `faceStressPattern` en un disfenoides + tabla §10.2 | Solver elástico / Maxwell completo |
| **Mecánica de red (ψ)** | Eq. 6 leapfrog + $K_{\mathrm{eff}}=2P_0$, $2P_0/\rho_0=c^2$; Dirichlet; ẋ_v=0 | $h_+/h_\times$ y Maxwell dinámicos; Young continuum |

Los trenes y el átomo **usan** la dispersión / orbitales del formalismo, pero el dibujo 3D es campo continuo (o estilo orbital) sobre malla rígida — **no** aún la dinámica de esfuerzos por cara que define ontológicamente las fuerzas.

El diagrama fiel de esfuerzos → 4 fuerzas está en **Puentes TUEP → 4 fuerzas**: un disfenoides con caras ámbar(+)/cian(−) según régimen (P, h, dip, fuerte, débil).

## Qué ya puede ser exacto

Dilatación P/ν, inercia E, tope c, detector h₊/hₓ, F1–F6 (números).

## Qué queda parcial / metáfora a propósito

Trenes Planck (ω exacta + campo continuo), átomo, AH (α + lente), σ (diagrama §10), serpentina, cascada, MO halo, Bell escena.

Para subir a EXACTO: (1) fórmula en kernel + test, (2) `fidelityMap` → `exact`, (3) params 3D solo desde kernel — y, para ondas/fuerzas, dinámica de σ por cara en la red.
