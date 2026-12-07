import { createSculptures } from "./sculptures";

const particleVertex = `
precision highp float;
attribute vec3 aShape;
attribute vec3 aScatter;
attribute vec3 aGrain;
uniform vec2 uScale;
uniform float uFrame, uTime, uPixel, uShape, uGather, uOpacity;
varying vec3 vTint;
varying float vLight, vFlare;
void main() {
  vec3 grain = fract(aGrain);
  float light = 0.14 + 0.86 * pow(grain.y, 1.5);
  float glint = pow(grain.y, 9.0);
  vec2 pos;
  float size;
  float aqua = smoothstep(25.0, 164.0, uFrame);
  vec3 pearl = vec3(0.87, 0.94, 0.90);
  vec3 tide = mix(vec3(0.52, 0.78, 0.74), vec3(0.24, 0.85, 0.82), aqua);
  vTint = mix(tide, pearl, grain.z * grain.z);
  vFlare = 0.0;
  if (uShape < -0.5) {
    pos = (grain.xz * 2.0 - 1.0) * 1.08;
    pos.x += 0.018 * sin(uFrame * 0.012 + grain.y * 5.0);
    pos.y += uFrame * 0.0003 * (0.5 - grain.x);
    size = 1.5 + 2.5 * glint;
    vLight = (0.067 + 0.24 * glint) * (0.8 + 0.2 * sin(grain.x * 21.0 + uTime));
    if (aGrain.x > 1.0) {
      float side = aGrain.x > 2.0 ? 1.0 : -1.0;
      float arrival = side < 0.0 ? smoothstep(157.0, 181.0, uFrame) : smoothstep(173.0, 195.0, uFrame);
      float launch = pow(smoothstep(195.0, 210.0, uFrame), 1.75);
      float opening = 1.0 - smoothstep(1.0, 47.0, uFrame);
      vec2 orbit = vec2(side * (0.42 + 0.31 * opening), side * 0.025 + sin(uFrame * 0.032 + side) * 0.14);
      vec2 meeting = vec2(-0.43 + side * 0.022, 0.25 + side * 0.019);
      vec2 path = mix(orbit, meeting, arrival);
      path += vec2(0.0, sin(arrival * 3.14159) * 0.18 * side);
      path = mix(path, vec2(-0.024, 0.016), launch);
      path.y += sin(launch * 3.14159) * 0.035;
      pos = path * uScale + vec2(0.0, 0.15);
      size = 9.0 + 3.0 * opening + 6.0 * arrival + 4.0 * launch;
      vLight = 0.40 + 0.32 * opening + 0.42 * arrival;
      vFlare = 1.0;
      vTint = mix(pearl, vec3(0.42, 0.94, 0.85), 0.5 + 0.5 * side);
    }
  } else {
    float gather = smoothstep(0.0, 0.82, clamp(uGather - 0.18 * grain.z, 0.0, 1.0));
    vec3 p = aShape;
    if (uShape > 1.5 && uShape < 2.5) {
      float flap = 0.17 + 0.17 * sin(uTime * 1.7 + uFrame * 0.16);
      p.z += abs(p.x) * sin(flap);
      p.x *= cos(flap);
    }
    float angle = 0.085 * sin(uTime * 0.3 + uFrame * 0.035);
    if (uShape > 2.5 && uShape < 3.5) angle *= 2.1;
    p.xz = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * p.xz;
    // Strands curl around their final positions as the diffuse cloud settles.
    float twist = (1.0 - gather) * (2.0 + grain.x);
    vec3 cloud = aScatter;
    cloud.xy = mat2(cos(twist), -sin(twist), sin(twist), cos(twist)) * cloud.xy;
    p = mix(cloud, p, gather);
    float perspective = 1.0 / (1.0 - 0.16 * p.z);
    pos = p.xy * uScale * perspective + vec2(0.0, 0.15);
    size = (2.0 + 2.2 * grain.y + 6.4 * glint) * (0.86 + 0.14 * perspective);
    vLight = uOpacity * light * (0.46 + 0.54 * gather) * (0.77 + 0.23 * sin(uTime * 1.35 + grain.x * 30.0));
    float prominence = 0.5 + 0.5 * cos(atan(p.y, p.x) * 6.0 + 2.3 * p.y - 1.15 * p.z);
    size *= 0.97 + 0.23 * prominence;
    vLight *= 1.06 + 0.46 * prominence;
    if (uShape < 0.5 || abs(uShape - 2.0) < 0.5 || uShape > 3.5) {
      float heat = 1.0 - smoothstep(0.015, 0.26, length(aShape.xy - vec2(-0.024, 0.016)));
      size *= 1.0 + 0.31 * heat;
      vTint = mix(vTint, pearl, heat);
    }
    vFlare = smoothstep(0.992, 1.0, grain.y) * gather;
  }
  gl_Position = vec4(pos, 0.0, 1.0);
  gl_PointSize = max(1.0, size * uPixel);
}
`;

const particleFragment = `
precision mediump float;
varying vec3 vTint;
varying float vLight, vFlare;
void main() {
  vec2 xy = gl_PointCoord * 2.0 - 1.0;
  float r = dot(xy, xy);
  float kernel = exp(-8.5 * r) + 0.15 * exp(-2.8 * r);
  float flare = exp(-abs(xy.x * xy.y) * 68.0) * exp(-3.5 * r);
  float alpha = (kernel + flare * vFlare * 0.46) * (1.0 - smoothstep(0.6, 1.0, r)) * vLight;
  gl_FragColor = vec4(vTint * alpha, alpha);
}
`;

const waveVertex = `
precision highp float;
attribute vec2 aPlane;
uniform float uFrame, uTime;
varying vec2 vPlane;
varying float vSlope;
void main() {
  float d = aPlane.y;
  float x = aPlane.x;
  float t = uFrame * 0.025 + uTime * 0.10;
  float rise = smoothstep(0.0, 81.0, uFrame);
  float last = smoothstep(161.0, 210.0, uFrame);
  float horizon = mix(0.015, -0.27, rise) + 0.11 * last;
  float flow = x * 3.6 + d * 8.5 + 1.22 * sin(x * 1.8 - d * 3.4 + t * 0.72);
  float swell = (0.50 * sin(flow - t) + 0.25 * cos(x * 7.5 - d * 4.8 + t * 0.64)
                + 0.11 * sin(x * 15.0 + d * 12.0 + t * 0.32));
  float basin = 0.106 * x * x - 0.07 * cos(x * 2.58);
  float side = 0.075 + 0.215 * pow(abs(x), 0.9);
  float y = horizon + basin + swell * side - pow(d, 1.48) * 1.03
          + 0.049 * cos(x * 1.6 - d * 5.8 + t * 0.5);
  gl_Position = vec4(x, y, 0.0, 1.0);
  vPlane = aPlane;
  vSlope = swell;
}
`;

const waveFragment = `
precision highp float;
varying vec2 vPlane;
varying float vSlope;
uniform float uFrame, uTime;
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec4 v = vec4(dot(i, vec2(127.1,311.7))) + vec4(0.0,127.1,311.7,438.8);
  v = fract(sin(v) * 43758.545);
  return mix(mix(v.x, v.y, f.x), mix(v.z, v.w, f.x), f.y);
}
void main() {
  float x = vPlane.x, d = vPlane.y;
  float t = uFrame * 0.025 + uTime * 0.10;
  vec2 field = vec2(4.4 * x - 3.3 * d, 2.4 * d) + vec2(t * 0.07, -t * 0.035);
  float fold = noise2(field + 1.25 * noise2(field * 1.7));
  float torn = noise2(vec2(x * 21.0 + 3.0 * fold, d * 1.9 + t * 0.13));
  float coast = d * (1.0 + 0.47 * sin(x * 2.36 + t * 0.45)) + 0.08 * fold;
  float edge = exp(-d * 83.0);
  float vein = pow(0.5 + 0.5 * cos(coast * 39.0 + 5.0 * fold), 10.0);
  float hair = pow(0.5 + 0.5 * sin(coast * 392.0 + 6.0 * fold + torn * 3.0), 7.0);
  float fleece = noise2(field * vec2(11.0, 3.2) + 1.9 * fold);
  float shore = exp(-abs(coast - 0.14 - 0.12 * sin(x * 2.2 + t)) * 87.0);
  float smoke = 0.15 + 0.47 * torn * fleece + (vein + hair * 0.14) * (0.09 + 0.29 * torn);
  float opacity = (smoke + 0.41 * edge + shore * 0.7) * (1.0 - smoothstep(0.24, 1.0, d))
                * (0.52 + 0.5 * fold) * (0.81 + 0.2 * vSlope);
  vec3 base = mix(vec3(0.27, 0.56, 0.56), vec3(0.12, 0.62, 0.58), smoothstep(15.0, 182.0, uFrame));
  vec3 tint = mix(base, vec3(0.66, 0.93, 0.86), (0.41 * edge + 0.43 * shore + 0.15 * vein));
  gl_FragColor = vec4(tint * opacity, opacity);

}
`;

const passages = [
  { enter: 30, hold: 49, release: 51, leave: 59 },
  { enter: 58, hold: 73, release: 90, leave: 99 },
  { enter: 108, hold: 128, release: 146, leave: 155 },
  { enter: 157, hold: 168, release: 173, leave: 181 },
  { enter: 188, hold: 209, release: 212, leave: 214 },
];

function fraction(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

function buildProgram(gl: WebGLRenderingContext, vertexSource: string, fragmentSource: string) {
  const program = gl.createProgram();
  if (!program) throw new Error("WebGL program allocation failed");
  const shaders: WebGLShader[] = [];
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("WebGL shader allocation failed");
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "Shader compilation failed");
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "Shader linking failed");
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  } finally {
    shaders.forEach(shader => gl.deleteShader(shader));
  }
}

function createWaterGrid() {
  const columns = 128, rows = 66;
  const plane = new Float32Array((columns + 1) * (rows + 1) * 2);
  const indices = new Uint16Array(columns * rows * 6);
  let vertex = 0, index = 0;
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= columns; x++) {
      plane[vertex++] = x / columns * 2 - 1;
      plane[vertex++] = y / rows;
      if (x === columns || y === rows) continue;
      const a = y * (columns + 1) + x;
      const b = a + columns + 1;
      indices.set([a, b, a + 1, a + 1, b, b + 1], index);
      index += 6;
    }
  }
  return { plane, indices };
}

export function createParticleScene(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, depth: false, stencil: false, antialias: false, premultipliedAlpha: true });
  if (!gl) throw new Error("WebGL is unavailable");

  const programs: WebGLProgram[] = [];
  const buffers: WebGLBuffer[] = [];
  function dispose() {
    buffers.forEach(buffer => gl!.deleteBuffer(buffer));
    programs.forEach(program => gl!.deleteProgram(program));
    buffers.length = 0;
    programs.length = 0;
  }

  try {
    const particles = buildProgram(gl, particleVertex, particleFragment);
    programs.push(particles);
    const waves = buildProgram(gl, waveVertex, waveFragment);
    programs.push(waves);
    const vertexBuffer = (array: Float32Array | Uint16Array, element = false) => {
      const buffer = gl.createBuffer();
      if (!buffer) throw new Error("WebGL buffer allocation failed");
      buffers.push(buffer);
      const target = element ? gl.ELEMENT_ARRAY_BUFFER : gl.ARRAY_BUFFER;
      gl.bindBuffer(target, buffer);
      gl.bufferData(target, array, gl.STATIC_DRAW);
      return buffer;
    };
    const count = canvas.clientWidth < 640 ? 4400 : 6800;
    const { grains, shapes, scatter } = createSculptures(count);
    grains[0] = 1.5;
    grains[3] = 2.5;
    const targets = shapes.map(shape => vertexBuffer(shape));
    const random = vertexBuffer(grains);
    const cloud = vertexBuffer(scatter);
    const water = createWaterGrid();
    const plane = vertexBuffer(water.plane);
    const triangles = vertexBuffer(water.indices, true);
    const shapeLocation = gl.getAttribLocation(particles, "aShape");
    const scatterLocation = gl.getAttribLocation(particles, "aScatter");
    const grainLocation = gl.getAttribLocation(particles, "aGrain");
    const planeLocation = gl.getAttribLocation(waves, "aPlane");
    const particleUniform = (key: string) => gl.getUniformLocation(particles, key);
    const scale = particleUniform("uScale"), pixel = particleUniform("uPixel");
    const shape = particleUniform("uShape"), gather = particleUniform("uGather"), opacity = particleUniform("uOpacity");
    const frame = particleUniform("uFrame"), time = particleUniform("uTime");
    const waveFrame = gl.getUniformLocation(waves, "uFrame"), waveTime = gl.getUniformLocation(waves, "uTime");
    const attribute = (buffer: WebGLBuffer, position: number, size: number) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, size, gl.FLOAT, false, 0, 0);
    };
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    function draw(progress: number, phase: number, pixelRatio = window.devicePixelRatio || 1) {
      if (programs.length === 0 || !gl) return;
      const width = Math.max(1, canvas.clientWidth);
      const height = Math.max(1, canvas.clientHeight);
      const density = Math.min(2, Math.max(0.5, pixelRatio), 2200 / Math.max(width, height));
      const w = Math.round(width * density), h = Math.round(height * density);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const current = Math.min(1, Math.max(0, progress)) * 210;
      gl.useProgram(waves);
      attribute(plane, planeLocation, 2);
      gl.uniform1f(waveFrame, current);
      gl.uniform1f(waveTime, phase);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, triangles);
      gl.drawElements(gl.TRIANGLES, water.indices.length, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(planeLocation);

      const extent = Math.min(width * (width < height ? 0.407 : 0.288), height * 0.405);
      gl.useProgram(particles);
      gl.uniform2f(scale, 2 * extent / width, 2 * extent / height);
      gl.uniform1f(frame, current);
      gl.uniform1f(time, phase);
      gl.uniform1f(pixel, density * Math.min(1.65, Math.max(0.74, Math.min(width, height) / 630)));
      attribute(cloud, scatterLocation, 3);
      attribute(random, grainLocation, 3);
      attribute(targets[0], shapeLocation, 3);
      gl.uniform1f(shape, -1);
      gl.drawArrays(gl.POINTS, 0, 310);

      const stage = passages.findIndex(p => current >= p.enter && current <= p.leave);
      if (stage >= 0) {
        const p = passages[stage];
        const forming = fraction(current, p.enter, p.hold);
        const dissolving = fraction(current, p.release, p.leave);
        gl.uniform1f(shape, stage);
        gl.uniform1f(gather, forming * (1 - dissolving));
        gl.uniform1f(opacity, Math.min(1, forming * 2.7, (1 - dissolving) * 2.15));
        attribute(targets[stage], shapeLocation, 3);
        gl.drawArrays(gl.POINTS, 0, count);
      }
      // The following pass draws indexed terrain with a different vertex count.
      for (const location of [shapeLocation, scatterLocation, grainLocation]) gl.disableVertexAttribArray(location);
    }
    return { draw, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
