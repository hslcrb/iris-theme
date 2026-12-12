"""Produce actual Blender camera-pose evidence; the live WebGL sky is separate."""
import bpy
import math
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
out=root/"docs/images/development"
out.mkdir(parents=True,exist_ok=True)
scene=bpy.context.scene
scene.render.engine="CYCLES"
scene.cycles.device="CPU"
scene.cycles.samples=16
scene.cycles.use_denoising=True
scene.render.resolution_x=720
scene.render.resolution_y=406
scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.threads_mode="FIXED"
scene.render.threads=4
scene.camera.data.sensor_fit="VERTICAL"
scene.camera.data.sensor_height=24
sensor=bpy.data.objects["Field sensor"]
def pose(name,pos,target,fov,show_sensor):
    def xyz(p):return Vector((p[0],-p[2],p[1]))
    for ob in sensor.children_recursive:ob.hide_render=not show_sensor
    scene.camera.location=xyz(pos)
    scene.camera.rotation_euler=(xyz(target)-scene.camera.location).to_track_quat("-Z","Y").to_euler()
    scene.camera.data.lens=24/(2*math.tan(math.radians(fov/2)))
    scene.render.filepath=str(out/("levitating-ecosystem-"+name+"-2026-12-05.png"))
    bpy.ops.render.render(write_still=True)
pose("hero",(0,2.55,10.4),(0,.65,0),43,False)
pose("ground",(-.32,2.5,3.35),(.2,1.65,-1.8),53,True)
