// A local optional WebGL distortion pass. The CSS photo remains the fallback.
const vertex = 'attribute vec2 a; varying vec2 v; void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const fragment = `precision mediump float; varying vec2 v; uniform sampler2D photo; uniform vec2 crop; uniform float phase;
void main(){vec2 p=(v-.5)*crop+.5;float wave=sin(p.y*7.+phase*2.4)*sin(p.x*4.-phase*1.4);p.x+=wave*.012;p.y+=sin(p.x*5.+phase*2.)*.007;
vec3 c=texture2D(photo,clamp(p,0.,1.)).rgb;gl_FragColor=vec4(mix(c,vec3(.96,.82,.79),.08),1.);}`;
export function createCloudPass(canvas:HTMLCanvasElement,src:string,notify:()=>void){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});
 if(!gl)return null;
 const compile=(type:number,source:string)=>{const s=gl.createShader(type);if(!s)return null;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;};
 const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
 if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return null;}
 const program=gl.createProgram(),buffer=gl.createBuffer(),texture=gl.createTexture();
 if(!program||!buffer||!texture){gl.deleteShader(vs);gl.deleteShader(fs);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);if(texture)gl.deleteTexture(texture);return null;}
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteBuffer(buffer);gl.deleteTexture(texture);return null;}
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.uniform1i(gl.getUniformLocation(program,'photo'),0);
 const crop=gl.getUniformLocation(program,'crop'),phase=gl.getUniformLocation(program,'phase');
 let disposed=false,ready=false;const image=new Image();image.crossOrigin='anonymous';
 image.onload=()=>{if(disposed)return;try{gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);ready=gl.getError()===gl.NO_ERROR;notify();}catch{ready=false;}};
 image.src=src;
 return {draw(p:number,w:number,h:number){
  if(!ready||disposed||gl.isContextLost()||w<2||h<2)return false;
  const dpr=Math.min(window.devicePixelRatio||1,1.5),cw=Math.min(1600,Math.round(w*dpr)),ch=Math.max(1,Math.round(cw*h/w));
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
  const aspect=w/h,ratio=image.naturalWidth/image.naturalHeight;
  gl.viewport(0,0,cw,ch);gl.uniform2f(crop,Math.min(1,aspect/ratio),Math.min(1,ratio/aspect));gl.uniform1f(phase,p);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return true;
 },dispose(){disposed=true;image.onload=null;gl.deleteBuffer(buffer);gl.deleteTexture(texture);gl.deleteProgram(program);}};
}
