"""IRIS instant camera. Build using Blender 4.3.2 from the project root.

blender -b -t 2 --factory-startup --python-exit-code 1 -P artwork/motion-atlas/camera.py

The drawing uses the 250 by 235 coordinate system of shoreline-motion/Camera.
Depth increases towards the lens. Export converts to metres and glTF Y up.
"""
from math import cos, pi, radians, sin, tau
from pathlib import Path

import bpy


bpy.ops.wm.read_factory_settings(use_empty=True)
root = Path(__file__).resolve().parents[2]
path = root / "public/third-portfolio/motion-atlas/models/camera.glb"
path.parent.mkdir(parents=True, exist_ok=True)


def material(name, hex_rgb, metallic=0, roughness=.4):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    # Blender stores the material in scene-linear space.
    srgb = bytes.fromhex(hex_rgb)
    rgb = [(v / 255 / 12.92 if v <= 10 else ((v / 255 + .055) / 1.055) ** 2.4)
           for v in srgb]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    return mat


shell = material("Ivory enamel", "ece6d7", .08, .35)
edge = material("Warm grey", "bbb6a7", .15, .46)
inlay = material("Gasket", "57584f", .1, .5)
rim = material("Brushed nickel", "c1c1b7", .55, .26)
ebony = material("Graphite", "2d3033", .18, .38)
black = material("Flocked black", "0c0e13", 0, .6)
glass = material("Optical coating", "192433", .22, .18)
sky = material("Reflected sky", "9fb8c1", .22, .2)
white = material("Opal", "fff8e8", .08, .21)
lamp = material("Shutter lamp", "d85d39", .1, .3)


def world(x, y, z):
    return (x - 125) / 100, -z / 100, (117.5 - y) / 100


class Assembly:
    """Create one mesh per moving part with one draw group per material."""

    def __init__(self, origin):
        self.origin = world(*origin)
        self.vertices = []
        self.faces = []
        self.materials = []

    def rings(self, x, y, loops, mat, closed=False):
        starts = []
        for points, depth in loops:
            starts.append(len(self.vertices))
            n = len(points)
            for dx, dy in points:
                location = world(x + dx, y - dy, depth)
                self.vertices.append(tuple(a - b for a, b in zip(location, self.origin)))
        for a, b in zip(starts, starts[1:] + starts[:int(closed)]):
            for i in range(n):
                j = (i + 1) % n
                self.faces.append((a + i, a + j, b + j, b + i))
                self.materials.append(mat)
        if not closed:
            self.faces.extend((
                tuple(starts[0] + i for i in reversed(range(n))),
                tuple(starts[-1] + i for i in range(n)),
            ))
            self.materials.extend((mat, mat))

    def rect(self, x, y, width, height, corner, back, front, bevel, mat, steps=4):
        def loop(inset):
            r = corner - inset
            w, h = width / 2 - corner, height / 2 - corner
            points = []
            for side, (dx, dy) in enumerate(((w, h), (-w, h), (-w, -h), (w, -h))):
                for j in range(steps + 1):
                    t = (side + j / steps) * pi / 2
                    points.append((dx + r * cos(t), dy + r * sin(t)))
            return points

        self.rings(x, y, [(loop(bevel), back), (loop(0), back + bevel),
                          (loop(0), front - bevel), (loop(bevel), front)], mat)

    def turn(self, x, y, profile, mat, count=48, closed=False, aspect=1):
        def loop(r):
            return [(r * cos(tau * i / count), aspect * r * sin(tau * i / count))
                    for i in range(count)]

        self.rings(x, y, [(loop(r), d) for r, d in profile], mat, closed)

    def button(self, x, y, r, back, front, mat, count=24):
        b = min(r * .12, (front - back) * .35)
        self.turn(x, y, [(r, back), (r, front - b), (r - b, front)], mat, count)

    def build(self, name):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.vertices, [], self.faces)
        palette = list(dict.fromkeys(self.materials))
        for mat in palette:
            mesh.materials.append(mat)
        for poly, mat in zip(mesh.polygons, self.materials):
            poly.material_index = palette.index(mat)
            poly.use_smooth = True
        mesh.update()
        mesh.set_sharp_from_angle(angle=radians(38))
        obj = bpy.data.objects.new(name, mesh)
        obj.location = self.origin
        bpy.context.collection.objects.link(obj)
        return obj


body = Assembly((125, 117.5, 0))
# A stepped case with a hairline seam running around all four sides.
body.rect(125, 117.5, 224, 215, 17, -46, -27, 5, edge, 6)
body.rect(125, 117.5, 221, 212, 16, -29, -24, 1, inlay)
body.rect(125, 117.5, 225, 215, 17, -25, 13, 4, shell, 6)
body.rect(125, 82, 222, 146, 15, 9, 18, 4, shell, 6)
body.rect(125, 183, 223, 82, 14, 9, 23, 6, shell, 6)
body.rect(125, 136, 194, 1.5, .7, 17.5, 18.3, .2, edge, 1)
# Ejection bezel, lips and dark roller.
body.rect(125, 184, 198, 19, 4, 22, 24, .75, inlay)
body.rect(125, 184, 189, 12, 2, 23.9, 24.4, .2, black)
body.rect(125, 180, 185, 1.4, .55, 24.3, 24.9, .2, ebony, 1)
body.rect(125, 201, 192, 2, .8, 22.8, 23.6, .25, white, 1)
# Flash with stacked reflector fins and a physical two-step shutter release.
body.rect(48, 50, 43, 43, 7, 17, 20, 1, inlay)
body.rect(48, 50, 38, 37, 5, 19, 21, .8, rim)
body.rect(48, 50, 33, 31, 3, 20.8, 21.6, .25, edge)
for y in range(38, 63, 4):
    body.rect(48, y, 31, 2.4, .8, 21.4, 22.8, .5, white, 1)
body.button(49, 99, 18.7, 17, 20, inlay, 36)
body.button(49, 99, 17.6, 19, 22, rim, 36)
body.turn(49, 99, [(15.8, 21), (15.8, 25), (14.8, 26.2), (12, 26.5)], shell, 36)
# Framed finder, range sensor and small indicator.
body.rect(204, 40, 28, 32, 5, 17, 20, 1, rim)
body.rect(204, 40, 25, 29, 4, 19, 20.5, .5, ebony)
body.rect(204, 35, 18, 12, 3, 20.4, 21.5, .4, glass)
body.rect(202, 31, 10, .95, .46, 21.4, 21.8, .15, sky, 1)
body.button(204, 47, 4, 20, 21.4, rim)
body.button(205, 86, 9, 17, 20, edge)
body.button(205, 86, 6, 19.5, 20.8, rim)
body.button(205, 106, 2.25, 17, 19.5, lamp, 16)
# The fixed outer wall remains behind the extending focusing helicoid.
body.turn(139, 72, [(55, 17), (55, 22), (53.8, 24), (51, 24), (48, 24)], white, 72)
body.turn(139, 72, [(52, 23), (52, 27), (50, 29), (46, 29), (46, 23)], edge, 72, True)
body.button(139, 72, 46.7, 22, 29.6, inlay, 72)
case = body.build("Body")

# The front barrel is authored about the zoom anchor. The front glass, aperture
# and index ticks travel together as the scroll timeline turns the lens.
focus = Assembly((139, 72, 31))
focus.turn(139, 72, [(44.8, 22), (44.8, 38), (44, 39), (38, 39),
                     (36, 37), (36, 26)], ebony, 80, True)
focus.turn(139, 72, [(44.95, 34), (44.95, 35), (44.5, 35), (44.5, 34)], rim, 80, True)
focus.turn(139, 72, [(36.1, 28), (36.1, 37.5), (35, 38.2), (34, 38.2),
                     (33, 37), (32, 37), (31, 35.8), (29, 35.8), (27, 33)], black, 80, True)
for i in range(48):
    t = tau * i / 48
    dx, dy = cos(t), sin(t)
    inner = 39 if i % 6 == 0 else 41
    mark = [(r * dx - s * dy, r * dy + s * dx)
            for r, s in [(inner, -.48), (43, -.48), (43, .48), (inner, .48)]]
    focus.rings(139, 72, [(mark, 38.9), (mark, 39.2)], rim if i % 6 == 0 else inlay)
focus.button(139, 72, 29, 29, 33, black, 72)
focus.turn(139, 72, [(28.8, 32), (28.8, 34), (26, 35.7), (21, 37.6), (15, 38.8)], glass, 80)
focus.turn(139, 72, [(15.1, 38.6), (15, 38.95), (12, 39.4)], black, 64)
focus.turn(127, 57, [(6, 35.5), (6, 38.8), (4, 39.2)], sky, 28, aspect=.53)
focus.button(119, 63, 1.55, 35, 38, white, 16)
focus.build("Focus")

# Small embossed signature. Use Blender's bundled Bfont for reproducibility.
bpy.ops.object.text_add(location=world(125, 158, 22.9), rotation=(pi / 2, 0, 0))
label = bpy.context.object
label.data.body = "I R I S"
label.data.align_x = 'CENTER'
label.data.align_y = 'CENTER'
label.data.size = .123
label.data.extrude = .005
label.data.resolution_u = 3
label.data.materials.append(inlay)
bpy.ops.object.convert(target='MESH')
case.select_set(True)
bpy.context.view_layer.objects.active = case
bpy.ops.object.join()

bpy.ops.export_scene.gltf(
    filepath=str(path), export_format="GLB", export_yup=True, export_texcoords=False,
    export_animations=False, export_cameras=False, export_lights=False,
)
print("Exported", path.name, path.stat().st_size, "bytes")
