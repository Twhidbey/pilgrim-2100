// THE RIDE DOWN IN 3D, A TEST (owner, Dec 30 2026: "The ride down should be made in 3d and burnt trees can be 3d too"): the burnt hillside above the road as a true
// sloping ground with SOLID trunks standing on it (six-sided, tapering, each wearing the bark of one of the eighteen painted trunks we own, assets/l3-trunks.webp),
// drawn live with WebGL through one long lens, so near trunks pass quickly and far ones slowly, each at its true size for its distance. Only with ?ride=3d for now:
// the live ride keeps its painted hillside (nearSlices in level3.js) until the owner has seen this. Metres: X along the road, Y up, Z away from the eye.
// The road is RD3.D0 away, where a metre is RD3.M pixels (so what stands there moves with the road); the nearest trunks' feet lie on the same fixed diagonal line
// on the screen the painted forest's did (level3.js nearSlide: do not key them to the road's ups and downs, build 592).
const RD3 = { on: !/[?&]ride=flat\b/.test(location.search), gl: null, bad: false, cv: null, M: 65, D0: 30, ZN: 33, ZF: 100, L: 220, S: .34, E: 1.6, n: [0, 0, 0] };
function rd3Rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function rd3H(X, Z) { const k = 2 * Math.PI / RD3.L; return RD3.S * (Z - RD3.ZN) + 1.1 * Math.sin(X * k * 3 + Z * .05) * Math.sin(Z * .043 + 1.3) + .5 * Math.sin(X * k * 7 + 2.1) * Math.cos(Z * .11); }      // the ground's height: the slope and slow swells, the same every RD3.L along the road
function rd3Mesh(T) {      // T: the trunk atlas's cells [x, y, w, h, foot x, body width], in pixels of a 1854 x 943 sheet
  const G = [], SH = [], TR = [], r = rd3Rng(4177), { L, ZN, ZF } = RD3, AW = 1854, AH = 943;
  // the ground: a grid, finer near
  const zs = []; for (let z = ZN - 12; z < ZF + 30; z += 2 + (z - ZN + 12) * .06) zs.push(z); const NX = 44, dx = L / NX;
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < NX; i++) { const q = [[i * dx, zs[j]], [(i + 1) * dx, zs[j]], [(i + 1) * dx, zs[j + 1]], [i * dx, zs[j + 1]]];
    for (const k of [0, 1, 2, 0, 2, 3]) G.push(q[k][0], rd3H(q[k][0], q[k][1]), q[k][1], q[k][0], q[k][1], -1); }
  // the trunks: denser up the slope, never thin (build 429); each its own height, girth, lean and painted bark; a few snapped low
  const trees = []; for (let tries = 0; tries < 9000; tries++) { const X = r() * L, t = r(), Z = ZN + (ZF - ZN) * Math.pow(t, .8); if (r() > .55 + .45 * (Z - ZN) / (ZF - ZN)) continue;
    if (trees.some(q => Math.abs(q[1] - Z) < 1.1 && Math.min(Math.abs(q[0] - X), L - Math.abs(q[0] - X)) < .9)) continue; trees.push([X, Z, r(), r(), r(), r(), r()]); }
  for (const [X, Z, a, b, c2, d, e] of trees) { const snap = a < .14, Ht = snap ? 2.5 + b * 5 : 11 + b * 15, R0 = .13 + c2 * .13, R1 = R0 * (snap ? .8 : .38 + d * .2), lean = (e - .5) * .07, cell = T[Math.floor(d * 17.99)], far = Z > 62, ns = far ? 4 : 6, sg = far ? 1 : 3;
    const y0 = rd3H(X, Z) - .25, [cx, cy, , ch, fx, bw] = cell, u0 = (cx + fx - bw * .5) / AW, u1 = (cx + fx + bw * .5) / AW, vT = (cy + (snap ? ch * .55 : ch * .04)) / AH, vB = (cy + ch * .97) / AH;
    const ring = (f, i) => { const an = i / ns * 2 * Math.PI, R = R0 + (R1 - R0) * f, uu = i / ns * 2, u = uu <= 1 ? uu : 2 - uu; return [X + Math.cos(an) * R + lean * Ht * f, y0 + Ht * f, Z + Math.sin(an) * R, u0 + (u1 - u0) * u, vB + (vT - vB) * f]; };
    for (let s = 0; s < sg; s++) for (let i = 0; i < ns; i++) { const f0 = s / sg, f1 = (s + 1) / sg, li = .62 + .38 * Math.max(0, Math.cos((i + .5) / ns * 2 * Math.PI - 4.0)), q = [ring(f1, i), ring(f1, i + 1), ring(f0, i + 1), ring(f0, i)];
      for (const k of [0, 1, 2, 0, 2, 3]) TR.push(...q[k], li); }
    // its shadow on the ash, running up the slope and to the left (the light low, behind us on the right), and a dark pool at its foot
    const SL = Math.min(Ht * .55, 9), w = R0 * 1.5, P = (k, o) => { const x = X - k * .8 + o * .6, z = Z + k * .6 + o * .8; return [x, rd3H(x, z) + .06, z]; }, q = [[P(SL, -w * .5), 0], [P(SL, w * .5), 0], [P(0, w), 1], [P(0, -w), 1]];
    for (const k of [0, 1, 2, 0, 2, 3]) SH.push(...q[k][0], q[k][1], 0, -2); }
  RD3.n = [G.length / 6, SH.length / 6, TR.length / 6]; return new Float32Array([...G, ...SH, ...TR]); }
function rd3Init(im, T) {
  if (RD3.gl || RD3.bad || !im) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl) { RD3.bad = true; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error('ride3d', gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  // A: xc (the eye's X), the tile's shift, the lens f; B: the foot line y at the screen's left, its rise per pixel, the eye's height term; V: the view's width, its top, its height
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute vec2 u; attribute float l; uniform vec4 A, B, V; varying vec2 v; varying float s, z; varying vec3 q;
    void main(){ float Z = p.z, X = p.x + A.y - A.x, xs = V.x * .5 * Z + A.z * X, ys = (B.x + B.y * V.x * .5 - A.z * B.z) * Z + B.y * A.z * X + A.z * (${RD3.E.toFixed(2)} - p.y);
      gl_Position = vec4(xs / V.x * 2. - Z, Z - (ys - V.y * Z) / V.z * 2., ((Z - ${RD3.ZN.toFixed(1)}) / ${(RD3.ZF + 60).toFixed(1)} * 2. - 1.) * Z, Z); if (l < -1.5) gl_Position.z -= .0006 * Z; v = u; s = l; z = Z; q = p; }`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float; uniform sampler2D t; uniform vec3 H; varying vec2 v; varying float s, z; varying vec3 q;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + vec2(1., 1.)), f.x), f.y); }
    void main(){ float d = clamp((z - ${RD3.ZN.toFixed(1)}) / ${(RD3.ZF - RD3.ZN).toFixed(1)}, 0., 1.), fog = clamp((z - 33.) / 60., 0., 1.) * .5, a = 1. - smoothstep(.72, 1., d); vec3 c;
      if (s < -1.5) { float k = .3 * mix(v.x * .8, 1., v.x) * (1. - d * .6) * a; gl_FragColor = vec4(vec3(.16, .14, .14) * k, k); return; }
      if (s < 0.) { float m = vn(v * .55) * .6 + vn(v * 2.3) * .4; float dd = clamp((z - 30.) / 40., 0., 1.); c = mix(vec3(.39, .35, .30), vec3(.52, .49, .45), smoothstep(0., .4, dd)); c = mix(c, vec3(.63, .61, .57), smoothstep(.4, 1., dd)); c *= .9 + .2 * m; }
      else { vec4 k = texture2D(t, v); if (k.a < .5) discard; float g = dot(k.rgb, vec3(.33)); float dd = clamp((z - 33.) / 42., 0., 1.); c = mix(k.rgb * .8, vec3(.64, .62, .6) * (.55 + .7 * g), dd) * s; c *= mix(.72, 1., smoothstep(0., 2.5, q.y - ${RD3.S.toFixed(2)} * (z - ${RD3.ZN.toFixed(1)}))); }
      c = mix(c, H, fog); gl_FragColor = vec4(c * a, a); }`)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error('ride3d link', gl.getProgramInfoLog(pr)); RD3.bad = true; return; }
  gl.useProgram(pr); const m = rd3Mesh(T); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, m, gl.STATIC_DRAW); let o = 0; for (const [n, k] of [['p', 3], ['u', 2], ['l', 1]]) { const a = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, k, gl.FLOAT, false, 24, o); o += k * 4; }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  cv.addEventListener('webglcontextlost', () => { if (RD3.cv === cv) RD3.gl = RD3.cv = null; }); const U = n => gl.getUniformLocation(pr, n); Object.assign(RD3, { gl, cv, A: U('A'), B: U('B'), V: U('V'), H: U('H') }); }
function rd3Free() { const g = RD3.gl; RD3.gl = RD3.cv = null; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } }
// The hillside for the view: cam the road's scroll in pixels, vw the view's width and ext the sky opened above it (both in the game's units), k pixels to a unit,
// y0 and dy the foot line (its height at the view's left edge and its rise per unit across), haze [r, g, b]. True if it was drawn.
function rd3Draw(c, im, T, cam, vw, vh, ext, k, y0, dy, haze) {
  if (!RD3.gl && !RD3.bad) rd3Init(im, T); const gl = RD3.gl; if (!gl) return false; const { M, D0, ZN, L, E } = RD3, f = M * D0, W = Math.ceil(vw * k), H = Math.ceil((vh + ext) * k);
  if (RD3.cv.width !== W || RD3.cv.height !== H) { RD3.cv.width = W; RD3.cv.height = H; } gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  const xc = (cam + vw / 2) / M, [nG, nS, nT] = RD3.n; gl.uniform4f(RD3.B, y0, dy, E / ZN, 0); gl.uniform4f(RD3.V, vw, -ext, vh + ext, 0); gl.uniform3f(RD3.H, haze[0] / 255, haze[1] / 255, haze[2] / 255);
  const half = vw / 2 / f * (RD3.ZF + 30) + 4, t0 = Math.floor((xc - half) / L), t1 = Math.floor((xc + half) / L);
  for (const [a, n, dm] of [[0, nG, true], [nG, nS, false], [nG + nS, nT, true]]) { gl.depthMask(dm); for (let t = t0; t <= t1; t++) { gl.uniform4f(RD3.A, xc, t * L, f, 0); gl.drawArrays(gl.TRIANGLES, a, n); } }
  c.drawImage(RD3.cv, 0, 0, W, H, 0, -ext, vw, vh + ext); return true; }
