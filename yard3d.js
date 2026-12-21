// THE YARD'S SMALL 3D MODELS (build 742; owner, Dec 21 2026: "what if we made 3d models for each ... then painted them with images"): simple shapes
// built here in metres (x along the vehicle as its picture from above lies, y across, z up), wearing flat paintings (assets/yard-m-NAME.webp, made by
// sources/yard-maze/skin-models.py), drawn live at the exact angle the camera sees. All that show are drawn in one go on one hidden WebGL canvas
// (Y3.frame), then each is copied into the scene in its turn (Y3.put), so the stacks can stand before or behind it. With no WebGL, Y3.put says false
// and the old sliced vehicle (mzCar in level1.js) is drawn.
const Y3 = { gl: null, bad: false, mesh: {}, pic: {}, at: new Map(), W: 2048, H: 1536 };
const Y3SKIN = {      /* where each flat view lies on its sheet: x, y, w, h (sheets 1024 x 512) */
  truck: { top: [4, 4, 663, 201], box: [4, 214, 512, 220], door: [524, 214, 220, 220], cab: [752, 214, 200, 220], face: [676, 4, 220, 200], wheel: [904, 4, 110, 110] },
  van: { top: [4, 4, 361, 176], side: [4, 190, 550, 207], face: [376, 4, 224, 110], back: [562, 190, 224, 207], wheel: [904, 4, 110, 110] } };
const Y3CAR = { tr20green: 'truck', van: 'van' };      /* the vehicles that have a model so far */
function y3Mesh(name) {      /* triangles: place (x, y, z), its spot on the sheet (u, v), its light */
  const S = Y3SKIN[name], out = [], [, , tw, th] = S.top, L = tw / 65.6, W = th / 65.6;
  const uv = (r, u, v) => [(r[0] + Math.min(1, Math.max(0, u)) * r[2]) / 1024, (r[1] + Math.min(1, Math.max(0, v)) * r[3]) / 512];
  const tri = (P, map) => { const [a, b, c] = P, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz); if (l < 1e-9) return; nx /= l; ny /= l; nz /= l;
    const lit = .82 + .18 * Math.max(0, nz) + .06 * nx * (1 - Math.abs(nz)); for (const p of P) out.push(...p, ...map(p, nx, ny, nz), lit); };
  const quad = (a, b, c, d, map) => { tri([a, b, c], map); tri([a, c, d], map); };
  const topAt = p => uv(S.top, p[0] / L, p[1] / W + .5);
  const loft = (secs, m) => {      /* a body: cross-sections along x, [x, half width, foot, top, how round its upper edges, how much narrower the roof] (m.waist: the sides stand straight up to it, then lean in; m.up: how much a face must look up to wear the top's paint, where the slanting windows are painted), skinned one to the next; faces that look up wear the painting from above */
    const ring = ([x, hw, z0, z1, r, tp = 0]) => { const zw = Math.min(m.waist || z1, z1 - Math.min(r, .1)), q = [[-hw, z0], [-hw, zw]]; const h2 = hw - tp, rr = Math.min(r, h2, z1 - z0); for (let i = 0; i <= 4; i++) { const a = Math.PI / 2 * i / 4; q.push([-h2 + rr - rr * Math.cos(a), z1 - rr + rr * Math.sin(a)]); } for (let i = 4; i >= 0; i--) { const a = Math.PI / 2 * i / 4; q.push([h2 - rr + rr * Math.cos(a), z1 - rr + rr * Math.sin(a)]); } q.push([hw, zw], [hw, z0]); return q.map(([y, z]) => [x, y, z]); };
    const x0 = secs[0][0], x1 = secs[secs.length - 1][0], z0 = Math.min(...secs.map(s => s[2])), z1 = Math.max(...secs.map(s => s[3])), hw = Math.max(...secs.map(s => s[1])), [f0, f1] = m.faceZ || [z0, z1];
    const map = (p, nx, ny, nz) => nz > (m.up || .42) ? topAt(p) : Math.abs(ny) >= Math.abs(nx) ? uv(m.side, (p[0] - x0) / (x1 - x0), (z1 - p[2]) / (z1 - z0)) : nx < 0 ? uv(m.face, p[1] / hw / 2 + .5, (f1 - p[2]) / (f1 - f0)) : uv(m.back, p[1] / hw / 2 + .5, (z1 - p[2]) / (z1 - z0));
    const R = secs.map(ring); for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < R[i].length; j++) quad(R[i][j], R[i + 1][j], R[i + 1][j + 1], R[i][j + 1], map);
    for (const [q, back] of [[R[0], false], [R[R.length - 1], true]]) for (let j = 1; j + 1 < q.length; j++) tri(back ? [q[0], q[j + 1], q[j]] : [q[0], q[j], q[j + 1]], map); };
  const wheel = (x, y, r, w) => { const N = 14, sd = Math.sign(y), y0 = y - w / 2, y1 = y + w / 2, tread = p => uv(S.wheel, .5 + .02 * p[1], .93); for (let i = 0; i < N; i++) { const a = Math.PI * 2 * i / N, b = Math.PI * 2 * (i + 1) / N, A = [x + r * Math.cos(a), r + r * Math.sin(a)], B = [x + r * Math.cos(b), r + r * Math.sin(b)];
      quad([A[0], y1, A[1]], [B[0], y1, B[1]], [B[0], y0, B[1]], [A[0], y0, A[1]], (p, nx, ny, nz) => S.wheelTop && nz > .4 ? topAt(p) : tread(p)); const yf = sd > 0 ? y1 : y0, f = p => uv(S.wheel, .56 + (p[0] - x) / r * .42, .46 - (p[2] - r) / r * .42); tri(sd > 0 ? [[x, yf, r], [B[0], yf, B[1]], [A[0], yf, A[1]]] : [[x, yf, r], [A[0], yf, A[1]], [B[0], yf, B[1]]], f); } };
  const slab = (x0, x1, y0, y1, z0, z1, one) => { const m = one ? () => uv(S.top, one[0] / L, one[1] / W + .5) : p => topAt(p); quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], m); quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], m); quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m); quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], m); quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], m); };      /* a plain flat part, the top's paint run down its sides */
  if (name === 'truck') {
    loft([[.0, 1.12, .5, 1.55, .08], [.05, 1.25, .5, 1.78, .1, .02], [.32, 1.29, .5, 2.4, .12, .16], [.56, 1.3, .5, 2.86, .12, .3], [1.9, 1.3, .5, 2.9, .12, .3], [2.03, 1.28, .5, 2.84, .14, .3]], { side: S.cab, face: S.face, back: S.cab, faceZ: [.5, 2.85], waist: 1.7, up: .2 });
    slab(1.95, 4.0, -.55, .55, .6, .98); slab(2.03, 2.6, -1.28, -.6, .5, .95); slab(2.03, 2.6, .6, 1.28, .5, .95);
    for (const sd of [-1, 1]) { S.wheelTop = true; wheel(3.12, sd * .99, .5, .66); S.wheelTop = false; for (const x of [8.0, 9.1]) wheel(x, sd * 1.05, .5, .6); wheel(1.02, sd * 1.14, .5, .3); slab(.5, .66, sd > 0 ? 1.3 : -1.5, sd > 0 ? 1.5 : -1.3, 1.6, 2.2, [.36, .1]); }
    slab(3.95, 10.05, -.5, .5, .7, 1.04);
    loft([[3.91, 1.42, 1.04, 3.7, .02], [10.1, 1.42, 1.04, 3.7, .02]], { side: S.box, face: S.door, back: S.door }); }
  if (name === 'van') {
    loft([[.03, .8, .36, .92, .12], [.07, .9, .36, 1.02, .14], [.16, .99, .36, 1.12, .16], [.4, 1.06, .36, 1.25, .14, .03], [.72, 1.1, .36, 1.42, .16, .06], [1.0, 1.11, .36, 1.8, .14, .12], [1.28, 1.12, .36, 2.12, .14, .18], [1.6, 1.12, .36, 2.33, .14, .21], [2.1, 1.12, .36, 2.41, .14, .22], [4.9, 1.12, .36, 2.41, .14, .22], [5.3, 1.1, .36, 2.36, .14, .22], [5.46, 1.05, .4, 2.24, .14, .22]], { side: S.side, face: S.face, back: S.back, faceZ: [.36, 1.45], waist: 1.36, up: .15 });
    for (const sd of [-1, 1]) { for (const x of [1.0, 4.4]) wheel(x, sd * 1.03, .37, .22); slab(1.12, 1.2, sd > 0 ? 1.08 : -1.26, sd > 0 ? 1.26 : -1.08, 1.32, 1.52, [1.15, .2]); } }
  for (let i = 0; i < out.length; i += 6) { out[i] -= L / 2; }
  return new Float32Array(out); }
function y3Init() {
  const cv = document.createElement('canvas'); cv.width = Y3.W; cv.height = Y3.H; const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) { Y3.bad = true; return false; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn('yard3d', gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute vec2 t; attribute float l; uniform vec4 pose; uniform vec4 cam; uniform vec4 cell; uniform vec2 m; varying vec2 vt; varying float vl;
    void main() { vec2 q = p.xy * m.x; float h = p.z * m.y; vec2 w = pose.xy + vec2(q.x * pose.z - q.y * pose.w, q.x * pose.w + q.y * pose.z); float k = (cam.z - h) / cam.z; vec2 s = cam.xy + (w - cam.xy) / k; vec2 n = (s - cell.xy) * vec2(cell.z, -cell.w); vt = t; vl = l; gl_Position = vec4(n * k, 10.11 * k - 9.11, k); }`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float; uniform sampler2D s; varying vec2 vt; varying float vl; void main() { gl_FragColor = vec4(texture2D(s, vt).rgb * vl, 1.0); }'));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { Y3.bad = true; return false; } gl.useProgram(pr); gl.enable(gl.DEPTH_TEST); gl.enable(gl.SCISSOR_TEST); Y3.u = {}; for (const n of ['pose', 'cam', 'cell', 'm']) Y3.u[n] = gl.getUniformLocation(pr, n); Y3.a = ['p', 't', 'l'].map(n => gl.getAttribLocation(pr, n)); Y3.a.forEach(a => gl.enableVertexAttribArray(a));
  cv.addEventListener('webglcontextlost', () => { Y3.gl = null; Y3.mesh = {}; Y3.tex = {}; }); Y3.cv = cv; Y3.gl = gl; Y3.tex = {}; return true; }
function y3Load() { for (const n of new Set(Object.values(Y3CAR))) if (!Y3.pic[n]) { const im = new Image(); im.src = 'assets/yard-m-' + n + '.webp?v=' + PACK_V; Y3.pic[n] = im; } }
function y3Free() { if (Y3.gl) { const x = Y3.gl.getExtension('WEBGL_lose_context'); Y3.gl = null; if (x) x.loseContext(); } if (Y3.cv) Y3.cv.width = Y3.cv.height = 1; Y3.cv = null; Y3.mesh = {}; Y3.tex = {}; Y3.pic = {}; Y3.at.clear(); }      /* let go when he leaves the yard */
Y3.frame = (list, cx, cy, sc) => {      /* every model in sight, drawn once this frame: list of { n, x, y, r, s }, the camera over (cx, cy), sc pixels to a unit */
  Y3.at.clear(); if (Y3.bad) return; const t0 = performance.now(); const L = list.filter(o => Y3CAR[o.n] && Y3.pic[Y3CAR[o.n]] && Y3.pic[Y3CAR[o.n]].naturalWidth); if (!L.length || (!Y3.gl && !y3Init())) return;
  const gl = Y3.gl; let X = 0, Y = 0, row = 0; sc = Math.min(sc, 3);
  for (const o of L) { const k = Y3CAR[o.n]; if (!Y3.mesh[k]) { const d = y3Mesh(k), b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); Y3.mesh[k] = { b, n: d.length / 6 }; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, Y3.pic[k]); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); Y3.tex[k] = t; }
    const S = Y3SKIN[k].top, hx = S[2] / 4 * o.s + 4, hy = S[3] / 4 * o.s + 4, ca = Math.abs(Math.cos(o.r)), sa = Math.abs(Math.sin(o.r)), ex = hx * ca + hy * sa, ey = hx * sa + hy * ca, zk = MZ_CAM / (MZ_CAM - 3.8 * MZ_M * o.s), P = [];
    for (const [a, b] of [[-ex, -ey], [ex, ey]]) for (const q of [1, zk]) P.push([cx + (o.x + a - cx) * q, cy + (o.y + b - cy) * q]);
    const x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0])), y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1])), w = Math.ceil((x1 - x0) * sc), h = Math.ceil((y1 - y0) * sc);
    if (X + w > Y3.W) { X = 0; Y += row + 2; row = 0; } if (w > Y3.W || Y + h > Y3.H) continue;
    gl.viewport(X, Y3.H - Y - h, w, h); gl.scissor(X, Y3.H - Y - h, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, Y3.mesh[k].b); gl.vertexAttribPointer(Y3.a[0], 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(Y3.a[1], 2, gl.FLOAT, false, 24, 12); gl.vertexAttribPointer(Y3.a[2], 1, gl.FLOAT, false, 24, 20); gl.bindTexture(gl.TEXTURE_2D, Y3.tex[k]);
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; gl.uniform4f(Y3.u.pose, o.x, o.y, Math.cos(o.r), Math.sin(o.r)); gl.uniform4f(Y3.u.cam, cx, cy, MZ_CAM, 1); gl.uniform4f(Y3.u.cell, mx, my, 2 * sc / w, 2 * sc / h); gl.uniform2f(Y3.u.m, 32.8 * o.s, MZ_M * o.s); gl.drawArrays(gl.TRIANGLES, 0, Y3.mesh[k].n);
    Y3.at.set(o, [X, Y, w, h, x0, y0, w / sc, h / sc]); X += w + 2; row = Math.max(row, h); }
  Y3.ms = t0; };
Y3.put = (c, o) => { const q = Y3.at.get(o); if (!q) return false; c.drawImage(Y3.cv, ...q); if (Y3.ms) { const d = performance.now() - Y3.ms; Y3.ms = 0; Y3.slow = (Y3.slow || 0) * .95 + d * .05; if (Y3.slow > 14 && !Y3.keep) { Y3.bad = true; } } return true; };      /* a phone that takes too long over them goes back to the sliced vehicles */
