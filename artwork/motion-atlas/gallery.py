"""Reassemble the seven web models in an editable, self-contained studio.

blender -b -t 4 --factory-startup --python-exit-code 1 -P artwork/motion-atlas/gallery.py
Append -- /path/to/gallery.jpg to render the contact sheet as well.
"""

import sys
from math import cos, pi, radians, sin, sqrt
from pathlib import Path

import bpy
from mathutils import Vector


folder = Path(__file__).resolve().parent
models = folder.parents[1] / 'public/third-portfolio/motion-atlas/models'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 24
scene.cycles.max_bounces = 5
scene.cycles.caustics_reflective = scene.cycles.caustics_refractive = False
scene.cycles.sample_clamp_indirect = 2.0
scene.cycles.use_denoising = False
scene.render.resolution_x, scene.render.resolution_y = 1920, 960
scene.render.image_settings.file_format = 'JPEG'
scene.render.image_settings.quality = 95
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.world = bpy.data.worlds.new("Darkroom")
scene.world.color = (.1, .09, .09)


def collection(name):
    layer = bpy.data.collections.new(name)
    scene.collection.children.link(layer)
    return layer


def assign(obj, layer):
    for old in obj.users_collection:
        old.objects.unlink(obj)
    layer.objects.link(obj)


def paint(name, rgb, lit=False):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    color = (*rgb, 1)
    mat.diffuse_color = color
    shader = mat.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = color
    shader.inputs["Roughness"].default_value = .93
    if lit:
        shader.inputs["Emission Color"].default_value = color
        shader.inputs["Emission Strength"].default_value = .78
    return mat


def text(title, size, mat):
    bpy.ops.object.text_add()
    obj = bpy.context.object
    obj.name = title
    obj.data.body = title
    obj.data.size = size
    obj.data.align_x = obj.data.align_y = 'CENTER'
    obj.data.materials.append(mat)
    return obj


studio = collection("Studio")
lettering = paint("Folio ink", (.72, .7, .65), lit=True)
# The web runtime prints on the label at draw time. Add independent curved type
# in the .blend so the label is legible offline without packing a raster texture.
def print_label(parent, layer):
    for title, size, height in [('I R I S', .17, .31), ('S M O O T H I E', .061, .16),
                                ('Berry', .235, -.14), ('250 ml', .081, -.48)]:
        obj = text(title, size, bpy.data.materials["Seal"])
        obj.data.resolution_u = 4
        bpy.ops.object.convert(target='MESH')
        for v in obj.data.vertices:
            x, y, _ = v.co
            v.co = (x, -sqrt(.531**2 - x*x), y + height)
        obj.parent = parent
        assign(obj, layer)


def mount(name, assembly, layer, center, angles, extent):
    # Keep the original pivots intact. Normalize only the outer studio mount.
    mount = bpy.data.objects.new(name, None)
    layer.objects.link(mount)
    mount.empty_display_size = .1
    for obj in assembly:
        obj.parent = mount
    mount.rotation_euler = tuple(map(radians, angles))
    bpy.context.view_layer.update()
    points = [obj.matrix_world @ v.co for obj in mount.children_recursive
              if obj.type == 'MESH' for v in obj.data.vertices]
    low = Vector(map(min, zip(*points)))
    high = Vector(map(max, zip(*points)))
    scale = extent / max(high.x-low.x, high.z-low.z)
    mount.scale = (scale,) * 3
    mount.location = center - .5 * scale * (high+low)


# Folio number, subject, source, paper pigment, pitch/roll/yaw and fitted size.
plates = [
    ("04 A", "Cooker", "kitchen", (.135, .105, .084), (9, -7, 18), 2.88),
    ("04 B", "Pots", "kitchen", (.23, .143, .069), (1, 0, 8), 3.08),
    ("05", "Tower", "tower", (.135, .119, .173), (17, 21, -25), 3.12),
    ("06", "Prism", "prism", (.047, .061, .081), (-11, -10, 29), 2.97),
    ("07", "Iris", "iris", (.046, .06, .054), (21, 11, -26), 2.71),
    ("11", "Berry", "bottle", (.206, .126, .185), (7, 14, -8), 3.04),
    ("13", "Portrait", "portrait", (.154, .059, .048), (1, 0, 32), 3.12),
    ("14", "Camera", "camera", (.082, .112, .126), (13, -7, -23), 2.95),
]

for i, (number, name, file, color, turn, size) in enumerate(plates):
    x, z = i % 4 * 4 - 6, 2 - i // 4 * 4
    bpy.ops.mesh.primitive_plane_add(size=3.96, location=(x, 1.58, z), rotation=(pi/2, 0, 0))
    board = bpy.context.object
    board.name = name + " paper"
    board.data.materials.append(paint(board.name, color))
    assign(board, studio)
    title = text(f"{number}    /    {name}", .137, lettering)
    title.data.align_x = 'LEFT'
    title.rotation_euler.x = pi / 2
    title.location = (x - 1.77, 1.565, z - 1.74)
    assign(title, studio)
    if name != "Pots":
        layer = collection(f"{number[:2]}   /   {file.title()}")
        bpy.ops.import_scene.gltf(filepath=str(models / (file + '.glb')))
        objects = list(bpy.context.selected_objects)
        for obj in objects:
            assign(obj, layer)
    roots = [obj for obj in objects if not obj.parent]
    if file == "kitchen":
        roots = [bpy.data.objects[name]]
        for obj in roots[0].children:
            obj.rotation_mode = 'XYZ'
            if obj.name in ("Left", "Right"):
                obj.rotation_euler.y = radians(-28 if obj.name == "Left" else 28)
            if obj.name.startswith("Pan"):
                obj.location.z = -.76 + int(obj.name[-1]) * .35
            if obj.name.startswith("Lid"):
                obj.location.z = .61 + int(obj.name[-1]) * .16
    if file == "bottle":
        print_label(bpy.data.objects["Label"], layer)
    mount("Pose " + name, roots, layer, Vector((x, 0, z+.105)), turn, size)

# The exported prism receives its spectral treatment in WebGL. In this studio
# light actually travels through the mesh to a fan of coloured strips behind it.
for material in ("Crystal", "Bevel"):
    inputs = bpy.data.materials[material].node_tree.nodes["Principled BSDF"].inputs
    inputs['Base Color'].default_value = (.86, .93, 1, 1)
    inputs['Metallic'].default_value = 0
    inputs['IOR'].default_value = 1.48
    inputs['Transmission Weight'].default_value = .98
    inputs['Roughness'].default_value = .032
for i, hue in enumerate([(1,.05,.02),(1,.37,.03),(.99,.9,.06),(.08,.89,.31),
                         (.06,.75,1),(.08,.23,1),(.4,.15,1)]):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(6, 1.505, 1.85 + (3-i)*.067),
                                     rotation=(pi/2, (i-3)*.037, 0))
    ray = bpy.context.object
    ray.name = f"Spectrum {i+1}"
    ray.scale = (3.43,.062,1)
    ray.data.materials.append(paint(ray.name, hue, lit=True))
    assign(ray, studio)

# Curved chrome needs a large reflected light-dark boundary. The two flags
# are visible to glossy rays alone, without blocking the camera or the lamps.
for i, (where, angle, w, h, tint) in enumerate([
    ((-7.8,-3.2,-.8), -.36, 7, 2.4, (.71, .8, .96)),
    ((-7,-3,-3.8), .33, 8, .65, (.47, .32, .24)),
]):
    bpy.ops.mesh.primitive_plane_add(size=1, location=where, rotation=(pi/2, angle, 0))
    flag = bpy.context.object
    flag.name = f"Reflection card {i+1}"
    flag.scale = (w, h, 1)
    flag.display_type = 'WIRE'
    flag.visible_camera = flag.visible_shadow = flag.visible_diffuse = False
    flag.visible_transmission = False
    flag.data.materials.append(paint(flag.name, tint, lit=True))
    assign(flag, studio)

# Narrow softboxes make the polished bevels visible in an otherwise dark room.
for name, where, target, width, height, power, tint in [
    ("Window", (-7, -8, 7), (0,0,0), 7, 4, 1630, (1,.88,.75)),
    ("Fill", (8,-6,4), (4,0,0), 2, 7, 1030, (.84,.88,1)),
    ("Strip", (-8,-2,-6), (-6,0,-1), 5, .4, 225, (1,.63,.34)),
    ("Softbox", (0,-5,-6), (2,0,-1), 7, 2, 410, (.74,.84,1)),
]:
    bpy.ops.object.light_add(type='AREA', location=where)
    light = bpy.context.object
    light.name = name
    light.data.shape = 'RECTANGLE'
    light.data.size, light.data.size_y = width, height
    light.data.energy, light.data.color = power, tint
    light.rotation_euler = (Vector(target)-light.location).to_track_quat('-Z','Y').to_euler()
    assign(light, studio)

bpy.ops.object.camera_add(location=(0,-14,0), rotation=(pi/2,0,0))
scene.camera = bpy.context.object
scene.camera.name = "Contact sheet"
scene.camera.data.type = 'ORTHO'
scene.camera.data.ortho_scale = 16.05
assign(scene.camera, studio)
bpy.ops.object.select_all(action='DESELECT')
for area in bpy.context.screen.areas:
    if area.type == 'VIEW_3D':
        view = area.spaces.active
        view.region_3d.view_perspective = 'CAMERA'
        view.overlay.show_overlays = False
        view.shading.color_type = 'MATERIAL'

scene.render.filepath = "//gallery.jpg"
bpy.ops.wm.save_as_mainfile(filepath=str(folder / "atlas.blend"), compress=True)
if "--" in sys.argv:
    scene.render.filepath = str(Path(sys.argv[sys.argv.index("--") + 1]).resolve())
    bpy.ops.render.render(write_still=True)
