/* eslint-disable @typescript-eslint/no-this-alias -- the standalone animation loop captures its instance for requestAnimationFrame callbacks. */
/* ==========================================================================
   Solensa — Hero · silver venom liquid  (v2 · hairline wires)
   Vanilla JS + WebGL. No dependencies, no build step, no background image.

   WHAT IS DRAWN
   - Liquid particles (CPU, ~1.5k) -> metaball field -> polished silver. They now form only the
     metal band + hoops, and they carry the cursor goo (parts, clings, drags, snaps back).
   - Wires (GPU): ~500 hairline strands in near-parallel bundles + a fine web of ~380 crossing
     wires + ~800 chrome beads. Every wire is a cubic Bezier drawn as a ribbon by a vertex shader
     (growth, spiral whirl, travelling waves, cursor neck, depth of field). Zero CPU per wire.
   - The glass sphere, brushed core, glow, mist and film grain are analytic in the composite shader.

   INTERACTION: cursor = sticky neck + parting goo · click = splat · drag = spin.

   TUNING: see CFG just below. Override with data-* on the <section> (data-wires="1.2") or with
   window.SOLENSA_HERO_CONFIG = { wires: 1.2 } set before this script loads.
   API:  el.__sv.destroy() / el.__sv.seek(seconds)
   ========================================================================== */
(function (g) {
  'use strict';

  var TAU = Math.PI * 2, CAM = 3.6;

  /* ---------- TUNABLE SETTINGS (1 = designed look) ---------- */
  var CFG = {
    wires: 1,       // strand + web density. 1 = ~500 strands, ~380 web wires. 0.6 = lighter, 1.4 = denser
    thickness: 1,   // hairline thickness multiplier (0.7 = finer, 1.4 = bolder)
    brightness: 1,  // wire brightness
    glow: 1,        // volumetric glow behind the sphere + mist (0 = off)
    dof: 1,         // depth-of-field strength (0 = everything sharp)
    pull: 1,        // cursor pull strength on the wires (0 = no neck)
    speed: 1,       // intro speed (1.3 = 30% faster). Total intro at 1 is ~5.3 s
    grain: 1,       // film grain
    waves: 1,       // travelling wave + idle drift amplitude
    liquid: 1       // glossy liquid-chrome 'venom' strands (0 = off, 1 = ~12% of strands, 2 = ~24%; pair 2 with wires:0.5 for a pure liquid look)
  };
  (function (o) { if (o) for (var k in o) if (k in CFG) CFG[k] = +o[k]; })(g.SOLENSA_HERO_CONFIG);

  /* ---------- intro timeline (seconds, before CFG.speed) ---------- */
  var TL = {
    point: 0.05,      // (a) one point of light fades in
    bloom: 0.62,      // (b) glass ball blooms at the exact screen centre + shockwave ring
    bloomDur: 1.15,
    wires: 0.95,      // (c) wires shoot out in staggered bundles (births 0.95 – 2.0 s) ...
    wireDur: 1.5,     //     ... each grows with an ease-out, the whirl unwinds and stops by whirlEnd
    whirlEnd: 3.7,
    web: 2.1,         //     the fine web fades in once the bundles have shot out
    glide: 3.0,       // (d) the structure glides to the right
    glideDur: 1.5,
    text: 3.75        // (e) text reveals line by line (CSS delays are relative to this moment)
  };

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* ======================================================================
     SHADERS
     ====================================================================== */

  /* ---- pass 1: liquid particles -> metaball field (rings + droplets only) ---- */
  var VS_P = [
    'attribute vec4 aP;', 'attribute vec2 aHot;', 'uniform vec2 uStage;', 'uniform float uScale;',
    'varying float vW;', 'varying float vH;', 'varying float vZ;',
    'void main(){',
    '  vec2 c = aP.xy / uStage * 2.0 - 1.0; c.y = -c.y;',
    '  gl_Position = vec4(c, 0.0, 1.0);',
    '  gl_PointSize = max(aP.z * uScale, 1.0);',
    '  vW = aP.w; vH = aHot.x; vZ = aHot.y;',
    '}'
  ].join('\n');

  var FS_P = [
    'precision mediump float;', 'varying float vW;', 'varying float vH;', 'varying float vZ;',
    'void main(){',
    '  vec2 c = gl_PointCoord * 2.0 - 1.0;',
    '  float d2 = dot(c, c);',
    '  if (d2 > 1.0) discard;',
    '  float g = max(exp(-2.3 * d2) - 0.1003, 0.0) * 1.1115 * vW * 0.5;',
    // r = field, g = energy pulse, b = depth (front/back) so the back of a ring hides behind the core
    '  gl_FragColor = vec4(g, g * vH, g * vZ, 1.0);',
    '}'
  ].join('\n');

  var VS_Q = [
    'attribute vec2 aPos;', 'varying vec2 vUv;',
    'void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }'
  ].join('\n');

  /* ---- pass 2: composite — studio background, glow, mist, glass sphere, brushed core, silver goo ---- */
  var FS_C = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform sampler2D uField;', 'uniform vec2 uRes;', 'uniform vec2 uFieldRes;', 'uniform float uT;', 'uniform vec3 uMouse;',
    'uniform vec4 uSph;',   // x,y = sphere centre (0..1), z = radius in screen heights, w = visibility
    'uniform vec4 uFx;',    // x = glow, y = grain, z = keep-left-clean, w = unused
    'varying vec2 vUv;',
    'float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'float fbm(vec2 p){ return vnoise(p) * 0.6 + vnoise(p * 2.03 + 7.1) * 0.3 + vnoise(p * 4.1 + 3.3) * 0.1; }',
    'float H(float f){ return smoothstep(0.30, 1.75, f); }',

    // procedural studio environment the silver reflects: bright sky, dark horizon, soft boxes
    'vec3 envAt(vec2 e){',
    '  e += 0.07 * vec2(sin(uT * 0.35 + e.y * 2.3), cos(uT * 0.28 + e.x * 2.1));',
    '  float y = e.y;',
    '  vec3 c = mix(vec3(0.11, 0.12, 0.14), vec3(0.96, 0.98, 1.0), smoothstep(-0.05, 0.95, y));',
    '  c = mix(c, vec3(0.015, 0.017, 0.022), smoothstep(0.17, 0.0, abs(y + 0.03)) * 0.9);',
    '  c += vec3(1.0) * smoothstep(0.2, 0.0, abs(e.x * 0.7 + y - 0.55)) * 0.6;',
    '  c += vec3(0.6, 0.7, 0.85) * smoothstep(0.4, 0.0, length(e - vec2(0.65, -0.55))) * 0.45;',
    '  return c;',
    '}',

    'void main(){',
    '  vec2 suv = vUv;',
    '  float asp = uRes.x / uRes.y;',
    '  vec2 q = (suv - 0.5) * vec2(1.0, 0.9);',
    '  vec3 bg = mix(vec3(0.034, 0.038, 0.044), vec3(0.006, 0.007, 0.009), smoothstep(0.0, 0.75, length(q)));',

    // ---- liquid field (metal band + hoops) ----
    '  vec2 px = 2.4 / uFieldRes;',
    '  vec4 c0 = texture2D(uField, suv);',
    '  float f  = c0.r * 2.0;',
    '  float fL = texture2D(uField, suv - vec2(px.x, 0.0)).r * 2.0;',
    '  float fR = texture2D(uField, suv + vec2(px.x, 0.0)).r * 2.0;',
    '  float fD = texture2D(uField, suv - vec2(0.0, px.y)).r * 2.0;',
    '  float fU = texture2D(uField, suv + vec2(0.0, px.y)).r * 2.0;',
    '  float glen = length(vec2(fR - fL, fU - fD));',
    '  float ew = max(glen * 0.30, 0.03);',
    '  float mask = smoothstep(0.55 - ew, 0.55 + ew, f);',
    '  vec2 gh = vec2(H(fR) - H(fL), H(fU) - H(fD));',
    '  vec3 n = normalize(vec3(-gh * 4.6, 1.0));',
    '  vec3 V = vec3(0.0, 0.0, 1.0);',
    '  float fres = pow(1.0 - n.z, 2.2);',
    '  vec3 env = envAt(n.xy * 1.15 + (suv - 0.5) * 0.4);',
    '  vec3 L1 = normalize(vec3(-0.5, 0.6, 0.65));',
    '  vec3 L2 = normalize(vec3(0.65, -0.35, 0.55));',
    '  float sp1 = pow(max(dot(reflect(-L1, n), V), 0.0), 90.0);',
    '  float wet = pow(max(dot(reflect(-L1, n), V), 0.0), 340.0);',
    '  float sp2 = pow(max(dot(reflect(-L2, n), V), 0.0), 26.0) * 0.4;',
    '  vec3 col = env * (0.62 + 0.7 * fres) * vec3(0.93, 0.96, 1.0);',
    '  col += vec3(0.92, 0.96, 1.0) * (sp1 * 1.3 + sp2 * 1.0 + wet * 2.4);',
    '  col += vec3(0.85, 0.93, 1.0) * (1.0 - smoothstep(0.0, 0.55, abs(f - 0.62))) * 0.22;',   // wet meniscus
    '  col *= 1.0 - 0.18 * smoothstep(1.2, 2.0, f);',
    '  col += vec3(0.7, 0.82, 1.0) * fres * 0.35;',
    '  float hot = clamp(c0.g / max(c0.r, 0.004), 0.0, 1.0);',
    '  col += vec3(0.8, 0.88, 1.0) * hot * (0.2 + 0.8 * smoothstep(0.55, 1.4, f)) * 0.55;',
    '  bg *= 1.0 - 0.55 * smoothstep(0.03, 0.5, f);',

    // ---- sphere-centred coordinates ----
    '  vec2 qa = (suv - uSph.xy) * vec2(asp, 1.0);',      // screen heights, centred on the sphere
    '  float R = max(uSph.z, 0.0001);',
    '  vec2 spq = qa / R;',
    '  float rr = length(spq);',
    '  float pxr = 1.5 / (R * uRes.y);',                  // 1.5 device px expressed in sphere radii
    '  vec2 dir = spq / max(rr, 0.0001);',

    // ---- atmosphere: soft volumetric glow behind the sphere + faint smoke, kept off the text side ----
    '  float sideK = mix(1.0, smoothstep(0.30, 0.80, suv.x), uFx.z);',
    '  float mist = fbm(qa * 2.2 + vec2(uT * 0.011, -uT * 0.007));',
    '  float gl1 = exp(-rr * 0.85) * 0.09 + exp(-rr * 0.28) * 0.05;',
    '  vec3 base = bg;',
    '  base += vec3(0.60, 0.68, 0.80) * gl1 * (0.72 + 0.55 * mist) * uSph.w * uFx.x * sideK;',
    '  base += vec3(0.42, 0.50, 0.60) * mist * mist * 0.055 * sideK * uFx.x;',
    '  base += vec3(0.62, 0.70, 0.80) * exp(-max(rr - 1.0, 0.0) * 5.0) * step(1.0, rr) * 0.10 * uSph.w;',   // halo hugging the rim

    // ---- glass sphere ----
    '  float disk = (1.0 - smoothstep(1.0 - pxr, 1.0, rr)) * uSph.w;',
    '  float zz = sqrt(max(1.0 - rr * rr, 0.0));',
    '  vec3 Ns = normalize(vec3(spq, zz));',
    '  float frs = pow(1.0 - Ns.z, 3.0);',
    '  vec2 ms = (uMouse.xy - 0.5) * vec2(0.34, 0.24) * uMouse.z;',            // cursor-driven shift
    '  vec2 rot = 0.05 * vec2(sin(uT * 0.31), cos(uT * 0.23));',               // slow rotation of the reflections
    // refraction: the core is seen through a thick glass wall - magnified toward the rim, offset toward the light
    '  vec2 qc = (spq * (1.0 - 0.17 * rr * rr) + vec2(-0.05, 0.035) - ms * 0.10) / 0.62;',
    '  float rc = length(qc);',
    '  float zc = sqrt(max(1.0 - rc * rc, 0.0));',
    '  vec3 Nc = normalize(vec3(qc, zc));',
    '  float coreM = 1.0 - smoothstep(1.0 - pxr / 0.62, 1.0, rc);',
    // brushed silver core: fine circular grooves around an off-centre point + a sweeping anisotropic band
    '  vec2 gcen = vec2(0.28 + 0.06 * sin(uT * 0.3), 0.04 * cos(uT * 0.23));',
    '  float gd = length(qc - gcen);',
    '  float groove = 0.5 + 0.5 * sin(gd * 210.0);',
    '  float groove2 = 0.5 + 0.5 * sin(gd * 47.0 + 1.3);',
    '  vec3 ce = envAt(Nc.xy * 1.2 + vec2(0.12, 0.05) + ms * 0.4);',
    '  vec3 coreCol = ce * 1.3 * (0.80 + 0.13 * groove + 0.07 * groove2) * mix(0.25, 1.0, zc);',
    '  float band = exp(-pow((qc.y * 0.9 + qc.x * 0.45 - 0.10 + 0.08 * sin(uT * 0.2)) * 3.0, 2.0));',
    '  coreCol += vec3(0.9, 0.95, 1.0) * band * 0.24 * (0.65 + 0.35 * groove) * zc;',
    '  coreCol *= 0.62 + 0.38 * smoothstep(1.0, 0.45, rc + 0.12 * (qc.x - 0.2));',   // darker core edge on the shadow side
    // the glass shell: dark body + reflected environment toward the rim
    '  vec3 ge = envAt(Ns.xy * 1.35 + vec2(-0.1, 0.1) + ms * 0.5);',
    '  vec3 glass = base * 0.9 + ge * (0.02 + 0.5 * frs);',
    // window reflection + crescent (follow the cursor and the slow rotation)
    '  vec2 wc = vec2(-0.12, 0.52) + ms + rot;',
    '  float wbox = smoothstep(0.03, 0.0, abs(spq.x - wc.x) - 0.36) * smoothstep(0.04, 0.0, abs(spq.y - wc.y) - 0.085);',
    '  wbox *= 1.0 - 0.75 * smoothstep(0.014, 0.0, abs(spq.x - wc.x - 0.04));',   // window mullion
    '  wbox *= step(rr, 0.95);',
    '  float cres = smoothstep(0.12, 0.0, abs(length(spq - vec2(0.08, -0.06) - ms * 0.4) - 0.9)) * smoothstep(-0.1, 0.55, -spq.x * 0.6 + spq.y * 0.8);',
    // secondary soft reflection (lower right) and a caustic glow on the inner wall opposite the light
    '  vec2 sd = (spq - vec2(0.42, -0.46) + ms * 0.3) * vec2(1.0, 1.7);',
    '  float sec = exp(-dot(sd, sd) * 6.0);',
    '  float cau = smoothstep(0.66, 0.95, rr) * (1.0 - smoothstep(0.95, 0.995, rr)) * pow(max(dot(dir, normalize(vec2(0.55, -0.8))), 0.0), 2.5);',
    '  float lit = smoothstep(-0.2, 0.8, dot(dir, normalize(vec2(-0.6, 0.7))));',
    '  float rim = smoothstep(0.94, 0.985, rr) * (1.0 - smoothstep(0.994, 1.0, rr));',   // thin bright rim
    '  float inner = smoothstep(0.045, 0.0, abs(rr - 0.885)) * 0.14;',                     // inner wall of the glass
    '  glass += vec3(1.0) * (cres * 0.65 + wbox * 0.30);',
    '  glass += vec3(0.80, 0.88, 1.0) * (rim * (0.45 + 0.75 * lit) + inner * (0.5 + 0.5 * lit));',
    '  glass += vec3(0.78, 0.86, 1.0) * (sec * 0.14 + cau * (0.30 + 0.06 * sin(uT * 0.5)));',
    '  vec3 sph = mix(glass, coreCol + glass * 0.35, coreM);',
    '  base = mix(base, sph, disk);',

    // the back half of the band/hoops is hidden by the core and seen dimly through the glass
    '  float zr = c0.b / max(c0.r, 0.004);',
    '  float back = 1.0 - smoothstep(0.40, 0.60, zr);',
    '  float inCore = 1.0 - smoothstep(0.60, 0.66, rr);',
    '  mask *= 1.0 - back * disk * (inCore + (1.0 - inCore) * 0.55);',

    '  vec3 outc = mix(base, col, mask);',
    '  outc += vec3(0.55, 0.65, 0.78) * smoothstep(0.04, 0.55, f) * (1.0 - mask) * 0.15;',
    '  outc += vec3(0.8, 0.88, 1.0) * hot * smoothstep(0.1, 0.55, f) * (1.0 - mask) * 0.2;',
    '  vec2 md = (suv - uMouse.xy) * vec2(asp, 1.0);',
    '  outc += vec3(0.6, 0.7, 0.8) * exp(-dot(md, md) * 18.0) * 0.04 * uMouse.z;',

    // ---- intro beats: (a) a single point of light, (b) bloom flash + shockwave ring ----
    '  float lq = length(qa);',
    '  float ptI = smoothstep(0.05, 0.50, uT) * (1.0 - smoothstep(0.62, 0.95, uT));',
    '  outc += vec3(0.86, 0.92, 1.0) * (exp(-lq * lq * 9000.0) * 1.3 + exp(-lq * lq * 520.0) * 0.20) * ptI;',
    '  float tb = uT - 0.62;',
    '  float swv = exp(-pow((lq - max(tb, 0.0) * 0.95) * 55.0, 2.0)) * step(0.0, tb) * (1.0 - smoothstep(0.0, 1.3, tb)) * 0.55;',
    '  outc += vec3(0.70, 0.80, 0.95) * swv;',
    '  outc += vec3(0.55, 0.62, 0.75) * exp(-lq * lq * 12.0) * exp(-pow((uT - 0.75) * 3.2, 2.0)) * 0.28;',

    // ---- film grain + soft vignette ----
    '  float gr = hash(gl_FragCoord.xy + fract(uT) * 91.7) - 0.5;',
    '  outc += vec3(gr) * uFx.y * 0.05 * (0.5 + 0.5 * clamp(dot(outc, vec3(0.33)) * 5.0, 0.0, 1.0));',
    '  outc *= 1.0 - 0.30 * smoothstep(0.50, 1.15, length(q * vec2(1.0, 1.1)));',
    '  gl_FragColor = vec4(outc, 1.0);',
    '}'
  ].join('\n');

  /* ---- pass 3: wires + beads. Shared chunk: model -> screen, with growth/whirl/waves/cursor neck ---- */
  var GLSL_COMMON = [
    'uniform vec2 uStage;', 'uniform vec2 uCen;', 'uniform float uS;', 'uniform float uDS;', 'uniform vec4 uRot;',
    'uniform float uT;', 'uniform float uWhirl;', 'uniform float uAmp;',
    'uniform vec4 uCur;',   // x,y = neck position (css px), z = pull amount (spring, may overshoot), w = radius
    'uniform vec4 uSph;',   // x,y = sphere centre (css px), z = radius (css px), w = visibility
    'uniform vec4 uMask;',  // x0,y0,x1,y1 of the text block (css px)
    'uniform vec2 uMaskP;', // x = feather, y = strength
    'uniform vec3 uDof;',   // x = focus depth (model units), y = strength, z = blur radius (css px)
    'uniform vec2 uSig;',   // x = hairline sigma (css px), y = minimum sigma (keeps thin wires continuous)
    'uniform float uPx;',   // css size of one device pixel
    'uniform float uBr;',   // overall wire brightness
    'uniform float uLiq;',  // width scale of the liquid-chrome strands (css px)
    'uniform float uSpread;',   // < 1 pulls the wire cloud closer to the ball (phones / portrait)
    'vec3 bez(vec3 a, vec3 b, vec3 c, vec3 d, float t){ float u = 1.0 - t; return a*(u*u*u) + b*(3.0*u*u*t) + c*(3.0*u*t*t) + d*(t*t*t); }',
    // intro whirl (outer parts lag -> spiral) + slow travelling waves that run outward along the wires.
    // Position-only, so strands, web and beads that share a point always move together.
    'vec3 deform(vec3 p){',
    '  float r0 = length(p);',
    '  p *= max(0.52 + (r0 - 0.52) * uSpread, 0.3) / max(r0, 1e-4);',
    '  float r = length(p);',
    '  float th = uWhirl * smoothstep(0.35, 2.4, r);',
    '  float cs = cos(th), sn = sin(th);',
    '  p.xy = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);',
    '  float env = smoothstep(0.42, 1.5, r);',
    '  float ph = r * 3.1 - uT * 0.55;',
    '  vec3 w = vec3(sin(ph + p.y * 2.3 + p.z), sin(ph * 0.83 + p.z * 2.9 + 1.7 + p.x * 1.1), sin(ph * 1.17 + p.x * 2.1 + 3.1 - p.y));',
    '  return p + w * (uAmp * env);',
    '}',
    'vec3 toView(vec3 m){',
    '  float x1 = m.x * uRot.x + m.z * uRot.y, z1 = -m.x * uRot.y + m.z * uRot.x;',
    '  return vec3(x1, m.y * uRot.z - z1 * uRot.w, m.y * uRot.w + z1 * uRot.z) * uS;',
    '}',
    // model -> css px. Also applies the cursor neck. vz = view depth (px), pull = how strongly the cursor grips this point
    'vec3 place(vec3 m, out float vz, out float pull){',
    '  vec3 v = toView(deform(m)); vz = v.z;',
    '  float pf = uDS / max(uDS * 0.2, uDS - v.z);',
    '  vec2 s = vec2(uCen.x + v.x * pf, uCen.y - v.y * pf);',
    '  vec2 d = uCur.xy - s;',
    '  float f = exp(-dot(d, d) / (uCur.w * uCur.w));',
    '  float anc = smoothstep(0.6, 1.5, length(m));',     // strands stay tethered to the ball
    '  pull = f * anc * uCur.z;',
    '  s += d * pull * 0.9;',
    '  return vec3(s, pf);',
    '}',
    // visibility: wires behind the ball are hidden by the core and dimmed by the glass
    'float occl(vec2 s, float zm){',
    '  float rs = length(s - uSph.xy) / max(uSph.z, 1.0);',
    '  float back = 1.0 - smoothstep(-0.10, 0.10, zm);',
    '  float inCore = 1.0 - smoothstep(0.60, 0.67, rs);',
    '  float inDisc = 1.0 - smoothstep(0.97, 1.0, rs);',
    '  return 1.0 - back * inDisc * uSph.w;',
    '}',
    // keep the text side clean: wires are softly dimmed behind the copy
    'float txt(vec2 s){',
    '  float f = max(uMaskP.x, 1.0);',
    '  float bx = smoothstep(uMask.x - f, uMask.x, s.x) * (1.0 - smoothstep(uMask.z, uMask.z + f, s.x));',
    '  float by = smoothstep(uMask.y - f, uMask.y, s.y) * (1.0 - smoothstep(uMask.w, uMask.w + f, s.y));',
    '  return 1.0 - uMaskP.y * bx * by;',
    '}',
    'float blurAt(float zm){ float b = clamp(abs(zm - uDof.x) * uDof.y, 0.0, 1.0); return b * b * (3.0 - 2.0 * b); }'
  ].join('\n');

  var VS_W = [
    'attribute vec4 aA;',    // t, side, seed, birth
    'attribute vec4 aP0;',   // bezier P0.xyz, width multiplier
    'attribute vec4 aP1;',   // P1.xyz, kind (0 strand, 1 web)
    'attribute vec4 aP2;',   // P2.xyz, brightness
    'attribute vec4 aP3;',   // P3.xyz, glint speed (0 = none)
    GLSL_COMMON,
    'varying float vSide; varying float vA; varying float vPh; varying float vGl; varying float vPull;',
    'varying float vKind; varying vec2 vNrm; varying float vHE;',
    'void main(){',
    '  float t = aA.x, side = aA.y, seed = aA.z, birth = aA.w, kind = aP1.w;',
    // growth: strands shoot out of the ball along their own curve with an ease-out; web wires fade in later
    '  float x = clamp((uT - birth) / ' + TL.wireDur.toFixed(2) + ', 0.0, 1.0);',
    '  float isWeb = step(0.5, kind) * step(kind, 1.5), liq = step(1.5, kind);',
    '  float gr = isWeb > 0.5 ? 1.0 : 1.0 - pow(1.0 - x, 3.0);',
    '  float webA = isWeb > 0.5 ? smoothstep(0.0, 1.0, (uT - birth) / 1.1) : 1.0;',
    '  float te = min(t, gr);',
    '  float te2 = te < 0.985 ? te + 0.015 : te - 0.015;',
    '  vec3 A = aP0.xyz, B = aP1.xyz, C = aP2.xyz, D = aP3.xyz;',
    '  float vz, vz2, pl, pl2;',
    '  vec3 s0 = place(bez(A, B, C, D, te), vz, pl);',
    '  vec3 s1 = place(bez(A, B, C, D, te2), vz2, pl2);',
    '  vec2 tg = s1.xy - s0.xy; float tl = length(tg);',
    '  tg = tl > 1e-4 ? tg / tl : vec2(1.0, 0.0);',
    '  vec2 nrm = vec2(-tg.y, tg.x);',
    // depth of field: far/near wires widen into a soft gaussian and lose energy
    '  float zm = vz / uS;',
    '  float blur = blurAt(zm);',
    '  float sig0 = max(uSig.x * aP0.w * s0.z * (1.0 + clamp(pl, 0.0, 1.0) * 1.3), uSig.y);',
    '  float sig = sqrt(sig0 * sig0 + blur * blur * uDof.z * uDof.z);',
    '  // liquid chrome: thick wet root that tapers out, with 3 droplets sliding slowly along the strand (sticky venom)',
    '  float bulb = 0.0;',
    '  for (int i = 0; i < 3; i++) { float fi = float(i); float c = fract(seed * (3.1 + fi) + 0.27 * fi + uT * 0.004 * (1.0 + fi)); bulb += exp(-pow((t - c) * 17.0, 2.0)); }',
    '  float lw = aP0.w * uLiq * s0.z * (10.0 * pow(1.0 - t, 1.4) + 1.3) * (1.0 - smoothstep(0.88, 1.0, t)) * (1.0 + 2.6 * bulb) * (1.0 + clamp(pl, 0.0, 1.0) * 0.9);',
    '  float hw = liq > 0.5 ? 0.5 * lw + uPx : 3.0 * sig + uPx;',
    '  vec2 pos = s0.xy + nrm * side * hw;',
    '  gl_Position = vec4(pos.x / uStage.x * 2.0 - 1.0, 1.0 - pos.y / uStage.y * 2.0, 0.0, 1.0);',
    // brightness: thin-cylinder sheen from the tangent, far dimmer / near brighter, tapered tips, glossy near the cursor
    '  vec3 T3 = normalize(3.0 * ((1.0 - te) * (1.0 - te) * (B - A) + 2.0 * (1.0 - te) * te * (C - B) + te * te * (D - C)) + 1e-5);',
    '  float sheen = sqrt(max(1.0 - pow(dot(T3, normalize(vec3(-0.5, 0.6, 0.65))), 2.0), 0.0));',
    '  float depthB = mix(0.45, 1.25, smoothstep(-0.9, 0.9, zm));',
    '  float tip = 1.0 - smoothstep(0.78, 1.0, t);',
    '  float head = (kind < 0.5 && gr < 1.0) ? smoothstep(0.12, 0.0, gr - t) : 0.0;',
    '  float a = aP2.w * (0.55 + 0.75 * sheen) * depthB * (sig0 / sig) * tip * webA;',
    '  a *= occl(s0.xy, zm) * txt(s0.xy) * uBr;',
    '  a *= 1.0 + head * 1.8 + clamp(pl, 0.0, 1.0) * 1.1;',
    '  if (liq > 0.5) a = clamp(0.5 + 0.5 * depthB, 0.0, 1.0) * occl(s0.xy, zm) * txt(s0.xy) * (1.0 - 0.4 * blur) * (1.0 - 0.6 * smoothstep(0.0, 0.12, 0.12 - head));',
    '  vSide = liq > 0.5 ? side * hw / max(0.5 * lw, 0.05) : side * hw / sig;',
    '  vKind = liq; vNrm = vec2(nrm.x, -nrm.y); vHE = uPx / max(0.5 * lw, 0.05);',
    '  vA = a;',
    '  vPh = t * 0.8 - mod(uT * aP3.w, 1.0) + fract(seed * 7.0);',
    '  vGl = aP3.w > 0.0 ? 1.0 : 0.0;',
    '  vPull = clamp(pl, 0.0, 1.0);',
    '}'
  ].join('\n');

  var FS_W = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'varying float vSide; varying float vA; varying float vPh; varying float vGl; varying float vPull;',
    'varying float vKind; varying vec2 vNrm; varying float vHE;',
    'void main(){',
    '  if (vKind > 0.5) {',
    '    float ax = abs(vSide);',
    '    float cov = clamp((1.0 - ax) / max(vHE, 0.02) * 0.5 + 0.5, 0.0, 1.0);',
    '    if (cov <= 0.003) discard;',
    '    float xs = clamp(vSide, -1.0, 1.0);',
    '    vec3 n = vec3(vNrm * xs, sqrt(max(1.0 - xs * xs, 0.0)));',
    '    vec3 rv = vec3(0.0, 0.0, -1.0) + 2.0 * n.z * n;',
    '    float y = rv.y;',
    '    vec3 env = mix(vec3(0.10, 0.11, 0.135), vec3(1.0, 1.0, 1.0), smoothstep(-0.3, 0.8, y));',
    '    env = mix(env, vec3(0.01), smoothstep(0.22, 0.0, abs(y + 0.02)) * 0.9);',    // dark horizon band = chrome contrast
    '    float key = pow(max(dot(rv, normalize(vec3(-0.5, 0.6, 0.65))), 0.0), 50.0);',
    '    float fres = pow(1.0 - n.z, 2.0);',
    '    vec3 c = env * (0.95 + 0.4 * fres) + vec3(1.0) * key * 2.6;',
    '    c *= 0.4 + 0.6 * smoothstep(1.0, 0.7, ax);',                                   // dark wet edge
    '    float a = cov * vA;',
    '    gl_FragColor = vec4(c * a, a);',                                                // premultiplied, drawn "over"
    '    return;',
    '  }',
    '  float I = exp(-0.5 * vSide * vSide);',               // gaussian cross-section: continuous, anti-aliased hairline
    '  float g = 0.0;',
    '  if (vGl > 0.5) { float d = abs(fract(vPh) - 0.5); g = exp(-d * d * 700.0); }',   // light flowing along the strand
    '  float a = vA * I * (1.0 + g * 3.2);',
    '  vec3 col = mix(vec3(0.80, 0.86, 0.94), vec3(1.0), clamp(g * 0.9 + vPull * 0.35, 0.0, 1.0));',
    '  gl_FragColor = vec4(col * a, a);',                   // additive
    '}'
  ].join('\n');

  var VS_B = [
    'attribute vec4 aB0;', 'attribute vec4 aB1;', 'attribute vec4 aB2;', 'attribute vec4 aB3;',   // P0,t | P1,seed | P2,radius | P3,birth
    'uniform float uMaxPS;',
    GLSL_COMMON,
    'varying float vBlur; varying float vA; varying float vSeed;',
    'void main(){',
    '  float t = aB0.w, seed = aB1.w, rad = aB2.w, birth = aB3.w;',
    '  float x = clamp((uT - birth) / 0.55, 0.0, 1.0);',
    '  float pop = x * x * (3.0 - 2.0 * x);',
    '  float vz, pl;',
    '  vec3 s = place(bez(aB0.xyz, aB1.xyz, aB2.xyz, aB3.xyz, t), vz, pl);',
    '  float zm = vz / uS;',
    '  float blur = blurAt(zm);',
    '  float dia = max(rad * uS * s.z * 2.0 * (1.0 + clamp(pl, 0.0, 1.0) * 0.8), uPx * 3.0);',   // css px
    '  float dB = dia * (1.0 + blur * 3.2 * uDof.y);',                                              // bokeh grows with blur
    '  gl_PointSize = clamp(dB / uPx, 1.0, uMaxPS);',
    '  gl_Position = vec4(s.x / uStage.x * 2.0 - 1.0, 1.0 - s.y / uStage.y * 2.0, 0.0, 1.0);',
    '  float depthB = mix(0.5, 1.2, smoothstep(-0.9, 0.9, zm));',
    '  float small = smoothstep(uPx * 1.2, uPx * 3.2, dia);',   // sub-pixel beads fade instead of flickering
    '  vBlur = blur;',
    '  vA = pop * depthB * small * occl(s.xy, zm) * txt(s.xy) * (1.0 - 0.5 * blur);',
    '  vSeed = seed;',
    '}'
  ].join('\n');

  var FS_B = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'varying float vBlur; varying float vA; varying float vSeed;',
    'void main(){',
    '  vec2 c = gl_PointCoord * 2.0 - 1.0; c.y = -c.y;',
    '  float r = length(c);',
    '  float edge = mix(0.16, 0.9, vBlur);',
    '  float disc = 1.0 - smoothstep(1.0 - edge, 1.0, r);',
    '  if (disc <= 0.004) discard;',
    '  vec3 n = vec3(c, sqrt(max(1.0 - r * r, 0.0)));',
    // tiny chrome ball: reflect a studio (bright sky above, dark horizon, key light)
    '  vec3 rv = vec3(0.0, 0.0, -1.0) + 2.0 * n.z * n;',
    '  float y = rv.y;',
    '  vec3 env = mix(vec3(0.07, 0.08, 0.10), vec3(0.95, 0.97, 1.0), smoothstep(-0.25, 0.85, y));',
    '  env = mix(env, vec3(0.012), smoothstep(0.2, 0.0, abs(y + 0.06)) * 0.85);',
    '  float key = pow(max(dot(rv, normalize(vec3(-0.5, 0.6, 0.65))), 0.0), 36.0);',
    '  float fres = pow(1.0 - n.z, 2.0);',
    '  vec3 col = env * (1.05 + 0.5 * fres) + vec3(1.0) * key * 2.0 + vec3(0.6, 0.7, 0.85) * fres * 0.3;',
    '  col *= 0.35 + 0.65 * smoothstep(1.0, 0.72, r);',   // dark contact edge makes the pearl read against the wires
    '  vec3 bok = vec3(0.55, 0.60, 0.68) * (0.30 + 0.70 * smoothstep(0.5, 1.0, r));',   // bokeh: flat disc with a brighter edge
    '  col = mix(col, bok, vBlur);',
    '  float a = disc * vA;',
    '  gl_FragColor = vec4(col * a, a);',                    // premultiplied, drawn "over"
    '}'
  ].join('\n');

  /* ======================================================================
     SCENE — the liquid particles only form the metal band + hoops and two orbiting droplets.
     b.line / b.poly / b.curve / b.ring = liquid threads,  b.bead = liquid droplet
     ====================================================================== */
  function Builder() { this.edges = []; this.beads = []; }
  Builder.prototype.path = function (p, w) { this.edges.push({ p: p, w: w || 1 }); return p; };
  Builder.prototype.line = function (a, c, w) { return this.path([a, c], w); };
  Builder.prototype.poly = function (pts, close, w) { var p = pts.slice(); if (close) p.push(pts[0]); return this.path(p, w); };
  Builder.prototype.curve = function (a, b, c, d, w) {
    var p = [], i, t, u;
    for (i = 0; i <= 32; i++) {
      t = i / 32; u = 1 - t;
      p.push([0, 1, 2].map(function (k) { return u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]; }));
    }
    return this.path(p, w);
  };
  Builder.prototype.ring = function (c, r, uu, vv, w) {
    var p = [], i, a;
    for (i = 0; i <= 64; i++) {
      a = i / 64 * TAU;
      p.push([0, 1, 2].map(function (k) { return c[k] + (Math.cos(a) * uu[k] + Math.sin(a) * vv[k]) * r; }));
    }
    return this.path(p, w);
  };
  Builder.prototype.bead = function (x, y, z, r, label, orb) {
    var bd = { x: x, y: y, z: z, r: r, label: label || null, o: orb || null };
    this.beads.push(bd); return bd;
  };

  var SCENES = [
    // HERO — liquid-silver metal band + hoops around the glass ball (wires are drawn by the GPU, see makeWires)
    function (b) {
      var R = 0.5, ct = Math.cos(0.42), st = Math.sin(0.42);
      b.ring([0, 0, 0], R * 1.1, [1, 0, 0], [0, ct, st], 1.4);            // metal band around the glass (equator)
      b.ring([0, 0, 0], R * 1.02, [0, 1, 0], [ct, 0, -st], 0.85);           // thin vertical hoop
      b.ring([0, 0, 0], R * 1.0, [0.7071, 0.7071, 0], [-0.4, 0.4, 0.8246], 0.38);
      b.bead(0, 0, 0, 0.022, null, { u: [1, 0, 0], v: [0, ct, st], r: R * 1.1, sp: 0.5, ph: 0 });     // droplets riding the band
      b.bead(0, 0, 0, 0.017, null, { u: [0, 1, 0], v: [ct, 0, -st], r: R * 1.02, sp: -0.65, ph: 2 });
    }
  ];

  /* ======================================================================
     WIRES — generated once, deterministic (seeded), drawn by the GPU.
     Model space: sphere radius 0.5, +x right, +y up, +z toward the viewer.
     ====================================================================== */
  var SEG_S = 48, SEG_W = 26, FPV = 20, FPB = 16;   // ribbon segments per strand / web wire; floats per vertex / bead

  // Each bundle = a spine (control points c1, c2, end) that its strands follow in near-parallel, fanning at the far end.
  // n = strand count, a = where it grabs the ball (radians), sp = fan spread, w = width, b = brightness
  var BUNDLES = [
    { n: 92, a: 0.62,  c: [[0.85, 0.52, 0.18], [1.30, 1.22, 0.02], [1.60, 1.95, -0.2]], sp: 0.46, w: 1.00, b: 1.00 },   // upper-right fan
    { n: 62, a: 2.30,  c: [[-0.72, 0.88, 0.10], [-1.15, 1.18, 0.0], [-1.95, 1.40, -0.2]], sp: 0.30, w: 0.95, b: 0.90 }, // up and over to the upper left
    { n: 96, a: 3.62,  c: [[-1.00, -0.22, 0.22], [-1.70, -0.95, 0.05], [-3.00, -1.20, -0.30]], sp: 0.34, w: 1.00, b: 1.00 }, // long sweep to the lower left
    { n: 52, a: 3.95,  c: [[-0.82, -0.66, 0.12], [-1.35, -0.88, -0.12], [-2.45, -1.18, -0.40]], sp: 0.26, w: 0.90, b: 0.85 }, // flatter, lower left
    { n: 42, a: -1.70, c: [[-0.10, -0.95, 0.20], [0.15, -1.30, 0.10], [0.55, -1.95, 0.0]], sp: 0.26, w: 0.95, b: 0.90 },  // down
    { n: 56, a: -0.60, c: [[0.85, -0.45, 0.10], [1.30, -0.90, 0.0], [1.90, -1.10, -0.2]], sp: 0.32, w: 0.95, b: 0.90 },   // lower right
    { n: 42, a: 0.05,  c: [[0.92, 0.16, 0.10], [1.32, 0.12, 0.0], [1.95, 0.32, -0.2]], sp: 0.26, w: 0.90, b: 0.85 },      // right
    { n: 36, a: 1.50,  c: [[0.20, 0.95, 0.15], [0.55, 1.30, 0.05], [0.70, 1.90, -0.1]], sp: 0.26, w: 0.90, b: 0.85 },     // top
    { n: 38, a: 0.30,  c: [[0.92, 0.50, 0.15], [1.42, 0.56, 0.05], [2.15, 0.72, -0.2]], sp: 0.30, w: 0.90, b: 0.85 }      // upper-right, flatter
  ];
  var RANK = [0, 3, 6, 1, 5, 2, 7, 4, 8];   // order in which bundles shoot out (staggered)

  function rng(seed) {   // mulberry32 — same layout on every load
    var s = seed >>> 0;
    return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function bez3(P, t) {
    var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1], a * P[0][2] + b * P[1][2] + c * P[2][2] + d * P[3][2]];
  }
  function nrm3(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

  function makeWires(cfg) {
    var R0 = 0.5 * 1.04, r = rng(7), dens = cfg.wires, strands = [], webs = [], beads = [], big = [], i, k;
    function gauss() { return clamp((r() + r() + r() - 1.5) / 0.75, -2, 2) * 0.5; }   // bell-shaped, -1..1

    function addStrand(B, bi, loose) {
      var a = (B.a || 0) + (loose ? (r() - 0.5) * 0.5 : 0), zr = (r() - 0.5) * 0.5;
      var S0 = nrm3(B.d ? B.d : [Math.cos(a), Math.sin(a), zr]);   // B.d = explicit 3D root direction (halo bundles) S0 = [S0[0] * R0, S0[1] * R0, S0[2] * R0];
      var E = B.c[2], dd = nrm3([E[0] - S0[0], E[1] - S0[1], E[2] - S0[2]]);
      var n1 = nrm3(cross(dd, Math.abs(dd[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), n2 = nrm3(cross(dd, n1));
      var ai = gauss() * (loose ? 2.4 : 1), bi2 = gauss() * (loose ? 2.4 : 1), L = 0.62 + r() * 0.42;
      var spine = [S0, B.c[0], B.c[1], B.c[2]], f = [0, 0.20, 0.62, 1.0], P = [], q, s, p, kk;
      for (kk = 0; kk < 4; kk++) {
        q = spine[kk]; s = B.sp * f[kk] * (loose ? 1.5 : 1);
        p = [q[0] + n1[0] * ai * s + n2[0] * bi2 * s * 0.8, q[1] + n1[1] * ai * s + n2[1] * bi2 * s * 0.8, q[2] + n1[2] * ai * s + n2[2] * bi2 * s * 0.8];
        if (kk) { p[0] += (r() - 0.5) * 0.034; p[1] += (r() - 0.5) * 0.034; p[2] += (r() - 0.5) * 0.034; p = [S0[0] + (p[0] - S0[0]) * L, S0[1] + (p[1] - S0[1]) * L, S0[2] + (p[2] - S0[2]) * L]; }
        P.push(p);
      }
      var root = nrm3([S0[0] + n1[0] * ai * 0.15 + n2[0] * bi2 * 0.12, S0[1] + n1[1] * ai * 0.15 + n2[1] * bi2 * 0.12, S0[2] + n1[2] * ai * 0.15 + n2[2] * bi2 * 0.12]);
      P[0] = [root[0] * R0, root[1] * R0, root[2] * R0];
      // GRAB: the wire is born on the glass surface and first runs along it (tangent, with a little wrap-around twist),
      // then lifts away along its bundle. All control points stay outside the ball, so nothing passes through it.
      var dv = [P[2][0] - P[0][0], P[2][1] - P[0][1], P[2][2] - P[0][2]], dn = dv[0] * root[0] + dv[1] * root[1] + dv[2] * root[2];
      var tv = nrm3([dv[0] - dn * root[0], dv[1] - dn * root[1], dv[2] - dn * root[2]]), cr = cross(root, tv);
      var ang = (r() - 0.5) * 1.5, ca = Math.cos(ang), sa2 = Math.sin(ang), gl = 0.20 + r() * 0.30;
      P[1] = [P[0][0] * 1.02 + (tv[0] * ca + cr[0] * sa2) * gl, P[0][1] * 1.02 + (tv[1] * ca + cr[1] * sa2) * gl, P[0][2] * 1.02 + (tv[2] * ca + cr[2] * sa2) * gl];
      strands.push({
        P: P, w: (0.74 + r() * 0.5) * B.w * (r() < 0.06 ? 1.7 : 1), b: (0.42 + r() * 0.58) * B.b * (loose ? 0.8 : 1),
        gl: r() < 0.26 ? 0.12 + r() * 0.30 : 0, seed: r(),
        birth: TL.wires + RANK[bi % RANK.length] * 0.085 + r() * 0.3, liq: r() < 0.05 * cfg.liquid
      });
    }
    BUNDLES.forEach(function (B, bi) { var n = Math.max(1, Math.round(B.n * dens)); for (i = 0; i < n; i++) addStrand(B, bi, false); });
    // HALO: 18 swirling bundles on a Fibonacci sphere. The planar bundles above vanish when the model spins edge-on;
    // these keep hundreds of wires visible from any angle, with real depth (the '3D angle' look of the reference).
    var NH = 12, hh;
    for (hh = 0; hh < NH; hh++) {
      var yy = 1 - 2 * (hh + 0.5) / NH, rd = Math.sqrt(1 - yy * yy), phh = hh * 2.399963;
      var d = [Math.cos(phh) * rd, yy, Math.sin(phh) * rd], tg = nrm3(cross(d, Math.abs(yy) > 0.9 ? [1, 0, 0] : [0, 1, 0])), bn = cross(d, tg);
      var ln = 1.5 + r() * 0.8, tw = (r() < 0.5 ? -1 : 1) * (0.45 + r() * 0.5), jb = (r() - 0.5) * 0.8;
      function at(k, t1, t2) { return [d[0] * k + tg[0] * t1 + bn[0] * t2, d[1] * k + tg[1] * t1 + bn[1] * t2, d[2] * k + tg[2] * t1 + bn[2] * t2]; }
      var HB = { n: 16, d: d, c: [at(1.0, 0.22 * tw, 0), at(1.45, 0.85 * tw, jb * 0.4), at(ln * 1.3, 1.6 * tw, jb)], sp: 0.40, w: 0.8, b: 0.38 };
      var nh = Math.max(1, Math.round(HB.n * dens)); for (i = 0; i < nh; i++) addStrand(HB, BUNDLES.length + hh, false);
    }
    var nl = Math.round(80 * dens);
    for (i = 0; i < nl; i++) { var bi = (r() * BUNDLES.length) | 0; addStrand(BUNDLES[bi], bi, true); }
    for (i = strands.length - 1; i > 0; i--) { k = (r() * (i + 1)) | 0; var tmp = strands[i]; strands[i] = strands[k]; strands[k] = tmp; }   // shuffle: any prefix is a fair sample (quality scaling)
    var liquids = strands.filter(function (q) { return q.liq; });
    strands = strands.filter(function (q) { return !q.liq; });
    liquids.forEach(function (q) { q.w = 0.8 + r() * 0.5; });
    var pool = Math.max(8, Math.floor(strands.length * 0.5));   // web + beads only attach to the first half, so quality scaling never leaves them floating

    // fine web: bowed wires joining two strands, with a bead at most nodes
    function beadR() { var u = r(); return u < 0.74 ? 0.0034 + r() * 0.0030 : u < 0.96 ? 0.0075 + r() * 0.0050 : 0.013 + r() * 0.009; }
    function bead(sd, t, rad, birth) { var p = sd.P; beads.push({ P: p, t: t, seed: r(), rad: rad, birth: birth }); }
    function growT(sd, t) { return sd.birth + TL.wireDur * (1 - Math.pow(1 - t, 1 / 3)); }   // when the head of a strand reaches t
    var NW = Math.round(560 * dens), wi, tries;
    for (wi = 0; wi < NW; wi++) {
      var sa = strands[(r() * pool) | 0], ta = 0.10 + r() * 0.70, A = bez3(sa.P, ta), want = 0.30 + r() * 0.8, best = null, bd = 9, sb, tb, Bp, d;
      for (tries = 0; tries < 14; tries++) {
        sb = strands[(r() * pool) | 0]; if (sb === sa) continue;
        tb = 0.08 + r() * 0.75; Bp = bez3(sb.P, tb); d = Math.hypot(Bp[0] - A[0], Bp[1] - A[1], Bp[2] - A[2]);
        if (d > 0.2 && Math.abs(d - want) < bd) { bd = Math.abs(d - want); best = { sb: sb, tb: tb, B: Bp, d: d }; }
      }
      if (!best) continue;
      var dv = [best.B[0] - A[0], best.B[1] - A[1], best.B[2] - A[2]], pp = nrm3(cross(dv, [0.2, 0.1, 1])), bow = (r() - 0.5) * 2 * 0.24 * best.d, bow2 = bow * (0.5 + r());
      var C1 = [A[0] + dv[0] * 0.33 + pp[0] * bow, A[1] + dv[1] * 0.33 + pp[1] * bow, A[2] + dv[2] * 0.33 + pp[2] * bow + (r() - 0.5) * 0.1];
      var C2 = [A[0] + dv[0] * 0.67 + pp[0] * bow2, A[1] + dv[1] * 0.67 + pp[1] * bow2, A[2] + dv[2] * 0.67 + pp[2] * bow2 + (r() - 0.5) * 0.1];
      var wb = TL.web + r() * 0.9;
      webs.push({ P: [A, C1, C2, best.B], w: 0.5 + r() * 0.35, b: 0.9 + r() * 0.7, gl: r() < 0.10 ? 0.15 + r() * 0.25 : 0, seed: r(), birth: wb });
      if (r() < 0.88) bead(sa, ta, beadR(), Math.max(growT(sa, ta), wb) + 0.1);
      if (r() < 0.88) bead(best.sb, best.tb, beadR(), Math.max(growT(best.sb, best.tb), wb) + 0.1);
    }
    for (i = 0; i < strands.length; i++) if (r() < 0.05) { var tt = 0.12 + r() * 0.78; bead(strands[i], tt, beadR(), growT(strands[i], tt) + 0.05); }   // beads strung on single strands
    // bokeh: a few big soft beads sitting far from the focus plane
    for (i = 0; i < 14; i++) { var sd = strands[(r() * pool) | 0], t2 = 0.3 + r() * 0.6; big.push({ P: sd.P, t: t2, seed: r(), rad: 0.03 + r() * 0.025, birth: 3.0 + r() * 0.8 }); }
    for (i = beads.length - 1; i > 0; i--) { k = (r() * (i + 1)) | 0; var tb2 = beads[i]; beads[i] = beads[k]; beads[k] = tb2; }
    beads = big.concat(beads);   // bokeh first, so quality scaling keeps them

    // ---- pack into GPU buffers ----
    function packRibbons(list, seg, kind) {
      var vps = 2 * (seg + 1) + 2, out = new Float32Array(list.length * vps * FPV), o = 0, j;
      list.forEach(function (w) {
        function vert(t, side) {
          out[o++] = t; out[o++] = side; out[o++] = w.seed; out[o++] = w.birth;
          out[o++] = w.P[0][0]; out[o++] = w.P[0][1]; out[o++] = w.P[0][2]; out[o++] = w.w;
          out[o++] = w.P[1][0]; out[o++] = w.P[1][1]; out[o++] = w.P[1][2]; out[o++] = kind;
          out[o++] = w.P[2][0]; out[o++] = w.P[2][1]; out[o++] = w.P[2][2]; out[o++] = w.b;
          out[o++] = w.P[3][0]; out[o++] = w.P[3][1]; out[o++] = w.P[3][2]; out[o++] = w.gl;
        }
        vert(0, -1);                                         // degenerate link into the strip
        for (j = 0; j <= seg; j++) { vert(j / seg, -1); vert(j / seg, 1); }
        vert(1, 1);
      });
      return { data: out, n: list.length, vps: vps };
    }
    var bd2 = new Float32Array(beads.length * FPB);
    beads.forEach(function (b, n) {
      var o = n * FPB, P = b.P;
      bd2[o] = P[0][0]; bd2[o + 1] = P[0][1]; bd2[o + 2] = P[0][2]; bd2[o + 3] = b.t;
      bd2[o + 4] = P[1][0]; bd2[o + 5] = P[1][1]; bd2[o + 6] = P[1][2]; bd2[o + 7] = b.seed;
      bd2[o + 8] = P[2][0]; bd2[o + 9] = P[2][1]; bd2[o + 10] = P[2][2]; bd2[o + 11] = b.rad;
      bd2[o + 12] = P[3][0]; bd2[o + 13] = P[3][1]; bd2[o + 14] = P[3][2]; bd2[o + 15] = b.birth;
    });
    return { S: packRibbons(strands, SEG_S, 0), W: packRibbons(webs, SEG_W, 1), L: packRibbons(liquids, SEG_S, 2), B: { data: bd2, n: beads.length } };
  }

  /* ====================================================================== */
  function SV(root, opts) {
    this.root = root;
    var d = root.dataset || {};
    this.o = { interval: +(d.interval || 7000), autoplay: d.autoplay !== 'false', pool: +(d.particles || 3000) };
    if (g.innerWidth < 820) this.o.pool = Math.round(this.o.pool * 0.55);
    if (opts) for (var k in opts) this.o[k] = opts[k];
    // per-section overrides of the tunable settings: data-wires="1.2" data-thickness="0.9" ...
    this.cfg = {}; for (k in CFG) this.cfg[k] = (d[k] !== undefined && d[k] !== '' && !isNaN(+d[k])) ? +d[k] : CFG[k];
    this.reduced = !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.stage = root.querySelector('.sv__stage');
    this.items = [].slice.call(root.querySelectorAll('.sv__item'));
    this.K = this.items.length;
    if (!this.K || !this.stage) return;

    this.cur = 0; this.T = this.reduced ? 12 : 0; this.q = 1; this.fAcc = 0; this.fN = 0; this.t0 = performance.now();   // reduced motion: start at a finished frame
    this.lod = (g.innerWidth < 820 || (g.matchMedia && g.matchMedia('(pointer:coarse)').matches)) ? 0.7 : 1;       // wire level of detail (auto-lowered if the frame rate drops)
    this.playing = this.o.autoplay && !this.reduced; this.hov = false; this.visible = true; this.alive = true; this.raf = 0;
    this.ptr = { x: 0, y: 0, on: false, s: 0, down: false, lx: 0, vx: 0, vy: 0, px: 0, py: 0 };
    this.cu = { x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, armed: false };   // the sticky neck: a spring that follows the cursor
    this.mask = [-1e4, 0, 0, 0, 80, 0]; this.go = d.introState === 'complete'; this.fc = 0;
    this.drag = 0; this.holdUntil = 0; this.progA = 0; this.progL = 1; this.trT0 = -99;
    this.live = false; this.N = 0; this.tmp = { x: 0, y: 0, z: 0 };
    this.stacked = false; this.updLayoutClass();
    if (this.reduced) { root.classList.add('is-go'); this.go = true; }

    this.buildUI();
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'sv__canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.stage.insertBefore(this.canvas, this.stage.firstChild);

    if (!this.setupGL()) { this.fallback(); return; }
    this.live = true;
    this.bind();
    this.measure();
    root.classList.add('is-live');
    this.start();
  }
  var P = SV.prototype;

  // stacked layout (sphere on top, text below) for phones and portrait tablets; CSS reads the .is-stacked class
  P.updLayoutClass = function () {
    var W = this.stage.clientWidth || g.innerWidth, H = this.stage.clientHeight || g.innerHeight;
    this.stacked = W < 900 || W / H < 0.95;
    this.root.classList.toggle('is-stacked', this.stacked);
  };

  P.fallback = function () {
    this.live = false;
    this.root.classList.remove('is-live', 'is-armed');   // no WebGL: show the text immediately on the dark background
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    this.setActive(this.cur);
  };

  /* ---------- WebGL ---------- */
  P.compile = function (type, src) {
    var gl = this.gl, s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  P.program = function (vs, fs) {
    var gl = this.gl, p = gl.createProgram();
    gl.attachShader(p, this.compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, this.compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  };
  P.setupGL = function () {
    var gl;
    try {
      gl = this.canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' });
      if (!gl) return false;
      this.gl = gl;
      this.pP = this.program(VS_P, FS_P);
      this.pC = this.program(VS_Q, FS_C);
      this.pW = this.program(VS_W, FS_W);    // hairline wires
      this.pB = this.program(VS_B, FS_B);    // chrome beads
    } catch (e) {
      if (g.console) console.warn('[solensa-hero] WebGL unavailable, showing the text fallback.', e);
      return false;
    }
    var r = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE); this.maxPS = r ? r[1] : 64;
    this.uP = { stage: gl.getUniformLocation(this.pP, 'uStage'), scale: gl.getUniformLocation(this.pP, 'uScale') };
    this.aP = { p: gl.getAttribLocation(this.pP, 'aP'), hot: gl.getAttribLocation(this.pP, 'aHot') };
    var names = ['uField', 'uRes', 'uFieldRes', 'uT', 'uMouse', 'uSph', 'uFx'], i; this.uC = {};
    for (i = 0; i < names.length; i++) this.uC[names[i]] = gl.getUniformLocation(this.pC, names[i]);
    this.aQ = gl.getAttribLocation(this.pC, 'aPos');
    // wire + bead programs share the same uniforms
    var wn = ['uStage', 'uCen', 'uS', 'uDS', 'uRot', 'uT', 'uWhirl', 'uAmp', 'uCur', 'uSph', 'uMask', 'uMaskP', 'uDof', 'uSig', 'uPx', 'uBr', 'uLiq', 'uSpread', 'uMaxPS'], p;
    this.uW = {}; this.uB = {};
    for (i = 0; i < wn.length; i++) { this.uW[wn[i]] = gl.getUniformLocation(this.pW, wn[i]); this.uB[wn[i]] = gl.getUniformLocation(this.pB, wn[i]); }
    this.aW = ['aA', 'aP0', 'aP1', 'aP2', 'aP3'].map(function (n) { return gl.getAttribLocation(this.pW, n); }, this);
    this.aB = ['aB0', 'aB1', 'aB2', 'aB3'].map(function (n) { return gl.getAttribLocation(this.pB, n); }, this);
    // wire geometry is built once (CPU) and uploaded as static buffers; after that the GPU does everything
    if (!this.wd) this.wd = makeWires(this.cfg);
    this.wbuf = {};
    ['S', 'W', 'L', 'B'].forEach(function (k) {
      p = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, p); gl.bufferData(gl.ARRAY_BUFFER, this.wd[k].data, gl.STATIC_DRAW); this.wbuf[k] = p;
    }, this);
    this.quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    this.pbuf = gl.createBuffer();
    this.fieldTex = gl.createTexture(); this.fbo = gl.createFramebuffer(); this.fw = 2; this.fh = 2;
    return true;
  };
  P.sizeField = function () {
    var gl = this.gl;
    this.fw = Math.max(2, Math.round(this.cw * 0.62)); this.fh = Math.max(2, Math.round(this.ch * 0.62));
    gl.bindTexture(gl.TEXTURE_2D, this.fieldTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.fw, this.fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.fieldTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  /* ---------- events ---------- */
  P.bind = function () {
    var self = this, st = this.stage, root = this.root;
    this.onResize = function () { self.measure(); };
    if (g.ResizeObserver) { this.ro = new ResizeObserver(this.onResize); this.ro.observe(st); }
    else g.addEventListener('resize', this.onResize);

    function local(e) { var r = st.getBoundingClientRect(); self.ptr.x = e.clientX - r.left; self.ptr.y = e.clientY - r.top; }
    this.onMove = function (e) {
      local(e); self.ptr.on = true;
      if (self.ptr.down) { self.drag += (e.clientX - self.ptr.lx) * 0.008; self.ptr.lx = e.clientX; }
    };
    this.onDown = function (e) {
      local(e); self.ptr.on = true; self.ptr.down = true; self.ptr.lx = e.clientX;
      st.classList.add('is-grab'); self.burst(self.ptr.x, self.ptr.y);
    };
    this.onUp = function () { self.ptr.down = false; st.classList.remove('is-grab'); };
    this.onLeave = function (e) { if (e.pointerType !== 'touch') self.ptr.on = false; self.onUp(); };
    st.addEventListener('pointermove', this.onMove);
    st.addEventListener('pointerdown', this.onDown);
    st.addEventListener('pointerup', this.onUp);
    st.addEventListener('pointercancel', this.onLeave);
    st.addEventListener('pointerleave', this.onLeave);

    this.onEnter = function () { self.hov = true; };
    this.onOut = function () { self.hov = false; };
    var grid = root.querySelector('.sv__grid') || root;
    grid.addEventListener('pointerenter', this.onEnter); grid.addEventListener('pointerleave', this.onOut);
    this.grid = grid;

    if (g.IntersectionObserver) {
      this.io = new IntersectionObserver(function (en) { self.visible = en[en.length - 1].isIntersecting; if (self.visible) self.kick(); }, { threshold: 0.01 });
      this.io.observe(root);
    }
    this.onVis = function () { if (!document.hidden) self.kick(); };
    document.addEventListener('visibilitychange', this.onVis);
    this.canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.ctxLost = true; });
    this.canvas.addEventListener('webglcontextrestored', function () { self.ctxLost = false; if (self.setupGL()) { self.sizeField(); self.needsFrame = true; self.kick(); } });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { self.calcMask(); });
  };

  P.destroy = function () {
    this.alive = false; cancelAnimationFrame(this.raf);
    if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect();
    document.removeEventListener('visibilitychange', this.onVis);
    g.removeEventListener('resize', this.onResize);
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    this.root.classList.remove('is-live'); delete this.root.__sv;
  };

  /* ---------- layout + scene building ---------- */
  P.measure = function () {
    var W = this.stage.clientWidth, H = this.stage.clientHeight;
    if (!W || !H) return;
    if (W === this.W && H === this.H && !this.forceBuild) return;
    this.forceBuild = false;
    // Keep the four-pass liquid render crisp while avoiding a 4x pixel load on retina displays.
    var dpr = Math.min(g.devicePixelRatio || 1, 1.5);
    dpr = Math.min(dpr, Math.sqrt(2400000 / (W * H)));
    dpr = Math.max(dpr * this.q, 0.6);
    this.W = W; this.H = H; this.dpr = dpr; this.cw = Math.round(W * dpr); this.ch = Math.round(H * dpr);
    if (this.canvas.width !== this.cw || this.canvas.height !== this.ch) { this.canvas.width = this.cw; this.canvas.height = this.ch; this.sizeField(); }
    this.updLayoutClass();
    var sm = this.stacked; this.S = (sm ? Math.min(W / 2.1, H / 3.4) : Math.min(W / 3.3, H / 2.05)) * 0.78;
    // data-align="center" (from the background-only build) keeps the sphere centred instead of gliding right
    this.cx0 = W / 2; this.cy0 = H / 2; this.cxf = (sm || this.root.dataset.align === 'center') ? W / 2 : W * 0.69; this.cyf = sm ? H * 0.3 : H * 0.5; this.camMove();
    this.calcMask();
    this.u = clamp(this.S / 240, 0.6, 1.6);
    var first = !this.scn, self = this;
    this.scn = this.items.map(function (it, i) { return self.buildScene(SCENES[(+it.dataset.scene || i) % SCENES.length]); });
    if (first) this.makeParticles();
    else this.goTo(this.cur, { snap: true });
    this.needsFrame = true; this.kick();
  };

  // the text block (if any) -> a soft rectangle where wires are dimmed, so the copy always stays readable
  P.calcMask = function () {
    var section = this.root.closest('.hero'), cp = section && section.querySelector('.hero__copy'), sr = this.stage.getBoundingClientRect(), r;
    if (!cp || !sr.width) { this.mask = [-1e4, 0, 0, 0, 80, 0]; return; }
    r = cp.getBoundingClientRect();
    var pad = 26;
    this.mask = [-1e4, r.top - sr.top - pad, this.stacked ? 1e4 : r.right - sr.left + 70, r.bottom - sr.top + pad, this.stacked ? 90 : 160, 0.55];
  };

  P.buildScene = function (fn) {
    var b = new Builder(); fn(b);
    var S = this.S, u = this.u, sp = 2.3 * u / S, j, k, nb = 0, tot, f = 1, counts;
    b.beads.forEach(function (bd) { bd.n = bd.r >= 0.15 ? 8 : bd.r >= 0.1 ? 6 : 4; nb += bd.n; });
    b.edges.forEach(function (e) {
      var L = 0; e.cum = [0];
      for (j = 1; j < e.p.length; j++) { L += Math.hypot(e.p[j][0] - e.p[j - 1][0], e.p[j][1] - e.p[j - 1][1], e.p[j][2] - e.p[j - 1][2]); e.cum.push(L); }
      e.len = L;
    });
    var cap = Math.floor(this.o.pool * 0.97) - nb;
    for (k = 0; k < 6; k++) {
      counts = b.edges.map(function (e) { return Math.max(2, Math.round(e.len / (sp * f))); });
      tot = counts.reduce(function (a, c) { return a + c; }, 0);
      if (tot <= cap) break; f *= tot / cap * 1.02;
    }
    var n = tot + nb, sc = {
      n: n, beads: b.beads, edges: b.edges,
      pos: new Float32Array(n * 3), kind: new Uint8Array(n), bi: new Int16Array(n), ei: new Int16Array(n),
      es: new Float32Array(n), ep: new Float32Array(n), tw: new Float32Array(n), bs: new Float32Array(n), bw: new Float32Array(n),
      bp: new Float32Array(b.beads.length * 3), lab: [], own: new Int32Array(n).fill(-1)
    }, s = 0;
    b.edges.forEach(function (e, ei) {
      var seg = 1, t, L = e.len || 1e-6, a, c, m;
      for (j = 0; j < counts[ei]; j++) {
        t = (j + 0.5) / counts[ei] * L;
        while (seg < e.cum.length - 1 && e.cum[seg] < t) seg++;
        a = e.p[seg - 1]; c = e.p[seg]; m = (t - e.cum[seg - 1]) / ((e.cum[seg] - e.cum[seg - 1]) || 1e-6);
        sc.pos[s * 3] = a[0] + (c[0] - a[0]) * m; sc.pos[s * 3 + 1] = a[1] + (c[1] - a[1]) * m; sc.pos[s * 3 + 2] = a[2] + (c[2] - a[2]) * m;
        sc.kind[s] = 0; sc.ei[s] = ei; sc.es[s] = (j + 0.5) / counts[ei]; sc.ep[s] = ei * 1.3; sc.tw[s] = e.w; s++;
      }
    });
    var maxPS = this.maxPS * 0.95;
    b.beads.forEach(function (bd, bi) {
      var rpx = bd.r * S, size = Math.min(3.8 * rpx, maxPS), rho = 0.18 * bd.r + Math.max(0, 3.8 * rpx - size) / S * 0.25, yy, rr, a;
      if (bd.label && sc.lab.length < 4) sc.lab.push(bi);
      for (j = 0; j < bd.n; j++) {
        yy = 1 - (j + 0.5) * 2 / bd.n; rr = Math.sqrt(1 - yy * yy); a = j * 2.39996;
        sc.pos[s * 3] = Math.cos(a) * rr * rho; sc.pos[s * 3 + 1] = yy * rho; sc.pos[s * 3 + 2] = Math.sin(a) * rr * rho;
        sc.kind[s] = 1; sc.bi[s] = bi; sc.bs[s] = size; sc.bw[s] = 1.335 / bd.n; s++;
      }
    });
    sc.pulseEdges = b.edges.map(function (e, i) { return i; }).filter(function (i) { return b.edges[i].len > 0.3; });
    return sc;
  };

  /* ---------- particles ---------- */
  P.makeParticles = function () {
    var n = this.o.pool, i;
    this.N = n;
    this.x = new Float32Array(n); this.y = new Float32Array(n); this.z = new Float32Array(n);
    this.vx = new Float32Array(n); this.vy = new Float32Array(n); this.vz = new Float32Array(n);
    this.fl = new Float32Array(n); this.w = new Float32Array(n); this.size = new Float32Array(n); this.hot = new Float32Array(n);
    this.ph = new Float32Array(n); this.hx = new Float32Array(n); this.hy = new Float32Array(n); this.hz = new Float32Array(n);
    this.ox = new Float32Array(n); this.oy = new Float32Array(n); this.oz = new Float32Array(n);
    this.slot = new Int32Array(n).fill(-1); this.pend = new Int32Array(n).fill(-1); this.psw = new Float32Array(n).fill(-1);
    this.pcs = new Uint8Array(n); this.pcsn = new Uint8Array(n); this.vis = new Uint8Array(n);
    this.buf = new Float32Array(n * 6);
    var r = this.S * 0.42;
    for (i = 0; i < n; i++) {                   // start gathered in the middle, then get "created"
      var a = Math.random() * TAU, rd = Math.random() * r;
      this.ph[i] = Math.random() * TAU; this.x[i] = Math.cos(a) * rd; this.y[i] = Math.sin(a) * rd; this.z[i] = (Math.random() - 0.5) * r;
    }
    this.pulses = [];
    this.goTo(0, { intro: !this.reduced, snap: this.reduced });
  };

  P.pose = function () {
    var T = this.T, pt = this.ptr, yaw, pitch;
    yaw = 0.35 + (this.reduced ? 0 : 0.3 * Math.sin(T * 0.27)) + this.drag + (this.W ? (pt.x / this.W - 0.5) * 0.55 * pt.s : 0);
    pitch = 0.3 + (this.reduced ? 0 : 0.05 * Math.sin(T * 0.17)) + (this.H ? (pt.y / this.H - 0.5) * 0.25 * pt.s : 0);
    this.cy = Math.cos(yaw); this.sy = Math.sin(yaw); this.cp = Math.cos(pitch); this.sp = Math.sin(pitch);
  };
  P.rotP = function (x, y, z, o) {
    var x1 = x * this.cy + z * this.sy, z1 = -x * this.sy + z * this.cy;
    o.x = x1 * this.S; o.y = (y * this.cp - z1 * this.sp) * this.S; o.z = (y * this.sp + z1 * this.cp) * this.S;
  };
  P.updBeads = function () {
    var T = this.T, i, j, sc, bd, a, ca, sa, o;
    for (i = 0; i < this.scn.length; i++) {
      sc = this.scn[i];
      for (j = 0; j < sc.beads.length; j++) {
        bd = sc.beads[j]; o = bd.o;
        if (o) {
          a = o.ph + T * o.sp; ca = Math.cos(a) * o.r; sa = Math.sin(a) * o.r;
          sc.bp[j * 3] = o.u[0] * ca + o.v[0] * sa; sc.bp[j * 3 + 1] = o.u[1] * ca + o.v[1] * sa; sc.bp[j * 3 + 2] = o.u[2] * ca + o.v[2] * sa;
        } else { sc.bp[j * 3] = bd.x; sc.bp[j * 3 + 1] = bd.y + 0.012 * Math.sin(T * 0.9 + j * 1.7); sc.bp[j * 3 + 2] = bd.z; }
      }
    }
  };
  // model position of a slot (+ thread wobble), rotated into view space (px)
  P.place = function (sc, s, amp, ph, o) {
    var j = s * 3, x = sc.pos[j], y = sc.pos[j + 1], z = sc.pos[j + 2], T = this.T;
    if (sc.kind[s]) {
      var b3 = sc.bi[s] * 3, wb = 0.006 * Math.sin(T * 1.4 + ph * 3);
      x += sc.bp[b3] + wb; y += sc.bp[b3 + 1] + wb; z += sc.bp[b3 + 2] - wb;
    } else if (amp) {
      var e = sc.ep[s], t = sc.es[s], w = amp / this.S * Math.sin(t * Math.PI);
      x += Math.sin(t * 9 + T * 1.7 + e) * w; y += Math.cos(t * 8 + T * 1.3 + e * 1.7) * w; z += Math.sin(t * 7 + T * 1.1 + e * 0.7) * w;
    }
    this.rotP(x, y, z, o);
  };
  P.target = function (i, o, amp) {
    var s = this.slot[i];
    if (s < 0) {
      var T = this.T, u = this.u;
      o.x = this.hx[i] + Math.sin(T * 0.22 + this.ph[i]) * 46 * u; o.y = this.hy[i] + Math.cos(T * 0.19 + this.ph[i] * 1.3) * 38 * u; o.z = this.hz[i] + Math.sin(T * 0.17 + this.ph[i] * 0.7) * 30 * u;
      return;
    }
    this.place(this.scn[this.pcs[i]], s, amp, this.ph[i], o);
  };

  /* ---------- changing service: snap into droplets, flow, re-create ---------- */
  P.goTo = function (k, o) {
    o = o || {};
    var K = this.K; k = ((k % K) + K) % K;
    this.setActive(k);
    if (!this.live || !this.N) return;
    var sc = this.scn[k], T = this.T, snap = !!o.snap || this.reduced, intro = !!o.intro && !snap, n = this.N, m = sc.n, i, j, c;
    this.trT0 = T; this.introNow = intro;
    this.holdUntil = T + (snap ? 0 : 2.2) + this.o.interval / 1000; this.progA = T; this.progL = this.holdUntil - T;

    for (c = 0; c < this.chips.length; c++) {
      var bi = sc.lab[c]; this.chips[c].lastChild.textContent = bi === undefined ? '' : sc.beads[bi].label;
    }
    this.pose(); this.updBeads();
    var tmp = this.tmp, sk = new Float32Array(m), pk = new Float32Array(n), ps = [], ss = [];
    for (j = 0; j < m; j++) { this.place(sc, j, 0, 0, tmp); sk[j] = Math.atan2(tmp.y, tmp.x) + Math.hypot(tmp.x, tmp.y) * 1e-5; ss.push(j); }
    for (i = 0; i < n; i++) { pk[i] = Math.atan2(this.y[i], this.x[i]) + Math.hypot(this.x[i], this.y[i]) * 1e-5; ps.push(i); this.pend[i] = -1; }
    ps.sort(function (a, b) { return pk[a] - pk[b]; }); ss.sort(function (a, b) { return sk[a] - sk[b]; });
    for (j = 0; j < m; j++) this.pend[ps[Math.min(n - 1, Math.floor((j + 0.5) * n / m))]] = ss[j];
    this.snapNow = snap;
    for (i = 0; i < n; i++) {
      this.pcsn[i] = k;
      // intro: the liquid is born inside the ball only after it has bloomed (TL.bloom), then whirls out into the band
      this.psw[i] = T + (snap ? 0 : intro ? TL.bloom + 0.15 + Math.random() * 0.8 : 0.15 + Math.random() * 0.95);
      if (intro && this.pend[i] >= 0 && sc.kind[this.pend[i]]) this.psw[i] = T + TL.bloom + 0.1 + Math.random() * 0.3;
      if (snap) this.applySwitch(i);
    }
    this.snapNow = false;
    this.pulses = []; for (i = 0; i < 3; i++) this.newPulse(i);
    if (snap) this.settle();
    this.needsFrame = true; this.kick();
  };

  P.applySwitch = function (i) {
    var pd = this.pend[i], os = this.slot[i];
    this.psw[i] = -1;
    if (os >= 0 && this.scn[this.pcs[i]].own[os] === i) this.scn[this.pcs[i]].own[os] = -1;
    if (pd >= 0) { this.slot[i] = pd; this.pcs[i] = this.pcsn[i]; this.scn[this.pcs[i]].own[pd] = i; }
    else {
      this.slot[i] = -1; this.vis[i] = 0;
      this.hx[i] = (Math.random() * 2 - 1) * this.S * 1.15; this.hy[i] = (Math.random() * 2 - 1) * this.S * 1.1; this.hz[i] = (Math.random() * 2 - 1) * this.S * 0.6;
    }
    this.pend[i] = -1;
    if (!this.snapNow) {
      var a = Math.random() * TAU, b = Math.random() * 2 - 1, r = Math.sqrt(1 - b * b), sp = (this.introNow ? 34 : 70) + Math.random() * (this.introNow ? 70 : 130);
      this.vx[i] += Math.cos(a) * r * sp; this.vy[i] += Math.sin(a) * r * sp; this.vz[i] += b * sp; this.fl[i] = 1;
    }
  };

  P.settle = function () {
    var i, tmp = this.tmp, s, sc;
    this.pose(); this.updBeads();
    for (i = 0; i < this.N; i++) {
      if (this.psw[i] >= 0) this.applySwitch(i);
      this.target(i, tmp, 0);
      this.x[i] = tmp.x; this.y[i] = tmp.y; this.z[i] = tmp.z; this.vx[i] = this.vy[i] = this.vz[i] = 0; this.fl[i] = 0;
      s = this.slot[i];
      if (s < 0) { this.w[i] = this.vis[i] ? 0.8 : 0; this.size[i] = 17 * this.u; }
      else { sc = this.scn[this.pcs[i]]; if (sc.kind[s]) { this.w[i] = sc.bw[s]; this.size[i] = sc.bs[s]; } else { this.w[i] = 0.62; this.size[i] = 12.5 * sc.tw[s] * this.u; } }
    }
  };

  P.newPulse = function (i) {
    var sc = this.scn[this.cur], pe = sc.pulseEdges;
    if (!pe.length) { this.pulses[i] = { e: -1, s: 0, dir: 1, speed: 0 }; return; }
    this.pulses[i] = { e: pe[(Math.random() * pe.length) | 0], s: 0, dir: Math.random() < 0.5 ? 1 : -1, speed: 230 + Math.random() * 120 };
    if (this.pulses[i].dir < 0) this.pulses[i].s = 1;
  };

  /* ---------- cursor: burst and re-form ---------- */
  P.burst = function (px, py) {
    if (!this.live || !this.N || this.reduced) return;
    this.cu.va += 16 * this.cfg.pull;   // splat: the wires wobble too
    var cx = this.cxo, cy = this.cyo, R = 250 * this.u, DS = CAM * this.S, i, pf, dx, dy, d, f;
    for (i = 0; i < this.N; i++) {
      pf = DS / Math.max(DS * 0.2, DS - this.z[i]);
      dx = cx + this.x[i] * pf - px; dy = cy - this.y[i] * pf - py; d = Math.sqrt(dx * dx + dy * dy);
      if (d < R) {
        f = Math.pow(1 - d / R, 1.5);
        this.vx[i] += dx / (d + 1) * f * 420; this.vy[i] -= dy / (d + 1) * f * 420; this.vz[i] += (Math.random() - 0.5) * f * 380;
        this.fl[i] = Math.max(this.fl[i], f);
      }
    }
  };

  /* ---------- loop ---------- */
  P.start = function () {
    var self = this;
    this.last = performance.now();
    function frame(now) {
      self.raf = 0;
      if (!self.alive) return;
      var raw = (now - self.last) / 1000, dt = Math.min(0.08, Math.max(0.001, raw)); self.last = now;
      // automatic quality scaling: if the average frame is slower than ~51 fps, first thin the wires, then lower the resolution
      if (self.visible && !document.hidden && now - self.t0 > 2500 && raw < 0.5 && !self.qLock && !self.reduced) {
        self.fAcc += raw; self.fN++;
        if (self.fN >= 60) { if (self.fAcc / self.fN > 0.0195) self.downgrade(); self.fAcc = 0; self.fN = 0; }
      }
      var run = self.N > 0 && self.visible && !document.hidden && !self.ctxLost && !self.hold && (!self.reduced || self.needsFrame);
      if (run) { self.step(dt * (self.T < 5.5 ? self.cfg.speed : 1)); self.draw(); self.needsFrame = false; }
      // pause completely when off-screen or in a hidden tab (kick() restarts the loop when it comes back)
      if (self.alive && (self.reduced ? self.needsFrame : (self.visible && !document.hidden && !self.hold))) self.raf = requestAnimationFrame(frame);
    }
    this.frameFn = frame;
    this.raf = requestAnimationFrame(frame);
  };
  P.downgrade = function () {
    if (this.lod > 0.56) this.lod = Math.max(0.55, this.lod - 0.15);                                    // 1 -> .85 -> .7 -> .55 of the wires
    else if (this.q > 0.6) { this.q *= 0.85; this.forceBuild = true; this.measure(); }                     // then render at a lower resolution
  };
  // jump to a moment in the timeline and draw it (used for testing / screenshots). cur = [x, y] cursor position (css px)
  P.seek = function (t, cur) {
    var d, tc = cur ? Math.max(0, t - 1.0) : t;
    this.hold = true; this.qLock = true;
    while (this.T < t) {
      if (cur && this.T >= tc) { this.ptr.x = cur[0]; this.ptr.y = cur[1]; this.ptr.on = true; }
      d = Math.min(1 / 60, t - this.T); if (d < 1e-6) break; this.step(d);
    }
    this.draw();
  };
  P.kick = function () { this.last = performance.now(); if (!this.raf && this.alive && this.frameFn) this.raf = requestAnimationFrame(this.frameFn); };
  P.resume = function () { this.hold = false; this.last = performance.now(); this.kick(); };
  P.next = function () { this.goTo(this.cur + 1); };
  P.prev = function () { this.goTo(this.cur - 1); };
  P.play = function () { if (this.reduced) return; this.playing = true; this.holdUntil = this.T + 2; this.progA = this.T; this.progL = 2; this.setActive(this.cur); };
  P.pause = function () { this.playing = false; this.setActive(this.cur); };

  P.step = function (dt) {
    this.camMove();
    var T = (this.T += dt), N = this.N, S = this.S, u = this.u, DS = CAM * S, i, j, sc = this.scn[this.cur], tmp = this.tmp;

    if (this.playing && this.hov) this.holdUntil += dt;
    if (this.playing && !this.reduced && T > this.holdUntil) this.next();
    this.drag *= Math.exp(-0.25 * dt);
    this.pose(); this.updBeads();

    // text reveal is triggered by the simulation clock, so it always lands right after the glide
    if (!this.go && T > TL.text) {
      this.go = true;
      this.root.classList.add('is-go');
      this.root.dataset.introState = 'revealing';
      var hero = this.root.closest('.hero');
      if (hero) { hero.classList.remove('is-armed'); hero.classList.add('is-go'); }
      this.root.dispatchEvent(new CustomEvent('solensa:hero-intro', { bubbles: true }));
      g.dispatchEvent(new Event('solensa:hero-intro-complete'));
    }
    if ((++this.fc) % 90 === 0) this.calcMask();

    // sticky neck: an under-damped spring. It grips the cursor, trails behind it (stretch),
    // and on release overshoots and wobbles back to rest like syrup.
    var cu = this.cu, pn = this.ptr, ta = (pn.on && !this.reduced) ? this.cfg.pull : 0;
    if (pn.on && !cu.armed) { cu.x = pn.x; cu.y = pn.y; cu.vx = cu.vy = 0; cu.armed = true; }
    if (!pn.on && Math.abs(cu.a) < 0.02 && Math.abs(cu.va) < 0.05) cu.armed = false;
    cu.va += ((ta - cu.a) * 70 - cu.va * 6.2) * dt; cu.a += cu.va * dt;
    if (pn.on) { cu.vx += ((pn.x - cu.x) * 120 - cu.vx * 10.5) * dt; cu.vy += ((pn.y - cu.y) * 120 - cu.vy * 10.5) * dt; }
    else { cu.vx *= Math.exp(-5 * dt); cu.vy *= Math.exp(-5 * dt); }
    cu.x += cu.vx * dt; cu.y += cu.vy * dt;

    var energy = clamp(1 - (T - this.trT0 - 1.0) / 1.8, 0, 1), amp = (4.0 + 9 * energy) * u;
    var pt = this.ptr; pt.s += ((pt.on && !this.reduced ? 1 : 0) - pt.s) * (1 - Math.exp(-6 * dt));
    var PR = 150 * u, PR2 = PR * PR, ptx = pt.x - this.cxo, pty = this.cyo - pt.y;
    var kk = 1 - Math.exp(-9 * dt);
    if (pt.on) { pt.vx += (clamp((pt.x - pt.px) / dt, -1100, 1100) - pt.vx) * kk; pt.vy += (clamp(-(pt.y - pt.py) / dt, -1100, 1100) - pt.vy) * kk; }
    else { pt.vx *= Math.exp(-8 * dt); pt.vy *= Math.exp(-8 * dt); }
    pt.px = pt.x; pt.py = pt.y;

    for (i = 0; i < this.pulses.length; i++) {
      var pl = this.pulses[i];
      if (pl.e < 0) continue;
      pl.s += pl.dir * pl.speed * dt / Math.max(40, sc.edges[pl.e].len * S);
      if (pl.s > 1 || pl.s < 0) this.newPulse(i);
    }

    var x, y, z, vx, vy, vz, dx, dy, dz, dist, k, c, fl, s, scn, tw, ts, hot;
    for (i = 0; i < N; i++) {
      if (this.psw[i] >= 0 && T >= this.psw[i]) this.applySwitch(i);
      s = this.slot[i];
      this.target(i, tmp, s >= 0 && !this.scn[this.pcs[i]].kind[s] ? amp : 0);
      x = this.x[i]; y = this.y[i]; z = this.z[i]; vx = this.vx[i]; vy = this.vy[i]; vz = this.vz[i]; fl = this.fl[i];
      dx = tmp.x - x; dy = tmp.y - y; dz = tmp.z - z; dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      scn = s >= 0 ? this.scn[this.pcs[i]] : null;
      if (!scn) { k = 2.6; c = 1.5; } else if (scn.kind[s]) { k = 58; c = 8.5; } else { k = 74; c = 10.5; }

      if (fl > 0 || !scn) {                      // droplets ride a swirling flow toward their new place
        k *= (1 - 0.72 * fl);
        var fs = !scn ? 14 : 300 * fl;
        vx += (Math.sin(y * 0.012 + T * 0.8) + Math.sin((x + y) * 0.007 - T * 0.5)) * fs * dt;
        vy += (Math.cos(x * 0.011 - T * 0.7) + Math.cos((x - y) * 0.006 + T * 0.4)) * fs * dt;
        vz += (Math.sin(x * 0.009 + T * 0.6) + Math.cos(y * 0.01 - T * 0.5)) * fs * dt;
        if (scn) { fl += (clamp((dist - 10 * u) / (150 * u), 0, 1) - fl) * (1 - Math.exp(-5 * dt)); if (fl < 0.015) fl = 0; } else fl = 0;
      }

      var ax = dx * k - vx * c, ay = dy * k - vy * c, az = dz * k - vz * c;

      // cohesion: a thread behaves like one strand of syrup. Each drop is tied to its
      // two neighbours, so pulling one part stretches the rest and it snaps back as one piece.
      if (scn && !scn.kind[s] && fl < 0.6) {
        var oa = (s > 0 && !scn.kind[s - 1] && scn.ei[s - 1] === scn.ei[s]) ? scn.own[s - 1] : -1,
            ob = (s + 1 < scn.n && !scn.kind[s + 1] && scn.ei[s + 1] === scn.ei[s]) ? scn.own[s + 1] : -1,
            cn = 0, sx = 0, sy = 0, sz = 0, svx = 0, svy = 0, svz = 0;
        if (oa >= 0 && this.fl[oa] < 0.35) { cn++; sx += this.ox[oa]; sy += this.oy[oa]; sz += this.oz[oa]; svx += this.vx[oa]; svy += this.vy[oa]; svz += this.vz[oa]; }
        if (ob >= 0 && this.fl[ob] < 0.35) { cn++; sx += this.ox[ob]; sy += this.oy[ob]; sz += this.oz[ob]; svx += this.vx[ob]; svy += this.vy[ob]; svz += this.vz[ob]; }
        if (cn) {
          sx /= cn; sy /= cn; sz /= cn; svx /= cn; svy /= cn; svz /= cn;
          ax += (sx + dx) * 92 + (svx - vx) * 7; ay += (sy + dy) * 92 + (svy - vy) * 7; az += (sz + dz) * 92 + (svz - vz) * 7;
        }
      }

      if (pt.s > 0.01) {                         // cursor: sticky goo. It parts a little, then clings and drags
        var pf0 = DS / Math.max(DS * 0.2, DS - z), qx = x * pf0 - ptx, qy = y * pf0 - pty, q2 = qx * qx + qy * qy;
        if (q2 < PR2) {
          var q = Math.sqrt(q2) + 0.001, rr = q / PR, f = (1 - rr); f *= f * pt.s * (scn && scn.kind[s] ? 0.55 : 1);
          var mid = smooth(0.1, 0.45, rr), rad = 1350 * (1 - mid) - 1050 * mid;   // + pushes out, - pulls in
          ax += qx / q * f * rad - qy / q * f * 240 + (pt.vx - vx) * f * 9;
          ay += qy / q * f * rad + qx / q * f * 240 + (pt.vy - vy) * f * 9;
          az += Math.sin(this.ph[i] * 7) * f * 360;
          if (f > 0.45) fl = Math.max(fl, f * 0.34);
        }
      }

      vx += ax * dt; vy += ay * dt; vz += az * dt;
      x += vx * dt; y += vy * dt; z += vz * dt;
      this.x[i] = x; this.y[i] = y; this.z[i] = z; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz; this.fl[i] = fl;
      this.ox[i] = x - tmp.x; this.oy[i] = y - tmp.y; this.oz[i] = z - tmp.z;

      if (!scn) { tw = this.vis[i] ? 0.8 : 0; ts = 17 * u; }
      else if (scn.kind[s]) { tw = scn.bw[s]; ts = scn.bs[s]; }
      else { var bl = Math.sin(scn.es[s] * 24 - T * 1.35 + scn.ep[s] * 2.1); tw = (0.64 + 0.3 * fl) * (1 + 0.1 * bl); ts = (12.5 * scn.tw[s] * (1 + 0.3 * bl) + 11 * fl) * u; }
      this.w[i] += (tw - this.w[i]) * (1 - Math.exp(-(!scn ? 2.2 : 6) * dt));
      this.size[i] += (ts - this.size[i]) * (1 - Math.exp(-8 * dt));

      hot = 0;
      if (scn && !scn.kind[s] && this.pcs[i] === this.cur) {
        for (j = 0; j < this.pulses.length; j++) if (this.pulses[j].e === scn.ei[s]) hot = Math.max(hot, 1 - Math.abs(scn.es[s] - this.pulses[j].s) / 0.075);
      } else if (scn && scn.kind[s]) hot = 0.07;
      this.hot[i] += (clamp(hot, 0, 1) - this.hot[i]) * (1 - Math.exp(-14 * dt));

      var pf = DS / Math.max(DS * 0.2, DS - z), o = i * 6;
      this.buf[o] = this.cxo + x * pf; this.buf[o + 1] = this.cyo - y * pf; this.buf[o + 2] = this.size[i] * pf; this.buf[o + 3] = this.w[i]; this.buf[o + 4] = this.hot[i];
      this.buf[o + 5] = clamp(0.5 + z / S, 0, 1);   // depth (0 = behind the ball, 1 = in front) so the back of the band hides behind the core
    }

    // floating tags follow their droplets
    var lab = smooth(0.7, 1.5, T - this.trT0);
    for (i = 0; i < this.chips.length; i++) {
      var bi = sc.lab[i], ch = this.chips[i];
      if (bi === undefined) { ch.style.opacity = 0; continue; }
      this.rotP(sc.bp[bi * 3], sc.bp[bi * 3 + 1], sc.bp[bi * 3 + 2], tmp);
      var pf2 = DS / (DS - tmp.z), r = sc.beads[bi].r * S * pf2;
      ch.style.transform = 'translate3d(' + (this.cxo + tmp.x * pf2 + r + 12).toFixed(1) + 'px,' + (this.cyo - tmp.y * pf2).toFixed(1) + 'px,0) translateY(-50%)';
      ch.style.opacity = (lab * (0.35 + 0.65 * clamp(0.5 + tmp.z / (S * 1.6), 0, 1))).toFixed(3);
    }
    if (this.playing) this.items[this.cur].style.setProperty('--p', clamp((T - this.progA) / this.progL, 0, 1).toFixed(3));
  };

  P.draw = function () {
    var gl = this.gl;
    if (!gl || !this.N) return;
    var cfg = this.cfg, T = this.T;
    // pass 1 — every liquid particle (band, hoops, droplets) adds a blob to the liquid field
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, this.fw, this.fh);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(this.pP);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.pbuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.buf, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.aP.p); gl.vertexAttribPointer(this.aP.p, 4, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(this.aP.hot); gl.vertexAttribPointer(this.aP.hot, 2, gl.FLOAT, false, 24, 16);
    gl.uniform2f(this.uP.stage, this.W, this.H);
    gl.uniform1f(this.uP.scale, this.dpr * this.fw / this.cw);
    gl.drawArrays(gl.POINTS, 0, this.N);
    gl.disableVertexAttribArray(this.aP.p); gl.disableVertexAttribArray(this.aP.hot);

    // pass 2 — composite: background, glow, glass sphere + core, silver liquid, grain
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.cw, this.ch);
    gl.disable(gl.BLEND);
    gl.useProgram(this.pC);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(this.aQ); gl.vertexAttribPointer(this.aQ, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.fieldTex);
    var u = this.uC, pop = this.popF(), vis = clamp(pop * 1.5, 0, 1);
    gl.uniform1i(u.uField, 0);
    gl.uniform2f(u.uRes, this.cw, this.ch); gl.uniform2f(u.uFieldRes, this.fw, this.fh);
    gl.uniform1f(u.uT, T);
    gl.uniform3f(u.uMouse, this.ptr.x / this.W, 1 - this.ptr.y / this.H, this.ptr.s);
    gl.uniform4f(u.uSph, this.cxo / this.W, 1 - this.cyo / this.H, 0.5 * this.S / this.H * pop, vis);
    gl.uniform4f(u.uFx, cfg.glow, cfg.grain, this.stacked ? 0 : 0.85, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disableVertexAttribArray(this.aQ);

    // pass 3 — hairline wires (additive) + chrome beads (over), all computed on the GPU
    this.drawWires(pop, vis);
  };

  // set the uniforms both the wire and the bead programs share
  P.wireUniforms = function (U, pop, vis) {
    var gl = this.gl, S = this.S, cu = this.cu, T = this.T, cfg = this.cfg, u = this.u, m = this.mask;
    gl.uniform2f(U.uStage, this.W, this.H);
    gl.uniform2f(U.uCen, this.cxo, this.cyo);
    gl.uniform1f(U.uS, S); gl.uniform1f(U.uDS, CAM * S);
    gl.uniform4f(U.uRot, this.cy, this.sy, this.cp, this.sp);
    gl.uniform1f(U.uT, T);
    // intro whirl: the outer wires spiral, then unwind with an ease-out and stop (TL.whirlEnd)
    gl.uniform1f(U.uWhirl, 4.4 * (1 - smooth(TL.wires - 0.1, TL.whirlEnd, T)));
    gl.uniform1f(U.uAmp, 0.040 * cfg.waves);
    gl.uniform4f(U.uCur, cu.x, cu.y, cu.a, 118 * u);
    gl.uniform4f(U.uSph, this.cxo, this.cyo, 0.5 * S * pop, vis);
    gl.uniform4f(U.uMask, m[0], m[1], m[2], m[3]);
    gl.uniform2f(U.uMaskP, m[4], m[5] * smooth(TL.glide - 0.2, TL.glide + 1.2, T));   // the text-side dimming arrives with the glide
    gl.uniform3f(U.uDof, 0.10, 0.8 * cfg.dof, 2.4);
    // hairline sigma: ~1 px FWHM, never thinner than half a device pixel (that is what keeps thin strands continuous, not dotted)
    gl.uniform2f(U.uSig, 0.40 * cfg.thickness, Math.max(0.5 / this.dpr, 0.36) * Math.min(cfg.thickness, 1.2));
    gl.uniform1f(U.uPx, 1 / this.dpr);
    gl.uniform1f(U.uBr, 0.36 * cfg.brightness);
    gl.uniform1f(U.uLiq, 0.8 * cfg.thickness * u);
    gl.uniform1f(U.uSpread, this.stacked ? 0.55 : 1.0);
    if (U.uMaxPS) gl.uniform1f(U.uMaxPS, this.maxPS);
  };

  P.drawWires = function (pop, vis) {
    var gl = this.gl, d = this.wd, w = this.wbuf, a, nS, nW, nB, lod = this.lod;
    if (!d) return;
    nS = Math.max(1, Math.round(d.S.n * lod)); nW = Math.round(d.W.n * clamp(lod * 1.05 - 0.02, 0, 1)); nB = Math.max(14, Math.round(d.B.n * lod));
    gl.enable(gl.BLEND);

    // strands + web: one triangle strip per wire, joined with degenerate triangles
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(this.pW);
    this.wireUniforms(this.uW, pop, vis);
    gl.uniform1f(this.uW.uAmp, 0.040 * this.cfg.waves);
    for (a = 0; a < this.aW.length; a++) gl.enableVertexAttribArray(this.aW[a]);
    var bind = function (self, buf) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      var st = FPV * 4; gl.vertexAttribPointer(self.aW[0], 4, gl.FLOAT, false, st, 0); gl.vertexAttribPointer(self.aW[1], 4, gl.FLOAT, false, st, 16);
      gl.vertexAttribPointer(self.aW[2], 4, gl.FLOAT, false, st, 32); gl.vertexAttribPointer(self.aW[3], 4, gl.FLOAT, false, st, 48); gl.vertexAttribPointer(self.aW[4], 4, gl.FLOAT, false, st, 64);
    };
    bind(this, w.S); gl.drawArrays(gl.TRIANGLE_STRIP, 0, nS * d.S.vps);
    if (nW > 0) { bind(this, w.W); gl.drawArrays(gl.TRIANGLE_STRIP, 0, nW * d.W.vps); }
    // liquid-chrome strands: opaque glossy ribbons drawn over the hairlines
    var nL = Math.round(d.L.n * lod);
    if (nL > 0) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); bind(this, w.L); gl.drawArrays(gl.TRIANGLE_STRIP, 0, nL * d.L.vps); }
    for (a = 0; a < this.aW.length; a++) gl.disableVertexAttribArray(this.aW[a]);

    // beads: chrome points with soft bokeh when far from the focus plane
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.pB);
    this.wireUniforms(this.uB, pop, vis);
    gl.bindBuffer(gl.ARRAY_BUFFER, w.B);
    for (a = 0; a < 4; a++) { gl.enableVertexAttribArray(this.aB[a]); gl.vertexAttribPointer(this.aB[a], 4, gl.FLOAT, false, FPB * 4, a * 16); }
    gl.drawArrays(gl.POINTS, 0, nB);
    for (a = 0; a < 4; a++) gl.disableVertexAttribArray(this.aB[a]);
    gl.disable(gl.BLEND);
  };

  // intro: the glass ball blooms at the screen centre, then the camera glides the whole structure to its place
  function eio(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  P.popF = function () {                       // ease-out-back: a soft bloom with a hair of overshoot, no snap
    if (this.reduced) return 1;
    var t = clamp((this.T - TL.bloom) / TL.bloomDur, 0, 1) - 1;
    return 1 + 2.2 * t * t * t + 1.2 * t * t;
  };
  P.camMove = function () {
    var f = this.reduced ? 1 : eio((this.T - TL.glide) / TL.glideDur), T = this.reduced ? 0 : this.T;
    // gentle idle drift of the whole structure (fades in once it has settled)
    var dr = this.reduced ? 0 : smooth(3.5, 6, this.T) * this.cfg.waves, u = this.u || 1;
    this.cxo = this.cx0 + (this.cxf - this.cx0) * f + Math.sin(T * 0.23) * 6 * u * dr;
    var rise = this.reduced ? 0 : 1 - smooth(TL.point, TL.bloom, this.T);
    this.cyo = this.cy0 + (this.cyf - this.cy0) * f + this.H * 0.3 * rise + Math.cos(T * 0.19) * 5 * u * dr;
  };
  // the hero has no service list, caption or tags (removed from the original engine)
  P.buildUI = function () { this.root.classList.add('is-ready'); this.chips = []; };
  P.setActive = function (k) { this.cur = k; };

  /* ---------- boot ---------- */
  SV.init = function (target, opts) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return null;
    if (el.__sv) return el.__sv;
    var inst = new SV(el, opts); el.__sv = inst; return inst;
  };
  /* ---------- magnetic buttons: they lean toward the cursor while it hovers them (CSS does the easing) ---------- */
  function magnetic(el) {
    var mq = g.matchMedia;
    if (el.__mag || (mq && (mq('(prefers-reduced-motion: reduce)').matches || mq('(hover: none)').matches))) return;
    el.__mag = 1;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.26).toFixed(1) + 'px');
      el.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.36).toFixed(1) + 'px');
    });
    el.addEventListener('pointerleave', function () { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
  }
  function auto() {
    var els = document.querySelectorAll('[data-solensa-hero]'), i, b, k;
    for (i = 0; i < els.length; i++) { SV.init(els[i]); b = els[i].querySelectorAll('.btn'); for (k = 0; k < b.length; k++) magnetic(b[k]); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
  g.SolensaHero = SV;
})(window);
