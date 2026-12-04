"""Original Z-up scenographic Hoegyeongjeon interpretation; not an archaeological model."""
import math
from collections import defaultdict
import bpy

PALETTE = {
    "Granite": ("858a8b", .79, 0), "Granite pale": ("a4a9a6", .8, 0),
    "Granite base": ("4c5760", .92, 0), "Stone seams": ("59656b", .9, 0),
    "Scarlet lacquer": ("9f3c35", .52, 0), "Deep lacquer": ("561f2b", .54, 0),
    "Celadon": ("4a877d", .36, 0), "Eave pale": ("a6b6a0", .55, 0),
    "Glaze blue": ("314955", .59, 0), "Rain-dark tile": ("222d3b", .67, 0),
    "Ridge glaze": ("53716e", .43, 0), "Gold timber": ("bd8b53", .57, 0),
    "Window amber": ("eb8d49", .65, .65), "Window honey": ("f8b15f", .6, .85),
    "Paper shade": ("914b3a", .67, .24), "Wood interior": ("221c28", .86, 0),
}

def material(key):
    name = "Manwoldae | " + key
    existing = bpy.data.materials.get(name)
    if existing:
        return existing
    hx, rough, emission = PALETTE[key]
    vals = [int(hx[i:i+2], 16)/255 for i in (0,2,4)]
    rgb = tuple(v/12.92 if v < .04045 else ((v+.055)/1.055)**2.4 for v in vals)
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    m.use_nodes = True
    p = m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = (*rgb, 1)
    p.inputs["Roughness"].default_value = rough
    p.inputs["Emission Color"].default_value = (*rgb, 1)
    p.inputs["Emission Strength"].default_value = emission
    return m


class Assembly:
    def __init__(self, name, collection):
        self.name = name
        self.collection = collection
        self.parts = defaultdict(lambda: ([], []))

    def add(self, mat, vertices, faces):
        vv, ff = self.parts[mat]
        start = len(vv)
        vv.extend(vertices)
        ff.extend(tuple(start + i for i in f) for f in faces)

    def box(self, mat, x, y, z, w, d, h):
        a,b,c=w/2,d/2,h/2
        self.add(mat, [(x+i*a,y+j*b,z+k*c) for k in (-1,1) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))],
                 [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])

    def column(self, mat, x, y, z0, z1, r0, r1, n=9):
        vs=[(x+r*math.cos(i*math.tau/n),y+r*math.sin(i*math.tau/n),z) for r,z in ((r0,z0),(r1,z1)) for i in range(n)]
        self.add(mat,vs,[tuple(range(n-1,-1,-1)),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])

    def bars(self, mat, start, end, radius, n=5):
        from mathutils import Vector
        a,b=Vector(start),Vector(end)
        line=(b-a).normalized()
        side=line.cross(Vector((0,0,1))) if abs(line.z)<.9 else line.cross(Vector((0,1,0)))
        side.normalize()
        other=line.cross(side)
        vs=[tuple(p+radius*(math.cos(i*math.tau/n)*side+math.sin(i*math.tau/n)*other)) for p in (a,b) for i in range(n)]
        self.add(mat,vs,[tuple(range(n-1,-1,-1)),tuple(range(n,n*2))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)])

    def flush(self):
        vertices, faces, ids, mats = [], [], [], []
        for name,(vv,ff) in self.parts.items():
            offset=len(vertices)
            vertices.extend(vv)
            faces.extend(tuple(i+offset for i in f) for f in ff)
            ids.extend([len(mats)]*len(ff))
            mats.append(material(name))
        m=bpy.data.meshes.new(self.name)
        m.from_pydata(vertices,[],faces)
        m.update()
        for mat in mats:
            m.materials.append(mat)
        for p,i in zip(m.polygons,ids):
            p.material_index=i
        obj=bpy.data.objects.new(self.name,m)
        self.collection.objects.link(obj)
        return obj


def terrace(c):
    a=Assembly("Hoegyeongjeon / stone platform and grand stair",c)
    cy=8.1
    for w,d,lo,hi in [(29.8,12.5,-.18,.25),(29.3,12.0,.25,.88),(28.7,11.6,.88,1.40),(28.95,11.85,1.4,1.58)]:
        a.box("Granite pale" if lo==1.4 else "Granite",0,cy,(hi+lo)/2,w,d,hi-lo)
        # Shallow dressed blocks, slight alternating tone. Relief joints are actual geometry.
        for row,z in enumerate([lo+(hi-lo)*.31,lo+(hi-lo)*.69]):
            if hi-lo<.3: continue
            count=36
            for i in range(count):
                x=-w/2+(i+.5+(0.17 if row else 0))*w/count
                if x>w/2-.20: continue
                a.box("Stone seams" if (i+row)%7==0 else "Granite pale",x,cy-d/2-.015,z,w/count*.93,.06,(hi-lo)*.30)
    edge_y=cy-12.5/2+.12
    for i in range(11):
        y=edge_y-(10-i)*.34-.15
        z=(i+1)*1.55/11
        w=7.25
        a.box("Granite",0,y,z/2,w,.40,z)
        a.box("Granite pale",0,y-.028,z-.038,w+.035,.40,.076)
        for x in (-2.40,-.8,.8,2.40):
            a.box("Stone seams",x,y-.230,z-.075,.018,.018,.10)
    for sign in (-1,1):
        for i in range(7):
            y=edge_y-(6-i)*.535-.05
            h=(i+1)*1.65/7
            a.box("Granite base",sign*3.85,y,h/2,.47,.58,h)
            a.box("Granite pale",sign*3.85,y,h,.59,.58,.10)
        # Broad elevated balustrades on the upper stage, without closing the stair flight.
        for x0,x1 in [(4.2,13.9),(-13.9,-4.2)]:
            ym=cy-5.79
            a.box("Granite pale",(x0+x1)/2,ym,1.94,abs(x1-x0),.18,.11)
            a.box("Granite pale",(x0+x1)/2,ym,1.69,abs(x1-x0),.15,.085)
            for i in range(9):
                a.column("Granite",x0+(x1-x0)*i/8,ym,1.58,2.04,.09,.076,6)
        break
    return a.flush()


def frame(c,name,cx,cy,w,d,z0,z1,bays,raised=False):
    a=Assembly(f"Hoegyeongjeon / {name} timber, lattice and bracket sets",c)
    front=cy-d/2
    back=cy+d/2
    top=z1
    base=z0
    pitch=w/bays
    for y in (front,back):
        for i in range(bays+1):
            x=cx-w/2+i*pitch
            rad=.16 if raised else .22
            a.column("Granite pale",x,y,base,base+.20,rad*1.5,rad*1.4,8)
            a.column("Scarlet lacquer",x,y,base+.19,top-.27,rad,rad*.81,10)
            a.box("Celadon",x,y,top-.23,rad*2.35,.50,.25)
            for n in range(3):
                a.box(["Deep lacquer","Celadon","Eave pale"][n],x,y-(.06+.11*n) if y==front else y+(.06+.11*n),top+.02+n*.115,
                      .58+.14*n,.50+.16*n,.10)
        for mat,h,z in [("Deep lacquer",.24,top-.22),("Celadon",.13,top+.02),("Eave pale",.07,top+.11),("Scarlet lacquer",.20,base+.20)]:
            a.box(mat,cx,y,z,w+.44,.29,h)
    for s in (-1,1):
        x=cx+s*w/2
        a.box("Celadon",x,cy,top+.025,.29,d,.14)
        a.box("Deep lacquer",x,cy,top-.23,.26,d,.24)
        for yi in (-.25,0,.25):
            y=cy+yi*d
            a.column("Scarlet lacquer",x,y,base+.13,top-.22,.16,.135,8)
            for n in range(3):
                a.box(["Deep lacquer","Celadon","Eave pale"][n],x+s*(.06+.11*n),y,top+.02+n*.115,
                      .49+.16*n,.56+.14*n,.10)
    fh=max(.65,top-base-.83)
    z=base+.4+fh/2
    for i in range(bays):
        cellw=pitch-.58
        x=cx-w/2+(i+.5)*pitch
        y=front+.30
        a.box("Deep lacquer",x,y+.04,z,cellw+.08,.15,fh+.15)
        a.box(("Window honey" if i%3==1 else "Window amber") if (i+bays)%5 else "Paper shade",x,y-.06,z,cellw,.026,fh)
        # Tight projected wood filigree against luminous paper. This is solid geometry, not an alpha-map.
        for j in range(1,7):
            a.box("Gold timber" if j==3 else "Deep lacquer",x-cellw/2+cellw*j/7,y-.086,z,.030,.035,fh)
        for j in range(1,5):
            a.box("Deep lacquer",x,y-.087,z-fh/2+fh*j/5,cellw,.038,.035)
        a.box("Scarlet lacquer",x,y-.105,z-fh/2,cellw+.10,.065,.083)
        a.box("Gold timber",x,y-.105,z+fh/2,cellw+.08,.06,.056)
    a.box("Wood interior",cx,back-.08,(base+top)/2,w-.40,.18,top-base-.45)
    for s in (-1,1):
        a.box("Wood interior",cx+s*(w/2-.16),cy,(base+top)/2,.12,d-.5,top-base-.46)
    return a.flush()


def roof(c,name,cx,cy,w,d,eave,rise,ridge,detail):
    a=Assembly(f"Hoegyeongjeon / {name} hip roofs, tile channels and glazed ridge",c)
    wx,dy=w/2,d/2
    # Four hip faces meet along four rising diagonals and a long ridge.
    corners=[(-wx,-dy),(wx,-dy),(wx,dy),(-wx,dy)]
    tops=[(-ridge,0),(ridge,0),(ridge,0),(-ridge,0)]
    segments=[detail,max(18,detail//3),detail,max(18,detail//3)]
    def vertex(side,u,t,relief=0):
        p,q=corners[side],corners[(side+1)%4]
        r,s=tops[side],tops[(side+1)%4]
        x=(p[0]+(q[0]-p[0])*u)*(1-t)+(r[0]+(s[0]-r[0])*u)*t
        y=(p[1]+(q[1]-p[1])*u)*(1-t)+(r[1]+(s[1]-r[1])*u)*t
        wing=(abs(2*u-1)**4)*.37*((1-t)**3)
        z=eave+rise*(t**1.48)+wing+relief
        return (cx+x,cy+y,z)
    subdivisions=9
    for side,n in enumerate(segments):
        for i in range(n):
            u0,u1=i/n,(i+1)/n
            for ring in range(subdivisions):
                lo,hi=ring/subdivisions,(ring+1)/subdivisions
                ph=0.055*(1-lo)**.40
                v=[vertex(side,u0,lo),vertex(side,(u0+u1)/2,lo,ph),vertex(side,u1,lo),
                   vertex(side,u0,hi),vertex(side,(u0+u1)/2,hi,ph),vertex(side,u1,hi)]
                a.add("Glaze blue" if (i*13+ring*7)%17<4 else "Rain-dark tile",v,[(0,1,4,3),(1,2,5,4)])
        # Glazed board rim and exposed rafter ends trace turning eave corners.
        for i in range(n):
            u0,u1=i/n,(i+1)/n
            a.bars("Celadon",vertex(side,u0,0,-.044),vertex(side,u1,0,-.044),.09,5)
            if i%2==0:
                a.bars("Eave pale",vertex(side,(u0+u1)/2,0,-.12),vertex(side,(u0+u1)/2,.14,-.115),.046,4)
    for side in range(4):
        for i in range(14):
            a.bars("Ridge glaze",vertex(side,0,i/14,.053),vertex(side,0,(i+1)/14,.053),.112,6)
    crest=eave+rise
    a.bars("Ridge glaze",(cx-ridge,cy,crest+.07),(cx+ridge,cy,crest+.07),.20,8)
    a.bars("Celadon",(cx-ridge,cy,crest+.28),(cx+ridge,cy,crest+.28),.08,6)
    for sign in (-1,1):
        rx=cx+sign*ridge
        for i in range(5):
            a.bars("Ridge glaze",(rx+sign*i*.15,cy,crest+.09+.023*i*i),
                   (rx+sign*(i+1)*.15,cy,crest+.09+.023*(i+1)**2),.15-.015*i,7)
        a.column("Gold timber",rx+sign*.43,cy,crest+.30,crest+.51,.085,.06,8)
    return a.flush()


def build_palace():
    """Return the assembly objects, linked into a dedicated collection."""
    c=bpy.data.collections.new("Manwoldae · Hoegyeongjeon (interpretation)")
    bpy.context.scene.collection.children.link(c)
    objs=[terrace(c)]
    objs.append(frame(c,"great hall, lower tier",0,8.25,13.6,7.45,1.58,5.45,7))
    objs.append(roof(c,"great hall, lower tier",0,8.25,16.60,10.85,5.70,2.83,5.1,52))
    objs.append(frame(c,"great hall, upper tier",0,8.25,9.95,4.0,7.70,9.40,5,True))
    objs.append(roof(c,"great hall, upper tier",0,8.25,12.75,6.80,9.57,2.23,3.98,45))
    for sign,name in [(-1,"western wing"),(1,"eastern wing")]:
        x=sign*10.5
        objs.append(frame(c,name,x,8.75,6.65,5.9,1.58,4.43,4))
        objs.append(roof(c,name,x,8.75,8.55,8.20,4.62,2.01,2.85,29))
    return objs
