"""Import the original Hanbom CC0 tree derivatives and create editable web LODs.
Run from iris-theme: blender -b --python docs/artwork/hanbom-trees/scripts/build_tree_library.py
Original assets are never overwritten. Source geometry, UVs and PBR maps are retained.
"""
from pathlib import Path
import bpy, json, hashlib, math, bmesh
from mathutils import Vector
ROOT=Path(__file__).resolve().parents[1]
WEB=ROOT.parents[2]/'public/third-portfolio/seasons'
WEB.mkdir(parents=True,exist_ok=True)
SOURCES=[
 {'key':'broadleaf','file':'polyhaven-tree-small-02.glb','name':'Tree Small 02','url':'https://polyhaven.com/a/tree_small_02','author':'Rico Cilliers','web':'hanbom-tree.glb','ratio':.245,'bark':'trunk'},
 {'key':'pine','file':'polyhaven-pine-sapling.glb','name':'Pine Sapling Medium','url':'https://polyhaven.com/a/pine_sapling_medium','author':'Rico Cilliers / Rob Tuytel','web':'hanbom-pine.glb','ratio':.25,'bark':'bark'},
]
bpy.context.preferences.filepaths.save_version=0
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
for c in list(bpy.data.collections):
 if c.name!='Collection':bpy.data.collections.remove(c)
records=[]
for s in SOURCES:
 before=set(bpy.data.objects)
 bpy.ops.import_scene.gltf(filepath=str(ROOT/'assets/trees'/s['file']))
 objects=sorted(set(bpy.data.objects)-before,key=lambda o:o.name)
 meshes=[o for o in objects if o.type=='MESH']
 collection=bpy.data.collections.new('Hanbom '+s['name']+' Original');bpy.context.scene.collection.children.link(collection)
 for o in objects:
  for c in list(o.users_collection):c.objects.unlink(o)
  collection.objects.link(o)
 verts=[o.matrix_world@v.co for o in meshes for v in o.data.vertices]
 lo=Vector(tuple(min(v[i] for v in verts) for i in range(3)));hi=Vector(tuple(max(v[i] for v in verts) for i in range(3)))
 bark=[o for o in meshes if any(s['bark'] in m.name.lower() for m in o.data.materials if m)]
 rootverts=[o.matrix_world@v.co for o in bark for v in o.data.vertices]
 low=min(v.z for v in rootverts);contact=[v for v in rootverts if v.z<=low+.02]
 anchor=Vector(((min(v.x for v in contact)+max(v.x for v in contact))/2,(min(v.y for v in contact)+max(v.y for v in contact))/2,low))
 collection.asset_mark();collection.asset_data.description=s['name']+' / Poly Haven CC0. Exact Hanbom runtime geometry with packed textures.';collection.asset_data.author=s['author']
 for t in ['CC0','Hanbom','tree','original']:collection.asset_data.tags.new(t)
 lodcol=bpy.data.collections.new('Hanbom '+s['name']+' Web LOD');bpy.context.scene.collection.children.link(lodcol)
 web=[]
 for original in meshes:
  o=original.copy();o.data=original.data.copy();o.name='Hanbom_'+s['key']+'_'+original.name;lodcol.objects.link(o)
  bpy.context.view_layer.objects.active=o;o.select_set(True)
  names=' '.join(m.name for m in o.data.materials if m)
  if s['key']=='pine':
   # Collapsing UV-cutout cards distorts their silhouettes. Thin complete disconnected
   # needle-card islands instead and retain every vertex and UV of the kept islands.
   if 'twig' in names:
    parents=list(range(len(o.data.vertices)))
    def find(i):
     while parents[i]!=i:parents[i]=parents[parents[i]];i=parents[i]
     return i
    for edge in o.data.edges:
     a,b=map(find,edge.vertices);parents[b]=a
    groups={}
    for i in range(len(parents)):groups.setdefault(find(i),[]).append(i)
    roots=sorted(groups)
    kept={r for i,r in enumerate(roots) if i%6==0}
    bm=bmesh.new();bm.from_mesh(o.data);bm.verts.ensure_lookup_table()
    remove=[bm.verts[i] for i in range(len(parents)) if find(i) not in kept]
    bmesh.ops.delete(bm,geom=remove,context='VERTS');bm.to_mesh(o.data);bm.free();o.data.update()
   # The bark and dead branch geometry are untouched: collapsing bark produced
   # large triangular membranes in the inspected candidate.
  else:
   modifier=o.modifiers.new('Web LOD reduction','DECIMATE');modifier.ratio=s['ratio'];modifier.use_collapse_triangulate=True
   bpy.ops.object.modifier_apply(modifier=modifier.name)
  web.append(o);o.select_set(False)
 lodcol.asset_mark();lodcol.asset_data.description='Web LOD derived in Blender from '+s['name']+'. UVs, embedded textures and material slots preserved.';lodcol.asset_data.author=s['author']
 for t in ['CC0','Hanbom','tree','web','LOD']:lodcol.asset_data.tags.new(t)
 bpy.ops.object.select_all(action='DESELECT')
 for o in web:o.select_set(True)
 bpy.context.view_layer.objects.active=web[0]
 output=WEB/s['web']
 bpy.ops.export_scene.gltf(filepath=str(output),export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_materials='EXPORT',export_image_format='AUTO',export_texcoords=True,export_normals=True)
 def tri_count(items):
  n=0
  for o in items:o.data.calc_loop_triangles();n+=len(o.data.loop_triangles)
  return n
 def digest(p):return {'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
 records.append({'id':s['key'],'name':s['name'],'author':s['author'],'source_url':s['url'],'license':'CC0-1.0','source_project':'https://github.com/hslcrb/reviewthetimes-hanbomhigh','source_commit':'8751da1282f9c52fc10f45722a91c230dcbd2895','source_path':'public/assets/trees/'+s['file'],'original':{'file':'assets/trees/'+s['file'],**digest(ROOT/'assets/trees'/s['file']),'triangles':tri_count(meshes)},'web':{'file':'../../../public/third-portfolio/seasons/'+s['web'],**digest(output),'triangles':tri_count(web),'reduction_ratio':(None if s['key']=='pine' else s['ratio']),'method':('deterministic complete-needle-card island thinning; bark and dead branch geometry preserved' if s['key']=='pine' else 'mesh collapse preserving UVs/materials')},'bounds_blender_z_up':{'min':list(lo),'max':list(hi)},'root_contact_blender_z_up':list(anchor),'root_contact_gltf_y_up':[anchor.x,anchor.z,-anchor.y],'primitive_count':len(meshes),'materials':[m.name for o in meshes for m in o.data.materials if m],'collections':{'original':collection.name,'web':lodcol.name}})
 for o in web:o.hide_set(True)
 # Collection instance origin stays at the original coordinate system. Contact anchor is explicit.
 for o in meshes:o['source_url']=s['url'];o['license']='CC0-1.0'
bpy.ops.file.pack_all()
blend=ROOT/'hanbom-trees.blend';bpy.ops.wm.save_as_mainfile(filepath=str(blend),compress=True)
manifest={'schema':1,'location':'docs/artwork/hanbom-trees in hslcrb/iris-theme','built_with':'Blender '+bpy.app.version_string,'built_on':'2026-12-04','license_url':'https://polyhaven.com/license','coordinate_contract':'Original GLBs use glTF Y-up metres; the Blender library uses Blender Z-up metres. No original geometry or texture file is overwritten. Root-contact offsets are provided separately.','blender_file':{'file':'hanbom-trees.blend','bytes':blend.stat().st_size,'sha256':hashlib.sha256(blend.read_bytes()).hexdigest()},'assets':records}
(ROOT/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('ASSET_LIBRARY_MANIFEST '+json.dumps(manifest))
