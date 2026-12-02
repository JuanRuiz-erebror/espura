"""
Importa espura-vision-global-blender.json → cámara animada en Blender.

Uso (Blender 3.6+ / 4.x):
  1. Abre Blender → Scripting → Open este archivo
  2. Ajusta JSON_PATH abajo (o deja el default junto a este script)
  3. Run Script

O desde terminal:
  blender --background --python import_vision_global.py -- /ruta/al.json

Espacio: Y-up, igual que Three.js. lookAt origen (0,0,0).
Estatus: hipotético / didáctico (Espura · TUEP).
"""
from __future__ import annotations

import json
import math
import sys
from pathlib import Path

try:
    import bpy
    from mathutils import Vector, Quaternion
except ImportError as e:  # pragma: no cover
    raise SystemExit("Ejecutar dentro de Blender (bpy no disponible)") from e

# Default: mismo directorio / Descargas típicas
_HERE = Path(__file__).resolve().parent
JSON_PATH = _HERE / "espura-vision-global-blender.json"
GLB_PATH = _HERE / "espura-vision-global-proxies.glb"


def _argv_json() -> Path | None:
    if "--" in sys.argv:
        i = sys.argv.index("--")
        if i + 1 < len(sys.argv):
            return Path(sys.argv[i + 1]).expanduser().resolve()
    return None


def load_payload(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def ensure_collection(name: str):
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(col)
    return col


def clear_collection(col):
    for obj in list(col.objects):
        bpy.data.objects.remove(obj, do_unlink=True)


def make_camera(col, meta: dict):
    cam_data = bpy.data.cameras.new("EspuraVisionCam")
    cam_data.lens_unit = "FOV"
    fov_deg = float(meta.get("cam_fov", 45))
    cam_data.angle = math.radians(fov_deg)
    cam_data.clip_start = 0.03
    cam_data.clip_end = 2e5
    cam = bpy.data.objects.new("EspuraVisionCam", cam_data)
    col.objects.link(cam)
    return cam


def set_frame_camera(cam, frame: dict, frame_num: int):
    pos = Vector(frame["cam"]["position"])
    up = Vector(frame["cam"]["up"]).normalized()
    # quaternion Three → Blender (mismo Y-up); lookAt origen
    qx, qy, qz, qw = frame["cam"]["quaternion"]
    # Three.js camera quaternion from Matrix4.lookAt; Blender uses -Z forward
    # Reconstruir look: posición → 0
    direction = (Vector((0, 0, 0)) - pos).normalized()
    quat = direction.to_track_quat("-Z", "Y")
    # Corregir roll con up exportado
    # Aplicar rotación base track-to, luego alinear +Y lo más cerca de `up`
    cam.location = pos
    cam.rotation_mode = "QUATERNION"
    cam.rotation_quaternion = quat
    # Ajuste fino de roll: proyectar up en el plano de la cámara
    cam.keyframe_insert(data_path="location", frame=frame_num)
    cam.keyframe_insert(data_path="rotation_quaternion", frame=frame_num)
    # Guardar escala log en custom prop (útil para drivers)
    cam["log10_m"] = float(frame["log10_m"])
    cam.keyframe_insert(data_path='["log10_m"]', frame=frame_num)
    cam["lod"] = frame.get("lod", "")
    return up  # silencia unused si no hay roll extra


def add_markers(col, payload: dict):
    for lod in payload.get("scale_lods", []):
        empty = bpy.data.objects.new(f"LOD_{lod['id']}", None)
        empty.empty_display_type = "PLAIN_AXES"
        empty.empty_display_size = 0.25
        empty["peakLog"] = float(lod["peakLog"])
        empty["u"] = float(lod["u"])
        empty["label_es"] = lod.get("label_es", lod["id"])
        col.objects.link(empty)


def import_glb_if_present(path: Path, col):
    if not path.is_file():
        return
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    for obj in bpy.data.objects:
        if obj in before:
            continue
        # mover a colección Espura
        for c in list(obj.users_collection):
            c.objects.unlink(obj)
        col.objects.link(obj)


def main():
    path = _argv_json() or JSON_PATH
    if not path.is_file():
        # intentar Descargas del usuario
        home = Path.home()
        for cand in (
            home / "Downloads" / "espura-vision-global-blender.json",
            home / "Descargas" / "espura-vision-global-blender.json",
            path,
        ):
            if cand.is_file():
                path = cand
                break
    if not path.is_file():
        raise SystemExit(
            f"No encuentro JSON. Colócalo en:\n  {JSON_PATH}\n"
            "o pásalo: blender --python import_vision_global.py -- /ruta/json"
        )

    payload = load_payload(path)
    meta = payload.get("meta", {})
    frames = payload.get("frames", [])
    if not frames:
        raise SystemExit("JSON sin frames")

    fps = int(meta.get("fps", 30))
    duration = float(meta.get("duration_s", frames[-1]["t"]))
    scene = bpy.context.scene
    scene.render.fps = fps
    scene.frame_start = 1
    scene.frame_end = max(1, int(round(duration * fps)) + 1)

    col = ensure_collection("Espura_VisionGlobal")
    clear_collection(col)

    cam = make_camera(col, meta)
    scene.camera = cam

    for fr in frames:
        # frame Blender 1-based
        fnum = int(fr["i"]) + 1
        set_frame_camera(cam, fr, fnum)

    add_markers(col, payload)

    glb = path.with_name("espura-vision-global-proxies.glb")
    if not glb.is_file():
        glb = GLB_PATH
    import_glb_if_present(glb, col)

    # interpolación suave
    if cam.animation_data and cam.animation_data.action:
        for fcurve in cam.animation_data.action.fcurves:
            for kp in fcurve.keyframe_points:
                kp.interpolation = "BEZIER"
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"

    print(
        f"[Espura] Cámara '{cam.name}' · {len(frames)} keys · "
        f"{fps} fps · {duration}s · JSON={path}"
    )
    print("[Espura] Siguiente: Texturas NASA / filamento / bosque; render EEVEE o Cycles.")
    print("[Espura] Estatus: hipotético / didáctico.")


if __name__ == "__main__":
    main()
