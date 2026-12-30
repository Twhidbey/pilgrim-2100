// LEVEL 9, "A FRIEND AND THE FAIR" (notes/storyboards/level-9.md; the book's {169} to {218}). PART ONE is in the game: beats 1 to 5, panels 1 to 4: the dawn road and the man who was singing, the wind and the letter,
// the cart in the ditch and the man who talks (FORK 1), "What do you do?", and the rise at dusk where the fair lights up row by row. The turnstile and all after it come next. Opened by ?lay=l9 (and &m=cart, &m=rise); not on the note.
// EVERY LINE IS A DRAFT, unrecorded, so the words are shown whatever the switch says. The friend, the talker and the old woman are STAND-INS from figures we own (sources/level9/make-figures.py); the backs are baked by sources/level9/bake-scenes.js.
// Everything is placed in metres through one camera: P(X right, Y up, Z away), a lens 60 degrees across, the vanishing point at (cx, hy), the eye e metres up (the storyboard's own numbers, sketch.html, halved).
const L9 = (() => {
  const L = { n: 9, key: 'l9', name: 'A friend and the fair', on: false }, FR = 'Bus driver', TK = 'Tall man', OW = 'Old woman';
  const W9 = {
    wait: [[PG, 'Wait!']],
    know: [[FR, 'I know you. You ran past my bus stop.'], [FR, 'I drove the number two.']],
    left: [[PG, 'You left?'], [FR, 'Same week. I parked it and walked.']],
    pack: [[FR, 'You had a great big pack.']],
    cross: [[PG, 'It came off. At the cross.'], [FR, 'Mine too.']],
    smoke: [[FR, 'There was something big in the smoke, back there. Did you meet it?']],
    yes: [[PG, 'Yes.']], tried: [[PG, 'I tried not to.']],
    talker: [[TK, 'Going east? So am I!'], [TK, 'Kindness, now. I could speak on kindness for an hour.']],
    back: [[TK, 'I\'d help, but my back. Now, the wonderful thing about helping...']],
    bless: [[OW, 'Bless you. Here, drink. He\'s been by twice.']],
    lamp: [[TK, 'A kind word is a lamp in a window. I always say so.'], [TK, 'Is that his water? He won\'t mind.'], [TK, 'All gone. Now, sharing. I could speak on sharing.']],
    bent: [[FR, 'She\'s all right. Wheel\'s a bit bent.']],
    what: [[PG, 'What do you do?'], [TK, 'Do? I\'ve just been telling you.', null, null, 40], [PG, 'No. What do you do?', null, null, 190], [TK, 'You\'re a hard sort of man. Good day.']],
    rise: [[FR, 'Road goes straight through it.', null, null, 40], [PG, 'Could we go round?', null, null, 60], [FR, 'I don\'t think there is a round.']],
  };
  const remember = (k, v) => { try { localStorage.setItem('pp-l9-' + k, v); } catch (e) {} };
  // ---------- pictures ----------
  const PIC = { skyA: 'l9-sky-dawn', skyB: 'l9-sky-noon', hillA: 'l9-hills-dawn', hillB: 'l9-hills-noon', rise: 'l9-rise', r1: 'l9-rise-1', r2: 'l9-rise-2', r3: 'l9-rise-3', r4: 'l9-rise-4', r5: 'l9-rise-5', him: 'l5-anorak', fr: 'l9-friend', tk: 'l9-talker', letter: 'l5-letter-up' }, ROAD = ['skyA', 'skyB', 'hillA', 'hillB'], RISE = ['rise', 'r1', 'r2', 'r3', 'r4', 'r5'], IMG = {};
  const want = (...ks) => { for (const k of ks) if (!IMG[k]) { const im = new Image(); im.src = 'assets/' + PIC[k] + '.webp?v=1'; IMG[k] = im; } }, drop = (...ks) => { for (const k of ks) delete IMG[k]; }, ok = k => IMG[k] && IMG[k].complete && IMG[k].naturalWidth > 0;
  // the walkers: the pack, its feet and head lines, its pace (picture dots a frame), the frames where both feet are down, and his standing picture with its own lines
  const FIG = {
    him: { pack: 'l9-him-walk', h: 1.8, ax: 57, top: 4, ground: 282, vpx: 5.1, rest: [20, 43], still: ['him', 122, 80, 358] },
    fr: { pack: 'l9-friend-walk', h: 1.84, ax: 79, top: 8, ground: 295, vpx: 5.4, rest: [6, 22], still: ['fr', 42, 6, 291] },
    tk: { pack: 'l9-talker-walk', h: 1.96, ax: 142, top: 17, ground: 311, vpx: 4.2, rest: [15, 34], still: ['tk', 82, 0, 517] },
    ow: { pack: 'passer-2-c', h: 1.56, ax: 118, top: 32, ground: 297, vpx: 5, rest: [12, 28], hold: 12 },
  }, PK = {};
  function packs() { for (const k in FIG) if (!PK[k]) { PK[k] = []; loadPack(FIG[k].pack, PK[k]).catch(() => { L.bad = true; }); } }
  // ---------- the camera ----------
  const F = 831.5, V = { cx: 620, hy: 295, e: 3, x: 0 };
  const P = (X, Y, Z) => [V.cx + F * (X - V.x) / Z, V.hy + F * (V.e - Y) / Z];
  const mix3 = (a, b, u) => a.map((v, i) => Math.round(v + (b[i] - v) * u)), hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), RGB = (a, al = 1) => `rgba(${a[0]},${a[1]},${a[2]},${al})`, two = (a, b, u) => RGB(mix3(hex(a), hex(b), u));
  const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
  // ---------- the road, in metres ----------
  const NEAR = 5.1, FRX = 7.6, FRSTOP = 10.4, WIND = 27, CART = 66, FORK = CART - 4.6;
  let st = null, wordsOff = false, SPR = null;
  const actor = (k, x, z) => ({ k, x, z, face: 1, anim: FIG[k].rest[0], moving: false, on: true });
  const fresh = () => ({ t: 0, mode: 'road', ph: 'load', fade: 1, fadeTo: 1, then: null, him: actor('him', 0, 14.2), fr: actor('fr', FRX, 15.4), tk: { ...actor('tk', 0, 15.3), on: false }, ow: actor('ow', CART - 2.9, 14.7), wind: 0, windTo: 0, storm: 0, day: 0, cart: { x: CART, z: 13.0, tilt: .13, sink: .17, roll: .4 }, timer: 0, said: {}, letter: 0, lit: 0, step: 0 });
  // one of them walks at v metres a tick (0: he finishes his step, then stands)
  function go1(a, v) {
    const f = FIG[a.k], n = PK[a.k].length || 1, ppm = (f.ground - f.top) / f.h;
    if (v) { if (!a.moving) { a.moving = true; a.anim = f.rest[0]; } a.x += v * a.face; const f0 = Math.floor(a.anim) % n; a.anim += Math.abs(v) * ppm / f.vpx; const f1 = Math.floor(a.anim) % n; if (f1 !== f0 && f.rest.includes(f1)) stepOn('dirt', a.k === 'him' ? L1_STEP : L1_STEP * .5); }
    else if (a.moving) { const i = Math.floor(a.anim) % n; if (f.rest.includes(i)) a.moving = false; else { a.anim += .6; a.x += .6 * f.vpx / ppm * a.face * .6; } }
  }
  function goTo(a, x, v) { const d = x - a.x; if (Math.abs(d) < v * 1.5) { go1(a, 0); return !a.moving; } a.face = Math.sign(d); go1(a, v); return false; }
  const WALK = .0235, HURRY = .042, quietNow = () => !G.capQ.length && G.cap <= 0, tell = s => { if (G.hint !== 'l9' && quietNow()) hint('l9', s); }, once = (k, f) => { if (!st.said[k]) { st.said[k] = 1; f(); } };
  function fadeTo(then) { st.fadeTo = 1; st.then = then; }
  // ---------- the wind's own sound (Level 7's recorded wind, far quieter and only as strong as the dust) ----------
  let snd = null, asked = false;
  function soundTick() {
    if (!asked && audio()) { asked = true; fetch('assets/sfx/l7-wind.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { SFXB['l7-wind'] = d; }).catch(() => {}); }
    if (!AC || !SFXB['l7-wind']) return; if (!snd) { const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = SFXB['l7-wind']; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(SFXG); s.start(); snd = { s, g }; }
    if (st.t % 6 === 0) snd.g.gain.setTargetAtTime(KS.paused ? 0 : (.06 + .5 * st.wind) * (1 - st.fade), AC.currentTime, .3); }
  setInterval(() => { if (snd && L.on && KS.paused) snd.g.gain.setTargetAtTime(0, AC.currentTime, .08); }, 200);
  function quiet() { if (!snd) return; const s = snd; snd = null; s.g.gain.setTargetAtTime(0, AC.currentTime, .1); setTimeout(() => { try { s.s.stop(); } catch (e) {} s.g.disconnect(); }, 700); }
  // ---------- start, stop ----------
  function go() { CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start(); }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true; L.bad = false;
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card'; document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
    if (document.body.classList.contains('nowords')) { wordsOff = true; document.body.classList.remove('nowords'); }      // no voices are recorded yet: every line is shown
    Object.assign(G, { t: 0, state: 'wait', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null, capGo: true });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null; st = fresh(); packs(); sprites(); want(...ROAD, 'him', 'fr', 'tk', 'letter');
    const m = new URLSearchParams(location.search).get('m') || '';
    if (m === 'cart') { st.him.x = CART - 22; st.fr.x = st.him.x + 1.7; st.said = { left: 1, wind: 1, pack: 1, smoke: 1, met: 1 }; st.day = 1; st.wind = st.windTo = 1; }
    if (m === 'rise') toRise();
  }
  function stop() { L.on = false; st = null; G.capGo = false; quiet(); for (const k in IMG) delete IMG[k]; for (const k in PK) { for (const im of PK[k]) if (im && im.close) im.close(); delete PK[k]; } if (wordsOff) { document.body.classList.add('nowords'); wordsOff = false; } }
  function toRise() { drop(...ROAD, 'tk'); want(...RISE); st.mode = 'rise'; st.ph = 'load'; st.out = 0; st.wind = st.windTo = 0; st.storm = 0; st.fr.on = true; st.him.face = st.fr.face = 1; st.him.x = -20.6; st.fr.x = -22.2; st.him.moving = st.fr.moving = false; st.lit = 0; st.timer = 0; }
  // ---------- every tick ----------
  const loaded = () => (st.mode === 'road' ? [...ROAD, 'him', 'fr', 'tk'] : [...RISE, 'him', 'fr']).every(ok) && Object.keys(FIG).every(k => PK[k].ready);
  function update() {
    if (!L.on || !st) return; st.t++; soundTick();
    st.fade += clamp(st.fadeTo - st.fade, -.018, .022); if (st.fade >= 1 && st.then) { const f = st.then; st.then = null; f(); }
    if (st.ph === 'load') { if (loaded() || L.bad) { st.fadeTo = 0; st.ph = st.mode === 'rise' ? 'up' : st.said.met ? 'walk' : 'see'; G.state = 'play'; } return; }
    st.wind += clamp(st.windTo - st.wind, -.004, .004);
    const hold = G.state === 'play' && (keys.r || held());
    if (st.mode === 'rise') return riseTick(hold);
    const { him, fr, tk, ow, cart } = st;
    if (!/^(help|lift|push|bless)$/.test(st.ph)) st.day = Math.max(st.day, ease((him.x - 14) / 34));
    // beat 1: he is ahead, singing; the child touches the road (or holds) and he hurries to catch up
    if (st.ph === 'see') { if (fr.x < FRSTOP) go1(fr, WALK * .55); else go1(fr, 0); tell('Touch the road ahead.'); if (hold && st.t > 60) hurry(); }
    else if (st.ph === 'hurry') { go1(fr, 0); if (st.timer++ > 50) fr.face = -1; if (goTo(him, fr.x - 1.55, HURRY) && quietNow()) { st.ph = 'met'; him.face = 1; talk(W9.know, () => { fr.face = 1; st.ph = 'walk'; st.said.met = 1; G.state = 'play'; }); } }
    // beats 2 and 3: side by side; the friend keeps his pace, half a step ahead
    else if (st.ph === 'walk') {
      if (hold) { clearHint('l9'); go1(him, WALK); } else { go1(him, 0); if (!st.said.left) tell('Hold anywhere to walk.'); }
      const gap = him.x + 1.7 - fr.x; go1(fr, him.moving || gap > .2 ? WALK * clamp(1 + gap * .6, .8, 1.3) : 0);
      if (him.x > 12.5) once('left', () => caption(W9.left));
      if (him.x > WIND) once('wind', () => { st.windTo = 1; });
      if (him.x > WIND + 3) once('pack', () => { caption(W9.pack); st.ask = hasLetter() ? 1 : 0; });
      if (st.ask === 1) { if (him.x < WIND + 14) { if (G.hint !== 'l9l' && quietNow()) hint('l9l', 'Touch the letter, to show him.'); } else { st.ask = 0; clearHint('l9l'); } }
      if (him.x > WIND + 15 && quietNow() && !st.letter) once('smoke', () => { let c = null; try { c = localStorage.getItem('pp-l8-canal'); } catch (e) {} caption([...W9.smoke, ...(c ? W9.tried : W9.yes)]); });
      if (him.x > CART - 16 && st.said.smoke && quietNow()) once('talker', () => { tk.on = true; tk.x = him.x - 7; st.talking = 1; });
      if (tk.on) { const d = him.x + 3.4 - tk.x; if (d > .1 || him.moving) go1(tk, d > .1 ? WALK * clamp(1.05 + d * .16, 1, 1.75) : WALK); else go1(tk, 0); if (tk.x > him.x - 3.6) once('kind', () => caption(W9.talker)); }
      if (him.x >= FORK) { st.ph = 'fork'; G.state = 'wait'; clearHint('l9'); }
    }
    else if (st.ph === 'fork') { go1(him, 0); goTo(fr, CART + 1.5, WALK); if (goTo(tk, CART + 4.2, WALK)) tk.face = -1; if (!him.moving && quietNow() && tk.face < 0 && !st.asked) { st.asked = 1; L.asking = 'cart'; offer('l9', 'Help with the cart.', 'Keep up with the tall man.'); } }
    // FORK 1, A: one touch lifts, one pushes, and the wheel comes up onto the road
    else if (st.ph === 'help') { const a = goTo(him, CART - 1.95, WALK), b = goTo(fr, CART + 1.35, WALK); if (him.z > 13.5) him.z -= .008; if (a && b) { him.face = 1; fr.face = -1; st.ph = 'lift'; st.step = 0; G.state = 'play'; } }
    else if (st.ph === 'lift') {
      if (!st.step) tell('Touch the cart, to lift it.'); else { st.step = Math.min(1, st.step + .012); const e = ease(st.step); cart.tilt = lerp(.13, -.03, e); cart.sink = lerp(.17, .02, e); if (st.step >= 1) { once('back', () => caption(W9.back)); if (quietNow()) { st.ph = 'push'; st.step = 0; G.state = 'play'; } } }
    }
    else if (st.ph === 'push') {
      if (!st.step) tell('Touch it again, to push.'); else { const s0 = st.step; st.step = Math.min(1, st.step + .0062); const e = ease(st.step), d = e - ease(s0); cart.x += 1.5 * d; cart.z = lerp(13.0, 14.3, e); cart.tilt = lerp(-.03, 0, e); cart.sink = lerp(.02, 0, e); cart.roll += 1.5 * d / .42; if (1.5 * d > .001) { go1(him, 1.5 * d); him.z = lerp(13.5, 14.2, e); } else go1(him, 0); if (st.step > .15) goTo(ow, him.x - 1.25, WALK * .8); if (st.step > .2) goTo(fr, CART + 3.6, WALK * .8); tk.x = Math.max(tk.x, fr.x + 1.6);
        if (st.step >= 1) { go1(him, 0); if (goTo(fr, CART + 1.9, WALK) && !him.moving) { fr.face = 1; fr.z = 15.4; st.ph = 'bless'; ow.face = 1; talk(W9.bless, () => { remember('water', '1'); st.ph = 'ask'; G.state = 'play'; }); } } }
    }
    // FORK 1, B: he keeps up with the talk; behind them, small, the friend lifts the cart by himself
    else if (st.ph === 'along') {
      const e0 = ease((st.step = Math.min(1, st.step + .0035)) * 1.0); goTo(fr, CART + 1.35, WALK); fr.face = -1; cart.tilt = lerp(.13, 0, e0); cart.sink = lerp(.17, 0, e0); cart.z = lerp(13.0, 14.0, e0);
      if (hold) { clearHint('l9'); if (him.x < CART + 7.4) { go1(him, WALK); } else go1(him, 0); } else { go1(him, 0); if (him.x < CART + 7.4) tell('Hold anywhere to walk.'); }
      if (tk.x < him.x + 1.9) { tk.face = 1; go1(tk, WALK * 1.05); } else go1(tk, him.moving ? WALK : 0);
      if (him.x > CART - 2) once('lamp', () => caption(W9.lamp));
      if (him.x >= CART + 7.4 && !him.moving && st.said.lamp && quietNow()) { st.ph = 'comes'; G.state = 'wait'; fr.face = 1; }
    }
    else if (st.ph === 'comes') { go1(tk, 0); if (goTo(fr, him.x - 1.5, HURRY * .8)) { fr.face = 1; talk(W9.bent, () => { st.ph = 'ask'; G.state = 'play'; }); st.ph = 'said'; } }
    // beat 4: "What do you do?"
    else if (st.ph === 'ask') { go1(him, 0); go1(fr, 0); if (goTo(tk, him.x + (st.along ? 2.6 : 5.1), WALK)) tk.face = -1; if (!tk.moving) tell('Touch the tall man.'); }
    else if (st.ph === 'asking') { go1(tk, 0); }
    else if (st.ph === 'off') { tk.face = 1; go1(tk, HURRY * 1.05); st.storm = Math.min(1, st.storm + .006); if (tk.x > him.x + 13) { tk.on = false; } if (st.timer++ > 130) { if (hold) { clearHint('l9'); go1(him, WALK); go1(fr, WALK); } else { go1(him, 0); go1(fr, 0); if (!st.out) tell('Hold anywhere to walk.'); } st.gone = st.gone || him.x; if (him.x > st.gone + 5 && !st.out) { st.out = 1; fadeTo(toRise); } } else { go1(him, 0); go1(fr, 0); } }
    if (st.ph !== 'fork' && st.ph !== 'load') { /* the camera: he keeps to the left third; at the cart it comes on a little so the talker stays in the picture */ }
    const at = /^(fork|help|lift|push|bless)$/.test(st.ph) || st.ph === 'ask' && !st.along ? Math.max(him.x + NEAR, CART + 1.2) : him.x + NEAR; st.cam = st.cam === undefined ? him.x + NEAR : st.cam + (at - st.cam) * .06; if (st.letter) { st.letter++; if (st.letter > 170) st.letter = 0; }
  }
  function hurry() { clearHint('l9'); st.ph = 'hurry'; st.timer = 0; caption(W9.wait); }
  // beat 5: up the last of the rise, and the fair lights up row by row
  const ROW = 62;
  function riseTick(hold) {
    const { him, fr } = st, TOP = -10.9;
    if (st.ph === 'up') { if (hold) { clearHint('l9'); go1(him, WALK); go1(fr, WALK); } else { go1(him, 0); go1(fr, 0); tell('Hold anywhere to walk.'); } if (him.x >= TOP) { st.ph = 'look'; st.timer = 0; G.state = 'wait'; clearHint('l9'); } }
    else if (st.ph === 'look') { go1(him, 0); goTo(fr, TOP - 1.35, WALK); if (++st.timer > 90) { const l0 = Math.floor(st.lit); st.lit = Math.min(5, st.lit + 1 / ROW); if (Math.floor(st.lit) !== l0 || st.timer === 91) { hiss(430, 1.4, .05, .16); hiss(1500, .8, .012, .3); } } if (st.lit >= 5 && st.timer > 90 + 5 * ROW + 80) { st.ph = 'said'; talk(W9.rise, () => { st.ph = 'down'; G.state = 'play'; }); } }
    else if (st.ph === 'down') { if (hold) { clearHint('l9'); go1(him, WALK); go1(fr, WALK); } else { go1(him, 0); go1(fr, 0); if (!st.out) tell('Hold anywhere to go down.'); } if (him.x > -5.2 && !st.out) { st.out = 1; fadeTo(finish); } }
  }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking'); if (kind !== 'cart') return;
    remember('cart', home ? 'helped' : 'talked'); st.step = 0; if (home) { st.ph = 'help'; G.state = 'wait'; } else { st.along = 1; st.tk.face = 1; st.ph = 'along'; G.state = 'play'; G.calm = G.t + 20; } }
  const near = (a, sx, sy, r) => { const [x, y] = P(a.x, 0, a.z), h = FIG[a.k].h * F / a.z; return Math.abs(sx - x) < r && sy < y + 16 && sy > y - h - 20; };
  function touch(sx, sy) {
    if (!st) return; if (st.ph === 'see') { if (sy > V.hy - 20 || sx > P(st.him.x, 0, 14)[0]) hurry(); return; }
    if ((st.ph === 'lift' || st.ph === 'push') && !st.step && G.hint === 'l9') { const [x, y] = P(st.cart.x - .2, .6, st.cart.z); if (Math.abs(sx - x) < 100 && Math.abs(sy - y) < 70) { clearHint('l9'); st.step = .001; G.state = 'wait'; if (audio()) { hiss(300, 2, .05, .3); hiss(900, 3, .02, .18); } } return; }
    if (st.ph === 'ask' && G.hint === 'l9' && near(st.tk, sx, sy, 48)) { clearHint('l9'); st.ph = 'asking'; talk(W9.what, () => { st.ph = 'off'; st.timer = 0; G.state = 'play'; }); }
  }
  // his letter, touched in the tray, while the friend wonders where his pack went (beat 2)
  function letter() { if (!st || st.ask !== 1) return false; st.ask = 0; clearHint('l9l'); st.letter = 1; remember('letter', 'shown'); caption(W9.cross); return true; }
  function finish() { G.state = 'end'; G.ended = false; st.ph = 'end'; quiet(); const c = document.getElementById('endc'); c.querySelector('h1').textContent = 'A friend and the fair'; const ps = c.querySelectorAll('p'); ps[0].textContent = 'The road goes straight through it.'; ps[1].textContent = 'More to come.'; document.getElementById('on2').style.display = 'none'; }
  // ---------- drawing ----------
  let sd = 3; const R = (a, b) => { sd = (sd * 16807) % 2147483647; return a + (b - a) * sd / 2147483647; };
  const PALA = ['#8b8566', '#9c9270', '#746d53'], PALB = ['#a39a74', '#b0a47c', '#8d8462'];
  function sprites() {      // eight sage bushes in the dawn's colours and in noon's, one soft round dab, one long streak of dust: drawn once
    if (SPR) return; const bush = (seed, pal) => { sd = seed; const c = mk(150, 120), q = c.getContext('2d'); q.lineCap = 'round'; for (let j = 0; j < 130; j++) { const a = R(-1.25, 1.25), l = R(.5, 1) * (1 - .2 * a * a), x0 = 75 + a * 9, x1 = 75 + Math.sin(a) * l * 68, y1 = 118 - Math.cos(a) * l * 92; q.strokeStyle = pal[Math.floor(R(0, 3))]; q.globalAlpha = j < 40 ? .8 : 1; q.lineWidth = j < 40 ? 2.6 : 1.5; q.beginPath(); q.moveTo(x0, 118); q.quadraticCurveTo(75 + a * 24, 118 - l * 40, x1, y1); q.stroke(); if (j > 40) { q.fillStyle = q.strokeStyle; for (let i = 0; i < 4; i++) { q.beginPath(); q.ellipse(lerp(x0, x1, .55 + .15 * i) + R(-4, 4), lerp(118, y1, .55 + .15 * i) + R(-4, 4), 3.4, 1.7, R(-1.5, 1.5), 0, 7); q.fill(); } } } return c; };
    const soft = (w, h, col) => { const c = mk(w, h), q = c.getContext('2d'); q.scale(w / 2, h / 2); const g = q.createRadialGradient(1, 1, 0, 1, 1, 1); g.addColorStop(0, col + 'ff'); g.addColorStop(.5, col + '80'); g.addColorStop(1, col + '00'); q.fillStyle = g; q.fillRect(0, 0, 2, 2); return c; };
    const seeds = [11, 23, 37, 41, 59, 67, 71, 83], list = []; sd = 3; for (let i = 0; i < 1050; i++) { const f = R(0, 1), Z = 1 / (1 / 9 - f * (1 / 9 - 1 / 85)); if (Z > 11.9 && Z < 18.4) continue; list.push([R(-26, 118) + (Z > 30 ? R(-40, 60) : 0), Z, R(.35, .8), i % 8, i % 2]); } list.sort((a, b) => b[1] - a[1]);
    const edge = []; for (let x = -16; x < 104; x += .42) { edge.push([x + R(-.2, .2), 17.2 + R(-.45, .45), R(.35, .95), 0]); edge.push([x + R(-.2, .2), 12.6 + R(-.22, .22), R(.3, .8), 0]); }
    const grit = []; for (let i = 0; i < 420; i++) grit.push([R(-14, 102), R(12.8, 17), R(.02, .07), i % 3]); const dust = []; for (let i = 0; i < 60; i++) dust.push([R(0, 1), R(0, 1), R(130, 380), R(5, 15), R(.12, .34), R(.8, 1.5)]);
    SPR = { a: seeds.map(s => bush(s, PALA)), b: seeds.map(s => bush(s, PALB)), dk: soft(64, 64, '#5c4a3c'), gA: soft(64, 32, '#c9ab7c'), gB: soft(64, 32, '#d3ba8a'), du: soft(256, 40, '#efdfbb'), lt: soft(64, 64, '#ffbe73'), list, edge, grit, dust }; }
  const dab = (c, im, x, y, rx, ry, a) => { c.globalAlpha = a; c.drawImage(im, x - rx, y - ry, 2 * rx, 2 * ry); c.globalAlpha = 1; };
  const fc = mk(4, 4), fq = fc.getContext('2d');
  // one of them at his true height, his feet sunk a little into the ground: o.mul the light on him, o.rim [colour, side, strength], o.foot the ground's tone at his feet
  function man(c, a, x, y, pm, o) {
    const f = FIG[a.k], pk = PK[a.k]; if (!pk) return; let im, ax = f.ax, top = f.top, gr = f.ground; if (!a.moving && f.still) { if (!ok(f.still[0])) return; im = IMG[f.still[0]]; [, ax, top, gr] = f.still; } else { if (!pk.ready) return; im = pk[a.moving ? Math.floor(a.anim) % pk.length : f.hold]; } if (!im) return;
    const K = f.h * pm / (gr - top), w = im.width * K, h = im.height * K, S = DPR * 1.0, cw = Math.ceil(w * S), ch = Math.ceil(h * S); if (fc.width < cw || fc.height < ch) { fc.width = Math.max(fc.width, cw); fc.height = Math.max(fc.height, ch); } const q = fq; q.setTransform(S, 0, 0, S, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, w + 2, h + 2); q.imageSmoothingQuality = 'high'; q.drawImage(im, 0, 0, w, h);
    if (o.mul) { q.globalCompositeOperation = 'multiply'; q.fillStyle = o.mul; q.fillRect(0, 0, w, h); } q.globalCompositeOperation = 'source-atop'; if (o.tone) { q.fillStyle = o.tone; q.fillRect(0, 0, w, h); }
    if (o.rim) { const [col, side, s] = o.rim, d = side * a.face, xh = ax * K, g = q.createLinearGradient(xh + d * .3 * pm, 0, xh - d * .1 * pm, 0); g.addColorStop(0, RGB(col, s)); g.addColorStop(1, RGB(col, 0)); q.fillStyle = g; q.fillRect(0, 0, w, h); }
    if (o.foot) { const g = q.createLinearGradient(0, gr * K - .3 * pm, 0, gr * K); g.addColorStop(0, RGB(o.foot, 0)); g.addColorStop(1, RGB(o.foot, .75)); q.fillStyle = g; q.fillRect(0, 0, w, h); }
    q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0, w, h); q.globalCompositeOperation = 'source-over'; const sink = f.h * pm * .035;
    c.save(); c.beginPath(); c.rect(x - w - 20, y - h * 1.2, 2 * w + 40, h * 1.2 + sink * .45); c.clip(); c.translate(x, y + sink); c.scale(a.face, 1); c.drawImage(fc, 0, 0, cw, ch, -ax * K, -gr * K, cw / S, ch / S); c.restore(); }
  function poly(c, pts, f) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = f; c.fill(); }
  // the handcart, a small solid in the same metres: a plank box on two wheels, handles behind, sacks under a cloth
  function cart(c, k) {
    const C = Math.cos(k.tilt), S = Math.sin(k.tilt), q = (lx, ly, lz) => { const y = ly - .42; return P(k.x + lx * C + y * S, .42 - k.sink + y * C - lx * S, k.z + lz); }, d = st.day, col = (a, b) => two(a, b, d), line = (a, b, f, w) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.strokeStyle = f; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); }, s = F / k.z;
    { const [x, y] = P(k.x - .3, 0, k.z); dab(c, SPR.dk, x, y, 1.35 * s, .2 * s, .5); }
    const wheel = (lz, f, hub) => { const [x, y] = q(-.05, .42, lz), r = .42 * F / (k.z + lz); c.strokeStyle = f; c.lineWidth = r * .15; c.beginPath(); c.arc(x, y, r * .92, 0, 7); c.stroke(); for (let i = 0; i < 10; i++) { const a = k.roll + i * .6283; line([x, y], [x + Math.cos(a) * r * .88, y + Math.sin(a) * r * .88], f, r * .07); } c.fillStyle = hub; c.beginPath(); c.arc(x, y, r * .17, 0, 7); c.fill(); };
    wheel(.5, '#4a3c30', '#3d3128'); line(q(-.95, .78, .36), q(-1.75, .86, .36), '#5b4733', .05 * s);
    poly(c, [q(-.95, .95, -.42), q(.85, .95, -.42), q(.85, .95, .42), q(-.95, .95, .42)], '#4d3c2c');
    for (const [lx, w, h, a, b] of [[-.5, .4, .34, '#a5967c', '#b9a88a'], [.42, .4, .3, '#ab9c80', '#c2b293'], [-.02, .46, .42, '#8f806c', '#a08f77']]) { const g = q(lx, .9, .05), rx = w * s, ry = h * s; c.fillStyle = col(a, b); c.beginPath(); c.moveTo(g[0] - rx, g[1]); c.bezierCurveTo(g[0] - rx * 1.05, g[1] - ry * .9, g[0] - rx * .5, g[1] - ry * 1.15, g[0], g[1] - ry * 1.05); c.bezierCurveTo(g[0] + rx * .6, g[1] - ry, g[0] + rx * 1.05, g[1] - ry * .7, g[0] + rx, g[1]); c.closePath(); c.fill(); c.strokeStyle = 'rgba(70,56,44,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(g[0] - rx * .2, g[1] - ry * 1.05); c.quadraticCurveTo(g[0] - rx * .1, g[1] - ry * .5, g[0] - rx * .35, g[1] - 2); c.stroke(); }
    for (let i = 0; i < 3; i++) poly(c, [q(-.95, .5 + i * .15, -.42), q(.85, .5 + i * .15, -.42), q(.85, .64 + i * .15, -.42), q(-.95, .64 + i * .15, -.42)], ['#6d563c', '#7d6446', '#8a7050'][i]); poly(c, [q(-.98, .94, -.43), q(.88, .94, -.43), q(.88, .98, -.43), q(-.98, .98, -.43)], '#a58a63');
    line(q(-.95, .78, -.42), q(-1.8, .86, -.42), '#6d563c', .055 * s); wheel(-.5, '#5b4a3a', '#3d3128');
    if (k.sink > .01) { const [x, y] = P(k.x - .05, -.02, k.z - .5); dab(c, d > .5 ? SPR.gB : SPR.gA, x, y + 5, .62 * s, .11 * s, clamp(k.sink * 8)); dab(c, d > .5 ? SPR.gB : SPR.gA, x, y + 7, .5 * s, .08 * s, clamp(k.sink * 8)); }
  }
  function drawRoad(c) {
    V.cx = 620; V.hy = 295; V.e = 3; V.x = st.cam ?? st.him.x + NEAR; const d = st.day, T = (a, b) => two(a, b, d), off = V.x * F / 1100;
    if (ok('skyA')) c.drawImage(IMG.skyA, 0, 0, 960, 300); if (d > 0 && ok('skyB')) { c.globalAlpha = d; c.drawImage(IMG.skyB, 0, 0, 960, 300); } c.globalAlpha = 1;
    if (ok('hillA')) c.drawImage(IMG.hillA, -off - 4, 165, 1120, 155); if (d > 0 && ok('hillB')) { c.globalAlpha = d; c.drawImage(IMG.hillB, -off - 4, 165, 1120, 155); } c.globalAlpha = 1;
    let g = c.createLinearGradient(0, V.hy, 0, VH); g.addColorStop(0, T('#cdb183', '#d9c194')); g.addColorStop(.35, T('#a98a5b', '#bb9c68')); g.addColorStop(1, T('#6f5940', '#85694a')); c.fillStyle = g; c.fillRect(0, V.hy, VW, VH - V.hy);
    const y0 = P(0, 0, 17.2)[1], y1 = P(0, 0, 12.6)[1]; g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, T('#e2cda4', '#ead8b2')); g.addColorStop(1, T('#b99c70', '#c8ad7e')); c.fillStyle = g; c.fillRect(0, y0, VW, y1 - y0);
    const E = d > .5 ? SPR.gB : SPR.gA; for (const [X, Z, r] of SPR.edge) { const [x, y] = P(X, 0, Z); if (x < -60 || x > VW + 60) continue; const s = F / Z; dab(c, E, x, y, r * s, .07 * s + 1.5, Z > 15 ? .55 : .7); }
    for (const z of [13.9, 15.7]) { const ya = P(0, 0, z + .13)[1], yb = P(0, 0, z - .13)[1]; c.fillStyle = 'rgba(120,94,62,.13)'; c.fillRect(0, ya, VW, yb - ya); }      // the wheel ruts, worn and faint
    for (const [X, Z, r, k] of SPR.grit) { const [x, y] = P(X, 0, Z); if (x < -5 || x > VW + 5) continue; const s = F / Z; c.globalAlpha = .4; c.fillStyle = k ? '#94784f' : '#f3e3c0'; c.beginPath(); c.ellipse(x, y, r * s, r * s * .4, 0, 0, 7); c.fill(); } c.globalAlpha = 1;
    const bush = q => { const [X, Z, h, i, m] = q, [x, y] = P(X, 0, Z), s = F / Z, w = h * 1.5 * s; if (x < -w || x > VW + w) return; dab(c, SPR.dk, x - lerp(.35, 0, d) * s, y, (.55 + lerp(.4, .05, d)) * h * 1.3 * s, .09 * s, .32 * Math.min(1, .3 + 14 / Z)); c.globalAlpha = Math.min(1, .42 + 9 / Z); c.save(); c.translate(x, y + 1); if (m) c.scale(-1, 1); if (st.wind > .05 && Z < 40) c.transform(1, 0, (m ? 1 : -1) * st.wind * (.1 + .05 * Math.sin(st.t * .11 + X * 2)), 1, 0, 0); if (d < 1) c.drawImage(SPR.a[i], -w / 2, -w * .8, w, w * .8); if (d > 0) { c.globalAlpha *= d; c.drawImage(SPR.b[i], -w / 2, -w * .8, w, w * .8); } c.restore(); c.globalAlpha = 1; };
    for (const q of SPR.list) if (q[1] > 12) bush(q);
    dust(c, 0);
    const foot = mix3(hex('#b0915f'), hex('#c0a26e'), d), rim = lerp(.42, .12, d), lk = { him: { mul: '#f3e6d4', rim: [[255, 242, 214], 1, rim], foot }, fr: { mul: T('#d9ccc2', '#e6dacb'), rim: [[255, 233, 194], 1, rim], foot }, tk: { mul: '#f2e6d2', rim: [[255, 250, 240], 1, .16], foot }, ow: { mul: '#e6d8c0', foot } };
    const all = [['fr', st.fr], ['tk', st.tk], ['him', st.him], ['ow', st.ow]].filter(a => a[1].on).map(a => [a[1].z, () => { const [x, y] = P(a[1].x, 0, a[1].z), s = F / a[1].z; if (x < -120 || x > VW + 120) return; const l = lerp(1.7, .3, d); dab(c, SPR.dk, x - l * .85 * s, y + 1, (l + .25) * s, .075 * s, lerp(.42, .3, d)); dab(c, SPR.dk, x, y + 1, .4 * s, .06 * s, .55); man(c, a[1], x, y, s, lk[a[0]]); }]);
    all.push([st.cart.z, () => { if (Math.abs(P(st.cart.x, 0, st.cart.z)[0] - VW / 2) < VW) cart(c, st.cart); }]); all.sort((a, b) => b[0] - a[0]).forEach(a => a[1]());
    for (const q of SPR.list) if (q[1] <= 12) bush(q);
    dust(c, 1);
    if (st.storm > 0) { g = c.createLinearGradient(0, 0, 0, VH); const a = .8 * ease(st.storm); g.addColorStop(0, `rgba(226,208,168,${a * .55})`); g.addColorStop(.55, `rgba(232,214,174,${a})`); g.addColorStop(1, `rgba(214,190,144,${a * .45})`); c.fillStyle = g; c.fillRect(0, 0, VW, VH); }
    if (st.letter && ok('letter')) { const u = Math.min(1, st.letter / 24) * (1 - clamp((st.letter - 140) / 30)), im = IMG.letter, w = 210, h = w * im.height / im.width; c.save(); c.globalAlpha = .4 * u; c.fillStyle = '#0a0806'; c.fillRect(0, 0, VW, VH); c.globalAlpha = u; c.translate(VW / 2, VH * .42 + (1 - ease(u)) * 26); c.rotate(-.05); c.drawImage(im, -w / 2, -h / 2, w, h); c.restore(); }
  }
  function dust(c, front) {      // it runs along the ground like water, left to right, low, thicker in gusts
    if (st.wind < .02) return; const n = SPR.dust.length, gust = .7 + .3 * Math.sin(st.t * .013) * Math.sin(st.t * .031 + 1); for (let i = front; i < n; i += 2) { const [u, v, w, h, a, sp] = SPR.dust[i], y = front ? 452 + 78 * v : 306 + 150 * v, k = .35 + (y - 295) / 200, x = ((u * 1500 + st.t * 5.2 * sp * k - V.x * F / (V.e * F / (y - V.hy))) % 1500 + 1500) % 1500 - 270; dab(c, SPR.du, x, y + 2.5 * Math.sin(st.t * .03 + i), w * k * .8, h * k, a * st.wind * gust * (front ? .75 : 1)); } }
  // the rise: his ground line is the hill's own top edge (sketch.html, scene 1a, halved)
  const HILL = [[-10, 353], [90, 361], [200, 371], [280, 378.5], [350, 395], [425, 425], [505, 467.5], [590, 505], [700, 531]];
  const hillY = x => { if (x <= HILL[0][0]) return HILL[0][1]; let i = 0; while (i < HILL.length - 2 && x > HILL[i + 1][0]) i++; const a = HILL[Math.max(0, i - 1)], b = HILL[i], e = HILL[i + 1], g = HILL[Math.min(HILL.length - 1, i + 2)], t = clamp((x - b[0]) / (e[0] - b[0])); return .5 * (2 * b[1] + (e[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * e[1] - g[1]) * t * t + (3 * b[1] - a[1] - 3 * e[1] + g[1]) * t * t * t); };
  const CROWD = []; { sd = 303; for (let i = 0; i < 520; i++) CROWD.push([Math.pow(R(0, 1), .55), R(-1, 1), R(.6, 1.3), i % 4]); }
  function drawRise(c) {
    V.cx = 650; V.hy = 325; V.e = 30; V.x = 0; if (ok('rise')) c.drawImage(IMG.rise, 0, 0, 960, 540); const k = Math.min(4, Math.floor(st.lit)), u = ease((st.lit - k) * 1.5), at = n => ok('r' + n) && c.drawImage(IMG['r' + n], 260, 30, 700, 365);
    if (k > 0) at(k); if (u > 0) { c.globalAlpha = u; at(k + 1); c.globalAlpha = 1; }
    const COL = ['#3d3040', '#54414c', '#2f2636', '#6b5358']; for (const [a, b, sp, i] of CROWD) { const w = (a + st.t * sp * .0000385 * 1.2) % 1, Z = 150 + 432 * w, [x, y] = P(-22 + 39 * (Z - 120) / 465 + b * (3.5 + 5 * w), 0, Z), s = F / Z; if (y > hillY(x) - 2) continue; c.fillStyle = COL[i]; c.fillRect(x, y - 1.7 * s, Math.max(.6, .5 * s), 1.7 * s); }      // people going in by the hundred, each walking
    const s = F / 25, glow = .15 + .3 * st.lit / 5; for (const a of [st.fr, st.him]) { const x = V.cx + F * a.x / 25, y = hillY(x) + 1; if (x < -40) continue; dab(c, SPR.dk, x - 5, y + 1, 15, 2.6, .8); man(c, a, x, y, s, a === st.him ? { mul: '#cdbdb4', rim: [[255, 227, 189], 1, glow], foot: hex('#4a3834') } : { mul: '#7d7084', rim: [[240, 201, 160], 1, glow], foot: hex('#3a2c30') }); }
  }
  function draw() {
    if (!L.on || !st) return; const c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#05050a'; c.fillRect(0, 0, VW, VH);
    if (st.ph !== 'load' && st.ph !== 'end') { if (st.mode === 'rise') drawRise(c); else drawRoad(c); }
    if (st.fade > 0) { c.fillStyle = `rgba(5,5,10,${st.fade})`; c.fillRect(0, 0, VW, VH); } if (st.fade < 1) drawItems(); }
  Object.assign(L, { go, start, stop, update, draw, touch, pick, letter, words: W9, music: () => null, next: null, peek: () => ({ ph: st ? st.mode + ':' + st.ph : 'off' }), dbg: () => st });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
