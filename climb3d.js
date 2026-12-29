/* THE WALL IN DEPTH (W3): the painting laid over a carved relief (depth.png: how far each spot stands out from the plane he climbs on), drawn live with WebGL2 through one eye DIST metres in front of the middle of the picture. What lies in
   the plane (the open rock, his holds) falls exactly where the flat picture has it; overhangs come toward us and show their dark undersides from below, chimneys go in. No WebGL2: W3.on stays false and the flat wall is drawn */
const W3 = (() => {
  const o = { on: false, use: true, DIST: 7.5 }, cv = document.getElementById('w'); let gl, pr, n = 0, U = {}, w = 0, h = 0;
  const VS = `#version 300 es
  in vec3 p; uniform vec4 box; uniform vec4 cam; uniform float dist; out vec2 uv;
  void main() { float k = dist / (dist - p.z); vec2 q = (p.xy - cam.xy) * cam.zw; gl_Position = vec4(q, -p.z * .2 * (dist - p.z) / dist, (dist - p.z) / dist); uv = vec2((p.x - box.x) / box.z, (box.y - p.y) / box.w); }`;
  const FS = `#version 300 es
  precision highp float; in vec2 uv; uniform sampler2D t; out vec4 c; void main() { c = vec4(texture(t, uv).rgb, 1.); }`;          /* the light is in the paint */
  o.make = (pics, depth, box) => {
    try {
      gl = cv.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' }); if (!gl) return;
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(x); return x };
      pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr); for (const k of ['box', 'cam', 'dist']) U[k] = gl.getUniformLocation(pr, k);
      const dw = depth.naturalWidth, dh = depth.naturalHeight, c = document.createElement('canvas'); c.width = dw; c.height = dh; const q = c.getContext('2d'); q.drawImage(depth, 0, 0); const d = q.getImageData(0, 0, dw, dh).data, v = new Float32Array(dw * dh * 3), ix = new Uint32Array((dw - 1) * (dh - 1) * 6);
      for (let j = 0, k = 0; j < dh; j++) for (let i = 0; i < dw; i++) { v[k++] = box[0] + box[2] * i / (dw - 1); v[k++] = box[1] - box[3] * j / (dh - 1); v[k++] = Math.abs(d[(j * dw + i) * 4] - 99.2) < 1.3 ? 0 : d[(j * dw + i) * 4] / 255 * 3.6 - 1.4 }
      for (let j = 0, k = 0; j < dh - 1; j++) for (let i = 0; i < dw - 1; i++) { const a = j * dw + i, b = a + 1, e = a + dw, f = e + 1; if (i + j & 1) { ix[k++] = a; ix[k++] = e; ix[k++] = b; ix[k++] = b; ix[k++] = e; ix[k++] = f } else { ix[k++] = a; ix[k++] = e; ix[k++] = f; ix[k++] = a; ix[k++] = f; ix[k++] = b } } n = ix.length;
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); const p = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 3, gl.FLOAT, false, 0, 0);
      const tw = pics[0].width, th = pics.reduce((s, i) => s + i.height, 0), mx = gl.getParameter(gl.MAX_TEXTURE_SIZE); if (mx < th) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log2(Math.max(tw, th))), gl.RGBA8, tw, th);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      { let y = 0; for (const i of pics) { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, i.width, i.height, gl.RGBA, gl.UNSIGNED_BYTE, i); y += i.height } gl.generateMipmap(gl.TEXTURE_2D) } const af = gl.getExtension('EXT_texture_filter_anisotropic'); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      gl.enable(gl.DEPTH_TEST); gl.uniform4f(U.box, ...box); cv.addEventListener('webglcontextlost', () => { o.on = false; if (o.lost) o.lost() }); o.on = !gl.getError(); if (/[?&]flat=1\b/.test(location.search)) o.use = false;
    } catch (e) { o.on = false }
  };
  o.draw = (cam, S, W, H, D) => {
    const show = o.on && o.use; cv.style.visibility = show ? 'visible' : 'hidden'; if (!show) return false;
    if (w !== W * D || h !== H * D) { w = W * D; h = H * D; cv.width = w; cv.height = h; gl.viewport(0, 0, cv.width, cv.height) }
    gl.clearColor(.09, .1, .11, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform4f(U.cam, cam.x, cam.y, 2 * S / W, 2 * S / H); gl.uniform1f(U.dist, o.DIST); gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, 0); return true;
  };
  return o;
})();
