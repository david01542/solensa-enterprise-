/* ==========================================================================
   Solensa — Services · silver venom liquid
   Vanilla JS + WebGL. No dependencies, no build step, no background image.

   - Every service is a 3D structure made of ~3000 liquid-metal particles
     (metaball field shaded as polished silver). It turns in perspective.
   - Move the cursor: the liquid parts around it and swirls. Click or tap: it
     bursts apart and re-forms. Drag: spin the structure.
   - Changing service snaps the threads into droplets that flow to new places
     and build the next structure.

   Use:  <section class="sv" data-sv> … </section>   (see index.html)
   API:  el.__sv.goTo(i) / next() / prev() / play() / pause() / destroy()
   ========================================================================== */
(function (g) {
  'use strict';
  /* eslint-disable @typescript-eslint/no-this-alias -- callbacks share this standalone script instance. */

  var TAU = Math.PI * 2, CAM = 3.6;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* ---------- shaders ---------- */
  var VS_P = [
    'attribute vec4 aP;', 'attribute float aHot;', 'uniform vec2 uStage;', 'uniform float uScale;',
    'varying float vW;', 'varying float vH;',
    'void main(){',
    '  vec2 c = aP.xy / uStage * 2.0 - 1.0; c.y = -c.y;',
    '  gl_Position = vec4(c, 0.0, 1.0);',
    '  gl_PointSize = max(aP.z * uScale, 1.0);',
    '  vW = aP.w; vH = aHot;',
    '}'
  ].join('\n');

  var FS_P = [
    'precision mediump float;', 'varying float vW;', 'varying float vH;',
    'void main(){',
    '  vec2 c = gl_PointCoord * 2.0 - 1.0;',
    '  float d2 = dot(c, c);',
    '  if (d2 > 1.0) discard;',
    '  float g = max(exp(-2.3 * d2) - 0.1003, 0.0) * 1.1115 * vW * 0.5;',
    '  gl_FragColor = vec4(g, g * vH, 0.0, 1.0);',
    '}'
  ].join('\n');

  var VS_Q = [
    'attribute vec2 aPos;', 'varying vec2 vUv;',
    'void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }'
  ].join('\n');

  var FS_C = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'uniform sampler2D uField;', 'uniform vec2 uRes;', 'uniform vec2 uFieldRes;', 'uniform float uT;', 'uniform vec3 uMouse;',
    'varying vec2 vUv;',
    'float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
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
    '  vec2 q = (suv - 0.5) * vec2(1.0, 0.9);',
    '  vec3 bg = mix(vec3(0.034, 0.038, 0.044), vec3(0.006, 0.007, 0.009), smoothstep(0.0, 0.75, length(q)));',
    '  bg += (hash(gl_FragCoord.xy + fract(uT)) - 0.5) * 0.014;',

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
    // thin bright meniscus where the goo meets the dark, like a wet edge
    '  col += vec3(0.85, 0.93, 1.0) * (1.0 - smoothstep(0.0, 0.55, abs(f - 0.62))) * 0.22;',
    // thick liquid gets a deeper, darker chrome core
    '  col *= 1.0 - 0.18 * smoothstep(1.2, 2.0, f);',
    '  col += vec3(0.7, 0.82, 1.0) * fres * 0.35;',

    // energy pulses running through the threads
    '  float hot = clamp(c0.g / max(c0.r, 0.004), 0.0, 1.0);',
    '  col += vec3(0.5, 1.0, 0.78) * hot * (0.2 + 0.8 * smoothstep(0.55, 1.4, f)) * 0.55;',

    '  bg *= 1.0 - 0.55 * smoothstep(0.03, 0.5, f);',
    '  vec3 outc = mix(bg, col, mask);',
    '  outc += vec3(0.55, 0.65, 0.78) * smoothstep(0.04, 0.55, f) * (1.0 - mask) * 0.15;',
    '  outc += vec3(0.5, 1.0, 0.8) * hot * smoothstep(0.1, 0.55, f) * (1.0 - mask) * 0.2;',
    '  vec2 md = (suv - uMouse.xy) * vec2(uRes.x / uRes.y, 1.0);',
    '  outc += vec3(0.6, 0.7, 0.8) * exp(-dot(md, md) * 18.0) * 0.05 * uMouse.z;',
    '  gl_FragColor = vec4(outc, 1.0);',
    '}'
  ].join('\n');

  /* ======================================================================
     SCENES — one 3D structure per service. Model space is about ±1.1.
     b.line / b.poly / b.curve / b.ring = liquid threads
     b.bead(x, y, z, radius, label, orbit) = liquid droplet (label → floating tag)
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
    // 0 · Digital Marketing — a growth arc climbing off a market plane into qualified pipeline
    function (b) {
      var y0 = -0.62, gg = 0.8, arc, m;
      b.poly([[-gg, y0, -gg], [gg, y0, -gg], [gg, y0, gg], [-gg, y0, gg]], true, 0.8);
      b.line([-gg, y0, 0], [gg, y0, 0], 0.75); b.line([0, y0, -gg], [0, y0, gg], 0.75);
      arc = b.curve([-0.55, y0, 0.45], [-0.15, -0.45, 0.3], [0.15, 0.15, 0.1], [0.5, 0.6, -0.1], 1.35);
      b.bead(0.5, 0.62, -0.1, 0.13, 'Qualified pipeline');
      b.line([0.5, 0.5, -0.1], [0.5, y0, -0.1], 0.8);
      m = arc[16]; b.bead(m[0], m[1], m[2], 0.06, 'Content & paid');
      b.bead(-0.42, y0, -0.38, 0.055, 'Positioning'); b.bead(0.4, y0, 0.42, 0.055, 'Analytics');
      b.bead(-0.55, y0, 0.45, 0.045); b.bead(0.38, y0, -0.42, 0.04);
    },
    // 1 · Enterprise Systems — a 3D workflow: hub, spokes and cross-links in space
    function (b) {
      var n = 9, i, p, q, a, yy, rr, pts = [];
      b.bead(0, 0, 0, 0.19, 'Workflow automation');
      for (i = 0; i < n; i++) {
        yy = 1 - (i + 0.5) * 2 / n; rr = Math.sqrt(1 - yy * yy); a = i * 2.39996 + 0.5;
        p = [Math.cos(a) * rr * 0.82, yy * 0.74, Math.sin(a) * rr * 0.82]; pts.push(p);
        b.line([0, 0, 0], p, 1);
        b.bead(p[0], p[1], p[2], 0.065, i === 1 ? 'ERP' : i === 4 ? 'CRM' : i === 7 ? 'HRM' : null);
      }
      for (i = 0; i < n; i++) {
        p = pts[i]; q = pts[(i + 3) % n];
        b.curve(p, [p[0] * 1.12, p[1] * 1.12, p[2] * 1.12], [q[0] * 1.12, q[1] * 1.12, q[2] * 1.12], q, 0.8);
      }
    },
    // 2 · SEO — a search lens with a ranking climb inside it
    function (b) {
      var c = [-0.12, 0.12], R = 0.5, z = 0.09, i, a, x, y, bx = [-0.34, -0.14, 0.06], top = [0, 0.2, 0.4];
      b.ring([c[0], c[1], z], R, [1, 0, 0], [0, 1, 0], 1.1); b.ring([c[0], c[1], -z], R, [1, 0, 0], [0, 1, 0], 1.1);
      for (i = 0; i < 8; i++) { a = i / 8 * TAU; x = c[0] + Math.cos(a) * R; y = c[1] + Math.sin(a) * R; b.line([x, y, z], [x, y, -z], 0.8); }
      b.line([0.234, -0.234, 0.05], [0.66, -0.66, 0.05], 1.2); b.line([0.234, -0.234, -0.05], [0.66, -0.66, -0.05], 1.2);
      b.bead(0.72, -0.72, 0, 0.075);
      for (i = 0; i < 3; i++) { b.line([bx[i], -0.12, 0], [bx[i], top[i], 0], 1); b.bead(bx[i], top[i], 0, 0.04); }
      b.path([[bx[0], top[0], 0], [bx[1], top[1], 0], [bx[2], top[2], 0], [0.14, 0.46, 0]], 0.9);
      b.bead(0.14, 0.46, 0, 0.06, '#1 ranking');
      b.bead(-0.8, 0.6, 0.3, 0.05, 'Keywords'); b.line([-0.8, 0.6, 0.3], [-0.553, 0.37, z], 0.8);
      b.bead(0.56, 0.66, 0.3, 0.05, 'Technical SEO'); b.line([0.56, 0.66, 0.3], [0.2, 0.503, z], 0.8);
      b.bead(-0.72, -0.5, 0.25, 0.05, 'Backlinks'); b.line([-0.72, -0.5, 0.25], [-0.53, -0.167, z], 0.8);
    },
    // 3 · Software — three layers joined by a flow of data
    function (b) {
      var ys = [-0.55, 0, 0.55], hw = 0.64, hd = 0.5, i, j, cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (i = 0; i < 3; i++) {
        b.poly(cs.map(function (c) { return [c[0] * hw, ys[i], c[1] * hd]; }), true, 1);
        b.line([-hw, ys[i], 0], [hw, ys[i], 0], 0.75);
      }
      for (j = 0; j < 4; j++) for (i = 0; i < 2; i++) b.line([cs[j][0] * hw, ys[i], cs[j][1] * hd], [cs[j][0] * hw, ys[i + 1], cs[j][1] * hd], 0.9);
      b.curve([0.2, -0.55, 0.1], [0.35, -0.35, 0.35], [-0.4, -0.2, -0.35], [-0.2, 0, -0.1], 1.2);
      b.curve([-0.2, 0, -0.1], [0, 0.2, 0.3], [0.3, 0.35, -0.3], [0.1, 0.55, 0.05], 1.2);
      b.bead(0.2, -0.55, 0.1, 0.075, 'Data'); b.bead(-0.2, 0, -0.1, 0.075, 'Backend & API'); b.bead(0.1, 0.55, 0.05, 0.075, 'Frontend');
      cs.forEach(function (c) { b.bead(c[0] * hw, 0, c[1] * hd, 0.035); });
    },
    // 4 · Websites — a browser window with a second layer behind it
    function (b) {
      function rect(x0, y0, x1, y1, z, w) { b.poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], true, w); }
      rect(-0.8, -0.58, 0.8, 0.58, 0.12, 1.1); b.line([-0.8, 0.38, 0.12], [0.8, 0.38, 0.12], 0.9);
      rect(-0.66, -0.02, 0, 0.27, 0.12, 0.9); b.ring([0.42, 0.08, 0.12], 0.17, [1, 0, 0], [0, 1, 0], 0.9);
      rect(-0.66, -0.46, -0.3, -0.18, 0.12, 0.8); rect(-0.14, -0.46, 0.22, -0.18, 0.12, 0.8); rect(0.38, -0.46, 0.74, -0.18, 0.12, 0.8);
      rect(-0.7, -0.5, 0.9, 0.66, -0.3, 0.8);
      b.line([-0.8, -0.58, 0.12], [-0.7, -0.5, -0.3], 0.8); b.line([0.8, -0.58, 0.12], [0.9, -0.5, -0.3], 0.8);
      b.line([0.8, 0.58, 0.12], [0.9, 0.66, -0.3], 0.8); b.line([-0.8, 0.58, 0.12], [-0.7, 0.66, -0.3], 0.8);
      b.bead(-0.7, 0.48, 0.12, 0.03); b.bead(-0.6, 0.48, 0.12, 0.03); b.bead(-0.5, 0.48, 0.12, 0.03);
      b.bead(-0.66, 0.27, 0.12, 0.055, 'Design'); b.bead(0.42, 0.08, 0.12, 0.06, 'Performance');
      b.bead(0.74, -0.18, 0.12, 0.05, 'CMS'); b.bead(-0.14, -0.46, 0.12, 0.05, 'Accessibility');
    },
    // 5 · AI Systems — a layered neural network
    function (b) {
      var xs = [-0.82, -0.28, 0.28, 0.82], cn = [3, 5, 5, 3], L = [], i, j, k, p;
      var lab = { '0-1': 'Inputs', '1-2': 'Training', '2-2': 'Inference', '3-1': 'Decisions' };
      for (i = 0; i < 4; i++) { L[i] = []; for (j = 0; j < cn[i]; j++) L[i].push([xs[i], (j - (cn[i] - 1) / 2) * 0.34, (((j * 37 + i * 17) % 5) - 2) * 0.11]); }
      for (i = 0; i < 3; i++) for (j = 0; j < cn[i]; j++) for (k = 0; k < cn[i + 1]; k++) if ((j * 7 + k * 3 + i) % 3 !== 0) b.line(L[i][j], L[i + 1][k], 0.8);
      for (i = 0; i < 4; i++) for (j = 0; j < cn[i]; j++) { p = L[i][j]; b.bead(p[0], p[1], p[2], 0.055, lab[i + '-' + j] || null); }
    },
    // 6 · R&D — a gyroscope: nucleus, three rings, orbiting beads
    function (b) {
      var R = 0.76, us = [[1, 0, 0], [1, 0, 0], [1, 0, 0]], vs = [[0, 1, 0], [0, 0.5, 0.866], [0, 0.5, -0.866]], labs = ['Machine learning', 'Deep learning', 'Prototypes'], i;
      b.bead(0, 0, 0, 0.19, 'Research');
      for (i = 0; i < 3; i++) b.ring([0, 0, 0], R, us[i], vs[i], 1);
      for (i = 0; i < 3; i++) {
        b.bead(0, 0, 0, 0.065, labs[i], { u: us[i], v: vs[i], r: R, sp: 0.55 + i * 0.12, ph: i * 2.1 });
        b.bead(0, 0, 0, 0.035, null, { u: us[i], v: vs[i], r: R, sp: -(0.9 + i * 0.1), ph: i * 1.3 + 1 });
      }
    },
    // 7 · Cloud & Integration — a cloud above a platform, systems wired up into it
    function (b) {
      var cl = [[-0.42, 0.4, 0, 0.13], [0, 0.56, 0.04, 0.17], [0.42, 0.4, 0, 0.13], [-0.2, 0.24, 0.16, 0.1], [0.2, 0.24, 0.14, 0.1]];
      var gn = [[-0.62, -0.52, 0.12, 'Legacy systems'], [0, -0.52, 0.5, 'Integration'], [0.62, -0.52, -0.12, 'Cloud migration']];
      var tg = [[-0.2, 0.17, 0.16], [0, 0.4, 0.04], [0.2, 0.17, 0.14]];
      cl.forEach(function (c, i) { b.bead(c[0], c[1], c[2], c[3], i === 1 ? 'Cloud platform' : null); });
      b.ring([0, -0.62, 0], 0.88, [1, 0, 0], [0, 0, 1], 0.85);
      gn.forEach(function (p, i) { b.bead(p[0], p[1], p[2], 0.07, p[3]); b.curve([p[0], p[1], p[2]], [p[0], -0.1, p[2]], [tg[i][0], 0.0, tg[i][2]], tg[i], 1.1); });
      b.line([gn[0][0], gn[0][1], gn[0][2]], [gn[1][0], gn[1][1], gn[1][2]], 0.8);
      b.line([gn[1][0], gn[1][1], gn[1][2]], [gn[2][0], gn[2][1], gn[2][2]], 0.8);
    }
  ];

  /* ====================================================================== */
  function SV(root, opts) {
    this.root = root;
    var d = root.dataset || {};
    this.o = { interval: +(d.interval || 7000), autoplay: d.autoplay !== 'false', pool: +(d.particles || 1800) };
    if (opts) for (var k in opts) this.o[k] = opts[k];
    this.reduced = !!(g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.stage = root.querySelector('.sv__stage');
    this.items = [].slice.call(root.querySelectorAll('.sv__item'));
    this.K = this.items.length;
    if (!this.K || !this.stage) return;

    this.cur = 0; this.T = 0; this.q = 1; this.fAcc = 0; this.fN = 0; this.t0 = performance.now();
    this.playing = this.o.autoplay && !this.reduced; this.hov = false; this.visible = true; this.alive = true; this.raf = 0;
    this.ptr = { x: 0, y: 0, on: false, s: 0, down: false, lx: 0, vx: 0, vy: 0, px: 0, py: 0 };
    this.drag = 0; this.holdUntil = 0; this.progA = 0; this.progL = 1; this.trT0 = -99; this.scrollRaf = 0;
    this.live = false; this.N = 0; this.tmp = { x: 0, y: 0, z: 0 };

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

  P.fallback = function () {
    this.live = false;
    this.root.classList.remove('is-live');
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    this.setActive(this.cur);
  };

  /* ---------- UI: list, caption, tags, controls ---------- */
  P.buildUI = function () {
    var self = this, st = this.stage, i;
    this.root.classList.add('is-ready');

    this.items.forEach(function (it, idx) {
      var b = it.querySelector('.sv__toggle');
      if (!b) return;
      b.addEventListener('click', function () { self.goTo(idx); self.holdUntil = self.T + self.o.interval / 1000 + 4; });
    });

    var labs = document.createElement('div'); labs.className = 'sv__labels'; labs.setAttribute('aria-hidden', 'true');
    this.chips = [];
    for (i = 0; i < 4; i++) {
      var c = document.createElement('span'); c.className = 'sv__chip';
      c.innerHTML = '<i class="sv__brk"></i><b></b>';
      labs.appendChild(c); this.chips.push(c);
    }
    st.appendChild(labs);

    var hud = document.createElement('div'); hud.className = 'sv__hud';
    hud.innerHTML = '<div class="sv__caption"><i class="sv__sq"></i><span class="sv__idx"></span><span class="sv__name"></span></div><div class="sv__ctrls"></div>';
    var ctr = hud.lastChild, icon = {
      prev: '<svg viewBox="0 0 16 16"><path d="M10.5 2.5 5 8l5.5 5.5-1.2 1.2L2.6 8l6.7-6.7z"/></svg>',
      next: '<svg viewBox="0 0 16 16"><path d="M5.5 2.5 11 8l-5.5 5.5 1.2 1.2L13.4 8 6.7 1.3z"/></svg>',
      pause: '<svg viewBox="0 0 16 16"><path d="M4 2h3v12H4zM9 2h3v12H9z"/></svg>',
      play: '<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>'
    };
    function btn(label, html, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sv__btn2';
      b.setAttribute('aria-label', label); b.innerHTML = html; b.addEventListener('click', fn); ctr.appendChild(b); return b;
    }
    btn('Previous service', icon.prev, function () { self.prev(); });
    btn('Next service', icon.next, function () { self.next(); });
    this.ppBtn = btn('Pause autoplay', this.playing ? icon.pause : icon.play, function () { if (self.playing) self.pause(); else self.play(); });
    st.appendChild(hud);
    this.icon = icon; this.capIdx = hud.querySelector('.sv__idx'); this.capName = hud.querySelector('.sv__name');
    this.setActive(0);
  };

  P.setActive = function (k) {
    var i, it, nm = this.items[k].querySelector('.sv__nm');
    for (i = 0; i < this.K; i++) {
      it = this.items[i];
      it.classList.toggle('is-active', i === k);
      var toggle = it.querySelector('.sv__toggle');
      if (toggle) toggle.setAttribute('aria-expanded', i === k ? 'true' : 'false');
      if (i !== k) it.style.removeProperty('--p');
    }
    this.cur = k;
    this.capIdx.textContent = ('0' + (k + 1)).slice(-2) + ' / ' + ('0' + this.K).slice(-2);
    this.capName.textContent = nm ? nm.textContent : '';
    this.ppBtn.innerHTML = this.playing ? this.icon.pause : this.icon.play;
    this.ppBtn.setAttribute('aria-label', this.playing ? 'Pause autoplay' : 'Play autoplay');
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
    } catch (e) {
      if (g.console) console.warn('[solensa-services] WebGL unavailable, showing the list only.', e);
      return false;
    }
    var r = gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE); this.maxPS = r ? r[1] : 64;
    this.uP = { stage: gl.getUniformLocation(this.pP, 'uStage'), scale: gl.getUniformLocation(this.pP, 'uScale') };
    this.aP = { p: gl.getAttribLocation(this.pP, 'aP'), hot: gl.getAttribLocation(this.pP, 'aHot') };
    var names = ['uField', 'uRes', 'uFieldRes', 'uT', 'uMouse'], i; this.uC = {};
    for (i = 0; i < names.length; i++) this.uC[names[i]] = gl.getUniformLocation(this.pC, names[i]);
    this.aQ = gl.getAttribLocation(this.pC, 'aPos');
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

    // Pin the visual while the service list scrolls and morph it for the row
    // nearest the reading line. The row content itself stays in normal flow.
    this.onScroll = function () {
      if (self.scrollRaf) return;
      self.scrollRaf = requestAnimationFrame(function () {
        self.scrollRaf = 0;
        if (!self.alive || !self.root.isConnected) return;
        var list = self.root.querySelector('.sv__list');
        if (!list) return;
        var bounds = list.getBoundingClientRect(), vh = g.innerHeight;
        if (bounds.bottom < vh * 0.18 || bounds.top > vh * 0.88) return;
        var line = vh * 0.52, best = -1, distance = Infinity;
        self.items.forEach(function (item, index) {
          item.style.setProperty('--sv-scroll-progress', '0');
          var rect = item.getBoundingClientRect();
          var center = rect.top + rect.height / 2;
          if (center < vh * 0.12 || center > vh * 0.9) return;
          var delta = Math.abs(center - line);
          if (delta < distance) { distance = delta; best = index; }
        });
        if (best >= 0 && distance < vh * 0.3) {
          var active = self.items[best], activeRect = active.getBoundingClientRect();
          active.style.setProperty('--sv-scroll-progress', clamp((vh * 0.76 - activeRect.top) / (activeRect.height + vh * 0.2), 0, 1).toFixed(3));
          if (best !== self.cur) self.goTo(best);
        }
      });
    };
    g.addEventListener('scroll', this.onScroll, { passive: true });
    g.addEventListener('resize', this.onScroll, { passive: true });
    this.onScroll();

    if (g.IntersectionObserver) {
      this.io = new IntersectionObserver(function (en) { self.visible = en[en.length - 1].isIntersecting; if (self.visible) self.kick(); }, { threshold: 0.01 });
      this.io.observe(root);
    }
    this.onVis = function () { if (!document.hidden) self.kick(); };
    document.addEventListener('visibilitychange', this.onVis);
    this.canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.ctxLost = true; });
    this.canvas.addEventListener('webglcontextrestored', function () { self.ctxLost = false; if (self.setupGL()) { self.sizeField(); self.needsFrame = true; } });
  };

  P.destroy = function () {
    this.alive = false; cancelAnimationFrame(this.raf);
    cancelAnimationFrame(this.scrollRaf);
    if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect();
    document.removeEventListener('visibilitychange', this.onVis);
    g.removeEventListener('resize', this.onResize);
    g.removeEventListener('scroll', this.onScroll);
    g.removeEventListener('resize', this.onScroll);
    if (this.canvas.parentNode) this.canvas.parentNode.removeChild(this.canvas);
    this.root.classList.remove('is-live'); delete this.root.__sv;
  };

  /* ---------- layout + scene building ---------- */
  P.measure = function () {
    var W = this.stage.clientWidth, H = this.stage.clientHeight;
    if (!W || !H) return;
    if (W === this.W && H === this.H && !this.forceBuild) return;
    this.forceBuild = false;
    var dpr = Math.min(g.devicePixelRatio || 1, 2);
    dpr = Math.min(dpr, Math.sqrt(2400000 / (W * H)));
    dpr = Math.max(dpr * this.q, 0.6);
    this.W = W; this.H = H; this.dpr = dpr; this.cw = Math.round(W * dpr); this.ch = Math.round(H * dpr);
    if (this.canvas.width !== this.cw || this.canvas.height !== this.ch) { this.canvas.width = this.cw; this.canvas.height = this.ch; this.sizeField(); }
    this.S = Math.min(W / 2.3, H / 2.25);
    this.u = clamp(this.S / 240, 0.6, 1.6);
    var first = !this.scn, self = this;
    this.scn = this.items.map(function (it, i) { return self.buildScene(SCENES[(+it.dataset.scene || i) % SCENES.length]); });
    if (first) this.makeParticles();
    else this.goTo(this.cur, { snap: true });
    this.needsFrame = true; this.kick();
  };

  P.buildScene = function (fn) {
    var b = new Builder(); fn(b);
    var S = this.S, u = this.u, sp = 3.6 * u / S, j, k, nb = 0, tot, f = 1, counts;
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
    this.buf = new Float32Array(n * 5);
    var r = Math.min(this.W, this.H) * 0.3;
    for (i = 0; i < n; i++) {                   // start gathered in the middle, then get "created"
      var a = Math.random() * TAU, rd = Math.random() * r;
      this.ph[i] = Math.random() * TAU; this.x[i] = Math.cos(a) * rd; this.y[i] = Math.sin(a) * rd; this.z[i] = (Math.random() - 0.5) * r;
    }
    this.pulses = [];
    this.goTo(0, { intro: !this.reduced, snap: this.reduced });
  };

  P.pose = function () {
    var T = this.T, pt = this.ptr, yaw, pitch;
    yaw = 0.35 + (this.reduced ? 0 : 0.75 * Math.sin(T * 0.27)) + this.drag + (this.W ? (pt.x / this.W - 0.5) * 0.55 * pt.s : 0);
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
      this.psw[i] = T + (snap ? 0 : intro ? 0.25 + Math.random() * 1.5 : 0.15 + Math.random() * 0.95);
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
      else { sc = this.scn[this.pcs[i]]; if (sc.kind[s]) { this.w[i] = sc.bw[s]; this.size[i] = sc.bs[s]; } else { this.w[i] = 0.62; this.size[i] = 13 * sc.tw[s] * this.u; } }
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
    var cx = this.W / 2, cy = this.H / 2, R = 250 * this.u, DS = CAM * this.S, i, pf, dx, dy, d, f;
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
      var raw = (now - self.last) / 1000, dt = Math.min(0.033, Math.max(0.001, raw)); self.last = now;
      if (self.visible && !document.hidden && now - self.t0 > 3000 && raw < 0.5) {   // quality guard: lower resolution on slow devices
        self.fAcc += raw; self.fN++;
        if (self.fN >= 90) { if (self.fAcc / self.fN > 0.029 && self.q > 0.55) { self.q *= 0.8; self.forceBuild = true; self.measure(); } self.fAcc = 0; self.fN = 0; }
      }
      var run = self.N > 0 && self.visible && !document.hidden && !self.ctxLost && (!self.reduced || self.needsFrame);
      if (run) { self.step(dt); self.draw(); self.needsFrame = false; }
      if (self.alive && (!self.reduced || self.needsFrame)) self.raf = requestAnimationFrame(frame);
    }
    this.frameFn = frame;
    this.raf = requestAnimationFrame(frame);
  };
  P.kick = function () { this.last = performance.now(); if (!this.raf && this.alive && this.frameFn) this.raf = requestAnimationFrame(this.frameFn); };
  P.next = function () { this.goTo(this.cur + 1); };
  P.prev = function () { this.goTo(this.cur - 1); };
  P.play = function () { if (this.reduced) return; this.playing = true; this.holdUntil = this.T + 2; this.progA = this.T; this.progL = 2; this.setActive(this.cur); };
  P.pause = function () { this.playing = false; this.setActive(this.cur); };

  P.step = function (dt) {
    var T = (this.T += dt), N = this.N, S = this.S, u = this.u, DS = CAM * S, i, j, sc = this.scn[this.cur], tmp = this.tmp;

    if (this.playing && this.hov) this.holdUntil += dt;
    if (this.playing && !this.reduced && T > this.holdUntil) {
      this.next();
      // next() replaces pulses for the new service; keep scene and pulse data paired.
      sc = this.scn[this.cur];
    }
    this.drag *= Math.exp(-0.25 * dt);
    this.pose(); this.updBeads();

    var energy = clamp(1 - (T - this.trT0 - 1.0) / 1.8, 0, 1), amp = (2.0 + 9 * energy) * u;
    var pt = this.ptr; pt.s += ((pt.on && !this.reduced ? 1 : 0) - pt.s) * (1 - Math.exp(-6 * dt));
    var PR = 150 * u, PR2 = PR * PR, ptx = pt.x - this.W / 2, pty = this.H / 2 - pt.y;
    var kk = 1 - Math.exp(-9 * dt);
    if (pt.on) { pt.vx += (clamp((pt.x - pt.px) / dt, -1100, 1100) - pt.vx) * kk; pt.vy += (clamp(-(pt.y - pt.py) / dt, -1100, 1100) - pt.vy) * kk; }
    else { pt.vx *= Math.exp(-8 * dt); pt.vy *= Math.exp(-8 * dt); }
    pt.px = pt.x; pt.py = pt.y;

    for (i = 0; i < this.pulses.length; i++) {
      var pl = this.pulses[i];
      if (pl.e < 0) continue;
      var pulseEdge = sc.edges[pl.e];
      if (!pulseEdge) { this.newPulse(i); continue; }
      pl.s += pl.dir * pl.speed * dt / Math.max(40, pulseEdge.len * S);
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
      else { var bl = Math.sin(scn.es[s] * 24 - T * 1.35 + scn.ep[s] * 2.1); tw = (0.64 + 0.3 * fl) * (1 + 0.1 * bl); ts = (13 * scn.tw[s] * (1 + 0.3 * bl) + 13 * fl) * u; }
      this.w[i] += (tw - this.w[i]) * (1 - Math.exp(-(!scn ? 2.2 : 6) * dt));
      this.size[i] += (ts - this.size[i]) * (1 - Math.exp(-8 * dt));

      hot = 0;
      if (scn && !scn.kind[s] && this.pcs[i] === this.cur) {
        for (j = 0; j < this.pulses.length; j++) if (this.pulses[j].e === scn.ei[s]) hot = Math.max(hot, 1 - Math.abs(scn.es[s] - this.pulses[j].s) / 0.075);
      } else if (scn && scn.kind[s]) hot = 0.07;
      this.hot[i] += (clamp(hot, 0, 1) - this.hot[i]) * (1 - Math.exp(-14 * dt));

      var pf = DS / Math.max(DS * 0.2, DS - z), o = i * 5;
      this.buf[o] = this.W / 2 + x * pf; this.buf[o + 1] = this.H / 2 - y * pf; this.buf[o + 2] = this.size[i] * pf; this.buf[o + 3] = this.w[i]; this.buf[o + 4] = this.hot[i];
    }

    // floating tags follow their droplets
    var lab = smooth(0.7, 1.5, T - this.trT0);
    for (i = 0; i < this.chips.length; i++) {
      var bi = sc.lab[i], ch = this.chips[i];
      if (bi === undefined) { ch.style.opacity = 0; continue; }
      this.rotP(sc.bp[bi * 3], sc.bp[bi * 3 + 1], sc.bp[bi * 3 + 2], tmp);
      var pf2 = DS / (DS - tmp.z), r = sc.beads[bi].r * S * pf2;
      ch.style.transform = 'translate3d(' + (this.W / 2 + tmp.x * pf2 + r + 12).toFixed(1) + 'px,' + (this.H / 2 - tmp.y * pf2).toFixed(1) + 'px,0) translateY(-50%)';
      ch.style.opacity = (lab * (0.35 + 0.65 * clamp(0.5 + tmp.z / (S * 1.6), 0, 1))).toFixed(3);
    }
    if (this.playing) this.items[this.cur].style.setProperty('--p', clamp((T - this.progA) / this.progL, 0, 1).toFixed(3));
  };

  P.draw = function () {
    var gl = this.gl;
    if (!gl || !this.N) return;
    // pass 1 — every particle adds a blob to the liquid field
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, this.fw, this.fh);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(this.pP);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.pbuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.buf, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.aP.p); gl.vertexAttribPointer(this.aP.p, 4, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(this.aP.hot); gl.vertexAttribPointer(this.aP.hot, 1, gl.FLOAT, false, 20, 16);
    gl.uniform2f(this.uP.stage, this.W, this.H);
    gl.uniform1f(this.uP.scale, this.dpr * this.fw / this.cw);
    gl.drawArrays(gl.POINTS, 0, this.N);
    gl.disableVertexAttribArray(this.aP.p); gl.disableVertexAttribArray(this.aP.hot);

    // pass 2 — threshold the field into silver liquid
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.cw, this.ch);
    gl.disable(gl.BLEND);
    gl.useProgram(this.pC);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(this.aQ); gl.vertexAttribPointer(this.aQ, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.fieldTex);
    var u = this.uC;
    gl.uniform1i(u.uField, 0);
    gl.uniform2f(u.uRes, this.cw, this.ch); gl.uniform2f(u.uFieldRes, this.fw, this.fh);
    gl.uniform1f(u.uT, this.reduced ? 0 : this.T);
    gl.uniform3f(u.uMouse, this.ptr.x / this.W, 1 - this.ptr.y / this.H, this.ptr.s);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disableVertexAttribArray(this.aQ);
  };

  /* ---------- boot ---------- */
  SV.init = function (target, opts) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return null;
    if (el.__sv) return el.__sv;
    var inst = new SV(el, opts); el.__sv = inst; return inst;
  };
  function auto() { var els = document.querySelectorAll('[data-sv]'); for (var i = 0; i < els.length; i++) SV.init(els[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
  g.SolensaServices = SV;
})(window);
