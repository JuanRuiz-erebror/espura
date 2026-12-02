"""
Setup completo Visión Global en Blender (un solo Run Script).

Hace:
  - limpia Cube / Light / Camera por defecto
  - importa JSON (cámara) + GLB proxies
  - crea colección Stage_<lod> con esferas de color + etiqueta
  - keyframes hide_viewport / hide_render según frames[].lod
  - preset render Short 1080×1920 EEVEE, world espacio

Uso:
  blender --python setup_vision_global_short.py -- ~/Descargas/espura-vision-global-blender.json

O Scripting → Open → Run Script (busca JSON en Descargas / carpeta local).

Estatus: hipotético / didáctico (Espura · TUEP).
"""
from __future__ import annotations

import json
import math
import sys
from pathlib import Path

try:
    import bpy
    from mathutils import Vector, Matrix, Quaternion
except ImportError as e:  # pragma: no cover
    raise SystemExit("Ejecutar dentro de Blender (bpy no disponible)") from e

_HERE = Path(__file__).resolve().parent
JSON_CANDIDATES = [
    _HERE / "espura-vision-global-blender.json",
    Path.home() / "Descargas" / "espura-vision-global-blender.json",
    Path.home() / "Downloads" / "espura-vision-global-blender.json",
]


def argv_path() -> Path | None:
    if "--" not in sys.argv:
        return None
    i = sys.argv.index("--")
    if i + 1 < len(sys.argv):
        return Path(sys.argv[i + 1]).expanduser().resolve()
    return None


def find_json() -> Path:
    p = argv_path()
    if p and p.is_file():
        return p
    for cand in JSON_CANDIDATES:
        if cand.is_file():
            return cand
    raise SystemExit(
        "No encuentro espura-vision-global-blender.json.\n"
        "Pásalo: blender --python setup_vision_global_short.py -- /ruta/al.json"
    )


def hex_rgb(h: str):
    h = h.lstrip("#")
    if len(h) != 6:
        return (0.5, 0.6, 0.7, 1.0)
    r = int(h[0:2], 16) / 255.0
    g = int(h[2:4], 16) / 255.0
    b = int(h[4:6], 16) / 255.0
    return (r, g, b, 1.0)


def ensure_collection(name: str, parent=None):
    col = bpy.data.collections.get(name)
    if col is None:
        col = bpy.data.collections.new(name)
        (parent or bpy.context.scene.collection).children.link(col)
    return col


def unlink_object(obj):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)


def clear_collection_objects(col):
    for obj in list(col.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    for child in list(col.children):
        clear_collection_objects(child)
        bpy.data.collections.remove(child)


def nuke_default_scene():
    """Quita Cube / Light / Camera del arranque de Blender."""
    for name in ("Cube", "Light", "Camera"):
        obj = bpy.data.objects.get(name)
        if obj:
            bpy.data.objects.remove(obj, do_unlink=True)


def load_payload(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def make_emissive_mat(name: str, color, strength=1.4):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = color
    em.inputs["Strength"].default_value = strength
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return mat


def make_principled_mat(name: str, color, roughness=0.55):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    if bsdf is None:
        for n in list(nt.nodes):
            nt.nodes.remove(n)
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    bsdf.inputs["Base Color"].default_value = color
    if "Roughness" in bsdf.inputs:
        bsdf.inputs["Roughness"].default_value = roughness
    return mat


def _ensure_object_mode():
    if bpy.context.mode != "OBJECT":
        bpy.ops.object.mode_set(mode="OBJECT")


def add_ico(name: str, radius: float, location, mat, col, subdivisions=2):
    _ensure_object_mode()
    bpy.ops.mesh.primitive_ico_sphere_add(
        subdivisions=subdivisions, radius=radius, location=location
    )
    obj = bpy.context.active_object
    obj.name = name
    unlink_object(obj)
    col.objects.link(obj)
    if mat:
        obj.data.materials.clear()
        obj.data.materials.append(mat)
    return obj


def add_text(name: str, body: str, location, size: float, mat, col):
    curve = bpy.data.curves.new(name=name + "_data", type="FONT")
    curve.body = body
    curve.size = size
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    obj = bpy.data.objects.new(name, curve)
    obj.location = location
    col.objects.link(obj)
    if mat:
        obj.data.materials.clear()
        obj.data.materials.append(mat)
    # mirar a cámara: constraint
    return obj


def camera_quat(pos: Vector, up: Vector) -> Quaternion:
    """Blender: -Z forward. Alinea +Y lo más cerca posible de `up`."""
    direction = (Vector((0.0, 0.0, 0.0)) - pos).normalized()
    if direction.length < 1e-8:
        return Quaternion()
    quat = direction.to_track_quat("-Z", "Y")
    # roll: proyectar up exportado
    up = up.normalized()
    y_axis = (quat @ Vector((0.0, 1.0, 0.0))).normalized()
    z_axis = (quat @ Vector((0.0, 0.0, -1.0))).normalized()  # forward
    # componente de up ortogonal a forward
    up_proj = (up - up.dot(z_axis) * z_axis).normalized()
    if up_proj.length > 0.2:
        # ángulo entre y_axis y up_proj alrededor de z
        cross = y_axis.cross(up_proj)
        ang = math.atan2(cross.dot(z_axis), y_axis.dot(up_proj))
        quat = Quaternion(z_axis, ang) @ quat
    return quat


def make_camera(col, meta: dict):
    existing = bpy.data.objects.get("EspuraVisionCam")
    if existing:
        bpy.data.objects.remove(existing, do_unlink=True)
    cam_data = bpy.data.cameras.new("EspuraVisionCam")
    cam_data.lens_unit = "FOV"
    cam_data.angle = math.radians(float(meta.get("cam_fov", 45)))
    cam_data.clip_start = 0.03
    cam_data.clip_end = 2e5
    cam = bpy.data.objects.new("EspuraVisionCam", cam_data)
    col.objects.link(cam)
    return cam


def keyframe_camera(cam, frames: list):
    cam.rotation_mode = "QUATERNION"
    for fr in frames:
        fnum = int(fr["i"]) + 1
        pos = Vector(fr["cam"]["position"])
        up = Vector(fr["cam"]["up"])
        cam.location = pos
        cam.rotation_quaternion = camera_quat(pos, up)
        cam.keyframe_insert("location", frame=fnum)
        cam.keyframe_insert("rotation_quaternion", frame=fnum)
        cam["log10_m"] = float(fr["log10_m"])
        cam.keyframe_insert(data_path='["log10_m"]', frame=fnum)
        cam["lod"] = fr.get("lod", "")
    if cam.animation_data and cam.animation_data.action:
        for fc in cam.animation_data.action.fcurves:
            for kp in fc.keyframe_points:
                kp.interpolation = "BEZIER"
                kp.handle_left_type = "AUTO_CLAMPED"
                kp.handle_right_type = "AUTO_CLAMPED"


def lod_ranges(frames: list) -> list[tuple[str, int, int]]:
    """[(lod, frame_start_1based, frame_end_1based), ...]"""
    if not frames:
        return []
    out = []
    cur = frames[0]["lod"]
    start = int(frames[0]["i"]) + 1
    for fr in frames[1:]:
        lod = fr["lod"]
        fnum = int(fr["i"]) + 1
        if lod != cur:
            out.append((cur, start, fnum - 1))
            cur = lod
            start = fnum
    out.append((cur, start, int(frames[-1]["i"]) + 1))
    return out


def set_hide(obj, hide: bool, frame: int):
    obj.hide_viewport = hide
    obj.hide_render = hide
    obj.keyframe_insert("hide_viewport", frame=frame)
    obj.keyframe_insert("hide_render", frame=frame)


def import_glb(path: Path, col):
    if not path.is_file():
        print(f"[Espura] GLB no encontrado: {path}")
        return []
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    imported = []
    for obj in bpy.data.objects:
        if obj in before:
            continue
        unlink_object(obj)
        col.objects.link(obj)
        imported.append(obj)
    return imported


def build_stages(root_col, payload: dict, proxies_col):
    """Crea Stage_<lod> con proxy + texto; reubica Earth/Moon en Stage_planet."""
    colors = {l["id"]: l.get("color", "#888888") for l in payload.get("scale_lods", [])}
    labels = {l["id"]: l.get("label_es", l["id"]) for l in payload.get("scale_lods", [])}
    # orden de aparición en el JSON
    order = []
    for fr in payload["frames"]:
        if fr["lod"] not in order:
            order.append(fr["lod"])

    stages = {}
    mat_label = make_emissive_mat("Espura_Label", (0.95, 0.95, 0.92, 1.0), 2.0)

    for lod in order:
        col = ensure_collection(f"Stage_{lod}", parent=root_col)
        # limpia si re-run
        clear_collection_objects(col)
        color = hex_rgb(colors.get(lod, "#8899aa"))
        mat = make_emissive_mat(f"Espura_Mat_{lod}", color, 0.85 if lod == "planet" else 1.3)

        if lod == "planet":
            # proxies Tierra/Luna del GLB si existen
            earth = bpy.data.objects.get("Earth")
            moon = bpy.data.objects.get("Moon")
            if earth:
                unlink_object(earth)
                col.objects.link(earth)
            else:
                add_ico("EarthProxy", 1.1, (0, 0, 0), make_principled_mat("Espura_Earth", hex_rgb("#2f6b45")), col)
            if moon:
                unlink_object(moon)
                col.objects.link(moon)
            else:
                add_ico("MoonProxy", 0.35, (2.2, 0, 0), make_principled_mat("Espura_Moon", hex_rgb("#9a9aa0"), 0.9), col)
        else:
            # esfera central = “contenido” del LOD en espacio de vista
            radius = {
                "universe": 2.4,
                "cluster": 2.0,
                "galaxy": 1.7,
                "solar": 1.35,
                "forest": 1.5,
                "tree": 1.3,
                "leaf": 1.1,
                "cell": 1.0,
                "chromatin": 0.95,
                "dna": 0.9,
                "molecule": 0.85,
                "atom": 0.8,
                "waves": 0.75,
                "nucleus": 0.7,
                "planck": 0.55,
            }.get(lod, 1.2)
            add_ico(f"Proxy_{lod}", radius, (0, 0, 0), mat, col, subdivisions=3)

            # detalle extra por LOD
            if lod in ("universe", "cluster"):
                # puntos satélite = “galaxias”
                for i in range(12):
                    ang = i / 12 * math.tau
                    loc = (math.cos(ang) * 2.8, math.sin(ang) * 0.4, math.sin(ang) * 2.8)
                    add_ico(f"Proxy_{lod}_dot{i}", 0.08, loc, mat, col, subdivisions=1)
            elif lod == "galaxy":
                _ensure_object_mode()
                bpy.ops.mesh.primitive_cylinder_add(radius=2.2, depth=0.12, location=(0, 0, 0))
                disk = bpy.context.active_object
                disk.name = "Proxy_galaxy_disk"
                unlink_object(disk)
                col.objects.link(disk)
                disk.data.materials.append(mat)
            elif lod == "solar":
                add_ico("Proxy_sun", 0.55, (-1.6, 0, 0), make_emissive_mat("Espura_Sun", hex_rgb("#ffe0a0"), 4.0), col)
                add_ico("Proxy_earth_orbit", 0.18, (1.4, 0, 0), make_principled_mat("Espura_TinyEarth", hex_rgb("#3d8b5f")), col)
            elif lod == "forest":
                for i, x in enumerate((-0.8, -0.2, 0.5, 1.0)):
                    _ensure_object_mode()
                    bpy.ops.mesh.primitive_cone_add(radius1=0.25, depth=1.2, location=(x, -0.9, 0.2 * i))
                    tree = bpy.context.active_object
                    tree.name = f"Proxy_tree_{i}"
                    unlink_object(tree)
                    col.objects.link(tree)
                    tree.data.materials.append(mat)
            elif lod == "planck":
                _ensure_object_mode()
                bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=0.7, depth=1.0, location=(0, 0, 0))
                tet = bpy.context.active_object
                tet.name = "Proxy_disphenoid"
                unlink_object(tet)
                col.objects.link(tet)
                tet.data.materials.append(mat)

        label = labels.get(lod, lod)
        txt = add_text(f"Label_{lod}", label, (0, 2.35, 0), 0.28, mat_label, col)
        # Track to camera
        cam = bpy.data.objects.get("EspuraVisionCam")
        if cam:
            con = txt.constraints.new(type="TRACK_TO")
            con.target = cam
            con.track_axis = "TRACK_Z"
            con.up_axis = "UP_Y"

        stages[lod] = col

    # path preview / anchors: dejar en Proxies, ocultos en render
    path = bpy.data.objects.get("CameraPathPreview")
    if path:
        path.hide_render = True
    for obj in list(proxies_col.objects):
        if obj.name.startswith("anchor_"):
            obj.hide_render = True
            obj.hide_viewport = True

    return stages


def keyframe_stages(stages: dict, frames: list):
    """Visibilidad por objeto (en Blender 4.0 las Collection.hide_* no son animables)."""
    ranges = lod_ranges(frames)
    if not ranges:
        return
    f0 = ranges[0][1]
    pre = max(1, f0 - 1) if f0 > 1 else 1

    for col in stages.values():
        for obj in col.objects:
            set_hide(obj, True, pre)

    for lod, a, b in ranges:
        col = stages.get(lod)
        if not col:
            continue
        for obj in col.objects:
            set_hide(obj, False, a)
            set_hide(obj, True, b + 1)

    for col in stages.values():
        for obj in col.objects:
            if obj.animation_data and obj.animation_data.action:
                for fc in obj.animation_data.action.fcurves:
                    if "hide" in fc.data_path:
                        for kp in fc.keyframe_points:
                            kp.interpolation = "CONSTANT"


def setup_world():
    world = bpy.data.worlds.get("EspuraSpace") or bpy.data.worlds.new("EspuraSpace")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.01, 0.015, 0.03, 1.0)
        bg.inputs["Strength"].default_value = 0.35


def setup_light(root_col):
    light_data = bpy.data.lights.new(name="EspuraKey", type="SUN")
    light_data.energy = 2.2
    light = bpy.data.objects.new("EspuraKey", light_data)
    light.rotation_euler = (math.radians(40), math.radians(15), math.radians(25))
    root_col.objects.link(light)


def setup_render(scene, meta: dict):
    fps = int(meta.get("fps", 30))
    duration = float(meta.get("duration_s", 52))
    scene.render.fps = fps
    scene.frame_start = 1
    scene.frame_end = max(1, int(round(duration * fps)) + 1)
    scene.frame_current = 1

    # Short vertical
    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = False
    scene.render.filepath = "//render/espura_vision_global_"
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "MEDIUM"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.fps_base = 1.0

    # EEVEE (4.2+ / legacy)
    engines = {e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items}
    if "BLENDER_EEVEE_NEXT" in engines:
        scene.render.engine = "BLENDER_EEVEE_NEXT"
    elif "BLENDER_EEVEE" in engines:
        scene.render.engine = "BLENDER_EEVEE"
    else:
        scene.render.engine = "CYCLES"

    # color management
    scene.view_settings.view_transform = "Filmic"
    scene.view_settings.look = "Medium Contrast"


def main():
    json_path = find_json()
    payload = load_payload(json_path)
    meta = payload.get("meta", {})
    frames = payload.get("frames", [])
    if not frames:
        raise SystemExit("JSON sin frames")

    glb = json_path.with_name("espura-vision-global-proxies.glb")
    if not glb.is_file():
        # (1) duplicados de descarga / carpeta local
        for cand in (
            _HERE / "espura-vision-global-proxies.glb",
            Path.home() / "Descargas" / "espura-vision-global-proxies.glb",
            Path.home() / "Downloads" / "espura-vision-global-proxies.glb",
            _HERE / "espura-vision-global-proxies (1).glb",
        ):
            if cand.is_file():
                glb = cand
                break

    nuke_default_scene()

    # reset colección raíz
    root = bpy.data.collections.get("Espura_VisionGlobal")
    if root:
        clear_collection_objects(root)
    else:
        root = ensure_collection("Espura_VisionGlobal")

    scene = bpy.context.scene
    setup_render(scene, meta)
    setup_world()
    setup_light(root)

    cam = make_camera(root, meta)
    scene.camera = cam
    keyframe_camera(cam, frames)

    proxies = ensure_collection("Espura_Proxies", parent=root)
    clear_collection_objects(proxies)
    import_glb(glb, proxies)

    stages = build_stages(root, payload, proxies)
    keyframe_stages(stages, frames)

    # LOD empties de referencia (ocultos)
    mark = ensure_collection("Espura_LOD_Markers", parent=root)
    clear_collection_objects(mark)
    for lod in payload.get("scale_lods", []):
        empty = bpy.data.objects.new(f"LOD_{lod['id']}", None)
        empty.empty_display_type = "PLAIN_AXES"
        empty.empty_display_size = 0.15
        empty["peakLog"] = float(lod["peakLog"])
        empty["u"] = float(lod["u"])
        empty["label_es"] = lod.get("label_es", lod["id"])
        empty.hide_render = True
        mark.objects.link(empty)

    # vista cámara
    for area in bpy.context.screen.areas if bpy.context.screen else []:
        if area.type == "VIEW_3D":
            for space in area.spaces:
                if space.type == "VIEW_3D":
                    space.region_3d.view_perspective = "CAMERA"
                    break

    scene.frame_set(1)

    ranges = lod_ranges(frames)
    print("[Espura] Setup Visión Global listo (hipotético / didáctico).")
    print(f"[Espura] JSON: {json_path}")
    print(f"[Espura] Cámara: {cam.name} · frames {scene.frame_start}-{scene.frame_end} @ {scene.render.fps} fps")
    print(f"[Espura] Stages: {', '.join(s for s,_,_ in ranges)}")
    print("[Espura] Numpad 0 = cámara · Espacio = play · F12 = frame · Ctrl+F12 = animación")
    print(f"[Espura] Output: {scene.render.filepath} (1080×1920 H264)")
    print("[Espura] Sustituye Proxy_* por tus assets reales dentro de cada Stage_<lod>.")


if __name__ == "__main__":
    main()
