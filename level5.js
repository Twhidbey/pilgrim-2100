// LEVEL 5, THE 2100 TELLING: "The Cross" (the script app's Level 5 tab, scenes s26 to s31, APPROVED by the owner Dec 23 2026: "Sounds good").
// The book's idea ({92} to {94}): up the way between the walls he came to a place somewhat ascending, where a cross stood; there his burden
// loosed from his shoulders and tumbled down and was seen no more; he stood still to wonder; Shining Ones gave him peace, forgiveness, new
// clothes and a sealed roll for the Celestial Gate; three leaps for joy.
// In 2100 (owner, Dec 20 to 23 2026; notes/rulings.md, Level 5): Mt. Si above North Bend, climbed by night under the stars into dawn. THREE
// PLACES: the wide frame at night (look/si-look.html, all stars); a cut to the forest switchbacks filling the frame (the painted forest at
// night); the Haystack's top with a small cross in the rock's shade (the painted summit, its sharper close). The pack falls off the sheer
// face, simulated; ONE unseen voice (no figure, no light); a clean coat he puts on; a sealed letter to the tray; the first light on his face;
// the camera draws back to the wide frame at SUNRISE, the sun still under the horizon. No force of nature yet (owner: "not just yet").
// HOW IT IS DRAWN: each place is a painting filling the frame (baked into assets/ at 2560 x 1440 from sources/level5/), and he walks a path
// traced on it. The night and the forest are drawn in their own 1280 x 720 picture's coordinates; the summit too, in its own painting
// (assets/l5-top.webp, build 939: the summit rethought as the craggy real Si, sources/level5/crag/), with a camera rectangle that eases between
// the climb, the close view at the cross, the fall and the draw-back. The night and sunrise wide frames are the new wide painting (bake-l5.py). He is his colour traveler
// (pilgrim-walk-c, -turn-c) dimmed almost to monochrome (owner: "use dimmed colored one"); after the pack falls he stands in the turn's
// painted figure without the pack (assets/l5-nopack.webp), the pack tumbling in its painted poses. Stand-ins until they are painted: the coat put on (his jacket
// paler), the leaps (left out: owner, "we'll have to animate that much later").
// Opened by ?lay=l5 (and ?lay=l5&m=forest / summit / cross for a quick jump); not offered on the note yet.
const L5 = (() => {
  const VC = 'Voice';      // the book's Shining Ones: one voice, never seen (owner chose sample C, voice_hv91t5qw1srm)
  const L5_WORDS = {
    stars: [[PG, 'So many.']],
    straight: [[PG, 'Straight on.']],
    easier: [[PG, 'Every turning that looks easier.']],
    nearly: [[PG, 'Nearly there.']],
    there: [[PG, 'There.'], [PG, 'You\'ll know it, he said.']],
    gone: [[PG, 'It\'s gone.']],
    gone2: [[PG, 'Gone.']],
    voice: [[VC, 'Peace to you.'], [PG, 'Who\'s there?'], [VC, 'You\'re forgiven.'], [VC, 'All of it.'], [PG, 'All of it?'], [VC, 'All of it.'], [VC, 'Take off that old coat. There\'s a new one for you.']],
    letter: [[VC, 'And keep the letter. Don\'t lose it.'], [VC, 'They\'ll ask for it at the gate of the city.']],
    starts: [[PG, 'So this is where it starts.']],
  };
  const L = { n: 5, key: 'l5', name: 'The Cross', on: false };
  const remember = (k, v) => { try { localStorage.setItem('pp-l5-' + k, v); } catch (e) {} };
  // ---------- the pictures (loaded as each place is reached, let go once it is behind him) ----------
  const PIC = { night: 'l5-night', forest: 'l5-forest', front: 'l5-forest-front', band1: 'l5-forest-band1', band2: 'l5-forest-band2', top: 'l5-top', pack: 'l5-pack', nopack: 'l5-nopack', coat: 'l5-coat', letter: 'l5-letter', letterUp: 'l5-letter-up', sun: 'l5-sunrise', anorak: 'l5-anorak', leap1: 'l5-leap1', leap2: 'l5-leap2', topSky: 'l5-top-sky', granite: 'l5-granite' }, IMG = {};
  function want(...ks) { for (const k of ks) if (!IMG[k]) { const im = new Image(); im.src = 'assets/' + PIC[k] + '.webp?v=13'; IMG[k] = im; } }
  function drop(...ks) { for (const k of ks) delete IMG[k]; }
  const ok = k => IMG[k] && IMG[k].complete && IMG[k].naturalWidth > 0;
  // his colour pictures (Level 3's): the walk (46), and the turn whose first picture is him standing
  const PW5 = [], PS5 = [], PW5_META = { ax: 122, ground: 359, frames: 46, vpx: 5.1, rest: [20, 43] }, PS5_META = { ax: 122, ground: 359 }, TOP = 79;
  const PACK = [58, 98, 118, 238];      // the pack's box in the standing picture (sources/level5/look/si-summit-board.html)
  // ---------- the places: paths traced on each painting (picture coordinates) ----------
  // the night: the near ground's own skyline from the look still (look/si-look.html, yAt(near) every 20 px)
  const NEAR = [645.7,642.7,640.6,638.1,636.1,633,629.7,625.7,621.7,618,613.3,609.4,607.1,603.3,600.3,596.3,592.3,589.7,586.6,583.6,581.1,577.4,573.1,569.3,566.4,564.7,562.4,559.7,557.8,555.7,552.4,550,547.2,546.1,545,542.9,541.5,540.8,540.8,540.6,542,543.2,544.5,545.7,546.8,546.8,547.2,549.5,551.8,555.6,558.7,561.9,564.5,568.2,572.3,575.9,578.7,581.5,584,586.3,588.3,591.1,595.5,599.8,603];
  const nearY = x => { const i = clamp(x / 20, 0, NEAR.length - 1.001), j = Math.floor(i), f = i - j; return NEAR[j] * (1 - f) + NEAR[j + 1] * f; };
  const NIGHT_PATH = []; for (let x = 120; x <= 780; x += 20) NIGHT_PATH.push([x, nearY(x)]);
  const NIGHT_MAN = 92, N_STARS = 330, N_STRAIGHT = 560, N_END = 760;
  // the forest switchbacks (assets/l5-forest.webp): the near leg along the foot, then the turn, then the leg above going back left
  // (owner, Dec 24 2026: "turn at switchback didn't seem right"): the trail as it is painted: the near leg along the foot, the bend up to the right
  // past the boulders, a turn on the spot (his filmed turn, into the hill), and the leg above running back left
  const F_LEG1 = [[90, 660], [300, 654], [600, 640], [860, 612], [960, 580], [1060, 560]];      // (owner: "fix the bend") on along the trail under the fallen log, past its lower end
  const F_CLIMB = [[1060, 560], [1085, 535], [1095, 490], [1098, 440], [1100, 422]];      // up beside the rocks, to the right of the log's end
  const F_LEG2 = [[1100, 422], [1040, 410], [960, 394], [900, 385], [800, 352], [680, 332], [560, 318], [430, 302], [320, 288]];
  const F_GULLY = [[1060, 560], [1072, 512], [1078, 470]];      // the loose stones straight up from the foot of the bend
  // the trunks that stand in front of him (owner: "in forest scene some trees should be in front of him"): [x0, x1, the line where its foot
  // stands], cut from the night painting by sources/level5/forest/bake-front.py into assets/l5-forest-front.webp; a trunk is drawn after him
  // only where its foot stands lower on the slope than his
  const F_TRUNKS = [[18, 96, 720], [400, 432, 548], [498, 540, 402], [640, 668, 396], [742, 764, 472], [800, 842, 720], [868, 892, 562], [1040, 1066, 432], [1158, 1216, 720]];
  const forestMan = y => 192 - (650 - y) * .288;      // (owner, Dec 24 2026: "he has to start about twice as tall"): 192 at the foot (was 96), about 100 on the leg above      // farther up the slope, farther off
  // the summit (build 939, owner: "let's rethink top entirely"; "Craggy real Si"; the settled painting, "Like that one a lot"): its own picture filling
  // the summit scene, 1280 x 720 picture units (assets/l5-top.webp from sources/level5/crag/crag-summit-final.png); paths traced on its rock's skyline
  // (sources/level5/crag/: the rock = the darker grey joined to the bottom, its lit top edge from the peak layer): along the saddle, up the slab to the flat top
  const SUM_PATH = [[60, 512], [200, 515], [330, 514], [440, 500], [520, 470], [580, 447], [640, 372], [670, 328], [700, 301], [740, 256], [780, 218], [820, 196], [860, 172], [900, 140], [925, 129], [960, 125], [985, 125]];
  const S_MAN = 22, CROSS = [1040, 124], AT = [985, 125], EDGE = [1056, 124], BRINK = [1068, 126], S_SEE = 560;      // about a quarter of a small fir (the scale it was painted to)
  const V_RIDGE = [0, 150, 1000], V_CLOSE = [1040 - .64 * 560, 0, 560], V_WIDE = [0, 0, 1280];      // the climb seen wide, then the camera stops 560 wide at the cross (build 876's step back)
  const FACE = [[1068, 128], [1086, 160], [1090, 200], [1088, 260], [1099, 300], [1108, 340], [1110, 400], [1114, 440], [1131, 480], [1157, 500], [1164, 560], [1168, 620], [1183, 640], [1197, 700], [1205, 760]];      // the sheer cliff's edge, traced
  // ---------- state ----------
  let st = null, prevNoWords = null;
  const fresh = () => ({ t: 0, mode: 'night', path: NIGHT_PATH, s: 0, face: 1, anim: 20, moving: false, man: NIGHT_MAN, said: {}, ph: 'walk', fade: { a: 1, to: 0, then: null }, view: V_CLOSE.slice(), viewTo: V_CLOSE.slice(),
    pack: null, pebbles: [], dawn: 0, dawnTo: 0, noPack: false, coat: false, coatShown: 0, letterShown: 0, letterFly: null, face2: 0, at: null, timer: 0, end: 0, sunA: 0, closeA: 1 });
  // ---------- paths ----------
  function plen(p) { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }
  function pat(p, s) { for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (s <= d || i === p.length - 1) { const f = d ? clamp(s / d, 0, 1) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f, Math.sign(p[i][0] - p[i - 1][0]) || 1]; } s -= d; } return [p[0][0], p[0][1], 1]; }
  const here = () => pat(st.path, st.s);
  function setPath(p, s = 0) { st.path = p; st.s = s; }
  // he walks along the path while held (dir 1) and stops at its end; the walk's pictures go by the distance walked; letting go he finishes the step he is in
  function walk(dir, scale) {
    const L0 = plen(st.path), sp = st.man * .013 * scale;
    if (dir && st.s < L0) {
      if (!st.moving) { st.moving = true; st.anim = 20; }
      const s0 = st.s; st.s = Math.min(L0, st.s + sp); const moved = st.s - s0, K = st.man / (PW5_META.ground - TOP);
      const f0 = Math.floor(st.anim) % 46; st.anim += moved / (PW5_META.vpx * K); const f1 = Math.floor(st.anim) % 46;
      if (f1 !== f0 && PW5_META.rest.includes(f1)) stepOn(st.mode === 'forest' ? 'leaves' : 'dirt', L1_STEP);
      st.face = here()[2];
    } else if (st.moving) {      // finish the step: on to the next both-feet-down picture, then stand
      const f = Math.floor(st.anim) % 46; if (PW5_META.rest.includes(f)) st.moving = false; else st.anim += .5;
    }
  }
  const pathEnd = () => st.s >= plen(st.path) - .5;
  // ---------- fades between places ----------
  function fadeTo(then, speed = .035) { st.fade = { a: st.fade.a, to: 1, then, sp: speed }; }
  function fadeTick() { const F = st.fade, sp = F.sp || .035; if (F.to > F.a) { F.a = Math.min(1, F.a + sp); if (F.a >= 1 && F.then) { const f = F.then; F.then = null; f(); F.to = 0; } } else F.a = Math.max(0, F.a - sp); }
  // ---------- the places, one after another ----------
  function toForest() { st.mode = 'forest'; setPath(F_LEG1); st.ph = 'leg1'; st.moving = false; want(...(typeof TP3 !== 'undefined' && TP3.on ? ['topSky', 'granite'] : ['top']), 'coat', 'letter', 'letterUp', 'pack', 'nopack', 'anorak', 'leap1', 'leap2'); drop('night'); G.state = 'play'; G.calm = G.t + 20; }
  function fitTop() {      // ?top=3d (build 1111): his path up, where he stands, the cross and the cliff the pack falls down, laid onto peak A's own rock (top3d.js: the ridge, then the columns' tops)
    if (typeof TP3 === 'undefined' || !TP3.on || fitTop.done) return; fitTop.done = 1; const y = x => tp3LineY(x), P = [];
    for (let x = 60; x <= 985; x += 10) P.push([x, y(x)]); SUM_PATH.splice(0, SUM_PATH.length, ...P);
    AT[1] = y(985); CROSS[1] = y(1040); EDGE[1] = y(1056); BRINK[1] = y(1066) + 2;
    const b = y(1066); FACE.splice(0, FACE.length, [1068, b + 4], [1072, b + 16], [1084, b + 146], [1095, b + 276], [1106, b + 456], [1118, b + 636], [1140, Math.max(900, b + 780)]); }      // peak A's cliff, from wherever its brink now is (the top rounds over toward it)
  function toSummit() { fitTop(); st.mode = 'summit'; setPath(SUM_PATH); st.ph = 'climb'; st.moving = false; st.man = S_MAN; st.view = V_RIDGE.slice(); st.viewTo = V_RIDGE.slice(); st.dawn = st.dawnTo = .05; want('sun'); drop('forest', 'front', 'band1', 'band2'); G.state = 'play'; G.calm = G.t + 20; }
  // CHOICE 1 WITH THE COMPASS (owner, Dec 28 2026: "Yes" to the compass working at the gully): if he took it from the keeper's table he may look at it first; the needle swings and settles along the trail, never up the
  // gully, he says the keeper's "Every turning that looks easier." (not "Straight on.": the other answer is "Straight up the gully."), and once it is put away the two ways are asked again. It tells; the child still chooses
  const TRAIL = Math.atan2(F_CLIMB[1][0] - F_CLIMB[0][0], F_CLIMB[0][1] - F_CLIMB[1][1]) + .12;
  function askGully() { L.asking = 'gully'; offer('l5', 'Keep to the switchbacks.', 'Straight up the gully.', hasCompass() && !st.looked ? '(look at the compass)' : ''); }
  function lookCompass() { remember('compass', 'looked'); G.hint = null; dlg.className = ''; document.body.classList.remove('capped'); st.cmp = 1; G.state = 'wait'; compassShow(TRAIL, 400); if (audio()) hiss(3200, .5, .012, .2); }
  // the gully (Choice 1): he climbs the loose stones a little; they give under the pack and he slides back onto the trail
  function gullyTick() {
    const g = st.gully; g.t++;
    if (g.k === 'up') { walk(1, .55); if (pathEnd() || g.t > 150) { g.k = 'slip'; g.t = 0; slipSound(); const [x, y] = here(); for (let i = 0; i < 14; i++) st.pebbles.push({ x: x + (Math.random() - .5) * 30, y: y - Math.random() * 10, vx: (Math.random() - .5) * 1.2, vy: -Math.random() * 1.5, r: 1.5 + Math.random() * 2.5, a: Math.random() * 6, life: 200 }); } }
    else if (g.k === 'slip') { if (g.t === 30) fadeTo(() => { setPath(F_CLIMB, 0); st.face = 1; st.moving = false; g.k = 'back'; g.t = 0; }, .05); }
    else if (g.k === 'back' && g.t === 40) { st.gully = null; talk(L5_WORDS.easier, () => { st.ph = 'climb'; G.state = 'play'; }); }
  }
  function slipSound() { if (!audio()) return; for (let i = 0; i < 9; i++) hiss(2200 + Math.random() * 1800, 1.2, .018, .06, 'bandpass', i * .07 + Math.random() * .05); hiss(700, .8, .03, .5); }
  function knock(v) { if (audio()) { hiss(620 + Math.random() * 200, 1.4, .05 * v, .14); hiss(2600, 1, .015 * v, .05); } }
  // THE PACK (the book's {93}): it loosens at the cross, rolls to the brink and falls down the sheer face, striking it and bouncing off,
  // losing speed at each strike and spinning; simulated, never scripted (as the storyboard's fall: 26 px = 1.8 m, the pack 0.9 m)
  function packLoose() { st.noPack = true; const [x, y] = AT; st.pack = { x: x - 3, y: y - 14, vx: 0, vy: 0, a: 0, w: 0, k: 'roll', t: 0 }; }
  function packTick() {
    const p = st.pack; if (!p) return; p.t++;
    if (p.k === 'roll') {      // along the top to the brink, slowly at first
      const u = clamp(p.t / 110, 0, 1), e = u * u; p.x = lerp(AT[0] - 3, BRINK[0], e); p.y = lerp(AT[1] - 14, BRINK[1] - 4, e); p.a = e * 4.2;
      if (p.t === 1) knock(.5); if (u >= 1) { p.k = 'fall'; p.t = 0; p.x = BRINK[0] + 3; p.y = BRINK[1] - 2; p.vx = 30; p.vy = 0; p.w = 1.5; st.viewTo = [p.x - 280, p.y - 158, 560]; }
      return;
    }
    if (p.k !== 'fall') return;
    const g = 9.8 * S_MAN / 1.8, r = 4.5, dt = 1 / 60;
    for (let n = 0; n < 4; n++) {      // four small steps a tick
      const h = dt / 4; p.vy += g * h; p.x += p.vx * h; p.y += p.vy * h; p.a += p.w * h;
      for (let i = 0; i < FACE.length - 1; i++) {
        const [x0, y0] = FACE[i], [x1, y1] = FACE[i + 1], dx = x1 - x0, dy = y1 - y0, Ln = Math.hypot(dx, dy), nx = dy / Ln, ny = -dx / Ln;
        const u = clamp(((p.x - x0) * dx + (p.y - y0) * dy) / (Ln * Ln), 0, 1), px = x0 + dx * u, py = y0 + dy * u, d = (p.x - px) * nx + (p.y - py) * ny;
        if (d < r && Math.hypot(p.x - px, p.y - py) < r + 2) {
          p.x += (r - d) * nx; p.y += (r - d) * ny; const vn = p.vx * nx + p.vy * ny, tx = -ny, ty = nx, vt = p.vx * tx + p.vy * ty;
          if (vn < -10) { const nvn = -vn * .42, nvt = vt * .85; p.vx = nvn * nx + nvt * tx; p.vy = nvn * ny + nvt * ty; p.w = nvt / r * .5 + (vn < -40 ? 2.5 : 0); knock(clamp(-vn / 60, .3, 1)); }
          else if (vn < 0) { p.vx -= vn * nx; p.vy -= vn * ny; p.w = vt / r * .5; }
        }
      }
    }
    const vw = p.y > 520 ? 760 : p.y > 420 ? 330 : 400; st.viewTo = p.y > 520 ? [520, 284, 760] : [p.x - vw * .5, p.y - vw * .28, vw];
    if (p.y > 800) { p.k = 'gone'; p.t = 0; }
  }
  // ---------- start, stop ----------
  function go() {
    CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true);
    const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start();
  }
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
    if (!PW5.length) { loadPack('pilgrim-walk-c', PW5).catch(() => {}); loadPack('pilgrim-turn-c', PS5).catch(() => {}); }
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card';
    document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
    Object.assign(G, { t: 0, state: 'play', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null; st = fresh();
    want('night', 'forest', 'front', 'band1', 'band2');
    const mq = new URLSearchParams(location.search).get('m') || '';      // quick jumps for testing and links
    if (/^(forest|switchbacks)$/.test(mq)) { toForest(); st.fade.a = 1; }
    else if (/^(summit|haystack)$/.test(mq)) { want(...(typeof TP3 !== 'undefined' && TP3.on ? ['topSky', 'granite'] : ['top']), 'coat', 'letter', 'letterUp', 'pack', 'nopack', 'anorak', 'leap1', 'leap2'); toSummit(); }
    else if (/^(cross|the-cross)$/.test(mq)) { want(...(typeof TP3 !== 'undefined' && TP3.on ? ['topSky', 'granite'] : ['top']), 'coat', 'letter', 'letterUp', 'pack', 'nopack', 'anorak', 'leap1', 'leap2'); toSummit(); st.s = plen(SUM_PATH); st.view = V_CLOSE.slice(); st.viewTo = V_CLOSE.slice(); st.ph = 'arrive'; st.timer = 0; }
    if (st.ph !== 'arrive') hint('l5', 'Hold anywhere to walk.');
  }
  function stop() { L.on = false; for (const k in IMG) delete IMG[k]; st = null; }
  // ---------- every tick ----------
  function update() {
    if (!L.on || !st) return;
    st.t++; fadeTick();
    const want5 = G.state === 'play' && (keys.r || held());
    st.dawn += (st.dawnTo - st.dawn) * .01;
    for (let i = 0; i < 4; i++) st.view[i] += (st.viewTo[i] - st.view[i]) * (st.ph === 'back' ? .006 : .045);
    if (st.mode === 'summit') { const v = st.view; v[2] = Math.min(1280, v[2]); v[0] = clamp(v[0], 0, 1280 - v[2]); v[1] = clamp(v[1], 0, 720 - v[2] * .5625); }      // build 939: the camera stays inside the summit painting
    st.pebbles = st.pebbles.filter(q => { q.vy += .12; q.x += q.vx; q.y += q.vy; q.a += q.vx * .2; if (q.y > here()[1] + 60 && q.vy > 0) { q.vy *= -.35; q.vx *= .7; } return --q.life > 0; });
    if (st.mode === 'night') {
      if (want5) clearHint('l5');
      if (st.ph === 'walk') walk(want5 ? 1 : 0, .7); else walk(0, 1);      // slower under the stars (owner: "maybe [not] so fast")
      const x = here()[0];
      if (!st.said.stars && x >= N_STARS) { st.said.stars = 1; st.ph = 'stop'; G.state = 'wait'; st.timer = 50; }
      if (st.ph === 'stop' && !st.moving && --st.timer <= 0) { st.ph = 'look'; talk(L5_WORDS.stars, () => { st.ph = 'walk'; G.state = 'play'; G.calm = G.t + 20; }); }
      if (!st.said.straight && x >= N_STRAIGHT) { st.said.straight = 1; caption(L5_WORDS.straight); }
      if (x >= N_END && st.ph === 'walk') { st.ph = 'out'; G.state = 'wait'; fadeTo(toForest, .025); }
      return;
    }
    if (st.mode === 'forest') {
      st.man = forestMan(here()[1]);
      if (want5) clearHint('l5');
      if (st.gully) { gullyTick(); return; }
      if (st.ph === 'leg1') { walk(want5 ? 1 : 0, 1); if (pathEnd() && !st.moving) { st.ph = 'fork'; G.state = 'wait'; L.asking = 'gully'; askGully(); } if (hasCompass() && !COMPASS_IM) compassShow(TRAIL, 0); }
      else if (st.cmp) { walk(0, 1); if (++st.cmp === 110) { G.hint = 'l5'; words('', 'The needle holds to the trail.', 'cap hint'); document.body.classList.add('capped'); } if (st.cmp === 260) talk(L5_WORDS.easier, () => { G.state = 'wait'; st.cmp = 270; }); else if (st.cmp > 270 && (COMPASS_T >= COMPASS_L || st.cmp > 620)) { st.cmp = 0; clearHint('l5'); st.looked = 1; askGully(); } }
      else if (st.ph === 'climb') { walk(want5 ? 1 : 0, 1); if (pathEnd() && !st.moving) { st.ph = 'turn'; st.turnT = 0; G.state = 'wait'; } }
      else if (st.ph === 'turn') { walk(0, 1); st.turnT += .3; if (st.turnT >= 34) { st.turnT = null; setPath(F_LEG2, 0); st.face = -1; st.ph = 'leg2'; G.state = 'play'; G.calm = G.t + 20; } }
      else if (st.ph === 'leg2') { walk(want5 ? 1 : 0, 1); const x = here()[0];
        if (!st.said.nearly && x <= 380) { st.said.nearly = 1; caption(L5_WORDS.nearly); }
        if (pathEnd() && !st.moving) { st.ph = 'out'; G.state = 'wait'; fadeTo(toSummit, .025); } }
      else walk(0, 1);
      return;
    }
    // ---------- the summit ----------
    st.closeA = 1;      // build 866: the close painting carries the wide one's sky and fades at its edges, so it stays laid over at every distance
    if (st.ph === 'climb') {
      if (want5) clearHint('l5');
      walk(want5 ? 1 : 0, 1.5);      // a little quicker than life on the long ridge (his legs keep pace with the ground)
      { const u = clamp((st.s / plen(SUM_PATH) - .12) / .6), e = u * u * (3 - 2 * u); st.viewTo = V_RIDGE.map((v, i) => lerp(v, V_CLOSE[i], e)); }
      const x = here()[0];
      if (!st.said.there && x >= S_SEE) { st.said.there = 1; st.ph = 'see'; G.state = 'wait'; st.timer = 40; }
      if (pathEnd() && !st.moving) { st.ph = 'arrive'; G.state = 'wait'; st.timer = 0; st.face = 1; }
    } else if (st.ph === 'see') { walk(0, 1); if (!st.moving && --st.timer <= 0) { st.ph = 'seeing'; st.dawnTo = .15; talk(L5_WORDS.there, () => { st.ph = 'climb'; G.state = 'play'; G.calm = G.t + 20; }); } }
    else if (st.ph === 'arrive') { walk(0, 1); if (++st.timer === 70) { st.ph = 'pack'; packLoose(); } }
    else if (st.ph === 'pack') { packTick(); if (st.pack && st.pack.k === 'gone' && ++st.pack.t > 90) { st.pack = null; st.viewTo = V_CLOSE.slice(); st.ph = 'still'; st.timer = 0; st.dawnTo = .3; } }
    else if (st.ph === 'still') {      // the book: "he stood still awhile to look and wonder": holding does nothing here a while
      st.timer++; if (st.timer === 70) { G.state = 'play'; hint('l5', 'Stand still a while.'); }
      if (st.timer > 330 && Math.abs(st.view[2] - V_CLOSE[2]) < 4) { clearHint('l5'); st.ph = 'gone'; talk(L5_WORDS.gone, () => { L.asking = 'look'; G.state = 'wait'; offer('l5', '(go to the edge and look)', '(stay by the cross)'); }); }
    }
    else if (st.ph === 'voice') { st.coatShown = Math.min(1, st.coatShown + .01); st.letterShown = st.coatShown; if (st.coatShown >= 1 && !st.said.voice) { st.said.voice = 1; st.dawnTo = .45; talk(L5_WORDS.voice, () => { st.ph = 'coat'; G.state = 'play'; hint('l5', 'Touch the coat.'); }); } }
    else if (st.ph === 'coatOn') { if (++st.timer === 50) talk(L5_WORDS.letter, () => { st.ph = 'letter'; G.state = 'play'; hint('l5', 'Touch the letter.'); }); }
    else if (st.ph === 'letterUp') { const F = st.letterFly; F.t++; if (F.t === 200) { try { localStorage.setItem('pp-letter', '1'); } catch (e) {} } if (F.t > 260) { st.letterFly = null; st.ph = 'light'; st.timer = 0; st.dawnTo = .75; } }
    else if (st.ph === 'light') { st.face2 = Math.min(1, st.face2 + .006); if (++st.timer === 220) talk(L5_WORDS.starts, () => { st.ph = 'leaps'; st.leap = { n: 0, t: 0, y: 0, v: 0, up: false }; G.state = 'wait'; }); }
    else if (st.ph === 'leaps') {      // the three leaps for joy (owner, Dec 28 2026: "Put leaps in now"): his two painted poses (the hop, fists up; the spring, head back), simulated: thrown up, gravity brings him down; a breath on his feet between
      const L5 = st.leap, g = 9.8 * S_MAN / 1.8 / 3600, HIGH = [.3, .42, .55];      // the gravity in units a frame; each leap higher, in metres
      if (L5.up) { L5.v -= g; L5.y += L5.v; if (L5.y <= 0) { L5.y = 0; L5.up = false; L5.n++; L5.t = 0; } }
      else if (++L5.t > (L5.n === 0 ? 40 : L5.n < 3 ? 34 : 70)) { if (L5.n < 3) { L5.up = true; L5.v = Math.sqrt(2 * g * HIGH[L5.n] * S_MAN / 1.8); L5.y = L5.v; } else { st.leap = null; st.ph = 'back'; st.timer = 0; st.dawnTo = 1; } }
    }
    else if (st.ph === 'back') {      // the camera draws back all the way, then the wide frame at sunrise comes in over it
      st.timer++; if (st.timer > 60) st.viewTo = V_WIDE.slice();
      if (st.view[2] > 1200) st.sunA = Math.min(1, st.sunA + .006);
      if (st.sunA >= 1 && !st.end) { st.end = 1; finish(); }
    }
  }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    if (kind === 'gully') {
      if (home === 'third') return lookCompass();
      if (home) { remember('gully', 'kept'); setPath(F_CLIMB, 0); st.ph = 'climb'; G.state = 'play'; G.calm = G.t + 20; }
      else { remember('gully', 'took'); setPath(F_GULLY, 0); st.gully = { k: 'up', t: 0 }; G.state = 'wait'; }
    } else if (kind === 'look') {
      const toVoice = () => { st.ph = 'voice'; G.state = 'wait'; };
      if (home) { remember('looked', 'looked'); G.state = 'wait'; fadeTo(() => { st.at = EDGE; st.timer = 0; setTimeout(() => talk(L5_WORDS.gone2, () => fadeTo(() => { st.at = null; toVoice(); }, .04)), 700); }, .04); }
      else { remember('looked', 'stayed'); toVoice(); }
    }
  }
  function touch(sx, sy) {
    if (!st || st.mode !== 'summit') return;
    const [x, y] = toSpace(sx, sy);
    if (st.ph === 'coat' && Math.hypot(x - (CROSS[0] + .4), y - (CROSS[1] + 1.5)) < 16) { clearHint('l5'); st.coat = true; st.coatShown = 0; st.ph = 'coatOn'; st.timer = 0; G.state = 'wait'; if (audio()) hiss(1800, .6, .02, .35); }
    else if (st.ph === 'letter' && Math.hypot(x - (CROSS[0] + 7), y - (CROSS[1] + 2)) < 16) { clearHint('l5'); st.letterShown = 0; st.gotLetter = true; st.ph = 'letterUp'; G.state = 'wait'; const [lx, ly] = toScreen(CROSS[0] + 7, CROSS[1] + 2); st.letterFly = { t: 0, x: lx, y: ly }; if (audio()) hiss(2400, .5, .008, .25); }
  }
  function finish() {
    G.state = 'end'; G.ended = false;
    const c = document.getElementById('endc'); c.querySelector('h1').textContent = 'The Cross';
    const ps = c.querySelectorAll('p'); ps[0].textContent = 'He came to the cross.'; ps[1].textContent = '';
    document.getElementById('on2').style.display = 'none';
  }
  // ---------- drawing ----------
  // the space -> screen mapping: the night and the forest fill the frame (their pictures' own 1280 x 720); the summit through the camera rectangle
  const viewNow = () => st.mode === 'summit' ? st.view : V_WIDE;
  function toScreen(x, y) { const [x0, y0, w] = viewNow(), k = VW / w; return [(x - x0) * k, (y - y0) * k]; }
  function toSpace(sx, sy) { const [x0, y0, w] = viewNow(), k = VW / w; return [x0 + sx / k, y0 + sy / k]; }
  function inView(c) { const [x0, y0, w] = viewNow(), k = VW / w; c.setTransform(DPR * k, 0, 0, DPR * k, -x0 * DPR * k, -y0 * DPR * k); }
  const fc = mk(4, 4), fq = fc.getContext('2d');      // one small canvas his picture is lit on, reused
  // him: his colour picture held back toward the night's monochrome, darkened to the place's light, warmer and lighter as the dawn comes; a
  // warm edge on the side toward the light behind the summit; his feet sunk a little into the ground (cut at it)
  function man(c, x, y, h, o) {
    const walking = st.moving && PW5.ready && st.turnT == null; let im = walking ? PW5[Math.floor(st.anim) % 46] : PS5.ready ? PS5[st.turnT != null ? Math.min(34, Math.floor(st.turnT)) : 0] : null; if (!im) return;
    const bare = (o.noPack || o.img) && !walking && ok(o.img || 'nopack'); if (bare) im = IMG[o.img || 'nopack'];      // build 939: him without the pack, painted (sources/level5/props/), in the turn pack's first frame's layout; o.img: the anorak and the leaps, laid out the same (bake-leaps.py)      // build 939: him without the pack, painted (sources/level5/props/), in the turn pack's first frame's layout
    const meta = walking ? PW5_META : PS5_META, K = h / (meta.ground - TOP), W = im.width, H = im.height, R = 2;
    if (fc.width !== W * R || fc.height !== H * R) { fc.width = W * R; fc.height = H * R; }
    fq.setTransform(R, 0, 0, R, 0, 0); fq.globalCompositeOperation = 'source-over'; fq.globalAlpha = 1; fq.clearRect(0, 0, W, H); fq.drawImage(im, 0, 0, W, H);
    fq.globalCompositeOperation = 'saturation'; fq.fillStyle = `rgba(128,128,128,${o.desat})`; fq.fillRect(0, 0, W, H);
    fq.globalCompositeOperation = 'multiply'; fq.fillStyle = css(o.tint); fq.fillRect(0, 0, W, H);
    fq.globalCompositeOperation = 'source-atop';
    if (o.coat && !o.img) { fq.fillStyle = 'rgba(214,208,194,.38)'; fq.fillRect(96, 122, 90, 112); }
    if (o.rim) { const g = fq.createLinearGradient(W * .45, 0, W * .8, 0); g.addColorStop(0, 'rgba(255,190,140,0)'); g.addColorStop(1, `rgba(255,190,140,${o.rim})`); fq.fillStyle = g; fq.fillRect(0, 0, W, H); }
    if (o.face) { const g = fq.createRadialGradient(198, 98, 0, 198, 98, 46); g.addColorStop(0, `rgba(255,200,150,${.75 * o.face})`); g.addColorStop(1, 'rgba(255,200,150,0)'); fq.fillStyle = g; fq.fillRect(0, 0, W, H); }
    fq.globalCompositeOperation = 'destination-in'; fq.drawImage(im, 0, 0, W, H); fq.globalCompositeOperation = 'source-over';      // cut back to his own shape
    if (o.noPack && !walking && !bare) fq.clearRect(PACK[0], PACK[1], PACK[2] - PACK[0], PACK[3] - PACK[1]);
    const f = st.turnT != null ? 1 : o.face0 || st.face, sink = h * (o.sink || .06);
    c.save(); c.beginPath(); c.rect(x - h * 2, y - h * 3, h * 4, h * 3 + sink - .5); c.clip(); c.translate(x, y + sink); c.scale(f, 1); c.drawImage(fc, -meta.ax * K, -meta.ground * K, W * K, H * K); c.restore();
  }
  function looks() {      // his light in each place
    if (st.mode === 'night') return { desat: 1, tint: [17, 18, 29], rim: 0, sink: .1 };      // a silhouette against the pale mist and sky behind him (owner, Dec 24 2026: "make him more a silhouette in the opening shot"), his feet set deeper
    if (st.mode === 'forest') return { desat: .8, tint: [56, 62, 94], rim: 0 };      // darker, into the forest's own blue (owner: "Darker")
    const d = st.dawn; return { desat: lerp(.6, .35, d), tint: [lerp(110, 168, d), lerp(108, 152, d), lerp(128, 146, d)], rim: lerp(.22, .5, d) };
  }
  function drawCross(c, x, y, man) {      // two weathered timbers about 15 cm square, 2.4 m tall, in the rock's shade; a hair of dawn on their top and right edges; a small cairn (as look/si-summit-close2.html)
    const m = man / 1.8, bw = .15 * m, h = 2.4 * m, arm = 1.25 * m, armY = y - h * .74; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const beam = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, Ln = Math.hypot(dx, dy), nx = -dy / Ln * w / 2, ny = dx / Ln * w / 2, n = Math.max(6, Ln / 6 | 0);
      const side = q => { const pts = []; for (let i = 0; i <= n; i++) { const t = i / n, j = (rnd() - .5) * w * .05; pts.push([x0 + dx * t + q * (nx + nx * j / w * 2), y0 + dy * t + q * (ny + ny * j / w * 2)]); } return pts; };
      const a = side(1), b = side(-1).reverse(); c.beginPath(); a.concat(b).forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
    const hair = Math.max(.12, bw * .1), shape = (ox, oy) => { seed = 7; beam(x + ox, y + bw * .6 + oy, x + .02 * m + ox, y - h + oy, bw); c.fill(); beam(x - arm / 2 + ox, armY + .01 * m + oy, x + arm / 2 + ox, armY - .015 * m + oy, bw * .92); c.fill(); };
    c.save(); c.fillStyle = `rgba(255,186,136,${.5 + .3 * st.dawn})`; shape(hair, -hair); c.fillStyle = 'rgb(58,56,72)'; shape(0, 0);
    const stone = (sx, sy, sw, sh) => { const q = 56 + rnd() * 16 | 0; c.fillStyle = `rgb(${q},${q - 3},${q + 12})`;
      const pts = [[-.5, 0], [-.46, -.6], [-.2, -1], [.2, -.95], [.48, -.5], [.5, 0]].map(([u, v]) => [sx + u * sw + (rnd() - .5) * sw * .12, sy + v * sh + (rnd() - .5) * sh * .18]);
      c.beginPath(); pts.forEach((p, j) => j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
    const base = y + .1 * m; for (let i = 0; i < 5; i++) stone(x + (i - 2) * .2 * m + (rnd() - .5) * .05 * m, base, (.24 + rnd() * .1) * m, (.13 + rnd() * .06) * m);
    for (let i = 0; i < 3; i++) stone(x + (i - 1) * .2 * m + (rnd() - .5) * .05 * m, base - .12 * m, (.2 + rnd() * .08) * m, (.11 + rnd() * .05) * m);
    c.restore(); }
  const PACK_CELLS = [[0, 0, 133, 180], [141, 0, 183, 142], [332, 0, 179, 121], [519, 0, 134, 172], [661, 0, 167, 179], [836, 0, 176, 159], [1020, 0, 174, 148]];
  const PACK_POSE = [[0, 0], [90, 1], [135, 5], [180, 3], [270, 2]];      // the way each painted pose's top points, in degrees, and its cell (pose 5, its back, on odd turns)
  function packPic(c, x, y, rot, h) {      // build 939 (owner: "pack in different positions for tumble"): the painted pose nearest the simulated spin, turned by what is left over
    if (!ok('pack')) return; const d = ((rot * 180 / Math.PI) % 360 + 360) % 360, turn = Math.floor(rot / (2 * Math.PI));
    let best = PACK_POSE[0], bd = 1e9; for (const q of PACK_POSE.concat([[360, 0]])) { const dd = Math.abs(d - q[0]); if (dd < bd) { bd = dd; best = q; } }
    let cell = best[1]; if (cell === 0 && turn % 2) cell = 4; const [sx, sy, sw, sh] = PACK_CELLS[cell], k = h * .42 / 180;
    c.save(); c.translate(x, y); c.rotate((d - best[0]) * Math.PI / 180); c.drawImage(IMG.pack, sx, sy, sw, sh, -sw * k / 2, -sh * k / 2, sw * k, sh * k); c.restore(); }
  function coatPic(c, x, y, a) { if (!ok('coat')) return; const w = 9, h = w * IMG.coat.height / IMG.coat.width; c.save(); c.globalAlpha = a; c.drawImage(IMG.coat, x - w / 2, y + .5 - h, w, h); c.restore(); }      // the new coat, painted (sources/level5/props/; build 895), folded on the stones
  function letterPic(c, x, y, s, a, rot = -.08, up = 0) {      // the sealed letter, painted (build 895): lying on the stones, then turned to face us as it is held up
    c.save(); c.translate(x, y); c.rotate(rot);
    if (up < 1 && ok('letter')) { const w = 28 * s, h = w * IMG.letter.height / IMG.letter.width; c.globalAlpha = a * (1 - up); c.drawImage(IMG.letter, -w / 2, -h / 2, w, h); }
    if (up > 0 && ok('letterUp')) { const w = 22 * s, h = w * IMG.letterUp.height / IMG.letterUp.width; c.globalAlpha = a * up; c.drawImage(IMG.letterUp, -w / 2, -h / 2, w, h); }
    c.restore(); }
  function dawnLight(c) {      // one warm glow behind the summit, stronger as the dawn comes (one hue; only its strength changes); the dark of night lifting
    const t = st.dawn, g = c.createRadialGradient(1010, 112, 0, 1010, 112, 220); g.addColorStop(0, `rgba(255,190,130,${.32 * t})`); g.addColorStop(1, 'rgba(255,190,130,0)');
    c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(0, 0, 1280, 720); c.restore();
    c.save(); c.fillStyle = `rgba(20,22,48,${.22 * (1 - t)})`; c.fillRect(0, 0, 1280, 720); c.restore(); }
  function draw() {
    if (!L.on || !st) return;
    const c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.fillStyle = '#05060a'; c.fillRect(0, 0, VW, VH);
    const lk = looks();
    if (st.mode === 'night' || st.mode === 'forest') {
      inView(c); const k = st.mode === 'night' ? 'night' : 'forest';
      if (ok(k)) c.drawImage(IMG[k], 0, 0, 1280, 720);
      const [x, y] = here(); man(c, x, y, st.man, lk);
      // the slope in layers (owner: "cut forest scene into triangular layers and then have front layer over pilgrim (ferns and all)"): the band below
      // the leg he walks (sources/level5/forest/bake-bands.py: the night painting cut along each leg's line, the ferns rooted below it whole)
      if (st.mode === 'forest') { const bk = st.ph === 'leg2' || st.ph === 'out' ? 'band2' : 'band1'; if (ok(bk)) c.drawImage(IMG[bk], 0, 0, 1280, 720); }
      if (st.mode === 'forest' && ok('front')) for (const [x0, x1, b] of F_TRUNKS) if (b > y + 3 && x1 + 8 > x - st.man && x0 - 8 < x + st.man) { c.save(); c.beginPath(); c.rect(x0 - 8, 0, x1 - x0 + 16, b + 6); c.clip(); c.drawImage(IMG.front, 0, 0, 1280, 720); c.restore(); }
      for (const q of st.pebbles) { c.fillStyle = '#1c1d28'; c.beginPath(); c.ellipse(q.x, q.y, q.r, q.r * .7, q.a, 0, 7); c.fill(); }
    } else {
      inView(c);
      if (typeof TP3 !== 'undefined' && TP3.on) { if (ok('topSky')) c.drawImage(IMG.topSky, 0, 0, 1280, 720); tp3Draw(c, viewNow(), VW, VH, DPR, ok('granite') ? IMG.granite : null); }      // ?top=3d (owner, Dec 30 2026: "we need to make hilltop 3d and then paint onto it later"): the summit as a solid, plain stone for now (top3d.js), over the painting's own sky
      else if (ok('top')) c.drawImage(IMG.top, 0, 0, 1280, 720);      // build 939: the settled summit painting
      dawnLight(c);
      drawCross(c, CROSS[0], CROSS[1], S_MAN);
      if (st.coatShown > 0 && !st.coat) coatPic(c, CROSS[0] + .4, CROSS[1] + 1.6, st.coatShown);
      if (st.letterShown > 0 && st.ph !== 'letterUp' && !st.letterFly && !st.gotLetter) letterPic(c, CROSS[0] + 7, CROSS[1] + 2, .2, st.letterShown);
      const [px, py] = st.at || (st.ph === 'climb' || st.ph === 'see' || st.ph === 'seeing' ? here() : AT);
      if (st.ph === 'climb' || st.ph === 'see' || st.ph === 'seeing') man(c, px, py, S_MAN, Object.assign({}, lk));
      else { const lp = st.leap && st.leap.up ? st.leap : null, img = lp ? (lp.n === 0 ? 'leap1' : 'leap2') : st.coat && ok('anorak') ? 'anorak' : null;      // in the anorak from the coat on (bake-leaps.py), in the air in his leap poses
        man(c, px, lp ? py - lp.y : py, S_MAN, Object.assign({}, lk, { noPack: st.noPack, coat: st.coat, face: st.face2, face0: 1, img, sink: lp ? 1e-6 : undefined })); }
      if (st.pack && st.pack.k !== 'gone') packPic(c, st.pack.x, st.pack.y, st.pack.a, S_MAN);
      // the wide frame at sunrise comes in through a soft dip of the light (the two paintings are not the same shape: they must never show at once)
      if (st.sunA > 0 && ok('sun')) { c.setTransform(DPR, 0, 0, DPR, 0, 0); const u = st.sunA, sw = clamp((u - .45) / .1);
        if (sw > 0) { c.globalAlpha = sw; c.drawImage(IMG.sun, 0, 0, VW, VH); c.globalAlpha = 1; }
        c.fillStyle = `rgba(6,7,12,${(.85 * Math.sin(Math.PI * clamp(u / .9))).toFixed(3)})`; c.fillRect(0, 0, VW, VH); }
    }
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (st.letterFly) {      // the letter, held up large in the middle (a thing given is SEEN given), then up into the tray
      const F = st.letterFly, cx = VW * .5, cy = VH * .42, tx = letterX(), ty = ITEM_Y + 10;
      const up = clamp(F.t / 40, 0, 1), u = clamp((F.t - 130) / 100, 0, 1), e = u * u * (3 - 2 * u);
      const x = lerp(lerp(F.x, cx, up), tx, e), y = lerp(lerp(F.y, cy, up), ty, e) - Math.sin(Math.PI * e) * 40, s = lerp(lerp(.4, 3.4, up), .6, e);
      if (F.t < 160) { c.save(); c.globalAlpha = .45 * up * (1 - e); const g = c.createRadialGradient(cx, cy, 10, cx, cy, 200); g.addColorStop(0, 'rgba(8,8,12,1)'); g.addColorStop(1, 'rgba(8,8,12,0)'); c.fillStyle = g; c.fillRect(0, 0, VW, VH); c.restore(); }
      letterPic(c, x, y, s, 1 - Math.max(0, (F.t - 220) / 40), -.08 * (1 - e), up);
    }
    if (st.fade.a > 0) { c.fillStyle = `rgba(4,5,8,${st.fade.a})`; c.fillRect(0, 0, VW, VH); }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawItems();      // his things in the corner (the compass is used here)
  }
  function music() { return null; }      // silence and the world's own sounds (the owner's rule); music may come later at the cross
  Object.assign(L, { dbg: () => st, go, start, stop, update, draw, touch, pick, music, next: null, compassAsk: () => { if (!st) return false; if (st.cmp) return true; if (st.ph !== 'fork' || G.state !== 'choice') return G.state === 'choice'; G.state = 'choice'; window.pick('third'); return true; }, compassWay: () => st && st.mode === 'forest' && st.face < 0 ? -Math.PI / 2 : Math.PI / 2, words: L5_WORDS, hasLetter: () => !!(st && (st.ph === 'light' || st.ph === 'leaps' || st.ph === 'back' || (st.letterFly && st.letterFly.t >= 200))) });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
