"""Build the skyline study's tapered glass tower in Blender 4.3.2.

blender -b -t 2 --factory-startup --python-exit-code 1 -P artwork/motion-atlas/tower.py

The exported scene faces +Z in a 0.6 by 4 orthographic frame. Rotating it
around Y reveals the curtain wall, fins, recessed glazing and crown profile.
"""
from math import cos, sin, tau
from pathlib import Path
from random import Random

import bpy


bpy.ops.wm.read_factory_settings(use_empty=True)
root = Path(__file__).resolve().parents[2]
path = root / "public/third-portfolio/motion-atlas/models/tower.glb"
path.parent.mkdir(parents=True, exist_ok=True)
palette = []


def finish(name, color, glow=0, metal=0, roughness=.4):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    rgb = [(x / 255 / 12.92 if x <= 10 else ((x / 255 + .055) / 1.055) ** 2.4)
           for x in bytes.fromhex(color)]
    bsdf.inputs["Base Color"].default_value = (*[c * (1 - glow) for c in rgb], 1)
    bsdf.inputs["Metallic"].default_value = metal
    bsdf.inputs["Roughness"].default_value = roughness
    if glow:
        bsdf.inputs["Emission Color"].default_value = (*rgb, 1)
        bsdf.inputs["Emission Strength"].default_value = glow
    palette.append(mat)
    return len(palette) - 1


night = finish("Indigo glass", "18233e", .25, .24, .26)
blue = finish("Dusk glass", "344468", .33, .24, .26)
haze = finish("Lilac reflection", "736e8c", .3, .25, .26)
sunset = finish("Rose reflection", "de937e", .34, .21, .27)
steel = finish("Mullions", "8590a5", .14, .32, .33)
opal = finish("Cool interior", "b5d1ef", .83)
amber = finish("Warm interior", "ffbf7c", .85)
white = finish("Crown lighting", "fff3b1", .96)
copper = finish("Crown louvers", "a66453", .25, .25)
vertices, faces, finishes = [], [], []
bays = 28
floors = 90
rng = Random(20261217)


def point(bay, floor, inset=0):
    angle = tau * bay / bays
    level = floor / floors
    radius = .22 - .05 * level + inset
    # From street level the crown rises over the front of the building.
    height = -2 + level * (3.77 + .053 * cos(angle))
    vertices.append((sin(angle) * radius, -cos(angle) * radius, height))
    return len(vertices) - 1


def panel(a, b, lower, upper, depth, mat):
    faces.append((point(a, lower, depth), point(b, lower, depth),
                  point(b, upper, depth), point(a, upper, depth)))
    finishes.append(mat)


def band(lower, upper, depth, mat, depth_top=None, cap=False):
    low = [point(i, lower, depth) for i in range(bays)]
    high = [point(i, upper, depth if depth_top is None else depth_top) for i in range(bays)]
    for i in range(bays):
        j = (i + 1) % bays
        faces.append((low[i], low[j], high[j], high[i]))
        finishes.append(mat)
    if cap:
        faces.append(tuple(high))
        finishes.append(mat)


# Reflect the original twilight gradient in the facets of the curtain wall.
for i in range(bays):
    x = sin(tau * (i + .5) / bays)
    tint = (sunset if x > .91 else haze if x > .7 or -.82 < x < -.43
            else blue if -.43 <= x < -.1 or .39 < x <= .7 else night)
    panel(i, i + 1, 0, floors, 0, tint)
    panel(i - .034, i + .034, 0, floors, .003, steel)
    panel(i - .080, i - .034, 0, floors, .002, night)
    # A few adjacent offices stay lit. No runtime noise or generated textures.
    light = None
    for level in range(floors):
        if light is None or rng.random() > .29:
            light = rng.choice((amber, amber, opal)) if rng.random() < .145 else None
        if light is not None:
            panel(i + .11, i + rng.choice((.53, .82)), level + .23,
                  level + .79, .001, light)

for floor in range(1, floors):
    belt = floor % 15 == 0
    band(floor - (.18 if belt else .07), floor + .04, .0035, steel if belt else haze)
    if belt:
        band(floor - .33, floor - .18, .0035, night)

# Stacked rings leave a fine rim of light above and below the copper cornice.
band(89.9, 90.22, .003, amber)
band(90.22, 91.11, .003, copper)
band(91.11, 92.04, .003, amber)
band(92.04, 92.53, .003, white)
band(92.53, 92.62, .003, copper, -.02, cap=True)
for i in range(bays):
    panel(i, i + .07, 90.22, 92.04, .004, copper)

mesh = bpy.data.meshes.new("Curtain wall")
mesh.from_pydata(vertices, [], faces)
for material in palette:
    mesh.materials.append(material)
for face, finish_index in zip(mesh.polygons, finishes):
    face.material_index = finish_index
mesh.update()
tower = bpy.data.objects.new("Tower", mesh)
bpy.context.collection.objects.link(tower)
bpy.ops.export_scene.gltf(
    filepath=str(path), export_format="GLB", export_yup=True, export_texcoords=False,
    export_animations=False, export_cameras=False, export_lights=False,
)
print("Exported", path.name, path.stat().st_size, "bytes")
