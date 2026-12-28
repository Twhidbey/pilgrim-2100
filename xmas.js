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
};
const XM = (() => {
  const L = { n: 90, key: 'xmas', name: 'Christmas', on: false }, Q = new URLSearchParams(location.search);
  const V = 31, IMG = {}, PK = {}, RX = { boy: null, old: null, young: null, watch: null }, WX = { boy: null, old: null, young: null, watch: null }, RSX = { boy: null, old: null, young: null, watch: null }, CH = { p: null, b: null, done: false }; let MAP = null, TWN = null, ST = null, WKM = null, st = null, wordsOff = false;
  const META = { boy: { ax: 216, ground: 488, n: 34, px: 300 / 1.4, m: 1.4 }, old: { ax: 216, ground: 489, n: 46, px: 406 / 1.8, m: 1.8 }, young: { ax: 215, ground: 488, n: 37, px: 406 / 1.8, m: 1.8 },
    boyM: { ax: 216, ground: 488, n: 35 }, oldM: { ax: 261, ground: 488, n: 35 }, youngM: { ax: 260, ground: 488, n: 35 },
    /* THE RUN (Christmas 11; sources/bonus-christmas/clip/run/CUT.md): each man's loop of one whole stride and his two filmed changes of gait, anchored on his FEET's spot (he leans into the run), so ax is not the walk's */
    boyRun: { ax: 193, ground: 488, n: 14 }, boyToRun: { ax: 193, ground: 488, n: 7 }, boyToWalk: { ax: 193, ground: 488, n: 9 }, oldRun: { ax: 203, ground: 488, n: 11 }, oldToRun: { ax: 203, ground: 488, n: 10 }, oldToWalk: { ax: 203, ground: 488, n: 8 },
    youngRun: { ax: 189, ground: 488, n: 11 }, youngToRun: { ax: 189, ground: 488, n: 9 }, youngToWalk: { ax: 189, ground: 488, n: 9 },
    boyJoy: { ax: 201, ground: 586, n: 46 }, oldJoy: { ax: 203, ground: 586, n: 24 }, youngJoy: { ax: 189, ground: 586, n: 33 }, boyPraise: { ax: 216, ground: 488, n: 7 }, oldPraise: { ax: 216, ground: 488, n: 37 }, youngPraise: { ax: 216, ground: 488, n: 21 } }, RUNPK = [['Run', '-run'], ['ToRun', '-torun'], ['ToWalk', '-towalk']], MORNPK = [...['boy', 'old', 'young'].flatMap(k => [[k, 'Praise', '-praise'], [k, 'Run', '-run'], [k, 'ToRun', '-torun'], [k, 'Joy', '-joy']])];
  /* NO GLIDING (owner: "when they walk they kinda glide"): a walker's picture is chosen by HOW FAR he has gone, never by the clock. STRIDE: the ground (units, at his pack's own height) his
     planted foot covers in one picture of his walk, measured on the packs (the boy 6.0 px, the young man 6.4, the old man 4.8; his walk is xmas-old-walk2, a whole stride of 46 pictures);
     wf: the picture for a distance walked, for a man drawn m metres tall. WSP: the ground a tick when they walk (about a metre a second), RSP: when the boy runs. */
  const STRIDE = { boy: 2.10, young: 2.13, old: 1.60 }, WSP = 1.2, LSP = 1.25, RSP = 2, wf = (who, d, m) => d / (STRIDE[who] * (m || META[who].m) / META[who].m);
  MUS.xmHills = 'xmas-carol-hills'; MUS.xmTown = 'xmas-carol-town'; MUS.xmStable = 'xmas-carol-stable'; MUSV.xmHills = .1; MUSV.xmTown = .1; MUSV.xmStable = .1;
  /* THE LINES (third pass, owner: "feels too slow"): every line of the level, the narrator's too, is said as words at the foot of the picture while the scene goes on; NOTHING here stops the child.
     One line at a time, in the order asked (a line never starts over another voice). A line's time on the screen is its RECORDING'S OWN LENGTH (the engine sets G.capEnd when it starts) and then GAP;
     a line with no recording (the Boy's, or one not recorded yet) gets a reading time from its length. EVERY LINE MOVES ON BY ITSELF (Christmas 5): GAP is the breath after a recording ends (three quarters of a second), no tap is waited for, and a tap skips nothing (but with &quick=1); a recording that has not started in 5 s is given its reading time. Nothing else may depend on how long a passage is: new recordings and new texts drop in. */
  const GAP = 45, READ = 2.7, HAS = {}, SEQ = { q: [], cur: null };
  function seq(keys, then) { keys.forEach((k, i) => { const o = typeof k === 'string' ? { k } : { k: k[0], fn: k[1] }; if (i === keys.length - 1 && then) o.then = then; SEQ.q.push(o); }); if (!keys.length && then) then(); }
  const seqBusy = () => !!(SEQ.cur || SEQ.q.length);
  function seqTick() {
    const u = SEQ.cur;
    if (u) { if (!u.shown) { if (G.capQ.length) return; u.shown = G.t; }
      const w = XMAS_WORDS[u.k], voiced = w[0] !== XM_B && HAS[u.k] !== false && !!AC; let end;
      if (voiced && isFinite(G.capEnd)) end = G.capEnd + GAP; else if (voiced && G.t - u.shown < 300) return; else end = u.shown + Math.max(60, Math.round(w[1].length * READ)) + GAP;
      if (L.quick && G.t - u.shown > 12 || u.skip) { end = 0; hush(); }      /* L.quick, the playtest only: lines cut short by themselves; u.skip: the owner's tap (&quick=1) */
      if (G.t < end) return; SEQ.cur = null; if (u.then) u.then(); }
    if (SEQ.cur) return; if (SEQ.q.length && songWait()) return;      /* the owner's song goes down to silence first */ const n = SEQ.q.shift();
    if (!n) { if (u && G.cap > 40) G.cap = 40; return; }
    SEQ.cur = n; n.shown = 0; G.capEnd = Math.min(G.capEnd || 0, G.t - 13); const w = XMAS_WORDS[n.k]; caption([[w[0], w[1]]]); if (n.fn) n.fn();
  }
  function voices() { if (voices.done) return; voices.done = 1; for (const k in XMAS_WORDS) { const w = XMAS_WORDS[k]; if (w[0] === XM_B) { HAS[k] = false; continue; } try { vox(w[0], w[1]).raw.then(r => { HAS[k] = !!r; }); } catch (e) {} } }
  // ---------- loading: nothing is shown until a scene's pictures are in ----------
  /* A PICTURE OR PACK THAT FAILS TO ARRIVE IS ASKED FOR AGAIN (Christmas 9; owner on a phone: "when entering the stable, screen went blank"): three tries each, so one dropped file on a phone's
     connection is not a scene left dark. AND THE NEXT SCENE'S FILES ARE FETCHED QUIETLY WHILE THIS ONE PLAYS (warm): only fetched, never decoded or kept, so memory does not grow; the browser then has
     them at hand and the dark between scenes is short. */
  const pic = (src, n = 3) => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => { if (n > 1) setTimeout(() => pic(src, n - 1).then(res), 700); else res(null); }; im.src = src; });
  const lp = (name, a, n = 3) => loadPack(name, a).catch(() => n > 1 ? new Promise(r => setTimeout(r, 700)).then(() => { a.length = 0; return lp(name, a, n - 1); }) : null);
  const jget = (u, n = 4) => fetch(u).then(r => { if (!r.ok) throw 0; return r.json(); }).catch(e => { if (n > 1) return new Promise(r => setTimeout(r, 700)).then(() => jget(u, n - 1)); throw e; });      /* a layout file too: without it the scene never left the dark */
  const WARM_NEXT = { start: 'hills', hills: 'descent', descent: 'lane', lane: 'inside', inside: 'morning' }, WARM_DONE = {};      /* start: THE FIRST SCENE'S FILES ARE FETCHED WHILE THE START SCREEN WAITS (Christmas 10; owner: "Is there a way to get this to speed up?": the first picture took about 8 s after the touch on an ordinary connection, and nothing had been fetched before it) */
  function warm(scene) { const n = WARM_NEXT[scene]; if (!n || WARM_DONE[n]) return; WARM_DONE[n] = 1; const A = f => 'assets/xmas-' + f + '?v=' + V, P = f => 'assets/xmas-' + f + '.pack?v=' + PACK_V;
    const u = n === 'morning' ? MORNPK.map(r => P(r[0] + r[2])) : n === 'hills' ? [A('map.json'), A('hills-n-0.webp'), A('hills-n-1.webp'), A('hills-n-2.webp'), A('hills-n-3.webp'), A('hills-a-0.webp'), A('fire.webp'), P('boy-walk'), P('old-walk2'), P('young-walk'), ...['boy', 'old', 'young', 'watch'].flatMap(k => [P(k + '-react'), P(k + '-wonder'), P(k + '-rise')]), 'assets/sfx/xmas-hallelujah.mp3?v=' + V] : n === 'descent' ? [A('walk.json'), A('walk.webp'), A('walk-town.webp'), ...['boy', 'old', 'young'].flatMap(k => RUNPK.map(r => P(k + r[1])))] : n === 'lane' ? [A('town.json'), A('town.webp')] : [A('stable.json'), A('stable-room.webp'), A('stable-parts.webp'), A('stable-top.webp'), P('boy-kneel'), P('old-kneel'), P('young-kneel'), P('mary-idle'), P('mary-lift'), P('mary-hold'), P('manger-child'), P('boy-still'), P('boy-quiet'), P('old-quiet'), P('young-quiet'), P('mary-bow'), P('joseph-idle'), P('ox-idle'), P('donkey-idle')];
    let i = 0; const step = () => { if (i < u.length) fetch(u[i++]).then(r => r.arrayBuffer()).catch(() => {}).then(step); }; step(); }
  async function need(scene) {
    const jobs = [];
    voices();
    if (!MAP) { MAP = await jget('assets/xmas-map.json?v=' + V); for (const k of ['n', 'a']) for (const e of MAP.hills[k].sp) if (e.t === 'man' || e.t === 'lip') { e.y += MEN_DN; if (e.cy != null) e.cy += MEN_DN; } MAP.hills.n.info.fire[1] += FIRE_DN; const I = MAP.hills.n.info, mb = I.men.find(m => m.k === 'boy'), top = x => { const f = clamp((x - I.kx) / I.kw, 0, .9999) * 60, i = f | 0; return I.ky + I.kh * (I.CR[i] + (I.CR[i + 1] - I.CR[i]) * (f - i)); };
      HB[0] = mb.x / .9; HB[1] = mb.y - 3; }
    if (scene === 'hills') { if (!CH.p) CH.p = fetch('assets/sfx/xmas-hallelujah.mp3?v=' + V).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null).then(b => { CH.b = b; CH.done = true; return b; });
      if (!IMG['hills-fire']) jobs.push(pic('assets/xmas-fire.webp?v=' + V).then(im => { IMG['hills-fire'] = im; }));
      for (const k in RX) if (!RX[k]) { RX[k] = []; jobs.push(lp('xmas-' + k + '-react', RX[k]).catch(() => {})); }
      for (const k in WX) if (!WX[k]) { WX[k] = []; jobs.push(lp('xmas-' + k + '-wonder', WX[k]).catch(() => {})); }      /* their second reaction, when the host comes (react) */
      for (const k in RSX) if (!RSX[k]) { RSX[k] = []; jobs.push(lp('xmas-' + k + '-rise', RSX[k]).catch(() => {})); } }      /* their getting up after it (react, RISE_AT). THE HOOK for the men's animated reaction to the light: see react() */
    if (scene === 'descent') { if (!WKM) jobs.push(jget('assets/xmas-walk.json?v=' + V).then(j => { WKM = j; }));      /* the walk down's own pictures (drawDescent); let go when the lane loads */
      for (const [k, f] of [['walk', 'walk'], ['walkTown', 'walk-town']]) if (!IMG[k]) jobs.push(pic('assets/xmas-' + f + '.webp?v=' + V).then(im => { IMG[k] = im; }));
      for (const k of ['boy', 'old', 'young']) for (const [K, f] of RUNPK) if (!PK[k + K]) { PK[k + K] = []; jobs.push(lp('xmas-' + k + f, PK[k + K]).catch(() => {})); } }      /* their run down the open slope: held only on the walk down (scene() lets them go at the lane) */
    if (scene === 'lane' && st && st.ph === 'out') for (const [k, K, f] of MORNPK) if (!PK[k + K]) { PK[k + K] = []; jobs.push(lp('xmas-' + k + f, PK[k + K]).catch(() => {})); }      /* the morning: all three praise and run (mornTick) */
    if (scene === 'lane') { if (!TWN) jobs.push(jget('assets/xmas-town.json?v=' + V).then(j => { TWN = j; })); if (!IMG.laneTown) jobs.push(pic('assets/xmas-town.webp?v=' + V).then(im => { IMG.laneTown = im; })); }
    if (scene === 'inside') { delete IMG.extra; delete PK.boyM; for (const k in IMG) if (k.startsWith('lane')) delete IMG[k];      /* the lane's pictures are let go while they are in the stable, and fetched again in the dark on the way out */
      if (!ST) jobs.push(jget('assets/xmas-stable.json?v=' + V).then(j => { ST = j; }));
      for (const [k, f] of [['stRoom', 'room'], ['stParts', 'parts'], ['stTop', 'top']]) if (!IMG[k]) jobs.push(pic('assets/xmas-stable-' + f + '.webp?v=' + V).then(im => { IMG[k] = im; }));
      for (const [k, f] of [['boy', 'boy-kneel'], ['old', 'old-kneel'], ['young', 'young-kneel'], ['mary', 'mary-idle'], ['joseph', 'joseph-idle'], ['ox', 'ox-idle'], ['donkey', 'donkey-idle'], ['mary-lift', 'mary-lift'], ['mary-hold', 'mary-hold'], ['manger-child', 'manger-child'], ['boy-still', 'boy-still'], ['boy-quiet', 'boy-quiet'], ['old-quiet', 'old-quiet'], ['young-quiet', 'young-quiet'], ['mary-bow', 'mary-bow']]) if (!PK['st_' + k]) { const a = PK['st_' + k] = []; jobs.push(lp('xmas-' + f, a).catch(() => {})); } }
    else if (scene !== 'lane') { const sc = scene === 'descent' ? 'hills' : scene; for (const s in MAP[sc]) { const S = MAP[sc][s]; if (scene === 'descent' && s !== 'n') continue; for (let i = 0; i < (scene === 'descent' ? 1 : S.pages); i++) { const k = sc + '-' + s + '-' + i; if (!IMG[k]) jobs.push(pic('assets/xmas-' + k + '.webp?v=' + V).then(im => { IMG[k] = im; })); } } }
    for (const k of ['boy', 'old', 'young']) if (!PK[k]) { PK[k] = []; jobs.push(lp('xmas-' + k + (k === 'old' ? '-walk2' : '-walk'), PK[k]).catch(() => {})); }
    await Promise.all(jobs);
  }
  function free(scene, keep) { for (const k in IMG) if (k.startsWith(scene) && k !== keep) { delete IMG[k]; } if (scene === 'hills') { GLO = SHD = MSK = RIM = null; HX = {}; for (const k in RX) RX[k] = null; for (const k in WX) WX[k] = null; for (const k in RSX) RSX[k] = null; } if (scene === 'st') for (const k in PK) if (k.startsWith('st_')) delete PK[k]; if (scene === 'walk') { for (const k in WK_TC) delete WK_TC[k]; WK_R = null; } }
  // ---------- the owner's own song: kept in this browser only ----------
  const SONG = { blob: null, el: null, tag: null, url: null, g: null, part: null, open: false, done: {} };
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open('pp-xmas', 1); r.onupgradeneeded = () => r.result.createObjectStore('song'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  /* kept as plain bytes with their type and name (a File from an iPhone's picker can be a passing copy, and Safari may not keep it); an older copy, kept as a File, is still read */
  const songGet = () => idb().then(db => new Promise(res => { const r = db.transaction('song').objectStore('song').get('file'); r.onsuccess = () => { const v = r.result; res(v && v.buf ? new Blob([v.buf], { type: v.type }) : v || null); }; r.onerror = () => res(null); })).catch(() => null);
  /* true once it is kept; false if the device will not keep it (a private window, no room left: that ends in an abort, not an error), or has not answered in 5 s */
  const songPut = v => Promise.race([idb().then(db => new Promise(res => { const t = db.transaction('song', 'readwrite'); t.oncomplete = () => res(true); t.onerror = t.onabort = () => res(false); if (v) t.objectStore('song').put(v, 'file'); else t.objectStore('song').delete('file'); })).catch(() => false), new Promise(res => setTimeout(res, 5000, false))]);
  const songType = f => f.type || { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', wav: 'audio/wav' }[(f.name || '').split('.').pop().toLowerCase()] || 'audio/mpeg';
  const songBytes = f => f.arrayBuffer ? f.arrayBuffer() : new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsArrayBuffer(f); });
  /* false only when the browser says it cannot play it (a protected or odd file); an iPhone may say nothing before a touch, and that counts as playable */
  const songPlays = b => new Promise(res => { const a = new Audio(), u = URL.createObjectURL(b), end = ok => { a.onerror = a.onloadedmetadata = null; a.removeAttribute('src'); URL.revokeObjectURL(u); res(ok); }; a.preload = 'metadata'; a.onloadedmetadata = () => end(true); a.onerror = () => end(false); a.src = u; setTimeout(end, 2500, true); });
  const SONG_LEN = 256.8, songLen = b => new Promise(res => { const a = new Audio(), u = URL.createObjectURL(b), end = n => { a.onerror = a.onloadedmetadata = null; a.removeAttribute('src'); URL.revokeObjectURL(u); res(n); }; a.preload = 'metadata'; a.onloadedmetadata = () => end(isFinite(a.duration) ? a.duration : 0); a.onerror = () => end(0); a.src = u; setTimeout(end, 2500, 0); });
  /* a file was chosen: it is this visit's song at once, whether or not the device will keep it. Answers 'kept', 'visit', 'unread', 'unplayable', or null if another was chosen meanwhile */
  async function songChoose(f) { const n = songChoose.n = (songChoose.n || 0) + 1, had = SONG.blob; SONG.blob = f; SONG.el = null; if (L.on) songEl();
    let buf, b; try { buf = await songBytes(f); } catch (e) {} if (n !== songChoose.n) return null; if (buf) b = new Blob([buf], { type: songType(f) });
    const ok = b && buf.byteLength && await songPlays(b); if (n !== songChoose.n) return null; if (!ok) { if (!L.on) SONG.blob = had; return b ? 'unplayable' : 'unread'; }
    if (!SONG.el) SONG.blob = b; return await songPut({ buf, type: b.type, name: f.name || '' }) ? 'kept' : 'visit'; }
  const SONG_SAY = { kept: 'Your song is kept on this device.', visit: 'Your song is chosen for this visit.', unread: 'That file would not open. Save it in the Files app and choose it again.', unplayable: 'This file will not play here. Choose an mp3 or m4a file.' };      /* the inputs carry NO accept: with audio/* an iPhone greyed out the owner's own mp3 (Dec 27 2026; do not bring back); the file is tried instead (songPlays) */
  const SK = { from: 'pp-xmas-song-from', to: 'pp-xmas-song-to', from2: 'pp-xmas-song-from2', to2: 'pp-xmas-song-to2', kneel: 'pp-xmas-song-kneel' }, SD = { from: 0, to: 58, from2: 90, to2: 150, kneel: 120 };
  const raw = k => { try { const v = localStorage.getItem(SK[k]); return v === null || v === '' || isNaN(+v) ? null : +v; } catch (e) { return null; } }, num = k => raw(k) == null ? SD[k] : raw(k);
  const part = n => n === 1 ? { from: num('from'), to: num('to') } : { from: num('from2'), to: num('to2') };
  function songSetup() {
    try { for (const k in SK) if (Q.has(k)) localStorage.setItem(SK[k], Q.get(k)); } catch (e) {}
    if (Q.get('song') === '0') { songPut(null); try { for (const k in SK) localStorage.removeItem(SK[k]); } catch (e) {} SONG.blob = null; SONG.el = null; return; }
    if (SONG.blob) songEl(); else songGet().then(b => { if (b && !SONG.blob) { SONG.blob = b; songEl(); } });      /* the one chosen on the start screen is never lost to an empty store */
    if (Q.get('song') === '1' && !document.getElementById('xmsong')) {
      const d = document.createElement('div'); d.id = 'xmsong'; d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:60;font:italic 12px Georgia,serif;color:#b9b3a4;opacity:.75;max-width:92vw';
      const fld = k => '<input type="number" min="0" step="1" data-k="' + k + '" placeholder="' + SD[k] + '" value="' + (raw(k) == null ? '' : raw(k)) + '" style="width:3.6em;background:#111;color:#b9b3a4;border:1px solid #333;font:12px Georgia,serif">';
      d.innerHTML = '<label>Choose your song <input type="file" style="font:11px Georgia,serif;color:#b9b3a4;max-width:11em"></label> <span id="xmsongok"></span><br>walk down ' + fld('from') + ' to ' + fld('to') + ' s, stable ' + fld('from2') + ' to ' + fld('to2') + ' s, kneel at ' + fld('kneel') + ' s <button type="button" style="font:11px Georgia,serif;background:#111;color:#b9b3a4;border:1px solid #333">hide</button>';
      document.body.appendChild(d); for (const ev of ['pointerdown', 'pointerup', 'click', 'touchstart']) d.addEventListener(ev, e => e.stopPropagation());
      d.querySelector('input[type=file]').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; songChoose(f).then(r => { if (r) d.querySelector('#xmsongok').textContent = SONG_SAY[r]; }); });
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
    const css = document.createElement('style'); css.textContent = 'body.xmas #ribbon,body.xmas #trBook,body.xmas #trRoll,body.xmas #trWhistle,body.xmas #trLantern,body.xmas #trLetter,body.xmas #snd,body.xmas #autoWalk{display:none!important}html.linked.xmlink #sub{visibility:hidden}#xmstart{position:fixed;left:0;right:0;top:38%;z-index:70;text-align:center;font:italic clamp(15px,2.4vw,22px) Georgia,serif;color:#cfc7b4}#xmstart>label{display:inline-block;position:relative;overflow:hidden;padding:14px 18px;cursor:pointer}#xmstart span{display:inline-block;padding:.7em 1.2em;border:1px solid rgba(207,199,180,.4);border-radius:2em}#xmstart>label input{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;opacity:0;font-size:16px;cursor:pointer}#xmstart p{margin:.2em auto 0;max-width:26em;padding:0 1em;font-size:.8em;opacity:.7}'; document.head.appendChild(css);
    const d = document.createElement('div'); d.id = 'xmstart'; d.innerHTML = '<label><span>Choose your song</span><input type="file"></label><p></p>'; document.body.appendChild(d);
    const lab = d.querySelector('span'), note = d.querySelector('p'), has = r => { lab.textContent = SONG.blob ? 'Choose another song' : 'Choose your song'; note.textContent = SONG_SAY[r] + ' Touch anywhere to begin.'; };
    note.textContent = 'or touch anywhere to begin without one'; songGet().then(b => { if (b && !SONG.blob) { SONG.blob = b; has('kept'); } if (b && Q.get('song') !== '1') songLen(b).then(n => { if (Math.abs(n - SONG_LEN) < 3) d.style.display = 'none'; }); });
    /* ONCE THE RIGHT SONG IS KEPT, IT IS NOT ASKED FOR AGAIN (Christmas 18; owner: "once song (the right song only) is loaded no need to ask for it at beginning"): the right song is known by its length
       (SONG_LEN seconds, within 3); any other kept file, or one whose length cannot be read, still shows the button. &song=1 shows the button again, &song=0 forgets the song. */
    /* THE BUTTON ON AN IPHONE: the finger lands on the file input itself (it lies clear over the whole label, never display:none), the engine never sees the touch, and if the phone makes no click of it
       (a slow or sliding finger) the picker is opened all the same a moment after the finger lifts. The words change at once, so a touch is always answered. */
    const box = d.querySelector('label'), inp = d.querySelector('input'), was = { t: '', c: 0 }, opening = () => { was.c = performance.now(); if (note.textContent !== OPENING) was.t = note.textContent; note.textContent = OPENING; }, OPENING = 'Touch Choose Files, then your song';
    for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'click']) box.addEventListener(ev, e => e.stopPropagation());
    inp.addEventListener('click', opening); inp.addEventListener('cancel', () => { note.textContent = was.t; });
    box.addEventListener('touchend', () => { const t0 = performance.now(); setTimeout(() => { if (was.c < t0 && !inp.disabled) inp.click(); }, 400); });
    /* A PLAIN CHOOSER FOR A PHONE THE BUTTON FAILS ON (Christmas 4; owner: "Button not responding to touch"): with &song=1 the phone's own plain file control shows under the button, and a line
       that names each touch the page hears, so the owner can say what the phone did. */
    if (Q.get('song') === '1') {
      const pl = document.createElement('div'); pl.style.cssText = 'margin-top:1.4em;font:14px Georgia,serif;color:#cfc7b4'; pl.innerHTML = '<label><input type="file" style="font:16px Georgia,serif;color:#cfc7b4;max-width:90vw"></label><div style="margin-top:.8em;font-size:12px;opacity:.7;min-height:1.2em"></div>'; d.appendChild(pl);
      const heard = pl.lastChild, log = [];
      for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'click']) { pl.addEventListener(ev, e => e.stopPropagation()); document.addEventListener(ev, e => { log.push(ev + ' ' + (e.target.tagName || '?').toLowerCase()); heard.textContent = 'heard: ' + log.slice(-5).join(', '); }, true); }
      pl.querySelector('input').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; note.textContent = 'One moment'; songChoose(f).then(r => { if (r) has(r); }); });
    }
    inp.addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; note.textContent = 'One moment'; e.target.disabled = true; songChoose(f).then(r => { e.target.disabled = false; e.target.value = ''; if (r) has(r); }); });
  }
  /* NO WRITTEN WORDS OVER THE PICTURE (Christmas 10; owner, on a computer: "Can you not have script in desktop since it covers scene"): on a wide screen the narrator is heard and not written; the small side messages stay. Held upright the words lie in the dark under the picture, as before. Do not bring back the words over the scene. */
  { const css = document.createElement('style'); css.textContent = 'body.xmas:not(.portrait) #dlg:not(.hint){visibility:hidden}'; document.head.appendChild(css); }
  songAsk(); if (Q.get('lay') === 'xmas') setTimeout(() => warm('start'), 300);
  /* ONE <audio> FOR THE WHOLE VISIT, OPENED BY A FINGER LIFTED. An iPhone lets an <audio> play from a timer only once play() was called on that very element inside a touch that counts, and a finger
     going DOWN does not count, only one lifted (pointerup, touchend, click). So the first touch (the choosing, or the one that begins) plays a tenth of a second of silence on it, and the song is put
     on the same element after. If a song is due and stands still all the same, the next touch starts it. */
  const songTag = () => SONG.tag || (SONG.tag = Object.assign(new Audio(), { preload: 'auto', loop: false }));
  function songEl() { if (SONG.el || !SONG.blob) return; const a = songTag(); if (SONG.url) URL.revokeObjectURL(SONG.url); a.src = SONG.url = URL.createObjectURL(SONG.blob); SONG.el = a; }
  function songSilence() { const n = 800, v = new DataView(new ArrayBuffer(44 + n)), w = (o, s) => { for (let i = 0; i < 4; i++) v.setUint8(o + i, s.charCodeAt(i)); }; w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' })); }
  function songWire() { if (SONG.g || !SONG.el) return; try { if (audio()) { const s = AC.createMediaElementSource(SONG.el); SONG.g = AC.createGain(); SONG.g.gain.value = 0; s.connect(SONG.g); SONG.g.connect(OUT); } } catch (e) {} }
  function songPrime(e) { if (e && e.target && e.target.closest && e.target.closest('#xmstart label')) return; const due = SONG.part && !SONG.part.hs && SONG.el && SONG.el.paused && !SONG.el.ended;      /* hs: silent for the narrator, not due */ if (SONG.open && !due) return; const a = songTag(); if (SONG.el) songWire(); else if (!a.getAttribute('src')) a.src = songSilence();
    try { const p = a.play(); if (p && p.then) p.then(() => { SONG.open = true; if (!SONG.part) a.pause(); }).catch(() => {}); } catch (e) {} }
  const songVol = v => { if (SONG.g) SONG.g.gain.setTargetAtTime(v * .8, AC.currentTime, .012);      /* a hair's glide, so no step is heard */ else if (SONG.el) try { SONG.el.volume = Math.max(0, Math.min(1, v)); } catch (e) {} };
  /* THE SONG CARRIES ON INTO THE TOWN AND STEPS ASIDE FOR THE NARRATOR (Christmas 15; owner: "I think the song can carry over to there and fade in and out (fade back in starts where fade out ended)
     when narrator talks"). Its first part is no longer ended with the walk down: `to` (58) only times that walk; the song plays on through the lane till they go in at the stable's door (SONG_DOOR, a fade
     in ms), where the second part begins at its own second as before. WHENEVER THE NARRATOR HAS A LINE (seqBusy) it fades out in SONG_HUSH ms, is PAUSED once it is silent, and only then does he begin
     (songWait, asked by seqTick); when he has done (his line and GAP) it plays on from the very second it was paused at and fades in over SONG_BACK ms. While paused: P.hs 1 or 2, P.at that second;
     songOn() stays true, songAt() and SONG.el.currentTime stand still, and the part's own fades wait too. */
  const SONG_HUSH = 800, SONG_BACK = 900, SONG_DOOR = 650;
  function songPlay(n, at) { const p = part(n), a = SONG.el; if (at != null) p.from = at; if (!a || SONG.done[n]) return false; SONG.done[n] = 1; songWire(); SONG.sh = isFinite(a.duration) && p.from > a.duration - 5 ? p.from : 0; p.from -= SONG.sh; if (p.to != null) p.to -= SONG.sh;      /* a song too short to have this part: from its beginning */ SONG.part = { n, from: p.from, to: p.to, t0: performance.now(), out: null, ms: 4000, k: seqBusy() ? 0 : 1, hs: 0, z: 0 }; try { a.currentTime = p.from; } catch (e) {} songVol(0); const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); return true; }
  /* the part ends: a fade of ms (4 s when not said); a fade already going is taken on from where it is; silent for the narrator, it is simply over */
  function songOut(ms) { const P = SONG.part, now = performance.now(); if (!P || P.out != null && !ms) return; if (P.hs) { SONG.part = null; return; } const v = P.out == null ? 1 : clamp(1 - (now - P.out) / P.ms, 0, 1); P.ms = ms || 4000; P.out = now - (1 - v) * P.ms; }
  /* the narrator's next line waits for this: true while the song is still on its way down to silence (never more than about two seconds) */
  const songWait = () => { const P = SONG.part, a = SONG.el; return !!(P && a && !P.hs && !a.paused && !a.ended && (P.w = (P.w || 0) + 1) < 120); };
  function songTick() { const P = SONG.part, a = SONG.el; if (!P || !a) return;
    const at = performance.now(), dt = Math.min(100, at - (P.last || at)), quiet = seqBusy(); P.last = at; P.k = clamp(P.k + (quiet ? -dt / SONG_HUSH : dt / SONG_BACK), 0, 1);
    if (P.hs) { P.t0 += dt; if (P.out != null) P.out += dt; if (P.hs === 1) { P.hs = 2; P.at = a.currentTime; } }
    if (quiet && P.k <= 0) { songVol(0); if (P.hs) { if (!a.paused) a.pause(); } else if (++P.z > 4) { a.pause(); P.hs = 1; } return; }
    P.z = 0; if (!quiet) P.w = 0; if (P.hs) { P.hs = 0; P.k = 0; if (Math.abs(a.currentTime - P.at) > .05) try { a.currentTime = P.at; } catch (e) {} const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); }
    if (a.paused && !a.ended) { if ((P.still = (P.still || 0) + 1) > 600) { SONG.part = null; return; } } else P.still = 0;      /* ten seconds and it will not play: the story goes on without it (the stable waits on the song's seconds) */ const now = performance.now(), end = P.n === 1 || P.to == null || isNaN(P.to) ? (isFinite(a.duration) ? a.duration : 1e9) : P.to;
    if (P.out == null && a.currentTime >= end - 4) P.out = now - Math.max(0, a.currentTime - (end - 4)) * 1000;
    let v = Math.min(1, (now - P.t0) / 2000); if (P.out != null) v = Math.min(v, 1 - (now - P.out) / P.ms);
    if (v <= 0 && P.out != null || a.ended) { a.pause(); songVol(0); SONG.part = null; return; } songVol(v * ease(P.k)); }
  const songOn = () => !!SONG.part, songAt = () => SONG.el ? SONG.el.currentTime + (SONG.sh || 0) : 0;
  // ---------- drawing the baked pieces ----------
  let c = null, GLO = null, SHD = null, MSK = null, RIM = null, HX = {};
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
  const H_STOPS = [0, .4, .78, 1], L_STOPS = [0, .45, .78, .97, 1];
  function glow(x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgb(col, a)); g.addColorStop(.35, rgb(col, a * .35)); g.addColorStop(1, rgb(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  /* the star: a round point and a soft halo, never arms */
  function star(x, y, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; glow(x, y, 52, [150, 170, 220], .3 * a); glow(x, y, 9, [255, 250, 235], .9 * a); c.fillStyle = rgb([255, 252, 240], a); c.beginPath(); c.arc(x, y, 1.7, 0, 7); c.fill(); c.restore(); }
  /* a figure from its pack, in the colour of the night round it, feet a little into the ground, a soft contact shadow under him */
  let FC = null; const SINK = .055;      /* his feet this much of his height into the ground (never floating) */
  /* a picture taken part of the way (a) to one dark colour, on the scratch canvas, its own shape and soft edge kept (no pale rim): used at once by the caller */
  function shade(im, a) { if (!FC) FC = mk(520, 600); const q = FC.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(9,8,13,' + a + ')'; q.fillRect(0, 0, 520, 600); q.globalCompositeOperation = 'source-over'; return FC; }
  function fig(who, pack, i, x, y, p, o) { const pk = PK[pack], me = META[pack], b = META[who]; o = o || {}; if (!pk || !pk.ready) return; const im = pk[((i | 0) % me.n + me.n) % me.n]; if (!im) return;
    if (!FC) FC = mk(520, 600); const q = FC.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = o.col || '#6c7196'; q.fillRect(0, 0, 520, 600); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); if (o.foot) { const g = q.createLinearGradient(0, me.ground - 26, 0, me.ground + 2); g.addColorStop(0, o.foot.replace(/^rgba?\(([^,]+,[^,]+,[^,)]+).*$/, 'rgba($1,0)')); g.addColorStop(1, o.foot); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .8 * (1 - (o.up || 0)); q.fillStyle = g; q.fillRect(0, me.ground - 26, 520, 60); q.globalAlpha = 1; }      /* o.foot: the ground's own tone comes up over his soles, and his shade lies under them; o.up: he is off the ground (0 to 1): no ground on his soles, and his shade, left on the ground, softens */ q.globalCompositeOperation = 'source-over';
    const s = 75 * p / b.px * ((o.m || b.m) / b.m), h = (o.m || b.m) * 75 * p;
    c.save(); c.fillStyle = o.up ? 'rgba(0,0,0,' + (.3 - .17 * o.up) + ')' : 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y + (o.foot ? h * SINK * .6 : 1), h * (.17 - .03 * (o.up || 0)), h * .022, 0, 0, 7); c.fill();
    c.translate(x, y + h * (o.sink == null ? SINK : o.sink)); c.scale(o.flip ? -s : s, s); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); if (o.lift) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, o.lift); c.drawImage(FC, 0, 0, im.width, im.height, -me.ax, -me.ground, im.width, im.height); } c.restore(); }
  /* the same figure as a flat shape on another canvas (his shadow), with the transform already set there */
  function figShape(q, who, pack, i, x, y, p, o) { const pk = PK[pack], me = META[pack], b = META[who]; o = o || {}; if (!pk || !pk.ready) return; const im = pk[((i | 0) % me.n + me.n) % me.n]; if (!im) return; const s = 75 * p / b.px * ((o.m || b.m) / b.m), h = (o.m || b.m) * 75 * p; q.translate(x, y + h * SINK); q.scale(o.flip ? -s : s, s); q.drawImage(im, -me.ax, -me.ground); }
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  // ---------- the scenes ----------
  /* THE HIGHER CAMERA (Dec 27 2026; owner: "Maybe camera higher", "If camera is even higher we can see fields spread out in back ground with dots of sheep in the distance - more epic Frame", "Build it in"):
     the eye is 2.2 m above the hilltop, so the men sit below the horizon, against the valley of fields and its mist. HILL_HZ: the horizon's place down the 540 frame (60%); HILL_Z: the frame's size by the
     fire, HILL_ZL: drawn back in the great light. The hills' pictures are baked from that eye (hills-layers.html?high=1); do not bring back the eye-level frame with the men against the sky. */
  /* THE MEN STAND AND SIT ON THE HILLTOP, NOT ON ITS EDGE (owner, Dec 28 2026: "shepherd need to be lowered a bit so their bodies feet aren't floating"): their painted places had their soles on the skyline
     itself; all of them, in every pose, with the grass at their feet and the fire, lie this many units lower (a man is about 125), the hill's own ground behind their ankles (done once, as the map is read) */
  /* the first hill has no sheepfold and no terrace lines (a ring round the sheep read as a halo in the gold, the lines as ripples on water: do not bring back) */
  const MEN_DN = 11, FIRE_DN = 9;
  const HILL_HZ = 324, HILL_Z = .8, HILL_ZL = .68, VAL_DIM = .5, VAL_DIMC = '8,12,40';
  /* THE OPENING SHOT (owner, Dec 27 2026: "Can we make opening scene similarly cinematic ?", "Build the short one", then "No need for camera to move a whole lot, maybe just the stars and down to shepherds"):
     the level opens on the stars alone, the horizon just under the frame's foot (HZ_OPEN), holds OPEN_HOLD ticks, then ONE eased move down in OPEN_TILT ticks, the far ridges, the dark valley and last
     the fire coming up, settling on the play frame (HILL_HZ). Only the horizon moves (S.hz); the zoom stays HILL_Z. Not on the ?m= jumps. Do not bring back a push-in or any further drift. */
  const HZ_OPEN = 584, OPEN_HOLD = 120, OPEN_TILT = 360, HUSH = 150, DARK_IN = 100, DARK_OUT = 45;
  /* THE DARK BEAT (owner's yes to the idea, Dec 27 2026): in the hush before the great light the stars dim and the fire sinks (S.dk rises in DARK_IN ticks and is held to HUSH), then the light comes
     and S.dk goes in DARK_OUT ticks. STAR_DK, FIRE_DK: how far the stars and the fire's glow go down in it. */
  const STAR_DK = .5, FIRE_DK = .55;
  /* THE HEAVENLY HOST (owner, Dec 27 2026: "When heavenly host come should [be] even brighter and more majestic"): from the narrator's n06 ("a multitude of the heavenly host") the light rises a SECOND
     time, S.H, 0 to 1 in HOST_UP ticks, is held at least HOST_HOLD (and as long as the chorus), and falls in HOST_DOWN when n07 is read, the first light after it (the whole fall FALL ticks). No angels
     are seen. S.host is the tick (S.t) n06 began, and S.ht counts ticks from then, as S.rt does from the first light: THE HOOK FOR THE MEN'S SECOND REACTION (packs not made yet).
     What the host's light does (all by S.H): the sky fills from the top down and the stars wash out; the valley and the far ridges are LIT for the first time, the far ridges'
     top edges rim-lit (the furthest most; never the valley's rises: lines on every rise read as waves on water); one wide soft cone of radiance comes down from above the frame's top (shafts(), drawn once, HX.sh; it comes slowly, H squared, and never moves or turns, only breathes a little in strength); the pool on the hill
     wider; the frame's corners and foot kept deep (the light glows by the dark round it).
     THE HOST IS GOLDEN (Christmas 9; owner: "I think the brighter light should be golden and not quite so pokey with rays"): the first light stays blue and silver; as S.H rises every part of the light
     goes from silver to ONE pale warm gold (HOST_CORE, HOST_GLOW, HOST_SKY, HOST_POOL, HOST_RIM, LIT_RIM; the valley by HOST_WASH, its hue laid on the land, then HOST_VAL), changing only in strength, never
     orange; the low sky keeps the night's blue, the corners go deep and warm (HOST_DEEP). The top of the frame keeps its gradation: only a small core is white. Do not bring back the blue-silver host or the five hard spoke rays.
     THE SHADOWS (Christmas 9; owner: "shadows should probably just be on sheep since shepherds and boy are directly under light the almost shouldn't have shadow"): the light is high over the fire, so the
     men under it throw none but a sliver at their feet (MAN_SHADOW of their height); the sheep, bushes, rocks and the tree throw SOFT shadows away from the place under the light, longer the further out
     (SHADOW_D0, SHADOW_D, SHADOW_MIN to SHADOW_MAX of their height), drawn small and laid large so their edges are soft (SHADOW_SOFT screen px to one of the layer's), SHADOW_A dark; the same in both lights.
     Do not bring back the men's long hard shadows. */
  const HOST_UP = 220, HOST_HOLD = 150, HOST_DOWN = 200, FALL = 250, HOST_SKY = [[255, 226, 160], [196, 140, 66], [70, 52, 48]], HOST_VAL = 'rgb(70,60,42)', HOST_RIM = '#ffdf9e', HOST_CORE = [255, 244, 214], HOST_GLOW = [250, 208, 132], HOST_POOL = [[255, 244, 214], [255, 234, 186], [246, 208, 136], [200, 162, 100]], HOST_WASH = 'rgb(206,160,84)', HOST_WASH_A = .7, SHAFT_HINT = .3, HOST_DEEP = '12,8,6';
  const SHADOW_SOFT = 4, SHADOW_A = .6, MAN_SHADOW = .1, SHADOW_D0 = 60, SHADOW_D = 220, SHADOW_MIN = .45, SHADOW_MAX = 1.8; let LIT_RIM = '#f2f6ff';
  /* SKIPPING BY A TAP (owner: "Need to test playing fast - is there a way to skip to next line"; then, on an iPhone: "Game starts clicking thru itself when I play"): TWO SWITCHES, never one.
     - &quick=1 on the link (QK, L.tapskip): NOTHING moves on by itself; every line, the opening, the hush and the chorus's hold keep their own pace UNLESS the owner TAPS (down and up
       within 300 ms; a hold walks, as ever, and is never a tap): one tap skips the one line being read, or the opening, the hush or the chorus's hold. The walk down is never hurried.
     - L.quick: the PLAYTEST's switch, set only from outside (m.quick): lines cut short by themselves, the chorus's hold and the walk down hurried. The link must never set it: do not bring back.
     Jumps: &m=light, host (a moment before n06), descent, lane, stable, inside, out. */
  const QK = Q.get('quick') === '1', HOST_SHAFT = .5, HOST_VIG = .78, FIRE_DARK = .26;
  /* THE VALLEY IS DARK AT NIGHT TOO (owner, of the higher camera: "The ground beyond and below should be dark too"). Since the hills were baked again in the walk down's colour script C
     (hills-layers.html, CN: the valley, its rises and its mist already a dark indigo, one family with the sky) the darkness is IN the baked pictures: VAL_NIGHT is 0 and the mist is drawn whole
     (VAL_MIST 1). Do not darken the valley twice; it must never read as a pale lake of water. */
  const VAL_NIGHT = 0, VAL_COL = '6,9,22', VAL_MIST = 1, HEAD_HAZE = [34, 50, 81];
  function valNight(k) { if (VAL_NIGHT * k <= 0) return; const g = c.createLinearGradient(0, -15, 0, -3); g.addColorStop(0, 'rgba(' + VAL_COL + ',0)'); g.addColorStop(1, 'rgba(' + VAL_COL + ',' + VAL_NIGHT * k + ')'); c.fillStyle = g; c.fillRect(-900, -15, 1800, 12.5); c.fillStyle = 'rgba(' + VAL_COL + ',' + VAL_NIGHT * k + ')'; c.fillRect(-900, -3, 1800, 700); }
  /* NO WALK ON THE HILL after the angels leave (owner, Dec 27 2026: "We don't need walk after angels leave, just everyone gets up slowly"): the boy's way off the hill (HWAY, HP) and its
     phase are out: do not bring back. HB: the boy's place by the fire [world x, feet under the horizon, pace], from the baked hill (need); the camera rests on it */
  const HB = [-88.8, 150, .9];
  const fresh = () => ({ t: 0, scene: null, ph: '', ready: false, timer: 0, cam: 0, d: 0, fr: 0, face: 1, L: 0, H: 0, host: 0, ht: 0, dk: 0, Z: HILL_Z, hz: HILL_HZ, rt: 0, said: {}, dawn: 0, x: 0, wom: 0, doorA: 0, bz: 0, knock: -1, inT: 0, run: 0, wd: 0, bw: 0, mk: -1, bs: -1, bk: -1, pc: PACE_EASY, wt: 0, rv: LSP, atDoor: 0 });
  /* the third pass's times, each in ticks (60 a second): a hand-over between scenes is about a quarter second down to the dark and a quarter up; the great light comes and goes in two seconds */
  const DOOR_STAY = 170, DOOR_IN = 30, DOOR_WAIT = 230;      /* the beat at the stable's open door before going in, and when they wait there (ticks) */
  const FADE = .07, LIGHT_UP = 120, LIGHT_DOWN = 120, DESCENT = 3300, DOOR_T = 100, LANE_X0 = 1100, LANE_C0 = 1295, LANE_CL = 112;      /* THE LANE, walked whole and without a stop (owner: "just remove inn door and stoppage there"): where the boy and the camera start in it, and the camera's left end on the run back. THE WALK IN BEGINS FURTHER ALONG (Christmas 15; owner: "Walk in town is too long"): by the alley's steps, 14 m from the stable's door (it was 25 m, LANE_X0 300, LANE_C0 495: do not bring back); the houses before it are seen only on the boy's run in the morning */
  /* THE STORY CARRIES ITSELF, AND THE CHILD'S TOUCH ADDS TO IT BUT NEVER HOLDS IT UP (Christmas 5; owner: "I want it playable but also keep moving and paced right"; for this story only,
     the game's rule "nothing moves on its own" is lifted by the owner). With no touch at all the story reaches its end card.
     - THEY WALK BY THEMSELVES in every walked part (the walk down, the lane, into the stable, the boy's way back in the morning): S.pc is the pace against each part's own (1): it goes to
       PACE_HOLD while the screen is held and to PACE_EASY when it is let go, eased (PACE_EASE a tick), never a stop and never a jump. Their pictures still follow the ground covered (wf).
     - THE WALK DOWN KEEPS TIME: it lasts the song's first part (or DESCENT ticks with no song) whatever the child does: see the walk down in update (PACE_LO, PACE_HI).
     - AT THE STABLE'S DOOR: DOOR_SELF ticks and it opens by itself; CHOICE_SELF ticks and the choice takes 'Go in.' by itself. STABLE_STAY: with no song, the quiet at the manger after the narrator's passage (it was half a second); OUT_STAND: they stand this long in the morning before the
       boy sets off; RUN_END: where he stops if the reading is long (off the picture's left). */
  const PACE_HOLD = 1.25, PACE_EASY = .8, PACE_EASE = .03, PACE_LO = .7, PACE_HI = 1.4, PACE_KEEP = .6, PACE_LOCK = 300, STABLE_STAY = 300, DOOR_SELF = 180, CHOICE_SELF = 480, OUT_STAND = 150, RUN_END = -420;
  const pace = S => { S.pc += ((want() ? PACE_HOLD : PACE_EASY) - S.pc) * PACE_EASE; return S.pc; };
  /* THINGS THAT ANSWER A TOUCH, QUIETLY (Christmas 5; owner: "should we put in lots of touchable things and make sure they are marked that way"; then, Dec 28 2026: "Can you also make a
     bunch of clickable things in the three scenes": some six to ten a scene, not all in reach at once; each a real thing already in the picture, never an icon, a counter or a score). A short tap (down and up within TAP_MS, the finger not moved TAP_PX) on one gives a small answer that stops
     nothing; a hold anywhere, on a thing too, only quickens the walk. They are LIGHTS, the water, or a few loose leaves:
       the hill: the brightest star (hstar) and any of the other bright stars (stars, SKY: the one touched swells once); the fire (fire: sparks rise, simulated); the far town (town: its
         windows light one after another and go out); the flocks in the valley and on the near slope (flock, fold: a soft light passes over the sheep; these two answer in the great light too,
         with no glimmer there); the tree (tree: its edge catches the light and a few leaves come loose, simulated); once the angels have gone, the star over the town (bstar);
       the walk down: the star (dstar), the other stars (stars), the pool (water: rings spread where it is touched, fixed on the water), the star's road on it (road: a light goes down it once; untouched it lies
         still), the town's windows (wtown), the two olives by the path (olive1, olive2: as the tree);
       the lane: the star (lstar), the lamp in the wall's niche (niche: it flares and steadies), two high windows (win0, win1: a warm light wakes behind one), two small lamps on the far
         roofs (roof0, roof1), the alley's steps (steps: starlight climbs them), the stone basin (basin) and the stable's door (sdoor: it opens, once they stand at it);
       the stable: the lamp on its shelf (lamp: it flutters and steadies), the manger (crib: the light from inside it swells softly once; the child is never seen), the star in the back wall's
         opening (wstar), the donkey and the ox (donkey, ox: their own picture a little brighter a while). Mary and Joseph are never lit.
     MARKED SUBTLY: when a thing first comes into reach it gives ONE soft slow glimmer of its own light (the water one faint ring), GLIM_T ticks; again only if it has never been touched and
     GLIM_AGAIN ticks have gone (a minute: so every other thing in reach has its turn before one comes round again); NEVER TWO AT ONCE (GLIM_GAP ticks between any two: one special thing at a time). No outline, icon, arrow or bounce: do not add one. One side message, once,
     with the first glimmer: "Touch what glimmers." (HINT_T ticks, or until a thing is touched or the narrator speaks). No sound answers a touch (silence is the ground).
     reach(id, x, y, r, fn, on, quiet): a scene's drawing names each thing in reach every frame, at its place in the 960 x 540 picture (r its finger's reach, or on(x, y) for an area);
     it answers the thing's glimmer now (0 to 1). since(id): ticks since it was last touched. A sheep, an animal or a tree answers with light only: a painted
     still is never moved, leaned or stretched in code. */
  const GLIM_T = 90, GLIM_AGAIN = 3600, GLIM_GAP = 200, TAP_MS = 300, TAP_PX = 16, HINT_T = 330, RIP_T = 130, HSTAR = [-174, -170.5], ST_LAMP = [1305, 603], ST_CRIB = [1290, 826], ST_CHILD = [1334, 814, 1465, 802], ST_WIN = [536, 450];
  /* the bright stars of the hill's painted sky that answer (besides HSTAR): [x, y in the hill's units, 1: a warm one, size]; the second is the one that glimmers */
  const SKY = [[24.7, -231.6, 1, 1], [-72.8, -252.8, 1, 1.1], [114.7, -375.9, 0, 1.2], [-208.4, -309.1, 0, 1.1], [-70.3, -169.7, 0, 1.1], [-498.4, -332.8, 0, 1], [207.8, -293.4, 0, 1], [24.1, -316.6, 0, 1], [-207.8, -130.3, 0, .8], [-104.7, -141.6, 0, .8], [-47.2, -228.4, 0, .8],
    [-76, -207, 0, 1.2], [88.7, -220.6, 0, 1.1], [227.8, -203.4, 0, .8], [157.2, -144.1, 0, .8], [384.1, -200.9, 0, .9], [560.3, -140.9, 0, .9], [357.2, -239.1, 0, .8], [239.1, -138.4, 1, .8], [-548.4, -187.2, 0, .8], [-419.1, -232.2, 1, .8], [-440.9, -124.7, 0, .8]];
  /* the flocks painted in the hill's valley: [x, y, half its length, half its height, the pace of the land it lies on] (the hill's units); FOLD: the one on the near slope at the right */
  const FLOCKS = [[-418, 82, 96, 22, .05], [-219, 50, 66, 14, .03], [434, 77, 62, 14, .04]], FOLD = [470, 106, 52, 30, .11], TOWN_W = [[313.6, -33.6], [333.8, -33.5], [307.9, -31], [348.7, -28.8]];
  /* the lit windows painted in the walk down's town: [metres along it, metres up]; the lane's high windows: [x, foot, wide, tall, z] in metres (measured on its painted houses) */
  const WALK_W = [[22.4, 6.5], [42.2, 6.4], [16.8, 3.9], [56.8, 1.8], [125.5, 4.9], [169.8, 3.5]], LANE_W = [[12.09, 3.52, .25, .7, 12.8], [14.9, 3.58, .27, .66, 12.8]];
  const ROOF_X = [[600, 792], [66, 238]];      /* where on the picture each far roof's lamp is in sight (nearer houses hide it before and after) */
  const TCH = { list: [], m: {}, gl: null, g0: -1e9, sparks: [], rip: [], leaf: [], sky: {}, fk: 0, lit: {}, hint: 0, dn: 0 };
  const swell = (t, up, dn) => t < 0 ? 0 : t < up ? ease(t / up) : 1 - ease((t - up) / dn), since = id => TCH.m[id] ? st.t - TCH.m[id].hit : 1e9;
  function tchReset() { TCH.list.length = 0; TCH.m = {}; TCH.gl = null; TCH.g0 = (st ? st.t : 0) - GLIM_T - GLIM_GAP + 60;      /* a scene's first glimmer comes about a second after it is seen */ TCH.sparks.length = 0; TCH.rip.length = 0; TCH.leaf.length = 0; TCH.sky = {}; TCH.fk = 0; TCH.lit = {}; }
  function reach(id, x, y, r, fn, on, quiet) { const t = st.t, m = TCH.m[id] || (TCH.m[id] = { seen: t, last: -1e9, hit: -1e9 }); TCH.list.push({ id, x, y, r, fn, on });
    if (!quiet && m.hit < 0 && fade.a < .05 && t - m.seen > 30 && t - m.last > GLIM_AGAIN && t - TCH.g0 > GLIM_T + GLIM_GAP) { TCH.gl = id; TCH.g0 = m.last = t;
      if (!TCH.hint && !G.cap && !G.capQ.length && !seqBusy() && G.state !== 'choice') { TCH.hint = t; G.hint = 'xmTouch'; words('', 'Touch what glimmers.', 'cap hint'); document.body.classList.add('capped'); } }
    const u = (t - TCH.g0) / GLIM_T; return TCH.gl === id && u < 1 ? Math.pow(Math.sin(Math.PI * u), 2) : 0; }
  function tchTap(x, y) { if (!L.on || !st || !st.ready || fade.a > .3 || G.state === 'end') return; let best = null, bd = 1;
    for (const o of TCH.list) { const d = o.on ? (o.on(x, y) ? .6 : 9) : Math.hypot(x - o.x, y - o.y) / o.r; if (d < bd) { bd = d; best = o; } } if (!best) return;
    TCH.m[best.id].hit = st.t; if (TCH.gl === best.id) TCH.g0 = Math.min(TCH.g0, st.t - GLIM_T); hintOff(); if (best.fn) best.fn(x, y); }
  function tchTick() { for (let i = TCH.sparks.length - 1; i >= 0; i--) { const p = TCH.sparks[i]; p.x += p.vx + .1 * Math.sin(p.t * .17 + p.ph); p.y += p.vy; p.vy *= .986; p.vx *= .985; if (++p.t >= p.life) TCH.sparks.splice(i, 1); }
    for (let i = TCH.leaf.length - 1; i >= 0; i--) { const p = TCH.leaf[i]; if (++p.t < 0) continue; const s = Math.sin(p.t * .055 + p.ph); p.vy += (.62 - .3 * Math.abs(s) - p.vy) * .06; p.x += .22 + .75 * s; p.y += p.vy; p.a = p.ph + .9 * Math.cos(p.t * .055 + p.ph); if (p.t >= p.life) TCH.leaf.splice(i, 1); }      /* a loose leaf falls slowly from side to side */
    while (TCH.rip.length && st.t - TCH.rip[0].t0 > RIP_T + 40) TCH.rip.shift(); if (TCH.hint > 0 && st.t - TCH.hint > HINT_T) { TCH.hint = -1; hintOff(); } }
  TCH.tick = tchTick;      /* for tests: the leaves, sparks and rings alone, with the story held */
  /* THE MORNING (Christmas 16; owner: "ending needs all of them running and praising"): ALL THREE PRAISE, THEN RUN back along the lane, the way they came; every picture filmed, none moved in code.
     At the stable's door, turned to its light: the boy stands and lifts his face to the sky; the younger shepherd kneels with his face lifted; the old one kneels bowed, lifts his face and opens his
     hands, takes his staff and gets up. Each then sets off to the left in his own time, the boy first and the old man last (a few steps of his walk, his filmed change, his run).
     As the last passage ("glorifying and praising God") is read ALL THREE STOP AND PRAISE, one after another, each on his own spot (Christmas 17): the boy throws both arms up and leaps, the younger man
     lifts his open arms and his face, the old one his staff and his open hand; then each runs on, and the end card waits until they have. JOY: his filmed stop, praise and start (one clip, praise1.mp4,
     cut by sources/bonus-christmas/clip/praise/cut-joy.py, which prints this): in, out: the pictures of his run loop it takes over from and gives back to; p: its pictures in the order played; d: how
     long each lasts (the clip's own 24ths of a second); g: the ground covered by the start of each, at his pack's height: none at all while he stands; up: how far each picture is off the ground;
     m: where the clip is cut (a picture that would have read as a cross left out), a short melt. In and out there is none: they are next pictures of one stride.
     He stops only at that picture of his run, so his spot is the stride's: room: a man stops at the last stride that leaves him this far (units) behind the one ahead; he does not start again before him;
     wait: [his picture, the other's]: he stays at this one (standing, his face up; or his arms up) until the one ahead has come to that one, so they praise one after another and then together.
     pic: his praise pack's pictures by time, [ticks, picture] ... (xmas-{boy,old,young}-praise, cut from the hills' own clips: sources/bonus-christmas/clip/praise/cut-praise.py); at the last one he sets
     off; from: the walk's picture he steps off in (feet together); x: where he is at the door; v: his run (units a tick at the pace 1); the men keep near the boy: gap, the
     units behind him each likes, lo to v his speeds. While they walk or run EVERY PICTURE IS BY THE GROUND COVERED (WK_GAIT), never by the clock. melt: ticks a change of pose melts; cam: the boy's
     place from the picture's middle; off: ticks they run on before the end card;
     wall: between these the near dark wall would stand before one of the three as they praise (the screen held: he is already there when the passage begins), so the boy runs on past it first. lit: their colour in the morning's light (from the night's, as the grey comes), so their faces and hands read. A pack that has not come: he only walks; nothing stands in. */
  const MORN = { melt: 7, cam: 235, stop: 1, off: 75, wall: [1000, 1478], lit: [116, 107, 108],
    old: { x: 2452, from: 10, v: 2.1, lo: 1.4, gap: 380, after: 'young', room: 125, wait: [[5, 16], [12, 18]], pic: [[0, 0], [14, 0], [84, 12], [134, 12], [276, 36], [282, 36]] },
    young: { x: 2340, from: 15, v: 2.4, lo: 1.45, gap: 200, after: 'boy', room: 125, wait: [[17, 26]], pic: [[0, 0], [116, 0], [238, 20], [244, 20]] },
    boy: { x: 2112, from: 13, v: RSP, pic: [[0, 0], [22, 0], [56, 6], [176, 6], [206, 1], [212, 0]] } },
    JOY = { boy: { in: 0, out: 9, p: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 26, 25, 17, 16, 15, 14, 13, 12, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], d: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 8, 14, 14, 10, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], g: [0.0, 6.0, 11.4, 15.9, 20.1, 23.7, 26.6, 29.6, 32.8, 35.4, 37.7, 39.2, 39.9, 40.6, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 41.1, 42.0, 44.4, 48.3, 55.0, 63.6, 72.2, 80.8, 89.4, 98.0, 106.6, 115.3, 123.9, 132.5, 141.1, 149.7, 158.3, 166.9, 175.5], up: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 17, 21, 17, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    young: { in: 7, out: 7, p: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], d: [2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4, 10, 16, 14, 3, 2, 2, 2, 2, 2, 2, 3, 3, 3, 2, 2, 2, 2], g: [0.0, 10.6, 19.6, 27.7, 35.2, 41.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 44.5, 49.5, 54.1, 60.0, 67.4, 76.3] },
    old: { in: 9, out: 1, p: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], d: [3, 3, 3, 3, 4, 4, 2, 2, 3, 2, 4, 12, 14, 8, 2, 3, 2, 3, 3, 3, 3, 3, 3, 2], g: [0.0, 9.1, 15.1, 19.0, 20.0, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 20.1, 22.5, 26.3, 31.2, 37.8, 43.6], m: [9, 16] } };
  const mornPic = (a, t) => { let k = 0; while (k < a.length - 2 && t >= a[k + 1][0]) k++; const [t0, p0] = a[k], [t1, p1] = a[k + 1]; return Math.round(p0 + (p1 - p0) * clamp((t - t0) / (t1 - t0), 0, 1)); };
  for (const w in JOY) { const J = JOY[w]; J.t = [0]; for (const d of J.d) J.t.push(J.t[J.t.length - 1] + d); J.end = J.t[J.d.length]; J.all = J.g[J.d.length]; J.still = J.g.find((v, i) => v === J.g[i + 1] && v === J.g[i + 2]); let k = J.g.findIndex(v => v >= J.still - .5); J.stop = k; while (J.g[k + 1] <= J.still + .2) k++; J.go = k; }      /* stop, go: the first and the last of his standing pictures */
  /* may he stop here? (he is at the picture of his run that the clip begins at): the boy at once; a man once the one ahead has stopped, and only if a stride further on would be too near him */
  const joyNow = (S, m, M, w, r) => { if (S.ph !== 'run' || S.run < MORN.stop || m.joy || !PK[w + 'Joy'] || !PK[w + 'Joy'].ready) return false; if (!M.after) return m.x <= MORN.wall[0] || m.x >= MORN.wall[1]; const a = S.e3.find(q => q.who === M.after); return a.joy > 0 && m.x - r * META[w + 'Run'].n * WK_GAIT[w].st - r * JOY[w].still < a.spot + M.room; };
  function mornTick(S, pc) {
    if (!S.e3) { S.e3 = ['old', 'young', 'boy'].map(who => ({ who, x: MORN[who].x, md: 'pose', a: MORN[who].pic, t: 0, g: 0, v: .5, pk: who + 'Praise', i: 0, flip: false, ml: 0 })); S.x = MORN.boy.x; }
    const ok = k => PK[k] && PK[k].ready; let run = false;
    for (const m of S.e3) { const w = m.who, M = MORN[w], G = WK_GAIT[w], was = [m.pk, m.i, m.flip]; m.t++; if (m.ml > 0) m.ml--;
      if (m.md === 'pose') { if (ok(w + 'Praise')) { m.pk = w + 'Praise'; m.i = mornPic(m.a, m.t); } else { m.pk = w; m.i = M.from; m.flip = true; }
        if (m.t < m.a[m.a.length - 1][0]) continue; m.md = 'walk'; m.g = 0; m.v = .5; }
      const r = TWN.info.people[w] / META[w].m, J = JOY[w];
      if (m.md === 'joy') { const k = m.k, mv = k < J.stop || k > J.go, a = M.after && S.e3.find(q => q.who === M.after);      /* the clip's own time; while he is slowing or starting, faster or slower with his run */
        if (!a || a.md !== 'joy' || a.k > JOY[M.after].go || k !== J.go && !(M.wait || []).some(u => u[0] === k && a.k < u[1])) m.jt += .4 * (mv ? clamp(m.v * pc / (WK_GAIT[w].st * r / 5), .85, 1.35) : 1);
        while (m.k < J.d.length && m.jt >= J.t[m.k + 1]) m.k++; const q = Math.min(m.k, J.d.length - 1), g = J.g[q] + (J.g[q + 1] - J.g[q]) * clamp((m.jt - J.t[q]) / J.d[q], 0, 1); m.x = m.x0 - g * r; m.i = J.p[q]; m.up = J.up ? J.up[m.i] / 21 : 0; if (J.m && q !== k && J.m.includes(q)) { m.ml = MORN.melt; [m.pk0, m.i0, m.flip0] = was; } run = run || mv;
        if (m.k >= J.d.length) { m.md = 'run'; m.joy = 2; S.joyT = S.t; m.g = (J.out - G.j[0] + META[w + 'Run'].n) % META[w + 'Run'].n * G.st; m.pk = w + 'Run'; m.i = J.out; m.up = 0; } if (w === 'boy') S.x = m.x; continue; }
      const run1 = m.md === 'run' || m.md === 'toRun', gap = m.x - S.x, vt = !run1 ? LSP : w === 'boy' ? M.v : clamp(LSP + (gap - M.gap) * .01, M.lo, M.v); m.v += (vt - m.v) * .04;
      if (m.x > RUN_END) { m.x -= m.v * pc; m.g += m.v * pc * META[w].m / TWN.info.people[w]; } m.flip = true; run = run || run1;
      if (m.md === 'walk') { m.pk = w; m.i = M.from + m.g / STRIDE[w]; if (m.i >= G.w && ok(w + 'Run') && ok(w + 'ToRun')) { m.md = 'toRun'; m.g -= (G.w - M.from) * STRIDE[w]; } }
      if (m.md === 'toRun') { m.pk = w + 'ToRun'; m.i = wkStep(G.up, m.g); const gu = G.up[G.up.length - 1]; if (m.g >= gu) { m.md = 'run'; m.g -= gu; } }
      if (m.md === 'run') { m.pk = w + 'Run'; m.i = G.j[0] + Math.floor(m.g / G.st);
        if (Math.floor(m.i) % META[m.pk].n === J.in && Math.floor(was[1]) !== Math.floor(m.i) && joyNow(S, m, M, w, r)) { m.md = 'joy'; m.joy = 1; m.jt = m.k = 0; m.x0 = m.x; m.spot = m.x - J.still * r; m.pk = w + 'Joy'; m.i = J.p[0]; } }
      if ((was[0] !== m.pk && (was[0].endsWith('Praise') || m.pk.endsWith('Praise')))) { m.ml = MORN.melt; [m.pk0, m.i0, m.flip0] = was; }
      if (w === 'boy') S.x = m.x; }
    if (!S.off && S.e3.every(m => m.md === 'run')) { S.off = 1; for (const m of S.e3) for (const k of ['Praise', 'ToRun']) delete PK[m.who + k]; }      /* they are all running: the pictures of the door go (21 MB) */
    if (run || S.e3.some(m => m.md === 'walk')) step(run ? 15 : 28); }
  const fade = { a: 1, to: 0, then: null, sp: .05 };
  function fadeTo(then, sp) { fade.to = 1; fade.then = then; fade.sp = sp || FADE; }
  function fadeTick() { if (fade.a < fade.to) { fade.a = Math.min(fade.to, fade.a + fade.sp); if (fade.a >= 1 && fade.then) { const f = fade.then; fade.then = null; f(); } } else if (fade.a > fade.to && st.ready) fade.a = Math.max(fade.to, fade.a - fade.sp); }
  function scene(name, ph) { const old = st.scene; chorusOut(); st.ready = false; st.scene = name; st.ph = ph; st.timer = 0; G.state = 'wait'; hintOff(); tchReset(); if (old === 'inside') free('st');      /* it is dark: the stable's figures go before the morning's come */
    need(name).then(() => { setTimeout(() => warm(name), 5000); if (!st || st.scene !== name) return; if (name === 'descent') free('hills', 'hills-n-0');      /* the walk down keeps only the hills' first page, for its stars (wkStars): the same sky */
      if (old === 'descent' && name === 'lane') { free('hills'); free('walk'); for (const k of ['boy', 'old', 'young']) for (const r of RUNPK) delete PK[k + r[0]]; } if (old === 'inside') free('st'); st.ready = true; fade.to = 0; }); }
  const want = () => G.state === 'play' && (keys.r || held() || TCH.dn > 0 && performance.now() - TCH.dn > TAP_MS);      /* TCH.dn: a finger that was already down when the walking began still counts (the engine's own hold begins only with a touch made in play) */
  function hintOff() { if (G.hint && String(G.hint).startsWith('xm')) clearHint(G.hint); }
  function step(k) { if (st.t % k === 0 && audio()) stepOn('dirt', L1_STEP * .5); }
  function update() {
    if (!L.on || !st) return; st.t++; G.capGo = true; fadeTick(); songTick(); seqTick(); if (!st.ready) return; st.timer++; tchTick();
    const w = want(), S = st;
    if (S.scene === 'hills') {
      /* the hills open on the fire: the narrator's first passage and the few words by the fire, then the light at once. No errand before it (owner: "the going down and getting sheep thing unnecessary": do not bring back) */
      /* NO SHEPHERD SPEAKS ON THE HILL (owner, Dec 27 2026: "you can remove all the words of the shepherds"): only the narrator reads; where their lines were, a short hush (HUSH ticks). Their words and
         recordings are kept, unused (old01, boy01, boy02, old02, boy03, old03, old04): do not bring them back without the owner's word */
      if (S.ph === 'intro') { S.hz = lerp(HZ_OPEN, HILL_HZ, ease((S.timer - OPEN_HOLD) / OPEN_TILT)); if (S.timer >= OPEN_HOLD + OPEN_TILT) { S.hz = HILL_HZ; S.ph = 'fire'; seq(['n01'], () => { if (S.ph === 'fire') { S.ph = 'hush'; S.timer = 0; } }); } }
      else if (S.ph === 'hush') { S.dk = ease(S.timer / DARK_IN); if (S.timer > HUSH) { S.ph = 'light'; S.timer = 0; } }
      else if (S.ph === 'light') { S.L = ease(S.timer / LIGHT_UP); S.dk = Math.max(0, S.dk - 1 / DARK_OUT); const toCh = () => { S.ph = 'chorus'; S.timer = 0; chorus(); }; if (S.timer === 30) seq(['n02', ['n03', chorusIn], ['n06', hostIn]], toCh); if (S.mh && S.timer === LIGHT_UP + 60) seq([['n06', hostIn]], toCh); }
      else if (S.ph === 'chorus') { S.L = 1; if (S.timer > (S.chorusLen || 45) && (!S.host || S.t - S.host > HOST_UP + HOST_HOLD)) { S.ph = 'fadeL'; S.timer = 0; chorusOut(); seq(['n07']); } }
      else if (S.ph === 'fadeL') { /* the host's light falls first, slowly, and the first light after it */ S.H = S.host ? 1 - ease(S.timer / HOST_DOWN) : 0; S.L = 1 - ease((S.timer - (FALL - LIGHT_DOWN)) / LIGHT_DOWN); if (S.timer >= FALL) { S.L = 0; S.H = 0; S.ph = 'rise'; S.after = true; S.timer = 0; } }
      /* in the returned dark by the fire they get up slowly, one after another (rise), nothing for the child to do; then down to the walk, once the narrator has done */
      else if (S.ph === 'rise') { if (S.timer >= RISE_END && !seqBusy() && !S.gone) { S.gone = 1; fadeTo(() => { scene('descent', 'walk'); S.d = 0; }); } }
      if (S.ph === 'light' || S.ph === 'chorus' || S.ph === 'fadeL' || S.after) S.rt++; if (S.host) { S.ht++; if (S.ph === 'light' || S.ph === 'chorus') S.H = ease((S.t - S.host) / HOST_UP); }
      if (L.quick && S.ph === 'chorus') S.timer += 4;
      S.Z = HILL_Z - (HILL_Z - HILL_ZL) * S.L; const tc = clamp(HB[0] + 80 / HB[2], 0, 540) * (1 - S.L); S.cam += (tc - S.cam) * .05;
    } else if (S.scene === 'descent') {
      /* THE WALK DOWN IS WALKED AT A WALKING PACE, never quicker legs, AND KEEPS TIME (Christmas 5): they walk by themselves and reach its end as the song's first part ends, whatever the
         child does. T: its length in ticks (the song's part less 5 s; DESCENT with no song), the whole way (WK_TRAVEL) made for about 58 s of it (S.w0: a shorter part comes in further along
         the same way). Each tick: tl the ticks left (by the song's own clock while it plays, else counted, S.wt), R the way left in ticks at the pace 1, so R / tl is the pace that would
         end on time; a hold (or none) pulls it toward PACE_HOLD (PACE_EASY) by a share (PACE_KEEP of it at the start, nothing at the end: so the pace drifts no more than about a seventh either way along the walk); the pace is kept in PACE_LO to PACE_HI and
         EASED (S.pc), never a jump; in the last PACE_LOCK ticks it is left as it is (a small way left over a small time would make them hurry or dawdle at the very end). NO TALKING here (owner: "no talking cause the song is carrying it"): do not bring back the three lines (boy04, yng02, old05; kept, unused) */
      const T = SONG.el ? Math.max(1500, (part(1).to - part(1).from - 5) * 60) : DESCENT; S.wT = T; const WY = wkWay(S); S.way = WY.s;      /* S.d is the share of the walk down's TIME; where they are on the way for it, and their run down the open slope: wkWay (the walk down's own block) */
      if (S.ph === 'walk') { if (S.timer === 2) { if (songPlay(1)) S.song1 = 1; G.state = 'play'; }
        if (S.timer >= 2 && S.d < 1) { const P = SONG.part, a = SONG.el, live = S.song1 && P && a && !a.paused && P.to != null && !isNaN(P.to), tl = live ? ((isFinite(a.duration) ? Math.min(P.to, a.duration) : P.to) - 5 - a.currentTime) * 60 : T - S.wt;
          const R = (1 - S.d) * T, f = 1 + ((w ? PACE_HOLD : PACE_EASY) - 1) * PACE_KEEP * clamp(tl / T, 0, 1); if (tl > PACE_LOCK) S.pc += (clamp(R / tl * f, PACE_LO, PACE_HI) - S.pc) * PACE_EASE; S.wt++;
          S.d = Math.min(1, S.d + S.pc / T + (L.quick ? .003 : 0)); step(WY.v > 1.6 ? 16 : 30); }
        if (S.d >= 1 && !S.gone2) { S.gone2 = 1; fadeTo(() => { scene('lane', 'walk'); S.x = LANE_X0; S.cam = LANE_C0; }); } }      /* the song plays on into the lane */
    } else if (S.scene === 'lane') {
      const D = TWN.info, SX = (D.stable.x0 + (D.stable.door.u0 + D.stable.door.u1) / 2) * 75;
      if (S.ph === 'walk') { if (S.timer === 2) { G.state = 'play'; if (!S.song1 && SONG.el && !SONG.part && songPlay(1, part(1).to - 5)) S.song1 = 1; }      /* a link straight to the lane: the song from where the walk down leaves it */ let moving = false; const pc = pace(S);
        if (S.timer >= 2 && S.x < SX - 70) { S.x += LSP * pc; S.wd += LSP * pc; moving = true; step(28); } S.moving = moving;
        /* ONLY THE NARRATOR SPEAKS IN THIS LEVEL (owner, Dec 27 2026: "Remove them all - only narrator and sound effects and music.. remove Mary and Joseph too"): no shepherd, woman, Mary or Joseph says a line; what happens is SHOWN. Their words and recordings are kept, unused: do not bring them back without the owner's word. The baby's far cry is a sound and stays */
        if (S.x > LANE_X0 + 110 && !S.said.b7) { S.said.b7 = 1; cry(); }
        if (S.x > 1500 && !S.said.n8) { S.said.n8 = 1; seq(['n08'], () => { S.said.n8 = 2; }); }      /* read as they come to the stable, never a stop */
        /* AT THE STABLE'S DOOR (Christmas 5): once they stand there and the narrator has done, a touch on the door opens it (S.doorWant; a touch on it earlier is kept), and untouched it opens
           by itself after DOOR_SELF ticks. With the door open the one choice is asked; left alone CHOICE_SELF ticks it takes 'Go in.' by itself (nothing counts down on the screen).
           Then a short beat (go in) or a held one (wait at the door), and in; no words */
        S.there = S.x >= SX - 70 && S.said.n8 === 2 && !seqBusy();
        if (S.there && !S.openAt && G.state === 'play') { S.atDoor++; if (S.doorWant || S.atDoor > DOOR_SELF || L.quick) S.openAt = S.t; }
        if (S.openAt && !S.said.c2 && S.t - S.openAt > LN_SWING + 25 && G.state === 'play') { S.said.c2 = 1; S.askAt = S.t; L.asking = 'door'; offer('xmas', 'Go in.', 'Wait at the door.'); }
        if (L.asking === 'door' && G.state === 'choice' && S.t - S.askAt > CHOICE_SELF) window.pick(true);
        if (S.doorAt && S.t >= S.doorAt - 30 && !S.songX) { S.songX = 1; songOut(SONG_DOOR); }
        if (S.doorAt && S.t >= S.doorAt && !S.gone4) { S.gone4 = 1; fadeTo(() => { scene('inside', 'in'); st.inT = 0; }); } }
      /* the grey morning: they praise at the stable's door, then all three run back along the lane while the narrator reads (THE MORNING, mornTick); 'run' is only the last passage's part of it, and the end card comes soon after it */
      else if (S.ph === 'out') { S.dawn = Math.min(1, S.dawn + 1 / 420); if (S.timer === 2) G.state = 'play'; if (S.timer === 20) seq(['n10'], () => { S.ph = 'run'; }); mornTick(S, pace(S)); }
      else if (S.ph === 'run') { S.dawn = Math.min(1, S.dawn + 1 / 420); S.run++; mornTick(S, pace(S));
        if (S.run > 20 && !S.said.n11) { S.said.n11 = 1; S.n11 = S.t; seq(['n11'], () => { S.endAt = S.t + 30; }); }
        if (S.endAt && S.t >= S.endAt && S.e3.every(m => m.md !== 'joy') && S.t - (S.joyT || 0) > MORN.off || S.said.n11 && S.t - S.n11 > 1500) finish(); }
      const tc = clamp(Math.max(S.x + (S.ph === 'walk' ? 195 : MORN.cam), S.ph === 'walk' ? LANE_C0 : 0), LANE_CL, SX); S.cam += (tc - S.cam) * (S.ph === 'run' ? .08 : .06);
    } else if (S.scene === 'inside') {
      /* THE WALK IN (owner: "when they reach the stable they should walk in a kneel and assume the positions they are in"; Christmas 15: "when the shepherds walk in it's too slow motion"): the three come in
         from the dark at the left with the SAME walks as in the lane, over STB.way units of ground at STB.pace units a tick (times pace: about a metre a second), each one's picture by how far he has come (S.g).
         Each man walks straight into his kneeling (S.mk the old man's ticks since he reached his place, S.my the young man's, a step behind). The boy STANDS looking down (S.bs), then kneels (S.bk).
         NOBODY EVER HOLDS A PICTURE IN MID MOVE (owner: "he gets stuck halfway"): he waits standing upright, and once a kneel or the lift has begun it runs on this scene's own ticks to its end.
         THE SONG NEVER HOLDS THE SCENE: he kneels after STB.stand ticks with no song; with one, at its own moment (kneel) if that comes within STB.songWait ticks, else then. So that it does, the second part
         is begun late enough for its moment to fall as he is down (STB.toKneel ticks after they come in; never before its own `from`). The scene stays until the part has faded, but never past S.max ticks */
      S.it = (S.it || 0) + 1; if (S.mk >= 0) S.mk++; if (S.my >= 0) S.my++; if (S.bs >= 0) S.bs++; if (S.bk >= 0) S.bk++;
      if (S.ph === 'in') { if (S.timer === 2) { G.state = 'play'; S.g = 0; const p2 = part(2), at = Math.max(p2.from, num('kneel') - STB.toKneel / 60), len = p2.to - at; S.song2 = songPlay(2, at); S.max = 60 * (len > 0 && len < 90 ? len + 25 : 75); } if (S.timer >= 2) { S.g += STB.pace * pace(S); S.inT = Math.min(.7, .7 * S.g / STB.way); step(30); }
        if (S.inT >= .7) { S.ph = S.song2 ? 'near' : 'kneel'; S.timer = 0; S.bs = 0; G.state = 'wait'; hintOff(); if (!S.song2) seq(['n09'], () => { S.said.done = 1; }); } }
      else if (S.ph === 'near') { if (S.timer >= STB.stand && (!songOn() || S.timer >= STB.songWait || songAt() >= num('kneel') - STB.kneel / 60)) { S.ph = 'kneel'; S.timer = 0; } }
      else if (S.ph === 'kneel') { const lead = S.song2 ? 0 : STB.stand, KN = lead + STB.kneel + 20; if (S.timer >= lead && S.bk < 0) S.bk = 0; S.inT = .7 + .3 * ease(S.timer / KN); if (S.timer >= KN) { S.ph = 'still'; S.timer = 0; } }
      else if (S.ph === 'still') { if (S.song2 && S.timer === 50) seq(['n09'], () => { S.said.done = 1; }); if (S.said.done) { S.ph = 'hold'; S.timer = 0; } }
      else if (S.ph === 'hold') { if (S.song2 && S.it > S.max) songOut(); if (S.timer > (S.song2 ? 200 : L.quick ? 30 : STABLE_STAY) && (L.quick || S.bk > STB.held) && (!songOn() || S.it > S.max + 300) && !S.gone3) { S.gone3 = 1; fadeTo(() => { scene('lane', 'out'); S.dawn = 0; }, S.song2 ? .012 : 0); } }
      /* the men: each goes from his walk into his kneeling at his own place, whatever the boy is doing */
      if (S.g != null) { if (S.ph !== 'in' && S.my == null) S.g += STB.pace * Math.max(.8, S.pc); if (S.mk < 0 && S.g >= STB.way + STB.men.old.lag) S.mk = 0; if (S.my == null && S.g >= STB.way + STB.men.young.lag) S.my = 0; }
    }
  }
  /* the Hallelujah chorus: its hook; silent until a recording we may use is put at assets/sfx/xmas-hallelujah.mp3 (asked for with the hills' pictures: with none, the light holds under a second and goes) */
  /* build 972 (owner: the "Fear not" to be the Hallelujah chorus): it comes in soft under the narrator as he reads "Fear not" (chorusIn), swells when he has done (chorus), holds ten seconds, and goes with the light (chorusOut) */
  function chorusIn() { if (CH.s || !CH.p) return; CH.p.then(b => { if (!b || !audio() || !st || CH.s) return; AC.decodeAudioData(b.slice(0), buf => { if (!st || CH.s || (st.ph !== 'light' && st.ph !== 'chorus')) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf; g.gain.value = st.ph === 'chorus' ? .55 : .13; s.connect(g); g.connect(OUT); s.start(); CH.s = s; CH.g = g; s.onended = () => { if (CH.s === s) CH.s = CH.g = null; }; }, () => {}); }); }
  function chorus() { st.chorusLen = CH.done && !CH.b ? 45 : 600; if (CH.g) { try { const t = AC.currentTime; CH.g.gain.cancelScheduledValues(t); CH.g.gain.setValueAtTime(CH.g.gain.value, t); CH.g.gain.linearRampToValueAtTime(.55, t + 1.5); } catch (e) {} } else chorusIn(); }
  /* n06 begins: the host. The chorus, soft under the narrator till now, comes up a little with the second light (its full swell still when he has done, chorus()) */
  function hostIn() { if (!st || st.host) return; st.host = st.t || 1; st.ht = 0; if (CH.g) { try { const t = AC.currentTime; CH.g.gain.cancelScheduledValues(t); CH.g.gain.setValueAtTime(CH.g.gain.value, t); CH.g.gain.linearRampToValueAtTime(.26, t + 3); } catch (e) {} } else chorusIn(); }
  function chorusOut() { const s = CH.s, g = CH.g; CH.s = CH.g = null; if (!s) return; try { const t = AC.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 2.2); s.stop(t + 2.3); } catch (e) {} }
  /* a baby's far cry: two thin falling notes, high enough for a phone */
  function cry() { if (!audio()) return; try { for (const [d, f] of [[0, 620], [.55, 560]]) { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + d; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * .8, t + .4); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.018, t + .08); g.gain.linearRampToValueAtTime(0, t + .45); o.connect(g); g.connect(OUT); o.start(t); o.stop(t + .5); } } catch (e) {} }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking'); G.state = 'play'; downs.clear(); keys.r = false;
    if (kind === 'door') { try { localStorage.setItem('pp-xmas-door', home ? 'in' : 'wait'); } catch (e) {} st.route2 = home ? 'in' : 'wait';
      G.state = 'wait'; st.doorAt = st.t + (home ? DOOR_IN : DOOR_WAIT); }
  }
  function finish() { if (G.state === 'end') return; hintOff(); songOut(); G.state = 'end'; G.ended = false; const e = document.getElementById('endc'); e.querySelector('h1').textContent = ''; const ps = e.querySelectorAll('p'); ps[0].textContent = 'They found him, just as they were told.'; if (ps[1]) { ps[1].innerHTML = '<span style="font-size:.55em;opacity:.6">Scripture quotations are from the ESV\u00ae Bible, \u00a9 2001 by Crossway.</span>'; } const b = document.getElementById('on2'); if (b) b.style.display = 'none'; }
  // ---------- the picture ----------
  /* THE GREAT LIGHT, drawn LIVE every frame (owner: "light should be sourced from a live frame and super bright - all figures should have a harsh shadow spreading out radially";
     do not bring back a baked picture of the light): a point high over the hilltop; the ground under it nearly white, falling off fast into the dark; every man, sheep, bush,
     tree and rock on the hill throws a dark shadow straight away from the place on the ground under the light (gx, gy), longer the further off it stands: its own
     outline laid flat on the ground, all the shadows one layer (they never double), cut to the hill. cast: [{ man, fx, fy (its foot), h (its height), draw(q) }].
     Since Christmas 9 the shadows are SOFT and the men (man) throw almost none: see THE SHADOWS above. */
  function hillLight(S, hz, cast, hillDraw, gx, gy) {
    const W = Math.round(VW * DPR), H = Math.round(VH * DPR), L = S.L, HH = S.H || 0, sh = 1 + .025 * Math.sin(S.t * .045) + .012 * Math.sin(S.t * .13), keep = c;
    const q4 = SHADOW_SOFT * DPR, SW = Math.ceil(W / q4), SH = Math.ceil(H / q4), gc = (a, b, al) => rgb(mixc(a, b, HH), al);
    if (!GLO || GLO.width !== W) { GLO = mk(W, H); SHD = mk(SW, SH); MSK = mk(W, H); }
    c = MSK.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); view(S.Z, hz); hillDraw();      /* the hill's own shape: the light's pool and the shadows are cut to it */
    c = GLO.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); view(S.Z, hz);
    c.save(); c.translate(gx, gy); c.scale(1, .52); const R = 660 * sh * (1 + .4 * HH), g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, gc([250, 252, 255], HOST_POOL[0], 1)); g.addColorStop(.17 + .07 * HH, gc([242, 247, 255], HOST_POOL[1], .97)); g.addColorStop(.34 + .08 * HH, gc([218, 228, 250], HOST_POOL[2], .62 + .12 * HH)); g.addColorStop(.6 + .06 * HH, gc([170, 188, 232], HOST_POOL[3], .2 + .02 * HH)); g.addColorStop(1, gc([150, 170, 226], HOST_POOL[3], 0)); c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(MSK, 0, 0); c.globalCompositeOperation = 'source-over';
    c = SHD.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, SW, SH);
    for (const k of cast) { const dx = k.fx - gx, dy = k.fy - gy, d = Math.hypot(dx, dy) || 1; let ux = dx / d, uy = dy / d; if (uy < .34) { uy = .34; ux = (ux < 0 ? -1 : 1) * Math.sqrt(1 - uy * uy); }
      const f = k.man ? MAN_SHADOW : clamp((d - SHADOW_D0) / SHADOW_D, SHADOW_MIN, SHADOW_MAX), a = ux * f, b = uy * f * .6;
      c.setTransform(S.Z / SHADOW_SOFT, 0, 0, S.Z / SHADOW_SOFT, 480 / SHADOW_SOFT, hz / SHADOW_SOFT); c.transform(1, 0, -a, -b, k.fy * a, k.fy + k.fy * b); k.draw(c); }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = 'rgb(3,4,10)'; c.fillRect(0, 0, SW, SH);
    c.globalCompositeOperation = 'destination-in'; c.drawImage(MSK, 0, 0, W, H, 0, 0, W / q4, H / q4); c.globalCompositeOperation = 'source-over';
    c = keep; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'color-dodge'; c.globalAlpha = L * (1 - .6 * HH); c.drawImage(GLO, 0, 0); c.globalCompositeOperation = 'lighter'; c.globalAlpha = L * (.8 - .1 * HH) * (.96 + .04 * Math.sin(S.t * .11)); c.drawImage(GLO, 0, 0);
    c.globalCompositeOperation = 'source-over'; c.imageSmoothingEnabled = true; c.globalAlpha = SHADOW_A * Math.min(1, L * 1.5); c.drawImage(SHD, 0, 0, SW, SH, 0, 0, SW * q4, SH * q4); c.restore();
  }
  /* a thing in the great light: its own painting added to itself (brighter the nearer the light), and a pale edge along its top, where the light from above falls */
  function litUp(im, sx, sy, sw, sh, x, y, w, h, L, gx, gy) {
    const d = Math.hypot(x + w / 2 - gx, (y + h - gy) * 1.6), ga = c.globalAlpha, k = L * clamp(1.5 - d / 420, 0, 1.3) * ga; if (k <= .02) return;
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, k); c.drawImage(im, sx, sy, sw, sh, x, y, w, h); if (k > 1) { c.globalAlpha = k - 1; c.drawImage(im, sx, sy, sw, sh, x, y, w, h); }
    if (k > .2) { if (!RIM) RIM = mk(400, 400); const q = RIM.getContext('2d'), f = Math.min(2, 396 / Math.max(w, h)), rw = Math.ceil(w * f), rh = Math.ceil(h * f);
      q.globalCompositeOperation = 'copy'; q.drawImage(im, sx, sy, sw, sh, 0, 0, rw, rh); q.globalCompositeOperation = 'source-in'; q.fillStyle = LIT_RIM; q.fillRect(0, 0, rw, rh); q.globalCompositeOperation = 'destination-out'; q.drawImage(im, sx, sy, sw, sh, 0, 2.4 * f, rw, rh);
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
  /* THEIR SECOND REACTION, FROM FEAR TO WONDER (assets/xmas-{boy,old,young,watch}-wonder.pack, cut by sources/bonus-christmas/clip/wonder/cut-wonder.py; the same frame, anchor and size as
     the react packs, frame 0 of each his react pack's held picture): from the tick the host comes (S.host, n06; S.ht counts from it) each man plays his own frames once, beginning WON_AT
     ticks after it (the boy lowers his hand, the old shepherd lifts his head and opens his hands, the younger one comes up onto his knees, the watchman goes down on one knee), and holds
     the last. The figure, its rim and its hard shadow all come from this one frame (react). */
  const WON_AT = { boy: 0, old: 15, young: 80, watch: 115 };
  function react(S, e) { const wx = WX[e.name], won = S.host && wx && wx.ready && wx.length, pk = won ? wx : RX[e.name], i = won ? Math.max(0, Math.floor((S.ht - WON_AT[e.name]) / REACT_TICKS)) : Math.floor(S.rt / REACT_TICKS), rs = RSX[e.name], up = S.ph === 'rise' && rs && rs.ready && rs.length && S.timer >= RISE_AT[e.name], f = up ? Math.min(rs.length - 1, (S.timer - RISE_AT[e.name]) / RISE_T) : 0, j = Math.floor(f), im = up ? rs[j] : pk[Math.min(pk.length - 1, i)]; if (!im) return null; const s = 75 * e.p / REACT_PX[e.name]; return { im, im2: up && f > j ? rs[j + 1] : null, a2: f - j, x: e.cx - S.cam * e.p - REACT_AX * s, y: e.cy - REACT_GROUND * s, w: im.width * s, h: im.height * s }; }
  /* THEY GET UP SLOWLY (S.ph 'rise', the light fallen; owner: "just everyone gets up slowly"), one after another, from their own filmed getting up (assets/xmas-{boy,old,young,watch}-rise.pack, RSX,
     cut by sources/bonus-christmas/clip/rise/cut-rise.py; the same frame, anchor, size and night colours as the wonder packs, picture 0 of each his wonder pack's held picture ITSELF, so there is no join):
     RISE_AT ticks into the phase each man begins (the watchman off his knee, the old shepherd takes his staff up from the ground and stands, the younger one stands; the boy, on his feet already,
     only lowers his face), RISE_T ticks a picture (the clip's own speed: every fourth filmed picture), each picture melting into the next (im2, a2: the next one laid over it, so a slow rise is not
     steppy), the last held; RISE_END: all four stand a beat, then the fade to the walk down (once the narrator has done). react() gives the picture, so the figure and anything made from it (rim,
     shadow) follow the one pose. A man whose pack is not there keeps his wonder hold. Do not bring back the stable's kneeling played backwards and mirrored (a change of pose at the join). */
  const RISE_AT = { watch: 0, boy: 10, old: 30, young: 60 }, RISE_T = 10, RISE_END = 320;
  const FIRE_T = 9, FIRE_ORD = [0, 1, 2, 0, 2, 1, 2];
  /* a far thing's TOP EDGE lit from above (the host's light on the ridges and the valley's rises): its own outline, pale, less itself moved down a little; made once for each and kept (HX.rt) */
  function rimTop(im, e, x, a) { if (a <= .01) return; if (!HX.rt) HX.rt = new Map(); let o = HX.rt.get(e);
    if (!o) { const f = Math.min(2, 1020 / e.w), rw = Math.ceil(e.w * f), rh = Math.ceil(e.h * f), q = (o = mk(rw, rh)).getContext('2d'); q.drawImage(im, e.sx, e.sy, e.sw, e.sh, 0, 0, rw, rh); q.globalCompositeOperation = 'source-in'; q.fillStyle = HOST_RIM; q.fillRect(0, 0, rw, rh);
      q.globalCompositeOperation = 'destination-out'; for (let j = 0; j < 4; j++) q.drawImage(im, e.sx, e.sy, e.sw, e.sh, 0, 1.5 * f, rw, rh);      /* four times: a far thing's paint is not quite solid, and once would leave a film of light over all of it */
      q.clearRect(0, 0, rw, 2 * f + 1);      /* and never the piece's own top row (its mist begins there: a level line) */ HX.rt.set(e, o); }
    const ga = c.globalAlpha, op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a); c.drawImage(o, x, e.y, e.w, e.h); c.globalAlpha = ga; c.globalCompositeOperation = op; }
  /* THE FIRE'S WARM RIM on the side of a man or a near sheep that faces it (FIRE_RIM, the fire's one hue): from his own picture, made once and kept (HX.fr) */
  const FIRE_RIM = '#ff9848';
  function fireRim(im, e, x, fx, a) { if (a <= .02) return; if (!HX.fr) HX.fr = new Map(); let o = HX.fr.get(e);
    if (!o) { const f = 2, rw = Math.ceil(e.w * f), rh = Math.ceil(e.h * f), q = (o = mk(rw, rh)).getContext('2d'), sd = e.x + e.w / 2 > fx ? 1 : -1; q.drawImage(im, e.sx, e.sy, e.sw, e.sh, 0, 0, rw, rh); q.globalCompositeOperation = 'source-in'; q.fillStyle = FIRE_RIM; q.fillRect(0, 0, rw, rh);
      q.globalCompositeOperation = 'destination-out'; q.drawImage(im, e.sx, e.sy, e.sw, e.sh, sd * 2.2, 1.6, rw, rh);      /* (down: no rim along his underside, where he lies on the ground: a lit line there made him float) */ /* the light is low: the rim dies toward his head */ const g = q.createLinearGradient(0, 0, 0, rh); g.addColorStop(0, 'rgba(0,0,0,.7)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, rw, rh); HX.fr.set(e, o); }
    const ga = c.globalAlpha, op = c.globalCompositeOperation; c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a) * ga; c.drawImage(o, x, e.y, e.w, e.h); c.globalAlpha = ga; c.globalCompositeOperation = op; }
  /* ONE THIN THREAD OF SMOKE from the fire: soft, widening and thinning as it goes, warm where the fire lights it and blue-grey above, gone before the far ridges' line (SMOKE_H: a taller one read as a pale straight beam, and a line up through the horizon; do not bring it back), made once (HX.sm) and laid in slices with a slow sway that climbs (it is nearly still) */
  const SMOKE_H = 175, SMOKE_A = .16;
  function smoke(fx, y0, t, a) { if (a <= .01) return; if (!HX.sm) { const o = HX.sm = mk(64, 400), q = o.getContext('2d'); for (let y = 0; y < 400; y++) { const u = 1 - y / 400, w = 4 + 26 * Math.pow(u, 1.1), al = Math.min(1, u / .08) * Math.pow(1 - u, 1.6), g = q.createLinearGradient(32 - w, 0, 32 + w, 0); cl = Math.round(190 - 60 * Math.min(1, u * 2.2)) + ',' + Math.round(150 - 8 * Math.min(1, u * 2.2)) + ',' + Math.round(124 + 62 * Math.min(1, u * 2.2)); g.addColorStop(0, 'rgba(' + cl + ',0)'); g.addColorStop(.5, 'rgba(' + cl + ',' + al + ')'); g.addColorStop(1, 'rgba(' + cl + ',0)'); q.fillStyle = g; q.fillRect(32 - w, y, w * 2, 1); } }
    const N = 40, sl = 400 / N, ga = c.globalAlpha; c.globalAlpha = a * ga; for (let i = 0; i < N; i++) { const u = 1 - (i + .5) / N, h = u * SMOKE_H, dx = 20 * Math.pow(u, 1.5) + Math.pow(u, .8) * (7 * Math.sin(h * .034 - t * .0035) + 3.5 * Math.sin(h * .077 - t * .006 + 2)), wisp = .62 + .38 * Math.sin(h * .031 - t * .0045 + 1); c.globalAlpha = a * ga * wisp; c.drawImage(HX.sm, 0, i * sl, 64, sl, fx - 16 + dx, y0 - SMOKE_H + i * sl * SMOKE_H / 400, 32, sl * SMOKE_H / 400 + .4); } c.globalAlpha = ga; }
  /* THE HOST'S RADIANCE (Christmas 9; it was five shafts, "pokey": do not bring back): ONE wide soft cone coming down from a place above the frame's top, with only a hint of three broad uneven swells in it
     (SHAFT_HINT; nothing level, nothing paired, no edge anywhere: never a cross, a star or spikes), worked out point by point ONCE, small (with a grain of noise, so its slow fall never shows steps), and laid large so it is soft; it never moves */
  function shafts() { if (HX.sh) return HX.sh; const o = HX.sh = mk(240, 150), q = o.getContext('2d'), im = q.createImageData(240, 150), D = im.data, bell = (t, m, w) => Math.exp(-(t - m) * (t - m) / (w * w));
    for (let y = 0, i = 0; y < 150; y++) for (let x = 0; x < 240; x++, i += 4) { const dx = x - 120, dy = y + 22, r = Math.hypot(dx, dy), t = Math.atan2(dx, dy) * 180 / Math.PI, u = Math.max(0, 1 - r / 196), cone = bell(t, 2, 46), v = .7 * cone * Math.pow(u, 1.25) * Math.min(1, r / 60) * (1 + SHAFT_HINT * (bell(t, -25, 11) + .8 * bell(t, 8, 8) + bell(t, 33, 12))), k = Math.min(1, cone * u * 1.6);
      D[i] = HOST_GLOW[0] + (HOST_CORE[0] - HOST_GLOW[0]) * k; D[i + 1] = HOST_GLOW[1] + (HOST_CORE[1] - HOST_GLOW[1]) * k; D[i + 2] = HOST_GLOW[2] + (HOST_CORE[2] - HOST_GLOW[2]) * k; D[i + 3] = Math.min(255, v * 255 + Math.random()); }
    q.putImageData(im, 0, 0); return o; }
  /* A MAN'S OR A CLOAK'S FOOT ON THE GROUND: where the picture im meets the earth is found once from its own lowest rows and kept (HX.gr: left, right and bottom, as shares of it). over 0: his shade on the
     ground, lying flat and soft, away from the fire (fx); over 1: the ground's dark come up over his soles, so they are IN it, not on it. a: how strong */
  function ground(key, im, sx, sy, sw, sh, x, y, w, h, fx, over, a) { if (a <= .02) return; if (!HX.gr) HX.gr = new Map(); let g = HX.gr.get(key);
    if (!g) { const n = 72, q = mk(n, n).getContext('2d', { willReadFrequently: true }); q.drawImage(im, sx, sy, sw, sh, 0, 0, n, n); const D = q.getImageData(0, 0, n, n).data, on = (i, j) => D[(j * n + i) * 4 + 3] > 130; let b = n - 1, l = n, r = 0; const row = j => { let k = 0; for (let i = 0; i < n; i++) if (on(i, j)) k++; return k; }; while (b > 0 && row(b) < 2) b--;
      for (let j = b; j > b - n * .09 && j >= 0; j--) for (let i = 0; i < n; i++) if (on(i, j)) { if (i < l) l = i; if (i > r) r = i; } g = { l: l / n, r: (r + 1) / n, b: (b + 1) / n }; HX.gr.set(key, g); }
    const x0 = x + g.l * w, x1 = x + g.r * w, yb = y + g.b * h, mid = (x0 + x1) / 2, hw = (x1 - x0) / 2 + 5, sd = mid > fx ? 1 : -1, ell = (cx, cy, rx, ry, al, col) => { c.save(); c.translate(cx, cy); c.scale(1, ry / rx); const f = c.createRadialGradient(0, 0, 0, 0, 0, rx); f.addColorStop(0, 'rgba(' + col + ',' + al + ')'); f.addColorStop(.55, 'rgba(' + col + ',' + al * .75 + ')'); f.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = f; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); };
    if (over) ell(mid, yb, hw * 1.15, 4.2, .6 * a, '12,10,17'); else { ell(mid + sd * hw * .4, yb - .5, hw * 1.4 + 6, 5, .5 * a, '8,7,13'); } }
  function drawHills(S) {
    const hz = S.hz || HILL_HZ, N = MAP.hills.n, I = N.info, sp = N.sp, L = S.L, HH = S.H || 0, dk = S.dk || 0, warm = (1 - L) * (1 - FIRE_DK * dk); LIT_RIM = rgb(mixc([242, 246, 255], [255, 232, 176], HH));
    /* k: how far the men have changed to their poses in the light (sitting up, kneeling, an arm over the face); they keep them after it. */
    const k = S.after || S.ph === 'chorus' || S.ph === 'fadeL' ? 1 : clamp((L - .06) / .14, 0, 1), fl = .5 + .5 * Math.sin(S.t * .37) * Math.sin(S.t * .23 + 1), COLB = '#3c405a';
    if (!N.ix) { let hl = 0; sp.forEach((e, i) => { if (e.t === 'hill') hl = i; }); N.ix = { hill0: sp.findIndex(e => e.t === 'hill'), lip: sp.findIndex(e => e.t === 'lip'), fog: sp.findIndex(e => e.t === 'fog'), man: sp.findIndex(e => e.t === 'man'), hill: hl }; }
    const ix = N.ix, at = {}, gx = I.fire[0] - S.cam * .9, gy = I.fire[1] - 30, rx = n => !!(RX[n] && RX[n].ready && RX[n].length);
    const hidden = e => !!e.extra;      /* the stray sheep is out of the level (owner; do not bring back) */
    const fxr = I.fire[0] - S.cam * .9, lit = (e, im, x) => { if (L > 0 && (e.t === 'lip' || e.cy != null && e.p >= .9)) litUp(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h, L, gx, gy);
      if (HH > 0 && (e.t === 'band' || e.t === 'town')) rimTop(im, e, x, HH * (e.t === 'town' ? .22 : e.p < .02 ? .32 : .16));
      if (warm > .02 && e.cy != null && e.p >= .9 && (e.t === 'man' || e.t === 'piece' && e.name !== 'thistle')) fireRim(im, e, x, fxr, warm * (.85 + .15 * fl) * clamp(1.3 - Math.hypot(x + e.w / 2 - fxr, (e.cy - I.fire[1]) * 2) / 210, 0, 1)); };
    sky(I.sky, H_STOPS, hz);
    /* the host: the sky fills from the top down (its lower edge comes down as S.H rises) */
    if (HH > 0) { const r = .3 + .7 * HH, g = c.createLinearGradient(0, 0, 0, hz + 4); g.addColorStop(0, rgb(HOST_SKY[0], .55 * HH)); g.addColorStop(r * .45, rgb(HOST_SKY[1], .42 * HH)); g.addColorStop(r, rgb(HOST_SKY[2], .3 * HH * HH)); g.addColorStop(1, rgb(HOST_SKY[2], .3 * HH * HH)); c.fillStyle = g; c.fillRect(0, 0, VW, hz + 4); }
    view(S.Z, hz);
    /* in the great light the valley and the far ridges go DARKER, one night blue (the light glows by the dark round it; it falls on the hilltop, not on the land a kilometre off), so the lit men read against them */
    at[ix.hill0] = () => { valNight(1); /* the men are dark on a dark land: a thin paler haze low behind their heads, in the valley's own blue (it replaces the old grey one), no more than tells them from it */ if (L < 1) { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(gx + 60, gy - 44); c.scale(1, .2); glow(0, 0, 560, HEAD_HAZE, .58 * (1 - L)); c.restore(); } if (L <= 0) return; const hw = 480 / S.Z + 4, vd = VAL_DIM * L * (1 - HH), g = c.createLinearGradient(0, -70, 0, 0); g.addColorStop(0, 'rgba(' + VAL_DIMC + ',0)'); g.addColorStop(1, 'rgba(' + VAL_DIMC + ',' + vd + ')'); c.fillStyle = g; c.fillRect(-hw, -70, hw * 2, 71); c.fillStyle = 'rgba(' + VAL_DIMC + ',' + vd + ')'; c.fillRect(-hw, 0, hw * 2, 340);
      /* the host's light reaches the whole valley, out to the far ridges: the land's own painting brought up (the fields and the far flocks show for the first time), silver-blue */
      if (HH > 0) { c.save(); c.globalCompositeOperation = 'color'; c.globalAlpha = HOST_WASH_A * HH; const w = c.createLinearGradient(0, -56, 0, -32); w.addColorStop(0, 'rgba(206,160,84,0)'); w.addColorStop(1, HOST_WASH); c.fillStyle = w; c.fillRect(-hw, -56, hw * 2, 396); c.globalCompositeOperation = 'color-dodge'; c.globalAlpha = HH; const d = c.createLinearGradient(0, -52, 0, -30); d.addColorStop(0, 'rgba(70,60,42,0)'); d.addColorStop(1, HOST_VAL); c.fillStyle = d; c.fillRect(-hw, -52, hw * 2, 23); c.fillStyle = HOST_VAL; c.fillRect(-hw, -29.5, hw * 2, 370); c.restore(); } };
    at[ix.man] = () => {
      if (L > 0) { const cast = [], A = MAP.hills.a, add = (e, im, man) => { const x = e.x - S.cam * e.p; cast.push({ man, fx: e.cx - S.cam * e.p, fy: e.cy, h: Math.max(8, e.cy - e.y), draw: q => q.drawImage(im, e.sx, e.sy, e.sw, e.sh, x, e.y, e.w, e.h) }); };
        for (let i = ix.hill + 1; i < sp.length; i++) { const e = sp[i]; if (e.t === 'piece' && e.cy != null && e.name !== 'thistle' && !hidden(e)) { const im = IMG['hills-n-' + e.pg]; if (im) add(e, im); } }
        for (const e of (k >= .5 ? A.sp : sp)) if (e.t === 'man' && !rx(e.name)) { const im = IMG['hills-' + (k >= .5 ? 'a' : 'n') + '-' + e.pg]; if (im) add(e, im, 1); }
        for (const e of sp) if (e.t === 'man' && rx(e.name)) { const r = react(S, e); if (r) cast.push({ man: 1, fx: e.cx - S.cam * e.p, fy: e.cy, h: Math.max(8, r.h * .8), draw: q => q.drawImage(r.im, r.x, r.y, r.w, r.h) }); }
        hillLight(S, hz, cast, () => pieces('hills', 'n', S.cam, S.Z, { skip: e => e.t !== 'hill' }), gx, gy); view(S.Z, hz); }
      const fx = I.fire[0] - S.cam * .9, fy = I.fire[1];
      /* THE FIRE IS THE ONE WARM LIGHT: it glows by the dark round it, not by being brighter: a soft dark ring lying flat on the hilltop about it (clear at the fire, deepest some 220 units out, clear again far off; FIRE_DARK), kept LOW, under the men's heads: over the valley behind them it took their lightness step away */
      if (L < 1) { c.save(); c.translate(fx, fy + 30); c.scale(1, .17); const g = c.createRadialGradient(0, 0, 70, 0, 0, 640), a = FIRE_DARK * (1 - L); g.addColorStop(0, 'rgba(3,4,13,0)'); g.addColorStop(.34, 'rgba(3,4,13,' + a + ')'); g.addColorStop(.62, 'rgba(3,4,13,' + a * .8 + ')'); g.addColorStop(1, 'rgba(3,4,13,0)'); c.fillStyle = g; c.fillRect(-640, -640, 1280, 1280); c.restore(); }
      c.save(); c.globalCompositeOperation = 'lighter'; /* the fire on the ground: one very flat pool, ten times wider than tall (owner, build 973) */ c.save(); c.translate(fx, fy + 9); c.scale(1, .1); glow(0, 0, 180, [255, 152, 72], (.42 + .06 * fl) * warm); c.restore(); glow(fx, fy - 6, 130, [255, 152, 72], (.13 + .04 * fl) * warm); c.restore();
      smoke(fx, fy - 14, S.t, SMOKE_A * (1 - L));
      /* THE FIRE ITSELF IS PAINTED (owner: "We should get Painted trees and fire"): the painted hearth, small and dark, a ring about 0.9 m across lying on the ground (seen nearly edge on, as the
         ground is here), and over it the three painted flames, one melting into the next every FIRE_T ticks (never a pop), with a small glow of their own; in the great light it stays, outshone */
      { const F = MAP.fire, fim = IMG['hills-fire']; if (F && fim) { const q = 75 * .9 / F.px, hh = F.hearth, hw = hh.sw * q, hv = hh.sh * q * .42, by = fy + 3;
          c.drawImage(fim, hh.sx, hh.sy, hh.sw, hh.sh, fx - hw / 2, by - hv * .8, hw, hv);
          const u = S.t / FIRE_T, i = Math.floor(u), a = ease(u - i), qf = q * (1 - .38 * dk), put = (f, al) => { if (al <= .01) return; c.globalAlpha = al; c.drawImage(fim, f.sx, f.sy, f.sw, f.sh, fx - f.ax * qf, by - hv * .42 - f.sh * qf, f.sw * qf, f.sh * qf); c.globalAlpha = 1; };
          const A = F.flames[FIRE_ORD[i % FIRE_ORD.length]], B = F.flames[FIRE_ORD[(i + 1) % FIRE_ORD.length]]; put(A, 1 - a * a); put(B, 1 - (1 - a) * (1 - a));
          c.save(); c.globalCompositeOperation = 'lighter'; glow(fx, by - hv * .42 - 12 * (1 - .38 * dk), (30 + 3 * fl) * (1 - .3 * dk), [255, 152, 72], .5 * (1 - .4 * dk)); c.restore(); tchFire(S, fx, by - hv * .42, hz); }
        else { c.save(); c.globalCompositeOperation = 'lighter'; glow(fx, fy - 5, 16 + 3 * fl, [255, 152, 72], .85); glow(fx, fy - 9, 7, [255, 214, 176], .9); c.restore(); } }
      /* each man: his reaction's own frames if its pack is there (react), else the cross-fade between his two painted poses */
      const foot = over => { const ga = .5 + .5 * (1 - L), one = (e, im, a) => ground(e, im, e.sx, e.sy, e.sw, e.sh, e.x - S.cam * e.p, e.y, e.w, e.h, fxr, over, a * ga); if (k < 1) for (const e of sp) if (e.t === 'man' && !rx(e.name)) { const im = IMG['hills-n-' + e.pg]; if (im) one(e, im, 1 - k); } if (k > 0) for (const e of MAP.hills.a.sp) if (e.t === 'man' && !rx(e.name)) { const im = IMG['hills-a-' + e.pg]; if (im) one(e, im, k); }
        for (const e of sp) if (e.t === 'man' && rx(e.name)) { const r = react(S, e); if (r) { ground(r.im, r.im, 0, 0, r.im.width, r.im.height, r.x, r.y, r.w, r.h, fxr, over, ga * (r.im2 ? 1 - r.a2 : 1)); if (r.im2) ground(r.im2, r.im2, 0, 0, r.im2.width, r.im2.height, r.x, r.y, r.w, r.h, fxr, over, ga * r.a2); } } };
      foot(0);
      if (k < 1) pieces('hills', 'n', S.cam, S.Z, { skip: e => e.t !== 'man' || rx(e.name), al: () => 1 - k, lit });
      if (k > 0) pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'man' || rx(e.name), al: () => k, lit });
      for (const e of sp) if (e.t === 'man' && rx(e.name)) { const r = react(S, e); if (!r) continue; c.drawImage(r.im, r.x, r.y, r.w, r.h); if (r.im2) { c.globalAlpha = r.a2; c.drawImage(r.im2, r.x, r.y, r.w, r.h); c.globalAlpha = 1; } if (L > 0) litUp(r.im, 0, 0, r.im.width, r.im.height, r.x, r.y, r.w, r.h, L, gx, gy); } foot(1); };
    /* the grass lips over the men's feet: a man with a reaction pack keeps his first one, the others' change with their poses */
    at[ix.lip] = () => { if (k > 0) pieces('hills', 'a', S.cam, S.Z, { skip: e => e.t !== 'lip' || rx(e.man), al: () => k, lit }); };
    pieces('hills', 'n', S.cam, S.Z, { at, lit, al: e => e.t === 'lip' ? (rx(e.man) ? 1 : 1 - k) : e.t === 'vmist' ? VAL_MIST : e.t === 'stars' ? (1 - .93 * HH) * (1 - STAR_DK * dk) : 1, skip: e => e.t === 'man' || e.t === 'lip' && !rx(e.man) && k >= 1 || hidden(e) });
    /* the light itself: a blaze at the top of the frame over the hilltop, with a slow gentle shimmer; no beams, no edges */
    if (L > 0) { const sh = 1 + .03 * Math.sin(S.t * .045) + .015 * Math.sin(S.t * .13), lx = 480 + gx * S.Z; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.save(); c.globalCompositeOperation = 'lighter'; glow(lx, -50, 820 * sh * (1 + .12 * HH), mixc([214, 226, 255], HOST_GLOW, HH), (.62 - .2 * HH) * L); glow(lx, -50, 330 * sh * (1 + .16 * HH), mixc([244, 248, 255], HOST_CORE, HH), (.95 - .3 * HH) * L); glow(lx, hz + (gy - 6) * S.Z, 240 * S.Z * (1 + .1 * HH), mixc([236, 242, 255], HOST_POOL[1], HH), (.3 - .14 * HH) * L);
      if (HH > 0) { c.globalAlpha = HOST_SHAFT * HH * HH * (1 + .05 * Math.sin(S.t * .02)); c.drawImage(shafts(), lx - 960, 0, 1920, 1200); c.globalAlpha = 1; } c.restore();
      /* the corners and the frame's foot kept deep, so the middle blazes */
      if (HH > 0) { const g = c.createRadialGradient(lx, 250, 330, lx, 250, 760); g.addColorStop(0, 'rgba(' + HOST_DEEP + ',0)'); g.addColorStop(1, 'rgba(' + HOST_DEEP + ',' + HOST_VIG * HH + ')'); c.fillStyle = g; c.fillRect(0, 0, VW, VH); const f = c.createLinearGradient(0, VH - 110, 0, VH); f.addColorStop(0, 'rgba(' + HOST_DEEP + ',0)'); f.addColorStop(1, 'rgba(' + HOST_DEEP + ',' + .5 * HH + ')'); c.fillStyle = f; c.fillRect(0, VH - 110, VW, 110); } }
    if (S.after) { view(S.Z, hz); const tw = sp.find(e => e.t === 'town'); star((tw ? tw.x + tw.w / 2 : 250) - S.cam * .05, -128, Math.min(1, S.ph === 'rise' ? S.timer / 120 : 1)); }
    tchStar(S, hz); tchHills(S, hz);
  }
  /* THE WALK DOWN: begin (copied from sources/bonus-christmas/descent/walk-draw.js by paste-walk.py: change it THERE) */
/* THE WALK DOWN, the game's drawing (the Christmas bonus level). THIS IS THE SOURCE OF THE BLOCK IN xmas.js (between its marks
   'THE WALK DOWN: begin' and 'end'; tools: sources/bonus-christmas/descent/paste-walk.py copies it in): descent-look.html runs it on layers made live, walk-test.html on the baked pictures.
   Owner, Dec 27 2026: "the walk down should be more scenic, epic, colored beautifully, stunning, not just a transition piece... no talking cause the song is carrying it";
   then, of the valley: "The ground beyond and below should be dark too". So: THE LAND IS DARK (rises and floor a deep night land, only just told apart; do not bring back the
   pale lake of mist); the colour is in the sky, the water, the star's road, the amber windows and the path's warm thread.
   THE ONE PICTURE: the star's road on the water (the way's place .66), after Kuindzhi's "Moonlit Night on the Dnieper".
   IT RELIES ON these of xmas.js, as they are named there on Dec 27 2026: c (the 2D context in use), DPR, rgb(a, al), mixc(a, b, t), glow(x, y, r, col, a), mk(w, h) (a new canvas),
   fig(who, pack, frame, x, y, p, o) (o.col a CSS colour the painting is multiplied by; it sinks his feet itself), wf(who, distance) (his frame for a distance walked), IMG (IMG.walk, IMG.walkTown: the two baked pictures) and WKM (assets/xmas-walk.json).
   Optional: wkStars(k, hz) draws the sky's stars at k times their size about the vanishing point (in xmas.js: the hills' own 'stars' piece).
   Optional: wkWater(K) draws on the pool, cut to it, under the near bank, the land and the men (in xmas.js: the rings where the water is touched; K is wkCam's answer).
   It draws in the 960 x 540 picture (c.setTransform(DPR, 0, 0, DPR, 0, 0)); the vanishing point is (480, HZ).
   HOW THE WORLD IS MEASURED (75 units a metre at the pace 1): the NEAR LAND is one long profile LAND(x), WK_TRAVEL long; the boy is at D = way x WK_TRAVEL and every man's frame
   is his own distance over his pack's units a frame, so no foot slides. The camera's zoom Z, horizon HZ and the men's foot line MY are smooth functions of the way (wkKey).
   The VALLEY'S FLOOR is one plane HV under the eye (24 m on the hill, 4 m on the dam): a thing on it at the pace p stands at HZ + HV Z p; the rises, the pool (paces WK_PF to 1,
   its near edge the dam) and the foot of Bethlehem's hill lie on it, so the pool comes up into view over the near land's own edge. BETHLEHEM COMES NEAR SLOWLY AND EVENLY
   (owner: "the hill move close much too fast in water scene"; do not bring back a town that grows from far to near along the walk): a metre of it is SC units on the screen, from
   WK_SC[0] off the hilltop to WK_SC[1] at the arrival, growing by the same small share each second (about 1.4% a second), small and present from the first frame; its pace PT = SC / (75 Z). THE STAR keeps its place on the screen, over the town's first houses. */
const WK_KS = [0, .33, .66, 1], WK_TRAVEL = 4200, WK_PF = .35, WK_ZB = .667, WK_STAR = [704, 100], WK_MX = 320,
  WK_CAM = { Z: [.533, .4, .533, .667], HZ: [306, 262, 304, 336], MY: [417, 426, 462, 470] }, WK_SC = [1.3, 3],
  /* THE COLOUR SCRIPT, four keys along the way (0 off the hilltop, .33 the height, .66 the water, 1 the first walls); every layer its own hue, never a tint over the picture */
  /* SCRIPT C, the owner's choice ("C it is"; colour/scripts.json, after Hasui's "Moon at Magome"): a clean ultramarine sky paling to a BLUE horizon that keeps its hue (never green);
     the land flat indigo in one family, dark; deep blue water; a rose-violet edge low behind the far ridges only at the arrival; the windows and the fire left behind the only warm;
     the star the brightest and coolest thing. Do not bring back the green-blue low sky, road, halo or haze */
  WK_CS = { top: [[5, 8, 29], [5, 8, 31], [3, 6, 22], [7, 7, 32]], mid: [[11, 23, 63], [11, 25, 70], [8, 20, 53], [16, 21, 65]], low: [[27, 51, 101], [29, 59, 114], [21, 46, 89], [36, 36, 92]], glow: [[51, 86, 132], [55, 99, 149], [44, 79, 119], [111, 68, 98]],
    far: [[23, 25, 54], [24, 27, 60], [18, 22, 46], [26, 26, 55]], far2: [[20, 20, 42], [21, 21, 46], [15, 17, 36], [22, 23, 44]], floor: [[16, 17, 32], [17, 18, 35], [12, 14, 27], [17, 19, 34]],
    riseA: [[20, 21, 41], [21, 22, 45], [15, 17, 35], [22, 23, 43]], riseB: [[11, 11, 20], [12, 12, 22], [8, 9, 16], [12, 12, 22]], haze: [[55, 82, 129], [56, 87, 138], [50, 79, 123], [66, 70, 123]],
    near: [[12, 11, 17], [13, 12, 19], [8, 8, 14], [13, 12, 19]], path: [[61, 58, 74], [70, 67, 86], [52, 52, 66], [82, 70, 89]], man: [[22, 19, 27], [23, 20, 28], [17, 16, 23], [25, 22, 29]],
    hill: [[21, 21, 43], [22, 22, 47], [16, 18, 37], [22, 23, 44]], wall: [[52, 58, 81], [58, 65, 95], [39, 45, 63], [59, 60, 84]], vig: [[.24], [.28], [.42], [.26]] },
  WK_HALO = [84, 131, 212], WK_CORE = [190, 211, 239], WK_ROADG = [51, 92, 153], WK_WMIST = [84, 119, 171], WK_WIN = [239, 153, 67], WK_FIRE = [238, 136, 58],
  /* the valley's rises: [pace, metres high, wave length, phase]; baked as strips (bake-walk.js) in a dark grey, coloured here from riseA (far) to riseB (near), three times over (WK_RG); their dry-stone terraces lie in the strips */
  WK_RG = 3,
  WK_RISES = [[.015, 24, 9000, 2.2], [.024, 19, 6400, 4.1], [.036, 14, 5200, .9], [.055, 11, 4200, 4.6], [.08, 9, 3600, 3.2], [.12, 7.5, 3000, 1.4]],
  /* on the near land behind the men: [piece, world x, metres, units under the land's edge, turned]; the olive by the fire, then THE OLIVE TERRACE (two olives, each its own) */
  WK_BACK = [['ol3', -430, 4.5, 2, 0], ['ol8', 1990, 4.8, 3, 0], ['ol5', 2250, 4.3, 3, 1]], WK_SHEEP = [['sh0', -340, 64, .66, 0], ['sh2', -210, 116, .6, 1], ['sh3', -440, 146, .6, 0]],
  /* at the frame's foot, nearer than the men (the pace 1.3): [piece, world x, metres] */
  WK_FRONT = [['stalks', -40, 1.1], ['burnet', 1500, .45], ['rock3', 3300, .5], ['stalks', 4500, 1.2], ['grass', 6100, .5], ['stalks', 7300, 1.3]],
  /* the men: [who, units behind the boy, first frame] */
  WK_MEN = [['young', 258, 9], ['old', 135, 0], ['boy', 0, 0]],
  /* THEY RUN THE OPEN SLOPE (Christmas 11; owner: "Can we have shepherds and boys run in middle scene?"): they set off running, run to WK_RUN_TO of the way (the open slope),
     and ease back to their walk toward the water. THE GROUP has one speed at each place of the way (wkSpeed: WSP, rising to WK_RUN over the first WK_RUN_UP units, falling back
     between WK_RUN_DN[0] before and WK_RUN_DN[1] after the run's end), so the three keep their places; S.d stays the share of the walk down's TIME, and wkWay gives the place
     on the way for it (a table for the length T: more ground is covered while they run; with a long T the whole is slowed by one share, with a short one they come in further
     along, and with under WK_RUN_MIN units of slope left they only walk). EVERY PICTURE IS BY THE GROUND COVERED (wkGait), never by the clock: his filmed change to the run
     (up: the ground at each of its pictures), the run's loop from the picture the change leads into (j[0]; st units a picture), his filmed change back in place of loop picture
     j[1] (dn; each man at the join of his own stride nearest the run's end, so the three change within a stride of each other, as men do), then his walk from picture w.
     All numbers measured on the clip: sources/bonus-christmas/clip/run/CUT.md (cut-run.py) */
  WK_RUN = 2.0, WK_RUN_TO = .45, WK_RUN_UP = 90, WK_RUN_DN = [40, 200], WK_RUN_MIN = 500,
  WK_GAIT = { boy: { st: 8.62, j: [0, 0], w: 20, up: [0, 4, 9, 15, 21, 27, 33, 39], dn: [0, 4, 9, 13, 17, 22, 26, 30, 35, 38] },
    old: { st: 10.35, j: [1, 5], w: 16, up: [0, 3, 5, 8, 11, 15, 21, 28, 36, 46, 56], dn: [0, 5, 10, 15, 20, 25, 31, 36, 41] },
    young: { st: 13.36, j: [7, 9], w: 21, up: [0, 10, 22, 33, 45, 57, 69, 83, 96, 110], dn: [0, 9, 17, 26, 35, 43, 49, 54, 58, 61] } };
const wkSm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
function wkKey(a, s) { let i = 0; while (i < WK_KS.length - 2 && s > WK_KS[i + 1]) i++; const t = wkSm(WK_KS[i], WK_KS[i + 1], s); return Array.isArray(a[0]) ? a[i].map((v, k) => v + (a[i + 1][k] - v) * t) : a[i] + (a[i + 1] - a[i]) * t; }
/* THE NEAR LAND (down is +): the hill's shoulder and the open ridge (falling .115), the olive terrace (steeper, two steps), the dam (level, 2600 to 3350), the gentle rise to the town */
const WK_X0 = -3000, WK_YT = (() => { const sl = x => (.115 + .085 * wkSm(1800, 2050, x) - .2 * wkSm(2330, 2600, x) - .045 * wkSm(3350, 3650, x)) + .012 * Math.sin(x / 260) * wkSm(2500, 2250, x) + .1 * (Math.exp(-Math.pow((x - 2020) / 30, 2)) + Math.exp(-Math.pow((x - 2260) / 30, 2)));
  const t = [0]; for (let i = 1; i < 1100; i++) t.push(t[i - 1] + sl(WK_X0 + i * 10) * 10); return t; })();
function LAND(x) { const f = Math.max(0, Math.min(1098.999, (x - WK_X0) / 10)), i = f | 0; return WK_YT[i] + (WK_YT[i + 1] - WK_YT[i]) * (f - i); }
const WK_YDAM = LAND(2900), wkNz = (x, wl, ph) => .55 * Math.sin(x / wl + ph) + .3 * Math.sin(x / (wl * .37) + ph * 2.3) + .15 * Math.sin(x / (wl * .13) + ph * 5.1);
/* THE FAR RIDGES' OUTLINE, uneven (owner, Dec 28 2026: "more realistic coherent and cohesive"; "Build the landscape"): the hill country's long flat-backed domes, some high, some hardly there; 0 to 1. Do not bring back the one even wave */
function wkRidge(x, ph) { const n = (a, b) => .5 + .3 * Math.sin(x / a + b) + .2 * Math.sin(x / (a * .41) + b * 2.7), a = n(171, ph); return Math.min(1, (.61 + .39 * Math.sin(x / 610 + ph * 1.7)) * (.8 * Math.pow(a, .62) + .13 * n(63, ph * 3.1)) + .07 * wkSm(.55, .7, a) * Math.sin(x / 23 + ph)); }
/* the camera and the measures at the way s (0 to 1) */
function wkCam(s) { const Z = wkKey(WK_CAM.Z, s), HZ = wkKey(WK_CAM.HZ, s), MY = wkKey(WK_CAM.MY, s), SC = WK_SC[0] * Math.pow(WK_SC[1] / WK_SC[0], s), PT = SC / (75 * Z), DIST = 30 / PT, D = s * WK_TRAVEL, E = (MY - HZ) / Z, XC = D + (480 - WK_MX) / Z,
    HV = E + (WK_YDAM - LAND(D)) + 1250 * wkSm(.58, .36, s);
  return { s, Z, HZ, MY, DIST, D, E, XC, HV, PT, SC, TX: WK_STAR[0] - 25 * SC, TBASE: HZ + HV * Z * PT, TTOP: HZ - (26 * 75 - HV) * Z * PT, FB: HZ + HV * Z * WK_PF }; }
/* a baked grey strip in its layer's colour of the moment, kept and made again only when that colour has moved (so most frames it is one drawImage) */
const WK_TC = {}; let WK_R = null;      /* WK_R: no longer used (the pool makes no copy of the screen); kept because xmas.js's free('walk') names it */
function wkTint(name, e, col, gain) { let t = WK_TC[name]; if (!t) t = WK_TC[name] = { cv: mk(e.w, e.h), col: [-9, -9, -9] }; if (Math.abs(t.col[0] - col[0]) + Math.abs(t.col[1] - col[1]) + Math.abs(t.col[2] - col[2]) > 1.5) { t.col = col.slice(); const q = t.cv.getContext('2d');
    q.globalCompositeOperation = 'copy'; q.drawImage(IMG.walk, e.x, e.y, e.w, e.h, 0, 0, e.w, e.h); q.globalCompositeOperation = 'multiply'; q.fillStyle = rgb(col.map(v => Math.min(255, v * (gain || 2)))); q.fillRect(0, 0, e.w, e.h); q.globalCompositeOperation = 'destination-in'; q.drawImage(IMG.walk, e.x, e.y, e.w, e.h, 0, 0, e.w, e.h); q.globalCompositeOperation = 'source-over'; }
  return t.cv; }
function wkSpeed(x, x0) { const W = typeof WSP === 'number' ? WSP : 1.2, x1 = WK_RUN_TO * WK_TRAVEL; return x1 - x0 < WK_RUN_MIN ? W : W + (WK_RUN - W) * wkSm(0, WK_RUN_UP, x - x0) * wkSm(x1 + WK_RUN_DN[1], x1 - WK_RUN_DN[0], x); }
let WK_WAY = null;
function wkWayTab(T) { if (WK_WAY && WK_WAY.T === T) return WK_WAY; const time = x0 => { let t = 0; for (let x = x0; x < WK_TRAVEL; x += 4) t += 4 / wkSpeed(x + 2, x0); return t; };
  let x0 = 0; if (time(0) > T) { let lo = 0, hi = WK_TRAVEL; for (let k = 0; k < 24; k++) { x0 = (lo + hi) / 2; if (time(x0) > T) lo = x0; else hi = x0; } }
  const N = 600, X = [x0], dt = time(x0) / (N * 8); let x = x0; for (let k = 1; k <= N; k++) { for (let i = 0; i < 8; i++) x = Math.min(WK_TRAVEL, x + wkSpeed(x, x0) * dt); X.push(x); } X[N] = WK_TRAVEL;
  return WK_WAY = { T, x0, X, N, run: WK_RUN_TO * WK_TRAVEL - x0 >= WK_RUN_MIN }; }
/* the place on the way (0 to 1) for S.d, the ground covered since they set off (g, units), and whether this walk down has a run in it */
function wkWay(S) { const d = Math.max(0, Math.min(1, S.d)); if (!S.wT) { const s0 = S.w0 || 0; return { s: Math.max(0, Math.min(1, s0 + (1 - s0) * d)), g: 0, run: false }; }
  const W = wkWayTab(S.wT), f = d * W.N, i = Math.min(W.N - 1, f | 0), x = W.X[i] + (W.X[i + 1] - W.X[i]) * (f - i); return { s: x / WK_TRAVEL, g: x - W.x0, run: W.run, g1: WK_RUN_TO * WK_TRAVEL - W.x0, v: wkSpeed(x, W.x0) }; }
const wkStep = (a, g) => { let k = 0; while (k < a.length - 2 && g >= a[k + 1]) k++; return k; };
/* a man's pack and picture for the ground g the group has covered (way: wkWay's answer); wx his own place, f0 his walk's first picture, for a walk down with no run */
function wkGait(who, way, wx, f0) { const G = WK_GAIT[who], ok = k => typeof PK !== 'undefined' && PK[who + k] && PK[who + k].ready;
  if (!way.run || !ok('Run') || !ok('ToRun') || !ok('ToWalk')) return [who, wf(who, wx) + f0];
  const g = Math.max(0, way.g), n = META[who + 'Run'].n, gu = G.up[G.up.length - 1], gd = G.dn[G.dn.length - 1]; if (g < gu) return [who + 'ToRun', wkStep(G.up, g)];
  let k1 = Math.max(1, Math.round((way.g1 + 40 - gu) / G.st)); k1 += ((G.j[1] - G.j[0] - k1) % n + n) % n; if (k1 * G.st + gu - way.g1 - 40 > n * G.st / 2 && k1 > n) k1 -= n; const g1 = gu + k1 * G.st;
  if (g < g1) return [who + 'Run', G.j[0] + Math.floor((g - gu) / G.st)]; if (g < g1 + gd) return [who + 'ToWalk', wkStep(G.dn, g - g1)];
  return [who, G.w + (g - g1 - gd) / STRIDE[who]]; }
function drawDescent(S) {
  const im = IMG.walk, tim = IMG.walkTown, M = WKM; if (!im || !tim || !M) return;
  const WY = wkWay(S), s = WY.s, K = wkCam(s), { Z, HZ, MY, D, XC, HV, PT, SC, TX, TBASE, TTOP, FB } = K, C = {}; for (const k in WK_CS) C[k] = wkKey(WK_CS[k], s);
  const plane = p => HZ + HV * Z * p, sxw = (x, p) => 480 + (x - XC) * Z * (p || 1), landY = sx => MY + (LAND(D + (sx - WK_MX) / Z) - LAND(D)) * Z, ys = x => landY(sxw(x)), [SX, SY] = WK_STAR;
  const oval = (x, y, r, col, a, sy) => { c.save(); c.translate(x, y); c.scale(1, sy); glow(0, 0, r, col, a); c.restore(); };
  /* a strip of a far layer (its own world along it, baked at the zoom WK_ZB twice over): only the part of it that is in the frame is drawn */
  const strip = (src, e, p, base) => { const u = WK_ZB * p * 2, k = Z / WK_ZB / 2, x0 = Math.max(0, Math.floor(((-4 - 480) / (Z * p) + XC - e.w0) * u)), x1 = Math.min(e.w, Math.ceil(((964 - 480) / (Z * p) + XC - e.w0) * u)); if (x1 <= x0) return;
    c.drawImage(src, e.cx == null ? e.x + x0 : x0, e.cx == null ? e.y : 0, x1 - x0, e.h, 480 + (e.w0 + x0 / u - XC) * Z * p, base - e.base * k, (x1 - x0) * k, e.h * k); };
  const piece = (name, x, foot, h, flip) => { const e = M.pieces[name], w = h * e.w / e.h; if (x + w / 2 < -4 || x - w / 2 > 964) return; c.save(); c.translate(x, foot + h * .07); if (flip) c.scale(-1, 1); c.drawImage(im, e.x, e.y, e.w, e.h, -w / 2, -h, w, h); c.restore(); };
  c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  /* 1. the sky; the stars; the dark gathered round the star (it glows by the dark round it); THE STAR, round */
  { const g = c.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, rgb(C.top)); g.addColorStop(.4, rgb(C.mid)); g.addColorStop(.78, rgb(C.low)); g.addColorStop(1, rgb(C.glow)); c.fillStyle = g; c.fillRect(0, 0, 960, HZ + 2);
    if (typeof wkStars === 'function') wkStars(Z / .533, HZ);
    const dg = c.createRadialGradient(SX, SY, 220, SX, SY, 880); dg.addColorStop(0, 'rgba(2,4,14,0)'); dg.addColorStop(1, 'rgba(2,4,14,' + C.vig[0] + ')'); c.fillStyle = dg; c.fillRect(0, 0, 960, HZ + 2);
    c.globalCompositeOperation = 'lighter'; glow(SX, SY, 160, WK_HALO, .2); glow(SX, SY, 50, WK_CORE, .42); glow(SX, SY, 10, [255, 250, 232], .95); c.fillStyle = '#fffdf2'; c.beginPath(); c.arc(SX, SY, 2.2, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
  /* 2. the far ridges: flat violet tones on the horizon, a thin haze at their feet */
  for (const [y0, amp, ph, col, p] of [[HZ - 2, 60 * Z, 1.2, C.far, .008], [HZ + 3, 46 * Z, 3.9, C.far2, .012]]) { c.fillStyle = rgb(col); c.beginPath(); c.moveTo(-2, y0 + 40); for (let x = -2; x <= 966; x += 4) c.lineTo(x, y0 - amp * 1.12 * wkRidge((x - 480) / Z + XC * p + 900, ph)); c.lineTo(966, y0 + 40); c.closePath(); c.fill();
    const m = c.createLinearGradient(0, y0 - amp * .9, 0, y0 + 2); m.addColorStop(0, rgb(C.floor, 0)); m.addColorStop(1, rgb(mixc(C.floor, C.low, .3), .7)); c.fillStyle = m; c.fillRect(0, y0 - amp * .9, 960, amp * .9 + 3); }
  /* 3. the valley's floor, a deep night land; the rises on it, only just told apart; Bethlehem on its hill */
  { const g = c.createLinearGradient(0, HZ, 0, HZ + 200); g.addColorStop(0, rgb(mixc(C.floor, C.far2, .5))); g.addColorStop(.3, rgb(C.floor)); g.addColorStop(1, rgb(mixc(C.floor, C.riseB, .5))); c.fillStyle = g; c.fillRect(0, HZ - 1, 960, 541 - HZ); }
  const rise = i => { const p = WK_RISES[i][0], y = plane(p), e = M.rises[i]; if (y - e.base * Z / WK_ZB / 2 > 544) return; e.cx = 0; strip(wkTint('r' + i, e, mixc(C.riseA, C.riseB, i / 5), WK_RG), e, p, y); e.cx = null; };
  for (let i = 0; i < 6; i++) if (WK_RISES[i][0] < PT) rise(i);
  const tw = u => TX + u * SC, hillTown = ga => { const far = wkSm(.07, .02, PT), hc = mixc(C.hill, C.far2, far * .7), top = u => TTOP + (TBASE - TTOP) * Math.min(1, wkSm(0, -70, u) + wkSm(215, 300, u)) - 2 * SC * wkSm(0, 60, u) * wkSm(230, 150, u);
    /* the hill: one tone, its left slope coming down to the valley's floor */
    const g = c.createLinearGradient(0, TTOP, 0, TBASE + 2); g.addColorStop(0, rgb(hc)); g.addColorStop(1, rgb(mixc(hc, C.floor, .6))); c.globalAlpha = ga; c.fillStyle = g; c.beginPath(); c.moveTo(tw(-70), TBASE + 2); let ue = -70; for (let u = -70; u <= 300 && tw(u) <= 968; u += Math.max(1, 6 / SC)) { c.lineTo(tw(u), top(u)); ue = u; } c.lineTo(tw(ue), TBASE + 2); c.closePath(); c.fill();
    /* its level terraces and the limestone under the houses (baked, 6 px a metre), coming with the nearness */
    { const e = M.hill, ta = wkSm(1.35, 2, SC), k = SC / e.pxm, x = tw(e.u0), u0 = Math.max(0, Math.floor((-4 - x) / k)), u1 = Math.min(e.w, Math.ceil((964 - x) / k)); if (ta > 0 && u1 > u0) { c.globalAlpha = ga * ta; c.drawImage(im, e.x + u0, e.y, u1 - u0, e.h, x + u0 * k, TTOP - e.bl * k, (u1 - u0) * k, e.h * k); } }
    /* the painted town, a silhouette in its hill's own tone (its foot lies IN the hill's top and steps down its slope): the cluster of its first houses always,
       the long row beyond them only as it comes near; small pictures while it is far */
    const set = SC * 2 < M.town.small[0].pxm * 1.25 ? M.town.small : M.town.big, tp = (e, a) => { const k = SC / e.pxm, x = tw(e.u0), u0 = Math.max(0, (-4 - x) / k), u1 = Math.min(e.w, (964 - x) / k); if (u1 <= u0 || a <= 0) return; c.globalAlpha = a * ga; c.drawImage(tim, e.x + u0, e.y, u1 - u0, e.h, x + u0 * k, TTOP - e.bl * k, (u1 - u0) * k, e.h * k); };
    tp(set[1], wkSm(1, 2, SC)); tp(set[0], 1); c.globalAlpha = 1; };
  oval(tw(45), TTOP - 5 * SC, 48 * SC, mixc(C.glow, C.low, .3), .85 * wkSm(.3, 1.5, SC), .45);      /* the sky a little paler low behind the roofs, so the town is a silhouette by the sky, never by lighting it */
  hillTown(1); { const fa = wkSm(2.4, 1.3, SC); if (fa > 0) { c.fillStyle = rgb(WK_WIN, .9 * fa); for (const [u, m] of [[15, 4.6], [41, 2.4], [-6, 1.2]]) c.fillRect(tw(u), TTOP - m * SC, 1.3, 1.5); } }      /* far off, three windows as points */
  for (let i = 0; i < 6; i++) if (WK_RISES[i][0] >= PT) rise(i);
  /* 4. THE POOL: the valley's floor from the pace WK_PF to the dam is NEARLY STILL WATER, drawn as still water truly reflects from this eye (owner: "Reflection in water realistic ?"):
     a thing is mirrored about ITS OWN FOOT on the water's plane (plane(its pace)), never about the far shore's line on the screen. So: the far bank and its olives, standing at the
     water, mirror whole; the town's hill, far behind the bank, shows only its top and the roofs, upside down just under the bank (the bank hides the rest); the far ridges and the
     valley's rises do not reach the water at all; THE SKY fills the rest, mirrored about the horizon: the low sky under the far bank, higher and darker sky toward us, and less of it
     (the water's own dark shows more at the steeper look), so the pool darkens toward us. All a little darker and softer than the things themselves, broken by a few level slips.
     THE STAR'S ROAD (the owner's liked idea, after Kuindzhi, kept believable for a star): the star's mirrored place (2 HZ - its height) lies low, mostly under the near bank, where
     its halo has a faint soft counterpart; what shows is the far end of its glitter: a SHORT fine broken streak straight under the star, strongest under the far bank, fading
     toward us, STILL (do not bring back the long bright road, or one that shimmers). The men cast no reflection we can see (the water is behind them). No copy of the screen is made */
  if (FB < 540) { const hgt = 540 - FB, zz = Z / .533, deep = mixc(C.top, [2, 4, 12], .4), skyAt = y => { const t = Math.max(0, Math.min(1, y / HZ)); return t < .4 ? mixc(C.top, C.mid, t / .4) : t < .78 ? mixc(C.mid, C.low, (t - .4) / .38) : mixc(C.low, C.glow, (t - .78) / .22); };
    { const g = c.createLinearGradient(0, FB, 0, 540); for (let k = 0; k <= 6; k++) { const y = FB + hgt * k / 6; g.addColorStop(k / 6, rgb(mixc(skyAt(2 * HZ - y).map(v => v * .82), deep, .12 + .5 * Math.min(1, (y - FB) / (220 * zz))))); } c.fillStyle = g; c.fillRect(0, FB, 960, hgt); }
    c.save(); c.beginPath(); c.rect(0, FB, 960, hgt); c.clip();
    if (2 * TBASE - TTOP + 12 * SC > FB) { c.save(); c.translate(0, 2 * TBASE); c.scale(1, -1.06); c.translate(0, TBASE * (1 / 1.06 - 1)); hillTown(.62); c.restore(); }
    for (const [dy, a] of [[0, .5], [1.6, .3]]) { c.save(); c.translate(0, 2 * FB + dy); c.scale(1, -1.08); c.translate(0, FB * (1 / 1.08 - 1)); c.globalAlpha = a; strip(im, M.bank, WK_PF, FB); c.restore(); } c.globalAlpha = 1;
    /* a few level slips of the water's own tone across the reflections: fixed on the water, so they pass with it; no ripple moves */
    for (let k = 0; k < 7; k++) { const y = FB + (5 + k * k * 2.3) * zz, p = HV * Z / (y - HZ) * WK_PF * (FB - HZ) / (HV * Z), x = 480 + (2300 + k * 517 % 1900 - XC) * Z * p; c.fillStyle = rgb(skyAt(2 * HZ - y).map(v => v * .8), .5); c.fillRect(x - (60 + k * 23) * zz, y, (120 + k * 46) * zz, 1.1); }
    c.globalCompositeOperation = 'lighter'; const r = M.road[0], rw = 64 * zz, len = Math.min(92 * zz, hgt); c.drawImage(im, r.x, r.y, r.w, r.h, SX - rw / 2, FB + 3, rw, len); oval(SX, 2 * HZ - SY, 110 * zz, WK_HALO, .055, .5); c.globalCompositeOperation = 'source-over'; if (typeof wkWater === 'function') wkWater(K); c.restore();
    strip(im, M.bank, WK_PF, FB); }
  /* 5. on the near land behind the men: the olives (the pace 1); the fire they leave, a small warm point; the haze along the path */
  for (const [k, x, m, dy, fl] of WK_BACK) piece(k, sxw(x), ys(x) + dy * Z, m * 75 * Z, fl);
  /* THE HAZE ALONG THE PATH: a long, low, broken haze in the script's own blue lying on the land just beyond the path, a man's height deep, so the dark men can be found on the dark land
     (never a round lit patch, never a lake of mist, never a bright lit band: the owner's coordinator, of 1.4; 1.1 now), thinner where the water is behind them and nearly gone round the star's road, which stays clear; it comes and goes along the way with the land (one baked white strip, given its colour like the rises, drawn in 20 slices, each leaning with the land under it) */
  { const e = M.haze, t = wkTint('hz', e, mixc(C.haze, WK_WMIST, .5 * wkSm(.5, .64, s)), 1.1), H = e.hm * Z, sw = 48 / Z * e.u;
    const al = x => 1 - wkSm(FB - 10, FB + 40, landY(x)) * (.68 + .28 * wkSm(170, 70, Math.abs(x - SX))), sl1 = (x, w) => { const sx = (D + (x - WK_MX) / Z - e.w0) * e.u, y0 = landY(x), sl = (landY(x + w) - y0) / w; if (sx < 0 || sx + sw > e.w) return; c.globalAlpha = al(x + w / 2); c.setTransform(DPR, sl * DPR, 0, DPR, x * DPR, (y0 + 12 * Z - H) * DPR); c.drawImage(t, sx, 0, sw * w / 48, e.h, 0, 0, w, H); };
    /* where its strength is changing (at the water's edge, round the star's road) a slice is cut into eight, so no step of strength shows */
    for (let x = 0; x < 960; x += 48) { if (Math.abs(al(x) - al(x + 48)) < .015 && Math.abs(al(x) - al(x + 24)) < .015) sl1(x, 48); else for (let k = 0; k < 8; k++) sl1(x + k * 6, 6); } c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; }
  { const x = sxw(-600), y = ys(-600); if (x > -40) { c.globalCompositeOperation = 'lighter'; glow(x, y - 6, 26, WK_FIRE, .5); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#f0a860'; c.beginPath(); c.ellipse(x, y - 4, 1.6, 2.6, 0, 0, 7); c.fill(); } }
  /* 6. THE NEAR LAND: one tone darkening to the frame's foot; the dry-stone walls and the ledge under the path; the path, worn pale (owner, Dec 28 2026: "Build the landscape") */
  { const g = c.createLinearGradient(0, MY - 60, 0, 540); g.addColorStop(0, rgb(C.near.map(v => v * 1.2))); g.addColorStop(1, rgb(C.near.map(v => v * .45))); c.fillStyle = g; c.beginPath(); c.moveTo(-4, 544); for (let x = -4; x <= 968; x += 6) c.lineTo(x, landY(x)); c.lineTo(968, 544); c.closePath(); c.fill();
    /* THE STONE UNDER THE PATH (baked, M.near): the dry-stone retaining walls, the limestone ledge, the dam's coursed wall; each strip follows the land's edge, drawn in slices that lean with it,
       their edges on whole pixels so that no line shows between two */
    for (const e of M.near) { const sn = v => Math.round(v * DPR) / DPR, w1 = e.w0 + e.w / e.u, a = XC - 484 / Z, b = XC + 484 / Z; for (let w = Math.max(e.w0, e.w0 + Math.floor((a - e.w0) / 48) * 48); w < Math.min(w1, b); w += 48) { const wn = Math.min(w1, w + 48), x = sn(sxw(w)), xw = sn(sxw(wn)) - x; if (xw <= 0) continue; const y0 = ys(w), sl = (ys(wn) - y0) / xw;
        c.setTransform(DPR, sl * DPR, 0, DPR, x * DPR, (y0 + e.dy * Z) * DPR); c.drawImage(im, e.x + (w - e.w0) * e.u, e.y, (wn - w) * e.u, e.h, 0, 0, xw, e.h / e.u * Z); } } c.setTransform(DPR, 0, 0, DPR, 0, 0);
    /* THE PATH, worn pale: beaten limestone dust, its two edges wandering, paler along the middle where the feet go (it lies open to the sky, so it is the palest of the near land, but only a little, and soft at both edges: never a shining rail); five thin coats: [its upper edge, its lower edge (units under the land's edge), how strong, its place in the wandering] */
    { const wn = (x, a, b) => .6 * Math.sin(x / a + b) + .4 * Math.sin(x / (a * .41) + b * 2.7), a = Math.floor((XC - 490 / Z) / 12) * 12, b = XC + 490 / Z, X = []; for (let w = a; w <= b; w += 12) X.push(w);
      for (const [u, l, al, ph] of [[1.5, 22, .07, 0], [2.5, 19.5, .08, 2], [3.5, 17, .09, 4], [5, 15, .09, 6], [6.5, 13, .09, 9]]) { c.fillStyle = rgb(mixc(C.path, C.haze, .2), al); c.beginPath(); X.forEach((w, i) => c[i ? 'lineTo' : 'moveTo'](sxw(w), ys(w) + (u + 1.3 * wn(w, 47, ph)) * Z)); for (let i = X.length - 1; i >= 0; i--) c.lineTo(sxw(X[i]), ys(X[i]) + (l + 2.4 * wn(X[i], 61, ph + 2)) * Z); c.closePath(); c.fill(); } }
    for (const [k, w, dy, m, fl] of WK_SHEEP) piece(k, sxw(w), ys(w) + dy * Z, m * 75 * Z, fl); }
  /* 7. THE MEN: each one's frame is his own distance walked (wf), so no foot slides; feet a little into the ground (fig); never lit */
  if (!S.nomen) for (const [who, back, f0] of WK_MEN) { const wx = D - back, [pk, i] = wkGait(who, WY, wx, f0); fig(who, pk, i, sxw(wx), ys(wx) + 9 * Z, Z, { col: rgb(C.man) }); }
  /* 8. the frame's foot: a few dark shapes nearer than the men (the pace 1.3), sparse; and the dark at the very foot */
  for (const [k, x, m] of WK_FRONT) piece(k, 480 + (x - XC * 1.3) * Z, 545, m * 75 * Z * 1.3, 0);
  { const g = c.createLinearGradient(0, 450, 0, 540); g.addColorStop(0, 'rgba(2,3,8,0)'); g.addColorStop(1, 'rgba(2,3,8,.55)'); c.fillStyle = g; c.fillRect(0, 450, 960, 90); }
}
  /* THE WALK DOWN: end */
  /* the same sky as on the hill: the hills' own star piece, about the walk's vanishing point */
  function wkStars(k, hz) { view(Math.max(.69, .8 * Math.sqrt(k)), hz); pieces('hills', 'n', 0, 1, { skip: e => e.t !== 'stars' }); c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
  /* THE LANE: begin (copied from sources/bonus-christmas/town/lane-draw.js by paste-lane.py: change it THERE, never here) */
  /* BETHLEHEM'S LANE, the game's drawing (the Christmas bonus level). THIS IS THE SOURCE OF THE BLOCK IN xmas.js (between its marks 'THE LANE: begin' and 'end';
     sources/bonus-christmas/town/paste-lane.py copies it in: change it THERE, never here); lane-test.html runs this same file outside the game.
     Owner, Dec 27 2026: "the town needs a lot of work... can we look up look of judean town in this era... want it to feel more immersive"; the research and what follows
     from it: town/brief.md. A lane of a hill village of the first century: rough field stone and mud plaster, flat roofs with a low wall, small high slots for windows,
     the walls close and above eye level, houses stepping in and out with their side walls running to the one vanishing point, an alley climbing off, the village climbing behind in three tiers, each paler and bluer, and at the low
     edge the stable: a lean-to under one sloping roof of thatch against a house's back wall, the open night and the star beyond.
     THE NIGHT follows the walk down's script C (indigo, blue-black): the row's walls dark shapes, their texture only just seen; every layer its own tone, baked into its
     pictures (never a tint over the picture); the only warm: one niche lamp up the lane and the stable, the one glowing thing in the dark lane. Light on the ground lies flat, a soft pool.
     NOBODY SPEAKS (owner: "only narrator and sound effects and music") and THE WHOLE LANE IS WALKED WITHOUT A STOP (owner: "You should give stable a door just remove
     inn door and stoppage there": the lit door, its room, the woman and the first choice are out; do not bring back without the owner's word; the house that was the inn
     is one more dark house with a shut door). The star ahead; the light round the stable's door comes into sight near the end.
     THE STABLE'S FRONT IS A PAINTED PLANK WALL WITH LIGHT POURING THROUGH IT, AND A MAN'S DOOR IN IT (owner: "the door should be smaller but I like a wall (painted) like
     that with light pouring thru"): the wall, its lit joints, knot-holes and the strips of light on the yard are baked (town-bake.html: 'swall', 'swlight', 'spill2');
     the door (hand.sdoor) is a leaf of the same painted boards (map.n.sleaf), about .9 m by 1.8 m, NO ledge, brace or bar (nothing that could read as a cross), its
     outline told by the light at its free edge and under it. The manger is never seen from the lane: the open doorway shows a warm room with depth (a far wall, a
     floor of straw, the lamp's glow off to the right) and nothing in it. It swings IN on its right jamb (S.openAt, the tick it starts; LN_SWING ticks), and its own
     narrow pool of light comes out over the yard to the lane ('spill3', one flat pool). In the morning it stands AJAR (LN_AJAR), the glow inside.
     THE PICTURES: one atlas, IMG.laneTown (assets/xmas-town.webp), and its map TWN (assets/xmas-town.json), baked by sources/bonus-christmas/bake/bake-town.js from
     town/town-model.js (THE ONE PLACE THE NUMBERS LIVE) and the painted sheet's pieces. The map's pieces are in drawing order: f a face square on (one drawImage at its pace),
     s a wall running away (drawn out about the vanishing point), g a face on the ground or a slope (sheared about its line), q a flat tone, l a small warm light,
     sc fixed on the screen, m a mark where this file draws by hand (the star, the morning's veil, the stable's door, the people).
     Optional: lnLit(name) answers how much more one of the lane's own lights shines just now (0: as painted), for 'niche' (the lamp in the wall) and 'stglow' (the stable's door); in xmas.js: a touch, and the soft glimmer that marks a thing as touchable. Also 'lstar' (the star), and the lamps on the far roofs (named by xmas.js).
     Optional: lnTouch(P) draws, just under the people, the lights a touch wakes in the row (a window's, the alley's steps, the basin's); P(x, y, z) is this file's own measure, about the vanishing point.
     IT RELIES ON these of xmas.js: c, DPR, rgb, mixc, glow, ease, fig, wf, IMG, TWN. Metres: x = S.x / 75; the walkers are TWN.info.walk off (11 m; a man of 1.7 m is
     139 units tall, 278 px of his pack's 383 on the sharpest screen). The lane is LEVEL: one foot line. */
  const LN_GREY = [[58, 66, 84], [86, 96, 112], [128, 136, 146], [168, 170, 168]], LN_SWING = 55, LN_AJAR = .5;
  const LN_WARM = [255, 170, 92];      /* the one warm of the stable's light */
  function drawLane(S) {
    const T = TWN, im = IMG.laneTown; if (!T || !im) return;
    const I = T.info, K = I.K, EY = I.EYE, p = K / I.walk, fy = EY * 75 * p, dn = ease(S.dawn), cam = S.cam / 75, warm = 1 - dn * .6, U = 75 * K, op = S.ph === 'walk' ? (S.openAt ? ease((S.t - S.openAt) / LN_SWING) : 0) : LN_AJAR;
    const P = (x, y, z) => [(x - cam) * U / z, (EY - y) * U / z], lb = t => t && typeof lnLit === 'function' ? lnLit(t) : 0, put = e => c.drawImage(im, e.s[0], e.s[1], e.s[2], e.s[3], e.x, e.y, e.w, e.h);
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    /* the sky (the walk down's last sky, greying toward morning on the way out); two far ridges; the dark land under the horizon */
    { const g = c.createLinearGradient(0, 0, 0, 304); [0, .45, .8, 1].forEach((s, i) => g.addColorStop(s, rgb(mixc(I.sky[i], LN_GREY[i], dn * .8)))); c.fillStyle = g; c.fillRect(0, 0, 960, 304);
      I.far.forEach((col, k) => { c.fillStyle = rgb(mixc(col, [70, 78, 96], dn * .5)); c.beginPath(); c.moveTo(0, 306); for (let x = 0; x <= 960; x += 16) { const u = x * (k ? .007 : .004) + cam * (k ? .05 : .02) + (k ? 3 : 1); c.lineTo(x, (k ? 304 : 292) - (k ? 10 : 15) * (Math.sin(u) * .6 + Math.sin(u * 2.7) * .25 + Math.sin(u * .37) * .5)); } c.lineTo(960, 306); c.fill(); });
      c.fillStyle = rgb(mixc([8, 9, 17], [34, 38, 48], dn * .5)); c.fillRect(0, 302, 960, 238); }
    c.setTransform(DPR, 0, 0, DPR, DPR * 480, DPR * 300);
    const hand = {
      /* the star as on the walk down (its size and halo: descent/walk-draw.js), round, never arms; it leads to the right and settles over the stable */
      star: () => { const sd = ((I.stable.x0 + I.stable.w / 2) * 75 - S.cam) * (K / I.stable.z0), x = I.star.reach * Math.tanh(sd / I.star.reach), y = I.star.y - 300, a = 1 - dn * .85, b = lb('lstar'); if (a <= 0) return;
        c.globalCompositeOperation = 'lighter'; glow(x, y, 160 * (1 + .3 * b), [84, 131, 212], .2 * a * (1 + b)); glow(x, y, 50 * (1 + .4 * b), [190, 211, 239], .42 * a * (1 + .86 * b)); glow(x, y, 10 + 6 * b, [255, 250, 232], .95 * a); c.fillStyle = 'rgba(255,253,242,' + a + ')'; c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; },
      /* morning: the sky and the tiers behind the row take its grey (one veil, drawn before the row) */
      dawn: () => { if (dn > 0) { c.fillStyle = 'rgba(118,126,142,' + dn * .34 + ')'; c.fillRect(-480, -300, 960, 480); } },
      /* the stable's door: the room behind it (only light: a far wall, straw on the floor, the lamp's glow off to the right, the jambs dark), then the leaf, hung on the right jamb and swung in by th, in upright slices each run to the one vanishing point */
      sdoor: () => { const D = I.stable, Lf = D.leaf, z0 = D.z0, a = D.x0 + Lf.u0, b = D.x0 + Lf.u1, h = Lf.h, q = U / z0, xa = (a - cam) * q, xb = (b - cam) * q; if (xa > 484 || xb < -484) return;
        const yt = (EY - h) * q, yb = EY * q, zb = z0 + 2.6, fl = EY * U / zb, k = dn * .55, gr = [52, 44, 40], w = b - a - .02, th = op * 1.3, cs = Math.cos(th), sn = Math.sin(th), at = (f, y) => P(b - w * f * cs, y, z0 + w * f * sn), lit = (1 - Math.min(1, op * 2.5)) * warm * (1 + .7 * lb('stglow')), sp = T.n.sleaf.s, n = 6;
        c.save(); c.beginPath(); c.rect(xa, yt, xb - xa, yb - yt); c.clip();
        { let g = c.createLinearGradient(0, yt, 0, fl); g.addColorStop(0, rgb(mixc([22, 13, 10], gr, k))); g.addColorStop(1, rgb(mixc([96, 58, 30], gr, k))); c.fillStyle = g; c.fillRect(xa, yt, xb - xa, fl - yt + 1);
          g = c.createLinearGradient(0, fl, 0, yb); g.addColorStop(0, rgb(mixc([112, 72, 36], gr, k))); g.addColorStop(1, rgb(mixc([176, 118, 58], gr, k))); c.fillStyle = g; c.fillRect(xa, fl, xb - xa, yb - fl);
          const lp = P(b - .1, .55, zb - .3); c.globalCompositeOperation = 'lighter'; glow(lp[0], lp[1], 1.3 * U / zb, LN_WARM, .42 * warm); c.globalCompositeOperation = 'source-over';
          c.fillStyle = rgb(mixc([16, 10, 9], gr, k * .5)); for (const X of [a, b]) { const p0 = P(X, 0, z0), p1 = P(X, 0, z0 + .16), p2 = P(X, h, z0 + .16), p3 = P(X, h, z0); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p3[0], p3[1]); c.fill(); } }
        { const p0 = at(0, h + .02), p1 = at(1, h + .02), p2 = at(1, .025), p3 = at(0, .025); c.save(); c.beginPath(); c.moveTo(p0[0] + .3, p0[1]); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p3[0] + .3, p3[1]); c.clip();
          for (let i = 0; i < n; i++) { const f0 = i / n, f1 = (i + 1) / n, l0 = at(f1, h + .02), l1 = at(f1, 0), r0 = at(f0, h + .02), r1 = at(f0, 0), ya = Math.min(l0[1], r0[1]), yz = Math.max(l1[1], r1[1]); c.drawImage(im, sp[0] + sp[2] * (1 - f1), sp[1], sp[2] / n, sp[3], l0[0], ya, r0[0] - l0[0] + .4, yz - ya); } c.restore(); }
        if (op > 0) { const p0 = at(0, h), p1 = at(1, h), p2 = at(1, 0), p3 = at(0, 0); c.fillStyle = 'rgba(6,4,6,' + op * .3 + ')'; c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p3[0], p3[1]); c.fill(); }
        if (lit > 0) { c.globalCompositeOperation = 'lighter'; c.fillStyle = rgb(LN_WARM, .8 * lit); c.fillRect(xa, yb - 1.3, xb - xa, 1.3); c.fillStyle = rgb(LN_WARM, .5 * lit); c.fillRect(xa, yt + (yb - yt) * .12, .9, (yb - yt) * .88);      /* NO line, dark or light, across its head: the door's top is told by where the light at its edge stops */
          c.lineWidth = .7; (Lf.seams || []).forEach((f, i) => { const u0 = at(1 - f, .03), u1 = at(1 - f, h * (i & 1 ? .34 : .58)); c.strokeStyle = rgb(LN_WARM, (i & 1 ? .32 : .5) * lit); c.beginPath(); c.moveTo(u0[0], u0[1]); c.lineTo(u1[0], u1[1]); c.stroke(); }); c.globalCompositeOperation = 'source-over'; }
        c.restore(); },
      people: () => { const run = S.ph === 'run', bx = (S.x - S.cam) * p, col = rgb(I.man), Pp = I.people;
        /* THE MORNING: S.e3 (mornTick, xmas.js), the last of them first: each man's picture of this moment; a change of pose melts for a few ticks (the old picture over the new one, going) */
        if (S.ph === 'out' || run) { const col = rgb(mixc(I.man, MORN.lit, .3 + .7 * dn)); for (const m of S.e3 || []) { const x = (m.x - S.cam) * p, y = m.who === 'old' ? fy - 2 : fy, o = { m: Pp[m.who], col, flip: m.flip, foot: rgb(mixc([26, 24, 34], [38, 38, 52], dn)), up: m.up || 0 }; fig(m.who, m.pk, m.i, x, y, p, o); if (m.ml > 0) { c.globalAlpha = m.ml / MORN.melt; fig(m.who, m.pk0, m.i0, x, y, p, { ...o, flip: m.flip0 }); c.globalAlpha = 1; } } return; }
        fig('young', 'young', wf('young', S.wd, Pp.young) + 9, bx - 176, fy, p, { m: Pp.young, col }); fig('old', 'old', wf('old', S.wd, Pp.old), bx - 90, fy - 2, p, { m: Pp.old, col });
        fig('boy', 'boy', wf('boy', S.wd, Pp.boy), bx, fy, p, { m: Pp.boy, col }); } };
    for (const e of T.e) { const k = e.k;
      if (k === 'f') { const q = K / e.z * 75, x = (e.x - cam) * q, w = e.w * q; if (x > 484 || x + w < -484) continue; const y = (EY - e.y - e.h) * q, h = e.h * q;
        if (e.add) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = warm; }      /* light through the plank wall */
        if (e.fl) { c.save(); c.translate(2 * x + w, 0); c.scale(-1, 1); c.drawImage(im, e.s[0], e.s[1], e.s[2], e.s[3], x, y, w, h); c.restore(); } else c.drawImage(im, e.s[0], e.s[1], e.s[2], e.s[3], x, y, w, h); if (e.add) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; } }
      else if (k === 'q') { if (e.v && (e.vx - cam) * e.v <= 0) continue; const a = e.p; let lo = 1e9, hi = -1e9; c.beginPath(); for (let i = 0; i < a.length; i += 3) { const q = U / a[i + 2], x = (a[i] - cam) * q; if (x < lo) lo = x; if (x > hi) hi = x; if (i) c.lineTo(x, (EY - a[i + 1]) * q); else c.moveTo(x, (EY - a[i + 1]) * q); } if (lo < 484 && hi > -484) { c.fillStyle = e.c; c.fill(); } }
      else if (k === 's') { const d = e.X - cam; if (d * e.v <= .03) continue; const sc = d / e.R, xa = e.x * sc, xb = (e.x + e.w) * sc; if (Math.min(xa, xb) > 484 || Math.max(xa, xb) < -484) continue; c.save(); c.transform(sc, 0, 0, 1, 0, 0); put(e); c.restore(); }
      else if (k === 'g') { let cm = cam; if (e.per) cm = ((cam % e.per) + e.per) % e.per; const kk = -(cm - e.c0) / e.e, xa = e.x + kk * (e.y + e.h - e.yv), xb = e.x + kk * (e.y - e.yv); if (!e.per && Math.min(xa, xb) > 484 || Math.max(xa, xb) + e.w < -484) continue;
        /* light on the ground: the strips under the wall's joints always; the door's own pool (spill3) only as it opens */
        if (e.add) { const o = e.t === 'spill3' ? op : 1; if (o <= 0) continue; c.globalCompositeOperation = 'lighter'; c.globalAlpha = warm * o; } c.save(); c.transform(1, 0, kk, 1, -kk * e.yv, 0); put(e); c.restore(); if (e.add) { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; } }
      else if (k === 'l') { const s = P(e.x, e.y, e.z); if (s[0] > 480 + e.r || s[0] < -480 - e.r) continue; const b = lb(e.t); c.globalCompositeOperation = 'lighter'; glow(s[0], s[1], e.r * (1 + .35 * b), e.c, Math.min(1, e.a * warm * (e.t === 'stglow' ? .8 + .2 * op : 1) * (1 + b))); c.globalCompositeOperation = 'source-over'; }
      else if (k === 'sc') { if (dn < 1) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1 - dn * .9; c.drawImage(im, e.s[0], e.s[1], e.s[2], e.s[3], e.x - 480, e.y - 300, e.w, e.h); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; } }
      else if (k === 'm') { if (e.t === 'people' && typeof lnTouch === 'function') lnTouch(P); hand[e.t](); } }
    /* the dark at the picture's foot; the grey of morning, thin */
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = c.createLinearGradient(0, 470, 0, 540); g.addColorStop(0, 'rgba(3,4,10,0)'); g.addColorStop(1, 'rgba(3,4,10,' + (.8 - dn * .3) + ')'); c.fillStyle = g; c.fillRect(0, 470, 960, 70);
    if (dn > 0) { c.fillStyle = 'rgba(150,160,176,' + (dn * .1) + ')'; c.fillRect(0, 0, 960, 540); }
  }
  /* THE LANE: end */
  /* THE STABLE, DRAWN LIVE (owner: "there should be simple motion in both joseph and mary and the animals"; "the baby should be more in the manger... maybe paint manger and him together"):
     the old stable's own painting, taken apart (sources/bonus-christmas/stable: bake-stable.py, cut-stable-packs.py): the room's far part, then its slabs in order with the living between them,
     the lamp's light ADDED over all, the dark near posts last.
     THE CHILD IN THE MANGER, THEN IN HIS MOTHER'S ARMS (Christmas 13; owner: "Manger scene needs to change let's start with baby in manger then Mary takes him out when shepherds kneel"; "need animations that loop
     to keep everything looking alive"; one filmed clip, sources/bonus-christmas/clip/manger, cut by cut-manger.py into T.more's packs). He lies wrapped in the straw, dim, as they walk in, behind the manger's own near straw
     and lip (STB.lip). As the boy gets down onto his knees (STB.liftAt ticks into his kneel, S.bk) Mary goes home to her rest picture (four times as quick: never more than about a second; without a song she is there already, STB.maryAt) and leans to the manger; he leans to look in at the child, once, and she lifts him and settles him against her
     (mary-lift), and holds him, one gentle sway after another (mary-hold). The manger's light (cribL) goes down to STB.left of itself as he leaves it; a small dim light goes with him, painted into her pictures; the manger's touch goes to him
     (tchCrib, S.up). She stays as dark as she was. After that each of the three has two small filmed movements, in turn, with rests between (still(), STB.moves, one clock for the three: never more than two at once). If a new pack is not there: the old pictures, and the empty manger.
     WAS, until Christmas 13: THE CHILD IS NEVER SEEN (Christmas 6; owner: "The baby should be unseen just slight glow form manger interior"): the manger is painted empty (crib) and only a slight warm light comes up from
     inside its trough (cribL, STB.crib its strength). It is ONE STONE BLOCK down to the ground (Christmas 7; stone_down in bake-stable.py): do not bring back the feet. MARY AND JOSEPH ARE IN THE SHADOWS ("can't be seen very well either"): their packs are baked dark (shadow-pair.py), under STB.gloom. Do not bring back the seen child or the lit pair. Mary, Joseph, the ox and the donkey each play their own
     few filmed pictures through, slowly, one melting into the next, then rest on the first a while (STB.pause), never in step with each other (STB.off). The three shepherds come from their filmed
     pictures too (the men's steps and kneeling, the boy's standing and kneeling) and the boy's walk; every picture is already in the stable's dark and lamplight, at its own place (ST.packs: at, k),
     so nothing is tinted but the dark by the door (dk). Feet on the floor's own line (base) with a contact shadow; each one's painted lamp shadow comes as he kneels. Do not bring back the one still. */
  /* Christmas 15 (owner: "shepherd boy first kneels he gets stuck halfway for maybe ten sec or more"): his standing (look) ran on into its last four pictures, which are the START OF HIS KNEEL, and with a song he was held on the last of them, bent, until the song's own moment, up to half a minute. He now stands upright (up, in boy()) and the wait has a ceiling (STB.songWait). */
  /* Christmas 12 (owner: "Shepherds boy half kneels but doesn't complete kneel for a while . Looks strange need animations that loop to keep everything looking alive"): the boy kneels WITH the men (stand 90 -> 20); Mary, Joseph, the ox and the donkey play their filmed pictures twice as fast (quick) and rest about a second between (pause; it was 4 to 10 s). */
  const STB = { crib: .62, gloom: [1590, 740, 330, .62], way: 158, pace: 1.5, stand: 60, songWait: 150, toKneel: 350, kneel: 161, bend: 10, melt: 6, back: 75, held: 730, quick: .5, pause: { ox: 70, donkey: 100, mary: 90, joseph: 80 }, off: { ox: 380, donkey: 0, mary: 700, joseph: 200 },
    maryAt: 170, home: 4, liftIn: 8, left: .3, lip: 27, lightX: 34, holdMelt: 10, liftAt: 115,
    /* where each one's walk (the lane's own pack) joins his stable pack: pic the stable picture and wp the walk's picture that match, x his place there, m his height in metres on the stable's scale; lag: units behind the boy; tk: ticks a picture for the last short steps; col: daylight to the stable's dark */
    boy: { wp: 13, x: 1036.4, m: 1.43 }, men: { old: { pic: 24, wp: 40, x: 718.3, m: 1.69, lag: 0, tk: 4, col: [73, 53, 44] }, young: { pic: 28, wp: 30, x: 640.3, m: 1.66, lag: 18, tk: 4, col: [59, 46, 43] } },
    /* ONCE THEY ARE DOWN (owner: the boy's lean "is good - let's use it when he first gets there and looks in manger but after that we need more subtle motion ... give some alternative movements for others"): first: his
       lean, played ONCE. Then the quiet movements (Christmas 16; one clip, sources/bonus-christmas/clip/still: the packs *-quiet), on ONE clock for the three, so that never more than two of them move at once: from S.bk =
       from, round and round every len ticks. Each move: at (its start on that clock; before 0: the first round only) and either f, a stretch of the clip by its own picture numbers, at its filmed pace (or out,
       held and back in t ticks), or p, pictures of his kneeling pack, out, held and back in t. All begin and end on his resting picture. Mary: mary-hold's sways, and the bow to the child (mary-bow, bow: f) before every third (sways) */
    first: { boy: { p: [46, 104, 142], tk: 5 } }, vt: 2.5, moves: { from: 320, len: 1180,
      old: [{ at: -230, p: [53, 52, 51, 50], t: [70, 20, 90] }, { at: 0, f: [14, 182] }, { at: 760, p: [53, 52, 51, 50], t: [70, 20, 90] }],
      young: [{ at: 45, f: [46, 106] }, { at: 470, p: [53, 52, 51, 50, 49], t: [80, 25, 90] }, { at: 950, f: [46, 106] }],
      boy: [{ at: 200, f: [100, 182] }, { at: 640, f: [18, 58], t: [100, 80, 110] }] }, bow: [108, 168], sways: 3 };
  function drawInside(S) {
    const T = ST, R = IMG.stRoom, PM = IMG.stParts, TP = IMG.stTop; if (!T || !R || !PM || !TP) return; for (const k in T.packs) if (!PK['st_' + k] || !PK['st_' + k].ready) return;
    const e = ease(S.inT), k = 1.1 - .1 * e, w = VW * k, h = VH * k, q = w / 1920, pr = clamp(S.inT / .7, 0, 1);
    c.setTransform(DPR * q, 0, 0, DPR * q, DPR * ((VW - w) / 2 + (1 - e) * 30), DPR * (VH - h) * .6); c.drawImage(R, 0, 0, 1920, 1080);
    const part = (n, al) => { const a = T.parts[n]; if (al != null) c.globalAlpha = al; c.drawImage(PM, a[0], a[1], a[2], a[3], a[4], a[5], a[2], a[3]); c.globalAlpha = 1; };
    const put = (who, j, al, col, dx) => { const E = T.packs[who] || T.more[who], im = PK['st_' + who][j]; if (!im || al <= 0) return; c.globalAlpha = al; c.drawImage(col ? shade(im, col) : im, 0, 0, im.width, im.height, E.at[j][0] + (dx || 0), E.at[j][1], im.width * E.k, im.height * E.k); c.globalAlpha = 1; };
    const qk = (m, tk) => tk > 7 ? m : clamp((m - .6) / .4, 0, 1);      /* a picture that is up only a moment melts only at its very end: a quick move would show double */
    const more = n => T.more && T.more[n] && PK['st_' + n] && PK['st_' + n].ready && PK['st_' + n].length === T.more[n].n ? T.more[n] : null;
    const idle = (who, lit) => { const E = T.packs[who], n = E.n, tk = E.ticks * STB.quick, f = (S.t + STB.off[who]) % (n * tk + STB.pause[who]) / tk, i = f >= n ? 0 : f | 0, m = f >= n ? 0 : f - i; put(who, i, 1); put(who, (i + 1) % n, m); if (lit > .01) { c.globalCompositeOperation = 'lighter'; put(who, i, lit * (1 - m)); put(who, (i + 1) % n, lit * m); c.globalCompositeOperation = 'source-over'; } };      /* lit: a touch's soft light on an animal (tchBeast), its own picture added to itself */
    const dk = x => { const d = clamp((x - 560) / 330, 0, 1); return d > .98 ? 0 : (1 - d) * .55; };      /* by the door they are in the dark */
    const foot = (x, y, wd, al) => { if (al <= .01) return; c.fillStyle = 'rgba(0,0,0,' + al + ')'; c.beginPath(); c.ellipse(x, y - 2, wd, wd * .13, 0, 0, 7); c.fill(); };
    /* a man: his steps by how far the boy has come, then his kneeling by the clock; kp: how far down he is */
    const man = who => { const E = T.packs[who], N = STB.men[who], t = who === 'old' ? S.mk : S.my == null ? -1 : S.my, w1 = E.walk[1], ts = (w1 - N.pic) * N.tk, f = t < 0 ? N.pic : t < ts ? N.pic + t / N.tk : Math.min(E.last, w1 + (t - ts) / E.ticks), i = Math.floor(f), im = PK['st_' + who][i], cx = E.at[i][0] + im.width * E.k / 2; return { who, E, N, t, f, i, cx, down: t - ts - (E.last - w1) * E.ticks, kp: clamp((f - w1) / (E.kneel[1] - w1), 0, 1) }; };
    /* he walks: the lane's own walk, by the ground he has covered, in the stable's dark; at his place it melts into his kneeling's pictures. No walk pack: his kneeling's first picture comes along instead, never a blank */
    const manWalks = (m, al) => { const N = m.N, pu = 220 * m.E.k / 75, left = Math.max(0, STB.way + N.lag - (S.g || 0)), x = N.x - left * pu, d = dk(x - 40); if (!PK[m.who] || !PK[m.who].ready) { put(m.who, N.pic, al, d, -left * pu); return; } c.globalAlpha = al; fig(m.who, m.who, N.wp - left / (STRIDE[m.who] * N.m / META[m.who].m), x, m.E.base, pu, { m: N.m, sink: 0, col: rgb(mixc([9, 8, 13], N.col, 1 - d)) }); c.globalAlpha = 1; };
    /* a pack with f (the clip's own number of each of its pictures) at the clip's moment v */
    const film = (n, E, v, al, col) => { const f = E.f; let i = 0; while (i < f.length - 1 && f[i + 1] <= v) i++; put(n, i, al, col); if (i < f.length - 1 && v > f[i]) put(n, i + 1, al * qk((v - f[i]) / (f[i + 1] - f[i]), (f[i + 1] - f[i]) * STB.vt), col); };
    const there = (t, q) => t < q[0] ? ease(t / q[0]) : t < q[0] + q[1] ? 1 : 1 - ease((t - q[0] - q[1]) / q[2]);
    /* once he is down: t ticks since his kneeling's last picture. His first look (STB.first, once); then his quiet movements by the three's one clock (STB.moves), at rest between. Only filmed pictures, one melting into the next; a pack that is not there: he rests */
    const still = (who, t, col) => { const M = STB.moves, F1 = STB.first[who], E = more(who + '-still'), Q = more(who + '-quiet'), last = T.packs[who].last, one = (r, al) => r < 100 ? put(who, r, al, col) : put(who + '-still', r - 100, al, col);
      if (F1 && E) { const [a, b, z] = F1.p, n = z - b + 1, f = t / F1.tk; if (f < n + 1) { const i = f | 0, r = j => j < 1 ? a : b + j - 1; one(r(i), 1); const m = i < n ? qk(f - i, F1.tk) : f - i; if (m > .01) one(i < n ? r(i + 1) : a, m); return; } }
      const u = S.bk - M.from, w = u < 0 ? u : u % M.len;
      if (S.bk >= 0) for (const e of M[who]) { const len = e.t ? e.t[0] + e.t[1] + e.t[2] : (e.f[1] - e.f[0]) * STB.vt, d = w - e.at; if (d < 0 || d >= len) continue;
        if (e.p) { const f = (e.p.length - 1) * there(d, e.t), i = Math.min(e.p.length - 1, f | 0), m = clamp((f - i - .25) / .5, 0, 1); one(e.p[i], 1); if (m > .01 && i < e.p.length - 1) one(e.p[i + 1], m); }
        else if (Q) { const al = clamp(Math.min(d, len - d) / 14, 0, 1); if (al < 1) put(who, last, 1, col); film(who + '-quiet', Q, e.t ? lerp(e.f[0], e.f[1], there(d, e.t)) : e.f[0] + d / STB.vt, al, col); }
        else break;
        return; }
      put(who, last, 1, col); };
    const drawMan = m => { if (m.t < 0) { manWalks(m, 1); return; } const col = dk(m.cx), al = clamp(m.t / 4, 0, 1); if (m.t < 8) manWalks(m, 1 - clamp((m.t - 4) / 4, 0, 1)); foot(m.cx, m.E.base, 62, .34 * (1 - m.kp) * al); if (m.i >= m.E.last) { still(m.who, m.down, col); return; } put(m.who, m.i, al, col); if (m.f > m.i && m.i < m.E.last) put(m.who, m.i + 1, qk(m.f - m.i, 5) * al, col); };
    /* the dark they are in: one soft pool of shadow over the hay, the crate and the wall behind them (under the manger's light), so they are lost in it and not cut out against lit hay */
    const gloom = () => { const [X, Y, R, a] = STB.gloom; c.save(); c.translate(X, Y); c.scale(.8, 1); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(8,6,6,' + a + ')'); g.addColorStop(.45, 'rgba(8,6,6,' + a * .82 + ')'); g.addColorStop(.75, 'rgba(8,6,6,' + a * .3 + ')'); g.addColorStop(1, 'rgba(8,6,6,0)'); c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2); c.restore(); };
    /* Mary and the child. li: ticks since the lift began (below 0: he is in the manger); S.up: how far he is out of it (0 to 1) */
    const ML = more('mary-lift'), MH = more('mary-hold'), CH = more('manger-child'), newMary = ML && MH && CH, mE = T.packs.mary, mt = mE.ticks * STB.quick, mf = t => { const f = (t + STB.maryAt) % (mE.n * mt + STB.pause.mary) / mt; return f >= mE.n ? 0 : f; };
    const mb = S.bk < 0 ? -1 : S.bk - STB.liftAt, f0 = mb < 0 ? 0 : mf((S.it || 0) - mb), back = f0 <= mE.n / 2, homeT = (back ? f0 : mE.n - f0) * STB.home, li = newMary && mb >= 0 ? mb - homeT : -1; S.up = li < 0 ? 0 : ease(clamp((li / ML.ticks - 16) / 24, 0, 1));
    const lip = () => { const a = T.parts.crib, y = STB.lip; for (let i = 0; i < 4; i++) { c.globalAlpha = i < 3 ? (i + 1) / 4 : 1; c.drawImage(PM, a[0], a[1] + y + i * 2, a[2], i < 3 ? 2 : a[3] - y - 6, a[4], a[5] + y + i * 2, a[2], i < 3 ? 2 : a[3] - y - 6); } c.globalAlpha = 1; };
    const child = () => { if (newMary && li < STB.liftIn) { put('manger-child', 0, 1); lip(); } };
    const mary = () => { if (!newMary) { idle('mary'); return; } const pose = f => { const i = f | 0; put('mary', i % mE.n, 1); put('mary', (i + 1) % mE.n, f - i); };
      if (mb < 0) { pose(mf(S.it || 0)); return; } if (li < 0) { const d = mb / STB.home; pose(back ? Math.max(0, f0 - d) : Math.min(mE.n, f0 + d)); return; }
      const f = li / ML.ticks; if (f < ML.n - 1) { const i = f | 0; if (li < STB.liftIn) put('mary', 0, 1); const k = Math.min(1, li / STB.liftIn); put('mary-lift', i, k); put('mary-lift', i + 1, qk(f - i, ML.ticks) * k); return; }
      const h = li - (ML.n - 1) * ML.ticks; if (h < STB.holdMelt) put('mary-lift', ML.n - 1, 1); const MB = more('mary-bow'), hs = Math.max(0, h - STB.holdMelt), bw = MB ? (STB.bow[1] - STB.bow[0]) * STB.vt : 0, sw = MH.n * MH.ticks, hr = hs % (bw + STB.sways * sw);
      if (bw && h >= STB.holdMelt && hr < bw) { const al = clamp(Math.min(hr, bw - hr) / 12, 0, 1); if (al < 1) put('mary-hold', 0, 1); film('mary-bow', MB, STB.bow[0] + hr / STB.vt, al); return; }
      const g = Math.max(0, hr - bw) / MH.ticks % MH.n, j = g | 0; put('mary-hold', j, Math.min(1, h / STB.holdMelt)); if (h >= STB.holdMelt) put('mary-hold', (j + 1) % MH.n, g - j); };
    /* the light from inside the manger (cribL): one warm hue, only its strength changes: slight, and it swells once for a glimmer or a touch (tchCrib); it lies round the child, and goes down as he is lifted out; the swell is then his (his own light on her hands, added) */
    const crb = tchCrib(q, (VW - w) / 2 + (1 - e) * 30, (VH - h) * .6, newMary ? S.up : -1);
    const cribLight = () => { const a = T.parts.cribL, dx = newMary ? STB.lightX : 0; c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, STB.crib + (1 - STB.crib) * crb * (1 - S.up)) * (1 - (1 - STB.left) * S.up); c.drawImage(PM, a[0], a[1], a[2], a[3], a[4] + dx, a[5], a[2], a[3]); c.globalAlpha = 1; if (newMary && S.up > .98 && li > ML.n * ML.ticks) put('manger-child', 1, .6 * crb); c.globalCompositeOperation = 'source-over'; };
    const Y = man('young'), O = man('old'), B = T.packs.boy, bkp = S.bk < 0 ? 0 : clamp((S.bk - STB.melt) / (STB.kneel - STB.melt), 0, 1);
    /* the boy: his walk by distance to where he stands, a little back from the manger (STB.back: clear of the donkey's head behind him); there he stands looking down, and as he goes down onto his knees he comes forward to his place (bdx) */
    const up = B.look[1] - 4;      /* the last picture he stands upright in: the four after it are already the start of his kneel (every one ten ticks as filmed, STB.bend; then five): NEVER held */
    const boy = () => { const N = STB.boy, x1 = N.x - STB.back, pu = 220 * B.k / 75, left = Math.max(0, STB.way - (S.g || 0)), x = x1 - left * pu, m = S.bs < 0 ? 0 : clamp(S.bs / 12, 0, 1), col = rgb(mixc([0, 0, 0], T.boyCol, lerp(.4, 1, clamp((x - 520) / 400, 0, 1))));
      const bt = S.bk - STB.melt, bn = B.kneel[0] - up, kf = bt < 0 ? up : bt < bn * STB.bend ? up + bt / STB.bend : Math.min(B.last, B.kneel[0] + (bt - bn * STB.bend) / B.ticks), kt = bn * STB.bend + (B.last - B.kneel[0]) * B.ticks, bdx = -STB.back * (1 - ease((kf - B.kneel[0] - 3) / 8));
      const walk = al => { c.globalAlpha = al; fig('boy', 'boy', N.wp - left / (STRIDE.boy * N.m / META.boy.m), x, B.base, pu, { m: N.m, col, sink: 0 }); c.globalAlpha = 1; };
      const look = Math.min(up, Math.max(0, S.bs) / 10), stand = al => { if (S.bk < 0) { const i = look | 0; put('boy', i, al, 0, bdx); if (i < up) put('boy', i + 1, al * (look - i), 0, bdx); }
        else if (bt < 0) { put('boy', Math.min(up, (S.bs - S.bk) / 10) | 0, al, 0, bdx); put('boy', up, al * S.bk / STB.melt, 0, bdx); } else if (bt >= kt) still('boy', bt - kt, 0); else { const i = kf | 0; put('boy', i, al, 0, bdx); if (i < B.last) put('boy', i + 1, al * qk(kf - i, i < B.kneel[0] ? 10 : 5), 0, bdx); } };
      if (m <= 0) walk(1); else if (m < .5) { walk(1); stand(m * 2); } else if (m < 1) { walk((1 - m) * 2); foot(x1, B.base, 46, .3); stand(1); } else { foot(x1 + STB.back + bdx, B.base, 46, .3 * (1 - bkp)); stand(1); } };
    const ox = (VW - w) / 2 + (1 - e) * 30, oy = (VH - h) * .6;
    idle('ox', .95 * tchBeast('ox', ox + q * 570, oy + q * 780, 44)); part('r1'); idle('donkey', .6 * tchBeast('donkey', ox + q * 940, oy + q * 690, 50)); part('mid'); part('youngS', Y.kp); part('boyS', bkp); part('oldS', O.kp); idle('joseph'); part('r4'); gloom(); drawMan(Y); part('crib'); child(); mary(); cribLight(); boy(); part('r6'); drawMan(O); part('r7');
    { const g = T.glow; c.globalCompositeOperation = 'lighter'; c.drawImage(TP, g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7]); c.globalCompositeOperation = 'source-over'; tchInside(S, q, (VW - w) / 2 + (1 - e) * 30, (VH - h) * .6); const f = T.fore; c.drawImage(TP, f[0], f[1], f[2], f[3], 0, 0, 1920, 1080); }
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.fillStyle = 'rgba(2,2,6,' + (.45 * (1 - e)) + ')'; c.fillRect(0, 0, VW, VH); }
  function draw() {
    if (!st) return; TCH.list.length = 0; c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#05060a'; c.fillRect(0, 0, VW, VH);
    if (st.ready && MAP) { if (st.scene === 'hills') drawHills(st); else if (st.scene === 'descent') { drawDescent(st); tchDescent(st); } else if (st.scene === 'lane') { drawLane(st); tchLane(st); } else if (st.scene === 'inside') drawInside(st); }
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const a = st.ready ? fade.a : 1; if (a > 0) { c.fillStyle = 'rgba(3,4,8,' + a + ')'; c.fillRect(0, 0, VW, VH); }
  }
  // ---------- the touchable things: their glimmers and their answers (see TCH) ----------
  function sparks() { for (let i = 0; i < 16; i++) TCH.sparks.push({ x: (Math.random() - .5) * 9, y: -4 - Math.random() * 8, vx: (Math.random() - .5) * .5, vy: -(.55 + Math.random() * .85), r: .8 + Math.random() * .6, life: 70 + Math.random() * 80, t: 0, ph: Math.random() * 6 }); }
  /* the fire, drawn at it in the hill's own units (fx, fy: the foot of its flames), before the men: its glow swells (the glimmer, and a touch) and its sparks rise and die */
  function tchFire(S, fx, fy, hz) { const ok = S.L <= 0 && !S.H && (S.ph === 'intro' || S.ph === 'fire' || S.ph === 'hush' || S.ph === 'rise'), sy = hz + S.Z * (fy - 10);
    const g = ok && sy < 520 ? reach('fire', 480 + S.Z * fx, sy, 38, sparks) : 0, k = Math.max(.8 * g, swell(since('fire'), 10, 70)); if (k <= .01 && !TCH.sparks.length) return;
    c.save(); c.globalCompositeOperation = 'lighter'; if (k > .01) glow(fx, fy - 10, 46 + 22 * k, [255, 152, 72], .5 * k);
    for (const p of TCH.sparks) { const a = Math.pow(1 - p.t / p.life, 1.3); c.fillStyle = 'rgba(255,' + Math.round(150 + 60 * a) + ',' + Math.round(70 + 50 * a) + ',' + a + ')'; c.beginPath(); c.arc(fx + p.x, fy + p.y, p.r, 0, 7); c.fill(); }
    c.restore(); }
  /* one bright star of the hill's painted sky (HSTAR: its place in the hill's units, from the baked stars): round, never arms */
  function tchStar(S, hz) { const ok = S.L <= 0 && !S.H && !S.after && (S.ph === 'intro' || S.ph === 'fire' || S.ph === 'hush'), x = 480 + S.Z * HSTAR[0], y = hz + S.Z * HSTAR[1];
    const g = ok && y > 12 && y < 520 ? reach('hstar', x, y, 34) : 0, k = Math.max(.7 * g, swell(since('hstar'), 16, 90)) * (1 - STAR_DK * (S.dk || 0)); if (k <= .01) return;
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.save(); c.globalCompositeOperation = 'lighter'; glow(x, y, 14 + 34 * k, [150, 170, 220], .34 * k); glow(x, y, 4 + 5 * k, [255, 250, 235], .85 * k); c.restore(); }
  /* the other bright stars (SKY), on the hill and on the walk down (the same sky): the one touched swells once, round; at(s): its place in the picture; dim: how far the night has darkened them */
  function tchSky(at, ok, dim) { const near = (x, y) => { let b = -1, bd = 24; SKY.forEach((s, i) => { const p = at(s), d = Math.hypot(x - p[0], y - p[1]); if (p[1] > 4 && d < bd) { bd = d; b = i; } }); return b; }, p1 = at(SKY[1]);
    const g = ok && p1[1] > 12 && p1[1] < 500 ? reach('stars', p1[0], p1[1], 0, (x, y) => { TCH.sky[near(x, y)] = st.t; }, (x, y) => near(x, y) >= 0) : 0; if (g <= .01 && since('stars') > 120) return;
    c.save(); c.globalCompositeOperation = 'lighter'; SKY.forEach((s, i) => { const k = Math.max(i === 1 ? .7 * g : 0, TCH.sky[i] == null ? 0 : swell(st.t - TCH.sky[i], 16, 90)) * dim; if (k <= .01) return; const [x, y] = at(s), z = s[3]; glow(x, y, (12 + 30 * k) * z, s[2] ? [222, 170, 132] : [150, 170, 220], .34 * k); glow(x, y, (3.5 + 4.5 * k) * z, s[2] ? [255, 232, 205] : [246, 248, 255], .85 * k); }); c.restore(); }
  /* a soft light passing over a flock, on the SHEEP only, never on the land round them (a lit patch of land read as a smudge: do not bring back). The sheep are picked out once from the land's own
     painting by their paleness (HX.fk) and laid over themselves in light that goes along them. f: [x, y, half length, half height, pace]; at: how strong at u (0 to 1 along it) */
  function flockLit(S, f, col, at) { const X0 = f[0] - f[2], Y0 = f[1] - f[3], W = f[2] * 2, H = f[3] * 2, F = 2; if (!HX.fk) HX.fk = new Map(); let o = HX.fk.get(f);
    if (!o) { o = mk(W * F, H * F); const q = o.getContext('2d', { willReadFrequently: true }); for (const e of MAP.hills.n.sp) { const im = (e.t === 'rise' || e.t === 'spur') && IMG['hills-n-' + e.pg]; if (im) q.drawImage(im, e.sx, e.sy, e.sw, e.sh, (e.x - X0) * F, (e.y - Y0) * F, e.w * F, e.h * F); }
      const d = q.getImageData(0, 0, o.width, o.height), D = d.data; for (let i = 0; i < D.length; i += 4) { const v = .3 * D[i] + .6 * D[i + 1] + .1 * D[i + 2]; D[i] = D[i + 1] = D[i + 2] = 255; D[i + 3] = D[i + 3] / 255 * clamp((v - 52) / 34, 0, 1) * 255; } q.putImageData(d, 0, 0); HX.fk.set(f, o); }
    const n = 12, Z = S.Z, hz = S.hz || HILL_HZ, t = HX.fc || (HX.fc = mk(400, 160)), q = t.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(o, 0, 0); q.globalCompositeOperation = 'source-in'; const g = q.createLinearGradient(0, 0, o.width, 0); for (let i = 0; i <= n; i++) g.addColorStop(i / n, rgb(col, clamp(at(i / n), 0, 1))); q.fillStyle = g; q.fillRect(0, 0, o.width, o.height);
    c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(t, 0, 0, o.width, o.height, 480 + Z * (X0 - S.cam * f[4]), hz + Z * Y0, W * Z, H * Z); c.restore(); }
  /* the far light on a dark tree's edge, the side toward the star (right and above): from its own painting, made once and kept (HX.te) */
  function treeEdge(key, im, s, x, y, w, h, flip, k) { if (k <= .01) return; if (!HX.te) HX.te = {}; let o = HX.te[key]; if (!o) { const f = Math.min(1, 520 / s[3]), rw = Math.ceil(s[2] * f), rh = Math.ceil(s[3] * f), d = flip ? 1 : -1, q = (o = HX.te[key] = mk(rw, rh)).getContext('2d'); q.drawImage(im, s[0], s[1], s[2], s[3], 0, 0, rw, rh); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#7f9bd6'; q.fillRect(0, 0, rw, rh);
      q.globalCompositeOperation = 'destination-out'; for (let j = 0; j < 3; j++) q.drawImage(im, s[0], s[1], s[2], s[3], d * 2.4, 2, rw, rh); /* it dies toward the trunk */ const g = q.createLinearGradient(0, 0, 0, rh); g.addColorStop(.35, 'rgba(0,0,0,0)'); g.addColorStop(.8, 'rgba(0,0,0,1)'); q.fillStyle = g; q.fillRect(0, 0, rw, rh); const s1 = q.createLinearGradient(flip ? rw : 0, 0, flip ? 0 : rw, 0); s1.addColorStop(.3, 'rgba(0,0,0,1)'); s1.addColorStop(.75, 'rgba(0,0,0,0)'); q.fillStyle = s1; q.fillRect(0, 0, rw, rh); }      /* nothing on the side away from the star: never an outline all round */
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, k); c.translate(x + w / 2, y); if (flip) c.scale(-1, 1); c.drawImage(o, -w / 2, 0, w, h); c.restore(); }
  /* a few leaves come loose from a tree's crown (x0 to x1, y0 to y1, in its own land's units), a moment apart; drawn by leaves (X, Y: those units to the picture) */
  function shed(x0, x1, y0, y1) { for (let i = 0; i < 9; i++) TCH.leaf.push({ x: x0 + Math.random() * (x1 - x0), y: y0 + Math.random() * (y1 - y0), vy: .1, ph: Math.random() * 6.3, a: 0, t: -Math.floor(Math.random() * 45), life: 170 + Math.random() * 90, r: 2.3 + Math.random() * 1 }); }
  function leaves(X, Y, Z) { for (const p of TCH.leaf) { if (p.t < 0) continue; const a = Math.min(1, p.t / 14, (p.life - p.t) / 50); c.fillStyle = 'rgba(118,136,178,' + .55 * a + ')'; c.beginPath(); c.ellipse(X(p.x), Y(p.y), p.r * Z, p.r * Z * (.2 + .22 * Math.abs(Math.sin(p.t * .055 + p.ph))), p.a, 0, 7); c.fill(); } }
  /* the hill's other things, over its picture: see THINGS THAT ANSWER A TOUCH. In the great light only the flocks answer, and never glimmer */
  function tchHills(S, hz) { const dark = S.L <= 0 && !S.H, Z = S.Z, dk = 1 - STAR_DK * (S.dk || 0), X = (x, p) => 480 + Z * (x - S.cam * p), Y = y => hz + Z * y, low = hz < 420; c.setTransform(DPR, 0, 0, DPR, 0, 0);
    tchSky(s => [X(s[0], .01), Y(s[1])], dark, dk);
    { const f = FLOCKS[0], hit = (x, y) => FLOCKS.findIndex(q => Math.abs(x - X(q[0], q[4])) < q[2] * Z + 8 && Math.abs(y - Y(q[1])) < q[3] * Z + 7), g = low ? reach('flock', X(f[0], f[4]), Y(f[1]), 0, (x, y) => { TCH.fk = hit(x, y); }, (x, y) => hit(x, y) >= 0, !dark) : 0, t = since('flock'), q = FLOCKS[Math.max(0, TCH.fk)];
      const col = S.H > .3 ? [150, 128, 84] : [132, 146, 176], wave = t => u => { const d = (u - (-.25 + 1.5 * t / 190)) / .3; return Math.exp(-d * d) + .35 * swell(t, 30, 160); }; if (g > .01) flockLit(S, f, col, () => .5 * g); if (t < 190) flockLit(S, q, col, wave(t));
      const F = FOLD, fg = low ? reach('fold', X(F[0], F[4]), Y(F[1]), 0, null, (x, y) => Math.abs(x - X(F[0], F[4])) < F[2] * Z + 6 && Math.abs(y - Y(F[1])) < F[3] * Z + 4, !dark) : 0, ft = since('fold'); if (fg > .01) flockLit(S, F, col, () => .5 * fg); if (ft < 190) flockLit(S, F, col, wave(ft)); }
    { const W = TOWN_W, g = dark && low ? reach('town', X(323, .05), Y(-30), 0, null, (x, y) => Math.abs(x - X(323, .05)) < 52 * Z + 8 && Math.abs(y - Y(-29)) < 20) : 0, t = since('town'); if (g > .01 || t < 320) panes(W.map((w, i) => [X(w[0], .05), Y(w[1]), Math.max(i ? 0 : .7 * g, swell(t - i * 22, 16, 170)) * dk]), 1.5 * Z); }
    { const e = MAP.hills.n.sp.find(e => e.name === 'tree0'), im = e && IMG['hills-n-' + e.pg], g = dark && low && im ? reach('tree', 30, Y(90), 0, () => shed(-592, -538, 8, 120), (x, y) => x < X(-528, .9) && y > Y(2) && y < Y(185)) : 0; if (im && dark) treeEdge('tree0', im, [e.sx, e.sy, e.sw, e.sh], X(e.x, e.p), Y(e.y), e.w * Z, e.h * Z, 0, Math.max(.55 * g, .9 * swell(since('tree'), 20, 110)) * dk); if (dark) leaves(x => X(x, .9), Y, Z * 1.25); }
    /* the star over the town, once the light has gone (star, above) */
    if (S.after && S.ph === 'rise') { const tw = MAP.hills.n.sp.find(e => e.t === 'town'), x = X(tw ? tw.x + tw.w / 2 : 250, .05), y = Y(-128), g = S.timer > 60 ? reach('bstar', x, y, 40) : 0, k = Math.max(.6 * g, swell(since('bstar'), 18, 100)); if (k > .01) { c.save(); c.globalCompositeOperation = 'lighter'; glow(x, y, 42 * (1 + .5 * k), [150, 170, 220], .3 * k); glow(x, y, 9 + 5 * k, [255, 250, 235], .6 * k); c.restore(); } } }
  /* small far windows lit: [x, y, how much] in the picture, each a point of amber with its own faint round glow; w: a window's width */
  function panes(W, w) { c.save(); c.globalCompositeOperation = 'lighter'; for (const [x, y, k] of W) { if (k <= .01 || x < -10 || x > 970) continue; glow(x, y, 7 + 5 * k, [239, 153, 67], .42 * k); c.fillStyle = 'rgba(255,178,92,' + .9 * k + ')'; c.fillRect(x - w / 2, y - w * .75, w, w * 1.5); } c.restore(); }
  /* the walk down's other things: the stars, the town's windows, the star's road (its light: wkWater) and the olives by the path. K is wkCam's answer, landY the near land's edge */
  function tchWalk(S, K, landY) { const vz = Math.max(.69, .8 * Math.sqrt(K.Z / .533)), sxw = x => 480 + (x - K.XC) * K.Z; tchSky(s => [480 + vz * s[0], K.HZ + vz * s[1]], true, 1);
    { const SC = K.SC, x0 = K.TX - 10 * SC, g = reach('wtown', K.TX + 40 * SC, K.TTOP - 4 * SC, 0, null, (x, y) => x > x0 && y > K.TTOP - 13 * SC - 6 && y < K.TTOP + 4 * SC + 6), t = since('wtown'); if (g > .01 || t < 340) panes(WALK_W.map((w, i) => [K.TX + w[0] * SC, K.TTOP - w[1] * SC, Math.max(i < 4 ? .5 * g : 0, swell(t - i * 22, 16, 170))]), Math.max(1.3, .42 * SC)); }
    { const len = Math.min(92 * K.Z / .533, 540 - K.FB), sx = WK_STAR[0], y1 = Math.min(K.FB + len, landY(sx) - 2); TCH.lit.road = K.FB < 520 && y1 - K.FB > 26 ? .5 * reach('road', sx, (K.FB + y1) / 2, 0, null, (x, y) => Math.abs(x - sx) < 24 && y > K.FB + 1 && y < y1) : 0; }
    WK_BACK.forEach(([n, wx, m, dy, fl], i) => { if (!i) return;      /* the first, by the fire, is gone in a moment */ const e = WKM.pieces[n], h = m * 75, w = h * e.w / e.h, x = sxw(wx), foot = landY(x) + (dy + h * .07) * K.Z, top = foot - h * K.Z, wd = w * K.Z, ly = LAND(wx) + dy, id = 'olive' + i;
      const g = x > 30 && x < 930 ? reach(id, x, top + h * K.Z * .35, 0, () => shed(wx - w * .42, wx + w * .42, ly - h * .85, ly - h * .4), (px, py) => Math.abs(px - x) < wd * .46 && py > top && py < top + h * K.Z * .66) : 0; if (x + wd / 2 > 0 && x - wd / 2 < 960) treeEdge(id, IMG.walk, [e.x, e.y, e.w, e.h], x - wd / 2, top, wd, h * K.Z, fl, Math.max(.5 * g, .85 * swell(since(id), 20, 110))); });
    leaves(sxw, y => K.MY + (y - LAND(K.D)) * K.Z, K.Z * 1.5); }
  /* the walk down: the star swells; the pool's rings are born here and drawn by wkWater, inside the walk's own drawing (under the bank, the land and the men) */
  function ring(K, x, y, soft) { const p = (y - K.HZ) / (K.HV * K.Z); if (!(p > 0)) return; TCH.rip.push({ wx: K.XC + (x - 480) / (K.Z * p), p, t0: st.t, soft }); if (TCH.rip.length > 6) TCH.rip.shift(); }
  function tchDescent(S) { if (!IMG.walk || !IMG.walkTown || !WKM) return; const K = wkCam(wkWay(S).s), [SX, SY] = WK_STAR, landY = sx => K.MY + (LAND(K.D + (sx - WK_MX) / K.Z) - LAND(K.D)) * K.Z;
    c.setTransform(DPR, 0, 0, DPR, 0, 0); const g = reach('dstar', SX, SY, 44), k = Math.max(.6 * g, swell(since('dstar'), 18, 100));
    if (k > .01) { c.save(); c.globalCompositeOperation = 'lighter'; glow(SX, SY, 160 * (1 + .3 * k), WK_HALO, .2 * k); glow(SX, SY, 50 * (1 + .4 * k), WK_CORE, .36 * k); glow(SX, SY, 10 + 6 * k, [255, 250, 232], .6 * k); c.restore(); }
    tchWalk(S, K, landY);
    const gx = 590, y1 = Math.min(536, landY(gx)); if (K.FB < 520 && y1 - K.FB > 26) { const gy = (K.FB + y1) / 2 + 2; reach('water', gx, gy, 0, (x, y) => ring(K, x, y, 0), (x, y) => y > K.FB + 5 && y < Math.min(538, landY(x)) - 3);
      const m = TCH.m.water; if (m.last !== m.rl) { m.rl = m.last; if (m.last > 0) ring(K, gx, gy, 1); } } }
  /* the rings on the pool: each fixed on the water's plane where it was touched (wx along it, p its pace), three thin ovals spreading and fading, flat as the water lies; soft: the one faint ring of the glimmer */
  function wkWater(K) { const zz = K.Z / .533, rd = TCH.lit.road || 0, rt = since('road'); if (!TCH.rip.length && rd <= .01 && rt > 200) return; c.save(); c.globalCompositeOperation = 'lighter'; c.lineWidth = 1.1;
    /* the star's road, touched: its own painting laid over itself once more, brightest in a band that goes slowly down it one time toward us (rd: its even glimmer) */
    if (rd > .01 || rt < 200) { const r = WKM.road[0], rw = 64 * zz, len = Math.min(92 * zz, 540 - K.FB), n = 23; for (let i = 0; i < n; i++) { const a = Math.max(rd, swell(rt - i * 3.2, 16, 80)); if (a <= .01) continue; c.globalAlpha = a; c.drawImage(IMG.walk, r.x, r.y + r.h * i / n, r.w, r.h / n, WK_STAR[0] - rw / 2, K.FB + 3 + len * i / n, rw, len / n); }
      c.globalAlpha = 1; const k = Math.max(rd, swell(rt, 30, 110)); if (k > .01) { c.save(); c.translate(WK_STAR[0], K.FB + 3 + len * .4); c.scale(.42, 1); glow(0, 0, len * .75, WK_HALO, .3 * k); c.restore(); } }
    for (const r of TCH.rip) { const age = st.t - r.t0, y = K.HZ + K.HV * K.Z * r.p, x = 480 + (r.wx - K.XC) * K.Z * r.p, fl = clamp((y - K.HZ) / 300, .12, .3);
      for (let i = 0; i < (r.soft ? 1 : 3); i++) { const a = age - i * 18; if (a <= 0 || a >= RIP_T) continue; const rad = (5 + a * .42) * zz, al = (r.soft ? .24 * Math.sin(Math.PI * a / RIP_T) : .36 * Math.pow(1 - a / RIP_T, 1.4)) * (1 - i * .22); c.beginPath(); c.ellipse(x, y, rad, rad * fl, 0, 0, 7); c.lineWidth = 3.4; c.strokeStyle = 'rgba(150,184,236,' + al * .32 + ')'; c.stroke(); c.lineWidth = 1; c.strokeStyle = 'rgba(176,202,242,' + al * .7 + ')'; c.stroke(); } }
    c.restore(); }
  /* the lane: its two lights shine a little more through lnLit (the lane's drawing asks it): the niche's lamp flares and steadies; the stable's door glimmers once they stand at it, and a touch opens it */
  function tchLane(S) { const T = TWN; TCH.lit = {}; if (!T || !IMG.laneTown || S.ph !== 'walk') return; const I = T.info, U = 75 * I.K, cam = S.cam / 75, P = (x, y, z) => [480 + (x - cam) * U / z, 300 + (I.EYE - y) * U / z];
    const n = T.niche || (T.niche = T.e.find(e => e.t === 'niche')); if (n) { const [x, y] = P(n.x, n.y, n.z), g = x > 20 && x < 940 ? reach('niche', x, y, 36) : 0, t = since('niche'); TCH.lit.niche = Math.max(.9 * g, 1.6 * swell(t, 8, 110) * (1 + .25 * Math.sin(t * .6) * Math.exp(-t / 30))); }
    if (!S.openAt) { const D = I.stable, [x, y] = P(D.x0 + (D.leaf.u0 + D.leaf.u1) / 2, D.leaf.h / 2, D.z0); if (x > 20 && x < 940) TCH.lit.stglow = Math.max(1.3 * reach('sdoor', x, y, 48, () => { S.doorWant = 1; }, null, !S.there), .8 * swell(since('sdoor'), 8, 60)); }
    /* the star (as the lane's drawing places it: hand.star); the high windows; the far roofs' small lamps (named here); the alley's steps; the basin */
    { const D = I.stable, sd = ((D.x0 + D.w / 2) * 75 - S.cam) * (I.K / D.z0); TCH.lit.lstar = Math.max(.6 * reach('lstar', 480 + I.star.reach * Math.tanh(sd / I.star.reach), I.star.y, 42), swell(since('lstar'), 18, 100)); }
    LANE_W.forEach((w, i) => { const [x, y] = P(w[0] + w[2] / 2, w[1] + w[3] / 2, w[4]); TCH.lit['win' + i] = Math.max(x > 16 && x < 944 ? .5 * reach('win' + i, x, y, 34) : 0, swell(since('win' + i), 28, 200)); });
    (T.roofs || (T.roofs = T.e.filter(e => e.k === 'l' && !e.t).map((e, i) => { e.t = 'roof' + i; return e; }))).forEach((e, i) => { const [x, y] = P(e.x, e.y, e.z), t = since(e.t); TCH.lit[e.t] = Math.max(x > ROOF_X[i][0] && x < ROOF_X[i][1] ? 1.6 * reach(e.t, x, y, 30) : 0, 3.4 * swell(t, 10, 130) * (1 + .2 * Math.sin(t * .5) * Math.exp(-t / 30))); });
    if (!T.steps) T.steps = T.e.filter(e => e.k === 'q' && e.p.length === 12 && e.p[0] === 16.472 && e.p[3] === 18.272 && e.p[1] === e.p[10] && e.p[1] > 0 && e.p[2] < 22).reverse();
    { const a = Math.max(20, P(16.472, 0, 12.8)[0]), b = Math.min(940, P(18.272, 0, 12.7)[0]), y0 = P(0, 1.7, 21)[1], y1 = P(0, 0, 12.9)[1]; TCH.lit.steps = b - a > 40 ? reach('steps', (a + b) / 2, (y0 + y1) / 2, 0, null, (x, y) => x > a && x < b && y > y0 - 14 && y < y1 + 4) : 0; }
    { const e = T.basin || (T.basin = T.e.find(e => e.k === 'f' && e.z > 12.85 && e.z < 13 && e.w > 1 && e.w < 1.3)); if (e) { const [x, y] = P(e.x + e.w / 2, e.h * .45, e.z); TCH.lit.basin = Math.max(x > 20 && x < 940 ? .5 * reach('basin', x, y, 38) : 0, swell(since('basin'), 20, 120)); } } }
  /* what a touch wakes in the row, drawn by the lane's drawing just under the people (P: metres to the picture, about its vanishing point) */
  function lnTouch(P) { const T = TWN, L = TCH.lit, S = st; if (S.ph !== 'walk' || !T.steps) return; const cam = S.cam / 75; c.save(); c.globalCompositeOperation = 'lighter';
    /* a warm light behind a high window: brightest low in it, where a lamp would stand, soft at its sides; a faint breath of it on the wall */
    LANE_W.forEach((w, i) => { const k = L['win' + i] || 0; if (k <= .01) return; const [x0, y0] = P(w[0], w[1] + w[3], w[4]), [x1, y1] = P(w[0] + w[2], w[1], w[4]); if (x1 < -480 || x0 > 480) return; const X = (x0 + x1) / 2, h = y1 - y0; glow(X, (y0 + y1) / 2, 42, LN_WARM, .1 * k);
      c.save(); c.beginPath(); c.rect(x0 + 1, y0 + 1.5, x1 - x0 - 2, h - 3); c.clip(); c.translate(X, y1 - h * .25); c.scale(.5, 1); const g = c.createRadialGradient(0, 0, 0, 0, 0, h * .85); g.addColorStop(0, 'rgba(255,186,108,' + .68 * k + ')'); g.addColorStop(.4, 'rgba(226,130,62,' + .42 * k + ')'); g.addColorStop(1, 'rgba(150,76,36,' + .1 * k + ')'); c.fillStyle = g; c.fillRect(-h, -h * 1.5, h * 2, h * 3); c.restore(); });
    /* starlight on the alley's steps, one tread after another up it, seen only through the alley's mouth */
    { const t = since('steps'), g = L.steps || 0; if (g > .01 || t < 260) { const a = cam < 16.472 ? P(16.472, 0, 12.8)[0] : -480, b = cam > 18.272 ? P(18.272, 0, 12.7)[0] : 480; c.save(); c.beginPath(); c.rect(a, -300, Math.max(0, b - a), 540); c.clip();
      T.steps.forEach((e, i) => { const k = Math.max(i < 4 ? .7 * g * (1 - i * .15) : 0, swell(t - i * 13, 18, 95)); if (k <= .01) return; c.fillStyle = 'rgba(112,142,212,' + .27 * k + ')'; c.beginPath(); for (let j = 0; j < 12; j += 3) { const q = P(e.p[j], e.p[j + 1], e.p[j + 2]); j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.fill(); }); c.restore(); } }
    /* the stone basin: its own painting a little brighter (the lane's ground lies over its foot) */
    { const e = T.basin, k = L.basin || 0; if (e && k > .01) { const [x, y] = P(e.x, e.h, e.z), [x1, y1] = P(e.x + e.w, 0, e.z); c.beginPath(); c.rect(-480, -300, 960, 423); c.clip(); c.globalAlpha = Math.min(1, k); c.drawImage(IMG.laneTown, e.s[0], e.s[1], e.s[2], e.s[3], x, y, x1 - x, y1 - y); } }
    c.restore(); }
  const lnLit = t => TCH.lit[t] || 0;
  /* the stable, in its painting's own measure (1920 x 1080; q, ox, oy: where that lies in the picture now), under the dark near posts: the lamp flutters and steadies (the manger's light: tchCrib) */
  function tchInside(S, q, ox, oy) { c.save(); c.globalCompositeOperation = 'lighter';
    { const [X, Y] = ST_LAMP, g = reach('lamp', ox + q * X, oy + q * Y, 34), t = since('lamp'), k = Math.max(.6 * g, swell(t, 6, 120) * (.7 + .3 * Math.cos(t * .55) * Math.exp(-t / 28))); if (k > .01) { glow(X, Y, 150 * (1 + .3 * k), [255, 176, 96], .3 * k); glow(X, Y - 4, 26 + 10 * k, [255, 226, 170], .5 * k); } }
    /* the star in the back wall's opening: it swells once, kept inside the opening */
    { const [X, Y] = ST_WIN, g = reach('wstar', ox + q * 571, oy + q * 460, 46), k = Math.max(.65 * g, swell(since('wstar'), 18, 110)); if (k > .01) { c.beginPath(); c.rect(489, 441, 164, 44); c.clip(); glow(X, Y, 30 + 60 * k, [110, 146, 220], .5 * k); glow(X, Y, 5 + 9 * k, [236, 242, 255], .9 * k); } }
    c.restore(); }
  /* the ox and the donkey: how much brighter their own picture is now (drawn in drawInside at their own depth: the men stay in front, unlit) */
  const tchBeast = (id, x, y, r) => Math.max(.4 * reach(id, x, y, r), swell(since(id), 34, 160));
  /* the manger's light: how far it swells now (0 to 1), its glimmer or a touch's one slow swell. up: how far the child is out of the manger (0 to 1; the touch goes with him), or -1 with the old empty manger */
  const tchCrib = (q, ox, oy, up) => { const u = Math.max(0, up), X = up < 0 ? ST_CRIB[0] : lerp(ST_CHILD[0], ST_CHILD[2], u), Y = up < 0 ? ST_CRIB[1] : lerp(ST_CHILD[1], ST_CHILD[3], u); return Math.max(.6 * reach('crib', ox + q * X, oy + q * Y, 44), swell(since('crib'), 36, 150)); };
  /* a TAP: down and up within TAP_MS with the finger still; a hold is never a tap (it quickens the walk, wherever it is) */
  { let d0 = null; const up = () => { TCH.dn = 0; }; window.addEventListener('pointercancel', up, true); window.addEventListener('blur', up); window.addEventListener('pointerdown', e => { TCH.dn = e.target && e.target.closest && e.target.closest('button,input,label,#xmstart,#xmsong') ? 0 : performance.now(); d0 = e.target && e.target.closest && e.target.closest('button,input,label,#xmstart,#xmsong') ? null : { t: performance.now(), x: e.clientX, y: e.clientY }; }, true);
    window.addEventListener('pointerup', e => { const d = d0; d0 = null; TCH.dn = 0; if (!d || !L.on || performance.now() - d.t > TAP_MS || Math.hypot(e.clientX - d.x, e.clientY - d.y) > TAP_PX) return; const r = cv.getBoundingClientRect(); tchTap((d.x - r.left) / r.width * 960, (d.y - r.top) / r.height * 540); }, true); }
  function touch(sx, sy) {}
  function music() { if (!st || !st.ready) return null; const S = st; if (S.scene === 'hills') return S.ph === 'light' || S.ph === 'chorus' || S.ph === 'fadeL' ? null : 'xmHills'; if (S.scene === 'descent') return S.song1 ? null : 'xmHills'; if (S.scene === 'lane') return S.ph === 'out' || S.ph === 'run' ? (S.song2 ? null : 'xmStable') : S.song1 && (songOn() || S.doorAt) ? null : 'xmTown'; return S.song2 || S.timer < 3 && SONG.el ? null : 'xmStable'; }
  function go() { CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start(); }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card'; document.body.classList.add('playing'); document.body.classList.remove('slough'); document.body.classList.add('xmas'); { const x = document.getElementById('xmstart'); if (x) x.remove(); }
    wordsOff = document.body.classList.contains('nowords'); document.body.classList.remove('nowords');      /* no voices are recorded for the people yet: every line is shown */
    G.opening = null; hush(); Object.assign(G, { t: 0, state: 'wait', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null }); downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null;
    st = fresh(); SEQ.q.length = 0; SEQ.cur = null; fade.a = 1; fade.to = 0; fade.then = null; fade.sp = .05; SONG.done = {}; SONG.part = null; TCH.hint = 0; songSetup();
    const m = Q.get('m'); if (m === 'descent') scene('descent', 'walk'); else if (m === 'lane') { scene('lane', 'walk'); st.x = LANE_X0; st.cam = LANE_C0; } else if (m === 'stable') { scene('lane', 'walk'); st.x = 1900; st.cam = 2000; st.said.c1 = 1; st.route1 = 'knock'; } else if (m === 'inside') scene('inside', 'in'); else if (m === 'out') { scene('lane', 'out'); st.x = 2160; st.cam = 2230; } else { scene('hills', 'intro'); st.hz = HZ_OPEN; }
    if (m === 'light') { st.ph = 'light'; st.hz = HILL_HZ; } if (m === 'host') { st.ph = 'light'; st.hz = HILL_HZ; st.timer = LIGHT_UP; st.L = 1; st.rt = 999; st.mh = 1; }
  }
  function stop() { L.on = false; document.body.classList.remove('xmas'); SEQ.q.length = 0; SEQ.cur = null; G.capGo = false; if (wordsOff) document.body.classList.add('nowords'); wordsOff = false; if (SONG.el) { try { SONG.el.pause(); } catch (e) {} } SONG.part = null; for (const k in IMG) delete IMG[k]; GLO = SHD = MSK = RIM = null; HX = {}; st = null; }
  if (Q.get('lay') === 'xmas') for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) window.addEventListener(ev, songPrime, true);
  /* &quick=1: a TAP (down and up within 300 ms; a hold walks, as ever) skips the line being read, the opening, or the chorus's hold */
  if (QK) { let dn = 0; window.addEventListener('pointerdown', () => { dn = performance.now(); }, true); window.addEventListener('pointerup', () => { if (!L.on || !st || !st.ready || performance.now() - dn > 300) return; if (SEQ.cur) SEQ.cur.skip = 1; if (st.scene === 'hills' && st.ph === 'intro') st.timer = Math.max(st.timer, OPEN_HOLD + OPEN_TILT); if (st.scene === 'hills' && st.ph === 'hush') st.timer = Math.max(st.timer, HUSH); if (st.ph === 'chorus') st.timer += 600; }, true); }
  Object.assign(L, { dbg: () => st, tch: TCH, go, start, stop, update, draw, touch, pick, music, next: null, words: XMAS_WORDS, song: SONG, quick: false, tapskip: QK, busy: seqBusy });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
