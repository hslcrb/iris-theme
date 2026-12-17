"""Build the two articulated assemblies for the fourth Motion Atlas scene.

blender -b -t 2 --factory-startup --python-exit-code 1 -P artwork/motion-atlas/kitchen.py

Parts use one Blender mesh per pivot. Dimensions below are in the original
drawing units (100 per metre). Blender +Z becomes glTF +Y on export.
"""
from math import cos, sin, pi, radians, tau
from pathlib import Path

import bpy
from mathutils import Matrix, Vector


bpy.ops.wm.read_factory_settings(use_empty=True)
output = Path(__file__).resolve().parents[2] / "public/third-portfolio/motion-atlas/models/kitchen.glb"
output.parent.mkdir(parents=True, exist_ok=True)


def enamel(name, rgb, metal, roughness):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = mat.node_tree.nodes['Principled BSDF']
    linear = [((c / 255 + .055) / 1.055) ** 2.4 for c in bytes.fromhex(rgb)]
    shader.inputs["Base Color"].default_value = (*linear, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = roughness
    return mat


cream = enamel("Oat enamel", "f4e8d1", .08, .33)
trim = enamel("Satin champagne", "bb9a6d", .49, .34)
ceramic = enamel("Ceramic lining", "46433d", .13, .55)
bone = enamel("Moulded handle", "d4c5ac", .09, .45)
ink = enamel("Display glass", "202229", .2, .22)
amber = enamel("Heat indicator", "ff932e", .04, .38)


def group(name):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    return obj


class Part:
    """Join stationary pieces locally so the web layer only moves whole parts."""

    def __init__(self, parent, name, x, height):
        mesh = bpy.data.meshes.new(name)
        self.obj = bpy.data.objects.new(name, mesh)
        self.obj.parent = parent
        self.obj.location = (x * .01, 0, height * .01)
        bpy.context.collection.objects.link(self.obj)
        self.vertices, self.faces, self.coatings = [], [], []

    def skin(self, rings, mat, hollow=False):
        n = len(rings[0])
        start = len(self.vertices)
        for ring in rings:
            self.vertices.extend(Vector(p) * .01 for p in ring)
        last = start + n * (len(rings) - 1)
        for a in range(start, last + n * hollow, n):
            b = start if a == last else a + n
            for i in range(n):
                j = (i + 1) % n
                self.faces.append((a + i, a + j, b + j, b + i))
                self.coatings.append(mat if not isinstance(mat, list) else mat[(a - start) // n])
        if not hollow:
            self.faces.extend([tuple(reversed(range(start, start+n))), tuple(range(last, last+n))])
            self.coatings.extend([mat[0], mat[-1]] if isinstance(mat, list) else [mat, mat])

    def lathe(self, profile, mat, steps=40, front=None):
        def ring(radius, height):
            for i in range(steps):
                a = tau * i / steps
                x, y = radius * cos(a), radius * sin(a)
                if front:
                    yield (x + front[0], -height, y + front[1])
                else:
                    yield (x, y, height)
        self.skin([list(ring(*p)) for p in profile], mat)

    def block(self, x, z, width, height, depth, thickness, radius, bevel, mat,
              slope=0, window=None, steps=4):
        # Rounded moulding, with a continuous inside return for the carry handle.
        def ring(w, h, r, y):
            points = []
            for corner in range(4):
                dx = (1 if corner in [0, 3] else -1) * (w / 2 - r)
                dz = (1 if corner < 2 else -1) * (h / 2 - r)
                for j in range(steps + 1):
                    theta = (corner + j / steps) * pi / 2
                    u, v = dx + r * cos(theta), dz + r * sin(theta)
                    points.append((x + u * cos(slope) - v * sin(slope), -y,
                                   z + u * sin(slope) + v * cos(slope)))
            return points
        a, b = depth - thickness / 2, depth + thickness / 2
        d = bevel
        rings = [ring(width-2*d, height-2*d, radius-d, a),
                 ring(width, height, radius, a+d),
                 ring(width, height, radius, b-d),
                 ring(width-2*d, height-2*d, radius-d, b)]
        if window:
            w, h, r = window
            rings += [ring(w+2*d, h+2*d, r+d, b), ring(w,h,r,b-d),
                      ring(w,h,r,a+d), ring(w+2*d,h+2*d,r+d,a)]
        self.skin(rings, mat, hollow=bool(window))

    def finish(self, pitch=0):
        mesh = self.obj.data
        mesh.from_pydata(self.vertices, [], self.faces)
        if pitch:
            mesh.transform(Matrix.Rotation(pitch, 4, 'X'))
        palette = list(dict.fromkeys(self.coatings))
        for mat in palette:
            mesh.materials.append(mat)
        for face, mat in zip(mesh.polygons, self.coatings):
            face.material_index = palette.index(mat)
            face.use_smooth = len(face.vertices) == 4
        mesh.update()
        assert not mesh.validate(), self.obj.name
        # Keep the large flat faces from inheriting rounded side normals.
        self.obj.modifiers.new("Enamel edges", 'WEIGHTED_NORMAL').weight = 45


cooker = group("Cooker")
for side, name in ((-1, "Left"), (1, "Right")):
    piece = Part(cooker, name, side * 3.5, -63)
    mid = side * 15.5
    piece.block(mid, 62, 37, 124, 0, 42, 6, 2.5, bone)
    piece.block(mid, 62, 36.4, 123.4, 19, 5.3, 5.5, 1.6, cream)
    piece.block(mid, 67, 32, 105, 21.4, 1.5, 4.5, .55, bone)
    piece.block(mid, 67, 30.8, 103.8, 22, 1.5, 4.1, .5, cream)
    piece.block(mid, 131, 29, 22, 0, 14, 7, 1.4, cream, window=(18, 9, 3))
    piece.block(mid, 139.6, 15, 1.5, 7.1, .7, .65, .2, trim)
    # Inner griddle just behind each narrow front reveal.
    piece.block(-side * 3.2, 63, 1.6, 105, 0, 35, .77, .55, ceramic)
    for i in range(6):
        piece.block(mid + (i-2.5)*3, 21, 1.35, 6, 22.75, .45, .6, .2, bone, steps=2)
    if side < 0:
        piece.block(mid, 8.7, 15, 6, 21.65, .9, 1, .3, ink)
        for i in range(3):
            piece.block(mid - 4 + 2.3*i, 8.7, 1, 2.4, 22.12, .2, .3, .08, amber, steps=1)
        piece.block(mid + 4, 8.7, 1.6, 1.6, 22.12, .2, .76, .08, amber)
    else:
        for i in range(3):
            x = mid + (i - 1) * 10
            piece.lathe([(4,21.4),(4.3,21.9),(4.1,22.7),(3.7,23.3),
                         (3.7,25.6),(3.2,26)], [trim]*3 + [cream]*2, 16, (x, 8.7))
            piece.block(x, 10.7, .65, 1.7, 26, .25, .3, .1, ceramic, steps=1)
    piece.finish()

# A fixed link joins the two pivots even at the maximum opening angle.
hinge = Part(cooker, "Hinge", 0, -63)
hinge.block(0, 0, 12.6, 5.6, 0, 30, 2.7, .75, trim)
for x in (-3.5, 3.5):
    hinge.lathe([(2.25, 15), (2.25, 15.4), (1.7, 15.9)], bone, 12, (x, 0))
hinge.finish()

pots = group("Pots")
# The 8.5-degree pitch follows the original elliptical rims. Bake it about
# each local origin so moving the pieces vertically does not shift their depth.
pitch = radians(8.5)
for i in range(4):
    pan = Part(pots, f"Pan{i}", -10.5, -76 + 7*i)
    r = 54 - i*4
    pan.lathe([(r-15,-30),(r-11,-29.5),(r-8,-27),(r-6,-24),
               (r-3,-17),(r-1,-7),(r,-1),(r,.4),(r-.6,1),
               (r-1.6,1),(r-2,.4),(r-3,-7),(r-5,-17),
               (r-8,-23),(r-10,-26),(r-14,-27.5)],
              [cream]*6 + [trim]*4 + [ceramic]*5)
    pan.block(r+3, -.3, 15, 4.4, 0, 8, 2, .85, trim, slope=.48)
    pan.block(r+22.3, 10, 39, 5, 0, 9, 2.4, 1.15, cream, slope=.48)
    pan.block(r+35, 16.6, 5, 1.1, 4.5, .35, .5, .14, trim, slope=.48)
    pan.finish(pitch)

for i in range(2):
    lid = Part(pots, f"Lid{i}", -10.5, -34 + 4*i)
    r = 53 + 2*i
    lid.lathe([(r-3,-1),(r-.8,-1),(r,-.25),(r,.9),(r-.5,1.4),
               (r-2,2.1),(r-6,2.7),(15,3),(10,3.3)],
              [bone] + [trim]*3 + [cream]*4)
    if i:
        lid.lathe([(9,3),(10,4),(8,5),(7,8),(10,11),(10,12),(8,13)],
                  [trim,trim,bone,bone,bone,trim], 24)
    lid.finish(pitch)

bpy.ops.export_scene.gltf(filepath=str(output), export_format='GLB',
                          export_apply=True, export_texcoords=False,
                          export_yup=True, export_animations=False)
print(f"Exported {output.name}: {output.stat().st_size:,} bytes")
