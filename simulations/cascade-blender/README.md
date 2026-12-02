# Visión Global → Blender

**Estatus:** hipotético / didáctico (Espura · TUEP).

## Setup automático (recomendado)

Desde la carpeta del repo (o con Blender abierto → Scripting → Open → Run):

```bash
blender --python simulations/cascade-blender/setup_vision_global_short.py -- \
  ~/Descargas/espura-vision-global-blender.json
```

Ese script hace **todo**:

1. Borra Cube / Light / Camera por defecto  
2. Importa JSON (cámara ~52 s @ 30 fps) + GLB proxies  
3. Crea `Stage_<lod>` con proxies de color + etiqueta  
4. Keyframes de visibilidad según el LOD de cada frame  
5. World oscuro, luz, render **1080×1920** EEVEE → `//render/espura_vision_global_`

### Controles

| Tecla | Acción |
|-------|--------|
| `0` (numpad) | Vista cámara |
| `Espacio` | Play |
| `F12` | Render frame |
| `Ctrl+F12` | Render animación |

### Después

Sustituye `Proxy_*` / `Earth` / `Moon` dentro de cada `Stage_<lod>` por tus assets (Blue Marble, galaxia, etc.). La visibilidad ya está cableada.

## Solo importar cámara (ligero)

```bash
blender --python simulations/cascade-blender/import_vision_global.py -- \
  ~/Descargas/espura-vision-global-blender.json
```

## Re-export desde Three.js

Consola → Visión global → chip **Export Blender**  
(`?v=cascade-blender1` o `await window.__cascade.exportBlender()`).
