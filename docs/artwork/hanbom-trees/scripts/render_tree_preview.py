from pathlib import Path
import bpy,math
from mathutils import Vector
ROOT=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'hanbom-trees.blend'))
for o in bpy.data.objects:
 o.hide_set(False);o.hide_render=False
positions={'Hanbom Tree Small 02 Original':(-5,0),'Hanbom Tree Small 02 Web LOD':(-1.8,0),'Hanbom Pine Sapling Medium Original':(2.2,0),'Hanbom Pine Sapling Medium Web LOD':(6,0)}
for name,(x,y) in positions.items():
 col=bpy.data.collections[name]
 scale=1 if 'Tree Small' in name else .72
 for o in col.objects:o.location.x+=x;o.location.y+=y;o.scale*=scale
bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,-.15));floor=bpy.context.object
mat=bpy.data.materials.new('Preview ground');mat.diffuse_color=(.18,.22,.23,1);mat.use_nodes=True;mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.18,.22,.23,1);floor.data.materials.append(mat)
world=bpy.context.scene.world or bpy.data.worlds.new('Studio');bpy.context.scene.world=world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(.55,.62,.7,1);world.node_tree.nodes['Background'].inputs[1].default_value=.8
bpy.ops.object.light_add(type='AREA',location=(-3,-6,12));bpy.context.object.data.energy=1800;bpy.context.object.data.shape='DISK';bpy.context.object.data.size=8
bpy.ops.object.camera_add(location=(11,-22,9));camera=bpy.context.object;camera.rotation_euler=(Vector((.3,0,2.3))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=18;bpy.context.scene.camera=camera
scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=False;scene.render.resolution_x=1440;scene.render.resolution_y=720;scene.render.resolution_percentage=100;scene.view_settings.view_transform='AgX';scene.render.image_settings.file_format='PNG';scene.render.filepath=str(ROOT/'preview.png');bpy.ops.render.render(write_still=True)
