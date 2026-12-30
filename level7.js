// LEVEL 7, "THE PASS" (notes/storyboards/level-7.md). THIS FILE plays the dogs' road to the lit house; every place before and after it is pass7.js (P7), which it starts and which hands back to it (beat 13, panel 10; hands-on 2). The book ({110}, {111}): the lions are chained, "keep in the midst of the path".
// He is seen from behind. Each chain has worn a dark half circle in the snow; between them is a strip of clean snow. Three times he stops, and the child touches the snow where he should walk (no mark is drawn). On
// the clean strip he goes on and the dogs hit the end of their chains beside him; in a dog's half circle he will not go: that dog lunges, and he steps back. Nothing ever touches him. Then hold to walk, up to the gate.
// No word is spoken yet: the uncle's call from the window waits for the script's approval. Drawn by HY (house3d.js). Opened by ?lay=l7 (and &m= a place: fog, camp, foot, bridge, white, climb, lodge, dust, dusk, bench, yard, gate, supper, dawn); not on the note.
const L7 = (() => {
  const L = { n: 7, key: 'l7', name: 'The pass', on: false };
  const START = -5.6, PACE = .93, STRIDE = 1.4, F0 = .544, rest = k => START + F0 + .7 * k;      // metres past the dogs' line; he stops only where his feet pass each other, .7 m apart, so the step ends in his standing picture
  const STOPS = [rest(2), rest(4), rest(6), rest(13)], END = rest(20);
  // at each stop: a place on the clean strip ahead, the two worn ones [across, along], and which dog goes for him on the next stretch, and where (0 the left, 1 the right)
  const PLAN = [{ ok: STOPS[0] + 2, du: 1.9, v: -2.4, go: [[0, -2.6]] }, { ok: STOPS[1] + 2, du: 1.45, v: -1.2, go: [[1, -1.9]] }, { ok: .7, du: 1.25, v: -.35, go: [[0, -.6], [1, -.05]] }];
  const MV = H3.MOVE.n, A0 = 45, A1 = 164, DOWN = 140;      // the attack in the film's frames (24 a second); DOWN: its forefeet are on the ground again
  let st = null;
  const fresh = () => ({ t: 0, ph: 'load', hv: START, to: null, dir: 1, moving: false, n: 0, att: [0, 0], fired: {}, ready: 0, timer: 0, foot: -1, fade: 1, fadeTo: 1, pick: null });
  // ---------- sound: a growl for each dog, one recording locked to each attack's film, a quiet wind; all through one gain, silent while the note is open ----------
  const NAMES = ['growl-a', 'growl-b', 'attack-a', 'attack-b', 'wind']; let snd = null, asked = false;
  STEP_N.snow = 4;
  function fetchSounds() { if (asked || !audio()) return; asked = true; const get = (f, k) => fetch('assets/sfx/' + f + '.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { SFXB[k] = d; }).catch(() => {}); for (const n of NAMES) get('l7-' + n, 'l7-' + n); for (let i = 0; i < 4; i++) get('step-snow-' + i, 'step-snow-' + i); }
  function play(n, g, x, loop, at) { const s = AC.createBufferSource(), k = AC.createGain(); s.buffer = SFXB['l7-' + n]; s.loop = !!loop; k.gain.value = g; s.connect(k); if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = x; k.connect(p); p.connect(snd.m); } else k.connect(snd.m); s.start(0, at || 0); if (loop) snd.all.push(s); return k; }
  function soundTick() {
    fetchSounds(); if (!AC || NAMES.some(n => !SFXB['l7-' + n])) return;
    if (!snd) { snd = { m: AC.createGain(), all: [] }; snd.m.gain.value = 0; snd.m.connect(SFXG); play('wind', .55, -.2, 1); play('wind', .55, .2, 1, SFXB['l7-wind'].duration / 2); snd.g = [play('growl-a', 0, -.45, 1), play('growl-b', 0, .45, 1, 2)]; }
    if (st.t % 4) return; const t = AC.currentTime, near = Math.exp(-Math.pow((st.hv + .2) / (st.hv < 0 ? 2.6 : 3.4), 2)); snd.m.gain.setTargetAtTime(1 - st.fade, t, .15); [0, 1].forEach(k => snd.g[k].gain.setTargetAtTime(busy(k) ? 0 : .16 + .8 * near, t, busy(k) ? .05 : .35));
  }
  setInterval(() => { if (snd && L.on && KS.paused) snd.m.gain.setTargetAtTime(0, AC.currentTime, .08); }, 150);
  function quiet() { if (!snd) return; const s = snd; snd = null; s.m.gain.setTargetAtTime(0, AC.currentTime, .1); setTimeout(() => { for (const a of s.all) try { a.stop(); } catch (e) {} s.m.disconnect(); }, 700); }
  // ---------- the dogs ----------
  const frame = k => A0 + (st.t - st.att[k]) / 60 * 24, busy = k => st.att[k] > 0 && frame(k) < A1, up = k => st.att[k] > 0 && frame(k) < DOWN;
  function lunge(k) { if (busy(k)) return; st.att[k] = st.t; if (snd) play(k ? 'attack-b' : 'attack-a', 1.7, k ? .4 : -.4); }
  function cellOf(k) { if (busy(k)) { const f = frame(k); let i = 8; while (i < 53 && MV[i + 1] <= f) i++; return i; } const p = Math.floor(st.t / 15 + k * 5) % 14; return p < 8 ? p : 14 - p; }      // else growling: the film's first two seconds, forward and back
  // ---------- him ----------
  const phase = () => (st.hv - START) / STRIDE;
  function step(want) {      // on toward st.to (or while held); let go, he finishes the step he is in
    if (want && !st.moving) st.moving = true; if (!st.moving) return;
    const lim = st.to == null ? END : st.to, h0 = st.hv; st.hv += st.dir * PACE / 60;
    const k0 = Math.floor((h0 - START - F0) / .7 + 1e-6), k1 = Math.floor((st.hv - START - F0) / .7 + 1e-6);
    if (st.dir * (st.hv - lim) >= 0) { st.hv = lim; st.moving = false; } else if (!want && k1 !== k0) { st.hv = rest(Math.max(k0, k1)); st.moving = false; }
    const f = Math.floor((st.hv - START) / .7 - .28); if (f !== st.foot) { st.foot = f; stepOn('snow', 3); }      // three times the rule's loudness: near silence, and he is alone in it
  }
  const cell = () => st.moving ? ((Math.floor(phase() * 18) % 18) + 18) % 18 : 18;
  // ---------- start, stop ----------
  function go() { CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start(); }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card'; document.body.classList.add('playing'); document.body.classList.remove('slough'); document.body.classList.add('snow7'); G.opening = null; hush();
    Object.assign(G, { t: 0, state: 'wait', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; const m = new URLSearchParams(location.search).get('m') || '';
    if (m === 'yard' || m === 'gate') { st = fresh(); HY.load(); if (m === 'gate') { st.hv = STOPS[3]; st.n = 3; } } else { st = { ph: 'p7', t: 0, fade: 1 }; P7.begin(P7.SCN[m] ? m : 'fog'); }
  }
  function stop() { document.body.classList.remove('snow7'); L.on = false; st = null; quiet(); P7.end(); HY.free(); }
  // ---------- every tick ----------
  function choose() { st.ph = 'choose'; st.pick = null; G.state = 'play'; hint('l7', st.wrong ? 'Touch the clean snow. The dogs can\'t reach it.' : 'Touch where he should walk.'); }
  function update() {
    if (!L.on || !st) return; st.t++; if (st.ph === 'p7') { fetchSounds(); P7.update(); if (P7.over === 'yard') { P7.end(); st = fresh(); HY.load(); G.state = 'wait'; } else if (P7.over === 'end') { P7.end(); st.ph = 'end'; finish(); } return; } soundTick(); st.fade += clamp(st.fadeTo - st.fade, -.018, .018);
    for (const k of [0, 1]) if (st.att[k] && !busy(k)) st.att[k] = 0;
    st.ready = clamp(st.ready + (st.ph === 'choose' ? .03 : -.05));
    const want = G.state === 'play' && (keys.r || held());
    if (st.ph === 'load') { if (HY.bad) return finish(); if (HY.ready) { st.fadeTo = 0; G.state = 'play'; st.ph = st.n === 3 ? 'up' : 'in'; hint('l7', 'Hold anywhere to walk.'); } }
    else if (st.ph === 'in') { if (want) clearHint('l7'); st.to = STOPS[0]; step(want); if (st.hv >= STOPS[0] && !st.moving) { st.ph = 'settle'; st.timer = 50; G.state = 'wait'; } }
    else if (st.ph === 'settle') { if (!up(0) && !up(1) && --st.timer <= 0) choose(); }
    else if (st.ph === 'go') {      // the stretch he was sent on
      step(true); for (const [k, v] of PLAN[st.n].go) { const id = st.n + ':' + k; if (!st.fired[id] && st.hv >= v && !busy(k)) { st.fired[id] = 1; lunge(k); } }
      if (!st.moving) { st.n++; st.wrong = false; if (st.n < 3) { st.ph = 'settle'; st.timer = 30; } else { st.ph = 'up'; st.to = null; G.state = 'play'; hint('l7', 'Hold anywhere to walk.'); } }
    }
    else if (st.ph === 'back') { if (--st.timer <= 0) { step(true); if (!st.moving) { st.dir = 1; st.ph = 'settle'; st.timer = 30; } } }
    else if (st.ph === 'up') { if (want) clearHint('l7'); step(want); if (st.hv >= END) { st.ph = 'gate'; st.timer = 60; G.state = 'wait'; } }
    else if (st.ph === 'gate') { if (--st.timer <= 0) st.fadeTo = 1; if (st.fade >= 1 && st.timer < 0) { quiet(); HY.free(); st = { ph: 'p7', t: 0, fade: 1 }; P7.begin('supper'); } }
  }
  // no mark is drawn on the snow (owner, Dec 30: "Don't like circles"): the snow itself is touched. The clean strip between the two worn half circles, all the way to the house, is the way; a worn half circle, a dog, or the snow out past them is that dog's side.
  const spots = () => { const p = PLAN[st.n]; return p ? [[-p.du, p.v, 0], [0, p.ok, 'ok'], [p.du, p.v, 1]] : []; };      // one sure place on each, for the tests
  function sideOf(sx, sy) {
    const him = HY.at(0, st.hv); if (Math.abs(sx - him[0]) < 30 && sy < him[1] && sy > him[1] - 160) return null;      // on him: nothing
    for (const k of [0, 1]) { const [x, y] = HY.at(k ? 1.9 : -1.9, 0), w = Math.abs(HY.at(k ? 3.3 : -3.3, 0)[0] - x); if (Math.abs(sx - x) < w && sy < y && sy > y - w * .95) return k; }
    const q = HY.on(sx, sy); if (!q) return null; const [u, v] = q, r = 4.8 * 4.8 - v * v, half = r > 0 ? 5.4 - Math.sqrt(r) : v > 0 ? 7 : 3; return Math.abs(u) < half ? 'ok' : u < 0 ? 0 : 1;
  }
  function touch(sx, sy) {
    if (st && st.ph === 'p7') return P7.touch(sx, sy); if (!st || st.ph !== 'choose') return; const best = sideOf(sx, sy); if (best === null) return;
    clearHint('l7'); st.pick = best; G.state = 'wait';
    if (best === 'ok') { st.dir = 1; st.to = STOPS[st.n + 1]; st.ph = 'go'; }
    else { const s = STOPS[st.n]; st.wrong = true; lunge(best); st.ph = 'back'; st.timer = 34; st.dir = -1; st.to = Math.min(st.hv, s - .7); if (st.hv <= s - .69) { st.dir = 1; st.ph = 'settle'; st.timer = 60; } }      // he steps back once, no farther
  }
  function finish() { G.state = 'end'; G.ended = false; quiet(); const c = document.getElementById('endc'); c.querySelector('h1').textContent = 'The pass'; const ps = c.querySelectorAll('p'); ps[0].textContent = 'He came over the pass.'; ps[1].textContent = ''; document.getElementById('on2').style.display = 'none'; }
  function draw() {
    if (!L.on || !st) return; const c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#04050a'; c.fillRect(0, 0, VW, VH); if (st.ph === 'p7') { P7.draw(c); return; }
    if (st.ph !== 'load' && st.ph !== 'end') HY.draw(c, { hv: st.hv, cell: cell(), dog: [cellOf(0), cellOf(1)], t: st.t / 60 }, VW, VH, DPR);
    if (st.fade > 0) { c.fillStyle = `rgba(4,5,10,${st.fade})`; c.fillRect(0, 0, VW, VH); }
    if (st.fade < 1) drawItems();
  }
  Object.assign(L, { go, start, stop, update, draw, touch, music: () => null, next: null, noLetter: () => P7.letterGone, peek: () => ({ ph: st ? st.ph === 'p7' ? 'p7' + (P7.dbg() || {}).pl : st.ph + st.n : 'off' }), dbg: () => st, spots, sideOf });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
