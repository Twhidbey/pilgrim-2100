/* THE CHRISTMAS BONUS LEVEL (Dec 26 2026), reached only by the hidden link ?lay=xmas: the shepherds on the hill, the walk down, the lane of Bethlehem, the stable.
   Its pictures are baked from the three approved mockup pages by sources/bonus-christmas/bake/bake-xmas.js into atlas pages (assets/xmas-<scene>-<state>-N.webp)
   and one map (assets/xmas-map.json; a second atlas, assets/xmas-extra.webp, by bake/bake-extra.py: the walk down's repeating ground, the plants, the lit room's things): every piece is a face square on to us (it slides at its pace), a face lying flat (it shears about the horizon) or a face
   running back (it is drawn out about the vanishing point), so each is redrawn from any camera with one drawImage and the side walls turn as he walks.
   The child steers THE BOY. The narrator reads Luke 2:8-20 (King James) between the people's lines; his recordings are in assets/voice under the usual names.
   The owner's own song (never in the game's files): ?lay=xmas&song=1 shows a small control to choose a file, kept in this browser only (IndexedDB);
   &from=..&to=.. its first part (the walk down; 0 to 58 s when not given), &from2=..&to2=.. its second (the stable; 90 to 150), &kneel=.. the song's second at
   which they kneel at the manger (120); &song=0 forgets the song and the numbers. */
const XM_N = 'Narrator', XM_O = 'Old shepherd', XM_Y = 'Shepherd', XM_B = 'Boy', XM_W = 'Woman', XM_J = 'Joseph', XM_M = 'Mary';
const XMAS_WORDS = {
  n01: [XM_N, 'And there were in the same country shepherds abiding in the field, keeping watch over their flock by night.'],
  n02: [XM_N, 'And, lo, the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid.'],
  n03: [XM_N, 'And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.'],
  n04: [XM_N, 'For unto you is born this day in the city of David a Saviour, which is Christ the Lord.'],
  n05: [XM_N, 'And this shall be a sign unto you; Ye shall find the babe wrapped in swaddling clothes, lying in a manger.'],
  n06: [XM_N, 'And suddenly there was with the angel a multitude of the heavenly host praising God, and saying, Glory to God in the highest, and on earth peace, good will toward men.'],
  n07: [XM_N, 'And it came to pass, as the angels were gone away from them into heaven, the shepherds said one to another, Let us now go even unto Bethlehem, and see this thing which is come to pass, which the Lord hath made known unto us.'],
  n08: [XM_N, 'And they came with haste, and found Mary, and Joseph, and the babe lying in a manger.'],
  n09: [XM_N, 'But Mary kept all these things, and pondered them in her heart.'],
  n10: [XM_N, 'And when they had seen it, they made known abroad the saying which was told them concerning this child. And all they that heard it wondered at those things which were told them by the shepherds.'],
  n11: [XM_N, 'And the shepherds returned, glorifying and praising God for all the things that they had heard and seen, as it was told unto them.'],
  old01: [XM_O, 'All there?'], boy01: [XM_B, 'All there.'], boy02: [XM_B, "It's cold."], old02: [XM_O, 'It is always cold before morning. Sit.'],
  yng01: [XM_Y, "Get down! Don't look at it!"],
  boy03: [XM_B, 'Did you hear it too?'], old03: [XM_O, 'Every word.'], old04: [XM_O, 'Come. We are going down to Bethlehem.'],
  boy04: [XM_B, 'A Saviour. In a manger?'], yng02: [XM_Y, 'That is what it said.'], old05: [XM_O, 'Then we look where the animals are kept.'],
  wom01: [XM_W, 'At this hour?'], boy05: [XM_B, 'Is there a baby here? Born tonight?'], wom02: [XM_W, 'Not here. We are full to the roof. There was a couple, from the north. She was near her time.'],
  wom03: [XM_W, 'I sent them round the back. The stable, at the end of the lane.'], boy06: [XM_B, 'Thank you.'],
  yng03: [XM_Y, 'Not here.'], boy07: [XM_B, 'Listen.'],
  mar01: [XM_M, 'Someone is out there.'], jos01: [XM_J, 'Who is there?'], old06: [XM_O, 'Shepherds. From the hills.'],
  old07: [XM_O, 'We were told to come. A light. A voice. It said: a Saviour, born tonight. A baby, lying in a manger.'],
  mar02: [XM_M, 'Come in. Come and see.'], boy08: [XM_B, 'He is so small.'], mar03: [XM_M, 'Yes.'],
  boy09: [XM_B, 'We have to tell them. Everyone.'], old08: [XM_O, 'Then run, boy.'],
};
const XM = (() => {
  const L = { n: 90, key: 'xmas', name: 'Christmas', on: false }, Q = new URLSearchParams(location.search);
  const V = 4, IMG = {}, PK = {}; let MAP = null, st = null, wordsOff = false;
  const META = { boy: { ax: 216, ground: 488, n: 34, px: 300 / 1.4, m: 1.4 }, old: { ax: 215, ground: 489, n: 23, px: 406 / 1.8, m: 1.8 }, young: { ax: 215, ground: 488, n: 37, px: 406 / 1.8, m: 1.8 },
    boyM: { ax: 216, ground: 488, n: 35 }, oldM: { ax: 261, ground: 488, n: 35 }, youngM: { ax: 260, ground: 488, n: 35 } };
  MUS.xmHills = 'xmas-carol-hills'; MUS.xmTown = 'xmas-carol-town'; MUS.xmStable = 'xmas-carol-stable'; MUSV.xmHills = .1; MUSV.xmTown = .1; MUSV.xmStable = .1;
  /* a line: its words by key; one with no recording yet is given time to be read (about 55 ms a character, 1.8 s at least) */
  const ln = (k, fn) => { const w = XMAS_WORDS[k]; return [w[0], w[1], null, fn || null, w[0] === XM_N ? 40 : Math.max(60, Math.round(w[1].length * 2.2))]; };
  const say3 = (keys, then) => talk(keys.map(k => typeof k === 'string' ? ln(k) : k), then);
  // ---------- loading: nothing is shown until a scene's pictures are in ----------
  const pic = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  async function need(scene) {
    const jobs = [];
    if (!MAP) { MAP = await fetch('assets/xmas-map.json?v=' + V).then(r => r.json()); const mb = MAP.hills.n.info.men.find(m => m.k === 'boy'); HP[0] = [mb.x / .9, mb.y - 3, .9]; for (let i = 1; i < 4; i++) HLEN[i] = HLEN[i - 1] + Math.hypot(HP[i][0] * HP[i][2] - HP[i - 1][0] * HP[i - 1][2], HP[i][1] - HP[i - 1][1]); }
    if ((scene === 'descent' || scene === 'lane') && !IMG.extra) jobs.push(pic('assets/xmas-extra.webp?v=' + V).then(im => { IMG.extra = im; }));
    if (scene === 'inside') { if (!IMG.inside) jobs.push(pic('assets/xmas-inside.webp?v=' + V).then(im => { IMG.inside = im; })); }
    else { const sc = scene === 'descent' ? 'hills' : scene; for (const s in MAP[sc]) { const S = MAP[sc][s]; if (scene === 'descent' && s !== 'n') continue; for (let i = 0; i < S.pages; i++) { const k = sc + '-' + s + '-' + i; if (!IMG[k]) jobs.push(pic('assets/xmas-' + k + '.webp?v=' + V).then(im => { IMG[k] = im; })); } } }
    for (const k of ['boy', 'old', 'young']) if (!PK[k]) { PK[k] = []; jobs.push(loadPack('xmas-' + k + '-walk', PK[k]).catch(() => {})); }
    if (scene === 'lane' && !PK.boyM) { PK.boyM = []; jobs.push(loadPack('xmas-boy-move', PK.boyM).catch(() => {})); }
    await Promise.all(jobs);
    if (scene === 'lane' && !MAP.lane.n.sorted) { const sp = MAP.lane.n.sp, rows = /^(near|r2|r3|tier\d+)$/, out = []; let i = 0;      /* a row's fronts go over its houses' side walls */
      while (i < sp.length) { const e = sp[i]; if (!rows.test(e.t)) { out.push(e); i++; continue; } const row = []; while (i < sp.length && sp[i].t === e.t) row.push(sp[i++]); while (i < sp.length && (sp[i].k === 's' || sp[i].k === 'g') && sp[i].t !== 'spill') out.push(sp[i++]); for (const r of row) out.push(r); }
      MAP.lane.n.sp = out; MAP.lane.n.sorted = 1; }
  }
  function free(scene) { for (const k in IMG) if (k.startsWith(scene)) { delete IMG[k]; } if (scene === 'hills') GLO = SHD = MSK = RIM = null; }
  // ---------- the owner's own song: kept in this browser only ----------
  const SONG = { blob: null, el: null, g: null, part: null, primed: false, done: {} };
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open('pp-xmas', 1); r.onupgradeneeded = () => r.result.createObjectStore('song'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const songGet = () => idb().then(db => new Promise(res => { const r = db.transaction('song').objectStore('song').get('file'); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); })).catch(() => null);
  const songPut = f => idb().then(db => new Promise(res => { const t = db.transaction('song', 'readwrite'); if (f) t.objectStore('song').put(f, 'file'); else t.objectStore('song').delete('file'); t.oncomplete = () => res(); t.onerror = () => res(); })).catch(() => {});
  const SK = { from: 'pp-xmas-song-from', to: 'pp-xmas-song-to', from2: 'pp-xmas-song-from2', to2: 'pp-xmas-song-to2', kneel: 'pp-xmas-song-kneel' }, SD = { from: 0, to: 58, from2: 90, to2: 150, kneel: 120 };
  const raw = k => { try { const v = localStorage.getItem(SK[k]); return v === null || v === '' || isNaN(+v) ? null : +v; } catch (e) { return null; } }, num = k => raw(k) == null ? SD[k] : raw(k);
  const part = n => n === 1 ? { from: num('from'), to: num('to') } : { from: num('from2'), to: num('to2') };
  function songSetup() {
    try { for (const k in SK) if (Q.has(k)) localStorage.setItem(SK[k], Q.get(k)); } catch (e) {}
    if (Q.get('song') === '0') { songPut(null); try { for (const k in SK) localStorage.removeItem(SK[k]); } catch (e) {} SONG.blob = null; SONG.el = null; return; }
    songGet().then(b => { SONG.blob = b; if (b) songEl(); });
    if (Q.get('song') === '1' && !document.getElementById('xmsong')) {
      const d = document.createElement('div'); d.id = 'xmsong'; d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:60;font:italic 12px Georgia,serif;color:#b9b3a4;opacity:.75;max-width:92vw';
      const fld = k => '<input type="number" min="0" step="1" data-k="' + k + '" placeholder="' + SD[k] + '" value="' + (raw(k) == null ? '' : raw(k)) + '" style="width:3.6em;background:#111;color:#b9b3a4;border:1px solid #333;font:12px Georgia,serif">';
      d.innerHTML = '<label>Choose your song <input type="file" accept="audio/*" style="font:11px Georgia,serif;color:#b9b3a4;max-width:11em"></label> <span id="xmsongok"></span><br>walk down ' + fld('from') + ' to ' + fld('to') + ' s, stable ' + fld('from2') + ' to ' + fld('to2') + ' s, kneel at ' + fld('kneel') + ' s <button type="button" style="font:11px Georgia,serif;background:#111;color:#b9b3a4;border:1px solid #333">hide</button>';
      document.body.appendChild(d); for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart']) d.addEventListener(ev, e => e.stopPropagation());
      d.querySelector('input[type=file]').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; songPut(f).then(() => { SONG.blob = f; SONG.el = null; songEl(); d.querySelector('#xmsongok').textContent = 'kept on this device'; }); });
      for (const i of d.querySelectorAll('input[type=number]')) i.addEventListener('change', () => { try { if (i.value === '') localStorage.removeItem(SK[i.dataset.k]); else localStorage.setItem(SK[i.dataset.k], i.value); } catch (e) {} });
      d.querySelector('button').addEventListener('click', () => { d.style.display = 'none'; });
      songGet().then(b => { if (b) d.querySelector('#xmsongok').textContent = 'a song is kept on this device'; });
    }
  }
  function songEl() { if (SONG.el || !SONG.blob) return; const a = new Audio(); a.src = URL.createObjectURL(SONG.blob); a.preload = 'auto'; a.loop = false; SONG.el = a; SONG.g = null; SONG.primed = false; }
  function songPrime() { const a = SONG.el; if (!a || SONG.primed) return; SONG.primed = true; try { if (audio() && !SONG.g) { const s = AC.createMediaElementSource(a); SONG.g = AC.createGain(); SONG.g.gain.value = 0; s.connect(SONG.g); SONG.g.connect(OUT); } } catch (e) {} if (!SONG.part) { const p = a.play(); if (p && p.then) p.then(() => { if (!SONG.part) a.pause(); }).catch(() => {}); } }
  const songVol = v => { if (SONG.g) SONG.g.gain.value = v * .8; else if (SONG.el) try { SONG.el.volume = Math.max(0, Math.min(1, v)); } catch (e) {} };
  function songPlay(n) { const p = part(n), a = SONG.el; if (!a || SONG.done[n]) return false; SONG.done[n] = 1; songPrime(); SONG.part = { n, from: p.from, to: p.to, t0: performance.now(), out: null }; try { a.currentTime = p.from; } catch (e) {} songVol(0); const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); return true; }
  function songOut() { if (SONG.part && SONG.part.out == null) SONG.part.out = performance.now(); }
  function songTick() { const P = SONG.part, a = SONG.el; if (!P || !a) return; const now = performance.now(), end = P.to == null || isNaN(P.to) ? (isFinite(a.duration) ? a.duration : 1e9) : P.to;
    if (P.out == null && a.currentTime >= end - 4) P.out = now - Math.max(0, a.currentTime - (end - 4)) * 1000;
    let v = Math.min(1, (now - P.t0) / 2000); if (P.out != null) v = Math.min(v, 1 - (now - P.out) / 4000);
    if (v <= 0 && P.out != null || a.ended) { a.pause(); songVol(0); SONG.part = null; return; } songVol(v); }
  const songOn = () => !!SONG.part, songAt = () => SONG.el ? SONG.el.currentTime : 0;
  // ---------- drawing the baked pieces ----------
  let c = null, GLO = null, SHD = null, MSK = null, RIM = null;
  function view(Z, hz) { c.setTransform(DPR * Z, 0, 0, DPR * Z, DPR * 480, DPR * hz); }
  function pieces(scene, s, CAM, Z, o) {
    const S = MAP[scene][s], sp = S.sp, hw = 480 / Z + 4; o = o || {};
    for (let i = 0; i < sp.length; i++) { const e = sp[i]; if (o.at && o.at[i]) o.at[i]();
      if (o.skip && o.skip(e)) continue; const im = IMG[scene + '-' + s + '-' + e.pg]; if (!im) continue; if (o.al) { const a = o.al(e); if (a <= 0) continue; c.globalAlpha = a; }
      if (e.add) c.globalCompositeOperation = 'lighter';
      if (e.k === 'f') { const x = e.x - CAM * e.p + (o.dx ? o.dx(e) : 0); if (x < hw && x + e.w > -hw) { c.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h); if (o.lit) o.lit(e, im, x); } }
      else if (e.k === 'g') { let cam = CAM - e.cam0; if (o.per && e.t === 'ground') cam = ((cam % o.per) + o.per) % o.per; const k = -cam / e.c, xa = e.x + k * (e.y - e.yv), xb = e.x + k * (e.y + e.h - e.yv); if (Math.min(xa, xb) < hw && Math.max(xa, xb) + e.w > -hw) { c.save(); c.transform(1, 0, k, 1, -k * e.yv, 0); c.drawImage(im, e.sx, e.sy, e.sw, e.sh, e.x, e.y, e.w, e.h); c.restore(); } }
      else if (e.k === 's') { const sc = (e.X - CAM) / (e.X - e.cam0); if (sc > .004) { const xa = e.x * sc, xb = (e.x + e.w) * sc; if (Math.min(xa, xb) < hw && Math.max(xa, xb) > -hw) { c.save(); c.transform(sc, 0, 0, 1, 0, 0); c.drawImage(im, e.sx, e.sy, e.sw, e.sh, e.x, e.y, e.w, e.h); c.restore(); } } }
      if (e.add) c.globalCompositeOperation = 'source-over'; if (o.al) c.globalAlpha = 1; }
    if (o.at && o.at[sp.length]) o.at[sp.length]();
  }
  const rgb = (a, al) => 'rgba(' + Math.round(a[0]) + ',' + Math.round(a[1]) + ',' + Math.round(a[2]) + ',' + (al == null ? 1 : al) + ')', mixc = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  function sky(cols, stops, hz) { c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createLinearGradient(0, 0, 0, hz); for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i], rgb(cols[Math.min(i, cols.length - 1)])); c.fillStyle = g; c.fillRect(0, 0, VW, VH); }
  const H_STOPS = [0, .36, .55, .8, 1], L_STOPS = [0, .45, .78, .97, 1];
  function glow(x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgb(col, a)); g.addColorStop(.35, rgb(col, a * .35)); g.addColorStop(1, rgb(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  /* the star: a round point and a soft halo, never arms */
  function star(x, y, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; glow(x, y, 52, [150, 170, 220], .3 * a); glow(x, y, 9, [255, 250, 235], .9 * a); c.fillStyle = rgb([255, 252, 240], a); c.beginPath(); c.arc(x, y, 1.7, 0, 7); c.fill(); c.restore(); }
  /* a figure from its pack, in the colour of the night round it, feet a little into the ground, a soft contact shadow under him */
  let FC = null;
  function fig(who, pack, i, x, y, p, o) { const pk = PK[pack], me = META[pack], b = META[who]; o = o || {}; if (!pk || !pk.ready) return; const im = pk[((i | 0) % me.n + me.n) % me.n]; if (!im) return;
    if (!FC) FC = mk(520, 502); const q = FC.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = o.col || '#6c7196'; q.fillRect(0, 0, 520, 502); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-over';
    const s = 75 * p / b.px * ((o.m || b.m) / b.m), h = (o.m || b.m) * 75 * p;
    c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y + 1, h * .17, h * .022, 0, 0, 7); c.fill();
    c.translate(x, y + h * .03); c.scale(o.flip ? -s : s, s); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); if (o.lift) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, o.lift); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); } c.restore(); }
  /* the same figure as a flat shape on another canvas (his shadow), with the transform already set there */
  function figShape(q, who, pack, i, x, y, p, o) { const pk = PK[pack], me = META[pack], b = META[who]; o = o || {}; if (!pk || !pk.ready) return; const im = pk[((i | 0) % me.n + me.n) % me.n]; if (!im) return; const s = 75 * p / b.px * ((o.m || b.m) / b.m), h = (o.m || b.m) * 75 * p; q.translate(x, y + h * .03); q.scale(o.flip ? -s : s, s); q.drawImage(im, -me.ax, -me.ground); }
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  // ---------- the scenes ----------
  const HP = [[-88.8, -46, .9], [40, 12, .92], [330, 120, .97], [790, 146, 1.03]], HLEN = [0, 142, 452, 913];      /* the boy's way down the hill to the stray sheep: [world x, feet under the horizon, pace] */
  function hillAt(d) { d = clamp(d, 0, HLEN[3]); let i = 0; while (i < 2 && d > HLEN[i + 1]) i++; const t = (d - HLEN[i]) / (HLEN[i + 1] - HLEN[i]), a = HP[i], b = HP[i + 1]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  const fresh = () => ({ t: 0, scene: null, ph: '', ready: false, timer: 0, cam: 0, d: 0, fr: 0, face: 1, walked: false, L: 0, Z: 1, sheep: 0, sheepT: 0, said: {}, dawn: 0, x: 0, wom: 0, doorA: 0, bz: 0, knock: -1, inT: 0, run: 0, tapSheep: false });
  const fade = { a: 1, to: 0, then: null, sp: .02 };
  function fadeTo(then, sp) { fade.to = 1; fade.then = then; fade.sp = sp || .025; }
  function fadeTick() { if (fade.a < fade.to) { fade.a = Math.min(fade.to, fade.a + fade.sp); if (fade.a >= 1 && fade.then) { const f = fade.then; fade.then = null; f(); } } else if (fade.a > fade.to && st.ready) fade.a = Math.max(fade.to, fade.a - fade.sp); }
  function scene(name, ph) { const old = st.scene; st.ready = false; st.scene = name; st.ph = ph; st.timer = 0; G.state = 'wait'; hintOff();
    need(name).then(() => { if (!st || st.scene !== name) return; if (old === 'descent' && name === 'lane') free('hills'); st.ready = true; fade.to = 0; }); }
  const want = () => G.state === 'play' && (keys.r || held());
  function hintOn(txt) { if (G.state === 'play' && G.hint !== 'xm' + txt && !G.cap && !G.capQ.length) hint('xm' + txt, txt); }
  function hintOff() { if (G.hint && String(G.hint).startsWith('xm')) clearHint(G.hint); }
  function step(k) { if (st.t % k === 0 && audio()) stepOn('dirt', L1_STEP * .5); }
  function update() {
    if (!L.on || !st) return; st.t++; fadeTick(); songTick(); if (!st.ready) return; st.timer++;
    const w = want(), S = st;
    if (S.scene === 'hills') {
      if (S.ph === 'intro') { if (S.timer > 70) { S.ph = 'introS'; say3(['n01'], () => { S.ph = 'down'; }); } }
      else if (S.ph === 'down') { if (w) { S.walked = true; S.d += 1.5; S.fr += .42; S.face = 1; step(26); hintOff(); } else if (!S.walked) hintOn('Hold to walk.'); if (S.d >= HLEN[3] - 60) { S.ph = 'sheep'; S.timer = 0; } }
      else if (S.ph === 'sheep') { hintOn('Bring her back.'); if (S.tapSheep) { S.tapSheep = false; hintOff(); S.sheep = 1; S.sheepT = 0; S.ph = 'back'; } }
      else if (S.ph === 'back') { if (w) { S.d -= 1.5; S.fr += .42; S.face = -1; step(26); }
        if (S.d < 430 && !S.said.all) { S.said.all = 1; say3(['old01', 'boy01', 'boy02', 'old02']); }
        else if (S.d <= 12) { S.ph = 'light'; S.timer = 0; G.state = 'wait'; hintOff(); } }
      else if (S.ph === 'light') { S.L = ease(S.timer / 260); if (S.timer === 150) say3(['n02', 'yng01', 'n03', 'n04', 'n05', 'n06'], () => { S.ph = 'chorus'; S.timer = 0; G.state = 'wait'; chorus(); }); }
      else if (S.ph === 'chorus') { S.L = 1; if (S.timer > (S.chorusLen || 240)) { S.ph = 'fadeL'; S.timer = 0; } }
      else if (S.ph === 'fadeL') { S.L = 1 - ease(S.timer / 300); if (S.timer >= 300) { S.L = 0; S.ph = 'afterS'; S.after = true; S.timer = 0; } }
      else if (S.ph === 'afterS') { if (S.timer === 60) say3(['n07', 'boy03', 'old03', 'old04'], () => { S.ph = 'leave'; S.d = 20; S.face = 1; S.timer = 0; }); }
      else if (S.ph === 'leave') { if (w) { S.d += 1.5; S.fr += .42; step(26); hintOff(); S.go = (S.go || 0) + 1; } else if (!S.go) hintOn('Hold to walk.'); if (S.d > 330 && !S.gone) { S.gone = 1; hintOff(); fadeTo(() => { scene('descent', 'walk'); S.d = 0; }); } }
      if (S.sheep === 1) { S.sheepT++; if (S.sheepT > 520) S.sheep = 2; }
      S.Z = 1 - .32 * S.L; const b = hillAt(S.d); const tc = clamp(b[0] + 80 / b[2], 0, 540) * (1 - S.L); S.cam += (tc - S.cam) * .05;
    } else if (S.scene === 'descent') {
      const T = SONG.el ? Math.max(1500, (part(1).to - part(1).from - 5) * 60) : 1500;      /* with the owner's song the walk is as long as its first part */
      if (S.ph === 'walk') { if (S.timer === 2) { if (songPlay(1)) S.song1 = 1; G.state = 'play'; }
        if (w && S.d < 1) { S.d += 1 / T; S.fr += T > 1600 ? .3 : .42; step(T > 1600 ? 34 : 26); hintOff(); S.dw = 1; } else if (!S.dw) hintOn('Hold to walk.');
        for (const [at, k] of [[.14, 'boy04'], [.3, 'yng02'], [.46, 'old05']]) if (S.d > at && !S.said[k]) { S.said[k] = 1; caption([ln(k)]); }
        if (S.d >= 1 && !S.gone2) { if (songOn() && !S.outAt) { S.outAt = S.timer; songOut(); } if (!songOn() || S.timer - S.outAt > 250) { S.gone2 = 1; fadeTo(() => { scene('lane', 'walk'); S.x = -195; S.cam = 0; }); } } }
    } else if (S.scene === 'lane') {
      const D = MAP.lane.n.info, SX = (D.stable.x0 + (D.stable.door.u0 + D.stable.door.u1) / 2) * 75, DX = (D.door.x0 + D.door.x1) / 2 * 75;
      if (S.ph === 'walk') { if (S.timer === 2) G.state = 'play'; let moving = false;
        if (w && S.x < SX - 70) { S.x += 1.55; S.fr += .42; moving = true; step(24); hintOff(); } S.moving = moving;
        if (S.x > DX - 60 && !S.said.c1) { S.said.c1 = 1; L.asking = 'knock'; offer('xmas', 'Knock at the lit door.', 'Follow the others.'); }
        if (S.route1 === 'follow') { if (S.x > 700 && !S.said.y3) { S.said.y3 = 1; caption([ln('yng03')]); } if (S.x > 1250 && !S.said.b7) { S.said.b7 = 1; cry(); caption([ln('boy07')]); } }
        if (S.x > 1680 && !S.said.n8 && G.state === 'play' && !G.cap && !G.capQ.length) { S.said.n8 = 1; say3(['n08']); }
        if (S.x >= SX - 70 && S.said.n8 && !S.said.c2 && G.state === 'play') { S.said.c2 = 1; L.asking = 'door'; offer('xmas', 'Go in.', 'Wait at the door.'); } }
      else if (S.ph === 'toDoor') { S.bz = Math.min(1, S.bz + 1 / 80); S.fr += .42; step(24); if (S.bz >= 1) { S.ph = 'knock'; S.knock = 0; S.timer = 0; } }      /* the boy WALKS to the door before he knocks */
      else if (S.ph === 'knock') { S.knock += .4; if (S.knock >= 34) { S.knock = 34; if (!S.said.w) { S.said.w = 1; S.wom = 1; say3(['wom01', 'boy05', 'wom02', 'wom03', 'boy06'], () => { S.wom = 0; S.knock = -1; S.ph = 'fromDoor'; G.state = 'wait'; }); } } }
      else if (S.ph === 'fromDoor') { S.bz = Math.max(0, S.bz - 1 / 80); S.fr += .42; step(24); if (S.bz <= 0) { S.ph = 'walk'; S.timer = 3; G.state = 'play'; } }
      else if (S.ph === 'out') { S.dawn = Math.min(1, S.dawn + 1 / 900); if (S.timer === 80) say3(['n10', 'boy09', 'old08'], () => { S.ph = 'run'; S.timer = 0; }); }
      else if (S.ph === 'run') { S.dawn = Math.min(1, S.dawn + 1 / 900); if (w) { S.x -= 3.1; S.fr += .75; S.run++; step(13); hintOff(); } else if (!S.run) hintOn('Hold to run.'); S.moving = w;
        if (S.run > 50 && !S.said.n11) { S.said.n11 = 1; S.n11 = S.t; hintOff(); caption([ln('n11')]); }
        if (S.said.n11 && (S.t - S.n11 > 560 && !G.cap && !G.capQ.length && !SPK || S.t - S.n11 > 1100)) finish(); }
      S.doorA = clamp(S.doorA + (S.wom ? 1 : -1) / 42, 0, 1);      /* the door's leaf swings in over about .7 s, and shut again after her last word */
      const tc = clamp(S.x + 195, 0, SX); S.cam += (tc - S.cam) * (S.ph === 'run' ? .08 : .06);
    } else if (S.scene === 'inside') {
      /* with the owner's song: its second part plays from the moment the inside is shown; they kneel at the song's own moment (kneel), the people's words before it, the narrator after, in the quiet; the scene stays until the part has faded */
      if (S.ph === 'in') { if (S.timer === 2) { G.state = 'play'; S.song2 = songPlay(2); } if (w) { S.inT = Math.min(.7, S.inT + 1 / 300); hintOff(); } else if (S.inT < .05) hintOn('Hold to walk.');
        if (S.inT >= .7) { S.ph = S.song2 ? 'near' : 'kneel'; S.timer = 0; G.state = 'wait'; } }
      else if (S.ph === 'near') { if (S.timer === 40) say3(['boy08', 'mar03'], () => { G.state = 'wait'; S.said.small = 1; }); if (S.said.small && (!songOn() || songAt() >= num('kneel'))) { S.ph = 'kneel'; S.timer = 0; } }
      else if (S.ph === 'kneel') { S.inT = .7 + .3 * ease(S.timer / 200); if (S.timer >= 200) { S.ph = 'still'; S.timer = 0; } }
      else if (S.ph === 'still') { if (S.timer === 50) say3((S.said.small ? [] : ['boy08', 'mar03']).concat(['n09']), () => { S.ph = 'hold'; S.timer = 0; G.state = 'wait'; }); }
      else if (S.ph === 'hold') { if (S.timer > 200 && !songOn() && !S.gone3) { S.gone3 = 1; fadeTo(() => { scene('lane', 'out'); S.dawn = 0; }, .012); } }
    }
  }
  /* the Hallelujah chorus: its hook; silent until a recording we may use is put at assets/sfx/xmas-hallelujah.mp3 */
  function chorus() { st.chorusLen = 240; fetch('assets/sfx/xmas-hallelujah.mp3?v=' + V).then(r => r.ok ? r.arrayBuffer() : null).then(b => { if (!b || !audio() || !st) return; AC.decodeAudioData(b, buf => { if (!st || st.ph !== 'chorus') return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; g.gain.value = .5; s.connect(g); g.connect(OUT); s.start(); st.chorusLen = Math.max(st.timer + 60, Math.min(3600, buf.duration * 60 - 120)); }, () => {}); }).catch(() => {}); }
  /* a baby's far cry: two thin falling notes, high enough for a phone */
  function cry() { if (!audio()) return; try { for (const [d, f] of [[0, 620], [.55, 560]]) { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + d; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * .8, t + .4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.018, t + .08); g.gain.linearRampToValueAtTime(0, t + .45); o.connect(g); g.connect(OUT); o.start(t); o.stop(t + .5); } } catch (e) {} }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking'); G.state = 'play'; downs.clear(); keys.r = false;
    if (kind === 'knock') { try { localStorage.setItem('pp-xmas-knock', home ? 'knock' : 'follow'); } catch (e) {} st.route1 = home ? 'knock' : 'follow'; if (home) { st.ph = 'toDoor'; st.bz = 0; G.state = 'wait'; } }
    else if (kind === 'door') { try { localStorage.setItem('pp-xmas-door', home ? 'in' : 'wait'); } catch (e) {} st.route2 = home ? 'in' : 'wait';
      say3((home ? ['jos01'] : ['mar01', 'jos01']).concat(['old06', 'old07', 'mar02']), () => { G.state = 'wait'; fadeTo(() => { scene('inside', 'in'); st.inT = 0; }); }); }
  }
  function finish() { if (G.state === 'end') return; hintOff(); songOut(); G.state = 'end'; G.ended = false; const e = document.getElementById('endc'); e.querySelector('h1').textContent = ''; const ps = e.querySelectorAll('p'); ps[0].textContent = 'They found him, just as they were told.'; if (ps[1]) ps[1].textContent = ''; const b = document.getElementById('on2'); if (b) b.style.display = 'none'; }
  // ---------- the picture ----------
  /* THE GREAT LIGHT, drawn LIVE every frame (owner: "light should be sourced from a live frame and super bright - all figures should have a harsh shadow spreading out radially";
     do not bring back a baked picture of the light): a point high over the hilltop; the ground under it nearly white, falling off fast into the dark; every man, sheep, bush,
     tree and rock on the hill throws a HARD dark shadow straight away from the place on the ground under the light (gx, gy), longer the further off it stands: its own
     outline laid flat on the ground, all the shadows one layer (they never double), cut to the hill. cast: [{ fx, fy (its foot), h (its height), draw(q) }]. */
  function hillLight(S, hz, cast, hillDraw, gx, gy) {
    const W = Math.round(VW * DPR), H = Math.round(VH * DPR), L = S.L, sh = 1 + .025 * Math.sin(S.t * .045) + .012 * Math.sin(S.t * .13), keep = c;
    if (!GLO || GLO.width !== W) { GLO = mk(W, H); SHD = mk(W, H); MSK = mk(W, H); }
    c = MSK.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); view(S.Z, hz); hillDraw();      /* the hill's own shape: the light's pool and the shadows are cut to it */
    c = GLO.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); view(S.Z, hz);
    c.save(); c.translate(gx, gy); c.scale(1, .52); const R = 660 * sh, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(255,253,244,1)'); g.addColorStop(.17, 'rgba(255,251,238,.97)'); g.addColorStop(.34, 'rgba(246,240,224,.62)'); g.addColorStop(.6, 'rgba(214,214,214,.2)'); g.addColorStop(1, 'rgba(200,204,214,0)'); c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(MSK, 0, 0); c.globalCompositeOperation = 'source-over';
    c = SHD.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
    for (const k of cast) { const dx = k.fx - gx, dy = k.fy - gy, d = Math.hypot(dx, dy) || 1; let ux = dx / d, uy = dy / d; if (uy < .34) { uy = .34; ux = (ux < 0 ? -1 : 1) * Math.sqrt(1 - uy * uy); }
      const len = k.h * clamp(.75 + d / 280, .75, 3.2), a = ux * len / k.h, b = uy * len * .6 / k.h;
      view(S.Z, hz); c.transform(1, 0, -a, -b, k.fy * a, k.fy + k.fy * b); k.draw(c); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = 'rgb(3,4,10)'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'destination-in'; c.drawImage(MSK, 0, 0); c.globalCompositeOperation = 'source-over';
    c = keep; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'color-dodge'; c.globalAlpha = L; c.drawImage(GLO, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = L * .8 * (.96 + .04 * Math.sin(S.t * .11)); c.drawImage(GLO, 0, 0);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = .66 * Math.min(1, L * 1.5); c.drawImage(SHD, 0, 0); c.restore();
  }
  /* a thing in the great light: its own painting added to itself (brighter the nearer the light), and a pale edge along its top, where the light from above falls */
  function litUp(im, sx, sy, sw, sh, x, y, w, h, L, gx, gy) {
    const d = Math.hypot(x + w / 2 - gx, (y + h - gy) * 1.6), ga = c.globalAlpha, k = L * clamp(1.5 - d / 420, 0, 1.3) * ga; if (k <= .02) return;
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, k); c.drawImage(im, sx, sy, sw, sh, x, y, w, h); if (k > 1) { c.globalAlpha = k - 1; c.drawImage(im, sx, sy, sw, sh, x, y, w, h); }
    if (k > .2) { if (!RIM) RIM = mk(400, 400); const q = RIM.getContext('2d'), f = Math.min(2, 396 / Math.max(w, h)), rw = Math.ceil(w * f), rh = Math.ceil(h * f);
      q.globalCompositeOperation = 'copy'; q.drawImage(im, sx, sy, sw, sh, 0, 0, rw, rh); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#fffaea'; q.fillRect(0, 0, rw, rh); q.globalCompositeOperation = 'destination-out'; q.drawImage(im, sx, sy, sw, sh, 0, 2.4 * f, rw, rh);
      c.globalAlpha = Math.min(1, k * .8); c.drawImage(RIM, 0, 0, rw, rh, x, y, w, h); }
    c.globalAlpha = ga; c.globalCompositeOperation = 'source-over'; }
  function drawHills(S) {
    const hz = 300 + (1 - S.Z) * 150, N = MAP.hills.n, I = N.info, sp = N.sp, b = hillAt(S.d), lightPh = S.ph === 'light' || S.ph === 'chorus' || S.ph === 'fadeL', boyWalk = S.walked && !lightPh && S.ph !== 'afterS', L = S.L;
    /* k: how far the men have changed to their poses in the light (sitting up, kneeling, an arm over the face); they keep them after it */
    const k = S.after || S.ph === 'chorus' || S.ph === 'fadeL' ? 1 : clamp((L - .06) / .14, 0, 1), fl = .5 + .5 * Math.sin(S.t * .37) * Math.sin(S.t * .23 + 1), NAMES = ['strayA', 'strayB', 'strayC'], COLB = '#3c405a';
    if (!N.ix) { let hl = 0; sp.forEach((e, i) => { if (e.t === 'hill') hl = i; }); N.ix = { lip: sp.findIndex(e => e.t === 'lip'), fog: sp.findIndex(e => e.t === 'fog'), man: sp.findIndex(e => e.t === 'man'), hill: hl }; }
    const ix = N.ix, at = {}, gx = I.fire[0] - S.cam * .9, gy = I.fire[1] - 30, bx = (b[0] - S.cam) * b[2], boyA = boyWalk ? 1 : S.walked && S.ph === 'light' ? 1 - k : 0, bfr = lightPh ? 0 : S.fr, bflip = S.face < 0 && !lightPh;
    const sdx = e => e.extra === 'strayB' ? -ease(S.sheepT / 520) * 280 : 0, hidden = e => e.extra && e.extra !== NAMES[S.sheep];
    const lit = L > 0 ? (e, im, x) => { if (e.t === 'lip' || e.cy != null && e.p >= .9) litUp(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h, L, gx, gy); } : null;
    const boy = () => { if (boyA <= 0) return; c.globalAlpha = boyA; fig('boy', 'boy', bfr, bx, b[1], b[2], { flip: bflip, col: COLB }); c.globalAlpha = 1; };
    sky(I.sky, H_STOPS, hz); view(S.Z, hz);
    at[ix.man] = () => {
      if (L > 0) { const cast = [], A = MAP.hills.a, add = (e, im) => { const x = e.x - S.cam * e.p + sdx(e); cast.push({ fx: e.cx - S.cam * e.p + sdx(e), fy: e.cy, h: Math.max(8, e.cy - e.y), draw: q => q.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h) }); };
        for (let i = ix.hill + 1; i < sp.length; i++) { const e = sp[i]; if (e.t === 'piece' && e.cy != null && e.name !== 'thistle' && !hidden(e)) { const im = IMG['hills-n-' + e.pg]; if (im) add(e, im); } }
        for (const e of (k >= .5 ? A.sp : sp)) if (e.t === 'man' && !(e.name === 'boy' && S.walked && k < .5)) { const im = IMG['hills-' + (k >= .5 ? 'a' : 'n') + '-' + e.pg]; if (im) add(e, im); }
        if (boyA > .5) cast.push({ fx: bx, fy: b[1], h: 105 * b[2], draw: q => figShape(q, 'boy', 'boy', bfr, bx, b[1], b[2], { flip: bflip }) });
        hillLight(S, hz, cast, () => pieces('hills', 'n', S.cam, S.Z, { skip: e => e.t !== 'hill' }), gx, gy); view(S.Z, hz); }
      const fx = I.fire[0] - S.cam * .9, fy = I.fire[1]; c.save(); c.globalCompositeOperation = 'lighter'; glow(fx, fy - 6, 130, [255, 150, 70], (.13 + .04 * fl) * (1 - L)); glow(fx, fy - 5, 16 + 3 * fl, [255, 190, 110], .85); glow(fx, fy - 9, 7, [255, 240, 200], .9); c.restore();
      if (k < 1) pieces('hills', 'n', S.cam, S.Z, { skip: e => e.t !== 'man' || e.name === 'boy' && S.walked, al: () => 1 - k, lit });
      if (k > 0) pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'man' || e.name === 'boy' && boyWalk, al: () => k, lit }); };
    at[ix.lip] = () => { if (k > 0) pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'lip' || e.man === 'boy' && boyWalk, al: () => k, lit }); if (b[2] < .935) boy(); };
    at[ix.fog] = () => { if (b[2] >= .935) boy(); };
    pieces('hills', 'n', S.cam, S.Z, { at, lit, dx: sdx, al: e => e.t === 'lip' ? 1 - k : 1, skip: e => e.t === 'man' || e.t === 'lip' && (k >= 1 || e.man === 'boy' && S.walked) || hidden(e) });
    /* the light itself: a blaze at the top of the frame over the hilltop, with a slow gentle shimmer; no beams, no edges */
    if (L > 0) { const sh = 1 + .03 * Math.sin(S.t * .045) + .015 * Math.sin(S.t * .13), lx = 480 + gx * S.Z; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.save(); c.globalCompositeOperation = 'lighter'; glow(lx, -50, 820 * sh, [255, 246, 224], .62 * L); glow(lx, -50, 330 * sh, [255, 252, 240], .95 * L); glow(lx, hz + (gy - 6) * S.Z, 240 * S.Z, [255, 250, 236], .3 * L); c.restore(); }
    if (S.after) { view(S.Z, hz); const tw = sp.find(e => e.t === 'town'); star((tw ? tw.x + tw.w / 2 : 250) - S.cam * .05, -128, Math.min(1, S.ph === 'afterS' ? S.timer / 200 : 1)); }
  }
  /* THE WALK DOWN (owner: "the road can be dirt path (straight) you could paint that downhill ground in painted loop"; much darker, as the hills): the ground is a strip of the tall hill's
     own painted slope that repeats without a seam (assets/xmas-extra.webp, slope), sheared to fall to the right; the path one straight paler band along it; the cut plants of Judea
     (no two alike in view, each one dark tone, its foot under the ground's edge), dry stone walls; Bethlehem ahead and below, the star over it the brightest point.
     [name, place along the way, size, turned] */
  const WALK = { behind: [['carob', 150, 1], ['oak-scrub', 470, 1], ['olive-0', 760, 1, 1], ['almond', 1120, 1], ['terebinth', 1500, 1], ['olive-1', 1900, 1], ['fig', 2280, 1, 1], ['cypress', 2640, .9], ['olive-2', 3020, 1], ['carob', 3440, .9, 1]],
    front: [['grass', 300], ['sage', 700], ['barley', 1150], ['stalks', 1700], ['thorn', 2150], ['grass', 2620], ['sage', 3050], ['barley', 3400]], walls: [['wall0', 900], ['wall1', 2060], ['wall0', 3180]] };
  function drawDescent(S) {
    const N = MAP.hills.n, I = N.info, X = MAP.extra, im = IMG.extra, cam = S.d * 500, sc = S.d * 2600, slope = .085, py = x => 96 + slope * x, COLB = '#3c405a';
    sky(I.sky, H_STOPS, 300); view(1, 300); pieces('hills', 'n', cam, 1, { skip: e => !(e.t === 'stars' || e.t === 'band' || e.t === 'ground' || e.t === 'mist0' || e.t === 'mist1') });
    if (!im || !X) return;
    { const tw = X.town, w = 400, h = w * tw.sh / tw.sw, x = 215 - S.d * 70; c.drawImage(im, tw.sx, tw.sy, tw.sw, tw.sh, x - w / 2, 14 - h, w, h);
      c.fillStyle = 'rgba(255,176,100,.6)'; for (const [u, v] of [[.3, .5], [.43, .62], [.56, .46], [.68, .6]]) c.fillRect(x - w / 2 + w * u, 14 - h + h * v, 1.4, 1.4);
      star(x + 10, -150, 1); c.save(); c.globalCompositeOperation = 'lighter'; glow(x + 10, -150, 110, [170, 190, 235], .22); c.restore(); }
    const plant = (name, x, foot, k, flip) => { const e = X.plants[name]; if (!e) return; const h = e.m * 75 * k, w = h * e.sw / e.sh; if (x + w / 2 < -490 || x - w / 2 > 490) return; c.save(); c.translate(x, foot + h * .1); if (flip) c.scale(-1, 1); c.drawImage(im, e.sx, e.sy, e.sw, e.sh, -w / 2, -h, w, h); c.restore(); };
    for (const [n, wx, k, fl] of WALK.behind) { const x = wx - 480 - sc; plant(n, x, py(x) - 8, .9 * k, fl); }
    c.save(); c.transform(1, slope, 0, 1, 0, 0);
    for (const [n, wx] of WALK.walls) { const e = X.walls[n], w = 540, h = 52, x = wx - 480 - sc; if (x < 490 && x + w > -490) c.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, 96 - 6 - h * .78, w, h); }
    { const sl = X.slope, TW = sl.sw * sl.u, TH = sl.sh * sl.u; for (let x = -480 - (sc % TW + TW) % TW; x < 482; x += TW) c.drawImage(im, sl.sx + .5, sl.sy, sl.sw - 1, sl.sh, x, 88, TW + .6, TH); }
    c.restore();
    { const pale = mixc(I.hill, I.sky[3], .5); c.lineCap = 'butt'; for (const [lw, a] of [[21, .06], [18, .07], [15, .08], [12, .09], [9, .09], [6, .09]]) { c.strokeStyle = rgb(pale, a); c.lineWidth = lw; c.beginPath(); c.moveTo(-490, py(-490) + 12); c.lineTo(490, py(490) + 12); c.stroke(); } }
    for (const [who, x] of [['young', -250], ['old', -160], ['boy', -60]]) fig(who, who, S.d > 0 ? S.fr * (who === 'old' ? .68 : 1) + (who === 'young' ? 9 : 0) : 0, x, py(x) + 12, 1, { col: COLB });
    for (const [n, wx] of WALK.front) { const x = (wx - sc) * 1.15 - 480; plant(n, x, 244, 1.7, 0); }      /* near plants: dark shapes standing up from the frame's foot */
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createLinearGradient(0, 440, 0, 540); g.addColorStop(0, 'rgba(3,4,10,0)'); g.addColorStop(1, 'rgba(3,4,10,.6)'); c.fillStyle = g; c.fillRect(0, 440, VW, 100);
  }
  /* THE LANE. Its road is darker (owner: "road in city can be darker too"), the warm pools at the lit door and the stable's mouth kept. THE LIT HOUSE (owner: "interior of town building can
     be painted and door can be made 3d and swing open"): its room is a small box drawn live to the lane's one vanishing point (floor, walls, back wall in warm lamplight, darker in the
     corners, with the lamp-lit painted jars, sacks, stool and peg board), and its door a plank leaf hinged on the right jamb: SHUT (dark, a thin line of warm light under it and at
     its edge) until the boy has knocked, then it swings inward (S.doorA) as the woman opens it. On the other way it stays shut. */
  function drawLane(S) {
    const N = MAP.lane.n, I = N.info, p = I.K / I.walk, fy = I.EYE * 75 * p, dn = ease(S.dawn), grey = [[58, 66, 84], [86, 96, 112], [128, 136, 146], [168, 170, 168]], sp = N.sp;
    sky(I.sky.map((s, i) => mixc(s, grey[i], dn * .8)).concat([mixc(I.sky[3], grey[3], dn * .8)]), L_STOPS, 304); view(1, 300);
    if (!N.ix) { const iD = sp.findIndex(e => e.t === 'dust'); let iF = sp.length, iG = 0; for (let i = iD + 1; i < sp.length; i++) if (sp[i].k === 'f' && sp[i].p > p + .01) { iF = i; break; } sp.forEach((e, i) => { if (e.t === 'ground') iG = i + 1; }); N.ix = { f: iF, g: iG, t: sp.findIndex(e => /^tier/.test(e.t)), door: sp.findIndex(e => e.t === 'door') }; }
    const ix = N.ix, SXc = (I.stable.x0 + I.stable.w / 2) * 75, sd = (SXc - S.cam) * (I.K / I.stable.z0), at = {}, D = I.door, X = MAP.extra, xim = IMG.extra, open = ease(S.doorA);
    const P = (x, y, z) => [(x * 75 - S.cam) * I.K / z, (I.EYE - y) * 75 * I.K / z];
    at[ix.t] = () => star(I.star.reach * Math.tanh(sd / I.star.reach), I.star.y - 300, 1 - dn * .85);
    at[ix.g] = () => { c.fillStyle = 'rgba(3,4,10,' + (.5 * (1 - dn * .75)) + ')'; c.fillRect(-484, 42, 968, 202); };
    at[ix.door] = () => { const x0 = D.x0, x1 = D.x1, z = D.z, y0 = D.base, y1 = D.base + D.h, A = P(x0, y0, z), B = P(x1, y1, z); if (A[0] > 490 || B[0] < -490) return;
      const r = { x0: x0 - 1.4, x1: x1 + 1.6, y0, y1: y0 + 2.5, z0: z + .3, z1: z + 3.4 }, q4 = (pts, fill) => { c.fillStyle = fill; c.beginPath(); pts.forEach((v, i) => { const s = P(v[0], v[1], v[2]); if (i) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.closePath(); c.fill(); };
      const lg = (a, b2, c0, c1) => { const g = c.createLinearGradient(a[0], a[1], b2[0], b2[1]); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
      c.save(); c.beginPath(); c.rect(A[0], B[1], B[0] - A[0], A[1] - B[1]); c.clip(); c.fillStyle = 'rgb(46,26,16)'; c.fillRect(A[0], B[1], B[0] - A[0], A[1] - B[1]);
      const lx = (x0 + x1) / 2 - .32, lp = P(lx - .62, y0 + 1.3, r.z1), m = 75 * I.K / r.z1;
      q4([[r.x0, r.y0, r.z0], [r.x1, r.y0, r.z0], [r.x1, r.y0, r.z1], [r.x0, r.y0, r.z1]], lg(P(0, r.y0, r.z0), P(0, r.y0, r.z1), 'rgb(70,40,22)', 'rgb(150,96,54)'));
      q4([[r.x0, r.y1, r.z0], [r.x1, r.y1, r.z0], [r.x1, r.y1, r.z1], [r.x0, r.y1, r.z1]], lg(P(0, r.y1, r.z0), P(0, r.y1, r.z1), 'rgb(40,22,13)', 'rgb(92,54,30)'));
      q4([[r.x0, r.y0, r.z0], [r.x0, r.y1, r.z0], [r.x0, r.y1, r.z1], [r.x0, r.y0, r.z1]], lg(P(r.x0, 0, r.z0), P(r.x0, 0, r.z1), 'rgb(74,42,22)', 'rgb(150,92,50)'));
      q4([[r.x1, r.y0, r.z0], [r.x1, r.y1, r.z0], [r.x1, r.y1, r.z1], [r.x1, r.y0, r.z1]], lg(P(r.x1, 0, r.z0), P(r.x1, 0, r.z1), 'rgb(74,42,22)', 'rgb(150,92,50)'));
      { const g = c.createRadialGradient(lp[0], lp[1], 0, lp[0], lp[1], 2.3 * m); g.addColorStop(0, 'rgb(240,176,104)'); g.addColorStop(.3, 'rgb(206,138,76)'); g.addColorStop(.7, 'rgb(146,90,50)'); g.addColorStop(1, 'rgb(96,56,32)'); q4([[r.x0, r.y0, r.z1], [r.x0, r.y1, r.z1], [r.x1, r.y1, r.z1], [r.x1, r.y0, r.z1]], g); }
      if (xim && X) { const thing = (name, xm, ym, zm, hm) => { const e = X.room[name]; if (!e) return; const s = P(xm, ym, zm), h = hm * 75 * I.K / zm, w = h * e.sw / e.sh; c.drawImage(xim, e.sx, e.sy, e.sw, e.sh, s[0] - w / 2, s[1] - h, w, h); };
        thing('pegboard', lx + .5, y0 + .95, r.z1 - .02, .5); thing('sacks', lx - 1.05, y0, r.z1 - .45, .62); thing('jars-door', lx + .62, y0, r.z1 - .4, .5); thing('stool', lx + .1, y0, r.z1 - 1.3, .4); }
      /* the lamp in its niche in the back wall: a small flame and its breath */
      c.save(); c.globalCompositeOperation = 'lighter'; glow(lp[0], lp[1], .5 * m, [255, 200, 120], .5); glow(lp[0], lp[1], .1 * m, [255, 240, 200], .95); c.restore();
      /* the leaf: hinged on the right jamb, set a little into the wall; it swings in until it lies behind the jamb */
      { const th = open * 1.75, W = x1 - x0, zc = z + .08, ex = x1 - W * Math.cos(th), ez = zc + W * Math.sin(th), a0 = P(x1, y0, zc), a1 = P(x1, y1, zc), b1 = P(ex, y1, ez), b0 = P(ex, y0, ez), wd = mixc([22, 18, 18], [86, 52, 30], open);
        c.fillStyle = rgb(wd); c.beginPath(); c.moveTo(a0[0], a0[1]); c.lineTo(a1[0], a1[1]); c.lineTo(b1[0], b1[1]); c.lineTo(b0[0], b0[1]); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = .6; for (const t of [.25, .5, .75]) { c.beginPath(); c.moveTo(a0[0] + (b0[0] - a0[0]) * t, a0[1] + (b0[1] - a0[1]) * t); c.lineTo(a1[0] + (b1[0] - a1[0]) * t, a1[1] + (b1[1] - a1[1]) * t); c.stroke(); }
        c.strokeStyle = rgb(mixc([60, 40, 30], [236, 160, 90], open), .9); c.lineWidth = .9; c.beginPath(); c.moveTo(b0[0], b0[1]); c.lineTo(b1[0], b1[1]); c.stroke();
        if (open < 1) { c.fillStyle = 'rgba(255,176,96,' + (.85 * (1 - open)) + ')'; c.fillRect(A[0], A[1] - 1.1, B[0] - A[0], 1.1); c.fillRect(A[0], B[1], .8, A[1] - B[1]); } }
      c.restore(); };
    at[ix.f] = () => { const run = S.ph === 'run', bx = (S.x - S.cam) * p, col = '#5a5f82';
      if (S.ph === 'out' || run) { fig('young', 'young', 0, (S._ox1 - S.cam) * p, fy, p, { m: I.people.young, col }); fig('old', 'old', 0, (S._ox2 - S.cam) * p, fy - 2, p, { m: I.people.old, col }); }
      else { S._ox1 = S.x - 176 / p; S._ox2 = S.x - 90 / p; const go = S.x > -190 && S.ph === 'walk'; fig('young', 'young', go ? S.fr + 9 : 0, bx - 176, fy, p, { m: I.people.young, col }); fig('old', 'old', go ? S.fr * .68 : 0, bx - 90, fy - 2, p, { m: I.people.old, col }); }
      /* the boy: on the lane with the others, or gone up to the lit door (S.bz) to knock */
      const bz = ease(S.bz), pb = I.K / (I.walk + (D.z - .95 - I.walk) * bz), bxs = bz > 0 ? (S.x + ((D.x0 + D.x1) / 2 * 75 - 30 - S.x) * bz - S.cam) * pb : bx, by = I.EYE * 75 * pb;
      if (S.knock >= 0) fig('boy', 'boyM', S.knock, bxs, by, pb, { m: I.people.boy, col }); else fig('boy', 'boy', S.fr, bxs, by, pb, { m: I.people.boy, col, flip: run || S.ph === 'fromDoor' }); };
    pieces('lane', 'n', S.cam, 1, { at, per: 2 * (1691 - 80) / 3.4, skip: e => e.t === 'door' || e.t === 'woman' && !(S.wom && S.doorA > .5), al: e => e.t === 'jamb' ? open : e.t === 'spill' && e.x < 800 ? .2 + .8 * open : 1 });
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createLinearGradient(0, 400, 0, 540); g.addColorStop(0, 'rgba(3,4,10,0)'); g.addColorStop(1, 'rgba(3,4,10,' + (.8 - dn * .3) + ')'); c.fillStyle = g; c.fillRect(0, 400, VW, 140);
    if (dn > 0) { c.fillStyle = 'rgba(150,160,176,' + (dn * .1) + ')'; c.fillRect(0, 0, VW, VH); }
  }
  function drawInside(S) { const im = IMG.inside; if (!im) return; c.setTransform(DPR, 0, 0, DPR, 0, 0); const e = ease(S.inT), k = 1.1 - .1 * e, w = VW * k, h = VH * k; c.drawImage(im, (VW - w) / 2 + (1 - e) * 30, (VH - h) * .6, w, h); c.fillStyle = 'rgba(2,2,6,' + (.45 * (1 - e)) + ')'; c.fillRect(0, 0, VW, VH); }
  function draw() {
    if (!st) return; c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#05060a'; c.fillRect(0, 0, VW, VH);
    if (st.ready && MAP) { if (st.scene === 'hills') drawHills(st); else if (st.scene === 'descent') drawDescent(st); else if (st.scene === 'lane') drawLane(st); else if (st.scene === 'inside') drawInside(st); }
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const a = st.ready ? fade.a : 1; if (a > 0) { c.fillStyle = 'rgba(3,4,8,' + a + ')'; c.fillRect(0, 0, VW, VH); }
  }
  function touch(sx, sy) { songPrime(); if (st && st.scene === 'hills' && st.ph === 'sheep') st.tapSheep = true; }
  function music() { if (!st || !st.ready) return null; const S = st; if (S.scene === 'hills') return S.ph === 'light' || S.ph === 'chorus' || S.ph === 'fadeL' ? null : 'xmHills'; if (S.scene === 'descent') return S.song1 ? null : 'xmHills'; if (S.scene === 'lane') return S.ph === 'out' || S.ph === 'run' ? (S.song2 ? null : 'xmStable') : 'xmTown'; return S.song2 ? null : 'xmStable'; }
  function go() { CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start(); }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card'; document.body.classList.add('playing'); document.body.classList.remove('slough');
    wordsOff = document.body.classList.contains('nowords'); document.body.classList.remove('nowords');      /* no voices are recorded for the people yet: every line is shown */
    G.opening = null; hush(); Object.assign(G, { t: 0, state: 'wait', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null }); downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null;
    st = fresh(); fade.a = 1; fade.to = 0; fade.then = null; SONG.done = {}; SONG.part = null; songSetup();
    const m = Q.get('m'); if (m === 'descent') scene('descent', 'walk'); else if (m === 'lane') { scene('lane', 'walk'); st.x = -195; } else if (m === 'stable') { scene('lane', 'walk'); st.x = 1900; st.cam = 2000; st.said.c1 = 1; st.route1 = 'knock'; } else if (m === 'inside') scene('inside', 'in'); else if (m === 'out') { scene('lane', 'out'); st.x = 2160; st.cam = 2230; st._ox1 = 2040; st._ox2 = 2100; } else scene('hills', 'intro');
    if (m === 'light') { st.walked = true; st.d = 10; st.sheep = 2; st.said.all = 1; st.ph = 'back'; }
  }
  function stop() { L.on = false; if (wordsOff) document.body.classList.add('nowords'); wordsOff = false; if (SONG.el) { try { SONG.el.pause(); } catch (e) {} } SONG.part = null; for (const k in IMG) delete IMG[k]; GLO = SHD = MSK = RIM = null; st = null; }
  window.addEventListener('pointerdown', () => { if (L.on) songPrime(); }, true);
  Object.assign(L, { dbg: () => st, go, start, stop, update, draw, touch, pick, music, next: null, words: XMAS_WORDS, tapSheep: () => { if (st) st.tapSheep = true; }, song: SONG });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
