"""Author the original Korean four-season journey in Blender 4.3+.

Run: blender -b --python scripts/create-four-seasons-world.py
World coordinates in this generator use glTF Y-up; bpy coordinates convert at
construction. The exported landscape deliberately excludes the shared tree
instances, moving traffic, sea and sky: the browser owns those changing layers.
The editable Blender file includes the real shared tree geometry for inspection.
"""
import bpy, math, random, json, hashlib, struct, os, sys, subprocess
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from collections import defaultdict
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/third-portfolio/seasons'; SRC=ROOT/'docs/artwork/four-seasons'
OUT.mkdir(parents=True,exist_ok=True); SRC.mkdir(parents=True,exist_ok=True)
SEED=2026120402; rng=random.Random(SEED)
old_manifest=json.loads((SRC/'manifest.json').read_text()) if (SRC/'manifest.json').exists() else {}
old_preview_source=old_manifest.get('previewSourceLandscapeSha256',old_manifest.get('files',{}).get('landscape.glb',{}).get('sha256'))
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'; scene.cycles.samples=64; scene.cycles.use_denoising=False
scene.render.resolution_x=1920; scene.render.resolution_y=1080; scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'; scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'; scene.view_settings.exposure=.85
bpy.context.preferences.filepaths.save_version=0

def B(p): return (p[0],-p[2],p[1])
def clamp(x,a=0,b=1): return max(a,min(b,x))
def lerp(a,b,t): return a+(b-a)*t
def smooth(a,b,x):
 t=clamp((x-a)/(b-a)); return t*t*(3-2*t)
def linear(hex):
 s=[int(hex[i:i+2],16)/255 for i in (0,2,4)]
 return tuple(v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4 for v in s)
M={}; BUCKET=defaultdict(lambda:[[],[]]); EXPORT=[]
def mat(name,color,rough=.85,metal=0):
 m=bpy.data.materials.new(name); m.diffuse_color=(*linear(color),1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=m.diffuse_color;p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 M[name]=m;return m
for a in [('Terrain','e8edf0'),('Mountain','c4d0d6'),('Trail','cbd3d7'),('Road','30383d'),('RoadEdge','c2c5c4'),('LaneWhite','f5f3e9'),('LaneYellow','e4b550'),('Stone','b3b7b3'),('StoneLight','d0d3ce'),('RoofTile','344c55'),('RoofRidge','3e5660'),('Wall','e4dfcc'),('Timber','733e33'),('DancheongGreen','366b60'),('DancheongJade','6b9789'),('DancheongOchre','b79856'),('Window','9dbaa9'),('Glass','c6d7d6'),('Metal','657578'),('RoadSign','164888'),('Snowcap','f5f7f6'),('Bell','705e38')]:mat(*a)

def geo(key,vs,fs):
 v,f=BUCKET[key];i=len(v);v.extend(B(p) for p in vs);f.extend(tuple(i+j for j in face) for face in fs)
def box(key,c,size,rot=0):
 x,y,z=c;w,h,d=[s*.5 for s in size];co=math.cos(rot);si=math.sin(rot)
 vs=[]
 for xx,yy,zz in [(-w,-h,-d),(w,-h,-d),(w,h,-d),(-w,h,-d),(-w,-h,d),(w,-h,d),(w,h,d),(-w,h,d)]:vs.append((x+xx*co+zz*si,y+yy,z-xx*si+zz*co))
 geo(key,vs,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(3,7,6,2),(0,4,7,3),(1,2,6,5)])
def tube(key,pts,r,sides=6):
 vs=[]
 for i,p in enumerate(pts):
  prev=Vector(pts[max(0,i-1)]);nxt=Vector(pts[min(len(pts)-1,i+1)]);t=(nxt-prev).normalized();ref=Vector((0,1,0))
  if abs(t.dot(ref))>.95:ref=Vector((1,0,0))
  a=t.cross(ref).normalized();b=t.cross(a).normalized()
  for j in range(sides):vs.append(tuple(Vector(p)+(a*math.cos(j*2*math.pi/sides)+b*math.sin(j*2*math.pi/sides))*r))
 fs=[]
 for i in range(len(pts)-1):
  for j in range(sides):fs.append((i*sides+j,i*sides+(j+1)%sides,(i+1)*sides+(j+1)%sides,(i+1)*sides+j))
 fs.extend([tuple(range(sides-1,-1,-1)),tuple((len(pts)-1)*sides+j for j in range(sides))]);geo(key,vs,fs)
def column(key,x,z,y,h,r=.23):tube(key,[(x,y,z),(x,y+h,z)],r,8)
# Real rural homes occupy prepared low-valley sites, never a single sampled
# point on a steep hillside. Pads extend beyond the entire masonry footprint.
VILLAGE=[(x,-126+13*math.sin((x+25)/56)-18,w,d) for x,w,d in [(-115,9,7),(-90,12,8),(-65,10,7),(-40,13,8),(58,12,8),(85,10,8),(112,12,7)]]
GREENHOUSES=[(x,-126+13*math.sin((x+25)/56)-35,6.4,16.4) for x in [-110,-84,106]]
SITES=VILLAGE+GREENHOUSES
def ground(x,z):
 # Original authored valley, with correlated smaller ridges. Broad envelopes
 # supply terrain scale; the ridges keep silhouettes irregular rather than domes.
 low=-1.5+.9*math.sin(x*.028+z*.015)+.6*math.cos(z*.044-x*.013)
 ridges=0
 for cx,cz,sx,sz,amp in [(-135,-140,60,110,76),(143,-210,65,140,93),(-138,-310,72,92,65),(145,-365,70,75,54),(-110,35,65,85,28),(105,-20,64,70,22)]:
  env=math.exp(-((x-cx)/sx)**2-((z-cz)/sz)**2)
  ridge=.65+.23*math.sin(x*.083+z*.038)+.11*math.sin(x*.19-z*.11)+.07*math.cos(z*.26+x*.13)
  ridges+=amp*env*ridge
 h=low+ridges
 # The winter opening is a gentle traversable woodland trail.
 pathx=2.4*math.sin((z-5)*.045)
 forest=smooth(-90,-55,z)*(1-smooth(4,15,abs(x-pathx)))
 h=lerp(h,.035*math.sin(z*.3),forest)
 # A gently graded highway corridor is cut through the foothills.
 road_distance=abs(z-(-126+13*math.sin((x+25)/56)))
 h=lerp(h,2.3+1.2*math.sin(x*.018),1-smooth(8,45,road_distance))
 # Flat courtyard terrace, smoothly joined to the surrounding hills.
 plateau=(1-smooth(45,65,abs(x)))*(1-smooth(34,53,abs(z+230)))
 h=lerp(h,9,plateau)
 coast=1-smooth(-410,-345,z);h=lerp(h,-4,coast)
 for sx,sz,sw,sd in SITES:
  outside=max(abs(x-sx)-(sw/2+5),abs(z-sz)-(sd/2+5),0)
  weight=(1-smooth(0,12,outside))*smooth(7,9,road_distance)
  pad_y=2.9+1.2*math.sin(sx*.018)
  h=lerp(h,pad_y,weight)
 return h

def roadz(x):return -126+13*math.sin((x+25)/56)
def roadpoint(x):z=roadz(x);return (x,ground(x,z)+.16,z)
def terrain():
 xs=[-190+i*3 for i in range(128)];zs=[100-i*3 for i in range(181)]
 vs=[(x,ground(x,z),z) for z in zs for x in xs];fs=[]
 for iz in range(len(zs)-1):
  for ix in range(len(xs)-1):
   a=iz*len(xs)+ix;fs.append((a,a+1,a+len(xs)+1,a+len(xs)))
 geo('Terrain',vs,fs)
 # Ribbon gives the opening a barely visible compacted snow track.
 vs=[]
 for i in range(111):
  z=55-i*1.3;cx=2.4*math.sin((z-5)*.045);half=1.35+.25*math.sin(z*.2)
  for side in [-1,1]:
   x=cx+side*half;vs.append((x,ground(x,z)+.045,z))
 geo('Trail',vs,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(110)])
terrain()
ROAD=[]
for i in range(85):ROAD.append(roadpoint(-165+i*4))
vs=[]
for i,p in enumerate(ROAD):
 tangent=Vector(ROAD[min(i+1,len(ROAD)-1)])-Vector(ROAD[max(i-1,0)]);n=Vector((-tangent.z,0,tangent.x)).normalized()
 for off in [-5.2,-4.8,4.8,5.2]:
  q=Vector(p)+n*off;q.y=ground(q.x,q.z)+.17;vs.append(tuple(q))
for i in range(len(ROAD)-1):
 a=4*i;geo('Road',vs[a:a+4]+vs[a+4:a+8],[(1,2,6,5)]);geo('RoadEdge',vs[a:a+4]+vs[a+4:a+8],[(0,1,5,4),(2,3,7,6)])
for i in range(2,len(ROAD)-2):
 p=ROAD[i];nxt=ROAD[i+1];angle=-math.atan2(nxt[2]-p[2],nxt[0]-p[0]);length=2.45
 # Thin physical line strips follow the road's varying height.
 if i%2==0:box('LaneYellow',(p[0],p[1]+.025,p[2]),(length,.024,.13),angle)
 for s in [-1,1]:
  nx=math.sin(angle)*s*4.45;nz=math.cos(angle)*s*4.45
  box('LaneWhite',(p[0]+nx,p[1]+.03,p[2]+nz),(4.1,.025,.1),angle)
 if i%3==0:
  for s in [-1,1]:
   nx=math.sin(angle)*s*5.65;nz=math.cos(angle)*s*5.65;x=p[0]+nx;z=p[2]+nz;y=ground(x,z)
   column('Metal',x,z,y,.9,.06)
# Continuous guard rails, grouped into one material draw call.
for s in [-1,1]:
 ps=[]
 for i,p in enumerate(ROAD):
  tangent=Vector(ROAD[min(i+1,84)])-Vector(ROAD[max(i-1,0)]);n=Vector((-tangent.z,0,tangent.x)).normalized();q=Vector(p)+n*(s*5.65);q.y=ground(q.x,q.z)+.8;ps.append(tuple(q))
 tube('Metal',ps,.09,4)

# Detailed roof profile: broad eaves, concave tile run and kicked corners.
def roof(x,z,y,w,d,rise,detail=True):
 U=w/2;V=d/2;steps=max(12,int(w/.55));rings=9
 def pt(u,t,side):
  u2=u*(1-.19*smooth(.30,1,t));v=side*V*(1-t)
  yy=y+rise*t**1.55+.65*(abs(u/U)**5)*(1-t)**2+.12*(1-t)-.12*math.sin(math.pi*t)
  return (x+u2,yy,z+v)
 for side in [-1,1]:
  vs=[]
  for j in range(rings+1):
   for i in range(steps+1):vs.append(pt(-U+w*i/steps,j/rings,side))
  fs=[]
  for j in range(rings):
   for i in range(steps):
    a=j*(steps+1)+i;fs.append((a,a+1,a+steps+2,a+steps+1))
  geo('RoofTile',vs,fs if side>0 else [tuple(reversed(f)) for f in fs])
  if detail:
   for i in range(steps+1):tube('RoofRidge',[pt(-U+w*i/steps,j/rings,side) for j in range(rings+1)],.055,4)
  tube('Timber',[tuple(Vector(pt(-U+w*i/steps,0,side))+Vector((0,-.10,0))) for i in range(steps+1)],.105,6)
  tube('DancheongGreen',[tuple(Vector(pt(-U+w*i/steps,0,side))+Vector((0,-.24,0))) for i in range(steps+1)],.075,6)
 tube('RoofRidge',[(x-U*.81,y+rise+.1,z),(x+U*.81,y+rise+.1,z)],.16,8)
 # Hipped side caps prevent open roof ends when the journey moves around them.
 for sideX in [-1,1]:
  vs=[]
  for j in range(rings+1):
   t=j/rings
   for jz in range(5):
    zz=-V+2*V*jz/4;xx=sideX*U*(1-.19*smooth(.30,1,t));yy=y+rise*t**1.55+.65*(1-t)**2+.12*(1-t)
    vs.append((x+xx,yy,z+zz*(1-t)))
  fs=[(j*5+k,j*5+k+1,(j+1)*5+k+1,(j+1)*5+k) for j in range(rings) for k in range(4)]
  geo('RoofTile',vs,[tuple(reversed(f)) for f in fs] if sideX>0 else fs)

def stairs(x,z,y,width,steps=10,depth=.55,rise=.18):
 for i in range(steps):box('StoneLight',(x,y+(i+1)*rise*.5,z-i*depth),(width,(i+1)*rise,depth+.02))
 for s in [-1,1]:
  tube('Stone',[(x+s*(width/2+.2),y+.15,z+.5),(x+s*(width/2+.2),y+steps*rise+.15,z-steps*depth)],.22,4)
def hall(x,z,y,w,d,h=4.1):
 box('Stone',(x,y+.45,z),(w+2,.9,d+2));box('StoneLight',(x,y+.98,z),(w+2.3,.17,d+2.3))
 floor=y+1.1
 box('Wall',(x,floor+h*.48,z),(w-.4,h*.96,d-.4))
 # Perimeter posts, exposed beamheads and layered painted brackets.
 n=max(3,round(w/3.4));m=max(2,round(d/3.6))
 for i in range(n+1):
  xx=x-w/2+w*i/n
  for zz in [z-d/2,z+d/2]:
   column('StoneLight',xx,zz,floor-.1,.3,.36);column('Timber',xx,zz,floor,h,.22)
   for layer in range(3):
    yy=floor+h-.35+layer*.18;span=.65+layer*.42
    box('DancheongGreen' if layer%2 else 'DancheongJade',(xx,yy,zz),(span,.13,.35));box('DancheongOchre',(xx,yy+.07,zz),(.28,.10,span*.7))
 for s in [-1,1]:
  for j in range(1,m):column('Timber',x+s*w/2,z-d/2+d*j/m,floor,h,.22)
 for zz in [z-d/2,z+d/2]:
  box('DancheongGreen',(x,floor+h-.24,zz),(w+.5,.28,.34));box('DancheongOchre',(x,floor+h-.45,zz),(w+.2,.08,.36))
  for i in range(n):
   xx=x-w/2+w*(i+.5)/n;bw=w/n-.5
   box('Window',(xx,floor+h*.48,zz+.025),(bw,h*.68,.055))
   for k in range(1,6):box('DancheongGreen',(xx-bw/2+bw*k/6,floor+h*.48,zz+.07),(.045,h*.68,.06))
   for k in range(1,6):box('DancheongGreen',(xx,floor+h*.14+h*.68*k/6,zz+.07),(bw,.045,.06))
 roof(x,z,floor+h+.12,w+3.3,d+3.4,2.7 if w>18 else 1.9)
 stairs(x,z+d/2+3.7,y,w*.29,steps=6,depth=.55,rise=.18)

# The palace is an original composition inspired by Korean terraces and eaves,
# not a metrically claimed reconstruction of any archaeological site.
box('Stone',(0,4.55,-230),(108,11.1,83));box('StoneLight',(0,10.15,-230),(107,.15,82))
# Repeated dressed granite makes the front retaining wall legible up close.
for row in range(20):
 for i in range(45):
  xx=-53+(i+.5)*(106/45)+(row%2)*.8
  box('StoneLight' if (i+row)%4==0 else 'Stone',(xx,.45+row*.48,-187.8),(2.27,.45,.36))
# Outer wall and four low tiled corridors.
for xx in [-52,52]:
 box('Wall',(xx,11.55,-230),(.8,2.6,80))
 for z in [-264+i*8 for i in range(9)]:roof(xx,z,12.95,4.4,8.5,.65,False)
box('Wall',(0,11.55,-270),(104,2.6,.8));roof(0,-270,12.95,108,4.2,.8,False)
for xx in [-33,33]:
 box('Wall',(xx,11.5,-190),(38,2.5,.75));roof(xx,-190,12.85,40,4.2,.8,False)
# Raised main hall and quieter side halls with clearly visible courtyards.
hall(0,-241,10.3,27,15,5.3);hall(-32,-232,10.3,15,10,3.8);hall(32,-240,10.3,15,10,3.8)
hall(0,-190,9,14,8,3.8)
# Broad ceremonial stair, open courtyard path and flanking stone lanterns.
stairs(0,-175,2.8,15,steps=22,depth=.72,rise=.34)
box('StoneLight',(0,10.27,-218),(6.5,.07,35))
for xx in [-13,13]:
 for z in [-207,-224]:
  column('Stone',xx,z,10.2,2,.24);box('StoneLight',(xx,12.1,z),(1.1,.45,1.1));roof(xx,z,12.4,1.8,1.8,.55,False)
# Open-sided bell pavilion, double-curved eaves and an actual lathed bell.
px,pz=39,-205;fy=10.3
box('Stone',(px,fy+.35,pz),(13,.7,12));box('StoneLight',(px,fy+.8,pz),(13.4,.18,12.4))
for xx in [-4.7,0,4.7]:
 for zz in [-4.3,4.3]:
  column('Timber',px+xx,pz+zz,fy+.9,4.4,.24)
  for l in range(3):box('DancheongGreen' if l%2 else 'DancheongJade',(px+xx,fy+4.9+l*.19,pz+zz),(1+l*.38,.15,1+l*.32))
roof(px,pz,fy+5.65,14.7,14.1,3.3)
profile=[(.0,2.0),(.45,2.12),(.8,2.17),(1.4,2.22),(2.1,2.4),(2.7,2.7),(3.0,2.9)]
vs=[]
for h,r in profile:
 for i in range(32):vs.append((px+math.cos(i*math.tau/32)*r*.5,fy+4.5-h,pz+math.sin(i*math.tau/32)*r*.5))
geo('Bell',vs,[(j*32+i,j*32+(i+1)%32,(j+1)*32+(i+1)%32,(j+1)*32+i) for j in range(len(profile)-1) for i in range(32)])
# Village: low horizontal tiled homes, shed roofs and translucent tunnel houses.
for i,(x,z,w,d) in enumerate(VILLAGE):
 y=ground(x,z);box('Stone',(x,y+.125,z),(w+1,.75,d+1));box('Wall',(x,y+1.8,z),(w,3.1,d));roof(x,z,y+3.45,w+1.4,d+1.8,1.45)
 for dx in [-w*.27,w*.27]:box('Window',(x+dx,y+1.8,z+d/2+.02),(2.1,1.4,.055))
 box('Timber',(x,y+1.4,z+d/2+.04),(1.2,2.4,.1));box('Snowcap',(x,y+.07,z+d/2+3),(w+2,.08,3))
for x,z,sw,sd in GREENHOUSES:
 y=ground(x,z);vs=[];n=12
 box('StoneLight',(x,y-.04,z),(6.4,.08,16.4))
 for zz in [-8,-4,0,4,8]:
  for xx in [-3,3]:column('Metal',x+xx,z+zz,y,.4,.045)
 for dz in [-8,8]:
  for k in range(n+1):ang=math.pi*k/n;vs.append((x+math.cos(ang)*3,y+.4+math.sin(ang)*2.8,z+dz))
 geo('Glass',vs,[(k,k+1,n+2+k,n+1+k) for k in range(n)])
 for dz in [-8,-4,0,4,8]:tube('Metal',[(x+math.cos(math.pi*k/n)*3,y+.4+math.sin(math.pi*k/n)*2.8,z+dz) for k in range(n+1)],.045,4)
# Utility poles/wires follow the rural road; their silhouette is recognisably local.
for x in range(-145,160,32):
 z=roadz(x)+9;y=ground(x,z);column('Metal',x,z,y,7.8,.13);box('Metal',(x,y+7.1,z),(2.5,.14,.16))
 for dx in [-.9,0,.9]:column('Glass',x+dx,z,y+7.12,.28,.08)
 if x<143:
  x2=x+32;z2=roadz(x2)+9;y2=ground(x2,z2)
  for dx in [-.9,0,.9]:tube('Metal',[(lerp(x,x2,k/10)+dx,lerp(y+7.4,y2+7.4,k/10)-1.1*math.sin(math.pi*k/10),lerp(z,z2,k/10)) for k in range(11)],.018,4)
# Road-name sign meshes retain their authentic blue geometry but no inherited labels.
SIGNS=[]
for i,x in enumerate([-17,94]):
 z=roadz(x)+7.4;y=ground(x,z);column('Metal',x,z,y,3.25,.055);box('RoadSign',(x+.8,y+2.8,z),(2.05,.52,.07));SIGNS.append({'position':[x+.8,y+2.8,z+.045],'width':1.94,'height':.44,'rotation':0})

# Deterministic clustered stands, with exact terrain contact and hard clearances.
TREES=[];accepted=[]
def add_tree(x,z,near=False):
 path=2.4*math.sin((z-5)*.045)
 if z>-85 and abs(x-path)<5.5:return
 if abs(z-roadz(x))<10:return
 if abs(x)<61 and -285<z<-172:return
 if z<-350:return
 if any(abs(x-sx)<sw/2+8 and abs(z-sz)<sd/2+8 for sx,sz,sw,sd in SITES):return
 if any((x-a)**2+(z-b)**2<(9 if near else 38) for a,b in accepted):return
 # Limited mature trees and a few small trees avoid a uniform hedge silhouette.
 typ='pine' if rng.random()<(.48 if near else .67) else 'broadleaf'
 target=rng.uniform(11,17) if near else rng.uniform(8,16)
 scale=target/(7.27 if typ=='pine' else 3.22) # replaced below with measured prototype height
 TREES.append({'position':[round(x,4),round(ground(x,z),4),round(z,4)],'rotation':round(rng.uniform(0,math.tau),5),'height':round(target,4),'scale':round(scale,5),'type':typ})
 accepted.append((x,z))
for k in range(600):
 x=rng.uniform(-38,38);z=rng.uniform(-82,68)
 if len(TREES)<145:add_tree(x,z,True)
# Stand probability is correlated at multiple spatial scales, inspired by the
# user's Gyeongju stand placement, without reusing that project's tree meshes.
for k in range(900):
 x=rng.uniform(-160,160);z=rng.uniform(-330,-75)
 density=.48+.22*math.sin(x*.042+z*.017)+.2*math.cos(z*.055-x*.019)
 hx=(ground(x+3,z)-ground(x-3,z))/6;hz=(ground(x,z+3)-ground(x,z-3))/6
 density*=clamp(1-.3*math.hypot(hx,hz),.35,1)
 if rng.random()<density and len(TREES)<340:add_tree(x,z)
# Material buckets become a small fixed number of draw groups, not thousands of objects.
for name,(verts,faces) in BUCKET.items():
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.materials.append(M[name]);mesh.update();ob=bpy.data.objects.new(name,mesh);scene.collection.objects.link(ob);EXPORT.append(ob)
 if name in ['Terrain','Mountain','RoofTile','RoofRidge','Bell']:
  for p in mesh.polygons:p.use_smooth=True
# Anchor every tree to the actual triangulated Blender terrain, rather than an
# analytic sample that may differ between mesh grid vertices on a steep ridge.
bpy.context.view_layer.update()
terrain_obj=next(o for o in EXPORT if o.name=='Terrain')
terrain_bvh=BVHTree.FromObject(terrain_obj,bpy.context.evaluated_depsgraph_get())
for t in TREES:
 x,_,z=t['position'];hit=terrain_bvh.ray_cast(Vector((x,-z,200)),Vector((0,0,-1)),500)[0]
 if hit is None:raise RuntimeError('Tree anchor missed terrain')
 t['position'][1]=round(hit.z,5)
# Runtime sign markers.
for i,sign in enumerate(SIGNS):
 ob=bpy.data.objects.new('RoadSign_%02d'%(i+1),None);scene.collection.objects.link(ob);ob.location=B(sign['position']);EXPORT.append(ob)
# Export only authored static geometry, which stays texture-free and portable.
bpy.ops.object.select_all(action='DESELECT')
for o in EXPORT:o.select_set(True)
bpy.context.view_layer.objects.active=EXPORT[0]
bpy.ops.export_scene.gltf(filepath=str(OUT/'landscape.glb'),export_format='GLB',use_selection=True,export_cameras=False,export_lights=False,export_yup=True,export_apply=True,export_extras=True)
# Import the exact Hanbom-derived prototypes for editable previews, keeping shared mesh data.
TREE_ROOT=ROOT/'docs/artwork/hanbom-trees/assets/trees'
PROTOS={};HEIGHTS={};preview_collection=bpy.data.collections.new('Preview exact shared Hanbom tree instances');scene.collection.children.link(preview_collection)
for typ,fn in [('broadleaf','polyhaven-tree-small-02.glb'),('pine','polyhaven-pine-sapling.glb')]:
 p=TREE_ROOT/fn
 if not p.exists():raise FileNotFoundError('Required shared Hanbom tree asset: '+str(p))
 before=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=str(p));new=[o for o in bpy.data.objects if o not in before];parts=[o for o in new if o.type=='MESH']
 bpy.context.view_layer.update()
 pts=[o.matrix_world@Vector(c) for o in parts for c in o.bound_box];lo=min(v.z for v in pts);hi=max(v.z for v in pts);HEIGHTS[typ]=hi-lo
 # Bake the prototype object's imported transforms, then clone its mesh reference.
 for o in parts:
  bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
  o.hide_render=True;o.hide_viewport=True
 PROTOS[typ]=parts
 # Preview snow treatment modifies material copies, never the exact shared asset.
 for o in parts:
  old=list(o.data.materials);o.data.materials.clear()
  for orig in old:
   m=orig.copy();m.name='PreviewWinter_'+orig.name;m.use_nodes=True;bs=m.node_tree.nodes.get('Principled BSDF')
   if bs:
    # Remove colour texture connection while keeping alpha and original leaf geometry.
    for link in list(bs.inputs['Base Color'].links):m.node_tree.links.remove(link)
    iswood=any(t in orig.name.lower() for t in ['bark','trunk','branch'])
    bs.inputs['Base Color'].default_value=(*linear('6f7778' if iswood else 'e8eff1'),1);bs.inputs['Roughness'].default_value=.94
   o.data.materials.append(m)
for i,t in enumerate(TREES):
 t['scale']=round(t['height']/HEIGHTS[t['type']],6)
 # All preview instances retain mesh sharing; source file stays compact.
 for p in PROTOS[t['type']]:
  ob=p.copy();ob.data=p.data;preview_collection.objects.link(ob);ob.hide_render=False;ob.hide_viewport=False;ob.name='PreviewTree_%03d_%s'%(i,p.name)
  ob.location=Vector(B(t['position']));ob.rotation_euler=(0,0,-t['rotation']);ob.scale=(t['scale'],)*3
placement={'seed':SEED,'coordinateSystem':'glTF Y-up, forward -Z','trees':TREES,'prototypeHeights':HEIGHTS,'roadCenter':[[round(v,5) for v in p] for p in ROAD],'roadWidth':9.6,'villageSites':[{'position':[x,ground(x,z),z],'footprint':[w+1,d+1]} for x,z,w,d in VILLAGE],'greenhouseSites':[{'position':[x,ground(x,z),z],'footprint':[w,d]} for x,z,w,d in GREENHOUSES],'signs':SIGNS,'palace':{'center':[0,10.3,-230],'bounds':[-54,54,-272,-186]},'cameraStart':{'position':[0,5,40],'target':[0,6,0]}}
(OUT/'placement.json').write_text(json.dumps(placement,separators=(',',':')))
# Quiet winter illumination; the web sky and seasonal lights are separate runtime shaders.
world=bpy.data.worlds.new('Winter silver atmosphere');scene.world=world;world.use_nodes=True
bg=world.node_tree.nodes.get('Background');bg.inputs['Color'].default_value=(*linear('e8eff3'),1);bg.inputs['Strength'].default_value=1.0
sun=bpy.data.lights.new('Winter low sun','SUN');sun.energy=2.4;sun.angle=.18;so=bpy.data.objects.new('Winter low sun',sun);scene.collection.objects.link(so);so.rotation_euler=(math.radians(30),math.radians(-24),math.radians(-40))
# A large, optically thin volume gives real atmospheric depth between the trunks.
bpy.ops.mesh.primitive_cube_add(size=2,location=(0,100,70));fog=bpy.context.object;fog.name='Preview atmospheric volume';fog.scale=(250,350,120)
fm=bpy.data.materials.new('Preview winter mist');fm.use_nodes=True;nt=fm.node_tree;nt.nodes.clear();out=nt.nodes.new('ShaderNodeOutputMaterial');vol=nt.nodes.new('ShaderNodeVolumePrincipled');vol.inputs['Density'].default_value=.002;vol.inputs['Color'].default_value=(.83,.89,.95,1);vol.inputs['Anisotropy'].default_value=.15;nt.links.new(vol.outputs['Volume'],out.inputs['Volume']);fog.data.materials.append(fm)
# Tiny falling snow particles are scene geometry in the still, not a painted overlay.
for i in range(250):
 x=rng.uniform(-16,16);z=rng.uniform(-12,39);y=rng.uniform(1,18)
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=rng.uniform(.022,.065),location=B((x,y,z)));o=bpy.context.object;o.name='PreviewSnow';o.data.materials.append(M['Snowcap'])
camd=bpy.data.cameras.new('Winter opening camera');cam=bpy.data.objects.new('Winter opening camera',camd);scene.collection.objects.link(cam);scene.camera=cam;camd.lens=38;camd.clip_end=1500

def aim(pos,target):
 cam.location=B(pos);direction=Vector(B(target))-cam.location;cam.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
aim((0,5,40),(0,6,0))
scene.render.filepath=str(SRC/'winter-opening.png')
bpy.ops.wm.save_as_mainfile(filepath=str(SRC/'world.blend'),compress=True)
if '--skip-render' not in sys.argv:
 bpy.ops.render.render(write_still=True)
 # A second real geometry view establishes palace/road continuity for review.
 fog.hide_render=True;aim((65,82,-102),(0,9,-225));scene.render.resolution_x=1440;scene.render.resolution_y=1080;scene.render.filepath=str(SRC/'palace-overview.png');bpy.ops.render.render(write_still=True)
 # Preserve the intended opening as the default editable camera.
 fog.hide_render=False;aim((0,5,40),(0,6,0));scene.render.resolution_x=1920;scene.render.resolution_y=1080;bpy.ops.wm.save_as_mainfile(filepath=str(SRC/'world.blend'),compress=True)
 # Blender Python often lacks Pillow; use the installed task runtime only for format encoding.
 subprocess.run(['/usr/bin/python3','-c',"from PIL import Image;Image.open(r'"+str(SRC/'winter-opening.png')+"').convert('RGB').save(r'"+str(OUT/'winter-poster.webp')+"',quality=90,method=6)"],check=True)
if '--skip-render' not in sys.argv:
 evidence=ROOT/'docs/images/development';evidence.mkdir(parents=True,exist_ok=True)
 for src,dest in [(SRC/'winter-opening.png',evidence/'2026-12-04-seasons-winter-render.webp'),(SRC/'palace-overview.png',evidence/'2026-12-04-seasons-palace-render.webp')]:
  subprocess.run(['/usr/bin/python3','-c',"from PIL import Image;Image.open(r'"+str(src)+"').convert('RGB').save(r'"+str(dest)+"',quality=90,method=6)"],check=True)
  src.unlink()
 backup=SRC/'world.blend1'
 if backup.exists():backup.unlink()
manifest={'title':'Lorem ipsum four seasons world','generator':'scripts/create-four-seasons-world.py','seed':SEED,'blender':bpy.app.version_string,'coordinateSystem':'glTF Y-up, forward -Z','cameraStart':placement['cameraStart'],'treeCount':len(TREES),'prototypeHeights':HEIGHTS,'staticMeshCount':len([o for o in EXPORT if o.type=='MESH']),'staticVertices':sum(len(o.data.vertices) for o in EXPORT if o.type=='MESH'),'staticPolygons':sum(len(o.data.polygons) for o in EXPORT if o.type=='MESH'),'sources':{'treeRepository':'hslcrb/reviewthetimes-hanbomhigh','treeCommit':'8751da1282f9c52fc10f45722a91c230dcbd2895','treeLicense':'CC0 Poly Haven, redistributed separately','architectureAndPlacementReference':'hslcrb/gyeongju-digital-twin@23f623558a166033759910ed5c29ef67783d71f0','landscape':'Original authored fantasy composition, not a surveyed reconstruction'},'previewSourceLandscapeSha256':old_preview_source if '--skip-render' in sys.argv else hashlib.sha256((OUT/'landscape.glb').read_bytes()).hexdigest(),'previewRenderStatus':'Retained original winter-opening render; geometry-only village siting correction' if '--skip-render' in sys.argv else 'Rendered from this scene','files':{}}
for p in [OUT/'landscape.glb',OUT/'placement.json',OUT/'winter-poster.webp',SRC/'world.blend']:
 if p.exists():manifest['files'][p.name]={'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
(SRC/'manifest.json').write_text(json.dumps(manifest,indent=2))
print('WORLD_COMPLETE '+json.dumps(manifest))
