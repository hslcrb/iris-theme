"""Rebuild the thirteenth chapter in Blender 4.3.

blender -b -t 4 --factory-startup --python-exit-code 1 --python artwork/motion-atlas/portrait.py

Keep the camera axis and units of the original 405-pixel print. The orthographic
frame sees 36 pixels of air above the crown and one pixel below the shoulders.
"""
from pathlib import Path

import bpy
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "public/images/scroll-editions/studio/portrait.relief"
OUTPUT = ROOT / "public/third-portfolio/motion-atlas/models/portrait.glb"
ROWS, COLS = 185, 200
TAU = 2 * np.pi


def blur(grid, times):
    """Smooth the staircase in signed-byte coordinates, wrapping around the seam."""
    for _ in range(times):
        grid = (np.roll(grid, 1, 1) + grid * 2 + np.roll(grid, -1, 1)) / 4
        extended = np.pad(grid, ((1, 1), (0, 0)), mode='edge')
        grid = (extended[:-2] + 2 * grid + extended[2:]) / 4
    return grid


def sculpture():
    data = np.fromfile(SOURCE, np.int8).reshape(ROWS, COLS, 8).astype(float) / 127
    row, col = np.indices((ROWS, COLS))
    angle = col * TAU / COLS
    x, z = (blur(grid * 290, 4) for grid in data.transpose(2, 0, 1)[:2])
    # At the crown the paper print contains a few unsupported overhangs.
    # Round the cap and diffuse long horizontal bands along the sweep of hair.
    def diffuse(m):
        extended = np.pad(m, ((5, 5), (0, 0)), mode="edge")
        return sum(extended[n:n + ROWS] for n in range(11)) / 11

    cut = np.clip((181 - row) / 27, 0, 1)
    for _ in range(5):
        x += (diffuse(x) - x) * cut
        z += (diffuse(z) - z) * cut
    cap = np.clip((row + .01) / 10, 0, 1) ** .26
    x = (x - 6) * cap + 6
    z = (z - 27) * cap + 27
    # The old view-dependent print stores six cosine coefficients. Bake a soft
    # front impression into the stone and let the real lights define its edges.
    ink = data[:, :, 2:] @ np.cos(np.arange(6) * np.pi * (52 / 149))
    ink = blur(np.clip(.76 * ink + .24 * data[:, :, 2], .1, 1), 1)
    tone = .24 + .71 * ink
    y = 166.5 - row * 2
    # Carve the facial planes inside the original curls. Units are intentionally
    # in the plate's coordinates to register the eyelids and lips with the print.
    u = x - 2
    a = abs(u)
    v = (row - 41) * 2

    def bump(dx, dy, w, h):
        return np.exp(-((dx / w) ** 2 + (dy / h) ** 2))

    mask = np.clip((1 - ((a / 74) ** 3 + ((v - 20) / 70) ** 4)) * 3, 0, 1)
    mask *= np.clip((np.cos(angle) - .46) * 4, 0, 1)
    mask = mask * mask * (3 - 2 * mask)
    face = 137 - u**2 / 142 - ((v - 4) / 17)**2
    face += 7 * bump(a - 31, v - 20, 21, 13)
    eye_x = (a - 28) / 16
    eye_y = v + eye_x * 1.3
    arch = np.clip(1 - eye_x**2, 0, 1)
    eye = bump(a - 28, eye_y, 21, 12)
    face -= 11 * eye
    face += 5 * bump(a - 27, v + 11 + 4 * arch, 23, 7)
    face += 8 * bump(a - 28, eye_y, 14, 6)
    face += 3.5 * bump(a - 28, eye_y + 5 * arch, 14, 2.3)
    face += 1.6 * bump(a - 28, eye_y - 5 * arch, 14, 2)
    lid = bump(a - 28, eye_y - 2.5 * arch + 1, 15, 1.6)
    face -= lid * 3.2
    # Bridge, tip, alae and nostril cuts.
    face += 11 * bump(u, v - 8, 8, 22) + 13 * bump(u, v - 21, 9, 8.5)
    face += 6 * bump(a - 9, v - 23, 5, 6)
    nostril = bump(a - 7, v - 25, 3, 2)
    face -= 4 * nostril + 2 * bump(u, v - 32, 2.8, 5)
    # Cupid's bow, lip seam and chin.
    line = v - 42 + 1.8 * bump(a - 5, v - 42, 4, 9) + .004 * a**2
    seam = bump(u, line, 18, 1.45)
    face += 10 * bump(u, line + 2, 14, 3.6) + 8 * bump(u, line - 3, 14, 4.2)
    face -= 5 * seam
    face += 10 * bump(u, v - 63, 22, 10)
    # Turn the chin sharply back under the jaw before meeting the choker.
    jaw = np.clip((v - 62 + a**2 / 115) / 28, 0, 1)
    jaw = jaw * jaw * (3 - 2 * jaw) * np.clip((78 - a) / 18, 0, 1)
    jaw *= np.clip((np.cos(angle) - .52) * 4, 0, 1)
    throat = 62 + ((v - 111) / 11)**2 - a**2 / 140
    throat += 5 * bump(a - 41 + (v - 80) * .25, v - 114, 8, 39)
    z += (face - z) * mask
    z += (throat - z) * jaw * np.clip((181 - v) / 44, 0, 1)
    tone += (.8 - tone) * mask * .76
    tone += (.57 - tone) * jaw * .8
    tone *= 1 - mask * (.24 * eye + .73 * lid + .82 * nostril + .78 * seam)
    # Shallow waves in the hair catch the highlight as the plate turns.
    curl = np.sin(angle * 23 + row * .06 + np.sin(angle * 5 - row * .1) * 2.7)
    ripple = (1 - mask) * np.clip(row / 16, 0, 1) * np.clip((160 - row) / 40, 0, 1)
    ripple *= 1 - jaw
    relief = ripple * (6 * curl + 1.6 * np.sin(angle * 42 - row * .12) + 9 * (ink - blur(ink, 10)))
    tone *= 1 - .3 * ripple * (1 - curl)
    tone *= 1 - .38 * bump(a - 28, v + 9 + 5 * arch, 17, 2.1) * mask
    x += np.sin(angle) * relief
    z += np.cos(angle) * relief
    return np.stack([x, -z, y], axis=-1), tone


def mesh(name, points, faces, tint, shade=None):
    geometry = bpy.data.meshes.new(name)
    geometry.from_pydata(points.tolist(), [], faces)
    geometry.update()
    geometry.polygons.foreach_set("use_smooth", np.ones(len(faces), dtype=bool))
    obj = bpy.data.objects.new(name, geometry)
    bpy.context.collection.objects.link(obj)
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    material.use_backface_culling = True
    shader = material.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = (*tint, 1)
    shader.inputs["Roughness"].default_value = .81
    if shade is not None:
        colors = geometry.color_attributes.new(name="Pigment", type="BYTE_COLOR", domain="POINT")
        tonal = np.clip(shade[:, None] * np.array(tint), 0, 1)
        colors.data.foreach_set("color", np.column_stack([tonal, np.ones(len(tonal))]).astype('f').ravel())
        vertex_color = material.node_tree.nodes.new("ShaderNodeVertexColor")
        vertex_color.layer_name = "Pigment"
        material.node_tree.links.new(vertex_color.outputs["Color"], shader.inputs["Base Color"])
    else:
        shader.inputs["Metallic"].default_value = .24
        shader.inputs["Roughness"].default_value = .46
    geometry.materials.append(material)


def bust(grid, tone):
    # Use all rows across the face but halve the number of samples at the back.
    cols = [i for i in range(COLS) if min(i, COLS - i) <= 29 or i % 2 == 0]
    n = len(cols)
    faces = []
    for j in range(ROWS - 1):
        for i in range(n):
            here, right = j * n + i, j * n + (i + 1) % n
            faces.append((here, here + n, right + n, right))
    faces.append(tuple(range(n)))
    faces.append(tuple(reversed(range((ROWS - 1) * n, ROWS * n))))
    mesh("Rose", grid[:, cols].reshape(-1, 3), faces, (1, .65, .64), tone[:, cols].ravel())


def lace(grid):
    """Weave a scalloped choker, rosettes and crown into a single draw call."""
    points, faces = [], []
    # Use the full-resolution grid for each stitch, including the wrap seam.
    def stitch(theta, row, width, lift):
        col = (theta * COLS / TAU) % COLS
        i, j = np.floor(col).astype(int) % COLS, row.astype(int)
        k = (i + 1) % COLS
        u, v = (col % 1)[:, None], (row % 1)[:, None]
        path = ((grid[j, i] * (1 - u) + grid[j, k] * u) * (1 - v)
                + (grid[j + 1, i] * (1 - u) + grid[j + 1, k] * u) * v)
        outer = np.stack([np.sin(theta), -np.cos(theta), np.zeros_like(theta)], axis=1)
        path += outer * lift

        def normalize(vec):
            return vec / np.linalg.norm(vec, axis=1, keepdims=True)

        tangent = normalize(np.roll(path, -1, 0) - np.roll(path, 1, 0))
        up = normalize(np.cross(outer, tangent))
        out = np.cross(tangent, up)
        base = len(points)
        sides = 5
        for i, p in enumerate(path):
            for n in range(sides):
                phase = n * TAU / sides
                points.append(p + width * (np.cos(phase) * up[i] + np.sin(phase) * out[i]))
                a, b = base + i * sides, base + ((i + 1) % len(path)) * sides
                m = (n + 1) % sides
                faces.append((a + n, a + m, b + m, b + n))

    def necklace(t):
        return 118 + 13 * np.cos(t) - 2 * np.cos(2 * t)

    def tiara(t):
        return 26 - 10 * np.cos(t)

    t = np.arange(240) * TAU / 240
    stitch(t, tiara(t), 1.1, 2.3)
    stitch(t, tiara(t) + 2.5 + 1.7 * np.cos(t * 21), .84, 2.8)
    stitch(t, necklace(t) - 5, 1.6, 2.3)
    stitch(t, necklace(t) + 8 - 4 * np.cos(t * 18), 1.12, 2.6)
    stitch(t, necklace(t) - 3 + 7 * np.sin(t * 9) ** 2, .9, 3.4)

    petal = np.arange(60) * TAU / 60
    for i in range(18):
        r = .65 + .35 * np.cos(6 * petal)
        t = i * TAU / 18 + r * np.sin(petal) * .106
        stitch(t, necklace(t) + r * np.cos(petal) * 6, 1.04, 4.25)

    crown = np.arange(24) * TAU / 24
    for i in range(-3, 4):
        t = i * TAU / 21 + np.sin(crown) * .081
        stitch(t, tiara(t) - 2.9 + 3.4 * np.cos(crown), .92, 3.2)
    mesh("Thread", np.asarray(points), faces, (1, .70, .44))


bpy.ops.wm.read_factory_settings(use_empty=True)
surface, pigment = sculpture()
bust(surface, pigment)
lace(surface)
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(OUTPUT), export_format='GLB', export_yup=True,
                          export_animations=False, export_texcoords=False)
