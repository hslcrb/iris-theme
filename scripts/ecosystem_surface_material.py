"""Deterministic terrain atlas authoring for the Blender ecosystem asset.

The albedo and tangent-space normals are generated from spherical directional
fields, then packed as PNGs into the .blend and exported as glTF textures.
No external or reference image is used.
"""
from pathlib import Path
import math
import struct
import tempfile
import zlib
import bpy
import numpy as np

def png(path, pixels):
    h, w, channels = pixels.shape
    assert channels == 3
    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xffffffff)
    raw = b"".join(b"\0" + row.tobytes() for row in pixels)
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 6)) + chunk(b"IEND", b""))

def noise(x, y, z, f, seed):
    x, y, z = x*f+seed, y*f+seed*.43, z*f-seed*.29
    ix, iy, iz = np.floor(x), np.floor(y), np.floor(z)
    u, v, w = x-ix, y-iy, z-iz
    u, v, w = [t*t*(3-2*t) for t in (u,v,w)]
    result = np.zeros_like(x)
    for a in (0,1):
        for b in (0,1):
            for c in (0,1):
                h = np.sin((ix+a)*127.1+(iy+b)*311.7+(iz+c)*74.7)*43758.5453
                result += (h-np.floor(h))*(u if a else 1-u)*(v if b else 1-v)*(w if c else 1-w)
    return result

def make_terrain_material():
    width, height = 1024, 512
    theta = np.arange(width,dtype=np.float32)[None,:] / width * (2*math.pi)
    phi = np.arange(height,dtype=np.float32)[:,None] / (height-1) * math.pi
    x = np.sin(phi)*np.cos(theta)
    y = np.cos(phi)*np.ones_like(theta)
    z = np.sin(phi)*np.sin(theta)
    large = noise(x,y,z,5,7)
    medium = noise(x,y,z,17,23)
    detail = noise(x,y,z,53,17)
    grit = noise(x,y,z,132,63)
    fine = noise(x,y,z,251,91)
    mask = y + .27*np.sin(7*x+4*z) + .22*np.cos(9*z-5*y) + .13 + (medium-.5)*.55 + (detail-.5)*.17
    blend = np.clip((mask+.05)/.20,0,1)
    blend = blend*blend*(3-2*blend)
    cracks = np.exp(-np.abs(medium-.46)*27) * (.3+.7*large)
    rock_tone = np.clip(.42*large+.33*medium+.15*detail+.10*fine-.23*cracks,0,1)
    moss_tone = np.clip(.33*large+.30*medium+.17*detail+.12*grit+.08*fine,0,1)
    rock = np.array([38,43,33])+(np.array([190,183,150])-np.array([38,43,33]))*rock_tone[...,None]
    moss = np.array([24,36,10])+(np.array([146,158,56])-np.array([24,36,10]))*moss_tone[...,None]
    color = rock*(1-blend[...,None])+moss*blend[...,None]
    flecks = np.maximum(0,grit-.67)*.75 + (fine-.5)*.12
    color = color*(1+flecks[...,None])
    surface = (.27*medium+.17*detail+.12*grit+.065*fine-.11*cracks)*(1-blend)+(.10*medium+.14*detail+.19*grit+.095*fine)*blend
    dx = (np.roll(surface,-1,axis=1)-np.roll(surface,1,axis=1))*.5
    dy = -np.gradient(surface,axis=0)
    normal = np.stack([-dx*13,-dy*13,np.ones_like(dx)],axis=-1)
    normal /= np.linalg.norm(normal,axis=-1,keepdims=True)
    def load(path,name,noncolor=False):
        image=bpy.data.images.load(str(path),check_existing=False)
        image.name=name
        if noncolor:image.colorspace_settings.name="Non-Color"
        image.pack()
        return image
    with tempfile.TemporaryDirectory(prefix="iris-eco-atlas-") as td:
        base=Path(td)/"terrain-base.png"
        bump=Path(td)/"terrain-normal.png"
        png(base,np.clip(color,0,255).astype(np.uint8))
        png(bump,np.clip((normal*.5+.5)*255,0,255).astype(np.uint8))
        albedo=load(base,"Terrain atlas albedo")
        normals=load(bump,"Terrain atlas normals",True)
    mat=bpy.data.materials.new("Spherical rock and moss atlas")
    mat.use_nodes=True
    nodes=mat.node_tree.nodes
    links=mat.node_tree.links
    bsdf=nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value=.94
    base=nodes.new("ShaderNodeTexImage");base.image=albedo
    normal_tex=nodes.new("ShaderNodeTexImage");normal_tex.image=normals
    normal_map=nodes.new("ShaderNodeNormalMap")
    normal_map.inputs["Strength"].default_value=.8
    links.new(base.outputs["Color"],bsdf.inputs["Base Color"])
    links.new(normal_tex.outputs["Color"],normal_map.inputs["Color"])
    links.new(normal_map.outputs["Normal"],bsdf.inputs["Normal"])
    return mat

def assign_spherical_uv(mesh):
    uv=mesh.uv_layers.new(name="Terrain spherical UV")
    coords=[]
    for v in mesh.vertices:
        x,z,y=v.co.x,-v.co.y,v.co.z
        xx,yy,zz=x/2.6,(y+.23)/1.78,z/2.28
        length=math.sqrt(xx*xx+yy*yy+zz*zz) or 1
        u=(math.atan2(zz,xx)/(2*math.pi))%1
        vv=1-math.acos(max(-1,min(1,yy/length)))/math.pi
        coords.append((u,vv,abs(xx)+abs(zz)<1e-6))
    for polygon in mesh.polygons:
        ids=list(polygon.loop_indices)
        data=[coords[mesh.loops[i].vertex_index] for i in ids]
        nonpoles=[u for u,v,pole in data if not pole]
        seam=bool(nonpoles and max(nonpoles)-min(nonpoles)>.5)
        adjusted=[u+1 if seam and u<.5 else u for u,v,pole in data]
        pole_u=sum(u for u,(_,_,pole) in zip(adjusted,data) if not pole)/max(1,len(nonpoles))
        for i,u,(_,v,pole) in zip(ids,adjusted,data):
            uv.data[i].uv=(pole_u if pole else u,v)
