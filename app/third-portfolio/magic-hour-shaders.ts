// Original shaders for the Blender-authored Into the World landscape.
export const skyVertex = /* glsl */ `
varying vec3 vDirection;
void main() {
    vDirection = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

export const skyFragment = /* glsl */ `
uniform float uTime;
varying vec3 vDirection;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
               mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}
float fbm(vec2 p) {
    float v = 0., a = .5;
    mat2 r = mat2(.8, -.6, .6, .8);
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.03 + 17.1; a *= .49; }
    return v;
}

void main() {
    vec3 d = normalize(vDirection);
    vec2 a = vec2(atan(d.x, -d.z), asin(clamp(d.y, -1., 1.)));
    float elevation = max(d.y, 0.);
    vec3 horizon = vec3(.78, .375, .285);
    vec3 rose = vec3(.29, .16, .30);
    vec3 dusk = vec3(.065, .075, .19);
    vec3 zenith = vec3(.012, .025, .080);
    vec3 sky = mix(horizon, rose, smoothstep(-.015, .20, elevation));
    sky = mix(sky, dusk, smoothstep(.15, .49, elevation));
    sky = mix(sky, zenith, smoothstep(.40, .95, elevation));

    // Scattering around a small setting sun, rather than a large UI-like orb.
    vec3 sunDirection = normalize(vec3(-.64, .105, -1.));
    float sunDistance = length(d - sunDirection);
    sky += vec3(.60, .28, .12) * exp(-sunDistance * 4.8) * .42;
    sky += vec3(.95, .57, .20) * exp(-sunDistance * 35.) * .28;
    sky = mix(sky, vec3(1., .76, .44), (1. - smoothstep(.012, .017, sunDistance)) * .94);

    // High, stretched cloud filaments. Their shaded underside stays transparent.
    vec2 cloudUv = vec2(a.x * 3.1 + uTime * .0014, a.y * 8.0);
    float cloudNoise = fbm(cloudUv + vec2(fbm(cloudUv * 1.8), 0.));
    float cloud = smoothstep(.51, .73, cloudNoise) * smoothstep(.015, .18, d.y);
    cloud *= 1. - smoothstep(.42, .77, d.y);
    vec3 cloudColor = mix(vec3(.20, .14, .28), vec3(.82, .45, .36), pow(1. - elevation, 4.));
    sky = mix(sky, cloudColor, cloud * .57);

    // A softly irregular diagonal stellar river across the actual sky sphere.
    float bandAxis = a.y - a.x * .42 - .35;
    float galaxy = exp(-pow(bandAxis / .11, 2.)) * smoothstep(.09, .43, d.y);
    float wisps = fbm(vec2(a.x * 7.5, a.y * 15.5));
    float dust = fbm(vec2(a.x * 19., a.y * 32.) + 31.);
    float haze = galaxy * (.15 + wisps * .85) * (1. - smoothstep(.55, .74, dust) * .8);
    sky += vec3(.17, .17, .29) * haze * .54;
    sky += vec3(.17, .09, .13) * exp(-pow((bandAxis + .055) / .07, 2.)) * wisps * .18;

    // Deterministic pinpoints avoid texture downloads and stay fixed to the heavens.
    vec2 starUv = a * vec2(280., 280.);
    vec2 starCell = floor(starUv);
    float starSeed = hash(starCell);
    vec2 starCenter = vec2(hash(starCell + 12.), hash(starCell + 77.));
    float starDistance = length(fract(starUv) - starCenter);
    float star = (1. - smoothstep(.025, .09, starDistance)) * step(.976, starSeed);
    float galaxyStar = (1. - smoothstep(.015, .045, starDistance)) * step(.84, starSeed) * galaxy;
    float twinkle = .78 + .22 * sin(uTime * .6 + starSeed * 400.);
    sky += vec3(.67, .73, 1.) * (star + galaxyStar * .32) * smoothstep(.12, .48, d.y) * twinkle;

    // A rare, delicate comet. It crosses the same sky as the stars, with a tapered tail.
    float cometTime = mod(uTime + .7, 27.);
    float cometOn = smoothstep(0., .4, cometTime) * (1. - smoothstep(2.1, 3.0, cometTime));
    vec2 head = vec2(.62, .57) + vec2(-.16, -.075) * cometTime;
    vec2 delta = a - head;
    vec2 direction = normalize(vec2(.16, .075));
    float along = dot(delta, direction);
    float across = abs(delta.x * direction.y - delta.y * direction.x);
    float tail = exp(-across * 1100.) * exp(-max(along, 0.) * 16.) * step(0., along) * (1. - step(.24, along));
    float core = exp(-length(delta) * 950.);
    sky += vec3(.61, .79, 1.) * (tail * .65 + core * 1.1) * cometOn;

    // A barely perceptible film grain breaks up digital color bands.
    sky += (hash(gl_FragCoord.xy) - .5) / 420.;
    gl_FragColor = vec4(max(sky, vec3(0.)), 1.);
    #include <colorspace_fragment>
}`;

export const fireflyVertex = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
attribute float aSeed;
varying float vGlow;
void main() {
    vec3 p = position;
    p.x += sin(uTime * .22 + aSeed * 39.) * .45;
    p.y += sin(uTime * .34 + aSeed * 83.) * .24;
    p.z += cos(uTime * .19 + aSeed * 24.) * .30;
    vGlow = pow(.5 + .5 * sin(uTime * 1.1 + aSeed * 113.), 2.);
    vec4 viewPosition = modelViewMatrix * vec4(p, 1.);
    gl_PointSize = clamp((25. + aSeed * 24.) / -viewPosition.z, 1.4, 5.5) * uPixelRatio;
    gl_Position = projectionMatrix * viewPosition;
}`;

export const fireflyFragment = /* glsl */ `
varying float vGlow;
void main() {
    float radius = length(gl_PointCoord - .5) * 2.;
    float glow = exp(-radius * radius * 5.) * (1. - smoothstep(.65, 1., radius));
    gl_FragColor = vec4(1., .81, .40, glow * (.18 + .72 * vGlow));
    #include <colorspace_fragment>
}`;
