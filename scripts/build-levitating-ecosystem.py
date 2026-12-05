"""Build an original authoring scene for the IRIS ecosystem study.

From the repository root:
    blender -b -t 4 --python scripts/build-levitating-ecosystem.py
The source deliberately never reads the supplied private visual material.
All mesh objects are authored in Blender, then exported as Y-up glTF.
"""
from pathlib import Path
import json
import math
import random
import sys
import bpy
sys.path.insert(0, str(Path(__file__).resolve().parent))
from ecosystem_surface_material import make_terrain_material, assign_spherical_uv
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public/third-portfolio/levitating-ecosystem"
ART = ROOT / "docs/artwork/levitating-ecosystem"
TAU = math.tau
ROCK = ["#3a4132", "#747765", "#9c9b83", "#c0bca6", "#555749"]
MOSS = ["#24330b", "#39470f", "#4b5e15", "#61741d", "#7c8e2b", "#a1ad49"]

def xyz(v):
    x, y, z = v
    return (x, -z, y)

def linear(c):
    return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4

def material(name, color, roughness=.92, metal=0):
    m = bpy.data.materials.new(name)
    rgb = [linear(int(color[i:i+2], 16)/255) for i in (1,3,5)]
    m.diffuse_color = (*rgb, 1)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metal
    return m

def distortion(x,y,z):
    return (.075*math.sin(4.8*x+2.3*y)*math.cos(4.2*z-y)
            +.045*math.sin(9.3*x-6.5*z+5*y)
            +.024*math.cos(18*x+13*y-11*z)
            +.022*math.sin(41*x-28*z+17*y)
            +.009*math.cos(75*x+47*z-36*y))

def surface(n):
    x,y,z=n
    r=1+distortion(x,y,z)
    return Vector((2.6*x*r,1.78*y*r-.23+.1*math.cos(3*x+z),2.28*z*r))

def covered(n):
    x,y,z=n
    return y+.27*math.sin(7*x+4*z)+.22*math.cos(9*z-5*y)>-.13

def direction(rng, low=-1):
    y=rng.uniform(low,1)
    a=rng.random()*TAU
    r=math.sqrt(max(0,1-y*y))
    return Vector((r*math.cos(a),y,r*math.sin(a)))

class MeshBatch:
    def __init__(self):
        self.vertices=[]
        self.faces=[]
        self.indices=[]
    def vertex(self,v):
        self.vertices.append(xyz(v))
        return len(self.vertices)-1
    def face(self,ids,mat):
        self.faces.append(ids)
        self.indices.append(mat)
    def ball(self,center,scale,segments,rings,mat,n=None,sculpt=False):
        # Rings are pole-safe: both ends have one vertex each, with no
        # duplicated degenerate polar polygons.
        axis=Vector((0,1,0)) if n is None else n
        quat=Vector((0,1,0)).rotation_difference(axis)
        def point(d):
            if sculpt:
                return surface(d)
            return center+quat@Vector((d.x*scale[0],d.y*scale[1],d.z*scale[2]))
        north=self.vertex(point(Vector((0,1,0))))
        rows=[]
        for j in range(1,rings):
            phi=math.pi*j/rings
            row=[]
            for i in range(segments):
                a=TAU*i/segments
                d=Vector((math.sin(phi)*math.cos(a),math.cos(phi),math.sin(phi)*math.sin(a)))
                row.append(self.vertex(point(d)))
            rows.append(row)
        south=self.vertex(point(Vector((0,-1,0))))
        def color(j,i):
            if not sculpt:return mat
            phi=math.pi*j/rings
            a=TAU*(i+.5)/segments
            d=Vector((math.sin(phi)*math.cos(a),math.cos(phi),math.sin(phi)*math.sin(a)))
            palette=MOSS if covered(d) else ROCK
            level=int((.59+distortion(*d)*3.6)*len(palette))
            return (len(ROCK) if palette is MOSS else 0)+min(len(palette)-1,max(0,level))
        for i in range(segments):
            k=(i+1)%segments
            self.face((north,rows[0][k],rows[0][i]),color(.4,i))
            for j in range(len(rows)-1):
                self.face((rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i]),color(j+1.5,i))
            self.face((rows[-1][i],rows[-1][k],south),color(rings-.4,i))
    def leaflet(self,base,tip,side,width,mat):
        mid=base.lerp(tip,.42)
        verts=[base,mid+side*width,tip,mid-side*width,mid+Vector((0,.015,0))]
        ids=[self.vertex(v) for v in verts]
        for i in range(4):
            self.face((ids[i],ids[(i+1)%4],ids[4]),mat)
    def finish(self,name,parent,materials,smooth=False):
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(self.vertices,[],self.faces)
        mesh.update()
        ob=bpy.data.objects.new(name,mesh)
        bpy.context.collection.objects.link(ob)
        ob.parent=parent
        for m in materials:mesh.materials.append(m)
        for poly,index in zip(mesh.polygons,self.indices):
            poly.material_index=index
            poly.use_smooth=smooth
        return ob

def group(name,position=(0,0,0),scale=1):
    obj=bpy.data.objects.new(name,None)
    bpy.context.collection.objects.link(obj)
    obj.location=xyz(position)
    obj.scale=(scale,scale,scale)
    return obj

def build_island(parent,seed,segments,rings,moss_count,fern_count,mats,terrain_mat):
    rng=random.Random(seed)
    base=MeshBatch()
    base.ball(Vector((0,0,0)),(1,1,1),segments,rings,0,sculpt=True)
    terrain=base.finish(parent.name+" terrain",parent,mats,True)
    terrain.data.materials.clear()
    terrain.data.materials.append(terrain_mat)
    for poly in terrain.data.polygons:poly.material_index=0
    assign_spherical_uv(terrain.data)
    moss=MeshBatch()
    for _ in range(moss_count):
        n=direction(rng)
        for _ in range(32):
            if covered(n):break
            n=direction(rng)
        size=.013+rng.random()**2.6*.085
        p=surface(n)+n*size*.10
        moss.ball(p,(size*(1+rng.random()),size*(.20+rng.random()*.55),size*(.7+rng.random())),6,3,len(ROCK)+rng.randrange(len(MOSS)),n)
    moss.finish(parent.name+" moss",parent,mats,True)
    leaves=MeshBatch()
    for _ in range(fern_count):
        n=direction(rng,.28)
        root=surface(n)+n*.015
        orientation=Vector((0,1,0)).rotation_difference(n.lerp(Vector((0,1,0)),.65).normalized())
        size=.29+rng.random()**2*.63
        turn=rng.random()*TAU
        for f in range(7):
            a=turn+f/7*TAU
            radial=Vector((math.cos(a),0,math.sin(a)))
            side=Vector((-math.sin(a),0,math.cos(a)))
            def transform(v):return root+orientation@(v*size)
            for j in range(1,11):
                t=j/11
                base=radial*(.65*t)+Vector((0,.56*math.sin(t*1.72),0))
                nxt=radial*(.65*(t+.11))+Vector((0,.56*math.sin((t+.11)*1.72),0))
                leaves.leaflet(transform(base),transform(nxt),orientation@side,.006*size,len(ROCK)+3)
                for sign in (-1,1):
                    tip=base+side*(sign*.145*math.sin(math.pi*t))+radial*(.09*(1-t))+Vector((0,.04,0))
                    leaves.leaflet(transform(base),transform(tip),orientation@radial,(.023*math.sin(math.pi*t)+.006)*size,len(ROCK)+1+(j+f)%4)
    leaves.finish(parent.name+" fern leaves",parent,mats)

def sensor(parent,metal,shield,solar):
    root=group("Field sensor")
    root.parent=parent
    root.location=xyz(surface(Vector((.45,.86,-.18)).normalized()))
    def cylinder(name,r1,r2,depth,p,m,rotation=0):
        bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=r1,radius2=r2,depth=depth)
        o=bpy.context.object
        o.name=name;o.parent=root;o.location=xyz(p);o.rotation_euler[1]=rotation
        o.data.materials.append(m)
        return o
    def box(name,size,p,m,rx=0):
        bpy.ops.mesh.primitive_cube_add(size=1)
        o=bpy.context.object
        o.name=name;o.parent=root;o.location=xyz(p)
        o.scale=(size[0],size[2],size[1]);o.rotation_euler[0]=rx
        o.data.materials.append(m)
        return o
    cylinder("Mast",.053,.037,1.55,(0,.775,0),metal)
    cylinder("Antenna",.018,.018,.38,(0,1.64,0),metal)
    for i in range(7):
        cylinder("Radiation shield",.13,.11,.04,(.02,1.30+i*.052,0),shield)
    cylinder("Shield spine",.075,.075,.39,(.02,1.45,0),metal)
    cylinder("Panel arm",.019,.019,.37,(-.16,.92,.02),metal,math.pi/2)
    box("Solar frame",(.43,.33,.025),(-.31,.96,.035),metal,-.45)
    box("Solar cells",(.40,.30,.027),(-.31,.966,.052),solar,-.45)
    for i in range(1,5):
        box("Solar vertical grid",(.004,.30,.004),(-.51+i*.08,.966,.069),metal,-.45)
    for i in range(1,4):
        box("Solar horizontal grid",(.4,.003,.004),(-.31,.816+i*.075,.069),metal,-.45)
    box("Instrument housing",(.16,.19,.12),(.12,.65,.02),shield)

def run():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats=[material("Terrain %02d"%i,c) for i,c in enumerate(ROCK+MOSS)]
    metal=material("Brushed metal","#a9aca4",.37,.68)
    shield=material("Shield","#e5e7df",.44)
    solar=material("Solar cells","#25394a",.28,.45)
    terrain_mat=make_terrain_material()
    main=group("Island")
    build_island(main,29,144,96,5200,130,mats,terrain_mat)
    sensor(main,metal,shield,solar)
    for i,(x,y,z,s) in enumerate([(-5.4,2.7,-3.5,.31),(-4.1,-1.3,-2.2,.48),(5.2,.5,-2.7,.37),(4.8,-1.8,1,.28),(1.7,3.3,-10,.22),(-7,0,-14,.45)]):
        child=group("Satellite"+str(i),(x,y,z),s)
        build_island(child,71+i*13,48,34,480,10,mats,terrain_mat)
    scene=bpy.context.scene
    scene.world=bpy.data.worlds.new("Cloudy atmosphere")
    scene.world.use_nodes=True
    scene.world.node_tree.nodes["Background"].inputs[0].default_value=(.57,.65,.71,1)
    scene.world.node_tree.nodes["Background"].inputs[1].default_value=.75
    bpy.ops.object.light_add(type="AREA",location=xyz((-5,8,6)))
    light=bpy.context.object
    light.name="Soft daylight";light.data.energy=1700;light.data.shape="DISK";light.data.size=7
    light.rotation_euler=(-light.location).to_track_quat("-Z","Y").to_euler()
    bpy.ops.object.camera_add(location=xyz((0,2.55,10.4)))
    camera=bpy.context.object
    camera.rotation_euler=(Vector(xyz((0,.65,0)))-camera.location).to_track_quat("-Z","Y").to_euler()
    camera.data.lens=42;scene.camera=camera
    ART.mkdir(parents=True,exist_ok=True)
    PUBLIC.mkdir(parents=True,exist_ok=True)
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(ART/"scene.blend"))
    bpy.ops.object.select_all(action="DESELECT")
    for ob in scene.objects:
        if ob.type in {"MESH","EMPTY"}:ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(PUBLIC/"ecosystem.glb"),export_format="GLB",export_yup=True,use_selection=True)
    # Write the readiness manifest only after a successful export.
    model=PUBLIC/"ecosystem.glb"
    if model.stat().st_size<20:raise RuntimeError("Empty Blender export")
    (PUBLIC/"scene.json").write_text(json.dumps({"model":"ecosystem.glb","authoring":"Blender","schema":1},indent=2)+"\n",encoding="utf-8",newline="\n")

if __name__=="__main__":
    run()
