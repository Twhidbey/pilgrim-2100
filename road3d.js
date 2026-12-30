// LEVEL 3'S ROAD EAST, IN DEPTH (Dec 29 2026; owner: "a little more atmosphereic - coudl we do in 3d? the painted stuff a little more realistic less drawn... the scene should have depth and power"; then:
// "I like old composition but new colors and texture, can we tint new mountain and put it on old mountain place ... redo intermediate layers like your new look", "Keep foremost layer"; then "match composition beat for beat (with exception foreground)": every far outline lies on the old picture's).
// The old layout in the new paint (sources/level3/road-deep/: bake.py, layers.py, pack.py): assets/l3-road-far.webp holds the storm sky, the broken mountain with its ash, five forested ridges and the burned
// hill, each its own piece, drawn by one WebGL shader at its own distance's pace, with moving mist between every two; the ash rolls up out of the crater and the clouds drift. Before it, as plain strips from
// assets/l3-road.webp: the wood's edge, the road, the grass at our feet. With no WebGL the same pictures lie still. Units: the game's; 2 px a unit.
const R3 = { far: null, sheet: null, gl: null, cv: null, bad: false, part: null, FW: 2726, FH: 2490,
  A: { trees: [0, 0, 2620, 273], ground: [0, 279, 3586, 352], grass: [0, 637, 1556, 178] },
  // each far piece: its place in the sheet (px), where it stands at the start (units), its pace, and the haze over it (r, g, b, how much, how much more at its foot)
  L: { sky: [0, 0, 2600, 640, -305, -78, .006, 0, 0, 0, 0, 0], mtn: [0, 646, 1740, 560, 190, 0, .014, .70, .65, .59, .30, .25], r1: [0, 2104, 1400, 380, 330, 120, .021, .58, .56, .565, .44, .2],
    r5: [1406, 2104, 1160, 300, 560, 190, .027, .51, .51, .53, .32, 0], r3: [0, 1598, 1520, 500, -40, 110, .031, .49, .495, .525, .34, 0], r4: [1526, 1598, 1200, 460, 290, 150, .037, .44, .455, .49, .25, 0],
    r2: [1746, 646, 980, 520, -60, 110, .043, .46, .475, .51, .19, 0], hill: [0, 1212, 2300, 380, 330, 220, .1, 0, 0, 0, 0, 0] },
  TREES: [.3, 249], GROUND: 362, GRASS: [1.25, 470] };
function r3Load() { if (R3.far) return; const im = s => { const i = new Image(); i.decoding = 'async'; i.src = 'assets/' + s + '.webp?v=' + PACK_V; return i; }; R3.far = im('l3-road-far'); R3.sheet = im('l3-road'); }
function r3Ready() { if (R3.part) return true; r3Load(); if (![R3.far, R3.sheet].every(i => i.complete && i.naturalWidth)) return false;
  R3.part = {}; for (const n in R3.A) R3.part[n] = r3Cut(n); r3Init(); R3.sheet.src = ''; R3.sheet = { gone: true }; if (R3.gl) { R3.far.src = ''; R3.far = { gone: true }; } return true; }
function r3Cut(n) { const a = R3.A[n], o = document.createElement('canvas'); o.width = a[2]; o.height = a[3]; o.getContext('2d').drawImage(R3.sheet, a[0], a[1], a[2], a[3], 0, 0, a[2], a[3]); return o; }
function r3Free() { const g = R3.gl, x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); if (R3.part) for (const k in R3.part) R3.part[k].width = 0; Object.assign(R3, { gl: null, cv: null, part: null, far: null, sheet: null }); }
function r3Init() {
  if (R3.bad) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: false, antialias: false }); if (!gl) { R3.bad = true; return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }'));
  const f1 = v => { const t = String(+v); return /[.e]/.test(t) ? t : t + '.'; }, at = (n, flow) => { const q = R3.L[n]; return `p = vec2(x + S.z * ${f1(q[6])} - ${f1(q[4])}, y - ${f1(q[5])}); if (p.x > .5 && p.y > .5 && p.x < ${f1(q[2] / 2 - .5)} && p.y < ${f1(q[3] / 2 - .5)}) { o = vec2(${f1(q[0] / 2)}, ${f1(q[1] / 2)}); t = P(p + o); ${flow || ''}
        h = ${f1(q[10])} + ${f1(q[11])} * smoothstep(0., 1., p.y / ${f1(q[3] / 2)}); t.rgb = mix(t.rgb, vec3(${f1(q[7])}, ${f1(q[8])}, ${f1(q[9])}) * t.a, h); c = c * (1. - t.a) + t.rgb; }`; };
  const mist = (y0, y1, a, pace, sp, k) => `f = fog(vec2((x + S.z * ${f1(pace)}) * .0013 - T * ${f1(sp)} + ${f1(k)}, y * .0055 + ${f1(k * .7)})); c = mix(c, mix(vec3(.585, .57, .56), vec3(.70, .60, .48), lit * ${pace < .04 ? '.75' : '.35'}), smoothstep(${f1(y0)}, ${f1(y1)}, y) * (.3 + .7 * smoothstep(.34, .66, f)) * ${f1(a)});`;
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float; varying vec2 v; uniform sampler2D far, nz; uniform vec4 S; uniform float T;      // S: width, height, camera, -
    float n(vec2 p){ return texture2D(nz, p).r; }
    float fog(vec2 p){ return n(p) * .6 + n(p * 2.3 + .37) * .4; }
    vec4 P(vec2 q){ return texture2D(far, q / vec2(${f1(R3.FW / 2)}, ${f1(R3.FH / 2)})); }
    vec4 flow(vec2 q, vec2 mv, float sec, float o){ float a = fract(T / sec + o), b = fract(a + .5), k = abs(1. - 2. * a); return mix(P(q - mv * (a - .5)), P(q - mv * (b - .5)), k); }      // the picture carried along, one copy fading as the other comes
    void main(){
      float x = v.x * S.x, y = (1. - v.y) * S.y, lit = smoothstep(250., 1000., x), h, f; vec3 c = mix(vec3(.50, .49, .49), vec3(.66, .56, .45), lit); vec4 t; vec2 p, o;
      ${at('sky', 't = mix(t, flow(p + o, vec2(-22., 1.), 36., 0.), smoothstep(26., 60., p.x) * smoothstep(1274., 1240., p.x) * smoothstep(8., 30., p.y) * smoothstep(255., 200., p.y)); t *= smoothstep(316., 262., p.y);')}
      float L = length((p - vec2(1110., 146.)) * vec2(1., 1.1)); c += vec3(1., .86, .60) * (.34 * exp(-L * L / 60.) + .24 * exp(-L / 18.) + .16 * exp(-L / 80.));      // the far light, past the mountain's right shoulder
      ${at('mtn', 'float up = smoothstep(66., 48., p.y) * smoothstep(300., 350., p.x) * smoothstep(590., 540., p.x); if (up > .01) { vec2 w = vec2(n(p * .007 + T * .004), n(p * .007 + .5 - T * .003)) - .5; t = mix(t, flow(p + o + w * 5., vec2(-4., -13.), 11., n(p * .0035) * .35), up); vec2 g = (p - vec2(452., 66.)) / vec2(36., 13.); t.rgb += vec3(.25, .115, .02) * exp(-dot(g, g)) * up * t.a * (.75 + .25 * n(vec2(T * .021, .3))); }')}
      L = length(p - vec2(581., 162.)); c += vec3(1., .74, .38) * (.85 * exp(-L * L / 1.5) + .12 * exp(-L * L / 26.));      // the shelter's one light on the mountain's flank
      ${mist(155, 225, .35, .02, .0016, .1)}
      ${at('r1')} ${mist(205, 255, .5, .025, .0022, .4)}
      ${at('r5')} ${mist(238, 282, .42, .03, .0025, .7)}
      ${at('r3')} ${mist(228, 285, .46, .034, .0028, .25)}
      ${at('r4')} ${mist(258, 312, .56, .04, .0032, .5)}
      ${at('r2')} ${mist(270, 335, .78, .06, .0036, .6)}
      ${at('hill')} ${mist(358, 408, .5, .14, .0045, .85)}
      gl_FragColor = vec4(c + (n(gl_FragCoord.xy / 128.) - .5) * .012, 1.); }`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { R3.bad = true; return; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = (n, i, im, wrap, pre) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(gl.getUniformLocation(pr, n), i); };
  tex('far', 0, R3.far, gl.CLAMP_TO_EDGE, 1);
  const N = 256, z = document.createElement('canvas'); z.width = z.height = N; const q = z.getContext('2d'), I = q.createImageData(N, N), V = new Float32Array(N * N), r = rng(77); let A = 1, tot = 0;      // soft noise that repeats, for the mist
  for (const g of [4, 8, 16, 32, 64]) { const G = Array.from({ length: g * g }, r); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const fx = x / N * g, fy = y / N * g, X = fx | 0, Y = fy | 0, s = t => t * t * (3 - 2 * t), a = s(fx - X), b = s(fy - Y), k = (i, j) => G[(j % g) * g + i % g]; V[y * N + x] += A * ((k(X, Y) * (1 - a) + k(X + 1, Y) * a) * (1 - b) + (k(X, Y + 1) * (1 - a) + k(X + 1, Y + 1) * a) * b); } tot += A; A *= .5; }
  for (let i = 0; i < N * N; i++) { I.data[i * 4] = I.data[i * 4 + 1] = I.data[i * 4 + 2] = V[i] / tot * 255; I.data[i * 4 + 3] = 255; } q.putImageData(I, 0, 0); tex('nz', 1, z, gl.REPEAT);
  cv.addEventListener('webglcontextlost', () => { if (R3.cv === cv) r3Free(); }); Object.assign(R3, { gl, cv, S: gl.getUniformLocation(pr, 'S'), T: gl.getUniformLocation(pr, 'T') }); }
// all that stands beyond the wood's edge. W, H the frame in units; cam; t in ticks; k pixels to a unit
function r3Back(c, W, H, cam, t, k) {
  const h = 440; if (R3.gl) { const gl = R3.gl, q = Math.min(k, 2), w = Math.ceil(W * q), hh = Math.ceil(h * q); if (R3.cv.width !== w || R3.cv.height !== hh) { R3.cv.width = w; R3.cv.height = hh; }
    gl.viewport(0, 0, w, hh); gl.uniform4f(R3.S, W, h, cam, 0); gl.uniform1f(R3.T, t / 60 % 86400); gl.drawArrays(gl.TRIANGLES, 0, 3); c.drawImage(R3.cv, 0, 0, W, h); return; }
  for (const n of ['sky', 'mtn', 'r1', 'r5', 'r3', 'r4', 'r2', 'hill']) { const q = R3.L[n]; c.drawImage(R3.far, q[0], q[1], q[2], q[3], q[4] - cam * q[6], q[5], q[2] / 2, q[3] / 2); if (n !== 'sky') r3Mist(c, W, .45, q[5] + q[3] * .25, q[5] + q[3] * .5); } }
function r3Strip(c, n, off, y, W, y0 = 0, y1 = 1e9) { const p = R3.part[n], k = n === 'grass' ? 1 : 2, w = p.width / k, h = Math.min(p.height / k, y1), D = R3.k || 1; off = Math.round((((off % w) + w) % w) * D) / D; for (let x = -off; x < W; x += w) c.drawImage(p, 0, y0 * k, p.width, (h - y0) * k, x, y + y0, w + 1 / D, h - y0); }
function r3Mist(c, W, a, y0, y1) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(124,121,122,0)'); g.addColorStop(1, `rgba(124,121,122,${a})`); c.fillStyle = g; c.fillRect(0, y0, W, y1 - y0); }
