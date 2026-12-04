"""Build the original IRIS moon garden (Blender 4.3+; no external textures).

    blender -b -t 8 -P scripts/create-manwoldae-garden.py
    IRIS_GARDEN_DRAFT=1 blender -b -t 8 -P scripts/create-manwoldae-garden.py
"""
import bpy
import json
import math
import os
import random
import sys
from collections import defaultdict
from mathutils import Vector
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from manwoldae_palace import build_palace
from manwoldae_trees import build_trees

ART = ROOT / "public/third-portfolio/secret-garden"
MODEL = ROOT / "reference/third-portfolio/manwoldae"
RAW_GLB = Path("/tmp/iris-manwoldae-raw.glb")
ART.mkdir(parents=True, exist_ok=True)
MODEL.mkdir(parents=True, exist_ok=True)
RNG = random.Random(939)
TAU = math.tau

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
bpy.context.scene.render.image_settings.file_format = "PNG"


def color(value):
    c = [int(value[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x < .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def mat(name, hexv, rough=.82, metal=0, emit=0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = color(hexv)
    m.use_nodes = True
    n = m.node_tree.nodes.get("Principled BSDF")
    n.inputs["Base Color"].default_value = m.diffuse_color
    n.inputs["Roughness"].default_value = rough
    n.inputs["Metallic"].default_value = metal
    n.inputs["Emission Color"].default_value = m.diffuse_color
    n.inputs["Emission Strength"].default_value = emit
    return m


def mesh(name, verts, faces, materials, indices=None, smooth=False):
    m = bpy.data.meshes.new(name)
    m.from_pydata(verts, [], faces)
    m.update()
    ob = bpy.data.objects.new(name, m)
    bpy.context.collection.objects.link(ob)
    for material in materials:
        m.materials.append(material)
    for i, face in enumerate(m.polygons):
        if indices:
            face.material_index = indices[i]
        face.use_smooth = smooth
    return ob


sets = defaultdict(lambda: ([], []))


def add(name, material, verts, faces):
    v, f = sets[(name, material)]
    idx = len(v)
    v.extend(verts)
    f.extend(tuple(i + idx for i in face) for face in faces)


def box(name, material, x, y, z, w, d, h, angle=0):
    ca, sa = math.cos(angle), math.sin(angle)
    v = [(x + sx * w / 2 * ca - sy * d / 2 * sa,
          y + sx * w / 2 * sa + sy * d / 2 * ca, z + sz * h / 2)
         for sz in (-1, 1) for sy in (-1, 1) for sx in (-1, 1)]
    add(name, material, v, [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4),
                            (1, 3, 7, 5), (3, 2, 6, 7), (2, 0, 4, 6)])


soil = mat("Garden / slate-green earth", "283940")
soil_c = mat("Garden / cooler bank", "21443e")
pathstone = [mat("Causeway / sandstone " + str(i), v) for i, v in enumerate(("776b79", "8c7e84", "6c6472", "a08c93"))]
water = mat("Pond / indigo jade", "284451", .24, .36, .06)
waterlight = [mat("Pond / soft reflection " + str(i), v, .48, .28, e) for i, (v, e) in enumerate((
    ("435a78", .11), ("625579", .12), ("80627d", .18), ("ba8a9d", .25),
))]
stone = mat("Terrace / rough boundary stone", "515a62")
leaf = [mat("Garden / leaf " + str(i), v, .9) for i, v in enumerate(("476460", "4c7d71", "3d695c", "72a593"))]
petal = [mat("Garden / wildflower " + str(i), v, .86, 0, .14) for i, v in enumerate(
    ("a65088", "d976aa", "ffb7cd", "bd9bd0", "f1cfca", "ada6ea"))]
flame = mat("Lantern / rose-gold light", "ffc695", .35, 0, 1.7)
paper = mat("Lantern / warm rice paper", "e69378", .8, 0, .4)
stem = mat("Garden / stems", "3b594b")
brass = mat("Lantern / iron cap", "503d57", .5, .6)


def elevation(x, y):
    return max(0, abs(x) - 15) * .045 + .22 * (math.sin(x * .28) * math.cos(y * .19)) * min(1, abs(x) / 10)


step = 2
terrain = [(x, y, elevation(x, y) - .19) for y in range(-46, 46, step) for x in range(-60, 62, step)]
cols = len(range(-60, 62, step))
faces = [(j + i * cols, j + 1 + i * cols, j + 1 + (i + 1) * cols, j + (i + 1) * cols)
         for i in range(len(terrain) // cols - 1) for j in range(cols - 1)]
mesh("Moon garden grounds", terrain, faces, [soil, soil_c],
     [int(RNG.random() < .17) for _ in faces], True)

build_palace()
build_trees(elevation)

# Geometric ridges behind the palace, rather than a painted mountain backdrop.
for i, (y, h, value, phase) in enumerate(((66, 17, "45426e", 2.1), (51, 13, "36365d", .75), (38, 9, "363d54", -.2))):
    material = mat("Songak mist / layer " + str(i), value, .93, 0, .7)
    v = []
    for j in range(101):
        x = (j - 50) * 2.65
        ridge = h + math.sin(j*.21 + phase)*3.8 + math.cos(j*.075 + phase)*6 + math.sin(j*.93)*.55
        v.extend(((x, y, -3), (x, y, ridge)))
    mesh("Imagined Songak ridge " + str(i + 1), v, [(2*j, 2*j+2, 2*j+3, 2*j+1) for j in range(100)], [material])


def ellipse(name, material, x, y, rx, ry, z, n=64):
    vs = [(x, y, z)] + [(x + rx*math.cos(t*TAU/n), y + ry*math.sin(t*TAU/n), z) for t in range(n)]
    add(name, material, vs, [(0, j+1, (j+1) % n + 1) for j in range(n)])


for side in (-1, 1):
    cx, cy = side * 11, -13
    ellipse("Still lotus pond", water, cx, cy, 8.5, 7.2, .03)
    for i in range(72):
        t = i*TAU/72
        x, y = cx + 8.42*math.cos(t), cy + 7.12*math.sin(t)
        w = .67 + RNG.random()*.13
        box("Rose pond / dressed coping", stone if i % 3 else pathstone[2], x, y, .14, w, .44, .21, t + TAU/4)
    for i in range(130):
        oy = RNG.uniform(-6.1, 6.1)
        across = 7.5 * math.sqrt(1 - (oy / 7.15)**2)
        ox = RNG.uniform(-across, across)
        length = min(across - abs(ox) + .12, RNG.uniform(.3, 2.3))
        if length < .2:
            continue
        w = RNG.uniform(.018, .065)
        x, y = cx + ox, cy + oy
        add("Pond / moon ripples", RNG.choice(waterlight),
            [(x-length, y, .058), (x, y-w, .058), (x+length, y+.03, .058), (x, y+w, .058)], [(0, 1, 2, 3)])
    for i in range(33):
        ox, oy = RNG.uniform(-5.9, 5.9), RNG.uniform(-5.1, 5.1)
        x, y = cx + ox, cy + oy
        ellipse("Lotus / leaf discs", RNG.choice(leaf), x, y, RNG.uniform(.18, .54), RNG.uniform(.14,.35), .079, 11)

for i in range(26):
    y = -28 + i*1.11
    for j in range(-2, 3):
        x = j*.94 + RNG.uniform(-.03, .03)
        box("Causeway / individually bedded pavers", RNG.choice(pathstone), x, y, .04 + RNG.uniform(-.015,.02), .89, 1.02, .16,
            RNG.uniform(-.018,.018))

for i in range(12):
    x = (-1 if i % 2 else 1) * (3.15 + (i//2)*.06)
    y = -3 - (i//2)*4
    z = .35
    for zz, w, h in ((.08,.83,.16),(.39,.35,.48),(.66,.68,.17),(1.16,.72,.12),(1.29,.56,.14)):
        box("Path / stone lantern posts", stone if zz < 1 else brass, x, y, z+zz, w, w, h, math.pi/4)
    box("Path / lantern paper", paper, x, y, z+.94, .36, .36, .42, math.pi/4)
    box("Path / lantern core", flame, x, y, z+.94, .28, .28, .43, math.pi/4)
    for dx, dy in ((-.24,0),(.24,0),(0,-.24),(0,.24)):
        box("Path / lantern railing", brass, x+dx, y+dy, z+.94, .035, .035, .45)


def bloom(x, y, z, r, seed, floating=False):
    material = petal[seed % len(petal)]
    for j in range(5 if not floating else 8):
        t = j*TAU/(5 if not floating else 8) + seed*.72
        ca, sa = math.cos(t), math.sin(t)
        def p(a, b, h):
            return (x + r*(a*ca-b*sa), y + r*(a*sa+b*ca), z + h*r)
        add("Lotus petals" if floating else "Meadow petals", material,
            [p(0,0,0),p(.62,-.37,.11),p(1.27,-.15,.32),p(1.44,0,.43),
             p(1.24,.22,.32),p(.6,.38,.11),p(.78,0,.30)],
            [(0,1,6),(1,2,6),(2,3,6),(3,4,6),(4,5,6),(5,0,6)])
    ellipse("Petal centers", petal[4], x, y, r*.28, r*.24, z+.034, 6)


for side in (-1, 1):
    for i in range(610):
        x = side * RNG.uniform(3.3, 34)
        y = RNG.uniform(-31, 10)
        if ((x-side*11)/8.65)**2+((y+13)/7.37)**2 < 1.08:
            if i % 8 == 0:
                bloom(x,y,.115,RNG.uniform(.13,.26),i,True)
            continue
        z = elevation(x,y) - .02
        h = RNG.uniform(.2, .83)
        r = RNG.uniform(.055,.16)
        add("Garden / grass and stems", leaf[i%3],
            [(x-.017,y,z),(x+.017,y,z),(x+.05,y,z+h),
             (x-.18,y+.03,z+h*.36),(x+.18,y+.02,z+h*.56)], [(0,1,2),(0,3,2),(1,4,2)])
        if i%4 != 0:
            bloom(x+.05,y,z+h,r,i)

# Denser banks flank the entry, leaving the palace sightline and stepping
# stones open. Tall foxglove-like flower strings give the foreground depth.
for cx, cy in ((-21,-19), (-14,-24), (-7,-24), (7,-22), (19,-20), (-11,0), (11,-1)):
    for i in range(75):
        x, y = cx + RNG.gauss(0,1.25), cy + RNG.gauss(0,1.25)
        if abs(x) < 3.1 or ((abs(x)-11)/8.6)**2 + ((y+13)/7.35)**2 < 1.05:
            continue
        z = elevation(x,y)
        h = RNG.uniform(.28,1.02)
        lean = RNG.uniform(-.18,.18)
        add("Meadow / long blades", RNG.choice(leaf),
            [(x-.02,y,z),(x+.026,y,z),(x+lean,y,z+h),(x-.13,y+.13,z+h*.48),(x+.17,y-.12,z+h*.38)],
            [(0,1,2),(0,3,2),(1,4,2)])
        if i % 2:
            bloom(x+lean,y,z+h,RNG.uniform(.054,.14),i+1)

# An authored vertex-toned lunar sphere. The visible mottling remains geometry
# data in GLB and does not require downloading a moon texture.
moon_col = bpy.data.materials.new("Strawberry moon / rose mineral colors")
moon_col.use_nodes = True
nodes = moon_col.node_tree.nodes
links = moon_col.node_tree.links
n = nodes.get("Principled BSDF")
attr = nodes.new("ShaderNodeVertexColor")
attr.layer_name = "MoonTint"
links.new(attr.outputs["Color"], n.inputs["Base Color"])
links.new(attr.outputs["Color"], n.inputs["Emission Color"])
n.inputs["Emission Strength"].default_value = .80
n.inputs["Roughness"].default_value = 1
bpy.ops.mesh.primitive_uv_sphere_add(segments=56, ring_count=30, radius=11.7, location=(18.8, 79, 37.3))
moon = bpy.context.object
moon.name = "Rose moon / painted terrain in geometry"
moon.data.materials.append(moon_col)
attr = moon.data.color_attributes.new(name="MoonTint", type="FLOAT_COLOR", domain="POINT")
moon.data.color_attributes.active_color = attr
for i, v in enumerate(moon.data.vertices):
    x, y, z = v.co / 11.7
    noise = math.sin(x*9 + y*6)*math.cos(z*7-y*5)*.09 + math.sin(z*20+x*13)*math.sin(y*15)*.033
    basins = -.23*math.exp(-((x+.28)**2+(z+.32)**2)*11) -.138*math.exp(-((x-.31)**2+(z-.40)**2)*21)
    a = max(0.12, min(.94, .71 + noise + basins))
    attr.data[i].color = (1, a*.31 + .133, a*.31 + .29, 1)
for face in moon.data.polygons:
    face.use_smooth = True

star_m = mat("Sky / faint stars", "efd1ed", 1, 0, .85)
for i in range(250):
    x, z = RNG.uniform(-93, 94), RNG.uniform(12, 81)
    if ((x-18.8)**2+(z-37.3)**2 ) < 157:
        continue
    y = 115
    r = RNG.uniform(.04,.14) * (1 if i % 14 else 1.7)
    add("Sky / distant pinpoints", star_m, [(x-r,y,z),(x,y,z+r),(x+r,y,z),(x,y,z-r)], [(0,1,2,3)])

for (name, material), (v,f) in sets.items():
    mesh(name, v, f, [material], smooth=False)


def area(name, xyz, target, watts, tint, size):
    data = bpy.data.lights.new(name, type="AREA")
    data.energy, data.color, data.shape, data.size = watts, color(tint)[:3], "DISK", size
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = xyz
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()


scene = bpy.context.scene
scene.world = bpy.data.worlds.new("Rose twilight")
scene.world.use_nodes = True
wn = scene.world.node_tree.nodes
wl = scene.world.node_tree.links
socket = wn.get("Background")
socket.inputs["Strength"].default_value = .58
coord = wn.new("ShaderNodeTexCoord")
split = wn.new("ShaderNodeSeparateXYZ")
mapping = wn.new("ShaderNodeMapRange")
mapping.inputs["From Min"].default_value = -.6
mapping.inputs["From Max"].default_value = .15
ram = wn.new("ShaderNodeValToRGB")
ram.color_ramp.elements[0].position = 0
ram.color_ramp.elements[0].color = color("201634")
ram.color_ramp.elements[1].position = 1
ram.color_ramp.elements[1].color = color("986791")
ram.color_ramp.elements.new(.64).color = color("644471")
wl.new(coord.outputs["Normal"], split.inputs[0])
wl.new(split.outputs["Z"], mapping.inputs["Value"])
wl.new(mapping.outputs[0], ram.inputs[0])
wl.new(ram.outputs[0], socket.inputs["Color"])

area("Moon key / rose", (6, 27, 29), (0, 3, 1), 6000, "ffd0e5", 16)
area("Blue fill", (-20, -14, 19), (0, -4, 2), 4000, "b3c5ff", 21)
area("Warm architectural bounce", (4, -9, 13), (0, 4, 5), 3500, "ffe0b2", 11)
area("Pool and flower wash", (-1, -25, 15), (0, -8, 0), 1750, "d9adf9", 16)

def camera(name, coords, target, fov):
    data = bpy.data.cameras.new(name)
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = coords
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()
    data.lens_unit = "FOV"
    data.sensor_fit = "VERTICAL"
    data.angle = math.radians(fov)
    data.clip_end = 300
    return obj

wide = camera("Landscape / garden", (-3.5,-44.5,7.5), (-7.8,6,9.3), 38.2)
portrait = camera("Portrait / garden", (-3.5,-57,8.9), (.2,6,4.3), 56)
scene.camera = wide
scene.render.engine = "CYCLES"
scene.cycles.samples = 48
# The distro's Blender binary lacks OpenImageDenoise; keep the original rays.
scene.cycles.use_denoising = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.exposure = .70
bpy.context.preferences.filepaths.save_version = 0
# World, lights, camera, palace and editable plants are kept in the blend.
# Runtime has a separate small lighting rig; only mesh data is exported.
if not os.getenv("IRIS_GARDEN_ONLY_RENDER"):
    scene.render.resolution_x, scene.render.resolution_y = 1440, 900
    bpy.ops.wm.save_as_mainfile(filepath=str(MODEL / "manwoldae.blend"), compress=True)
    bpy.ops.object.select_all(action="DESELECT")
    for obj in scene.objects:
        if obj.type == "MESH":
            obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(RAW_GLB), export_format="GLB",
                             use_selection=True, export_cameras=False, export_lights=False, export_yup=True)
    mesh_objects = [o for o in scene.objects if o.type == "MESH"]
    meta = {
        "source": "reference/third-portfolio/manwoldae/manwoldae.blend",
        "meshObjects": len(mesh_objects),
        "uniqueMeshData": len(set(o.data.name for o in mesh_objects)),
        "placedTriangles": sum(sum(len(f.vertices) - 2 for f in o.data.polygons) for o in mesh_objects),
        "rawGlbBytes": RAW_GLB.stat().st_size,
        "historicalScope": "Imagined central palace scene, not a measured reconstruction",
    }
    (MODEL / "build-manifest.json").write_text(json.dumps(meta, indent=2) + "\n")

if os.getenv("IRIS_GARDEN_DRAFT"):
    scene.cycles.samples = 9
scene.render.resolution_percentage = 56 if os.getenv("IRIS_GARDEN_DRAFT") else 100
for view, ob, w, h in (("wide",wide,1440,900),("portrait",portrait,760,1200)):
    scene.camera = ob
    scene.render.resolution_x, scene.render.resolution_y = w,h
    scene.render.filepath = "/tmp/iris-garden-" + view + ".png"
    bpy.ops.render.render(write_still=True)
