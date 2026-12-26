/* THE CHRISTMAS BONUS LEVEL (Dec 26 2026), reached only by the hidden link ?lay=xmas: the shepherds on the hill, the walk down, the lane of Bethlehem, the stable.
   Its pictures are baked from the three approved mockup pages by sources/bonus-christmas/bake/bake-xmas.js into atlas pages (assets/xmas-<scene>-<state>-N.webp)
   and one map (assets/xmas-map.json): every piece is a face square on to us (it slides at its pace), a face lying flat (it shears about the horizon) or a face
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
  const V = 3, IMG = {}, PK = {}; let MAP = null, st = null, wordsOff = false;
  const META = { boy: { ax: 216, ground: 488, n: 34, px: 300 / 1.4, m: 1.4 }, old: { ax: 215, ground: 489, n: 23, px: 406 / 1.8, m: 1.8 }, young: { ax: 215, ground: 488, n: 37, px: 406 / 1.8, m: 1.8 },
    boyM: { ax: 216, ground: 488, n: 35 }, oldM: { ax: 261, ground: 488, n: 35 }, youngM: { ax: 260, ground: 488, n: 35 } };
  MUS.xmHills = 'xmas-carol-hills'; MUS.xmTown = 'xmas-carol-town'; MUS.xmStable = 'xmas-carol-stable'; MUSV.xmHills = .1; MUSV.xmTown = .1; MUSV.xmStable = .1;
  /* a line: its words by key; one with no recording yet is given time to be read (about 55 ms a character, 1.8 s at least) */
  const ln = (k, fn) => { const w = XMAS_WORDS[k]; return [w[0], w[1], null, fn || null, w[0] === XM_N ? 40 : Math.max(60, Math.round(w[1].length * 2.2))]; };
  const say3 = (keys, then) => talk(keys.map(k => typeof k === 'string' ? ln(k) : k), then);
  // ---------- loading: nothing is shown until a scene's pictures are in ----------
  const pic = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  async function need(scene) {
    if (!MAP) MAP = await fetch('assets/xmas-map.json?v=' + V).then(r => r.json());
    const jobs = [];
    if (scene === 'inside') { if (!IMG.inside) jobs.push(pic('assets/xmas-inside.webp?v=' + V).then(im => { IMG.inside = im; })); }
    else { const sc = scene === 'descent' ? 'hills' : scene; for (const s in MAP[sc]) { const S = MAP[sc][s]; if (scene === 'descent' && s !== 'n') continue; for (let i = 0; i < S.pages; i++) { const k = sc + '-' + s + '-' + i; if (!IMG[k]) jobs.push(pic('assets/xmas-' + k + '.webp?v=' + V).then(im => { IMG[k] = im; })); } } }
    for (const k of ['boy', 'old', 'young']) if (!PK[k]) { PK[k] = []; jobs.push(loadPack('xmas-' + k + '-walk', PK[k]).catch(() => {})); }
    if (scene === 'lane' && !PK.boyM) { PK.boyM = []; jobs.push(loadPack('xmas-boy-move', PK.boyM).catch(() => {})); }
    await Promise.all(jobs);
    if (scene === 'lane' && !MAP.lane.n.sorted) { const sp = MAP.lane.n.sp, rows = /^(near|r2|r3|tier\d+)$/, out = []; let i = 0;      /* a row's fronts go over its houses' side walls */
      while (i < sp.length) { const e = sp[i]; if (!rows.test(e.t)) { out.push(e); i++; continue; } const row = []; while (i < sp.length && sp[i].t === e.t) row.push(sp[i++]); while (i < sp.length && (sp[i].k === 's' || sp[i].k === 'g') && sp[i].t !== 'spill') out.push(sp[i++]); for (const r of row) out.push(r); }
      MAP.lane.n.sp = out; MAP.lane.n.sorted = 1; }
  }
  function free(scene) { for (const k in IMG) if (k.startsWith(scene)) { delete IMG[k]; } }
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
  let c = null, LIT = null;
  function view(Z, hz) { c.setTransform(DPR * Z, 0, 0, DPR * Z, DPR * 480, DPR * hz); }
  function pieces(scene, s, CAM, Z, o) {
    const S = MAP[scene][s], sp = S.sp, hw = 480 / Z + 4; o = o || {};
    for (let i = 0; i < sp.length; i++) { const e = sp[i]; if (o.at && o.at[i]) o.at[i]();
      if (o.skip && o.skip(e)) continue; const im = IMG[scene + '-' + s + '-' + e.pg]; if (!im) continue;
      if (e.add) c.globalCompositeOperation = 'lighter';
      if (e.k === 'f') { const x = e.x - CAM * e.p + (o.dx ? o.dx(e) : 0); if (x < hw && x + e.w > -hw) c.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h); }
      else if (e.k === 'g') { let cam = CAM - e.cam0; if (o.per && e.t === 'ground') cam = ((cam % o.per) + o.per) % o.per; const k = -cam / e.c, xa = e.x + k * (e.y - e.yv), xb = e.x + k * (e.y + e.h - e.yv); if (Math.min(xa, xb) < hw && Math.max(xa, xb) + e.w > -hw) { c.save(); c.transform(1, 0, k, 1, -k * e.yv, 0); c.drawImage(im, e.sx, e.sy, e.sw, e.sh, e.x, e.y, e.w, e.h); c.restore(); } }
      else if (e.k === 's') { const sc = (e.X - CAM) / (e.X - e.cam0); if (sc > .004) { const xa = e.x * sc, xb = (e.x + e.w) * sc; if (Math.min(xa, xb) < hw && Math.max(xa, xb) > -hw) { c.save(); c.transform(sc, 0, 0, 1, 0, 0); c.drawImage(im, e.sx, e.sy, e.sw, e.sh, e.x, e.y, e.w, e.h); c.restore(); } } }
      if (e.add) c.globalCompositeOperation = 'source-over'; }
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
    c.translate(x, y + h * .03); c.scale(o.flip ? -s : s, s); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); c.restore(); }
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  // ---------- the scenes ----------
  const HP = [[-88.8, -46, .9], [40, 12, .92], [330, 120, .97], [790, 146, 1.03]], HLEN = [0, 142, 452, 913];      /* the boy's way down the hill to the stray sheep: [world x, feet under the horizon, pace] */
  function hillAt(d) { d = clamp(d, 0, HLEN[3]); let i = 0; while (i < 2 && d > HLEN[i + 1]) i++; const t = (d - HLEN[i]) / (HLEN[i + 1] - HLEN[i]), a = HP[i], b = HP[i + 1]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  const fresh = () => ({ t: 0, scene: null, ph: '', ready: false, timer: 0, cam: 0, d: 0, fr: 0, face: 1, walked: false, L: 0, Z: 1, sheep: 0, sheepT: 0, said: {}, dawn: 0, x: 0, wom: 0, knock: -1, inT: 0, run: 0, tapSheep: false });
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
        else if (S.d <= 70) { S.ph = 'light'; S.timer = 0; G.state = 'wait'; hintOff(); } }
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
      else if (S.ph === 'knock') { S.knock += .4; if (S.knock >= 34) { S.knock = 34; if (!S.said.w) { S.said.w = 1; S.wom = 1; say3(['wom01', 'boy05', 'wom02', 'wom03', 'boy06'], () => { S.wom = 0; S.knock = -1; S.ph = 'walk'; }); } } }
      else if (S.ph === 'out') { S.dawn = Math.min(1, S.dawn + 1 / 900); if (S.timer === 80) say3(['n10', 'boy09', 'old08'], () => { S.ph = 'run'; S.timer = 0; }); }
      else if (S.ph === 'run') { S.dawn = Math.min(1, S.dawn + 1 / 900); if (w) { S.x -= 3.1; S.fr += .75; S.run++; step(13); hintOff(); } else if (!S.run) hintOn('Hold to run.'); S.moving = w;
        if (S.run > 50 && !S.said.n11) { S.said.n11 = 1; S.n11 = S.t; hintOff(); caption([ln('n11')]); }
        if (S.said.n11 && (S.t - S.n11 > 560 && !G.cap && !G.capQ.length && !SPK || S.t - S.n11 > 1100)) finish(); }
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
    if (kind === 'knock') { try { localStorage.setItem('pp-xmas-knock', home ? 'knock' : 'follow'); } catch (e) {} st.route1 = home ? 'knock' : 'follow'; if (home) { st.ph = 'knock'; st.knock = 0; G.state = 'wait'; } }
    else if (kind === 'door') { try { localStorage.setItem('pp-xmas-door', home ? 'in' : 'wait'); } catch (e) {} st.route2 = home ? 'in' : 'wait';
      say3((home ? ['jos01'] : ['mar01', 'jos01']).concat(['old06', 'old07', 'mar02']), () => { G.state = 'wait'; fadeTo(() => { scene('inside', 'in'); st.inT = 0; }); }); }
  }
  function finish() { if (G.state === 'end') return; hintOff(); songOut(); G.state = 'end'; G.ended = false; const e = document.getElementById('endc'); e.querySelector('h1').textContent = ''; const ps = e.querySelectorAll('p'); ps[0].textContent = 'They found him, just as they were told.'; if (ps[1]) ps[1].textContent = ''; const b = document.getElementById('on2'); if (b) b.style.display = 'none'; }
  // ---------- the picture ----------
  function drawHills(S) {
    const hz = 300 + (1 - S.Z) * 150, N = MAP.hills.n, I = N.info, b = hillAt(S.d), boyWalk = S.walked && S.ph !== 'light' && S.ph !== 'chorus' && S.ph !== 'fadeL' && S.ph !== 'afterS';
    const men = S.after ? 'a' : 'n', fl = .5 + .5 * Math.sin(S.t * .37) * Math.sin(S.t * .23 + 1), NAMES = ['strayA', 'strayB', 'strayC'];
    sky(I.sky, H_STOPS, hz); view(S.Z, hz); const at = {}, sp = N.sp, iLip = sp.findIndex(e => e.t === 'lip'), iFog = sp.findIndex(e => e.t === 'fog'), iMan = sp.findIndex(e => e.t === 'man');
    const boy = () => { if (boyWalk) fig('boy', 'boy', S.fr, (b[0] - S.cam) * b[2], b[1], b[2], { flip: S.face < 0, col: '#5c6184' }); };
    at[iMan] = () => { const fx = I.fire[0] - S.cam * .9, fy = I.fire[1]; c.save(); c.globalCompositeOperation = 'lighter'; glow(fx, fy - 6, 150, [255, 150, 70], .16 + .05 * fl); glow(fx, fy - 5, 16 + 3 * fl, [255, 190, 110], .85); glow(fx, fy - 9, 7, [255, 240, 200], .9); c.restore(); if (men === 'a') pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'man' || e.name === 'boy' && boyWalk }); };
    at[iLip] = () => { if (men === 'a') pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'lip' || e.man === 'boy' && boyWalk }); if (b[2] < .935) boy(); }; at[iFog] = () => { if (b[2] >= .935) boy(); };
    pieces('hills', 'n', S.cam, S.Z, { at, skip: e => e.t === 'late' || (e.t === 'man' || e.t === 'lip') && (men === 'a' || (e.name || e.man) === 'boy' && S.walked) || e.extra && e.extra !== NAMES[S.sheep], dx: e => e.extra === 'strayB' ? -ease(S.sheepT / 520) * 280 : 0 });
    if (S.L > 0) { if (!LIT) LIT = mk(VW * DPR, VH * DPR); const keep = c; c = LIT.getContext('2d'); const Ll = MAP.hills.l;
      sky(Ll.info.sky, H_STOPS, hz); view(S.Z, hz); pieces('hills', 'l', S.cam, S.Z, { skip: e => e.t === 'late' });
      const lx = (I.LT.x - S.cam) * I.LT.p, ly = -260; c.save(); c.globalCompositeOperation = 'lighter'; glow(lx, ly, 640, [255, 244, 214], .45); glow(lx, ly, 220, [255, 250, 235], .5); c.restore();
      c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createRadialGradient(480, 120, 260, 480, 200, 760); g.addColorStop(0, 'rgba(4,6,14,0)'); g.addColorStop(1, 'rgba(4,6,14,.6)'); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
      c = keep; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = S.L; c.drawImage(LIT, 0, 0); c.globalAlpha = 1; }
    if (S.after) { view(S.Z, hz); const tw = sp.find(e => e.t === 'town'); star((tw ? tw.x + tw.w / 2 : 250) - S.cam * .05, -128, Math.min(1, S.ph === 'afterS' ? S.timer / 200 : 1)); }
  }
  function drawDescent(S) {
    const N = MAP.hills.n, I = N.info, cam = S.d * 500, sc = S.d * 2600, gcol = I.ground[I.ground.length - 1][1], slope = .085, py = x => 92 + slope * x;
    sky(I.sky, H_STOPS, 300); view(1, 300); pieces('hills', 'n', cam, 1, { skip: e => !(e.t === 'stars' || e.t === 'band' || e.t === 'ground' || e.t === 'mist0' || e.t === 'mist1') });
    /* little Bethlehem on its ridge below, nearer than on the hill, a few warm chinks, the star over it */
    const tw = N.sp.find(e => e.t === 'town'); if (tw) { const im = IMG['hills-n-' + tw.pg], k = 3.1, x = 210 - S.d * 70, w = tw.w * k, h = tw.h * k; if (im) c.drawImage(im, tw.sx, tw.sy, tw.sw, tw.sh, x - w / 2, 6 - h, w, h);
      c.fillStyle = 'rgba(255,186,110,.75)'; for (const [u, v] of [[.22, .5], [.41, .62], [.58, .44], [.73, .6]]) c.fillRect(x - w / 2 + w * u, 6 - h + h * v, 1.6, 1.6); star(x + 8, -150, 1); }
    /* the hillside he walks down: a real slope falling to the right, the path a paler narrow band on it, dry stone walls and olives beside it */
    c.fillStyle = rgb(gcol.map(v => v * .8), .96); c.beginPath(); c.moveTo(-480, py(-480) - 6); c.lineTo(480, py(480) - 6); c.lineTo(480, 240); c.lineTo(-480, 240); c.fill();
    for (let i = -1; i < 12; i++) { const wx = i * 430 - sc; if (wx < -700 || wx > 700) continue; const kind = ((i % 3) + 3) % 3;
      if (kind !== 1) { c.fillStyle = rgb(gcol.map(v => v * .5)); const tx = wx + 60, ty = py(tx) - 8, r = kind ? 30 : 38; c.fillRect(tx - 3, ty - r * .9, 6, r * .9); for (const [ox, oy, rr] of [[0, -1.25, .62], [-.55, -1.0, .5], [.55, -1.05, .52], [-.2, -1.6, .42], [.3, -1.55, .4]]) { c.beginPath(); c.ellipse(tx + ox * r, ty + oy * r, rr * r * 1.15, rr * r * .8, 0, 0, 7); c.fill(); } }
      c.strokeStyle = rgb(gcol.map(v => v * 1.25), .8); c.lineWidth = 5; c.beginPath(); c.moveTo(wx - 150, py(wx - 150) + 34); c.lineTo(wx + 70, py(wx + 70) + 34); c.stroke(); c.strokeStyle = rgb(gcol.map(v => v * .55), .9); c.lineWidth = 2; c.beginPath(); c.moveTo(wx - 150, py(wx - 150) + 38); c.lineTo(wx + 70, py(wx + 70) + 38); c.stroke(); }
    c.strokeStyle = rgb(mixc(gcol, I.sky[3], .55), .55); c.lineWidth = 9; c.beginPath(); c.moveTo(-480, py(-480)); c.lineTo(480, py(480)); c.stroke();
    for (const [who, x] of [['young', -250], ['old', -160], ['boy', -60]]) fig(who, who, S.d > 0 ? S.fr * (who === 'old' ? .68 : 1) + (who === 'young' ? 9 : 0) : 0, x, py(x), 1, { col: '#70759a' });
  }
  function drawLane(S) {
    const N = MAP.lane.n, I = N.info, p = I.K / I.walk, fy = I.EYE * 75 * p, dn = ease(S.dawn), grey = [[58, 66, 84], [86, 96, 112], [128, 136, 146], [168, 170, 168]];
    sky(I.sky.map((s, i) => mixc(s, grey[i], dn * .8)).concat([mixc(I.sky[3], grey[3], dn * .8)]), L_STOPS, 304); view(1, 300);
    const sp = N.sp, iD = sp.findIndex(e => e.t === 'dust'); let iF = sp.length; for (let i = iD + 1; i < sp.length; i++) if (sp[i].k === 'f' && sp[i].p > p + .01) { iF = i; break; }
    const SXc = (I.stable.x0 + I.stable.w / 2) * 75, sd = (SXc - S.cam) * (I.K / I.stable.z0), at = {}, iT = sp.findIndex(e => /^tier/.test(e.t));
    at[iT] = () => star(I.star.reach * Math.tanh(sd / I.star.reach), I.star.y - 300, 1 - dn * .85);
    at[iF] = () => { const mv = S.moving, run = S.ph === 'run', bx = (S.x - S.cam) * p, col = '#666b8e';
      if (S.ph === 'out' || run) { fig('young', 'young', 0, (S._ox1 - S.cam) * p, fy, p, { m: I.people.young, col }); fig('old', 'old', 0, (S._ox2 - S.cam) * p, fy - 2, p, { m: I.people.old, col }); }
      else { S._ox1 = S.x - 176 / p; S._ox2 = S.x - 90 / p; fig('young', 'young', S.x > -190 ? S.fr + 9 : 0, bx - 176, fy, p, { m: I.people.young, col }); fig('old', 'old', S.x > -190 ? S.fr * .68 : 0, bx - 90, fy - 2, p, { m: I.people.old, col }); }
      if (S.knock >= 0) fig('boy', 'boyM', S.knock, bx, fy, p, { m: I.people.boy, col }); else fig('boy', 'boy', S.fr, bx, fy, p, { m: I.people.boy, col, flip: run }); };
    pieces('lane', 'n', S.cam, 1, { at, per: 2 * (1691 - 80) / 3.4, skip: e => e.t === 'woman' && !S.wom });
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createLinearGradient(0, 430, 0, 540); g.addColorStop(0, 'rgba(3,4,10,0)'); g.addColorStop(1, 'rgba(3,4,10,.55)'); c.fillStyle = g; c.fillRect(0, 430, VW, 110);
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
    if (m === 'light') { st.walked = true; st.d = 80; st.sheep = 2; st.said.all = 1; st.ph = 'back'; }
  }
  function stop() { L.on = false; if (wordsOff) document.body.classList.add('nowords'); wordsOff = false; if (SONG.el) { try { SONG.el.pause(); } catch (e) {} } SONG.part = null; for (const k in IMG) delete IMG[k]; LIT = null; st = null; }
  window.addEventListener('pointerdown', () => { if (L.on) songPrime(); }, true);
  Object.assign(L, { dbg: () => st, go, start, stop, update, draw, touch, pick, music, next: null, words: XMAS_WORDS, tapSheep: () => { if (st) st.tapSheep = true; }, song: SONG });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
