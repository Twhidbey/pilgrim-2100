// THE BLAST AS A SCENE OF THE LEVEL (DS; owner, Dec 25 2026: "i like the powerful opening but it feel somewhat disjoint"; "i want that
// stunning scale of old one but with 'game like' look of level"; plan and the liked mock-up: sources/dream/scene/). The dream is no longer
// a film with its own city, water and sky: the sky, the water, the rain and the grain are drawn here in the street's slate, the city is the
// game's own far skyline (assets/ct-far.webp) small on the far shore, he stands small at the left third on the near shore, and only the
// cloud is a clip: REAL, no outline, light on BLACK in the level's pigments (a dirty ember), laid over the scene by adding its light.
// The cloud lights the scene's layers: the skyline goes to a dark shape, its windows out, a streak on the water.
// DS.draw(c, x, y, w, h, t, vt, cloud): t ms of the dream (the scene's own life), vt the film's seconds (0 in the calm; the flash at DS.FL).
const DS = (() => {
  const mk = (w, h) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; }, cl = v => Math.max(0, Math.min(1, v)), ease = u => u * u * (3 - 2 * u);
  const rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const FL = 1.08, HZ = .787, CXF = .615, K = 2.5, CITY_W = .40, FOOT = [320, 610], V = 1, WV0 = 2.3, WVD = 3.6;      // the flash (film s); the horizon (of the height); the fire's place (of the width); the cloud's size (film px to a 1080 picture); the city's width (of the picture's); the foot in the cloud's cut
  const S = { city: null, citySil: null, him: null, bands: null, grain: null, rip: null, rf: mk(320, 96), up: mk(480, 216), wv: mk(240, 40) };
  const img = src => { const i = new Image(); i.src = src; return i; };
  let asked = false;
  function load() { if (asked) return; asked = true; S.cityI = img('assets/ct-far.webp?v=' + V); S.himI = img('assets/dream-him.webp?v=' + V); bake(); }
  function bake() {
    const R = rng(7);
    // the sky's long soft washes of cloud, the street's slate
    { const b = S.bands = mk(960, 270), g = b.getContext('2d'); for (let i = 0; i < 46; i++) { const x = R() * 1100 - 70, y = 30 + R() * 190, w = 120 + R() * 260, h = 7 + R() * 16, a = .05 + R() * .07, gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
        gr.addColorStop(0, `rgba(118,130,150,${a})`); gr.addColorStop(1, 'rgba(118,130,150,0)'); g.save(); g.translate(x, y); g.scale(w, h); g.fillStyle = gr; g.fillRect(-1, -1, 2, 2); g.restore(); } }
    // the water's broken streaks: darks that cut the reflection into flat strokes
    { const r = S.rip = mk(640, 160), g = r.getContext('2d'); for (let i = 0; i < 520; i++) { const y = Math.pow(R(), .8) * 160, f = y / 160, w = (10 + R() * 46) * (.35 + f * 1.3), h = .8 + f * 2.6; g.fillStyle = `rgba(17,21,30,${.25 + R() * .5})`; g.fillRect(R() * 660 - 20, y, w, h); } }
    // paper grain, as on the street
    { const n = S.grain = mk(256, 256), g = n.getContext('2d'), id = g.createImageData(256, 256), d = id.data; for (let i = 0; i < d.length; i += 4) { const v = 128 + (R() + R() + R() - 1.5) * 90; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } g.putImageData(id, 0, 0); }
  }
  function cityBake() {      // the far skyline twice: as it stands behind the street, and a dark shape against the fire with its windows out
    const i = S.cityI; if (!i.complete || !i.naturalWidth) return false; const w = 960, h = Math.round(i.naturalHeight * w / i.naturalWidth);
    const a = S.city = mk(w, h), g = a.getContext('2d'); g.drawImage(i, 0, 0, w, h); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(30,36,50,.42)'; g.fillRect(0, 0, w, h);
    const b = S.citySil = mk(w, h), q = b.getContext('2d'); q.drawImage(i, 0, 0, w, h); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(13,15,21,.9)'; q.fillRect(0, 0, w, h);
    for (const k of [a, b]) { const x = k.getContext('2d'); x.globalCompositeOperation = 'destination-in'; const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#000'); gr.addColorStop(.9, '#000'); gr.addColorStop(.975, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }      // its misty foot cut level at the shore
    return true;
  }
  // the light the cloud throws (film seconds): the silent white flash, then the ember
  const flash = vt => vt < FL ? 0 : vt < FL + .1 ? (vt - FL) / .1 : vt < 1.9 ? 1 : 1 - ease(cl((vt - 1.9) / 1.5)), ember = vt => ease(cl((vt - 1.7) / 2.2));
  // the sky with the cloud in it, in a box w x h whose bottom is the horizon; fx the fire's x; used for the picture and, turned over, for the water
  function above(g, w, h, fx, sc, t, vt, cloud, soft) {
    const F = flash(vt), E = ember(vt), gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgb(22,27,38)'); gr.addColorStop(.55, 'rgb(38,46,60)'); gr.addColorStop(1, 'rgb(60,70,86)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (S.bands) { const bw = h * 960 / 270 * 1.15, dx = -((t * .004 * sc) % bw); g.globalAlpha = 1 - .5 * E; for (let x = dx; x < w; x += bw) g.drawImage(S.bands, x, 0, bw, h); g.globalAlpha = 1; }
    g.globalCompositeOperation = 'lighter';
    if (F > 0) { g.fillStyle = `rgba(96,116,150,${F * .8})`; g.fillRect(0, 0, w, h); const r = h * (.5 + .5 * F), q = g.createRadialGradient(fx, h, 0, fx, h, r); q.addColorStop(0, `rgba(255,250,238,${F})`); q.addColorStop(.3, `rgba(190,205,225,${F * .6})`); q.addColorStop(1, 'rgba(120,140,170,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    if (E > 0) { const cy = h * .52, r = h * 1.25, q = g.createRadialGradient(fx, cy, h * .1, fx, cy, r); q.addColorStop(0, `rgba(150,92,54,${E * .5})`); q.addColorStop(.4, `rgba(112,66,44,${E * .3})`); q.addColorStop(1, 'rgba(60,40,40,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
    if (cloud && vt > FL - .05) { const cw = cloud.videoWidth || cloud.width, ch = cloud.videoHeight || cloud.height; if (cw) { const f = ch / 640, k = K * sc / f;      /* a clip of any size: its height is the cut's 640 units, the foot at the middle of its width and 610 units down */ g.globalCompositeOperation = 'screen'; g.globalAlpha = soft ? .8 : .92; g.drawImage(cloud, fx - cw / 2 * k, h - FOOT[1] * f * k + 6 * sc, cw * k, ch * k); g.globalAlpha = 1; } }
    g.globalCompositeOperation = 'source-over';
  }
  function draw(c, X0, Y0, BW, BH, t, vt, cloud) {
    load(); if (!S.city && !cityBake()) { c.fillStyle = '#000'; c.fillRect(X0, Y0, BW, BH); return { x: X0 + BW * CXF, y: Y0 + BH * .4, ok: false }; }
    const sc = BH / 1080, F = flash(vt), E = ember(vt), lit = Math.max(F, E), tilt = BH * .05 * ease(cl((vt - 1.6) / 3.2)), hz = Math.round(BH * HZ + tilt), fx = BW * CXF;      // the camera eases up after the cloud
    c.save(); c.translate(X0, Y0); c.imageSmoothingEnabled = true;
    above(c, BW, hz, fx, sc, t, vt, cloud, false);
    // the water: the street's dark slate, the sky and the fire lying in it, broken into flat strokes
    { const wh = BH - hz + 2, u = S.up.getContext('2d'), uw = S.up.width, uh = S.up.height, us = uh / hz; u.setTransform(1, 0, 0, 1, 0, 0); u.globalCompositeOperation = 'source-over'; u.globalAlpha = 1; u.save(); u.scale(uw / BW, us); above(u, BW, hz, fx, sc, t, vt, cloud, true); u.restore();
      const r = S.rf.getContext('2d'), rw = S.rf.width, rh = S.rf.height; r.setTransform(1, 0, 0, 1, 0, 0); r.globalCompositeOperation = 'source-over'; r.fillStyle = 'rgb(17,21,30)'; r.fillRect(0, 0, rw, rh);
      r.globalAlpha = .34 + .3 * lit; r.save(); r.translate(0, rh); r.scale(1, -1); const part = Math.min(1, wh * 2.6 / hz); r.drawImage(S.up, 0, uh * (1 - part), uw, uh * part, 0, 0, rw, rh); r.restore(); r.globalAlpha = 1;
      const g2 = r.createLinearGradient(0, 0, 0, rh); g2.addColorStop(0, 'rgba(17,21,30,0)'); g2.addColorStop(1, 'rgba(12,15,22,.72)'); r.fillStyle = g2; r.fillRect(0, 0, rw, rh);
      c.drawImage(S.rf, 0, hz, BW, wh);
      const pw = wh * 4 * 1.6, dx = -((t * .006 * sc) % pw); c.globalAlpha = .8 * (1 - .65 * F); for (let x = dx; x < BW; x += pw) c.drawImage(S.rip, x, hz, pw, wh); c.globalAlpha = 1;
      const m = c.createLinearGradient(0, hz - 14 * sc, 0, hz + 30 * sc); m.addColorStop(0, 'rgba(70,80,96,0)'); m.addColorStop(.35, `rgba(70,80,96,${.34 * (1 - lit)})`); m.addColorStop(1, 'rgba(70,80,96,0)'); c.fillStyle = m; c.fillRect(0, hz - 14 * sc, BW, 44 * sc); }      // the far water's mist in the calm
    // the wave on the water (owner, Dec 25 2026: "it need waves like in my current video", "blast wave and wave in ocean"): a ring that runs out from the far shore toward him, flat on the water: a dark trough, a lit crest behind it, the water inside it roughened and paler
    { const p = cl((vt - WV0) / WVD); if (p > 0 && p < 1) { const wh = BH - hz, q = S.wv, qw = q.width, qh = q.height, g = q.getContext('2d'), kx = qw / BW, ky = qh / wh, d = p * p * (wh * 1.3), rx = d * 5.2 + BW * .1, a = Math.min(1, p * 5) * (1 - cl((p - .8) / .2)), th = (3 + 34 * p * p) * sc;
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, qw, qh); g.setTransform(kx, 0, 0, ky, 0, 0);      // drawn small and stretched up, so it is soft: spray and swell, never a line
        const gr = g.createRadialGradient(fx, 0, 0, fx, 0, 1); gr.addColorStop(0, `rgba(150,130,116,${.26 * a})`); gr.addColorStop(.85, `rgba(150,130,116,${.16 * a})`); gr.addColorStop(1, 'rgba(150,130,116,0)'); g.save(); g.translate(fx, 0); g.scale(rx, d); g.translate(-fx, 0); g.fillStyle = gr; g.fillRect(fx - 1, 0, 2, 1); g.restore();
        for (const [dy, col, lw] of [[th * 1.1, `rgba(8,10,15,${.6 * a})`, th * 1.2], [0, `rgba(214,184,150,${.5 * a})`, th], [-th * .9, `rgba(170,146,128,${.3 * a})`, th * 1.4]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.ellipse(fx, 0, rx, Math.max(1, d + dy), 0, 0, Math.PI); g.stroke(); }
        c.drawImage(q, 0, hz + 1, BW, wh); } }
    // the far shore and the level's own skyline, small on it
    { const w = BW * CITY_W, h = w * S.city.height / S.city.width, x = fx - w * .47, y = hz - h * .955; c.fillStyle = `rgba(${Math.round(34 - 22 * lit)},${Math.round(40 - 26 * lit)},${Math.round(52 - 34 * lit)},1)`; c.fillRect(0, hz - 2.5 * sc, BW, 4.5 * sc);
      if (lit < 1) { c.globalAlpha = 1 - lit; c.drawImage(S.city, x, y, w, h); } if (lit > 0) { c.globalAlpha = lit; c.drawImage(S.citySil, x, y, w, h); } c.globalAlpha = 1;
 }
    // the near shore at the left, him small on it; the camera's rise takes it down a little
    { const by = BH + tilt * .6, e = x => by - (70 + 74 * Math.exp(-Math.pow((x / BW - .15) / .2, 2)) - 30 * cl((x / BW - .45) / .35)) * sc; c.fillStyle = 'rgb(9,11,16)'; c.beginPath(); c.moveTo(0, BH + 2); for (let x = 0; x <= BW + 8; x += 8) c.lineTo(x, e(x)); c.lineTo(BW, BH + 2); c.closePath(); c.fill();
      const hi = S.himI; if (hi.complete && hi.naturalWidth) { const hh = 70 * sc, hw = hh * hi.naturalWidth / hi.naturalHeight, hx = BW * .235; c.drawImage(hi, hx - hw / 2, e(hx) - hh * .95, hw, hh); } }
    // rain, as on the street: thin pale slanted strokes; the fire warms them
    { const R = rng(31), n = Math.round(46 * BW / (1920 * sc)); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const sp = .9 + R() * .7, ph = (R() + t * .0011 * sp) % 1, x = R() * (BW + 200 * sc) - ph * 150 * sc, y = ph * (BH + 160 * sc) - 80 * sc, l = (38 + R() * 60) * sc, a = (.10 + R() * .16) * (1 - .4 * F);
        c.strokeStyle = `rgba(${Math.round(196 + 30 * E)},${Math.round(206 - 14 * E)},${Math.round(220 - 60 * E)},${a})`; c.lineWidth = Math.max(1, (1 + R()) * sc); c.beginPath(); c.moveTo(x, y); c.lineTo(x - l * .22, y + l); c.stroke(); } }
    { c.globalCompositeOperation = 'overlay'; c.globalAlpha = .16; const gs = 256 * Math.max(1, Math.round(sc * 2)) / 2; for (let y = 0; y < BH; y += gs) for (let x = 0; x < BW; x += gs) c.drawImage(S.grain, x, y, gs, gs); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    c.restore();
    return { x: X0 + fx, y: Y0 + hz - BH * .36, ok: true };      // the fireball's heart, where the white-out blooms from
  }
  // build 1003 (owner, Dec 28 2026: the bomb is now FIRE FROM HEAVEN, a dreamlike night, the city glowing where the fireballs land; "The clip you had before is better"):
  // the test link plays one film whole (assets/dream-glow.*), covering the picture; the white-out blooms from the middle of the city.
  // build 1070: the film is now made in code (sources/dream/scene/glow/one/make-many.py, 12.4 s): Level 1's skyline as a 3D city of solid towers, thirteen fireballs, fires among the towers, two towers falling, low clouds lit from below
  function film(c, X0, Y0, BW, BH, v) {
    const vw = v.videoWidth || 1280, vh = v.videoHeight || 720, sc = Math.max(BW / vw, BH / vh), x = X0 + (BW - vw * sc) / 2, y = Y0 + (BH - vh * sc) / 2;
    c.drawImage(v, x, y, vw * sc, vh * sc);
    return { x: x + 690 * sc * vw / 1280, y: y + 440 * sc * vh / 720, ok: true };
  }
  return { draw, film, load, FL, flash, ember };
})();
