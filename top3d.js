// THE SUMMIT IN 3D, A TEST (owner, Dec 30 2026: "we need to make hilltop 3d and then paint onto it later", "The zoomed in version that is"): the Cross's
// summit crag (the settled painting assets/l5-top.webp) as a SOLID: one height field of jointed rock, drawn live with WebGL through one long lens from
// a fixed eye, so the game's moving view window is a true crop of it, crisp at every zoom. Plain grey stone for now (no paint); its faces are to be painted
// later to this model, as the lodge was (build 910). Only with ?top=3d: the live summit keeps its painting until the owner has seen this.
// Metres: X across (right), Y up, Z away from the eye. The crest he walks lies at Z = D, where a metre is K picture units (the game's own scale, S_MAN 22 =
// 1.8 m), so his path (SUM_PATH), the cross and the cliff the pack falls down (FACE) keep their picture numbers: the crest's top line IS his path.
// The eye is at the height of his eye on the top (the one vanishing point at his eye level): a point (X, Y, Z) shows at picture x = CX + F X / Z,
// y = HY - F Y / Z.
const TP3 = { on: /[?&]top=3d\b/.test(location.search), gl: null, bad: false, cv: null, K: 22 / 1.8, D: 300, CX: 640, HY: 105, ZN: 200, ZF: 340, n: 0 };
TP3.F = TP3.K * TP3.D;
function tp3Rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function tp3Crest() {      // the crest's height for each picture x (-160..1440, a unit apart), in metres: his path, the flat top, then the sheer face
  const P = [[-160, 470], [20, 470], [60, 512], [200, 515], [330, 514], [440, 500], [520, 470], [580, 447], [640, 372], [670, 328], [700, 301], [740, 256], [780, 218], [820, 196], [860, 172], [900, 140], [925, 129], [960, 125], [985, 125], [1066, 124],
    [1068, 128], [1086, 160], [1090, 200], [1094, 260], [1099, 300], [1108, 340], [1110, 400], [1114, 440], [1131, 480], [1157, 500], [1164, 560], [1168, 620], [1183, 640], [1197, 700], [1205, 760], [1240, 980], [1440, 1100]];
  const out = new Float32Array(1601); let j = 0;
  for (let i = 0; i <= 1600; i++) { const x = i - 160; while (j < P.length - 2 && P[j + 1][0] < x) j++; const [x0, y0] = P[j], [x1, y1] = P[j + 1], t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); out[i] = (TP3.HY - (y0 + (y1 - y0) * t)) / TP3.K; }
  return out; }
function tp3Field() {      // the rock: X columns by rows along each slice's outline; returns {nx, nz, P}
  const { K, D, CX } = TP3, C = tp3Crest(), r = tp3Rng(5101), sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const xs = []; for (let X = (-160 - CX) / K; X <= (1440 - CX) / K; X += .3) xs.push(X);
  const crest = X => { const f = CX + X * K + 160, i = Math.max(0, Math.min(1599, Math.floor(f))), t = Math.max(0, Math.min(1, f - i)); return C[i] + (C[i + 1] - C[i]) * t; };
  // THE BIG SHAPE (the envelope): the front's steepness (metres down per metre out) goes from slabs on the left, through the ramp, to the near-vertical
  // block below the top and the cliff; it steps out in broad ledges (the painting's tiers) as it goes down
  const topW = px => (10 + 9 * sm(780, 900, px) - 13 * sm(930, 1040, px)) * sm(520, 660, px) * (1 - sm(1060, 1100, px));      // the top's flat face (as the painting): broad along the ramp, broadest under where he walks up (about 11 m down to the lip), narrow under the cross, where the wall comes close
  const LED = []; { let h = 3 + r() * 4; while (h < 150) { LED.push([h, 1.2 + r() * 3]); h += 7 + r() * 10; } }
  const env = (X, d) => { const c = crest(X); if (d <= 0) return c - 1.1 * Math.pow(-d, 1.15) - .4 * (-d);
    const px = CX + X * K, steep = .5 + .8 * sm(540, 740, px) + 6.5 * sm(770, 880, px);
    // THE TOP'S FLAT FACE (owner: "Needs flat face on top (see light rock)"): from his line out to the lip of the big block, one broad slab tipped a
    // little toward us, pale under the sky, before the wall drops away
    const tw = topW(px), ts = .6;
    if (d <= tw) return c - d * ts;
    let h = tw * ts, dd = tw;
    if (tw > 0) {      // the lip rounded over about a metre (a sharp fold lying slantwise across the grid showed as a comb of teeth)
      const R = .8, first = LED.find(q => q[0] > h + .5), dl1 = first ? dd + (first[0] - h) / steep : 1e9;
      if (d <= dl1) return c - (ts * d + (steep - ts) * R * Math.log1p(Math.exp((d - tw) / R))); }
    for (const [lh, lw] of LED) { if (lh <= h + .5) continue; const dl = dd + (lh - h) / steep; if (d <= dl) return c - h - (d - dd) * steep; h = lh; dd = dl; if (d <= dd + lw) return c - h - (d - dd) * .12; h += lw * .12; dd += lw; }
    return c - h - (d - dd) * steep; };
  // THE JOINTS: the rock broken into slabs, Voronoi cells across the ground (wider than deep), each a flat plate following the big shape at its middle,
  // with its own small tilt (most dipping down to the right, as in the painting) and a little lift or sink, so each plate's edge is a small step
  const SX = 5.5, SD = 3.2, cell = new Map(), hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const cellAt = (ix, id) => { const key = ix * 4096 + id; let q = cell.get(key); if (q) return q;
    const cx = (ix + .15 + .7 * hash(ix, id)) * SX, cd = (id + .15 + .7 * hash(id + 17, ix - 3)) * SD, e = .25, h0 = env(cx, cd);
    q = { cx, cd, h0, gx: (env(cx + e, cd) - env(cx - e, cd)) / (2 * e), gd: (env(cx, cd + e) - env(cx, cd - e)) / (2 * e), tx: -.05 - .12 * hash(ix + 5, id + 9), td: (hash(ix - 7, id + 2) - .5) * .12, o: (hash(ix + 31, id - 11) - .5) * 1.1 };
    cell.set(key, q); return q; };
  const facet = (X, d) => { const ix = Math.floor(X / SX), id = Math.floor(d / SD); let best = null, bd = 1e9;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const q = cellAt(ix + a, id + b), u = (X - q.cx) / SX, v = (d - q.cd) / SD, dist = u * u + v * v; if (dist < bd) { bd = dist; best = q; } }
    const q = best, dx = X - q.cx, dd = d - q.cd; return q.h0 + (q.gx + q.tx) * dx + (q.gd + q.td) * dd + q.o; };
  const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
  // EACH SLICE MEASURED ALONG ITS OWN OUTLINE: the rows of the mesh are spaced evenly along the big shape's outline (out in front and down), not evenly in
  // depth, so a near-vertical wall gets as many rows as a slope (a plain height grid snapped the walls' lips row to row: teeth and stripes); one row lies
  // exactly on his line. P: the points, nx by nz, x y z each.
  const NB = 34, NF = 230, nz = NB + 1 + NF, nx = xs.length, P = new Float32Array(nx * nz * 3), DB = -15.6, DF = 72;
  const ds = []; for (let d = 0; d <= DF; d += .05) ds.push(d);
  for (let i = 0; i < nx; i++) { const X = xs[i], tw = topW(CX + X * K);
    // the outline in front: its length so far at each fine step
    const L = new Float32Array(ds.length); let prev = env(X, 0); for (let k = 1; k < ds.length; k++) { const y = env(X, ds[k]); L[k] = L[k - 1] + Math.hypot(.05, y - prev); prev = y; }
    const at = (j, d) => { const e = env(X, d); let y = d <= 0 ? e : e + (Math.min(facet(X, d), e + .6) - e) * sm(.2, 2.2, d) * sm(tw - .3, tw + 1.6, d);
      const sl = Math.abs(env(X, d + .3) - e) / .3;
      y += ((vn(X * .6, (D - d) * .6) - .5) * .35 + (vn(X * 2.3, (D - d) * 2.3) - .5) * .12) * sm(0, 1.5, Math.abs(d)) / (1 + sl * sl);
      const o = (j * nx + i) * 3; P[o] = X; P[o + 1] = Math.max(y, -140); P[o + 2] = D - d; };
    for (let j = 0; j < NB; j++) at(j, DB * (1 - j / NB));      // behind his line: plain steps (it only falls away)
    at(NB, 0);
    let k = 0; for (let j = 1; j <= NF; j++) { const want = L[L.length - 1] * Math.pow(j / NF, 1.25); while (k < L.length - 2 && L[k + 1] < want) k++; const t = (want - L[k]) / Math.max(1e-6, L[k + 1] - L[k]); at(NB + j, ds[k] + .05 * Math.max(0, Math.min(1, t))); }
  }
  return { nx, nz, P };
}
function tp3Init() {
  if (TP3.gl || TP3.bad) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl || !gl.getExtension('OES_element_index_uint')) { TP3.bad = true; return; }
  const { nx, nz, P } = tp3Field(), V = new Float32Array(nx * nz * 6), pt = (i, j) => (j * nx + i) * 3;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const a = pt(Math.max(0, i - 1), j), b = pt(Math.min(nx - 1, i + 1), j), c = pt(i, Math.max(0, j - 1)), d = pt(i, Math.min(nz - 1, j + 1)), o = pt(i, j);
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2];
    let nX = uy * vz - uz * vy, nY = uz * vx - ux * vz, nZ = ux * vy - uy * vx; if (nY < 0 || (Math.abs(nY) < 1e-9 && nZ > 0)) { nX = -nX; nY = -nY; nZ = -nZ; } const l = Math.hypot(nX, nY, nZ) || 1;
    V.set([P[o], P[o + 1], P[o + 2], nX / l, nY / l, nZ / l], (j * nx + i) * 6); }
  const I = new Uint32Array((nx - 1) * (nz - 1) * 6); let q = 0;
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; I.set([a, c, b, b, c, d], q); q += 6; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error('top3d', gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  // W: the view window (its left, top, width and height in picture units)
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute vec3 nn; uniform vec4 W; varying vec3 n; varying vec3 q;
    void main(){ float Z = p.z; gl_Position = vec4(((${TP3.CX.toFixed(1)} - W.x) * Z + ${TP3.F.toFixed(2)} * p.x) / W.z * 2. - Z, Z - ((${TP3.HY.toFixed(1)} - W.y) * Z - ${TP3.F.toFixed(2)} * p.y) / W.w * 2.,
      ((Z - ${TP3.ZN.toFixed(1)}) / ${(TP3.ZF - TP3.ZN).toFixed(1)} * 2. - 1.) * Z, Z); n = nn; q = p; }`));
  // plain stone in the dawn: sky light from above (its tops pale), the low warm light from behind on the right (the sun not yet up), the faces toward us in shade
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float; varying vec3 n; varying vec3 q;
    void main(){ vec3 N = normalize(n), L = normalize(vec3(.55, .55, .6)); float up = clamp(N.y, 0., 1.);
      vec3 face = vec3(.46, .48, .60), top = vec3(.88, .85, .90), c = mix(face, top, smoothstep(.35, .92, up));      // faces toward us in blue shade, tops pale under the sky
      c += vec3(.30, .20, .14) * max(0., dot(N, L)) * smoothstep(.2, .8, up);      // the dawn's warmth on the tops that lean to it
      c += vec3(.10, .07, .05) * max(0., N.x);      // a little warmth on what faces right, toward the light
      float d = clamp((${TP3.D.toFixed(1)} - q.z) / 70., 0., 1.); c *= 1. - .14 * d;
      gl_FragColor = vec4(c, 1.); }`));
  gl.linkProgram(pr); gl.useProgram(pr);
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW);
  const ap = gl.getAttribLocation(pr, 'p'), an = gl.getAttribLocation(pr, 'nn'); gl.enableVertexAttribArray(ap); gl.enableVertexAttribArray(an);
  gl.vertexAttribPointer(ap, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(an, 3, gl.FLOAT, false, 24, 12);
  gl.enable(gl.DEPTH_TEST); Object.assign(TP3, { gl, cv, pr, n: I.length, uW: gl.getUniformLocation(pr, 'W') });
}
function tp3Draw(c, view, vw, vh, dpr) {      // view: [left, top, width] in picture units of the window shown; c drawn to in screen units
  if (!TP3.on) return false; tp3Init(); if (TP3.bad || !TP3.gl) return false;
  const { gl, cv } = TP3, W = Math.round(vw * dpr), H = Math.round(vh * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniform4f(TP3.uW, view[0], view[1], view[2], view[2] * vh / vw); gl.drawElements(gl.TRIANGLES, TP3.n, gl.UNSIGNED_INT, 0);
  c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.drawImage(cv, 0, 0, vw, vh); c.restore(); return true;
}
