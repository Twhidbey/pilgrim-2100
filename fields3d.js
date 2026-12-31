// LEVEL 2 IN 3D (build 1149; owner, Dec 31 2026: "Can we 3d ify this level?", "Give before and after with 3d"; and "Let's do rock instead of tree"): one true ground from his feet to the
// horizon, in place of the stacked flat bands: ploughed rows running to the level's one vanishing point, standing water in the furrows, the edge of the flood running back into the
// distance, the flood itself; the barn a solid with a long side and an arched roof; and the boulder in the flood. Only with ?view=3d (the boulder also with ?play=ways). Free: code, and
// paint we own (assets/l2-back.webp, l2-rock.webp). Units are the level's own (136 a metre); the eye is 140 above his ground line, D0 from it; a thing at pace p stands D0 / p away.
const F3 = { on: /[?&]view=3d\b/.test(location.search), bad: false, gl: null, D0: 2200, E: 140, NEAR: (/[?&]near=([\d.,]+)/.exec(location.search) || [0, '.138,.1,1.8'])[1].split(',').map(Number) };
(() => {
  const VS = `#version 300 es
  in vec3 p; in vec3 n; in vec3 t; uniform vec4 C; uniform vec3 V; uniform vec4 O; uniform float flip; out vec3 q, m, u; out vec2 s; out float k;
  void main(){ if (C.w < -.5) { gl_Position = vec4(p.xy, .9999, 1.); s = p.xy; q = m = u = vec3(0.); k = 1.; return; }
    vec3 w = p * O.w + O.xyz; q = w; m = n; u = t; k = (${F3.D0}. + w.z) / ${F3.D0}.; float h = w.y * flip; s = vec2(0.);
    gl_Position = vec4(2. * (w.x - C.x) * C.y / V.x, k - 2. * (C.z * k + (${F3.E}. - h) * C.y) / V.y, (w.z / 9000.) * k * .5, k); }`;
  const FS = `#version 300 es
  precision highp float; in vec3 q, m, u; in vec2 s; in float k; out vec4 o; uniform vec4 C, V2, W; uniform vec3 V, A, B; uniform float flip, tm, land, al; uniform sampler2D T;
  float h1(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
  float fb(vec2 p){ return vn(p) * .55 + vn(p * 2.1 + 7.) * .28 + vn(p * 4.3 + 3.) * .17; }
  vec3 tone(float v){ return mix(A, B, clamp(v, 0., 1.)); }
  void main(){
    if (C.w > .5) {   // a solid. u.xy its paint, u.z its kind: 0 painted, 1 roof, 2 stone
      vec3 N = normalize(m); float lit = .5 + .5 * dot(N, normalize(vec3(.62, .62, -.18))), g; float a = al;
      if (u.z > 1.5) { vec3 b = abs(N); b /= b.x + b.y + b.z; vec3 r = q / 210.; g = texture(T, r.zy).r * b.x + texture(T, r.xz).r * b.y + texture(T, r.xy).r * b.z;
        float top = smoothstep(.25, .95, N.y), y = q.y + 5. * vn(vec2(q.x * .03, 2.)); g = (g - .5) * .85; float v = W.x + .16 * (lit - .5) + .26 * top + g * (.30 + .10 * top);
        v -= .10 * (1. - smoothstep(6., 34., y)); v = mix(v, .55, .30 * (1. - smoothstep(0., 60., y)) * .6);      /* wet and dark at the flood's edge, a little of its mist */
        if (q.y < 0.) discard; if (flip < 0.) { float br = .5 + .5 * sin(q.y * .9 + sin(q.x * .06 + tm) * 1.5 + tm * 2.); a *= .62 * (1. - smoothstep(0., 105., q.y)) * (.72 + .28 * br); } o = vec4(tone(v), 1.) * a; return; }
      if (u.z > .5) { float r = fract(u.y * 26.), z = vn(vec2(u.x * 60., floor(u.y * 26.))); g = .78 + .16 * z - .16 * smoothstep(.72, 1., r); } else { vec4 c = texture(T, u.xy); if (c.a < .5) discard; g = .8 + (c.r / .66 - .92) * 1.9; }
      float v = W.x * (.62 + .42 * g) * (.86 + .2 * lit); v = mix(v, W.y, W.z + .35 * (1. - smoothstep(0., 230., q.y))); if (flip > 0. && q.y < 0.) discard;
      o = vec4(tone(v), 1.) * a * (flip < 0. ? .3 * (1. - smoothstep(0., 420., q.y)) : 1.); return; }
    // THE GROUND, found under this point of the screen
    vec2 P = vec2((s.x * .5 + .5) * V.x, (.5 - s.y * .5) * V.y); float pw = (P.y - C.z) / (${F3.E}. * C.y); if (pw <= .004) discard;      /* the flood lies 20 under the field */
    float pp = pw * ${F3.E}. / 120., X = (P.x - V.x * .5) / (pp * C.y) + C.x, Z = ${F3.D0}. / pp - ${F3.D0}.;
#define SH(z) (W.w + (fb(vec2((z) * .0011, 4.)) - .5) * 900. * smoothstep(0., 1200., abs(z)) + (vn(vec2((z) * .012, 9.)) - .5) * 60. + (z) * .16)
    float shore = SH(Z), wt = smoothstep(-14., 14., X - shore), bankS = smoothstep(-150., 0., X - shore) * (1. - wt); if (wt > .5) { pp = pw; X = (P.x - V.x * .5) / (pp * C.y) + C.x; Z = ${F3.D0}. / pp - ${F3.D0}.; } float px = pp * C.y * V.z;      /* px: pixels a unit */
    float dz = px * pp * ${F3.E}. / ${F3.D0}.;      /* and a unit of depth */
    float far = 1. - smoothstep(0., .62, pp), hz = pow(1. - smoothstep(0., .5, pp), 2.2);
    // the field: rows running away from us, the light low on the right, water lying in the furrows
    float row = 104., ph = X / row + .10 * (vn(vec2(X * .004, Z * .0016)) - .5) * 4., f = fract(ph), id = floor(ph), wv = cos(f * 6.2832), fr = smoothstep(3., 13., row * px);
    float grit = (fb(vec2(X * .050, Z * .021)) - .5) * smoothstep(.02, .10, dz * 3.), fine = (vn(vec2(X * .20, Z * .085)) - .5) * smoothstep(.12, .6, px), big = fb(vec2(X * .0016, Z * .0007));
    float v = mix(.235, .105, smoothstep(.75, 1.75, pp)); v = mix(v, .60, pow(far, 1.55)); v += (big - .5) * .11 * (.4 + far);
    float side = sin(f * 6.2832);      /* the ridge's lit and shaded sides */
    v += fr * (.030 * side + .018 * wv) * (1. + 1.6 * far) + grit * .17 * (.35 + .65 * smoothstep(.2, 1., pp)) * (1. - .5 * smoothstep(1., 1.9, pp)) + fine * .05;
    // cut stalks standing along the ridges: each a short upright stroke, found by looking at the few that stand nearer than this point
    if (px > .32) { float cz = floor(Z / 46.); for (int j = 0; j < 7; j++) { float c0 = cz - float(j), zb = c0 * 46. + 20. * h1(vec2(c0, 3.)), pb = 2200. / (2200. + zb); if (zb < -1500.) break; float yb = C.z + 120. * C.y * pb, Xb = (P.x - V.x * .5) / (pb * C.y) + C.x;
        for (int e = 0; e < 2; e++) { float ce = floor(Xb / 26. + float(e) - .5), rr = h1(vec2(ce, c0 * 1.7)), xs = (ce + .2 + .6 * h1(vec2(c0, ce))) * 26., rw = cos((xs / row + .10 * (vn(vec2(xs * .004, zb * .0016)) - .5) * 4.) * 6.2832); if (rr > .40 * smoothstep(-.1, .8, rw) * (1. - .8 * smoothstep(-7420., -7060., xs) * (1. - smoothstep(-5080., -4970., xs)))) continue;
          float H = 9. + 17. * h1(vec2(ce * 3.1, c0)), hh = (yb - P.y) / (pb * C.y), le = (h1(vec2(c0 * 2.3, ce * 5.)) - .5) * .7, dx = abs(Xb - xs - le * hh) * pb * C.y * V.z, w0 = .55 + .55 * pb; if (hh < 0. || hh > H) continue;
          v = mix(v, mix(.20, .045, step(.45, h1(vec2(ce, c0 + 8.)))) + .25 * far, (1. - smoothstep(w0 * .6, w0 * 1.5, dx)) * smoothstep(.32, .7, px) * .8); } } }
    float orch = smoothstep(-7420., -7060., X) * (1. - smoothstep(-5080., -4970., X)), whe = smoothstep(-4930., -4860., X) * (1. - smoothstep(-2640., -2420., X)) * smoothstep(70., 170., Z);
    { float gr = fb(vec2(X * .09, Z * .05)) - .5; v = mix(v, mix(.21, .60, pow(far, 1.55)) + gr * .13 * smoothstep(.02, .10, dz * 3.) - .05 * smoothstep(.55, 1., wv), orch * .85); v = mix(v, v * .55 + .10 * far, whe); }
    float wet = (1. - orch * .75) * (1. - whe) * smoothstep(.50, .66, fb(vec2(id * 5.3, Z * .00085 + id)) + .22 * smoothstep(1800., 0., shore - X)) * smoothstep(.35, .95, -wv + .5 * grit) * mix(.55, 1., fr);
    v = mix(v, .50 + .32 * far, wet * .72 * smoothstep(1.9, .7, pp));
    // the flood: the sky in it, broken by long low swells, paler far off
    float w1 = fb(vec2(X * .0045 + tm * .02, Z * .0105 - tm * .05)) - .5, w2 = fb(vec2(X * .016 - tm * .03, Z * .040 + tm * .08)) - .5, w3 = vn(vec2(X * .05, Z * .16 - tm * .3)) - .5;
    float sw = w1 * .55 * smoothstep(.0, .25, pp) + w2 * .5 * smoothstep(.05, .5, dz * 26.) + w3 * .22 * smoothstep(.2, .9, dz * 6.);
    float wv2 = mix(.93, V2.x, smoothstep(.0, 1.9, pp)) + sw * .30; wv2 += .09 * smoothstep(.17, .30, sw);
    wv2 -= .26 * smoothstep(1.0, 1.5, pp) * (1. - smoothstep(0., 700., X - shore));      /* the near tip of the flood is no bright wedge */
    if (land > .5) wv2 = v;
    // THE DARK NEAR US (build 1151, owner: "can we darken picture where it's close to us to match dark of foreground before", "Maybe a gradient"): one long gradient in the ground itself, from the middle distance to the foot of the picture
    { float b0 = mix(mix(.235, .105, smoothstep(.75, 1.75, pp)), .60, pow(far, 1.55)), g = smoothstep(W.y, W.z, pp); v = mix(b0, W.x, g) + (v - b0) * mix(1., .45, g); v = max(v, 0.); }      /* an art director's: the base goes down to W.x and the rows quieten with it */
    float edge = smoothstep(0., .5, wt) * (1. - smoothstep(.5, 1., wt)); v *= 1. - .18 * bankS * (1. - far); float t = mix(v, wv2, wt) - .10 * edge * (1. - far);
    t = mix(t, .94, hz * .92); float a = land > .5 ? 1. - wt : 1.; a *= al; o = vec4(tone(t) * a, a); }`;
  const mk = (gl, t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  // ---- the shapes
  const quad = (out, a, b, c, d, n, k) => { for (const [p, t] of [[a, 0], [b, 1], [c, 2], [a, 0], [c, 2], [d, 3]]) out.push(...p, ...n, ...k[t]); };
  // the barn, in its painting's own pixels (1088 x 645, its foot at the bottom), its near front at z 0: the painted front, then the arched roof and the long wall behind it
  function barn() { const o = [], T = [2752, 1440], U = (x, y, k = 0) => [x / T[0], (340 + 645 + y) / T[1], k], L = 900;
    const R = [[1004, 0], [1004, -196], [1014, -190], [985, -272], [945, -352], [895, -420], [830, -478], [757, -520], [684, -548]], M = R.slice(2).map(([x, y]) => [1368 - x, y]).reverse(), Q = [...R, ...M.slice(1), [382, -190], [382, 0]].map(([x, y], i, a) => i && i < a.length - 1 ? [684 + (x - 684) * .938, -190 + (y + 190) * (y < -200 ? .938 : 1)] : [684 + (x - 684) * .938, y]);
    quad(o, [0, 0, 0], [1088, 0, 0], [1088, 645, 0], [0, 645, 0], [0, 0, -1], [U(0, 0), U(1088, 0), U(1088, -645), U(0, -645)]);
    for (let i = 0; i < Q.length - 1; i++) { const [x0, y0] = Q[i], [x1, y1] = Q[i + 1], l = Math.hypot(x1 - x0, y1 - y0) || 1, wall = i === 0 || i === Q.length - 2, n = [-(y1 - y0) / l, -(x1 - x0) / l, 0], s = i / Q.length, e = (i + 1) / Q.length;
      if (wall) for (let j = 0; j < 4; j++) { const z0 = 3 + j * L / 4, z1 = 3 + (j + 1) * L / 4; quad(o, [x0, -y0, z0], [x0, -y0, z1], [x1, -y1, z1], [x1, -y1, z0], [i ? -1 : 1, 0, 0], [U(700, -80), U(925, -80), U(925, -190), U(700, -190)]); }
      else quad(o, [x0, -y0, 3], [x0, -y0, L], [x1, -y1, L], [x1, -y1, 3], [Math.abs(n[0]) * Math.sign((x0 + x1) / 2 - 684), Math.abs(n[1]), 0], [[0, s, 1], [1, s, 1], [1, e, 1], [0, e, 1]]); }
    return o; }
  // the boulder: an ice-carried stone of the valley, a sphere cut by a few planes and worn, in units (about 1.7 m long, 0.75 m out of the water)
  function rock() { const o = [], PL = [[.30, 1, -.15, .74], [-.62, .80, -.25, .82], [.92, .42, -.20, .93], [-1, .16, -.22, .98], [-.28, .30, -1, .80], [.66, .22, -.80, .86], [1, -.05, .3, 1], [0, .2, 1, 1], [-.1, 1, .5, .84], [-.30, .92, -.62, .80], [.55, .72, -.62, .84]].map(([x, y, z, d]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l, d]; });
    const nz = (x, y, z) => Math.sin(x * 3.1 + y * 2.3) * .022 + Math.sin(y * 5.7 - z * 4.1 + 1) * .016 + Math.sin(x * 11 + z * 9 + y * 7) * .007, pt = (a, b) => { const x = Math.cos(b) * Math.cos(a), y = Math.sin(b), z = Math.cos(b) * Math.sin(a); let i = 0; for (const [nx, ny, nz2, d] of PL) { const c = (x * nx + y * ny + z * nz2) / d; if (c > 0) i += Math.pow(c, 60); } const r = Math.pow(i, -1 / 60) * .97 + nz(x, y, z); return [x * r * 118, y * r * 128 + 6, z * r * 96]; };
    const NA = 72, NB = 40, P = (i, j) => pt(i / NA * 6.28318, -.5 + (j / NB) * 2.0707), nrm = (i, j) => { const e = .6, a = P(i - e, j), b = P(i + e, j), c = P(i, Math.max(0, j - e)), d = P(i, Math.min(NB - .01, j + e)), u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - c[k]), n = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]], l = Math.hypot(...n) || 1; return n.map(v => v / l); };
    const g = []; for (let j = 0; j <= NB; j++) for (let i = 0; i <= NA; i++) { const p = P(i, Math.min(j, NB - .01)), n = nrm(i, Math.min(j, NB - .6)); if (p[0] * n[0] + p[1] * n[1] + p[2] * n[2] < 0) n.forEach((v, k) => n[k] = -v); g.push([...p, ...n, 0, 0, 2]); }
    for (let j = 0; j < NB; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; for (const k of [a, b, d, a, d, c]) o.push(...g[k]); } return o; }
  function init(back) { try { const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl) throw new Error('no webgl2'); const pr = gl.createProgram(); gl.attachShader(pr, mk(gl, gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl, gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
      const parts = { ground: [-1, -1, 0, 0, 0, 0, 0, 0, 0, 3, -1, 0, 0, 0, 0, 0, 0, 0, -1, 3, 0, 0, 0, 0, 0, 0, 0], barn: barn(), rock: rock() }, all = []; F3.at = {}; for (const n in parts) { F3.at[n] = [all.length / 9, parts[n].length / 9]; for (const v of parts[n]) all.push(v); }
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(all), gl.STATIC_DRAW); ['p', 'n', 't'].forEach((n, i) => { const a = gl.getAttribLocation(pr, n); if (a < 0) return; gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 3, gl.FLOAT, false, 36, i * 12); });
      const tex = (im, wrap) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return t; };
      F3.tb = tex(back, gl.CLAMP_TO_EDGE); F3.tr = tex(F3.stone, gl.MIRRORED_REPEAT); F3.u = {}; for (const n of ['C', 'V', 'O', 'flip', 'V2', 'W', 'A', 'B', 'tm', 'land', 'al']) F3.u[n] = gl.getUniformLocation(pr, n);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (F3.gl === gl) F3.gl = null; }); F3.gl = gl; F3.cv = cv; F3.pr = pr; } catch (e) { F3.bad = true; console.warn('fields3d', e.message); } }
  F3.load = () => { if (F3.stone || F3.bad) return; const im = F3.stone = new Image(); im.onload = () => { im.ok = true; }; im.src = 'assets/l2-rock.webp?v=1'; };
  F3.ready = back => { if (F3.bad || !back) return false; if (!F3.gl) { F3.load(); if (!F3.stone.ok) return false; init(back); } return !!F3.gl; };
  F3.free = () => { const g = F3.gl; F3.gl = null; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } if (F3.cv) F3.cv.width = F3.cv.height = 1; F3.cv = F3.stone = null; };
  // c: the view { cx, z, hor, vw, vh, S, A, B (the dark and the light, 0 to 255), t }
  const begin = c => { c.S = Math.min(c.S, 2); const { gl, cv, u } = F3, w = Math.round(c.vw * c.S), h = Math.round(c.vh * c.S); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform3f(u.V, c.vw, c.vh, c.S); gl.uniform3f(u.A, ...c.A.map(v => v / 255)); gl.uniform3f(u.B, ...c.B.map(v => v / 255)); gl.uniform1f(u.tm, c.t / 60); gl.uniform1f(u.land, 0); gl.uniform1f(u.al, 1); gl.uniform1f(u.flip, 1); }; F3.begin = begin;
  const part = (n, dep) => { const { gl } = F3; gl[dep ? 'enable' : 'disable'](gl.DEPTH_TEST); gl.drawArrays(gl.TRIANGLES, ...F3.at[n]); };
  // the ground whole (land: only the field, clear where the flood is)
  F3.ground = (n, c, shore, land, deep) => { const { gl, u } = F3;
    begin(c); gl.uniform4f(u.C, c.cx, c.z, c.hor, -1); gl.uniform4f(u.W, ...F3.NEAR, shore); gl.uniform4f(u.V2, deep, 0, 0, 0); gl.uniform1f(u.land, land ? 1 : 0); part('ground', false);
    n.drawImage(F3.cv, 0, 0, c.vw, c.vh); };
  // the barn standing in the flood, mirrored under itself: { x, p (its pace), s (units a painting's pixel), tn, mist, a }
  F3.barn = (n, c, bn) => { const { gl, u } = F3; if (bn.a <= .01) return; begin(c);
    { gl.bindTexture(gl.TEXTURE_2D, F3.tb); gl.uniform4f(u.C, c.cx, c.z, c.hor, 1); gl.uniform4f(u.O, bn.x, 0, F3.D0 / bn.p - F3.D0, bn.s); gl.uniform4f(u.W, bn.tn, .93, bn.mist, 0); for (const f of [-1, 1]) { gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniform1f(u.flip, f); gl.uniform1f(u.al, bn.a); part('barn', true); } }
    n.drawImage(F3.cv, 0, 0, c.vw, c.vh); };
  F3.rock = (n, c, x, dz, dark) => { const { gl, u } = F3; begin(c); gl.bindTexture(gl.TEXTURE_2D, F3.tr); gl.uniform4f(u.C, c.cx, c.z, c.hor, 1); gl.uniform4f(u.O, x, 0, dz, 1); gl.uniform4f(u.W, dark, 0, 0, 0); for (const f of [-1, 1]) { gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniform1f(u.flip, f); part('rock', true); } n.drawImage(F3.cv, 0, 0, c.vw, c.vh); };
})();
// THE ORCHARD, THE FENCE AND THE WHEAT (build 1163; owner, Dec 31 2026: "Can you make some of the rows into an orchard and then transition into a wheat field with 3d wheat moving slightly. With a fence in between"), only in 3D.
// Along his way (F3.CROP, the level's units): bare apple trees in rows round the shed, each a solid tree of tapering limbs; a post and wire fence running away from us to the vanishing point, open where he walks; then
// ripe wheat, the harvester standing in it: some six thousand clumps standing row behind row, placed by their numbers alone (nothing stored), bowing as slow gusts cross the field; then the bare field to the flood.
F3.CROP = { o0: -7120, o1: -5130, col: 497, fence: -4960, w0: -4900, w1: -2480 };
(() => {
  const NC = 124, NR = 36, NF = 22;      /* clumps in a row; rows behind him; rows between him and us */
  const VT = `#version 300 es
  in vec3 p; in vec3 d; in float r; in vec4 i; uniform vec4 C; uniform vec3 V; out float k, h, th, sd; out vec3 q;
  void main(){ vec3 a = p, e = d; float s = i.w, cs = cos(i.z * 2.4), sn = sin(i.z * 2.4); a.xz = mat2(cs, sn, -sn, cs) * a.xz * s; e.xz = mat2(cs, sn, -sn, cs) * e.xz; a.y *= s; a += vec3(i.x, 0., i.y); k = (${F3.D0}. + a.z) / ${F3.D0}.;
    float px = C.y * V.z / k, R = r * s, m = max(R, .42 / px); th = R / m; a += e * m; q = a; h = p.y; sd = dot(e, normalize(vec3(.7, .55, -.25)));
    gl_Position = vec4(2. * (a.x - C.x) * C.y / V.x, k - 2. * (C.z * k + (120. - a.y) * C.y) / V.y, (a.z / 14000.) * k, k); }`;
  const FT = `#version 300 es
  precision highp float; in float k, h, th, sd; in vec3 q; out vec4 o; uniform vec3 A, B; uniform vec2 M;
  void main(){ float p = 1. / k, fog = pow(1. - smoothstep(.02, .86, p), 1.25); float v = M.x + .10 * sd; float sky = mix(.87, .48, smoothstep(40., 330., (q.y - 120.) * p)); v = mix(v, sky, clamp(fog * .92 + .10 * (1. - smoothstep(0., 90., q.y)) * (1. - p), 0., 1.)); vec3 c = mix(A, B, v); c *= mix(vec3(1.), vec3(1.03, 1., .95), 1. - fog); float a = sqrt(clamp(mix(1., th, .85), .06, 1.)); o = vec4(c, 1.) * a; }`;
  const VW2 = `#version 300 es
  precision highp float; uniform vec4 C, L; uniform vec3 V; uniform float tm; out vec2 u; out float k, g, ed; out float hh;
  float h1(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
  void main(){ int n = gl_InstanceID, r = n / ${NC}, c = n % ${NC}, vi = gl_VertexID; vec2 t = vec2(vi == 1 || vi == 2 || vi == 4 ? 1. : 0., vi == 2 || vi == 4 || vi == 5 ? 1. : 0.); float fr = float(r), Z = 128. + 24. * fr + .95 * pow(fr, 2.62); if (L.z > .5) Z = ${F3.D0}. / (2.75 * pow(1.035 / 2.75, fr / ${NF - 1}.)) - ${F3.D0}.; k = (${F3.D0}. + Z) / ${F3.D0}.;
    float w = 58. * pow(max(k, .8), .72), sp = w * .46, i = floor(C.x / sp) + float(c) - ${NC / 2}., a = h1(vec2(mod(i, 4096.), fr)), b = h1(vec2(mod(i, 4096.) + 7., fr * 3.1 + 5.)), X = (i + a * .9) * sp; if (L.z < .5) Z += (b - .5) * mix(96., 24., smoothstep(0., 5., fr)) + 34. * sin(X * .0061 + fr) * (1. - smoothstep(0., 6., fr));
    float e0 = L.x + 60. * (h1(vec2(fr, 3.)) - .5), e1 = L.y + 260. * (h1(vec2(fr * 2., 9.)) - .5); ed = min(X - e0, e1 - X); if (ed < 0.) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float H = (74. + 22. * b) * mix(.52 + .14 * a, 1., smoothstep(0., 7., fr)); if (L.z > .5) { float p = 1. / k; H = (120. - (88. + 50. * (p - 1.)) / p) * (.80 + .42 * b) * (.35 + .65 * smoothstep(0., 90., ed)); }      /* low where he walks, rising toward us, so the heads step down the picture and his legs stay clear */
    float bt = L.z > .5 ? .6 : 1. * (.62 + .38 * smoothstep(0., 90., ed)); g = .55 * sin(tm * .85 + X * .0062 + Z * .0034) + .45 * sin(tm * .37 - X * .0023 + Z * .0051 + 1.7); float fl = .5 * sin(tm * 2.1 + a * 6.28 + X * .02);
    float bend = (7.5 * g + 2.2 * fl + 3.5) * t.y * t.y * bt; vec3 q = vec3(X + (t.x - .5) * w + bend, H - (1. - t.y) * max(H, 86.) - abs(bend) * .12 * t.y, Z);      /* a short clump is a whole one sunk in, never squashed: squashed heads made a bright strip along his way */ hh = t.y * 88.; u = vec2((t.x * .96 + .02 + floor(a * 3.999)) * .25, 1. - t.y);
    gl_Position = vec4(2. * (q.x - C.x) * C.y / V.x, k - 2. * (C.z * k + (120. - q.y) * C.y) / V.y, (q.z / 14000.) * k, k); }`;
  const FW = `#version 300 es
  precision highp float; in vec2 u; in float k, g, ed, hh; out vec4 o; uniform sampler2D T; uniform vec3 A, B;
  void main(){ vec4 c = texture(T, u); float a = clamp((c.a - .42) / max(fwidth(c.a), .02) + .5, 0., 1.); if (a < .3) discard; float p = 1. / k, fog = pow(1. - smoothstep(.02, .90, p), 1.2);
    float v = (.12 + .50 * c.r * smoothstep(-8., 74., hh)) * (.86 + .14 * g) + .05 * smoothstep(.3, 1., g) * smoothstep(50., 90., hh); v *= mix(1., .58, smoothstep(.88, 2.15, p)); v = mix(v, .86, fog * .9); vec3 col = mix(A, B, v); col *= mix(vec3(1.045, 1.0, .86), vec3(1.), .30 + .60 * fog);      /* mostly grey, a hint of yellow (owner) */ o = vec4(col, 1.) * a; }`;
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  // a limb: a tapering tube of n sides from a to b; thin twigs are flat ribbons. Each corner is a point on the limb's middle line, a direction out of it, and a radius (so a far twig never falls under a hair's width)
  const tube = (o, a, b, r0, r1, n) => { const ax = b.map((v, i) => v - a[i]), l = Math.hypot(...ax) || 1, z = ax.map(v => v / l), ref = Math.abs(z[1]) > .9 ? [1, 0, 0] : [0, 1, 0]; let x = [z[1] * ref[2] - z[2] * ref[1], z[2] * ref[0] - z[0] * ref[2], z[0] * ref[1] - z[1] * ref[0]]; const xl = Math.hypot(...x); x = x.map(v => v / xl); const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    if (n < 3) { const s = Math.hypot(z[1], z[0]) || 1, d = [-z[1] / s, z[0] / s, 0], e = d.map(v => -v), c = [[a, d, r0], [a, e, r0], [b, e, r1], [b, d, r1]]; for (const k of [0, 1, 2, 0, 2, 3]) o.push(...c[k][0], ...c[k][1], c[k][2]); return; }
    const D = i => { const t = i / n * 6.28318; return x.map((v, j) => v * Math.cos(t) + y[j] * Math.sin(t)); }; for (let i = 0; i < n; i++) { const c = [[a, D(i), r0], [a, D(i + 1), r0], [b, D(i + 1), r1], [b, D(i), r1]]; for (const k of [0, 1, 2, 0, 2, 3]) o.push(...c[k][0], ...c[k][1], c[k][2]); } };
  // an old apple tree, pruned open like a cup: a short trunk, four or five limbs out and up, crooked, and the fine shoots standing up from them
  function apple(seed) { const o = [], R = rnd(seed), add = (a, d, l) => a.map((v, i) => v + d[i] * l), nrm = d => { const l = Math.hypot(...d); return d.map(v => v / l); };
    const limb = (a, d, l, r, lv) => { const seg = lv < 2 ? 4 : 2; let p = a, q = d, rr = r; for (let i = 0; i < seg; i++) { q = nrm([q[0] + (R() - .5) * .55, q[1] + (R() - .5) * .4 + (lv ? .10 : .02), q[2] + (R() - .5) * .55]); const n = add(p, q, l / seg), r2 = rr * (lv < 3 ? .82 : .6); tube(o, p, n, rr, r2, lv === 0 ? 6 : lv === 1 ? 4 : lv === 2 ? 3 : 2); p = n; rr = r2;
        if (lv && lv < 4 && (i > 0 || lv > 1)) for (let c = 0; c < (lv === 1 ? 2 : 2); c++) { const t = R() * 6.28; limb(p, nrm([q[0] * .5 + Math.cos(t) * .8, q[1] * .4 + .35 + R() * .5, q[2] * .5 + Math.sin(t) * .8]), l * (.42 + .22 * R()), rr * .55, lv + 1); } } return [p, q, rr]; };
    tube(o, [0, -6, 0], [0, 10, 0], 19, 12, 6); const [top, , tr] = limb([0, 8, 0], nrm([(R() - .5) * .3, 1, 0]), 74 + 20 * R(), 12, 0), n = 4 + Math.floor(R() * 2), t0 = R() * 6; for (let i = 0; i < n; i++) { const t = t0 + i / n * 6.283 + (R() - .5) * .5; limb(top, nrm([Math.cos(t), .62 + .4 * R(), Math.sin(t)]), 170 + 50 * R(), tr * .78, 1); } return o; }
  function fence(front) { const o = [], R = rnd(front ? 31 : 77), P = [], N = front ? 4 : 26; for (let i = 0; i < N; i++) { const z = front ? -210 - 330 * i : 118 + 392 * i, lx = (R() - .5) * 16, H = 142 + 14 * R(); P.push([z, lx, H]); tube(o, [0, -4, z], [lx, H, z + (R() - .5) * 10], i ? 6 : 8.5, i ? 5 : 7.5, 5); }
    for (let i = 0; i < N - 1; i++) for (const y of [48, 88, 126]) { if (i === 3 && y === 126) continue; const [z0, l0, H0] = P[i], [z1, l1, H1] = P[i + 1], a = [l0 * y / H0 - 5, y, z0], b = [l1 * y / H1 - 5, y, z1], sg = 6 + 8 * R(); let p = a; for (let j = 1; j <= 5; j++) { const t = j / 5, n = [a[0] + (b[0] - a[0]) * t, y - sg * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; const c = [[p, [0, 1, 0], .7], [p, [0, -1, 0], .7], [n, [0, -1, 0], .7], [n, [0, 1, 0], .7]]; for (const k of [0, 1, 2, 0, 2, 3]) o.push(...c[k][0], ...c[k][1], c[k][2]); p = n; } }
    return o; }
  // four clumps of ripe wheat, drawn once in code: bowed stems, a leaf or two, and the bearded heads
  function sheet() { const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d'), R = rnd(4242); x.lineCap = 'round'; for (let q = 0; q < 4; q++) { x.save(); x.beginPath(); x.rect(q * 256, 0, 256, 256); x.clip(); x.translate(q * 256, 0);
      for (let i = 0; i < 15; i++) { const b = 26 + 204 * R(), le = (R() - .4) * 34, tp = 30 + 62 * R() * R() + 8 * R(), g = Math.floor(120 + 110 * R()), tx = Math.max(16, Math.min(240, b + le)); x.strokeStyle = `rgb(${g},${g},${g})`; x.lineWidth = 3.4; x.beginPath(); x.moveTo(b, 258); x.quadraticCurveTo(b + le * .15, 140, tx, tp + 34); x.stroke();
        if (R() < .7) { const y = 120 + 80 * R(), s = R() < .5 ? -1 : 1; x.lineWidth = 3; x.beginPath(); x.moveTo(b + le * .2, y); x.quadraticCurveTo(b + s * 14, y - 34, b + s * 34, y - 8); x.stroke(); }
        const a = Math.atan2(-34, le * .55) + (R() - .3) * .35, g2 = Math.min(255, g + 40); x.save(); x.translate(tx, tp + 34); x.rotate(a + Math.PI / 2); x.fillStyle = x.strokeStyle = `rgb(${g2},${g2},${g2})`; for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * 3.4, -5 - k * 6.2, 3.6, 5.6, s * .45, 0, 7); x.fill(); } x.lineWidth = 1.7; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo((k - 2) * 1.5, -34); x.lineTo((k - 2) * 5, -58 - 6 * R()); x.stroke(); } x.restore(); } x.restore(); } return c; }
  const link = (gl, v, f) => { const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); gl.attachShader(pr, x); } gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); return pr; };
  function init() { const gl = F3.gl, K = F3.K = { gl }; try { K.t = link(gl, VT, FT); K.w = link(gl, VW2, FW); const buf = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); return b; };
      const vao = (mesh, inst) => { const v = gl.createVertexArray(); gl.bindVertexArray(v); buf(mesh); for (const [n, c, o] of [['p', 3, 0], ['d', 3, 12], ['r', 1, 24]]) { const a = gl.getAttribLocation(K.t, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, c, gl.FLOAT, false, 28, o); } buf(inst); const a = gl.getAttribLocation(K.t, 'i'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(a, 1); return [v, mesh.length / 7, inst.length / 4]; };
      const Q = F3.CROP, R = rnd(909), I = [[], [], []]; for (let c = 0; Q.o0 + c * Q.col <= Q.o1; c++) for (let j = 0; j < 17; j++) { if (R() < .07) continue; I[(c * 2 + j + (R() < .3 ? 1 : 0)) % 3].push(Q.o0 + c * Q.col + (R() - .5) * 40, 640 + j * 520 + (R() - .5) * 60, R() * 2.6, .66 + .22 * R()); }
      K.trees = [11, 58, 203].map((s, i) => vao(apple(s), I[i])); K.fence = vao(fence(), [Q.fence, 0, 0, 1]); K.fence2 = vao(fence(true), [Q.fence, 0, 0, 1]); K.wv = gl.createVertexArray(); gl.bindVertexArray(null);
      K.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, K.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet()); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      for (const k of ['t', 'w']) { K['u' + k] = {}; for (const n of ['C', 'V', 'A', 'B', 'M', 'L', 'tm']) K['u' + k][n] = gl.getUniformLocation(K[k], n); } } catch (e) { K.bad = true; console.warn('fields3d crops', e.message); } gl.useProgram(F3.pr); gl.bindVertexArray(null); }
  // laid over the far things and their mist, behind him and all that stands on his line. x0, x1: what the widest far row shows
  F3.crops = (n, c, front) => { const Q = F3.CROP, far = c.vw / c.z * 2.6; if (c.cx + far < Q.o0 || c.cx - far > Q.w1 || (front && (c.cx + c.vw / c.z * .6 < Q.fence || c.cx - c.vw / c.z * .6 > Q.w1))) return; if (!F3.K || F3.K.gl !== F3.gl) init(); const K = F3.K, gl = F3.gl; if (K.bad) return; F3.begin(c); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    const set = (pr, u) => { gl.useProgram(pr); gl.uniform4f(u.C, c.cx, c.z, c.hor, 0); gl.uniform3f(u.V, c.vw, c.vh, c.S); gl.uniform3f(u.A, ...c.A.map(v => v / 255)); gl.uniform3f(u.B, ...c.B.map(v => v / 255)); if (u.tm) gl.uniform1f(u.tm, c.t / 60); };
    if (c.cx + c.vw / c.z > Q.w0 && c.cx - far < Q.w1) { set(K.w, K.uw); gl.uniform4f(K.uw.L, Q.w0, Q.w1, front ? 1 : 0, 0); gl.bindTexture(gl.TEXTURE_2D, K.tex); gl.bindVertexArray(K.wv); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, NC * (front ? NF : NR)); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); }
    gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); set(K.t, K.ut); gl.uniform2f(K.ut.M, .20, 0); if (!front) for (const [v, a, b] of K.trees) { gl.bindVertexArray(v); gl.drawArraysInstanced(gl.TRIANGLES, 0, a, b); } gl.uniform2f(K.ut.M, front ? .07 : .13, 0); const fe = front ? K.fence2 : K.fence; gl.bindVertexArray(fe[0]); gl.drawArraysInstanced(gl.TRIANGLES, 0, fe[1], 1); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    gl.bindVertexArray(null); gl.enable(gl.BLEND); gl.useProgram(F3.pr); n.drawImage(F3.cv, 0, 0, c.vw, c.vh); };
})();
