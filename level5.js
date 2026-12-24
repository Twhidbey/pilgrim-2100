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
// traced on it. The night and the forest are drawn in their own 1280 x 720 picture's coordinates; the whole summit in the WIDE summit
// painting's (assets/l5-haystack.webp), with the sharper close painting (assets/l5-summit.webp) laid over its own place in it (x 630..890,
// y 270..416) and a camera rectangle that eases between the close view, the fall and the draw-back. He is his colour traveler
// (pilgrim-walk-c, -turn-c) dimmed almost to monochrome (owner: "use dimmed colored one"); after the pack falls he stands in the turn's
// first picture with the pack cut away (the same cut as the storyboard). Stand-ins until they are painted: the coat put on (his jacket
// paler), the coat and the letter on the stones (drawn in code), the leaps (left out: owner, "we'll have to animate that much later").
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
  const PIC = { night: 'l5-night', forest: 'l5-forest', front: 'l5-forest-front', band1: 'l5-forest-band1', band2: 'l5-forest-band2', hay: 'l5-haystack', close: 'l5-summit', glow: 'l5-glow', sun: 'l5-sunrise' }, IMG = {};
  function want(...ks) { for (const k of ks) if (!IMG[k]) { const im = new Image(); im.src = 'assets/' + PIC[k] + '.webp?v=3'; IMG[k] = im; } }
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
  // the summit: traced on the close painting (its own 1280 x 720), turned into the wide painting's coordinates
  const CL = { x: 630, y: 270, k: 260 / 1280 };      // where the close painting lies in the wide one
  const c2h = ([x, y]) => [CL.x + x * CL.k, CL.y + y * CL.k];
  const S_PATH = [[110, 600], [150, 566], [230, 553], [400, 546], [440, 505], [500, 470], [560, 425], [620, 380], [700, 310], [790, 292], [830, 265], [868, 246]].map(c2h);
  // (owner: "after forest we went right to zoomed picture of top"): he comes up the long left ridge of the wide summit painting first, and the
  // camera closes in on the top as he climbs (V_RIDGE to V_CLOSE)
  const R_PATH = [[300, 540], [330, 532], [390, 515], [455, 472], [490, 437], [520, 427], [590, 417], [640, 400]], SUM_PATH = R_PATH.concat(S_PATH), V_RIDGE = [180, 250, 760];
  const S_MAN = 26, CROSS = [822, 320], AT = c2h([868, 246]), EDGE = c2h([1040, 238]), BRINK = c2h([1075, 233]);
  const V_CLOSE = [822 - .64 * 560, 320 - .42 * 560 * .5625, 560], V_WIDE = [0, 0, 1280];      // build 866 (owner: "maybe we zoomed in too much"; chose a step back): at the cross the camera stops 560 wide (build 876, owner: "let's do full step back"), the cross near the right third, the sky round him
  // the sheer face's edge, traced by hand on the wide painting (as the storyboard's fall)
  const FACE = [[830, 325], [865, 330], [905, 338], [935, 355], [965, 380], [990, 415], [1010, 450], [1025, 480], [1038, 515], [1050, 550], [1062, 580], [1080, 595], [1095, 630], [1105, 670], [1112, 714], [1116, 760]].map(([x, y]) => [x, y * 720 / 714]);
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
  function toForest() { st.mode = 'forest'; setPath(F_LEG1); st.ph = 'leg1'; st.moving = false; want('hay', 'close', 'glow'); drop('night'); G.state = 'play'; G.calm = G.t + 20; }
  function toSummit() { st.mode = 'summit'; setPath(SUM_PATH); st.ph = 'climb'; st.moving = false; st.man = S_MAN; st.view = V_RIDGE.slice(); st.viewTo = V_RIDGE.slice(); st.dawn = st.dawnTo = .05; want('sun'); drop('forest', 'front', 'band1', 'band2'); G.state = 'play'; G.calm = G.t + 20; }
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
      if (p.t === 1) knock(.5); if (u >= 1) { p.k = 'fall'; p.t = 0; p.x = 912; p.y = 336; p.vx = 30; p.vy = 0; p.w = 1.5; st.viewTo = [p.x - 280, p.y - 158, 560]; }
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
    else if (/^(summit|haystack)$/.test(mq)) { want('hay', 'close', 'glow'); toSummit(); }
    else if (/^(cross|the-cross)$/.test(mq)) { want('hay', 'close', 'glow'); toSummit(); st.s = plen(SUM_PATH); st.view = V_CLOSE.slice(); st.viewTo = V_CLOSE.slice(); st.ph = 'arrive'; st.timer = 0; }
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
      if (st.ph === 'leg1') { walk(want5 ? 1 : 0, 1); if (pathEnd() && !st.moving) { st.ph = 'fork'; G.state = 'wait'; L.asking = 'gully'; offer('l5', 'Keep to the switchbacks.', 'Straight up the gully.'); } }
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
      if (!st.said.there && x >= c2h([300, 0])[0]) { st.said.there = 1; st.ph = 'see'; G.state = 'wait'; st.timer = 40; }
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
    else if (st.ph === 'light') { st.face2 = Math.min(1, st.face2 + .006); if (++st.timer === 220) talk(L5_WORDS.starts, () => { st.ph = 'back'; st.timer = 0; G.state = 'wait'; st.dawnTo = 1; }); }
    else if (st.ph === 'back') {      // the camera draws back all the way, then the wide frame at sunrise comes in over it
      st.timer++; if (st.timer > 60) st.viewTo = V_WIDE.slice();
      if (st.view[2] > 1200) st.sunA = Math.min(1, st.sunA + .006);
      if (st.sunA >= 1 && !st.end) { st.end = 1; finish(); }
    }
  }
  function pick(home) {
    const kind = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    if (kind === 'gully') {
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
  const rc = mk(4, 4), rq = rc.getContext('2d');      // his rim of light, cut from his own outline (build 882)
  // him: his colour picture held back toward the night's monochrome, darkened to the place's light, warmer and lighter as the dawn comes; a
  // warm edge on the side toward the light behind the summit; his feet sunk a little into the ground (cut at it)
  function man(c, x, y, h, o) {
    const walking = st.moving && PW5.ready && st.turnT == null, im = walking ? PW5[Math.floor(st.anim) % 46] : PS5.ready ? PS5[st.turnT != null ? Math.min(34, Math.floor(st.turnT)) : 0] : null; if (!im) return;
    const meta = walking ? PW5_META : PS5_META, K = h / (meta.ground - TOP), W = im.width, H = im.height, R = 2;
    if (fc.width !== W * R || fc.height !== H * R) { fc.width = W * R; fc.height = H * R; }
    fq.setTransform(R, 0, 0, R, 0, 0); fq.globalCompositeOperation = 'source-over'; fq.globalAlpha = 1; fq.clearRect(0, 0, W, H); fq.drawImage(im, 0, 0, W, H);
    fq.globalCompositeOperation = 'saturation'; fq.fillStyle = `rgba(128,128,128,${o.desat})`; fq.fillRect(0, 0, W, H);
    fq.globalCompositeOperation = 'multiply'; fq.fillStyle = css(o.tint); fq.fillRect(0, 0, W, H);
    fq.globalCompositeOperation = 'source-atop';
    if (o.coat) { fq.fillStyle = 'rgba(214,208,194,.14)'; fq.fillRect(96, 122, 90, 112); }
    if (o.rim) {      // build 882 (Fable: he was "a pale ghost", lit from the front): only a thin rim on the edge toward the light, not a wash across his front
      if (rc.width !== W * R || rc.height !== H * R) { rc.width = W * R; rc.height = H * R; }
      rq.setTransform(R, 0, 0, R, 0, 0); rq.globalCompositeOperation = 'source-over'; rq.clearRect(0, 0, W, H); rq.drawImage(im, 0, 0, W, H);
      rq.globalCompositeOperation = 'destination-out'; rq.drawImage(im, -2.5, .5, W, H); rq.globalCompositeOperation = 'source-in'; rq.fillStyle = 'rgb(255,208,150)'; rq.fillRect(0, 0, W, H);
      fq.save(); fq.setTransform(1, 0, 0, 1, 0, 0); fq.globalAlpha = Math.min(1, o.rim); fq.drawImage(rc, 0, 0); fq.restore(); }
    if (o.face) { const g = fq.createRadialGradient(198, 98, 0, 198, 98, 46); g.addColorStop(0, `rgba(255,200,150,${.75 * o.face})`); g.addColorStop(1, 'rgba(255,200,150,0)'); fq.fillStyle = g; fq.fillRect(0, 0, W, H); }
    fq.globalCompositeOperation = 'destination-in'; fq.drawImage(im, 0, 0, W, H); fq.globalCompositeOperation = 'source-over';      // cut back to his own shape
    if (o.noPack && !walking) fq.clearRect(PACK[0], PACK[1], PACK[2] - PACK[0], PACK[3] - PACK[1]);
    const f = st.turnT != null ? 1 : o.face0 || st.face, sink = h * (o.sink || .06);
    c.save(); c.beginPath(); c.rect(x - h * 2, y - h * 3, h * 4, h * 3 + sink - .5); c.clip(); c.translate(x, y + sink); c.scale(f, 1); c.drawImage(fc, -meta.ax * K, -meta.ground * K, W * K, H * K); c.restore();
  }
  function looks() {      // his light in each place
    if (st.mode === 'night') return { desat: 1, tint: [17, 18, 29], rim: 0, sink: .1 };      // a silhouette against the pale mist and sky behind him (owner, Dec 24 2026: "make him more a silhouette in the opening shot"), his feet set deeper
    if (st.mode === 'forest') return { desat: .8, tint: [56, 62, 94], rim: 0 };      // darker, into the forest's own blue (owner: "Darker")
    const d = st.dawn; return { desat: lerp(.6, .35, d), tint: [lerp(110, 62, d), lerp(108, 58, d), lerp(128, 76, d)], rim: lerp(.22, .7, d) };      // build 882 (Fable's read, owner: "Do it"): darkening toward the cross's own slate as the light grows behind him, his edge lit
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
  function packPic(c, x, y, rot, h) {      // the pack, cut from his own standing picture
    if (!PS5.ready) return; const im = PS5[0], pw = PACK[2] - PACK[0], ph = PACK[3] - PACK[1], k = h / (PS5_META.ground - TOP);
    if (!packPic.c) { const cv = mk(im.width * 2, im.height * 2), q = cv.getContext('2d'); q.scale(2, 2); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'destination-in'; q.fillRect(PACK[0], PACK[1], pw, ph); const out = mk(pw * 2, ph * 2), o = out.getContext('2d'); o.drawImage(cv, -PACK[0] * 2, -PACK[1] * 2, im.width * 2, im.height * 2);
      o.globalCompositeOperation = 'saturation'; o.fillStyle = 'rgba(128,128,128,.5)'; o.fillRect(0, 0, pw * 2, ph * 2); o.globalCompositeOperation = 'multiply'; o.fillStyle = 'rgb(150,140,140)'; o.fillRect(0, 0, pw * 2, ph * 2); o.globalCompositeOperation = 'destination-in'; o.drawImage(cv, -PACK[0] * 2, -PACK[1] * 2, im.width * 2, im.height * 2); packPic.c = out; }
    c.save(); c.translate(x, y); c.rotate(rot); c.drawImage(packPic.c, -pw * k / 2, -ph * k / 2, pw * k, ph * k); c.restore(); }
  function coatPic(c, x, y, a) { c.save(); c.globalAlpha = a; c.fillStyle = 'rgb(196,190,176)'; c.beginPath(); c.moveTo(x - 5.3, y); c.quadraticCurveTo(x - 4.9, y - 2.4, x - 1.2, y - 2.6); c.lineTo(x + 4.9, y - 2.2); c.quadraticCurveTo(x + 6.1, y - .8, x + 5.5, y + .2); c.closePath(); c.fill(); c.restore(); }
  function letterPic(c, x, y, s, a, rot = -.08) { c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = 'rgb(214,204,182)'; c.fillRect(-13, -9, 26, 17); c.strokeStyle = 'rgba(120,110,100,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-13, -9); c.lineTo(0, 1); c.lineTo(13, -9); c.stroke(); c.fillStyle = 'rgb(104,42,40)'; c.beginPath(); c.arc(0, 1, 3, 0, 7); c.fill(); c.restore(); }
  function dawnLight(c) {      // one warm glow behind the summit, stronger as the dawn comes (one hue; only its strength changes); the dark of night lifting
    const t = st.dawn, g = c.createRadialGradient(833, 321, 0, 833, 321, 183); g.addColorStop(0, `rgba(255,190,130,${.32 * t})`); g.addColorStop(1, 'rgba(255,190,130,0)');
    c.save(); c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(0, 0, 1280, 720); c.restore();
    c.save(); c.fillStyle = `rgba(20,22,48,${.22 * (1 - t)})`; c.fillRect(0, 0, 1280, 720); c.restore();
    if (ok('glow') && t > .01) { c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = Math.pow(clamp((t - .15) / .45), 1.5); c.drawImage(IMG.glow, 692, 190, 260, 260); c.restore(); } }      // build 882: the ONE light, pale gold, on the sky behind the cross only (sources/level5/haystack/glow.py), coming late (dawn squared)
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
      if (ok('hay')) c.drawImage(IMG.hay, 0, 0, 1280, 720);
      if (ok('close') && st.closeA > 0) { c.globalAlpha = st.closeA; c.drawImage(IMG.close, CL.x, CL.y, 1280 * CL.k, 720 * CL.k); c.globalAlpha = 1; }
      dawnLight(c);
      drawCross(c, CROSS[0], CROSS[1], S_MAN);
      if (st.coatShown > 0 && !st.coat) coatPic(c, CROSS[0] + .4, CROSS[1] + 1.6, st.coatShown);
      if (st.letterShown > 0 && st.ph !== 'letterUp' && !st.letterFly && !st.gotLetter) letterPic(c, CROSS[0] + 7, CROSS[1] + 2, .2, st.letterShown);
      const [px, py] = st.at || (st.ph === 'climb' || st.ph === 'see' || st.ph === 'seeing' ? here() : AT);
      if (st.ph === 'climb' || st.ph === 'see' || st.ph === 'seeing') man(c, px, py, S_MAN, Object.assign({}, lk));
      else man(c, px, py, S_MAN, Object.assign({}, lk, { noPack: st.noPack, coat: st.coat, face: st.face2, face0: 1 }));
      if (st.pack && st.pack.k !== 'gone') packPic(c, st.pack.x, st.pack.y, st.pack.a, S_MAN);
      // the wide frame at sunrise comes in through a soft dip of the light (the two paintings are not the same shape: they must never show at once)
      if (st.sunA > 0 && ok('sun')) { c.setTransform(DPR, 0, 0, DPR, 0, 0); const u = st.sunA, sw = clamp((u - .45) / .1);
        if (sw > 0) { c.globalAlpha = sw; c.drawImage(IMG.sun, 0, 0, VW, VH); c.globalAlpha = 1; }
        c.fillStyle = `rgba(6,7,12,${(.85 * Math.sin(Math.PI * clamp(u / .9))).toFixed(3)})`; c.fillRect(0, 0, VW, VH); }
    }
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (st.letterFly) {      // the letter, held up large in the middle (a thing given is SEEN given), then up into the tray
      const F = st.letterFly, cx = VW * .5, cy = VH * .42, tx = ITEM_X + 96, ty = ITEM_Y + 10;
      const up = clamp(F.t / 40, 0, 1), u = clamp((F.t - 130) / 100, 0, 1), e = u * u * (3 - 2 * u);
      const x = lerp(lerp(F.x, cx, up), tx, e), y = lerp(lerp(F.y, cy, up), ty, e) - Math.sin(Math.PI * e) * 40, s = lerp(lerp(.4, 3.4, up), .6, e);
      if (F.t < 160) { c.save(); c.globalAlpha = .45 * up * (1 - e); const g = c.createRadialGradient(cx, cy, 10, cx, cy, 200); g.addColorStop(0, 'rgba(8,8,12,1)'); g.addColorStop(1, 'rgba(8,8,12,0)'); c.fillStyle = g; c.fillRect(0, 0, VW, VH); c.restore(); }
      letterPic(c, x, y, s, 1 - Math.max(0, (F.t - 220) / 40), -.08 * (1 - e));
    }
    if (st.fade.a > 0) { c.fillStyle = `rgba(4,5,8,${st.fade.a})`; c.fillRect(0, 0, VW, VH); }
  }
  function music() { return null; }      // silence and the world's own sounds (the owner's rule); music may come later at the cross
  Object.assign(L, { dbg: () => st, go, start, stop, update, draw, touch, pick, music, next: null, words: L5_WORDS, hasLetter: () => !!(st && (st.ph === 'light' || st.ph === 'back' || (st.letterFly && st.letterFly.t >= 200))) });
  const others = () => PLUGS.some(m => m !== L && m.on) || CR.on || RM.on || SL.on || HL.on;
  setInterval(() => { if (st && !L.on) stop(); else if (L.on && others()) stop(); }, 1000);
  return addLevel(L);
})();
