"""Generate a fictional sunset coast; no imported maps, photos or meshes.

Run from repository root: blender -b --threads 6 --python scripts/create-coastal-finale.py
"""

import hashlib
import json
import math
import random
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/third-portfolio/coastal-finale'
SOURCE = ROOT / 'docs/artwork/coastal-finale.blend'
OUT.mkdir(parents=True, exist_ok=True)
SOURCE.parent.mkdir(parents=True, exist_ok=True)
rng = random.Random(1805)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.context.preferences.filepaths.save_version = 0
scene = bpy.context.scene
scene.view_settings.view_transform = 'Standard'
scene.render.image_settings.file_format = 'JPEG'
scene.render.image_settings.quality = 88
scene.render.resolution_x = 1440
scene.render.resolution_y = 810
scene.render.resolution_percentage = 100
scene.render.engine = 'CYCLES'
scene.cycles.samples = 8
scene.cycles.use_denoising = False
scene.render.threads_mode = 'FIXED'
scene.render.threads = 6


def rgb(value):
    return tuple((((c + .055) / 1.055) ** 2.4) if c > .04045 else c / 12.92
                 for c in (int(value[i:i+2], 16) / 255 for i in (0, 2, 4)))


def emission_for_camera(material):
    """GLTF exporter recognizes this pattern as KHR_materials_unlit."""
    nodes = material.node_tree.nodes
    links = material.node_tree.links
    nodes.clear()
    emit = nodes.new('ShaderNodeEmission')
    clear = nodes.new('ShaderNodeBsdfTransparent')
    camera_ray = nodes.new('ShaderNodeLightPath')
    mix_shader = nodes.new('ShaderNodeMixShader')
    output = nodes.new('ShaderNodeOutputMaterial')
    links.new(camera_ray.outputs['Is Camera Ray'], mix_shader.inputs[0])
    links.new(clear.outputs[0], mix_shader.inputs[1])
    links.new(emit.outputs[0], mix_shader.inputs[2])
    links.new(mix_shader.outputs[0], output.inputs[0])
    return emit


def shade(name, value):
    material = bpy.data.materials.new(name)
    color = (*rgb(value), 1)
    material.diffuse_color = color
    material.use_nodes = True
    emission_for_camera(material).inputs['Color'].default_value = color
    return material


def mesh(name, verts, faces, materials, indices=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    for material in materials:
        data.materials.append(material)
    if indices:
        for poly, index in zip(data.polygons, indices):
            poly.material_index = index
    return obj


def mix(a, b, t):
    return ''.join(f'{round(int(a[i:i+2], 16)*(1-t) + int(b[i:i+2], 16)*t):02x}' for i in (0, 2, 4))


def height_gradient(name, xmin, xmax, y, bottom, top, stops):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    em = emission_for_camera(mat)
    tint = mat.node_tree.nodes.new('ShaderNodeVertexColor')
    tint.layer_name = 'Paint'
    mat.node_tree.links.new(tint.outputs['Color'], em.inputs['Color'])
    verts = [(x, y, bottom+(top-bottom)*p) for p, _ in stops for x in (xmin, xmax)]
    obj = mesh(name, verts, [(i,i+1,i+3,i+2) for i in range(0, len(verts)-2, 2)], [mat])
    colors = obj.data.color_attributes.new(name='Paint', type='FLOAT_COLOR', domain='CORNER')
    for loop in obj.data.loops:
        colors.data[loop.index].color = (*rgb(stops[loop.vertex_index//2][1]), 1)
    return obj


height_gradient('Dusk backdrop', -220, 220, 140, -15, 103, [
    (0, 'e4a188'), (.11, 'f1ae84'), (.22, 'cf806e'), (.38, '936479'),
    (.58, '625573'), (.78, '393e66'), (1, '222641')
])

sun_verts = [(19, 115, 13)] + [(19+4.25*math.cos(i*math.tau/96),115,13+4.25*math.sin(i*math.tau/96)) for i in range(96)]
mesh('Sun disk', sun_verts, [(0,i+1,(i+1)%96+1) for i in range(96)], [shade('Warm sun','ffe3b7')])

sea_palette = [shade('Tidal gradient %02d'%i, mix('28394a', 'c88979', (i/27)**1.5)) for i in range(28)]
sea_vertices = []
sea_faces = []
for i in range(29):
    y = -23 + ((i/28)**1.55)*156
    sea_vertices.extend([(-175,y,0), (175,y,0)])
    if i:
        z = (i-1)*2
        sea_faces.append((z,z+1,z+3,z+2))
mesh('Pacific surface', sea_vertices, sea_faces, sea_palette, list(range(28)))

# Distributed sea strokes stay in true geometry and become finer toward the horizon.
wave_mats = [shade('Ripple '+str(i), c) for i,c in enumerate((
    '3b4c5c','526171','726870','a9807b','c98d78','df9c77','f8bc88','ffd79f'
))]
for band in range(5):
    verts, faces, materials = [], [], []
    for n in range((120, 116, 110, 88, 70)[band]):
        y = rng.uniform(-18 + band*28, 10 + band*28)
        reflection = rng.random() < .43
        x = (3+y*.13+rng.gauss(0,2.3+y*.022)) if reflection else rng.uniform(-100, 100)
        w = rng.uniform(.16,3.2) * (.55 if reflection else 1.2)
        h = rng.uniform(.018,.18)*(1+y/95)
        a = len(verts)
        verts.extend([(x-w,y,.016),(x+w,y,.016),(x+w*.48,y+h,.016),(x-w*.75,y+h,.016)])
        faces.append((a,a+1,a+2,a+3))
        materials.append(min(7, band + rng.randint(1,3)) if reflection else min(5, band))
    mesh('Tidal texture belt '+str(band+1), verts, faces, wave_mats, materials)

for j,(x,y,stretch,peak) in enumerate([(-57,118,68,11),(-48,93,48,13), (58,105,39,7), (-38,71,42,10), (65,82,34,9)]):
    col = shade('Haze layer '+str(j), ['ad797a','926d76','ab7779','735b69','946e74'][j])
    v = [(x-stretch,y,-.07), (x+stretch,y,-.07)]
    for i in range(33):
        t = 1-i/32
        a = max(0, 4*t*(1-t))
        h = peak*a**1.8*(.72+.19*math.sin(t*12+j)+.13*math.sin(t*22+j*.8))
        v.append((x+(2*t-1)*stretch,y+rng.uniform(-1,1),h))
    # Fan triangulation with matching low edge; assign material uniformly.
    mesh('Far coast layer '+str(j+1), v, [(0,i,i+1) for i in range(1,len(v)-1)], [col])

rock_l, rock_r = ('263340','293746','33404b','3f4955'), ('202b3a','2b3747','343d4c','424857')


def landbank(name, side, color_list, width, depth, anchor_y):
    cols = [shade(f'{name} stone {i}', c) for i,c in enumerate(color_list)]
    n,m = 26, 13
    verts, faces, mids = [], [], []
    for i in range(n+1):
        t = i/n
        for j in range(m+1):
            q = j/m
            y = anchor_y+t*depth + rng.uniform(-.55,.55)
            shore = 7 + side*1.4 + 20*t - 14*t*t + (math.sin(t*7 + side)+1.3)*2
            x = side*(shore + width*q) + rng.uniform(-.25,.25)
            h = -.2 + (q**.57)*(3.6+.95*math.sin(t*10+side))*((1-t)**.3)+.23*math.sin(q*18+t*13)
            verts.append((x,y,h))
    stride = m+1
    for i in range(n):
        for j in range(m):
            a = stride*i+j
            faces.extend([(a,a+stride,a+stride+1),(a,a+stride+1,a+1)])
            val = min(3, int((j/m)*4))
            mids.extend([(val+rng.choice([0,0,1]))%4,val])
    mesh(name, verts, faces, cols, mids)


landbank('Left basalt headland', -1, rock_l, 52, 68, -24)
landbank('Right basalt headland', 1, rock_r, 38, 48, -24)

# Left promontory: low polygon volume and a navigational marker, not a surveyed site.
prom_verts = [(-28,25,.1),(-11,32,.1),(-10,41,.08),(-27,51,.3),(-37,36,.1),
              (-25,29,2.7),(-14,33,2.1),(-14,39,2.3),(-27,46,2.9),(-35,33,2.4)]
mesh('Lookout bluff', prom_verts, [(i,(i+1)%5,(i+1)%5+5,i+5) for i in range(5)] + [(5,6,7,8,9)],
     [shade('Bluff side','34424e'), shade('Bluff crown','445159')], [0,0,0,0,0,1])


def taper(name,x,y,z,rad_a,rad_b,height,color,sides=12):
    verts = [(x+r*math.cos(i*math.tau/sides), y+r*math.sin(i*math.tau/sides), z0)
              for r,z0 in [(rad_a,z),(rad_b,z+height)] for i in range(sides)]
    faces = [(i,(i+1)%sides,(i+1)%sides+sides,i+sides) for i in range(sides)]
    faces.extend([tuple(range(sides-1,-1,-1)),tuple(range(sides,sides*2))])
    mesh(name, verts, faces, [shade(name+' tint',color)])


taper('Lighthouse pedestal', -17, 36, 2.3, 1.38, 1.22, .85, '4b4c57')
taper('Lighthouse shaft', -17, 36, 3.15, .93, .65, 4.3, 'c2a28e')
taper('Lighthouse balcony', -17, 36, 7.45, .95, .95, .25, '4c4650')
taper('Lighthouse warm lantern', -17, 36, 7.7, .57, .57, .75, 'efb27d')
taper('Lighthouse roof', -17, 36, 8.45, .86, .02, .9, '484453')

# Late afternoon cloud ribbons are lightly painted, asymmetric geometry.
for j,(x,y,z,w) in enumerate([(-39,123,25,28),(46,126,27,30),(-27,126,43,23), (58,128,50,22),(-54,127,59,23)]):
    v = []
    for i in range(17):
        t = i/16
        e = (math.sin(t*math.pi))**.7
        a = z+.85*math.sin(t*5+j)
        v.extend([(x+(t-.5)*w*2,y,a-e*.40),(x+(t-.5)*w*2,y,a+e*(.40+(.6+.3*math.sin(t*19+j))))])
    mesh('Cloud ribbon '+str(j+1), v, [(i,i+1,i+3,i+2) for i in range(0,len(v)-2,2)],
         [shade('Cloud at dusk '+str(j), ['b88483','c18a83','9f7583','936f82','86667c'][j])])

# Place camera on a high coastal lookout; glTF Y-up mapping is declared below.
camera_position = (0,-25,7.5)
camera_target = (0,38,7.2)
bpy.ops.object.camera_add(location=camera_position)
camera = bpy.context.object
camera.name = 'Finale still camera'
camera.rotation_euler = (Vector(camera_target)-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.sensor_fit = 'VERTICAL'
camera.data.sensor_height = 24
camera.data.lens = 32
camera.data.clip_end = 400
scene.camera = camera
scene.world.color = (.015,.016,.025)

mesh_count = len([o for o in scene.objects if o.type=='MESH'])
bpy.ops.object.select_all(action='DESELECT')
for o in scene.objects:
    if o.type=='MESH':
        o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(OUT/'coastal-finale.glb'), export_format='GLB',
                          use_selection=True, export_cameras=False, export_lights=False,
                          export_yup=True, export_apply=True, export_all_vertex_colors=True)
# Keep an editable view centered on the still camera. Poster and online scene share the exported geometry.
scene.render.filepath = str(OUT/'poster.jpg')
bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE), compress=True)
bpy.ops.render.render(write_still=True)


def gltf(xyz):
    return [xyz[0], xyz[2], -xyz[1]]


paths = [OUT/'coastal-finale.glb',OUT/'poster.jpg',SOURCE]
manifest = dict(blender=bpy.app.version_string, generator=str(Path(__file__).resolve().relative_to(ROOT)),
                origin='Original fictional headland; no external visual assets',
                meshes=mesh_count, camera={'position':gltf(camera_position), 'target':gltf(camera_target), 'fov':math.degrees(2*math.atan(12/32))},
                runtimeFireworks='browser-only, not baked into poster',
                sha256={str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in paths})
(OUT/'manifest.json').write_text(json.dumps(manifest, indent=4)+'\n', encoding='utf-8')
