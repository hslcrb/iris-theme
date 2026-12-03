// Original atmosphere and particle shaders for the continuous Blender world.
export const seasonsSkyVertex = /* glsl */ `
varying vec3 vDirection;
void main() {
  vDirection = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const seasonsSkyFragment = /* glsl */ `
uniform float uTime;
uniform float uNight;
uniform float uWinter;
uniform float uAutumn;
varying vec3 vDirection;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p) {
  float n=0., a=.5;
  for(int i=0;i<4;i++){n+=noise(p)*a;p=mat2(.8,-.6,.6,.8)*p*2.03+14.7;a*=.49;}
  return n;
}
void main() {
  vec3 d=normalize(vDirection);
  float h=max(d.y,0.);
  vec2 a=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)));
  vec3 dayHorizon=mix(vec3(.72,.84,.86),vec3(.86,.89,.91),uWinter);
  dayHorizon=mix(dayHorizon,vec3(.94,.76,.58),uAutumn*.50);
  vec3 dayTop=mix(vec3(.24,.51,.68),vec3(.58,.68,.76),uWinter);
  vec3 day=mix(dayHorizon,dayTop,smoothstep(-.04,.90,h));
  vec3 night=mix(vec3(.115,.145,.205),vec3(.007,.014,.044),smoothstep(-.03,.55,h));
  vec3 color=mix(day,night,uNight);
  vec2 cloudUv=vec2(a.x*2.6+uTime*.0007,a.y*6.5);
  float clouds=smoothstep(.50,.76,fbm(cloudUv));
  clouds*=smoothstep(.04,.19,h)*(1.-smoothstep(.55,.95,h));
  color=mix(color,mix(vec3(.92,.94,.96),vec3(.105,.135,.21),uNight),clouds*.55);
  float axis=a.y-a.x*.39-.34;
  float band=exp(-pow(axis/.115,2.))*smoothstep(.06,.33,h);
  float wisps=fbm(a*vec2(11.,22.));
  float dust=fbm(a*vec2(23.,39.)+27.);
  color+=uNight*band*(.15+wisps*.85)*(1.-smoothstep(.49,.72,dust)*.75)*vec3(.16,.19,.29);
  vec2 s=a*280., cell=floor(s);
  float seed=hash(cell);
  float dist=length(fract(s)-vec2(hash(cell+8.),hash(cell+42.)));
  float star=(1.-smoothstep(.018,.080,dist))*step(.975,seed);
  float dustStar=(1.-smoothstep(.012,.035,dist))*step(.82,seed)*band;
  float twinkle=.83+.17*sin(uTime*.5+seed*318.);
  color+=uNight*(star+ dustStar*.35)*smoothstep(.04,.25,h)*twinkle*vec3(.72,.82,1.);
  color+=(hash(gl_FragCoord.xy)-.5)/510.;
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
}`;

export const seasonsOceanVertex = /* glsl */ `
uniform float uTime;
varying vec3 vWorld;
varying vec3 vSurfaceNormal;
void main() {
  vec3 p=position;
  p.z+=sin(p.x*.035+uTime*.22)*.32+sin(p.y*.045-uTime*.19)*.22;
  vec4 world=modelMatrix*vec4(p,1.);
  vWorld=world.xyz;
  vSurfaceNormal=normalize(mat3(modelMatrix)*vec3(-.011*cos(p.x*.035+uTime*.22),-.010*cos(p.y*.045-uTime*.19),1.));
  gl_Position=projectionMatrix*viewMatrix*world;
}`;

export const seasonsOceanFragment = /* glsl */ `
uniform float uTime;
uniform float uNight;
uniform vec3 uFogColor;
varying vec3 vWorld;
varying vec3 vSurfaceNormal;
void main() {
  vec3 eye=normalize(cameraPosition-vWorld);
  float fresnel=pow(1.-max(dot(eye,vSurfaceNormal),0.),3.);
  vec3 deep=mix(vec3(.075,.30,.37),vec3(.006,.025,.050),uNight);
  vec3 pale=mix(vec3(.53,.72,.74),vec3(.12,.17,.27),uNight);
  vec3 color=mix(deep,pale,fresnel*.8);
  float ripples=sin(vWorld.x*.43+vWorld.z*.17+uTime*.8)*sin(vWorld.z*.30-uTime*.3);
  float reflection=exp(-pow(vWorld.x/65.,2.))*smoothstep(-1600.,-450.,vWorld.z);
  color+=vec3(.5,.43,.32)*(1.-uNight*.30)*reflection*pow(max(ripples,0.),8.)*.46;
  float distanceToEye=length(cameraPosition-vWorld);
  color=mix(color,uFogColor,1.-exp(-distanceToEye*.00072));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`;

export const seasonsParticleVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
uniform float uWinter;
attribute float aSeed;
varying float vSeed;
void main() {
  vec3 p=position;
  float speed=mix(.30,1.25,uWinter)+aSeed*.7;
  p.y=mod(p.y-uTime*speed+24.,24.)-4.;
  p.x+=sin(uTime*.30+aSeed*55.)*(.8+uWinter*.4);
  p.z+=cos(uTime*.22+aSeed*93.)*.7;
  vec4 viewPosition=modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp((38.+aSeed*52.)/max(2.,-viewPosition.z),1.3,6.)*uPixelRatio;
  gl_Position=projectionMatrix*viewPosition;
  vSeed=aSeed;
}`;

export const seasonsParticleFragment = /* glsl */ `
uniform float uWinter;
uniform float uSpring;
uniform float uAutumn;
uniform float uNight;
varying float vSeed;
void main() {
  vec2 uv=gl_PointCoord-.5;
  float radius=length(uv)*2.;
  float alpha=(1.-smoothstep(.22,1.,radius))*.82;
  float visibility=max(uWinter,max(uSpring*.6,uAutumn*.5));
  vec3 color=mix(vec3(.98,.99,1.),vec3(1.,.72,.77),uSpring);
  color=mix(color,vec3(.88,.39,.13),uAutumn);
  color=mix(color,color*vec3(.7,.8,1.),uNight*.32);
  gl_FragColor=vec4(color,alpha*visibility);
  #include <colorspace_fragment>
}`;

export const seasonsMoonFragment = /* glsl */ `
varying vec3 vNormal;
float noise(vec3 p) { return fract(sin(dot(p,vec3(17.1,31.7,7.3)))*43758.54); }
void main() {
  vec3 n=normalize(vNormal);
  float craters=.5+.5*sin(n.x*36.+sin(n.y*23.))*sin(n.z*29.+n.y*13.);
  float maria=.5+.5*sin(n.x*8.+sin(n.z*9.))*sin(n.y*7.);
  float shade=.72+.28*max(dot(n,normalize(vec3(-.4,.5,1.))),0.);
  vec3 color=vec3(.86,.91,1.)*(shade-craters*.075-maria*.12);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`;
