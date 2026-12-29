// SH3: THE AIR OVER THE RING WALL (Level 4; owner, Dec 29 2026: "maybe "waves" above wall reminiscent of heat when it warps light above it... maybe like a force shield but super subtle"; "should look really subtle but well done").
// What an eye would truly see of it is only what it does to the light behind: rising air of uneven thickness, a lens nobody can see. So nothing here is drawn. A field of thickness climbs from the steel in tongues, leaning with the wind and
// curling as it goes; the picture behind is bent by that field's slope (as hot air over a chimney bends it), its colours parted by less than a pixel, and gathered or thinned by the field's curve (as in a shadowgraph), a few hundredths, so it shows
// most where there is something to bend: the moon's edge, the beacon's silver behind the rim, the rain, the gunship. A round that reaches it sends one slow swell through the same field. Do not bring back: single drops of rain turned aside by it (they read as insects), drawn rings, bands along the rim, a glowing dome.
// It is one small WebGL pass over the strip above the rim. gl, cv its canvas; src the strip as it was; bad: no WebGL here, and then there is nothing at all. off: for before and after stills
const SH3 = { gl: null, cv: null, src: null, bad: false, off: false };
const SH_VS = `attribute vec4 a; attribute vec4 b; uniform vec4 R; varying vec2 P, S; varying vec4 V; void main() { P = a.xy; V = vec4(a.z, b.xyz); S = vec2(a.w, b.w); gl_Position = vec4((a.xy - R.xy) * R.zw * 2. - 1., 0., 1.); gl_Position.y *= -1.; }`;
// P the place on the picture; V: how high over the rim (units of the picture), the size of things there, how far along the wall, how much of it there is (it thins away past the wall's far end); S: the rim's slope, how soft its foot
const SH_FS = `precision highp float; varying vec2 P, S; varying vec4 V; uniform sampler2D I, N; uniform vec4 R, O, W, h0, h1, h2, h3; uniform vec2 Z;
  vec4 n(vec2 p) { return texture2D(N, p) * 2. - 1.; }
  // a swell from where a round was stopped (x, y, how far through its life, the size of things there): q.xy the slope, q.z the curve
  vec3 hit(vec4 h, float m) { if (h.z <= 0.) return vec3(0.); vec2 d = (P - h.xy) * vec2(1.25, 1.) / h.w; float r = length(d) + .001, u = h.z, c = 185. * (1. - exp(-1.9 * u)) + 15. * m * u, w = 11. + 34. * u, g = (r - c) / w, e = exp(-g * g), f = (1. - u) * (1. - u) * (1. + .7 * m) * smoothstep(0., .05, u), l = exp(-r * r / 420.) * exp(-7. * u);
    return vec3(d / r * (g * e * 2.3 * f) - d / 20. * l * 1.5, (.5 - g * g) * e * f + l * .8); }
  void main() { float v = V.x / V.y, g = V.w; if (v <= 0. || g <= 0.) discard;
    vec4 T = n(vec2(V.z / 1150. + O.x * .3, v / 1500. - O.y)), A = n(vec2((V.z - W.x * v) / 430. + T.x * .05, v / 520. + T.y * .06 - O.z)); vec2 q = vec2(V.z - W.x * v + 34. * A.x * min(1., v / 90.), v * .8 + 30. * A.y) / 250.; vec4 B = n(vec2(q.x, q.y - O.w));
    float top = 600. + 110. * T.w, e = max(0., 1. - v / top); e = e * sqrt(e) * (.5 + .5 * exp(-v / 120.)) * (1. + .55 * T.w) * W.y * g;
    vec3 s = vec3(A.xy * vec2(.55, .5) + B.xy * vec2(.42, .4), (A.z * .2 + B.z * .8) * e) * e, H = hit(h0, A.w) + hit(h1, A.w) + hit(h2, A.w) + hit(h3, A.w); float he = max(0., 1. - v / 700.) * g; H *= he;
    vec2 d = (s.xy * W.z + H.xy * 5.) * V.y * 2.;
    // never reaching down into the steel: near the rim it bends less, so the wall's own edge stays still and sharp
    float dn = d.y + S.x * d.x; d *= clamp((V.x - 3.) / max(.01, dn + 2.), 0., 1.);
    vec2 p = (P - R.xy) * Z, k = d * Z; vec3 c = vec3(texture2D(I, p + k * 1.05).r, texture2D(I, p + k).g, texture2D(I, p + k * .95).b);
    float l = s.z * W.w + H.z * .11; l *= l < 0. ? .55 : 1.; c *= 1. + l; c += max(0., l - .02) * vec3(.10, .115, .15);
    c += (fract(sin(dot(P, vec2(12.99, 78.23))) * 43758.5) - .5) / 255.;
    // where it thins to nothing it gives way grain by grain, since a half clear edge would lose a shade in the rounding and show as a line
    float z = fract(sin(dot(P, vec2(39.3, 11.13))) * 24634.6), m = smoothstep(2., 2. + S.y, V.x); if (S.y > 3.5) m = step(z, m); m *= step(z, (e + length(H.xy) + abs(H.z)) * 14.); gl_FragColor = vec4(c * m, m); }`;
// a tile of uneven air, once made: rg its slope, b its curve, a its thickness
function shTile() { const n = 128, S = Array.from({ length: n }, (_, i) => Math.sin(i * 2 * Math.PI / n)), W = []; let z = 77; const r = () => (z = (z * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 30; i++) { const x = Math.round((r() * 2 - 1) * 5), y = Math.round((r() * 2 - 1) * 4), f = Math.hypot(x, y); if (f > .5 && f < 5.6) W.push([x, y, r() * n | 0, Math.pow(f, -1.25), f * f]); }
  const o = new Float32Array(n * n * 4), M = [0, 0, 0, 0]; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = (j * n + i) * 4; for (const [x, y, p, a, f] of W) { const t = x * i + y * j + p + 64 * n, s = S[t % n], c = S[(t + n / 4) % n]; o[q] += a * x * c; o[q + 1] += a * y * c; o[q + 2] += a * f * s; o[q + 3] += a * s; } for (let c = 0; c < 4; c++) M[c] = Math.max(M[c], Math.abs(o[q + c])); }
  return new Uint8Array(o.map((v, i) => 127.5 + 127.5 * v / M[i & 3])); }
function shInit() { const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false }); if (!gl) { SH3.bad = true; return; }
  const pr = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, SH_VS], [gl.FRAGMENT_SHADER, SH_FS]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(pr, o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) { console.warn(gl.getShaderInfoLog(o)); SH3.bad = true; return; } } gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); for (const [i, n] of ['a', 'b'].entries()) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, i * 16); }
  const U = {}; for (const n of ['I', 'N', 'R', 'O', 'W', 'Z', 'h0', 'h1', 'h2', 'h3']) U[n] = gl.getUniformLocation(pr, n); gl.uniform1i(U.I, 0); gl.uniform1i(U.N, 1);
  const tex = (i, w) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, w], [gl.TEXTURE_WRAP_T, w]]) gl.texParameteri(gl.TEXTURE_2D, p, v); };
  tex(1, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, shTile()); tex(0, gl.CLAMP_TO_EDGE);
  Object.assign(SH3, { gl, cv, U, src: document.createElement('canvas') }); cv.addEventListener('webglcontextlost', () => { if (SH3.cv === cv) SH3.gl = SH3.cv = SH3.src = null; }); }
function shFree() { const g = SH3.gl; SH3.gl = SH3.cv = SH3.src = null; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } }
// rim: the wall's top from its far end to us, [x, y, size of things there, how far along]; vw, vh the picture; k its fineness; t ticks; gale 0 to 1; hits: [x, y, 0 to 1]
function shDraw(c, rim, vw, vh, k, t, gale, hits) { if (SH3.bad || SH3.off || rim.length < 2) return; const F = rim[0]; if (F[0] > vw || !rim.some(q => q[1] > 4 && q[0] < vw)) return;
  if (!SH3.gl) { shInit(); if (!SH3.gl) return; } const gl = SH3.gl, U = SH3.U, HI = 710, L = [];
  // past the far end the air spills round the corner and is gone within a few steps; along the wall it thickens
  for (let i = 7; i > 0; i--) { const a = i / 7, e = 1 - a; L.push([F[0] - 150 * a, F[1] + 40 * a * a, F[2], F[3], .85 * e * e * (3 - 2 * e), 40 * a + 3, true]); } for (const [i, q] of rim.entries()) L.push([q[0], q[1], q[2], q[3], .85 + .15 * Math.min(1, (q[0] - F[0]) / 90), 3, false]);
  // how far along, for the field: never pressed together where the wall turns away from us
  let u = 0; for (let i = L.length - 1; i >= 0; i--) { const q = L[i], p = L[i + 1]; if (p) { const w = (p[0] - q[0]) / q[2]; u += q[6] ? w * 1.7 : Math.min(Math.abs(q[3] - p[3]), w * 1.7); } q.u = u; q.s = p ? Math.max(-4, Math.min(4, (p[1] - q[1]) / Math.max(.5, p[0] - q[0]))) : 0; }
  let x0 = 1e9, y1 = 0, x1 = 0; const V = []; for (const q of L) { if (q[0] > vw + 60 && V.length) { /* the last one past the edge closes it */ } const y = q[1], a = Math.min(q[4], 1); V.push(q[0], y, 0, q.s, q[2], q.u, a, q[5], q[0], y - HI * q[2], HI * q[2], q.s, q[2], q.u, a, q[5]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, y); if (q[0] > vw + 20) break; }
  x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(vw, Math.ceil(x1)); y1 = Math.min(vh, Math.ceil(y1)); let y0 = 1e9; for (let i = 9; i < V.length; i += 16) y0 = Math.min(y0, V[i]); y0 = Math.max(0, Math.floor(y0)); const w = x1 - x0, h = y1 - y0; if (w < 4 || h < 4) return;
  const W = Math.ceil(w * k), H = Math.ceil(h * k), S = SH3.src, up = v => Math.ceil(v / 96) * 96; if (S.width < W || S.height < H) { S.width = SH3.cv.width = Math.max(S.width, up(W)); S.height = SH3.cv.height = Math.max(S.height, up(H)); }
  const M = c.getTransform(), g = S.getContext('2d'); g.globalCompositeOperation = 'copy'; g.drawImage(c.canvas, x0 * M.a + M.e, y0 * M.d + M.f, w * M.a, h * M.d, 0, 0, w * k, h * k);
  gl.viewport(0, SH3.cv.height - H, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, S); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STREAM_DRAW);
  // it climbs at three paces, the thick slow, the fine quicker; and breathes, about every ten seconds, never twice the same
  const s = t / 60, m = v => v % 1; gl.uniform4f(U.R, x0, y0, k / W, k / H); gl.uniform2f(U.Z, k / S.width, k / S.height); gl.uniform4f(U.O, m(s / 160), m(s * .021), m(s * .08), m(s * .17)); gl.uniform4f(U.W, .22 + .4 * gale, 1 + .16 * Math.sin(s * .61) + .1 * Math.sin(s * .97 + 1) + .25 * gale, 11, .085);
  for (let i = 0; i < 4; i++) { const q = hits[hits.length - 1 - i]; gl.uniform4f(U['h' + i], q ? q[0] : 0, q ? q[1] : 0, q ? Math.max(.001, q[2]) : 0, .62); }
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, V.length / 8); c.drawImage(SH3.cv, 0, 0, W, H, x0, y0, W / k, H / k); }
