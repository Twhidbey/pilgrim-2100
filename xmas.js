/* THE CHRISTMAS BONUS LEVEL (Dec 26 2026), reached only by the hidden link ?lay=xmas: the shepherds on the hill, the walk down, the lane of Bethlehem, the stable.
   Its pictures are baked from the three approved mockup pages by sources/bonus-christmas/bake/bake-xmas.js into atlas pages (assets/xmas-<scene>-<state>-N.webp)
   and one map (assets/xmas-map.json; a second atlas, assets/xmas-extra.webp, by bake/bake-extra.py: the walk down's repeating ground, the plants, the lit room's things): every piece is a face square on to us (it slides at its pace), a face lying flat (it shears about the horizon) or a face
   running back (it is drawn out about the vanishing point), so each is redrawn from any camera with one drawImage and the side walls turn as he walks.
   The child steers THE BOY. The narrator reads Luke 2:8-20 (the English Standard Version; its notice is on the end card) over the scene as it goes on (he never stops the child; see seq); his recordings are in assets/voice under the usual names.
   The owner's own song (never in the game's files): ?lay=xmas&song=1 shows a small control to choose a file, kept in this browser only (IndexedDB);
   &from=..&to=.. its first part (the walk down; 0 to 58 s when not given), &from2=..&to2=.. its second (the stable; 90 to 150), &kneel=.. the song's second at
   which they kneel at the manger (120); &song=0 forgets the song and the numbers. */
const XM_N = 'Narrator', XM_O = 'Old shepherd', XM_Y = 'Shepherd', XM_B = 'Boy', XM_W = 'Woman', XM_J = 'Joseph', XM_M = 'Mary';
const XMAS_WORDS = {
  n01: [XM_N, 'And in the same region there were shepherds out in the field, keeping watch over their flock by night.'],
  n02: [XM_N, 'And an angel of the Lord appeared to them, and the glory of the Lord shone around them, and they were filled with great fear.'],
  n03: [XM_N, 'And the angel said to them, Fear not, for behold, I bring you good news of great joy that will be for all the people. For unto you is born this day in the city of David a Savior, who is Christ the Lord. And this will be a sign for you: you will find a baby wrapped in swaddling cloths and lying in a manger.'],
  n06: [XM_N, 'And suddenly there was with the angel a multitude of the heavenly host praising God and saying, Glory to God in the highest, and on earth peace among those with whom he is pleased!'],
  n07: [XM_N, 'When the angels went away from them into heaven, the shepherds said to one another, Let us go over to Bethlehem and see this thing that has happened, which the Lord has made known to us.'],
  n08: [XM_N, 'And they went with haste and found Mary and Joseph, and the baby lying in a manger.'],
  n09: [XM_N, 'But Mary treasured up all these things, pondering them in her heart.'],
  n10: [XM_N, 'And when they saw it, they made known the saying that had been told them concerning this child. And all who heard it wondered at what the shepherds told them.'],
  n11: [XM_N, 'And the shepherds returned, glorifying and praising God for all they had heard and seen, as it had been told them.'],
  old01: [XM_O, 'All there?'], boy01: [XM_B, 'All there.'], boy02: [XM_B, "It's cold."], old02: [XM_O, 'It is always cold before morning. Sit.'],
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
  const V = 12, IMG = {}, PK = {}, RX = { boy: null, old: null, young: null, watch: null }, CH = { p: null, b: null, done: false }; let MAP = null, ST = null, st = null, wordsOff = false;
  const META = { boy: { ax: 216, ground: 488, n: 34, px: 300 / 1.4, m: 1.4 }, old: { ax: 216, ground: 489, n: 46, px: 406 / 1.8, m: 1.8 }, young: { ax: 215, ground: 488, n: 37, px: 406 / 1.8, m: 1.8 },
    boyM: { ax: 216, ground: 488, n: 35 }, oldM: { ax: 261, ground: 488, n: 35 }, youngM: { ax: 260, ground: 488, n: 35 } };
  /* NO GLIDING (owner: "when they walk they kinda glide"): a walker's picture is chosen by HOW FAR he has gone, never by the clock. STRIDE: the ground (units, at his pack's own height) his
     planted foot covers in one picture of his walk, measured on the packs (the boy 6.0 px, the young man 6.4, the old man 4.8; his walk is xmas-old-walk2, a whole stride of 46 pictures);
     wf: the picture for a distance walked, for a man drawn m metres tall. WSP: the ground a tick when they walk (about a metre a second), RSP: when the boy runs. */
  const STRIDE = { boy: 2.10, young: 2.13, old: 1.60 }, WSP = 1.2, LSP = 1.25, RSP = 2.3, wf = (who, d, m) => d / (STRIDE[who] * (m || META[who].m) / META[who].m);
  MUS.xmHills = 'xmas-carol-hills'; MUS.xmTown = 'xmas-carol-town'; MUS.xmStable = 'xmas-carol-stable'; MUSV.xmHills = .1; MUSV.xmTown = .1; MUSV.xmStable = .1;
  /* THE LINES (third pass, owner: "feels too slow"): every line of the level, the narrator's too, is said as words at the foot of the picture while the scene goes on; NOTHING here stops the child.
     One line at a time, in the order asked (a line never starts over another voice). A line's time on the screen is its RECORDING'S OWN LENGTH (the engine sets G.capEnd when it starts) and then GAP;
     a line with no recording (the Boy's, or one not recorded yet) gets a reading time from its length. Nothing else may depend on how long a passage is: new recordings and new texts drop in. */
  const GAP = 15, READ = 2.7, HAS = {}, SEQ = { q: [], cur: null };
  function seq(keys, then) { keys.forEach((k, i) => { const o = typeof k === 'string' ? { k } : { k: k[0], fn: k[1] }; if (i === keys.length - 1 && then) o.then = then; SEQ.q.push(o); }); if (!keys.length && then) then(); }
  const seqBusy = () => !!(SEQ.cur || SEQ.q.length);
  function seqTick() {
    const u = SEQ.cur;
    if (u) { if (!u.shown) { if (G.capQ.length) return; u.shown = G.t; }
      const w = XMAS_WORDS[u.k], voiced = w[0] !== XM_B && HAS[u.k] !== false && !!AC; let end;
      if (voiced && isFinite(G.capEnd)) end = G.capEnd + GAP; else if (voiced && G.t - u.shown < 300) return; else end = u.shown + Math.max(60, Math.round(w[1].length * READ)) + GAP;
      if (L.quick && G.t - u.shown > 12) { end = 0; hush(); }      /* for the playtest only: lines cut short */
      if (G.t < end) return; SEQ.cur = null; if (u.then) u.then(); }
    if (SEQ.cur) return; const n = SEQ.q.shift();
    if (!n) { if (u && G.cap > 40) G.cap = 40; return; }
    SEQ.cur = n; n.shown = 0; G.capEnd = Math.min(G.capEnd || 0, G.t - 13); const w = XMAS_WORDS[n.k]; caption([[w[0], w[1]]]); if (n.fn) n.fn();
  }
  function voices() { if (voices.done) return; voices.done = 1; for (const k in XMAS_WORDS) { const w = XMAS_WORDS[k]; if (w[0] === XM_B) { HAS[k] = false; continue; } try { vox(w[0], w[1]).raw.then(r => { HAS[k] = !!r; }); } catch (e) {} } }
  // ---------- loading: nothing is shown until a scene's pictures are in ----------
  const pic = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  async function need(scene) {
    const jobs = [];
    voices();
    if (!MAP) { MAP = await fetch('assets/xmas-map.json?v=' + V).then(r => r.json()); const I = MAP.hills.n.info, mb = I.men.find(m => m.k === 'boy'), top = x => { const f = clamp((x - I.kx) / I.kw, 0, .9999) * 60, i = f | 0; return I.ky + I.kh * (I.CR[i] + (I.CR[i + 1] - I.CR[i]) * (f - i)); };
      HP[0] = [mb.x / .9, mb.y - 3, .9]; HWAY.forEach(([dx, dy, p], i) => { HP[i + 1] = [(mb.x + dx) / p, top(mb.x + dx) + dy, p]; }); for (let i = 1; i < 4; i++) HLEN[i] = HLEN[i - 1] + Math.hypot(HP[i][0] * HP[i][2] - HP[i - 1][0] * HP[i - 1][2], HP[i][1] - HP[i - 1][1]); }
    if (scene === 'hills') { if (!CH.p) CH.p = fetch('assets/sfx/xmas-hallelujah.mp3?v=' + V).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null).then(b => { CH.b = b; CH.done = true; return b; });
      if (!IMG['hills-fire']) jobs.push(pic('assets/xmas-fire.webp?v=' + V).then(im => { IMG['hills-fire'] = im; }));
      for (const k in RX) if (!RX[k]) { RX[k] = []; jobs.push(loadPack('xmas-' + k + '-react', RX[k]).catch(() => {})); } }      /* THE HOOK for the men's animated reaction to the light: see react() */
    if ((scene === 'descent' || scene === 'lane') && !IMG.extra) jobs.push(pic('assets/xmas-extra.webp?v=' + V).then(im => { IMG.extra = im; }));
    if (scene === 'inside') { delete IMG.extra; delete PK.boyM; for (const k in IMG) if (k.startsWith('lane')) delete IMG[k];      /* the lane's pictures are let go while they are in the stable, and fetched again in the dark on the way out */
      if (!ST) jobs.push(fetch('assets/xmas-stable.json?v=' + V).then(r => r.json()).then(j => { ST = j; }));
      for (const [k, f] of [['stRoom', 'room'], ['stParts', 'parts'], ['stTop', 'top']]) if (!IMG[k]) jobs.push(pic('assets/xmas-stable-' + f + '.webp?v=' + V).then(im => { IMG[k] = im; }));
      for (const [k, f] of [['boy', 'boy-kneel'], ['old', 'old-kneel'], ['young', 'young-kneel'], ['mary', 'mary-idle'], ['joseph', 'joseph-idle'], ['ox', 'ox-idle'], ['donkey', 'donkey-idle']]) if (!PK['st_' + k]) { const a = PK['st_' + k] = []; jobs.push(loadPack('xmas-' + f, a).catch(() => {})); } }
    else { const sc = scene === 'descent' ? 'hills' : scene; for (const s in MAP[sc]) { const S = MAP[sc][s]; if (scene === 'descent' && s !== 'n') continue; for (let i = 0; i < S.pages; i++) { const k = sc + '-' + s + '-' + i; if (!IMG[k]) jobs.push(pic('assets/xmas-' + k + '.webp?v=' + V).then(im => { IMG[k] = im; })); } } }
    for (const k of ['boy', 'old', 'young']) if (!PK[k]) { PK[k] = []; jobs.push(loadPack('xmas-' + k + (k === 'old' ? '-walk2' : '-walk'), PK[k]).catch(() => {})); }
    if (scene === 'lane' && !PK.boyM) { PK.boyM = []; jobs.push(loadPack('xmas-boy-move', PK.boyM).catch(() => {})); }
    await Promise.all(jobs);
    if (scene === 'lane' && !MAP.lane.n.sorted) { const sp = MAP.lane.n.sp, rows = /^(near|r2|r3|tier\d+)$/, out = []; let i = 0;      /* a row's fronts go over its houses' side walls */
      while (i < sp.length) { const e = sp[i]; if (!rows.test(e.t)) { out.push(e); i++; continue; } const row = []; while (i < sp.length && sp[i].t === e.t) row.push(sp[i++]); while (i < sp.length && (sp[i].k === 's' || sp[i].k === 'g') && sp[i].t !== 'spill') out.push(sp[i++]); for (const r of row) out.push(r); }
      MAP.lane.n.sp = out; MAP.lane.n.sorted = 1; }
  }
  function free(scene) { for (const k in IMG) if (k.startsWith(scene)) { delete IMG[k]; } if (scene === 'hills') { GLO = SHD = MSK = RIM = null; for (const k in RX) RX[k] = null; } if (scene === 'st') for (const k in PK) if (k.startsWith('st_')) delete PK[k]; }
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
  /* THE START SCREEN ASKS FOR THE SONG (build 975, owner: "Can we have game ask for song at beginning then just look normal - no menu like pilgrim 2100 - basically a separate
     level distinct from 2100"): on the link's dark "Touch to begin" screen, one quiet line to choose a song from the device (kept there, never sent anywhere); a touch anywhere
     else begins, with the song or without. In play: no menu button, no Bible, no slip (body.xmas). The small box of the song's seconds shows only with &song=1. */
  function songAsk() {
    if (Q.get('lay') !== 'xmas' || navigator.webdriver || document.getElementById('xmstart')) return; document.title = 'The Christmas Story'; document.documentElement.classList.add('xmlink');
    const css = document.createElement('style'); css.textContent = 'body.xmas #ribbon,body.xmas #trBook,body.xmas #trRoll,body.xmas #trWhistle,body.xmas #trLantern,body.xmas #trLetter,body.xmas #snd,body.xmas #autoWalk{display:none!important}html.linked.xmlink #sub{visibility:hidden}#xmstart{position:fixed;left:0;right:0;top:38%;z-index:70;text-align:center;font:italic clamp(15px,2.4vw,22px) Georgia,serif;color:#cfc7b4}#xmstart label{display:inline-block;padding:.7em 1.2em;border:1px solid rgba(207,199,180,.4);border-radius:2em;cursor:pointer}#xmstart input{display:none}#xmstart p{margin:.9em 0 0;font-size:.8em;opacity:.7}'; document.head.appendChild(css);
    const d = document.createElement('div'); d.id = 'xmstart'; d.innerHTML = '<label><span>Choose your song</span><input type="file" accept="audio/*"></label><p></p>'; document.body.appendChild(d);
    const lab = d.querySelector('span'), note = d.querySelector('p'), has = () => { lab.textContent = 'Choose another song'; note.textContent = 'Your song is kept on this device. Touch anywhere to begin.'; };
    note.textContent = 'or touch anywhere to begin without one'; songGet().then(b => { if (b) has(); });
    d.querySelector('input').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; songPut(f).then(() => { SONG.blob = f; SONG.el = null; has(); }); });
  }
  songAsk();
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
  let FC = null; const SINK = .055;      /* his feet this much of his height into the ground (never floating) */
  /* a picture taken part of the way (a) to one dark colour, on the scratch canvas, its own shape and soft edge kept (no pale rim): used at once by the caller */
  function shade(im, a) { if (!FC) FC = mk(520, 502); const q = FC.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(9,8,13,' + a + ')'; q.fillRect(0, 0, 520, 502); q.globalCompositeOperation = 'source-over'; return FC; }
  function fig(who, pack, i, x, y, p, o) { const pk = PK[pack], me = META[pack], b = META[who]; o = o || {}; if (!pk || !pk.ready) return; const im = pk[((i | 0) % me.n + me.n) % me.n]; if (!im) return;
    if (!FC) FC = mk(520, 502); const q = FC.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = o.col || '#6c7196'; q.fillRect(0, 0, 520, 502); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-over';
    const s = 75 * p / b.px * ((o.m || b.m) / b.m), h = (o.m || b.m) * 75 * p;
    c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y + 1, h * .17, h * .022, 0, 0, 7); c.fill();
    c.translate(x, y + h * (o.sink == null ? SINK : o.sink)); c.scale(o.flip ? -s : s, s); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); if (o.lift) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, o.lift); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); } c.restore(); }
  /* the same figure as a flat shape on another canvas (his shadow), with the transform already set there */
  function figShape(q, who, pack, i, x, y, p, o) { const pk = PK[pack], me = META[pack], b = META[who]; o = o || {}; if (!pk || !pk.ready) return; const im = pk[((i | 0) % me.n + me.n) % me.n]; if (!im) return; const s = 75 * p / b.px * ((o.m || b.m) / b.m), h = (o.m || b.m) * 75 * p; q.translate(x, y + h * SINK); q.scale(o.flip ? -s : s, s); q.drawImage(im, -me.ax, -me.ground); }
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  // ---------- the scenes ----------
  /* THE HIGHER CAMERA (Dec 27 2026; owner: "Maybe camera higher", "If camera is even higher we can see fields spread out in back ground with dots of sheep in the distance - more epic Frame", "Build it in"):
     the eye is 2.2 m above the hilltop, so the men sit below the horizon, against the valley of fields and its mist. HILL_HZ: the horizon's place down the 540 frame (60%); HILL_Z: the frame's size by the
     fire, HILL_ZL: drawn back in the great light. The hills' pictures are baked from that eye (hills-layers.html?high=1); do not bring back the eye-level frame with the men against the sky. */
  const HILL_HZ = 324, HILL_Z = .8, HILL_ZL = .68, VAL_DIM = .55;
  /* THE VALLEY IS DARK AT NIGHT TOO (owner, of the higher camera: "The ground beyond and below should be dark too"): the valley beyond and below the hilltop (the pieces marked v) is taken VAL_NIGHT
     of the way to a night blue-black as it is drawn, by the fire and on the walk down alike, and its mist far more (it must never read as a pale lake of water); the far ridges and the sky stay as they are */
  const VAL_NIGHT = .62, VAL_COL = '6,9,22', VAL_MIST = (1 - VAL_NIGHT) * .5;
  function valNight(k) { const g = c.createLinearGradient(0, -15, 0, -3); g.addColorStop(0, 'rgba(' + VAL_COL + ',0)'); g.addColorStop(1, 'rgba(' + VAL_COL + ',' + VAL_NIGHT * k + ')'); c.fillStyle = g; c.fillRect(-900, -15, 1800, 12.5); c.fillStyle = 'rgba(' + VAL_COL + ',' + VAL_NIGHT * k + ')'; c.fillRect(-900, -3, 1800, 700); }
  /* the boy's way off the hill from his place by the fire, to the right along its near face, in front of the others: HWAY [units right of his place, feet under the hill's crest there, pace]; HP is worked out from it and the baked hill (need): [world x, feet under the horizon, pace] */
  const HWAY = [[55, 15, .925], [240, 30, .945], [700, 62, .97]], HP = [[-88.8, 150, .9], [0, 0, .925], [0, 0, .945], [0, 0, .97]], HLEN = [0, 60, 250, 720];
  function hillAt(d) { d = clamp(d, 0, HLEN[3]); let i = 0; while (i < 2 && d > HLEN[i + 1]) i++; const t = (d - HLEN[i]) / (HLEN[i + 1] - HLEN[i]), a = HP[i], b = HP[i + 1]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  const fresh = () => ({ t: 0, scene: null, ph: '', ready: false, timer: 0, cam: 0, d: 0, fr: 0, face: 1, walked: false, L: 0, Z: HILL_Z, rt: 0, up: 0, said: {}, dawn: 0, x: 0, wom: 0, doorA: 0, bz: 0, knock: -1, inT: 0, run: 0, wd: 0, bw: 0, mk: -1, bs: -1, bk: -1 });
  /* the third pass's times, each in ticks (60 a second): a hand-over between scenes is about a quarter second down to the dark and a quarter up; the great light comes and goes in two seconds */
  const FADE = .07, LIGHT_UP = 120, LIGHT_DOWN = 120, DESCENT = 900, DOOR_T = 100, LANE_CUT = [600, 1380];      /* LANE_CUT: the lane is long, so between these two places it dips to the dark for half a second and he is further on (null: he walks it all) */
  const fade = { a: 1, to: 0, then: null, sp: .05 };
  function fadeTo(then, sp) { fade.to = 1; fade.then = then; fade.sp = sp || FADE; }
  function fadeTick() { if (fade.a < fade.to) { fade.a = Math.min(fade.to, fade.a + fade.sp); if (fade.a >= 1 && fade.then) { const f = fade.then; fade.then = null; f(); } } else if (fade.a > fade.to && st.ready) fade.a = Math.max(fade.to, fade.a - fade.sp); }
  function scene(name, ph) { const old = st.scene; chorusOut(); st.ready = false; st.scene = name; st.ph = ph; st.timer = 0; G.state = 'wait'; hintOff();
    need(name).then(() => { if (!st || st.scene !== name) return; if (old === 'descent' && name === 'lane') free('hills'); if (old === 'inside') free('st'); st.ready = true; fade.to = 0; }); }
  const want = () => G.state === 'play' && (keys.r || held());
  function hintOn(txt) { if (G.state === 'play' && G.hint !== 'xm' + txt && !G.cap && !G.capQ.length) hint('xm' + txt, txt); }
  function hintOff() { if (G.hint && String(G.hint).startsWith('xm')) clearHint(G.hint); }
  function step(k) { if (st.t % k === 0 && audio()) stepOn('dirt', L1_STEP * .5); }
  function update() {
    if (!L.on || !st) return; st.t++; G.capGo = true; fadeTick(); songTick(); seqTick(); if (!st.ready) return; st.timer++;
    const w = want(), S = st;
    if (S.scene === 'hills') {
      /* the hills open on the fire: the narrator's first passage and the few words by the fire, then the light at once. No errand before it (owner: "the going down and getting sheep thing unnecessary": do not bring back) */
      if (S.ph === 'intro') { if (S.timer > 30) { S.ph = 'fire'; seq(['n01', 'old01', 'boy01', 'boy02', 'old02'], () => { if (S.ph === 'fire') { S.ph = 'light'; S.timer = 0; } }); } }
      else if (S.ph === 'light') { S.L = ease(S.timer / LIGHT_UP); if (S.timer === 30) seq(['n02', ['n03', chorusIn], 'n06'], () => { S.ph = 'chorus'; S.timer = 0; chorus(); }); }
      else if (S.ph === 'chorus') { S.L = 1; if (S.timer > (S.chorusLen || 45)) { S.ph = 'fadeL'; S.timer = 0; chorusOut(); seq(['n07', 'boy03', 'old03', 'old04']); } }
      else if (S.ph === 'fadeL') { S.L = 1 - ease(S.timer / LIGHT_DOWN); if (S.timer >= LIGHT_DOWN) { S.L = 0; S.ph = 'leave'; S.after = true; S.d = 0; S.face = 1; S.timer = 0; G.state = 'play'; } }
      else if (S.ph === 'leave') { if (w) { S.walked = true; S.d += WSP; S.wd += WSP / hillAt(S.d)[2]; step(30); hintOff(); } else if (!S.walked) hintOn('Hold to walk.'); if (S.walked) S.up = Math.min(1, S.up + 1 / 18); if (S.d > 200 && !S.gone) { S.gone = 1; hintOff(); fadeTo(() => { scene('descent', 'walk'); S.d = 0; }); } }
      if (S.ph === 'light' || S.ph === 'chorus' || S.ph === 'fadeL' || S.after) S.rt++;
      S.Z = HILL_Z - (HILL_Z - HILL_ZL) * S.L; const b = hillAt(S.d); const tc = clamp(b[0] + 80 / b[2], 0, 540) * (1 - S.L); S.cam += (tc - S.cam) * .05;
    } else if (S.scene === 'descent') {
      /* without the owner's song the walk down is about 15 s, and a shorter way (drawDescent), never quicker legs; with the song it is as long as its first part. If lines are still to be said at its end they walk on a little (the ground repeats) */
      const T = SONG.el ? Math.max(1500, (part(1).to - part(1).from - 5) * 60) : DESCENT; S.long = T > 1600; S.way = T * WSP;      /* the way is as long as its time at a walking pace: the ground and its trees come round again */
      if (S.ph === 'walk') { if (S.timer === 2) { if (songPlay(1)) S.song1 = 1; G.state = 'play'; }
        if (w && S.d < (seqBusy() ? 1.6 : 1)) { S.d += 1 / T; step(30); hintOff(); S.dw = 1; } else if (!S.dw) hintOn('Hold to walk.');
        for (const [at, k] of [[.14, 'boy04'], [.3, 'yng02'], [.46, 'old05']]) if (S.d > at && !S.said[k]) { S.said[k] = 1; seq([k]); }
        if (S.d >= 1 && !seqBusy() && !S.gone2) { if (songOn() && !S.outAt) { S.outAt = S.timer; songOut(); } if (!songOn() || S.timer - S.outAt > 250) { S.gone2 = 1; fadeTo(() => { scene('lane', 'walk'); S.x = -60; S.cam = 135; }); } } }
    } else if (S.scene === 'lane') {
      const D = MAP.lane.n.info, SX = (D.stable.x0 + (D.stable.door.u0 + D.stable.door.u1) / 2) * 75, DX = (D.door.x0 + D.door.x1) / 2 * 75;
      if (S.ph === 'walk') { if (S.timer === 2) G.state = 'play'; let moving = false;
        if (w && S.x < SX - 70) { S.x += LSP; S.wd += LSP; moving = true; step(28); hintOff(); } S.moving = moving;
        if (S.x > DX - 60 && !S.said.c1) { S.said.c1 = 1; L.asking = 'knock'; offer('xmas', 'Knock at the lit door.', 'Follow the others.'); }
        if (LANE_CUT && S.x > LANE_CUT[0] && S.x < LANE_CUT[1] && !S.cut) { S.cut = 1; fadeTo(() => { const dx = LANE_CUT[1] - S.x; S.x += dx; S.cam += dx; fade.to = 0; }); }
        if (S.route1 === 'follow') { if (S.x > 420 && !S.said.y3) { S.said.y3 = 1; seq(['yng03']); } if (S.x > 1420 && !S.said.b7) { S.said.b7 = 1; seq([['boy07', cry]]); } }
        if (S.x > 1500 && !S.said.n8) { S.said.n8 = 1; seq(['n08'], () => { S.said.n8 = 2; }); }      /* read as they come to the stable, never a stop */
        if (S.x >= SX - 70 && S.said.n8 === 2 && !seqBusy() && !S.said.c2 && G.state === 'play') { S.said.c2 = 1; L.asking = 'door'; offer('xmas', 'Go in.', 'Wait at the door.'); } }
      else if (S.ph === 'toDoor') { S.bz = Math.min(1, S.bz + 1 / DOOR_T); S.bw += S.bzd / DOOR_T; step(28); if (S.bz >= 1) { S.ph = 'knock'; S.knock = 0; S.timer = 0; } }      /* the boy WALKS to the door before he knocks */
      else if (S.ph === 'knock') { S.knock = Math.min(34, S.knock + .5); if (S.knock >= 34 && !S.said.w) { S.said.w = 1; S.wom = 1; S.timer = 0; }      /* the door swings in, then she speaks; he turns to go as he thanks her and it shuts */
        if (S.said.w === 1 && S.timer >= 24) { S.said.w = 2; seq(['wom01', 'boy05', 'wom02', 'wom03', ['boy06', () => { S.wom = 0; S.knock = -1; S.ph = 'fromDoor'; }]]); } }
      else if (S.ph === 'fromDoor') { S.bz = Math.max(0, S.bz - 1 / DOOR_T); S.bw += S.bzd / DOOR_T; step(28); if (S.bz <= 0) { S.ph = 'walk'; S.timer = 3; G.state = 'play'; } }
      /* the grey morning: the narrator reads while the boy may already start back along the lane; at "Then run, boy." he runs, and the end card comes soon after the last passage */
      else if (S.ph === 'out') { S.dawn = Math.min(1, S.dawn + 1 / 420); if (S.timer === 2) G.state = 'play'; if (S.timer === 20) seq(['n10', 'boy09', 'old08'], () => { S.ph = 'run'; }); if (w) { S.x -= LSP; S.wd += LSP; S.outW = 1; step(28); } S.moving = w; }
      else if (S.ph === 'run') { S.dawn = Math.min(1, S.dawn + 1 / 420); if (w) { S.x -= RSP; S.wd += RSP; S.run++; step(15); hintOff(); } else if (!S.run) hintOn('Hold to run.'); S.moving = w;
        if (S.run > 20 && !S.said.n11) { S.said.n11 = 1; S.n11 = S.t; hintOff(); seq(['n11'], () => { S.endAt = S.t + 30; }); }
        if (S.endAt && S.t >= S.endAt || S.said.n11 && S.t - S.n11 > 1500) finish(); }
      S.doorA = clamp(S.doorA + (S.wom ? 1 : -1) / 42, 0, 1);      /* the door's leaf swings in over about .7 s, and shut again after her last word */
      const tc = clamp(S.x + 195, 0, SX); S.cam += (tc - S.cam) * (S.ph === 'run' ? .08 : .06);
    } else if (S.scene === 'inside') {
      /* THE WALK IN (owner: "when they reach the stable they should walk in a kneel and assume the positions they are in"; "stand a moment then kneel"): the three are just inside, at the left in the dark.
         The child holds: the boy walks to the manger (S.inT 0 to .7, over STB.walk ticks of holding) and the two men come with him, their own steps played by how far he has come. As he gets there
         the men kneel (S.mk, their clip's own time) and he STANDS looking down (S.bs), then kneels (S.bk).
         WITHOUT a song: he stands STB.stand ticks, then kneels; the three lines are said over it, and the scene moves on after the last of them.
         WITH the owner's song (its timings stand): its second part plays from the moment the inside is shown; the people's words before the kneel, the narrator after, in the quiet; the boy's kneel
         STARTS STB.kneel ticks before the song's own moment (kneel), so that he is down at it; the scene stays until the part has faded */
      if (S.mk >= 0) S.mk++; if (S.bs >= 0) S.bs++; if (S.bk >= 0) S.bk++;
      if (S.ph === 'in') { if (S.timer === 2) { G.state = 'play'; S.song2 = songPlay(2); } if (w) { S.inT = Math.min(.7, S.inT + .7 / STB.walk); step(34); hintOff(); } else if (S.inT < .05) hintOn('Hold to walk.');
        if (S.inT >= .7) { S.ph = S.song2 ? 'near' : 'kneel'; S.timer = 0; S.mk = 0; S.bs = 0; G.state = 'wait'; hintOff(); if (!S.song2) seq(['boy08', 'mar03', 'n09'], () => { S.said.done = 1; }); } }
      else if (S.ph === 'near') { if (S.timer === 40) seq(['boy08', 'mar03'], () => { S.said.small = 1; }); if (S.said.small && (!songOn() || songAt() >= num('kneel') - STB.kneel / 60)) { S.ph = 'kneel'; S.timer = 0; } }
      else if (S.ph === 'kneel') { const lead = S.song2 ? 0 : STB.stand, KN = lead + (S.song2 ? 200 : STB.kneel + 20); if (S.timer >= lead && S.bk < 0) S.bk = 0; S.inT = .7 + .3 * ease(S.timer / KN); if (S.timer >= KN) { S.ph = 'still'; S.timer = 0; } }
      else if (S.ph === 'still') { if (S.song2 && S.timer === 50) seq(['n09'], () => { S.said.done = 1; }); if (S.said.done) { S.ph = 'hold'; S.timer = 0; } }
      else if (S.ph === 'hold') { if (S.timer > (S.song2 ? 200 : 30) && !songOn() && !S.gone3) { S.gone3 = 1; fadeTo(() => { scene('lane', 'out'); S.dawn = 0; }, S.song2 ? .012 : 0); } }
    }
  }
  /* the Hallelujah chorus: its hook; silent until a recording we may use is put at assets/sfx/xmas-hallelujah.mp3 (asked for with the hills' pictures: with none, the light holds under a second and goes) */
  /* build 972 (owner: the "Fear not" to be the Hallelujah chorus): it comes in soft under the narrator as he reads "Fear not" (chorusIn), swells when he has done (chorus), holds ten seconds, and goes with the light (chorusOut) */
  function chorusIn() { if (CH.s || !CH.p) return; CH.p.then(b => { if (!b || !audio() || !st || CH.s) return; AC.decodeAudioData(b.slice(0), buf => { if (!st || CH.s || (st.ph !== 'light' && st.ph !== 'chorus')) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; g.gain.value = st.ph === 'chorus' ? .55 : .13; s.connect(g); g.connect(OUT); s.start(); CH.s = s; CH.g = g; s.onended = () => { if (CH.s === s) CH.s = CH.g = null; }; }, () => {}); }); }
  function chorus() { st.chorusLen = CH.done && !CH.b ? 45 : 600; if (CH.g) { try { const t = AC.currentTime; CH.g.gain.cancelScheduledValues(t); CH.g.gain.setValueAtTime(CH.g.gain.value, t); CH.g.gain.linearRampToValueAtTime(.55, t + 1.5); } catch (e) {} } else chorusIn(); }
  function chorusOut() { const s = CH.s, g = CH.g; CH.s = CH.g = null; if (!s) return; try { const t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 2.2); s.stop(t + 2.3); } catch (e) {} }
  /* a baby's far cry: two thin falling notes, high enough for a phone */
  function cry() { if (!audio()) return; try { for (const [d, f] of [[0, 620], [.55, 560]]) { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + d; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * .8, t + .4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.018, t + .08); g.gain.linearRampToValueAtTime(0, t + .45); o.connect(g); g.connect(OUT); o.start(t); o.stop(t + .5); } } catch (e) {} }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking'); G.state = 'play'; downs.clear(); keys.r = false;
    if (kind === 'knock') { try { localStorage.setItem('pp-xmas-knock', home ? 'knock' : 'follow'); } catch (e) {} st.route1 = home ? 'knock' : 'follow'; if (home) { st.ph = 'toDoor'; st.bz = 0; G.state = 'wait'; const D = MAP.lane.n.info; st.bzd = Math.hypot((D.door.x0 + D.door.x1) / 2 * 75 - 30 - st.x, (D.door.z - .95 - D.walk) * 75); } }      /* bzd: how far he walks to the door, so his steps are by distance there too */
    else if (kind === 'door') { try { localStorage.setItem('pp-xmas-door', home ? 'in' : 'wait'); } catch (e) {} st.route2 = home ? 'in' : 'wait';
      G.state = 'wait'; seq((home ? ['jos01'] : ['mar01', 'jos01']).concat(['old06', 'old07', 'mar02']), () => { fadeTo(() => { scene('inside', 'in'); st.inT = 0; }); }); }
  }
  function finish() { if (G.state === 'end') return; hintOff(); songOut(); G.state = 'end'; G.ended = false; const e = document.getElementById('endc'); e.querySelector('h1').textContent = ''; const ps = e.querySelectorAll('p'); ps[0].textContent = 'They found him, just as they were told.'; if (ps[1]) { ps[1].innerHTML = '<span style="font-size:.55em;opacity:.6">Scripture quotations are from the ESV\u00ae Bible, \u00a9 2001 by Crossway.</span>'; } const b = document.getElementById('on2'); if (b) b.style.display = 'none'; }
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
  /* THE HOOK FOR THE MEN'S ANIMATED REACTION (owner: "there needs to animation of their reactions and it should be smooth transition from their sprites"; not made yet, figures stay painted, so it needs a clip).
     If assets/xmas-{boy,old,young,watch}-react.pack is there, that man is drawn from it in place of his two painted poses: its FIRST frame while he sits by the fire, then, from the moment the light
     comes, each frame once in order (REACT_TICKS ticks a frame), its LAST frame held through the light and after. A man with no pack keeps today's cross-fade. What a pack must be:
     - every frame 520 x 502 px, a clear background, the same size for every frame, and NOT listed in assets/pack-box.json (so it is not cropped as it loads);
     - his anchor at x = 216, his GROUND LINE at y = 488: that point is laid on his place on the hill (his painted piece's cx, cy in assets/xmas-map.json, hills.n), nothing sunk, so his seat or feet rest on y = 488 and he is centred on x = 216 as his painted pose is on cx;
     - his size REACT_PX px for a metre (the walk packs' size: the boy 214.3, a 1.4 m boy standing 300 px; the men 225.6, a 1.8 m man standing 406 px), drawn here at 75 x .9 px a metre;
     - painted in the hill's own night colours and facing as his painted pose does (the frames are drawn as they are: no tint, no flip); its first frame his painted pose by the fire (xmas-hills-n, man), its last close to his pose in the light (xmas-hills-a, man). */
  const REACT_TICKS = 5, REACT_AX = 216, REACT_GROUND = 488, REACT_PX = { boy: 300 / 1.4, old: 406 / 1.8, young: 406 / 1.8, watch: 406 / 1.8 };
  function react(S, e) { const pk = RX[e.name], im = pk[Math.min(pk.length - 1, Math.floor(S.rt / REACT_TICKS))]; if (!im) return null; const s = 75 * e.p / REACT_PX[e.name]; return { im, x: e.cx - S.cam * e.p - REACT_AX * s, y: e.cy - REACT_GROUND * s, w: im.width * s, h: im.height * s }; }
  const FIRE_T = 9, FIRE_ORD = [0, 1, 2, 0, 2, 1, 2];
  function drawHills(S) {
    const hz = HILL_HZ, N = MAP.hills.n, I = N.info, sp = N.sp, b = hillAt(S.d), L = S.L, up = S.up;
    /* k: how far the men have changed to their poses in the light (sitting up, kneeling, an arm over the face); they keep them after it. up: the boy getting to his feet to go, his painted pose giving way to his walk */
    const k = S.after || S.ph === 'chorus' || S.ph === 'fadeL' ? 1 : clamp((L - .06) / .14, 0, 1), fl = .5 + .5 * Math.sin(S.t * .37) * Math.sin(S.t * .23 + 1), COLB = '#3c405a';
    if (!N.ix) { let hl = 0; sp.forEach((e, i) => { if (e.t === 'hill') hl = i; }); N.ix = { hill0: sp.findIndex(e => e.t === 'hill'), lip: sp.findIndex(e => e.t === 'lip'), fog: sp.findIndex(e => e.t === 'fog'), man: sp.findIndex(e => e.t === 'man'), hill: hl }; }
    const ix = N.ix, at = {}, gx = I.fire[0] - S.cam * .9, gy = I.fire[1] - 30, bx = (b[0] - S.cam) * b[2], rx = n => !!(RX[n] && RX[n].ready && RX[n].length), mine = e => e.name === 'boy' || e.man === 'boy';
    const hidden = e => !!e.extra;      /* the stray sheep is out of the level (owner; do not bring back) */
    const lit = L > 0 ? (e, im, x) => { if (e.t === 'lip' || e.cy != null && e.p >= .9) litUp(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h, L, gx, gy); } : null;
    const boy = () => { if (up <= 0) return; c.globalAlpha = up; fig('boy', 'boy', wf('boy', S.wd), bx, b[1], b[2], { col: COLB }); c.globalAlpha = 1; };
    sky(I.sky, H_STOPS, hz); view(S.Z, hz);
    /* in the great light the valley and the far ridges go DARKER, one night blue (the light glows by the dark round it; it falls on the hilltop, not on the land a kilometre off), so the lit men read against them */
    at[ix.hill0] = () => { valNight(1); /* the men are dark on a dark land now: a faint paler haze low behind their heads, no more than tells them from it */ if (L < 1) { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(gx + 60, gy - 44); c.scale(1, .2); glow(0, 0, 560, [44, 56, 82], .42 * (1 - L)); c.restore(); } if (L <= 0) return; const hw = 480 / S.Z + 4, g = c.createLinearGradient(0, -70, 0, 0); g.addColorStop(0, 'rgba(7,11,28,0)'); g.addColorStop(1, 'rgba(7,11,28,' + VAL_DIM * L + ')'); c.fillStyle = g; c.fillRect(-hw, -70, hw * 2, 71); c.fillStyle = 'rgba(7,11,28,' + VAL_DIM * L + ')'; c.fillRect(-hw, 0, hw * 2, 340); };
    at[ix.man] = () => {
      if (L > 0) { const cast = [], A = MAP.hills.a, add = (e, im) => { const x = e.x - S.cam * e.p; cast.push({ fx: e.cx - S.cam * e.p, fy: e.cy, h: Math.max(8, e.cy - e.y), draw: q => q.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h) }); };
        for (let i = ix.hill + 1; i < sp.length; i++) { const e = sp[i]; if (e.t === 'piece' && e.cy != null && e.name !== 'thistle' && !hidden(e)) { const im = IMG['hills-n-' + e.pg]; if (im) add(e, im); } }
        for (const e of (k >= .5 ? A.sp : sp)) if (e.t === 'man' && !rx(e.name)) { const im = IMG['hills-' + (k >= .5 ? 'a' : 'n') + '-' + e.pg]; if (im) add(e, im); }
        for (const e of sp) if (e.t === 'man' && rx(e.name)) { const r = react(S, e); if (r) cast.push({ fx: e.cx - S.cam * e.p, fy: e.cy, h: Math.max(8, r.h * .8), draw: q => q.drawImage(r.im, r.x, r.y, r.w, r.h) }); }
        hillLight(S, hz, cast, () => pieces('hills', 'n', S.cam, S.Z, { skip: e => e.t !== 'hill' }), gx, gy); view(S.Z, hz); }
      const fx = I.fire[0] - S.cam * .9, fy = I.fire[1]; c.save(); c.globalCompositeOperation = 'lighter'; /* the fire on the ground: one very flat pool, ten times wider than tall (owner, build 973) */ c.save(); c.translate(fx, fy + 9); c.scale(1, .1); glow(0, 0, 180, [255, 150, 70], (.42 + .06 * fl) * (1 - L)); c.restore(); glow(fx, fy - 6, 130, [255, 150, 70], (.13 + .04 * fl) * (1 - L)); c.restore();
      /* THE FIRE ITSELF IS PAINTED (owner: "We should get Painted trees and fire"): the painted hearth, small and dark, a ring about 0.9 m across lying on the ground (seen nearly edge on, as the
         ground is here), and over it the three painted flames, one melting into the next every FIRE_T ticks (never a pop), with a small glow of their own; in the great light it stays, outshone */
      { const F = MAP.fire, fim = IMG['hills-fire']; if (F && fim) { const q = 75 * .9 / F.px, hh = F.hearth, hw = hh.sw * q, hv = hh.sh * q * .42, by = fy + 3;
          c.drawImage(fim, hh.sx, hh.sy, hh.sw, hh.sh, fx - hw / 2, by - hv * .8, hw, hv);
          const u = S.t / FIRE_T, i = Math.floor(u), a = ease(u - i), put = (f, al) => { if (al <= .01) return; c.globalAlpha = al; c.drawImage(fim, f.sx, f.sy, f.sw, f.sh, fx - f.ax * q, by - hv * .42 - f.sh * q, f.sw * q, f.sh * q); c.globalAlpha = 1; };
          const A = F.flames[FIRE_ORD[i % FIRE_ORD.length]], B = F.flames[FIRE_ORD[(i + 1) % FIRE_ORD.length]]; put(A, 1 - a * a); put(B, 1 - (1 - a) * (1 - a));
          c.save(); c.globalCompositeOperation = 'lighter'; glow(fx, by - hv * .42 - 12, 30 + 3 * fl, [255, 180, 96], .5); c.restore(); }
        else { c.save(); c.globalCompositeOperation = 'lighter'; glow(fx, fy - 5, 16 + 3 * fl, [255, 190, 110], .85); glow(fx, fy - 9, 7, [255, 240, 200], .9); c.restore(); } }
      /* each man: his reaction's own frames if its pack is there (react), else the cross-fade between his two painted poses */
      if (k < 1) pieces('hills', 'n', S.cam, S.Z, { skip: e => e.t !== 'man' || rx(e.name), al: () => 1 - k, lit });
      if (k > 0) pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'man' || rx(e.name) || mine(e) && up >= 1, al: e => mine(e) ? k * (1 - up) : k, lit });
      for (const e of sp) if (e.t === 'man' && rx(e.name)) { const r = react(S, e), a = mine(e) ? 1 - up : 1; if (!r || a <= 0) continue; c.globalAlpha = a; c.drawImage(r.im, r.x, r.y, r.w, r.h); if (L > 0) litUp(r.im, 0, 0, r.im.width, r.im.height, r.x, r.y, r.w, r.h, L, gx, gy); c.globalAlpha = 1; } };
    /* the grass lips over the men's feet: a man with a reaction pack keeps his first one, the others' change with their poses */
    at[ix.lip] = () => { if (k > 0) pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'lip' || rx(e.man) || mine(e) && up >= 1, al: e => mine(e) ? k * (1 - up) : k, lit }); if (b[2] < .935) boy(); };
    at[ix.fog] = () => { if (b[2] >= .935) boy(); };
    pieces('hills', 'n', S.cam, S.Z, { at, lit, al: e => e.t === 'lip' ? (rx(e.man) ? (mine(e) ? 1 - up : 1) : 1 - k) : e.t === 'vmist' ? VAL_MIST : 1, skip: e => e.t === 'man' || e.t === 'lip' && (rx(e.man) ? mine(e) && up >= 1 : k >= 1) || hidden(e) });
    /* the light itself: a blaze at the top of the frame over the hilltop, with a slow gentle shimmer; no beams, no edges */
    if (L > 0) { const sh = 1 + .03 * Math.sin(S.t * .045) + .015 * Math.sin(S.t * .13), lx = 480 + gx * S.Z; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.save(); c.globalCompositeOperation = 'lighter'; glow(lx, -50, 820 * sh, [255, 246, 224], .62 * L); glow(lx, -50, 330 * sh, [255, 252, 240], .95 * L); glow(lx, hz + (gy - 6) * S.Z, 240 * S.Z, [255, 250, 236], .3 * L); c.restore(); }
    if (S.after) { view(S.Z, hz); const tw = sp.find(e => e.t === 'town'); star((tw ? tw.x + tw.w / 2 : 250) - S.cam * .05, -128, Math.min(1, S.ph === 'leave' ? S.timer / 120 : 1)); }
  }
  /* THE WALK DOWN (owner: "the road can be dirt path (straight) you could paint that downhill ground in painted loop"; much darker, as the hills): the ground is a strip of the tall hill's
     own painted slope that repeats without a seam (assets/xmas-extra.webp, slope), sheared to fall to the right; the path one straight paler band along it; ITS TREES ARE ONLY THE PAINTED SHEET'S
     OLIVES AND CYPRESSES (owner: "want trees on walk to different but basically the same one or two types of tree"; do not bring back the carob, fig, terebinth and almond here): the eight
     olives each used, some turned, no two alike side by side, and the four cypresses sparingly, standing FARTHER BACK (far: smaller and slower by one measure, so a size and a pace belong
     to one distance), singly or a pair, never a row; between them a few vine stocks, burnets, rocks, a pomegranate (each one dark tone, its foot under the ground's edge), dry stone walls; Bethlehem ahead and below, the star over it the brightest point.
     [name, place along the way, size, turned]; far: the same, at the distance FAR_Z */
  const FAR_Z = .6, WALK = { far: [['cypress-1', 290, 1], ['cypress-3', 425, .92, 1], ['olive-5', 1180, 1, 1], ['cypress-4', 1960, 1], ['cypress-2', 2900, .95], ['olive-3', 3560, 1]],
    behind: [['olive-1', 130, 1], ['vine-1', 420, 1], ['olive-4', 660, 1, 1], ['burnet-1', 950, 1], ['olive-6', 1210, 1.04], ['rock-1', 1480, 1], ['olive-3', 1740, 1, 1], ['pomegranate-1', 2020, 1], ['olive-8', 2290, 1], ['oak-scrub', 2560, 1],
      ['olive-2', 2830, 1, 1], ['vine-3', 3100, 1, 1], ['olive-7', 3350, 1.04], ['burnet-3', 3620, 1], ['olive-5', 3880, 1, 1]],
    front: [['grass', 300], ['sage', 700], ['rock-3', 1000], ['barley', 1250], ['stalks', 1700], ['burnet-2', 1930], ['thorn', 2250], ['grass', 2620], ['sage', 3050], ['rock-4', 3250], ['barley', 3500]], walls: [['wall0', 900], ['wall1', 2060], ['wall0', 3180]] };
  const VSQ = [.7, .45];
  function drawDescent(S) {
    const N = MAP.hills.n, I = N.info, X = MAP.extra, im = IMG.extra, cam = S.d * 500, sc = S.d * (S.way || DESCENT * WSP), PER = 4100, wr = v => ((v + 700) % PER + PER) % PER - 700, slope = .085, py = x => 96 + slope * x, COLB = '#3c405a';
    sky(I.sky, H_STOPS, 300); view(1, 300); pieces('hills', 'n', cam, 1, { skip: e => !(e.t === 'stars' || e.t === 'band') });
    /* the same valley as from the hilltop (its pieces, e.v), so the land does not change at the cut; seen from lower on the hill it lies flatter under the horizon, and flatter still as they go down (VSQ) */
    c.save(); c.transform(1, 0, 0, lerp(VSQ[0], VSQ[1], clamp(S.d, 0, 1)), 0, 0); pieces('hills', 'n', cam, 1, { skip: e => !e.v, al: e => e.t === 'vmist' ? VAL_MIST : 1 }); valNight(1); c.restore();
    if (!im || !X) return;
    { const tw = X.town, w = 400, h = w * tw.sh / tw.sw, x = 215 - S.d * 70; c.drawImage(im, tw.sx, tw.sy, tw.sw, tw.sh, x - w / 2, 14 - h, w, h);
      c.fillStyle = 'rgba(255,176,100,.6)'; for (const [u, v] of [[.3, .5], [.43, .62], [.56, .46], [.68, .6]]) c.fillRect(x - w / 2 + w * u, 14 - h + h * v, 1.4, 1.4);
      star(x + 10, -150, 1); c.save(); c.globalCompositeOperation = 'lighter'; glow(x + 10, -150, 110, [170, 190, 235], .22); c.restore(); }
    const plant = (name, x, foot, k, flip) => { const e = X.plants[name]; if (!e) return; const h = e.m * 75 * k, w = h * e.sw / e.sh; if (x + w / 2 < -490 || x - w / 2 > 490) return; c.save(); c.translate(x, foot + h * .1); if (flip) c.scale(-1, 1); c.drawImage(im, e.sx, e.sy, e.sw, e.sh, -w / 2, -h, w, h); c.restore(); };
    for (const [n, wx, k, fl] of WALK.far) { const x = (wr(wx - sc) - 480) * FAR_Z; plant(n, x, py(x) - 8, .9 * k * FAR_Z, fl); }
    for (const [n, wx, k, fl] of WALK.behind) { const x = wr(wx - sc) - 480; plant(n, x, py(x) - 8, .9 * k, fl); }
    c.save(); c.transform(1, slope, 0, 1, 0, 0);
    for (const [n, wx] of WALK.walls) { const e = X.walls[n], w = 540, h = 52, x = wr(wx - sc) - 480; if (x < 490 && x + w > -490) c.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, 96 - 6 - h * .78, w, h); }
    { const sl = X.slope, TW = sl.sw * sl.u, TH = sl.sh * sl.u; for (let x = -480 - (sc % TW + TW) % TW; x < 482; x += TW) c.drawImage(im, sl.sx + .5, sl.sy, sl.sw - 1, sl.sh, x, 88, TW + .6, TH); }
    c.restore();
    { const pale = mixc(I.hill, I.sky[3], .5); c.lineCap = 'butt'; for (const [lw, a] of [[21, .06], [18, .07], [15, .08], [12, .09], [9, .09], [6, .09]]) { c.strokeStyle = rgb(pale, a); c.lineWidth = lw; c.beginPath(); c.moveTo(-490, py(-490) + 12); c.lineTo(490, py(490) + 12); c.stroke(); } }
    for (const [who, x] of [['young', -250], ['old', -160], ['boy', -60]]) fig(who, who, S.d > 0 ? wf(who, sc) + (who === 'young' ? 9 : 0) : 0, x, py(x) + 12, 1, { col: COLB });
    for (const [n, wx] of WALK.front) { const x = wr(wx - sc) * 1.15 - 480; plant(n, x, 244, 1.7, 0); }      /* near plants: dark shapes standing up from the frame's foot */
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
      else { S._ox1 = S.x - 176 / p; S._ox2 = S.x - 90 / p; const go = S.x > -190 && S.ph === 'walk'; fig('young', 'young', go ? wf('young', S.wd, I.people.young) + 9 : 0, bx - 176, fy, p, { m: I.people.young, col }); fig('old', 'old', go ? wf('old', S.wd, I.people.old) : 0, bx - 90, fy - 2, p, { m: I.people.old, col }); }
      /* the boy: on the lane with the others, or gone up to the lit door (S.bz) to knock */
      const bz = ease(S.bz), pb = I.K / (I.walk + (D.z - .95 - I.walk) * bz), bxs = bz > 0 ? (S.x + ((D.x0 + D.x1) / 2 * 75 - 30 - S.x) * bz - S.cam) * pb : bx, by = I.EYE * 75 * pb;
      if (S.knock >= 0) fig('boy', 'boyM', S.knock, bxs, by, pb, { m: I.people.boy, col }); else fig('boy', 'boy', wf('boy', S.wd + S.bw, I.people.boy), bxs, by, pb, { m: I.people.boy, col, flip: run || S.ph === 'fromDoor' || S.ph === 'out' && S.outW }); };
    pieces('lane', 'n', S.cam, 1, { at, per: 2 * (1691 - 80) / 3.4, skip: e => e.t === 'door' || e.t === 'woman' && !(S.wom && S.doorA > .5), al: e => e.t === 'jamb' ? open : e.t === 'spill' && e.x < 800 ? .2 + .8 * open : 1 });
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createLinearGradient(0, 400, 0, 540); g.addColorStop(0, 'rgba(3,4,10,0)'); g.addColorStop(1, 'rgba(3,4,10,' + (.8 - dn * .3) + ')'); c.fillStyle = g; c.fillRect(0, 400, VW, 140);
    if (dn > 0) { c.fillStyle = 'rgba(150,160,176,' + (dn * .1) + ')'; c.fillRect(0, 0, VW, VH); }
  }
  /* THE STABLE, DRAWN LIVE (owner: "there should be simple motion in both joseph and mary and the animals"; "the baby should be more in the manger... maybe paint manger and him together"):
     the old stable's own painting, taken apart (sources/bonus-christmas/stable: bake-stable.py, cut-stable-packs.py): the room's far part, then its slabs in order with the living between them,
     the lamp's and the child's light ADDED over all, the dark near posts last. The child lies IN the manger (one painted part, crib). Mary, Joseph, the ox and the donkey each play their own
     few filmed pictures through, slowly, one melting into the next, then rest on the first a while (STB.pause), never in step with each other (STB.off). The three shepherds come from their filmed
     pictures too (the men's steps and kneeling, the boy's standing and kneeling) and the boy's walk; every picture is already in the stable's dark and lamplight, at its own place (ST.packs: at, k),
     so nothing is tinted but the dark by the door (dk). Feet on the floor's own line (base) with a contact shadow; each one's painted lamp shadow comes as he kneels. Do not bring back the one still. */
  const STB = { walk: 150, stand: 90, kneel: 111, melt: 6, bx0: 700, back: 75, pause: { ox: 260, donkey: 420, mary: 600, joseph: 380 }, off: { ox: 380, donkey: 0, mary: 700, joseph: 200 } };
  function drawInside(S) {
    const T = ST, R = IMG.stRoom, PM = IMG.stParts, TP = IMG.stTop; if (!T || !R || !PM || !TP) return; for (const k in T.packs) if (!PK['st_' + k] || !PK['st_' + k].ready) return;
    const e = ease(S.inT), k = 1.1 - .1 * e, w = VW * k, h = VH * k, q = w / 1920, pr = clamp(S.inT / .7, 0, 1);
    c.setTransform(DPR * q, 0, 0, DPR * q, DPR * ((VW - w) / 2 + (1 - e) * 30), DPR * (VH - h) * .6); c.drawImage(R, 0, 0, 1920, 1080);
    const part = (n, al) => { const a = T.parts[n]; if (al != null) c.globalAlpha = al; c.drawImage(PM, a[0], a[1], a[2], a[3], a[4], a[5], a[2], a[3]); c.globalAlpha = 1; };
    const put = (who, j, al, col, dx) => { const E = T.packs[who], im = PK['st_' + who][j]; if (!im || al <= 0) return; c.globalAlpha = al; c.drawImage(col ? shade(im, col) : im, 0, 0, im.width, im.height, E.at[j][0] + (dx || 0), E.at[j][1], im.width * E.k, im.height * E.k); c.globalAlpha = 1; };
    const idle = who => { const E = T.packs[who], n = E.n, f = (S.t + STB.off[who]) % (n * E.ticks + STB.pause[who]) / E.ticks; if (f >= n) return put(who, 0, 1); const i = f | 0; put(who, i, 1); put(who, (i + 1) % n, f - i); };
    const dk = x => { const d = clamp((x - 560) / 330, 0, 1); return d > .98 ? 0 : (1 - d) * .55; };      /* by the door they are in the dark */
    const foot = (x, y, wd, al) => { if (al <= .01) return; c.fillStyle = 'rgba(0,0,0,' + al + ')'; c.beginPath(); c.ellipse(x, y - 2, wd, wd * .13, 0, 0, 7); c.fill(); };
    /* a man: his steps by how far the boy has come, then his kneeling by the clock; kp: how far down he is */
    const man = who => { const E = T.packs[who], f = S.mk < 0 ? pr * E.walk[1] : Math.min(E.last, E.walk[1] + S.mk / E.ticks), i = Math.floor(f), im = PK['st_' + who][i], cx = E.at[i][0] + im.width * E.k / 2; return { who, E, f, i, cx, kp: clamp((f - E.walk[1]) / (E.kneel[1] - E.walk[1]), 0, 1) }; };
    const drawMan = m => { const col = dk(m.cx); foot(m.cx, m.E.base, 62, .34 * (1 - m.kp)); put(m.who, m.i, 1, col); if (m.f > m.E.walk[1] && m.i < m.E.last) put(m.who, m.i + 1, m.f - m.i, col); };
    const Y = man('young'), O = man('old'), B = T.packs.boy, bkp = S.bk < 0 ? 0 : clamp((S.bk - STB.melt) / (STB.kneel - STB.melt), 0, 1);
    /* the boy: his walk by distance to where he stands, a little back from the manger (STB.back: clear of the donkey's head behind him); there he stands looking down, and as he goes down onto his knees he comes forward to his place (bdx) */
    const boy = () => { const pk = PK.st_boy, x1 = B.at[6][0] + pk[6].width * B.k / 2 - STB.back, x = lerp(STB.bx0, x1, pr), pxm = 220 * B.k, m = S.bs < 0 ? 0 : clamp(S.bs / 12, 0, 1), col = rgb(mixc([0, 0, 0], T.boyCol, lerp(.5, 1, clamp((x - 620) / 300, 0, 1))));
      const kf = S.bk < STB.melt ? B.kneel[0] : Math.min(B.last, B.kneel[0] + (S.bk - STB.melt) / B.ticks), bdx = -STB.back * (1 - ease((kf - B.kneel[0] - 3) / 8));
      const walk = al => { c.globalAlpha = al; fig('boy', 'boy', wf('boy', (x - STB.bx0) / pxm * 75), x, B.base, pxm / 75, { col, sink: 0 }); c.globalAlpha = 1; };
      const look = Math.min(B.look[1], Math.max(0, S.bs) / 10), stand = al => { if (S.bk < 0) { const i = look | 0; put('boy', i, al, 0, bdx); if (i < B.look[1]) put('boy', i + 1, al * (look - i), 0, bdx); }
        else if (S.bk < STB.melt) { put('boy', look | 0, al, 0, bdx); put('boy', B.kneel[0], al * S.bk / STB.melt, 0, bdx); } else { const i = kf | 0; put('boy', i, al, 0, bdx); if (i < B.last) put('boy', i + 1, al * (kf - i), 0, bdx); } };
      if (m <= 0) walk(1); else if (m < .5) { walk(1); stand(m * 2); } else if (m < 1) { walk((1 - m) * 2); foot(x1, B.base, 46, .3); stand(1); } else { foot(x1 + STB.back + bdx, B.base, 46, .3 * (1 - bkp)); stand(1); } };
    idle('ox'); part('r1'); idle('donkey'); part('mid'); part('youngS', Y.kp); part('boyS', bkp); part('oldS', O.kp); idle('joseph'); part('r4'); drawMan(Y); part('crib'); idle('mary'); boy(); part('r6'); drawMan(O); part('r7');
    { const g = T.glow; c.globalCompositeOperation = 'lighter'; c.drawImage(TP, g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7]); c.globalCompositeOperation = 'source-over'; const f = T.fore; c.drawImage(TP, f[0], f[1], f[2], f[3], 0, 0, 1920, 1080); }
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.fillStyle = 'rgba(2,2,6,' + (.45 * (1 - e)) + ')'; c.fillRect(0, 0, VW, VH); }
  function draw() {
    if (!st) return; c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#05060a'; c.fillRect(0, 0, VW, VH);
    if (st.ready && MAP) { if (st.scene === 'hills') drawHills(st); else if (st.scene === 'descent') drawDescent(st); else if (st.scene === 'lane') drawLane(st); else if (st.scene === 'inside') drawInside(st); }
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const a = st.ready ? fade.a : 1; if (a > 0) { c.fillStyle = 'rgba(3,4,8,' + a + ')'; c.fillRect(0, 0, VW, VH); }
  }
  function touch(sx, sy) { songPrime(); }
  function music() { if (!st || !st.ready) return null; const S = st; if (S.scene === 'hills') return S.ph === 'light' || S.ph === 'chorus' || S.ph === 'fadeL' ? null : 'xmHills'; if (S.scene === 'descent') return S.song1 ? null : 'xmHills'; if (S.scene === 'lane') return S.ph === 'out' || S.ph === 'run' ? (S.song2 ? null : 'xmStable') : 'xmTown'; return S.song2 ? null : 'xmStable'; }
  function go() { CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start(); }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card'; document.body.classList.add('playing'); document.body.classList.remove('slough'); document.body.classList.add('xmas'); { const x = document.getElementById('xmstart'); if (x) x.remove(); }
    wordsOff = document.body.classList.contains('nowords'); document.body.classList.remove('nowords');      /* no voices are recorded for the people yet: every line is shown */
    G.opening = null; hush(); Object.assign(G, { t: 0, state: 'wait', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null }); downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null;
    st = fresh(); SEQ.q.length = 0; SEQ.cur = null; fade.a = 1; fade.to = 0; fade.then = null; fade.sp = .05; SONG.done = {}; SONG.part = null; songSetup();
    const m = Q.get('m'); if (m === 'descent') scene('descent', 'walk'); else if (m === 'lane') { scene('lane', 'walk'); st.x = -60; st.cam = 135; } else if (m === 'stable') { scene('lane', 'walk'); st.x = 1900; st.cam = 2000; st.said.c1 = 1; st.route1 = 'knock'; } else if (m === 'inside') scene('inside', 'in'); else if (m === 'out') { scene('lane', 'out'); st.x = 2160; st.cam = 2230; st._ox1 = 2040; st._ox2 = 2100; } else scene('hills', 'intro');
    if (m === 'light') st.ph = 'light';
  }
  function stop() { L.on = false; document.body.classList.remove('xmas'); SEQ.q.length = 0; SEQ.cur = null; G.capGo = false; if (wordsOff) document.body.classList.add('nowords'); wordsOff = false; if (SONG.el) { try { SONG.el.pause(); } catch (e) {} } SONG.part = null; for (const k in IMG) delete IMG[k]; GLO = SHD = MSK = RIM = null; st = null; }
  window.addEventListener('pointerdown', () => { if (L.on) songPrime(); }, true);
  Object.assign(L, { dbg: () => st, go, start, stop, update, draw, touch, pick, music, next: null, words: XMAS_WORDS, song: SONG, quick: false, busy: seqBusy });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
