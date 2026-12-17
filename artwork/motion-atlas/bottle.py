"""Rebuild chapter 11 with Blender 4.3.2.

blender -b --factory-startup --python-exit-code 1 -P artwork/motion-atlas/bottle.py
Append -- /path/to/bottle.blend to also keep the editable mesh source.
"""

from math import cos, pi, sin, sqrt, tau
from pathlib import Path
from random import Random
import sys

import bpy


bpy.ops.wm.read_factory_settings(use_empty=True)
output = Path(__file__).resolve().parents[2] / "public/third-portfolio/motion-atlas/models/bottle.glb"
output.parent.mkdir(parents=True, exist_ok=True)


def linear(channel):
    c = channel / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


class Part:
    """Batch the geometry into one draw per material, including the pulp and leaf veins."""

    def __init__(self, name, rgb, roughness):
        self.name = name
        self.color = tuple(map(linear, bytes.fromhex(rgb))) + (1,)
        self.roughness = roughness
        self.vertices, self.faces, self.uv, self.tones = [], [], [], []

    def add(self, x, y, depth, tone=1, uv=None):
        # Work in FruitLabel.tsx's 170 × 280 viewBox with positive depth toward the viewer.
        self.vertices.append(((x - 84) / 100, -depth / 100, (138 - y) / 100))
        self.tones.append(tone)
        if uv is not None:
            self.uv.append(uv)
        return len(self.vertices) - 1

    def bridge(self, lower, upper, closed=False):
        for i in range(0 if closed else 1, len(upper)):
            self.faces.append((lower[i - 1], lower[i], upper[i], upper[i - 1]))

    def build(self):
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.vertices, [], self.faces)
        assert not mesh.validate(), self.name
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
        if self.uv:
            layer = mesh.uv_layers.new()
            for loop in mesh.loops:
                layer.data[loop.index].uv = self.uv[loop.vertex_index]
        if min(self.tones) < 1:
            layer = mesh.color_attributes.new(name="Tint", type="BYTE_COLOR", domain="POINT")
            for item, tone in zip(layer.data, self.tones):
                item.color = (tone, tone, tone, 1)
        mat = bpy.data.materials.new(self.name)
        mat.diffuse_color = self.color
        mat.roughness = self.roughness
        mesh.materials.append(mat)
        bpy.context.collection.objects.link(bpy.data.objects.new(self.name, mesh))


def lathe(part, profile, segments=64):
    """Each row gives the height in the drawing, radius, occlusion and fluting depth."""
    previous = None
    for y, radius, shade, flute in profile:
        ring = []
        for i in range(segments):
            angle = tau * i / segments
            ridge = (0, 0, 1, 1)[i % 4] * flute
            r = radius + ridge
            ring.append(part.add(84 + r * sin(angle), y, r * cos(angle), shade))
        if previous is None:
            part.faces.append(tuple(reversed(ring)))
        else:
            part.bridge(previous, ring, closed=True)
        previous = ring
    part.faces.append(tuple(previous))


# Sampled shoulder and foot curves, with a recessed punt and a raised collar.
body = Part("Drink", "a96697", 0.24)
profile = [
    (256, 26, .72), (260, 35, .55), (260, 38, .65), (259.5, 42, .83),
    (258, 46, .92), (255, 49.5, .98), (251, 51.4, 1), (245, 52, 1),
    (92, 52, 1), (86, 51.76, 1), (80, 50.94, 1), (74, 49.44, 1),
    (68, 47, 1), (62, 43.3, 1), (55, 37, 1), (52, 33.9, .95),
    (49, 31.9, .8), (47.5, 31.3, .64), (47, 32.8, .84),
    (46, 33.3, 1), (45.1, 33, 1), (44.5, 30, .67), (39, 29, .48),
]
lathe(body, [(y, r, tone, 0) for y, r, tone in profile])

# Flat flecks follow the curvature. Keep their tint relative to the selected flavour.
rng = Random(11)
for _ in range(210):
    y = rng.uniform(57, 244)
    angle = rng.uniform(-1.84, 1.84)
    if 79 < y < 220 and abs(angle) < .96:
        continue
    a, b = next((a, b) for a, b in zip(profile, profile[1:]) if a[0] >= y > b[0])
    slope = (b[1] - a[1]) / (a[0] - b[0])
    r = a[1] + slope * (a[0] - y) + .12
    size = rng.uniform(.26, .64)
    tint = rng.uniform(.43, .8)
    points = []
    for i in range(6):
        u = angle + size * cos(i * tau / 6) / r
        v = size * 1.42 * sin(i * tau / 6)
        points.append(body.add(84 + (r + slope * v) * sin(u), y - v,
                               (r + slope * v) * cos(u), tint))
    body.faces.append(points)

lid = Part("Lid", "cf9bbe", .38)
lathe(lid, [
    (37.5, 34.3, .60, 0), (37, 35.6, .88, 0), (35.6, 36, 1, .12),
    (34, 35.8, 1, .77), (20.5, 35.8, 1, .77), (19, 36, 1, .12),
    (17, 35.3, 1, 0), (16, 33, 1, 0), (16, 30, 1, 0),
], segments=256)
seal = Part("Seal", "653e7f", .42)
lathe(seal, [
    (41, 33.8, .72, 0), (40.4, 35, 1, 0), (39.6, 35.3, 1, 0),
    (38, 35.3, .86, 0), (37.4, 34.8, .55, 0), (36.5, 34, .55, 0),
])

# The rounded die-cut hugs the glass. The orthographic front exactly reproduces
# the original label even at its curved edges. glTF flips V when exporting.
label = Part("Label", "ffffff", .7)
corner = [29 * (1 - cos(i * pi / 16)) for i in range(9)]
last = None
for y in [219 - c for c in corner] + [80 + c for c in reversed(corner)]:
    dy = max(0, abs(y - 149.5) - 40.5)
    half_width = 13.5 + sqrt(max(0, 29**2 - dy**2))
    radius = 52.32 - 1.06 * (max(0, 92 - y) / 12) ** 2
    row = []
    for i in range(33):
        x = 83.5 + half_width * (i / 16 - 1)
        d = sqrt(radius**2 - (x - 84)**2)
        row.append(label.add(x, y, d, uv=((x - 41) / 85, (219 - y) / 139)))
    if last:
        label.bridge(last, row)
    last = row

leaf = Part("Leaf", "639433", .5)
vein = Part("Vein", "b4c856", .62)


def sprig(x, y, dx, dy, width, bend):
    length = (dx**2 + dy**2)**.5

    def point(t, side, offset=0):
        # Offset the two edges in depth to give each blade a folded midrib.
        w = width * (sin(pi * t) ** .8 + .01)
        drift = w * side + bend * t * (1 - t)
        depth = -10 + 16 * t + (3 - abs(side) * 4) * sin(pi * t) + offset
        return x + t * dx - drift * dy / length, y + t * dy + drift * dx / length, depth

    last = None
    for i in range(13):
        t = i / 12
        row = [leaf.add(*point(t, side), tone=.63 + t * .37) for side in (-1, 0, 1)]
        if last:
            leaf.bridge(last, row)
        last = row
    for start, end, side in [(0, .94, 0)] + [
        (i / 6, i / 6 + .17, direction * .78) for i in range(1, 5) for direction in (-1, 1)
    ]:
        last = None
        for i in range(7):
            t = start + (end - start) * i / 6
            row = [vein.add(*point(t, side * i / 6 + w, .24)) for w in (-.033, .033)]
            if last:
                vein.bridge(last, row)
            last = row


sprig(43, 252, -39, 1, 6.5, 5)
sprig(42, 249, -32, -30, 10, 8)
sprig(122, 66, 29, -46, 12.5, -18)
for part in (body, lid, seal, label, leaf, vein):
    part.build()

bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB", export_yup=True,
                          export_vertex_color="ACTIVE", export_animations=False)
if "--" in sys.argv:
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[sys.argv.index("--") + 1]).resolve()))
