// LEVEL 4, THE 2100 TELLING: "The gate" (the script app's Level 4 tab, scenes s20 to s25: APPROVED Dec 27 2026, recorded in build 989).
// The book's idea ({60} to {67}): the wicket-gate, "Knock, and it shall be opened"; Good-will gives him a pull, because from a
// castle near by Beelzebub's archers shoot at those who come up to the gate; the shining light leads only to the gate.
// In 2100 (owner, Dec 11 2026: "Tiger mt sounds good, light can go away after that"): West Tiger Mountain, the far light a
// great beacon among its masts; a ring wall round Tiger a quarter of the way up (owner's idea), forest down its flanks and a
// narrow straight path cut through the wood up to one small steel door with a hatch and one warm lamp; the fortress far off
// on Squak, outside the wall. A gale at night (the episode's force of nature).
// THE CROSSING (owner, Dec 17: "We did drones in level 2 so I'm not sure we go back to drones again", then "Yeah let's do it"):
// no drone game. A SEARCHLIGHT sweeps the open cut: caught in it he is seen and runs back to the last cover ("Not yet."), never
// a restart. The GALE helps: a gust is heard coming, then a squall of sideways rain hides the beam for a few seconds.
// Build 499 (owner: "How about a helicopter (cobra style) with search light. Make hill like three times longer and he lays down
// when he's not running"): the light hangs under a dark gunship of the Cobra kind (narrow, a stepped two-seat canopy, stub
// wings, skids, all in code) that patrols over the hill; the cut is three times as long (CUT1 - CUT0 2040, was 680) and climbs
// higher; from the trees on he RUNS while held and throws himself FLAT the moment he is let go (Level 2's drop and get-up
// pictures), and lying flat the beam passes over him; two boulders on the hill are where he goes back to when caught. The
// helicopter, not a drone, sweeps the empty doorstep after he is pulled in.
// BUILD (owner, Dec 17: "think we just need to build it, and then we can come in and do changes ... make sure it's not using a
// lot of memory"): everything is code and the pictures we own (his walk, run, drop and get-up). Memory: the scenery is three
// small canvases baked once at one pixel per unit (the far mountains, two bands of forest), about 15 MB in all, freed when
// the level stops; everything else is drawn live and cheaply. Opened by ?lay=l4; not offered on the note yet.
const L4 = (() => {
  const K = 'Keeper';      // the book's Good-will, never named
  const L4_WORDS = {
    // WHAT HE WHISPERS TO HIMSELF on the way (owner, Dec 28 2026: "he should have some lines (to himself) explaining what is happening... all whispering"; "just gate that he wants in"); `mutter` says each once
    start: [[PG, 'There\'s the light I\'ve been following.']],
    gate: [[PG, 'That\'s the gate up there. I have to get in.']],
    wood: [[PG, 'Stay on the path. One step at a time.']],
    heli: [[PG, 'A helicopter. They\'re looking for me.']],
    lampout: [[PG, 'Lantern out. They\'ll see it.']],
    trees: [[PG, 'Stay behind the trees.']],
    still: [[PG, 'Don\'t move. It\'s going by.']],
    there: [[PG, 'There it is. The gate. Top of the hill, right under the light.']],
    edge: [[PG, 'No more trees. When the light turns away, I\'ll run.']],
    wind: [[PG, 'The rain is hiding me. Go now.']],
    near: [[PG, 'The gate. Please, let me in.']],
    notyet: [[PG, 'Not yet.']],
    shelter: [[PG, 'You are my shelter in the storm.']],      /* the owner's line (Isaiah 25:4), whispered once, flat in the grass as the light swings toward him */
    please: [[PG, 'Please.']],
    hatch: [[K, 'Who\'s there?', null, null, 8], [PG, 'Just me. From the city.', null, null, 6], [K, 'Then come in. Quick.', null, null, 2]],
    inside: [[PG, 'What was that?'], [K, 'They watch this door. They\'d rather you never got through it.']],
    sent: [[K, 'Who sent you?']],
    sentAns: [[[PG, 'A man named Phillip.']], [[PG, 'The light.'], [K, 'Then you kept your eyes on it.']], [[K, 'Flee from the wrath to come.']]],
    alone: [[K, 'You came alone?'], [PG, 'My friends turned back.'], [K, 'Somebody always does.']],
    ash: [[K, 'Ash. You\'ve been to the mountain.']],
    ashAns: [[[PG, 'I went to the mountain.'], [K, 'Most who go there don\'t come back. You did.']], [[K, 'You don\'t have to tell me.']]],
    noash: [[K, 'No ash on you. You kept to the road.']],
    welcome: [[K, 'We don\'t turn anyone away. Not for where they\'ve been.']],
    light: [[PG, 'Is that the light?', null, null, 120], [K, 'It is. It brought you here.', null, null, 60], [K, 'From here, the road does.', null, null, 150]],      /* the pauses are the camera's: up the whole tower to the lens, then back to see it all */
    pack: [[PG, 'Can you take this off me?'], [K, 'No. Carry it a while longer.'], [K, 'There\'s a place where it comes off by itself.'], [PG, 'Where?'], [K, 'Straight on. You\'ll know it.']],
    road: [[K, 'Go straight on. Every turning that looks easier is wrong.'], [K, 'There\'s a house further on. Knock there too.'], [K, 'Go well.']],
  };
  const L = { n: 4, key: 'l4', name: 'The gate', on: false };
  const remember = (k, v) => { try { localStorage.setItem('pp-l4-' + k, v); } catch (e) {} };
  const l3Way = () => { try { return localStorage.getItem('pp-l3-way'); } catch (e) { return null; } };
  // ---------- the road outside: the valley floor, the wood at Tiger's foot, the cut up to the door ----------
  const EXT = 1900;      /* and 550 more, so there is room between one whisper and the next, and between the wood and the hill (owner, Dec 28 2026: "space out forest and hill a little to ensure no overlap") */      // THE WOOD IS TWO AND A HALF TIMES AS LONG (owner, Dec 28 2026: "make forest 2.5 times longer"): 900 of path is 2250, and all beyond it stands that much further on
  const START = 150, WOOD = 2300, HELI_IN = WOOD + 760, THERE = 2760 + EXT, TREE = 3200 + EXT, CUT0 = 3240 + EXT, CUT1 = 5280 + EXT, WALLX = 5296 + EXT, DOOR = 5398 + EXT, STAND = 5308 + EXT, LEN = 5660 + EXT, NEAR_DOOR = STAND - 101;      // 4 ft short of where he stands at the door
  const RISE = 430, CAMY_CUT = 10;
  const CPS = [TREE, CUT0 + 700, CUT0 + 1400];      // where he lies hidden: the treeline, then behind two boulders on the hill
  // THE HILL IS A TRUE ROUND HILL (owner: "let's make 3d model for hill and wall"; before: "round off top of hill ... so it can descend faster right away and look more natural"): hillH gives its height at any place, X along his path and Z beyond it,
  // from how far that place is out from the ring wall on its top: level at the wall's foot, falling away quickly, easing out to the valley floor. He walks its edge at Z = 0 (hAt), and gate3d.js makes the model from the same numbers
  let RNGS = null, HT = null; const hillW = v => v < .34 ? (q => q * q * (3 - 2 * q))(v / .34) : v < .5 ? 1 : 1 - .9 * (q => q * q * (3 - 2 * q))((v - .5) / .5), hillF = (() => { const n = 256, o = [0]; for (let i = 1; i <= n; i++) o.push(o[i - 1] + hillW((i - .5) / n)); return v => { v = clamp(v) * n; const i = Math.min(n - 1, v | 0); return (o[i] + (o[i + 1] - o[i]) * (v - i)) / o[n]; }; })();
  const ringM = s => { if (s < 0) return [WALLX + (BAY0 - s) * Math.cos(GW.b), GW.z0 + (BAY0 - s) * Math.sin(GW.b), RISE]; const q = ringPt(s); return [WALLX + q[0], q[1], RISE - dropAt(s)]; };
  const hillNear = (X, Z) => { if (!RNGS) { RNGS = []; for (let s = -1500; s < 4800; s += 40) { const a = ringM(s), b = ringM(s + 2), l = Math.hypot(b[0] - a[0], b[1] - a[1]); RNGS.push([a[0], a[1], -(b[1] - a[1]) / l, (b[0] - a[0]) / l, dropAt(Math.max(0, s))]); } } let m = 1e18, q = null; for (const h of RNGS) { const d = (X - h[0]) ** 2 + (Z - h[1]) ** 2; if (d < m) { m = d; q = h; } } const n = (X - q[0]) * q[2] + (Z - q[1]) * q[3], t = Math.abs((X - q[0]) * -q[3] + (Z - q[1]) * q[2]); return [n < 0 && t < 60 ? n : n < 0 ? -Math.sqrt(m) : t < 24 ? n : Math.sqrt(m), q[4]]; };
  let HD = 0; const hillH = (X, Z) => { if (!HD) HD = hillNear(CUT0, 0)[0] - 90; const [d, dn] = hillNear(X, Z), f = 1 - hillF((d - 90) / HD); return [(RISE - dn) * f, d]; };
  const hAt = x => { if (x <= CUT0) return 0; if (x >= STAND) return RISE; if (!HT) { HT = []; const n = 300, top = hillH(STAND, 0)[0]; for (let i = 0; i <= n; i++) HT.push(hillH(CUT0 + (STAND - CUT0) * i / n, 0)[0] / top * RISE); } const v = (x - CUT0) / (STAND - CUT0) * 300, i = v | 0; return HT[i] + (HT[Math.min(300, i + 1)] - HT[i]) * (v - i); };
  // ---------- the inside: under the beacon tower ----------
  // two places: the gatehouse ROOM he is pulled into (the talk by the stove, then its far door), and the YARD beyond it with the beacon tower
  const IN_START = 196, IN_KEEP = 398, ROOM_W = 860, ROOM_OUT = 762, IN_TOWER = 640, YARD_KEEP = 780, TX = 1330, IN_LEN = 2600, IN_END = 2150;
  // ---------- colours: the approved look (sources/level4/look/look.html) ----------
  const C = { sky0: [18, 21, 38], sky1: [38, 42, 64], sky2: [53, 57, 84], far: [60, 64, 90], squak: [36, 38, 58], tiger: [27, 29, 43], woodA: [30, 33, 52], woodB: [24, 26, 42], ground: [22, 24, 38], cut: [44, 47, 69], dark: [10, 11, 17], fig: [58, 62, 82], figOut: [47, 50, 67] };      /* figOut: build 697 (owner: "he should be shade darker, no?") outside in the storm */
  let mode = 'out', cam = 0, camY = 0, bakes = null, st = null, wind = null;
  // a seeded smooth noise along a line (sampled at fixed places on the land, never from the screen)
  function noise(seed) { const r = rng(seed), v = []; for (let i = 0; i < 256; i++) v.push(r()); return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[i & 255] * (1 - u) + v[(i + 1) & 255] * u; }; }
  function fbm(n) { return x => { let s = 0, a = 1, t = 0; for (let k = 0; k < 4; k++) { s += a * n(x * Math.pow(2, k) + k * 13); t += a; a *= .5; } return s / t; }; }
  // ---------- the bakes: made once when the level starts, freed when it stops ----------
  // ONE VANISHING POINT for every layer (owner: "Need vanishing point analysis for that opening set of layers"): the eye is 1.6 m above his path, 8.4 m from it, so the horizon runs through his head (row 307). A thing Z metres
  // off slides at 8.4 / Z of his pace and is drawn 700 / Z px to the metre. So each layer's pace comes from the SIZE its trees are drawn (firs of 12 to 25 m): the near wood 70 to 170 px, about 105 m off, .08 (it was .5,
  // which made its firs 2 to 4 m tall); the far band 16 to 44 px, about 400 m, .02 (was .3); the mountains with their 30 m mast 38 px, about 550 m, .015 (was .08); the moon and the clouds do not slide. Their feet lie
  // well below the horizon because the hill falls away behind him.
  const FAR_D = .015, WA_D = .02, WB_D = .08;
  // THE FAR LAYERS ARE PAINTED (owner: "far two hills can be painted as can tree layer just in front of them", "I would like them as layers too"; one sheet, sources/level4/hills/): the fortress hill (squak), the wooded
  // hill under the tower (tiger), the far forest (wa), the near wood (wb), and two long fern banks. [x0, y0, wide, high] in the layer's own units; the near wood drawn a little taller, so its foot meets the ground; the two hills drawn a little taller (owner: "should hills in distance be a little more elevated?").
  const LAY = { squak: [0, 150, 640, 256], tiger: [0, 122, 900, 308], wa: [0, 227.5, 1114, 182.5], wb: [0, 190.3, 1453, 250], fern1: [0, 37.9, 1750, 200.7], fern2: [0, 15, 2030, 180] }; let LIM = null, LYA = 0;
  function layLoad() { if (LIM) return; LIM = {}; for (const n in LAY) { const im = new Image(); im.src = 'assets/l4-' + n + '.webp?v=4'; LIM[n] = im; } }
  const layOk = n => LIM && LIM[n].complete && LIM[n].naturalWidth > 0;
  // rows ya to yb of a layer, w units wide from u, laid at x, moved down by dy
  function lay(c, n, u, w, ya, yb, x, dy) { const L = LAY[n], im = LIM[n]; ya = Math.max(ya, L[1]); yb = Math.min(yb, L[1] + L[3]); if (yb <= ya) return; const kx = im.width / L[2], ky = im.height / L[3]; c.drawImage(im, u * kx, (ya - L[1]) * ky, w * kx, (yb - ya) * ky, x, ya + dy, w, yb - ya); }
  function bake() {
    const fw = Math.ceil(VW0 + LEN * FAR_D + 40), f = mk(fw, VH), q = f.getContext('2d'), n1 = fbm(noise(9));
    // the furthest hills, pale
    q.fillStyle = css(C.far); q.beginPath(); q.moveTo(0, VH); for (let x = 0; x <= fw; x += 4) q.lineTo(x, 335 + n1(x / 140) * 24 - Math.max(0, 1 - Math.abs(x - 560) / 420) * 18); q.lineTo(fw, VH); q.fill();
    // Tiger's skyline, for the ring wall and the masts on it (the painting follows it)
    const tg = TIGER = x => { const d = x - (fw - 280); let y = d < 0 ? 170 + Math.pow(-d / 440, 1.55) * 260 + Math.sin(-d * .012) * 10 : 170 + Math.pow(d / 400, 1.3) * 20; y += (n1(x / 50) - .5) * 9; return Math.min(430 - (430 - y) * 308 / 281.3, GY); };
    // masts on the summit: thin tapered shapes, no crossarms; and the beacon's tower (TW, twice the size, its left top corner at BEACON - 80, 60)
    BEACON = fw - 280; const m = mk(320, 240), z = m.getContext('2d'); z.scale(2, 2); z.translate(80 - BEACON, -60);
    for (const [dx, h] of [[-50, 40], [-26, 26], [34, 32], [58, 20]]) { const mx = BEACON + dx, b = tg(mx) + 5; z.fillStyle = '#16182a'; z.beginPath(); z.moveTo(mx - 2, b); z.lineTo(mx + 2, b); z.lineTo(mx + .4, b - h - 5); z.lineTo(mx - .4, b - h - 5); z.fill(); }
    { const b = tg(BEACON); z.strokeStyle = '#1d2033'; z.lineWidth = 1.3; z.beginPath(); z.moveTo(BEACON - 6.5, b); z.lineTo(BEACON - 2.2, b - 38); z.moveTo(BEACON + 6.5, b); z.lineTo(BEACON + 2.2, b - 38); z.stroke(); z.lineWidth = .7; z.beginPath(); z.moveTo(BEACON - 6, b - 3); [[5, -12], [-4, -20], [3.2, -27], [-2.6, -33], [2.2, -38]].forEach(([x, y]) => z.lineTo(BEACON + x, b + y)); z.stroke(); z.fillStyle = '#23263c'; z.fillRect(BEACON - 4, b - 40, 8, 2); BEACON_Y = b - 45; }      // the old cell tower (the owner's choice, 1), seen far off
    bakes = { far: f, fw, masts: m };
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
    // how much of the storm reaches the ear (owner, Dec 28 2026: "Rain and wind sounds needs to go way down in room, and then ... again still pretty far down to hear dialogue"): almost nothing indoors, a little in the yard, less again while anyone speaks
    const say = G.state === 'dialog' || G.state === 'choice', low = mode !== 'in' && !say && saying(), V = mode === 'in' && st && st.inside ? st.inside.ph === 'power' ? .02 : st.inside.room ? .05 : say ? .11 : .2 : say ? .3 : low ? .22 : .5;      /* .5 outside (owner, Dec 29 2026: "rain is pretty loud... can't really hear music"; it was 1) */      // low: he whispers to himself, and the storm lets it be heard
    w.g.gain.setTargetAtTime((.05 + .2 * k) * V, t, V < 1 ? .5 : .25); w.bp.frequency.setTargetAtTime(520 + 900 * k, t, .3);
    if (rainG) rainG.gain.setTargetAtTime((.05 + .12 * k + (gust ? .05 : 0)) * V, t, .4); }
  function windOff() { waterOff(); if (window.shFree) shFree(); SHR.length = 0; if (wind) { wind.g.gain.setTargetAtTime(0, AC.currentTime, .3); } if (rainG && AC) rainG.gain.setTargetAtTime(0, AC.currentTime, .5); }
  function alarm() { if (!audio()) return; sweep(880, 1320, .35, .05, true); sweep(880, 1320, .35, .05, true, .45); }      // seen: a far whoop from the fortress, high enough for a phone
  // ---------- state ----------
  function fresh() {
    return { t: 0, gust: { ph: 'calm', t: 0, next: 420 }, sq: 0, beam: { x: CUT0 + 300, a: 1, d: .15, lat: CUT0 + 900, ph: 'far', t: 0, next: 260 }, glare: 0, heli: { x: CUT0 + 900, vx: 0, face: -1, yaw: Math.PI, k: 1, lane: 1, dir: -1, tgt: CUT1 - 200, door: 0, tilt: 0 }, lie: null, caught: null, tries: 0, sawThere: false, atTree: false,
      windSaid: false, door: { ph: 'none', t: 0, knocks: 0, hatch: 0, open: 0, fade: 0, pf: 0 }, inside: null, endT: 0 };
  }
  // ---------- the traveler walks and runs by the engine's own pictures ----------
  function walk(dir, limit, run) {
    if (P.blend && ++P.blend.t >= P.blend.n) P.blend = null;
    if (run !== !!P.run) { poseChange(6, true); P.run = !!run; if (run) { P.stand = null; P.sp = null; } }
    if (P.run) {
      if (!dir) { P.run = false; poseChange(8, true); P.vx = 0; P.stand = { t: 0, st: 0 }; return; }
      P.face = dir; const m = runNow()[1], v = dir * m.vpx * CHR_K * .4, nx = clamp(P.x + v, 30, limit), moved = Math.abs(nx - P.x);
      const r0 = Math.floor(P.ranim || 0) % m.frames; P.ranim = (P.ranim || 0) + moved / (m.vpx * CHR_K); const r1 = Math.floor(P.ranim) % m.frames;
      if (r1 !== r0 && (m.steps || []).includes(r1)) footfall(L1_STEP * 1.3, 1.35);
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
    else { P.anim += Math.max(moved, .25) / PW_STEP; const f1 = pwFrame(); if (f1 !== f0 && PW_META.rest.includes(f1)) footfall(L1_STEP); }
    if (moved < .01 && nx >= limit) P.vx = 0;
  }
  // he throws himself flat (Level 2's drop, 21 pictures) and gets up again (its get-up, 44), both at twice their pace; lying, the
  // light passes over him. The get-up is drawn UP_DX pack px on, and standing he is UP_END_DX further on (as in slough.js)
  const DRP = [], GUP = [], DROP_META = { ax: 306, ground: 317, frames: 21 }, UP_META = { ax: 247, ground: 317, frames: 44 }, UP_DX = 179, UP_END_DX = 84, LIE_SP = 2;
  const DROP_T = (DROP_META.frames - 1) * 5, UP_T = (UP_META.frames - 1) * 5;
  const lieReady = () => DRP.length >= DROP_META.frames && GUP.length >= UP_META.frames;
  function lieDown() { if (!lieReady()) return; const Lp = st.lie; if (Lp && Lp.k !== 'up') return;
    st.lie = { k: 'drop', t: Lp ? DROP_T * .5 : 0 }; P.run = false; P.vx = 0; P.stand = { t: 0, st: 0 }; }
  function lieTick(want) { const Lp = st.lie; if (!Lp) return; Lp.t += Lp.k === 'down' ? 1 : LIE_SP;
    if (Lp.k === 'drop' && Lp.t >= DROP_T) { Lp.k = 'down'; Lp.t = 0; }
    if (Lp.k === 'down' && want && Lp.t > 6) { Lp.k = 'up'; Lp.t = 0; }
    if (Lp.k === 'up' && !want && Lp.t < UP_T * .6) lieDown();
    else if (Lp.k === 'up' && Lp.t >= UP_T) { st.lie = null; P.x = Math.min(STAND, P.x + UP_END_DX * CHR_K); P.stand = { t: 0, st: 0 }; P.sp = null; } }
  const hidden = () => { const Lp = st.lie; return !!Lp && (Lp.k === 'down' || (Lp.k === 'drop' && Lp.t > DROP_T * .45) || (Lp.k === 'up' && Lp.t < UP_T * .3)); };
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
  // ---------- THE RAID AT THE DOOR (owner, Dec 29 2026: "When he gets to rise and knocks, game takes over, second knock it does... in meantime cobra come in from left, gun fire puffing along ground dramatically and rattling", "Around door as he's pulled in"; "Helicopter s should disappear to left before he gets to crest and then screaming in from left at a free moments after first knock"; "Music intensifies"):
  // Bunyan's arrows shot at those who knock at the gate. The one time the gunship fires (it overrules "at the door the helicopter no longer runs"), and never near enough to touch him: the rounds walk along the ground and stop short, or strike the steel round the door.
  // st.raid: t its age; hx, hy, k where the gunship is on the picture; burst rounds left in this burst, wx where the next strikes, on the steel (wall) or along the ground; P puffs, S sparks, D dents, T tracers
  const RAIDS = ['l4-gun-0', 'l4-gun-1', 'l4-hit-0', 'l4-hit-1', 'l4-hit-2', 'l4-hit-3', 'l4-dirt-0', 'l4-dirt-1']; let raidAsk = false, PUFT = null;
  function raidLoad() { if (raidAsk || !audio()) return; raidAsk = true; for (const n of RAIDS) fetch('assets/sfx/' + n + '.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(b => { SFXB[n] = b; }).catch(() => {}); }
  const gone = () => mode === 'out' && st.door.ph !== 'shut' && P.x > CUT0 + 1470;      // past the last boulder it flies off to the left, and it is quiet
  // its sounds go straight out, not through the effects' gain, which sinks for a second after any line (the guns would begin muffled)
  function raidPlay(n, count, v) { const b = SFXB[count > 1 ? n + '-' + (Math.random() * count | 0) : n]; if (!b || !audio()) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.playbackRate.value = .94 + .12 * Math.random(); g.gain.value = v * SFX_K; s.connect(g); g.connect(OUT); s.start(); }
  // t its age. 0 to RT1 the dust runs along the ground from the left edge to the wall's foot; to RT2 the rounds ring on the steel, up and round the door; three more on the door's face once it has slammed
  const RT1 = 50, RT2 = 96, DOORHITS = [11, 16, 24];
  function raidStart() { raidLoad(); st.raid = { t: 0, P: [], S: [], D: [], T: [], beat: 0 }; Object.assign(st.heli, { x: cam - 420, k: .7, yaw: 0, face: 1, tilt: .1, lane: 1, pit: 0, ry: 70 }); st.heliOn = true; Object.assign(st.gust, { ph: 'calm', t: 0, next: 1500 }); }
  const raidOn = () => !!st.raid && !(st.door.ph === 'shut' && st.door.t > 170);
  function raidTick(H, B) { const R = st.raid, d = st.door, ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, shut = d.ph === 'shut'; R.t++;
    // the gunship: heard first; seen only when the dust is half way: far off, black, nose down, swinging to face us as it checks; then it hangs back in the rain
    const u = ease(16, 92, R.t), w = clamp((R.t - 80) / 60), off = shut ? ease(40, 170, d.t) : 0, x = lerp(-250, 152, u) + w * 16 * Math.sin(R.t * .031) - 420 * off, y = lerp(78, 112, u) + w * 6 * Math.sin(R.t * .047) - 40 * off;
    H.vx = x - (H.x - cam); H.x = cam + x; H.ry = y; H.k = lerp(.7, 1.02, u) - .15 * off; H.yaw = .68 * ease(40, 104, R.t) + w * .05 * Math.sin(R.t * .023); H.pit = .06 * w; H.face = 1; H.tilt += ((R.t < 64 ? .28 : R.t < 100 ? -.08 : .1) - H.tilt) * .07; B.a = 0; st.glare = 0;
    if (R.t === 1) raidPlay('l4-gun-0', 1, .8); if (R.t === 64) raidPlay('l4-gun-1', 1, .8);
    if (R.t % 4 === 1 && R.t < RT2) raidRound(R, R.t < RT1 ? 'dust' : 'wall'); if (shut && DOORHITS.includes(d.t)) raidRound(R, 'door');
    for (const q of R.P) q.t++; for (const q of R.T) q.t++; for (const q of R.S) { q.t++; q.vy += .17; q.x += q.vx; q.y += q.vy; } R.P = R.P.filter(q => q.t < 58); R.T = R.T.filter(q => q.t < 4); R.S = R.S.filter(q => q.t < 24);
    // the music's own pulse under it: the far timpani, G for its G minor, fast, until the door shuts
    if (AC && SFXB['timp-g'] && !shut) { const now = AC.currentTime; if (!R.beat || R.beat < now - .5) R.beat = now + .02; if (now > R.beat - .2) { const b = AC.createBufferSource(), g = AC.createGain(); b.buffer = SFXB['timp-g']; g.gain.value = .85 * (R.bn % 2 ? .6 : 1); R.bn = (R.bn || 0) + 1; b.connect(g); g.connect(OUT); b.start(R.beat); R.beat += 60 / 190; } } }
  function raidRound(R, kind) { const r = Math.random, m = heliPt(st.heli, GUN.gun[0], GUN.gun[1]), E = gEye(); let q;
    if (kind === 'dust') { const v = R.t / RT1, z = lerp(30, 128, v) + 16 * (r() - .5), k = GW.D / (GW.D + z), X = cam + VW / 2 + (lerp(6, 600, v) + 10 * (r() - .5) - VW / 2) / k, h = hillH(X, z)[0], c = []; for (let i = 0; i < 9; i++) c.push([(r() - .35) * 3, 2.4 + 3.2 * r(), .7 + 1.3 * r()]); R.P.push({ x: X, z, h, t: 0, s: .95 + .45 * r(), f: r() < .5, c }); q = raidAt(X, h, z); raidPlay('l4-dirt', 2, .42); }
    else { const v = (R.t - RT1) / (RT2 - RT1);
      if (kind === 'wall' && v > .45 && r() < .14 && SDE.length) { const x = 385 + 175 * r(), y = rimY(x); if (y != null && y > 34) { q = [x, Math.max(8, y - 14 - 26 * r())]; SHR.push({ x: x + cam, y: q[1], t: st.t }); R.T.push({ a: m, b: q, t: 0 }); R.fl = R.t; return; } }      // too high: the shield stops it
      let px, py; if (kind === 'door') { px = 480 + 200 * r(); py = 1200 + 330 * r(); } else if (v < .4) { px = lerp(40, 400, v / .4) + 30 * (r() - .5); py = lerp(1570, 1180, v / .4) + 120 * (r() - .5); } else do { px = 330 + 620 * r(); py = 760 + 800 * r(); } while (px > 392 && px < 830 && py > 1050 || px > 560 && px < 720 && py > 850 && py < 1050);
      q = gPt(fx(px), gy(py), E); R.D.push({ px, py, s: 1.2 + r() }); for (let i = 0; i < 9; i++) R.S.push({ x: q[0] + cam, y: q[1] + camY, vx: -2.8 + 3.8 * r(), vy: -2.6 + 2.4 * r(), t: 0 }); R.S.push({ x: q[0] + cam, y: q[1] + camY, vx: 0, vy: -.17, t: 0, f: 1 }); raidPlay('l4-hit', 4, (kind === 'door' ? .62 : .4) + .14 * r()); }
    R.T.push({ a: m, b: q, t: 0 }); R.fl = R.t; }
  const raidAt = (x, y, z) => { const k = GW.D / (GW.D + z), cx = cam + VW / 2; return [VW / 2 + (x - cx) * k, gEye()[5] + (eyeY() - y) * k, k]; };
  // a thrown puff of wet earth, once drawn: a few soft lumps, ragged at the top
  function pufTex() { const c = mk(128, 160), q = c.getContext('2d'), r = rng(91); for (let i = 0; i < 150; i++) { const v = r() ** 1.15, x = 64 + (r() + r() - 1) * (16 + 50 * v), y = 152 - 122 * v - 14 * r(), R = 5 + 15 * v * (.4 + .6 * r()), l = 92 + 54 * r() - 6 * v, g = q.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(${l | 0},${l * .95 | 0},${l * 1.1 | 0},${(.25 - .13 * v).toFixed(2)})`); g.addColorStop(1, 'rgba(80,76,92,0)'); q.fillStyle = g; q.fillRect(x - R, y - R, 2 * R, 2 * R); } return c; }
  // THE SHIELD OVER THE WALL (owner, Dec 29 2026: "What stops helicopter from going over wall...? Maybe "waves" above wall reminiscent of heat when it warps light above it... maybe like a force shield but super subtle"): the air over the rim bends what is behind it (the sky, the moon, the rain, the gunship), most at the steel and less and less above it, in slow waves that climb; no light of its own. Never a glowing dome.
  // Drawn by shield.js (SH3), over everything behind the wall. SHR: where a round was stopped by it, and when: one slow swell goes out from there
  const SHR = [], SHL = 118;
  function rimY(x) { if (!SDE.length || x < SDE[0][0]) return null; for (let i = 1; i < SDE.length; i++) if (SDE[i][0] >= x) { const [a, b] = [SDE[i - 1], SDE[i]], u = (x - a[0]) / Math.max(.01, b[0] - a[0]); return a[1] + (b[1] - a[1]) * u; } return null; }
  function shimmer(c) { if (!window.shDraw || !SDE.length || SDE[0][0] > VW) return; while (SHR.length && (st.t - SHR[0].t >= SHL || st.t < SHR[0].t)) SHR.shift(); const q = RP[RP.length - 1];
    shDraw(c, RP.map((p, i) => [p[0] - p[3] * (9.5 - 5 * i / RP.length), p[1] - 27 * p[3], p[3], p[4]]).concat([[VW + 420, -200, q[3], q[4] - 500]]), VW, VH, Math.min(DPR, 1.5, FINE), st.t, st.sq, SHR.map(r => [r.x - cam, r.y, (st.t - r.t) / SHL]));      // (the rim: the top of its rail)
    const r = SHR[SHR.length - 1], u = r ? (st.t - r.t) / 7 : 1; if (u < 1) { c.save(); c.globalCompositeOperation = 'lighter'; lampBlob(c, r.x - cam, r.y, 7, 7, '255,226,190', .34 * (1 - u)); c.restore(); } }      // the round itself, spent
  // front: what is nearer us than he is
  function raidDraw(c, front) { const R = st.raid; if (!R || mode !== 'out') return; c.save(); if (!PUFT) PUFT = pufTex();
    if (!front) { const E = gEye(); for (const q of R.D) { const p = gPt(fx(q.px), gy(q.py), E); if (p[0] > VW + 5) continue; c.fillStyle = 'rgba(10,10,16,.75)'; c.beginPath(); c.ellipse(p[0], p[1], q.s, q.s * 1.15, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(190,192,210,.4)'; c.lineWidth = .7; c.beginPath(); c.arc(p[0], p[1], q.s + .6, .4, 2.4); c.stroke(); } }
    for (const q of R.P) { if (front !== q.z < 0) continue; const [x, y, k] = raidAt(q.x, q.h, q.z), u = q.t / 58, up = 1 - Math.pow(1 - Math.min(1, q.t / 15), 3), H = (34 + 66 * up) * q.s * k * 1.4, W = (18 + 34 * up + 26 * u) * q.s * k * 1.35; c.globalAlpha = Math.min(1, q.t / 2) * (1 - u) ** 1.4 * .95; c.save(); c.translate(x + 7 * u * k, y + 3); c.scale(q.f ? -1 : 1, 1); c.drawImage(PUFT, -W / 2, -H, W, H * 1.04); c.restore();
      c.fillStyle = 'rgb(34,33,44)'; c.globalAlpha = 1; for (const [vx, vy, s] of q.c) { const X = vx * q.t, Y = vy * q.t - .075 * q.t * q.t; if (Y < 0) continue; c.fillRect(x + X * k - s * k, y - Y * k - s * k, 2 * s * k, 2 * s * k); }
      if (q.t < 4) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .8 - q.t * .18; lampBlob(c, x, y - 4, 26 * k, 15 * k, '255,206,150', .8); c.globalCompositeOperation = 'source-over'; } }
    c.globalAlpha = 1; if (!front) { c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; for (const q of R.S) { const x = q.x - cam, y = q.y - camY; if (q.f) { if (q.t < 6) lampBlob(c, x, y, 24, 24, '255,214,160', .7 * (1 - q.t / 6)); continue; } c.strokeStyle = `rgba(255,${214 - q.t * 4},${150 - q.t * 5},${(1 - q.t / 24).toFixed(2)})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - q.vx * 1.6, y - q.vy * 1.6); c.stroke(); } }
    else { c.globalCompositeOperation = 'lighter'; for (const q of R.T) { const a = q.t / 4, b = Math.min(1, a + .42), [x0, y0] = q.a, [x1, y1] = q.b; c.strokeStyle = 'rgba(255,222,176,.42)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(lerp(x0, x1, a), lerp(y0, y1, a)); c.lineTo(lerp(x0, x1, b), lerp(y0, y1, b)); c.stroke(); } if (R.fl != null && R.t - R.fl < 3) { const m = heliPt(st.heli, GUN.gun[0], GUN.gun[1]); const f = 1 - .3 * (R.t - R.fl), a = Math.atan2(R.T.length ? R.T[R.T.length - 1].b[1] - m[1] : 1, R.T.length ? R.T[R.T.length - 1].b[0] - m[0] : 2); lampBlob(c, m[0], m[1], 30, 22, '255,196,130', .5 * f); c.save(); c.translate(m[0], m[1]); c.rotate(a); lampBlob(c, 9, 0, 15, 3.4, '255,232,196', f); lampBlob(c, 2, 0, 5, 5, '255,246,226', f); c.restore(); } }
    c.restore(); }
  // ---------- the helicopter: a dark gunship patrolling over the hill, its searchlight sweeping the cut ----------
  const HALT = 240, HS = 15 * .7;      // how high it hangs over the ground under it; its size, px to the metre (it is further off than he is)
  const doorNear = () => P.x >= NEAR_DOOR || st.door.ph !== 'none';
  function heliTick() {
    const H = st.heli, B = st.beam, lo = CUT0 - 150, hi = CUT1 - 150;
    // it comes while he is among the trees (owner: "Helocopter can show up earlier when he's in trees so we can see that cool shadow effect"; it was the treeline's edge, build 697): unseen and unheard until he is a little way into the wood
    // (HELI_IN), then it flies in from the right and soon turns its light through the trunks. Among them he is in cover: the light never catches him there (onCut)
    if (!st.heliOn) { st.glare = 0; if (P.x < HELI_IN) return; st.heliOn = true; Object.assign(H, { x: cam + VW + 120, vx: 0, dir: -1, face: -1, yaw: Math.PI, lane: 1, k: 1 }); Object.assign(B, { ph: 'far', t: 0, next: 20 }); if (inWood()) Object.assign(st.gust, { ph: 'calm', t: 0, next: 620 }); /* no squall drowns the light among the trees */ }
    if (raidOn()) { heliSound(); raidTick(H, B); return; } if (st.raid) { const R = st.raid; H.ry = H.ry != null && st.door.t < 400 ? H.ry - .25 : H.ry; for (const k of ['P', 'S', 'T']) R[k].length = 0; }
    heliSound();
    let tx = H.tgt;
    if (st.raid) tx = H.door < 260 ? DOOR - 440 : CUT0 - 900;      // after he is in: over the empty doorstep, then away
    else if (st.caught) tx = P.x + 120;
    else if (inWood()) { tx = cam + VW * .74 + 70 * Math.sin(st.t * .008); H.dir = -1; }      // while he is in the wood it hangs ahead of him beyond the trees, so its light comes through the trunks toward us
    else if (gone()) { tx = cam - 900; H.dir = -1; }      // past the last boulder it leaves, to the left, and is not seen again until he has knocked
    else if (doorNear()) tx = CUT0 - 900;      // at the door it gives up its passes and hangs back far off (owner: "when he gets to door, helicopter no longer run")
    else {      // PASSES (owner: "The helicopter can go across screen then next time it goes other direction be smaller (like in the distance more)"):
      // it flies right across the picture and on out of it; out of sight it turns and takes the other lane, so each pass back is the
      // other way and at the other distance, near then far off and smaller, then near again
      tx = H.dir > 0 ? cam + VW + 420 : cam - 420;
      if ((H.dir > 0 && H.x > cam + VW + 300) || (H.dir < 0 && H.x < cam - 300)) { H.dir = -H.dir; H.lane = H.lane === 1 ? .55 : 1; H.face = H.dir; H.yaw = H.dir > 0 ? 0 : Math.PI; H.vx = 0; tx = H.dir > 0 ? cam + VW + 420 : cam - 420; }
    }
    const laneK = (st.door.ph !== 'none' || st.caught) ? 1 : H.lane; H.k += (laneK - H.k) * .05;      // chasing him or at the door it comes in near
    // it turns like a real one (owner: "can you do animation of it turning and changing direction"): to go the other way it brakes to a
    // hover, yaws round on the spot (about 2.5 s for a half turn), and only then flies on, nose first, nose dipped into its way
    const atDoor = !!st.raid && H.door < 260 && Math.abs(H.x - (DOOR - 440)) < 260;
    if (atDoor) H.face = 1;      // over the doorstep it turns its nose and light to the door
    else if (inWood()) H.face = -1;      // its nose, and its lamp, toward him
    else if (Math.abs(tx - H.x) > 40) H.face = Math.sign(tx - H.x);
    const yawTo = H.face > 0 ? 0 : Math.PI; H.yaw += clamp(yawTo - H.yaw, -.021, .021);
    const fast = st.door.ph !== 'none' ? 2.5 : gone() ? 2.2 : 1, nose = Math.cos(H.yaw), going = inWood() || nose * Math.sign(tx - H.x) > .85;
    const ax = going ? clamp((tx - H.x) * .0009 - H.vx * .03, -(inWood() ? .09 : .03) * fast, (inWood() ? .09 : .03) * fast) : -H.vx * .05;
    const vmax = (inWood() ? 3.4 : 1.9) * fast * (.55 + .45 * H.k); H.vx = clamp(H.vx + ax, -vmax, vmax); H.x += H.vx;      // further off, slower across the picture
    H.tilt += (H.vx * .06 - H.tilt) * .05; H.pit = (H.pit || 0) * .97;
    beamTick(H, B);
  }
  // THE SWEEP IN DEPTH (owner: "the light kind of swings away into the darkness far away and then toward us, lighting up everything, almost
  // blinding us and silhouetting the pilgrim, and then away back into the rainy background, and not just side to side"). The helicopter is
  // far off and the light's aim has a DEPTH, B.d: 0 far away (a small dim spot up on the far wood), .6 on the path where he walks, .85 on the
  // ground right in front of us, 1 pointing straight at us (the glare). It wanders far for a few seconds ('far'), swings toward us ('come',
  // about 2 s, its pool running down the hill and growing), blinds us a moment ('glare'), and swings back into the rain ('go'). B.lat is
  // where along the hill it aims; coming toward us it comes to where he is. B.x is the pool's place along the hill.
  const D_PATH = .6, inWood = () => !st.atTree && P.x > HELI_IN;
  function beamTick(H, B) {
    if (st.door.ph === 'shut' || st.door.ph === 'inside') { H.door++; B.lat += (DOOR - 40 + Math.sin(H.door * .05) * 60 - B.lat) * .1; B.d += (D_PATH - B.d) * .1; B.a = 1; B.x = B.lat; st.glare = 0; return; }
    if (st.caught) { B.lat += (P.x - B.lat) * .2; B.d += (D_PATH - B.d) * .2; B.a = 1; B.x = B.lat; st.glare *= .9; return; }
    B.t++;
    if (B.ph === 'far') { B.d += (.12 + .1 * Math.sin(st.t * .013) - B.d) * .04; B.lat += (clamp(H.x + Math.sin(st.t * .009) * 380, CUT0 - 300, CUT1 + 200) - B.lat) * .02;
      if (B.t > B.next && (st.atTree || inWood()) && !doorNear() && !gone() && !(st.lamp && !st.lampOut && P.x < WOOD + 1330)) { B.ph = 'come'; B.t = 0; } }
    else if ((B.ph === 'come' || B.ph === 'glare') && doorNear()) { B.ph = 'go'; B.t = 0; }
    else if (B.ph === 'come') { B.d = Math.min(1, B.d + .0065); B.lat += (P.x + 40 - B.lat) * .035; if (B.d >= 1) { B.ph = 'glare'; B.t = 0; } }
    else if (B.ph === 'glare') { if (B.t > (inWood() ? 120 : 45)) { /* held longer through the trees */ B.ph = 'go'; B.t = 0; } }
    else if (B.ph === 'go') { B.d = Math.max(.12, B.d - .011); B.lat += (H.x + Math.cos(H.yaw) * 300 - B.lat) * .02; if (B.d <= .12) { B.ph = 'far'; B.t = 0; B.next = inWood() ? 110 : 240 + Math.floor(Math.random() * 200); } }
    B.x = B.lat;
    B.a = (1 - .78 * st.sq) * (gone() ? clamp((st.heli.x - cam + 260) / 300) : 1);      // the squall's rain hides the beam
    st.glare = clamp((B.d - .8) / .2) * B.a * lampOpen();
  }
  let rotor = null;
  // the rotor: the owner's own helicopter recording (owner: "Here's helicopter sound"; build 545): a steady seamless loop made from its
  // fly-by, its blade beat lifted where a phone speaker carries it (sources/level4/heli-sound/make-loop.py, assets/sfx/l4-heli.mp3, 74 KB),
  // fetched only when Level 4 starts; louder the nearer it is, quieter on the far lane and in a squall, and panned to where it is on the
  // screen. Build 544's code-made slaps are gone; nothing plays until the recording is in.
  // A BOOT DOWN: in the wood leaves, on the hill grass, on the road packed earth, and in one of its pools water: a splash with a few drops that fall as drops do, and rings running out from it
  const SPL = [], RIP = []; let CREEK = null, creekN = null, waterAsk = false;
  const pudAt = x => Math.abs(x - CKX) < 138 ? [CKX, 0, 150, 60] : PUDS.find(q => Math.hypot((x - q[0]) / q[2], q[1] / q[3]) < .84);
  function footfall(v, big = 1) { const x = P.x + 13, q = mode === 'out' && pudAt(x); if (!q) { stepOn(st.inside && st.inside.ph === 'power' ? 'stone' : P.x > CUT0 ? 'grass' : P.x > WOOD - 120 ? 'leaves' : 'dirt', v); return; }
    if (!sfxPlay('step-splash', 4, STEP_VOL * v * 3.4 * big)) stepOn('dirt', v); RIP.push({ x, z: -3, t: 0, R: 46 * big });
    for (let i = 0; i < 9 * big; i++) { const s = Math.random() < .5 ? -1 : 1; SPL.push({ x: x + s * (4 + 7 * Math.random()), y: 0, vx: s * (.3 + 1.1 * Math.random()) + .25, vy: (1 + 1.5 * Math.random()) * Math.sqrt(big), r: .6 + .7 * Math.random() }); } }
  function waterTick() { for (let i = SPL.length - 1; i >= 0; i--) { const d = SPL[i]; d.vy -= .16; d.x += d.vx; d.y += d.vy; if (d.y < 0) { if (pudAt(d.x) && Math.random() < .4) RIP.push({ x: d.x, z: -3 + 8 * (Math.random() - .5), t: 0, R: 10 }); SPL.splice(i, 1); } } for (let i = RIP.length - 1; i >= 0; i--) if ((RIP[i].t += .022) > 1) RIP.splice(i, 1);
    // the creek is heard as he nears it and dies away behind him, to its own side
    if (!waterAsk && audio()) { waterAsk = true; const get = n => fetch('assets/sfx/' + n + '.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)); for (let i = 0; i < 4; i++) get('step-splash-' + i).then(b => { SFXB['step-splash-' + i] = b; }).catch(() => {}); get('l4-creek').then(b => { CREEK = b; }).catch(() => {}); }
    const k = mode === 'out' ? Math.exp(-(((P.x - CKX) / 430) ** 2)) : 0; if (k > .01 && CREEK && !creekN && audio()) { const g = AC.createGain(), pan = AC.createStereoPanner ? AC.createStereoPanner() : null, s = AC.createBufferSource(); g.gain.value = 0; if (pan) { g.connect(pan); pan.connect(OUT); } else g.connect(OUT); s.buffer = CREEK; s.loop = true; s.connect(g); s.start(); creekN = { g, pan, s }; }
    if (creekN) { creekN.g.gain.setTargetAtTime(.2 * k * (saying() ? .5 : 1), AC.currentTime, .25); if (creekN.pan) creekN.pan.pan.setTargetAtTime(clamp((CKX - P.x) / 700, -.6, .6), AC.currentTime, .3); if (k <= .01) waterOff(); } }
  function waterOff() { SPL.length = RIP.length = 0; if (creekN) { const n = creekN; creekN = null; n.g.gain.setTargetAtTime(0, AC.currentTime, .2); setTimeout(() => { try { n.s.stop(); n.g.disconnect(); } catch (e) {} }, 900); } }
  // on the pools: the rain's rings, small and always beginning somewhere else, and those his boots make; at the pipe the water falling from its lip. (gate3d.js draws the water itself)
  function pools(c) { if (P.x > WOOD + 900 || !GT3.gl) return; const cx = cam + VW / 2, ey = eyeY(), row = gEye()[5], at = (x, y, z) => { const k = GW.D / (GW.D + z); return [VW / 2 + (x - cx) * k, row + (ey - y) * k, k]; }, ring = (x, z, r, a, w) => { const q = at(x, 0, z), sq = .128 * q[2]; if (q[0] < -60 || q[0] > VW + 60) return; c.globalAlpha = a; c.lineWidth = w; c.beginPath(); c.ellipse(q[0], q[1], r * q[2], Math.max(.5, r * q[2] * sq * 1.25), 0, 0, 7); c.stroke(); }, h = n => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); };
    c.save(); c.strokeStyle = 'rgb(176,186,216)'; for (const [n, q] of PUDS.entries()) { if (Math.abs(q[0] - cx) > VW * .5 + q[2] + 80) continue; const N = Math.round(q[2] / 14); for (let i = 0; i < N; i++) { const u = st.t / 46 + h(n * 31 + i), m = Math.floor(u), f = u - m, a = h(m * 7.3 + i * 3.1 + n) * 6.2832, r = Math.sqrt(h(m * 3.7 + i * 9.1 + n * 5)) * .68; ring(q[0] + Math.cos(a) * r * q[2], q[1] + Math.sin(a) * r * q[3], 2 + 15 * f, .42 * (1 - f) * (1 - f), .8); } }
    for (let i = 0; i < 34; i++) { const u = st.t / 46 + h(i + 700), m = Math.floor(u), f = u - m, z = -430 + 830 * h(m * 7.3 + i * 3.1), x = ckx(z) + (h(m * 3.7 + i * 9.1) - .5) * 1.7 * ckw(z); ring(x, z, 2 + 16 * f, .3 * (1 - f) * (1 - f), .8); }      // on the creek and its ford
    for (const q of RIP) { ring(q.x, q.z, 3 + q.R * Math.sqrt(q.t), .6 * (1 - q.t) ** 1.5, 1.1); if (q.R > 20 && q.t > .12) ring(q.x, q.z, 2 + q.R * .6 * Math.sqrt(q.t - .12), .4 * (1 - q.t) ** 1.5, .9); }
    c.globalAlpha = 1; c.restore();
    // himself in the ford, upside down and dark, broken by the water
    if (Math.abs(P.x - CKX) < 260 && !st.lie) { c.save(); c.beginPath(); const L = [], R = []; for (let z = -4; z > -460; z -= 38) { const a = at(ckx(z) - ckw(z) * .93, 0, z), b = at(ckx(z) + ckw(z) * .93, 0, z); L.push(a); R.unshift(b); } L.concat(R).forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.clip(); const x = P.x - cam, y = sy(P.x) + 1, t0 = FIG_TINT, l0 = FIG_LOOK, n0 = NO_PATCH; NO_PATCH = true; FIG_LOOK = { deep: false }; FIG_TINT = [15, 17, 29];
      for (let k = 0; k < 14; k++) { const h0 = k * 9, dx = Math.sin(st.t * .06 + k * 1.3) * (.4 + k * .16); c.save(); c.beginPath(); c.rect(x - 90, y + h0, 180, 9.4); c.clip(); c.translate(dx, 2 * y - 2); c.scale(1, -1); drawChristian(x, y, P.face, .62 - .034 * k); c.restore(); } FIG_TINT = t0; FIG_LOOK = l0; NO_PATCH = n0; c.restore(); } }
  function splashes(c) { if (!SPL.length) return; c.save(); c.strokeStyle = 'rgba(196,205,230,.75)'; c.lineCap = 'round'; for (const d of SPL) { const x = d.x - cam, y = sy(P.x) + 1 - d.y; c.lineWidth = d.r * 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x - d.vx * 1.1, y + d.vy * 1.1); c.stroke(); } c.restore(); }
  let HELI_BUF = null, heliLoading = false;
  function heliLoad() { if (HELI_BUF || heliLoading || !audio()) return; heliLoading = true;
    fetch('assets/sfx/l4-heli.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { HELI_BUF = d; }).catch(() => { heliLoading = false; }); }
  function heliBed() {
    if (rotor || !HELI_BUF || !audio()) return rotor; try {
      const g = AC.createGain(); g.gain.value = 0;
      const pan = AC.createStereoPanner ? AC.createStereoPanner() : null; if (pan) { g.connect(pan); pan.connect(OUT); } else g.connect(OUT);
      const s = AC.createBufferSource(); s.buffer = HELI_BUF; s.loop = true; s.connect(g); s.start(0, Math.random() * HELI_BUF.duration);
      rotor = { g, s, pan, lfo: { stop() {} }, wh: { stop() {} } }; } catch (e) { rotor = null; }
    return rotor; }
  function heliSound(off) { heliLoad(); const r = heliBed(); if (!r) return; const d = Math.abs(st.heli.x - P.x), k = off ? 0 : (1 - .35 * st.sq) / (1 + d / 1600) * (.45 + .55 * st.heli.k);
    const rd = raidOn() ? st.raid : null, cv = rd ? clamp((rd.t + 34) / 80) * (st.door.ph === 'shut' ? 1 - .75 * clamp((st.door.t - 20) / 120) : 1) : gone() ? clamp((st.heli.x - cam + 700) / 700) : 1; r.g.gain.setTargetAtTime(rd ? .25 + .85 * cv * cv : .7 * k * cv, AC.currentTime, .15); r.s.playbackRate.setTargetAtTime(rd ? 1.34 - .22 * clamp((rd.t - 60) / 40) : 1, AC.currentTime, .12);      // screaming in: higher as it comes at him, dropping as it checks
    if (r.pan) r.pan.pan.setTargetAtTime(clamp((st.heli.x - cam - VW / 2) / (VW / 2), -1, 1) * .55, AC.currentTime, .3); }
  function heliOff() { if (rotor) { try { rotor.g.gain.setTargetAtTime(0, AC.currentTime, .2); const r = rotor; setTimeout(() => { try { r.s.stop(); r.lfo.stop(); r.wh.stop(); r.g.disconnect(); } catch (e) {} }, 800); } catch (e) {} rotor = null; } }
  // seen: standing in the pool as it crosses the path, or upright in the glare when it points at us
  // how open the lamp is to us: once the gunship flies on behind the ring wall the wall blocks its light, fading over a few metres (1 open, 0 hidden)
  function lampOpen() { if (!GUNSIL) return 1; const sx = heliPt(st.heli, GUN.lamp[0], GUN.lamp[1])[0]; return clamp((wallEdge(heliPt(st.heli, GUN.lamp[0], GUN.lamp[1])[1]) - 10 - sx) / 80, 0, 1); }
  function wallEdge(y) { if (!wallOn()) return VW + 500; for (const [x, t] of SDE) if (t <= y) return x; return VW + 500; }      // where the ring wall begins at that height
  function beamSees() { const B = st.beam; if (B.a <= .6 || lampOpen() < .5) return false; if (st.glare > .55) return true; const pl = poolOf(B.d); return Math.abs(B.d - D_PATH) < .1 && Math.abs(B.x - P.x) < pl.rx * .75; }
  // the pool's offset below the path (up on the far wood when far, down toward us when near), its size and brightness, for a depth d
  function poolOf(d) { const k = d <= D_PATH ? d / D_PATH : 0, n = d > D_PATH ? Math.min(1, (d - D_PATH) / .25) : 0, e = k * k * (3 - 2 * k);
    return d <= D_PATH ? { dy: lerp(-105, 0, e), sc: lerp(.3, 1, k), a: .3 + .7 * k, rx: 70 * lerp(.3, 1, k) } : { dy: lerp(0, 170, n), sc: lerp(1, 3.2, n), a: 1, rx: 70 * lerp(1, 3.2, n) }; }
  const onCut = () => P.x > CUT0 + 10 && P.x < CUT1 + 10;
  function seen() {
    if (st.lie) { st.lie = null; poseChange(8, true); }
    st.caught = { t: 0, to: CPS.filter(x => x < P.x - 20).pop() || TREE }; st.tries++; if (st.tries === 1) remember('wait', 'now');
    G.state = 'wait'; P.vx = 0; if (P.run) { P.run = false; } P.stand = { t: 0, st: 0 }; alarm(); clearHint('l4');
  }
  function caughtTick() {
    const c = st.caught; c.t++;
    if (c.t === 50 && quiet()) { st.quiet = 0; caption(L4_WORDS.notyet); }
    if (c.t > 70) {      // he runs back down to the trees (a story move: the child does not have to hold)
      if (P.x > c.to) walk(-1, LEN, true); else { P.x = c.to; P.run = false; P.face = 1; P.stand = { t: 0, st: 0 }; st.caught = null; G.state = 'play'; downs.clear(); keys.r = false; G.calm = G.t + 20; lieDown(); hint('l4', 'Run when the light is away. Let go to lie flat.'); }
    }
  }
  // ---------- the door ----------
  function doorTouch(sx, sy) {
    const d = st.door, x = DOOR - cam, y = GY + camY - RISE; if (Math.abs(sx - x) > 70 || sy < y - 200 || sy > y + 30) return false;
    return false;
    return false;
  }
  // THE HEAVY STEEL DOOR (owner, Dec 28 2026: "Heavy door that you can do into 3d for opening"; "Be sure to do both sides"; the pick: "Door 2"): one slab with two painted faces and a thick edge (assets/l4-doors.webp, sources/level4/door/),
  // turning on its hinge through each place's own camera, so it narrows and runs to the one vanishing point as it swings. The same door outside in the ring wall and, twice, in the room.
  let ROOMD = null, DOORI = null, DOORN = null, WALLI = null, WHOLE = null, LEAF = null, CAPI = null; function doorLoad() { if (DOORI) return; const im = DOORI = new Image(); im.onload = () => { im.ok = true; }; im.onerror = () => { DOORI = null; }; im.src = 'assets/l4-doors.webp?v=3'; WALLI = pic('assets/l4-wallflat.webp?v=2'); LEAF = pic('assets/l4-leaf.webp?v=3'); }
  const hillLoad = () => { if (!CAPI) { BOULI = pic('assets/l4-boulder.webp?v=1'); CAPI = pic('assets/l4-cap.webp?v=3'); } gt3Load(); };      // the hill, its wall and boulders: with the level's first pictures, so no jump lands on a bare slope (build 1067's fault)
  const flatLoad = () => { if (!WHOLE) { WHOLE = pic('assets/l4-ringwall.webp?v=4'); FIRI = pic('assets/l4-firbank.webp?v=1'); } };      // the flat hill and wall, only where no 3D can be drawn
  const doorAng = u => 1.45 * u * u * (3 - 2 * u);
  // THE DOOR IS ONLY THE ROUNDED, DOMED PART (owner: "The door should just be the rounded rectangle part.. the rest can be part of wall or frame"): the leaf, its dark edge (the same shape, for its thickness) and the plate it sits in, which outside
  // melts into the wall and in the room is its steel frame. LF: the leaf's place in the plate (420 x 708). Outside all is toned to the night with the wall's own colour
  const LF = [22, 20, 380, 668], LF2 = [35, 30, 352, 671], NIGHT = '#777da0'; function doorSet() { if (DOORN) return DOORN; if (!DOORI || !DOORI.ok) return null; const cutout = (x, y, w, h, tone) => { const n = mk(w, h), q = n.getContext('2d'); if (tone) firm(q, q => q.drawImage(DOORI, x, y, w, h, 0, 0, w, h)); else q.drawImage(DOORI, x, y, w, h, 0, 0, w, h); if (tone) { q.globalCompositeOperation = tone[0]; q.fillStyle = tone[1]; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-in'; q.drawImage(DOORI, x, y, w, h, 0, 0, w, h); } return n; };
    if (!LEAF || !LEAF.ok) return null;
    // the leaf, taken square out of the wall's own painting (l4-leaf.webp), so the door that swings is the one that was painted; 10 9 (John 10:9), half worn away, is painted on it
    const leaf = dark => { const n = mk(LF[2], LF[3]), q = n.getContext('2d'); q.drawImage(LEAF, 0, 0, LF[2], LF[3]); if (dark) { q.globalCompositeOperation = 'source-in'; q.fillStyle = '#14151e'; q.fillRect(0, 0, LF[2], LF[3]); } return n; };
    DOORN = { o: leaf(), i: cutout(420 + LF[0], LF[1], LF[2], LF[3]), oe: leaf(true), ie: cutout(420 + LF[0], LF[1], LF[2], LF[3], ['source-in', '#47494f']), ip: cutout(1260, 0, 420, 708), i2: cutout(2100 + LF2[0], LF2[1], LF2[2], LF2[3]), ie2: cutout(2100 + LF2[0], LF2[1], LF2[2], LF2[3], ['source-in', '#2b2622']), ip2: cutout(2520, 0, 420, 708) }; return DOORN; }
  // for the yard's side of the wall (tower3d.js, tw3GroundInit): one sheet cut from the ring wall's own painting (four plain plates brought to one tone, a rib) and its rail stood on end; and the outside of the very door he went out by (LF2), untoned: the 3D lights them
  TW3.wallPic = () => { if (!WALLI) WALLI = pic('assets/l4-wallflat.webp?v=2'); if (!WALLI.ok || !DOORI || !DOORI.ok || !CAPI || !CAPI.ok) return null; const n = mk(1024, 1024), q = n.getContext('2d'); q.fillStyle = '#24273c'; q.fillRect(0, 0, 1024, 1024);
    [[74, 148, 1.34], [296, 150, 1.3], [519, 154, 1.16], [742, 154, 1.1]].forEach(([x, w, k], i) => { const X = 8 + i * 192; q.drawImage(WALLI, x, 0, w, 1024, X - 6, 0, 188, 1024); q.globalCompositeOperation = 'color-dodge'; const v = Math.round(255 * (1 - 1 / k)); q.fillStyle = `rgb(${v},${v},${v})`; q.fillRect(X - 6, 0, 188, 1024); q.globalCompositeOperation = 'source-over'; q.fillStyle = 'rgba(16,17,28,.6)'; q.fillRect(X - 6, 0, 9, 1024); q.fillRect(X + 173, 0, 9, 1024); });      // a dark seam down each edge
    q.drawImage(WALLI, 672, 0, 32, 1024, 770, 0, 92, 1024); q.save(); q.translate(1022, 0); q.rotate(Math.PI / 2); q.drawImage(CAPI, 4, 1, 744, 44, 0, 0, 1024, 156); q.restore();
    q.globalCompositeOperation = 'saturation'; q.fillStyle = 'rgba(120,120,120,.42)'; q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'source-over'; const d = mk(512, 1024), e = d.getContext('2d'); e.drawImage(DOORI, 1680 + LF2[0], LF2[1], LF2[2], LF2[3], 0, 0, 512, 1024); e.globalCompositeOperation = 'multiply'; e.fillStyle = '#c4cbe0'; e.fillRect(0, 0, 512, 1024); WALLI = null; return [n, d]; };
  const hole = (c, x, y, w, h, L = LF, r = 66) => { const q = w / 420; c.beginPath(); c.roundRect(x + L[0] * q, y + L[1] * h / 708, L[2] * q, L[3] * h / 708, r * q); };
  // THE RING WALL IS ONE PAINTING of ship's steel (owner, Dec 28 2026: "door and lamp look like stickers on wall instead of part of it"; of four, "i like D"; "maybe paint whole wall together now and then add door with right perspective";
  // assets/l4-ringwall.webp, sources/level4/wall/whole/), painted over the game's own camera, where he stands at the door. ONE LONG WALL AT ONE ANGLE, the door in it (owner: "i want door in same orientation as rest of wall"; build 1054's
  // square corner, its door's face all but square on to us, is out: do not bring back): it comes across his path from far off on the left, over the mountain's shoulder, to close by on the right, to the one horizon at his eyes, so he walks up to a door that
  // faces him. Along it everything is reckoned flat, in units from its mark (u = 0 at WALLX, GW.z0 units beyond the path; to the right it comes nearer: GW.b, radians; fx, gy take the first design's own pixels there; the eye stands E = [along, away]
  // from the mark); the turning leaf and the room behind it are drawn there, and that flat picture is then laid in the painted doorway, column by column (lay2)
  const GW = { kx: 94.1 / 249, ky: 165.1 / 469, z: .24, b: -.98, D: 1037.5, z0: 176 }, fx = px => (px - 140) * GW.kx, FDX = fx(503) - LF[0] * 104 / 420, gy = py => GY + camY - RISE - 175 + (LF[1] + LF[3]) * 175 / 708 + (py - 1617) * GW.ky;
  const gEye = () => { const W0 = WALLX - cam - VW / 2, cb = Math.cos(GW.b), sb = Math.sin(GW.b); return [-W0 * cb - (GW.D + GW.z0) * sb, (GW.D + GW.z0) * cb - W0 * sb, W0, cb, sb, GY + camY - eyeY()]; };
  // THE EYE for all that stands on the hill (the wall, the door, the firs): at his own eye height, so it climbs with him; the wall and the trees are seen from one place and keep their places to one another as he runs (owner: "we need trees and walls to be objects that have localtiy relative to each other")
  const eyeY = () => { const v = clamp((cam - 6000) / 520), w = v * v * (3 - 2 * v), h = hAt(cam + 288); return h + (RISE - h) * w + 133; };
  const gPt = (u, y, E = gEye()) => { const k = GW.D / (GW.D + GW.z0 + u * E[4]); return [VW / 2 + (E[2] + u * E[3]) * k, E[5] + (y - E[5]) * k, k]; };      // a place on the door's face -> the picture
  const gU = (x, E) => { const q = x - VW / 2; return (q * (GW.D + GW.z0) - GW.D * E[2]) / (GW.D * E[3] - q * E[4]); };      // and back: how far along the face a column of the picture is
  const gateHole = c => { c.beginPath(); c.roundRect(fx(470), gy(1137), 327 * GW.kx, 509 * GW.ky, 17); }, deep = (c, z, E) => { const k = E[1] / (E[1] + z * 83); c.translate(E[0], E[5]); c.scale(k, k); c.translate(-E[0], -E[5]); };
  // the outline of a hole in the face, z metres into the wall, as a path in the picture
  function holePath(c, x, y, w, h, r, z) { const E = gEye(), kd = E[1] / (E[1] + z * 83); c.beginPath(); for (const [cx, cy, a] of [[x + r, y + r, Math.PI], [x + w - r, y + r, 1.5 * Math.PI], [x + w - r, y + h - r, 0], [x + r, y + h - r, .5 * Math.PI]]) for (let i = 0; i <= 6; i++) { const t = a + i * Math.PI / 12, q = gPt(E[0] + (cx + r * Math.cos(t) - E[0]) * kd, E[5] + (cy + r * Math.sin(t) - E[5]) * kd, E); c.lineTo(q[0], q[1]); } c.closePath(); }
  // one column of a picture between two slanting edges: A, B [x, top, foot] at its two sides, cut across in four, each with the slope of its own height, so nothing straight comes out rippled; o: how far each piece runs over the next
  function slant(c, im, sx, sw, A, B, o) { const w = B[0] - A[0], H = im.height / 4; for (let j = 0; j < 4; j++) { const a0 = A[1] + (A[2] - A[1]) * j / 4, b0 = B[1] + (B[2] - B[1]) * j / 4, a1 = A[1] + (A[2] - A[1]) * (j + 1) / 4, b1 = B[1] + (B[2] - B[1]) * (j + 1) / 4, sl = (b0 - a0 + b1 - a1) / 2 / w, y = (a0 + b0 - sl * w) / 2, h = (a1 - a0 + b1 - b0) / 2; if (y > VH + 60 || y + h < -60) continue; c.save(); c.transform(1, sl, 0, 1, A[0], y); c.drawImage(im, sx, j * H, sw, H, 0, 0, w + o, h + (j < 3 ? o : 0)); c.restore(); } }
  // a flat picture im (its columns from u0 to u1 along the face, its rows from y0 to y1) laid on the slanting face
  function lay2(c, im, u0, u1, y0, y1, n) { const E = gEye(), a = Math.max(-4, gPt(u0, 0, E)[0]), b = Math.min(VW + 4, gPt(u1, 0, E)[0]), w = (b - a) / n, kx = im.width / (u1 - u0); if (b <= a) return; for (let i = 0; i < n; i++) { const x = a + i * w, ua = gU(x, E), ub = gU(x + w, E), k0 = GW.D / (GW.D + GW.z0 + ua * E[4]), k1 = GW.D / (GW.D + GW.z0 + ub * E[4]), sx = clamp((ua - u0) * kx, 0, im.width - 1), sw = Math.min((ub - ua) * kx + .6, im.width - sx);
      slant(c, im, sx, sw, [x, E[5] + (y0 - E[5]) * k0, E[5] + (y1 - E[5]) * k0], [x + w, E[5] + (y0 - E[5]) * k1, E[5] + (y1 - E[5]) * k1], i < n - 1 ? .5 : 0); } }
  let DWC = null;      // what is seen through the doorway, flat, before it is laid in it
  function doorway(c) { const d = st.door; if (d.open <= 0 && d.hatch <= 0) return; /* shut, it is the painting's own */ const q = Math.min(3, DPR * 1.15), u0 = fx(470) - 4, y0 = gy(1137) - 4, w = 327 * GW.kx + 8, h = 509 * GW.ky + 8, W = Math.ceil(w * q), HH = Math.ceil(h * q), E = gEye(), ey = E[5], top = GY + camY - RISE, dw = 104, dh = 175, dx = FDX, q4 = dw / 420, ang = doorAng(d.open), N = doorSet(), hx = dx + LF[0] * q4, hb = top - dh + (LF[1] + LF[3]) * dh / 708, lw = LF[2] * q4, lh = LF[3] * dh / 708;
    if (!DWC || DWC.width !== W || DWC.height !== HH) { DWC = mk(W, HH); DWC.key = ''; } const key = [cam.toFixed(1), camY.toFixed(1), d.open, d.hatch, !!N, !!(ROOMD && ROOMD.ok), !!KEEP].join(); if (DWC.key === key) { lay2(c, DWC, u0, u0 + w, y0, y0 + h, 14); return; } DWC.key = key;      /* drawn again only when something in it has moved */ const g = DWC.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, HH); g.save(); g.setTransform(W / w, 0, 0, HH / h, -u0 * W / w, -y0 * HH / h);
    deep(g, GW.z, E);
    hole(g, dx, top - dh, dw, dh, LF, 79); g.clip(); if (ang > 0) { g.fillStyle = '#10111a'; g.fillRect(dx, top - dh, dw, dh); }
    if (ang > 0) { const bk = E[1] / (E[1] + 2.3 * 83), yf = ey + (top + 5 - ey) * bk, In = x => E[0] + (x - E[0]) * bk;      // the warm room: its boards 2.3 m in, and a true floor running back to them (owner: "doormans feet seem to float": there had been only boards behind him)
      if (ROOMD && ROOMD.ok) { g.drawImage(ROOMD, 0, 0, ROOMD.width, ROOMD.height, dx, top - dh, dw, yf - top + dh); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#8a6246'; g.fillRect(dx, top - dh, dw, yf - top + dh); g.globalCompositeOperation = 'source-over'; }
      const fg = g.createLinearGradient(0, yf, 0, hb); fg.addColorStop(0, '#2f1d12'); fg.addColorStop(.25, '#4a2f1c'); fg.addColorStop(1, '#6d482b'); g.fillStyle = fg; g.fillRect(dx, yf, dw, hb - yf + 8); g.lineWidth = .7; g.strokeStyle = 'rgba(24,13,7,.6)'; g.beginPath(); for (let i = -4; i < 14; i++) { const x = dx + i * 15; g.moveTo(In(x), yf); g.lineTo(x, hb); g.lineTo(x + (x - In(x)) * .4, hb + (hb - yf) * .4); } g.stroke(); g.fillStyle = 'rgba(22,12,7,.75)'; g.fillRect(dx, yf - 3.2, dw, 3.4); g.fillStyle = 'rgba(196,132,78,.28)'; g.fillRect(dx, yf - 4.2, dw, 1);      // its skirting board
      const og = g.createLinearGradient(dx, 0, dx + dw, 0); og.addColorStop(0, 'rgba(255,170,90,.1)'); og.addColorStop(1, 'rgba(255,170,90,.26)'); g.fillStyle = og; g.fillRect(dx, top - dh, dw, dh); }
    if (N && ang > 0) slab(g, (x, y, z) => { const k = E[1] / (E[1] + z * 83); return [E[0] + (hx + lw + x * 83 - E[0]) * k, ey + (hb - ey - y * 83) * k]; }, lw / 83, lh / 83, -1, 1, ang, .12, N.o, N.i, N.oe);      // hinged at its near side, so it swings away behind the wall and leaves the way in clear
    if (ang < .06 && d.hatch > 0) { const sx = dx + 149 * q4, sy = top - dh + 178 * dh / 708, sw = 123 * q4, sh = 33 * dh / 708; g.fillStyle = `rgba(255,200,130,${(.3 + .6 * d.hatch).toFixed(3)})`; g.fillRect(sx, sy, sw * d.hatch, sh); if (d.hatch > .6 && KEEP) { g.beginPath(); g.rect(sx, sy, sw, sh); g.clip(); keeper(g, 0, sx + 20, sy + 142, -1, false); } }
    g.restore(); lay2(c, DWC, u0, u0 + w, y0, y0 + h, 14); }
  // THE WALL IS A SOLID THING, A RING ROUND THE HILLTOP (owner: "the wall doesn't look like an object and it seems to shift as we run ... the wall should come down and curve right out of sight and not left into trees and hill side"): from the door
  // it runs straight a little way, then bends round to the right (RW: straight for S0, then a curve of radius R, units), coming down with the hill (dropAt), and passes out of sight behind itself. ringPt(s): the place s units along it from its mark,
  // to the left: [along his path from the mark, units beyond the path, how far it has turned]. TOPH: its height. Do not bring back the wall running off to the left into the trees, whole, stepped or straight.
  const TOPH = 500, BAY = 196, BAY0 = 16, RW = { S0: 215, R: 2500 }, REST = { W0: 196, ey: 295.5, w: 960, h: 535.8 }; let SDE = [], RP = null, FT = [];
  const dropAt = s => { const q = Math.max(0, s - RW.S0 * .7) / 83; const v = 83 * .36 * q * (q / (q + 3)); return 420 * (1 - Math.exp(-v / 420)); };
  // the ground at the wall's foot falls away sooner and more evenly than the wall's own lines, so the slope up to it is one easy grade and no second hump (owner: "that second section of curve grass underfoot looks a little strange ... slightly more graded")
  const groundAt = s => { const q = Math.max(0, s) / 83; return 83 * .43 * q * (q / (q + 2.2)); };
  const ringPt = s => { const a0 = Math.PI + GW.b, l = Math.min(s, RW.S0), f = Math.max(0, s - RW.S0) / RW.R, x = BAY0 * Math.cos(GW.b) + l * Math.cos(a0) + RW.R * (Math.sin(a0) - Math.sin(a0 - f)), z = GW.z0 + BAY0 * Math.sin(GW.b) + l * Math.sin(a0) + RW.R * (Math.cos(a0 - f) - Math.cos(a0)); return [x, z, f]; };
  // its two faces to us this frame: RP, from its outline at the left to the mark: [screen x, top, foot, scale, s, turned]
  function ringSee(E) { RP = []; const base = GY + camY - RISE; const put = s => { const [X, Z, f] = ringPt(s), k = GW.D / (GW.D + Z), d = dropAt(s); return [VW / 2 + (E[2] + X) * k, E[5] + (base - TOPH + d - E[5]) * k, E[5] + (base + groundAt(s) - E[5]) * k, k, s, f]; }; let xl = 1e9, sl = 0, st0 = 0; for (let s = 0; s < 4600; s += st0) { const q = put(s); if (q[0] >= xl) break; xl = q[0]; sl = s; RP.push(q); st0 = s < 900 ? 28 : 56; }
    let a = Math.max(0, sl - st0), b = sl + st0; for (let i = 0; i < 22; i++) { const m = a + (b - a) / 3, n = b - (b - a) / 3; if (put(m)[0] < put(n)[0]) b = n; else a = m; } const e = put((a + b) / 2); while (RP.length > 1 && RP[RP.length - 1][4] >= e[4]) RP.pop(); RP.push(e);      // its outline found exactly, so it never trembles as the eye moves
    RP.reverse(); }
  // The painting (l4-ringwall.webp) was made of the wall unrolled flat, from the camera REST: each place on the wall takes its own column of it, at its own size here; past the seventh bay its middle bays over again
  function ringWall(c, E) { const sc = WHOLE.width / REST.w, kr = u => GW.D / (GW.D + GW.z0 + u * E[4]), xr = u => 480 + (REST.W0 + u * E[3]) * kr(u), base = GY + camY - RISE, up = RISE + 133 - eyeY(), TF = c.getTransform(), px = x => (Math.round(x * TF.a + TF.e) - TF.e) / TF.a; ringSee(E); SDE = []; FT = [];
    // the door's face to the right of the mark, as flat points too
    const D = []; for (let u = BAY0; u <= 430; u += 18) { const [x, , k] = gPt(u, 0, E); D.push([x, E[5] + (base - TOPH - E[5]) * k, E[5] + (base - E[5]) * k, k, -u, 0]); } const all = RP.concat(D.slice(1)); if (all.length < 2 || all[0][0] > VW + 4) return;
    for (const q of RP) { SDE.push([q[0], q[1], q[2]]); FT.push([q[0], q[2]]); } SDE.push([VW + 420, -200, base + 60]);
    c.save(); c.beginPath(); all.forEach(q => c.lineTo(q[0], q[1])); for (let i = all.length - 1; i >= 0; i--) c.lineTo(all[i][0], all[i][2] + 40 * all[i][3]); c.clip();
    c.fillStyle = '#1b2134'; c.fillRect(all[0][0], all[0][1], VW + 20 - all[0][0], VH);      // the steel goes on down behind the grass
    for (let i = 0; i + 1 < all.length; i++) { const A = all[i], B = all[i + 1], x0 = px(A[0]), x1 = px(B[0]); if (x1 <= x0 || x1 < -2 || x0 > VW + 2) continue; let ua = i + 1 < RP.length ? BAY0 - A[4] : -A[4], ub = i + 1 < RP.length ? BAY0 - B[4] : -B[4]; if (i === RP.length - 1) ua = BAY0; const n = Math.floor((BAY0 - (ua + ub) / 2) / BAY) + 1, m = n <= 7 ? n : 3 + (n * 5 + (n >> 2)) % 5, src = BAY * (n - m), sa = ua + src, sb = ub + src;
      const ks = kr((sa + sb) / 2), k = (A[3] + B[3]) / 2, q = k / ks, a = clamp(xr(sa) * sc, 0, WHOLE.width - 1), b = clamp(xr(sb) * sc, a + .5, WHOLE.width), oa = (dropAt(i + 1 < RP.length ? A[4] : 0) - up) * A[3], ob = (dropAt(i + 1 < RP.length ? B[4] : 0) - up) * B[3];
      c.save(); c.transform(1, (ob - oa) / (x1 - x0), 0, 1, x0, E[5] - REST.ey * q + oa); c.drawImage(WHOLE, a, 0, b - a, WHOLE.height, 0, 0, x1 - x0, REST.h * q); c.restore(); }
    // its roundness: turning from us it goes dark, and into the rain with distance
    const x0 = all[0][0], xm = RP[RP.length - 1][0]; if (xm - x0 > 2) { const g = c.createLinearGradient(x0, 0, xm, 0); for (let i = 0; i < RP.length; i += 4) { const q = RP[i], f = clamp(q[5] / .5), m = 1 - Math.exp(-Math.max(0, 1 / q[3] - 1.3) / 1.5); g.addColorStop(clamp((q[0] - x0) / (xm - x0)), `rgba(${12 + 36 * m | 0},${14 + 39 * m | 0},${26 + 54 * m | 0},${(.4 * f * (1 - m) + .55 * m).toFixed(3)})`); } c.fillStyle = g; c.fillRect(x0 - 2, -20, xm - x0 + 2, VH + 40); }
    // its top rail, painted (l4-cap.webp: a riveted steel bar cut from the wall's own first painting; owner: "the top of wall look generated... can we paint that too"), laid round the top in its true lengths, throwing a soft shade on the plates beneath
    const shade = (d0, d1, a) => { c.fillStyle = `rgba(7,8,14,${a})`; c.beginPath(); all.forEach(q => c.lineTo(q[0], q[1] + d0 * q[3])); for (let i = all.length - 1; i >= 0; i--) c.lineTo(all[i][0], all[i][1] + d1 * all[i][3]); c.fill(); }; for (let i = 0; i < 9; i++) shade(18, 24 + i * 4.5, .085); c.fillStyle = '#2a2f45'; c.beginPath(); all.forEach(q => c.lineTo(q[0], q[1])); for (let i = all.length - 1; i >= 0; i--) c.lineTo(all[i][0], all[i][1] + 20 * all[i][3]); c.fill();
    if (CAPI && CAPI.ok) for (let i = 0; i + 1 < all.length; i++) { const A = all[i], B = all[i + 1], x0 = px(A[0]), x1 = px(B[0]); if (x1 <= x0 || x1 < -2 || x0 > VW + 2 || A[1] < -60 && B[1] < -60) continue; const L = 360, a0 = ((-A[4] + 9 * L) % L) / L * 752, dl = Math.min(752 - a0, Math.max(.6, (A[4] - B[4]) / L * 752)), h = 22 * (A[3] + B[3]) / 2; c.save(); c.transform(1, (B[1] - A[1]) / (x1 - x0), 0, 1, x0, A[1] - 1.5 * A[3]); c.drawImage(CAPI, a0, 0, dl, 46, 0, 0, x1 - x0 + .4, h); c.restore(); }
    { const g = c.createLinearGradient(x0, 0, xm, 0); g.addColorStop(0, 'rgba(38,43,66,.5)'); g.addColorStop(1, 'rgba(38,43,66,0)'); c.fillStyle = g; c.beginPath(); all.forEach(q => c.lineTo(q[0], q[1])); for (let i = all.length - 1; i >= 0; i--) c.lineTo(all[i][0], all[i][1] + 21 * all[i][3]); c.fill(); }
    { const q = all[0], g = c.createLinearGradient(q[0], 0, q[0] + 9, 0); g.addColorStop(0, 'rgba(128,138,178,.2)'); g.addColorStop(.25, 'rgba(96,106,146,.1)'); g.addColorStop(1, 'rgba(96,106,146,0)'); c.fillStyle = g; c.fillRect(q[0], q[1], 9, VH); }
    c.restore(); }
  // THE FOREST ON THE HILL is the painted one the owner liked (owner: "can you paint a bunch of tree like that layer you had there before (instead of a mish mash of lots of diff trees)"; assets/l4-firbank.webp, sources/level4/hills/bake-firbank.py), stood on
  // the hill's back as solid ranks (BANKS), each fixed in its own place: d metres beyond the path, h metres its tallest fir, f metres the ground there has fallen away, u0 where in the painting it begins, its tone; seen through the wall's own eye, so forest
  // and wall keep their places to each other as he runs. Their feet are below the brow. Do not bring back single trees of many kinds here
  const BANKS = [[58, 17, 7.5, 900, '#262a42', .62], [27, 12.5, 4.6, 0, '#181a2a', 0]]; let FIRI = null, FIRT = null; 
  // the model, as the level's camera sees it (gate3d.js); false: not to be had, or not yet
  // THE OPENING ROAD'S WATER (owner, Dec 29 2026: "Add the splashes and the creek under the road", then of the creek in its pipe: "isn't built in enough, kinda tacked in", "Need beauty cohesion, reason"): pools lying on the road [x, z, half length, half width], and one creek that comes down from under the light, winds through the meadow (ckx: its middle, ckw: half its width, both the same as in gate3d.js) and runs over the road at CKX in a shallow ford he wades: the light on the hill is laid down it to his feet
  const PUDS = [[-40, 40, 120, 17], [455, -6, 124, 23], [610, 52, 86, 14], [770, -66, 130, 17], [885, 2, 92, 18], [1560, -8, 118, 21], [1730, -64, 116, 16], [1935, 4, 112, 21], [2110, 46, 86, 14], [2235, -6, 80, 17], [170, -62, 110, 16]];
  const CKX = 1230, ckx = z => CKX + .42 * Math.max(0, z) + 105 * Math.sin(Math.max(0, z) * .0068) - .16 * Math.min(0, z), ckw = z => z > 0 ? 46 + 104 * Math.exp(-z * z / 26000) + .012 * z : 150 - .34 * z;
  const G3 = { pud: PUDS, ck: CKX, ckx, ckw, bx: 0, ring: ringM, smax: 4700, H: hillH, BAY, BAY0, xr: -1500, xw: WOOD - 620, fern: [[1250, 640], [640, 300], [300, 44], [-150, -470]], x0: CUT0 - 600, x1: WALLX + 620, lamp: null };
  // the lights that fall on it and what stands in their way: S the searchlight where the gunship truly is (LZ units beyond the path) and its glare; O the pool where its beam lands; Q the moon, in its place in the sky, faint, only while the searchlight is away (one light at a time); H himself, in the gate's lamp
  const LZ = 2600; let RINGC = null; function hillLights(E) { if (!RINGC) { const a0 = Math.PI + GW.b, q = ringPt(RW.S0); RINGC = [WALLX + q[0] + RW.R * Math.sin(a0), q[1] - RW.R * Math.cos(a0), RW.R, RISE + TOPH - 20]; }
    const cx = cam + VW / 2, eye = eyeY(), row = E[5], k = GW.D / (GW.D + LZ), B = st.beam, on = st.heliOn && GUNSIL && B.a > .03, [lx, ly] = on ? heliPt(st.heli, GUN.lamp[0], GUN.lamp[1]) : [0, 0], op = on ? B.a * lampOpen() * (doorNear() ? 1 - clamp((P.x - NEAR_DOOR) / 70) : 1) : 0, F = [];
    for (const [nx, w] of NEARS) if (nx > cam - 420 && nx < cam + VW + 420) F.push([nx, 0, w * .46]); for (let bi = BACKS.length - 1; bi >= 0; bi--) { const [x, d, H] = BACKS[bi];      /* the nearest first: there is room for twenty-four */ const kq = FL / (FL / TM + d), Z = d * TM, k3 = GW.D / (GW.D + Z), X = cx + (x - cx) / TM * kq / k3; if (X > cam - 420 && X < cam + VW + 420 && F.length < 24) F.push([X, Z, .0135 * H * kq / k3]); }
    const f = new Float32Array(72); F.forEach((q, i) => i < 24 && f.set(q, i * 3)); const b = new Float32Array(4); CPS.slice(1).forEach((x, i) => { b[i * 2] = x + 46; b[i * 2 + 1] = hAt(x + 46); });
    G3.li = { S: [cx + (lx - VW / 2) / k, eye + (row - ly) / k, LZ, on ? st.glare : 0], O: [B.x, 300, on ? op * clamp(B.d * 1.2) * .8 : 0, 0], Q: [-1390, 1700, 8000, .3], R: RINGC, J: [P.x - 8, hAt(P.x), 62, st.lie && st.lie.k !== 'up' ? 20 : 0], H: [P.x, st.lie || st.door.pf > 6 ? 0 : lampG()], B: b, F: f, E: st.lamp && st.lamp.on > .02 ? [P.x + 16, hAt(P.x) + 58, -6, .9 * st.lamp.on * (1 - st.glare)] : [0, 0, 0, 0] }; }
  // how finely the model is drawn: as fine as the screen up to twice, and less, a step at a time, on a phone that cannot keep up (a second and a half slower than 40 pictures a second)
  let FINE = 2, slowN = 0, lastT = 0; const pace = () => { const t = performance.now(), d = t - lastT; lastT = t; if (navigator.webdriver || d > 250) return; slowN = Math.max(0, slowN + (d > 25 ? 1 : -2)); if (slowN > 60 && FINE > 1.2) { FINE -= .35; slowN = 0; } };
  function hill3(c, part = 0, ferns = false) { if (GT3.bad) { flatLoad(); return false; } if (!G3.lamp) { const u = fx(632), n = 30; G3.lamp = [WALLX + u * Math.cos(GW.b) + n * Math.sin(GW.b), RISE + 206, GW.z0 + u * Math.sin(GW.b) - n * Math.cos(GW.b)]; } const E = gEye(); G3.bx = lightX(); if (part !== 2 || !G3.li) hillLights(E); return gt3Draw(c, G3, cam + VW / 2, eyeY(), E[5], GW.D, VW, VH, Math.min(DPR, FINE), st.t / 60, st.sq, part, ferns); }
  function hillFirs(c) { if (!GT3.bad) return; if (!FIRI || !FIRI.ok || P.x < WOOD + 1400) return; const E = gEye(); if (!FIRT) FIRT = BANKS.map(([, , , , col, a]) => { if (!a) return FIRI; const n = mk(FIRI.width >> 1, FIRI.height >> 1), g = n.getContext('2d'); g.drawImage(FIRI, 0, 0, n.width, n.height); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, n.width, n.height); return n; });
    BANKS.forEach(([d, h, f, u0], i) => { const T = FIRT[i], k = GW.D / (GW.D + d * 83), q = h * 83 * k / (FIRI.height * .86), wpx = FIRI.width * q, W = X => VW / 2 + (X - cam - VW / 2) * k, X0 = CUT0 - 700, row = X => E[5] + (GY + camY - hAt(clamp(X, CUT0, CUT1)) + f * 83 - E[5]) * k + 3, st4 = 24, sc = T.width / wpx, H4 = FIRI.height * q, sway = .5 + st.sq;
      const x0 = Math.max(-4, W(X0)); for (let x = x0; x < VW + 4; x += st4) { const Xa = cam + VW / 2 + (x - VW / 2) / k, Xb = Xa + st4 / k, u = ((x - W(X0)) + u0 * q) % wpx, w1 = Math.min(st4, wpx - u), ya = row(Xa), sl = (row(Xb) - ya) / st4, ln = -.02 * sway * (1 + .6 * Math.sin(st.t * .035 + Xa * .004)) - .02 * st.sq; c.save(); c.transform(1, sl, ln, 1, x, ya); c.drawImage(T, u * sc, 0, w1 * sc, T.height, 0, -H4, w1 + .6, H4); if (w1 < st4) c.drawImage(T, 0, 0, (st4 - w1) * sc, T.height, w1, -H4, st4 - w1 + .6, H4); c.restore(); }
      // under them the slope they stand on, dark, down behind the brow
      c.fillStyle = i ? '#12141f' : '#1c1f31'; c.beginPath(); for (let x = x0; x <= VW + 28; x += st4) c.lineTo(x, row(cam + VW / 2 + (x - VW / 2) / k) - 2); c.lineTo(VW + 28, VH + 4); c.lineTo(x0, VH + 4); c.fill(); }); }
  // P(x, y, z): metres along the wall from the hinge, up, and away behind the wall -> the screen; w, h the slab; dir: which way it lies from its hinge; away: 1 opens from us, -1 toward us; th its thickness; F, B its two faces, E its edge
  function slab(c, P, w, h, dir, away, a, th, F, B, E) { const sn = Math.sin(a), cs = Math.cos(a), at = (s, t, y) => P(dir * (s * cs - away * sn * t), y, away * s * sn + cs * t), front = (at(w, 0, 1)[0] - at(0, 0, 1)[0]) * dir > 0, N = a < .01 ? 1 : 64;
    const TF = c.getTransform(), px = v => (Math.round(v * TF.a + TF.e) - TF.e) / TF.a;      // its columns meet on whole pixels, or fine stripes show
    const face = (G, t) => { const left = at(w, t, 1)[0] < at(0, t, 1)[0]; for (let i = 0; i < N; i++) { const p = at(w * i / N, t, h), q = at(w * (i + 1) / N, t, h), b = at(w * (i + .5) / N, t, 0), m = (p[1] + q[1]) / 2, x0 = px(Math.min(p[0], q[0])), x1 = px(Math.max(p[0], q[0])), u = left ? 1 - (i + 1) / N : i / N; c.drawImage(G, u * G.width, 0, G.width / N, G.height, x0, m, x1 - x0, b[1] - m); } };
    if (N > 1) for (let k = 7; k > 0; k--) face(E, (front ? k : 7 - k) / 7 * th);
    face(front ? F : B, front ? 0 : th); if (a > .01) { c.save(); c.globalAlpha = .5 * sn; face(E, front ? 0 : th); c.restore(); } }
  // its latch giving, and its weight coming home: a dull steel thud with a short ring (its body over 400 Hz, for a phone's speaker)
  let CLK = null; function doorClunk(k) { if (!audio()) return; if (!CLK) { const R = AC.sampleRate, n = R * .7 | 0; CLK = AC.createBuffer(1, n, R); const o = CLK.getChannelData(0); let lp = 0; for (let i = 0; i < n; i++) { const t = i / R; lp += ((Math.random() * 2 - 1) - lp) * .11; let v = lp * 2.2 * Math.exp(-t * 34); for (const [f, a, d] of [[96, .7, 16], [417, .3, 13], [563, .17, 11], [881, .08, 15]]) v += a * Math.sin(6.2832 * f * t) * Math.exp(-t * d); o[i] = v * Math.min(1, t * 900) * .6; } } fxPlay(CLK, 0, .5 * k, .3); }
  function doorTick() {
    const d = st.door; d.t++;
    // ONE QUICK BEAT (owner, Dec 30 2026: "the shooting should happen pretty quick not progrsss over a period"): he knocks, knocks again, the hatch opens and he is asked who he is; "Quick", and at once the dust comes kicking from left to right, before any helicopter is seen; it reaches the wall and rings on it as he is pulled in, and the door slams with the last rounds on its face
    if (d.ph === 'wait1') { if (d.t === 1) { raidLoad(); gunLoad(); Object.assign(st.gust, { ph: 'calm', t: 0, next: 3000 }); } if (d.t === 24) { d.knocks = 1; knockDoor(1); } if (d.t === 78) { d.knocks = 2; knockDoor(1.4); } if (d.t > 120 && (!saying() || d.t > 360)) { d.ph = 'hatch'; d.t = 0; } }
    if (d.ph === 'hatch') { d.hatch = Math.min(1, d.hatch + .08); if (d.t === 16) talk(L4_WORDS.hatch.slice(0, 2), () => { d.ph = 'open'; d.t = 0; d.pf = 0; d.v = 0; talk(L4_WORDS.hatch.slice(2), () => { G.state = 'wait'; if (!st.raid) raidStart(); }); }); }      // the keeper's hand is on his jacket and "Quick" is said; then it breaks out
    if (d.ph === 'open' && d.t === 230 && !st.raid) raidStart();
    if (d.t === 1) { if (d.ph === 'shut') { roomLoad(); keepFilm(2); } else { doorLoad(); eggLoad(); if (!ROOMD) ROOMD = pic('assets/l4-doorroom.webp?v=1'); pullLoad(); BKS = []; } }      /* the room itself waits until the door is shut on him: at the door only what is seen through it */ if (d.ph === 'open') { if (d.t === 2) doorClunk(.5); d.open = Math.min(1, d.open + .05);      // HE IS DRAWN IN: one film of the two of them (pull, below): the keeper reaches out, takes hold of his jacket and steps back, and he is drawn in after
      if (d.t > 8 && (PULLK || PULLX)) { if (d.pf >= PULL.grip && !(st.raid && st.raid.t > 15) && d.t < 260) d.v = 0; else if (d.pf < PULL.grip) { d.pf += d.pf < 1 ? 1 : 1.35; d.v = 0; } else {      // his hand is on the jacket: one strong pull, and he comes with it, slow for a blink and then fast, by his own long strides
        d.v = Math.min(PULL.fast, d.v + .28); const x0 = P.x; stride(d.v); d.pf = Math.min(PULL.k.p.length - 1, d.pf + (P.x - x0) * .32); if (P.x > STAND + 205) { d.ph = 'shut'; d.t = 0; d.fade = 1; P.vx = 0; P.sp = null; P.stand = { t: 0, st: 0 }; } } } }
    if (d.ph === 'shut') { if (d.t === 60) pullFree(); if (d.open > 0 && d.open <= .15) { doorClunk(1.9); raidPlay('l4-hit', 4, .6); } d.open = Math.max(0, d.open - .15); d.hatch = Math.max(0, d.hatch - .08); }
    if (d.ph === 'shut') heroTick.col = 4;      // out of sight, he takes his own colours for indoors
    if (d.ph === 'shut' && (d.t > 900 || d.t > 120 && ROOMI && ROOMI.ok && THI && THI.ok)) { d.ph = 'inside'; veil(() => goInside()); }      // the helicopter's light sweeps the empty doorstep, then it goes
  }
  // ---------- inside the gate ----------
  function goInside(past) {      // past: a jump beyond the room
    roomLoad(); keepFilm(2); keepFree([3, 4]); pullFree(); ROOMD = null; heroTick.col = 4;
    mode = 'in'; roomX = 0; cam = 0; camY = 0; DWC = null; st.inside = { ph: 'talk', t: 0, room: true, pose: 0 }; P.x = IN_START; P.face = 1; P.run = false; P.crouch = null; st.lie = null; P.stand = { t: 0, st: 0 }; P.vx = 0; st.door.fade = 0; heliOff(); if (window.shFree) shFree();
    G.state = 'wait'; windSet(.06, false); tw3Load(); BKS = []; gt3Free(); he3Free(); FIRI = FIRT = null; BARKI = BARKN = RAMI = RAMS = BTMP = null; LIM = null; LYA = 0; DRP.length = 0; GUP.length = 0; SHC = null;      /* what is outside is let go once he is in */
    if (past !== true) setTimeout(() => L.on && talk(L4_WORDS.inside, () => talk(L4_WORDS.sent, () => { L.asking = 'sent'; G.state = 'wait'; offer('l4', 'A man named Phillip.', 'The light.', '(show the slip)'); })), 500);
  }
  function afterSent() {
    talk(L4_WORDS.alone, () => {
      if (l3Way() === 'car') st.inside.pose = 2, talk(L4_WORDS.ash, () => { L.asking = 'ash'; G.state = 'wait'; offer('l4', 'I went to the mountain.', '(say nothing)'); });
      else { st.inside.pose = 2; talk(L4_WORDS.noash, () => { st.inside.pose = 0; talk(L4_WORDS.welcome, toTower); }); }
    });
  }
  // out of the room's far door: a short dark, then the yard, the keeper already there before him
  function goYard() { roomFree(); keepFree([2]); keepFilm(3); keepFilm(4); BOOKC = null; const I = st.inside; Object.assign(I, { ph: 'walk', room: false, pose: 0, t: 0, lv: 0 }); P.x = 190; P.face = 1; P.vx = 0; P.stand = { t: 0, st: 0 }; I.s = yardView(I); I.v = [0, 0, 0, 0, 0]; G.state = 'play'; G.calm = 0; windSet(.4, false); }
  function toTower() { keepFilm(3); keepFilm(4); st.inside.ph = 'out'; st.inside.pose = 0; G.state = 'play'; G.calm = 0; hint('l4', 'Touch things to look at them. Hold to walk on.'); }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    const i = home === true ? 0 : home === false ? 1 : 2;
    if (kind === 'sent') { remember('sent', ['phillip', 'light', 'slip'][i]); talk(L4_WORDS.sentAns[i], afterSent); }
    else if (kind === 'ash') { remember('told', i === 0 ? 'yes' : 'no'); st.inside.pose = 0; talk(L4_WORDS.ashAns[i].concat(L4_WORDS.welcome), toTower); }
  }
  function insideTick(want) {
    const I = st.inside; I.t++;
    if (I.room && I.t === 78) doorClunk(.8);
    if (!I.room && I.ph !== 'power') { const v = yardView(I); for (let i = 0; i < 5; i++) { I.v[i] += (v[i] - I.s[i]) * .00042 - I.v[i] * .041; I.s[i] += I.v[i]; } }      // a heavy camera: it starts and stops softly
    if (I.ph === 'out') { if (I.big) want = false; walk(want ? 1 : 0, ROOM_OUT, false); if (want) clearHint('l4'); if (P.x >= ROOM_OUT - 1) { I.ph = 'leave'; I.lv = st.t; doorClunk(.5); G.state = 'wait'; P.vx = 0; P.stand = { t: 0, st: 0 }; } }
    else if (I.ph === 'leave') { if (!I.gone && st.t - I.lv > 34) { I.gone = true; veil(goYard); } }
    else if (I.ph === 'walk') { walk(want ? 1 : 0, IN_TOWER, false); if (want) clearHint('l4'); if (P.x >= IN_TOWER - 1) { I.ph = 'light'; G.state = 'wait'; P.stand = { t: 0, st: 0 }; P.vx = 0;
      I.pose = 4; talk(L4_WORDS.light, () => { I.ph = 'pack'; I.pose = 0; talk(L4_WORDS.pack, () => { I.pose = 3; talk(L4_WORDS.road, () => { I.ph = 'go'; G.state = 'play'; G.calm = 0; }); }); }); } }
    else if (I.ph === 'go') { hutTick(); walk(want ? 1 : 0, IN_LEN - 40, false); if (P.x >= IN_END) finish(); }
    else if (I.ph === 'power') POW.tick();
    else if (I.ph !== 'end') { walk(0, IN_LEN, false); }
  }
  // ---------- THE POWER ROOM UNDER THE TOWER (owner, Dec 30 2026: "can we make power room at base of tower explorable"; power3d.js): a touch on the hut's door, once the keeper has said farewell, takes him down; he may walk on by. The yard and the tower stay as they are ----------
  const HUT = (() => { const c = Math.cos(TW3.YAW), s = Math.sin(TW3.YAW), o = (x, y) => [x * c - y * s, x * s + y * c]; return { l: o(-1.8, -2.15), r: o(-.22, -2.15), x: TX + o(-1.01, -2.15)[0] * 83 }; })(), hutBy = () => Math.abs(P.x - HUT.x) < 260;
  function hutTick() { const I = st.inside; if (P.x > HUT.x - 330 && P.x < HUT.x + 260) pw3Load(); else if (PW3.im && P.x > HUT.x + 420) pw3Free(); if (!I.hutH && Math.abs(P.x - HUT.x) < 150) { I.hutH = st.t; hint('l4', 'Touch the door to look inside.'); } if (I.hutH && I.hutH > 0 && (P.x > HUT.x + 240 || st.t - I.hutH > 900)) { clearHint('l4'); I.hutH = -1; } }
  function hutTouch(sx, sy) { const I = st.inside; if (I.ph !== 'go' || !hutBy() || I.down) return; const W = lookFrom(I), a = W.at(TX + HUT.l[0] * TM, 2.95, TD + HUT.l[1]), b = W.at(TX + HUT.r[0] * TM, 0, TD + HUT.r[1]); if (sx < a[0] - 8 || sx > b[0] + 8 || sy < a[1] - 6 || sy > b[1] + 10) return; I.down = true; clearHint('l4'); I.hutH = -1; G.state = 'wait'; P.vx = 0; P.stand = { t: 0, st: 0 }; doorClunk(.6); veil(goDown); }
  function goDown() { const I = st.inside; if (!L.on || !I) return; I.ph = 'power'; I.down = false; windSet(.06, false); POW.enter({ walk, clunk: doorClunk, out: () => { I.ph = 'go'; I.s = yardView(I); I.v = [0, 0, 0, 0, 0]; G.state = 'play'; G.calm = G.t + 14; windSet(.4, false); } }); }
  function finish() {
    pw3Free(); st.inside.ph = 'end'; G.state = 'end'; G.ended = false;
    const c = document.getElementById('endc'); c.querySelector('h1').textContent = 'The gate';
    const ps = c.querySelectorAll('p'); ps[0].textContent = 'He came through the gate.'; ps[1].textContent = '';
    document.getElementById('on2').style.display = '';      /* on to the Cross, the same night: a quick cut, no line */
  }
  // ---------- start, tick ----------
  function go() {
    CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true);
    const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start();
  }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    heroTick.col = 0; roomFree(); POW.free();      // also on "Walk again"
    if (!bakes) bake(); if (!CLOUD) CLOUD = cloudStrip(); hillLoad(); eggLoad(); gunLoad(); keepLoad(); layLoad(); woodLoad();
    if (!DRP.length) { const T4 = fetch('assets/pack-crops.json?v=' + PACK_V).then(r => r.ok ? r.json() : {}).catch(() => ({})), lp = (n, a) => T4.then(T => { const w = []; w.cropT = T[n]; return loadPack(n, w).then(() => { a.length = 0; for (const b of w) a.push(b && b.__crop ? new PackCrop(b, ...b.__crop) : b); }); }).catch(() => {});      /* each cut picture keeps its place in the whole one (PackCrop), or he floats (build 1016's fault) */  lp('pilgrim-drop', DRP); lp('pilgrim-getup', GUP);      /* cropped to the figure as they load, as in Level 2 */ }
    l4Voices();      // recorded (build 989): the words follow the note's switch, as in every level
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card';
    document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
    Object.assign(G, { t: 0, state: 'play', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null; mode = 'out'; st = fresh();
    Object.assign(P, { x: START, face: 1, vx: 0, anim: 1, sp: null, stand: { t: QUIET[0], st: 0 }, blend: null, run: false, climb: null, crouch: null, turnV: null, weep: null });
    const mq = new URLSearchParams(location.search).get('m') || '';
    if (/^(helicopter|the-hill|hill)$/.test(mq)) P.x = TREE - 320;      /* build 528: ?lay=l4&m=helicopter starts just short of the treeline, where the gunship and its light begin */
    FIG_TINT = C.fig; cam = camFor(P.x); camY = P.x > START ? camYFor(P.x) : 0;
    hint('l4', hasLantern() && P.x < HELI_IN ? 'It is dark. Touch the lantern.' : 'Hold anywhere to walk.');
  }
  // the jump list's places (moments.js): straight there once the level has begun
  function jump(k) { clearHint('l4'); const at = x => { P.x = x; cam = camFor(x); camY = camYFor(x); st.sawThere = x > THERE; hint('l4', st.atTree ? 'Hold to run. Let go to lie flat.' : 'Hold anywhere to walk.'); };
    if (k === 'light') at(HELI_IN - 60); else if (k === 'hill') { st.atTree = true; at(CUT0 + 500); } else if (k === 'door') { st.atTree = true; at(STAND - 260); }
    else { st.atTree = st.sawThere = true; goInside(k !== 'room'); if (k === 'tower' || k === 'power') goYard(); if (k === 'power') { st.inside.ph = 'go'; P.x = HUT.x; goDown(); } } }
  // every line fetched quietly in story order while he walks the valley, so none is late
  async function l4Voices() { const all = []; (function dig(a) { if (typeof a[0] === 'string') all.push(a); else a.forEach(dig); })(Object.values(L4_WORDS)); for (const [w, t] of all) { if (!L.on) return; const v = vox(w, t); await v.raw; await voxBuf(v); } }
  function stop() {      // leaving the level: give back what it took
    L.on = false; POW.free(); windOff(); heliOff(); pullFree(); gt3Free(); he3Free(); bakes = null; roomFree(); keepFree([2, 3, 4]); BEAM = DWC = FIRI = FIRT = BARKI = BARKN = RAMI = RAMS = BTMP = null; DOORI = DOORN = WALLI = ROOMD = BOULI = CAPD = WHOLE = LEAF = CAPI = EGGI = STUMP = BOARD = null; BOOKC = CPI = null; heroTick.col = 0; LIM = null; LYA = 0; BKS = []; tw3Free(); CLOUD = null; MISTC = null; FIG_TINT = null;
    if (st && st.capGo) G.capGo = false;
  }
  let CLOUD = null;
  const camFor = x => clamp(x - VW * (x > TREE - 300 ? .3 : .36), 0, LEN - VW - 80);
  const camYFor = x => hAt(Math.min(x + 140, CUT1)) * .95 + (x > THERE - 340 ? CAMY_CUT : 0);      // the camera climbs with him
  // HE WALKS THE DARK WITH THE FAMILY'S LANTERN LIT, IF HE HAS IT (owner, Dec 28 2026: "Yes let's do it, but only if he has it"; taken in Level 1, hasLantern): from the start through the wood, until the helicopter's light first turns toward
  // the trees; then he puts it out, so he is not seen, and goes on in the dark. It hangs from his hand and swings with his steps, a true small pendulum: walking and standing in the far hand (behind him, as in his own film; the Bible is in the
  // near one), running in the near one. H: the near hand in each frame of the walk, the first step and the run (sources/level4/lantern/)
  const LAMP = { w: [159,171,156,171,153,171,150,171,147,171,145,171,143,172,141,173,140,174,139,175,139,176,139,177,140,178,142,178,144,177,146,176,149,175,151,174,153,173,156,171,159,170,161,170,163,169,165,169,167,169,169,169,170,170,171,171,171,172,171,173,171,174,170,175,168,174,166,173,164,172,162,171,160,171], s: [151,173,151,173,152,173,154,173,156,173,158,173,160,172,162,172,164,172,166,172,167,173,168,174,168,175,167,175], r: [186,124,179,134,170,141,159,146,147,146,137,142,129,137,123,133,120,130,119,129,121,132,125,137,131,143,141,149,152,150,164,146,174,138,182,128,188,119,191,111,193,106,193,105,192,109,190,116], h: 82, im: null, x: null }; let WARM = null;
  // A TOUCH LIGHTS IT (the Studio chat's brief, Dec 28 2026): the level begins in the dark with "It is dark. Touch the lantern."; he takes it out (the first part of his own film) and carries it lit. True: the touch was used here
  function lamp() { if (!L.on || mode === 'in' || st.door.ph !== 'none') return false; if (st.lamp && !st.lampOut || st.lampLit === 'pull') return true; if (st.lampOut || st.atTree || st.beam.ph !== 'far') { hint('l4', 'Not here. They would see it.'); return true; } clearHint('l4'); st.lampLit = 'pull'; trickAsk('lantern'); st.lampHint = true; return true; }
  // IT HANGS FROM HIS OWN HAND (owner, Dec 28 2026: "lamp need to stay in his hand (not float in front)... it doesn't always track with hand and handle runs on top"): always the near hand, at the very place it has in the picture being drawn, and that hand is
  // drawn again over the wire, so his fingers close round it. Never the far hand, which cannot be seen: do not bring back
  function lampHand() { const [im] = chrPose(), i = PW.indexOf(im), j = i < 0 ? PST.indexOf(im) : -1, k = i < 0 && j < 0 ? runNow()[0].indexOf(im) : -1; return i >= 0 ? [LAMP.w[2 * i] - 3, LAMP.w[2 * i + 1] + 2] : j >= 0 ? [LAMP.s[2 * j] - 3, LAMP.s[2 * j + 1] + 2] : k >= 0 ? [LAMP.r[2 * k] + 6, LAMP.r[2 * k + 1] + 7] : [LAMP.s[0] - 3, LAMP.s[1] + 2]; }
  function lampTick() { let M = st.lamp; if (!M) { if (st.atTree || P.x > THERE || !hasLantern()) { st.lampOut = true; return; } if (st.beam.ph !== 'far') return; if (st.lampLit === 'pull') { if (P.trick ? P.trick.i > 14 : !P.trickQ) { if (P.trick) { poseChange(8, true); P.trick = null; } st.lampLit = true; } } if (st.lampLit !== true) return; if (st.lampHint) { st.lampHint = false; if (P.x < START + 60 && !P.vx) hint('l4', 'Hold anywhere to walk.'); } M = st.lamp = { on: .15, a: 0, v: 0, hx: null, hv: 0 }; if (!LAMP.im) { const im = LAMP.im = new Image(); im.src = 'assets/l4-lantern.webp?v=1'; } }
    if (!st.lampOut && (st.beam.ph !== 'far' || P.x > THERE - 40 || st.atTree || st.caught)) { st.lampOut = st.lampWas = true; if (audio()) hiss(1500, .35, .008, .2); }
    M.on = clamp(M.on + (st.lampOut ? -.045 : .02)); if (st.lampOut && M.on <= 0) { st.lamp = null; LAMP.im = null; return; }
    M.p = lampHand();
    const wx = (P.x + (M.p[0] - 132) * CHR_K * P.face) / 83, hv = M.hx == null ? 0 : wx - M.hx, ac = M.hx == null ? 0 : hv - M.hv; M.hx = wx; M.hv = hv; M.v += -.0056 * Math.sin(M.a) - clamp(ac, -.006, .006) / .5 * Math.cos(M.a) * .55 - M.v * .035 + st.sq * .0009 * Math.sin(st.t * .09); M.a = clamp(M.a + M.v, -.5, .5); }
  // front: over him (the run); otherwise behind him. G: where the flame is
  function lampAt(x, y) { const M = st.lamp, a = M.a, L = LAMP.h * .7 * CHR_K, hx = x + (M.p[0] - 132) * CHR_K * P.face, hy = y + FEET_SINK + (M.p[1] - 299) * CHR_K; return [hx, hy, hx + Math.sin(a) * L, hy + Math.cos(a) * L]; }
  const lampOk = () => st.lamp && st.lamp.p && LAMP.im && LAMP.im.complete && LAMP.im.naturalWidth && !P.trick && !st.lie;
  function lampBlob(c, x, y, rx, ry, col, a) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${col},${a.toFixed(3)})`); g.addColorStop(.42, `rgba(${col},${(a * .4).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  function lampDraw(c, x, y, glow) { const M = st.lamp, [hx, hy, fx, fy] = lampAt(x, y), h = LAMP.h * CHR_K, w = h * LAMP.im.width / LAMP.im.height, fl = 1 - .07 * (.5 + .5 * Math.sin(st.t / 5.3) * Math.sin(st.t / 13.7)), on = M.on * fl;
    if (!glow) { c.save(); c.globalAlpha = M.on; c.translate(hx, hy); c.rotate(-M.a); if (!WARM) { WARM = mk(LAMP.im.width, LAMP.im.height); const q = WARM.getContext('2d'); firm(q, q => q.drawImage(LAMP.im, 0, 0)); q.globalCompositeOperation = 'multiply'; q.fillStyle = 'rgb(112,84,66)'; q.fillRect(0, 0, WARM.width, WARM.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(LAMP.im, 0, 0); } c.drawImage(WARM, -w / 2, -1.5, w, h); c.restore(); return; }
    c.save(); c.globalCompositeOperation = 'lighter'; lampBlob(c, fx, fy, 7.5, 9, '255,206,130', .95 * on); lampBlob(c, fx, fy, 40, 40, '255,176,92', .34 * on); c.restore(); }
  // its light on what stands round him, laid before he is drawn, so he is dark against it: a wide soft warmth on the wood, and a pool on the ground
  function lampGlow(c, x, y) { const [, , fx, fy] = lampAt(x, y), on = st.lamp.on * (1 - .05 * (.5 + .5 * Math.sin(st.t / 5.3) * Math.sin(st.t / 13.7))); c.save(); c.globalCompositeOperation = 'lighter'; for (const up of [1, 0]) { c.save(); c.beginPath(); c.rect(fx - 200, up ? fy - 170 : fy, 400, 170); c.clip(); lampBlob(c, fx, fy, 190, up ? 156 : y + 22 - fy, '255,150,72', .2 * on); c.restore(); } lampBlob(c, fx, y + 8, 150, 17, '255,166,88', .3 * on); c.restore(); }
  // each once, and never one on top of another waiting: a line whose moment has gone by is not said late
  // and always a few seconds of quiet between one line and the next (owner, Dec 28 2026: "make sure what he says is always space by a few seconds before next line"): st.quiet counts the ticks since the last word ended
  const QUIET_T = 210, quiet = () => (st.quiet || 0) >= QUIET_T;
  function mutter(k) { const M = st.said || (st.said = {}); if (M[k] || !quiet()) return false; M[k] = 1; st.quiet = 0; caption(L4_WORDS[k]); return true; }
  function mutters() { const x = P.x; if (mode !== 'out' || st.caught) return; if (x < THERE) { if (x > 300 && x < 1100) mutter('start'); else if (x > 1250 && x < 2100) mutter('gate'); else if (x > WOOD + 40 && x < HELI_IN) mutter('wood'); if (st.heliOn && x > HELI_IN + 20) mutter('heli'); if (!(st.said || {}).heli) return;
      if (st.beam.ph === 'come' && inWood() && !(st.said || {}).lampout) { if (st.lamp || st.lampWas) mutter('lampout'); else if (st.beam.d > .3) mutter('trees'); } if (st.beam.ph === 'glare') mutter('still'); }
    else { mutter('there'); if (st.atTree && x < CUT0 + 260 && !st.windSaid) mutter('edge'); if (x > NEAR_DOOR - 420 && st.door.ph === 'none') mutter('near'); } }
  function update() {
    if (!L.on) return;
    st.t++; st.quiet = saying() || G.state === 'dialog' ? 0 : (st.quiet == null ? QUIET_T : st.quiet + 1); gustTick(); mutters();
    const want = G.state === 'play' && (keys.r || held());
    if (mode === 'in') { insideTick(want); return; }
    heliTick(); lieTick(want); waterTick();
    // the first time he lies flat and the light comes swinging toward him, he prays in a whisper (owner: "When he lays on ground he prays
    // in a whisper - you are my shelter in the storm"); once only, so it stays a quiet moment
    if (!st.prayed && quiet() && st.atTree && !st.caught && st.door.ph === 'none' && st.lie && st.lie.k === 'down' && st.lie.t > 20 && (st.beam.ph === 'come' || st.beam.ph === 'glare')) { st.prayed = true; st.quiet = 0; caption(L4_WORDS.shelter); }
    if (st.atTree && P.x > CUT0 + 260 && st.door.ph === 'none') heroTick.col = 4;      // his painted colours, fetched on the lower hill, unseen until the lamp is near (lampLook)
    if (P.x > CUT1 - 1100) doorLoad();      // the doors' sheet only as he nears them
    if (st.caught) { caughtTick(); } else if (st.door.ph !== 'none') { const o = st.door.ph === 'open'; doorTick(); if (!o && st.door.ph !== 'open') walk(0, st.door.ph === 'shut' ? Math.max(STAND + 138, P.x) : STAND, false); }
    else {
      if (want) clearHint('l4');
      const onHill = st.atTree;
      if (onHill && !want && !st.lie && P.x < NEAR_DOOR) lieDown();      // within 4 ft of the door he no longer lies down (owner)      // from the trees on: let go and he throws himself flat
      st.holdT = want ? (st.holdT || 0) + 1 : 0;
      if (st.lie) walk(0, STAND, false);
      // build 708 (owner: "can we have option to run or walk in first part", then chose: keep holding to break into a run): before the trees a hold
      // walks him, and held on for about 2 s he picks up into a run (the engine eases the pose over); let go and he stops. On the hill a hold runs, as before
      else walk(want ? 1 : 0, !st.atTree ? TREE : STAND, want && (onHill || st.holdT > 110));
      if (!st.sawThere && P.x > THERE) st.sawThere = true;
      if (!st.atTree && P.x >= TREE - .5) { st.atTree = true; P.vx = 0; P.run = false; P.stand = { t: 0, st: 0 }; downs.clear(); keys.r = false; G.calm = G.t + 20; lieDown(); hint('l4', 'Hold to run. Let go to lie flat.'); }
      if (st.atTree && !st.windSaid && st.gust.ph === 'squall' && st.gust.t > 20 && P.x < CUT1 - 500 && mutter('wind')) st.windSaid = true;
      if (onCut() && !hidden() && !doorNear() && beamSees()) seen();
      if (onCut() && st.tries === 0 && st.sq > .6) { remember('wait', 'wind'); st.tries = -1; }
      if (P.x >= STAND - .5 && !st.lie) { P.run = false; P.stand = { t: 0, st: 0 }; P.vx = 0; st.door.ph = 'wait1'; st.door.t = 0; clearHint('l4'); G.state = 'wait'; }      // he knocks by himself, twice (owner, Dec 30 2026: "he knocks on door , then knocks a second time , remove the interaction")
    }
    if (!st.lampOut || st.lamp) lampTick();
    cam += (camFor(st.door.ph === 'none' ? P.x : Math.min(P.x, STAND)) - cam) * .06;
    camY += (camYFor(P.x) - camY) * .05;
  }
  // ---------- drawing ----------
  // the top edge of the ground as we see it: in the wood it runs back from his path up to the hill's brow, one surface (owner: "There's line on ground between trees in opening walk"), easing down to the path at the wood's two ends
  let GPATH = null, GKEY = ''; const groundPath = () => { const k = cam + ',' + camY; if (k !== GKEY) { GKEY = k; GPATH = new Path2D(); GPATH.moveTo(-2, VH + 2); for (let x = -8; x <= VW + 8; x += 8) GPATH.lineTo(x, gtop(x + cam)); GPATH.lineTo(VW + 2, VH + 2); } return GPATH; };      // the ground's outline, built once a frame
  // it stands there from the first (owner: "it should not appear but be loaded and visible on the approach"): far off in the mist beyond the wood, nearer and nearer as he climbs
  const wallOn = () => P.x > 1200;
  // the slope from his path up to the wall's foot, one piece with the hill; f: its top edge at x on the screen
  const landTop = (X, E) => { const y = sy(X + cam), foot = GY + camY - RISE + 3; if (!FT.length) return y; if (X >= FT[FT.length - 1][0]) return gPt(gU(X, E), foot, E)[1]; if (X >= FT[0][0]) { let i = 0; while (i < FT.length - 2 && FT[i + 1][0] < X) i++; const [a, b] = FT[i], [p, q] = FT[i + 1]; return Math.min(y, b + (q - b) * (X - a) / (p - a) + 2); }
    const d = FT[0][0] - X; return Math.min(y, FT[0][1] + 2 + d * .22 + d * d * .001); };      // past its edge the hill's back goes on down
  const LIFT = 31, gtop = x => { const e = v => { v = clamp(v); return v * v * (3 - 2 * v); }; const y = sy(x) - LIFT * e((x - WOOD + 620) / 560) * e((CUT0 + 90 - x) / 330); if (!wallOn() || x < WALLX) return y; const E = gEye(); return Math.max(y, gPt(gU(x - cam, E), GY + camY - RISE + 3, E)[1]); };
  const sy = x => GY + camY - hAt(x);      // the ground's height on the screen at world x
  function sky(c, inside) {
    const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, css(C.sky0)); g.addColorStop(.6, css(C.sky1)); g.addColorStop(1, css(C.sky2));
    c.fillStyle = g; c.fillRect(0, 0, VW, VH);
    const mx = 300, my = 90, mo = 1 - .7 * st.sq, mg = c.createRadialGradient(mx, my, 0, mx, my, 220);
    mg.addColorStop(0, `rgba(190,198,222,${(.45 * mo).toFixed(3)})`); mg.addColorStop(.2, `rgba(150,160,190,${(.16 * mo).toFixed(3)})`); mg.addColorStop(1, 'rgba(80,90,120,0)'); c.fillStyle = mg; c.fillRect(0, 0, VW, 400);
    if (mo > .5) { c.fillStyle = `rgba(230,232,240,${(mo - .3).toFixed(2)})`; c.beginPath(); c.arc(mx, my, 10, 0, 7); c.fill(); }
    if (CLOUD) { const off = (st.t * .35) % CLOUD.width; for (const dx of [-off, CLOUD.width - off]) c.drawImage(CLOUD, dx, 0); }
  }
  // THE FAR LIGHT is light in wet air, never a shape (owner, Dec 28 2026: "the light from tower looks a little fake... more glowy and realistic"): a thin bright shaft with no edge anywhere, lost in its own wide haze, streaked by the rain that crosses it,
  // and a broad glow where it meets the cloud; a white-hot point at its foot in a soft bloom. The hard cone and the round disc are out: do not bring back. Baked once (BEAM), laid on by adding light
  let BEAM = null; function beamTex() { const W = 360, H = 260, c = mk(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), D = im.data, n = fbm(noise(41)), m = fbm(noise(77)); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = (H - 40 - y) / (H - 40), dx = (x - W / 2) / 1, up = clamp(v * 30 + .5), h = Math.max(0, v), w = 2.6 + 19 * h, e = Math.exp(-((dx / w) ** 2)) * (.12 + .34 * Math.exp(-h * 2.1)), z = Math.exp(-((Math.abs(dx) / (13 + 58 * h)) ** 1.3)) * (.2 - .07 * h), st2 = .8 + .4 * n(y * .021 + x * .011 + 20);
      const r = Math.hypot(dx, (y - (H - 40)) * 1.05), bl = .8 * Math.exp(-((r / 3.4) ** 2)) + .3 * Math.exp(-r / 12) + .15 * Math.exp(-r / 40), cy = (y + 6) / 74, cl = .3 * Math.exp(-((dx / 105) ** 2) - cy * cy) * (.35 + 1.1 * n(x * .022 + 3) * (.5 + m(y * .05 + x * .012 + 9))), s1 = clamp((W / 2 - Math.abs(dx)) / 60) * clamp(y / 1 + 1), a = clamp((e + z) * up * st2 + bl + cl) * s1 * clamp((H - y) / 14), i = 4 * (y * W + x), t = clamp(e * up + bl); D[i] = 196 + 59 * t; D[i + 1] = 208 + 44 * t; D[i + 2] = 240 + 15 * t; D[i + 3] = 255 * a; } q.putImageData(im, 0, 0); return c; }
  function beaconBeam(c, x, y, a) { if (!BEAM) BEAM = beamTex(); const br = 1 + .05 * Math.sin(st.t / 47) * Math.sin(st.t / 19), k = (y + 6) / 220; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a * 1.9 * br); c.drawImage(BEAM, x - 180, y - 220 * k, 360, 220 * k + 40); c.globalAlpha = Math.min(1, a * .5); const g = c.createRadialGradient(x, y - 40, 0, x, y - 40, 300); g.addColorStop(0, 'rgba(150,164,214,.42)'); g.addColorStop(.4, 'rgba(120,134,190,.14)'); g.addColorStop(1, 'rgba(110,124,180,0)'); c.fillStyle = g; c.fillRect(x - 300, y - 340, 600, 600); c.restore(); }
  // THE LIGHT COMES NEARER (owner, Dec 29 2026: "I kinda like seeing it, maybe it get closer and to the right more as we move"): the mountain and the beacon on it grow with his way, about its foot, and the light moves right with every step, never left; on the hill it climbs out over the wall, which it stands behind
  const LIGHT_AT = [[0, 1, 0], [WOOD, 1.14, 32], [CUT0, 1.24, 50], [CUT1, 1.3, 58]];
  const lightX = () => { const c = { translate(x) { this.x = this.x == null ? x : this.x; }, scale() {} }; nearer(c, bakes ? BEACON - cam * FAR_D : 0, 0); return c.x - VW / 2; };      // where the light stands on the screen, from its middle
  function nearer(c, bx, hy) { let i = 0; while (i < LIGHT_AT.length - 2 && P.x > LIGHT_AT[i + 1][0]) i++; const [a, b] = [LIGHT_AT[i], LIGHT_AT[i + 1]], u = clamp((P.x - a[0]) / (b[0] - a[0])), k = a[1] + (b[1] - a[1]) * u, dx = a[2] + (b[2] - a[2]) * u + cam * FAR_D; c.translate(bx + dx, hy); c.scale(k, k); c.translate(-bx, -hy); }
  function drawOut(c) {
    sky(c);
    const b = bakes, fo = cam * FAR_D;
    c.drawImage(b.far, -fo, camY * FAR_D); const ready = layOk('squak') && layOk('tiger') && layOk('wa') && layOk('wb'); if (ready && LYA < 1) LYA = Math.min(1, LYA + .05);      // they come up together out of the dark
    if (ready) { const fy = camY * FAR_D; c.globalAlpha = LYA; lay(c, 'squak', 0, 640, 0, 999, -fo, fy); c.save(); nearer(c, BEACON - fo, 352 + fy); lay(c, 'tiger', 0, 900, 0, 999, b.fw - 900 - fo, fy); c.drawImage(b.masts, BEACON - 80 - fo, 60 + fy, 160, 120); c.restore(); c.globalAlpha = 1; }
    c.save(); nearer(c, BEACON - fo, 352 + camY * FAR_D); beaconBeam(c, BEACON - fo, BEACON_Y + camY * FAR_D, .5 - .25 * st.sq);
    // the ring wall on the far mountain, a thin pale contour with its one lamp; it fades as the near wall comes into view
    const ra = clamp(1 - (P.x - 2000) / 800); if (ra > 0 && TIGER) { c.save(); c.globalAlpha = ra; c.fillStyle = 'rgba(80,84,104,1)'; const r0 = BEACON - 640, r1 = b.fw;
      for (let x = r0; x < r1; x += 3) { const u = (x - BEACON) / 520, y = 352 + 10 * Math.max(0, 1 - u * u); if (TIGER(x) < y - 8) c.fillRect(x - fo, y - 7 + camY * FAR_D, 3, 7); }
      const lx = BEACON - 120 - fo, ly = 352 + 10 * (1 - Math.pow(120 / 520, 2)) - 10 + camY * FAR_D, lg = c.createRadialGradient(lx, ly, 0, lx, ly, 24); lg.addColorStop(0, 'rgba(255,190,110,.8)'); lg.addColorStop(1, 'rgba(255,160,80,0)'); c.fillStyle = lg; c.fillRect(lx - 24, ly - 24, 48, 48); c.restore(); } c.restore();
    { const u = clamp((P.x - CUT0 - 150) / 1500) * (1 - .4 * st.sq); if (u > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const x = lerp(930, 690, clamp((P.x - CUT0) / 1900)), br = 1 + .05 * Math.sin(st.t / 47) * Math.sin(st.t / 19), g = c.createRadialGradient(x, 40, 60, x, 40, 640); g.addColorStop(0, `rgba(150,164,214,${(.46 * u * br).toFixed(3)})`); g.addColorStop(.45, `rgba(120,134,190,${(.22 * u * br).toFixed(3)})`); g.addColorStop(1, 'rgba(110,124,180,0)'); c.fillStyle = g; c.fillRect(0, 0, VW, VH); c.restore(); } }      // near the top the wall hides the light itself: its glow stands in the sky and the rain all along the rim
    if (ready) { c.globalAlpha = LYA; drawWA(c); c.globalAlpha = 1; }
    farRain(c);
    const wv = LYA * (GT3.gl ? 1 - clamp((P.x - 3700) / 700) : 1); if (ready && wv > 0) { c.globalAlpha = wv; drawWood(c); c.globalAlpha = 1; }      // the valley's own trees give way, deep in the wood, to the forest of the hill's model
    // mist along the foot of the wood, behind him; build 704 (owner: "the base of the trees in forest needs to blend into ground (just lots of dark down there is fine)"): only a breath of it now
    const mg = c.createLinearGradient(0, GY - 90 + camY, 0, GY + 10 + camY); mg.addColorStop(0, 'rgba(110,118,146,0)'); mg.addColorStop(1, `rgba(110,118,146,${(.06 + .05 * st.sq).toFixed(3)})`); c.fillStyle = mg; c.fillRect(0, GY - 90 + camY, VW, 100);
    // the helicopter, in the distance: behind the wood's trunks (owner, build 579: "Make sure it behind trees") and always behind the ring wall (owner: "always behind gate wall")
    heli(c); hillFirs(c);
    // the ring wall itself at the top of the cut, rising out of the picture, and the steel door with its lamp
    const top = GY + camY - RISE;
    const in3 = !GT3.bad; if (in3) { SDE = []; FT = []; ringSee(gEye()); for (const q of RP) SDE.push([q[0], q[1], q[2]]); SDE.push([VW + 420, -200, top + 60]); if (SDE[0][0] > VW + 4) SDE = []; }
    const gateBits = () => { const E = gEye(), [lx, ly] = gPt(fx(632), gy(961), E), fl = .1 + .05 * Math.sin(st.t / 7.3) * Math.sin(st.t / 17.9); if (gPt(BAY0, 0, E)[0] > VW + 4) return; doorway(c); c.save(); c.globalCompositeOperation = 'lighter'; lampBlob(c, lx - 3, ly + 8, 58, 74, '255,176,96', fl); c.restore(); };
    if (!in3 && wallOn() && WHOLE && WHOLE.ok) {
      const E = gEye(), [lx, ly] = gPt(fx(632), gy(961), E), fl = .1 + .05 * Math.sin(st.t / 7.3) * Math.sin(st.t / 17.9); ringWall(c, E); if (gPt(BAY0, 0, E)[0] < VW + 4) { doorway(c);
      // the painted lamp breathes a little, and its light lies on the ground at the door
      c.save(); c.globalCompositeOperation = 'lighter'; lampBlob(c, lx - 3, ly + 8, 58, 74, '255,176,96', fl); c.restore();
      c.save(); c.translate(lx - 22, top + 2); c.scale(1, .28); const pg = c.createRadialGradient(0, 0, 0, 0, 0, 130); pg.addColorStop(0, 'rgba(255,175,95,.3)'); pg.addColorStop(1, 'rgba(255,175,95,0)'); c.fillStyle = pg; c.fillRect(-130, -130, 260, 260); c.restore(); } }
    // the ground: the valley floor and the wood floor dark, the open cut a step paler
    c.fillStyle = css(C.ground); c.fill(groundPath());
    const c0 = CUT0 - cam; if (c0 < VW) { c.save(); c.beginPath(); c.moveTo(c0, VH); for (let x = Math.max(c0, -8); x <= VW + 8; x += 8) c.lineTo(x, gtop(x + cam)); c.lineTo(VW + 2, VH); c.clip();
      const gg = c.createLinearGradient(0, GY + camY - RISE, 0, VH); gg.addColorStop(0, css(C.cut)); gg.addColorStop(.5, css(mix(C.cut, C.ground, .5))); gg.addColorStop(1, css(C.ground)); c.fillStyle = gg; c.fillRect(c0, 0, VW - c0 + 10, VH); c.restore();
      if (wallOn() && !in3) { const E = gEye(); c.save(); c.fillStyle = gg; c.beginPath(); for (let x = -8; x <= VW + 8; x += 6) c.lineTo(x, landTop(x, E)); for (let x = VW + 8; x >= -8; x -= 6) c.lineTo(x, gtop(x + cam) + 1); c.fill(); c.restore(); }
      /* build 711 (owner: "path on ground up hill need not be there"): the pale track up the cut taken out */ }
    // build 711 (owner: "if trees are dark like that then ground should be dark too"): the wood floor as dark as its trunks, easing in and out at the wood's edges
    { const x0 = WOOD - 260 - cam, x1 = CUT0 - 40 - cam; if (x1 > -300 && x0 < VW + 300) { const gw = c.createLinearGradient(x0, 0, x1 + 200, 0), e = 260 / (x1 + 200 - x0);
      gw.addColorStop(0, 'rgba(13,14,21,0)'); gw.addColorStop(e, 'rgba(13,14,21,.92)'); gw.addColorStop(1 - 200 / (x1 + 200 - x0) - .02, 'rgba(13,14,21,.92)'); gw.addColorStop(1, 'rgba(13,14,21,0)');
      c.fillStyle = gw; c.fill(groundPath()); } }
    // while the searchlight is up it is laid between the far forest and the hill, so the hill and the wall hide it as they truly would, and the hill takes its light and throws its shadows itself (gate3d.js)
    pace(); const fern3 = in3 && !!GT3.gl && cam < CUT0 + 300 && cam > WOOD - 1700;      // among the ferns
    const lit3 = in3 && GT3.gl && st.heliOn && GUNSIL && st.beam.a > .03;
    if (!in3) grass(c); if (lit3) { hill3(c, 1); searchlight(c, true); hill3(c, 2, fern3); gateBits(); if (st.glare > .01) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(205,214,240,${(.13 * st.glare).toFixed(3)})`; c.fillRect(0, 0, VW, VH); c.restore(); } } else if (in3 || (!GT3.gl && !GT3.bad)) { if (hill3(c, 0, fern3)) gateBits(); } else if (FT.length && FT[0][0] < VW) wallGrass(c);
    // the two tumbled road barriers before the wood are out (owner, Dec 28 2026: "remove stumps before forest"): do not bring back
    // the hill's few stones and the two boulders (he lies behind them), drawn after him; the helicopter and its light
    if (!lit3) searchlight(c);
    if (in3 && GT3.gl) shimmer(c);
    // the near trunks of the wood at the foot; the one at the treeline stands in front of him
    const FK = Math.min(DPR, FINE), ferns = n => gt3Fern(c, n, VW, FK);
    if (fern3) { wood3(c, false, in3, 1); ferns(0); wood3(c, false, in3, 2); ferns(1); breath(c, true); woodBack(c, 0); wood3(c, false, in3, 3); ferns(2); footGrass(c); woodBack(c, 1); }
    else { wood3(c, false, in3); if (in3) footGrass(c); breath(c, in3); if (!in3) brush(c, 0); woodBack(c, 0); if (!in3) brush(c, 1); woodBack(c, 1); }
    if (!lit3) rockShadows(c); if (!in3) stones(c);
    if (st.door.pf <= 0) pull(c, 1);      // he is further in, so the traveler passes before him
    pools(c); raidDraw(c, false);
    // the traveler
    const a = 1 - st.door.fade;
    // A BREATH OF MIST BEHIND HIM wherever he goes dark against dark: the open hill, and the road before his lantern is lit; it lies along the ground and drifts through in the wind (never a light on him)
    if (a > .5) { const hill = clamp((P.x - CUT0 + 40) / 160), k = Math.max(hill, 1 - clamp((P.x - 900) / 500)) * (1 - (st.lamp ? st.lamp.on : 0)) * (1 - st.glare) * (1 - clamp((P.x - WALLX + 40) / 110)), y = sy(P.x), low = st.lie ? .55 : 1; if (k > .02) { c.save(); if (hill > 0) { c.beginPath(); c.moveTo(-2, -2); c.lineTo(VW + 2, -2); for (let x = VW + 2; x > -14; x -= 12) c.lineTo(x, gtop(x + cam) + 3); c.closePath(); c.clip(); }
      for (let i = 0; i < 4; i++) { const u = (st.t / 420 + i / 4) % 1, w = Math.sin(Math.PI * u); lampBlob(c, P.x - cam + (u - .5) * 190, y - (62 + 14 * Math.sin(i * 2.4)) * low, 175, 88 * low, '124,132,166', .2 * k * w); } lampBlob(c, P.x - cam, y - 66 * low, 120, 96 * low, '124,132,166', .24 * k); c.restore(); } }
    if (a > 0) { if (P.x > CUT0 - 60 && P.x < CUT0 + 120) { const lg = c.createRadialGradient(P.x - cam, sy(P.x) - 70, 0, P.x - cam, sy(P.x) - 70, 120); lg.addColorStop(0, 'rgba(110,118,146,.24)'); lg.addColorStop(1, 'rgba(110,118,146,0)'); c.fillStyle = lg; c.fillRect(P.x - cam - 120, sy(P.x) - 190, 240, 240); }
      FIG_TINT = st.caught ? mix(C.figOut, [8, 9, 14], .85) : st.glare > .02 ? mix(C.figOut, [8, 9, 14], .85 * st.glare) : C.figOut;      /* build 711 (owner: "when light shine on him, he should turn black not light (cause it's behind him)"): caught in the light he goes black, never lit pale */      // in the glare he stands black against it
      // build 714 (owner: "pilgrim shouldn't have bottom shadow just maybe a gradient of darkness (tinted like base color of dark blue) up from his legs to blend him in from below"):
      // no dark patch under him, no shadow of his own in the glare; his legs darken into the ground's night blue instead
      const np0 = NO_PATCH, fl0 = FIG_LOOK; NO_PATCH = true; FIG_LOOK = { deep: false, foot: [16, 18, 32, .9, .42] };
      // his own long shadow in the glare, thrown toward us as the trees' are (owner: "pilgrim should have long shadow"; build 711's quadrilateral was turned down): his moving figure itself, laid over on the ground from his feet
      if (st.glare > .02 && !st.lie && GUNSIL) { const fx = P.x - cam, fy = sy(P.x) - 3, lx = heliPt(st.heli, GUN.lamp[0], GUN.lamp[1])[0], Vy = lit3 ? Math.min(gEye()[5] + 20, fy - 110) : Math.min(sy(st.beam.x) - 60, fy - 150), LN = 1.7, k = clamp((fx - lx) / (fy - Vy), -2.4, 2.4) * LN, t0 = FIG_TINT;
        c.save(); if (!lit3) c.clip(groundPath()); c.transform(1, 0, -k, -LN, k * fy, fy + LN * fy); FIG_TINT = [10, 11, 18]; drawChristian(fx, sy(P.x) + 2, P.face, a * .5 * st.glare); FIG_TINT = t0; c.restore(); }
      if (st.lie && lieReady()) drawLying(c, a); else if (st.door.ph === 'open' && st.door.pf > 0 && PULLK) pull(c); else { const lk = lampOk() && a > .9, lx = P.x - cam, ly = sy(P.x) + 2; if (lk) { lampGlow(c, lx, ly); st.lamp.p = lampHand(); Object.assign(FIG_LOOK, { side: 1, body: P.run ? [.2, .78] : [.22, .7], rim: [176, 104, 52, +(.36 * st.lamp.on).toFixed(3)] }); }
        if (!lk && st.atTree) lampLook(lampG()); drawChristian(lx, ly, P.face, a); TCOL_LOOK = LOOK0; if (lk) { lampDraw(c, lx, ly, 0); const [hx, hy] = lampAt(lx, ly); c.save(); c.beginPath(); c.ellipse(hx, hy - .4, 6.2, 4.6, 0, 0, 7); c.clip(); drawChristian(lx, ly, P.face, a); c.restore(); lampDraw(c, lx, ly, 1); } }
      NO_PATCH = np0; FIG_LOOK = fl0; }
    splashes(c); raidDraw(c, true);
    // build 711 (owner: "he should go behind them"): the wood's near trunks now stand in front of him, as the treeline trunk does
    if (!wood3(c, true)) { for (const [tx, w, bx] of NEARS) trunk(c, tx - cam, sy(bx), w, '#0d0e15'); }
    woodMarks(c); coinHeld(c);
    if (fern3) ferns(3); else if (!in3) { brush(c, 2); brush(c, 3);
    { const A = brushAt(4); if (A.length) { c.fillStyle = '#090a10'; c.beginPath(); c.moveTo(-2, VH + 2); for (const [x, , h, m] of A) c.lineTo(x, VH + 2 - (13 + 5 * Math.sin(m * 1.9)) * h); c.lineTo(VW + 2, VH + 2); c.fill(); } }      // the dark under the nearest ferns, down to the picture's edge
    brush(c, 4); }
    for (const x of CPS.slice(1)) boulder(c, x + 46);
    rain(c);
  }
  // build 697 (owner: "grass should stay stationary and not follow pilgrim", "grass should not flicker and disappear"): each blade belongs to a fixed
  // place on the land (one every 3.6 px, its own offsets from a hash of that place), so it never moves with the camera or reshuffles
  // THE GRASS UP TO THE WALL is painted tufts (l4-cap.webp, below the rail), each rooted at its own place on the slope between his path and the wall's foot: thick along the foot, thinner and larger toward us, one graded slope and no second line of grass.
  // TUFTS: [s along the wall, how far out from it toward the path (0 its foot, 1 the path), which, height in units, turned]
  const TUFTS = (() => { const r = rng(431), o = []; for (let s = -400; s < 1500; s += 13 + r() * 13) o.push([s, r() * .05, r() * 4 | 0, 15 + r() * 15, r() < .5]); for (let i = 0; i < 74; i++) { const f = .1 + .95 * Math.pow(r(), .8); o.push([-380 + r() * 1500, f, r() * 4 | 0, 9 + r() * 10, r() < .5]); } return o.sort((a, b) => a[1] - b[1]); })(), TFT = [[0, 117], [123, 125], [254, 216], [476, 92]];
  function wallGrass(c) { if (!CAPI || !CAPI.ok) return; const E = gEye(), base = GY + camY - RISE;
    // the shade where wall and ground meet
    c.save(); for (const [h, a] of [[4, .13], [8, .1], [13, .08], [19, .06], [26, .05], [34, .04]]) { c.fillStyle = `rgba(10,11,20,${a})`; c.beginPath(); const x0 = Math.max(-4, FT[0][0]); for (let x = x0; x <= VW + 6; x += 10) c.lineTo(x, landTop(x, E) - 1); for (let x = VW + 6; x >= x0; x -= 10) c.lineTo(x, landTop(x, E) + h * clamp((x - x0) / 90 + .15) * (.8 + .2 * Math.sin(x * .05 + cam * .05))); c.fill(); }
    for (const [i, [s, f, m, h, flip]] of TUFTS.entries()) { let X, Z, g; if (s >= 0) { const q = ringPt(s); X = q[0]; Z = q[1]; g = groundAt(s); } else { X = (BAY0 - s) * Math.cos(GW.b); Z = GW.z0 + (BAY0 - s) * Math.sin(GW.b); g = groundAt(0) * clamp(1 + s / 60); }
      const Zf = Z * (1 - f), k = GW.D / (GW.D + Zf), x = VW / 2 + (E[2] + X) * k; if (x < -30 || x > VW + 30 || s > 0 && RP && s > RP[0][4] * (f < .06 ? 1 : .7)) continue; const wy = base + g, py = sy(clamp(X + WALLX, CUT0, 9e9)), lt = landTop(x, E), y = f < .06 ? lt + 3 : E[5] + (wy + (py - wy) * f - E[5]) * k + 3; if (f < .06 && s < -70 && s > -262 || f >= .06 && y < lt + 4) continue;      /* none at the sill, where feet have worn it */ const H = h * k * 1.15, W = H * TFT[m][1] / 96, sw = .14 + .22 * st.sq + .05 * Math.sin(st.t * .09 + i * 1.7) * (1 + 2 * st.sq);
      c.globalAlpha = f < .06 ? .85 : .55; c.save(); c.transform(flip ? -1 : 1, 0, flip ? -sw * -1 : -sw, 1, x, y); c.drawImage(CAPI, TFT[m][0], 52, TFT[m][1], 96, -W / 2, -H, W, H); c.restore(); } c.restore(); }
  function grass(c, gy = gtop, al = 1) {      // a fringe of wet grass bent right by the wind (cheap: a few hundred strokes)
    const bend = 1 + st.sq * .8, STEP = 3.6, hs = (i, n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); };
    c.strokeStyle = `rgba(30,33,50,${(.9 * al).toFixed(2)})`; c.lineWidth = 1; c.beginPath();
    for (let i = Math.floor((cam - 20) / STEP), i1 = Math.ceil((cam + VW + 10) / STEP); i <= i1; i++) { const wx = (i + hs(i, 1)) * STEP, x = wx - cam, y = gy(wx) + 2 + hs(i, 2) * 10; if (FT.length && x > FT[0][0] + 70 * hs(i, 5) - 80 && wallOn()) continue; const h = 5 + hs(i, 3) * 9, sw = Math.sin(st.t * .12 + wx * .05) * 2 * st.sq;
      c.moveTo(x, y); c.quadraticCurveTo(x + h * .3 * bend, y - h * .8, x + h * .95 * bend + sw, y - h * .55 / bend); }
    c.stroke();
  }
  // THINGS TO FIND IN THE WOOD (owner, Dec 28 2026: "put some easter eggs in it"; then "easter eggs are cool but a bit heavy handed , more subtle and not as visible"): seen only as his lantern's light comes by, dim even then. Nobody points at them.
  // 119 105 carved long ago in a trunk (the psalm: a lamp to my feet); a ram caught in a thicket by his horns (Genesis 22:13), "very hidden" (owner): deep among the ferns, hardly more than the dark; the lost coin on the path, which a woman lights a lamp to find (Luke 15:8); a faded scarlet
  // thread wound round a trunk, above his head (Joshua 2:18). Out, do not bring back: the fish on a tree ("no go"), the bright lost sheep, the cord on the gate's handle. All painted, one sheet: sources/level4/wall/, bake-wood.py
  const FIND = { psalm: 2520, ram: 2795, coin: 3112, cord: 3385 }, seenBy = (x, r) => (st.lamp ? st.lamp.on : 0) * Math.exp(-(((x - P.x - 22) / r) ** 2));
  let BARKI = null, BARKN = null, RAMI = null, RAMS = null, BTMP = null; const woodLoad = () => { if (BARKI) return; BARKI = pic('assets/l4-bark.webp?v=1'); RAMI = pic('assets/l4-ram.webp?v=1'); };
  const toned = (w, h, im, x, y, col) => { const z = mk(w, h), q = z.getContext('2d'); q.drawImage(im, x, y, w, h, 0, 0, w, h); q.globalCompositeOperation = 'multiply'; q.fillStyle = col; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, x, y, w, h, 0, 0, w, h); return z; };
  function woodBack(c, coin) { if (coin) { woodCoin(c); return; } if (!RAMI || !RAMI.ok) return; const x0 = cam + VW / 2, d = 3.6, k = FL / (FL / TM + d), x = VW / 2 + (FIND.ram - x0) / TM * k, y = GY - EYE * TM + (EYE + camY / TM) * k + .62 * k; if (x < -90 || x > VW + 90) return;
    if (!RAMS) RAMS = ['rgb(56,61,88)', 'rgb(128,98,82)'].map(q => toned(460, 597, RAMI, 0, 0, q)); const h = 1.5 * k, w = h * 460 / 597, v = seenBy(FIND.ram, 150); c.save(); c.globalAlpha = .42; c.drawImage(RAMS[0], x - w / 2, y - h, w, h); if (v > .02) { c.globalAlpha = .2 * v; c.drawImage(RAMS[1], x - w / 2, y - h, w, h); } c.restore(); }
  // the coin, lying in the dust of the path; touched, it is picked up and held to the light a moment
  function coinFace(c, x, y, w, h, a) { c.globalAlpha = a; c.drawImage(RAMI, 460, 0, 220, 220, x - w / 2, y - h / 2, w, h); }
  function woodCoin(c) { if (st.coin || !RAMI || !RAMI.ok) return; const cx = FIND.coin - cam, cy = sy(FIND.coin) + 13, v = seenBy(FIND.coin, 120), g = .5 + .5 * Math.sin(P.x * .13 + st.t * .035); if (v < .03 || cx < -20 || cx > VW + 20) return;
    c.save(); c.fillStyle = `rgba(6,6,10,${(.6 * v).toFixed(3)})`; c.beginPath(); c.ellipse(cx + .8, cy + 1.6, 7.4, 2.5, 0, 0, 7); c.fill(); coinFace(c, cx, cy, 14, 4.8, clamp(v * 1.1)); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 1; lampBlob(c, cx + 2, cy - 1, 8, 3.4, '255,206,140', (.14 + .4 * g) * v); c.restore(); }
  function coinHeld(c) { if (!st.coin || !RAMI || !RAMI.ok) return; const t = st.t - st.coin; if (t > 190) { if (!st.coinGone) { st.coinGone = true; } return; } const u = clamp(t / 34), e = u * u * (3 - 2 * u), o = clamp((190 - t) / 34), x = FIND.coin - cam, y = sy(FIND.coin) + 13 - 215 * e, w = 14 + 52 * e, tl = .34 + .66 * e; c.save(); c.globalCompositeOperation = 'lighter'; lampBlob(c, x, y, w * 1.5, w * 1.5, '255,190,120', .13 * e * o); c.globalCompositeOperation = 'source-over'; coinFace(c, x, y, w * (1 - .1 * Math.sin(t * .05) ** 2), w * tl, o); c.restore(); }
  // THE NEAR TRUNKS' BARK, painted (owner: "do trunks have painted bark - is that easy to do?"): laid on the round of each from its foot up to where the dark takes it, faint and blue by night, warm where his lantern falls on it. One trunk has the old carving
  function woodMarks(c) { if (!BARKI || !BARKI.ok) return; if (!BARKN) BARKN = [0, 160].map(x => ['rgb(33,36,56)', 'rgb(176,112,72)'].map(q => toned(160, 960, BARKI, x, 0, q))); if (!BTMP) BTMP = mk(80, 480);
    for (const [nx, w0, bx] of NEARS) { const x = nx - cam, w = w0 * .92; if (x < -w || x > VW + w) continue; const y = sy(bx) + 10, B = BARKN[nx === FIND.psalm ? 1 : 0], put = im => { c.drawImage(im, x - w * .54, y - 240, w * 1.08, 240); };      // 240 units of it
      c.save(); c.globalAlpha = nx === FIND.psalm ? .42 : .62; put(B[0]); const v = seenBy(nx, 135); if (v > .02) { const lx = clamp((P.x + 14 - nx) / w, -.55, .55), q = BTMP.getContext('2d'); q.globalCompositeOperation = 'copy'; q.drawImage(B[1], 0, 0, 80, 480); q.globalCompositeOperation = 'destination-in'; q.save(); q.translate(40 + lx * 80, 312); q.scale(74, 215); const g = q.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.45, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(-9, -9, 18, 18); q.restore(); c.globalAlpha = clamp(v * .8); put(BTMP); }
      if (nx === FIND.cord) { const v2 = seenBy(nx, 150), yy = y - 196; c.globalAlpha = .16 + .5 * v2; c.lineCap = 'round'; for (const [dy, sl, l] of [[0, 2, 1.3], [3.1, 1.4, 1.1]]) { c.strokeStyle = dy ? '#4d1c1c' : '#642422'; c.lineWidth = l; c.beginPath(); c.moveTo(x - w * .48, yy + dy - sl); c.quadraticCurveTo(x, yy + dy + 4, x + w * .48, yy + dy + sl - 2); c.stroke(); } c.lineWidth = 1; c.beginPath(); c.moveTo(x + w * .2, yy + 4); c.quadraticCurveTo(x + w * .24, yy + 11, x + w * .19, yy + 19); c.stroke(); }
      c.restore(); } }
  // a touch on the coin as it shines: it is found
  function coinTouch(sx, sy2) { if (st.coin || !st.lamp || Math.abs(FIND.coin - P.x) > 150) return false; const x = FIND.coin - cam, y = sy(FIND.coin) + 13; if (Math.hypot(sx - x, (sy2 - y) * .8) > 30) return false; st.coin = st.t; try { localStorage.setItem('pp-l4-coin', '1'); } catch (e) {} if (audio()) for (const [f, d] of [[2380, 0], [3560, .02], [2960, .16]]) hiss(f, 34, .05, .22, 'bandpass', d); return true; }
  // THE WOOD HE WALKS THROUGH is of solid firs (tower3d.js, tw3Wood; owner: "Can we use these built trees as the "walk thru trees" in opening to this level... have branches start are about 10 feet up though"): the six
  // near trunks stand where they always did, on his own path and in front of him (NEARS: x, width, whose ground); twelve more stand back from the path behind him, paler with distance. The ground is a hill's back that bends away from us (owner: "remove a few of the far tree since I am imagining we're on a hill and it bends away from us"): past its brow (BROW metres) it falls (fall), so the further trees stand lower, their feet out of sight. All are seen from one
  // point at his eye level, so as he walks the near ones pass the far ones and we look up into their boughs.
  const BROW = 5.5, fall = d => .021 * Math.max(0, d - 1) ** 2;
  const NEARS = [2380, 2520, 2700, 2860, 3050, 3190, 3385, 3530, 3725, 3870, 4055, 4215, 4400, 4590, 4745, 4930].map(x => [x, 30 + (x % 7) * 3, x]).concat([[TREE + 40, 46, TREE]]), BACKS = (() => { const r = rng(87), o = []; for (let i = 0; i < 12; i++) { const d = 2.4 + 10.5 * Math.pow((i + .5) / 12, 1.15), u = (i * .618 + .13) % 1; o.push([2330 - d * 26 + u * (860 + d * 30), d, 17 + r() * 8, r() * 6.28, d > 8 ? 5 : 3 + i % 2, (r() - .5) * .03]); } for (const [n, s] of [[1, 905], [2, 1590], [3, 2265]]) for (const b of o.slice(0, 12)) { const x = b[0] + s + (r() - .5) * 90; if (x < TREE + 60 + b[1] * 30) o.push([x, ...b.slice(1), b]); } return o.sort((a, b) => b[1] - a[1]); })();      // the wood's further stretches use the same twelve trees' pictures over again at their own distances (the seventh: which one), so it costs no more memory
  let FEET = [];
  // UNDERBRUSH (owner: "I want long layers of underbrush - not little puff - maybe paint and cut ferns"): three long unbroken banks of painted sword fern, salal and huckleberry: along the hill's brow, just behind his path, and a low
  // one before him; the paintings repeat without a seam. BR: metres beyond the path, height in metres, which painting, where in it the bank begins. Do not bring back single clumps.
  const BR = [{ d: 5.2, h: 1.0, n: 'fern1', o: 0 }, { d: 1.1, h: .74, n: 'fern1', o: 900 }, { d: -2.3, h: .4, n: 'fern2', o: 300 },
    { d: -3.6, h: .64, n: 'fern2', o: 1500 }, { d: -4.1, h: .76, n: 'fern2', o: 650 }];      // the last two are ONE thick bank nearest us, its foot below the picture's edge (owner: "one more layer above the most foreground fern layer with more ferns and which goes to bottom edge of screen")
  // the pieces of a bank: [x on the screen, its foot, its height's share, metres along]; the one on the brow follows the ground
  const BP = 40; function brushAt(n) { const o = []; if (cam > CUT0 + 1200) return o; const b = BR[n], x0 = cam + VW / 2, k = FL / (FL / TM + b.d), ey = EYE + camY / TM;
    for (let x = 0; x <= VW; x += BP) { const wx = x0 + (x - VW / 2) / k * TM, e = clamp((wx - WOOD + 260) / 420) * clamp((CUT0 + 60 - wx) / 300), g = n === 2 ? clamp(1.15 + 1.5 * Math.sin(wx * .0071 + 1)) : 1; o.push([x, n ? GY - EYE * TM + ey * k + 4 : gtop(x + cam) + 7, Math.sqrt(e * g), wx / TM]); } return o; }
  function brush(c, n) { const b = BR[n], L = LAY[b.n]; if (!layOk(b.n)) return; const im = LIM[b.n], k = FL / (FL / TM + b.d), z = b.h * k / 130, kx = im.width / L[2], A = brushAt(n), w = BP / z, up = L[3] - L[1];
    for (let i = 0; i + 1 < A.length; i++) { const [x, y0, h, m] = A[i], h2 = Math.max(h, A[i + 1][2]), sink = q => n < 2 ? 0 : (1 - A[q][2]) * (n > 2 ? 130 : 70), y = y0 + sink(i);      /* where a bank before him ends it goes down out of the picture, never a square scrap */ if (h2 < .2) continue; c.globalAlpha = clamp((h2 - .2) * (n < 2 ? 1.7 : 5)); const u = (m * k / z + b.o + 1e3 * L[2]) % L[2], w1 = Math.min(w, L[2] - u), lean = -(.02 + .05 * st.sq) * Math.sin(st.t * .05 + m * .9) - .05 * st.sq;      // leaning from its foot in the gale
      c.save(); c.transform(1, (A[i + 1][1] + sink(i + 1) - y) / BP, lean, 1, x, y); const put = (a, q, X) => c.drawImage(im, a * kx, 0, q * kx, im.height, X, -up * z * h2, q * z + .7, L[3] * z * h2); put(u, w1, 0); if (w1 < w) put(0, w - w1, w1 * z); c.restore(); } c.globalAlpha = 1; }
  function breath(c, open) {      /* open: over the wood's true floor it lies on the ground and among the ferns, not cut along a line */ if (P.x > CUT0 + 60) return; const y = sy(P.x), a = .36 * clamp((CUT0 + 60 - P.x) / 120); c.save(); if (!open) { c.beginPath(); c.moveTo(-2, -2); for (let x = -8; x <= VW + 8; x += 16) c.lineTo(x, gtop(x + cam) + 2); c.lineTo(VW + 2, -2); c.clip(); } c.translate(P.x - cam, y - (open ? 104 : 88)); c.scale(1, .62); const g = c.createRadialGradient(0, 0, 0, 0, 0, 230); g.addColorStop(0, `rgba(112,122,158,${a})`); g.addColorStop(.45, `rgba(104,113,150,${a * .5})`); g.addColorStop(1, 'rgba(96,104,140,0)'); c.fillStyle = g; c.fillRect(-230, -230, 460, 460); c.restore(); }      // a breath of mist behind him, from the start to the treeline, so he reads against the dark wood (rule 6)
  // THE TREES BEHIND HIM are each drawn once from its own 3D model, straight on (owner: "game seems to lag a bit"), and slide as pictures at their own distance, leaning in the gale; the six near ones stay live solids, for one sees round those.
  // BKS: for each tree its picture, its half width, and how far its foot is below the picture's top; made one a frame at the level's start, long before the wood is in sight
  let BKS = []; const BSC = 1.25;
  function bakeBack(i) { if (BACKS[i][6]) { const j = BACKS.indexOf(BACKS[i][6]); if (BKS[j] === undefined) bakeBack(j); BKS[i] = BKS[j]; return; } const [, d, H, t, m, l] = BACKS[i], D = FL / TM, k = FL / (D + d), zt = 1.6 + 470 / k, hw = Math.ceil(2.9 * k), vh = Math.ceil((zt + .5) * k), n = mk(hw * 2 * BSC, vh * BSC), q = n.getContext('2d'), u = clamp(d / 13); q.scale(BSC, BSC);
    if (tw3Wood(q, { D, f: FL, eye: EYE, cy: (zt - EYE) * k }, [[0, d, H, t, m, 0, l, .06 + .034 * u, .066 + .038 * u, .1 + .066 * u, 0]], hw * 2, vh, BSC, 0, 0)) BKS[i] = { n, hw, foot: zt * k }; else BKS[i] = null; }
  function backTree(c, i, x, y, o) { if (BKS[i] === undefined) bakeBack(i); const b = BKS[i]; if (!b) return; const h = Math.min(b.n.height / BSC, o ? o - y + b.foot : 1e4), lean = -.012 * Math.sin(st.t / 60 * 1.6 + i * 2.1) * (1 + 2.5 * st.sq) - .02 * st.sq; if (h <= 0) return;      // o: the brow's row, below which its foot is out of sight
    c.save(); c.transform(1, 0, lean, 1, x, y); c.drawImage(b.n, 0, 0, b.n.width, h * BSC, -b.hw, -b.foot, b.hw * 2, h); c.restore(); }
  function wood3(c, front, in3, band = 0) {      // band: with the ferns about them, the trees of one depth at a time, 1 the furthest (gate3d.js, o.fern)
    if (!front) for (let i = 0, q = P.x > 1000 ? 99 : 1; i < BACKS.length && q > 0; i++) if (cam <= CUT0 + 1500 && BKS[i] === undefined) { bakeBack(i); q--; }
    const x0 = cam + VW / 2; if (cam > CUT0 + 1500) return true; const D = FL / TM, ey = EYE + camY / TM, W = { D, f: FL, eye: ey, cy: GY - EYE * TM }, gu = st.sq, L = [];
    if (front) NEARS.forEach(([x, w, bx], i) => { if (Math.abs(x - x0) < VW / 2 + 330) L.push([(x - x0) / TM, 0, w * .46 / TM / .0106, i * 1.9 + .4, i % 3, hAt(bx) / TM, 0, .054, .058, .086]); });
    else {
      L.ix = []; for (const [bi, [x, d, H, t, m, l]] of BACKS.entries()) { const X = (x - x0) / TM, k = FL / (D + d); if (Math.abs(X * k) > VW / 2 + 3.2 * k) continue; const u = clamp(d / 13); L.ix.push(bi); L.push([X, d, H, t, m, hAt(Math.min(x, TREE)) / TM - fall(d), l, .06 + .034 * u, .066 + .038 * u, .1 + .066 * u, d > BROW ? gtop(cam + VW / 2 + X * k) + 4 + 14 * clamp((x0 - CUT0) / 200) : 0]); } }
    // those on this side of the brow throw shadows in the glare with the rest (rockShadows); one slipping behind a near trunk takes its shadow with it (owner: "some mystery shadows")
    if (!front) FEET = L.filter(q => q[1] <= BROW).map(([X, d, H, , , z]) => { const k = FL / (D + d), x = VW / 2 + X * k, hw = .0135 * H * k; let v = 1; for (const [nx, w] of NEARS) v = Math.min(v, clamp((Math.abs(x - nx + cam) - w * .3) / (hw + w * .3))); return [x, W.cy + (ey - z + .1) * k, hw * v]; });
    // what is over the brow is hidden by the hill's own line, not cut square (owner: "remove stumps")
    // with the hill a model, each of those stands on the model's own ground at its own distance, its foot in the grass (footGrass)
    if (!front && !GT3.bad) { const E = gEye(); L.forEach(([X, d, H, , , z, , , , , o], i) => { const k = FL / (D + d), x = VW / 2 + X * k; if (band && ((Z => band === 1 ? Z <= 640 : band === 2 ? Z > 640 || Z <= 300 : Z > 300)(d * TM))) return; const Zd = d * TM, k3 = GW.D / (GW.D + Zd), yh = E[5] + (eyeY() - hillH(cam + VW / 2 + (x - VW / 2) / k3, Zd)[0]) * k3 + 3, m = clamp((BACKS[L.ix[i]][0] - WOOD + 260) / 200), y = lerp(gtop(cam + x) + 1.5, yh, m); c.save(); c.beginPath(); c.rect(-2, -900, VW + 4, 900 + y); c.clip(); backTree(c, L.ix[i], x, W.cy + (ey - z) * k, 0); c.restore(); FEET.push([x, y, .0135 * H * k, 1, k3]); }); return true; }
    if (!front) { const up = new Path2D(); up.moveTo(-2, -900); for (let x = -8; x <= VW + 8; x += 8) up.lineTo(x, gtop(x + cam) + 1.5); up.lineTo(VW + 2, -900); c.save(); c.clip(up); L.forEach(([X, d, , , , z, , , , , o], i) => { if (o) backTree(c, L.ix[i], VW / 2 + X * FL / (D + d), W.cy + (ey - z) * FL / (D + d), 0); }); c.restore();
      L.forEach(([X, d, , , , z, , , , , o], i) => { if (!o) backTree(c, L.ix[i], VW / 2 + X * FL / (D + d), W.cy + (ey - z) * FL / (D + d), 0); }); return true; }
    const ok = tw3Wood(c, W, L, VW, VH, DPR, st.t, gu);
    return ok; }
  // painted tufts at the feet of the last trees, where the hill's grass begins (build 1065), so no trunk is cut square on the pale ground
  let CAPD = null; function footGrass(c) { if (GT3.bad || !CAPI || !CAPI.ok || P.x < TREE - 700) return; const TF = [[0, 117], [123, 125], [254, 216], [476, 92]]; if (!CAPD) { CAPD = toned(760, 152, CAPI, 0, 0, 'rgb(84,84,104)'); const g = CAPD.getContext('2d'), v = g.createLinearGradient(0, 112, 0, 147); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, '#000'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = v; g.fillRect(0, 112, 760, 40); } c.save(); for (const [x, y0, hw, , sz = .9] of FEET) { const y = y0 + (sz < .9 ? 0 : 13); const wx = x + cam, a = clamp((wx - CUT0 + 260) / 260); if (a <= 0 || x < -60 || x > VW + 60) continue; c.globalAlpha = a * .8; const n = Math.round(wx / 3); for (let i = -2; i <= 2; i++) { const [tx, tw] = TF[(n * 7 + i + 90) % 4], h = (15 + ((n * 13 + i * 29 + 999) % 7) * 1.5) * sz; c.drawImage(CAPD, tx, 52, tw, 96, x + i * hw * .55 - h * tw / 192, y - h * .72 + 3, h * tw / 96, h); } } c.restore(); }
  function trunk(c, x, base, w, col) { if (x < -80 || x > VW + 80) return; c.fillStyle = col; c.beginPath(); c.moveTo(x - w * .62, base + 18); c.quadraticCurveTo(x - w * .5, base - 60, x - w * .46, 0); c.lineTo(x + w * .46, 0); c.quadraticCurveTo(x + w * .5, base - 60, x + w * .62, base + 18); c.fill();
    c.fillStyle = 'rgba(120,128,160,.10)'; c.fillRect(x - w * .46, 0, 2, base); }
  // the searchlight as ONE light (owner: "the spotlight needs a little work to stay a cohesive whole"): a cone from the lamp's own size
  // out to the ground, one baked soft cone (CONE) so its edge is soft all the way along and its heart brightest, dimming a little with
  // distance; it runs on past the ground and is clipped to the ground line, so it ends exactly where it lands; the pool on the ground is
  // as wide as the cone's foot (longer the lower the beam comes in) and a breath of lit rain round the foot joins the two; the lamp's
  // glow ties it to the nose. All laid on by adding light, all scaled by one strength (the squall hides it as one).
  // the cone, baked once: 512 x 128, its half-height growing from .07 to 1 along it, soft across (brightest on its line), a little
  // dimmer with distance; stretched each frame from the lamp to past the ground (one drawImage, no bands)
  let CONE = null;
  function coneTex() { const W = 512, H = 128, c = mk(W, H), q = c.getContext('2d'), im = q.createImageData(W, H), d = im.data;
    for (let x = 0; x < W; x++) { const u = x / (W - 1), h = (.07 + .93 * u) * H / 2, along = 1.5 * (u < .02 ? u / .02 : 1) * Math.pow(1 - u, 1.7);      /* like a torch in rain far off (owner: "It can just keep going and fade toward the end. Think how flashlight looks in distance"): brightest at the lamp, dimming smoothly all the way out to nothing, no end */      // and fades out past the ground, so it never ends on a straight cut
      for (let y = 0; y < H; y++) { const t = Math.abs(y + .5 - H / 2) / h, k = t >= 1.25 ? 0 : t <= 0 ? 1 : Math.pow(Math.max(0, 1 - Math.pow(t / 1.25, 2)), 2.2), o = (x + y * W) * 4;
        d[o] = 215; d[o + 1] = 226; d[o + 2] = 248; d[o + 3] = Math.round(255 * Math.min(1, .3 * k * along)); } }
    q.putImageData(im, 0, 0); return c; }
  function searchlight(c, open) {      // open: nothing to cut out of it, the hill and wall are drawn over it
    const B = st.beam, H = st.heli; if (mode !== 'out' || !GUNSIL || !st.heliOn || B.a < .03) return;
    const [sx, syy] = heliPt(H, GUN.lamp[0], GUN.lamp[1]), pl = poolOf(B.d), op = lampOpen(), a = B.a * op * (doorNear() ? 1 - clamp((P.x - NEAR_DOOR) / 70) : 1), g = st.glare; if (a < .02) return;
    const tx = B.x - cam, ty = sy(B.x) + pl.dy, hill = -Math.atan2(hAt(B.x + 40) - hAt(B.x - 40), 80);      // the pool lies along the slope of the hill under it
    const rx = pl.rx, ry = rx * .28;
    // the gunship is always behind the ring wall, so its light never falls on the wall's face or over it: that face is cut out of the cone and the lamp (owner: "Spotlight shouldn't be in front of wall")
    const wtop = GY + camY - RISE + 60; c.save();
    if (!open && wallOn() && SDE.length) { c.beginPath(); c.rect(-10, -10, VW + 20, VH + 20); if (SDE.length) { c.moveTo(SDE[0][0], SDE[0][2]); for (const [x, y] of SDE) c.lineTo(x, y); c.lineTo(VW + 420, -10); c.lineTo(VW + 420, wtop); for (let i = SDE.length - 1; i >= 0; i -= 4) c.lineTo(SDE[i][0], SDE[i][2]); c.closePath(); } c.clip('evenodd'); }
    if (!((sx < -300 && tx < -300) || (sx > VW + 300 && tx > VW + 300))) {
      // the cone, from the lamp out to the pool, its far end as wide as the pool: far off a thin dim shaft, coming at us a great widening fan
      const L = Math.hypot(tx - sx, ty - syy), ang = Math.atan2(ty - syy, tx - sx), L2 = L * 2.2, hw = rx * 1.05 / (.07 + .93 / 2.2) / 1.3;      // it runs on well past where it meets the hill, fading out, as wide as before where it meets it
      c.save(); c.globalCompositeOperation = 'lighter'; c.translate(sx, syy); c.rotate(ang); c.globalAlpha = a * (.45 + .55 * pl.a);
      if (!CONE) CONE = coneTex(); c.drawImage(CONE, 0, -hw * 1.3, L2, hw * 2.6); c.restore();
      // no pool at its end (owner: "The searchlight doesn't need a elliptical end"): the cone simply fades out where it lands
    }
    // the lamp, and the GLARE as it points at us: a bloom that swells over the whole picture and a wash of light (he is drawn black after this)
    c.save(); c.globalCompositeOperation = 'lighter';
    { const R0 = 30 + 760 * g, lg = c.createRadialGradient(sx, syy, 0, sx, syy, R0); lg.addColorStop(0, `rgba(244,247,255,${(.85 * a + .1).toFixed(3)})`); lg.addColorStop(.12, `rgba(230,236,252,${(.3 * a + .04 + .38 * g).toFixed(3)})`); lg.addColorStop(.5, `rgba(225,232,250,${(.06 * a + .2 * g).toFixed(3)})`); lg.addColorStop(1, 'rgba(220,228,250,0)'); c.fillStyle = lg; c.fillRect(sx - R0, syy - R0, R0 * 2, R0 * 2); }
    c.restore(); c.restore();
    if (g > .01 && !open) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(205,214,240,${(.24 * g).toFixed(3)})`; c.fillRect(0, 0, VW, VH); c.restore(); }
  }
  // the far wood behind the cut, laid in 8 px slices that each stand on the ground under them (the hill is too long for one bake to fit)
  // build 701 (owner: "do they sway in wind too?", then "Add far sway"): the far firs sway; each column of a band is drawn as its solid foot,
  // fixed, and its crowns in a few layers above, each shifted sideways a little more the higher it is (none at the foot, most at the tops), by a
  // wind that wanders along the land and leans right and harder in a squall; plain shifted draws (a tilted draw halved the frame rate)
  const swayAt = wx => (1 + 3.2 * st.sq) * (.5 + .5 * Math.sin(st.t * .03 + wx * .006)) + (.5 + st.sq) * .7 * Math.sin(st.t * .07 + wx * .017);
  // each band in a few wide pieces, each leaning with the wind from its foot and lying along the slope (one drawing a piece: it was some six hundred small ones a frame)
  function band(c, n, u, x, w, foot, dy, slope, d) { const L = LAY[n]; c.save(); c.transform(1, slope, -d / (foot - L[1]), 1, x + d * foot / (foot - L[1]), dy); lay(c, n, u, w + .5 / DPR, 0, 999, 0, 0); c.restore(); }      // half a pixel over its neighbour: a whole one drew a dark hairline at every join
  function drawWA(c) { const ox = -cam * WA_D, oy = camY * WA_D, P2 = 96; c.fillStyle = '#14162a'; c.fillRect(0, 409 + oy, VW, VH - 409 - oy); for (let x = 0; x < VW; x += P2) { const u = x - ox, w = Math.min(P2, 1113 - u); if (w <= 0) break; band(c, 'wa', u, x, w, 410, oy, 0, swayAt(x + cam * WA_D) * .6); } }
  // THE FAR FOREST, down in the valley: it moves at its own far pace (WB_D) and so stands at its own far level too, sinking only a little as he climbs. It had been stood on the hill's near edge, and slid against everything there (owner: "trees fade out as we near"): do not bring back
  function drawWood(c) { const P2 = 48, Y = () => camY * .1; c.fillStyle = '#0f111b'; c.beginPath(); c.moveTo(-2, VH + 2); for (let x = 0; x <= VW + P2; x += P2) c.lineTo(x, 437 + Y(x)); c.lineTo(VW + P2, VH + 2); c.fill();
    for (let x = 0; x < VW; x += P2) { const u = x + cam * WB_D, y = Y(x), sl = (Y(x + P2) - y) / P2; if (u + P2 <= 1452) band(c, 'wb', u, x, P2, 440, y, sl, swayAt(x + cam * WB_D)); else { const v = Math.max(0, 2904 - u - P2); c.save(); c.translate(2 * x + P2, 0); c.scale(-1, 1); band(c, 'wb', Math.min(v, 1452 - P2), x, P2, 440, y + sl * P2, -sl, -swayAt(x + cam * WB_D)); c.restore(); } }      /* past the painting's end it runs back, turned about */ }
  // lying flat, dropping or getting up, tilted to the hill under him
  function drawLying(c, a) { const Lp = st.lie, x = P.x - cam, y = sy(P.x) + 2, ang = -Math.atan2(hAt(P.x + 40) - hAt(P.x - 40), 80);
    c.save(); c.translate(x, y); c.rotate(ang); c.translate(-x, -y); const t0 = FIG_TINT; FIG_TINT = mix(C.figOut, [8, 9, 14], st.caught ? .85 : .3 + .6 * st.glare);      // flat in the wet grass, a step darker
    if (Lp.k === 'up') drawFrame(GUP[Math.min(GUP.length - 1, Math.floor(Lp.t / 5))], UP_META, x + UP_DX * CHR_K, y, 1, a);
    else drawFrame(DRP[Lp.k === 'down' ? DRP.length - 1 : Math.min(DRP.length - 1, Math.floor(Lp.t / 5))], DROP_META, x, y, 1, a);
    FIG_TINT = t0; c.restore(); }
  // a boulder: an uneven lump, flatter on its downhill side, sunk in the grass, a dull edge of moonlight on its top
  let BOULI = null;      // painted (assets/l4-boulder.webp, bake-boulder.py), its foot in the grass
  // the hill's slope on the screen at world x, as an angle: a rock sits tilted to it, its flat underside on the ground (owner: "make rocks tilt to sit on road in right way")
  const slopeAt = wx => Math.atan2(sy(wx + 40) - sy(wx - 40), 80);
  function boulder(c, wx) { const x = wx - cam, y = sy(wx) + 10; if (x < -120 || x > VW + 120) return; c.save(); c.translate(x, y); c.rotate(slopeAt(wx)); if (BOULI && BOULI.ok) c.drawImage(BOULI, -84, -76, 168, 168 * BOULI.height / BOULI.width); c.restore(); }
  // build 697 (owner: "maybe a few less of little rocks"): 44, was 70; laid once
  let STONES = null;
  function stoneList() { if (STONES) return STONES; const r = rng(21); STONES = []; for (let i = 0; i < 44; i++) { const wx = CUT0 + 60 + r() * (CUT1 - CUT0 - 120), w = 6 + r() * 16, dy = 4 + r() * 18; STONES.push([wx, w, dy]); } return STONES; }
  function stones(c) { c.fillStyle = '#171824'; for (const [wx, w, dy] of stoneList()) { const x = wx - cam; if (x < -30 || x > VW + 30) continue; c.beginPath(); c.ellipse(x, sy(wx) + dy, w, w * .45, slopeAt(wx), Math.PI, 0); c.fill(); } }
  // build 697 (owner: "when light shines at us ... can we make long shadows that extend to us from each rock for consistency sake"): in the glare the light is behind
  // every rock, so each throws a long shadow down the lit ground toward us, fanning away from the lamp
  let SHC = null, SOFT = null;
  function rockShadows(c, lit3) { const g = st.glare, HX = lit3 ? CUT0 - 560 : 9e9; if (g < .02 || !GUNSIL || cam > HX) return;      /* HX: from here on the hill's model throws its own */ const lx = heliPt(st.heli, GUN.lamp[0], GUN.lamp[1])[0];
    // build 697 (owner: "you could have gradient of darkness on slope road too from the screen edge up to hill slope"): the ground nearest us, furthest from the light, falls dark toward the bottom edge
    { let top = VH; for (let x = 0; x <= VW; x += 40) top = Math.min(top, gtop(x + cam)); c.save(); if (lit3) { c.beginPath(); c.rect(-2, 0, HX + 60 - cam, VH + 2); c.clip(); } c.clip(groundPath());
      const gr = c.createLinearGradient(0, VH, 0, top); gr.addColorStop(0, `rgba(10,11,17,${(.7 * g).toFixed(3)})`); gr.addColorStop(.6, `rgba(10,11,17,${(.25 * g).toFixed(3)})`); gr.addColorStop(1, 'rgba(10,11,17,0)'); c.fillStyle = gr; c.fillRect(0, top, VW, VH - top); c.restore(); }
    // they run straight away from the ground under the light, as long shadows do, so they fan out to both sides; build 704 (owner: "their ends have
    // corners that stick out.... needs to be more 'connected' to rocks themselves and run along ground not air"): each starts tucked under its
    // rock's foot, keeps the rock's width, ends in a soft round tip, and all are clipped to the ground so none runs up into the sky
    const vy = sy(st.beam.x) - 60; if (!SHC) SHC = mk(VW / 2, VH / 2); const q = SHC.getContext('2d');      // the layer is half the size: every edge a little soft, and a quarter of the work and memory (the shadow review, Dec 27 2026)
    q.save(); q.scale(.5, .5); q.globalCompositeOperation = 'source-over'; q.fillStyle = '#fff'; q.fillRect(0, 0, VW, VH);
    q.clip(groundPath());
    // all the shadows go on one hidden layer, white where none, the darkest one winning where they cross (no stacking), three widths for a soft
    // edge; the layer then darkens the ground beneath ('multiply')
    q.globalCompositeOperation = 'darken';
    const shade = k => `rgb(${255 - k * 215 | 0},${255 - k * 213 | 0},${255 - k * 195 | 0})`;
    // build 707 (owner: "each shadow should be a quadrilateral with two corners at the two corners that form the base of the rock and the other
    // two corners against the edge of the frame"): from each base corner a straight edge runs away from the ground under the light to the frame
    const toEdge = (px, py, dx, dy) => { let t = (VH + 2 - py) / dy; if (dx > 0) t = Math.min(t, (VW + 2 - px) / dx); else if (dx < 0) t = Math.min(t, (-2 - px) / dx); return [px + dx * t, py + dy * t]; };
    const near = [];
    const one = (x, y, hw, a, ink, R = 0) => {      // R: a rock's, which runs only that far, fades to nothing and ends round (owner: "rocks should make much smaller shadows"); 0: a trunk's, to the frame's edge
      const ca = Math.cos(a), sa = Math.sin(a), A = [x - hw * ca, y - hw * sa], B = [x + hw * ca, y + hw * sa], Vy = Math.min(vy, y - 150);
      const ray = P => { const dx = P[0] - lx, dy = P[1] - Vy, n = Math.hypot(dx, dy); return R ? [P[0] + dx / n * R + (x - P[0]) * .4, P[1] + dy / n * R] : toEdge(P[0], P[1], dx / n, dy / n); }, EA = ray(A), EB = ray(B);
      const mx = (EA[0] + EB[0]) / 2, my = (EA[1] + EB[1]) / 2, gr = q.createLinearGradient(x, y, mx, my); gr.addColorStop(0, shade(.62 * g)); gr.addColorStop(R ? .5 : .35, shade((R ? .26 : .4) * g)); gr.addColorStop(1, shade(R ? 0 : .22 * g));
      q.fillStyle = gr; q.beginPath(); q.moveTo(A[0], A[1]); q.lineTo(EA[0], EA[1]);
      if (R) q.quadraticCurveTo(mx + (mx - x) * .3, my + (my - y) * .3, EB[0], EB[1]); else if (Math.abs(EA[1] - EB[1]) > 1 && (EA[1] < VH || EB[1] < VH)) { if (EA[0] > VW || EB[0] > VW) q.lineTo(VW + 2, VH + 2); if (EA[0] < 0 || EB[0] < 0) q.lineTo(-2, VH + 2); }
      q.lineTo(EB[0], EB[1]); q.lineTo(B[0], B[1]); q.closePath(); q.fill(); near.push([A, B, EA, EB, x, y, mx, my, ink, R]); };
    if (!lit3) for (const [wx, w, dy] of stoneList()) { const x = wx - cam; if (x < -200 || x > VW + 200 || Math.abs(wx - P.x) < 34) continue;      /* none at his own feet: it read as a second shadow of him */ one(x, sy(wx) + dy, w * .95, slopeAt(wx), [23, 24, 36], 14 + w * 2.6); }
    if (!lit3) for (const bx of CPS.slice(1)) { const wx = bx + 46, x = wx - cam, a = slopeAt(wx); if (x < -300 || x > VW + 300) continue; one(x + 2 * Math.cos(a) - 6 * Math.sin(a), sy(wx) + 10 + 6 * Math.cos(a), 72, a, [18, 19, 28], 230); }
    // build 714 (owner: "put shadows on tree trunks too (in same way)"): the near trunks and the treeline trunk throw theirs from their foot; his own (build 711) taken out (owner: "pilgrim shouldn't have bottom shadow")
    // build 716 (owner: "quad shadow on trees need to start at their base corners"): from the trunk's own foot corners (its flare, .62 of its width each side, 18 px into the ground), level as the trunk's foot is
    for (const [tx, w, bx] of NEARS) { const ww = w, x = tx - cam; if (x < -300 || x > VW + 300 || tx > HX) continue; one(x, sy(bx) + 18, ww * .66, 0, [13, 14, 21]); }
    if (cam + VW > WOOD - 500 && cam < CUT0 + 500) for (const [x, y, hw] of FEET) if (hw > .5 && x + cam < HX) one(x, y, hw, 0, [14, 15, 23]);
    // a drift's shadow: one long soft band at its foot, on our side of it
    if (layOk('fern1') && layOk('fern2')) { if (!SOFT) { SOFT = mk(1, 64); const e = SOFT.getContext('2d'), gr = e.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(40,42,60,.62)'); gr.addColorStop(.4, 'rgba(40,42,60,.3)'); gr.addColorStop(1, 'rgba(40,42,60,0)'); e.fillStyle = gr; e.fillRect(0, 0, 1, 64); }
      q.globalCompositeOperation = 'source-over'; q.globalAlpha = g; for (const n of [0, 1, 2]) for (const [x, y, h] of brushAt(n)) if (h > .3) q.globalAlpha = g * clamp((h - .3) * 1.8), q.drawImage(SOFT, x - BP / 2, y - 12 * h, BP + .5, (38 + 20 * n) * h); q.globalAlpha = 1; q.globalCompositeOperation = 'darken'; }
    q.restore(); c.save(); c.globalCompositeOperation = 'multiply'; c.drawImage(SHC, 0, 0, VW, VH); c.restore();
    // build 720 (owner: "shadow should be as dark as object where it meets corners of object"): at its root each shadow is the thing's own ink, fading
    // into the shadow over its first stretch
    c.save(); c.clip(groundPath());
    for (const [A, B, EA, EB, x, y, mx, my, ink, R] of near) { const L = Math.hypot(mx - x, my - y), f = R ? .26 : Math.min(1, 90 / L), gr = c.createLinearGradient(x, y, x + (mx - x) * f, y + (my - y) * f);
      gr.addColorStop(0, `rgba(${ink},${g.toFixed(3)})`); gr.addColorStop(1, `rgba(${ink},0)`); c.fillStyle = gr;
      const f2 = R ? 1 : Math.min(1, f * 1.8); c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(A[0] + (EA[0] - A[0]) * f2, A[1] + (EA[1] - A[1]) * f2); c.lineTo(B[0] + (EB[0] - B[0]) * f2, B[1] + (EB[1] - B[1]) * f2); c.lineTo(B[0], B[1]); c.closePath(); c.fill(); }
    c.restore(); }
  // the gunship (owner: "Ok let's paint gunship", then "It should be just a black silhouette"): the painted Cobra-kind helicopter
  // (one 2K picture on green, about 15 cents, sources/level4/gunship/; assets/l4-gunship.webp, 720 px for its 16.4 m) used only for its
  // OUTLINE, laid flat black (GUNSIL, made once when it loads). It TURNS in three dimensions (owner: "animation of it turning and changing
  // direction"): seen at yaw a (0 nose right, PI nose left) its side outline is drawn narrowed by cos a and swept across its own width
  // (.9 m) by sin a, so head-on it is a narrow body; the stub wings with their pods, the two skids and the tail rotor are drawn in code so
  // they swing out to both sides as it comes round; the rotor turns in code over the painted hub. GUN: the hub, the searchlight's lens,
  // the tail rotor, the wing and skids in the picture's pixels. Nothing drawn until the picture is in.
  const GUN = { src: 'assets/l4-gunship.webp', hub: [474.9, 13.4], lamp: [657, 195], gun: [679, 209], tail: [62, 62], wing: [468, 160], skid: [422, 607, 218], k: 16.4 * 15 / 716 * .7 };      // .7: the owner's "70% its current size" (build 572)
  const GUN_INK = '#1d2032', GUN_RGB = '29,32,50';      // a storm-dark blue-grey between the far wood and the cloud, not black, so it sits IN the storm (owner: "Helicopter should blend into stormy background more")
  let GUNPIC = null, GUNSIL = null;
  function gunLoad() { if (typeof HE3 !== 'undefined') he3Load(); if (GUNPIC) return; const im = new Image(); im.onload = () => { const c = mk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = GUN_INK; q.fillRect(0, 0, c.width, c.height); GUNSIL = c; GUNPIC = im; }; im.src = GUN.src; }
  const heliY = H => H.ry != null ? H.ry : Math.min(178, sy(H.x) - HALT * H.k - (1 - H.k) * 150);      // never lower than the forest's tops, though he looks from the hilltop
  //      // further off it hangs a little nearer the far horizon
  // THE GUNSHIP AS A TRUE SOLID (heli3d.js; owner, Dec 29 2026: "when near wall it should be turned 45 degrees towards us and not flat - need 3d model for helo"), seen by the hill's own eye; heliPose: where it hangs, for its picture and for every point on it.
  // Its points are still named in the old picture's pixels (GUN), turned here into metres from the hub. The flat silhouette below stands in only when there is no WebGL
  const heliPose = H => HE3.pose(H, H.x - cam, heliY(H), { x: VW / 2, y: gEye()[5], f: GW.D });
  const heliLook = H => { const u = clamp((H.k - .5) / 1), R = st.raid, f = R && R.fl != null && R.t - R.fl < 3 ? 1 - .3 * (R.t - R.fl) : 0; return { near: (R ? .2 + .56 * clamp((H.k - .68) / .32) : .04 + .88 * Math.pow(u, 2.4)) * (1 - .35 * st.sq), dark: R ? 1 : .15 + .45 * clamp((H.k - .5) * 2), spin: st.t * .47, flash: f, door: raidOn() ? .5 * u * u : 0 }; };
  function heliPt(H, px, py) { if (typeof HE3 !== 'undefined' && HE3.gl) { const q = 13.6 / 716; return HE3.see(heliPose(H), (px - GUN.hub[0]) * q, 0, (GUN.hub[1] - py) * q); } const k = GUN.k * H.k, X0 = (px - GUN.hub[0]) * k * Math.cos(H.yaw), Y0 = (py - GUN.hub[1]) * k, cs = Math.cos(H.tilt), sn = Math.sin(H.tilt);
    return [H.x - cam + X0 * cs - Y0 * sn, heliY(H) + X0 * sn + Y0 * cs]; }
  function heli(c) { const H = st.heli, hx = H.x - cam; if (mode !== 'out' || !GUNSIL || !st.heliOn || hx < -260 || hx > VW + 260) return;
    if (typeof HE3 !== 'undefined' && HE3.gl) { c.save(); c.globalAlpha = .98 * (1 - .3 * st.sq); HE3.draw(c, heliPose(H), heliLook(H), DPR, VW, VH); c.restore(); return; }      // the rain veils it, more in a squall
    const [ax, ay] = heliPt(H, GUN.hub[0], GUN.hub[1]), cs = Math.cos(H.yaw), sn = Math.abs(Math.sin(H.yaw)), k = GUN.k * H.k, m = HS * H.k;      // m: screen px a metre
    const sx = (cs < 0 ? -1 : 1) * Math.max(Math.abs(cs), .07), P = (px, py) => [(px - GUN.hub[0]) * k * cs, (py - GUN.hub[1]) * k];
    c.save(); c.translate(ax, ay); c.rotate(H.tilt); c.fillStyle = GUN_INK; c.globalAlpha = .97 * (1 - .3 * st.sq);      // solid, so even far off it reads in front of the far wood (owner: "helo should be in front of backdrop of trees not behind")      // further off, more veiled by the rain      // the rain veils it, more in a squall
    // the body: its side outline narrowed, swept across its width
    const n = sn > .08 ? 7 : 1;
    for (let i = 0; i < n; i++) { const off = n > 1 ? (i / (n - 1) * 2 - 1) * .45 * m * sn : 0; c.save(); c.translate(off, 0); c.scale(k * sx, k); c.drawImage(GUNSIL, -GUN.hub[0], -GUN.hub[1]); c.restore(); }
    // the stub wings across the body, a pod under each tip, swinging out to both sides
    { const [wx, wy] = P(GUN.wing[0], GUN.wing[1]), chord = 1.6 * m * Math.abs(cs), span = 1.7 * m * sn, pw = 2.4 * m * Math.abs(cs) / 2 + .28 * m * sn;
      c.fillRect(wx - chord / 2 - span, wy - .12 * m, chord + span * 2, .24 * m);
      for (const s2 of [-1, 1]) { c.beginPath(); c.ellipse(wx + s2 * span, wy + .45 * m, Math.max(pw, .28 * m), .28 * m, 0, 0, 7); c.fill(); } }
    // the two skids, one each side, on their struts
    { const [x0, sy0] = P(GUN.skid[0], GUN.skid[2]), [x1] = P(GUN.skid[1], GUN.skid[2]), w = 1.05 * m * sn; c.lineWidth = 2.2; c.strokeStyle = GUN_INK; c.beginPath();
      for (const s2 of [-1, 1]) { const o = s2 * w; c.moveTo(x0 + o, sy0); c.lineTo(x1 + o, sy0); c.moveTo((x0 + x1) * .5 - (x1 - x0) * .22 + o, sy0); c.lineTo((x0 + x1) * .5 - (x1 - x0) * .22 + o * .4, sy0 - .9 * m); c.moveTo((x0 + x1) * .5 + (x1 - x0) * .22 + o, sy0); c.lineTo((x0 + x1) * .5 + (x1 - x0) * .22 + o * .4, sy0 - .9 * m); } c.stroke(); }
    // the main rotor: a faint disc seen edge on and one blade caught as it turns; the tail rotor's disc, edge on when it faces us head-on
    c.fillStyle = `rgba(${GUN_RGB},.3)`; c.beginPath(); c.ellipse(0, 0, 7.3 * m, .22 * m, 0, 0, 7); c.fill();
    const bl = Math.cos(st.t * 1.9) * 7.3 * m; c.strokeStyle = `rgba(${GUN_RGB},.85)`; c.lineWidth = 2; c.beginPath(); c.moveTo(-bl, 0); c.lineTo(bl, 0); c.stroke();
    { const [tx, ty] = P(GUN.tail[0], GUN.tail[1]); c.fillStyle = `rgba(${GUN_RGB},.28)`; c.beginPath(); c.ellipse(tx, ty, 1.3 * m * Math.max(.08, Math.abs(cs)), 1.3 * m, 0, 0, 7); c.fill(); }
    c.restore();
  }


  // rain in the distance (owner: "Background can have more rain.. makes it more atmospheric"): behind the near wood, finer, fainter and
  // denser than the near rain, its streaks shorter and slower as far rain looks, and a few soft slanted curtains of heavier rain drifting
  // slowly across the far hills with the wind; all thicker in a squall. One path of lines and a few gradients a frame.
  function farRain(c) {
    const q = st.sq, n = 340 + Math.floor(420 * q), r = rng(st.t % 5 + 11), sl = .5 - .12 * q;
    c.strokeStyle = `rgba(160,170,198,${(.07 + .07 * q).toFixed(3)})`; c.lineWidth = .6; c.beginPath();
    for (let i = 0; i < n; i++) { const x = (r() * (VW + 200) + st.t * 4.5) % (VW + 200) - 100, y = (r() * GY + st.t * 3) % (GY + 20) - 10, l = (5 + 9 * q) * (.6 + r() * .8); c.moveTo(x, y); c.lineTo(x + l * (1 - sl * .3), y + l * sl); }
    c.stroke();
    for (let k = 0; k < 4; k++) {      // curtains: soft slanted bands of rain, each drifting right at its own pace and fading in and out
      const span = VW + 700, x0 = ((k * 397 + st.t * (.35 + k * .08) - cam * .12) % span + span) % span - 350, w = 140 + k * 45, lean = 120 + 60 * q, a = (.045 + .05 * q) * (.55 + .45 * Math.sin(st.t * .006 + k * 1.7));
      if (a <= .005) continue;
      const top = 40, bot = GY + camY, k2 = lean / (bot - top); c.save(); c.transform(1, 0, k2, 1, -k2 * top, 0);      // skewed, so the band and its soft edges lean together
      const g = c.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, 'rgba(150,160,188,0)'); g.addColorStop(.5, `rgba(150,160,188,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(150,160,188,0)');
      c.fillStyle = g; c.fillRect(x0, top, w, bot - top); c.restore();
    }
  }
  function rain(c) {      // driven left to right; a heavy sheet in the squall
    const n = 160 + Math.floor(380 * st.sq), r = rng(st.t % 6 + 1), sl = .55 - .15 * st.sq, len = 12 + 20 * st.sq;
    c.strokeStyle = `rgba(${175 + 50 * st.glare | 0},${185 + 45 * st.glare | 0},${210 + 35 * st.glare | 0},${(.12 + .1 * st.sq + .35 * st.glare).toFixed(3)})`; c.lineWidth = .8; c.beginPath();      // the glare lights the rain
    for (let i = 0; i < n; i++) { const x = (r() * (VW + 300) + st.t * 9) % (VW + 300) - 200, y = (r() * VH + st.t * 6) % VH, l = len * (.6 + r() * .8); c.moveTo(x, y); c.lineTo(x + l * (1 - sl * .3), y + l * sl); } c.stroke();
    const g = st.gust; if (g.ph === 'warn' || st.sq > .05) {      // the gust as a pale veil sweeping across from the left
      const k = g.ph === 'warn' ? clamp(g.t / 110) : 1, vx = g.ph === 'warn' ? -400 + k * (VW + 400) : VW, vg = c.createLinearGradient(vx - 500, 0, vx, 0);
      vg.addColorStop(0, `rgba(140,150,178,${(.12 * Math.max(k, st.sq)).toFixed(3)})`); vg.addColorStop(1, 'rgba(140,150,178,0)'); c.fillStyle = vg; c.fillRect(0, 0, Math.min(VW, vx), VH); }
  }
  // ---------- THE KEEPER (painted, five poses on one sheet, sources/level4/keeper/): 0 stands, 1 pulls, 2 looks down at the boots, 3 points, 4 looks up.
  // Both face right as painted. HE CARRIES NO LANTERN (owner, Dec 28 2026: "lets remove lantern out of gatekeeper hand, since pilgrim has a light just like it"): do not bring back. At the door he stands in the room's warm light
  const KEEPS = { src: 'assets/l4-keeper.webp?v=2', k: 150 / 420, r: [[2, 0, 134, 422, 67, 420], [140, 0, 215, 407, 123, 405]] };
  let KEEP = null;
  // a soft edge tinted by 'multiply' takes the tint itself and shows as a pale rim: laid over itself a few times first its edge is solid, and the last 'destination-in' gives the softness back
  const firm = (q, f) => { for (let i = 0; i < 6; i++) f(q); };
  function keepLoad() { if (KEEP || keepLoad.on) return; keepLoad.on = true; const im = new Image(); im.onerror = () => { keepLoad.on = false; }; im.onload = () => { KEEP = KEEPS.r.map(([x, y, w, h]) => { const n = mk(w, h), z = n.getContext('2d'); firm(z, q => q.drawImage(im, x, y, w, h, 0, 0, w, h)); z.globalCompositeOperation = 'multiply'; z.fillStyle = 'rgb(164,128,106)'; z.fillRect(0, 0, w, h); z.globalCompositeOperation = 'destination-in'; z.drawImage(im, x, y, w, h, 0, 0, w, h); return n; }); }; im.src = KEEPS.src; }
  // HE MOVES BY FILMED FRAMES (owner, Dec 28 2026: "can you make very smooth transitions"; "film the keeper"): one film of him (sources/level4/keeper/film/, cut by cut-film.py), three moves, each beginning in his standing pose and played backwards
  // to come back to it: 2 holds a hand out toward the boots (the pointing move, stopped early), 3 points, 4 looks up. s: frame w, h, columns, boots x, soles y; t: each frame's time (24 a second). KM: the move he is in, how far into it, the way he faces
  const KFILM = { 3: { src: 'point', s: [207, 424, 10, 67, 422], t: [0, 2, 4, 5, 7, 8, 9, 11, 12, 13, 14, 16, 17, 19, 20, 22, 24, 25, 27, 29] }, 4: { src: 'look', s: [142, 424, 16, 68, 422], t: [0, 5, 8, 10, 13, 15, 17, 19, 20, 22, 24, 26, 29, 31, 33, 36] } }, KF_V = 2, KM_TURN = 22; KFILM[2] = { src: 'point', s: KFILM[3].s, t: KFILM[3].t, stop: 8 }; let KM = null;
  // toned for where he is: in the room the stove's fire is behind him, so his back is warm and bright and his face side in a quieter light; in the yard the night's own. One place's moves are held at a time
  function keepFilm(i) { const m = KFILM[i], IN = i === 2; if (m.c) return m.c; if (m.w) return null; m.w = true; const im = new Image(); im.onerror = () => { m.w = false; }; im.onload = () => { const [w, h, C] = m.s, a = mk(im.width, im.height), z = a.getContext('2d'); m.w = false;
      firm(z, q => q.drawImage(im, 0, 0)); z.globalCompositeOperation = 'multiply'; if (IN) for (let x = 0; x < im.width; x += w) { const g = z.createLinearGradient(x, 0, x + w * .62, 0); g.addColorStop(0, 'rgb(255,204,150)'); g.addColorStop(.42, 'rgb(206,166,134)'); g.addColorStop(1, 'rgb(158,132,124)'); z.fillStyle = g; z.fillRect(x, 0, w, a.height); } else { z.fillStyle = 'rgb(116,116,142)'; z.fillRect(0, 0, a.width, a.height); } z.globalCompositeOperation = 'destination-in'; z.drawImage(im, 0, 0);
      m.c = a; }; im.src = 'assets/l4-keep-' + m.src + '.webp?v=' + KF_V; return null; }
  function keepFree(ks) { for (const k of ks) KFILM[k].c = null; }
  function keeper(c, i, x, y, face, live = true) { if (!KEEP) return; const K = KEEPS.k, IN = st.inside && st.inside.room;
    const still = (n, f) => { const [, , w, h, bx, by] = KEEPS.r[n]; c.save(); c.translate(x, y); c.scale(f, 1); c.drawImage(KEEP[n], -bx * K, -by * K, w * K, h * K); c.restore(); };
    if (!live) { still(i, face); return; } if (!KM || KM.st !== st.inside || KM.room !== IN) { KM = { st: st.inside, room: IN, m: i || (IN ? 2 : 4), s: i ? 99 : 0, f: face, t: st.t, turn: 0 }; }
    const A = keepFilm(IN ? 2 : 4), B = IN ? A : keepFilm(3);
    if (A && B) { let dt = clamp(st.t - KM.t, 0, 4); const end = m => KFILM[m].stop || KFILM[m].t[KFILM[m].t.length - 1]; KM.s = Math.min(KM.s, end(KM.m));
      if (KM.turn > 0) KM.turn = Math.max(0, KM.turn - dt); else if (KM.s > 0 && (KM.m !== i || KM.f !== face)) KM.s = Math.max(0, KM.s - .4 * dt); else if (KM.f !== face) { KM.f = face; KM.turn = KM_TURN; } else if (i) { KM.m = i; KM.s = Math.min(end(i), KM.s + .4 * dt); }
      const m = KFILM[KM.m], [w, h, C, bx, by] = m.s; let j = 0; while (j < m.t.length - 1 && m.t[j + 1] <= KM.s + .01) j++;
      const one = (f, a) => { c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(f, 1); c.drawImage(m.c, j % C * w, (j / C | 0) * h, w, h, -bx * K, -by * K, w * K, h * K); c.restore(); }, u = 1 - KM.turn / KM_TURN, e = v => v * v * (3 - 2 * v);
      if (u < 1) { one(-KM.f, u < .5 ? 1 : 1 - e((u - .5) / .5)); one(KM.f, u < .5 ? e(u / .5) : 1); } else one(KM.f, 1); }
    else still(0, face);
    KM.t = st.t; }
  // the doorway as a place: a point x on the land, z metres in behind the wall, standing on the sill -> [screen x, y, scale]
  // a place on the floor there: x as along his path, z metres in from it
  function doorPt(x, z) { const top = GY + camY - RISE, vx = VW / 2, k = 12.5 / (12.5 + z); return [vx + (x - cam - vx) * k, top - 133 + 133 * k, k]; }      // a ship's door, stepped over (owner: "Isn't doorkeeper too high in room, door is step over type"): the floor inside is level with the ground outside, and the raised sill hides the soles on it
  const doorClip = c => { const top = GY + camY - RISE, q = 104 / 420; holePath(c, fx(470), gy(1137), 327 * GW.kx, 540 * GW.ky, 17, 0); c.clip(); holePath(c, FDX + LF[0] * q, top - 175 + LF[1] * 175 / 708, LF[2] * q, LF[3] * 175 / 708, 79 * q, GW.z); c.clip(); };
  // THE PULL IN (owner, Dec 28 2026: "making sure both sprites move and interact perfectly"; Dec 29: "pull in feel jerky at that speed - can we smooth out his leg motion and make it urgent and quick"): the keeper by film (sources/level4/keeper/pull/, a new
  // picture every tick), his hand held to the jacket wherever the traveler is; the traveler by his own painted stride (stride), long quick steps, never the film's many small ones: do not bring back. KZ: how far in the keeper stands; grip: the picture where his hand has hold; p: each cell's place in the film; x: how far the film's own traveler had come
  const PULL = { u: .384, x0: 113, y0: 457, sc: .75, KZ: .8, grip: 22, fast: 2.9, k: {"s":[185,287,21],"p":[[304,78],[307,78],[304,78],[300,79],[297,79],[290,79],[282,80],[272,80],[261,80],[249,80],[241,81],[228,82],[228,82],[210,84],[207,84],[196,84],[190,84],[181,84],[181,84],[171,84],[163,84],[159,83],[158,83],[158,83],[158,83],[159,83],[160,83],[162,83],[165,83],[168,82],[171,83],[174,83],[177,84],[182,84],[184,85],[187,86],[192,86],[197,87],[201,88],[201,88],[210,88],[216,88],[221,88],[226,87],[231,86],[235,84],[240,83],[245,82],[249,81],[253,81],[256,80],[259,80],[263,81],[268,81],[270,82],[272,83],[277,84],[282,84],[285,86],[287,86],[294,87]]}, x: [52,52,52,54,54,54,54,54,54,54,54,54,56,56,56,56,56,58,58,58,60,60,62,64,64,66,66,68,70,72,74,76,78,82,84,86,88,92,96,100,106,110,114,118,124,130,134,138,142,146,150,154,158,162,164,168,172,176,178,182,186] };
  let PULLK = null, PULLX = false, PULC = null;
  function pullLoad() { if (PULLK || PULLX) return; const im = new Image(); im.onload = () => { PULLK = im; }; im.onerror = () => { PULLX = true; }; im.src = 'assets/l4-pull-k.webp?v=4'; }
  function pullFree() { PULLK = PULC = null; }
  // one step of his walk at v times his pace: the start's pictures, then the walk's, by the ground he covers, so his feet hold it at any speed
  function stride(v) { const m = MAXV * v; if (P.blend && ++P.blend.t >= P.blend.n) P.blend = null; if (P.stand) { if (pstOn()) P.sp = 0; else P.anim = 1; P.stand = null; } P.run = false; P.face = 1; P.vx = m; P.x += m; if (P.sp != null) { P.sp += m / PW_STEP; if (P.sp >= PST_END) { P.anim = PST_JOIN + P.sp - PST_END; P.sp = null; } } else { const f0 = pwFrame(); P.anim += m / PW_STEP; const f1 = pwFrame(); if (f1 !== f0 && PW_META.rest.includes(f1)) stepOn('grass', L1_STEP); } }
  // the keeper's picture, toned by the room's light behind him
  function pullCell(i) { const [w, hh, C2] = PULL.k.s, n = PULC || (PULC = mk(w, hh)); if (n.key === i) return n; n.key = i; const g = n.getContext('2d'), sx = i % C2 * w, sy0 = (i / C2 | 0) * hh; g.globalCompositeOperation = 'copy'; g.drawImage(PULLK, sx, sy0, w, hh, 0, 0, w, hh); g.globalCompositeOperation = 'multiply';
    const q = g.createLinearGradient(w, 0, w * .3, 0); q.addColorStop(0, 'rgb(255,204,150)'); q.addColorStop(.5, 'rgb(206,166,134)'); q.addColorStop(1, 'rgb(150,124,118)'); g.fillStyle = q; g.fillRect(0, 0, w, hh);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(PULLK, sx, sy0, w, hh, 0, 0, w, hh); return n; }
  // THE GATE'S LAMP FINDS HIM (owner, Dec 29 2026: "when he approaches gate lighten him up to match light nearby and bring in more of his color"): far down the hill he is the night's grey; coming up to the lamp he takes its light on the side toward it
  // and his own painted colours come up with it. g 0 to 1 by how near he is, e how far into the room; his colours are on from the hill's foot (heroTick.col), held back to grey until then
  const lampG = () => doorEase((P.x - STAND + 460) / 420), LOOK0 = TCOL_LOOK;
  function lampLook(g, e = 0, rk = .42) {      /* rk: how strong the warm edge is (weak in a long stride, or it runs down the leading leg) */ if (!heroTick.cur) return; const q = g * (1 - st.glare) * (st.caught ? 0 : 1); FIG_TINT = mix(mix(FIG_TINT || C.figOut, [176, 132, 100], .5 * q), [172, 124, 88], .6 * e); TCOL_LOOK = [.12 + .5 * q, .02]; FIG_LOOK = { deep: false, desat: +(1 - .88 * q).toFixed(2) || .01, foot: [16 + 14 * e | 0, 18, 32, +(.9 - .3 * q - .15 * e).toFixed(2), .42 - .06 * q], side: 1, body: [.22, .7], rim: [255, 170, 92, +(rk * q).toFixed(3)] }; }
  function pull(c, who = 2) { const d = st.door; if (d.ph !== 'open' || !PULLK) return; const m = PULL, i = Math.floor(d.pf), dx = P.x - STAND, e = doorEase((dx - 66) / 52), z = .2 * doorEase(dx / 60) + (m.KZ * .92 - .2) * e /* he goes round the near jamb, not through it: in along the path first, then into the room */, [tx, ty, k] = doorPt(P.x, z), y0 = ty + 2 + FEET_SINK * (1 - .5 * e), u = m.u * k, eye = y0 - 133 * k, kk = 12.5 / (12.5 + m.KZ) / k;      // kk: the keeper, further in, is smaller by just so much, toward the one eye level, held at his hand so that it stays on the jacket
    const hold = clamp((d.pf - 14) / 8), at = q => m.k.p[q][0] - m.x0 - (m.x[q] - m.x[0]) * hold, hr = d.pf >= m.grip ? lerp(at(i), at(30), clamp(dx / 14)) : at(i), hx = tx + hr * u, lean = -.1 * clamp((d.v || 0) / 1.6) * (1 - e * .6);      // hr: where his hand is from the traveler; lean: he is drawn forward off his balance
    const E = gEye(), q4 = 104 / 420, kz = E[1] / (E[1] + GW.z * 83), jamb = u0 => gPt(E[0] + (FDX + u0 * q4 - E[0]) * kz, 0, E)[0], cut = jamb(LF[0]);      // left of the opening's near side they are before the wall; right of it they are seen only through the opening, over its sill
    const K = pullCell(i), sh = (x, y, w, a0) => { for (const [q, a] of [[1, .3], [.62, .5]]) { c.fillStyle = `rgba(14,9,8,${a * a0})`; c.beginPath(); c.ellipse(x, y, w * q, 4.4 * q, 0, 0, 7); c.fill(); } };
    const put = out => { if (who > 1) { if (e > .1) sh(tx + 4, y0 - 1, 25, e); const t0 = FIG_TINT, l0 = FIG_LOOK, n0 = NO_PATCH; NO_PATCH = true; FIG_TINT = C.figOut; lampLook(lampG(), e, lerp(.42, .14, clamp(dx / 20))); c.save(); c.translate(tx, y0 - FEET_SINK * k); c.transform(k, 0, lean * k, k, -lean * FEET_SINK * k, 0); drawChristian(0, 0, 1, 1); c.restore(); NO_PATCH = n0; FIG_TINT = t0; FIG_LOOK = l0; TCOL_LOOK = LOOK0; }
      c.save(); if (out) { c.beginPath(); c.rect(-10, -10, VW, eye + 78 * k); c.clip(); } /* only his arm comes out over the sill */ c.translate(hx, eye); c.scale(kk, kk); c.translate(-hx, -eye); sh(hx + (i < 3 ? 34 : 58) * k, y0 - 1, 27, 1); c.drawImage(K, hx, y0 + (m.k.p[i][1] - m.y0) * u, m.k.s[0] / m.sc * u, m.k.s[1] / m.sc * u); c.restore(); };
    c.save(); c.beginPath(); c.rect(-10, -10, cut + 10, VH + 20); c.clip(); put(true); c.restore(); c.save(); c.beginPath(); c.rect(cut, -10, VW, VH + 20); c.clip(); doorClip(c); if (d.open < 1) { const an = doorAng(d.open), lw = LF[2] * q4, zz = GW.z * 83 + lw * Math.sin(an), x1 = gPt(E[0] + (FDX + LF[0] * q4 + lw * (1 - Math.cos(an)) - E[0]) * E[1] / (E[1] + zz), 0, E)[0]; c.beginPath(); c.rect(-10, -10, x1 + 10, VH + 20); c.clip(); /* the door swings away in front of him: he shows as it clears */ } put(); c.restore(); }
  // ---------- THE GATEHOUSE ROOM: painted (owner, Dec 28 2026: "needs painted with faint or no lines ... The furniture can be drawn separately ... need perspective vanishing point"; sources/level4/room/) ----------
  // The empty room is one picture (assets/l4-room.webp), ROOMP.w units wide (83 to a metre at the path), seen from the middle of the camera's range (ROOMP.cx), its eye row at ey; the back wall is 1.5 m beyond the
  // path, seen from 12 m (k of its size). As the camera moves the wall slides at its own pace and the floor and ceiling are sheared from its foot and top, which is exactly how a level plane moves.
  // Each thing in it (THINGS: its place on assets/l4-things.webp; left, top and size in the room's units; metres beyond the path) was painted over a box of its own drawn through the same camera, and slides at its own depth.
  const ROOMP = { w: 970, cx: 430, ey: 188, top: 103.2, foot: 306, k: 12 / 13.5, fire: [630, 279] }, THINGS = {stove: [0, 0, 374, 747, 579.17, 101.64, 116.86, 233.4, 0.9], kettle: [542, 1217, 66, 67, 587.32, 233.48, 20.62, 20.88, 1.02], hat: [228, 1217, 80, 90, 413.36, 175.22, 25.06, 28.06, 1.38], coat: [514, 751, 180, 429, 382.14, 166.14, 56.25, 133.94, 1.38], pegs: [612, 1217, 292, 48, 354.64, 170.68, 91.3, 15.0, 1.47], shelf: [0, 1217, 224, 101, 667.69, 181.84, 70.0, 31.64, 1.3], table: [698, 751, 220, 199, 475.93, 250.66, 68.87, 62.27, 0.88], bench: [922, 751, 269, 128, 662.92, 270.83, 83.93, 40.0, 1.08], boots: [312, 1217, 89, 80, 695.71, 286.74, 27.95, 25.09, 1.12], book: [405, 1217, 133, 73, 483.0, 239.59, 41.55, 22.95, 0.98], bootsBig: [0, 751, 510, 462], open: [378, 0, 764, 479], fire: [1195, 751, 100, 115]};
  let ROOMI = null, THI = null, THS = null, CPI = null, roomX = 0;
  const pic = src => { const im = new Image(); im.onload = () => { im.ok = true; }; im.src = src; return im; };
  function roomLoad() { doorLoad(); if (ROOMI) return; ROOMI = pic('assets/l4-room.webp?v=3'); eggLoad(); THI = pic('assets/l4-things.webp?v=1'); CPI = pic('assets/l4-compass.webp?v=2'); gh3Load(); }
  // the painted things to find (assets/l4-eggs.webp, sources/level4/eggs/bake-eggs.py): [x, y, w, h] of each on its sheet. Kept through the yard, for the lamp and the stump
  let STUMP = null, EGGI = null, BOARD = null; const EGG = { map: [0, 0, 890, 589], jar: [900, 0, 290, 566], lampF: [0, 610, 219, 246], lampS: [226, 610, 233, 246], ring: [480, 610, 109, 340], stump: [610, 610, 351, 400], sheep: [970, 610, 213, 300] }; function eggLoad() { if (!EGGI) EGGI = pic('assets/l4-eggs.webp?v=3'); } const eggOk = () => EGGI && EGGI.ok;
  const egg = (c, n, x, y, w, h) => { const [a, b, q, r] = EGG[n]; c.drawImage(EGGI, a, b, q, r, x, y, w, h); };
  // NINETY-NINE MARKS scratched into the boards by the stove, five rows of twenty and one short: nobody says what they count. Touched, they are seen close, and one more is cut: the hundredth, his (Luke 15:4)
  const MARKS = (() => { let sd = 31; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647, o = []; for (let i = 0; i < 100; i++) { const row = i / 20 | 0, k = i % 20; o.push([(k + (k / 5 | 0) * .9 + .4 + row * .13 + (r() - .5) * .4) / 23.6, (row + .1 + r() * .13 + .05 * Math.sin(k * .5 + row)) / 5, .115 + r() * .04, (r() - .5) * .34, .42 + r() * .5]); } return o; })();
  function drawMarks(c, x, y, w, h, n, last = 1, wd = 1) { c.lineCap = 'round'; for (let i = 0; i < n; i++) { const [u, v, l, t, a] = MARKS[i], g = i === n - 1 ? last : 1, x0 = x + u * w, y0 = y + v * h, x1 = x0 + t * w / 20 * g, y1 = y0 + l * h * g; c.strokeStyle = i === 99 ? 'rgba(240,206,158,.92)' : `rgba(28,16,14,${(.78 * a).toFixed(2)})`; c.lineWidth = wd; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = `rgba(226,178,136,${(.34 * a).toFixed(2)})`; c.lineWidth = wd * .55; c.beginPath(); c.moveTo(x0 + wd * .7, y0); c.lineTo(x1 + wd * .7, y1); c.stroke(); } }
  const hundredth = () => { try { return localStorage.getItem('pp-l4-hundred') === '1'; } catch (e) { return false; } };
  function roomFree() { ROOMI = THI = THS = null; gh3Free(); }
  // a solid's place on the screen: x, y metres, out from the wall -> the picture before the closeness (z)
  const atR = (x, y, o) => { const k = GH3.D / (GH3.D + GH3.WZ - o) * 83; return [ROOMP.cx + roomM() + (x - roomM() / 83) * k, GY - 1.6 * 83 + (1.6 - y) * k, k]; }, boxR = n => { const [x0, x1, y0, y1, o] = GH3.box[n], a = atR(x0, y1, o), b = atR(x1, y0, o); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; };
  // where a thing is now, in the picture before the closeness (z): [x, y, w, h]
  const zRoom = () => Math.max(1.5, VW / ROOM_W), roomM = () => roomX + VW / zRoom() / 2 - ROOMP.cx, thAt = n => { const t = THINGS[n], x0 = ROOMP.cx + roomM() - ROOMP.w / 2; return [x0 - roomM() * 12 / (12 + t[8]) + t[4], GY - ROOMP.ey - 1.6 * 83 + t[5], t[6], t[7]]; };
  for (const n of ['pegs', 'coat', 'hat']) THINGS[n][4] -= 44;      // clear of the keeper
  function thing(c, n, o = {}) { const t = THINGS[n], [x, y, w, h] = thAt(n); c.save(); c.translate(x + w / 2, y + (o.top ? 3 : h)); if (o.rot) c.rotate(o.rot); if (o.sy) c.scale(1, o.sy); const px = -w / 2, py = o.top ? -3 : -h;
    if (THS && o.sh) { const q = THS.width / THI.width; c.globalAlpha = o.sh; c.drawImage(THS, t[0] * q, t[1] * q, t[2] * q, t[3] * q, px + (x + w / 2 < 600 + roomM() * .1 ? -5 : 5), py + 3, w, h); c.globalAlpha = 1; }      // its soft shadow on the boards behind, away from the fire
    c.drawImage(THI, t[0], t[1], t[2], t[3], px, py, w, h); c.restore(); }
  const swing = (t0, k) => { const t = st.t - (t0 == null ? -1e4 : t0); return t > 260 ? 0 : k * Math.sin(t * .085) * Math.exp(-t / 70); };
  const doorEase = v => { v = clamp(v); return v * v * (3 - 2 * v); };
  function drawRoom(c) { const X = x => x, z = zRoom(), w = VW / z, RT = st.inside.touch || (st.inside.touch = {}); c.fillStyle = '#0d0e16'; c.fillRect(0, 0, VW, VH); if (!ROOMI || !ROOMI.ok || !THI.ok) return;
    if (!THS) { THS = mk(THI.width / 5 | 0, THI.height / 5 | 0); const q = THS.getContext('2d'); q.drawImage(THI, 0, 0, THS.width, THS.height); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#0c0a10'; q.fillRect(0, 0, THS.width, THS.height); }
    roomX += (clamp(P.x - w * .32, 0, Math.max(0, ROOM_W - w)) - roomX) * .06; c.save(); c.translate(0, GY); c.scale(z, z); c.translate(-roomX, -GY);      // drawn close, so the small room fills the picture
    const R = ROOMP, m = roomM(), q = ROOMI.width / R.w, h = ROOMI.height / q, x0 = R.cx + m - R.w / 2, eh = 1.6 * 83, y0 = GY - R.ey - eh;
    const part = (a, b, sk, at) => { c.save(); c.transform(1, 0, sk, 1, x0 + at, y0 + R.ey); c.drawImage(ROOMI, 0, a * q, ROOMI.width, (b - a) * q, 0, a - R.ey, R.w, b - a + (b < h ? .6 : 0)); c.restore(); };
    part(0, R.top, m / eh, 0); part(R.top, R.foot, 0, -m * R.k); part(R.foot, h, -m / eh, 0);
    // its two steel doors: the left one swings shut behind him as he comes in, the far one opens for him as he goes
    const DF = doorSet(), I = st.inside; if (DF && GH3.bad) for (const [cx, away, a, L, r, ip, il, ie] of [[-3.55, -1, .85 * (1 - doorEase((I.t - 26) / 52)), LF, 66, DF.ip, DF.i, DF.ie], [4.05, 1, I.lv ? 1.3 * doorEase((st.t - I.lv) / 46) : 0, LF2, 2, DF.ip2, DF.i2, DF.ie2]]) {      // the way in is the round steel door; the way out to the tower another, old and square (owner: "the door to the other side can be diff")
      const FW = 1.34, FH = 2.26, p = atR(cx - FW / 2, FH, 0), b = atR(cx + FW / 2, 0, 0), w1 = b[0] - p[0], h1 = b[1] - p[1];
      c.fillStyle = '#1b1a1e'; c.fillRect(p[0] - .8, p[1] - .8, w1 + 1.6, h1 + .8); c.drawImage(ip, p[0], p[1], w1, h1); c.save(); hole(c, p[0], p[1], w1, h1, L, r); c.fillStyle = '#131318'; if (a > .01) { const g = c.createLinearGradient(0, p[1], 0, b[1]); g.addColorStop(0, '#1c2238'); g.addColorStop(.75, '#39415f'); g.addColorStop(1, '#1a1d2b'); c.fillStyle = g; } c.fill(); if (away > 0) c.clip();
      const y0 = FH * (708 - L[1] - L[3]) / 708; slab(c, (x, y, z) => atR(cx + FW * (.5 - (420 - L[0] - L[2]) / 420) + x, y0 + y, -z), FW * L[2] / 420, FH * L[3] / 708, -1, away, a, .12, il, il, ie); c.restore(); }
    { const a = atR(.88, 1.62, 0), b = atR(1.44, 1.2, 0); drawMarks(c, a[0], a[1], b[0] - a[0], b[1] - a[1], hundredth() || RT.hundred ? 100 : 99, 1, .75); }
    const kt = st.t - (RT.kettle == null ? -1e4 : RT.kettle), boil = kt < 200 ? Math.min(1, kt / 40) * clamp((200 - kt) / 60) : 0;
    // the solids, their true shadows on the wall and boards, and the live fire (room3d.js)
    const ft = st.t - (RT.stove == null ? -1e4 : RT.stove), flare = ft < 240 ? Math.min(1, ft / 14) * clamp((240 - ft) / 150) : 0;
    c.restore(); const drew = gh3Draw(c, m / 83, 83 * z, VW / 2, GY - 1.6 * 83 * z, VW, VH, DPR, { kettle: +(boil * .03 * Math.sin(st.t * 1.9)).toFixed(4), coat: +swing(RT.coat, .1).toFixed(4), hat: +swing(RT.hat, .28).toFixed(4), key: +swing(RT.key, .2).toFixed(4), doorL: +(1.35 * (1 - doorEase((I.t - 26) / 52))).toFixed(4), doorR: +(I.lv ? 1.3 * doorEase((st.t - I.lv) / 46) : 0).toFixed(4) }, hasCompass() ? { compass: 1 } : {}, st.t, flare); c.save(); c.translate(0, GY); c.scale(z, z); c.translate(-roomX, -GY);
    if (drew === false) for (const n of ['pegs', 'coat', 'hat', 'shelf', 'table', 'book', 'boots', 'bench', 'stove', 'kettle']) thing(c, n);      // no WebGL: the paintings themselves
    if (!hasCompass()) { const q = atR(.57, .75, .36), gp = Math.max(0, Math.sin(st.t * .035)) ** 3 * .5; c.save(); c.translate(q[0], q[1]); c.scale(1, .5); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, 0, 0, 0, 16); g.addColorStop(0, `rgba(255,226,160,${gp.toFixed(3)})`); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(-16, -16, 32, 32); c.restore(); }
    const [fx, fy] = atR(GH3.FIRE[0], .52, .6), fl = .25 + .75 * GH3.fl;      // the room's firelight rises and falls with the flames themselves
    // FIRELIGHT: the painting's plain even light turned to the stove's: warm close to it, cool and dim at the ends of the room
    c.globalCompositeOperation = 'multiply'; let g = c.createRadialGradient(fx, fy, 10, fx, fy, 600 + 60 * flare); g.addColorStop(0, '#ffe6bd'); g.addColorStop(.16, '#f0b98a'); g.addColorStop(.36, '#a5786a'); g.addColorStop(.62, '#5d4c58'); g.addColorStop(1, '#2a2839'); c.fillStyle = g; c.fillRect(roomX - 2, GY - 300, w + 4, 380);
    c.globalCompositeOperation = 'lighter'; 
    const gl = (x, y, r, sy, a) => { c.save(); c.translate(x, y); c.scale(1, sy); const g = c.createRadialGradient(0, 0, 2, 0, 0, r); g.addColorStop(0, `rgba(255,172,92,${a.toFixed(3)})`); g.addColorStop(.35, `rgba(232,130,70,${(a * .36).toFixed(3)})`); g.addColorStop(1, 'rgba(160,90,70,0)'); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); };
    gl(fx, fy, 170 + 60 * flare, 1, .13 + .05 * fl + .2 * flare); gl(fx + 4, fy + 72, 150 + 40 * flare, .2, .34 + .1 * fl + .25 * flare); c.globalCompositeOperation = 'source-over';
    // steam from the kettle's spout
    if (boil > 0) { const [kx, ky] = atR(1.33, .96, .36); for (let i = 0; i < 7; i++) { const u = ((st.t * .012 + i / 7) % 1), x = kx - u * 13 + 3 * Math.sin(st.t * .05 + i * 2), y = ky - u * 34, r = 3 + u * 11, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(226,208,190,${(.2 * boil * (1 - u)).toFixed(3)})`); g.addColorStop(1, 'rgba(226,208,190,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } }
    // each man's shadow: dark where his soles touch, then running away from the fire over the boards and fading
    for (const px of [P.x, IN_KEEP]) { const d = px < fx ? -1 : 1, far = clamp(Math.abs(px - fx) / 200), el = (x, y, rx, ry, a) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(10,7,10,${a})`); g.addColorStop(.45, `rgba(10,7,10,${a * .55})`); g.addColorStop(1, 'rgba(10,7,10,0)'); c.fillStyle = g; c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
      el(px, GY + 5, 24, 4.5, .6); for (let i = 0; i < 6; i++) el(px + d * (10 + i * (13 + 9 * far)), GY + 4.5 - i * .7, 26 + i * 5, 4.4 + i * .5, .2 - i * .026); }
    keeper(c, st.inside.pose, X(IN_KEEP), GY + 7, -1); const np0 = NO_PATCH, fl0 = FIG_LOOK; NO_PATCH = true; FIG_LOOK = { deep: false, foot: [30, 22, 18, .7, .25], side: P.x < fx ? 1 : -1, body: [.22, .7], rim: [150, 86, 36, +((.3 + .42 * Math.exp(-(((P.x - fx) / 240) ** 2))) * (.93 + .07 * fl)).toFixed(3)] }; const col = !!heroTick.cur, tl = TCOL_LOOK; if (col) TCOL_LOOK = [.05, 0]; const nr = .62 + .38 * Math.exp(-(((P.x - fx) / 260) ** 2)); FIG_TINT = col ? [214 * nr, 182 * nr, 152 * nr + 8] : [66, 54, 54]; drawChristian(X(P.x), GY + 2, P.face, 1); FIG_TINT = C.fig; TCOL_LOOK = tl; NO_PATCH = np0; FIG_LOOK = fl0; c.restore(); drawBig(c); }
  // ---------- WHAT HE CAN TOUCH IN THE ROOM (owner: "Should be several items he can click in room and maybe an item he can collect with icon") ----------
  // once the talk is done: the stove's fire leaps up, the kettle boils, the coat and hat swing on their pegs; the boots someone left and the book of names are looked at close by; the compass he takes with him (pp-compass).
  // Quiet, never a counter; he may walk on by them all
  const TOUCH = [['map', 2], ['key', 5], ['nails', 3], ['marks', 0], ['compass'], ['kettle', 4], ['book', 7], ['stove', 2], ['hat', 4], ['coat', 0], ['boots', 6]];
  function roomTouch(sx, sy) { const I = st.inside, T = I.touch || (I.touch = {}); if (I.big) { if (I.big.t > 25 && I.big.k !== 'compass') I.big.out = I.big.out || I.big.t; return; } if (I.ph !== 'out' || !ROOMI || !ROOMI.ok) return; const z = zRoom(), x = sx / z + roomX, y = GY + (sy - GY) / z;
    for (const [n, pad] of TOUCH) { if (n === 'compass') { if (hasCompass()) continue; const [cx, cy] = atR(.57, .75, .36); if (Math.hypot(x - cx, y - cy) < 13) { I.big = { k: 'compass', t: 0, x: (cx - roomX) * z, y: GY + (cy - GY) * z }; clearHint('l4'); if (audio()) hiss(3200, .5, .012, .2); return; } continue; }
      const [tx, ty, tw, th] = boxR(n), y0 = ty; if (x < tx - pad || x > tx + tw + pad || y < y0 - pad || y > ty + th + pad) continue; clearHint('l4');
      if (n === 'map' || n === 'nails' || n === 'marks') { I.big = { k: n, t: 0 }; if (audio()) hiss(n === 'map' ? 2600 : n === 'nails' ? 3000 : 800, .6, .018, .3); return; }
      if (n === 'book' || n === 'boots') { I.big = { k: n, t: 0 }; if (audio()) hiss(n === 'book' ? 2600 : 700, .6, .02, .35); return; }
      T[n] = st.t; if (audio()) { if (n === 'stove') { hiss(900, .7, .05, .9, 'bandpass'); for (let i = 0; i < 5; i++) hiss(2200 + 700 * (i % 3), 1.5, .035, .05, 'bandpass', .12 + i * .17); } else if (n === 'kettle') { hiss(3400, 1.2, .022, 2.2, 'bandpass'); for (let i = 0; i < 9; i++) hiss(4200, 4, .02, .04, 'bandpass', .3 + i * .17); } else if (n === 'key') { for (const [f, d] of [[1240, 0], [1870, .05], [1510, .22]]) hiss(f, 26, .05, .16, 'bandpass', d); } else hiss(1500, .5, .02, .4); } return; } }
  const hasCompass = () => !!(st && st.inside && st.inside.compass);
  // the book of those who came through, in their own hands, the last one Phillip; the lines under him are empty
  const NAMES_L = ['Tomas Beck', 'Ana Ruiz', 'June', 'Mr. and Mrs. Lind, and Peter', 'D. Okafor', 'Sam', 'Mei Tanaka', 'Old Walt', 'Ruth and the baby'], NAMES_R = ['Ivan P.', 'Cora Hale', 'Two brothers from Tacoma', 'Elias', 'Nell', 'Phillip'];
  let BOOKC = null; function bookPage() { if (BOOKC) return BOOKC; const t = THINGS.open, n = mk(t[2], t[3]), q = n.getContext('2d'); q.drawImage(THI, t[0], t[1], t[2], t[3], 0, 0, t[2], t[3]); let sd = 19; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; q.textBaseline = 'alphabetic';
    for (const [names, x, y] of [[NAMES_L, 104, 86], [NAMES_R, 416, 86]]) names.forEach((s, i) => { q.save(); q.translate(x + r() * 26, y + 7 + i * 41 + r() * 3); q.rotate((r() - .5) * .035 - .012); q.transform(1, 0, -.12 - r() * .22, 1, 0, 0); q.font = `${(25 + r() * 9) | 0}px 'Nanum Pen Script', 'Bradley Hand', cursive`; q.fillStyle = ['#2b2a38', '#23304f', '#3a2c26', '#33323a'][r() * 4 | 0]; q.globalAlpha = .72 + r() * .2; q.fillText(s, 0, 0, 238); q.restore(); }); return (BOOKC = n); }
  function drawBig(c) { const B = st.inside && st.inside.big; if (!B) return; B.t++; const cx = VW / 2, cy = VH * .47, inn = clamp(B.t / 24), e = inn * inn * (3 - 2 * inn);
    if (B.k === 'compass') { const u = clamp((B.t - 170) / 70), f = u * u * (3 - 2 * u), port = document.body.classList.contains('portrait'), [tx, ty] = compassSpot(port), x = lerp(lerp(B.x, cx, e), tx, f), y = lerp(lerp(B.y, cy, e), ty, f) - Math.sin(Math.PI * f) * 40, H = lerp(lerp(26, VH * .62, e), 20, f); c.save(); c.globalAlpha = .55 * e * (1 - f); c.fillStyle = '#08080c'; c.fillRect(0, 0, VW, VH); c.globalAlpha = u > .8 ? (1 - u) * 5 : 1; compassPic(c, CPI, x, y, H, needleAt(B.t, Math.PI / 2)); c.restore();
      if (B.t >= 240) { st.inside.compass = true; st.inside.big = null; try { localStorage.setItem('pp-compass', '1'); } catch (er) {} } return; }
    if (B.k === 'boots' && B.t > 230 && !B.out) B.out = B.t; const o = B.out ? clamp((B.t - B.out) / 20) : 0, a = e * (1 - o); c.save(); c.globalAlpha = .62 * a; c.fillStyle = '#08080c'; c.fillRect(0, 0, VW, VH); c.globalAlpha = a;
    if (B.k === 'book') { if (document.fonts && !B.f) { B.f = 1; document.fonts.load("30px 'Nanum Pen Script'").then(() => { BOOKC = null; }).catch(() => {}); } const n = bookPage(), H = VH * .8, W = H * n.width / n.height, k = .94 + .06 * e; c.translate(cx, cy + 6); c.scale(k, k); c.drawImage(n, -W / 2, -H / 2, W, H); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,214,164,.75)'; c.fillRect(-W / 2, -H / 2, W, H); }
    else if (B.k === 'map' && eggOk()) { const H = VH * .8, W = H * 890 / 589, k = .94 + .06 * e; c.translate(cx, cy + 6); c.scale(k, k); egg(c, 'map', -W / 2, -H / 2, W, H); }
    else if (B.k === 'nails' && eggOk()) { const H = VH * .74, W = H * 290 / 566; egg(c, 'jar', cx - W / 2, cy - H / 2 + 6, W, H); }
    else if (B.k === 'marks') { const W = VW * .62, H = VH * .66, q = ROOMI.width / ROOMP.w, x = cx - W / 2, y = cy - H / 2 + 8, was = B.was == null ? (B.was = hundredth()) : B.was; if (!BOARD || BOARD.width !== Math.round(W * 2)) { BOARD = mk(Math.round(W * 2), Math.round(H * 2)); const z = BOARD.getContext('2d'); z.scale(2, 2); z.drawImage(ROOMI, 470 * q, 128 * q, 96 * q, 96 * H / W * q, 0, 0, W, H); z.globalCompositeOperation = 'multiply'; const g = z.createRadialGradient(W * .7, H * .6, 20, W / 2, H / 2, W * .7); g.addColorStop(0, '#f2c493'); g.addColorStop(1, '#6b4a42'); z.fillStyle = g; z.fillRect(0, 0, W, H);
        z.globalCompositeOperation = 'destination-in'; for (const [x1, y1, m] of [[W, 0, .1], [0, H, .13]]) { const f = z.createLinearGradient(0, 0, x1, y1); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(m, '#000'); f.addColorStop(1 - m, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); z.fillStyle = f; z.fillRect(0, 0, W, H); } }      // the boards close by, their edges lost in the dark
      c.save(); c.drawImage(BOARD, x, y, W, H);
      const u = was ? 1 : clamp((B.t - 70) / 34); drawMarks(c, x + W * .1, y + H * .11, W * .82, H * .8, B.t > 70 || was ? 100 : 99, u, 3.2); if (!was && B.t === 72 && audio()) hiss(2400, 1.4, .05, .5, 'bandpass'); if (!was && B.t === 110) { (st.inside.touch || {}).hundred = 1; try { localStorage.setItem('pp-l4-hundred', '1'); } catch (er) {} } c.restore(); }
    else { const t = THINGS.bootsBig, H = VH * .5, W = H * t[2] / t[3]; c.drawImage(THI, t[0], t[1], t[2], t[3], cx - W / 2, cy - H / 2, W, H); }
    c.restore(); if (o >= 1) st.inside.big = null; }
  // ---------- THE BEACON TOWER: an old cell phone tower with a 20 ft lens raised into its top (owner: "Want in painted and like one of those old crane or cell phone tower
  // repurposed", chose 1 of four), 100 ft, painted (sources/level4/tower/, cut-chosen.py), 90 px a metre in the picture, 83 in the game. Toned to the night once, on loading
  // THE TOWER is a 3D model (tower3d.js, TW3), standing TD metres beyond the road, its middle straight behind TX; the firs are solid too (tw3Firs); the ground runs back WD metres
  const TM = 83, TD = 6.6, WD = 62;
  // THE LOW CLOUD ROUND THE TOWER, driving across it in the gale (owner: "how do we give it a sense of grand scale"; then, Dec 28 2026: "mist around tower needs redoing"): torn banks of real cloud shapes (assets/l4-mist.webp,
  // sources/level4/bake-mist.py), many thin ones at their own depth and pace, some behind the tower and some before it, so it stands IN the cloud; paler near the great light. The smeared level bands are out: do not bring back.
  // MIST: [metres up, wide, high; metres a second; where it begins; metres beyond the road (over 7: behind the tower); which bank, mirrored if below 0; strength]
  let MISTC = null;
  function puff() { if (MISTC) return; MISTC = {}; const im = new Image(); im.onload = () => { const n = mk(im.width, im.height), q = n.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = 'rgb(118,126,166)'; q.fillRect(0, 0, n.width, n.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); MISTC = n; }; im.src = 'assets/l4-mist.webp?v=1'; }
  const MIST = [[25, 74, 17, .8, 10, 30, 1, .8], [17, 88, 16, .62, 70, 34, -2, .75], [31, 66, 13, .95, 48, 26, 3, .55], [12, 80, 13, .5, 30, 22, -1, .6],
    [15.5, 58, 11, .9, 22, 2.5, 2, .72], [21, 50, 9, 1.15, 66, 1.5, -3, .8], [24.5, 62, 10, .75, 96, 3, 1, .5], [10, 54, 8, 1, 84, 2, -1, .38]];
  function mist(c, W, front) { if (!MISTC || !MISTC.width) return; const h1 = MISTC.height / 3; for (const [m, w, h, sp, o, d, b, al] of MIST) { if ((d < 7) !== front) continue; const R = 118, x = TX + (((st.t / 60 * sp * 1.5 + o) % R) - R / 2) * TM, a = W.at(x, m + h / 2, d), q = W.at(x, m - h / 2, d), k = W.at(x, m, d); if (q[1] < -10 || a[1] > VH) continue; const f = clamp((R / 2 - Math.abs(x - TX) / TM) / 14); if (f <= 0) continue;
      const w2 = w * k[2], near = 1 + .35 * clamp(1 - Math.abs(m - TW3.LZ) / 16); c.save(); c.globalAlpha = Math.min(1, al * f * near); c.translate(k[0], a[1]); c.scale(b < 0 ? -1 : 1, 1); c.drawImage(MISTC, 0, (Math.abs(b) - 1) * h1, MISTC.width, h1, -w2 / 2, 0, w2, q[1] - a[1]); c.restore(); } }
  // THE YARD'S CAMERA is a true one (owner: "Needs more perspective I think... can we tilt camera??"): it stands on the ground at a man's eye, EYE metres up, DI metres from the men and the tower, with a lens
  // FL long, and TILTS. Everything upright is put on the screen through it (at), so looking up, the tower's legs spread below and the mast runs away to its lens, and all uprights lean to one point overhead.
  // I.s: [log of the distance, log of the lens, the tilt, the land straight ahead of it, the screen row the lens looks straight at]
  const EYE = 1.6, FL = 700;
  function yardView(I) { const u = clamp((P.x - 190) / (IN_TOWER - 190)), say = G.state === 'dialog' && I.ph === 'light' ? li : 0;
    if (I.ph === 'light') return say < 2 ? [Math.log(12), Math.log(480), .73, TX - 110, 275] : [Math.log(47), Math.log(FL), .15, TX - VW * .1 / .16, 335];      // looking straight up it from its foot; then from far off, all of it
    const z = I.ph === 'walk' || I.ph === 'leave' ? .92 - .26 * u : .66, w = VW / z; return [Math.log(FL / (TM * z)), Math.log(FL), 0, Math.max(0, P.x - w * .34) + w / 2, GY + 56 * (1 - z) - EYE * TM * z]; }
  // the camera's sums for this frame: at(x on the land, metres up, metres beyond the road) gives the screen place and how many pixels a metre is there; up(row) the height seen at a screen row
  function lookFrom(I) { const D = Math.exp(I.s[0]), f = Math.exp(I.s[1]), sn = Math.sin(I.s[2]), cs = Math.cos(I.s[2]), cy = I.s[4];
    return { f, D, sn, cs, cy, eye: EYE, at: (x, h, d = 0) => { const H = h - EYE, z = Math.max(.3, (D + d) * cs + H * sn), k = f / z; return [VW / 2 + (x - I.s[3]) / TM * k, cy - k * (H * cs - (D + d) * sn), k]; }, up: (y, d = 0) => { const v = (cy - y) / f, q = cs - v * sn; return q < .02 ? 1e4 : EYE + (D + d) * (sn + v * cs) / q; } }; }
  function drawYard(c) { const I = st.inside, W = lookFrom(I), F = W.at(P.x, 0), gy = F[1], z = F[2] / TM, tilt = I.s[2]; puff();
    c.fillStyle = css(C.sky0); c.fillRect(0, 0, VW, VH); c.save(); c.translate(0, tilt * 330); sky(c, true); c.restore(); if (tilt > .01) { const g = c.createLinearGradient(0, tilt * 330 - 2, 0, tilt * 330 + 90); g.addColorStop(0, css(C.sky0)); g.addColorStop(1, 'rgba(18,21,38,0)'); c.fillStyle = g; c.fillRect(0, 0, VW, tilt * 330 + 90); }
    const by = W.at(TX, 0, WD)[1]; if (by < VH + 200) { const mh = 190 * (.4 + .6 * z), mg = c.createLinearGradient(0, by - mh, 0, by + 4); mg.addColorStop(0, 'rgba(112,120,152,0)'); mg.addColorStop(1, 'rgba(112,120,152,.34)'); c.fillStyle = mg; c.fillRect(0, by - mh, VW, mh + 4); }      // mist low behind them, so they read
    // the ground runs back from the road and goes dark in under the trees
    if (by < VH) { const a = W.at(TX, 0, 21)[1], b = Math.max(a + 3, W.at(TX, 0, 3)[1]), g = c.createLinearGradient(0, a, 0, b); g.addColorStop(0, '#171a2b'); g.addColorStop(.3, '#1f2338'); g.addColorStop(1, '#353a56'); c.fillStyle = g; c.fillRect(0, by, VW, VH - by); }
    // the deep of the wood behind the firs (owner: "Need dark forest layer behind trees so you don't see their bases so starkly"): two dark ragged ranks, so no pale ground shows between the trunks
    for (const [d, h0, h1, col, sd] of [[52, 9, 17, '#1d2036', 5], [27, 4.5, 9.5, '#171a2b', 9]]) { if (W.at(TX, h1, d)[1] > VH) continue; const w = VW * (W.D + d) / W.f / Math.max(.45, W.cs) * .62 + 4, m = (I.s[3] - TX) / TM, n = Math.floor((m - w) / 1.3), e = Math.ceil((m + w) / 1.3), P = (x, y) => W.at(TX + x * TM, y, d), H = k => { const v = Math.sin(k * 127.1 + sd * 311.7) * 43758.5; return v - Math.floor(v); };
      c.fillStyle = col; c.beginPath(); let q = P(n * 1.3, -.6); c.moveTo(q[0], q[1]); for (let k = n; k <= e; k++) { const t = h0 + (h1 - h0) * (.5 * H(k) + .5 * H(Math.floor(k / 5) + 90)), x = k * 1.3; for (const [dx, f] of [[0, .62], [.4, .8], [.42, .76], [.65, 1], [.88, .76], [.9, .8]]) { q = P(x + dx * 1.3, t * f); c.lineTo(q[0], q[1]); } } q = P(e * 1.3 + 1.3, -.6); c.lineTo(q[0], q[1]); c.fill(); }
    const L = W.at(TX, TW3.LZ, TD), Lk = L[2], bl = (x, y, r, a) => { if (y < -r || y > VH + r) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(215,224,255,${a})`); g.addColorStop(.35, `rgba(170,184,240,${a * .32})`); g.addColorStop(1, 'rgba(120,135,210,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
    // the light: its glow, and the beam going straight up, so it too runs to the point overhead
    c.save(); c.globalCompositeOperation = 'lighter'; bl(L[0], L[1], 14 * Lk, .55);
    if (L[1] > -40) for (let i = 1; i <= 10; i++) { const w = i / 10, al = .11 * (1.15 - w), A = [], B = []; for (const h of [0, 3, 8, 18, 40, 90, 220]) { const p = W.at(TX, TW3.TOP - .4 + h, TD), b = (.7 + .055 * h) * w * p[2]; A.push([p[0] - b, p[1]]); B.unshift([p[0] + b, p[1]]); } c.fillStyle = `rgba(212,222,255,${al.toFixed(3)})`; c.beginPath(); A.concat(B).forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.fill(); } c.restore();
    // the ground's shade under its feet and hut, then the tower
    const GD = TW3.gd && !TW3.gd.bad;      // its painted land is there: the flat ground, shade and glow are not wanted
    if (!GD && by < VH + 100) { const q = W.at(TX, 0, TD), e = W.at(TX, 0, TD - 5.4), u = W.at(TX, 0, TD + 5.4), ry = Math.max(2, (e[1] - u[1]) / 2), rx = 7.5 * q[2]; c.save(); c.translate(q[0], (e[1] + u[1]) / 2); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(12,13,24,.75)'); g.addColorStop(.6, 'rgba(12,13,24,.55)'); g.addColorStop(1, 'rgba(12,13,24,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
    if (!GD && by < VH + 100) { const dg = W.at(TX - .25 * TM, 0, TD - 2.4), R = 3.6 * dg[2]; c.save(); c.translate(dg[0], dg[1]); c.scale(1, .2); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(255,176,100,.42)'); g.addColorStop(1, 'rgba(255,176,100,0)'); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); }      // the lamp's warmth on the ground before the door
    mist(c, W, false);
    tw3Draw(c, W, (TX - I.s[3]) / TM, TD, VW, VH, DPR, st.t, .5 + .5 * Math.sin(st.t / 190) * Math.sin(st.t / 71));
    c.save(); c.globalCompositeOperation = 'lighter'; bl(L[0], L[1], 6 * Lk, .5); c.restore();
    // the nearer mist lies in the yard: never over the wall where it comes on toward us, nearer than the mist
    c.save(); if (GD && TW3.gd.wall) { c.beginPath(); c.rect(-9, -9, VW + 18, VH + 18); const A = [], B = []; for (let e = 0; e > -58; e -= 1.3) { const [x, y] = tw3Wall(e); if ((W.D + y + TD) * W.cs - EYE * W.sn < 1.2) break; const a = W.at(TX + x * TM, TW3W.H + .34, y + TD), b = W.at(TX + x * TM, 0, y + TD); A.push(a); B.unshift(b); } if (A.length > 1) { A.concat(B).forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.clip('evenodd'); } }
    mist(c, W, true); c.restore();
    if (gy < VH + 330) {
      // the lamp over the small door in the tower's foot
      const ca = Math.cos(TW3.YAW), sa = Math.sin(TW3.YAW), lx = -1.0 * ca + 2.4 * sa, ly = -1.0 * sa - 2.4 * ca, dp = W.at(TX + lx * TM, 2.92, TD + ly), dk = dp[2] / 90; c.save(); c.translate(dp[0], dp[1]); c.scale(dk, dk); c.globalCompositeOperation = 'lighter'; let g = c.createRadialGradient(0, 0, 0, 0, 0, 170); g.addColorStop(0, 'rgba(255,196,120,.7)'); g.addColorStop(.12, 'rgba(255,176,96,.3)'); g.addColorStop(1, 'rgba(255,150,70,0)'); c.fillStyle = g; c.fillRect(-190, -190, 380, 380); c.restore();
      // the ground: dark, the narrow road straight on along its top a step paler (rule 8), the door's warmth lying on it
      if (!GD && gy < VH) { g = c.createLinearGradient(0, gy, 0, VH + 1); g.addColorStop(0, '#2b2f48'); g.addColorStop(.35, css(C.ground)); g.addColorStop(1, '#0d0e17'); c.fillStyle = g; c.fillRect(0, gy, VW, VH - gy); g = c.createLinearGradient(0, gy, 0, gy + 5 + 14 * z); g.addColorStop(0, 'rgba(128,136,170,.5)'); g.addColorStop(1, 'rgba(128,136,170,0)'); c.fillStyle = g; c.fillRect(0, gy, VW, 5 + 14 * z); }
      // the gatehouse he came out of, at the left: a solid in the tower's scene (tower3d.js); these flat shapes only if it cannot be drawn
      if (!(GD && TW3.gd.wall)) {
      const wall = (x0, x1, col) => { const p = [W.at(x0, 0), W.at(x0, 7.7), W.at(x1, 7.7), W.at(x1, 0)]; c.fillStyle = col; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1] + 1) : c.moveTo(q[0], q[1] + 1)); c.fill(); }; wall(-4000, -58, '#1d2035'); wall(-60, 110, '#262941');  wall(107, 110, '#5a6080');
      if (W.D > 20) { const bx = (x0, x1, h0, h1, col) => { const a = W.at(x0, h1), b = W.at(x1, h0); c.fillStyle = col; c.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }; bx(-4000, 150, 7.5, 7.95, '#33374f'); bx(-560, -515, 7.9, 10.6, '#1b1e31'); bx(-575, -500, 10.5, 10.8, '#2b2f48'); for (const x of [-430]) { const q = W.at(x + 40, 3.6); bl2(c, q[0], q[1], 2.2 * q[2]); bx(x, x + 80, 3.1, 4.2, '#e9b173'); } }      // from far off: its coping, the stove's pipe, a warm window
      } else { const q = W.at(TX - 14.42 * TM, 2.62, 0), k = q[2] / 90; if (k > .2) { c.save(); c.globalCompositeOperation = 'lighter'; lampBlob(c, q[0], q[1], 80 * k, 80 * k, '255,170,90', .34); c.restore(); if (eggOk()) { const u = q[2], h = .43 * u, w = h * 233 / 246, v = W.at(TX - 14.7 * TM, 2.62, 0); egg(c, 'lampS', v[0] - 1, v[1] - h * .6, w, h); } } }
      for (const mx of [P.x, YARD_KEEP]) { const q = W.at(mx, 1.15), k = q[2], al = .62 + .38 * clamp((mx - TX + 14.7 * TM) / TM / 3.6), sh = (1 - al) * 1.6 * k; if (k > 9 && W.D * W.cs - EYE * W.sn > .6) { c.save(); c.beginPath(); c.rect(0, 0, VW, gy + 1); c.clip(); c.translate(q[0] + sh, q[1] - sh * .5); c.scale(1, .5); const mg = c.createRadialGradient(0, 0, 0, 0, 0, 3.6 * k); mg.addColorStop(0, `rgba(116,126,164,${.4 * al})`); mg.addColorStop(.45, `rgba(104,113,150,${.22 * al})`); mg.addColorStop(1, 'rgba(96,104,140,0)'); c.fillStyle = mg; c.fillRect(-3.6 * k, -3.6 * k, 7.2 * k, 7.2 * k); c.restore(); } }      // a breath of mist behind him, so he reads against the dark wood
      // THE STUMP at the tower's foot with one living shoot (Isaiah 11:1), the one green thing in the yard: rooted in the ground, a stride beyond the road
      if (eggOk()) { const q = W.at(TX + 7.35 * TM, 0, 1.5), k = q[2]; if (q[0] > -80 && q[0] < VW + 80 && q[1] < VH + 90 && W.D * W.cs - EYE * W.sn > .6) { if (!STUMP) { STUMP = mk(351, 400); const z = STUMP.getContext('2d'); firm(z, z => egg(z, 'stump', 0, 0, 351, 400)); z.globalCompositeOperation = 'multiply'; const g = z.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#d3dcdc'); g.addColorStop(.3, '#b4bdc4'); g.addColorStop(.42, '#6c7294'); g.addColorStop(1, '#565b7a'); z.fillStyle = g; z.fillRect(0, 0, 351, 400); z.globalCompositeOperation = 'destination-in'; egg(z, 'stump', 0, 0, 351, 400); const f = z.createLinearGradient(0, 352, 0, 398); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); z.fillStyle = f; z.fillRect(0, 0, 351, 400); }
        const h = 1.05 * k, w = h * 351 / 400; c.save(); c.translate(q[0], q[1]); c.scale(1, .13); const g = c.createRadialGradient(0, 0, 0, 0, 0, w * .62); g.addColorStop(0, 'rgba(14,15,26,.6)'); g.addColorStop(1, 'rgba(14,15,26,0)'); c.fillStyle = g; c.fillRect(-w, -w, 2 * w, 2 * w); c.restore(); c.drawImage(STUMP, q[0] - w * .47, q[1] - h * .95, w, h); } }
      const man = (x, f) => { if (W.D * W.cs - EYE * W.sn < .6) return; const p = W.at(x, 0), k = p[2] / TM; c.save(); c.translate(p[0], p[1]); c.scale(k, k * (W.cs + .3 * W.sn)); f(); c.restore(); }, kp = I.pose; man(YARD_KEEP, () => keeper(c, kp, 0, 7, kp === 3 || kp === 4 ? 1 : -1));
      man(P.x, () => { const np0 = NO_PATCH, fl0 = FIG_LOOK; NO_PATCH = true; FIG_LOOK = { deep: false, foot: [16, 18, 32, .85, .3] }; FIG_TINT = C.figOut; drawChristian(0, 2, P.face, 1); FIG_TINT = C.fig; NO_PATCH = np0; FIG_LOOK = fl0; }); }
    rain(c); }
  function bl2(c, x, y, r) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,186,110,.42)'); g.addColorStop(1, 'rgba(255,160,80,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  function drawIn(c) { if (st.inside.ph === 'power') POW.draw(c); else if (st.inside.room) drawRoom(c); else drawYard(c); }
  function draw() {
    if (!L.on || !bakes) return;
    const c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (mode === 'in') { cam = st.inside.room ? 0 : st.inside.s[3] * .2; drawIn(c); } else drawOut(c);
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawItems();      // his things in the corner, as in Levels 1 and 2 (the compass goes there)
  }
  function touch(sx, sy) { if (mode === 'in' && st.inside && st.inside.room) return roomTouch(sx, sy); if (mode === 'in' && st.inside) return st.inside.ph === 'power' ? POW.touch(sx, sy) : hutTouch(sx, sy); if (mode === 'out' && st.door.ph !== 'none') doorTouch(sx, sy); else if (mode === 'out') coinTouch(sx, sy); }
  // its own piece all through (owner, Dec 29 2026: "also need music for this level... complementry to other 3"; sources/music/gen-l4-gate.py): low strings, a lone viola, a far piano note; softer indoors, where they talk
  function music() { MUSV.l4 = mode === 'out' ? st && raidOn() ? .5 : .3 : st && st.inside && st.inside.ph === 'power' ? .08 : .17; return G.state === 'end' ? null : 'l4'; }
  Object.assign(L, { dbg: () => st, held: () => ({ land: !!bakes, room: !!ROOMI, tower: !!TW3.gl, colour: heroTick.col, wind: wind ? +wind.g.gain.value.toFixed(4) : 0, rain: rainG ? +rainG.gain.value.toFixed(4) : 0, solids: !!GH3.gl, power: !!PW3.gl }), go, start, stop, update, draw, touch, pick, music, jump, hasCompass, lamp, roomAt: n => { const [x, y, w, h] = boxR(n), z = zRoom(); return [(x + w * (n === 'stove' ? .3 : .5) - roomX) * z, GY + (y + h * .5 - GY) * z]; }, next: () => veil(go5), words: L4_WORDS });
  // leaving for another level: the engine turns every plug off before starting one; give back what this one took then
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (bakes && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
