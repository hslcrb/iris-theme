"""Original branch, needle and blossom meshes for the IRIS Manwoldae scene.

These are artistic references to spreading East Asian pines and spring blossom
trees, not botanical survey models. No external models, images or textures.
Coordinates are Blender-native Z up; local branch paths use object-space metres.
"""
from math import cos, sin, tau
from random import Random

import bpy
from mathutils import Vector


class Geometry:
    def __init__(self):
        self.vertices, self.faces, self.ids = [], [], []

    def polygon(self, points, material):
        first = len(self.vertices)
        self.vertices.extend(tuple(p) for p in points)
        self.faces.append(tuple(range(first, len(self.vertices))))
        self.ids.append(material)

    def tube(self, points, radii, sides, rng, wood_id=0, collar_id=1):
        points = [Vector(p) for p in points]
        offset = len(self.vertices)
        twist = rng.uniform(0, tau)
        # Each radial strip retains a consistent irregular bark profile.
        ridges = [rng.uniform(.82, 1.16) for _ in range(sides)]
        for index, center in enumerate(points):
            tail = points[max(0, index - 1)]
            head = points[min(len(points) - 1, index + 1)]
            axis = (head - tail).normalized()
            basis = Vector((0, 1, 0)) if abs(axis.y) < .90 else Vector((1, 0, 0))
            right = axis.cross(basis).normalized()
            up = axis.cross(right).normalized()
            for k in range(sides):
                a = twist + tau * k / sides
                p = center + (right * cos(a) + up * sin(a)) * (radii[index] * ridges[k])
                self.vertices.append(tuple(p))
        for index in range(len(points) - 1):
            for k in range(sides):
                nxt = (k + 1) % sides
                i = offset + index * sides
                self.faces.append((i + k, i + nxt, i + sides + nxt, i + sides + k))
                self.ids.append(collar_id if k % 4 == 1 else wood_id)
        # Close both ends. Tips taper but never share a degenerate ring.
        self.faces.append(tuple(offset + i for i in reversed(range(sides))))
        self.ids.append(wood_id)
        last = offset + (len(points) - 1) * sides
        self.faces.append(tuple(last + i for i in range(sides)))
        self.ids.append(wood_id)

    def mesh(self, name, materials):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.vertices, [], self.faces)
        for material in materials:
            mesh.materials.append(material)
        for face, id_ in zip(mesh.polygons, self.ids):
            face.material_index = id_
            face.use_smooth = id_ < 2
        mesh.update()
        return mesh


def _material(name, rgb, roughness=.84):
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = roughness
    # All thin foliage is solid through the glTF double-sided material path.
    mat.use_backface_culling = False
    return mat


def _pine_materials():
    return [
        _material("Manwoldae Trees | Pine bark charcoal", (.122, .077, .052)),
        _material("Manwoldae Trees | Pine bark ridge", (.181, .114, .075)),
        _material("Manwoldae Trees | Pine needles shadow", (.017, .075, .064)),
        _material("Manwoldae Trees | Pine needles blue-green", (.029, .135, .115)),
        _material("Manwoldae Trees | Pine needles cool tips", (.060, .190, .154)),
    ]


def _blossom_materials():
    return [
        _material("Manwoldae Trees | Blossom bark slate", (.112, .073, .082)),
        _material("Manwoldae Trees | Blossom bark ridge", (.164, .101, .099)),
        _material("Manwoldae Trees | Blossom foliage", (.075, .146, .113)),
        _material("Manwoldae Trees | Petals rose shadow", (.378, .102, .157)),
        _material("Manwoldae Trees | Petals moon pink", (.717, .329, .410)),
        _material("Manwoldae Trees | Petals soft edge", (.835, .514, .579)),
    ]


def _sample(p, q, t):
    return Vector(p).lerp(Vector(q), t)


def _needle_fan(g, origin, outward, rng):
    """Forked needle fascicle, each blade with a raised center and tapered tip."""
    outward = Vector(outward).normalized()
    across = Vector((-outward.y, outward.x, 0))
    if across.length_squared < .01:
        across = Vector((1, 0, 0))
    across.normalize()
    for i in range(6):
        length = rng.uniform(.25, .50)
        blade = (outward * rng.uniform(.37, 1.) + across * rng.uniform(-.78, .78)
                 + Vector((0, 0, rng.uniform(-.06, .72)))).normalized()
        base = origin + across * rng.uniform(-.075, .075)
        mid = base + blade * (.53 * length)
        side = blade.cross(Vector((0, 0, 1))).normalized() * rng.uniform(.023, .044)
        crown = mid + Vector((0, 0, .025))
        tip = base + blade * length + Vector((0, 0, -.035))
        fore, aft = mid + side, mid - side
        g.polygon((base, fore, crown, aft), 2 if i % 3 == 0 else 3)
        g.polygon((aft, crown, fore, tip), 4 if i % 2 else 3)


def _pine(seed=65):
    g, r = Geometry(), Random(seed)
    trunk = [(-.14, -.05, -.12), (-.17, -.04, .86), (.08, -.07, 1.70),
             (.49, .08, 2.60), (.33, .16, 3.55), (.03, .16, 4.18),
             (-.20, .14, 4.84), (.02, .10, 5.36)]
    g.tube(trunk, [.42, .34, .27, .22, .16, .112, .071, .024], 10, r)
    # Tilted trees use broad lower arms and a small windswept top; each arm
    # has an open elbow and visible fork, not a foliage cone.
    arms = [(2, 2.84, 2.80), (2, -.65, 2.07), (3, .65, 2.46), (3, -2.05, 1.92),
            (4, .04, 2.25), (4, 2.34, 1.83), (5, -1.10, 1.63),
            (6, 2.73, 1.30), (6, .83, 1.16)]
    for idx, angle, reach in arms:
        angle += r.uniform(-.30, .30)
        base = Vector(trunk[idx])
        forward = Vector((cos(angle), sin(angle), 0))
        side = Vector((-forward.y, forward.x, 0))
        bend = base + forward * (reach * .31) + side * r.uniform(-.32, .32) + Vector((0, 0, .18))
        elbow = base + forward * (reach * .71) + side * r.uniform(-.24, .31) + Vector((0, 0, .30))
        end = base + forward * reach + side * r.uniform(-.28, .34) + Vector((0, 0, .56))
        root = (.20 - .019*idx) * (1.1 if reach > 2.2 else .94)
        g.tube((base, bend, elbow, end), (root, root*.68, root*.37, .013), 7, r)
        for f in range(4):
            src = _sample(bend, end, .26 + f * .20)
            wing = side * (-1 if f % 2 else 1)
            far = src + forward * r.uniform(.25, .61) + wing * r.uniform(.30, .67) + Vector((0, 0, .22))
            k = _sample(src, far, .54) + Vector((0, 0, -.045))
            g.tube((src, k, far), (.047, .033, .007), 5, r)
            for u in ((.46, .94) if f == 1 else (.37, .67, .94)):
                p = _sample(k, far, u) + wing * r.uniform(-.11, .12)
                _needle_fan(g, p, (far-k) + wing * .08, r)
        _needle_fan(g, end, forward, r)
    return g.mesh("Manwoldae | Wind-shaped pine, original mesh", _pine_materials())


def _bloom(g, p, rng, bloom_size):
    """Cup of five individual two-triangle petals with alternating folds."""
    normal = Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(.20, .92))).normalized()
    side = normal.cross(Vector((0, 0, 1))).normalized()
    if side.length_squared < .01:
        side = Vector((1, 0, 0))
    up = normal.cross(side).normalized()
    start = rng.uniform(0, tau)
    for k in range(5):
        a = start + k * tau / 5
        direction = side * sin(a) + up * cos(a)
        flank = normal.cross(direction)
        h = bloom_size * rng.uniform(.88, 1.15)
        tip = p + direction * h + normal * (h * .36)
        rim = p + direction * (h * .67) + normal * (h * .28)
        fold = rim + normal * (h * .08)
        g.polygon((p, rim + flank * (.31 * h), tip, fold), 3 if k % 3 == 0 else 4)
        g.polygon((p, fold, tip, rim - flank * (.36 * h)), 5 if k % 2 == 0 else 4)


def _lance(g, p, direction, rng):
    axis = direction.normalized()
    side = axis.cross(Vector((0, 0, 1))).normalized()
    length = rng.uniform(.13, .22)
    mid = p + axis * (length * .55)
    crease = mid + Vector((0, 0, .025))
    g.polygon((p, mid + side * (length * .19), p + axis * length, crease), 2)
    g.polygon((p, crease, p + axis * length, mid - side * (length * .21)), 2)


def _blossom(seed, name, spread=1.0):
    g, r = Geometry(), Random(seed)
    trunk = [(0, 0, -.15), (-.11, 0, .53), (-.09, .07, 1.25),
             (.26, .11, 1.98), (.42, .13, 2.69), (.44, .14, 3.47)]
    g.tube(trunk, [.31, .27, .22, .16, .115, .024], 8, r)
    for n in range(8):
        step = 1 + n // 2
        root = Vector(trunk[step])
        a = n * 2.399963 + r.uniform(-.36, .36)
        forward = Vector((cos(a), sin(a), 0))
        side = Vector((-forward.y, forward.x, 0))
        reach = r.uniform(1.03, 1.78) * (1.18 - n * .037) * spread
        mid = root + forward * (reach * .44) + side * r.uniform(-.21, .22) + Vector((0, 0, .41))
        tip = root + forward * reach + side * r.uniform(-.20, .26) + Vector((0, 0, r.uniform(.84, 1.22)))
        radius = .127 - n * .009
        g.tube((root, mid, tip), (radius, radius * .60, .013), 7, r)
        for f in range(5):
            src = _sample(mid, tip, .18 + .18*f)
            edge = side * (-1.0 if f % 2 else 1.)
            end = src + edge * r.uniform(.27, .57) + forward * r.uniform(.22, .42) + Vector((0, 0, r.uniform(.16, .45)))
            elbow = _sample(src, end, .58)
            g.tube((src, elbow, end), (.030, .021, .006), 5, r)
            for time in (.23, .63, 1):
                node = _sample(elbow, end, time)
                lift = Vector((0, 0, r.uniform(-.06, .09)))
                stem = node + edge * r.uniform(-.13, .15) + lift
                if (stem - node).length_squared > .001:
                    g.tube((node, stem), (.0065, .004), 3, r)
                _bloom(g, stem, r, r.uniform(.105, .179))
                if f % 2 == 0 and time > .55:
                    _lance(g, node, edge * .68 + forward * .4, r)
    return g.mesh(name, _blossom_materials())


# Movable clumps frame rather than cover the main gate and wide palace.
# Each placement is (mesh index, x, y, scale, Z rotation in radians).
TREE_PLACEMENTS = (
    (0, -21.5, -12.2, 1.02, -.58),
    (0, 21.6, -9.7, 1.10, 2.33),
    (1, -16.1, -7.6, .80, .92),
    (2, 16.8, -5.1, .91, -.57),
    (0, -26.0, -1.3, .90, 1.19),
    (2, -22.4, 2.6, .84, 2.04),
    (1, 21.3, 1.2, 1.05, .77),
    (0, 26.4, 6.4, .84, -1.13),
    (0, -22.0, 11.0, .82, -.72),
    (1, -17.9, 15.1, .87, 1.83),
    (2, 17.7, 13.5, .94, -1.42),
    (0, 22.6, 18.4, .80, 2.91),
)


def build_trees(ground_height=None, collection=None):
    """Link tree instances to a supplied Blender collection or scene root.

    ground_height(x, y) supplies the mount height, defaulting to the Z=0 plane.
    Returned objects have three shared mesh datablocks and individual transforms.
    """
    collection = collection or bpy.context.scene.collection
    ground_height = ground_height or (lambda _x, _y: 0.)
    models = [
        ("Pine", _pine()),
        ("Blossom", _blossom(118, "Manwoldae | Open blossom tree, original mesh", 1.0)),
        ("Blossom", _blossom(57, "Manwoldae | Arched blossom tree, original mesh", 1.19)),
    ]
    trees = []
    for i, (variant, x, y, scale, rotation) in enumerate(TREE_PLACEMENTS, 1):
        label, model = models[variant]
        instance = bpy.data.objects.new(f"Secret Garden | {label} {i:02d}", model)
        instance.location = (x, y, ground_height(x, y))
        instance.rotation_euler.z = rotation
        instance.scale = (scale, scale, scale * (1.0 + (i % 3 - 1) * .055))
        collection.objects.link(instance)
        trees.append(instance)
    return trees
