"use client";

import { AtlasObject } from "./AtlasObject";
import { useEffect, useRef } from "react";

const columns = 200;
const rows = 185;
const bytesPerVertex = 8;
const yawFrames = [0, 30, 58, 81, 105, 132, 158, 188, 221, 255, 295, 340, 380, 419];
const yawDegrees = [-52, -48, -33, -19, -7, 6, 16, 31, 41, 50, 68, 79, 87, 97];

function yawAt(progress: number) {
  const frame = Math.min(419, Math.max(0, progress * 419));
  const next = yawFrames.findIndex(value => value >= frame);
  if (next <= 0) return yawDegrees[0];
  const fraction = (frame - yawFrames[next - 1]) / (yawFrames[next] - yawFrames[next - 1]);
  return yawDegrees[next - 1] + fraction * (yawDegrees[next] - yawDegrees[next - 1]);
}

// Each vertex contains the cross-section's x/z coordinates and six continuous
// directional material coefficients. Rows run down the sculpture's vertical axis.
function makeSurface() {
  const indices = new Uint16Array((rows - 1) * columns * 6);
  const heights = new Float32Array(rows * columns);
  let index = 0;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const a = y * columns + x;
      heights[a] = y / (rows - 1);
      if (y === rows - 1) continue;
      const b = y * columns + (x + 1) % columns;
      indices.set([a, b, a + columns, b, b + columns, a + columns], index);
      index += 6;
    }
  }
  return {indices, heights};
}

const vertexSource = `
attribute vec2 position;
attribute vec4 coat;
attribute vec2 glaze;
attribute float height;
uniform float angle;
uniform float aspect;
varying float intensity;
varying vec3 surfacePoint;
void main(){
  float phase=clamp((angle+0.907571)/2.60054,0.0,1.0)*3.141593;
  intensity=clamp(coat.x+coat.y*cos(phase)+coat.z*cos(2.0*phase)+coat.w*cos(3.0*phase)
    +glaze.x*cos(4.0*phase)+glaze.y*cos(5.0*phase),0.0,1.0);
  surfacePoint=vec3(position.x, height, position.y);
  vec2 p=position*290.0;
  float x=p.x*cos(angle)+p.y*sin(angle);
  float z=p.y*cos(angle)-p.x*sin(angle);
  gl_Position=vec4(x*2.0/(405.0*aspect),1.0-(36.0+368.0*height)*2.0/405.0,-z/410.0,1.0);
}`;
const fragmentSource = `
precision mediump float;
varying float intensity;
varying vec3 surfacePoint;
uniform float dotPitch;
void main(){
  // The mesh carries broad relief. A rotated ink screen restores the fine
  // alternating dark gaps and pale marks across both shadow and highlight.
  vec2 screen=mat2(.966,-.259,.259,.966)*gl_FragCoord.xy/dotPitch;
  vec2 grid=fract(screen)-.5;
  float thread=sin(dot(surfacePoint,vec3(417.0,511.0,251.0)));
  float radius=.07+.51*sqrt(intensity)+.04*thread;
  float mark=1.0-smoothstep(radius-.075,radius+.055,length(grid));
  float pigment=clamp(.65*intensity+.415*mark-.122,0.0,1.0);
  gl_FragColor=vec4(mix(vec3(.212,.141,.122),vec3(.951,.774,.758),pigment),1.0);
}`;

type Draw = (angle: number) => void;

function canvasSurface(canvas: HTMLCanvasElement, bytes: Int8Array): {draw: Draw; dispose: () => void} | null {
  const gl = canvas.getContext("webgl", {alpha:true,antialias:true,premultipliedAlpha:false});
  if (!gl) return null;
  const shaders: WebGLShader[] = [];
  const buffers: WebGLBuffer[] = [];
  const program = gl.createProgram();
  if (!program) return null;
  const dispose = () => {
    buffers.forEach(buffer => gl.deleteBuffer(buffer));
    shaders.forEach(shader => gl.deleteShader(shader));
    gl.deleteProgram(program);
  };
  for (const [type, code] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type);
    if (!shader) { dispose(); return null; }
    shaders.push(shader);
    gl.shaderSource(shader,code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) { dispose(); return null; }
    gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) { dispose(); return null; }
  gl.useProgram(program);
  const {indices, heights} = makeSurface();
  function upload(target: number, content: Int8Array<ArrayBufferLike> | Float32Array<ArrayBufferLike> | Uint16Array<ArrayBufferLike>) {
    const buffer = gl!.createBuffer();
    if (!buffer) return;
    buffers.push(buffer);
    gl!.bindBuffer(target,buffer);
    gl!.bufferData(target,new Uint8Array(content.buffer,content.byteOffset,content.byteLength),gl!.STATIC_DRAW);
  }
  upload(gl.ARRAY_BUFFER,bytes);
  for (const [name, size, offset] of [["position",2,0],["coat",4,2],["glaze",2,6]] as const) {
    const location = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location,size,gl.BYTE,true,bytesPerVertex,offset);
  }
  upload(gl.ARRAY_BUFFER,heights);
  const h = gl.getAttribLocation(program,"height");
  gl.enableVertexAttribArray(h);
  gl.vertexAttribPointer(h,1,gl.FLOAT,false,0,0);
  upload(gl.ELEMENT_ARRAY_BUFFER,indices);
  gl.enable(gl.DEPTH_TEST);
  const angle=gl.getUniformLocation(program,"angle"), aspect=gl.getUniformLocation(program,"aspect"), pitch=gl.getUniformLocation(program,"dotPitch");
  return {
    draw(yaw) {
      const ratio=Math.min(1.6,window.devicePixelRatio||1);
      const width=Math.max(1,Math.round(canvas.clientWidth*ratio)), height=Math.max(1,Math.round(canvas.clientHeight*ratio));
      if (canvas.width!==width || canvas.height!==height) {canvas.width=width;canvas.height=height;}
      gl.viewport(0,0,width,height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(angle,yaw*Math.PI/180);
      gl.uniform1f(aspect,width/height);
      gl.uniform1f(pitch,Math.max(2.3,height/167));
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    },
    dispose
  };
}

export function Sculpture({progress,active}: {progress:number;active:boolean}) {
  const surface=useRef<HTMLCanvasElement>(null);
  const draw=useRef<Draw | null>(null);
  const angle=useRef(yawDegrees[0]);
  useEffect(() => {
    angle.current=yawAt(progress);
    if (active) draw.current?.(angle.current);
  },[active,progress]);
  useEffect(() => {
    const canvas=surface.current;
    // Keep the existing relief renderer on older WebGL 1 devices.
    if (!canvas || !active || window.WebGL2RenderingContext) return;
    let disposed=false;
    let renderer: ReturnType<typeof canvasSurface>=null;
    const controller=new AbortController();
    const repaint=()=>draw.current?.(angle.current);
    const observer=new ResizeObserver(repaint);
    observer.observe(canvas);
    const build=async()=>{
      try {
        const response=await fetch("/images/scroll-editions/studio/portrait.relief",{signal:controller.signal});
        if (!response.ok) return;
        const data=new Int8Array(await response.arrayBuffer());
        if (disposed || data.length !== rows*columns*bytesPerVertex) return;
        renderer=canvasSurface(canvas,data);
        draw.current=renderer?.draw??null;
        if (renderer) {repaint();canvas.style.opacity="1";}
      } catch { /* The poster keeps the sculpture visible when graphics are unavailable. */ }
    };
    const lost=(event:Event)=>{event.preventDefault();draw.current=null;canvas.style.opacity="0";};
    const restore=()=>{renderer?.dispose();void build();};
    canvas.addEventListener("webglcontextlost",lost);
    canvas.addEventListener("webglcontextrestored",restore);
    void build();
    return ()=>{
      disposed=true;controller.abort();observer.disconnect();draw.current=null;renderer?.dispose();
      canvas.removeEventListener("webglcontextlost",lost);canvas.removeEventListener("webglcontextrestored",restore);
    };
  },[active]);
  return <><AtlasObject subject="portrait" active={active} pose={progress}/><canvas ref={surface} className="le-sculpture" aria-label="Rotating rose-coloured halftone bust"/></>;
}
