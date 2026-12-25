// THE LODGE ON ITS HILL, A TRUE SOLID (build 904; owner, Dec 25 2026: "We need to do a vanishing point analysis": the painted lodge kept an eye level of its own, at its porch, 2.4 m above ours on the road;
// "Yes" to building it as a solid). Plain walls and roofs in metres (u along its length toward the gable end, v across it, away from its long front, z up), wearing the flat painted faces of
// assets/l3-lodge3d.webp (sources/level3/lodge3d), drawn live with WebGL to the level's ONE vanishing point: on the horizon, at the traveler's eye level, in the middle of the frame. Its near foot corner
// stands where the hillside's painting puts it (P.xa, P.ya), at the hillside's own distance (the layer slides at .40, so it is 2.5 times as far as the road). With no WebGL the painted lodge is drawn instead.
const LG3 = { gl: null, bad: false, cv: null, n: 0, key: '', SC: .85, PHI: 24 * Math.PI / 180, Z0: 2250, U: 80 * .4,
  AT: {"gable": [2, 2, 493, 538], "roof": [499, 2, 806, 366], "tower": [1309, 2, 152, 331], "dormer": [1465, 2, 160, 180], "base": [2, 544, 735, 167], "porch": [741, 544, 734, 146], "stairside": [1479, 544, 312, 169], "steps": [1795, 544, 83, 246], "soffit": [2, 794, 336, 92], "stone": [342, 794, 158, 156], "timber": [504, 794, 153, 159]} };
function lg3World(u, v, z) { const s = LG3.SC, a = (u - 14) * s, b = v * s, S = Math.sin(LG3.PHI), C = Math.cos(LG3.PHI); return [S * a + C * b, -C * a + S * b, z * s]; }      /* metres: across, away, up, from the near foot corner */
function lg3Mesh() {
  const out = [], uv = (n, u, v) => { const r = LG3.AT[n]; return [(r[0] + 1 + u * (r[2] - 2)) / 2048, (r[1] + 1 + v * (r[3] - 2)) / 1024]; };
  const quad = (P, n, l, U = [0, 0, 1, 1]) => { const [u0, v0, u1, v1] = U, T = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; for (const i of [0, 1, 2, 0, 2, 3]) out.push(...lg3World(...P[i]), ...uv(n, ...T[i]), l); };      /* corners: top left, top right, bottom right, bottom left */
  const END = 1, FRONT = .86, ROOF = .96, REAR = .6, UNDER = .66, RS = 4.2 / 4.5, roofZ = v => 6 + (v < 4.5 ? v : 9 - v) * RS;
  // the walls: the gable end (toward us on the right), the long front with its stone base and porch, the far end and the back
  quad([[14, -.19, 10.24], [14, 9.19, 10.24], [14, 9.19, 0], [14, -.19, 0]], 'gable', END); quad([[0, 9.19, 10.24], [0, -.19, 10.24], [0, -.19, 0], [0, 9.19, 0]], 'gable', REAR);
  quad([[0, 0, 3.2], [14, 0, 3.2], [14, 0, 0], [0, 0, 0]], 'base', FRONT); quad([[0, 0, 6], [14, 0, 6], [14, 0, 3.2], [0, 0, 3.2]], 'porch', FRONT);
  quad([[14, 9, 3.2], [0, 9, 3.2], [0, 9, 0], [14, 9, 0]], 'base', REAR); quad([[14, 9, 6], [0, 9, 6], [0, 9, 3.2], [14, 9, 3.2]], 'timber', REAR);
  // the roof's two slopes, and their dark undersides (seen from the road: we stand below the eaves)
  for (const [va, vb, l] of [[-.6, 4.5, ROOF], [9.6, 4.5, .7]]) { const za = roofZ(va < 0 ? va : 9 - (va - 9)) , f = va < 0;
    const P = f ? [[-.3, vb, 10.2], [14.3, vb, 10.2], [14.3, va, za], [-.3, va, za]] : [[14.3, vb, 10.2], [-.3, vb, 10.2], [-.3, va, za], [14.3, va, za]]; quad(P, 'roof', l); quad(P.map(([a, b, c]) => [a, b, c - .07]), 'soffit', UNDER, [.1, .45, .9, .8]); }
  // three dormers on the front slope
  for (const u of [3.2, 7, 10.8]) { const v0 = 1.2, z0 = roofZ(v0) - .1, w = .85;
    quad([[u - w - .1, v0, z0 + 2.05], [u + w + .1, v0, z0 + 2.05], [u + w + .1, v0, z0], [u - w - .1, v0, z0]], 'dormer', FRONT);
    quad([[u + w, v0, z0 + 1.35], [u + w, 2.9, z0 + 1.35], [u + w, 2.9, z0], [u + w, v0, z0]], 'timber', END * .9); quad([[u - w, 2.9, z0 + 1.35], [u - w, v0, z0 + 1.35], [u - w, v0, z0], [u - w, 2.9, z0]], 'timber', REAR);
    quad([[u, 3.6, z0 + 2.0], [u, v0 - .12, z0 + 2.0], [u + w + .14, v0 - .12, z0 + 1.3], [u + w + .14, 3.6, z0 + 1.3]], 'roof', ROOF, [.1, .1, .3, .3]); quad([[u, v0 - .12, z0 + 2.0], [u, 3.6, z0 + 2.0], [u - w - .14, 3.6, z0 + 1.3], [u - w - .14, v0 - .12, z0 + 1.3]], 'roof', .72, [.5, .1, .7, .3]); }
  // the bell tower through the ridge at the far end, its plain pointed roof
  { const u = 2.6, v = 4.5, r = 1.15, a = 8.4, b = 13.4, t = 15.0, e = r + .3; quad([[u - r, v - r, b], [u + r, v - r, b], [u + r, v - r, a], [u - r, v - r, a]], 'tower', FRONT); quad([[u + r, v - r, b], [u + r, v + r, b], [u + r, v + r, a], [u + r, v - r, a]], 'tower', END);
    quad([[u + r, v + r, b], [u - r, v + r, b], [u - r, v + r, a], [u + r, v + r, a]], 'tower', REAR); quad([[u - r, v + r, b], [u - r, v - r, b], [u - r, v - r, a], [u - r, v + r, a]], 'tower', REAR);
    for (const [p, q, l] of [[[u - e, v - e], [u + e, v - e], ROOF], [[u + e, v - e], [u + e, v + e], 1], [[u + e, v + e], [u - e, v + e], .7], [[u - e, v + e], [u - e, v - e], .7]]) quad([[u, v, t], [u, v, t], [...q, b - .05], [...p, b - .05]], 'roof', l, [.3, .5, .5, .9]);
    quad([[u - e, v + e, b - .06], [u + e, v + e, b - .06], [u + e, v - e, b - .06], [u - e, v - e, b - .06]], 'soffit', UNDER, [.1, .45, .4, .8]); }
  // the outside stair along the long front, rising toward the gable end: its stone side wall, its head, its steps
  quad([[2, -2.2, 3.2], [8, -2.2, 3.2], [8, -2.2, 0], [2, -2.2, 0]], 'stairside', FRONT); quad([[8, -2.2, 3.2], [8, 0, 3.2], [8, 0, 0], [8, -2.2, 0]], 'stone', END); quad([[8, -2.2, 3.2], [8, 0, 3.2], [2, 0, 0], [2, -2.2, 0]], 'steps', .9);
  return new Float32Array(out); }
function lg3Init(im) {
  if (LG3.gl || LG3.bad || !im) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl) { LG3.bad = true; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute vec2 u; attribute float l; uniform vec4 O, B; varying vec2 v; varying float s;
    void main(){ float w = (${LG3.Z0}. + p.y * 80.) / ${LG3.Z0}., X = O.z * w + (O.x - O.z) + p.x * ${LG3.U.toFixed(1)}, Y = O.w * w + (O.y - O.w) - p.z * ${LG3.U.toFixed(1)};      // the screen place, times the distance
      gl_Position = vec4((X - B.x * w) / B.z * 2. - w, w - (Y - B.y * w) / B.w * 2., (p.y - 7.) / 12. * w, w); v = u; s = l; }`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float; uniform sampler2D t; uniform vec4 Z; varying vec2 v; varying float s;
    void main(){ vec4 k = texture2D(t, v); if (k.a < .5) discard; vec3 c = mix(k.rgb * s, Z.rgb, Z.a); gl_FragColor = vec4(c, 1.); }`)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { LG3.bad = true; return; }
  gl.useProgram(pr); const m = lg3Mesh(); LG3.mesh = m; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, m, gl.STATIC_DRAW); let o = 0; for (const [n, k] of [['p', 3], ['u', 2], ['l', 1]]) { const a = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, k, gl.FLOAT, false, 24, o); o += k * 4; }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.enable(gl.DEPTH_TEST);
  cv.addEventListener('webglcontextlost', () => { if (LG3.cv === cv) { LG3.gl = LG3.cv = null; } }); const U = n => gl.getUniformLocation(pr, n); Object.assign(LG3, { gl, cv, n: m.length / 6, O: U('O'), B: U('B'), Z: U('Z'), key: '' }); }
function lg3Free() { const g = LG3.gl; LG3.gl = LG3.cv = null; LG3.key = ''; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } }
function lg3Pt(P, x, y, z) { const r = LG3.Z0 / (LG3.Z0 + y * 80); return [P.vx + (P.xa - P.vx) * r + x * LG3.U * r, P.ey + (P.ya - P.ey) * r - z * LG3.U * r]; }      /* where a point of the lodge (metres from its near foot corner) falls in the frame */
// P: xa, ya the near foot corner in the frame; vx, ey the vanishing point; a its strength; haze [r, g, b] and hz how deep in the mist; k pixels to a unit. True if it was drawn.
function lg3Draw(c, im, P) {
  if (!LG3.gl && !LG3.bad) lg3Init(im); const gl = LG3.gl; if (!gl) return false; const m = LG3.mesh; let X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9;
  for (let i = 0; i < m.length; i += 6) { const [x, y] = lg3Pt(P, m[i], m[i + 1], m[i + 2]); if (x < X0) X0 = x; if (x > X1) X1 = x; if (y < Y0) Y0 = y; if (y > Y1) Y1 = y; } X0 -= 2; Y0 -= 2; X1 += 2; Y1 += 2;
  const k = Math.min(P.k, 2048 / (X1 - X0), 2048 / (Y1 - Y0)), w = Math.ceil((X1 - X0) * k), h = Math.ceil((Y1 - Y0) * k); if (w < 2 || h < 2) return true;
  const key = [P.xa - P.vx, P.ya - P.ey, X0 - P.vx, k, P.hz].map(v => v.toFixed(2)).join(); if (key !== LG3.key) { LG3.key = key; const W = Math.max(LG3.cv.width, Math.ceil(w / 64) * 64), H = Math.max(LG3.cv.height, Math.ceil(h / 64) * 64); if (LG3.cv.width !== W || LG3.cv.height !== H) { LG3.cv.width = W; LG3.cv.height = H; }
    gl.viewport(0, H - h, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform4f(LG3.O, P.xa, P.ya, P.vx, P.ey); gl.uniform4f(LG3.B, X0, Y0, X1 - X0, Y1 - Y0); gl.uniform4f(LG3.Z, P.haze[0] / 255, P.haze[1] / 255, P.haze[2] / 255, P.hz); gl.drawArrays(gl.TRIANGLES, 0, LG3.n); }
  c.globalAlpha = P.a; c.drawImage(LG3.cv, 0, 0, w, h, X0, Y0, w / k, h / k); c.globalAlpha = 1; return true; }
