// LEVEL 3'S ROAD EAST, IN DEPTH (Dec 29 2026; owner: "a little more atmosphereic - coudl we do in 3d? the painted stuff a little more realistic less drawn... the scene should have depth and power").
// Two paintings (sources/level3/road-deep/). The far one (assets/l3-road-far.webp) wears a map of how near each point of it is (l3-road-map.webp): the storm sky, the broken mountain, the ridges and the
// nearest forest each slide at their own distance's pace, the ash rolls up out of the crater, the clouds drift, and mist moves through the valleys BETWEEN them. Before it the wood in the mist and the
// burned hill (the same drawing by WebGL), then the wood's edge, the road and the grass at our feet as plain strips. With no WebGL the same pictures lie flat and still. Units: the game's; 2 px a unit.
const R3 = { far: null, map: null, sheet: null, gl: null, cv: null, bad: false, part: null,
  A: { hill: [0, 0, 1906, 362], trees: [0, 366, 2113, 441], ground: [0, 811, 3586, 352], grass: [0, 1167, 1556, 177] },
  UP: 104, SKY: .028, NEAR: .07, HILL: [.1, 246, 700], TREES: [.3, 172], GROUND: 362, GRASS: [1.25, 470] };
function r3Load() { if (R3.far) return; const im = s => { const i = new Image(); i.decoding = 'async'; i.src = 'assets/' + s + '.webp?v=' + PACK_V; return i; }; R3.far = im('l3-road-far'); R3.map = im('l3-road-map'); R3.sheet = im('l3-road'); }
function r3Ready() { if (R3.part) return true; r3Load(); if (![R3.far, R3.map, R3.sheet].every(i => i.complete && i.naturalWidth)) return false;
  R3.part = {}; for (const n of ['trees', 'ground', 'grass']) R3.part[n] = r3Cut(n); r3Init(); if (R3.gl) for (const n of ['far', 'map', 'sheet']) { R3[n].src = ''; R3[n] = { gone: true }; } else R3.part.hill = r3Cut('hill'); return true; }
function r3Cut(n) { const a = R3.A[n], o = document.createElement('canvas'); o.width = a[2]; o.height = a[3]; o.getContext('2d').drawImage(R3.sheet, a[0], a[1], a[2], a[3], 0, 0, a[2], a[3]); return o; }
function r3Free() { const g = R3.gl, x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); if (R3.part) for (const k in R3.part) R3.part[k].width = 0; Object.assign(R3, { gl: null, cv: null, part: null, far: null, map: null, sheet: null }); }
function r3Init() {
  if (R3.bad) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) { R3.bad = true; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float; varying vec2 v; uniform sampler2D far, map, hill, nz; uniform vec4 S; uniform float X0, T;      // S: width, height, camera, -
    float n(vec2 p){ return texture2D(nz, p).r; }
    float fog(vec2 p){ return n(p) * .55 + n(p * 2.3 + .37) * .3 + n(p * 5.1 + .71) * .15; }
    vec3 F(vec2 q){ return texture2D(far, q / vec2(1480., 589.)).rgb; }
    vec3 flow(vec2 q, vec2 mv, float sec, float o){ float a = fract(T / sec + o), b = fract(a + .5), k = abs(1. - 2. * a); return mix(F(q - mv * (a - .5)), F(q - mv * (b - .5)), k); }      // the picture carried along, one copy fading as the other comes
    void over(inout vec3 c, vec4 t){ c = c * (1. - t.a) + t.rgb; }
    void main(){
      float x = v.x * S.x, y = (1. - v.y) * S.y, yf = y + ${R3.UP}.; vec3 mist = vec3(.535, .525, .53), warm = vec3(.68, .58, .46);
      float d = 1., u; for (int i = 0; i < 6; i++) { u = x + X0 + S.z * mix(${R3.SKY}, ${R3.NEAR}, d); d = mix(d, texture2D(map, vec2(u / 1480., yf / 589.)).r, .8); }
      u = x + X0 + S.z * mix(${R3.SKY}, ${R3.NEAR}, d); vec2 q = vec2(u, yf); vec3 m = texture2D(map, q / vec2(1480., 589.)).rgb, c = F(q);
      if (m.b > .01) c = mix(c, flow(q, vec2(-26., 1.5), 34., 0.), m.b);
      if (m.g > .01) { vec2 w = vec2(n(q * .0042 + T * .004), n(q * .0042 + .5 - T * .003)) - .5; c = mix(c, flow(q + w * 7., vec2(-7., -24.), 11., n(q * .002) * .35), m.g); }      // the ash, rolling up and away
      float gl = exp(-dot((q - vec2(758., 160.)) / vec2(74., 26.), (q - vec2(758., 160.)) / vec2(74., 26.))) * m.g; c += vec3(.25, .115, .02) * gl * (.75 + .25 * n(vec2(T * .021, .3)));      // the crater's own dull fire, low on the ash
      float L = length((q - vec2(1128., 232.)) * vec2(1., 1.1)); c += vec3(1., .86, .60) * (.42 * exp(-L * L / 20.) + .20 * exp(-L / 14.) + .12 * exp(-L / 85.)) * (1. - smoothstep(.05, .25, m.r));      // the far light, past the mountain's right shoulder
      float P = length(q - vec2(905., 318.)); c += vec3(1., .74, .38) * (.8 * exp(-P * P / 1.6) + .12 * exp(-P * P / 30.));      // the shelter's one light on the mountain's flank
      float lit = smoothstep(420., 1400., q.x), f; vec3 M = mix(mist, warm, lit * .55);
      f = fog(vec2(u * .0011 - T * .0016, yf * .0045)); c = mix(c, M, smoothstep(mix(300., 418., smoothstep(.2, .5, d)), mix(420., 490., smoothstep(.2, .5, d)), yf) * (.22 + .78 * smoothstep(.36, .66, f)) * .86 * (1. - smoothstep(.72, .98, d)));      // mist in the valleys, behind the nearest ridge
      f = fog(vec2(u * .0016 - T * .0026 + .4, yf * .006 + .2)); c = mix(c, M * .97, smoothstep(470., 530., yf) * (.10 + .85 * smoothstep(.36, .64, f)));
      float a = x + S.z * ${R3.HILL[0]} - ${R3.HILL[2]}., wy = y - ${R3.HILL[1]}.; if (a > 0. && a < 953. && wy > 0. && wy < 181.) over(c, texture2D(hill, vec2(a / 953., wy / 181.)) * (1. - smoothstep(860., 950., a)));
      f = fog(vec2((x + S.z * .14) * .0013 - T * .0045 + .2, y * .0055 + .1)); c = mix(c, M * .9, smoothstep(345., 410., y) * (.22 + .78 * smoothstep(.34, .64, f)) * .9);
      gl_FragColor = vec4(c + (n(gl_FragCoord.xy / 128.) - .5) * .012, 1.); }`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { R3.bad = true; return; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = (n, i, im, wrap, pre) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(gl.getUniformLocation(pr, n), i); };
  const h = r3Cut('hill'), E = gl.CLAMP_TO_EDGE; tex('far', 0, R3.far, E); tex('map', 1, R3.map, E); tex('hill', 2, h, E, 1); h.width = 0;
  const N = 256, z = document.createElement('canvas'); z.width = z.height = N; const q = z.getContext('2d'), I = q.createImageData(N, N), V = new Float32Array(N * N), r = rng(77); let A = 1, tot = 0;      // soft noise that repeats, for the mist
  for (const g of [4, 8, 16, 32, 64]) { const G = Array.from({ length: g * g }, r); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const fx = x / N * g, fy = y / N * g, X = fx | 0, Y = fy | 0, s = t => t * t * (3 - 2 * t), a = s(fx - X), b = s(fy - Y), k = (i, j) => G[(j % g) * g + i % g]; V[y * N + x] += A * ((k(X, Y) * (1 - a) + k(X + 1, Y) * a) * (1 - b) + (k(X, Y + 1) * (1 - a) + k(X + 1, Y + 1) * a) * b); } tot += A; A *= .5; }
  for (let i = 0; i < N * N; i++) { I.data[i * 4] = I.data[i * 4 + 1] = I.data[i * 4 + 2] = V[i] / tot * 255; I.data[i * 4 + 3] = 255; } q.putImageData(I, 0, 0); tex('nz', 3, z, gl.REPEAT);
  cv.addEventListener('webglcontextlost', () => { if (R3.cv === cv) r3Free(); }); Object.assign(R3, { gl, cv, S: gl.getUniformLocation(pr, 'S'), X0: gl.getUniformLocation(pr, 'X0'), T: gl.getUniformLocation(pr, 'T') }); }
// all that stands beyond the wood's edge. W, H the frame in units; cam; t in ticks; k pixels to a unit
function r3Back(c, W, H, cam, t, k) {
  const X0 = 330 - Math.max(0, W - 960) * .5, h = 440; if (R3.gl) { const gl = R3.gl, q = Math.min(k, 2), w = Math.ceil(W * q), hh = Math.ceil(h * q); if (R3.cv.width !== w || R3.cv.height !== hh) { R3.cv.width = w; R3.cv.height = hh; }
    gl.viewport(0, 0, w, hh); gl.uniform4f(R3.S, W, h, cam, 0); gl.uniform1f(R3.X0, X0); gl.uniform1f(R3.T, t / 60 % 86400); gl.drawArrays(gl.TRIANGLES, 0, 3); c.drawImage(R3.cv, 0, 0, W, h); return; }
  const u = X0 + cam * .035; c.drawImage(R3.far, u * 2, R3.UP * 2, W * 2, h * 2, 0, 0, W, h); c.drawImage(R3.part.hill, R3.HILL[2] - cam * R3.HILL[0], R3.HILL[1], 953, 181); r3Mist(c, W, .8, 330, 425); }
function r3Strip(c, n, off, y, W, y0 = 0, y1 = 1e9) { const p = R3.part[n], k = n === 'grass' ? 1 : 2, w = p.width / k, h = Math.min(p.height / k, y1), D = R3.k || 1; off = Math.round((((off % w) + w) % w) * D) / D; for (let x = -off; x < W; x += w) c.drawImage(p, 0, y0 * k, p.width, (h - y0) * k, x, y + y0, w + 1 / D, h - y0); }
function r3Mist(c, W, a, y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(124,121,122,0)'); g.addColorStop(1, `rgba(124,121,122,${a})`); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
