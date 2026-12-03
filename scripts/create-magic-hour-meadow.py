"""Rebuild the original Into the World landscape with Blender 4.3+.

Run from the repository root:
  blender -b --python scripts/create-magic-hour-meadow.py

The glTF mesh export is the live site's real geometry. The poster is a render
of the same terrain and camera with a procedural twilight sky. No stock art,
external texture, image generation, or film frame is used.
"""
import bpy
import math
import random
import json
import hashlib
import subprocess
import struct
from pathlib import Path
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public/third-portfolio/world"
SOURCE = ROOT / "docs/artwork/into-the-world"
ASSETS.mkdir(parents=True, exist_ok=True)
SOURCE.mkdir(parents=True, exist_ok=True)
random.seed(20261204)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 48
scene.cycles.use_denoising = False  # This Blender build has no OpenImageDenoise.
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.film_transparent = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = 0.45
scene.world.color = (0.13, 0.17, 0.24)
export_objects = []


def srgb(hexcolor):
    c = [int(hexcolor[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(v / 12.92 if v < .04045 else ((v+.055)/1.055)**2.4 for v in c)


def material(name, color, emission=0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*srgb(color), 1)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = m.diffuse_color
    p.inputs["Roughness"].default_value = .94
    if emission:
        p.inputs["Emission Color"].default_value = m.diffuse_color
        p.inputs["Emission Strength"].default_value = emission
    return m


def mesh(name, verts, faces, mats, face_mats=None, uv_values=None, export=True):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    for mat in mats:
        data.materials.append(mat)
    if face_mats:
        for f, mi in zip(data.polygons, face_mats):
            f.material_index = mi
    if uv_values:
        layer = data.uv_layers.new(name="WindUV")
        for poly in data.polygons:
            for loop_id in poly.loop_indices:
                vi = data.loops[loop_id].vertex_index
                layer.data[loop_id].uv = uv_values[vi]
    if export:
        export_objects.append(obj)
    return obj


def painted_material(name, glow=0):
    m=material(name,"ffffff",glow)
    p=m.node_tree.nodes.get("Principled BSDF")
    color=m.node_tree.nodes.new("ShaderNodeVertexColor");color.layer_name="Col"
    m.node_tree.links.new(color.outputs["Color"],p.inputs["Base Color"])
    if glow:m.node_tree.links.new(color.outputs["Color"],p.inputs["Emission Color"])
    return m


def paint(obj, colors):
    attr=obj.data.color_attributes.new(name="Col",type="FLOAT_COLOR",domain="POINT")
    for element,color in zip(attr.data,colors):element.color=(*color,1)
    obj.data.color_attributes.active_color=attr


def blend(a,b,t):
    return tuple(x+(y-x)*t for x,y in zip(a,b))


def field(x,y):
    return max(0,min(1,.5+.20*math.sin(x*.19+y*.16)+.15*math.sin(x*.43-y*.29)+.09*math.cos(x*.83+y*.72)))


def ground(x, y):
    # An open central valley separates foreground sweeps and the far tree hill.
    return (-.95 + .38*math.sin(x*.135+y*.07) + .22*math.sin(y*.22-x*.08)
            + 1.5*math.exp(-((x-15)/12)**2-((y-23)/21)**2)
            + 1.1*math.exp(-((x+17)/12)**2-((y-12)/25)**2)
            + .18*math.cos(x*.42)*math.sin(y*.16))


def path_center(y):
    return 2.0*math.sin(y*.105+.5) - .8 + y*.045


land_mat=painted_material("Meadow softly painted greens",.045)
verts=[]; faces=[]; colors=[]
nx, ny = 100, 120
for iy in range(ny+1):
    y=-14+99*iy/ny
    for ix in range(nx+1):
        x=-55+110*ix/nx
        verts.append((x,y,ground(x,y)))
        colors.append(blend(srgb("28574e"),srgb("6d8b59"),field(x,y)))
for iy in range(ny):
    for ix in range(nx):
        a=iy*(nx+1)+ix
        faces.append((a,a+1,a+nx+2,a+nx+1))
terrain=mesh("Meadow rolling terrain",verts,faces,[land_mat]);paint(terrain,colors)
for poly in terrain.data.polygons: poly.use_smooth=True

path_mat=painted_material("Path weathered earthen trail",.035)
verts=[];faces=[];colors=[]
for i in range(301):
    y=-14+i*.24
    width=.28+max(0,15-y)*.010
    x=path_center(y)
    left=width*(1+.13*math.sin(y*7)+.08*math.sin(y*13))
    right=width*(1+.12*math.sin(y*5.8+3)+.07*math.sin(y*11.3))
    for col in range(5):
        t=col/4;dx=-left+(left+right)*t
        verts.append((x+dx,y,ground(x+dx,y)+.032))
        c=blend(srgb("7b8064"),srgb("c1ad91"),max(0,1-abs(t-.5)*2.1))
        colors.append(tuple(v*(.88+.12*math.sin(y*7+col*2)**2) for v in c))
    if i:
        for col in range(4):
            j=i*5+col;faces.append((j-5,j-4,j+1,j))
trail=mesh("Path winding toward the horizon",verts,faces,[path_mat]);paint(trail,colors)
for poly in trail.data.polygons:poly.use_smooth=True

# Volumetric ridge grids, with muted atmospheric color in the glTF itself.
for ridge,(distance,height,color) in enumerate([(78,6.8,"667895"),(59,4.7,"4e6982"),(45,3.6,"345b6c")]):
    rm=painted_material("Mountain haze "+str(ridge),.22)
    verts=[];faces=[];colors=[];nxr,nyr=130,16
    for iy in range(nyr+1):
        v=iy/nyr;y=distance-9+v*18
        for ix in range(nxr+1):
            x=-110+ix*220/nxr
            ridge_height=height+1.1*math.sin(x*.065+ridge)+.8*math.sin(x*.13+ridge*3)+.25*math.cos(x*.36)
            h=-3+(ridge_height+3)*math.exp(-((v-.5)*2.6)**2)
            verts.append((x,y,h));shade=.8+.20*field(x,y);colors.append(tuple(c*shade for c in srgb(color)))
    for iy in range(nyr):
        for ix in range(nxr):
            j=iy*(nxr+1)+ix;faces.append((j,j+1,j+nxr+2,j+nxr+1))
    mountain=mesh("Mountain ridge "+str(ridge),verts,faces,[rm]);paint(mountain,colors)
    for poly in mountain.data.polygons:poly.use_smooth=True

# Fine curving blades share a merged mesh and root-to-tip painted colors.
grass_mat=painted_material("Grass emerald roots and golden tips",.09)
grass_mat.use_backface_culling=False
verts=[];faces=[];uv=[];colors=[]
for i in range(24000):
    y=random.uniform(-13,43)
    span=8+(y+13)*.56
    x=random.uniform(-span,span)
    if abs(x-path_center(y)) < .34+max(0,15-y)*.011:continue
    z=ground(x,y)+.025
    h=random.uniform(.30,.85)*(1 if y<12 else .70)
    w=h*random.uniform(.022,.043)
    angle=random.random()*math.tau
    side=Vector((math.cos(angle)*w,math.sin(angle)*w,0))
    lean=Vector((random.uniform(-.30,.30),random.uniform(-.16,.16),0))
    b=Vector((x,y,z));mid=b+Vector((0,0,h*.63))+lean*.31;tip=b+Vector((0,0,h*.90))+lean
    j=len(verts);verts.extend([b-side,b+side,mid+side*.52,mid-side*.52,tip])
    uv.extend([(0,0),(1,0),(1,.63),(0,.63),(.5,1)])
    faces.extend([(j,j+1,j+2,j+3),(j+3,j+2,j+4)])
    tint=field(x,y)*.70+random.random()*.30
    root=blend(srgb("143f3e"),srgb("305d45"),tint)
    middle=blend(srgb("386e58"),srgb("789955"),tint)
    tipcolor=blend(srgb("6e9b75"),srgb("c1c98a"),tint)
    colors.extend([root,root,middle,middle,tipcolor])
grass=mesh("Grass meadow blades",verts,faces,[grass_mat],uv_values=uv);paint(grass,colors)
for poly in grass.data.polygons:poly.use_smooth=True

# Small five-petal wildflowers add near-field scale without texture cards.
flower_mats=[material("Flower blue", "98a9de", .18),material("Flower ivory", "e4ddb8", .2),material("Flower lilac", "bba1cb",.2),material("Flower heart", "d7b46d",.18)]
verts=[];faces=[];mis=[]
for i in range(1100):
    x=random.uniform(-24,24);y=random.uniform(-12,24)
    if abs(x-path_center(y))<.50:continue
    z=ground(x,y)+random.uniform(.35,.70)
    r=random.uniform(.035,.08)
    for petal in range(5):
        a=petal*math.tau/5
        j=len(verts)
        verts.extend([(x,y,z),(x+math.cos(a-.4)*r,y+math.sin(a-.4)*r,z+.018),(x+math.cos(a)*r*1.5,y+math.sin(a)*r*1.5,z+.025),(x+math.cos(a+.4)*r,y+math.sin(a+.4)*r,z+.018)])
        faces.append((j,j+1,j+2,j+3));mis.append(i%3)
mesh("Grass wildflower petals",verts,faces,flower_mats,mis)

# The solitary tree has tapering branches and many overlapping canopy lobes.
trunk_mat=material("Tree blue brown bark","344348")
leaf_mats=[material("Tree canopy "+str(i),c) for i,c in enumerate(["25493e","315645","42694e","5a7c55","7a9469","4f7460"])]
tree_x,tree_y=11.7,24
tree_z=ground(tree_x,tree_y)
branch_objects=[]
def branch(name, points, radius):
    data=bpy.data.curves.new(name,"CURVE");data.dimensions="3D";data.bevel_depth=radius;data.bevel_resolution=2;data.resolution_u=3
    sp=data.splines.new("POLY");sp.points.add(len(points)-1)
    for j,p in enumerate(points):sp.points[j].co=(*p,1);sp.points[j].radius=1-j/(len(points)+.2)
    ob=bpy.data.objects.new(name,data);scene.collection.objects.link(ob);ob.data.materials.append(trunk_mat)
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.convert(target="MESH");ob.select_set(False)
    export_objects.append(ob);branch_objects.append(ob)
    return ob
branch("Tree trunk",[(tree_x,tree_y,tree_z),(tree_x-.25,tree_y,tree_z+1.5),(tree_x+.1,tree_y+.12,tree_z+3.4),(tree_x-.2,tree_y,tree_z+4.8)],.34)
for i in range(10):
    a=i*2.39
    start=Vector((tree_x,tree_y,tree_z+2.1+(i%3)*.45))
    end=start+Vector((math.cos(a)*random.uniform(1.5,3),math.sin(a)*random.uniform(1.2,2.4),random.uniform(1.1,2.4)))
    branch("Tree branch %02d"%i,[start,start.lerp(end,.52)+Vector((0,0,.3)),end],.15)

# A leaf cloud uses individual small six-sided leaves, avoiding spherical blobs.
leaf_mat=painted_material("Tree individual painted leaves",.055)
leaf_mat.use_backface_culling=False
verts=[];faces=[];colors=[]
clusters=[]
for i in range(17):
    a=i*2.399;r=math.sqrt((i+.4)/17)*2.8
    clusters.append(Vector((tree_x+math.cos(a)*r,tree_y+math.sin(a)*r*.65,tree_z+4.6+1.0*(1-r/3.4)+.20*math.sin(i*3))))
for i in range(10500):
    center=clusters[i%len(clusters)]
    pos=center+Vector((random.gauss(0,.46),random.gauss(0,.40),random.gauss(0,.35)))
    az=random.random()*math.tau;tilt=random.uniform(-.8,.8)
    side=Vector((math.cos(az),math.sin(az),tilt)).normalized()
    forward=Vector((-math.sin(az)*.7,math.cos(az)*.7,random.uniform(-.4,.6))).normalized()
    size=random.uniform(.065,.145);j=len(verts)
    verts.extend([pos-forward*size,pos-side*size*.52,pos+forward*size,pos+side*size*.52])
    faces.append((j,j+1,j+2,j+3))
    tone=max(0,min(1,.47+(tree_x-pos.x)*.075+(pos.z-tree_z-4.8)*.15+random.uniform(-.20,.20)))
    c=blend(srgb("245244"),srgb("99af6d"),tone)
    colors.extend([tuple(v*.78 for v in c),c,tuple(v*1.07 for v in c),c])
canopy=mesh("Tree fine leaf canopy",verts,faces,[leaf_mat]);paint(canopy,colors)

# Save live asset before adding poster-only sky, atmospheric cards and lights.
bpy.ops.object.select_all(action="DESELECT")
for ob in export_objects:ob.select_set(True)
glb=ASSETS/"magic-hour-meadow.glb"
bpy.ops.export_scene.gltf(filepath=str(glb),export_format="GLB",use_selection=True,export_yup=True,export_apply=True,export_materials="EXPORT",export_cameras=False,export_lights=False,export_texcoords=True,export_normals=True)

# Quantize only normals, colors and UV weights. Positions stay exact float32.
# KHR_mesh_quantization needs no decoder; GLTFLoader handles normalized accessors.
raw=glb.read_bytes();json_length=struct.unpack_from("<I",raw,12)[0]
doc=json.loads(raw[20:20+json_length]);binary_start=20+json_length+8;binary=raw[binary_start:]
semantic={}
for me in doc["meshes"]:
    for primitive in me["primitives"]:
        for key,index in primitive["attributes"].items():semantic[index]=key
new_binary=bytearray();new_views=[]
for index,acc in enumerate(doc["accessors"]):
    view=doc["bufferViews"][acc["bufferView"]]
    components={"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4}[acc["type"]]
    component_bytes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}[acc["componentType"]]
    offset=view.get("byteOffset",0)+acc.get("byteOffset",0)
    payload=binary[offset:offset+acc["count"]*components*component_bytes]
    kind=semantic.get(index)
    if acc["componentType"]==5126 and kind in ("NORMAL","COLOR_0","TEXCOORD_0"):
        values=struct.unpack("<"+"f"*(acc["count"]*components),payload)
        if kind=="NORMAL":
            payload=struct.pack("<"+"h"*len(values),*[round(max(-1,min(1,v))*32767) for v in values]);acc["componentType"]=5122
        elif kind=="COLOR_0":
            # Four-byte aligned RGBA keeps each normalized color tightly packed.
            values=[c for i in range(acc["count"]) for c in (*values[i*components:i*components+3],1)]
            payload=bytes(round(max(0,min(1,v))*255) for v in values);acc["componentType"]=5121;acc["type"]="VEC4"
        else:
            payload=struct.pack("<"+"H"*len(values),*[round(max(0,min(1,v))*65535) for v in values]);acc["componentType"]=5123
        acc["normalized"]=True;acc.pop("min",None);acc.pop("max",None)
    while len(new_binary)%4:new_binary.append(0)
    new_view={"buffer":0,"byteOffset":len(new_binary),"byteLength":len(payload)}
    if "target" in view:new_view["target"]=view["target"]
    if kind=="NORMAL":
        # Normalized signed shorts use 8-byte vertex strides for WebGL alignment.
        padded=bytearray()
        for j in range(0,len(payload),6):padded.extend(payload[j:j+6]+b"\0\0")
        payload=bytes(padded);new_view["byteLength"]=len(payload);new_view["byteStride"]=8
    new_binary.extend(payload);acc["bufferView"]=len(new_views);acc.pop("byteOffset",None);new_views.append(new_view)
while len(new_binary)%4:new_binary.append(0)
doc["bufferViews"]=new_views;doc["buffers"]=[{"byteLength":len(new_binary)}]
doc["extensionsUsed"]=["KHR_mesh_quantization"];doc["extensionsRequired"]=["KHR_mesh_quantization"]
encoded=json.dumps(doc,separators=(",",":")).encode()
encoded+=b" "*((-len(encoded))%4)
glb.write_bytes(struct.pack("<III",0x46546C67,2,12+8+len(encoded)+8+len(new_binary))+struct.pack("<II",len(encoded),0x4E4F534A)+encoded+struct.pack("<II",len(new_binary),0x004E4942)+new_binary)


# Procedural background: a warm horizon, indigo zenith, and a diagonal nebula.
world=scene.world;world.use_nodes=True;n=world.node_tree.nodes;l=world.node_tree.links;n.clear()
out=n.new("ShaderNodeOutputWorld");bg=n.new("ShaderNodeBackground");bg.inputs["Strength"].default_value=.65;l.new(bg.outputs[0],out.inputs[0])
tex=n.new("ShaderNodeTexCoord");sep=n.new("ShaderNodeSeparateXYZ");direction=n.new("ShaderNodeVectorMath");direction.operation="SCALE";direction.inputs[3].default_value=-1;l.new(tex.outputs["Normal"],direction.inputs[0]);l.new(direction.outputs[0],sep.inputs[0])
ramp=n.new("ShaderNodeValToRGB");l.new(sep.outputs["Z"],ramp.inputs[0])
cr=ramp.color_ramp;cr.elements.remove(cr.elements[1])
for i,(pos,col) in enumerate([(0,"f0ad99"),(.07,"bfa4b4"),(.23,"696f9c"),(.55,"263d70"),(1,"102448")]):
    e=cr.elements[0] if i==0 else cr.elements.new(pos);e.position=pos;e.color=(*srgb(col),1)
# Direction-space band: softly mottled galactic light, not a billboard image.
dot=n.new("ShaderNodeVectorMath");dot.operation="DOT_PRODUCT";dot.inputs[1].default_value=(-.6,0,1);l.new(direction.outputs[0],dot.inputs[0])
offset=n.new("ShaderNodeMath");offset.operation="SUBTRACT";offset.inputs[1].default_value=.48;l.new(dot.outputs["Value"],offset.inputs[0])
ab=n.new("ShaderNodeMath");ab.operation="ABSOLUTE";l.new(offset.outputs[0],ab.inputs[0])
band=n.new("ShaderNodeMapRange");band.clamp=True;band.inputs["From Min"].default_value=.015;band.inputs["From Max"].default_value=.16;band.inputs["To Min"].default_value=1;band.inputs["To Max"].default_value=0;l.new(ab.outputs[0],band.inputs["Value"])
galnoise=n.new("ShaderNodeTexNoise");galnoise.inputs["Scale"].default_value=17;galnoise.inputs["Detail"].default_value=5;galnoise.inputs["Roughness"].default_value=.75;l.new(direction.outputs[0],galnoise.inputs["Vector"])
mult=n.new("ShaderNodeMath");mult.operation="MULTIPLY";l.new(band.outputs[0],mult.inputs[0]);l.new(galnoise.outputs["Fac"],mult.inputs[1])
glow=n.new("ShaderNodeMixRGB");glow.blend_type="ADD";glow.inputs[2].default_value=(*srgb("647aaf"),1);l.new(mult.outputs[0],glow.inputs[0]);l.new(ramp.outputs["Color"],glow.inputs[1]);l.new(glow.outputs[0],bg.inputs["Color"])

# Emissive distant star field and milky-way particles are genuine 3D geometry
# in the editable Blender source, excluded from the lightweight browser GLB.
star_mats=[material("Sky star warm","f8e2bd",4),material("Sky star blue","b6ccff",5),material("Sky nebula dust","8e94c8",.7)]
verts=[];faces=[];mis=[]
for i in range(1000):
    x=random.uniform(-160,160);y=180;z=random.uniform(12,160)
    if i>1000:
        x=random.uniform(-115,115);z=95+x*.47+random.gauss(0,9)
    r=random.uniform(.018,.055) if i<650 else random.uniform(.08,.38)
    j=len(verts);verts.extend([(x-r,y,z),(x+r,y,z),(x,y,z+r*1.8)])
    faces.append((j,j+1,j+2));mis.append(i%2 if i<650 else 2)
mesh("Sky stars and galactic dust",verts,faces,star_mats,mis,export=False)

sunmat=material("Sky last warm light","ffd1a1",3)
bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=2,location=(-45,155,12))
sun=bpy.context.object;sun.name="Sky sunset sun";sun.data.materials.append(sunmat)

# Wispy cloud ribbons with softly varying opacity instead of opaque spheres.
cloud=bpy.data.materials.new("Sky softly lit cloud wisps");cloud.use_nodes=True
n=cloud.node_tree.nodes;l=cloud.node_tree.links;n.clear()
out=n.new("ShaderNodeOutputMaterial");mix=n.new("ShaderNodeMixShader");transparent=n.new("ShaderNodeBsdfTransparent");em=n.new("ShaderNodeEmission");em.inputs[0].default_value=(*srgb("d8bbca"),1);em.inputs[1].default_value=.7
tc=n.new("ShaderNodeTexCoord");noise=n.new("ShaderNodeTexNoise");noise.inputs["Scale"].default_value=6;noise.inputs["Detail"].default_value=3;l.new(tc.outputs["Generated"],noise.inputs["Vector"])
rr=n.new("ShaderNodeValToRGB");rr.color_ramp.elements[0].position=.48;rr.color_ramp.elements[1].position=.72;rr.color_ramp.elements[1].color=(.38,.38,.38,1);l.new(noise.outputs["Fac"],rr.inputs[0]);l.new(rr.outputs[0],mix.inputs[0]);l.new(transparent.outputs[0],mix.inputs[1]);l.new(em.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],out.inputs[0])
for i in range(0):
    x=random.uniform(-90,90);y=125;z=random.uniform(12,30)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=12,radius=1,location=(x,y,z))
    ob=bpy.context.object;ob.name="Sky cloud ribbon %02d"%i;ob.scale=(random.uniform(20,42),2,random.uniform(1.1,2.3));ob.data.materials.append(cloud)

def light(name,kind,location,color,power,size=1):
    data=bpy.data.lights.new(name,kind);data.color=srgb(color);data.energy=power
    ob=bpy.data.objects.new(name,data);scene.collection.objects.link(ob);ob.location=location
    if kind=="AREA": data.shape="DISK";data.size=size;ob.rotation_euler=(Vector((0,15,0))-ob.location).to_track_quat("-Z","Y").to_euler()
    return ob
sunlight=light("Last light over the meadow","SUN",(-30,60,15),"ffd3ad",1.15)
sunlight.rotation_euler=(math.radians(74),math.radians(-22),math.radians(-30));sunlight.data.angle=.15
light("Open sky fill","AREA",(0,15,30),"b1cbe9",4200,45)
light("Warm horizon fill","AREA",(-20,35,12),"f3b8ae",1900,30)

bpy.ops.object.camera_add(location=(0,-9,2.5))
camera=bpy.context.object;camera.name="Into the World camera"
camera.rotation_euler=(Vector((0,15,5))-camera.location).to_track_quat("-Z","Y").to_euler()
camera.data.lens=27
camera.data.sensor_width=36
camera.data.clip_end=400
scene.camera=camera

scene.use_nodes=True;n=scene.node_tree.nodes;n.clear();l=scene.node_tree.links
rl=n.new("CompositorNodeRLayers");glare=n.new("CompositorNodeGlare");glare.glare_type="FOG_GLOW";glare.quality="MEDIUM";glare.threshold=1.5;glare.size=7
comp=n.new("CompositorNodeComposite");l.new(rl.outputs["Image"],glare.inputs["Image"]);l.new(glare.outputs["Image"],comp.inputs["Image"])

scene["artwork_title"]="Into the World"
scene["artwork_authoring"]="Original deterministic Blender mesh landscape; seed 20261204"
scene["browser_camera_y_up"]=[0,2.5,9]
scene["browser_target_y_up"]=[0,5,-15]
scene["web_note"]="The browser adds its own live procedural sky and UV-weighted grass wind."
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE/"magic-hour-meadow.blend"),compress=True)
manifest={"title":"Into the World","generator":"scripts/create-magic-hour-meadow.py","generatorSha256":hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),"quantization":{"positions":"float32 unchanged","normals":"signed normalized int16","colors":"normalized RGBA8","windUV":"normalized unsigned int16","extension":"KHR_mesh_quantization","externalDecoder":False},"seed":20261204,"blender":bpy.app.version_string,"coordinateSystem":"glTF Y-up, forward -Z","camera":{"position":[0,2.5,9],"target":[0,5,-15],"verticalFovDegrees":41.1},"glb":{"file":"magic-hour-meadow.glb","bytes":glb.stat().st_size,"sha256":hashlib.sha256(glb.read_bytes()).hexdigest()},"meshes":[{"name":ob.name,"vertices":len(ob.data.vertices),"polygons":len(ob.data.polygons)} for ob in export_objects],"wind":"Blender UV.y root0/tip1; glTF export flips V to root1/tip0. Runtime weight=(1-uv.y)^2.","sky":"Procedural sky and stars excluded from GLB; included in Blender poster scene","provenance":"Original procedurally authored geometry, no third-party assets or film imagery"}
(SOURCE/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
scene.render.filepath=str(ASSETS/"magic-hour-poster.png")
bpy.ops.render.render(write_still=True)
subprocess.run(["python3", "-c", "from PIL import Image; import sys; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=90,method=6)", str(ASSETS/"magic-hour-poster.png"), str(ASSETS/"magic-hour-poster.webp")], check=True)
(ASSETS/"magic-hour-poster.png").unlink()
poster=ASSETS/"magic-hour-poster.webp"
manifest["poster"]={"file":poster.name,"width":1920,"height":1080,"bytes":poster.stat().st_size,"sha256":hashlib.sha256(poster.read_bytes()).hexdigest(),"renderer":"Blender Cycles, 48 samples, AgX"}
manifest["source"]={"file":"magic-hour-meadow.blend","bytes":(SOURCE/"magic-hour-meadow.blend").stat().st_size}
(SOURCE/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
print("LANDSCAPE_COMPLETE",json.dumps({"glbBytes":glb.stat().st_size,"meshes":len(export_objects),"poster":scene.render.filepath}))
