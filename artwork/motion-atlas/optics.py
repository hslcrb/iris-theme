"""Blender 4.3.2 • rebuild the prism and the chrome iris in chapters 6 and 7.
blender -b --factory-startup --python-exit-code 1 -P artwork/motion-atlas/optics.py
"""
from math import cos, pi, sin, tau
from pathlib import Path

import bpy

models = Path(__file__).resolve().parents[2] / 'public/third-portfolio/motion-atlas/models'
models.mkdir(parents=True, exist_ok=True)


def finish(name, points, faces, materials, groups, smooth=False):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces)
    assert not mesh.validate()
    for title, rgb, metal, roughness in materials:
        mat = bpy.data.materials.new(title)
        mat.diffuse_color = (*rgb, 1)
        mat.metallic, mat.roughness = metal, roughness
        mesh.materials.append(mat)
    for poly, index in zip(mesh.polygons, groups, strict=True):
        poly.material_index = index
        poly.use_smooth = smooth
    bpy.context.collection.objects.link(bpy.data.objects.new(name, mesh))
    bpy.ops.export_scene.gltf(filepath=str(models / (name + '.glb')), export_format='GLB',
                              export_cameras=False, export_animations=False)


def prism():
    # Front and rear faces with a polished 3-part chamfer on both edges.
    bpy.ops.wm.read_factory_settings(use_empty=True)
    vertices, faces, groups = [], [], []
    for i, (depth, scale) in enumerate([(.42, .90), (.41, .92), (.32, .99), (.29, 1),
                                        (-.29, 1), (-.32, .99), (-.41, .92), (-.42, .90)]):
        for x, z in [(0, 1.7), (-1.465, -.85), (1.465, -.85)]:
            vertices.append((x * scale, -depth, z * scale))
        if i:
            for j in range(3):
                a, b = (i - 1) * 3 + j, (i - 1) * 3 + (j + 1) % 3
                faces.append((a, a + 3, b + 3, b))
                groups.append(1)
    faces.extend([(0, 1, 2), (23, 22, 21)])
    groups.extend([0, 0])
    finish('prism', vertices, faces, [('Crystal', (.31, .36, .43), .42, .08),
                                      ('Bevel', (.83, .84, .91), .78, .1)], groups)


def iris():
    # Twelve soft scallops at the equator of a small polished sphere.
    bpy.ops.wm.read_factory_settings(use_empty=True)
    vertices, faces, groups = [(0, 1, 0)], [], []
    segments, rings = 120, 36
    for j in range(1, rings):
        v = pi * (j / rings - .5)
        for i in range(segments):
            u = tau * i / segments
            r = cos(v) * (1 - .028 * cos(v) ** 4 * (.5 + .5 * cos(12 * u + 4 * v)) ** 4)
            vertices.append((r * cos(u), -sin(v), r * sin(u)))
            a = 1 + (j - 1) * segments + i
            b = 1 + (j - 1) * segments + (i + 1) % segments
            faces.append((0, b, a) if j == 1 else (a - segments, b - segments, b, a))
            groups.append(0)
    pole = len(vertices)
    vertices.append((0, -1, 0))
    for i in range(segments):
        faces.append((pole - segments + i, pole - segments + (i + 1) % segments, pole))
        groups.append(0)
    finish('iris', vertices, faces, [('Silver', (.79, .83, .95), 1, .085)], groups, True)


prism()
iris()
