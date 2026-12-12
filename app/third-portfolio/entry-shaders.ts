// Shader mathematics adapted from the two owner-selected 21st.dev components.
// designali-in / shader-animation (demo 5625) and xordev / atc-shader (demo 6769).
// See THIRD-PARTY-NOTICES.md for provenance and license boundaries.
export const vertexSource = `#version 300 es
layout(location=0) in vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

export const fragmentSource = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform vec2 u_res;
uniform float u_time;
uniform float u_open;

// Original concentric colour-channel ripple, with a finite denominator.
vec3 ripple(vec2 fc) {
    vec2 uv = (fc * 2.0 - u_res) / min(u_res.x, u_res.y);
    float t = (1.0 + u_time * 3.0) * 0.05;
    vec3 color = vec3(0.0);
    for (int j = 0; j < 3; j++) {
        for (int i = 0; i < 5; i++) {
            float wave = fract(t - 0.01 * float(j) + float(i) * 0.01) * 5.0;
            float gap = abs(wave - length(uv) + mod(uv.x + uv.y, 0.2));
            color[j] += 0.002 * float(i * i) / max(gap, 0.0005);
        }
    }
    return clamp(color, 0.0, 1.0);
}

// ATC ray accumulation from the retrieved WebGL2 component.
vec3 atc(vec2 fc) {
    vec3 FC = vec3(fc, 0.0);
    vec3 r = vec3(u_res, max(u_res.x, u_res.y));
    vec3 direction = normalize(FC * 2.0 - r.xyy);
    vec3 p = vec3(0.0);
    vec3 v = vec3(1.0, 2.0, 6.0);
    vec3 o = vec3(0.0);
    float z = 1.0, d = 1.0, f = 1.0;
    float t = max(0.0, u_time - 1.35);
    for (int i = 0; i < 50; i++) {
        p = z * direction;
        vec4 m = cos((p + sin(p)).y * 0.4 + vec4(0.0, 33.0, 11.0, 0.0));
        p.xz = mat2(m) * p.xz;
        p.x += t / 0.2;
        f = 2.0 + d / exp(clamp(p.y * 0.2, -60.0, 60.0));
        d = max(length(cos(p / v) * v + v.zxx / 7.0) / f, 0.0001);
        z += d;
        o += (cos((p.x + z + v) * 0.1) + 1.0) / d / f / z;
    }
    return tanh(0.2 * o);
}

void main() {
    vec2 fc = gl_FragCoord.xy;
    float radius = length((fc * 2.0 - u_res) / min(u_res.x, u_res.y));
    float corner = length(u_res / min(u_res.x, u_res.y));
    // The feathered iris opens past every corner, even on portrait screens.
    float edge = u_open * (corner + 0.24);
    float blend = u_open <= 0.0 ? 0.0 :
        (u_open >= 1.0 ? 1.0 : 1.0 - smoothstep(edge - 0.11, edge + 0.11, radius));
    if (blend <= 0.0) fragColor = vec4(ripple(fc), 1.0);
    else if (blend >= 1.0) fragColor = vec4(atc(fc), 1.0);
    else fragColor = vec4(mix(ripple(fc), atc(fc), blend), 1.0);
}
`;
