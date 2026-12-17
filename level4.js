// LEVEL 4, THE 2100 TELLING: "The gate" (the script app's Level 4 tab, scenes s20 to s25: DRAFTED, not yet approved).
// The book's idea ({60} to {67}): the wicket-gate, "Knock, and it shall be opened"; Good-will gives him a pull, because from a
// castle near by Beelzebub's archers shoot at those who come up to the gate; the shining light leads only to the gate.
// In 2100 (owner, Dec 11 2026: "Tiger mt sounds good, light can go away after that"): West Tiger Mountain, the far light a
// great beacon among its masts; a ring wall round Tiger a quarter of the way up (owner's idea), forest down its flanks and a
// narrow straight path cut through the wood up to one small steel door with a hatch and one warm lamp; the fortress far off
// on Squak, outside the wall. A gale at night (the episode's force of nature).
// THE CROSSING (owner, Dec 17: "We did drones in level 2 so I'm not sure we go back to drones again", then "Yeah let's do it"):
// no drone game. The fortress's SEARCHLIGHT sweeps the open cut: caught in it he is seen and runs back to the trees ("Not
// yet."), never a restart. The GALE helps: a gust is heard coming, then a squall of sideways rain hides the beam for a few
// seconds, and he runs up the cut. One drone only, sweeping the doorstep a moment after the keeper has pulled him in.
// BUILD (owner, Dec 17: "think we just need to build it, and then we can come in and do changes ... make sure it's not using a
// lot of memory"): everything is code and the pictures we own (his walk, run and crouch). The keeper is not drawn yet (his
// still waits on the owner's yes to the cost): only his lantern's warm light. No line is recorded yet, so while Level 4 is on
// its words show on screen (the note's words switch is put back as it was when the level ends). Memory: the scenery is three
// small canvases baked once at one pixel per unit (the far mountains, two bands of forest), about 15 MB in all, freed when
// the level stops; everything else is drawn live and cheaply. Opened by ?lay=l4; not offered on the note yet.
const L4 = (() => {
  const K = 'Keeper';      // the book's Good-will, never named
  const L4_WORDS = {
    there: [[PG, 'There it is.']],
    wind: [[PG, 'They can\'t see in this.']],
    notyet: [[PG, 'Not yet.']],
    please: [[PG, 'Please.']],
    hatch: [[K, 'Who\'s there?'], [PG, 'Just me. From the city.'], [K, 'Then come in. Quick.']],
    inside: [[PG, 'What was that?'], [K, 'They watch this door. They\'d rather you never got through it.']],
    sent: [[K, 'Who sent you?']],
    sentAns: [[[PG, 'A man named Phillip.'], [K, 'Phillip. He\'s sent me a few.']], [[PG, 'The light.'], [K, 'Then you kept your eyes on it.']], [[K, 'Flee from the wrath to come. That\'s his hand.']]],
    alone: [[K, 'You came alone?'], [PG, 'My friends turned back.'], [K, 'Somebody always does.']],
    ash: [[K, 'Ash. You\'ve been to the mountain.']],
    ashAns: [[[PG, 'I went to the mountain.'], [K, 'Most who go there don\'t come back. You did.']], [[K, 'You don\'t have to tell me.']]],
    noash: [[K, 'No ash on you. You kept to the road.']],
    welcome: [[K, 'We don\'t turn anyone away. Not for where they\'ve been.']],
    light: [[PG, 'Is that the light?'], [K, 'It is. It brought you here.'], [K, 'From here, the road does.']],
    pack: [[PG, 'Can you take this off me?'], [K, 'No. Carry it a while longer.'], [K, 'There\'s a place where it comes off by itself.'], [PG, 'Where?'], [K, 'Straight on. You\'ll know it.']],
    road: [[K, 'Go straight on. Every turning that looks easier is wrong.'], [K, 'There\'s a house further on. Knock there too.'], [K, 'Go well.']],
  };
  const L = { n: 4, key: 'l4', name: 'The gate', on: false };
  const remember = (k, v) => { try { localStorage.setItem('pp-l4-' + k, v); } catch (e) {} };
  const l3Way = () => { try { return localStorage.getItem('pp-l3-way'); } catch (e) { return null; } };
  // ---------- the road outside: the valley floor, the wood at Tiger's foot, the cut up to the door ----------
  const START = 150, WOOD = 2300, THERE = 3040, TREE = 3200, CUT0 = 3240, CUT1 = 3920, WALLX = 3950, DOOR = 4007, STAND = 3990, LEN = 4300;
  const RISE = 180, CUTCAM = 3150, CAMY_CUT = 10;
  const hAt = x => { if (x <= CUT0) return 0; if (x >= CUT1) return RISE; const u = (x - CUT0) / (CUT1 - CUT0); return RISE * (u * .85 + .15 * u * u * (3 - 2 * u)); };      // how high the ground stands above the valley floor
  // ---------- the inside: under the beacon tower ----------
  const IN_START = 140, IN_TOWER = 640, IN_LEN = 1500, IN_END = 1380;
  // ---------- colours: the approved look (sources/level4/look/look.html) ----------
  const C = { sky0: [18, 21, 38], sky1: [38, 42, 64], sky2: [53, 57, 84], far: [60, 64, 90], squak: [36, 38, 58], tiger: [27, 29, 43], woodA: [30, 33, 52], woodB: [24, 26, 42], ground: [22, 24, 38], cut: [44, 47, 69], dark: [10, 11, 17], fig: [58, 62, 82] };
  let mode = 'out', cam = 0, camY = 0, bakes = null, st = null, prevNoWords = null, wind = null;
  // a seeded smooth noise along a line (sampled at fixed places on the land, never from the screen)
  function noise(seed) { const r = rng(seed), v = []; for (let i = 0; i < 256; i++) v.push(r()); return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[i & 255] * (1 - u) + v[(i + 1) & 255] * u; }; }
  function fbm(n) { return x => { let s = 0, a = 1, t = 0; for (let k = 0; k < 4; k++) { s += a * n(x * Math.pow(2, k) + k * 13); t += a; a *= .5; } return s / t; }; }
  // one fir: a narrow spire with soft uneven sides, leaning a little with the wind
  function fir(q, x, b, h, lean) { const w = h * .34, N = 12; q.beginPath(); q.moveTo(x - w * .5, b + 4);
    for (let i = 0; i <= N; i++) { const t = i / N, y = b - h * t, ww = w * (1 - t) * .5 * (1 + .22 * Math.sin(i * 2.3 + x)), lx = x + lean * t * t * h * .12; q.lineTo(lx - ww - (i % 2 ? w * .06 : 0), y); }
    const tx = x + lean * h * .12; q.quadraticCurveTo(tx, b - h - w * .18, tx + w * .03, b - h);
    for (let i = N; i >= 0; i--) { const t = i / N, y = b - h * t, ww = w * (1 - t) * .5 * (1 + .22 * Math.cos(i * 1.9 + x)), lx = x + lean * t * t * h * .12; q.lineTo(lx + ww + (i % 2 ? w * .08 : 0), y + (i % 2 ? w * .05 : 0)); }
    q.lineTo(x + w * .5, b + 4); q.fill(); }
  // a band of forest: a filled mass to the bottom, its top a ragged line of fir crowns
  function forest(q, W, foot, hmin, hmax, col, seed) { const r = rng(seed), n = fbm(noise(seed)); q.fillStyle = css(col);
    q.beginPath(); q.moveTo(0, VH); for (let x = 0; x <= W; x += 6) q.lineTo(x, foot(x) - hmin * .3); q.lineTo(W, VH); q.fill();
    let x = -20; while (x < W + 20) { const h = (hmin + (hmax - hmin) * n(x / 90)) * (.75 + r() * .5); fir(q, x, foot(x), h, .1); x += h * .07 + r() * h * .07; } }
  // ---------- the bakes: made once when the level starts, freed when it stops ----------
  const FAR_D = .08, WA_D = .3, WB_D = .6;
  function bake() {
    const fw = Math.ceil(VW0 + LEN * FAR_D + 40), f = mk(fw, VH), q = f.getContext('2d');
    const n1 = fbm(noise(9)), n2 = fbm(noise(5));
    // the far hills, pale
    q.fillStyle = css(C.far); q.beginPath(); q.moveTo(0, VH); for (let x = 0; x <= fw; x += 4) q.lineTo(x, 335 + n1(x / 140) * 24 - Math.max(0, 1 - Math.abs(x - 560) / 420) * 18); q.lineTo(fw, VH); q.fill();
    // Squak, far off at the left, the fortress small on its summit (owner: it must be outside the wall)
    const sq = x => 212 + Math.pow(Math.abs(x - 200) / 300, 1.45) * 110 + (n2(x / 60) - .5) * 10;
    q.fillStyle = css(C.squak); q.beginPath(); q.moveTo(0, VH); for (let x = 0; x <= 660; x += 3) q.lineTo(x, Math.min(sq(x), GY)); q.lineTo(660, VH); q.fill();
    q.beginPath(); q.moveTo(165, sq(165)); q.quadraticCurveTo(205, sq(205) - 13, 245, sq(245)); q.fill();
    q.fillStyle = 'rgba(28,30,48,1)'; [[182, -8, 18, 10], [196, -14, 13, 15], [207, -6, 21, 8], [226, -10, 8, 11]].forEach(([bx, dy, w, h]) => q.fillRect(bx, sq(bx + w / 2) + dy, w, h + 8));
    // Tiger, the broad dark massif at the right; its ring wall and the beacon are drawn live (they light and fade)
    const tg = TIGER = x => { const d = x - (fw - 280); let y = d < 0 ? 170 + Math.pow(-d / 440, 1.55) * 260 + Math.sin(-d * .012) * 10 : 170 + Math.pow(d / 400, 1.3) * 20; y += (n1(x / 50) - .5) * 9; return Math.min(y, GY); };
    q.fillStyle = css(C.tiger); q.beginPath(); q.moveTo(fw - 900, VH); for (let x = fw - 900; x <= fw; x += 3) q.lineTo(x, tg(x)); q.lineTo(fw, VH); q.fill();
    const r = rng(41); for (let i = 0; i < 1600; i++) { const x = fw - 860 + r() * 860, top = tg(x); if (top >= GY - 4) continue; const y = top + 3 + r() * (GY - top), rr = 1.3 + r() * 2;
      q.fillStyle = r() < .55 ? `rgba(12,13,21,${(.3 + r() * .2).toFixed(2)})` : `rgba(44,47,66,${(.18 + r() * .12).toFixed(2)})`; q.beginPath(); q.ellipse(x, y, rr * .7, rr * 1.5, .35, 0, 7); q.fill(); }
    // masts on the summit: thin tapered shapes, no crossarms
    BEACON = fw - 280; for (const [dx, h] of [[-50, 40], [-26, 26], [34, 32], [58, 20]]) { const mx = BEACON + dx, b = tg(mx); q.fillStyle = '#16182a'; q.beginPath(); q.moveTo(mx - 2, b); q.lineTo(mx + 2, b); q.lineTo(mx + .4, b - h); q.lineTo(mx - .4, b - h); q.fill(); }
    { const b = tg(BEACON); q.fillStyle = '#181a2a'; q.beginPath(); q.moveTo(BEACON - 5, b); q.lineTo(BEACON + 5, b); q.lineTo(BEACON + 2.6, b - 46); q.lineTo(BEACON - 2.6, b - 46); q.fill(); BEACON_Y = b - 48; }
    // the first band of forest: along the foot of both mountains, rising toward Tiger
    const aw = Math.ceil(VW0 + LEN * WA_D + 40), a = mk(aw, VH), qa = a.getContext('2d');
    forest(qa, aw, x => GY - 34 - Math.max(0, (x - aw * .55) / aw) * 120, 16, 44, C.woodA, 3);
    // the second band: the wood on Tiger's flank behind the cut, its foot laid so it meets the cut's ground when the camera stands at the cut
    const bw = Math.ceil(VW0 + LEN * WB_D + 40), b = mk(bw, VH), qb = b.getContext('2d'), off = CUTCAM - CUTCAM * WB_D;
    forest(qb, bw, u => GY + CAMY_CUT - hAt(u + off) - 30 - (u + off > CUT0 ? 12 : 0), 70, 170, C.woodB, 7);
    bakes = { far: f, fw, wa: a, wb: b };
  }
  let TIGER = null, BEACON = 0, BEACON_Y = 0;
  // the clouds: one soft strip baked once, drawn twice as it streams right with the wind
  function cloudStrip() { const w = 1024, c = mk(w, 260), q = c.getContext('2d'), r = rng(77);
    for (let i = 0; i < 150; i++) { const y = r() * 240, x = r() * w, len = 70 + r() * 220, th = 6 + r() * 16, l = 30 + r() * 40; q.fillStyle = `rgba(${l * .82 | 0},${l * .86 | 0},${l | 0},${(.1 + r() * .12).toFixed(2)})`;
      for (const dx of [0, -w, w]) { q.beginPath(); q.ellipse(x + dx, y, len, th, -.06, 0, 7); q.fill(); } }
    return c; }
  // ---------- the wind: heard before it is felt (owner: sounds must carry on a phone, so its body sits above 400 Hz) ----------
  function windBed() {
    if (wind || !audio()) return wind; try {
      const g = AC.createGain(); g.gain.value = 0; g.connect(OUT);
      const s = AC.createBufferSource(); s.buffer = NOISE; s.loop = true;
      const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = .8;
      const lo = AC.createBiquadFilter(); lo.type = 'lowpass'; lo.frequency.value = 2400;
      s.connect(bp); bp.connect(lo); lo.connect(g); s.start();
      wind = { g, bp }; } catch (e) { wind = null; }
    return wind; }
  function windSet(k, gust) { const w = windBed(); if (!w) return; const t = AC.currentTime;
    w.g.gain.setTargetAtTime(.05 + .2 * k, t, .25); w.bp.frequency.setTargetAtTime(520 + 900 * k, t, .3);
    if (rainG) rainG.gain.setTargetAtTime(.05 + .12 * k + (gust ? .1 : 0), t, .4); }
  function windOff() { if (wind) { wind.g.gain.setTargetAtTime(0, AC.currentTime, .3); } if (rainG && AC) rainG.gain.setTargetAtTime(0, AC.currentTime, .5); }
  function alarm() { if (!audio()) return; sweep(880, 1320, .35, .05, true); sweep(880, 1320, .35, .05, true, .45); }      // seen: a far whoop from the fortress, high enough for a phone
  // ---------- state ----------
  function fresh() {
    return { t: 0, gust: { ph: 'calm', t: 0, next: 420 }, sq: 0, beam: { x: CUT0 + 300, dir: 1, a: 1, lock: null }, caught: null, tries: 0, sawThere: false, atTree: false, crouch: 0,
      windSaid: false, door: { ph: 'none', t: 0, knocks: 0, hatch: 0, open: 0, fade: 0 }, drone: null, inside: null, endT: 0 };
  }
  // ---------- the traveler walks, runs and crouches by the engine's own pictures ----------
  function walk(dir, limit, run) {
    if (P.blend && ++P.blend.t >= P.blend.n) P.blend = null;
    if (run !== !!P.run) { poseChange(6, true); P.run = !!run; if (run) { P.stand = null; P.sp = null; } }
    if (P.run) {
      if (!dir) { P.run = false; poseChange(8, true); P.vx = 0; P.stand = { t: 0, st: 0 }; return; }
      P.face = dir; const m = runNow()[1], v = dir * m.vpx * CHR_K * .4, nx = clamp(P.x + v, 30, limit), moved = Math.abs(nx - P.x);
      const r0 = Math.floor(P.ranim || 0) % m.frames; P.ranim = (P.ranim || 0) + moved / (m.vpx * CHR_K); const r1 = Math.floor(P.ranim) % m.frames;
      if (r1 !== r0 && (m.steps || []).includes(r1)) stepOn(P.x > CUT0 ? 'grass' : 'dirt', L1_STEP * 1.3);
      P.x = nx; if (moved < .01) { P.run = false; P.stand = { t: 0, st: 0 }; } return;
    }
    if (dir) {
      if (P.stand) { if (pstOn() && P.stand.pf == null) P.sp = P.stand.st || 0; else P.anim = 1; P.stand = null; }
      P.face = dir; P.vx = dir * MAXV;
    } else if (!P.stand) {
      const f = pwFrame();
      if (P.sp != null || f === PST_JOIN) { P.stand = { t: 0, st: P.sp != null ? P.sp : PST_END }; P.sp = null; P.vx = 0; }
      else P.vx = P.face * MAXV;
    } else { P.vx = 0; if (P.stand.st > 0) P.stand.st = Math.max(0, P.stand.st - .4); P.stand.t += .4; }
    if (!P.vx) return;
    const nx = clamp(P.x + P.vx, 30, limit), moved = Math.abs(nx - P.x), f0 = pwFrame(); P.x = nx;
    if (P.sp != null) { P.sp += Math.max(moved, .25) / PW_STEP; if (P.sp >= PST_END) { P.anim = PST_JOIN + (P.sp - PST_END); P.sp = null; } }
    else { P.anim += Math.max(moved, .25) / PW_STEP; const f1 = pwFrame(); if (f1 !== f0 && PW_META.rest.includes(f1)) stepOn(P.x > WOOD ? 'leaves' : 'grass', L1_STEP); }
    if (moved < .01 && nx >= limit) P.vx = 0;
  }
  // he crouches by the crouch pack's first frames (0 down to 30) and stands by playing them back
  function crouchTo(on) { if (!CRH.ready) return; if (on && !P.crouch) { P.crouch = { i: 0 }; P.stand = { t: 0, st: 0 }; } st.crouch = on ? 1 : -1; }
  function crouchTick() { if (!P.crouch) return; if (st.crouch > 0) P.crouch.i = Math.min(30, P.crouch.i + .5); else { P.crouch.i -= 1.8; if (P.crouch.i <= 0) { P.crouch = null; st.crouch = 0; } } }
  // ---------- the gale: calm, a gust heard coming, the squall, and calm again ----------
  function gustTick() {
    const g = st.gust; g.t++;
    if (g.ph === 'calm' && g.t >= g.next) { g.ph = 'warn'; g.t = 0; }
    else if (g.ph === 'warn' && g.t >= 110) { g.ph = 'squall'; g.t = 0; }
    else if (g.ph === 'squall' && g.t >= 460) { g.ph = 'calm'; g.t = 0; g.next = 480 + Math.floor(Math.random() * 300); }
    const target = g.ph === 'squall' ? 1 : g.ph === 'warn' ? clamp(g.t / 110) * .5 : 0;
    st.sq += (target - st.sq) * (g.ph === 'squall' ? .08 : .03);
    windSet(.25 + .75 * Math.max(st.sq, g.ph === 'warn' ? clamp(g.t / 110) : 0), g.ph === 'squall');
  }
  // ---------- the searchlight: a beam from the fortress, off the top left, sweeping the cut ----------
  function beamTick() {
    const B = st.beam, lo = CUT0 + 30, hi = CUT1 - 60;
    if (st.caught) { B.x += (P.x - B.x) * .2; B.a = 1; return; }
    B.x += B.dir * 3.2; if (B.x > hi) { B.x = hi; B.dir = -1; } if (B.x < lo) { B.x = lo; B.dir = 1; }
    B.a = 1 - .78 * st.sq;      // the squall's rain hides the beam
  }
  const onCut = () => P.x > CUT0 + 10 && P.x < CUT1 + 10;
  function seen() {
    st.caught = { t: 0 }; st.tries++; if (st.tries === 1) remember('wait', 'now');
    G.state = 'wait'; P.vx = 0; if (P.run) { P.run = false; } P.stand = { t: 0, st: 0 }; alarm(); clearHint('l4');
  }
  function caughtTick() {
    const c = st.caught; c.t++;
    if (c.t === 50) caption(L4_WORDS.notyet);
    if (c.t > 70) {      // he runs back down to the trees (a story move: the child does not have to hold)
      if (P.x > TREE) walk(-1, LEN, true); else { P.run = false; P.face = 1; P.stand = { t: 0, st: 0 }; st.caught = null; G.state = 'play'; downs.clear(); keys.r = false; G.calm = G.t + 20; crouchTo(true); hint('l4', 'Wait for the wind to roar. Then run.'); }
    }
  }
  // ---------- the door ----------
  function doorTouch(sx, sy) {
    const d = st.door, x = DOOR - cam, y = GY + camY - RISE; if (Math.abs(sx - x) > 70 || sy < y - 200 || sy > y + 30) return false;
    if (d.ph === 'knock' && d.t > 20) {
      d.knocks++; knockDoor(d.knocks > 1 ? 1.4 : 1); d.t = 0; clearHint('l4');
      if (d.knocks === 1) d.ph = 'wait1'; else { d.ph = 'please'; }
      return true;
    }
    return false;
  }
  function doorTick() {
    const d = st.door; d.t++;
    if (d.ph === 'wait1' && d.t > 130) { d.ph = 'knock'; d.t = 0; G.state = 'play'; hint('l4', 'Knock again.'); }
    if (d.ph === 'please' && d.t === 40) caption(L4_WORDS.please);
    if (d.ph === 'please' && d.t > 120) { d.ph = 'hatch'; d.t = 0; }
    if (d.ph === 'hatch') { d.hatch = Math.min(1, d.hatch + .05); if (d.t === 30) talk(L4_WORDS.hatch, () => { d.ph = 'open'; d.t = 0; G.state = 'wait'; }); }
    if (d.ph === 'open') { d.open = Math.min(1, d.open + .04); if (d.t > 25) d.fade = Math.min(1, d.fade + .06); if (d.t === 70) { d.ph = 'shut'; d.t = 0; } }
    if (d.ph === 'shut') { d.open = Math.max(0, d.open - .08); d.hatch = Math.max(0, d.hatch - .08); if (d.t === 20) droneIn(); }
    if (d.ph === 'shut' && st.drone && st.drone.done && d.t > 30) { d.ph = 'inside'; veil(goInside); }
  }
  // the one drone: in from the left over the trees, it hangs a moment over the empty doorstep, then turns away
  function droneIn() { const gy = x => -hAt(x); st.drone = { x: CUT0 - 300, y: -RISE - 260, vx: 0, vy: 0, rot: 0, t: 0, done: false }; st.drone.trail = trailNew(st.drone.x, st.drone.y, gy, -1, 3); }
  function droneTick() { const D = st.drone; if (!D) return; D.t++;
    const hang = D.t > 150 && D.t < 230, tx = D.t < 230 ? DOOR - 30 : CUT0 - 600, ty = D.t < 230 ? -RISE - 150 : -RISE - 420;
    quadFly(D, tx, ty, { vmax: 4.2, lean: .6 }); trailTick(D.trail, hang ? null : D.x, hang ? null : D.y);
    if (D.t > 300) D.done = true; }
  // ---------- inside the gate ----------
  function goInside() {
    mode = 'in'; cam = 0; camY = 0; st.inside = { ph: 'talk', t: 0 }; P.x = IN_START; P.face = 1; P.run = false; P.crouch = null; P.stand = { t: 0, st: 0 }; P.vx = 0; st.door.fade = 0;
    G.state = 'wait'; windSet(.35, false);
    setTimeout(() => talk(L4_WORDS.inside, () => talk(L4_WORDS.sent, () => { L.asking = 'sent'; G.state = 'wait'; offer('l4', 'A man named Phillip.', 'The light.', '(show the slip)'); })), 500);
  }
  function afterSent() {
    talk(L4_WORDS.alone, () => {
      if (l3Way() === 'car') talk(L4_WORDS.ash, () => { L.asking = 'ash'; G.state = 'wait'; offer('l4', 'I went to the mountain.', '(say nothing)'); });
      else talk(L4_WORDS.noash.concat(L4_WORDS.welcome), toTower);
    });
  }
  function toTower() { st.inside.ph = 'walk'; G.state = 'play'; G.calm = 0; hint('l4', 'Hold anywhere to walk.'); }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    const i = home === true ? 0 : home === false ? 1 : 2;
    if (kind === 'sent') { remember('sent', ['phillip', 'light', 'slip'][i]); talk(L4_WORDS.sentAns[i], afterSent); }
    else if (kind === 'ash') { remember('told', i === 0 ? 'yes' : 'no'); talk(L4_WORDS.ashAns[i].concat(L4_WORDS.welcome), toTower); }
  }
  function insideTick(want) {
    const I = st.inside; I.t++;
    if (I.ph === 'walk') { walk(want ? 1 : 0, IN_TOWER, false); if (want) clearHint('l4'); if (P.x >= IN_TOWER - 1) { I.ph = 'light'; G.state = 'wait'; P.stand = { t: 0, st: 0 }; P.vx = 0;
      talk(L4_WORDS.light, () => talk(L4_WORDS.pack, () => talk(L4_WORDS.road, () => { I.ph = 'go'; G.state = 'play'; G.calm = 0; }))); } }
    else if (I.ph === 'go') { walk(want ? 1 : 0, IN_LEN - 40, false); if (P.x >= IN_END) finish(); }
    else if (I.ph !== 'end') { walk(0, IN_LEN, false); }
  }
  function finish() {
    st.inside.ph = 'end'; G.state = 'end'; G.ended = false;
    const c = document.getElementById('endc'); c.querySelector('h1').textContent = 'The gate';
    const ps = c.querySelectorAll('p'); ps[0].textContent = 'He came through the gate.'; ps[1].textContent = '';
    document.getElementById('on2').style.display = 'none';
  }
  // ---------- start, tick ----------
  function go() {
    CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true);
    const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start();
  }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    if (!bakes) bake(); if (!CLOUD) CLOUD = cloudStrip();
    if (!CRH.asked) { CRH.asked = true; loadPack('pilgrim-crouch', CRH).catch(() => {}); }
    if (prevNoWords == null) { prevNoWords = document.body.classList.contains('nowords'); document.body.classList.remove('nowords'); }      // no line is recorded yet: the words show
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card';
    document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
    Object.assign(G, { t: 0, state: 'play', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null; mode = 'out'; st = fresh();
    Object.assign(P, { x: START, face: 1, vx: 0, anim: 1, sp: null, stand: { t: QUIET[0], st: 0 }, blend: null, run: false, climb: null, crouch: null, turnV: null, weep: null });
    FIG_TINT = C.fig; cam = camFor(P.x); camY = 0;
    hint('l4', 'Hold anywhere to walk.');
  }
  function stop() {      // leaving the level: give back what it took
    L.on = false; windOff(); bakes = null; CLOUD = null; FIG_TINT = null;
    if (prevNoWords) document.body.classList.add('nowords'); prevNoWords = null;
  }
  let CLOUD = null;
  const camFor = x => x > THERE - 340 ? lerp(clamp(x - VW * .36, 0, LEN - VW), CUTCAM, clamp((x - (THERE - 340)) / 300)) : clamp(x - VW * .36, 0, LEN - VW);
  function update() {
    if (!L.on) return;
    st.t++; gustTick();
    const want = G.state === 'play' && (keys.r || held());
    if (mode === 'in') { insideTick(want); return; }
    beamTick(); droneTick(); crouchTick();
    if (st.caught) { caughtTick(); } else if (st.door.ph !== 'none') { doorTick(); walk(0, STAND, false); }
    else {
      if (want) { clearHint('l4'); if (P.crouch && st.crouch > 0) crouchTo(false); }
      const limit = !st.atTree ? TREE : STAND, crouched = P.crouch && P.crouch.i > 2;
      walk(want && !crouched ? 1 : 0, limit, want && !crouched && P.x > TREE - 20);
      if (!st.sawThere && P.x > THERE) { st.sawThere = true; caption(L4_WORDS.there); }
      if (!st.atTree && P.x >= TREE - .5) { st.atTree = true; P.vx = 0; P.run = false; P.stand = { t: 0, st: 0 }; downs.clear(); keys.r = false; G.calm = G.t + 20; crouchTo(true); hint('l4', 'Wait in the trees.'); }
      if (st.atTree && !st.windSaid && st.gust.ph === 'squall' && st.gust.t > 20 && P.x < CUT0) { st.windSaid = true; caption(L4_WORDS.wind); }
      if (onCut() && Math.abs(st.beam.x - P.x) < 68 && st.beam.a > .6) seen();
      if (onCut() && st.tries === 0 && st.sq > .6) { remember('wait', 'wind'); st.tries = -1; }
      if (P.x >= STAND - .5) { P.run = false; P.stand = { t: 0, st: 0 }; P.vx = 0; st.door.ph = 'knock'; st.door.t = 0; hint('l4', 'Touch the door to knock.'); }
    }
    cam += (camFor(P.x) - cam) * .06;
    const cy = P.x > THERE - 340 ? CAMY_CUT : 0; camY += (cy - camY) * .05;
  }
  // ---------- drawing ----------
  const sy = x => GY + camY - hAt(x);      // the ground's height on the screen at world x
  function sky(c, inside) {
    const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, css(C.sky0)); g.addColorStop(.6, css(C.sky1)); g.addColorStop(1, css(C.sky2));
    c.fillStyle = g; c.fillRect(0, 0, VW, VH);
    const mx = 300 - cam * .02, my = 90, mo = 1 - .7 * st.sq, mg = c.createRadialGradient(mx, my, 0, mx, my, 220);
    mg.addColorStop(0, `rgba(190,198,222,${(.45 * mo).toFixed(3)})`); mg.addColorStop(.2, `rgba(150,160,190,${(.16 * mo).toFixed(3)})`); mg.addColorStop(1, 'rgba(80,90,120,0)'); c.fillStyle = mg; c.fillRect(0, 0, VW, 400);
    if (mo > .5) { c.fillStyle = `rgba(230,232,240,${(mo - .3).toFixed(2)})`; c.beginPath(); c.arc(mx, my, 10, 0, 7); c.fill(); }
    if (CLOUD) { const off = (st.t * .35 + cam * .03) % CLOUD.width; for (const dx of [-off, CLOUD.width - off]) c.drawImage(CLOUD, dx, 0); }
  }
  function beaconBeam(c, x, y, a) {      // the far light: a white beam thrown straight up into the cloud
    const g = c.createLinearGradient(x - 40, 0, x + 40, 0); g.addColorStop(0, 'rgba(240,244,255,0)'); g.addColorStop(.5, `rgba(255,255,255,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(240,244,255,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 4, y); c.lineTo(x + 34, 0); c.lineTo(x - 34, 0); c.fill();
    const h = c.createRadialGradient(x, y, 0, x, y, 30); h.addColorStop(0, `rgba(255,255,255,${(a * 1.3).toFixed(3)})`); h.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = h; c.fillRect(x - 30, y - 30, 60, 60);
    const cl = c.createRadialGradient(x, 30, 0, x, 30, 220); cl.addColorStop(0, `rgba(210,218,240,${(a * .5).toFixed(3)})`); cl.addColorStop(1, 'rgba(210,218,240,0)'); c.fillStyle = cl; c.fillRect(x - 220, 0, 440, 260);
  }
  function drawOut(c) {
    sky(c);
    const b = bakes, fo = cam * FAR_D;
    c.drawImage(b.far, -fo, camY * .1);
    beaconBeam(c, BEACON - fo, BEACON_Y + camY * .1, .5 - .25 * st.sq);
    // the ring wall on the far mountain, a thin pale contour with its one lamp; it fades as the near wall comes into view
    const ra = clamp(1 - (P.x - 2000) / 800); if (ra > 0 && TIGER) { c.save(); c.globalAlpha = ra; c.fillStyle = 'rgba(80,84,104,1)'; const r0 = BEACON - 640, r1 = b.fw;
      for (let x = r0; x < r1; x += 3) { const u = (x - BEACON) / 520, y = 352 + 10 * Math.max(0, 1 - u * u); if (TIGER(x) < y - 8) c.fillRect(x - fo, y - 7 + camY * .1, 3, 7); }
      const lx = BEACON - 120 - fo, ly = 352 + 10 * (1 - Math.pow(120 / 520, 2)) - 10 + camY * .1, lg = c.createRadialGradient(lx, ly, 0, lx, ly, 24); lg.addColorStop(0, 'rgba(255,190,110,.8)'); lg.addColorStop(1, 'rgba(255,160,80,0)'); c.fillStyle = lg; c.fillRect(lx - 24, ly - 24, 48, 48); c.restore(); }
    c.drawImage(b.wa, -cam * WA_D, camY * .3);
    c.drawImage(b.wb, -cam * WB_D, camY - CAMY_CUT);
    // mist along the foot of the wood, behind him
    const mg = c.createLinearGradient(0, GY - 90 + camY, 0, GY + 10 + camY); mg.addColorStop(0, 'rgba(110,118,146,0)'); mg.addColorStop(1, `rgba(110,118,146,${(.22 + .1 * st.sq).toFixed(3)})`); c.fillStyle = mg; c.fillRect(0, GY - 90 + camY, VW, 100);
    // the ring wall itself at the top of the cut, rising out of the picture, and the steel door with its lamp
    const wx = WALLX - cam, top = GY + camY - RISE;
    if (wx < VW + 10) { const wg = c.createLinearGradient(wx, 0, wx + 300, 0); wg.addColorStop(0, '#4a4e64'); wg.addColorStop(1, '#30334a'); c.fillStyle = wg; c.fillRect(wx, 0, VW - wx + 400, top + 4);
      c.fillStyle = 'rgba(16,18,28,.4)'; for (let x = WALLX + 40; x < WALLX + 1200; x += 64) if (x - cam < VW) c.fillRect(x - cam, 0, 1.4, top);
      c.fillStyle = 'rgba(130,136,160,.35)'; c.fillRect(wx, 0, 2, top + 4);
      const d = st.door, dx = DOOR - cam - 44, dw = 88, dh = 180;
      c.fillStyle = '#14151d'; c.fillRect(dx, top - dh, dw, dh);
      if (d.open > 0) { const og = c.createLinearGradient(dx, 0, dx + dw, 0); og.addColorStop(0, `rgba(255,190,110,${(.85 * d.open).toFixed(3)})`); og.addColorStop(1, `rgba(255,160,80,${(.5 * d.open).toFixed(3)})`); c.fillStyle = og; c.fillRect(dx + 4, top - dh + 4, (dw - 8) * d.open, dh - 4); }
      c.fillStyle = '#24252f'; c.fillRect(dx + 4 + (dw - 8) * d.open, top - dh + 4, (dw - 8) * (1 - d.open), dh - 4);
      if (d.open < .5) { c.fillStyle = d.hatch > 0 ? `rgba(255,200,130,${(.3 + .6 * d.hatch).toFixed(3)})` : '#0e0f15'; c.fillRect(dx + 26, top - dh + 56, 36, 11); }
      const lx = DOOR - cam, ly = top - dh - 22, lg = c.createRadialGradient(lx, ly, 0, lx, ly, 150); lg.addColorStop(0, 'rgba(255,196,120,.75)'); lg.addColorStop(.15, 'rgba(255,170,90,.32)'); lg.addColorStop(1, 'rgba(255,150,70,0)'); c.fillStyle = lg; c.fillRect(lx - 150, ly - 150, 300, 300);
      c.fillStyle = '#ffdcaa'; c.fillRect(lx - 7, ly - 3, 14, 6); c.fillStyle = '#22232c'; c.fillRect(lx - 9, ly - 6, 18, 3);
      c.save(); c.translate(lx - 30, top + 2); c.scale(1, .28); const pg = c.createRadialGradient(0, 0, 0, 0, 0, 130); pg.addColorStop(0, 'rgba(255,175,95,.3)'); pg.addColorStop(1, 'rgba(255,175,95,0)'); c.fillStyle = pg; c.fillRect(-130, -130, 260, 260); c.restore(); }
    // the ground: the valley floor and the wood floor dark, the open cut a step paler
    c.fillStyle = css(C.ground); c.beginPath(); c.moveTo(-2, VH); for (let x = -8; x <= VW + 8; x += 8) c.lineTo(x, sy(x + cam)); c.lineTo(VW + 2, VH); c.fill();
    const c0 = CUT0 - cam; if (c0 < VW) { c.save(); c.beginPath(); c.moveTo(c0, VH); for (let x = Math.max(c0, -8); x <= VW + 8; x += 8) c.lineTo(x, sy(x + cam)); c.lineTo(VW + 2, VH); c.clip();
      const gg = c.createLinearGradient(0, GY + camY - RISE, 0, VH); gg.addColorStop(0, css(C.cut)); gg.addColorStop(.5, css(mix(C.cut, C.ground, .5))); gg.addColorStop(1, css(C.dark)); c.fillStyle = gg; c.fillRect(c0, 0, VW, VH); c.restore();
      c.strokeStyle = 'rgba(110,116,146,.3)'; c.lineWidth = 2; c.beginPath(); for (let x = Math.max(c0, 0); x <= Math.min(VW, CUT1 + 60 - cam); x += 6) x <= c0 + 6 ? c.moveTo(x, sy(x + cam) + 9) : c.lineTo(x, sy(x + cam) + 9); c.stroke(); }
    grass(c);
    // the valley's cover: a burned-out car and two tumbled road barriers
    car(c, 820 - cam, sy(820)); jersey(c, 1500 - cam, sy(1500), 0); jersey(c, 1575 - cam, sy(1575), .08);
    // the searchlight and the beacon's glow on the cut
    searchlight(c);
    // the near trunks of the wood at the foot; the one at the treeline stands in front of him
    for (const tx of [2380, 2520, 2700, 2860, 3050]) trunk(c, tx - cam, sy(tx), 30 + (tx % 7) * 3, '#0d0e15');
    // the traveler
    const a = 1 - st.door.fade;
    if (a > 0) { if (P.x > CUT0 - 60 && P.x < CUT0 + 120) { const lg = c.createRadialGradient(P.x - cam, sy(P.x) - 70, 0, P.x - cam, sy(P.x) - 70, 120); lg.addColorStop(0, 'rgba(110,118,146,.24)'); lg.addColorStop(1, 'rgba(110,118,146,0)'); c.fillStyle = lg; c.fillRect(P.x - cam - 120, sy(P.x) - 190, 240, 240); }
      const lit = st.caught ? .9 : 0; FIG_TINT = lit ? mix(C.fig, [210, 218, 240], .6) : C.fig;
      drawChristian(P.x - cam, sy(P.x) + 2, P.crouch ? 1 : P.face, a); }
    trunk(c, TREE + 40 - cam, sy(TREE), 46, '#0b0c12');
    ferns(c);
    drone(c);
    rain(c);
  }
  function grass(c) {      // a fringe of wet grass bent right by the wind, laid along the ground in slices (cheap: a few hundred strokes)
    const r = rng(5), bend = 1 + st.sq * .8; c.strokeStyle = 'rgba(30,33,50,.9)'; c.lineWidth = 1;
    c.beginPath(); for (let i = 0; i < 260; i++) { const wx = Math.floor(cam / 4) * 4 + r() * (VW + 20) - 10, x = wx - cam, y = sy(wx) + 2 + r() * 10, h = 5 + r() * 9, sw = Math.sin(st.t * .12 + wx * .05) * 2 * st.sq; c.moveTo(x, y); c.quadraticCurveTo(x + h * .3 * bend, y - h * .8, x + h * .95 * bend + sw, y - h * .55 / bend); } c.stroke();
  }
  function ferns(c) { const r = rng(9); c.strokeStyle = '#0a0b11'; c.lineWidth = 1.3; c.beginPath();
    for (let i = 0; i < 90; i++) { const wx = WOOD + r() * (CUT0 - WOOD + 40), x = wx - cam; if (x < -30 || x > VW + 30) continue; const y = sy(wx) + 8 + r() * 30, h = 8 + r() * 18; c.moveTo(x, y); c.quadraticCurveTo(x + h * .4, y - h, x + h * 1.05, y - h * .55); } c.stroke(); }
  function trunk(c, x, base, w, col) { if (x < -80 || x > VW + 80) return; c.fillStyle = col; c.beginPath(); c.moveTo(x - w * .62, base + 18); c.quadraticCurveTo(x - w * .5, base - 60, x - w * .46, 0); c.lineTo(x + w * .46, 0); c.quadraticCurveTo(x + w * .5, base - 60, x + w * .62, base + 18); c.fill();
    c.fillStyle = 'rgba(120,128,160,.10)'; c.fillRect(x - w * .46, 0, 2, base); }
  function car(c, x, y) { if (x < -150 || x > VW + 50) return; const k = 1.3; c.fillStyle = '#13141d'; c.beginPath(); c.moveTo(x, y + 4); c.lineTo(x + 4 * k, y - 14 * k); c.lineTo(x + 26 * k, y - 16 * k); c.lineTo(x + 36 * k, y - 28 * k); c.lineTo(x + 70 * k, y - 29 * k); c.lineTo(x + 84 * k, y - 16 * k); c.lineTo(x + 104 * k, y - 13 * k); c.lineTo(x + 106 * k, y + 4); c.fill(); c.fillStyle = 'rgba(150,160,190,.16)'; c.fillRect(x + 30 * k, y - 28 * k, 48 * k, 1.2); }
  function jersey(c, x, y, a) { if (x < -80 || x > VW + 80) return; const k = 1.4; c.save(); c.translate(x, y + 4); c.rotate(a); c.fillStyle = '#191a25'; c.beginPath(); c.moveTo(-40 * k, 0); c.lineTo(-30 * k, -8 * k); c.lineTo(-26 * k, -24 * k); c.lineTo(26 * k, -24 * k); c.lineTo(30 * k, -8 * k); c.lineTo(40 * k, 0); c.fill(); c.fillStyle = 'rgba(160,168,195,.2)'; c.fillRect(-26 * k, -24 * k, 52 * k, 1.3); c.restore(); }
  function searchlight(c) {
    const B = st.beam, show = P.x > THERE - 400 && mode === 'out'; if (!show || B.a < .03) return;
    const sx = -260, syy = -180, tx = B.x - cam, ty = sy(B.x), w = 58, ang = Math.atan2(ty - syy, tx - sx), px = -Math.sin(ang), py = Math.cos(ang), a = B.a * clamp((P.x - (THERE - 400)) / 300);
    c.save(); c.globalCompositeOperation = 'lighter';
    const g = c.createLinearGradient(tx - px * w, ty - py * w, tx + px * w, ty + py * w); g.addColorStop(0, 'rgba(200,214,240,0)'); g.addColorStop(.5, `rgba(210,222,245,${(.2 * a).toFixed(3)})`); g.addColorStop(1, 'rgba(200,214,240,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(sx - px * 6, syy - py * 6); c.lineTo(sx + px * 6, syy + py * 6); c.lineTo(tx + px * w, ty + py * w); c.lineTo(tx - px * w, ty - py * w); c.fill();
    c.translate(tx, ty + 4); c.scale(1, .32); const p = c.createRadialGradient(0, 0, 0, 0, 0, w * 1.3); p.addColorStop(0, `rgba(225,232,250,${(.5 * a).toFixed(3)})`); p.addColorStop(.6, `rgba(200,214,240,${(.18 * a).toFixed(3)})`); p.addColorStop(1, 'rgba(200,214,240,0)'); c.fillStyle = p; c.fillRect(-w * 1.4, -w * 1.4, w * 2.8, w * 2.8);
    c.restore();
  }
  function drone(c) { const D = st.drone; if (!D || D.done) return; const X = x => x - cam, Y = y => GY + camY + y;
    const [ex, ey] = fpvDrone(c, X(D.x), Y(D.y), .7, D.rot || 0, D.vx < 0 ? -1 : 1, 'rgba(20,22,34,1)', {});
    trailDraw(c, D.trail, X, Y, ex, ey, 'rgba(140,150,180,.5)', .6, .8); }
  function rain(c) {      // driven left to right; a heavy sheet in the squall
    const n = 160 + Math.floor(380 * st.sq), r = rng(st.t % 6 + 1), sl = .55 - .15 * st.sq, len = 12 + 20 * st.sq;
    c.strokeStyle = `rgba(175,185,210,${(.12 + .1 * st.sq).toFixed(3)})`; c.lineWidth = .8; c.beginPath();
    for (let i = 0; i < n; i++) { const x = (r() * (VW + 300) + st.t * 9) % (VW + 300) - 200, y = (r() * VH + st.t * 6) % VH, l = len * (.6 + r() * .8); c.moveTo(x, y); c.lineTo(x + l * (1 - sl * .3), y + l * sl); } c.stroke();
    const g = st.gust; if (g.ph === 'warn' || st.sq > .05) {      // the gust as a pale veil sweeping across from the left
      const k = g.ph === 'warn' ? clamp(g.t / 110) : 1, vx = g.ph === 'warn' ? -400 + k * (VW + 400) : VW, vg = c.createLinearGradient(vx - 500, 0, vx, 0);
      vg.addColorStop(0, `rgba(140,150,178,${(.12 * Math.max(k, st.sq)).toFixed(3)})`); vg.addColorStop(1, 'rgba(140,150,178,0)'); c.fillStyle = vg; c.fillRect(0, 0, Math.min(VW, vx), VH); }
  }
  function drawIn(c) {      // inside the gate: the beacon tower close and huge (left room for the owner's camera pull-back later)
    sky(c, true);
    const tx = IN_TOWER + 160 - cam, base = GY;
    beaconBeam(c, tx, 40, .55);
    c.fillStyle = '#1a1c2c'; c.beginPath(); c.moveTo(tx - 36, base); c.lineTo(tx + 36, base); c.lineTo(tx + 14, 44); c.lineTo(tx - 14, 44); c.fill();
    c.fillStyle = '#f4f6ff'; c.fillRect(tx - 16, 34, 32, 12);
    const hg = c.createRadialGradient(tx, 40, 0, tx, 40, 90); hg.addColorStop(0, 'rgba(255,255,255,.55)'); hg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = hg; c.fillRect(tx - 90, -50, 180, 180);
    // the wall behind him at the left, from inside, the door shut, its lamp
    c.fillStyle = '#1e2032'; c.fillRect(-10, 0, 120 - cam, GY + 4); c.fillStyle = 'rgba(130,136,160,.3)'; c.fillRect(110 - cam, 0, 2, GY); const lx = 70 - cam, lg = c.createRadialGradient(lx, GY - 200, 0, lx, GY - 200, 70); lg.addColorStop(0, 'rgba(255,190,110,.4)'); lg.addColorStop(1, 'rgba(255,160,80,0)'); c.fillStyle = lg; c.fillRect(lx - 120, GY - 320, 240, 240);
    c.fillStyle = css(C.ground); c.fillRect(0, GY, VW, VH - GY);
    const rg = c.createLinearGradient(0, GY, 0, GY + 14); rg.addColorStop(0, 'rgba(90,96,124,.5)'); rg.addColorStop(1, 'rgba(90,96,124,0)'); c.fillStyle = rg; c.fillRect(0, GY, VW, 14);      // the narrow road straight on (rule 8)
    // the keeper is not drawn yet: only his lantern's warm light beside the traveler
    if (st.inside.ph !== 'go' && st.inside.ph !== 'end') { const kx = (st.inside.ph === 'talk' ? IN_START + 120 : IN_TOWER - 110) - cam, kg = c.createRadialGradient(kx, GY - 60, 0, kx, GY - 60, 90); kg.addColorStop(0, 'rgba(255,200,130,.55)'); kg.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = kg; c.fillRect(kx - 90, GY - 150, 180, 180);
      c.fillStyle = 'rgba(255,214,150,.9)'; c.fillRect(kx - 3, GY - 66, 6, 8); }
    FIG_TINT = C.fig; drawChristian(P.x - cam, GY + 2, P.face, 1);
    rain(c);
  }
  function draw() {
    if (!L.on || !bakes) return;
    const c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (mode === 'in') { cam += (clamp(P.x - VW * .4, 0, IN_LEN - VW) - cam) * .06; drawIn(c); } else drawOut(c);
  }
  function touch(sx, sy) { if (mode === 'out' && st.door.ph !== 'none') doorTouch(sx, sy); }
  function music() { return null; }      // no music yet: the gale is the sound of this level
  Object.assign(L, { dbg: () => st, go, start, stop, update, draw, touch, pick, music, next: null, words: L4_WORDS });
  // leaving for another level: the engine turns every plug off before starting one; give back what this one took then
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (bakes && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
