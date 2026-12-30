// MB3: Level 3's motorcycle as a 3D MODEL (owner, Dec 30 2026: "Add 3d model for bike"), drawn with WebGL in the pack's own px (150 to a metre) and
// dressed in the bike's own painting, cut into parts (assets/l3-mx-parts.webp, sources/level3/motocross/make-parts.py: three panels of 469 x 327).
// Every part has its true depth: two tyres with a knobbed tread and dished spokes on both sides, two fork legs, two swingarm sides, the body a
// solid 0.28 m thick, the handlebar 0.8 m across. It is seen from the ride's own eye (ride3d.js: 30 m off, 1.6 m up), so its far side slides a
// little toward the vanishing point; the front wheel and fork turn on the steering axis, the wheels spin, the body rides on the springs
// level3.js works out (mx3Spring). mb3Draw returns a canvas of the pack's size times two, or null where WebGL will not start.
const MB3 = { gl: null, bad: false, cv: null, n: [], W: 469, H: 327, FH: [389.4, 262.2], RH: [192, 262.9], PIV: [262, 252], AX: [[335, 178], [392, 268]] };
function mb3Mesh() { const SW = 1407, SH = 327, { FH, RH } = MB3, G = [[], [], [], [], [], []];      // groups: 0 front wheel, 1 back wheel, 2 fork's lower legs, 3 swingarm, 4 body; 5 the spokes (lines: 0..n front, then back)
  const quad = (g, q, sh) => { for (const k of [0, 1, 2, 0, 2, 3]) G[g].push(...q[k], sh); };
  const slice = (g, off, [x0, y0, x1, y1], z, sh) => quad(g, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, z, (off + x) / SW, y / SH]), sh);
  const solid = (g, off, r, t, n) => { for (let i = 0; i <= n; i++) { const z = -t + 2 * t * i / n; slice(g, off, r, z, i === n ? 1 : i === 0 ? .6 : .42); } };      // a thing's painting laid through its thickness: its near face in full paint, its far face dimmer, dark between
  const tread = (g, [hx, hy], r, t) => { const N = 56; for (let i = 0; i < N; i++) { const a0 = i / N * 2 * Math.PI, a1 = (i + 1) / N * 2 * Math.PI, sh = (i % 2 ? .36 : .25) * (.75 + .25 * Math.max(0, Math.cos((a0 + a1) / 2 + .9)));
    quad(g, [[a0, -t], [a1, -t], [a1, t], [a0, t]].map(([a, z]) => [hx + Math.cos(a) * r, hy + Math.sin(a) * r, z, -1, 0]), sh); } };      // the knobs: dark and less dark by turns round the tyre
  const spokes = ([hx, hy], rim) => { for (const side of [-1, 1]) for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * Math.PI + (side > 0 ? .17 : 0), tw = i % 2 ? .3 : -.3;
    G[5].push(hx + Math.cos(a + tw) * 6, hy + Math.sin(a + tw) * 6, side * 6, -1, 0, .3, hx + Math.cos(a) * rim, hy + Math.sin(a) * rim, 0, -1, 0, .34); } };
  solid(0, 938, [FH[0] - 54, FH[1] - 54, FH[0] + 54, FH[1] + 54], 7, 2); tread(0, FH, 51.2, 7); spokes(FH, 37.5); MB3.sp = G[5].length / 6;
  solid(1, 938, [RH[0] - 53, RH[1] - 53, RH[0] + 53, RH[1] + 53], 8, 2); tread(1, RH, 49.7, 8); spokes(RH, 34.5);
  for (const z of [-13, 13]) for (const dz of [-3, 3]) slice(2, 469, [352, 212, 408, 284], z + dz, z + dz > 14 ? 1 : z > 0 ? .5 : .55);      // two fork legs, each with a little thickness
  for (const z of [-12, 12]) for (const dz of [-2, 2]) slice(3, 469, [168, 232, 278, 288], z + dz, z + dz > 13 ? 1 : .5);
  solid(4, 0, [138, 122, 446, 304], 21, 6);
  const box = (g, [x, y], w, z0, z1, sh) => { const c = [[x - w, y - w], [x + w, y - w], [x + w, y + w], [x - w, y + w]]; for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; quad(g, [[...a, z0, -1, 0], [...b, z0, -1, 0], [...b, z1, -1, 0], [...a, z1, -1, 0]], sh * (i === 0 ? 1.25 : i === 2 ? .7 : 1)); }
    for (const z of [z0, z1]) quad(g, c.map(p => [...p, z, -1, 0]), sh * (z > 0 ? 1.1 : .8)); };
  box(4, [321, 139], 2.6, -58, 58, .34); box(4, [320, 139], 3.6, 44, 60, .2); box(4, [320, 139], 3.6, -60, -44, .16);      // the handlebar across, and its two grips
  box(4, [FH[0], FH[1]], 2.4, -15, 15, .3); box(4, [RH[0], RH[1]], 2.4, -14, 14, .3);      // the two axles (drawn with the body: they hardly move against it)
  MB3.n = []; const all = []; let at = 0; for (const g of G) { MB3.n.push([at, g.length / 6]); at += g.length / 6; all.push(...g); } return new Float32Array(all); }
const mb3Mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const mb3T = (x, y, z = 0) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
function mb3Rot([x, y, z], t) { const c = Math.cos(t), s = Math.sin(t), k = 1 - c; return new Float32Array([c + x * x * k, y * x * k + z * s, z * x * k - y * s, 0, x * y * k - z * s, c + y * y * k, z * y * k + x * s, 0, x * z * k + y * s, y * z * k - x * s, c + z * z * k, 0, 0, 0, 0, 1]); }
const mb3About = ([px, py], ax, t) => mb3Mul(mb3T(px, py), mb3Mul(mb3Rot(ax, t), mb3T(-px, -py)));
function mb3Init(im) { if (MB3.gl || MB3.bad) return; const cv = document.createElement('canvas'); cv.width = MB3.W * 2; cv.height = MB3.H * 2; const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl) { MB3.bad = true; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error('moto3d', gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute vec2 uv; attribute float l; uniform mat4 M; uniform vec4 K; varying vec2 v; varying float s;
    void main(){ vec4 q = M * vec4(p, 1.); float x = q.x + q.z * K.x, y = q.y + q.z * K.y; v = uv; s = l; gl_Position = vec4(x / K.z * 2. - 1., 1. - y / K.w * 2., -q.z / 300., 1.); }`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float; uniform sampler2D t; varying vec2 v; varying float s;
    void main(){ if (v.x < 0.) { gl_FragColor = vec4(vec3(s) * vec3(1., .96, .93), 1.); return; } vec4 k = texture2D(t, v); if (k.a < .45) discard; gl_FragColor = vec4(k.rgb * s, 1.); }`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { MB3.bad = true; return; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, mb3Mesh(), gl.STATIC_DRAW);
  for (const [n, sz, off] of [['p', 3, 0], ['uv', 2, 12], ['l', 1, 20]]) { const a = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, sz, gl.FLOAT, false, 24, off); }
  const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.enable(gl.DEPTH_TEST); gl.viewport(0, 0, cv.width, cv.height); cv.addEventListener('webglcontextlost', () => { if (MB3.cv === cv) MB3.gl = MB3.cv = null; });
  Object.assign(MB3, { gl, cv, uM: gl.getUniformLocation(pr, 'M'), uK: gl.getUniformLocation(pr, 'K') }); }
function mb3Free() { const g = MB3.gl; MB3.gl = MB3.cv = null; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } }
// o: spin (the wheels' turn), cf, cr (how far the body has sunk at the front and back, px), steer (the front wheel's turn, radians), kx, ky (how far a px of depth slides across and down)
function mb3Draw(im, o) { if (!MB3.gl && !MB3.bad) mb3Init(im); const gl = MB3.gl; if (!gl) return null; const { FH, RH, PIV, AX, W, H } = MB3;
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform4f(MB3.uK, o.kx, o.ky, W, H);
  const Z = [0, 0, 1], mx = (FH[0] + RH[0]) / 2, my = FH[1], ang = Math.atan2(o.cf - o.cr, FH[0] - RH[0]), dy = (o.cf + o.cr) / 2, body = mb3Mul(mb3T(mx, my + dy), mb3Mul(mb3Rot(Z, ang), mb3T(-mx, -my)));
  const ca = Math.cos(ang), sa = Math.sin(ang), px = mx + (PIV[0] - mx) * ca - (PIV[1] - my) * sa, py = my + dy + (PIV[0] - mx) * sa + (PIV[1] - my) * ca;
  const al = Math.hypot(AX[1][0] - AX[0][0], AX[1][1] - AX[0][1]), steer = mb3About(AX[0], [(AX[1][0] - AX[0][0]) / al, (AX[1][1] - AX[0][1]) / al, 0], o.steer);
  const wf = mb3Mul(steer, mb3About(FH, Z, o.spin)), wr = mb3About(RH, Z, o.spin), sw = mb3Mul(mb3T(px, py), mb3Mul(mb3Rot(Z, Math.atan2(RH[1] - py, RH[0] - px) - Math.atan2(RH[1] - PIV[1], RH[0] - PIV[0])), mb3T(-PIV[0], -PIV[1])));
  [wf, wr, steer, sw, body].forEach((m, g) => { gl.uniformMatrix4fv(MB3.uM, false, m); gl.drawArrays(gl.TRIANGLES, MB3.n[g][0], MB3.n[g][1]); });
  gl.uniformMatrix4fv(MB3.uM, false, wf); gl.drawArrays(gl.LINES, MB3.n[5][0], MB3.sp); gl.uniformMatrix4fv(MB3.uM, false, wr); gl.drawArrays(gl.LINES, MB3.n[5][0] + MB3.sp, MB3.n[5][1] - MB3.sp);
  return MB3.cv; }
