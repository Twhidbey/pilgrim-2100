// LEVEL 3, THE 2100 TELLING: "The mountain" (the script app's Level 3 tab, scenes s13 to s19, approved by the owner Dec 8 2026).
// The book's idea ({37} to {60}): Mr. Worldly Wiseman's easier way, the hill that hangs over the road, Evangelist sending him back.
// In 2100: on the road east a stranger in a big quiet off-roader offers him a ride south to a shelter under the blown mountain,
// "and a man there who can take that pack off your back". He goes (Scenes 3 to 6: the drive, the ash track getting heavier,
// the steel door, Phillip, a bike to go back on), or keeps to the road (Scene 7: Phillip meets him further on).
// BUILD 291, THE ROUGH LEVEL (owner, Dec 9: "Yes" to step 1 of four): the scenery is the look still (sources/level3/look.html)
// baked into three sliding layers for each place (the road east; south under the mountain), the off-roader painted (its wheels
// turn), the stranger a still picture (his walk clip waits on the owner's yes), Phillip his Level 1 standing video, the door and
// its wall drawn in code; every line recorded; the five choices; the level's own music (l3-mountain). NOT YET: the ride down
// (the bicycle clips are made, not cut: steps 2 and 3); after the bike is chosen he is put back on the road under a veil.
// Opened by ?level=3 (go3 in index.html); still hidden on the note. Every name here is inside L3 (one global scope, build 229):
// the stranger's code ST is local, since level1.js has an ST of its own. tools/make-voice.py reads the lines from this file.
const L3 = (() => {
  const ST = 'Stranger';      // the book's Mr. Worldly Wiseman, never named; voice strangerC (owner, Dec 8: "C")
  const L3_WORDS = {
    // Scene 1: the road east
    meet: [[ST, 'Good evening, friend. So you\'re the one who walked out of the city. Oh, the whole town is talking of it.'], [ST, 'My, my. What a burden you carry. Heavier than any man ought to bear.']],
    // build (Dec 17 2026): the PROFESSOR (owner, Dec 11: "a 40-year-old professor type, someone who's really intelligent in the ways of our world, but
    // misguided"; Dec 16: "He does not have best intentions"; Dec 17: a creed of order and earning it, flowery in his words, plain in his voice, no family;
    // he praises the Bible and looks down on its readers; script app scenes s13 to s15, approved). Still ST, voice strangerC.
    ask1: [[[PG, 'I\'m going to the light.'], [ST, 'And who, may I ask, set you chasing after that?'], [PG, 'A man called Phillip.'], [ST, 'Phillip. Ah, of course. A sincere man, I\'m sure. But sincerity has led many a good man down a very dangerous road.']],
           [[ST, 'Ah. A great book. A magnificent book. But most people read it wrong, you know.'], [ST, 'It takes discipline, years of it, to understand it rightly. They\'ll teach you, up there.']],
           [[ST, 'You\'ve been in the water, I see. And that, my friend, is only the beginning. Floods, hunger, drones, darkness, and worse beyond.']]],
    // Scene 2: the professor's offer
    offer: [[ST, 'Listen to me, friend. Nobody is coming to save you. A wise man puts his own life in order.'], [ST, 'High on that mountain there stands a monastery. A place of rules, and order, and honest, beautiful work.'],
            [ST, 'The man who keeps it has lifted many a burden like yours. He will lift yours too, if you do exactly as he says.'],
            [PG, 'Off my back?'], [ST, 'Rise early. Work hard. Earn your way out, as every worthy man must. Come, I\'ll take you up. And tell him I sent you.']],
    ask2: [[[PG, 'Show me the way.']], [[PG, 'I\'ll keep to the road.'], [ST, 'Suit yourself. Some people, sadly, simply will not be helped.']], [[ST, 'The way is open, friend.']]],
    // Scene 3: south, off the road
    // Dec 20 (owner: "Draft B", "let's do it"): at the foot of the cliff, before he climbs first with the rope (script app s14); then drive[0] when he is far enough ahead for the child to climb
    climbIn: [[ST, 'Wait here. I\'ll go first.'], [PG, 'Is it safe?'], [ST, 'Safer than standing in the road.']],
    drive: [[ST, 'Climb where I climb. Follow the rope, and you can\'t go wrong.'], [ST, 'He\'s a hard man, I grant you. But oh, he gets results. And every soul I bring him, he remembers.']],
    drop: [[ST, 'Well. This is as far as I go. Just up the track, to the gate. And do be sure to tell them who sent you.']],
    // Scene 4: under the mountain
    heavy: [[PG, 'It\'s heavier.']], wrong: [[PG, 'This isn\'t right.']],
    // TURN BACK (build 1148, the owner's yes Dec 31 2026): a choice of his own on the walk up; Phillip stands on the path below
    turn: [[PG, 'No. Not this way.']],
    turned: [[PH, 'You turned around.'], [PG, 'It got heavier. Every step.'], [PH, 'Nobody ever left that house lighter.'], [PG, 'Will they still let me in?'], [PH, 'The gate is open to anyone who knocks.'],
             [PH, 'But that wall is no way down. There are two bikes by the house. Take one.'], [PH, 'And don\'t knock.']],
    // Scene 5: Phillip at the door
    phil: [[PH, 'What are you doing here, son?'], [PH, 'Didn\'t I show you the way?']],
    ask4: [[[PG, 'A man told me there was an easier way.'], [PH, 'There is always a man with an easier way.']],
           [[PH, 'I know.']],
           [[PG, 'Will they still let me in?'], [PH, 'The gate is open to anyone who knocks. But not from here.']]],
    door: [[PH, 'That door can\'t take your pack. Nobody behind it can.'], [PH, 'It\'s a long way back to the road. Take one of those. Nobody inside will need it.']],
    ask5: [[[PG, 'The dirt bike.']], [[PG, 'The bicycle.']]],
    // Scene 6: the ride down; Scene 7: the straight road
    keep: [[PG, 'Keep to the road.']],
    phil2: [[PH, 'What are you doing here, son?'], [PH, 'You told me to leave you alone. I didn\'t.']],      // Dec 17 2026: if in Level 1 he said "Leave me alone." (pp-phil)
    kept2: [[PH, 'You didn\'t want me around. You kept to the road anyway.']],
    kept: [[PH, 'You kept to the road.'], [PG, 'A man said there was an easier way.'], [PH, 'There always is. It never takes the pack off.'], [PH, 'Go on. You\'re nearly at the gate.']],
  };
  const sentAway = () => { try { return localStorage.getItem('pp-phil') === 'refused'; } catch (e) { return false; } };      // Dec 17 2026 (owner: "Both"): Phillip remembers being sent away in Level 1
  const TURN_ROAD = !/[?&]turn=0\b/.test(location.search);      // build 331: the turn road and the shelter's light at Paradise; build 333: on (owner: "Turn road looks great"); ?turn=0 shows them as before
  const M = 80;      // world units to a metre (the traveler, 1.8 m, is about 145 tall)
  // ---------- the two places, each its own road ----------
  // road: the road east (Scenes 1, 2, 7, and the end after the ride); south: off the road under the mountain (3, 4, 5)
  const PLACE = { road: { len: 4600 }, south: { len: 4400 }, down: { len: 6400 }, d1: { len: 8000 }, d2: { len: 8000 } };
  // THE LONG RIDE (owner, Dec 10: "cover like 6 times as much area - you can almost wrap landscape like cylinder"; then, of build 383's
  // fourteen legs: "the transition between repeats is not smooth - it should not fade but just continue"): d2 is ONE long stretch whose
  // scenery repeats seamlessly every 8000 (`WRAP`: each layer baked once a little wider, its end blended into its start), so the land just
  // goes on; its road is its own all the way (long steep runs). The two joins left (d1 to d2, d2 to down) are stitched, not faded:
  // the next stretch's first screen is laid into the end of the one before (`stitch`), so the picture carries straight on.
  const WRAP = { d2: 8000 }, HEAD = { d2: 'd1' }; PLACE.d2.len = 8000 * 12; const RIDE_LEGS = 2;      // d2 begins with d1's own stretch (`HEAD`: Paradise's meadow, the mountain behind), then the wrapping land: no join at all between them
  const LEG = p => /^d\d+$/.test(p) ? +p.slice(1) : 0;      // d1, d2 (Dec 10): the switchbacks above, before the old ride's last stretch      // down (build 292): the ride down the mountain's flank, painted as south
  const CAR_STOP = 1180, MEET = 985, ST_X = 1095, KEEP_X = 2050, PH_ROAD = 3250, PH_STOP = 3110, END_X = 4380;      // on the road east
  const DRIVE_FROM = 150, DROP_X = 1420, HEAVY_X = 2000, WRONG_X = 2800, WALL_X = 3700, DOOR_X = 3800, DOOR_STOP = 3620, PH_SOUTH = 3470, BACK_X = 2700;      // south
  const L = { n: 3, key: 'l3', name: 'The mountain', on: false };
  let place = 'road', ph = 'walk', cam = 0, t0 = 0, timer = null, bakes = {}, way = null;
  const car = { x: -600, v: 0, face: 1, on: false, a: 1, spin: 0, gone: false };
  const stg = { a: 0, to: 0, x: ST_X, face: -1 };      // the stranger (a still picture until his clip)
  const phl = { a: 0, to: 0, x: 0, face: 1, st: 0 };      // Phillip (his standing video from Level 1)
  const ash = { k: 0, flakes: [] }, door = { lamp: 1, flick: 0 };
  let booms = [], heavyK = 1;
  const wait = (n, f) => { timer = { at: G.t + n, f }; };
  const remember = (k, v) => { try { localStorage.setItem('pp-l3-' + k, v); } catch (e) {} };
  // ---------- pictures ----------
  const img = src => { const i = new Image(); i.src = src + '?v=' + PACK_V; return i; };
  let PIC = null;
  function pics() { if (!PIC) PIC = { truck: img('assets/l3-truck.webp'), truckBody: img('assets/l3-truck-body.webp'), truckWheel: img('assets/l3-truck-wheel.webp'), bicycle: img('assets/l3-bicycle.webp'), mtbs: img('assets/l3-mtb-side.webp'), mxp: img('assets/l3-mx-parked.webp'), barrier: img('assets/l3-barrier.webp'), bikeFrame: img('assets/l3-bike-frame.webp'), bikeWheels: img('assets/l3-bike-wheels.webp'), trunks: img('assets/l3-trunks.webp') }; return PIC; }
  const TRUCK = { w: 900, foot: 346, wheels: [[200, 262], [751, 262]], r: 86, len: 5.2 * 1.12 * M }, STR_META = { ax: 80, ground: 516 }, STR_K = 1.86 * M / 520;
  // ---------- the scenery: the look still (sources/level3/look.html), painted once into three sliding layers per place ----------
  function rngL(seed) { return rng(seed); }
  function noise1(seed) { const r = rngL(seed), v = []; for (let i = 0; i < 512; i++) v.push(r()); return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[i & 511] * (1 - u) + v[(i + 1) & 511] * u; }; }
  function fbm(n) { return x => { let s = 0, a = 1, t = 0; for (let k = 0; k < 5; k++) { s += a * n(x * Math.pow(2, k) + k * 13); t += a; a *= .5; } return s / t; }; }
  const nB = fbm(noise1(21)), nC = fbm(noise1(44)), nD = fbm(noise1(71)), nE = fbm(noise1(83)), nF = fbm(noise1(97));
  const DEPTH = { far: .03, mid: .1, near: .3 }, BAKE_K = 1.5;
  const TLINE = x => { const t = Math.max(0, Math.min(1, (x - 700) / 450)); return t * t * (3 - 2 * t); };      // the walk up's tree line (near-layer bake x): full forest before 700, a few short scraggly snags past 1150, where Paradise and the shelter are
  const depthOf = (p, part) => p !== 'road' && part === 'far' ? .075 : DEPTH[part];      // build 293: on the ride the mountain falls back behind him as he goes
  // THE ROAD EAST (build 1083) is two paintings in depth, drawn by road3d.js (R3): the old code-drawn road, and build 1076's inked sheet, are out. paint() now serves only the places under the mountain (close).
  // part: 'far' (sky, far light, mountain, plume, far ridges), 'mid' (the foothills, their burned forest and mist), 'near' (the
  // near hill: living fir on the road east; burned slopes and ash under the mountain). close: under the mountain.
  function paint(part, W, close) {
    const H = VH, cv = document.createElement('canvas'); cv.width = Math.ceil(W * BAKE_K); cv.height = Math.ceil(H * BAKE_K);
    const c = cv.getContext('2d'); c.scale(BAKE_K, BAKE_K);
    const HOR = H * .70, ROADY = GY + 32;
    const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    function soft(fn, k) { const o = document.createElement('canvas'); o.width = Math.ceil(W / k); o.height = Math.ceil(H / k); const q = o.getContext('2d'); q.scale(1 / k, 1 / k); fn(q); c.save(); c.imageSmoothingQuality = 'high'; c.drawImage(o, 0, 0, W, H); c.restore(); }
    // the photograph's pixels to this canvas: the land is laid over the middle 960 of the canvas and the ends carried on
    const X0 = (W - 960) / 2, TX = px => X0 + px / 768 * 960, TY = py => H * (.04 + py / 432 * .92);
    function traced(pts, n, amp) {
      return x => { const px = (x - X0) / 960 * 768; let i = 0; while (i < pts.length - 2 && pts[i + 1][0] < px) i++;
        const [xa, ya] = pts[i], [xb, yb] = pts[i + 1], t = clamp((px - xa) / (xb - xa)), u = (1 - Math.cos(t * Math.PI)) / 2;
        return TY(ya + (yb - ya) * u) + (n ? (n(x * .03) - .5) * amp + (n(x * .11 + 7) - .5) * amp * .4 : 0); };
    }
    const ext = pts => [[-600, pts[0][1]], ...pts, [1400, pts[pts.length - 1][1]]];      // carried flat past both ends
    let g;
    if (part === 'far') {
      g = c.createLinearGradient(0, 0, 0, HOR);
      g.addColorStop(0, '#2b2b34'); g.addColorStop(.3, '#3e4150'); g.addColorStop(.62, '#7a746f'); g.addColorStop(.86, '#b3a087'); g.addColorStop(1, '#cdb08c');
      if (close) { g = c.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#2a2229'); g.addColorStop(.35, '#4e3c46'); g.addColorStop(.7, '#8a6468'); g.addColorStop(1, '#b98a80'); }
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      soft(q => { const r = rngL(3);
        for (let i = 0; i < 16 * W / 960; i++) { const x = r() * W * 1.2 - 60, y = 20 + r() * 90, rx = 110 + r() * 180, ry = 10 + r() * 14; q.fillStyle = `rgba(62,60,68,${.12 + r() * .16})`; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); }
        for (let i = 0; i < 10 * W / 960; i++) { const x = r() * W, y = 150 + r() * 70, rx = 80 + r() * 120, ry = 5 + r() * 6; q.fillStyle = `rgba(200,172,134,${.10 + r() * .12})`; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); } }, 6);
      // the mountain (traced from the owner's photograph, blown out in 2075); under it (close) it is drawn 1.6 times as large, its broken top just under the top of the picture
      const MTN = traced(ext([[-60, 125], [200, 118], [290, 95], [330, 82], [372, 66], [395, 46], [420, 34], [445, 25], [455, 22], [470, 24], [500, 40], [530, 55], [560, 74], [590, 87], [620, 92], [640, 92], [660, 100], [700, 105], [740, 108], [830, 114]]));
      const mtnY = x => { let y = MTN(x); const px = (x - X0) / 960 * 768, cut = TY(30 + (px - 425) * .03 + 11 * sm(433, 450, px) * (1 - sm(478, 492, px)) + 7 * sm(476, 492, px));
        { const k = 10; y = (y + cut + Math.sqrt((y - cut) * (y - cut) + k * k)) / 2; }
        { const notch = TY(60 - Math.abs(px - 506) * 1.15); if (notch > y) { const k = 9; y = (y + notch + Math.sqrt((y - notch) * (y - notch) + k * k)) / 2; } }
        const rough = (nB(x * .09) - .5) * 3 + (nC(x * .3) - .5) * 1.6; return Math.min(HOR, y + rough * Math.min(1, Math.abs(y - HOR) / 60)); };
      c.save();
      if (close) { const px = TX(470), py = 14; c.translate(px, py); c.scale(1.6, 1.6); c.translate(-px, -py); }
      c.beginPath(); c.moveTo(-W, HOR + 6); for (let x = -W * .5; x <= W * 1.5; x += 2) c.lineTo(x, mtnY(x)); c.lineTo(W * 1.5, HOR + 60); c.lineTo(-W, HOR + 60); c.closePath();
      const TOP = TY(40); g = c.createLinearGradient(0, TOP, 0, HOR); g.addColorStop(0, '#bfb4a4'); g.addColorStop(.45, '#bcb1a1'); g.addColorStop(.85, '#b7ac9b'); g.addColorStop(1, '#b2a796');
      if (close) { g = c.createLinearGradient(0, TOP, 0, HOR); g.addColorStop(0, '#8a7480'); g.addColorStop(.5, '#937b84'); g.addColorStop(1, '#a88c8c'); }
      c.fillStyle = g;
      c.fill();
      c.clip(); const gl = c.createLinearGradient(TX(150), 0, TX(620), 0); gl.addColorStop(0, 'rgba(70,72,92,.5)'); gl.addColorStop(1, 'rgba(70,72,92,0)'); c.fillStyle = gl; c.fillRect(-W, 0, 3 * W, H);
      c.restore();
      // the summit's steam, bending away with the wind (left, over the plain)
      soft(q => { const r = rngL(5); if (close) { const px = TX(470), py = 14; q.translate(px, py); q.scale(1.6, 1.6); q.translate(-px, -py); }
        const CX = TX(462), CY = TY(44), path = t => [CX - Math.pow(Math.max(0, t - .3), 1.6) * 620 + (r() - .5) * 12 * t, CY - Math.min(t, .5) * 330 - Math.max(0, t - .5) * 30];
        for (let i = 0; i < 120; i++) { const t = Math.pow(r(), .8), [x, y] = path(t), rad = (16 + t * 80) * (.6 + r() * .7);
          q.fillStyle = `rgba(184,176,163,${(.13 - t * .095) * (.6 + r() * .8)})`; q.beginPath(); q.ellipse(x + (r() - .5) * rad, y + (r() - .5) * rad * .5, rad * 1.2, rad * .8, 0, 0, 7); q.fill(); } }, 5);
      return cv;
    }
    // the foothills and the near hill share the look still's ways of drawing a ridge of burned forest
    function burnedTrunk(x, y, h, w, lean, col, whole, rr) {
      const tx = x + lean * h, ty = y - h, topW = whole ? .12 : w * .45;
      c.fillStyle = col; c.beginPath(); c.moveTo(x - w * .5, y + 1); c.lineTo(tx - topW * .5, ty); c.lineTo(tx + topW * .5, ty + (whole ? 0 : w * .6)); c.lineTo(x + w * .5, y + 1); c.closePath(); c.fill();
      if (whole && h > 7) { c.strokeStyle = col; c.lineWidth = Math.max(.35, w * .3); c.lineCap = 'butt';
        const n = Math.floor(h / 4.5); for (let i = 0; i < n; i++) { const f = .4 + .55 * rr(), side = rr() < .5 ? 1 : -1; if (rr() < .65) continue;
          const sx = x + (tx - x) * f, sy = y - h * f, len = Math.min(h * (.012 + rr() * .028), 2 + w * 2.5) * (1.2 - f * .6); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + side * len, sy + len * .45); c.stroke(); } }
    }
    function layer(fy, ground, trunk, t, seed) {
      c.fillStyle = ground; c.beginPath(); c.moveTo(-4, H); for (let x = -4; x <= W + 4; x += 2) c.lineTo(x, fy(x)); c.lineTo(W + 4, H); c.closePath(); c.fill();
      c.save(); c.beginPath(); c.moveTo(-4, H); for (let x = -4; x <= W + 4; x += 2) c.lineTo(x, fy(x) - t.h * 2); c.lineTo(W + 4, H); c.closePath(); c.clip();
      const r = rngL(seed), list = [], n = Math.round(t.n * W / 960);
      for (let i = 0; i < n; i++) { const x = (i + r()) / n * (W + 20) - 10, d = r() * t.depth; list.push([x, fy(x) + d, r(), r(), r(), r()]); }
      const logs = [];
      if (t.logs) { c.strokeStyle = trunk; c.lineCap = 'butt'; for (let i = 0; i < t.logs * W / 960; i++) { const x = r() * W, y = fy(x) + 6 + r() * t.depth * .9, len = t.h * (.7 + r() * .6), dir = r() < .5 ? -1 : 1, x2 = x + dir * len * .88, y2 = y + len * .45;
        c.lineWidth = t.w * 1.3; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); logs.push([Math.min(x, x2) - 3, Math.max(x, x2) + 3, Math.min(y, y2) - t.h * 1.3, Math.max(y, y2) + 3]); } }
      list.sort((p, q) => p[1] - q[1]);
      for (const [x, y, a1, a2, a3, a4] of list) { if (logs.some(Lg => x > Lg[0] && x < Lg[1] && y > Lg[2] && y < Lg[3] + t.h)) continue;
        if (t.blow) { const len = 2.5 + a1 * 3.5, dir = x < W / 2 ? -1 : 1; c.strokeStyle = trunk; c.lineWidth = .55; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dir * len, y + len * .35); c.stroke(); continue; }
        if (t.grain) { c.fillStyle = trunk; c.fillRect(x, y - t.h * (.4 + a1 * .8), .7, t.h * (.4 + a1 * .8)); continue; }
        burnedTrunk(x, y, t.h * (.5 + a1 * .9) * (a2 < .15 ? .45 : 1), t.w * (.5 + a3 * 1.1), (a4 - .5) * .16, trunk, a2 >= .15, r); }
      c.restore();
    }
    const mistBand = (y, hgt, a) => { g = c.createLinearGradient(0, y - hgt, 0, y + hgt); g.addColorStop(0, 'rgba(196,176,150,0)'); g.addColorStop(.55, `rgba(196,176,150,${a})`); g.addColorStop(1, 'rgba(196,176,150,0)'); c.fillStyle = g; c.fillRect(0, y - hgt, W, hgt * 2); };
    const DROP = H * .04;
    if (part === 'mid') {
      {      // under the mountain: one long pale ridge of the blown-down forest at its foot, steam low in the valley
        const F1 = x => H * .63 - 40 * Math.pow(nD(x * .0022 + 3), 1.4) + (nE(x * .03) - .5) * 4;
        mistBand(H * .62, H * .06, .5);
        layer(F1, '#8b8f9c', '#7c808e', { n: 2600, h: 4, w: .45, depth: 60, grain: 1 }, 521);
        mistBand(H * .70, H * .05, .35);
      }
      return cv;
    }
    // near: burned slopes of grey ash with dead trunks standing thick
    const F3 = x => H * .74 - 30 * nE(x * .003 + 11) - 10 * nF(x * .02);
    layer(F3, '#57504a', '#2c2826', { n: 900, h: 22, w: 1.4, depth: 40, logs: 7 }, 541);
    mistBand(GY - 26, 34, .34);
    return cv;
  }
  const PRE = {};      // a stretch's layers baked ahead, one a frame, before he reaches it
  const BK_OF = p => p, POOL = [], WRAP_O = 360;      // (build 383's shared looks are out: one wrapping stretch instead)
  const baseLen = p => WRAP[p] || (PLACE[p] || PLACE.d1).len;
  function layerOf(p, part) {      // one layer of a ride stretch; a wrapping one is painted wider and its end blended into its start
    const W = VW + (baseLen(p) - VW) * depthOf(p, part) + 4; if (!WRAP[p]) return paintDown(part, W, p);
    const big = paintDown(part, W + WRAP_O, p), K = BAKE_K, o = document.createElement('canvas'); o.width = Math.round(W * K); o.height = big.height; const q = o.getContext('2d');
    q.drawImage(big, 0, 0); const ow = Math.round(WRAP_O * K), t = document.createElement('canvas'); t.width = ow; t.height = big.height; const tq = t.getContext('2d');
    tq.drawImage(big, o.width, 0, ow, big.height, 0, 0, ow, big.height);      // what lay just past the end ...
    const g = tq.createLinearGradient(0, 0, ow, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); tq.globalCompositeOperation = 'destination-in'; tq.fillStyle = g; tq.fillRect(0, 0, ow, big.height);
    const h = document.createElement('canvas'); h.width = ow; h.height = big.height; const hq = h.getContext('2d'); hq.drawImage(big, 0, 0, ow, big.height, 0, 0, ow, big.height);
    const g2 = hq.createLinearGradient(0, 0, ow, 0); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); hq.globalCompositeOperation = 'destination-in'; hq.fillStyle = g2; hq.fillRect(0, 0, ow, big.height);
    q.clearRect(0, 0, ow, big.height); q.drawImage(h, 0, 0); q.globalCompositeOperation = 'lighter'; q.drawImage(t, 0, 0); q.globalCompositeOperation = 'source-over';
    return o;      // ... crossfaded over the start (the start fading in as the end fades out): the end now runs straight on into the start
  }
  function warmPlace(p) { const b = PRE[p] || (PRE[p] = {}); for (const part of ['far', 'mid', 'near']) if (!b[part]) { b[part] = layerOf(p, part); return; } }
  function bakePlace(p) {
    if (bakes[p]) return bakes[p];
    if (p === 'road') return r3Ready() ? { r3: 1 } : { wait: true };      // its paintings not in yet: nothing drawn, the dark waits
    const len = (PLACE[p] || PLACE.d1).len, close = p !== 'road', b = {};
    for (const part of ['far', 'mid', 'near']) b[part] = (PRE[p] && PRE[p][part]) || layerOf(p, part);      // down: the ride's own (build 293); south: the same burned hillside, walked UP to Paradise (phase 2)
    // the road's verge: tufts of dry grass along its far edge, one strip that repeats
    const tv = document.createElement('canvas'); tv.width = 1920; tv.height = 30; const q = tv.getContext('2d'), r = rngL(31);
    for (let i = 0; i < 300; i++) { const x = r() * 1920, h = 3 + r() * 9; q.strokeStyle = close ? `rgba(56,52,46,${.3 + r() * .4})` : `rgba(46,42,36,${.4 + r() * .4})`; q.lineWidth = 1.2; q.beginPath(); q.moveTo(x, 29); q.lineTo(x + (r() - .5) * 3, 29 - h); q.stroke(); }
    b.verge = tv;
    if (HEAD[p]) { const hp = HEAD[p]; b.head = {}; for (const part of ['far', 'mid', 'near']) {      // the head's last stretch crossfaded into the wrap's own end, which runs on into its start
        const A = (PRE[hp] && PRE[hp][part]) || paintDown(part, VW + (PLACE[hp].len - VW) * depthOf(hp, part) + 4, hp), B = b[part], ow = Math.round(WRAP_O * BAKE_K), H = A.height;
        const o = document.createElement('canvas'); o.width = A.width; o.height = H; const q = o.getContext('2d'); q.drawImage(A, 0, 0);
        const fade = (src, sx, a0, a1) => { const t = document.createElement('canvas'); t.width = ow; t.height = H; const tq = t.getContext('2d'); tq.drawImage(src, sx, 0, ow, H, 0, 0, ow, H);
          const g = tq.createLinearGradient(0, 0, ow, 0); g.addColorStop(0, `rgba(0,0,0,${a0})`); g.addColorStop(1, `rgba(0,0,0,${a1})`); tq.globalCompositeOperation = 'destination-in'; tq.fillStyle = g; tq.fillRect(0, 0, ow, H); return t; };
        const x0 = A.width - ow, a = fade(A, x0, 1, 0), bb = fade(B, B.width - ow, 0, 1);
        q.clearRect(x0, 0, ow, H); q.drawImage(a, x0, 0); q.globalCompositeOperation = 'lighter'; q.drawImage(bb, x0, 0); q.globalCompositeOperation = 'source-over'; b.head[part] = o; delete (PRE[hp] || {})[part]; } }
    if (p !== 'road' && p !== 'south') { coolAsh(b.near); if (b.head) coolAsh(b.head.near); }      // build 598: the ride's forest cooled toward ash high up
    delete PRE[p]; return bakes[p] = b;
  }
  // COOL ASH HIGH UP THE SLOPE (build 598, owner chose option 1 of a colour agent's study: "I like the colors, but I think they need to be a little more
  // subtle ... when you have the color difference between the far layer and the close layer, it's so distinct, it doesn't look as cohesive"): on the ride,
  // a slate-grey 'color' wash over the near forest, nothing at the trunks' feet and growing up the slope, so the high forest turns a quiet cool ash
  // and melts down into the brown; the road, banks and figures untouched. Whole-layer recolours (slate, ash grey, blue) read too distinct: do not bring back
  function coolAsh(cv) {
    if (!cv || !cv.getContext) return; const W = cv.width, F = Math.round(cv.height - (VH - (GY - 112)) * BAKE_K); if (F <= 0) return;      // F: the trunks' feet in the bake
    const u = document.createElement('canvas'); u.width = W; u.height = F; const x = u.getContext('2d'), g = x.createLinearGradient(0, 0, 0, F);
    g.addColorStop(0, 'rgba(116,124,138,.5)'); g.addColorStop(.5, 'rgba(116,124,138,.36)'); g.addColorStop(.78, 'rgba(116,124,138,.18)'); g.addColorStop(1, 'rgba(116,124,138,0)');
    x.fillStyle = g; x.fillRect(0, 0, W, F); x.globalCompositeOperation = 'destination-in'; x.drawImage(cv, 0, 0, W, F, 0, 0, W, F);      // only where the layer is painted
    const q = cv.getContext('2d'); q.save(); q.globalCompositeOperation = 'color'; q.drawImage(u, 0, 0); q.restore(); u.width = 0;
  }
  // ---------- the off-roader: tinted to the dusk once, its two wheels turned by the distance it rolls ----------
  let TC = null;
  function truckCanvas() {
    const im = pics().truck; if (!im.complete || !im.naturalWidth) return null;
    if (TC) return TC;
    const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d');
    q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply';
    const gg = q.createLinearGradient(0, 0, 0, o.height); gg.addColorStop(0, '#c9c3b6'); gg.addColorStop(.35, '#a8a296'); gg.addColorStop(.7, '#86727a'); gg.addColorStop(1, '#605b52');
    q.fillStyle = gg; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0);
    return TC = o;
  }
  // the car's springs and its wheels (owner, Dec 10: "What about an animation of car driving?", "maybe get animation for wheels?"): the body
  // (assets/l3-truck-body.webp, the painting with each wheel taken out below its arch, sources/level3/car/cut-wheels.py) rides on springs
  // over the two wheels: it squats as it pulls away, dips its nose as it brakes and settles with a small bounce, and rocks over the track
  // (rougher on the ash track to Paradise); ONE painted wheel (l3-truck-wheel.webp) turns under each arch by the distance it rolls, so the
  // arch and the wheel well stay still. Ash puffs off the back tyre while it moves. Until the two pictures are in, the old whole picture.
  const TP = {};
  function tintPart(key, y0) {
    const im = pics()[key]; if (!im || !im.complete || !im.naturalWidth) return null; if (TP[key]) return TP[key];
    const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d'), H0 = 347;
    q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply';
    const gg = q.createLinearGradient(0, -y0, 0, H0 - y0); (key === 'truckWheel' ? [['#b4b4b4', 0], ['#949494', .35], ['#767676', .7], ['#545454', 1]] : CAR_BODY).forEach(([v, s]) => gg.addColorStop(s, v));      /* the wheels toned in plain greys (owner: "remove tint from wheels"); the body in CAR_BODY (build 449, owner: "Deep Slate is fine") */
    q.fillStyle = gg; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0);
    return TP[key] = o;
  }
  const CAR_BODY = [['#b4bccb', 0], ['#929bab', .35], ['#727b8b', .7], ['#4f5664', 1]];
  const SUS = { y: 0, vy: 0, p: 0, vp: 0, lv: 0 }, carPuffs = [];
  const roadBump = x => Math.sin(x * .021) * .6 + Math.sin(x * .053 + 1.3) * .35 + Math.sin(x * .117 + .4) * .2;
  function carSprings() {
    const rough = place === 'south' ? 1.6 : .35, M0 = TRUCK.len / TRUCK.w, rx = car.x + TRUCK.wheels[0][0] * M0, fx = car.x + TRUCK.wheels[1][0] * M0;
    const yr = roadBump(rx) * rough, yf = roadBump(fx) * rough, acc = car.v - SUS.lv; SUS.lv = car.v;
    const pt = clamp(-acc * .45, -.028, .028) + (yf - yr) / ((fx - rx) || 1) * .8;      // + : nose down (face right); pulling away lifts it, braking dips it
    SUS.vp += (pt - SUS.p) * .12; SUS.vp *= .8; SUS.p += SUS.vp;
    SUS.vy += ((yr + yf) / 2 - SUS.y) * .15; SUS.vy *= .78; SUS.y += SUS.vy;
    if (car.v > .5 && car.on && !car.sink && Math.random() < (place === 'south' ? .55 : .18)) { const bx = car.face > 0 ? rx - 30 : car.x + TRUCK.len - TRUCK.wheels[0][0] * M0 + 30, big = place === 'south' ? 1 : .6;
      carPuffs.push({ x: bx, y: -4 - Math.random() * 6, r: (6 + Math.random() * 8) * big, vx: -car.face * (.3 + Math.random() * .4), vy: -.12 - Math.random() * .25, a: (place === 'south' ? .42 : .2), t: 0 }); }
    for (const q of carPuffs) { q.x += q.vx; q.y += q.vy; q.r += .3; q.t++; } while (carPuffs.length && (carPuffs[0].t > 100 || carPuffs.length > 40)) carPuffs.shift();
  }
  function drawCar(c, sx) {
    for (const q of carPuffs) { const a = q.a * Math.max(0, 1 - q.t / 100), px = q.x - cam, py = GY + q.y, g = c.createRadialGradient(px, py, 0, px, py, q.r); g.addColorStop(0, `rgba(176,160,160,${a})`); g.addColorStop(1, 'rgba(176,160,160,0)'); c.fillStyle = g; c.fillRect(px - q.r, py - q.r, q.r * 2, q.r * 2); }
    const o = truckCanvas(); if (!o || !car.on || car.a <= 0) return;
    const bodyP = tintPart('truckBody', 0), wheelP = tintPart('truckWheel', TRUCK.wheels[0][1] - 84);
    const k = TRUCK.len / TRUCK.w, w = o.width * k, h = o.height * k, y = GY + 4 - TRUCK.foot * k;
    if (sx + w < -40 || sx > VW + 40) return;
    c.save(); c.globalAlpha = car.a;
    const sk = car.sink || 0;      // build 336: over the brow, nose down, sinking behind the road's edge (clipped at it)
    if (sk > 0) { c.beginPath(); c.rect(-50, -VH, VW + 100, VH + GY + 3); c.clip(); }
    c.fillStyle = `rgba(20,14,18,${.5 * (1 - sk)})`; c.beginPath(); c.ellipse(sx + w * .5, GY + 4, w * .52, 3.5, 0, 0, 7); c.fill();
    if (sk > 0) { const px = sx + (car.face > 0 ? TRUCK.wheels[0][0] * k : w - TRUCK.wheels[0][0] * k), py = GY + 4; c.translate(px, py + sk * h * 1.15); c.rotate(car.face * .11 * (1 - Math.pow(1 - Math.min(1, sk * 1.6), 2))); c.translate(-px, -py); }
    c.translate(sx + w / 2, 0); c.scale(car.face, 1); c.translate(-w / 2, y);
    if (bodyP && wheelP) {
      const WR = 84;
      for (const [wx, wy] of TRUCK.wheels) { c.save(); c.translate(wx * k, wy * k); c.rotate(car.spin * car.face); c.drawImage(wheelP, -WR * k, -WR * k, WR * 2 * k, WR * 2 * k); c.restore(); }
      c.save(); c.translate(w / 2, TRUCK.wheels[0][1] * k); c.rotate(SUS.p); c.translate(-w / 2, -TRUCK.wheels[0][1] * k + SUS.y); c.drawImage(bodyP, 0, 0, w, h); c.restore();
      c.restore(); return;
    }
    c.drawImage(o, 0, 0, w, h);
    for (const [wx, wy] of TRUCK.wheels) {      // the wheels: the same picture turned about each hub, inside the tyre's circle
      c.save(); c.beginPath(); c.arc(wx * k, wy * k, (TRUCK.r + 2) * k, 0, 7); c.clip();
      c.translate(wx * k, wy * k); c.rotate(car.spin * car.face); c.translate(-wx * k, -wy * k); c.drawImage(o, 0, 0, w, h); c.restore(); }
    c.restore();
  }
  const carFront = () => car.x + TRUCK.len;
  // THE CAR GOES ON WITHOUT HIM (build 336, owner: "the truck should drive straight and then descend as if there's a downhill it's
  // beyond us (like pilgrims progress) then we see it small in distance traveling in a natural way down the road"): turned down, the
  // car drives straight on along his road, tips nose down over the brow where the turn road drops away and sinks out of sight behind
  // the road's edge (`car.sink`). Build 342 (owner, after a sketch: "we need road to be coming from left"; "How about 30 sec so not
  // quite real time but fast enough to show up before Phillip"): the road it went down comes out again from behind the near trees on
  // the LEFT of where it sank, beyond the low hill (`FAR_ROAD`, in the middle distance: it slides with the foothills, depth .1), runs
  // right and away, then winds back and forth up the valley into the haze. About 30 s after the brow (`FAR_WAIT`; sooner if he walks on fast and nears Phillip, so it always shows before him) the car comes out on
  // it, small at its true size that far off, first going away from us (seen from behind), then side on along the bends, slower and
  // smaller as it climbs, and is lost in the haze. Screen points as seen with the camera at 900.
  const FAR_D = .1, FAR_CAM = 900, FAR_WAIT = 1800, FAR_ROAD = [[688, 400], [736, 385], [893, 367], [899, 364], [804, 355], [799, 353], [866, 347], [870, 345], [836, 341]].map(([x, y]) => [x + FAR_CAM * FAR_D, y]);
  const farLen = (() => { let L = 0; const out = [0]; for (let i = 1; i < FAR_ROAD.length; i++) { L += Math.hypot(FAR_ROAD[i][0] - FAR_ROAD[i - 1][0], FAR_ROAD[i][1] - FAR_ROAD[i - 1][1]); out.push(L); } return out; })();
  const FAR_TOT = farLen[farLen.length - 1], farW = s => 3.2 - 2.4 * s / FAR_TOT;      // the road's width, narrower as it goes off
  function farAt(s) { const L = farLen; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const f = clamp((s - L[i - 1]) / (L[i] - L[i - 1])), a = FAR_ROAD[i - 1], b = FAR_ROAD[i];
    return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, dir: Math.sign(b[0] - a[0]) || 1, bend: Math.min(L[i] - s, s - L[i - 1]), seg: i }; }
  // ---------- people ----------
  let FIGT = null; const PARKT = {};
  // THE STRANGER MOVES (build 331, owner: "go ahead and do the stranger's walk-in gesture ... spend the 56 cents"): two packs cut from one
  // green-screen video of two copies of him (sources/level3/stranger/, recipes stranger-walk and stranger-gesture): his walk, an easy
  // unhurried stride, and his gesture (a quarter turn toward us, an open hand held out low the way he faces, back into his pocket; its
  // first picture is his standing pose). He gets out on the car's far side and walks round its back into view (drawn behind the car
  // while he is beside it); on "There is a shelter..." and "Get in." he turns to the mountain and the car (to his right, behind him)
  // and gestures; turned down, he walks back round the car and is gone. Without the packs he is the still picture, faded in.
  // THE PROFESSOR (Dec 17 2026, owner: "Approved, make the voice samples and clip"): the stranger made a professor of about forty, his packs cut
  // from ONE clip of four figures (sources/level3/professor/four.mp4; recipes professor-walk and professor-gesture): a walk on the spot and a
  // small open explaining hand. The old stranger's packs and still are no longer drawn; nothing stands in while his packs load.
  // His FOUR MOVES (build 479, owner: "subtle movements as he talks ... and one where he turns so he can point at light off in distance";
  // "can we squeeze in four prof actions"): one clip of four copies of him (sources/level3/professor/prof4.mp4; recipes professor-talk,
  // -point, -invite, -shrug): a quiet talking loop played under his lines while he stands (begun and ended at rest), a point far ahead
  // at the light ("...set you chasing after that?"), an open inviting hand toward the car ("Come, get in.", "The door is open, friend."),
  // a cool shrug ("Suit yourself."). Each waits for its own pack; a move not yet in is simply not made.
  const STW = [], STG = [], STW_META = { ax: 129, ground: 376, frames: 39, vpx: 6.1 }, STG_META = { ax: 129, ground: 381, frames: 34 }, ST_V = 1;
  const STM = { talk: [], point: [], invite: [], shrug: [] };
  // build 617 (memory, the Studio chat; owner: "look at the level 3"): the professor's seven moves (about 150 MB as pictures) are let go once he
  // has gone for good (the car has taken him off, or driven him south), and fetched again when the level starts over (strangerPacks)
  function strangerFree() { if (!STW.asked || stg.to !== 0 || stg.a > .005 || !(place !== 'road' || ['road', 'kept', 'on', 'back', 'end'].includes(ph))) return;
    STW.asked = 0; for (const a of [STW, STG, ...Object.values(STM)]) { a.length = 0; a.ready = false; } }
  function strangerPacks() { if (STW.asked) return; STW.asked = 1; loadPack('professor-walk', STW).catch(() => {}); loadPack('professor-gesture', STG).catch(() => {});
    for (const k in STM) loadPack('professor-' + k, STM[k]).catch(() => {}); }
  const stMoves = () => STW.ready && STG.ready;
  const stSpeaking = () => SPK && SPK.who === ST && AC && (AC.currentTime - SPK.t0) * 20 < SPK.env.length;
  function stWalkTo(x, then) { stg.dg = null; stg.mode = 'walk'; stg.goal = x; stg.then = then || null; const f = x < stg.x ? -1 : 1; if (f !== stg.face) stTurn(f); }
  function stTurn(f) { stg.prev = stg.face; stg.turnT = 8; stg.face = f; }
  // a move never cuts a walk short (the walk's end starts the next step)
  // (Dec 20, owner: "let's not have ww flip when he talks (he should always face christian)": every gesture is now made facing him, f = -1; the professor only turns when he walks)
  function stGesture(f, k) { const pk = k ? STM[k] : STG; if (!stMoves() || !pk.ready || stg.mode === 'walk') return; stTurn(f); stg.mode = 'gesture'; stg.gk = k || null; stg.g = 0; }
  function stLater(t, f, k) { stg.dg = { t, f, k }; }      // a move a little way into a line, on its word
  function stTick() {
    if (stg.turnT > 0) stg.turnT--;
    if (stg.dg && --stg.dg.t <= 0) { const d = stg.dg; stg.dg = null; stGesture(d.f, d.k); }
    if (stg.mode === 'walk') { const d = stg.goal - stg.x, step = Math.min(Math.abs(d), ST_V); stg.x += Math.sign(d) * step; stg.anim = (stg.anim || 0) + step / (STW_META.vpx * CHR_K);
      if (Math.abs(d) < .5) { stg.mode = 'stand'; const f = stg.then; stg.then = null; f && f(); } }
    else if (stg.mode === 'gesture') { stg.g += .2; if (stg.g >= (stg.gk ? STM[stg.gk] : STG).length - 1) { stg.mode = 'stand'; stg.tl = 0; if (stg.face !== -1) stTurn(-1); } }      // 12 pictures a second
    if (stg.mode === 'stand' && STM.talk.ready && (stg.tl || stSpeaking())) { stg.tl = (stg.tl || 0) + .2; if (stg.tl >= STM.talk.length) stg.tl = stSpeaking() ? .2 : 0; }      // the talking loop runs while he speaks and ends at rest
    else if (stg.mode !== 'stand') stg.tl = 0;
    stg.behind = car.on && stg.x > car.x - 20 && stg.x < carFront() + 20;      // beside the car on its far side
  }
  function stPic() {
    if (!stMoves()) return null;
    if (stg.mode === 'walk') return [STW[Math.floor(stg.anim || 0) % STW.length], STW_META];
    if (stg.mode === 'gesture') { const pk = stg.gk ? STM[stg.gk] : STG; return [pk[Math.min(pk.length - 1, Math.floor(stg.g))], STG_META]; }
    if (stg.tl > 0 && STM.talk.ready) return [STM.talk[Math.floor(stg.tl) % STM.talk.length], STG_META];
    return [STG[0], STG_META];
  }
  function drawStranger(c) {
    if (stg.a <= .01) return;
    const pk = stPic();
    if (!pk) return;      // build (Dec 17): nothing stands in while the professor's packs load (the old stranger's still is not drawn)
    const [im, meta] = pk, k = stg.turnT > 0 ? stg.turnT / 8 : 0;      // a quick turn: the old way he faced goes in a moment
    TALKM = stg.mode === 'stand' && !(stg.tl > 0) ? talkMove(ST) : null;
    if (k > 0) drawFrame(im, meta, stg.x - cam, GY, stg.prev, stg.a * k * k);
    drawFrame(im, meta, stg.x - cam, GY, stg.face, stg.a * (1 - k * k * .8)); TALKM = null;
  }
  // THE COLOUR FIGURES (build 493, owner: "I really like the color ... we're doing the clips"; sources/level3/colour/): the professor's packs are
  // colour under their own names; Phillip's colour standing (phillip-stand-c) is Level 3's own; the traveler's colour walk, start and turn
  // (pilgrim-walk-c, -start-c, -turn-c, made to fit the engine's stepping by conform-traveler.py) are swapped into the engine's own arrays
  // while Level 3 runs (travColour) and handed back when any other level runs (colourOff, called from the engine's update).
  const PHS3 = [], PHS3_META = { ax: 133, ground: 390, frames: 48 };
  const PW3 = [], PST3 = [], PTN3 = [], PW3_META = { ax: 132, ground: 299, frames: 37, vpx: 5.1, rest: [10, 28] }, PST3_META = { ax: 132, ground: 300, frames: 14 }, PTN3_META = { ax: 134, ground: 304, frames: 26, step: .2 };
  // HIS LEVEL 1 CLOTHES (build 1085; owner, Dec 29 2026: "Try matching his clothes", "use sprite from level 1 if necessary", "Do both"): his walk, start and turn are Level 1's own packs ('-i': rust jacket, blue
  // jeans, tan pack), in this level's light; the rides and the climbing maze are recoloured to them, and the professor's jacket is dark green so the two are not twins (sources/level3/clothes/recolour.py)
  let SWAP = null;
  function colourPacks() { if (PW3.asked) return; PW3.asked = 1; loadPack('phillip-stand-c', PHS3).catch(() => {}); loadPack('pilgrim-walk-i', PW3).catch(() => {}); loadPack('pilgrim-start-i', PST3).catch(() => {}); loadPack('pilgrim-turn-i', PTN3).catch(() => {}); }
  function travColour(on) {
    if (on && !SWAP) { if (!PW3.ready || !PST3.ready || !PTN3.ready) return;
      SWAP = { pw: PW.splice(0, PW.length, ...PW3), pst: PST.splice(0, PST.length, ...PST3), ptn: PTN.splice(0, PTN.length, ...PTN3), m: [JSON.stringify(PW_META), JSON.stringify(PST_META), JSON.stringify(PTN_META)] };
      Object.assign(PW_META, PW3_META); Object.assign(PST_META, PST3_META); Object.assign(PTN_META, PTN3_META); }
    else if (!on && SWAP) { PW.splice(0, PW.length, ...SWAP.pw); PST.splice(0, PST.length, ...SWAP.pst); PTN.splice(0, PTN.length, ...SWAP.ptn);
      [PW_META, PST_META, PTN_META].forEach((m, i) => { for (const k in m) delete m[k]; Object.assign(m, JSON.parse(SWAP.m[i])); }); SWAP = null; }
  }
  function drawPhillip(c) {
    if (phl.a <= .01 || !PHS3.ready) return;      // build 493: his colour standing only (nothing stands in while it loads)
    TALKM = talkMove(PH); drawFrame(PHS3[Math.floor(phl.st) % PHS3.length], PHS3_META, phl.x - cam, GY, phl.face, phl.a); TALKM = null;
  }
  // ---------- the steel door at the mountain's foot: a concrete wall into the slope, one light above the door, two bikes ----------
  // THE MONASTERY (Dec 17 2026, owner: "Design monastery but we never see keeper"; "built into mt too .. have to zoom out to see it"; then "mirror
  // it - some doesn't fit with rainier mt - should almost be lodge look", "too unrealistic painted instead of realistic", "That looks fantastic !",
  // "Put it in please"): a REALISTIC old national-park mountain lodge grown into the volcano's cliff, the cliff on the right toward Rainier (one 4K
  // picture from words, sources/level3/monastery/lodge.png, gen-lodge.py; cut by cut-lodge.py), in place of build 329's concrete shelter: dark
  // timber halls on a fieldstone base, steep ash-grey roofs and dormers, a plain timber bell tower, a stone stair from the left, one arched door at
  // its foot under one cold lamp; no crosses. The door true size (about 2.4 m); the camera draws back as he walks up to show it (`monZoom`). Nobody
  // is seen. The onion-domed paintings (monastery.png, monastery-v1.png) are out: do not bring back.
  const MON = { w: 2337, h: 1282, door: [1780, 1254], lamp: [1779, 1018] };
  // THE CLOUD BANK OVER THE TOP OF THE LAND (build 562, owner: "Can we have a cloud layer that blends line of transition"): when the
  // camera draws back on the walk up, the painted hillside and its trunks end where the picture's top was, against the sky it opens.
  // A long bank of low cloud lies over that line: one soft continuous band (so no part of the line shows through), and on it soft
  // billows of several sizes drifting slowly left with the wind at their own pace, the sky's slate above, the hill's ash grey below.
  // It comes in only as the camera draws back (k). Worked out from the clock; one puff baked once.
  // THE LOW SKY WARMED (build 570, owner: "Sure sounds good" to warming the low sky behind the hill): on the walk up the sky over the
  // hills was one dark slate to the ground; now, behind the hills (drawn after the far land, before the nearer ones), it warms low down
  // to the road east's amber-taupe dusk, so the walk up is the same evening as the rest of the level; the slate stays high, the warmth
  // never reaches above the cloud bank, and it is soft, a glow behind the land, never a band.
  function warmSky(c, ext) {
    const top = -Math.min(ext, 160) - 40, bot = VH * .62, g = c.createLinearGradient(0, top, 0, bot);
    g.addColorStop(0, 'rgba(120,104,92,0)'); g.addColorStop(.35, 'rgba(132,114,98,.32)'); g.addColorStop(.7, 'rgba(150,128,104,.5)'); g.addColorStop(1, 'rgba(160,136,108,.42)');
    c.fillStyle = g; c.fillRect(-10, top, VW + 20, bot - top);
  }
  let CLOUDP = null;
  function cloudBand(c, k) {
    if (k < .01) return;
    if (!CLOUDP) { CLOUDP = document.createElement('canvas'); CLOUDP.width = CLOUDP.height = 128; const q = CLOUDP.getContext('2d'), g = q.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(78,79,88,1)'); g.addColorStop(.5, 'rgba(74,75,84,.5)'); g.addColorStop(1, 'rgba(70,71,80,0)');      /* build 566: a cool grey slate, high and far (never blue: no blue banks in Level 3) */ q.fillStyle = g; q.fillRect(0, 0, 128, 128); }
    let g = c.createLinearGradient(0, -110, 0, 150); g.addColorStop(0, 'rgba(58,59,68,0)'); g.addColorStop(.38, `rgba(64,65,74,${.78 * k})`); g.addColorStop(.55, `rgba(92,84,80,${.7 * k})`); g.addColorStop(1, 'rgba(126,108,92,0)');      /* build 570: the bank's underside warmed by the low dusk light, its top still cool */
    c.fillStyle = g; c.fillRect(-10, -110, VW + 20, 260);
    const T = G.t, span = VW + 900;
    for (let i = 0; i < 22; i++) { const h1 = hsh(i * 3.7 + 41), h2 = hsh(i * 9.1 + 7), d = .3 + .5 * h2, x = ((h1 * span - cam * d * .4 - T * (.08 + .12 * h2)) % span + span) % span - 450, y = -10 + (h2 - .5) * 120, rw = 220 + 260 * h1, rh = 50 + 60 * h2;
      c.globalAlpha = k * (.35 + .35 * (1 - h2)) * (.85 + .15 * Math.sin(T * .004 + i)); c.drawImage(CLOUDP, x - rw, y - rh, rw * 2, rh * 2); }
    c.globalAlpha = 1;
  }
  let LAMP3 = null;
  // FALLING ASH AT THE MONASTERY (build 543, owner: "Do the falling ash and lamp light"): the ride's torn flakes of char falling over the
  // lodge and the meadow alike, so the painting and the scene share one air; three depths (fine far specks, middling flakes, a few near
  // ones), each sliding with its own depth as the camera moves, drifting left on the wind and tumbling; more as he nears the door (ash.k).
  // Worked out from the clock, no state. A flake near the lamp catches its cold light.
  const MASH = [[90, .25, .35, 0], [44, .55, .7, 1], [16, .95, 1.15, 2]];      // [count, depth, fall speed, kind]
  function monAsh(c, kind, dy) {
    if (place !== 'south' || ash.k < .05) return; const pics = flakePics(), T = G.t, span = VW + 400, H = VH + UPX + 60, lamp = LAMP3;
    for (const [N, d, v, k] of MASH) { if (k !== kind) continue; const n = Math.round(N * Math.min(1, .45 + ash.k * .8));
      for (let i = 0; i < n; i++) { const h1 = hsh(i * 3.1 + k * 97), h2 = hsh(i * 7.7 + k * 31), h3 = hsh(i * 1.9 + k * 13);
        const x = ((h1 * span - cam * d - T * (.35 + .3 * h3) * d) % span + span) % span - 200 + Math.sin(T * .02 + i) * 6 * d;
        const y = (((h2 * H + T * v * (.7 + .5 * h3) + dy * d) % H) + H) % H - UPX - 30;      // build 656 (owner: "ash goes up instead of down when he walks toward lodge"): the flakes ride the camera's climb by their depth (dy), so as the land slides down they fall with it, never seeming to rise
        let lit = 0; if (lamp) { const ddx = x - lamp.x, ddy = y - (lamp.y + dy); lit = lamp.a * Math.max(0, 1 - Math.hypot(ddx, ddy * 1.3) / 230); }
        if (k === 0) { c.globalAlpha = .35 + .4 * lit; c.fillStyle = lit > .05 ? 'rgb(150,160,176)' : 'rgb(98,92,90)'; c.fillRect(x, y, 1, .7); continue; }
        const L = (k === 2 ? 6.3 : 3.7) * (.7 + .6 * h3),      /* build 656 (owner: "Ash is a bit too big"): about two thirds of the old size (19, 11); build 660: a third (owner: "Can we do 1/3 their original size") */ tp = T * (.03 + .03 * h1) + i, w = Math.max(.18, Math.abs(Math.cos(tp)));
        c.globalAlpha = (k === 2 ? .85 : .7); c.save(); c.translate(x, y); c.rotate(tp * .4 + h2 * 6); c.scale(1, w); c.drawImage(pics[i % pics.length], -L / 2, -L / 2, L, L);
        if (lit > .05) { c.globalAlpha = .55 * lit; c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgb(120,136,160)'; c.beginPath(); c.ellipse(0, 0, L * .45, L * .35, 0, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
        c.restore(); } }
    c.globalAlpha = 1; }
  // THE LODGE ON ITS HILLSIDE (build 711, owner, Dec 20 2026: "i wonder if lodge doesn't have to be so close to him now (it really
  // dominates the scene in a way i don't really like) ... it could be more on the hillside in the distance and the hillside could be more
  // of the frame", "like 42%", and of the second mock-up "looks good ... let's build it... should be path continuing up to lodge"): the
  // lodge is no longer a painting at the meadow filling the frame. One picture baked free from code and the lodge painting
  // (sources/level3/monastery/bake-hill.py -> assets/l3-hill.webp, 1.4 px a unit, a clear sky): the umber-violet rib climbing to the
  // right, the outcrop the lodge nests under, the lodge at 42% pushed into the haze on a scree skirt with talus cones, the pale worn path
  // switchbacking up from the meadow to its stair, a dark scree apron at the near right, peach-ash mist at its foot. It is a far layer:
  // it slides at HILL_P of the camera's pace (rule 10), set so that at the stop (the camera at the place's end, zoom .7) it frames the
  // scene as the mock-up did; its ground stays on the meadow's. The pale flank behind it stays in code (lahmLand); the lahar is drawn
  // behind it (lahmDraw), its billows along the picture's own skyline (HILL.sky, units above the ground every 10 units).
  // Out with it (do not bring back): the lodge close and filling the frame, the drawn summit, a single-tint rock wall; and the
  // rising-eye warp of the lodge (MRISE, l3-mon-risen.webp, l3-mon-behind.webp), its fog and skirt, which only served the near lodge.
  // THE LODGE HILLSIDE IN LAYERS (build 729, owner, Dec 20 2026, of build 718's code-baked hill: "Don't like red tint. Need to redraw lodge
  // with new landscape as part of prompt... make it look good"; of the painted drafts: "I love draft 1"; "The red green purple can be done
  // together, the blue can be separated into maybe two or three diff layers, orange on its own"; "I think we need a foreground layer that
  // connects two triangles and that is dark shade almost silhouette"; "Trunk is fine now. Let's freshly paint them and get model to do cuts so
  // we can just stack them nicely"): the hillside is five freshly painted layers in draft 1's hand (sources/level3/monastery/gen-layers2.py,
  // align-layers2.py, bake-layers.py -> assets/l3-hill-*.webp): the far ridge (a soft cool blue-grey wash, sinking into peach-ash mist down
  // the left), the middle rib (ledges, cave hollows), the near rib (scree fans, its low edge), the cliff crown (carried up for the lahar's
  // draw-back), the lodge group (the lodge, its stair and skirt, the path switchbacking up from the meadow, the snags, the near boulders).
  // Far layers each at its own pace (rule 10): set so that at the stop (the camera held at the place's end, zoom .7) they frame the scene as
  // the mock-up did; what each hides of the one behind is painted or filled, so sliding never opens a gap. The lahar runs BETWEEN the far
  // ridge and the middle rib, its base along the middle rib's skyline (HILL.sky). Peach-ash mist at the hill's foot, in code. A dark,
  // near-silhouette FOREGROUND strip (two corner banks of burnt trunks joined by a low ridge that dips under their feet) comes in only once
  // the camera is held at the stop and goes before the ride (FG_DARK grades it in code).
  // Out (do not bring back): the code-baked, red-tinted hill (bake-hill.py, l3-hill.webp), the lodge close and filling the frame.
  // HILL.L: each layer's box in units [x from the frame's left at the stop, y from the ground (negative up), w, h]; HILL.lamp the lodge lamp.
  const HILL = {"L":{"far":[2.1,-652.1,1507.9,707.9],"mid":[1.4,-710.0,1770.0,742.9],"near":[12.9,-182.9,777.1,238.6],"slope":[1055.4,-985.6,740.8,1000.0],"cloud":[340.4,-1175.6,1470.0,900.0],"sky":[-548.4,-985.9,2520.0,1080.0],"lodge":[270.7,-506.4,1500.0,561.4],"mound":[270.7,-506.4,1500.0,561.4],"fg":[0,-416.8,1371.4,581.8],"walk":[-1142.9,-390.0,1392.9,700.0]},"lamp":[1155.7,-280.7],"sky":[0,0,0,37,44,48,55,64,81,86,90,99,116,143,152,156,163,179,208,229,231,233,237,245,252,260,261,262,264,265,274,277,278,280,287,293,299,306,314,319,326,335,338,347,349,351,366,384,394,393,398,399,403,406,412,411,414,422,427,429,431,441,448,456,461,465,472,479,480,477,473,476,483,478,484,483,489,491,496,499,501,506,510,513,518,521,526,532,536,541,547,556,565,569,574,580,581,583,589,593,596,598,600,605,605,616,623,628,632,635,641,645,650,656,664,666,670,676,683,691,697,703,708,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,710,704,699,693,685,678,671,667,665,658,651,646,642,643,649,654,663,666,669,675,681,689,696,702,707,710]};
  const HILL_P = { far: .30, mid: .38, slope: .40, cloud: .40, near: .40, lodge: .40, mound: .40, fg: 1.1, walk: .38 }, HILL_BACK = ['far'], HILL_FRONT = ['mid', 'near', 'slope', 'lodge'], FG_DARK = .62;
  const hillIm = {};
  const hillRef = () => PLACE.south.len - VW0 / .7;      // the drawn camera's x at the stop (it is held at the place's end)
  const hillX = k => -(cam - hillRef()) * HILL_P[k];      // a layer's frame on the screen: its left edge
  function hillSky(sx) {      // the middle rib's skyline at screen x, in units above the meadow (0 where it has nothing)
    const u = (sx - hillX('mid')) / 10, s = HILL.sky; if (u < 0) return 0; if (u >= s.length - 1) return s[s.length - 1];
    const i = Math.floor(u); return s[i] + (s[i + 1] - s[i]) * (u - i); }
  function hillPic(k) { if (!hillIm[k]) hillIm[k] = img(k === 'lodge3d' ? 'assets/l3-lodge3d.webp' : 'assets/l3-hill-' + k + '.webp'); const im = hillIm[k]; return im.complete && im.naturalWidth ? im : null; }
  // THE WALK UP (owner, after build 729: "As he walks up we need similar landscape - the transition is rough"): the painted hillside is there
  // from the first step of the walk up, far off in mist and low behind the rise of the track, coming up out of the mist and rising into its
  // place as he climbs (hillRise), never fading in as a see-through block. HILL_MIST: each layer once as a soft silhouette in the mist's colour.
  const hillRise = () => place !== 'south' || RIDING() ? 0 : LAHM.on ? 1 : smooth(DROP_X - 40, WALL_X - 1000, P.x);
  const hillSink = () => 330 * Math.pow(1 - hillRise(), 1.2), hillHaze = () => .84 * Math.pow(1 - hillRise(), .8);
  const HILL_MIST = {};
  function hillMist(k, im) { if (HILL_MIST[k]) return HILL_MIST[k]; const o = document.createElement('canvas'); o.width = Math.ceil(im.naturalWidth / 3); o.height = Math.ceil(im.naturalHeight / 3);
    const q = o.getContext('2d'); q.drawImage(im, 0, 0, o.width, o.height); q.globalCompositeOperation = 'source-in';
    const g = q.createLinearGradient(0, 0, 0, o.height); g.addColorStop(0, 'rgb(156,154,162)'); g.addColorStop(1, 'rgb(176,166,158)'); q.fillStyle = g; q.fillRect(0, 0, o.width, o.height); return HILL_MIST[k] = o; }
  function drawLayers(c, list, a) {
    const sk = hillSink(), hz = hillHaze();
    for (const k of list) { const im = hillPic(k); if (!im) continue;      // nothing stands in while it loads
      const [bx, by, bw, bh] = HILL.L[k], x = hillX(k) + bx, y = GY + 6 + by + sk * (k === 'far' ? .6 : 1); if (x > VW + 20 || x + bw < -20) continue;
      c.globalAlpha = a; c.drawImage(im, x, y, bw, bh);
      const h2 = k === 'walk' ? .16 + .84 * hz : hz;      // the walk up's forest always a breath of mist (it is the brightest painting)
      if (h2 > .01) { c.globalAlpha = a * h2 * (k === 'far' ? 1 : k === 'near' ? .85 : .92); c.drawImage(hillMist(k, im), x, y, bw, bh); } }
    c.globalAlpha = 1; }
  // THE STORM SKY (owner, Dec 24 2026, of the large painting: "Yes! Looks great"): the painting's own sky (bake-match.py), behind every ridge,
  // still on the screen (the sky is the farthest thing: it never slides), gathering as the hillside rises on the walk up.
  function stormSky(c) { const im = hillPic('sky'), k = hillRise(); if (!im || k < .02) return; const [bx, by, bw, bh] = HILL.L.sky;
    c.globalAlpha = k * k; c.drawImage(im, bx, GY + 6 + by, bw, bh); c.globalAlpha = 1; }
  function drawHillBack(c) {      // the far ridge, behind the burnt forest of the walk up and the lahar; carried on to the left by its own mirror image (its low misty tail meets itself)
    if (place !== 'south' || RIDING()) return; stormSky(c); drawLayers(c, HILL_BACK, 1);
    const im = hillPic('far'); if (!im) return; const [bx, by, bw, bh] = HILL.L.far, x0 = hillX('far') + bx; if (x0 < -20) return;
    const y = GY + 6 + by + hillSink() * .6, hz = hillHaze(); c.save(); c.translate(x0 + 1, 0); c.scale(-1, 1); c.drawImage(im, 0, y, bw, bh);
    if (hz > .01) { c.globalAlpha = hz; c.drawImage(hillMist('far', im), 0, y, bw, bh); } c.restore(); }
  // THE HILLSIDE COMES DOWN, IN THE OWNER'S OWN PAINTINGS (owner, of the clip and the shader mud of builds 772 and 776: "this mud is really not working ... need to go
  // back to drawing board entirely"; of a free video test of the painted mud moving: "Mud test looks bad"; chose "Paintings advance, in code"; the reference
  // "Mt st Helen's", the grey "Bottom row darker"). No model and no shader INVENTS the mud any more: four paintings the owner chose step by step
  // (assets/l3-lahar-1..4.webp, sources/level3/lahar-key/bake-lahar.py: the mud alone opaque, in the middle rib's own box, the dark grey of wet ash) are laid over the
  // rib one after another, each behind its own front that pours from the top right down to the foot (LAHP.at, ticks): a dark tongue first, then the slope to the
  // ridge, then the outcrops, then one river from edge to edge. The front is the only thing code draws: a lobed edge (long down the flow, narrow across) with a dark
  // lip, so the mud has a thick leading face; after it, faint darker swells go on travelling down the river. Behind the cliff and the lodge's slope (drawn after
  // this), never on the sky (the paintings are clear there). With no WebGL, or ?mud=flat, the paintings fade in one after another. For stills: window.MUDHOLD = tick.
  // Do not bring back: a video clip or a shader that paints the mud itself (the owner's words above).
  const LAHP = { n: 4, W: 1770, H: 743, im: [], cv: null, gl: null, pr: null, bad: /[?&]mud=flat\b/.test(location.search), at: [[30, 250], [180, 370], [300, 470], [400, 580]] };
  const LAHP_FS = `precision mediump float; varying vec2 vUv; uniform sampler2D uS0, uS1, uS2, uS3; uniform vec4 uP; uniform float uT; float s2;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + vec2(1., 1.)), f.x), f.y); }
    float fbm(vec2 p){ return vn(p) * .55 + vn(p * 2.1 + 7.3) * .3 + vn(p * 4.3 + 1.7) * .15; }
    void lay(sampler2D S, float p, inout vec3 col, inout float A){ vec4 c = texture2D(S, vUv); if (c.a < .004) return; float e = p - s2, r = smoothstep(0., .028, e), lip = r * (1. - smoothstep(0., .11, e));
      float a = c.a * r; col = mix(col, c.rgb / c.a * (1. - .42 * lip), a); A += a * (1. - A); }
    void main(){ vec2 q = vec2((vUv.x - 1.) * 2.38, vUv.y), d = normalize(vec2(-.83, .55)); float al = dot(q, d), ac = dot(q, vec2(-d.y, d.x));
      float lob = fbm(vec2(ac * 5.5, al * 1.25)); s2 = al / 2.55 + (lob - .5) * .36 + (fbm(vec2(ac * 19., al * 4.5)) - .5) * .07;
      vec3 col = vec3(0.); float A = 0.; lay(uS0, uP.x, col, A); lay(uS1, uP.y, col, A); lay(uS2, uP.z, col, A); lay(uS3, uP.w, col, A);
      float sw = pow(max(0., sin(s2 * 30. - uT * .07 + lob * 5.)), 5.); col *= 1. - .14 * sw;
      gl_FragColor = vec4(col * A, A); }`;
  function lahpLoad() { for (let i = 0; i < LAHP.n; i++) if (!LAHP.im[i]) LAHP.im[i] = img('assets/l3-lahar-' + (i + 1) + '.webp'); }
  const lahpReady = () => LAHP.im.length === LAHP.n && LAHP.im.every(m => m.complete && m.naturalWidth);
  function lahpInit() {
    if (LAHP.gl || LAHP.bad) return !!LAHP.gl; if (!lahpReady()) return false;
    const cv = document.createElement('canvas'); cv.width = LAHP.W; cv.height = LAHP.H; const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) { LAHP.bad = true; return false; }
    const sh = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error('lahar shader', gl.getShaderInfoLog(s)); LAHP.bad = true; } return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 aP; varying vec2 vUv; void main(){ vUv = vec2(aP.x * .5 + .5, .5 - aP.y * .5); gl_Position = vec4(aP, 0., 1.); }')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, LAHP_FS)); gl.linkProgram(pr);
    if (LAHP.bad || !gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error('lahar link', gl.getProgramInfoLog(pr)); LAHP.bad = true; return false; }
    gl.useProgram(pr); const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const lp = gl.getAttribLocation(pr, 'aP'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    LAHP.im.forEach((im, i) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(pr, 'uS' + i), i); });
    LAHP.cv = cv; LAHP.gl = gl; LAHP.pr = pr; LAHP.uP = gl.getUniformLocation(pr, 'uP'); LAHP.uT = gl.getUniformLocation(pr, 'uT'); return true; }
  function lahpFree() { const gl = LAHP.gl; if (gl) { const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } LAHP.gl = LAHP.cv = LAHP.pr = null; LAHP.im = []; LAHR.rk = LAHR.sp = null; LAHR.t = -1; }
  const lahpP = (t, i) => -.14 + 1.34 * Math.pow(clamp((t - LAHP.at[i][0]) / (LAHP.at[i][1] - LAHP.at[i][0]), 0, 1), 1.15);      // a painting's front: above the ridge, then down past the foot
  // THE ROCKS AHEAD OF THE MUD (owner: "Huge rock slide followed by mud"; "Add falling rocks"): boulders cut from the rib's own painting (a patch of its rock in a
  // rough outline, an ink line round it, a shaded underside) come down the slope ahead of the first front, SIMULATED: each slides down the flow's line under
  // gravity with drag, hops (its own gravity), loses speed at every landing, turns as it rolls, and comes to rest at the foot, where the mud buries it (drawn under
  // the mud). In the rib's own box, started below its skyline, so never on the sky. No dust.
  const LAHR = { n: 64, rk: null, sp: null, t: -1, from: [[1027, 360], [1240, 373], [573, 400], [1100, 250]] };
  function lahrMake() {
    const im = hillPic('mid'); if (!im) return false; let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, k = im.naturalWidth / HILL.L.mid[2];
    LAHR.sp = []; for (let i = 0; i < 9; i++) { const o = document.createElement('canvas'); o.width = o.height = 64; const q = o.getContext('2d'), n = 7 + (i % 3), pts = [];
      for (let j = 0; j < n; j++) { const an = (j + rnd() * .5) / n * Math.PI * 2, r = 20 + rnd() * 10; pts.push([32 + Math.cos(an) * r, 32 + Math.sin(an) * r * .82]); }
      q.beginPath(); pts.forEach((p, j) => j ? q.lineTo(p[0], p[1]) : q.moveTo(p[0], p[1])); q.closePath(); q.save(); q.clip(); const f = LAHR.from[i % LAHR.from.length];
      q.drawImage(im, (f[0] + rnd() * 60 - 30) * k - 40, (f[1] + rnd() * 60 - 30) * k - 40, 80, 80, 0, 0, 64, 64);
      const g = q.createLinearGradient(20, 10, 40, 58); g.addColorStop(0, 'rgba(34,32,44,.22)'); g.addColorStop(1, 'rgba(34,32,44,.8)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); q.restore();
      q.strokeStyle = 'rgba(30,28,40,.9)'; q.lineWidth = 2.2; q.lineJoin = 'round'; q.stroke(); LAHR.sp.push(o); }
    LAHR.rk = []; for (let i = 0; i < LAHR.n; i++) { const u = i / (LAHR.n - 1);
      const x0 = 820 + rnd() * 430; LAHR.rk.push({ x0, y0: 480 - (x0 - 173) * .42 + 36 + rnd() * 130, t0: Math.round(4 + u * 250 + rnd() * 24), r: 6 + rnd() * 10 + (rnd() < .3 ? 8 + rnd() * 14 : 0), sp: i % 9, ys: 668 + rnd() * 34, k: .8 + rnd() * .4, sd: 1 + Math.floor(rnd() * 1e6) }); }
    return true; }
  function lahrStep(t) {      // the rocks as they are at tick t (stepped on from the last tick; begun again if the clock went back)
    if (t < LAHR.t) LAHR.t = -1; if (LAHR.t < 0) { for (const r of LAHR.rk) { r.s = 0; r.v = 0; r.h = 0; r.vh = 0; r.an = 0; r.q = r.sd; r.rest = false; } LAHR.t = 0; }
    for (; LAHR.t < t; LAHR.t++) for (const r of LAHR.rk) { if (LAHR.t < r.t0 || r.rest) continue;
      r.v += .085 * r.k - .0095 * r.v; r.s += r.v; r.an -= r.v / (r.r * 1.6);
      if (r.h > 0 || r.vh > 0) { r.vh -= .16; r.h += r.vh; if (r.h <= 0) { r.h = 0; r.v *= .86; r.vh = -r.vh * .42; if (r.vh < .5) r.vh = 0; } }      /* a landing: it loses speed, and bounces less high */
      else { r.q = (r.q * 16807) % 2147483647; if (r.q / 2147483647 < .035) r.vh = r.v * (.25 + r.q % 100 / 250); }      /* rolling: now and then the rough ground throws it up */
      if (r.y0 + r.s * .55 >= r.ys) { r.rest = true; r.h = 0; } } }
  function lahrDraw(c, a, t, x, y) {
    if (!LAHR.rk && !lahrMake()) return; lahrStep(Math.floor(t));
    for (const r of LAHR.rk) { if (t < r.t0) continue; const px = x + r.x0 - r.s * .83 - r.h * .3, py = y + r.y0 + r.s * .55 - r.h * .95, d = r.r * 2.3;
      c.save(); c.translate(px, py); c.rotate(r.an); c.globalAlpha = a * smooth(0, 10, t - r.t0); c.drawImage(LAHR.sp[r.sp], -d / 2, -d / 2, d, d); c.restore(); } c.globalAlpha = 1; }
  // THE CLIP IS THE ARRIVAL (owner, of sources/level3/lahar-key/clip/lahar8.mp4: "Great clip- just needs to keep flowing"): the paid clip's first 4.7 s
  // (assets/l3-lahar.mp4/.webm: a rock slide, then the dark tongue pushing rocks ahead, the whole face mud by 4 s) plays over the rib, cut to the rib's own outline
  // (LAHC.mk: the middle rib's alpha, so nothing of it is ever on the sky; its right end, behind the lodge and the cliff, feathered into the paintings beneath), and
  // melts as it ends into painting 4, which it ends on. A <video> drawn to a canvas, loaded near the lodge, started inside the touch on a bike (lahcUnlock, for
  // iPhones), let go on the ride. Under it the paintings advance in step with it; if the clip gives no frame a little after its start (a phone that will not play
  // it, a slow fetch) the code version plays alone, with its own rocks (LAHC.solo). For stills window.MUDHOLD = tick sets the clip's second too.
  // THE RIVER KEEPS MOVING (owner: "Yes buy flowing loop to pick up right at right spot to keep things moving at same velocity"): a second clip, a seamless loop
  // (assets/l3-lahar-loop: boulders rolling on down the river; sources/level3/lahar-key/clip/loop9.mp4, make-loop.py), starts under the arrival a little before it
  // ends (LAHC.lat, the arrival's second) and plays on, cut to the rib the same way, until the ride.
  // A CLIP THAT FITS THE SCENE AS IT IS (owner, Dec 28 2026, of the code advance: "Looks good... can we make.56 video the fits"): the old whole-hillside clips are gone;
  // this one (sources/level3/lahar-key/clip2/: the FREE video model, from the rib clean and the rib with painting 4) is the tongue coming down the gully and spreading at
  // the foot, 5 s, drawn over a part of the rib (LAHC.w, y0, h, box units) and only where its mud ever is (assets/l3-mud-mask.webp, bake-clip.py), so the rest of the
  // hillside stays the game's own painting. THE MUD KEEPS SLIDING: a paid clip of the last frame flowing in place (clip2/loop1.mp4, make-loop.py: a 5.6 s seamless loop,
  // assets/l3-lahar-loop) starts under the arrival's end (LAHC.lat) and plays on through the same mask until the ride.
  const LAHC = { off: false, loop: true, vid: null, lp: null, mi: null, cv: null, lcv: null, mk: null, last: -1, llast: -1, solo: false, at: 20, end: 4.9, lat: 4.2, dur: 4.6, W: 832, H: 480, w: 1140, y0: 69, h: 641 };
  function lahcLoad() { if (LAHC.off || LAHC.vid) return; LAHC.vid = lahcVid('l3-lahar', false); LAHC.mi = img('assets/l3-mud-mask.webp'); if (LAHC.loop) LAHC.lp = lahcVid('l3-lahar-loop', true); }
  function lahcVid(name, loop) { const v = document.createElement('video'); v.loop = loop; v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto';
    v.src = 'assets/' + name + '.' + (v.canPlayType('video/mp4; codecs="avc1.640028"') ? 'mp4' : 'webm') + '?v=' + PACK_V; try { v.load(); } catch (e) {} return v; }
  function lahcPlay(v) { if (!v || !v.paused) return; try { const p = v.play(); if (p && p.then) p.then(() => { if (!LAHM.on) lahcStop(); }, () => {}); } catch (e) {} }
  function lahcStop() { LAHC.last = LAHC.llast = -1; LAHC.solo = false; for (const v of [LAHC.vid, LAHC.lp]) if (v) try { v.pause(); v.currentTime = 0; } catch (e) {} }
  function lahcUnlock() { lahcLoad(); lahcPlay(LAHC.vid); lahcPlay(LAHC.lp); }      // inside the touch: played and stopped at once, so a phone lets it play later
  function lahcFree() { const vs = [LAHC.vid, LAHC.lp]; LAHC.vid = LAHC.lp = LAHC.mi = LAHC.cv = LAHC.lcv = LAHC.mk = null; LAHC.last = LAHC.llast = -1; for (const v of vs) if (v) try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} }
  function lahcFrame(v, k) {      // one frame of a clip (k: 'cv' the arrival, 'lcv' the loop), cut to the rib
    const im = hillPic('mid'), mi = LAHC.mi; if (!im || !mi || !mi.complete || !mi.naturalWidth) return false;
    if (!LAHC.mk) { const m = document.createElement('canvas'); m.width = LAHC.W; m.height = LAHC.H; const q = m.getContext('2d'), k = im.naturalWidth / HILL.L.mid[2]; q.drawImage(mi, 0, 0, LAHC.W, LAHC.H);
      q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, LAHC.y0 * k, LAHC.w * k, LAHC.h * k, 0, 0, LAHC.W, LAHC.H); LAHC.mk = m;
      for (const n of ['cv', 'lcv']) { const o = document.createElement('canvas'); o.width = LAHC.W; o.height = LAHC.H; LAHC[n] = o.getContext('2d'); } }
    const q = LAHC[k]; q.globalCompositeOperation = 'copy'; q.drawImage(v, 0, 0, LAHC.W, LAHC.H); q.globalCompositeOperation = 'destination-in'; q.drawImage(LAHC.mk, 0, 0); return true; }
  function drawFlow(c, a) {      // over the rib, behind the cliff and the lodge's slope
    if (P.x > WALL_X - 1000) { lahpLoad(); lahcLoad(); } if (!LAHM.on) return;
    if (window.MUDHOLD) LAHM.t0 = G.t - window.MUDHOLD;      /* for stills: holds the moment at that tick */
    const t = G.t - LAHM.t0, [bx, by, bw, bh] = HILL.L.mid, x = hillX('mid') + bx, y = GY + 6 + by + hillSink(); if (!lahpReady()) return;      // nothing stands in while they load
    const v = LAHC.vid; let tc = -1;      // the clip's second, once it gives frames
    if (v && !LAHC.solo && t >= LAHC.at) {
      if (window.MUDHOLD) { const w = Math.min((t - LAHC.at) / 60, LAHC.end + .15); try { v.pause(); if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - w) > .03) v.currentTime = w; } catch (e) {} } else if (!v.ended) lahcPlay(v);
      if (v.readyState >= 2 && !v.seeking && v.currentTime !== LAHC.last && lahcFrame(v, 'cv')) LAHC.last = v.currentTime;
      if (LAHC.last < 0 && t > LAHC.at + 50 && !window.MUDHOLD) LAHC.solo = true; tc = LAHC.last; }
    const clip = tc >= 0, tp = clip ? (v.ended ? 640 : tc / LAHC.dur * 600) : t;      // the paintings beneath: in step with the clip, or on their own clock
    if (!clip && (LAHC.solo || !v)) lahrDraw(c, a, t, x, y); else if (!clip) return;      // (waiting for the clip's first frame: the hill as it is)
    if (tp >= LAHP.at[0][0]) {
      if (lahpInit()) { const gl = LAHP.gl; gl.viewport(0, 0, LAHP.W, LAHP.H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(LAHP.uT, t);
        gl.uniform4f(LAHP.uP, lahpP(tp, 0), lahpP(tp, 1), lahpP(tp, 2), lahpP(tp, 3)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); c.globalAlpha = a; c.drawImage(LAHP.cv, x, y, bw, bh); }
      else for (let i = 0; i < LAHP.n; i++) { const k = smooth(LAHP.at[i][0], LAHP.at[i][1], tp); if (k > 0) { c.globalAlpha = a * k; c.drawImage(LAHP.im[i], x, y, bw, bh); } } }
    const lp = LAHC.lp; if (clip && lp && (v.ended || tc >= LAHC.lat)) {      // the loop, under the arrival's end and on after it
      if (window.MUDHOLD) { const w = Math.max(0, (t - LAHC.at) / 60 - LAHC.lat) % (lp.duration || 5.75); try { lp.pause(); if (lp.readyState >= 1 && !lp.seeking && Math.abs(lp.currentTime - w) > .03) lp.currentTime = w; } catch (e) {} } else lahcPlay(lp);
      if (lp.readyState >= 2 && !lp.seeking && lp.currentTime !== LAHC.llast && lahcFrame(lp, 'lcv')) LAHC.llast = lp.currentTime;
      if (LAHC.llast >= 0) { c.globalAlpha = a; c.drawImage(LAHC.lcv.canvas, x, y + LAHC.y0, LAHC.w, LAHC.h); } }
    if (clip && LAHC.cv) { const k = v.ended ? 0 : 1 - smooth(LAHC.end - .5, LAHC.end, tc); if (k > 0) { c.globalAlpha = a * k; c.drawImage(LAHC.cv.canvas, x, y + LAHC.y0, LAHC.w, LAHC.h); } }
    c.globalAlpha = 1; }
  let ribA = null;
  function ribAnalyse() {      // once: where the burnt snags stand on the middle rib (from its alpha), kept
    if (ribA) return ribA; const im = hillPic('mid'); if (!im) return null;
    const [, , bw, bh] = HILL.L.mid, k = im.naturalWidth / bw, ux = 3.75, w = Math.ceil(1100 / ux), h = Math.ceil(bh / ux);
    const o = document.createElement('canvas'); o.width = w; o.height = h; const q = o.getContext('2d'); q.drawImage(im, 0, 0, 1100 * k, bh * k, 0, 0, w, h);
    const d = q.getImageData(0, 0, w, h).data, al = (i, j) => d[(j * w + i) * 4 + 3] / 255, top = i => { let j = 0; while (j < h && al(i, j) <= .5) j++; return j; };
    const snags = []; for (let id = 0; snags.length < 7 && id < 400; id++) { const x = 90 + hsh(id * 3.1 + 7) * 860, i = Math.floor(x / ux), j = Math.floor(top(Math.min(w - 1, i)) + (30 + hsh(id * 5.3 + 1) * 150) / ux);
      if (j >= h || al(i, j) < .9 || snags.some(s => Math.abs(s.x - x) < 70)) continue;
      snags.push({ x, y: j * ux, h: 30 + 26 * hsh(id * 2.7), lean: (hsh(id * 9.1) - .5) * .16, wd: 1.2 + 1 * hsh(id * 4.4), b: hsh(id * 6.6) }); }
    return ribA = { snags }; }
  function ribSnags(c, a) {      // the burnt snags on the rib: they stand all along the walk, and the flow goes over them
    const A = ribAnalyse(); if (!A) return; const [bx, by] = HILL.L.mid, X0 = hillX('mid') + bx, Y0 = GY + 6 + by;
    const vis = 1 - hillHaze(); c.save(); c.fillStyle = 'rgb(50,47,54)';
    for (const sn of A.snags) { const x = X0 + sn.x, y = Y0 + sn.y + 2 + hillSink(), ang = sn.lean, ca = Math.cos(ang), sa = Math.sin(ang), h = sn.h, w = sn.wd;
      c.globalAlpha = a * .3 * vis; c.beginPath(); c.ellipse(x, y, w * 3.2, w * 1.1, 0, 0, 6.29); c.fill(); c.globalAlpha = a * .85 * vis;      /* its foot sunk in the scree */
      const P = (k, o) => [x + sa * h * k + o * ca, y - ca * h * k + o * sa], pts = [P(0, -w), P(.55, -w * .62), P(1, -w * .42), P(.93, -w * .05), P(.98, w * .4), P(.5, w * .6), P(0, w)];      // a broken trunk: tapering, its top snapped off ragged
      c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fill();
      const bh = h * (.45 + .25 * sn.b), bl = 5 + 6 * sn.b, bd = sn.b > .5 ? 1 : -1; c.beginPath(); c.moveTo(x + sa * bh, y - ca * bh); c.lineTo(x + sa * (bh + 4) + bd * bl * ca, y - ca * (bh + 4) + bd * bl * sa); c.lineTo(x + sa * (bh + 1.5), y - ca * (bh + 1.5)); c.closePath(); c.fill(); }      // one broken branch stub
    c.restore(); }
  // THE LOW CLOUD (owner, Dec 23 2026, of the code sketch with the hillside's top in cloud: "I like 4 in code"; "Smoke looks good too"): the mountain
  // goes up into it and the mud comes out from under it. One soft painting (bake-slope.py), and the same again over it, a breath, sliding a
  // few units to and fro over half a minute so it is never quite still.
  function cloudDrift(c, a) { const im = hillPic('cloud'); if (!im) return; const [bx, by, bw, bh] = HILL.L.cloud, t = performance.now() / 1000;
    c.globalAlpha = a * .4 * (1 - hillHaze()); c.drawImage(im, hillX('cloud') + bx + 26 * Math.sin(t / 5.3), GY + 6 + by + hillSink() + 9 * Math.sin(t / 7.1 + 1), bw * 1.03, bh); c.globalAlpha = 1; }
  // THE LODGE IS A SOLID (lodge3d.js; owner, Dec 25 2026: "We need to do a vanishing point analysis"): its mound stays the painting, the building is a model drawn to the one vanishing point, on the horizon at
  // the traveler's eye level, in the middle of the frame. With no WebGL the whole painted lodge is drawn as before.
  const LODGE_AT = [1119, -190], lodgeP = a => { const [bx, by] = HILL.L.lodge, hz = hillHaze() * .92, dy0 = sy(WALL_X) - GY, r = ctx.getTransform().a;
    return { xa: hillX('lodge') + LODGE_AT[0], ya: GY + 6 + LODGE_AT[1] + hillSink(), vx: VW / 2, ey: sy(P.x) - 1.65 * M - dy0, a, haze: [166, 160, 160], hz, k: Math.min(3, r * 1.5) }; };
  function drawLodge(c, a) { const im = LG3.bad ? null : hillPic('lodge3d'); if (LG3.bad) return drawLayers(c, ['lodge'], a);
    if (!im || !hillPic('mound')) return;      // nothing stands in while it loads
    if (!lg3Draw(c, im, lodgeP(a))) return drawLayers(c, ['lodge'], a); drawLayers(c, ['mound'], a); }      // the mound last: its painted ground lies over the model's foot
  function drawHill(c) {      // in front of the lahar, before the road; in the meadow's frame (translated by its rise)
    const a = place === 'south' && !RIDING() ? 1 : 0; if (a <= .01) return;
    drawLayers(c, ['walk', 'mid'], a); ribSnags(c, a); drawLayers(c, ['near'], a); drawFlow(c, a); drawLayers(c, ['slope', 'cloud'], a); cloudDrift(c, a); drawLodge(c, a);      // the walk up's burnt forest first, its right end behind the rib's toe; the lahar on the rib only, the cliff and the lodge's slope standing in front of it
    const g = c.createLinearGradient(0, GY - 125, 0, GY + 8); g.addColorStop(0, 'rgba(189,164,143,0)'); g.addColorStop(1, `rgba(189,164,143,${.42 * a})`);      // peach-ash mist at its foot (behind the people)
    c.fillStyle = g; c.fillRect(-10, GY - 125, VW + 20, 125 + VH + UPX - Math.min(0, sy(WALL_X) - GY));      // down to the frame's foot: on the walk up the meadow's frame is high, and a short band ended in a hard line across the hill
    LAMP3 = { x: hillX('lodge') + HILL.lamp[0], y: GY + 6 + HILL.lamp[1], a: .3 * a * door.lamp }; if (LG3.gl) { const q = lg3Pt(lodgeP(a), ...lg3World(11, 4.4, 2.0)); LAMP3.x = q[0]; LAMP3.y = q[1]; }      // (the model's own lamp, by its door)      // its small cold lamp still catches a falling flake or two
  }
  function hillFree() { for (const k in hillIm) delete hillIm[k]; for (const k in HILL_MIST) delete HILL_MIST[k]; FGC = null; ribA = null; lahpFree(); lahcFree(); lg3Free(); }      // on the ride the hillside is behind him: let its pictures go (they load again if he comes back)
  let FGC = null;
  function fgPic() {      // the strip in colour, darkened once toward a near-silhouette (FG_DARK), so it can be graded again in one place
    if (FGC) return FGC; const im = hillPic('fg'); if (!im) return null;
    const o = document.createElement('canvas'); o.width = im.naturalWidth; o.height = im.naturalHeight; const q = o.getContext('2d'); q.drawImage(im, 0, 0);
    q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(28,26,30,${FG_DARK})`; q.fillRect(0, 0, o.width, o.height);
    const fw = Math.round(o.width * 24 / HILL.L.fg[2]), fe = q.createLinearGradient(0, 0, fw, 0); fe.addColorStop(0, 'rgba(0,0,0,1)'); fe.addColorStop(1, 'rgba(0,0,0,0)');      // its left end feathered, so the end never reads as a box while it comes on
    q.globalCompositeOperation = 'destination-out'; q.fillStyle = fe; q.fillRect(0, 0, fw, o.height);
    FGC = o; hillIm.fg = null; return o; }
  const FG_OFF = true;      /* the owner, Dec 24 2026: "let's remove the tree layer when it's close": the near dark trunks at the stop are out; do not bring back */
  const fgA = () => FG_OFF || place !== 'south' || RIDING() || ph === 'veil' || ph === 'drive' || ph === 'arrive' ? 0 : LAHM.on ? 1 - smooth(0, LAHM_IN * .5, G.t - LAHM.t0) : smooth(3300, 3460, P.x) * (1 - smooth(0, 60, hillX('fg') + HILL.L.fg[0]));      /* gone as the camera draws back for the lahar: its ends would show */
  function drawForeground(c) {      // in front of everyone, only while the camera is held at the stop
    const a = fgA(); if (a <= .01) return; const im = fgPic(); if (!im) return;
    const [bx, by, bw, bh] = HILL.L.fg; c.globalAlpha = a; c.drawImage(im, hillX('fg') + bx, GY + 6 + by, bw, bh); c.globalAlpha = 1; }
  const monX = () => DOOR_X + .55 * M - MON.door[0];      // where the old lodge stood (the track's stones and bank still reckon from it)
  function drawDoor(c) {      // now only the two bikes on the meadow
    // the two bikes left by the wall (owner, Dec 17 2026: "We need to do new bike now too"): the old full-suspension mountain bike, and
    // the motocross bike he will ride down, in the wall's shadow facing left; both paintings in colour, held back to the place's light
    { /* the owner, Dec 24 2026: the two bikes parked together over to the right, "like the parking lot near paradise lodge", at concrete barriers ("You could grab those concrete barriers from level 1 - they are used by park service I think"): the painted barrier of the props sheet, two end to end behind the bikes, 2.5 m long and .81 m high each, in the storm's grey */
      const im = pics().barrier; if (im.complete && im.naturalWidth) { if (!PARKT.bar) { const t = document.createElement('canvas'); t.width = im.width; t.height = im.height; const q = t.getContext('2d'); q.drawImage(im, 0, 0);
          q.globalCompositeOperation = 'multiply'; q.fillStyle = '#6a6771'; q.fillRect(0, 0, t.width, t.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0);
          /* build 900 (owner: "darken the barriers and add an ink edge"): the wash darker (it was #8d8a94), and the picture's own outline drawn round it in the land's ink, 3 px of the 587 */
          const k = document.createElement('canvas'); k.width = im.width; k.height = im.height; const kq = k.getContext('2d'); kq.drawImage(im, 0, 0); kq.globalCompositeOperation = 'source-in'; kq.fillStyle = '#23212a'; kq.fillRect(0, 0, k.width, k.height);
          const E = 3, e2 = 2.1, o = document.createElement('canvas'); o.width = im.width + 2 * E; o.height = im.height + 2 * E; const oq = o.getContext('2d'); for (let i = 0; i < 12; i++) oq.drawImage(k, E + Math.cos(i * Math.PI / 6) * e2, E + Math.sin(i * Math.PI / 6) * e2); oq.drawImage(t, E, E);
          /* build 1033 (owner: "Can you pass on outlines to barriers to level 3"): drawn as Level 1's are: the outer line finer, heavier here and there as a pen's is, and a fainter one where its faces meet: the top's front edge, the slope, the foot, the near end */
          oq.translate(E, E); oq.lineCap = oq.lineJoin = 'round'; const pen = (P, al, lw, sd) => { const at = u => { const q = u * (P.length - 1), n = Math.min(P.length - 2, Math.floor(q)), f = q - n, A = P[n], B = P[n + 1]; return [A[0] + (B[0] - A[0]) * f + Math.sin(u * 31 + sd) * .5, A[1] + (B[1] - A[1]) * f + Math.sin(u * 23 + sd * 2.3) * .7]; }, run = (a, b, l, w) => { oq.strokeStyle = `rgba(35,33,42,${l})`; oq.lineWidth = w; oq.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = at(a + (b - a) * i / 40); i ? oq.lineTo(x, y) : oq.moveTo(x, y); } oq.stroke(); }; run(0, 1, al, lw); const m = .15 + .3 * Math.abs(Math.sin(sd * 5.7)); run(m, m + .4, al * .7, lw * 1.35); };
          pen([[40, 14], [578, 14]], .5, 1.6, 1); pen([[40, 115], [130, 121], [300, 118], [584, 118]], .34, 1.4, 2); pen([[42, 168], [160, 171]], .34, 1.4, 3); pen([[228, 168], [405, 165]], .34, 1.4, 4); pen([[470, 164], [585, 161]], .34, 1.4, 5); pen([[33, 14], [34, 70], [37, 116], [42, 185]], .55, 1.6, 6); pen([[20, 5], [300, 3], [582, 5]], .6, 1.8, 7); pen([[42, 187], [160, 185]], .6, 1.8, 8); pen([[226, 184], [406, 182]], .6, 1.8, 9); pen([[472, 181], [586, 179]], .6, 1.8, 10); PARKT.bar = o; }
        const bw = 2.5 * M, bh = bw * im.height / im.width, mid = (BIKE_AT()[0][1] + BIKE_AT()[1][1]) / 2 - cam; for (const [dx, f] of [[-bw * .52, 1], [bw * .52, -1]]) { c.save(); c.translate(mid + dx, GY + 7); c.scale(f, 1); c.drawImage(PARKT.bar, -bw / 2, -bh, bw, bh); c.restore(); } } }
    for (const [k, x, len, face] of [['mxp', BIKE_AT()[0][1], 2.0, -1], ['mtbs', BIKE_AT()[1][1], 1.92, 1]]) {      /* build 577 (owner: "bike-first just sitting there alone right size", "Let's get a mountain bike in there to-first profile of it right size"): the motocross 2.0 m so its wheels and wheelbase match the one he rides (MXR); the mountain bike now in true PROFILE (the old picture was three-quarter), 1.92 m long so its wheels are 29 inch, 0.74 m, its wheelbase 1.18 m */ const im = pics()[k]; if (!im.complete || !im.naturalWidth) continue;
      if (!PARKT[k]) { const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d'); q.drawImage(im, 0, 0);
        q.globalCompositeOperation = 'saturation'; q.fillStyle = 'rgba(128,128,128,.6)'; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'multiply'; q.fillStyle = k === 'mxp' ? '#6e6a65' : '#a8a199';      /* the owner, Dec 24 2026: "bike and dirt bike need to be same darkness level": the motocross's picture is the lighter, so it takes the darker wash; measured, both about 56 */ q.fillRect(0, 0, o.width, o.height);
        q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); PARKT[k] = o; }
      const bw = len * M, bh = bw * im.height / im.width; c.save(); c.translate(x - cam, GY + 8); { const t = c.getTransform(), r = c.canvas.width / VW0, a = t.transformPoint({ x: -bw / 2, y: -bh }), b = t.transformPoint({ x: bw / 2, y: 0 }); BIKE_HIT[k === 'mxp' ? 'dirt' : 'bicycle'] = [Math.min(a.x, b.x) / r, Math.min(a.y, b.y) / r, Math.max(a.x, b.x) / r, Math.max(a.y, b.y) / r]; } c.scale(face, 1);      /* build 651 (owner: "make sure the wheels of both sit firmly on ground and so they are both level"): no tilt; both wheels level, sunk a little in the ash */
        for (const wx of k === 'mxp' ? [49, 249] : [59, 240]) { const X = (wx / 300 - .5) * bw, R = bw * .09; c.save(); c.translate(X, -1); c.scale(1, .16); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(20,18,16,.55)'); g.addColorStop(1, 'rgba(20,18,16,0)'); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); }      // a soft contact shadow under each tyre
        const ask = L.asking === 'ask5' && G.state === 'choice', pu = ask ? .5 + .5 * Math.sin(G.t * .05) : 0;      // build 652 (owner: "make the bikes glow a little so kids know to touch"): a soft warm halo, slowly breathing, while the choice waits
        if (ask) { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(0, -bh * .5); c.scale(1, .62); const R = bw * .62, g = c.createRadialGradient(0, 0, 0, 0, 0, R);
          g.addColorStop(0, `rgba(240,214,160,${.34 + .22 * pu})`); g.addColorStop(.55, `rgba(240,214,160,${.13 + .09 * pu})`); g.addColorStop(1, 'rgba(236,218,170,0)'); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); }
        c.drawImage(PARKT[k], -bw / 2, -bh, bw, bh);
        if (ask) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .2 + .16 * pu; c.drawImage(PARKT[k], -bw / 2, -bh, bw, bh); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
        c.restore(); }
  }
  // ---------- the traveler's walk: the runner's walking core, slower as the pack grows heavier ----------
  function walk(dir, limit, lo = 30) {
    if (P.blend && ++P.blend.t >= P.blend.n) P.blend = null;
    const V = MAXV * heavyK;
    if (dir) { if (P.stand) { if (pstOn() && P.stand.pf == null) P.sp = P.stand.st || 0; else P.anim = 1; P.stand = null; } P.face = dir; P.vx = dir * V; }
    else if (!P.stand) { const f = pwFrame();
      if (P.sp != null || f === PST_JOIN) { P.stand = { t: 0, st: P.sp != null ? P.sp : PST_END }; P.sp = null; P.vx = 0; } else P.vx = P.face * V; }
    else { P.vx = 0; if (P.stand.st > 0) P.stand.st = Math.max(0, P.stand.st - .4); P.stand.t += .4; }
    if (!P.vx) return;
    const nx = clamp(P.x + P.vx, lo, limit), moved = Math.abs(nx - P.x), f0 = pwFrame(); P.x = nx;
    if (P.sp != null) { P.sp += Math.max(moved, .25) / PW_STEP; if (P.sp >= PST_END) { P.anim = PST_JOIN + (P.sp - PST_END); P.sp = null; } }
    else { P.anim += Math.max(moved, .25) / PW_STEP; const f1 = pwFrame(); if (f1 !== f0 && PW_META.rest.includes(f1)) stepOn('dirt', L1_STEP, place === 'south' ? 1 - heavyK + .2 : 0); }
    if (moved < .01 && nx >= limit) P.vx = 0;
  }
  const PT3_SP = .7;      // build 811: the turn, about a second (35 pictures)
  function standStill() { P.vx = 0; if (!P.stand) P.stand = { t: 0, st: 0 }; P.sp = null; }
  // ---------- the far booms of the mountain (natural; no shake: only sound, steam and ash) ----------
  // TURN BACK (build 1148): at "This isn't right." he stops: a ring on the lodge, a ring on the path down. The lodge: all as before. The path: he turns by his filmed turn, the mountain rumbles, and Phillip is standing below on the path (he has no filmed walk, so he waits there); then
  // he goes up for a bike only, and nobody meets him at the door (L.turned, pp-l3-turned for later levels)
  const TB_PH = 2215, TB_STOP = 2345;
  function turnAsk() { ringAsk('turn', 'Go on, or turn back. Touch one.', () => { const z = monZoom(), b = zAt(P.x - 300, sy(P.x - 300) - 6); return [[821, 238, true], [Math.max(40, b[0]), b[1] - 30, false]]; }); }
  function turnBack() { L.turned = 1; remember('turned', '1'); talk(L3_WORDS.turn, () => { ph = 'turnback'; G.state = 'wait'; boom(.8); Object.assign(phl, { x: TB_PH, face: 1, a: 1, to: 1 }); }); }
  function turnMeet() { ph = 'turnmet'; standStill(); G.state = 'wait'; wait(30, () => talk(L3_WORDS.turned, () => { ph = 'track'; play(); holdMsg(); })); }
  function phComes() { phl.x = PH_SOUTH; phl.face = 1; phl.to = 1; wait(40, () => talk(sentAway() ? L3_WORDS.phil2 : L3_WORDS.phil, () => ringAsk('ask4', 'Answer him, or look back down the road. Touch one.', () => { const a = zAt(phl.x, sy(WALL_X) - 92), b = zAt(phl.x - 300, sy(WALL_X) - 74); return [[a[0], a[1], true, [a[0] - 24, a[1] - 40, a[0] + 24, a[1] + 60]], [Math.max(34, b[0]), b[1], null]]; }, 900))); }
  function boom(k = 1) { if (!audio()) return; sweep(52, 24, 2.6, .09 * k, false); sweep(40, 22, 3.6, .06 * k, false, .3); hiss(110, .6, .08 * k, 3.4, 'lowpass'); hiss(240, .7, .03 * k, 1.4, 'lowpass', .1); ash.k = Math.min(1, ash.k + .15 * k); }
  // ---------- the ride's own scenery (build 293; owner, Dec 9: "a mountain like rainier you're not really riding down the sides of mt
  // itself but the foothills . we should imagine that this shelter is at paradise and we are riding down the hills from that
  // location"): the mountain high BEHIND him on the left, its broken top steaming, falling back slowly as he rides right; ahead the
  // foothill ridges fall away one behind another into the haze, and the far light comes up over them near the end. Near: Paradise's
  // high meadows grey with ash, then the burned forest thickening as he drops lower. (paint() and the other places are the Level 3
  // chat's; this is the ride's own, handed off from bakePlace.)
  // the eighteen painted burned trunks (sources/level3/trunks/: one 4K painting, cut-trunks.py): [x, y, w, h, foot x, body width] in the atlas
  const TRUNKS = [[0, 104, 123, 815, 74.3, 46], [125, 51, 97, 879, 47.5, 40], [224, 0, 105, 919, 52.7, 49], [331, 54, 100, 852, 51.3, 44], [433, 132, 98, 793, 48.2, 44], [533, 428, 94, 488, 48.3, 41], [629, 126, 96, 793, 48.0, 46], [727, 55, 92, 876, 46.2, 41], [821, 37, 95, 876, 48.0, 46], [918, 98, 99, 824, 48.7, 49], [1019, 184, 94, 717, 46.0, 42], [1115, 10, 96, 910, 47.0, 40], [1213, 58, 104, 868, 53.0, 45], [1319, 265, 98, 659, 49.5, 44], [1419, 39, 102, 891, 50.5, 45], [1523, 245, 100, 680, 50.8, 45], [1625, 63, 101, 866, 50.5, 43], [1728, 44, 124, 882, 51.3, 48]];
  let DOWN_TRUNKED = false;      // the hillside was baked with the painted trunks (if the atlas came late, it is baked again once it is in)
  // the ground's own colour at a height on the slope (the slope's fill: ground[0] at the top, [1] at .55, [2] at the road)
  const SHADOW_UP = .5;      // build 415: how steeply a trunk's shadow climbs the slope on the screen (radians, up and to the left)
  let SHADOW = null;      // build 412: a trunk's shadow drawn once: the cast shadow running left from the foot at (160, 24), and the contact pool round it
  const shadowPic = () => { if (SHADOW) return SHADOW; const o = document.createElement('canvas'); o.width = 184; o.height = 48; const c = o.getContext('2d'), L = 160, w = 20;
    c.translate(L, 24); let g = c.createRadialGradient(0, 0, 0, 0, 0, 24); g.addColorStop(0, 'rgba(46,38,34,.5)'); g.addColorStop(1, 'rgba(46,38,34,0)'); c.fillStyle = g; c.save(); c.scale(1, .19); c.fillRect(-24, -24, 48, 48); c.restore();
    g = c.createLinearGradient(0, 0, -L, 0); g.addColorStop(0, 'rgba(46,38,34,.28)'); g.addColorStop(1, 'rgba(46,38,34,0)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(w * .3, -w * .25); c.quadraticCurveTo(-L * .5, -w * .45 - 6, -L, -w * .55 - 12); c.lineTo(-L, w * .15 - 12); c.quadraticCurveTo(-L * .5, w * .3 - 6, w * .3, w * .2); c.closePath(); c.fill(); return (SHADOW = o); };
  const shade = (rgb, k) => { const v = rgb.match(/\d+/g).map(Number), d = [59, 50, 46]; return `rgb(${v.map((c, i) => Math.round(c + (d[i] - c) * k)).join(',')})`; };      // a colour mixed toward the shadowed ground's #3b322e
  const groundAt = y => { const t = clamp(y / GY); return t < .55 ? ramp(PD().ground.slice(0, 2), t / .55) : ramp(PD().ground.slice(1), (t - .55) / .45); };
  let TRUNK_WARM = false;
  function stampTrunk(c, x, ry, w, h, k, mirror, col, fade) {      // one painted trunk, its body w wide, h tall, its foot at (x, ry), toned for its depth
    // ROOTED (owner: "the burnt trees roots need to blend into ground more... they look like they're just floating over colored air"): the
    // foot is sunk a little into the slope and its last stretch fades into the ground's own colour there, and a little ash lies drifted
    // over the root flares, wider than the trunk, so it stands IN the ash, not over it
    const [bx, by, bw, bh, fx, body] = TRUNKS[k], sx = w / body, sy = Math.max(sx, h / bh), dw = bw * sx, dh = bh * sy;
    const sink = Math.min(5, .2 + w * .18), fadeH = Math.min(dh * .3, 2 + w * .8), gc = shade(groundAt(ry), .4), gd = shade(groundAt(ry), .2);      /* build 412: the foot fades into a shadowed ground tone, not the open ground's */
    const S = BAKE_K, o = document.createElement('canvas'); o.width = Math.max(1, Math.ceil(dw * S)); o.height = Math.max(1, Math.ceil(dh * S)); const q = o.getContext('2d');
    q.save(); if (mirror) { q.translate(o.width, 0); q.scale(-1, 1); } q.drawImage(pics().trunks, bx, by, bw, bh, 0, 0, o.width, o.height); q.restore();
    q.globalCompositeOperation = 'source-atop'; q.fillStyle = col; q.globalAlpha = fade; q.fillRect(0, 0, o.width, o.height);
    if (TRUNK_WARM) { const wg = q.createLinearGradient(o.width * .45, 0, o.width, 0); wg.addColorStop(0, 'rgba(214,168,110,0)'); wg.addColorStop(1, 'rgba(214,168,110,.16)'); q.globalAlpha = 1; q.fillStyle = wg; q.fillRect(0, 0, o.width, o.height); }      // build 458 (the art director's review): a faint warm touch on the side toward the low far light, on the ride only
    // the fade into the ground runs in narrow strips, each ending a little higher or lower, so the foot meets the ash on a ragged line
    q.globalAlpha = 1; const jr = rngL(Math.round(x * 13 + ry * 7)), sw = Math.max(2, o.width / 9);
    for (let sx0 = 0; sx0 < o.width; sx0 += sw) { const gl = (dh - 3 * sx - sink + (jr() - .5) * Math.min(6, w * .6)) * S, gg = q.createLinearGradient(0, gl - fadeH * S, 0, gl);
      gg.addColorStop(0, 'rgba(0,0,0,0)'); gg.addColorStop(1, gc); q.globalCompositeOperation = 'source-atop'; q.fillStyle = gg; q.fillRect(sx0, gl - fadeH * S, sw + .5, fadeH * S);
      q.globalCompositeOperation = 'destination-out'; q.fillRect(sx0, gl, sw + .5, o.height); }      // nothing below the ground line: no edge where the ground's tone shifts
    const fxs = (mirror ? bw - fx : fx) * sx;
    c.drawImage(o, x - fxs, ry + sink - dh + 3 * sx, dw, dh);
    if (w > 2) { const [r0, g0, b0] = gd.match(/\d+/g).map(Number), rr = rngL(Math.round(x * 7 + ry));      // the ash drifted over its roots: a few soft overlapping blobs, no edge
      for (let i = 0; i < 4; i++) { const cx = x + (rr() - .5) * w * 1.4, mw = w * (.5 + rr() * .5) + 2, mh = Math.max(1, w * (.12 + rr() * .1)), cy = ry + mh * .2, mg = c.createRadialGradient(cx, cy, 0, cx, cy, mw);
        mg.addColorStop(0, `rgba(${r0},${g0},${b0},.75)`); mg.addColorStop(1, `rgba(${r0},${g0},${b0},0)`);
        c.save(); c.fillStyle = mg; c.translate(cx, cy); c.scale(1, mh / mw); c.beginPath(); c.arc(0, 0, mw, 0, 7); c.translate(-cx, -cy); c.fill(); c.restore(); } }
  }
  // the hillside's colour key (owner: "now that we are up close on hillside i don't think the light pink works"; two agents' proposals; the owner chose B,
  // "go with B, tint him grey and soften the rust"): pale warm ash, charred trunks, a smoke-grey haze, the rose taken out of the sky too, browner burned
  // soil low down, cooler slate foothills, one soft rust band where the road is cut; the far light's gold the only warm-bright thing
  /* build 427 (owner: "everything's kind of brown"; a colour reviewer's middle way, after a blue-grey read as snow): the slope and trunks a neutral ash grey, the near banks char, the road a step dimmer so the far light stays the one warm-bright thing */
  const PAL_B = { ground: ['#9a948a', '#7f786f', '#564c40'],      /* build 412 (owner: "the light ground underneath the burnt trees looks a little funny"; the art director's brief): darker and cooler, the rust glow above the road gone */ trunk: ['#8f8a83', '#514b47', '#231f1e'], haze: [189, 182, 170, .55], slate: 'rgba(110,106,100,.5)', sky: .45, cut: 'rgba(111,97,82,.45)', road: ['#9c968c', '#7d766e'], below: '#38332f', bits: [58, 50, 48] };
  const PD = () => PAL_B;
  const hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const ramp = (hs, t) => { const k = clamp(t) * (hs.length - 1), i = Math.min(hs.length - 2, Math.floor(k)), f = k - i, a = hexRgb(hs[i]), b = hexRgb(hs[i + 1]); return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * f)).join(',')})`; };
  // THE RIDE'S STRETCHES (owner, Dec 10: "bike ride needs to be about 10 times longer - can use repeatability game setup", the escape
  // from a glacier outburst down Paradise road, then "sounds great, let's go"): the ride runs through several places, one leg of the
  // switchbacks each, joined at a hairpin by a short dissolve. Each is painted by paintDown with its own look: whether the mountain
  // stands behind (only on the first: after that it is behind the hillside, its plume still rising over everything), whether the far
  // light shows ahead (only on the last), whether Paradise's meadow begins it (only the first), and its own seed so no two look alike.
  const LOOK = { d1: { mt: 1, light: 0, meadow: 1, seed: 0 }, d2: { mt: 0, light: 0, meadow: 0, seed: 401 }, down: { mt: 0, light: 1, meadow: 0, seed: 0 }, south: {} };
  
  const rngOuter = rngL;
  function paintDown(part, W, mode = 'down') {
    const up = mode === 'south', S = LOOK[mode] || {}, rngL = sd => rngOuter(sd + (S.seed || 0)); TRUNK_WARM = !up;      // the walk UP to Paradise: the mountain ahead on the right, close and high; the meadow and the shelter at the END
    const EXT = !up && part === 'near' ? NEAR_EXT : 0;      // build 433: the ride's near hillside painted NEAR_EXT taller, above the top of the picture, so it can be slid down to follow the road (nearSlices)
    const H = VH, cv = document.createElement('canvas'); cv.width = Math.ceil(W * BAKE_K); cv.height = Math.ceil((H + EXT) * BAKE_K);
    const c = cv.getContext('2d'); c.scale(BAKE_K, BAKE_K); c.translate(0, EXT); const HOR = H * .70;
    function soft(fn, k) { const o = document.createElement('canvas'); o.width = Math.ceil(W / k); o.height = Math.ceil(H / k); const q = o.getContext('2d'); q.scale(1 / k, 1 / k); fn(q); c.save(); c.imageSmoothingQuality = 'high'; c.drawImage(o, 0, 0, W, H); c.restore(); }
    const fill = (fy, col, x0 = -4, x1 = W + 4) => { c.fillStyle = col; c.beginPath(); c.moveTo(x0, H); for (let x = x0; x <= x1; x += 2) c.lineTo(x, fy(x)); c.lineTo(x1, H); c.closePath(); c.fill(); };
    const mist = (y, h, a) => { const g = c.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, 'rgba(196,176,150,0)'); g.addColorStop(.55, `rgba(196,176,150,${a})`); g.addColorStop(1, 'rgba(196,176,150,0)'); c.fillStyle = g; c.fillRect(0, y - h, W, h * 2); };
    function snags(fy, n, h, w, col, seed, dens) {      // standing burned trunks, each its own kind: a bare spike, one snapped off, one with stubs of branches, a forked top
      const r = rngL(seed); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
      for (let i = 0; i < n; i++) { const x = r() * W; if (r() > dens(x)) continue; const y = fy(x) + r() * h * .5 + 1, kind = r(), hh = h * (.4 + r() * .9) * (kind > .5 && kind < .75 ? .55 : 1), ww = w * (.6 + r() * .9), lean = (r() - .5) * (r() < .15 ? .5 : .14);
        const tx = x + lean * hh, ty = y - hh;
        if (kind > .5 && kind < .75) {      // snapped off: a ragged top, one side higher
          const d = hh * (.08 + r() * .15), tw = ww * (.45 + r() * .2); c.beginPath(); c.moveTo(x - ww / 2, y); c.lineTo(tx - tw / 2, ty + d); c.lineTo(tx - tw * .1, ty + d * .4); c.lineTo(tx + tw * .05, ty); c.lineTo(tx + tw / 2, ty + d * 1.2); c.lineTo(x + ww / 2, y); c.closePath(); c.fill(); continue; }
        c.beginPath(); c.moveTo(x - ww / 2, y); c.lineTo(tx - ww * .1, ty); c.lineTo(tx + ww * .1, ty); c.lineTo(x + ww / 2, y); c.closePath(); c.fill();
        if (kind >= .75 && kind < .93) { c.lineWidth = Math.max(.5, ww * .3); const nb = 2 + Math.floor(r() * 3);      // stubs of branches, drooping
          for (let k = 0; k < nb; k++) { const f = .35 + r() * .55, bx = x + (tx - x) * f, by = y - hh * f, side = r() < .5 ? -1 : 1, len = hh * (.06 + r() * .1) * (1.2 - f * .6); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + side * len, by + len * (.1 + r() * .5)); c.stroke(); } }
        if (kind >= .93) { c.lineWidth = Math.max(.5, ww * .35); const f = .7 + r() * .15, bx = x + (tx - x) * f, by = y - hh * f;      // a forked top
          c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + hh * .1 * (r() < .5 ? -1 : 1), by - hh * (.2 + r() * .12)); c.stroke(); }
      }
    }
    let g;
    if (part === 'far') {
      g = c.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#2b2b34'); g.addColorStop(.3, '#3e4150'); g.addColorStop(.62, '#7a746f'); g.addColorStop(.86, '#b3a087'); g.addColorStop(1, '#cdb08c');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      const LX = up || S.light === 0 ? -9999 : W - 150, LY = H * .30;      // walking up toward the mountain the far light is hidden behind it      // the far light, low over the foothills ahead: off the screen at the start, in view near the end
      g = c.createRadialGradient(LX, LY, 0, LX, LY, 300); g.addColorStop(0, 'rgba(255,246,232,.8)'); g.addColorStop(.12, 'rgba(250,228,205,.38)'); g.addColorStop(.45, 'rgba(235,190,160,.13)'); g.addColorStop(1, 'rgba(233,183,96,0)'); c.fillStyle = g; c.fillRect(0, 0, W, HOR + 2);
      soft(q => { const r = rngL(13);
        for (let i = 0; i < 16 * W / 960; i++) { const x = r() * W * 1.2 - 60, y = 20 + r() * 90, rx = 110 + r() * 180, ry = 10 + r() * 14; q.fillStyle = `rgba(62,60,68,${.12 + r() * .16})`; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); }
        for (let i = 0; i < 10 * W / 960; i++) { const x = r() * W, y = 150 + r() * 70, rx = 80 + r() * 120, ry = 5 + r() * 6; q.fillStyle = `rgba(200,172,134,${.10 + r() * .12})`; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); } }, 6);
      // the mountain, seen from below its south side: the same traced outline as the road east's, much larger, its summit high at the left
      if (S.mt !== 0) {
      const PTS = [[-60, 125], [200, 118], [290, 95], [330, 82], [372, 66], [395, 46], [420, 34], [445, 25], [455, 22], [470, 24], [500, 40], [530, 55], [560, 74], [590, 87], [620, 92], [640, 92], [660, 100], [700, 105], [740, 108], [830, 114], [1000, 122]];
      const MX = up ? W - 230 : 300, KX = up ? 3.3 : 2.3, Y0 = up ? H * .03 : H * .12, KY = up ? 3.1 : 2.25;      // up: at Paradise it towers over the shelter      // broad and massive, as Rainier is: its height not stretched
      const mt = x => { const px = (x - MX) / KX + 455; let i = 0; while (i < PTS.length - 2 && PTS[i + 1][0] < px) i++; const [xa, ya] = PTS[i], [xb, yb] = PTS[i + 1], t = clamp((px - xa) / (xb - xa)), u = (1 - Math.cos(t * Math.PI)) / 2;
        const sm = (a, b, v) => { const q = clamp((v - a) / (b - a)); return q * q * (3 - 2 * q); };
        let py = ya + (yb - ya) * u; { const cut = 30 + (px - 425) * .03 + 11 * sm(433, 450, px) * (1 - sm(478, 492, px)) + 7 * sm(476, 492, px), k = 10; py = (py + cut + Math.sqrt((py - cut) * (py - cut) + k * k)) / 2; }      // the blown-out top (as the road east's)
        return Math.min(HOR, Y0 + (py - 22) * KY + (nB(x * .09) - .5) * 3 + (nC(x * .3) - .5) * 1.6); };
      g = c.createLinearGradient(0, Y0, 0, HOR); g.addColorStop(0, '#bfb4a4'); g.addColorStop(.5, '#bcb1a1'); g.addColorStop(1, '#b7ac9b');
      fill(mt, g);
      c.save(); c.beginPath(); c.moveTo(-4, H); for (let x = -4; x <= W + 4; x += 2) c.lineTo(x, mt(x)); c.lineTo(W + 4, H); c.closePath(); c.clip();
      g = c.createLinearGradient(MX - 300, 0, MX + 500, 0); g.addColorStop(0, 'rgba(70,72,92,.5)'); g.addColorStop(1, 'rgba(70,72,92,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.restore();
      soft(q => { const r = rngL(5), CX = MX + 12 * KX, CY = Y0 + 14 * KY;      // the steam off the broken top, bending away left with the wind
        for (let i = 0; i < 140; i++) { const t = Math.pow(r(), .8), x = CX - Math.pow(Math.max(0, t - .3), 1.6) * 700 + (r() - .5) * 14 * t, y = CY - Math.min(t, .5) * 120 - Math.max(0, t - .5) * 20, rad = (12 + t * 70) * (.6 + r() * .7);
          q.fillStyle = `rgba(184,176,163,${(.14 - t * .1) * (.6 + r() * .8)})`; q.beginPath(); q.ellipse(x + (r() - .5) * rad, y + (r() - .5) * rad * .5, rad * 1.2, rad * .8, 0, 0, 7); q.fill(); } }, 5);
      }
      if (PD().sky && !up) { c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${PD().sky})`; c.fillRect(0, 0, W, H); c.restore(); }      // B: the rose taken out of the sky
      return cv;
    }
    if (part === 'mid') {      // across the valley (the owner's topographic map: the Nisqually's channel, the Tatoosh peaks over it): a steep wall
      // of burned forest close behind the road, jagged peaks on its crest; open at the valley's head so the mountain shows; the river at its foot
      const open = S.mt === 0 ? () => 1 : x => sstep(260, 760, x), jag = x => Math.pow(Math.abs(nF(x * .05 + 3) - .5) * 2, 1.4) * 26 + (nE(x * .2) - .5) * 4;
      const peaks = x => { let h = 0; for (const [px, ph, pw] of [[900, 48, 55], [1330, 52, 50]]) h = Math.max(h, ph * Math.max(0, 1 - Math.abs(x - px) / pw) * (.8 + .2 * nF(x * .3))); return h; };
      const C1 = x => H * .62 + (H * .35 + (nD(x * .003 + 41) - .5) * 40 - jag(x) - peaks(x) + H * .16 * sstep(W - 420, W - 60, x) - H * .62) * open(x);      // lower again where the valley opens toward Longmire      // the far side's crest (the Tatoosh side)
      const C2 = x => H * .64 + (H * .47 + (nE(x * .004 + 7) - .5) * 34 - jag(x + 300) * .5 - H * .64) * sstep(180, 600, x);      // a nearer spur, lower and darker
      mist(H * .56, H * .07, .3);
      g = c.createLinearGradient(0, H * .15, 0, H * .5); g.addColorStop(0, '#8b8f9c'); g.addColorStop(1, '#808592'); fill(C1, g);      // far off, in the haze
      // the rolling burnt hills in front of it: they hide the far peaks most of the way; one shows through now and then, over a saddle
      const ridge = (base, amp, fq, seed, col, edge, es, from) => { const f = x => H * .64 + (H * base + (nD(x * fq + seed) - .5) * amp + (nF(x * fq * 4 + seed) - .5) * amp * .18 + H * .2 * sstep(W - 520, W - 80, x) - H * .64) * sstep(from, from + 380, x);
        mist(H * base + 10, H * .045, .34); fill(f, col); snags(x => f(x) + 1, 4200 * W / 1500, 5, .6, edge, es, x => .25 + .5 * nE(x * .01 + es)); return f; };      // a soft, broken edge of trees, thicker in places
      ridge(.23, 40, .0026, 11, '#8b8f9c', 'rgba(124,128,142,.45)', 626, 260);      // far folds high up, seen through the hillside's shallow gaps
      ridge(.26, 46, .003, 47, '#7d808c', 'rgba(104,107,116,.5)', 627, 240);
      ridge(.29, 50, .0034, 67, '#797b83', 'rgba(101,103,109,.5)', 628, 230);
      if (!up) mist(H * .27, H * .09, .3);      // build 458 (the art director's review): the far folds seen through the hillside's saddles lifted paler into the haze, so the dips read as distance
      const RH = x => H * .62 + (H * .315 + (nD(x * .0025 + 71) - .5) * 80 + (nE(x * .009 + 13) - .5) * 14 + H * .16 * sstep(W - 420, W - 60, x) - H * .62) * open(x);
      mist(H * .40, H * .06, .3);
      g = c.createLinearGradient(0, H * .25, 0, H * .7); g.addColorStop(0, '#7c7d82'); g.addColorStop(1, '#696a6e'); fill(RH, g);
      snags(x => RH(x) + 1, 5200 * W / 1500, 4, .55, 'rgba(81,80,81,.75)', 615, () => .9);      // the burned forest's fine edge along their crest
      // more foothills, each nearer, lower and a shade darker, mist lying between them (owner: "needs some more layers of foothills")
      ridge(.345, 60, .0032, 23, '#7b7776', 'rgba(101,98,97,.55)', 621, 220);      // many folds of foothills, each a shade nearer and darker (owner: "need many more foothills in gaps")
      ridge(.385, 90, .0028, 91, '#76726d', 'rgba(98,94,90,.6)', 616, 200);
      ridge(.41, 55, .0041, 61, '#746f6a', 'rgba(95,91,87,.6)', 622, 190);
      ridge(.44, 50, .0052, 37, '#716c67', 'rgba(91,87,83,.6)', 617, 160);
      ridge(.465, 44, .0047, 83, '#6f6964', 'rgba(89,85,81,.6)', 623, 150);
      { const r = rngL(613); c.fillStyle = 'rgba(88,83,79,.28)';      // the burned forest on its face: fine standing trunks, thicker lower down
        for (let i = 0; i < 4000 * W / 1500; i++) { const x = r() * W, top = C1(x), y = top + 4 + Math.pow(r(), .7) * (H * .69 - top); if (y > H * .69 || r() > .35 + .65 * (y - top) / (H * .69 - top + 1)) continue; c.fillRect(x, y - 2 - r() * 3, .7, 2 + r() * 3); } }
      mist(H * .52, H * .05, .25);
      mist(H * .48, H * .04, .3);
      fill(C2, '#6d6761');
      { const r = rngL(614); c.fillStyle = 'rgba(71,67,63,.4)'; for (let i = 0; i < 2600 * W / 1500; i++) { const x = r() * W, top = C2(x), y = top + 3 + r() * (H * .7 - top); if (y > H * .7) continue; c.fillRect(x, y - 3 - r() * 4, .8, 3 + r() * 4); } }
      ridge(.51, 40, .0055, 29, '#6a635e', 'rgba(85,79,75,.62)', 624, 130);
      ridge(.535, 36, .006, 71, '#67605b', 'rgba(83,77,73,.62)', 625, 125);
      ridge(.56, 46, .005, 53, '#665f59', 'rgba(82,76,71,.65)', 618, 120);      // the last fold before the river, nearest and darkest
      mist(H * .66, H * .05, .45);
      // the river far down at the wall's foot: a pale grey braid catching the last light
      soft(q => { for (let x = 0; x <= W; x += 3) { const seen = nE(x * .006 + 11); if (seen < .45) continue; const a = Math.min(1, (seen - .45) * 4) * .5, y = H * .695 + (nD(x * .008 + 5) - .5) * 10;
        q.fillStyle = `rgba(214,198,196,${a})`; q.fillRect(x, y, 3.2, 1.6 + nF(x * .05) * 1.4); } }, 1.5);      // seen in pieces between the trees, softly
      c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = PD().slate; c.fillRect(0, 0, W, H); c.restore();      // the foothills cooler, slate, apart from the warm ash slope
      return cv;
    }
    // near: our side of the valley falling away below the road; the tops of burned trees rise from below it; at the start Paradise's
    // high meadow, grey with ash and nearly bare
    const F3 = x => H * .715 + (1 - sstep(0, W * .2, x)) * -H * .05 - 10 * nE(x * .003 + 5) - 4 * nF(x * .02);
    const forest = x => up ? 1 - sstep(W * .7, W * .9, x) : S.meadow === 0 ? 1 : sstep(W * .08, W * .3, x);
    g = c.createLinearGradient(0, H * .65, 0, H); g.addColorStop(0, '#57504a'); g.addColorStop(1, '#3b3430'); fill(F3, g);
    if (up) { g = c.createLinearGradient(W * .75, 0, W, 0); g.addColorStop(0, 'rgba(160,144,146,0)'); g.addColorStop(1, 'rgba(160,144,146,.55)'); c.fillStyle = g; c.fillRect(W * .75, H * .6, W * .25, H * .4); }
    else if (S.meadow !== 0) { g = c.createLinearGradient(0, 0, W * .25, 0); g.addColorStop(0, 'rgba(160,144,146,.55)'); g.addColorStop(1, 'rgba(160,144,146,0)'); c.fillStyle = g; c.fillRect(0, H * .6, W * .25, H * .4); }      // the meadow's ash
    snags(x => F3(x) + 30, 650 * W / 960, 60, 1.8, '#2c2826', 641, x => .03 + .9 * forest(x) * Math.pow(nD(x * .012 + 2), 2.2) * 1.6);      // clumps and gaps, not a comb
    snags(x => F3(x) + 50, 260 * W / 960, 90, 2.6, '#30252a', 642, x => .02 + .6 * forest(x) * nE(x * .008 + 4));
    // THE HILLSIDE ABOVE THE ROAD (owner, Dec 9, with a photograph of a burned slope above a road: "we are mostly seeing burnt out trees
    // going up slope away from us and completely covering the sky (we are beneath elevation of hills) with no long views ... but every
    // now and then hill dips down we get a peek of the scenery"): the road is cut into the slope; above it the burned ground climbs out
    // of the top of the picture, open and stumped low down, tall bare trunks higher up, hazier the further up the slope; a few dips in
    // it show the valley, the mountain and, near the end, the far light. At the start (Paradise's meadow) it is not there yet.
    {
      const DIPS = up ? [[560, H * .2, 720], [1250, H * .22, 680]] : mode === 'down' ? [[900, H * .12, 700], [2300, H * .13, 760]] : (() => { const q = rngL(77), o = []; for (let x = 600 + q() * 300; x < W - 500; x += 1500 + q() * 900) o.push([x, H * (.10 + q() * .03), 650 + q() * 150]); return o; })();      /* build 412 (owner: "The up and down is too dramatic. It doesn't look like a natural hill"): shallow, broad saddles */      // each a saddle: round-bottomed, closing again soon      // [x on this layer, lowest point, half width]
      // the ridge stays calm, just above the top of the picture; each gap is broad, level along its floor, with gentle shoulders
      const start = sstep(330, 620, 0), T = x => { const crest = (up ? H * .1 : mode === 'down' ? -50 : -140) + 12 * nD(x * .0018 + 17);      /* build 560 (owner: "the hill ends abruptly", "a bit too steep up and down"): on the walk up its crest is a real ridge inside the picture, not cut flat by the picture's top when the camera draws back, and its saddles broad and shallow */ let y = crest; for (const [dx, lo, w] of DIPS) { const u = Math.abs(x - dx) / (up ? w : x > dx ? w * .7 : w * 1.25), e = u >= 1 ? 0 : (1 + Math.cos(u * Math.PI)) / 2;      /* the downhill (right) side of a saddle steeper than its uphill side */ y = Math.max(y, crest + (lo - crest) * e); }
        const meadow = up ? sstep(W - 1150, W - 520, x) : S.meadow === 0 ? 0 : 1 - sstep(260, 520, x); y = y + (H * .66 - y) * meadow; return y + ((nE(x * .02 + 3) - .5) * 10 + (nF(x * .01 + 9) - .5) * 6) * (y > 0 ? 1 : 0); };
      g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, PD().ground[0]); g.addColorStop(.55, PD().ground[1]); g.addColorStop(1, PD().ground[2]); fill(T, g);      // ash, lightest high up toward the ridge's glow
      if (!up) { c.save(); c.beginPath(); c.moveTo(-4, H); for (let x = -4; x <= W + 4; x += 4) c.lineTo(x, T(x)); c.lineTo(W + 4, H); c.closePath(); c.clip();      // build 412: a few soft streaks of drifted ash and erosion along the contour, so the slope has a surface
        for (const [y0, hh, col, al, sd] of [[GY * .38, 22, '40,32,30', .05, 3], [GY * .56, 28, '200,192,188', .05, 7], [GY * .74, 18, '40,32,30', .06, 11]]) for (const [f0, f1, k] of [[-1, -.5, .35], [-.5, .5, 1], [.5, 1, .35]]) {      // each streak three soft bands that follow it
          const Y = x => y0 + (nD(x * .004 + sd) - .5) * 40; c.fillStyle = `rgba(${col},${al * k})`; c.beginPath();
          for (let x = 0; x <= W; x += 12) c.lineTo(x, Y(x) + hh * f0 * (.6 + .4 * nE(x * .01 + sd))); for (let x = W; x >= 0; x -= 12) c.lineTo(x, Y(x) + hh * f1 * (.6 + .4 * nE(x * .01 + sd))); c.closePath(); c.fill(); }
        c.restore(); const cr = rngL(955); c.fillStyle = ramp(PD().ground, .05);      // the crest broken by a sparse comb of far snags
        for (let x = 0; x < W; x += 3 + cr() * 9) { const ty = T(x); if (ty < 2) continue; c.fillRect(x, ty - 6 - cr() * 14, .8 + cr() * 1.2, 22); } }
      const r = rngL(951), trunks = [], LOW = GY - (up ? 72 : 112);      /* build 429 (owner: "Even steeper and trees get much denser going up but not much thinner"; "Like a real forest"; "think more uniformly at top"): on the ride the slope is steep, so the trunks shrink little up it (t from .65), stand closer together higher up, thinning evenly near the top, and the ridge sits above the picture (crest -140) */      // trunks stand from high up the slope down to just above the road
      for (let i = 0; i < (up ? 1100 : 1900 * (LOW + EXT + 10) / (LOW + 10)) * W / 2600; i++) { const x = r() * W, top = T(x); if (top > GY - 140) continue; const y0 = Math.max(top + 8, -10 - EXT), ry = y0 + Math.pow(r(), up ? .8 : 1.4) * (LOW - y0);
        const t = clamp(ry / LOW); if (up && r() < .82 * TLINE(x)) continue;      /* owner: "at the top where shelter is we are almost at tree line, so just a few scraggly burnt trees here" */
        if (up ? r() > 1.15 - t * t * 1.05 : r() > (.62 - .2 * t) * (.18 + .62 * clamp(nD(x * .0009 + 57)))) continue;      /* build 434 (owner: "it's density of trees"): on the ride the forest thicker along some stretches, thinner along others */      // fewer the nearer, as their size grows (perspective)
        if (top > 0 && r() < .2 * clamp(top / (H * .4))) continue;      // thin in the gaps, so the foothills show between the trunks
        trunks.push([x, ry, r(), r(), r(), r()]); }
      // fallen trunks lying across the slope, at a slant, each at its own depth; one that a nearer standing trunk would cross is left out (no crosses)
      const logs = [], lr = rngL(953);
      for (let i = 0; i < 0 * 260 * W / 2600; i++) { const x = lr() * W, top = T(x);      /* none (owner, Dec 10: "remove all the debris on the ground - it doesn't add") */ if (top > GY - 160) continue; const y0 = Math.max(top + 20, 10), y = y0 + Math.pow(lr(), .7) * (GY - 110 - y0), t = clamp(y / LOW), p = Math.pow(t, 2.4);
        const len = (26 + lr() * 60) * (.35 + p * .9), ang = (lr() < .5 ? -1 : 1) * (.14 + lr() * .26), dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2;
        if (trunks.some(([tx, ty]) => ty > y - 4 && Math.abs(tx - x) < Math.abs(dx) + 6) || logs.some(([lx, ly, , ldx]) => Math.abs(lx - x) < Math.abs(ldx) + Math.abs(dx) + 8 && Math.abs(ly - y) < 22)) continue;      // never across a nearer trunk or another log
        logs.push([x, y, -1, dx, dy, .6 + p * 10 * (.6 + lr() * .5), t]); }
      trunks.sort((a, b) => a[1] - b[1]);
      const items = [...trunks, ...logs].sort((a, b) => a[1] - b[1]);
      for (const it of items) {
        if (it[2] === -1 && pics().trunks.complete && pics().trunks.naturalWidth) { const [x, y, , dx, dy, lw, t] = it;      // a painted trunk's middle, laid on its side
          const [bx, by, bw, bh, fx, body] = TRUNKS[Math.floor((x * .37 + y) % TRUNKS.length)], len = Math.hypot(dx, dy) * 2, k = lw / body, seg = Math.min(bh * .5, len / k);
          const S = BAKE_K, o = document.createElement('canvas'); o.width = Math.max(1, Math.ceil(len * S)); o.height = Math.max(1, Math.ceil(bw * k * S)); const q = o.getContext('2d');
          q.translate(0, o.height / 2); q.rotate(-Math.PI / 2); q.drawImage(pics().trunks, bx, by + bh * .35, bw, seg, -o.height / 2, 0, o.height, o.width);
          q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .82 - .72 * t; q.fillStyle = ramp(PD().trunk, t); q.fillRect(0, 0, o.width, o.height);
          c.save(); c.translate(x, y); c.rotate(Math.atan2(dy, dx)); c.drawImage(o, -len / 2, -o.height / S / 2, len, o.height / S); c.restore(); continue; }
        if (it[2] === -1) { const [x, y, , dx, dy, lw, t] = it; c.strokeStyle = `rgb(${Math.round(150 - t * 98)},${Math.round(128 - t * 90)},${Math.round(134 - t * 90)})`; c.lineCap = 'round'; c.lineWidth = lw;
          c.beginPath(); c.moveTo(x - dx, y - dy); c.lineTo(x + dx, y + dy); c.stroke();
          c.strokeStyle = 'rgba(170,150,152,.22)'; c.lineWidth = Math.max(.5, lw * .25); c.beginPath(); c.moveTo(x - dx, y - dy - lw * .3); c.lineTo(x + dx, y + dy - lw * .3); c.stroke(); continue; }      // its upper side catches a little light
        const [x, ry, a1, a2, a3, a4] = it;
        // perspective: thin and pale far up the slope, thick and dark near the road (owner: "trunks should start thick and then thin as ground goes up")
        const t0 = clamp(ry / LOW), t = up ? t0 : .65 + .35 * t0, p = Math.pow(t, 2.4), col = ramp(PD().trunk, up ? t0 : .3 + .7 * t0), w = (.5 + p * 13 * (.7 + a1 * .6)) * (up ? 1 - .12 * TLINE(x) : 1), lean = (a2 - .5) * .06;
        // each tree its true height for its distance: the far foothills show between the bare trunks, as through a burned forest
        const tl = up ? TLINE(x) : 0, snapped = a3 < .2 + .75 * tl, h = Math.min(snapped ? (50 + a4 * 160) * (1 + p * 2) : (40 + 1150 * p) * (.75 + a4 * .5), ry + 80 + EXT) * (1 - .72 * tl), tx = x + lean * h, ty = ry - h; if (h < 12) continue;
        if (w >= 1.5) { const L2 = Math.min(h * .25, 140), sp = shadowPic();      // build 412: its shadow (one picture drawn once, stamped to size): a soft contact pool at the foot, and a cast shadow falling LEFT, away from the low light ahead
          const kx = L2 * 1.25 / 160, ky = w / 20; c.save(); c.translate(x, ry); c.rotate(SHADOW_UP); c.drawImage(sp, -160 * kx, -24 * ky, 184 * kx, 48 * ky); c.restore(); }      /* build 415 (owner: "the shadows should be sort of going almost diagonal, kind of up the hillside"): the slope climbs away from us, so a shadow thrown left by the low light on the right runs up it, diagonally up and left on the screen */
        const TA = pics().trunks;
        if (TA.complete && TA.naturalWidth) { DOWN_TRUNKED = true;      // the painted trunks: their own bark, breaks and stubs; toned flatter and paler the further up the slope
          stampTrunk(c, x, ry, w * 1.15, h, Math.floor(((a1 * 7 + a4 * 13) % 1) * TRUNKS.length), a2 < .5, col, .82 - .72 * t); continue; }
        const topW = w * (.22 + p * .5);      // a near trunk tapers little before it leaves the picture
        c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x - w / 2 - p * 2, ry + 2); c.lineTo(x - w / 2, ry - 4 * p); c.lineTo(tx - topW / 2, ty); c.lineTo(tx + topW / 2, ty); c.lineTo(x + w / 2, ry - 4 * p); c.lineTo(x + w / 2 + p * 2, ry + 2); c.closePath(); c.fill();
        if (a4 > .5) { c.lineWidth = Math.max(.4, w * .18); const nb = 2 + Math.floor(a1 * 4); for (let k = 0; k < nb; k++) { const f = .35 + ((k * .37 + a2) % 1) * .6, bx = x + (tx - x) * f, by = ry - h * f, side = (k + Math.floor(a3 * 10)) % 2 ? 1 : -1, len = 4 + w * 2.2 * ((a1 + k * .3) % 1); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + side * len, by + len * .35); c.stroke(); } }
      }
      // low on the slope, the open burned ground just above the road: stumps, a few fallen trunks lying across it, stones
      { const q = rngL(952); for (let i = 0; i < 0 * 90 * W / 2600; i++) {      /* none (owner: "remove all the debris on the ground") */ const x = q() * W; if (T(x) > GY - 160) continue; const y = GY - 40 - q() * 70, k = q();
          if (k < .55) { q(); q(); if (!(pics().trunks.complete && pics().trunks.naturalWidth)) { c.fillStyle = `rgb(${PD().bits})`; c.fillRect(x, y - 8, 4, 8); } }      // stumps only without the painted trunks (the boxes looked crude beside them)
          else if (k < .8) { c.strokeStyle = `rgba(${PD().bits},.85)`; c.lineWidth = 2 + q() * 2; const len = 18 + q() * 34, d = q() < .5 ? 1 : -1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + d * len, y + len * (.12 + q() * .2)); c.stroke(); }
          else { c.fillStyle = `rgba(${PD().bits},.8)`; c.beginPath(); c.ellipse(x, y, 4 + q() * 6, 2 + q() * 3, 0, Math.PI, 0); c.fill(); } } }
      // haze up the slope: the further up, the paler, so he reads dark against it
      { const [hr, hg, hb, ha0] = PD().haze, ha = up ? ha0 : ha0 * .35; g = c.createLinearGradient(0, 0, 0, GY - 60);      /* build 430: on the ride a third of the haze is baked; the rest is the smoke drawn over it, thinning as he rides down (drawSmoke) */ g.addColorStop(0, `rgba(${hr},${hg},${hb},${ha})`); g.addColorStop(.6, `rgba(${hr},${hg},${hb},${ha * .4})`); g.addColorStop(1, `rgba(${hr},${hg},${hb},0)`); }
      c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = g; c.fillRect(0, -EXT, W, GY + EXT); c.restore();      // over the slope and every trunk, the gaps' trunks too, never over the view
    }
    if (up) { const gm = c.createLinearGradient(0, GY - 60, 0, GY + 8); gm.addColorStop(0, 'rgba(190,182,178,0)'); gm.addColorStop(.55, 'rgba(190,182,178,.4)'); gm.addColorStop(1, 'rgba(190,182,178,0)'); c.fillStyle = gm; c.fillRect(0, GY - 60, W, 68); }      /* build 412: cool ash mist behind him, not the peach band */
    if (up && part === 'near') { const gd = c.createLinearGradient(0, 0, 0, GY - 40); gd.addColorStop(0, 'rgba(58,62,76,.34)'); gd.addColorStop(.6, 'rgba(62,64,74,.22)'); gd.addColorStop(1, 'rgba(66,66,72,.04)');      // build 566 (owner: "Yes please do" to letting the lodge be the focus): the burned hillside on the walk up a step darker and cooler, pushed back behind the lodge; least at the ground he walks on
      c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = gd; c.fillRect(0, 0, W, GY - 40); c.restore(); }
    return cv;
  }
  // ---------- THE RIDE DOWN (build 292; s18: "hold to go, let go to slow ... a smooth line can hide loose ash: a spill ... on the
  // last rise he walks it up"). The bicycle is ONE clean painting (sources/level3/bike/cut-ride-bike.py): its frame still, the inside
  // of its wheels turned in code by the distance it rolls, its pitch and bob from the stones under each tyre. His four clips (the
  // owner's yes, Dec 9: pilgrim-bike-ride, -mount, -push, -spill, sources/figures/recipes/) are drawn over it at their own place on
  // it (BIKE.packs: each pack's corner on the painting, found by matching its first picture with the clip's first frame), at their
  // own speed (12 pictures a second), never sped up. Ride: 0..35 pedalling (one turn of the cranks 20..35), 36..59 coasting, 60..71
  // rising onto the pedals, 72..95 standing over stones. Mount: 0 beside it, book in hand; 24 beside it, hands on the grips (the
  // spill's and the push's first picture); 64 astride, a boot down (stopped); 95 seated (the ride's first picture). Push: 0..32
  // setting off, 33..52 one whole stride, feet together at 40 and 50. Spill: 0..12 rolling, 12..18 the tip (under a puff of ash),
  // 18..57 down, 57..63 the bicycle lifted, 95 beside it, hands on the grips. The dirt bike's clips are not made: it still veils.
  const BIKE = { w: 542, h: 330, hubs: [[106.7, 222.5], [435.1, 222.5]], r: 86.7, tyre: 103.1, foot: 327.4, ax: 213.1,
    packs: { ride: [-214.9, -378.2], race: [-214.9, -378.2], mount: [-326.9, -370.1], push: [-184.9, -388.1], spill: [-390.8, -354.1] } };
  const BK = CHR_K / 2;      // the painting's px to the game's (2 to a pack px)
  const BP = { ride: [], mount: [], push: [], spill: [], race: [] }, BM = { ride: { ax: 216, ground: 351 }, mount: { ax: 260, ground: 351 }, push: { ax: 217, ground: 351 }, spill: { ax: 303, ground: 351 }, race: { ax: 216, ground: 351 } };
  // THE MOTOCROSS BIKE (owner, Dec 17 2026: "Yeah, let's do a dirt bike"; chose the motocross bike, size B; "Yeah let's do it" to cutting
  // it in): ONE colour clip of him and the bike together on magenta (sources/level3/motocross/, recipe pilgrim-mx): 0..17 the Bible tucked
  // away and a step up, 18..44 swinging on, a kick-start, seated; 48..72 riding, leaning forward; 74..84 sitting up, the near boot down;
  // 86..95 the boot up and leaning into the ride. The bike is in every picture (held still to the clip's first frame, its 18% zoom undone);
  // only its spokes are drawn, in code, behind the picture, turned by the distance it rolls. The exhaust and the engine are in code. No
  // walking it: in the loose ash he stalls, a boot down, and paddles it back to the stones; the last rise he rides up.
  let MOTO = true; const MXP = [], MXM = { ax: 235, ground: 318, frames: 96 };
  const MX = { foot: 312.5, front: [389.4, 262.2, 38.1, 9], rear0: [192, 262.9, 34.2, 8], rear1: [177, 264.2, 34.2, 8] };      // pack px: hub x, y, spoke length, hub radius
  const mxRear = f => { const t = sstep(31, 42, f); return MX.rear0.map((v, i) => v + (MX.rear1[i] - v) * t); };
  const MXREF = f => (RS().rear(f)[0] + RS().front()[0]) / 2;      // the picture's point that sits on P.x: halfway between the hubs
  // THE HARDTAIL (build 586, owner: "Ok let's do another one for 56 cents ... can we get three or four animations in one go?", "Cut it in"): the
  // bicycle answer rides it, in colour like the motocross: ONE paid clip of him and the hardtail on magenta (sources/level3/bikes2/mtb-alone/,
  // video-ht.py, recipe pilgrim-ht), held still by track.py and its spokes taken out by ht-prep.py; 0..39 the Bible away, a step up and on;
  // 44..56 one pedal stroke; 52..62 sitting up, the near foot down; 73..85 the foot up, pushing off. No engine, no exhaust. Riding fast he
  // COASTS with the pedals level (48), as a rider does downhill; slower he pedals (44..56, the stroke crossfaded back to its top).
  let HT = false; const HTP = [], HTM = { ax: 235, ground: 318, frames: 96 };
  const HT_STROKE = 13;      /* the hardtail's stroke is the whole 44..56 again (build 672: the owner meant the MOTORBIKE's kick, so build 671's shortening was undone) */
  const HTG = { foot: 313.5, front: [373.8, 257.4, 47, 5], rear: [185.4, 257.4, 47, 5] };      // pack px: hub x, y, spoke length, hub radius
  const RIDES = {
    mx: { k: 'mx', pack: MXP, meta: MXM, foot: MX.foot, front: () => MX.front, rear: mxRear, tyre: 50.2, spokes: 18, ink: 'rgba(52,47,46,.75)', on: [0, 45], seatOn: [36, 45], toDown: [76, 84], down: 84, brake: [74, 84], go: [86, 95] },
    ht: { k: 'ht', pack: HTP, meta: HTM, foot: HTG.foot, front: () => HTG.front, rear: () => HTG.rear, tyre: 56.5, spokes: 32, ink: 'rgba(40,40,38,.55)', on: [0, 40], seatOn: [32, 40], toDown: [52, 62], down: 62, brake: [52, 62], go: [73, 85] } };
  const RS = () => RIDES[HT ? 'ht' : 'mx'];
  const MXR = () => MOTO ? RS().tyre * CHR_K : BIKE.tyre * BK;      // the rolling radius in game px (the front tyre's)
  // a move between two of his places on the bike; each pair played the way that reads (MOTO) or the bicycle's mount clip as before
  function mClip(a, b, then, rate = .2) {
    if (!MOTO) return clipTo('mount', { start: 0, beside: 24, seated: SIT, down: DOWN }[a], { start: 0, beside: 24, seated: SIT, down: DOWN }[b], then, rate);
    const S = RS();
    if (a === 'start') return clipTo(S.k, S.on[0], S.on[1], then, .2);
    if (b === 'down') { fadeFrom(); return clipTo(S.k, S.toDown[0], S.toDown[1], then, rate); }
    if (a === 'down' && b === 'beside') return clipTo(S.k, S.down, S.down, then, rate);
    if (a === 'beside' && R.mode === 'mount') return clipTo(S.k, S.seatOn[0], S.seatOn[1], then, .2);      // a fresh start at a milepost: the last of swinging on
    fadeFrom(); return clipTo(S.k, S.go[0], S.go[1], then, rate);      // the boot up, leaning into the ride
  }
  const bikesAsked = {};
  function loadBikes() { const k0 = MOTO ? RS().k : 'bi'; if (bikesAsked[k0]) return; bikesAsked[k0] = true; pics(); if (MOTO && HT) { loadPack('pilgrim-ht', HTP).catch(() => {}); pedalLoad(); } else if (MOTO) { loadPack('pilgrim-mx', MXP).catch(() => {}); mx3Load(); engineLoad(); } else for (const k in BP) loadPack('pilgrim-bike-' + k, BP[k]).catch(() => {}); }
  const bikesIn = () => MOTO ? RS().pack.ready : BP.ride.ready && BP.mount.ready && BP.push.ready && BP.spill.ready && BP.race.ready;
  const BTINT = {}, RIDE_TINT = '#6c6966';      // on the ride he and the bicycle are toned a neutral grey, to sit in the ash (owner: "tint him grey")
  function bikeTint(k) { const im = pics()[k]; if (!im.complete || !im.naturalWidth) return null; if (BTINT[k]) return BTINT[k];
    const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d'); q.drawImage(im, 0, 0);
    q.globalCompositeOperation = 'multiply'; q.fillStyle = RIDE_TINT; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); return BTINT[k] = o; }
  // the track: two forks, each a smooth pale line that looks quicker (loose ash hides on it) beside the old road's stones
  const FORKS = [{ x: 1700, len: 950, ash: 640 }, { x: 3700, len: 950, ash: 600, last: 1 }], PUSH_X = 5350, RIDE_END = 6150, RIDE_FROM = 260;
  const ROUGH = [[700, 1050], ...FORKS.map(F => [F.x, F.x + F.len]), [2950, 3250], [4700, 5000]];
  const STONES = (() => { const r = rngL(907), out = []; for (const [a, b] of ROUGH) for (let x = a + 10; x < b; x += 16 + r() * 30) out.push([x, 1.6 + r() * 3.2, 4 + r() * 6, r()]); return out; })();
  // each stretch its own runs of the old road's stones
  const ROUGH_OF = { down: ROUGH, d1: [[900, 1200], [2600, 2950], [4300, 4600], [6100, 6450]], d2: [[700, 1000], [2200, 2600], [3900, 4200], [5600, 5900], [7000, 7300]] };
  ROUGH_OF.d2 = ROUGH_OF.d1.slice(); ROUGH_OF.down = FORKS.map(F => [F.x, F.x + F.len]);      // the stones only at the start (owner: "take the rock jiggle away from everywhere but start") and on the forks' choice
  const STONES_OF = { down: STONES.filter(([x]) => ROUGH_OF.down.some(([a, b]) => x > a && x < b)) }; for (const k of Object.keys(ROUGH_OF).filter(LEG)) { const r = rngL(k === 'd1' ? 911 : k === 'd2' ? 913 : 900 + LEG(k) * 7), out = []; for (const [a, b] of ROUGH_OF[k]) for (let x = a + 10; x < b; x += 16 + r() * 30) out.push([x, 1.6 + r() * 3.2, 4 + r() * 6, r()]); STONES_OF[k] = out; }
  const rough = x => (ROUGH_OF[place] || []).some(([a, b]) => x > a && x < b);
  // the road falls (owner, Dec 9: "road should be slightly steeper ... imagine the road from paradise to longmire"): steep pitches
  // and gentler runs, a world drop of about 470 over the ride, then the last rise up to the road. GD[i]: the road's drop at x = i * 10.
  const SLOPES = [[0, .03], [600, .11], [1700, .07], [2650, .12], [3700, .07], [4650, .10], [5350, -.07]];
  // the walk UP (phase 2, south): level where the car drives and drops him, then the track climbs through the burned forest, steepest in the
  // middle, and levels onto Paradise's meadow before the shelter (negative: the road rises ahead)
  const SLOPES_UP = [[0, 0], [DROP_X + 200, -.05], [2100, -.09], [2900, -.06], [3350, -.01], [3550, 0]];
  const slopeIn = (list, x) => { let v = list[0][1]; for (const [a, k] of list) if (x >= a) v = k; return v; };
  const SLOPES_D1 = [[0, .03], [500, .1], [1900, .07], [3100, .12], [4500, .08], [5900, .11], [7200, .06]], SLOPES_D2 = [[0, .06], [600, .12], [2000, .08], [3300, .11], [4700, .07], [6100, .12], [7300, .07]];
  const SLOPES_OF = { down: SLOPES, south: SLOPES_UP, d1: SLOPES_D1, d2: SLOPES_D2 };
  // the new legs: long steep runs downhill (owner: "need more downhill sections"), a gentler bend between, the hairpin flatter
  { const r = rngL(3003), L = PLACE.d2.len, out = SLOPES_D1.slice(); let x = 8000; while (x < L - 600) { out.push([Math.round(x), .14 + r() * .07]); x += 3200 + r() * 2400;      /* the steep runs last longer (owner, Dec 10) */ if (x < L - 600) { out.push([Math.round(x), .05 + r() * .04]); x += 400 + r() * 500; } } out.push([L - 500, .06]); SLOPES_OF.d2 = out; }      // the long stretch: long steep runs downhill, gentler bends between (owner: "need more downhill sections")
  const slopeAt = x => slopeIn(SLOPES_OF[place] || SLOPES, x);
  function makeGD(list, len) { const a = new Float32Array(len / 10 + 2); let y = 0; for (let i = 1; i < a.length; i++) { const x = i * 10; y += 10 * (slopeIn(list, x - 10) + slopeIn(list, x)) / 2; a[i] = y; }
    for (let pass = 0; pass < 3; pass++) { const b = a.slice(), R0 = 16; for (let i = 0; i < a.length; i++) { let t = 0, n = 0; for (let j = i - R0; j <= i + R0; j++) { t += b[clamp(j, 0, a.length - 1)]; n++; } a[i] = t / n; } } return a; }      // smoothed over about 300, so each change of grade is a long curve
  const GDS = { down: makeGD(SLOPES, PLACE.down.len), south: makeGD(SLOPES_UP, PLACE.south.len) }; for (const k in PLACE) if (LEG(k)) GDS[k] = makeGD(SLOPES_OF[k], PLACE[k].len + 2000);      // a little road past the end: the camera no longer stops at a stretch's end
  const gAt = x => { const GD = GDS[place]; if (!GD) return 0; const f = clamp(x / 10, 0, GD.length - 1.001), i = Math.floor(f); return GD[i] + (GD[i + 1] - GD[i]) * (f - i); };
  const sy = x => GY + gAt(x) - R.camY;      // the road's height on the screen at world x (the road east is level: 0)
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const smoothY = (F, x) => -13 * sstep(F.x, F.x + 140, x) * (1 - sstep(F.x + F.len - 140, F.x + F.len, x));      // the smooth line rises a little behind the stones
  function bump(x) { let h = 0; for (const [sx, hh, w] of STONES_OF[place] || []) { const d = Math.abs(x - sx); if (d < w) h = Math.max(h, hh * Math.cos(d / w * Math.PI / 2)); } return -h; }
  const R = { camY: 0, mode: '', clip: null, rf: 0, pf: 0, v: 0, line: 0, lineY: 0, spin: 0, fade: null, fork: -1, pick: [], spilled: [], puffs: [], boomT: 0, tick: 0, backTo: 0 };
  function clipTo(k, f, to, then, rate = .2) { R.clip = { k, f, to, then, rate }; }
  // QUICK STOPS AND STARTS (owner, Dec 10: "the stop and start is way to slow. a quick one foot down when we stop and then if push arrow foots
  // lifts up and pedaling close to full speed in a couple hard pumps"): the getting-on clip's own end, sitting with a boot on the pedal (SIT)
  // and astride with both boots down (DOWN), played quickly both ways; going again he rises onto the pedals for a couple of hard pumps
  // (the ride's standing pictures) and is near full speed in about a second
  const SIT = 78, DOWN = 64, QUICK_R = .4;
  // (build 387) the stop and the start from the race clip (owner: "frame has issues when he stops and puts leg down. can we redo the stop
  // too"; sources/level3/bike/video-race.py, recipe pilgrim-bike-race): him and the bicycle as one picture; 48..62 he sits up as he slows
  // and puts his near boot down, 62..82 the boot comes up and he stands on the pedals for two hard pumps, then rides on
  const R_SLOW = 48, R_DOWN = 62, R_GO = 82;
  function raceStart() { R.mode = 'brake'; if (MOTO) { fadeFrom(); clipTo(RS().k, RS().go[0], RS().go[1], () => { fadeFrom(); R.clip = null; R.mode = 'ride'; R.pump = 30; }, .3); R.clip.go = 'start'; return; } clipTo('race', R_DOWN, R_GO, () => { fadeFrom(); R.clip = null; R.mode = 'ride'; R.rf = 21; R.pump = 30; }, .3); R.clip.go = 'start'; }
  function pumpOff() { R.clip = null; R.mode = 'ride'; R.rf = 60; R.pump = 60; R.v = Math.max(R.v, 1.6); }
  function fadeFrom() { const p = ridePose(); if (p) R.fade = { p, t: 0, n: 10 }; }
  function ridePose() {      // [pack, meta, picture] of him now
    if (R.clip) return [R.clip.k, Math.round(R.clip.f)];
    if (MOTO && HT) { if (R.mode === 'ride' || R.mode === 'brake' || R.mode === 'push' || R.mode === 'top') return ['ht', R.coast ? 48 : 44 + Math.floor((R.mt || 0) % HT_STROKE)];      // coasting, pedals level; or one stroke, 44..52
      return ['ht', R.mode === 'stop' || R.mode === 'back' ? 62 : 0]; }
    if (MOTO) { if (R.mode === 'ride' || R.mode === 'brake' || R.mode === 'push' || R.mode === 'top') { const t = (R.mt || 0) % 44; return ['mx', 50 + Math.floor(t < 22 ? t : 44 - t)]; }      // riding: back and forth through 50..72, so it never jumps (build 673, owner: the back foot kicked down: pictures 48 and 49 have that boot swung off the peg, so the loop starts at 50)
      return ['mx', R.mode === 'stop' || R.mode === 'back' ? 84 : 0]; }
    if (R.mode === 'ride' || R.mode === 'brake') return ['ride', Math.floor(R.rf)];
    if (R.mode === 'stop') return ['race', R_DOWN];
    if (R.mode === 'push' || R.mode === 'back' || R.mode === 'top') return ['push', Math.floor(R.pf)];
    return ['mount', 0];
  }
  function enterRide() { if (LAHM.on) lahmEnd(); hillFree();
    loadBikes(); setPlace('d2', RIDE_FROM); R.lb = 0; lahReset(); ph = 'ride'; G.state = 'wait'; rocksReset(); Object.assign(RK, { lives: 2, lost: null, mile: { place: 'd2', x: RIDE_FROM } });
    Object.assign(R, { camY: gAt(RIDE_FROM), mode: 'mount', clip: null, rf: 0, pf: 0, v: 0, line: 0, lineY: 0, spin: 0, fade: null, fork: -1, pick: [], spilled: [], puffs: [], boomT: 300, tick: 0, flareT: 999, flareN: 0, flareBoom: 0 });
    ash.k = .55; heavyK = 1; FIG_TINT = hex(RIDE_TINT);
    mClip('start', 'seated', () => { pumpOff(); play(); hint('l3', 'Hold to ride. Let go to slow down.'); }, .3);
  }
  function puff(x, y, n, big) { for (let i = 0; i < n; i++) R.puffs.push({ x: x + (Math.random() - .5) * 40 * big, y: y - Math.random() * 10, r: (8 + Math.random() * 14) * big, vx: (Math.random() - .3) * .6, vy: -.15 - Math.random() * .3, a: .5, t: 0 }); }
  // build 376 (owner: "i think we should remove spills and have some other element here"): no falls. In the loose ash his front wheel
  // sinks and he stalls: a boot down, he gets off and walks the bicycle back to the stones (time only); the spill clip is not used
  function spill(i) {
    R.spilled[i] = 1; R.mode = 'brake'; G.state = 'wait'; clearHint('l3'); R.v = 0; fadeFrom();
    puff(P.x + 40, sy(P.x + 40) + R.lineY, 6, .9); hiss(420, .7, .05, .8, 'lowpass');
    mClip('seated', 'down', () => wait(25, () => { fadeFrom(); mClip('down', 'beside', () => { fadeFrom(); R.clip = null; R.mode = 'back'; R.pf = 52; R.backTo = P.x - 120; }); }));
  }
  const NEXT_STRETCH = { d2: 'down' };
  const RIDING = () => place === 'down' || !!LEG(place);
  // the join (owner: "it should not fade but just continue"): each layer of the next stretch gets, at its start, exactly what this one shows
  // now, then a crossfade into its own land a little further on; it starts with its camera at 0, so the picture carries straight on
  function stitch(op, np) {
    const bo = bakePlace(op), bn = bakePlace(np), K = BAKE_K, ow = Math.round(WRAP_O * K);
    for (const part of ['far', 'mid', 'near']) {
      const N = bn[part], H = N.height, u = cam * depthOf(op, part), vw = Math.round(VW * K), span = vw + ow;
      const strip = document.createElement('canvas'); strip.width = span; strip.height = H; const sq = strip.getContext('2d');      // what this stretch shows from u on, a screen and a bit
      const im = bo[part], hd = bo.head && bo.head[part], hw = hd ? hd.width : 0, W = im.width; let U = Math.round(u * K);
      for (let x = 0; x < span; ) { let src, sx, n; if (hd && U + x < hw) { src = hd; sx = U + x; n = Math.min(span - x, hw - sx); } else { const v = WRAP[op] ? ((U + x - hw) % W + W) % W : Math.min(W - 1, U + x - hw); src = im; sx = v; n = Math.min(span - x, W - sx); } if (n <= 0) break; sq.drawImage(src, sx, 0, n, H, x, 0, n, H); x += n; }
      const g = sq.createLinearGradient(vw, 0, span, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); sq.globalCompositeOperation = 'destination-in'; sq.fillStyle = g; sq.fillRect(0, 0, span, H);      /* one fill over the whole strip: destination-in clears whatever lies outside what it fills */
      const q = N.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0);      /* build 431: the bake's own context is still scaled by BAKE_K from painting it; drawn through unscaled, the strip from the long stretch lands at its true size (it came out half as big again, its trunks' feet down on the road at the start of the last stretch) */
      const t = document.createElement('canvas'); t.width = ow; t.height = H; const tq = t.getContext('2d'); tq.drawImage(N, vw, 0, ow, H, 0, 0, ow, H);
      const g2 = tq.createLinearGradient(0, 0, ow, 0); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); tq.globalCompositeOperation = 'destination-in'; tq.fillStyle = g2; tq.fillRect(0, 0, ow, H);
      q.clearRect(0, 0, span, H); q.drawImage(t, vw, 0); q.globalCompositeOperation = 'lighter'; q.drawImage(strip, 0, 0); q.globalCompositeOperation = 'source-over'; }
  }
  function hairpin(nx) {
    stitch(place, nx);
    const px0 = P.x, old = place, oldCamY = R.camY, nx0 = Math.max(RIDE_FROM, P.x - cam), keep = { v: R.v, rf: R.rf, mode: R.mode, clip: R.clip }; setPlace(nx, nx0); cam = 0; if (!POOL.includes(BK_OF(old))) delete bakes[BK_OF(old)];      // he keeps his place on the screen: only the land dissolves
    RK.mile = { place: nx, x: nx0 };
    Object.assign(R, { camY: gAt(nx0), v: keep.v, rf: keep.rf, mode: keep.mode, clip: keep.clip, line: 0, lineY: 0, dis: null, lb: (R.lb || 0) + oldCamY - gAt(nx0) }); FIG_TINT = hex(RIDE_TINT); lhShift(nx0 - px0);
  }
  // STONES FROM ABOVE (the escape, stretch 2): tremors shake stones loose from the slope over the road. A puff of dust high on the slope
  // comes first; the stone lands on the road about when he would reach it if he rides on, so the answer is to let go and let it cross
  // (a child who reads the dust is safe). Hit: he is knocked off (the spill clip), a light goes out; both out, the picture darkens and he
  // starts again at the last milepost, never the start of the ride. Mileposts: old stone posts by the road.
  const ROCKS_AT = { d1: [1500, 2900, 3900, 5300, 6800], d2: [1300, 2500, 3500, 4900, 6300, 7400] }, MILES_AT = { d1: [RIDE_FROM, 4200], d2: [300, 4200], down: [300] }; MILES_AT.d2 = [RIDE_FROM, 4200]; for (let x = 8300; x < PLACE.d2.len; x += 8000) MILES_AT.d2.push(x);
  const RK = { rocks: {}, lives: 2, lost: null, mile: { place: 'd2', x: RIDE_FROM }, rs: null };
  // OFF for the time being (owner, Dec 10: "can we remove rocks please (for time being)"): no stones and no lights; set true to bring them back
  const ROCKS_ON = false;
  function rocksReset(from) { if (!ROCKS_ON) { for (const k in RK.rocks) delete RK.rocks[k]; return; } for (const k in ROCKS_AT) RK.rocks[k] = ROCKS_AT[k].map((x, i) => ({ x, st: 'wait', t: 0, y: 0, vy: 0, a: 0, sz: 15 + ((i * 7) % 6) })); }
  rocksReset();
  function rockTick() {
    const list = RK.rocks[place] || [];
    for (const k of MILES_AT[place] || []) if (P.x >= k && (RK.mile.place !== place || RK.mile.x < k)) RK.mile = { place, x: k };
    for (const q of list) {
      const road = sy(q.x) - 4;
      if (q.st === 'wait' && q.x - P.x < 640 && q.x > P.x) { const eta = (q.x - P.x) / Math.max(R.v, 2.2); q.st = 'warn'; q.t = 0; q.warn = clamp(eta - 68, 24, 110);
        puff(q.x + 8, road - 175, 6, .9); if (!RK.hinted) { RK.hinted = 1; hint('l3', 'Watch the slope. Dust means a stone is coming. Let go to slow down.'); } hiss(90, .5, .05, 1.3, 'lowpass'); hiss(700, .8, .012, .4); }
      else if (q.st === 'warn' && ++q.t >= q.warn) { q.st = 'fall'; q.t = 0; q.u = 0; q.y = road - 175; q.bounced = 0; }
      else if (q.st === 'fall') {      // build 365 (owner: "remove the rocks coming out of the air"): it tumbles DOWN THE SLOPE'S SURFACE from inside the dust, small far up
        // the hillside and nearer and bigger as it comes, with small hops, then over the road and off its front edge
        q.t++; q.u = Math.min(1.35, q.u + (q.u < 1 ? .006 + q.u * .028 : .013)); const u = Math.min(1, q.u), hop = Math.abs(Math.sin(q.t * .32)) * 7 * u;
        q.y = q.u <= 1 ? road - 175 * (1 - u) * (1 - u * .15) - hop : road + (q.u - 1) * 120; q.k = .35 + .65 * u; q.a += .05 + .2 * u;
        if (q.u >= 1 && !q.bounced) { q.bounced = 1; puff(q.x, road + 2, 4, .7); sweep(70, 34, .45, .06, false); }
        if (q.u >= 1.35) q.st = 'done';
        if (!q.hit && q.u > .85 && q.u < 1.2 && q.x - P.x > -10 && q.x - P.x < 150 && R.mode === 'ride') rockHit(q); }
    }
  }
  function rockHit(q) {      // build 376: no fall: a near miss: he brakes hard and stops with a boot down as the stone rolls across just ahead; a light goes out
    q.hit = 1; RK.lives--; RK.lost = { t: 0 }; R.mode = 'brake'; G.state = 'wait'; clearHint('l3'); R.v = 0; fadeFrom();
    hiss(2600, .9, .05, .45); hiss(700, .6, .04, .5, 'lowpass');      // the tyres skid on grit
    mClip('seated', 'down', () => wait(30, () => {
      if (RK.lives <= 0) { R.mode = 'out'; veil(() => restartAtMile(), 900, 500); return; }
      mClip('down', 'seated', () => { R.v = 0; pumpOff(); play(); }, QUICK_R); }));
  }
  // a jump from the menu straight onto the ride (owner, Dec 10: "can we make links for bike ride in jump to menu"): on the bicycle at a
  // stretch's milepost, as if he had come back to it, the car way remembered as taken
  // THE MONASTERY IN THE MENU (Dec 17, owner: "Can you make link to church in menu"): straight onto the walk up, a little before the camera
  // starts to draw back, as if he came by the professor's car (way 'car', so Phillip at the door says the car-way lines)
  function jumpClimb() { clearHint('l3'); stg.a = stg.to = 0; phl.a = phl.to = 0; toClimb(); }      // Dec 21 (owner: "we need a link to the climbing level"): the moment 'The climb' goes straight to the foot of the cliff (the three lines, then the climb)
  function jumpMon(x = 1650) { way = 'car'; remember('way', 'car'); clearHint('l3'); setPlace('south', x); car.on = false; stg.a = stg.to = 0; phl.a = phl.to = 0;
    L.heavy = x >= HEAVY_X ? 1 : 0; L.wrong = x >= WRONG_X ? 1 : 0; ph = 'track'; play(); holdMsg(); }
  function jumpRide(p, x) { if (p === 'd1') p = 'd2'; way = 'car'; MOTO = true; HT = /[?&]bike=(hardtail|bicycle)/.test(location.search); enterRide(); clearHint('l3'); RK.mile = { place: p, x }; restartAtMile(); }
  function restartAtMile() {
    const m = RK.mile; for (const k in bakes) if (k !== BK_OF(m.place) && k !== 'road' && !POOL.includes(k)) delete bakes[k];
    setPlace(m.place, m.x); RK.lives = 2; RK.lost = null; lahReset();
    for (const q of RK.rocks[m.place] || []) if (q.x > m.x) Object.assign(q, { st: 'wait', t: 0 });
    Object.assign(R, { camY: gAt(m.x), mode: 'mount', clip: null, rf: 0, pf: 0, v: 0, line: 0, lineY: 0, fade: null, dis: null, fork: place === 'down' ? -1 : R.fork, puffs: [] });
    mClip('beside', 'seated', () => { pumpOff(); play(); hint('l3', ROCKS_ON ? 'Watch the slope. Dust means a stone is coming.' : 'Hold to ride. Let go to slow down.'); }, .3);
  }
  function drawRocks(c) {
    for (const m of MILES_AT[place] || []) { const x = m - cam + 30; if (x < -20 || x > VW + 20) continue; const y = sy(m + 30) - 6;      // an old stone milepost on the road's far edge
      c.fillStyle = '#4a3f42'; c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x - 4, y - 13); c.quadraticCurveTo(x, y - 17, x + 4, y - 13); c.lineTo(x + 4, y); c.closePath(); c.fill();
      c.fillStyle = 'rgba(180,164,160,.35)'; c.fillRect(x - 3, y - 13, 2, 10); }
    for (const q of RK.rocks[place] || []) { if (q.st !== 'warn' && !(q.st === 'fall' && q.t < 60)) continue; const x = q.x - cam; if (x < -80 || x > VW + 80) continue;      // the warning: a darker cloud of dust blooming high on the slope, pebbles trickling down from it
      const road = sy(q.x) - 4, tt = q.st === 'warn' ? q.t : q.warn + q.t, k = Math.min(1, tt / 25), fade = q.st === 'fall' ? 1 - q.t / 60 : 1, cy = road - 175 + tt * .25;
      for (let j = 0; j < 3; j++) { const rr = (20 + 44 * k) * (1 - j * .2), ox = (j - 1) * rr * .7, g = c.createRadialGradient(x + ox, cy - j * 6, 0, x + ox, cy - j * 6, rr); g.addColorStop(0, `rgba(84,70,70,${.72 * fade})`); g.addColorStop(.6, `rgba(96,82,82,${.3 * fade})`); g.addColorStop(1, 'rgba(96,82,82,0)'); c.fillStyle = g; c.fillRect(x + ox - rr, cy - j * 6 - rr, rr * 2, rr * 2); }
    }
    for (const q of RK.rocks[place] || []) { if (q.st !== 'fall') continue; const x = q.x - cam; if (x < -40 || x > VW + 40) continue;
      const k0 = q.k || 1; c.save(); c.translate(x, q.y - q.sz * .7 * k0); c.scale(k0, k0); c.rotate(q.a); c.fillStyle = '#3b3134'; c.beginPath();
      for (let i = 0; i < 7; i++) { const an = i / 7 * Math.PI * 2, rr = q.sz * (.78 + .22 * Math.sin(i * 2.3 + q.sz)); c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr * .85); } c.closePath(); c.fill();
      c.fillStyle = 'rgba(150,134,132,.35)'; c.beginPath(); c.ellipse(-q.sz * .25, -q.sz * .3, q.sz * .35, q.sz * .2, 0, 0, 7); c.fill(); c.restore(); }
  }
  function drawLights(c) {      // his two lights, as in the drone fields: one flies up and goes out when a stone knocks him off
    if (!RK.rocks[place] && !RK.lost) return;
    if (RK.lost && ++RK.lost.t > 50) RK.lost = null;
    for (let i = 0; i < 2; i++) { const x = VW / 2 - 9 + i * 18, y = 22, on = i < RK.lives, fading = RK.lost && i === RK.lives;
      const a = on ? .95 : fading ? .95 * (1 - RK.lost.t / 50) : 0;
      if (a > 0) { const g = c.createRadialGradient(x, y, 0, x, y, 18); g.addColorStop(0, `rgba(255,205,120,${a * .5})`); g.addColorStop(1, 'rgba(255,205,120,0)'); c.fillStyle = g; c.fillRect(x - 18, y - 18, 36, 36);
        c.fillStyle = `rgba(251,224,176,${a})`; c.beginPath(); c.arc(x, y - (fading ? RK.lost.t * .6 : 0), 3, 0, 7); c.fill(); }
      if (!on && !fading) { c.strokeStyle = 'rgba(247,243,233,.35)'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.stroke(); } }
  }
  function rideTick(want) {
    const x = P.x; R.tick++;
    // the forks: the last one, "Keep to the road." to himself; then a touch picks the line (the stones unless the smooth line is touched)
    if (place === 'down') FORKS.forEach((F, i) => {
      if (F.last && x > F.x - 760 && !L.kept) { L.kept = 1; caption(L3_WORDS.keep); }
      if (R.fork < i && x > F.x - 900) { R.fork = i; R.pick[i] = 0; R.told = 0; hint('l3', 'The track forks. Smooth ash, or stones? Touch one.'); }
      if (x >= F.x && x < F.x + F.len && R.line !== (R.pick[i] && !R.spilled[i] ? 1 : 0) && x < F.x + 40) R.line = R.pick[i] && !R.spilled[i] ? 1 : 0;
      if (x >= F.x + F.len && R.fork === i) R.line = 0;
      if (R.line === 1 && x >= F.x + F.ash && !R.spilled[i] && R.mode === 'ride') spill(i);
    });
    rockTick();
    const F = FORKS[Math.max(0, R.fork)];
    R.lineY += ((R.line ? smoothY(F, x) : 0) - R.lineY) * .25;
    if (R.mode !== 'ride' && R.mode !== 'brake') return;
    if (R.clip && R.clip.k === 'race') return;      // the race clip's stop and start move him themselves
    const onStones = !R.line && rough(x), near = place === 'down' ? PUSH_X - x : 1e9;
    const sl = (gAt(x + 20) - gAt(x - 20)) / 40;
    let vmax = 2.8 * ((R.line ? 5.4 : onStones ? 2.8 : 4.2) + sl * 22) * (1 + .5 * clamp((sl - .09) / .05));      /* half as fast again on the steep runs (owner, Dec 10) */      /* even faster (owner, Dec 10: "he can go even faster") */      /* the steep runs carry him faster (owner: "faster", "more downhill") */ { const j = R.fork, Q = FORKS[j]; if (place === 'down' && Q && !R.told && x < Q.x - 10 && x > Q.x - 900) vmax = Math.min(vmax, 3.4 + 6 * clamp((Q.x - 640 - x) / 260)); }      /* he slows toward a fork until a line is touched, so there is time to look and choose */ if (near < 420 && !MOTO) vmax = Math.min(vmax, .4 + near / 420 * 3);      // twice as fast (owner, Dec 10)
    if (R.pump > 0) R.pump--;
    if (want && R.mode === 'ride') R.v += R.v < vmax ? (R.pump > 0 ? .14 : .06) : -.12; else { R.pump = 0; R.v = Math.max(0, R.v - Math.max(.16, .22 - sl * .25)); }      // he brakes hard: about a second from full speed
    P.x += R.v; R.spin += R.v / MXR();
    // his legs: pedal while he gets going, coast above a calm turn a second, stand on the pedals over the stones; every change at a join
    if (MOTO && HT) {      // the hardtail: coasting fast (pedals level), pedalling when slower or holding on uphill, each stroke crossfaded back to its top
      const coast = !R.line && R.v > 17 && Math.sin(R.tick * .011) > .45;      /* build 594 (owner: "he doesn't pedal as he goes downhill"): he pedals down the hill too, coasting with the pedals level only in short spells (about a third of the time) when fast; was coasting whenever faster than 7.5 */ if (coast !== !!R.coast && R.mode === 'ride') { fadeFrom(); R.coast = coast; }
      if (!R.coast) { const m0 = R.mt || 0, m1 = m0 + .16 * (.7 + clamp(R.v / 8, 0, 1) + clamp((R.v - 8) / 30, 0, .5)); if (Math.floor(m1 / HT_STROKE) !== Math.floor(m0 / HT_STROKE) && R.mode === 'ride') fadeFrom(); R.mt = m1; } }
    else if (MOTO) R.mt = (R.mt || 0) + .2 * (.6 + clamp(R.v / 10, 0, 1.2));      // the ride's pictures quicker with speed
    const want3 = (R.pump > 0 && want) || (onStones && R.v > .5) ? 'stand' : want && R.v < 7 ? 'pedal' : 'coast', f = R.rf, pr = .2 * clamp(R.v / 4, 1, 1.8);      // pedalling quicker with speed
    if (want3 === 'stand') { const sr = R.pump > 0 ? .45 : .2; R.rf = f < 72 ? f + sr : (R.dir = (f >= 95 ? -1 : f <= 72 ? 1 : R.dir || 1), f + sr * R.dir); }
    else if (f >= 60) R.rf = f - (R.v > 3 ? .45 : .2);      // back down onto the saddle
    else if (want3 === 'pedal') { if (f < 36) { R.rf = f + pr; if (R.rf >= 36) R.rf -= 16; } else { fadeFrom(); R.rf = 21; } }      // straight into pedalling, a short dissolve (not down through the coasting pictures)
    else { if (f < 36) R.rf = f + .2; else { R.dir = f >= 59 ? -1 : f <= 36.1 ? 1 : R.dir || 1; R.rf = clamp(f + .2 * R.dir, 36, 59); } }
    // the stones tick under the tyres; now and then the mountain breathes behind him
    if (onStones && R.v > .5 && R.tick % Math.max(4, Math.round(14 - R.v * 2)) === 0) hiss(1800 + Math.random() * 1400, 1.2, .012 + R.v * .003, .07);
    if (--R.boomT <= 0) { R.boomT = 520 + Math.random() * 300; if (++R.flareN % 3 === 0) { R.flareT = 0; R.flareBoom = 40; } else boom(.45); }      /* build 428: every third breath of the mountain is an eruption: its red light first, its boom two thirds of a second later */
    R.flareT++; if (R.flareBoom && --R.flareBoom === 0) boom(.9);
    R.idle = want ? 0 : (R.idle || 0) + 1;
    if (R.mode === 'ride' && !want && R.v < 3.5 && near > 30) { fadeFrom(); R.mode = 'brake'; clipTo(MOTO ? RS().k : 'race', MOTO ? RS().brake[0] : R_SLOW, MOTO ? RS().brake[1] : R_DOWN, () => { R.clip = null; R.mode = 'stop'; R.v = 0; }, .3); R.clip.go = 'stop'; }      // slowing, he sits up and puts a boot down
    if (MOTO && place === 'down' && P.x >= RIDE_END && R.mode === 'ride' && G.state === 'play') { R.mode = 'top'; G.state = 'wait'; engineOff();      // the last rise ridden up: the road, and he walks on east
      veil(() => { setPlace('road', BACK_X); FIG_TINT = hex('#6b6966'); phl.a = phl.to = 0; car.on = false; stg.a = stg.to = 0; ash.k = .3; heavyK = 1; ph = 'back'; play(); }, 700, 600); }
    if (!MOTO && near <= 30 && R.v < .5 && R.mode === 'ride') { R.v = 0; R.mode = 'brake'; G.state = 'wait'; fadeFrom(); clipTo('mount', SIT, 24, () => { fadeFrom(); R.clip = null; R.mode = 'push'; R.pf = 0; play(); hint('l3', 'The last rise. Hold to walk the bicycle up.'); }); }
  }
  function rideUpdate(want) {
    if (!DOWN_TRUNKED && bakes[BK_OF(place)] && pics().trunks.complete && pics().trunks.naturalWidth) { delete bakes[BK_OF(place)]; for (const k in PRE) delete PRE[k]; }
    if (R.dis && ++R.dis.t >= 36) R.dis = null;
    const nx = NEXT_STRETCH[place];      // the hairpins: the next leg baked ahead, then a short dissolve onto it at the same speed
    if (nx && P.x > PLACE[place].len - 3200 && !bakes[BK_OF(nx)]) warmPlace(nx);
    if (nx && P.x >= PLACE[place].len - 420) hairpin(nx);      // the painted trunks came in late: bake again once
    if (R.fade && ++R.fade.t >= R.fade.n) R.fade = null;
    for (const p of R.puffs) { p.x += p.vx; p.y += p.vy; p.r += p.life ? .35 : .25; p.t++; p.a = (p.a0 || .5) * Math.max(0, 1 - p.t / (p.life || 110)); } R.puffs = R.puffs.filter(p => p.a > .01);
    if (!bikesIn()) return;
    if (R.clip) { const c = R.clip, d = Math.sign(c.to - c.f) || 1;
      const pf = c.f; c.f += (c.rate || .2) * d; if ((d > 0 && c.f >= c.to) || (d < 0 && c.f <= c.to)) { c.f = c.to; const t = c.then; c.then = null; if (t) t(); }
      if (c.k === 'race' || ((c.k === 'mx' || c.k === 'ht') && c.go)) { if (c.go === 'stop') R.v = Math.max(0, R.v - .12); else R.v = Math.min(10, R.v + .16); P.x += R.v; R.spin += R.v / MXR(); }
      if (c.k === 'spill') { if (pf < 12) { R.v *= .9; P.x += R.v; R.spin += R.v / MXR(); }
        if (pf < 14 && c.f >= 14) { puff(P.x + 20, sy(P.x + 20) + R.lineY, 9, 1.3); sweep(70, 34, .5, .07, false); hiss(420, .7, .07, .9, 'lowpass'); } } }
    if (R.mode === 'stop' && want) raceStart();      // the boot up, two hard pumps, and off
    if (R.mode === 'back' && MOTO) {      // a boot down, he paddles the bike back out of the loose ash onto the stones
      const dx = .55; P.x -= dx; R.spin -= dx / MXR(); R.line = 0;
      if (P.x <= R.backTo) { R.mode = 'brake'; mClip('down', 'seated', () => { R.v = 0; pumpOff(); play(); }); } }
    else if (R.mode === 'back') {      // he walks the bicycle back a little, out of the loose ash, down onto the stones
      R.pf -= .2; if (R.pf < 33) R.pf += 20; const dx = .2 * 9.5 * CHR_K; P.x -= dx; R.spin -= dx / MXR(); R.line = 0;
      if (P.x <= R.backTo) { fadeFrom(); R.mode = 'brake'; clipTo('mount', 24, SIT, () => { R.v = 0; pumpOff(); play(); }); } }
    if (R.mode === 'push') {      // the last rise, walked: the push clip by distance, a whole stride 33..52; let go and he stops feet together
      const rest = Math.abs(R.pf - 40) < .25 || Math.abs(R.pf - 50) < .25;
      if (want || (R.pf > 0 && R.pf < 33) || !rest) { if (want) clearHint('l3'); const pf = R.pf; R.pf += .2; if (R.pf >= 53) R.pf -= 20;
        if (pf >= 20) { const dx = .2 * 9.5 * CHR_K; P.x += dx; R.spin += dx / MXR(); } }
      if (P.x >= RIDE_END && G.state === 'play') { R.mode = 'top'; G.state = 'wait';      // the road: he leaves the bicycle and walks on east
        veil(() => { setPlace('road', BACK_X); FIG_TINT = hex('#6b6966'); phl.a = phl.to = 0; car.on = false; stg.a = stg.to = 0; ash.k = .3; heavyK = 1; ph = 'back'; play(); }, 700, 600); } }      // back on the road: the road's dusk light on him again
    if (MOTO && HT) pedalSet(R.v > .3 && R.mode !== 'out' && R.mode !== 'top' && !(R.mode === 'mount' && R.clip), R.v, R.coast);      // the pedalling heard while he moves
    if (MOTO && !HT) { R.eng = R.mode !== 'top' && R.mode !== 'out' && !(R.mode === 'mount' && R.clip && R.clip.f < 40); engineSet(R.eng, R.v); }      // the kick-start catches at about picture 40
    rideTick(want); lahTick();
  }
  // the motocross bike drawn: its spokes (code, behind), then his picture with the bike in it, pitched with the stones under each tyre;
  // a soft puff of exhaust now and then while the engine runs (the clip's own puffs were pinked by the magenta screen)
  // BLENDED INTO THE HILLSIDE (build 592, owner: "the bike doesn't blend in ... It sort of looks like a layer on top, like a sticker almost"):
  // the figure drawFrame has just made (figC) is given a little of the slope's ash haze, laid over a soft copy of itself (made by halving it
  // twice, never ctx.filter) so its outline softens into the ground behind, and, as he goes fast, soft copies trail behind him (a motion smear).
  const BLC = [document.createElement('canvas'), document.createElement('canvas')], BL_HAZE = 'rgba(150,140,133,.16)';
  function blendIn(c, im, dx, dy, al) {
    const w = im.width * CHR_K, h = im.height * CHR_K, W = figC.width, H = figC.height, f = figC.getContext('2d');
    let src = figC; for (let i = 0; i < 2; i++) { const b = BLC[i], bw = Math.max(1, Math.ceil(W / (2 << i))), bh = Math.max(1, Math.ceil(H / (2 << i))); if (b.width !== bw || b.height !== bh) { b.width = bw; b.height = bh; } const x = b.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, bw, bh); x.drawImage(src, 0, 0, bw, bh); src = b; }
    { const x = BLC[1].getContext('2d'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(60,54,50,.35)'; x.fillRect(0, 0, BLC[1].width, BLC[1].height); x.globalCompositeOperation = 'source-over'; }      // the soft copy a touch darker, so it never glows pale round him
    f.setTransform(1, 0, 0, 1, 0, 0); f.globalCompositeOperation = 'source-atop'; f.globalAlpha = 1; f.fillStyle = BL_HAZE; f.fillRect(0, 0, W, H); f.globalCompositeOperation = 'source-over';
    const soft = BLC[1], half = BLC[0], ga = c.globalAlpha, m = sstep(10, 30, R.v), mv = sstep(5, 26, R.v);
    // build 616 (owner: "the blur should sort of fade in and out or have some variation to it, because it just looks like a second copy of him"): the trail is many soft copies, each fainter the further behind, the far ones the softest, and its length and strength breathe on two slow uneven waves, so it never reads as a second him
    const t = R.tick || 0, wob = Math.max(.35, .72 + .2 * Math.sin(t * .053) + .12 * Math.sin(t * .137 + 1.3)), N = 7, step = (.8 + R.v * .2) * wob;
    for (let j = N; j >= 1 && m > .01; j--) { const f = j / (N + 1); c.globalAlpha = ga * al * .26 * m * wob * Math.pow(1 - f, 1.6); c.drawImage(j > 2 ? soft : half, dx - j * step, dy + (j > 2 ? -.5 : 0), w, h); }      // the smear, only when he is fast
    c.globalAlpha = ga * al * .5; c.drawImage(soft, dx - 1, dy - 1, w + 2, h + 2);      // the soft edge
    // build 594 (owner: "the edges are still a little harsh, kind of looks like a sticker still ... a little more blurred, especially when he's moving fast"): the sharp picture laid over a half-sharp copy and partly see-through at its edges, and as he speeds up, half-sharp copies drawn a little behind one another along the road (a motion blur), the sharp picture fading back under them
    for (let j = 3; j >= 1 && mv > .01; j--) { c.globalAlpha = ga * al * .2 * mv * (1 - j * .22) * (.8 + .2 * wob); c.drawImage(half, dx - j * (.5 + R.v * .06), dy, w, h); }      // close behind him, fading off
    c.globalAlpha = ga * al; c.drawImage(half, dx, dy, w, h);      // a solid half-sharp body, so nothing behind ever shows through him
    c.globalAlpha = ga * al * (.7 - .25 * mv); c.drawImage(figC, dx, dy, w, h); c.globalAlpha = ga;
  }
  // THE MOTORCYCLE THAT MOVES (owner, Dec 30 2026: "can we make motorcycle 3d?", "Yes"; LIVE since build 1115, the owner's "Yes"; ?bike=flat shows the old painted bike): the bike is no longer one
  // still picture under him. Its own painting is cut into parts (assets/l3-mx-parts.webp, sources/level3/motocross/make-parts.py: the body, the
  // fork's lower leg, the swingarm, two whole tyres) and he is cut off it (assets/pilgrim-mx-r.pack, make-rider.py), and each frame they are
  // put together again in the pack's own px: the tyres turn with the road, the wheels follow the stones at once, and the body with him on it
  // rides on two simulated springs (it sinks as a wheel comes up under it, dips at the front as he brakes, sits back as he pulls away), the
  // fork sliding and the swingarm swinging to keep hold of the wheels. The picture made goes on through drawFrame and blendIn as his frame did.
  const MX3 = { on: !/[?&]bike=flat\b/.test(location.search), im: null, rp: [], c: null, yf: 0, yr: 0, vf: 0, vr: 0, pv: 0, st: 0, s: null, solid: false, flat: /[?&]bike=parts\b/.test(location.search), FH: [389.4, 262.2], RH: [192, 262.9], PIV: [262, 252], W: 469, H: 327 };
  function mx3Load() { if (!MX3.on || MX3.im) return; MX3.im = img('assets/l3-mx-parts.webp'); loadPack('pilgrim-mx-r', MX3.rp).catch(() => {}); }
  const mx3Ready = () => MX3.on && MX3.im && MX3.im.complete && MX3.im.naturalWidth && MX3.rp.ready;
  function mx3Spring(hf, hr) {      // one tick of the two springs; hf, hr: how far each wheel is lifted just now (pack px, up is negative)
    const dive = clamp((MX3.pv - R.v) * 9, -3, 4); MX3.pv = R.v; const k = .1, d = .3;
    MX3.vf += k * (hf + dive - MX3.yf) - d * MX3.vf; MX3.yf += MX3.vf; MX3.vr += k * (hr - dive - MX3.yr) - d * MX3.vr; MX3.yr += MX3.vr;
    return [clamp(MX3.yf - hf, -5, 6), clamp(MX3.yr - hr, -5, 6)]; }
  function mx3Frame(f, cf, cr) {
    const { W, H, FH, RH, PIV, im } = MX3; if (!MX3.c) { MX3.c = document.createElement('canvas'); MX3.c.width = W; MX3.c.height = H; } const x = MX3.c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    const mx = (FH[0] + RH[0]) / 2, my = FH[1], ang = Math.atan2(cf - cr, FH[0] - RH[0]), dy = (cf + cr) / 2, body = () => { x.translate(mx, my + dy); x.rotate(ang); x.translate(-mx, -my); };
    // THE 3D MODEL (owner: "Add 3d model for bike"; moto3d.js): seen from the ride's own eye, its front wheel turned a little while he stands and as he sets off
    MX3.st += ((R.v < .4 ? .2 : .05 * Math.sin((R.tick || 0) * .09) * (1 - sstep(1, 9, R.v))) - MX3.st) * .12;
    const g = MX3.flat ? null : mb3Draw(im, { spin: R.spin, cf, cr, steer: MX3.st, kx: (P.x - cam - VW / 2) / (RD3.M * RD3.D0), ky: 1 / RD3.D0 }); MX3.solid = !!g;
    if (g) x.drawImage(g, 0, 0, W, H);
    else {      // no WebGL: the same parts laid flat
      for (const [hx, hy, r] of [[RH[0], RH[1], 53], [FH[0], FH[1], 54]]) { x.save(); x.translate(hx, hy); x.rotate(R.spin); x.drawImage(im, 2 * W + hx - r, hy - r, 2 * r, 2 * r, -r, -r, 2 * r, 2 * r); x.restore(); }
      const ca = Math.cos(ang), sa = Math.sin(ang), px = mx + (PIV[0] - mx) * ca - (PIV[1] - my) * sa, py = my + dy + (PIV[0] - mx) * sa + (PIV[1] - my) * ca;      // where the swingarm's pivot has gone with the body
      x.save(); x.translate(px, py); x.rotate(Math.atan2(RH[1] - py, RH[0] - px) - Math.atan2(RH[1] - PIV[1], RH[0] - PIV[0])); x.drawImage(im, W + 168, 232, 110, 56, 168 - PIV[0], 232 - PIV[1], 110, 56); x.restore();
      x.drawImage(im, W + 352, 212, 56, 72, 352, 212, 56, 72);      // the fork's lower leg, on the wheel
      x.save(); body(); x.drawImage(im, 0, 0, W, H, 0, 0, W, H); x.restore(); }
    x.save(); body(); const rp = MX3.rp[clamp(f, 0, MX3.rp.length - 1)]; if (rp) x.drawImage(rp, 0, 0); x.restore();
    return MX3.c; }
  // his and the bike's SHADOW on the ash, thrown as the trunks' are (ride3d.js: the light low, behind us on the right): up the slope and to the left
  function mx3Shadow(c, im, dx, dy, K) { const { W, H } = MX3; if (!MX3.s) { MX3.s = document.createElement('canvas'); MX3.s.width = W >> 1; MX3.s.height = H >> 3; MX3.s2 = document.createElement('canvas'); MX3.s2.width = W >> 1; MX3.s2.height = H >> 1; }
    const h = MX3.s2.getContext('2d'); h.globalCompositeOperation = 'copy'; h.drawImage(im, 0, 0, W >> 1, H >> 1);      // made small in two steps, so it lies soft on the ground and never in steps
    const x = MX3.s.getContext('2d'); x.globalCompositeOperation = 'copy'; x.drawImage(MX3.s2, 0, 0, W >> 1, H >> 3); x.globalCompositeOperation = 'source-in'; x.fillStyle = 'rgb(38,32,30)'; x.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha *= .34; c.transform(1, 0, .5, .13, 0, 2); c.drawImage(MX3.s, dx, dy, W * K, H * K); c.restore(); }
  function drawMoto(c) {
    const S = RS(), PK = S.pack, PM = S.meta; if (!PK.ready) return;
    const [, f0] = ridePose(), f = clamp(f0, 0, PK.length - 1), K = CHR_K, ref = MXREF(f), rear = S.rear(f), fr = S.front();
    const x = P.x - cam, rearX = P.x + (rear[0] - ref) * K, frontX = P.x + (fr[0] - ref) * K;
    const hr = R.line ? 0 : bump(rearX), hf = R.line ? 0 : bump(frontX), pitch = Math.atan2(sy(frontX) + hf - sy(rearX) - hr, frontX - rearX), lift = (hr + hf) / 2;
    const footY = sy(P.x) + 4 + R.lineY + lift;
    if (R.v > 3 && !R.line && Math.random() < .4 + .6 * sstep(3, 16, R.v)) { const k = sstep(3, 22, R.v);      // build 592 (owner: "maybe even some dust or something behind him"): ash and dust thrown up behind the back tyre, more the faster
      R.puffs.push({ x: rearX - 10 - Math.random() * 14, y: sy(rearX) + 3 - Math.random() * 4 + R.camY, w: 1, r: 3 + 5 * k + Math.random() * 3, vx: R.v * (.35 + Math.random() * .25), vy: -.15 - Math.random() * .35 * (.4 + k), a0: .12 + .16 * k, life: 45 + 40 * k, t: 0, a: .12 + .16 * k }); }
    for (const p of R.puffs) { const g = c.createRadialGradient(0, 0, 0, 0, 0, p.r); g.addColorStop(0, `rgba(170,158,150,${p.a})`); g.addColorStop(1, 'rgba(170,158,150,0)'); c.fillStyle = g; c.save(); c.translate(p.x - cam, p.w ? p.y - R.camY : p.y); if (p.life) c.scale(2.2, .8); c.fillRect(-p.r, -p.r, p.r * 2, p.r * 2); c.restore(); }      // drawn behind him; the dust in low streaks along the road
    c.save();
    const m3 = mx3Ready() && S.k === 'mx', sus = m3 ? mx3Spring(R.line ? 0 : (hf - lift) / K, R.line ? 0 : (hr - lift) / K) : null, pre = m3 ? mx3Frame(f, sus[0], sus[1]) : null;
    if (!m3) { c.fillStyle = 'rgba(20,14,18,.35)'; c.beginPath(); c.ellipse(x + 8, sy(P.x + 8) + 5 + R.lineY, 66, 3, Math.atan(slopeAt(P.x)) * .9, 0, 7); c.fill(); }
    c.translate(x, footY); c.rotate(pitch); if (m3) mx3Shadow(c, pre, -ref * K, -S.foot * K, K);
    c.strokeStyle = S.ink; c.lineWidth = HT ? .5 : .7;
    const sp = sstep(3, 16, R.v), ga = c.globalAlpha;      // build 592 (owner: "even some blurring of the wheel might be useful to sort of give it a sense of speed"): the faster, the more the spokes smear round into a soft spinning disc
    for (const [hx, hy, L, hub] of m3 && MX3.solid ? [] : [rear, fr]) { const cx = (hx - ref) * K, cy = (hy - S.foot) * K;
      if (sp > .01) { const g = c.createRadialGradient(cx, cy, hub * K, cx, cy, L * K); g.addColorStop(0, `rgba(70,64,60,${.22 * sp})`); g.addColorStop(.85, `rgba(70,64,60,${.12 * sp})`); g.addColorStop(1, 'rgba(70,64,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, L * K, 0, 7); c.fill(); }
      const N = sp > .01 ? 4 : 1, da = Math.min(.5, R.v / MXR() * .9) / N;      // the spokes laid again a little behind themselves: a turning blur, fainter as it speeds
      for (let j = 0; j < N; j++) { c.globalAlpha = ga * (N > 1 ? (1 - .85 * sp) * (j ? .45 : 1) : 1); c.beginPath();
        for (let i = 0; i < S.spokes; i++) { const an = R.spin - j * da + i / S.spokes * Math.PI * 2, tw = (i % 2 ? .12 : -.12); c.moveTo(cx + Math.cos(an + tw) * hub * K, cy + Math.sin(an + tw) * hub * K); c.lineTo(cx + Math.cos(an) * L * K, cy + Math.sin(an) * L * K); }
        c.stroke(); } }
    c.globalAlpha = ga;
    const him = (p, al) => { const im = m3 ? (al === 1 ? pre : mx3Frame(clamp(p[1], 0, PK.length - 1), sus[0], sus[1])) : PK[clamp(p[1], 0, PK.length - 1)]; if (!im) return; drawFrame(im, PM, (PM.ax - ref) * K, (PM.ground - S.foot) * K - FEET_SINK, 1, 0); blendIn(c, im, -ref * K, -S.foot * K, al); };      // build 592: drawn by blendIn, so he and the bike sit in the hillside's air
    const np = NO_PATCH; NO_PATCH = true; him(ridePose(), 1); if (R.fade && R.fade.p[0] === S.k) him(R.fade.p, Math.pow(1 - R.fade.t / R.fade.n, 2) * .85); NO_PATCH = np;
    c.restore();
    if (R.eng && (R.tick % Math.max(5, Math.round(22 - R.v * 2)) === 0)) { const ex = P.x + (150 - ref) * K, ey = footY + (205 - S.foot) * K; R.puffs.push({ x: ex - 4, y: ey, r: 3 + R.v * .3, vx: -.5 - R.v * .25, vy: -.12, a: .32, t: 0 }); }
  }
  // THE ENGINE (build 576, owner: "Here's motocross sound effect"): the owner's own recording of a dirt bike (Pixabay, freesound_community),
  // cut by sources/level3/motocross/sound/make-engine.py into one small file: the kicks and the catch played once as it starts, then an IDLE
  // loop (about 28 firings a second) and a hard REV loop (about 60) played together from the one buffer, crossfaded and pitched by his
  // speed, so it idles when he stops and climbs as he rides; it dies away when he gets off. Fetched only once he chooses the motocross.
  // MXS: each part's [start, end] in seconds in assets/sfx/l3-mx.mp3, as make-engine.py printed them
  const MXS = { start: [0, 2.2], idle: [2.28, 4.28], rev: [4.44, 6.24] };
  let ENG = null, MX_BUF = null, mxLoading = false;
  const GEARS = [0, 4, 9, 15, 22];      // build 652: the speeds where each gear starts (his speed runs to about 32 on the steep runs)
  function engineLoad() { if (MX_BUF || mxLoading || !audio()) return; mxLoading = true;
    fetch('assets/sfx/l3-mx.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { MX_BUF = d; }).catch(() => { mxLoading = false; }); }
  function engineSet(on, v) {
    if (!audio()) return; engineLoad(); if (!MX_BUF) return;
    const t = AC.currentTime;
    if (!ENG && on) { try {
      const out = AC.createGain(); out.gain.value = .5; out.connect(SFXG);
      const loopOf = ([a, b], d) => { const g = AC.createGain(), sN = AC.createBufferSource(); sN.buffer = MX_BUF; sN.loop = true; sN.loopStart = a; sN.loopEnd = b; sN.connect(g); g.connect(out); g.gain.value = 0; sN.start(t + d, a + Math.random() * (b - a - .1)); return { g, s: sN }; };
      const k = AC.createBufferSource(); k.buffer = MX_BUF; k.connect(out); k.start(t, MXS.start[1] - .75, .75);      // the last kick and the engine catching
      ENG = { out, idle: loopOf(MXS.idle, .55), rev: loopOf(MXS.rev, .55), kick: k, t0: t + .55 }; } catch (e) { ENG = null; } }
    if (!ENG) return;
    if (!on) { const E = ENG; ENG = null; E.out.gain.setTargetAtTime(0, t, .18); setTimeout(() => { try { E.idle.s.stop(); E.rev.s.stop(); E.kick.stop(); E.out.disconnect(); } catch (e) {} }, 1200); return; }
    // build 652 (owner: "as he speeds up ... the sounds should change frequency like he's changing gears ... the kick only should happen when speed
    // up"): GEARS: in each gear the revs climb with his speed; on an UPSHIFT while speeding up they drop to the next gear's low and a short
    // clutch kick (a quick dip and pick-up) is heard; slowing down, the revs fall smoothly with no kicks (he rolls off, gears down quietly)
    const up = v > (ENG.lv == null ? v : ENG.lv) + .01, dn = v < (ENG.lv == null ? v : ENG.lv) - .01; ENG.lv = v;
    let g = ENG.g || 0; const lo = i => GEARS[i], hi = i => GEARS[i + 1] == null ? 36 : GEARS[i + 1];
    let kick = false;
    if (up && g < GEARS.length - 1 && v >= hi(g)) { g++; kick = true; }
    else if (!up) while (g > 0 && v < lo(g) - 1) g--;
    ENG.g = g;
    const pr = clamp((v - lo(g)) / (hi(g) - lo(g)), 0, 1), ft = g === 0 ? 28 + pr * 22 : 33 + pr * 22, x = sstep(36, 52, ft), t1 = Math.max(t, ENG.t0);      // the firing rate he would hear
    const tc = kick ? .04 : dn ? .3 : .12;
    if (kick && t > ENG.t0 + .3) { const G0 = ENG.out.gain; G0.cancelScheduledValues(t); G0.setValueAtTime(.5, t); G0.linearRampToValueAtTime(.26, t + .06); G0.linearRampToValueAtTime(.56, t + .16); G0.linearRampToValueAtTime(.5, t + .32); }
    ENG.idle.s.playbackRate.setTargetAtTime(clamp(ft / 28, 1, 1.6), t1, tc); ENG.rev.s.playbackRate.setTargetAtTime(clamp(ft / 60, .6, 1.3), t1, tc);
    ENG.idle.g.gain.setTargetAtTime(Math.cos(x * Math.PI / 2), t1, tc); ENG.rev.g.gain.setTargetAtTime(Math.sin(x * Math.PI / 2) * .8, t1, tc);
  }
  // THE PEDALLING (build 588, the owner's recording "pedalling no terrain", Pixabay, freesound_community): on the hardtail, two loops from
  // one small file (sources/level3/bikes2/mtb-alone/sound/make-pedal.py), EASY and HARD, played together, crossfaded and pitched by his
  // speed, down to a quiet hum while he coasts, gone when he stops. PDS: each loop's [start, end] in assets/sfx/l3-pedal.mp3
  const PDS = { easy: [0.08, 3.68], hard: [3.84, 7.94] };
  let PED = null, PD_BUF = null, pdLoading = false;
  function pedalLoad() { if (PD_BUF || pdLoading || !audio()) return; pdLoading = true;
    fetch('assets/sfx/l3-pedal.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { PD_BUF = d; }).catch(() => { pdLoading = false; }); }
  function pedalSet(on, v, coast) {
    if (!audio()) return; pedalLoad(); if (!PD_BUF) return; const t = AC.currentTime;
    if (!PED && on) { try {
      const out = AC.createGain(); out.gain.value = 0; out.connect(SFXG);
      const loopOf = ([a, b]) => { const g = AC.createGain(), sN = AC.createBufferSource(); sN.buffer = PD_BUF; sN.loop = true; sN.loopStart = a; sN.loopEnd = b; sN.connect(g); g.connect(out); g.gain.value = 0; sN.start(t, a + Math.random() * (b - a - .1)); return { g, s: sN }; };
      PED = { out, easy: loopOf(PDS.easy), hard: loopOf(PDS.hard) }; } catch (e) { PED = null; } }
    if (!PED) return;
    if (!on) { const E = PED; PED = null; E.out.gain.setTargetAtTime(0, t, .15); setTimeout(() => { try { E.easy.s.stop(); E.hard.s.stop(); E.out.disconnect(); } catch (e) {} }, 1000); return; }
    const x = sstep(3, 9, v);
    PED.out.gain.setTargetAtTime((coast ? .055 : .14) * clamp(v / 2, 0, 1), t, .2);
    PED.easy.g.gain.setTargetAtTime(Math.cos(x * Math.PI / 2), t, .2); PED.hard.g.gain.setTargetAtTime(Math.sin(x * Math.PI / 2), t, .2);
    PED.easy.s.playbackRate.setTargetAtTime(clamp(.85 + v / 14, .85, 1.3), t, .2); PED.hard.s.playbackRate.setTargetAtTime(clamp(.85 + v / 24, .85, 1.2), t, .2);
  }
  const engineOff = () => { R.eng = false; engineSet(false, 0); pedalSet(false, 0); };
  function drawRide(c) {
    if (MOTO) return drawMoto(c);
    const fr = bikeTint('bikeFrame'), wh = bikeTint('bikeWheels'); if (!fr || !wh || !bikesIn()) return;
    const x = P.x - cam, k = BK, ry = BIKE.hubs[0][0], rearX = P.x + (BIKE.hubs[0][0] - BIKE.ax) * k, frontX = P.x + (BIKE.hubs[1][0] - BIKE.ax) * k;
    const down = R.clip && R.clip.k === 'spill';
    const hr = R.line || down ? 0 : bump(rearX), hf = R.line || down ? 0 : bump(frontX), pitch = Math.atan2(sy(frontX) + hf - sy(rearX) - hr, frontX - rearX), lift = (hr + hf) / 2;
    const footY = sy(P.x) + 4 + R.lineY + lift;
    // the bicycle's own lie in the spill: upright, tipping away from us (seen side on it sinks to a low sliver), down, lifted
    let sq = 1; if (down) { const f = R.clip.f; sq = f < 12 ? 1 : f < 18 ? 1 - .86 * Math.pow((f - 12) / 6, 2) : f < 57 ? .14 : f < 63 ? .14 + .86 * sstep(57, 63, f) : 1; }
    c.save();
    c.fillStyle = 'rgba(20,14,18,.35)'; c.beginPath(); c.ellipse(x + 8, sy(P.x + 8) + 5 + R.lineY, 58, 3, Math.atan(slopeAt(P.x)) * .9, 0, 7); c.fill();
    c.translate(x, footY); c.rotate(pitch);
    c.save(); c.scale(1, sq);
    for (const [hx, hy] of BIKE.hubs) { c.save(); c.translate((hx - BIKE.ax) * k, (hy - BIKE.foot) * k); c.beginPath(); c.arc(0, 0, BIKE.r * k, 0, 7); c.clip(); c.rotate(R.spin); c.drawImage(wh, -hx * k, -hy * k, BIKE.w * k, BIKE.h * k); c.restore(); }
    if (!['ride', 'mount', 'race'].includes(ridePose()[0])) c.drawImage(fr, -BIKE.ax * k, -BIKE.foot * k, BIKE.w * k, BIKE.h * k);      // the ride's and (build 382) the getting-on pictures carry the bicycle: no clean frame under them
    c.restore();
    const him = (p, a) => { const [key, i] = p, set = BP[key], im = set[clamp(i, 0, set.length - 1)], m = BM[key], [cx, cy] = BIKE.packs[key];
      drawFrame(im, m, (cx + 2 * m.ax - BIKE.ax) * k, (cy + 2 * m.ground - BIKE.foot) * k - FEET_SINK, 1, a); };
    const np = NO_PATCH; NO_PATCH = true; him(ridePose(), 1); if (R.fade) him(R.fade.p, Math.pow(1 - R.fade.t / R.fade.n, 2) * .85); NO_PATCH = np;
    c.restore();
    for (const p of R.puffs) { const g = c.createRadialGradient(p.x - cam, p.y, 0, p.x - cam, p.y, p.r); g.addColorStop(0, `rgba(176,160,160,${p.a})`); g.addColorStop(1, 'rgba(176,160,160,0)'); c.fillStyle = g; c.fillRect(p.x - cam - p.r, p.y - p.r, p.r * 2, p.r * 2); }
  }
  function drawTrack(c) {      // the stones of the old road, and at each fork the smooth pale line behind them
    for (const [sx, hh, w, r] of STONES_OF[place] || []) { const x = sx - cam; if (x < -10 || x > VW + 10) continue; c.fillStyle = r < .5 ? 'rgba(58,46,52,.75)' : 'rgba(84,70,74,.7)'; c.beginPath(); c.ellipse(x, sy(sx) + 3 - hh * .4, w * .7, hh * .7 + 1, 0, Math.PI, 0); c.fill(); }
    if (place === 'down') FORKS.forEach((F, i) => { const a = F.x - cam; if (a > VW + 40 || a + F.len < -40) return;
      const pickA = R.fork === i && P.x < F.x ? .5 + .5 * Math.abs(Math.sin(G.t / 30)) : 1;
      const al = .62 * (R.pick[i] ? 1 : pickA), gx = c.createLinearGradient(a, 0, a + F.len, 0), e = 110 / F.len;      // a soft pale band of ash, fading in and out at its ends
      gx.addColorStop(0, 'rgba(178,162,160,0)'); gx.addColorStop(e, `rgba(178,162,160,${al})`); gx.addColorStop(1 - e, `rgba(178,162,160,${al})`); gx.addColorStop(1, 'rgba(178,162,160,0)');
      c.fillStyle = gx; c.beginPath();
      for (let x = F.x; x <= F.x + F.len; x += 6) c.lineTo(x - cam, sy(x) - 3 + smoothY(F, x) * .9 - 3.5);
      for (let x = F.x + F.len; x >= F.x; x -= 6) c.lineTo(x - cam, sy(x) - 3 + smoothY(F, x) * .9 + 3); c.closePath(); c.fill();
      const ax = F.x + F.ash - cam, ay = sy(F.x + F.ash); const g = c.createRadialGradient(ax, ay - 15, 0, ax, ay - 15, 40); g.addColorStop(0, 'rgba(200,184,180,.35)'); g.addColorStop(1, 'rgba(200,184,180,0)'); c.fillStyle = g; c.fillRect(ax - 40, ay - 30, 80, 30); });      // the loose ash: a softer, paler patch, if you look
  }
  const flareK = t => t < 9 ? t / 9 : Math.exp(-(t - 9) / 55) + .35 * Math.exp(-(((t - 70) / 12) ** 2));      // build 428: up in .15 s, dying over about 2.5 s, one faint after-pulse
  function drawSmoke(c, RT) {      // build 430 (owner: "If it becomes less Smokey as we ride down hill that'd be cool"): the smoke hangs thick high on the mountain and thins as he rides down, to a quarter by the last stretch
    const k = place === 'd2' ? clamp(P.x / PLACE.d2.len) : 1, m = .65 * (1 - .75 * k), [hr, hg, hb, ha] = PD().haze; if (m < .01) return;
    c.save(); c.beginPath(); c.moveTo(-8, -8 - UPX); for (let x = -8; x <= VW + 8; x += 8) c.lineTo(x, RT(x) + 30); c.lineTo(VW + 8, -8 - UPX); c.closePath(); c.clip();      // build 481: from above the opened sky too (UPX), so no line where the picture's top was
    const g = c.createLinearGradient(0, 0, 0, GY - 60); g.addColorStop(0, `rgba(${hr},${hg},${hb},${ha * m})`); g.addColorStop(.6, `rgba(${hr},${hg},${hb},${ha * .4 * m})`); g.addColorStop(1, `rgba(${hr},${hg},${hb},0)`); c.fillStyle = g; c.fillRect(0, -UPX, VW, GY + UPX); c.restore(); }
  function drawFlare(c, RT) {      // build 428 (owner: "Red flare looks nice"; a colour reviewer: no steady glint, a second warm light against the far light; an event only): the eruption behind him, off the left, lights the slope and trunks ember red for a moment; the banks and he stay out of it
    const k = R.flareT < 240 ? flareK(R.flareT) : 0; if (k < .01) return;
    c.save(); c.beginPath(); c.moveTo(-8, -8); for (let x = -8; x <= VW + 8; x += 8) c.lineTo(x, RT(x) + 30); c.lineTo(VW + 8, -8); c.closePath(); c.clip(); c.globalCompositeOperation = 'lighter';
    const g = c.createRadialGradient(-VW * .1, VH * .45, 0, -VW * .1, VH * .45, VW * .85); g.addColorStop(0, `rgba(170,58,24,${.34 * k})`); g.addColorStop(.45, `rgba(170,58,24,${.12 * k})`); g.addColorStop(1, 'rgba(170,58,24,0)'); c.fillStyle = g; c.fillRect(0, 0, VW, VH); c.restore(); }
  function drawRoadDown(c) {      // the road down: the same pale band as the others, tilted with the fall of the land
    const RT = x => sy(x + cam) - 6, RB = x => sy(x + cam) + 12, top = [], st = 8;
    if (RIDING()) { drawSmoke(c, RT); drawFlare(c, RT); }
    for (let x = -st; x <= VW + st; x += st) top.push(x);
    if (RIDING()) drawCut(c);      // build 418: the road's cut bank, burned earth, under the slope
    else { c.fillStyle = PD().cut; c.beginPath(); for (const x of top) c.lineTo(x, RT(x) - 7);      // the road's cut: burned earth, rust brown, the one warm thing until the far light
    for (let i = top.length - 1; i >= 0; i--) c.lineTo(top[i], RT(top[i])); c.closePath(); c.fill(); }
    const v = bakePlace(place).verge;      // the grass tufts along its far edge, in short pieces that follow its slope
    for (let x = -64; x < VW + 64; x += 32) { const wx = x + cam, sxv = ((wx % 1920) + 1920) % 1920; c.drawImage(v, Math.min(sxv, 1920 - 32), 0, 32, 30, x, RT(x + 16) - 22, 32, 30); }
    if (RIDING()) drawBelow(c);      // build 422: the embankment first, so the road's band lies over its sliced top edge (no steps along the road's edge)
    let lo = 1e9, hi = -1e9; for (const x of top) { lo = Math.min(lo, RT(x)); hi = Math.max(hi, RB(x)); }
    let g = c.createLinearGradient(0, lo, 0, hi); g.addColorStop(0, PD().road[0]); g.addColorStop(1, PD().road[1]); c.fillStyle = g;
    c.beginPath(); for (const x of top) c.lineTo(x, RT(x)); for (let i = top.length - 1; i >= 0; i--) c.lineTo(top[i], RB(top[i])); c.closePath(); c.fill();
    if (RIDING()) return;
    g = c.createLinearGradient(0, hi - 18, 0, VH); g.addColorStop(0, PD().below); g.addColorStop(1, '#191513'); c.fillStyle = g;
    c.beginPath(); for (const x of top) c.lineTo(x, RB(x)); c.lineTo(VW + st, VH); c.lineTo(-st, VH); c.closePath(); c.fill();
    if (place === 'south') trackSide(c, RT, RB);
  }
  // THE TRACK UP TO THE MONASTERY (build 488, owner: "the road just kind of goes right up to there. It'd be nice to have like kind of a little
  // side on the road or something, some sort of bumpiness ... like it's part of a mountain, and not just a flat road, boom, there's the
  // mountain, there's the monastery"): an old mountain track worn into the slope. Its edges are ragged (ash slumped over its top edge, its
  // lower edge broken). Two faint ruts run along it. Stones lie along its uphill side, more and bigger as it climbs, and near the lodge a
  // bank of scree rises off the slope toward its stone foot, boulders half sunk in it. Everything is placed by the world's x, so it holds
  // still as the camera moves. Stones are a handful of shapes drawn once, lit from the right (the light ahead), each with a soft
  // shadow under it.
  let ROCKS = null;
  const rockPics = () => { if (ROCKS) return ROCKS; ROCKS = []; const r = rngL(7713);
    for (let k = 0; k < 9; k++) { const o = document.createElement('canvas'); o.width = 96; o.height = 64; const q = o.getContext('2d'), n = 5 + Math.floor(r() * 3), pts = [], fl = .45 + r() * .4;
      for (let i = 0; i < n; i++) { const a = Math.PI + (i + (i && i < n - 1 ? (r() - .5) * .7 : 0)) / (n - 1) * Math.PI, rr = .6 + r() * .4; pts.push([48 + Math.cos(a) * 44 * rr, 58 + Math.sin(a) * 54 * fl * rr]); }      // a broken, angular top, flat underneath
      pts[0][1] = pts[n - 1][1] = 58;
      q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath();
      let g = q.createLinearGradient(80, 8, 14, 60); g.addColorStop(0, '#8c857b'); g.addColorStop(.5, '#5f5850'); g.addColorStop(1, '#2e2825'); q.fillStyle = g; q.fill(); q.save(); q.clip();
      const m = Math.floor(n / 2), cx = pts[m][0] - 6 + r() * 6;      // its face toward the light ahead, a flat lit plane
      q.beginPath(); q.moveTo(cx, 60); for (let i = m; i < n; i++) q.lineTo(pts[i][0], pts[i][1]); q.closePath(); q.fillStyle = 'rgba(178,170,158,.42)'; q.fill();
      q.strokeStyle = 'rgba(40,34,31,.45)'; q.lineWidth = 1.2; for (let i = 0; i < 3; i++) { const x = 20 + r() * 56; q.beginPath(); q.moveTo(x, 58 - 52 * fl * (.5 + r() * .5)); q.lineTo(x + (r() - .5) * 18, 58); q.stroke(); }      // a crack or two
      g = q.createLinearGradient(0, 60, 0, 50); g.addColorStop(0, 'rgba(130,122,113,.6)'); g.addColorStop(1, 'rgba(130,122,113,0)'); q.fillStyle = g; q.fillRect(0, 48, 96, 16);      // ash drifted against its foot
      q.restore(); ROCKS.push(o); }
    return ROCKS; };
  function trackSide(c, RT, RB) {
    const L = monX() + 640, ph = (wx, k) => hsh(Math.floor(wx / 6) * 1.37 + k);
    // ragged edges: the slope's ash slumped over the track's top edge, and its lower edge broken into the dark below
    const gc = PD().ground[0];
    c.fillStyle = gc; c.beginPath(); c.moveTo(-8, RT(-8) - 2);
    for (let x = -8; x <= VW + 8; x += 6) { const wx = x + cam; c.lineTo(x, RT(x) + 1 + 4 * ph(wx, 1) * ph(wx, 2) + 2.5 * Math.sin(wx * .021)); }
    c.lineTo(VW + 8, RT(VW + 8) - 3); c.closePath(); c.fill();
    c.fillStyle = PD().below; c.beginPath(); c.moveTo(-8, RB(-8) + 4);
    for (let x = -8; x <= VW + 8; x += 6) { const wx = x + cam; c.lineTo(x, RB(x) - 2 - 4 * ph(wx, 3) * ph(wx, 4) - 2 * Math.sin(wx * .017)); }
    c.lineTo(VW + 8, RB(VW + 8) + 4); c.closePath(); c.fill();
    // A FOOTPATH, NOT A ROAD (build 501, owner: "when we get into the monastery ... there should be like a footpath, not a road, a footpath that
    // we're following to get there"): the old track's band grown over with ash and burned scrub, and one narrow worn path through it where he
    // walks, its edges ragged, low dry brush and grass leaning in from both sides; the two ruts are gone.
    { let g = c.createLinearGradient(0, GY - 8, 0, GY + 16); g.addColorStop(0, gc); g.addColorStop(1, PD().below); c.fillStyle = g;
      c.beginPath(); c.moveTo(-8, RT(-8) + 2); for (let x = -8; x <= VW + 8; x += 6) c.lineTo(x, RT(x) + 2); for (let x = VW + 8; x >= -8; x -= 6) c.lineTo(x, RB(x) - 1); c.closePath(); c.fill();
      const pt = x => sy(x + cam) - 1 - 1.6 * ph(x + cam, 7) - 1.2 * Math.sin((x + cam) * .009), pb = x => sy(x + cam) + 4 + 1.8 * ph(x + cam, 8) + 1.2 * Math.sin((x + cam) * .011 + 2);
      g = c.createLinearGradient(0, GY - 3, 0, GY + 7); g.addColorStop(0, 'rgba(88,80,72,.85)'); g.addColorStop(1, 'rgba(66,59,53,.9)'); c.fillStyle = g;      /* trodden earth, darker than the ash round it */
      c.beginPath(); c.moveTo(-8, pt(-8)); for (let x = -8; x <= VW + 8; x += 5) c.lineTo(x, pt(x)); for (let x = VW + 8; x >= -8; x -= 5) c.lineTo(x, pb(x)); c.closePath(); c.fill();
      c.lineCap = 'round';      // dry brush and grass along both its edges, sparse, dark, leaning a little with the wind
      for (let i = Math.floor((cam - 20) / 7); i <= Math.floor((cam + VW + 20) / 7); i++) { const h = hsh(i * 1.71 + 3); if (h > .4) continue; const wx = i * 7 + hsh(i * 2.3) * 6, x = wx - cam, up = hsh(i * 3.1) < .55;
        const y = up ? pt(x) + .5 : pb(x) + 1.5, len = (up ? 2 : 3) + 5 * hsh(i * 4.7) * hsh(i * 5.9), lean = (hsh(i * 6.1) - .3) * .5;
        c.strokeStyle = `rgba(${up ? '74,68,61' : '52,46,41'},${.3 + .3 * hsh(i * 7.3)})`; c.lineWidth = .7 + .6 * hsh(i * 8.1);
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + lean * len, y - len); if (hsh(i * 9.7) < .25) { c.moveTo(x + 1, y); c.lineTo(x + 1 + (lean + .4) * len * .7, y - len * .7); } c.stroke(); } }
    // the scree bank rising off the slope toward the lodge's stone foot
    const bank = wx => { const t = clamp((wx - (L - 760)) / 760); return 0 * t; };      /* build 711: no bank (it rose toward the old lodge's stone foot); the stones lie on the track's edge */
    const BEND = 3620;
    if (false && L - 760 < cam + VW && BEND > cam) {      /* build 711: the old grey bank toward the near lodge's foot is not drawn (it stood as a flat band before the hill) */ const x0 = Math.max(-8, L - 760 - cam), x1 = Math.min(VW + 8, BEND - cam);
      const g = c.createLinearGradient(0, GY - 90, 0, GY); g.addColorStop(0, '#7d766d'); g.addColorStop(1, '#5d564f'); c.fillStyle = g;
      c.beginPath(); c.moveTo(x0, RT(x0) + 2); for (let x = x0; x <= x1; x += 6) c.lineTo(x, RT(x) - bank(x + cam) + 3 * (ph(x + cam, 5) - .5)); c.lineTo(x1, RT(x1) + 2); c.closePath(); c.fill(); }
    // the stones: one place in every 46 px of the track's world x may hold one; more and bigger toward the lodge, the biggest on the bank
    const im = rockPics(), from = DROP_X - 300;
    for (let i = Math.floor((cam - 120) / 46); i <= Math.floor((cam + VW + 120) / 46); i++) { const wx0 = i * 46; if (wx0 < from || wx0 > L + 20) continue;      /* none under the lodge: it covers them */
      const near = clamp((wx0 - from) / (L - from)), h1 = hsh(i * 2.11 + 7); if (h1 > .25 + .6 * near) continue;
      for (let j = 0; j < (near > .75 ? 2 : 1); j++) { const h2 = hsh(i * 3.7 + j * 11), h3 = hsh(i * 5.3 + j * 17), wx = wx0 + h2 * 40, x = wx - cam;
        const onBank = bank(wx), up = onBank > 4 ? h3 * onBank : h3 * h3 * 16, size = (10 + 34 * h2 * h2 * (.4 + near)) * (onBank > 4 ? 1.3 : 1) * (1 - up / 260);
        const y = RT(x) - up + 2, p = im[(i * 7 + j) % im.length], w = size * 2, hh = size * 1.33;
        const sg = c.createRadialGradient(x - w * .1, y, 0, x - w * .1, y, w * .7); sg.addColorStop(0, 'rgba(40,34,31,.35)'); sg.addColorStop(1, 'rgba(40,34,31,0)');      // its soft shadow, falling left from the light ahead
        c.save(); c.fillStyle = sg; c.translate(x - w * .15, y); c.scale(1, .22); c.beginPath(); c.arc(0, 0, w * .7, 0, 7); c.fill(); c.restore();
        c.globalAlpha = 1 - up / 200; c.drawImage(p, x - w / 2, y - hh * .92, w, hh); c.globalAlpha = 1; } }
  }
  // THE ROADSIDE (build 418, owner: "tree trunks aren't appropriate ... we're kind of in that gap between the trees with Pilgrim, so
  // we're not going to see trees between us and Pilgrim. We're going to just see dirt ... maybe some ash, maybe some like burnt grass ...
  // an embankment like on the side of the freeway. And it needs to be burnt ... consistent"; "We want kind of the embankments on both
  // sides of a highway into the mountains"): below the road a fill embankment of burned earth and ash with burned grass, one even tone,
  // running to the foot of the picture; above it the cut bank where the road was cut into the hill, the same burned earth, a ragged top
  // edge under the slope (it replaces the pale band that rose behind him). Each is one tile baked once and laid along the road in 8 px
  // slices that follow its line. belowY(x): the road's lower edge at world x on the screen; bankY(x): a line part way down the embankment
  // (the lahar's spill follows these).
  const belowY = x => sy(x) + 12, bankY = x => belowY(x) + 60 + 14 * nD(x * .006 + 3);
  const TILE_W = 1024, EMB_H = 340, CUT_H = 60;
  let EMB = null, CUTB = null;
  function tuft(q, x, y, k, a) {      // a clump of burned grass: a few short dark blades, leaning
    const r = rngOuter(Math.round(x * 13 + y * 7)), n = 3 + Math.floor(r() * 5); q.strokeStyle = `rgba(36,29,27,${a})`; q.lineWidth = .9; q.lineCap = 'round';
    for (let i = 0; i < n; i++) { const bx = x + (r() - .5) * 5 * k, len = (3 + r() * 7) * k, lean = (r() - .45) * .9; q.beginPath(); q.moveTo(bx, y); q.lineTo(bx + lean * len, y - len); q.stroke(); }
  }
  function blob(q, x, y, rx, ry, col, a) { q.save(); q.translate(x, y); q.scale(1, ry / rx); const g = q.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); q.fillStyle = g; q.fillRect(-rx, -rx, rx * 2, rx * 2); q.restore(); }
  const wrapped = (f, x, w) => { f(x); if (x < w) f(x + TILE_W); if (x > TILE_W - w) f(x - TILE_W); };      // drawn again across the seam, so the tile repeats with no join
  function embTile() { if (EMB) return EMB; const o = document.createElement('canvas'); o.width = TILE_W; o.height = EMB_H; const q = o.getContext('2d'), r = rngOuter(1701);
    let g = q.createLinearGradient(0, 0, 0, EMB_H); g.addColorStop(0, '#62584e'); g.addColorStop(1, '#4b423c'); q.fillStyle = g; q.fillRect(0, 0, TILE_W, EMB_H);
    for (let i = 0; i < 46; i++) { const x = r() * TILE_W, y = 14 + r() * (EMB_H - 20), rx = 30 + r() * 90; wrapped(xx => blob(q, xx, y, rx, 5 + r() * 12, '172,162,156', .16), x, rx); }      // drifted ash
    for (let i = 0; i < 34; i++) { const x = r() * TILE_W, y = 10 + r() * (EMB_H - 20), rx = 20 + r() * 70; wrapped(xx => blob(q, xx, y, rx, 4 + r() * 10, '38,31,28', .2), x, rx); }      // charred patches
    for (let i = 0; i < 150; i++) { const x = r() * TILE_W, y = 10 + Math.pow(r(), 1.4) * (EMB_H - 14), k = .8 + y / EMB_H * 1.2; wrapped(xx => tuft(q, xx, y, k, .55 + r() * .25), x, 10); }      // burned grass, a little bigger nearer us
    g = q.createLinearGradient(0, 0, 0, 7); g.addColorStop(0, 'rgba(140,130,123,.85)'); g.addColorStop(1, 'rgba(140,130,123,0)'); q.fillStyle = g; q.fillRect(0, 0, TILE_W, 7);      // the gravel shoulder at the road's edge
    return (EMB = o); }
  function cutTile() { if (CUTB) return CUTB; const o = document.createElement('canvas'); o.width = TILE_W; o.height = CUT_H; const q = o.getContext('2d'), r = rngOuter(1703);
    const T = x => CUT_H - 24 - 12 * nD(x * .01 + 31) - 5 * nF(x * .05 + 7) - 4 * Math.sin(x / TILE_W * Math.PI * 2 * 3);      // its ragged top edge (whole waves across the tile, so it repeats)
    const Tw = x => { const k = x / TILE_W; return T(x) * (1 - k) + T(x - TILE_W) * k; };      // blended so both ends of the tile meet
    q.beginPath(); q.moveTo(0, CUT_H); for (let x = 0; x <= TILE_W; x += 4) q.lineTo(x, Tw(x)); q.lineTo(TILE_W, CUT_H); q.closePath(); q.save(); q.clip();
    let g = q.createLinearGradient(0, 14, 0, CUT_H); g.addColorStop(0, '#5a4f46'); g.addColorStop(1, '#695e52'); q.fillStyle = g; q.fillRect(0, 0, TILE_W, CUT_H);
    for (let i = 0; i < 30; i++) { const x = r() * TILE_W, y = 24 + r() * 30, rx = 24 + r() * 60; wrapped(xx => blob(q, xx, y, rx, 2 + r() * 3, r() < .5 ? '160,148,140' : '40,32,29', .18), x, rx); }      // strata of ash and char along the cut
    q.restore(); q.strokeStyle = 'rgba(38,30,28,.45)'; q.lineWidth = 2; q.beginPath(); for (let x = 0; x <= TILE_W; x += 4) q.lineTo(x, Tw(x) + 1); q.stroke();      // the shadowed lip where the slope overhangs it
    for (let i = 0; i < 70; i++) { const x = r() * TILE_W; wrapped(xx => tuft(q, xx, Tw(xx) + 2, .9, .6), x, 8); }      // burned grass along its top
    return (CUTB = o); }
  function laySlices(c, tile, h, yAt) {      // the tile laid along the road in 8 px slices that follow its line
    const w0 = Math.floor((cam - 8) / 8) * 8, tw = tile.width; for (let wx = w0; wx < cam + VW + 8; wx += 8) { const sx = ((wx % tw) + tw) % tw; c.drawImage(tile, sx, 0, 8, h, wx - cam, yAt(wx), tile === BLEND ? 8 : 8.5, h); } }
  let BLEND = null;      // build 422 (owner: "that sort of darker brown should go into the trees too ... blend the trunks, the bottom of the trunks ... a gradient kind of going up from the road into the trees"): the cut bank's burned earth rising softly into the slope over the trunks' feet
  const blendTile = () => { if (BLEND) return BLEND; const o = document.createElement('canvas'); o.width = 8; o.height = 175; const q = o.getContext('2d'), g = q.createLinearGradient(0, 0, 0, 175);
    g.addColorStop(0, 'rgba(90,79,70,0)'); g.addColorStop(.41, 'rgba(90,79,70,.3)'); g.addColorStop(.74, 'rgba(90,79,70,.8)'); g.addColorStop(.8, 'rgba(90,79,70,1)'); q.fillStyle = g; q.fillRect(0, 0, 8, 175); return (BLEND = o); };
  function drawCut(c) { const bt = blendTile(); laySlices(c, bt, 175, wx => sy(wx) - 6 - CUT_H + 26 - 130); laySlices(c, cutTile(), CUT_H, wx => sy(wx) - 6 - CUT_H + 1); }
  function drawBelow(c) {
    c.fillStyle = '#4b423c'; c.fillRect(0, Math.min(belowY(cam), belowY(cam + VW)) + EMB_H - 20, VW, VH);      // the embankment's foot, should the road ride high
    laySlices(c, embTile(), EMB_H, wx => belowY(wx) - 5);
  }
  const liftOf = part => { const y = R.camY + (R.lb || 0), s2 = 900 * (1 - Math.exp(-Math.max(0, y) / 900)); return s2 * (part === 'far' ? .05 : part === 'mid' ? .1 : 0); };      // the far land rises a little as he drops, to a limit (the long ride drops far); carried across the join (R.lb)      // as he drops, the far land rises a little against him
  const forkSpots = i => { const F = FORKS[i], wx = Math.min(F.x + 230, cam + VW0 - 90), y = sy3(wx); return [[wx - cam, y - 40, 1], [wx - cam - 80, sy3(wx - 80) + 14, 0]]; }, sy3 = wx => GY + gAt(wx) - R.camY;      // the smooth ash line above, the stones below
  const forkOpen = () => { const i = R.fork, F = FORKS[i]; return !!(place === 'down' && F && !R.told && P.x < F.x - 10 && !R.spilled[i]); };
  function forkRings() { const i = R.fork; if (!RIDING()) return; if (forkOpen()) { if (!RG) RG = { t: G.t, spots: () => forkSpots(i), quiet: 0 }; } else if (RG) RG = null; }
  function rideTouch(sx, sy) {
    const i = R.fork, F = FORKS[i]; if (i < 0 || !F || P.x >= F.x - 10 || R.spilled[i]) return;
    const S = forkSpots(i), d = S.map(q => Math.hypot(sx - q[0], sy - q[1])), n = sy < sy3(sx + cam) - 14 ? 0 : 1; if (Math.min(d[0], d[1]) > 110 * ringK()) return;      /* above the track the smooth ash, on it or under it the stones: the rings slide by as he rides, so the height decides, not the nearer ring */
    R.pick[i] = n ? 0 : 1; R.told = 1; clearHint('l3'); RGP = { n, t: G.t, t0: G.t - 90, spots: () => forkSpots(i) };
  }
  // ---------- the story ----------
  const play = () => { G.state = 'play'; G.calm = 0; };
  // build 651 (owner: "instead of having words to select can you make it so one can click on option they want"): the two bikes by the
  // wall ARE the choice: a touch on one picks it (no word buttons); the engine lets a touch through to the scene while G.choiceKind is 'scene'
  const BIKE_AT = () => [['dirt', WALL_X + 400, 2.0], ['bicycle', WALL_X + 562, 1.92]], BIKE_HIT = {};      // BIKE_HIT: each bike's box on the screen as last drawn (the door is drawn zoomed)
  function bikeAsk() { lahpLoad(); ringAsk('ask5', 'Two ways down. Touch one.', () => ['dirt', 'bicycle'].map((b, i) => { const h = BIKE_HIT[b] || [-99, -99, -99, -99]; return [(h[0] + h[2]) / 2, h[1] + (h[3] - h[1]) * .42, i === 0, h]; })); }
  // THE CHOICES ARE GLOWING RINGS ON THE THINGS THEMSELVES (build 1145, owner: "what are some choices (with circles) we can put in here and now we have automatic walk so let's implement it"; the plain small ring of Level 1's fork): no word buttons. spots() gives [x, y, answer, touch box]
  // in the picture's own units; answer true, false or null (his third, silent answer), as pick() takes it. quiet: the ticks after which, untouched, he says nothing and the talk goes on
  let RG = null, RGP = null;
  const zAt = (wx, wy) => { const z = monZoom(), VWz = VW0 / z, cz = z > .999 ? cam : clamp(cam - (VWz - VW0) * .36, 0, PLACE.south.len - VWz); return [(wx - cz) * z, VH * (1 - z) + wy * z]; };      // a place in the world, on the screen (the camera drawn back at the lodge)
  function ringAsk(kind, msg, spots, quiet = 0) { G.state = 'play'; hint('l3', msg); G.state = 'choice'; G.choiceKind = 'scene'; L.asking = kind; RG = { t: G.t, spots, quiet }; }
  function ringTouch(sx, sy) {      // the nearest ring, a finger's width round it, or anywhere on the thing it marks
    let b = null, bd = 1e9; const near = 34 * ringK(); RG.spots().forEach((q, n) => { const h = q[3], d = h && sx > h[0] - 12 && sx < h[2] + 12 && sy > h[1] - 25 && sy < h[3] + 25 ? Math.min(20, Math.hypot(sx - q[0], sy - q[1])) : Math.hypot(sx - q[0], sy - q[1]); if (d < bd) { bd = d; b = n; } });
    if (b == null || bd > Math.max(60, near)) return; const q = RG.spots()[b]; RGP = { n: b, t: G.t, spots: RG.spots, t0: RG.t }; RG = null; clearHint('l3'); pick(q[2]); }
  let RK_W = 0, RK_T = -99; const ringK = () => { if (G.t - RK_T > 60 || G.t < RK_T) { RK_T = G.t; const e = document.getElementById('stage'); RK_W = e ? e.getBoundingClientRect().width : 0; } return clamp(VW0 / (RK_W || VW0), 1, 1.9); };      // upright on a phone the picture is small: the rings a little larger in it
  function ringsDraw(c) {
    const pk = RGP, g0 = RG || pk; if (!g0) return; if (pk && !RG && G.t - pk.t > 34) { RGP = null; return; }
    const t = G.t - (RG ? RG.t : pk.t0), u = pk && !RG ? (G.t - pk.t) / 34 : 0; c.save();
    g0.spots().forEach(([x, y], n) => { const mine = !RG && pk.n === n, a = clamp((t - n * 16) / 30) * (RG ? 1 : mine ? 1 - Math.max(0, u - .5) / .5 : clamp(1 - u / .3)); if (a <= 0) return;
      const br = Math.sin(t * .05 + n * 2.1), R = 12 * ringK() * (1 + .07 * br) * (mine ? 1 + .25 * Math.min(1, u * 2) : 1);
      c.globalCompositeOperation = 'lighter'; const q = c.createRadialGradient(x, y, 0, x, y, R * 2.6); q.addColorStop(0, `rgba(255,230,174,${.16 * a})`); q.addColorStop(.45, `rgba(255,230,174,${.12 * a})`); q.addColorStop(1, 'rgba(255,230,174,0)'); c.fillStyle = q; c.fillRect(x - R * 2.6, y - R * 2.6, R * 5.2, R * 5.2);
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = a * (.8 + .12 * br); c.shadowColor = 'rgba(20,16,14,.75)'; c.shadowBlur = 5; c.strokeStyle = '#ffe6ae'; c.lineWidth = (mine ? 2.6 : 2) * Math.sqrt(ringK()); c.beginPath(); c.arc(x, y, R, 0, 6.2832); c.stroke(); c.shadowColor = 'rgba(255,214,140,.9)'; c.shadowBlur = 8; c.stroke(); c.shadowBlur = 0; c.globalAlpha = 1; });
    c.restore(); }
  // HE WALKS BY HIMSELF here too (build 1145; Level 1 since build 1135): on the road east, up to the lodge and on past Phillip. A touch on nothing changes nothing; a hold on the left fifth still turns him back, and let go he turns and walks on. The ride keeps its hold (letting go is his brake); ?walk=hold is the old way
  const walksOn = () => WAYS && !RIDING() && G.t >= (G.calm || 0) + 40, holdMsg = () => { if (!WAYS) hint('l3', 'Hold anywhere to walk.'); };
  function go() {
    CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); store.set(3);
    const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start();
  }
  function setPlace(p, x, face = 1) {
    place = p; bakePlace(p);
    Object.assign(P, { x, face, vx: 0, anim: 1, sp: null, stand: { t: QUIET[0], st: 0 }, blend: null, run: false, climb: null, crouch: null, turnV: null, weep: null, ptn: null });
    cam = camFor(x); ash.flakes.length = 0; R.camY = gAt(x);
    FIG_TINT = hex(p === 'road' ? '#6b6966' : RIDE_TINT);      // off the road east, in the ash, he is toned grey (owner: "tint him grey")
  }
  const camFor = x => clamp(x - VW * .36, 0, PLACE[place].len - VW);
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true; pics();
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card';
    document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
    Object.assign(G, { t: 0, state: 'play', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null; RG = RGP = null; timer = null; way = null; booms = [1800, 2400, 2950, 3300]; heavyK = 1; L.kept = L.heavy = L.wrong = L.turned = 0;
    Object.assign(car, { x: -700, v: 0, face: 1, on: false, a: 1, spin: 0, gone: false, goAway: false, leave: null, sink: 0, far: null, rear: null });
    Object.assign(stg, { a: 0, to: 0, x: ST_X, face: -1, mode: 'stand', anim: 0, g: 0, turnT: 0, behind: false, then: null }); const toRide = /[?&]at=ride\b/.test(location.search); if (!toRide) { strangerPacks(); colourPacks(); }      /* the link straight to the ride fetches none of the road east: not the professor, not its paintings (owner: "Taking a long time to load") */
    Object.assign(phl, { a: 0, to: 0, x: PH_ROAD, face: -1, st: 0 });
    Object.assign(ash, { k: .12 }); Object.assign(door, { lamp: 1, flick: 0 });
    if (LAHM.on) lahmEnd();
    FIG_TINT = hex('#6b6966'); ph = 'walk'; if (!toRide) setPlace('road', 170);
    holdMsg();
    if (/[?&]at=bikes\b/.test(location.search)) { jumpMon(DOOR_STOP); ph = 'door'; phl.x = PH_SOUTH; phl.face = 1; phl.a = phl.to = 1; P.face = -1; standStill(); clearHint('l3'); bikeAsk(); }      // build 682 (owner: "link ... right after you are given choice of bikes"): ?level=3&at=bikes starts at the door with Phillip there and the bike choice waiting
    else if (/[?&]at=turn\b/.test(location.search)) jumpMon(2480);      /* ?level=3&at=turn: just before he stops and can turn back */
    else if (/[?&]at=ride\b/.test(location.search)) jumpRide('d2', RIDE_FROM);      /* owner, Dec 30 2026: "Link to ride down": ?level=3&at=ride starts on the bike at the top of the ride */
    else if (/[?&]at=climb\b/.test(location.search)) L.jumpClimb();      /* ?level=3&at=climb: the foot of the cliff */
    else if (/[?&]at=mon\b/.test(location.search)) jumpMon(1650);     // build 651 (owner: "give me link to selection of bike or dirtbike"): ?level=3&at=mon starts at the monastery, a short walk from the door and the choice
  }
  // the road east: the car comes up behind him and stops ahead; the stranger is there
  function carCome() { ph = 'carcome'; Object.assign(car, { on: true, x: cam - TRUCK.len - 200, v: 7, face: 1 }); }      // (the car: no longer used, build 654)
  // NO CAR (build 654; owner, Dec 19 2026: "we can remove car now and have rock climb instead"): the professor walks down the road to meet him
  function profCome() { ph = 'profcome';
    if (stMoves()) { Object.assign(stg, { x: cam + VW + 120, a: 1, to: 1, face: -1, turnT: 0 }); stWalkTo(ST_X, () => wait(20, meet)); }
    else { Object.assign(stg, { x: ST_X, face: -1 }); stg.to = 1; wait(55, meet); } }
  function meet() {
    ph = 'meet'; standStill();
    talk(L3_WORDS.meet, () => ringAsk('ask1', 'Touch the light, or his Bible.', () => [[805 - cam * .006, 68, true], [P.x - cam + 14, GY - 96, false]], 900));
  }
  function theOffer() { talk(L3_WORDS.offer.map((l, i) => i === 1 ? [l[0], l[1], null, () => stGesture(-1)] : i === 4 ? [l[0], l[1], null, () => stLater(300, -1, 'invite')] : l), () => ringAsk('ask2', 'Touch the professor, or look to the light.', () => { const x = stg.x - cam; return [[x, GY - 88, true, [x - 34, GY - 150, x + 34, GY]], [805 - cam * .006, 68, false]]; })); }      // build 331: toward the mountain, toward the car
  // THE CLIMB (build 654; owner: "we can remove car now and have rock climb instead"; since build 1078 the owner's climbing maze, one painted wall from the grass to the top): under a veil the level hands over to climb.html?embed=1 in a frame over the scene
  // (climb.js: the professor first on the rope, his flight, the maze, the great shaking and the cleft). It tells the level what happens by postMessage: 'start' (the lines at the foot; the level answers 'go' when they are said and he climbs), 'led' (the child can climb: "Climb where I climb..."),
  // 'quake', 'hard' (at the ledge, "He's a hard man..." from above), 'pin' (the old pin pocketed), 'done' (at the top: the walk up to the lodge)
  let climbF = null;
  function toClimb() {
    way = 'car'; remember('way', 'car'); ph = 'climb'; G.state = 'wait';      // (pp-l3-way 'car' still means "went south", for Level 4)
    veil(() => { stg.a = stg.to = 0;
      if (navigator.webdriver && !/[?&]climb=1\b/.test(location.search)) { climbF = {}; climbMsg({ data: { climb: 'done' }, source: undefined, skip: 1 }); return; }      // the route tests walk on past the climb (its own test: climb.html?embed=1, or &climb=1)
            CL3.intro = CL3.led = CL3.said = CL3.hush = 0; climbF = document.createElement('iframe'); climbF.src = 'climb.html?embed=1&v=' + PACK_V;
      climbF.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:4;background:#15161b'; climbF.setAttribute('allow', 'autoplay');
      document.body.appendChild(climbF); addEventListener('message', climbMsg); }, 900, 500);
  }
  const CL3 = { intro: 0, led: 0, said: 0, hush: 0 };
  function climbDrive() { if (CL3.intro && CL3.led && !CL3.said) { CL3.said = 1; talk([L3_WORDS.drive[0]], () => {}); } }
  function climbMsg(e) {
    const m = e.data && e.data.climb; if (!m || !climbF || (!e.skip && e.source !== climbF.contentWindow)) return;
    if (m === 'start') wait(60, () => talk(L3_WORDS.climbIn, () => { CL3.intro = 1; if (climbF && climbF.contentWindow) climbF.contentWindow.postMessage({ climb: 'go' }, '*'); climbDrive(); }));      // Dec 20: at the foot, then he climbs first (Draft B); "Climb where I climb" waits until the child can climb
    if (m === 'led') { CL3.led = 1; climbDrive(); }
    if (m === 'hush' || m === 'calm') CL3.hush = m === 'hush' ? 1 : 0;
    if (m === 'hard') talk([L3_WORDS.drive[1]], () => {});
    if (m === 'pin') remember('pin', '1');
    if (m === 'done') { removeEventListener('message', climbMsg);
      veil(() => { if (climbF && climbF.remove) climbF.remove(); climbF = null; setPlace('south', DROP_X - 40); P.face = 1; ph = 'drop'; G.state = 'wait';
        wait(50, () => talk(L3_WORDS.drop, () => { ph = 'track'; play(); holdMsg(); })); }, 900, 600); }
  }
  function getIn() {      // Scene 3: he gets in (a short veil), south off the road (the car: no longer used, build 654)
    way = 'car'; remember('way', 'car'); ph = 'veil';
    veil(() => { setPlace('south', DRIVE_FROM); ph = 'drive'; stg.a = stg.to = 0; Object.assign(car, { on: true, x: DRIVE_FROM - 100, v: 3.2, face: 1, a: 1, goAway: false }); cam = clamp(car.x + TRUCK.len / 2 - VW / 2, 0, PLACE.south.len - VW);
      G.state = 'wait'; wait(70, () => talk(L3_WORDS.drive, () => { ph = 'arrive'; G.state = 'wait'; })); }, 500, 400);
  }
  function drivesOff() { ph = 'parting';
    const go = () => wait(30, () => { car.v = 1.2; car.leave = 'straight'; ph = 'road'; play(); });      // build 336: straight on, over the brow, then far off
    if (stMoves() && stg.a > .5) { play(); ph = 'parting'; stWalkTo(car.x + 170, () => { stg.a = stg.to = 0; go(); }); }      // build 331: back round the car, in at its far side
    else { stg.to = 0; wait(20, go); } }
  function pick(home) {
    const k = L.asking; L.asking = null; RG = null; clearHint('l3'); G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    const i = home === true ? 0 : home === false ? 1 : 2;
    if (k === 'ask1') { talk(L3_WORDS.ask1[i].map((l, j) => i === 0 && j === 1 ? [l[0], l[1], null, () => stLater(40, -1, 'point')] : l), theOffer); return; }      // build 479: he points far ahead at the light
    if (k === 'ask2') {
      /* HE ALWAYS GOES WITH THE PROFESSOR, BY HIS OWN MISTAKE (build 1153, owner, of a way that kept to the road and missed the climb, the lodge, the mud and the ride: "shouldn't be road cause you miss too much", "I think he makes mistake isn't forced"; do not bring back the road as a way): the professor touched,
         he goes at once; the light touched, he looks to it a moment and says nothing, and then goes all the same (pp-l3-looked) */
      const go2 = () => talk(L3_WORDS.ask2[0], toClimb); remember('looked', i === 0 ? '0' : '1');
      if (i === 0) go2(); else { G.state = 'wait'; wait(100, () => talk(L3_WORDS.ask2[2].map(l => [l[0], l[1], null, () => stLater(20, -1, 'invite')]), () => { G.state = 'wait'; wait(50, go2); })); }
      return;
    }
    if (k === 'turn') { if (i === 1) turnBack(); else play(); return; }
    if (k === 'ask4') { const then = () => talk(L3_WORDS.door, bikeAsk); i === 1 ? (G.state = 'wait', wait(110, () => talk(L3_WORDS.ask4[1], then))) : talk(L3_WORDS.ask4[i === 0 ? 0 : 2], then); return; }
    if (k === 'ask5') {      // the ride down is still to come (steps 2 and 3): under a veil he is back on the road east
      remember('bike', i === 0 ? 'dirt' : 'bicycle');      // (two ways only: a third answer cannot come)
      lahcUnlock(); MOTO = true; HT = i === 1; loadBikes();      /* build 586: the bicycle answer rides the hardtail clip */      // the dirt bike: the motocross (build 515); the bicycle: the old grey ride until the mountain bike's clip is made
      { talk(L3_WORDS.ask5[i], () => lahmStart(() => { ph = 'veil'; G.state = 'wait'; veil(() => { phl.a = phl.to = 0; car.on = false; stg.a = stg.to = 0; enterRide(); }, 700, 600); })); return; }      // build 292: the bicycle, the ride down

    }
  }
  function finish(title) {
    G.state = 'end'; G.ended = false; ph = 'end';
    const c = document.getElementById('endc'); c.querySelector('h1').textContent = title;
    const ps = c.querySelectorAll('p'); ps[0].textContent = L.turned ? 'He turned back on his own.' : 'He went the easier way, and came back.'; ps[1].textContent = '';
    document.getElementById('on2').style.display = '';      /* on to the gate, the same night: a quick cut, no line (the clock, build 926) */
  }
  function update() {
    travColour(true); if ((R.eng || PED) && !RIDING()) engineOff();
    if (timer && G.t >= timer.at) { const f = timer.f; timer = null; f(); }
    phl.a += (phl.to - phl.a) * .04; phl.st += .4; stg.a += (stg.to - stg.a) * .06; stTick(); strangerFree();
    if (door.flick > 0) door.flick--;
    // the car: rolls in, brakes to a stop ahead of him; drives off; carries him south
    if (car.on) {
      if (ph === 'carcome') { const left = CAR_STOP - car.x; car.v = Math.min(car.v, Math.max(.4, Math.sqrt(Math.max(0, left)) * .26)); if (left < 1) { car.x = CAR_STOP; car.v = 0; ph = 'stopped';
        if (stMoves()) wait(30, () => { Object.assign(stg, { x: car.x + 150, a: 1, to: 1, face: -1, turnT: 0 }); stWalkTo(ST_X, () => wait(20, meet)); });      // build 331: out on the far side, round the back
        else wait(40, () => { stg.to = 1; wait(55, meet); }); } }
      if (car.goAway) { car.v = Math.min(car.v + .06, 9); if (car.x - cam > VW + 200) { car.on = false; car.goAway = false; } }
      if (car.leave === 'straight') { car.v = Math.min(car.v + .05, 3.4); if (car.x + TRUCK.len * .62 > TURN_J) car.leave = 'brow'; }
      else if (car.leave === 'brow') { car.v = Math.max(1.2, car.v - .015); car.sink = Math.min(1, (car.sink || 0) + .0055);      /* build 338: gentler (owner: "Descent can be more gradual"), about 3 s */
        if (car.sink >= 1) { car.on = false; car.leave = null; car.far = { s: 0, a: 0, wait: FAR_WAIT }; } }      // build 342: out again on the far road 30 s later
      if (ph === 'drive' || ph === 'arrive') { const left = DROP_X - car.x; if (left > 300) car.v = Math.min(car.v + .03, 3.6); else car.v = Math.max(0, Math.min(car.v, Math.sqrt(Math.max(0, left)) * .2)); if (left < 1) { car.x = DROP_X; car.v = 0;
          if (ph === 'arrive') { ph = 'drop'; setPlaceKeep(car.x - 50); P.face = 1; wait(30, () => talk(L3_WORDS.drop, () => { ph = 'leave'; G.state = 'wait'; car.v = .4; car.goAway = true; wait(80, () => { ph = 'track'; play(); holdMsg(); }); })); } } }
      car.x += car.v; car.spin += car.v / (TRUCK.r * TRUCK.len / TRUCK.w); carSprings();
    }
    if (car.far) { const F = car.far;      // build 336, 342: the car small and far off, up the valley
      if (F.wait > 0) F.wait = P.x > PH_ROAD - 820 ? 0 : F.wait - 1; else {      /* 30 s, or sooner once he nears Phillip, so it is out before Phillip is */ const p = farAt(F.s); F.s += .13 * (1 - .5 * F.s / FAR_TOT) * (.4 + .6 * Math.min(1, p.bend * .15)); F.a = Math.min(1, F.a + .02);
        if (F.s > FAR_TOT * .8) F.a = Math.max(0, 1 - (F.s - FAR_TOT * .8) / (FAR_TOT * .2)); if (F.s >= FAR_TOT) car.far = null; } }
    // the traveler
    if (RG && RG.quiet && G.state === 'choice' && G.t - RG.t > RG.quiet) { const k = L.asking; RG = null; clearHint('l3'); pick(k === 'ask4' ? false : null); }      // he says nothing
    const want = G.state === 'play' && (keys.r || held() || walksOn());
    if (want && !(RIDING() && forkOpen())) clearHint('l3');      // the fork's words stay while its rings do
    let limit = PLACE[place].len - 40;
    if (!RIDING() && LHS) lahSilence();
    if (RIDING()) { rideUpdate(want); cam += (clamp(P.x + Math.min(R.v * 16, 170) * (1 - .8 * LH.k) - VW * (.36 + .2 * (LH.cl || 0)),      /* build 466: as the lahar closes in the camera eases back to show it, him nearer the middle */ 0, PLACE[place].len - (NEXT_STRETCH[place] ? 0 : VW)) - cam) * Math.min(.3, .08 + R.v * .006);      /* the faster he goes, the closer the camera keeps up, so he stays left with the road ahead in view */      /* the camera looks ahead with speed, never so far he is lost at the left */ R.camOff = (R.camOff || 0) + (80 * clamp((slopeAt(P.x + 200) - .07) / .09) - (R.camOff || 0)) * .02; R.camY += (gAt(P.x) + R.camOff - R.camY) * .1;      /* on a steep run the camera sinks a little to show the road falling away ahead (owner, Dec 10) */ weatherTick(); return ashTick(); }
    if (place === 'road') {
      if (ph === 'walk' && P.x > 560 && !car.on) profCome();
      if (ph === 'profcome' || ph === 'meet') limit = MEET;
      if (ph === 'back') { limit = END_X; if (P.x >= BACK_X + 260 && !L.kept) { L.kept = 1; caption(L3_WORDS.keep); }
        if (P.x >= END_X - .5 && G.state === 'play') finish('He went back to the road.'); }
    } else {
      if (ph === 'track') { limit = DOOR_STOP;
        heavyK = 1 - .2 * clamp((P.x - DROP_X) / (DOOR_STOP - DROP_X));      // (Dec 17, owner: "when he walks up to [the monastery] don't make him walk so slow": slows to .8 at the door, was .55)
        ash.k = Math.max(ash.k, .2 + .6 * clamp((P.x - DROP_X) / (DOOR_STOP - DROP_X)));
        if (booms.length && P.x > booms[0]) { booms.shift(); boom(.7 + .3 * Math.random()); }
        if (P.x >= HEAVY_X && !L.heavy) { L.heavy = 1; caption(L3_WORDS.heavy); }
        if (P.x >= WRONG_X && !L.wrong && G.state === 'play' && !G.capQ.length && G.cap <= 0) { L.wrong = 1; standStill(); G.state = 'wait'; talk(L3_WORDS.wrong, turnAsk); }
        if (L.turned && P.x > TB_PH + 1000) phl.to = 0;
        if (P.x >= DOOR_STOP - .5 && G.state === 'play' && !G.capQ.length && G.cap <= 0) { ph = 'door'; standStill(); G.state = 'wait'; boom(.9); if (L.turned) wait(70, bikeAsk); else wait(150, () => { boom(.6); P.face = -1; wait(60, phComes); }); } }      // build 696 (owner: "flee, no knock"; in the book he never reaches the house): the mountain rumbles as he nears the door, he turns away, and Phillip comes
      if (ph !== 'drive' && ph !== 'arrive' && G.t % 540 === 270 && P.x > 3000) boom(.6);
    }
    let dir = want ? (P.face < 0 && ph === 'door' ? 0 : 1) : 0, wlo = 30;
    {      /* build 811 (owner: "should he be able to walk backwards in entire game"): in the calm stretches (the road before the professor, the walk up to the lodge, the road on past Phillip) a hold on the left fifth or the left arrow turns him by his own filmed turn (PTN, mirrored) and walks him back, no further than where the stretch began; forward again turns him round the same way; never in a story moment, the flight or the ride */
      const bkLo = RIDING() || G.state !== 'play' ? null : place === 'south' && ph === 'track' ? DROP_X - 50 : place === 'road' && ph === 'walk' ? 40 : null, canTurn = !!(SWAP && PTN3.ready);
      if (ph === 'turnback') { dir = 0; if (P.ptn && canTurn) { P.ptn.t += PT3_SP; if (P.ptn.t >= PTN.length - 1) { P.face = -1; P.ptn = null; } } else if (P.face > 0) { if (canTurn) { if (P.stand) P.ptn = { t: 0, d: -1 }; } else P.face = -1; } else if (P.x > TB_STOP + 1) { dir = -1; wlo = TB_STOP; } else turnMeet(); }
      else if (P.ptn) { dir = 0; P.ptn.t += PT3_SP; if (P.ptn.t >= PTN.length - 1 || !canTurn) { P.face = P.ptn.d; P.ptn = null; } }
      else if (bkLo != null && canTurn) {
        const hb = heldBack(), wf = want && !hb;
        if (hb) { if (P.face > 0) { dir = 0; if (P.stand) P.ptn = { t: 0, d: -1 }; } else if (P.x > bkLo + .5) { dir = -1; wlo = bkLo; } else dir = 0; }
        else if (wf && P.face < 0) { dir = 0; if (P.stand) P.ptn = { t: 0, d: 1 }; }
        else dir = wf ? 1 : 0; if (dir < 0) clearHint('l3'); } }
    if (place === 'south' && (ph === 'drive' || ph === 'arrive')) { /* he is in the car */ }
    else walk(dir, limit, wlo);
    // the camera: follows him, or the car while he rides in it
    let target = place === 'south' && (ph === 'drive' || ph === 'arrive') ? clamp(car.x + TRUCK.len / 2 - VW / 2, 0, PLACE.south.len - VW) : camFor(P.x);
    if (place === 'road' && car.leave) target = Math.max(target, Math.min(P.x - 70, car.x + TRUCK.len * .5 - VW * .62));      // build 336: the camera watches the car go, keeping him in the picture
    cam += (target - cam) * (ph === 'drive' || ph === 'arrive' ? .2 : .08);
    if (place === 'south') R.camY += (gAt(ph === 'drive' || ph === 'arrive' ? car.x + TRUCK.len / 2 : P.x) - R.camY) * .1;      // the view climbs with him
    ashTick();
  }
  function ashTick() {      // ash: a few pale flakes, more under the mountain
    const want2 = Math.round((place !== 'road' ? 70 : 24) * ash.k);
    while (ash.flakes.length < want2) ash.flakes.push({ x: Math.random() * VW, y: Math.random() * GY, v: .25 + Math.random() * .35, s: .5 + Math.random() * 1.1, ph: Math.random() * 7 });
    if (ash.flakes.length > want2) ash.flakes.length = want2;
    for (const f of ash.flakes) { f.y += f.v; f.x += Math.sin(G.t / 70 + f.ph) * .25 - .12; if (f.y > GY + 40) { f.y = -5; f.x = Math.random() * VW; } }
  }
  // THE RIDE'S WEATHER (build 397, owner: "Let's do it" to falling ash and steam vents along the long ride): spells of falling ash, flakes
  // at three depths drifting past at their own pace, the land behind hazed while it falls; and soft plumes of steam rising out of the ash
  // between the trunks, leaning with the wind. All in code: the plumes are worked out from the clock (no state), one soft puff drawn many times.
  const hsh = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const SPELL = 6400;      // a spell of heavy ash comes along the road about every other stretch of this length
  function ashSpell(x) { if (!RIDING() || place === 'down') return 0; const i = Math.floor(x / SPELL), f = x / SPELL - i;
    if (x < RIDE_FROM + 2500 || hsh(i + 3) < .4) return 0; const a = .25 + .45 * hsh(i + 9), b = a + .3 + .15 * hsh(i + 17);
    return sstep(a, a + .07, f) * (1 - sstep(b - .07, b, f)); }
  const WX = { k: 0, flakes: [], lastCam: 0 };
  let PUFF = null;
  const puffPic = () => { if (PUFF) return PUFF; PUFF = document.createElement('canvas'); PUFF.width = PUFF.height = 64; const q = PUFF.getContext('2d'), g = q.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(246,242,240,1)'); g.addColorStop(.45, 'rgba(240,235,233,.6)'); g.addColorStop(1, 'rgba(236,230,228,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); return PUFF; };
  function weatherTick() {
    WX.k += (ashSpell(P.x) - WX.k) * .01;
    const dc = cam - WX.lastCam; WX.lastCam = cam; const jump = Math.abs(dc) > 400;
    const want = Math.round(520 * WX.k);
    while (WX.flakes.length < want) { const z = Math.random(), d = z < .5 ? .12 : z < .85 ? .3 : .6;      // far, middle, near
      WX.flakes.push({ x: Math.random() * (VW + 200) - 100, y: Math.random() * VH - (WX.flakes.length > want - 3 ? 0 : 0), d, v: (.35 + Math.random() * .4) * (.6 + d), s: d === .6 ? 3.2 + Math.random() * 2.4 : d === .3 ? 2.1 + Math.random() * 1.4 : 1.3 + Math.random() * 1, ph: Math.random() * 7, sh: Math.floor(Math.random() * 8), rot: Math.random() * 7, spin: (Math.random() - .5) * .06, tb: .02 + Math.random() * .05, tp: Math.random() * 7 }); }
    if (WX.flakes.length > want) WX.flakes.length = want;
    for (const f of WX.flakes) { if (!jump) f.x -= dc * f.d; f.rot += f.spin; f.tp += f.tb; const fl = Math.cos(f.tp); f.x += Math.sin(G.t / 80 + f.ph) * .3 + Math.sin(G.t / 37 + f.ph * 2.3) * .45 * (.5 + f.d) * (.5 + .5 * Math.sin(G.t / 190 + f.ph)) - .5 * f.d + fl * .55 * f.d;      /* build 620 (owner: "Maybe a little bit of movement"): a quicker swirl on top of the slow drift, coming and going in its own time, and a wider flutter as it tumbles */ f.y += f.v * (.55 + .45 * Math.abs(fl));      // build 458: a flake flutters as it tumbles, drifting sideways and falling slower while it lies flat
      if (f.y > VH + 6) { f.y = -6; f.x = Math.random() * (VW + 200) - 100; } if (f.x < -110) f.x += VW + 220; if (f.x > VW + 110) f.x -= VW + 220; }
  }
  function drawHaze(c) {      // while the ash falls the land behind is dimmer and greyer, most up high
    if (WX.k < .01) return; const g = c.createLinearGradient(0, 0, 0, GY + 40);
    g.addColorStop(0, `rgba(150,140,142,${.42 * WX.k})`); g.addColorStop(.6, `rgba(166,156,156,${.26 * WX.k})`); g.addColorStop(1, `rgba(170,160,160,${.08 * WX.k})`);
    c.fillStyle = g; c.fillRect(0, -UPX, VW, GY + 40 + UPX);
  }
  const VENT = 520, VENT_D = () => depthOf(place, 'near');      // a vent every so often on the hillside, in the near layer's own coordinates
  let UPX = 0;      // build 481: how far above the picture's top the drawn-back camera sees (drawScene's ext)
  const NEAR_FOOT = GY - 112, NEAR_EXT = 200;      // build 429: the trunks' feet in the near bake
  const nearSlide = x => clamp(VH * (.5 + .29 * x / VW) - NEAR_FOOT, -NEAR_EXT, NEAR_EXT);      /* build 616 (owner: "just a tad higher than a 6th"): the right end a little higher, about a fifth up from the bottom */      /* build 613 (owner: "make the whole tree layer start a little lower ... halfway down ... matches the average slope"): the line from halfway down at the left to a sixth up from the bottom at the right, the same slope, lower */      /* build 592 (owner: "make like a diagonal line from about a third from the top on the left to about a third from the bottom on the right ... not keying off the contours"): the trunks' feet on one FIXED line on the screen, never pushed up by the road, so the forest no longer rises and falls with his speed; the road's cut bank covers their feet where it comes up: do not bring back keying them to the road */      // build 458: how far the hillside is slid down at screen x (nearSlices), for anything that stands on it
  function nearSlices(c, im, hd, hw, u, y, w, h, ext) {      // build 429 (owner: "have the trees follow the contour of the road"): the hillside laid in 8 px columns, each stretched so the trunks' feet follow the road's line on the screen (the trunks stay upright)
    const y0 = GY, wrap = !!WRAP[place];      // build 431 (owner: "Base of trunks shouldn't hit road later - space should be uniform"): measured from the road itself, not from where he is, so the gap above the cut stays the same wherever the camera sits
    const piece = (src, sx, sw, dx, s) => c.drawImage(src, sx * BAKE_K, 0, sw * BAKE_K, src.height, dx, y - NEAR_EXT + s, sw + .5, h);      // build 433 (owner: "Yes shift for sure - that's more realistic"): each column SLID by the road's height there, never stretched, so every tree keeps its painted shape
    for (let x = 0; x < VW; x += 8) { const v = u + x, s = nearSlide(x);      /* build 434 (owner: "the up and down doesn't need to be tied to the contours of the road so tightly. Imagine a line going diagonally from approximately midway on the left side to approximately 3/4 down on the right side"): the trunks' feet on that steady diagonal, kept clear of the cut bank where the road comes up close */
      if (hd && v < hw) { const sw = Math.min(8, hw - v); piece(hd, v, sw, x, s); if (sw < 8) piece(im, 0, 8 - sw, x + sw, s); }
      else { const sx = wrap ? (((v - hw) % w) + w) % w : v, sw = Math.min(8, w - sx); if (sw > 0) piece(im, sx, sw, x, s); if (wrap && sw < 8) piece(im, 0, 8 - sw, x + Math.max(0, sw), s); }
    }
    const top = y - NEAR_EXT, M = 260; if (!(ext > 0)) return;      // build 481 (owner: "The sky above looks like a band - can we extend trees up in to smoke?"): drawn back, the forest carries on up above the bake, its top band laid again MIRRORED upward, so every trunk runs on without a seam into the smoke
    for (let x = 0; x < VW; x += 8) { const v = u + x, s = nearSlide(x), t0 = top + s; if (t0 < -VH) continue;
      let src = im, sx = wrap ? (((v - hw) % w) + w) % w : v; if (hd && v < hw) { src = hd; sx = v; } const sw = Math.min(8, (src === hd ? hw : w) - sx); if (sw <= 0) continue;
      c.save(); c.translate(0, 2 * t0); c.scale(1, -1); c.drawImage(src, sx * BAKE_K, 0, sw * BAKE_K, M * BAKE_K, x, t0, sw + .5, M); c.restore(); } }
  const bx0 = (i, u) => i * VENT + hsh(i + 41) * VENT * .8 - u;
  function drawSteam(c) {
    if (!RIDING() || place === 'down') return; const im = puffPic(), u = cam * VENT_D(), t = G.t;
    c.save();
    for (let i = Math.floor((u - 200) / VENT); i <= Math.floor((u + VW + 260) / VENT); i++) {
      if (hsh(i * 1.7 + 5) < .4) continue;      // some places have no vent
      const bx = i * VENT + hsh(i + 41) * VENT * .8 - u, by = 210 + hsh(i + 77) * 150 + nearSlide(clamp(bx0(i, u), 0, VW - 1)),      /* build 458 (fix): the vent moves with the slid hillside, so its plume stays on the slope */ big = .55 + hsh(i + 91) * .7, life = 260 + hsh(i + 13) * 120, N = 9;
      const vy = Math.min(by, NEAR_FOOT + nearSlide(clamp(bx, 0, VW - 1)) - 40);      // never below the trunks' feet
      for (let k = 0; k < N; k++) { const by = vy, a = ((t + k * life / N + hsh(i) * life) % life) / life;      // each puff's age, 0 to 1
        const r = (14 + a * 90) * big, x = bx - Math.pow(a, 1.4) * 120 * big + Math.sin(a * 5 + i) * 6, y = by - a * 190 * big;
        c.globalAlpha = Math.min(1, a * 6) * Math.pow(1 - a, 1.6) * .75 * (1 - WX.k * .3);
        c.drawImage(im, x - r, y - r * .8, r * 2, r * 1.6); } }
    c.restore();
  }
  // A BURNED-OUT PICKUP on the road's far shoulder, twice along the long stretch (build 401, owner: "let's get that burnout pickup"): the props
  // sheet's rusted pickup burned in code (sources/level3/props/burn-pickup.py, assets/l3-pickup.webp), true size (about 5.3 m to his 1.8),
  // standing on the verge above the road, tilted with the slope, its wheels sunk in the ash.
  const WRECKS = [[15200, 1], [40800, -1]], WRECK_W = 430;
  let wreckIm = null;
  function drawWrecks(c) {
    if (place !== 'd2') return; if (!wreckIm) { wreckIm = new Image(); wreckIm.src = 'assets/l3-pickup.webp?v=' + PACK_V; return; } if (!wreckIm.complete || !wreckIm.naturalWidth) return;
    const h = WRECK_W * wreckIm.naturalHeight / wreckIm.naturalWidth;
    for (const [wx, face] of WRECKS) { const x = wx - cam; if (x < -WRECK_W || x > VW + WRECK_W) continue;
      const UP = 34, y = sy(wx) - 6 - UP, a = Math.atan(slopeAt(wx));      // build 474 (owner: "Pick up can move"): up off the road onto the cut bank, its wheels sunk in the bank's drifted ash, so the whole road shows clear below it
      c.save(); c.beginPath(); c.moveTo(x - WRECK_W, -10); c.lineTo(x + WRECK_W, -10);      // nothing of it below the road's far edge: its feet in the ash
      for (let u = x + WRECK_W; u >= x - WRECK_W; u -= 12) c.lineTo(u, sy(u + cam) - 6 - UP + 1); c.closePath(); c.clip();
      c.fillStyle = 'rgba(30,22,26,.3)'; c.beginPath(); c.ellipse(x, y, WRECK_W * .5, 5, a, 0, 7); c.fill();
      c.translate(x, y + 7); c.rotate(a); c.scale(face, 1); c.drawImage(wreckIm, -WRECK_W / 2, -h, WRECK_W, h);
      for (const f of [-.278, .339]) { const mx = f * WRECK_W; c.save(); c.scale(1, .16); const g = c.createRadialGradient(mx, 0, 0, mx, 0, 84);      // ash drifted low against each wheel
        g.addColorStop(0, 'rgba(132,114,106,.9)'); g.addColorStop(.5, 'rgba(132,114,106,.5)'); g.addColorStop(1, 'rgba(132,114,106,0)'); c.fillStyle = g; c.fillRect(mx - 84, -84, 168, 168); c.restore(); }
      c.restore(); }
  }
  // THE LAHAR (owner, Dec 10: "a massive flow behind him hitting the trees and knocking them over and enveloping the whole left side"; the look
  // is the owner's chosen painting, sources/level3/lahar/modal-look-b1.png, made free on Modal and cut apart by cut-b1.py): on the long stretch
  // a surge of mud follows him down the road a few lengths behind, its top rolling down to a snout on the road (the painting's own streaked mud
  // and snapped trunks, sliding along inside it, assets/l3-lahar-mud.webp); an ash cloud boils up off it and swallows the slope on the left
  // (the painting's billows, assets/l3-lahar-cloud.webp, stamped and rolled); burned trunks just ahead of it lean, fall and are swallowed.
  // A LOOK ONLY for now: it keeps its distance and never reaches him (how it chases him in play is still to be agreed with the owner).
  const LH = { on: false, x: 0, k: 0, flow: 0, trees: [], logs: [], nextTree: 0, t: 0, drops: [] }, LH_FROM = 900, LH_H = 350, LH_TAU = 120;      // build 479 (owner: "make [the traveler] about 1/2 his current size relative to lahar"): the flow twice as tall, about two and a half times his height (was 175)
  let lhMud = null, lhCloud = null, lhPuff = null, lhBody = null, lhBand = null, lhCrest = null, lhFront = null;
  const ok = im => im && im.complete && im.naturalWidth;
  function puffSprite() {      // a soft pale puff of spray, drawn once: a few overlapping blobs, so it is never a perfect circle
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const q = cv.getContext('2d');
    for (const [x, y, r, a] of [[64, 66, 52, .55], [46, 58, 30, .5], [82, 54, 34, .45], [60, 80, 26, .4], [76, 76, 24, .35]]) { const g = q.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(208,198,186,${a})`); g.addColorStop(.6, `rgba(196,186,174,${a * .45})`); g.addColorStop(1, 'rgba(190,180,170,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); }
    return cv; }
  const LH_V = 11, LH_NEAR = 95, LH_FAR = 1300;      // build 459 (owner: "Catch up when he slows and disappear when he goes fast"): the flow runs at its own steady pace, LH_V a tick; slower than that he loses ground and it comes up close behind him (never nearer than LH_NEAR, it never reaches him); faster, it falls back out of sight, but never further than LH_FAR, so it is soon back when he slows
  const lhShift = d => { LH.x += d; LH.nextTree += d; for (const t of LH.trees) t.x += d; for (const l of LH.logs) l.x += d; };      // the hairpin moves the world under him
  // THE LAHAR'S SOUND (build 463, owner: "Give it sounds please"), made in code: one loop of noise through three filters, a deep rumble
  // (most of it below a phone's reach, for headphones), a rushing roar in the band a phone's speaker carries (about 650 Hz), and a
  // gravelly grind above it, all swelling as it comes up behind him and dying away as he outruns it; now and then a boulder knocks over
  // inside it, and a burned trunk cracks as the mud takes it.
  let LHS = null;
  function lahSound(cl) {
    if (!audio()) return;
    if (!LHS && cl > 0) { const src = AC.createBufferSource(); src.buffer = NOISE; src.loop = true; LHS = { next: 60 };
      for (const [k, type, f, q] of [['body', 'lowpass', 150, .7], ['rush', 'bandpass', 650, .7], ['grind', 'bandpass', 1500, 1.3]]) { const fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.value = 0; src.connect(fl); fl.connect(g); g.connect(SFXG); LHS[k] = g; }
      src.start(0, Math.random()); }
    if (!LHS) return; const t = AC.currentTime, surge = .8 + .2 * Math.sin(LH.t * .045) + .08 * Math.sin(LH.t * .13);
    LHS.body.gain.setTargetAtTime(.3 * cl, t, .25); LHS.rush.gain.setTargetAtTime(.11 * cl * surge, t, .25); LHS.grind.gain.setTargetAtTime(.035 * cl * surge, t, .3);
    if (cl > .3 && --LHS.next <= 0) { LHS.next = 35 + Math.random() * 70; sweep(150 + Math.random() * 60, 55, .45, .07 * cl, false); hiss(800 + Math.random() * 500, 2.5, .03 * cl, .18); }      // a boulder knocking over inside it
  }
  const lahCrack = cl => { if (!audio() || cl < .15) return; hiss(2300, 3, .04 * cl, .12); hiss(1200, 2, .03 * cl, .3, 'bandpass', .05); sweep(320, 90, .5, .035 * cl, false, .05); };      // a burned trunk snapping as it goes over
  const lahSilence = () => { if (LHS && AC) for (const k of ['body', 'rush', 'grind']) LHS[k].gain.setTargetAtTime(0, AC.currentTime, .4); };
  function newLog(x, v, i, len, a) {      // build 485: a burned trunk caught in the mud: its middle, caked dark, cut once
    const [bx, by, bw, bh] = TRUNKS[i], tk = pics().trunks, k = len / (bh * .55), o = document.createElement('canvas'); o.width = Math.max(4, Math.ceil(bw * k)); o.height = Math.ceil(len); const q = o.getContext('2d');
    if (tk.complete && tk.naturalWidth) { q.drawImage(tk, bx, by + bh * .2, bw, bh * .55, 0, 0, o.width, o.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(52,44,40,.55)'; q.fillRect(0, 0, o.width, o.height);
      const g = q.createLinearGradient(0, 0, 0, o.height); for (const [p, al] of [[0, .7], [.12, 0], [.88, 0], [1, .7]]) g.addColorStop(p, `rgba(70,60,55,${al})`); q.fillStyle = g; q.fillRect(0, 0, o.width, o.height); }      // its broken ends sunk in mud
    return { x, v, a, ph: Math.random() * 6, tilt: (Math.random() - .5) * .3, w: (Math.random() < .5 ? -1 : 1) * (.008 + Math.random() * .01), len, cv: o, age: 0 }; }
  function lahReset() { Object.assign(LH, { on: false, k: 0, cl: 0, trees: [], logs: [], t: 0, drops: [] }); lahSilence(); }
  const LAHAR_ON = false;      // build 594 (owner: "we can just remove the Lahar flow for right now. It's sort of distracting"): the lahar no longer follows him on the ride; it is to come back as one moment up on the mountain at the start (owner: "Up on the mountain", "you could almost have it roll over monastery"), never chasing him. Its code kept
  function lahTick() {
    if (!lhMud) { lhMud = img('assets/l3-lahar-mud.webp'); lhCloud = img('assets/l3-lahar-cloud.webp'); lhPuff = puffSprite(); lhBand = img('assets/l3-lahar-band.webp?v=468'); lhCrest = img('assets/l3-lahar-crest.webp?v=468'); lhFront = img('assets/l3-lahar-front.webp?v=468'); }
    const live = LAHAR_ON && ((place === 'd2' && P.x > LH_FROM) || (place === 'down' && P.x < PUSH_X - 900));
    if (!LH.on) { if (!live) { lahSilence(); return; } Object.assign(LH, { on: true, x: P.x - 900, k: 0, trees: [], logs: [], nextTree: P.x - 500 }); }
    LH.t++; LH.k = clamp(LH.k + (live ? .01 : -.006)); if (!live && LH.k <= 0) { LH.on = false; return; }
    LH.cl = LH.k * clamp(1 - (P.x - LH.x - LH_NEAR) / 950); lahSound(LH.cl);      // build 463: louder the closer it is
    const x0 = LH.x; if (live) LH.x = clamp(LH.x + LH_V, P.x - LH_FAR, P.x - LH_NEAR); const dx = LH.x - x0; LH.flow += dx * 1.15 + 1.2;      // its surface runs a little faster than its front
    // build 485 (owner: "think about physics"): burned trunks standing in the forest just ahead of the front. As the mud nears, the ground shakes
    // under it; when the mud reaches its foot it cracks, mud is flung up off it, and it goes over: pushed at the foot and pulled
    // by its own weight, faster and faster (a falling pole: its turn quickens with the sine of its lean, slower for a taller tree); once down its
    // broken top is taken INTO the flow as a log (LH.logs)
    const BH = LH_H * 1.15, SK = BH / 201, noseAt = v => LH.x + 26 - 72 * SK * Math.pow(clamp(v / BH), 1.5);      // the front's x (world) at height v above the road
    if (live && LH.x > LH.nextTree) { LH.nextTree = LH.x + 110 + Math.random() * 150; const up = Math.random() * 150;
      if (LH.trees.length < 5) LH.trees.push({ x: LH.x + 90 + Math.random() * 110, up, i: (Math.random() * 18) | 0, h: 420 - up * 1.3, a: 0, w: 0, gone: 0, mir: Math.random() < .5 }); }
    for (const t of LH.trees) { const hit = noseAt(70 + t.up * .8) > t.x - 6;
      if (!t.hit) { const d = t.x - noseAt(70 + t.up * .8); t.a = d < 60 ? .05 * (1 - d / 60) * (1 + Math.sin(LH.t * 1.7 + t.x)) : 0;      /* the ground shaking under it as the mud comes on */ if (hit) { t.hit = 1; t.w = .004; lahCrack(LH.k * clamp(1 - (P.x - t.x) / 1100));
        for (let j = 0; j < 7; j++) LH.drops.push({ x: t.x - 4 + Math.random() * 10, y: t.fy || sy(t.x) - 80, vx: 1 + Math.random() * 3.5, vy: -3 - Math.random() * 3.5, r: 1.6 + Math.random() * 2.4, life: 70 }); } }
      else { t.w += .00025 + .0008 * Math.sin(t.a) * 300 / t.h; t.w *= .992; t.a = Math.min(1.4, t.a + t.w);
        if (t.a > 1.15 && !t.log) { t.log = 1; if (LH.logs.length < 4) LH.logs.push(newLog(t.x + Math.sin(t.a) * t.h * .45, BH * (.55 + .2 * Math.random()), t.i, t.h * .55, t.a)); }
        if (t.a > 1.0) t.gone += .06; } }
    LH.trees = LH.trees.filter(t => t.gone < 1 && t.x > cam - 400);
    // the logs ride IN the flow: its surface runs faster than its front, and fastest high up, so whatever it carries is driven forward to the
    // nose, turning over as it goes, and at the nose rolls down the face and is buried at the toe (a debris flow's front is always its
    // heaviest part). Now and then one is carried up from below.
    if (live && LH.t % 90 === 0 && LH.logs.length < 3) LH.logs.push(newLog(LH.x - 250 - Math.random() * 450, BH * (.25 + .5 * Math.random()), (Math.random() * 18) | 0, 120 + Math.random() * 90, Math.random() * 3));
    for (const l of LH.logs) { const nx = noseAt(l.v);
      if (!l.over && l.x + l.len * .3 < nx) { l.x += dx + 1.2 + 2.6 * l.v / BH; l.v = Math.max(BH * .12, l.v - .15); }
      else { l.over = 1; l.v -= 3.2; l.x = Math.max(l.x + dx, noseAt(l.v) - l.len * .3); l.w *= 1.01; }      // over the nose and down its face
      l.ph += l.w; l.a = l.over ? l.a + l.w * 4 : Math.PI / 2 + .4 * Math.sin(l.ph) + l.tilt; l.age++; }      // carried, it lies along the flow and rocks; over the nose it rolls
    LH.logs = LH.logs.filter(l => l.v > 12 && l.x > cam - 700);
    if (live && LH.t % 9 === 0 && LH.drops.length < 8) LH.drops.push({ x: LH.x + 10, y: sy(LH.x) - 20 - Math.random() * 60, vx: dx + 1 + Math.random() * 2.5, vy: -2 - Math.random() * 2.5, r: 1.5 + Math.random() * 2, life: 60 });      // mud flung forward off the nose
    for (const d of LH.drops) { d.x += d.vx; d.vy += .25; d.y += d.vy; d.life--; if (d.y > sy(d.x) + 2) d.life = Math.min(d.life, 6); } LH.drops = LH.drops.filter(d => d.life > 0);
  }
  function drawLahar(c) {
    if (!LH.on || LH.k <= 0 || !lhMud || !lhMud.complete || !lhMud.naturalWidth) return;
    const fx = LH.x - cam; if (fx < -40) return;
    c.save();
    let g;
    // the falling trunks (behind the mud: it swallows them)
    const tk = pics().trunks;
    if (tk.complete && tk.naturalWidth) for (const t of LH.trees) { const [X0, Y0, w, h] = TRUNKS[t.i], x = t.x - cam, k = t.h / h;      // build 485: standing among the forest's own trunks, toned as they are, its foot where theirs are
      const y = t.fy = NEAR_FOOT + nearSlide(clamp(x, 0, VW - 1)) + 4 - t.up;
      if (!t.cv) { const o = t.cv = document.createElement('canvas'); o.width = Math.ceil(w * k); o.height = Math.ceil(h * k); const q = o.getContext('2d'); if (t.mir) { q.translate(o.width, 0); q.scale(-1, 1); }
        q.drawImage(tk, X0, Y0, w, h, 0, 0, o.width, o.height); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = ramp(PD().trunk, .35 + .4 * (1 - t.up / 150)); q.globalAlpha = .55; q.fillRect(0, 0, o.width, o.height); }
      c.save(); c.globalAlpha = (1 - t.gone) * LH.k * LH.k;      /* under the mud's sheet, drawn next, which hides what it has reached */ c.translate(x, y); c.rotate(t.a); c.drawImage(t.cv, -t.cv.width / 2, -t.cv.height + 4); c.restore(); }
    // build 485: over the falling trunks too, as over the forest. The whole left side enveloped: a haze of ash over the slope, thick at the left, thinning toward him
    g = c.createLinearGradient(0, 0, fx + 160, 0); g.addColorStop(0, `rgba(122,112,108,${.78 * LH.k})`); g.addColorStop(.7, `rgba(134,124,118,${.45 * LH.k})`); g.addColorStop(1, 'rgba(134,124,118,0)');
    c.fillStyle = g; c.fillRect(0, -UPX, fx + 160, VH + UPX);      // build 485: from above the old top too
    // the BODY: the churning band of mud, boulders and snapped trunks from the second paid clip (big.mp4, cut-body.py), playing on its own at
    // 12 pictures a second, each dissolving into the next, its foot on the road, tilted with it. The FRONT is drawn here in code (owner: "the front
    // edge be computer generated ... because it's got to flow right"): a steep, lumpy, bulging nose whose lumps roll down its face as it comes,
    // boulders tumbling at its toe, mud flung forward that falls back under gravity.
    const BH = LH_H * 1.15, BW = BH * 640 / 195, a = Math.atan(slopeAt(LH.x)) * .85, ry = sy(LH.x) + 8;
    const SK = BH / 201, frontAt = h => fx + 26 - 72 * SK * Math.pow(h / BH, 1.5) + 12 * SK * Math.sin(h * .045 / SK + LH.t * .12) + 6 * SK * Math.sin(h * .09 / SK + LH.t * .19);      // its lean and lumps grow with it      // the nose at height h above the road: broad lumps that roll down its face (build 458: no fine ripple, it aliased into a sawtooth)
    const top = []; for (let u = 0; u <= 1.0001; u += .05) { const x = fx - BW * (1 - u) * .9; top.push([x, ry - BH * .82 + 6 * Math.sin(x * .03 + LH.t * .05)]); }      // its top, for the spray and the cloud
    if (ok(lhBand)) {
      // build 471 (owner: "The two pieces need blending - can we combine animations in one? Also edge needs work"): the band on the road and the
      // spill down the bank are ONE sheet of painted mud now: one clip from its crest to the foot of the screen, one field of the painting laid in
      // columns that follow the road, row under row, all sliding with the same flow; and ONE front edge from its top to the bottom of the screen,
      // bulging over the road and leaning back down the bank, softened, lapping, with lumps of mud rolling down it.
      const R0 = x => sy(x + cam) + 8, yBot = VH + 24, DROP = yBot - ry;
      const lap = (v, k) => 8 * Math.sin(v * .035 - LH.t * .09 + k) + 4 * Math.sin(v * .08 - LH.t * .17 + 2 * k);
      const edgeX = v => v <= 0 ? frontAt(-v) : frontAt(0) - 150 * Math.pow(v / DROP, 1.3) + lap(v, 0) * clamp(v / 40);
      const bh = BH * 1.12, bw = bh * lhBand.naturalWidth / lhBand.naturalHeight, IK = lhBand.naturalWidth / bw, topY = x => R0(x) - bh + 6;
      const sheet = grow => { c.beginPath(); c.moveTo(-10, yBot); for (let x = -10; x < edgeX(-BH - 30); x += 12) c.lineTo(x, topY(x));
        for (let v = -BH - 30; v <= DROP; v += 4) c.lineTo(edgeX(v) + grow, ry + v); c.lineTo(-10, yBot); c.closePath(); };
      const edgePath = (dx = 0) => { c.beginPath(); for (let v = -BH * .95; v <= DROP; v += 4) c.lineTo(edgeX(v) + dx, ry + v); };
      const xMax = Math.min(VW, frontAt(0) + 40), COL = 24;
      c.save(); sheet(0); c.clip();
      g = c.createLinearGradient(0, ry - BH, 0, yBot); g.addColorStop(0, '#5e534d'); g.addColorStop(.35, '#4f4540'); g.addColorStop(1, '#2f2826'); c.globalAlpha = LH.k; { const yt = Math.min(topY(-10), topY(xMax), ry - BH - 80) - 20; c.fillStyle = g; c.fillRect(-10, yt, xMax + 60, yBot - yt); }      /* build 485: up to the sheet's own top, wherever the road lifts it (a level top showed as a line) */      // wet mud under the painting, so no gap shows the ground
      const m = (R0(xMax) - R0(0)) / Math.max(1, xMax), r0 = R0(0);      // the painting tilted along the road as one piece (a shear: its uprights stay upright), never cut into steps
      const row = (yTop, h, off) => { const w = h * lhBand.naturalWidth / lhBand.naturalHeight; for (let x = (((off % w) + w) % w) - w; x < xMax + w; x += w) c.drawImage(lhBand, x, yTop, w + 1, h); };
      c.save(); c.transform(1, m, 0, 1, 0, 0);
      c.globalAlpha = LH.k; row(r0 - bh + 16, bh, LH.flow * .55);      // the flow itself, its foot on the road
      for (let i = 0, v = -30; v < DROP; i++) { const t = clamp(v / DROP), rh = 120 + 130 * t, dr = (LH.flow * .35) % (rh * .5);      // and the same mud pouring on down the bank, row under row
        c.globalAlpha = LH.k * (.75 - .3 * t); row(r0 + v + dr - rh * .25, rh, LH.flow * (.5 + .08 * i) + i * 397); v += rh * .5; }
      c.restore();
      for (const l of LH.logs) { const x = l.x - cam, y = R0(x) - l.v;      // build 485: the logs carried in it, half sunk
        c.save(); c.globalAlpha = LH.k * .9 * Math.min(1, l.age / 20) * clamp(l.v / 60); c.translate(x, y); c.rotate(l.a); c.drawImage(l.cv, -l.cv.width / 2, -l.cv.height / 2); c.restore(); }
      g = c.createLinearGradient(0, ry, 0, yBot); g.addColorStop(0, 'rgba(46,39,36,0)'); g.addColorStop(.25, 'rgba(46,39,36,.3)'); g.addColorStop(1, 'rgba(30,25,23,.72)'); c.globalAlpha = LH.k; c.fillStyle = g; c.fillRect(-10, ry - 10, xMax + 60, yBot);      // darker down the bank, nearer us
      if (ok(lhCrest)) for (let k = 0; k < 3; k++) {      // build 466: breaking crests ride forward along its top
        const ph = ((LH.flow * .0011 + k / 3) % 1), ch = BH * (.5 + .12 * hsh(k + 41)), cw = ch * lhCrest.naturalWidth / lhCrest.naturalHeight, x = fx - BW * .95 + ph * (BW * .9) - cw * .7, rise = Math.sin(Math.PI * ph);
        c.globalAlpha = LH.k * rise * .95; c.drawImage(lhCrest, x, R0(x + cw / 2) - 8 - BH * .78 - ch * .55 * rise + ch * .2, cw, ch); }
      c.restore();
      // THE EDGE: a soft shoulder of mud straddling it (wide, faint, then narrower), a dark wet rim just inside, and lumps rolling down its face
      c.save(); c.lineJoin = 'round'; c.strokeStyle = 'rgba(78,68,63,1)';
      for (const [lw, al] of [[26, .14], [14, .22], [6, .3]]) { c.globalAlpha = LH.k * al; c.lineWidth = lw; edgePath(-2); c.stroke(); }
      c.globalAlpha = LH.k * .35; c.strokeStyle = 'rgba(30,25,23,1)'; c.lineWidth = 2.2; edgePath(-5); c.stroke();
      for (let k = 0; k < 9; k++) { const ph = (LH.t * .004 + k / 9) % 1, v = -BH * .9 + ph * (DROP + BH * .9), x = edgeX(v) - 4, y = ry + v, r = (10 + 10 * hsh(k + 61)) * SK * (v > 0 ? 1 + v / DROP : 1);      // each lump carried down the face, over the road's edge, down the bank
        const lg = c.createRadialGradient(x - r * .2, y - r * .3, 0, x, y, r * 1.2); lg.addColorStop(0, 'rgba(112,100,92,.9)'); lg.addColorStop(.5, 'rgba(70,60,56,.85)'); lg.addColorStop(1, 'rgba(60,51,48,0)');
        c.globalAlpha = LH.k * .45 * Math.sin(Math.PI * ph); c.fillStyle = lg; c.beginPath(); c.ellipse(x, y, r * 1.6, r * .7, .5, 0, 7); c.fill(); }
      // boulders rolling over and over at its toe, each carried up the face, over, and down under the nose again
      for (let k = 0; k < 4; k++) { const ph = (LH.t * .012 + k * .27) % 1, h = BH * .45 * Math.sin(Math.PI * ph), r = (7 + k * 2.5) * SK, x = frontAt(h) - r * 1.1, y = ry - h;
        c.save(); c.globalAlpha = LH.k * Math.min(1, Math.sin(Math.PI * ph) * 3) * .9; c.translate(x, y); c.rotate(LH.t * .09 + k * 1.7);
        g = c.createLinearGradient(-r, -r, r, r * .4); g.addColorStop(0, '#3e3532'); g.addColorStop(.55, '#5a4f4b'); g.addColorStop(1, '#7c706a');
        c.fillStyle = g; c.beginPath(); for (let j = 0; j < 9; j++) { const an = j / 9 * 6.283, rr = r * (.78 + .22 * Math.sin(j * 2.3 + k * 5.1)); c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr * .8); } c.closePath(); c.fill(); c.restore(); }
      // build 470: and up the CUT BANK on the far side of the road: just ahead of the nose the mud runs up the bank in a lapping tongue
      { const nx = frontAt(0) + 4, tip = nx + 40 + 18 * Math.sin(LH.t * .07), base = x => sy(x + cam) - 6, lip = x => base(x) - CUT_H + 6;
        const edge = x => { const u = clamp((tip - x) / (tip - nx + 60)); return base(x) - (base(x) - lip(x)) * Math.pow(u, .6) * (.75 + .25 * Math.sin(x * .08 - LH.t * .12)); };
        c.save(); c.beginPath(); c.moveTo(nx - 80, base(nx - 80) + 2); for (let x = nx - 80; x <= tip; x += 4) c.lineTo(x, edge(x)); c.lineTo(tip, base(tip) + 2); c.closePath();
        g = c.createLinearGradient(0, lip(nx), 0, base(nx)); g.addColorStop(0, '#6a5f58'); g.addColorStop(1, '#4e4540'); c.globalAlpha = LH.k; c.fillStyle = g; c.fill(); c.clip();
        { const h = CUT_H * 1.6, w = h * lhBand.naturalWidth / lhBand.naturalHeight; c.globalAlpha = LH.k * .85; for (let x = nx - 80 - ((LH.flow * .5) % w); x < tip + 4; x += w) c.drawImage(lhBand, x, base(nx) - h + 8, w + 1, h); }
        c.restore(); }
      // mud flung forward off the nose, falling back under gravity
      for (const d of LH.drops) { c.globalAlpha = LH.k * Math.min(1, d.life / 10); c.fillStyle = '#4d413d'; c.beginPath(); c.ellipse(d.x - cam, d.y, d.r, d.r * .8, 0, 0, 7); c.fill(); }
      c.restore();
    }
    const crestAt = x => { if (x <= top[0][0]) return top[0][1]; for (let i = 1; i < top.length; i++) if (x <= top[i][0]) { const [x0, y0] = top[i - 1], [x1, y1] = top[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return null; };
    // spray thrown off the snout and the crest, soft, never between him and the road
    if (lhCloud.complete && lhCloud.naturalWidth) {
      for (let i = 0; i < top.length - 1; i++) { const [x, y] = top[i], q = (i * 7.3 + LH.t * .6) % 60, r = 34 + (i * 13) % 22 + q * .4;      // the crest dissolves: spray and ash boiling off its whole length, so it has no hard edge
        c.globalAlpha = .8 * LH.k * (1 - q / 60) * Math.min(1, q / 10 + .35); c.drawImage(lhPuff, x - r + q * .6, y - r * .6 - q * .45, r * 2, r * 1.3); }
      for (let i = 0; i < 7; i++) { const ph = (LH.t * .9 + i * 37) % 120, d = 10 + i * 34, sx = fx - d, y0 = crestAt(sx);
        if (y0 == null) continue; const r = 26 + ph * .5; c.globalAlpha = .7 * LH.k * Math.sin(Math.PI * ph / 120); c.drawImage(lhPuff, sx - r + ph * .3, y0 - r * .9 - ph * .6, r * 2, r * 1.3); }
      // the ash cloud: big billows rolling up and forward off the surge, over the slope on the left
      for (let i = 0; i < 6; i++) { const ph = (LH.t * .35 + i * 61) % 360, life = ph / 360, sx = fx - 60 - i * 95 + life * 90, base = crestAt(Math.min(sx, fx)) ?? sy(sx + cam) - LH_H;
        const r = 150 + 170 * life, y = base - 40 - life * 300; c.globalAlpha = .85 * LH.k * Math.sin(Math.PI * Math.min(1, life * 1.15)); c.drawImage(lhCloud, sx - r, y - r * .63, r * 2, r * 1.26); }
      c.globalAlpha = 1; }
    c.restore();
  }
  // build 458 (owner: "The ash should be more realistic- not ball's"): falling ash from a burned forest is flakes, not drops: thin torn
  // scraps of char, irregular, darker in the middle with a paler ash-grey rim, tumbling as they fall (seen flat they show their face,
  // edge on they are a sliver). Eight torn shapes drawn once; each flake turns slowly and tumbles (its width the cosine of its tumble).
  // The farthest are only soft grey specks.
  let FLK = null;
  const flakePics = () => { if (FLK) return FLK; FLK = []; const r = rngL(4581);
    for (let k = 0; k < 8; k++) { const o = document.createElement('canvas'); o.width = o.height = 40; const q = o.getContext('2d'), n = 7 + Math.floor(r() * 5), pts = [];
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + (r() - .5) * .5, rr = 9 + r() * 9 * (i % 2 ? .7 : 1); pts.push([20 + Math.cos(a) * rr * 1.2, 20 + Math.sin(a) * rr * (.5 + r() * .3)]); }
      const path = () => { q.beginPath(); pts.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); };
      path(); q.fillStyle = 'rgb(58,52,50)'; q.fill();      // build 620 (owner: "there seems to be some white elements in the ash. It should just be completely black or dark"): its rim a dark char too, was a pale ash (126,120,116): do not bring back
      q.save(); q.translate(20, 20); q.scale(.72, .66); q.translate(-20, -20); path(); q.fillStyle = 'rgb(30,27,26)'; q.fill(); q.restore();      // the char in the middle
      q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 3; i++) { q.beginPath(); q.arc(20 + (r() - .5) * 26, 20 + (r() - .5) * 14, 1.5 + r() * 3, 0, 7); q.fill(); }      // a torn notch or a hole here and there
      FLK.push(o); }
    return FLK; };
  function drawFlakes(c) { const pics = flakePics(); c.save();
    for (const f of WX.flakes) {
      if (f.d === .12) { c.globalAlpha = .5; c.fillStyle = 'rgb(46,42,41)'; c.fillRect(f.x, f.y, f.s * .7, f.s * .5); continue; }      // far off: a fine dark speck (build 620: was a pale grey)
      const L = f.d === .6 ? f.s * 3.4 : f.s * 2.8,      /* build 620 (owner: "The ash needs to be a little smaller"): about three quarters of the old size (4.6, 3.8) */ w = Math.max(.18, Math.abs(Math.cos(f.tp)));      // its width as it tumbles: face on, then edge on
      c.globalAlpha = f.d === .6 ? .88 : .7; c.setTransform(DPR, 0, 0, DPR, f.x * DPR, f.y * DPR); c.rotate(f.rot); c.scale(1, w); c.drawImage(pics[f.sh], -L / 2, -L / 2, L, L); }
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.restore(); }
  function setPlaceKeep(x) { P.x = x; P.face = 1; P.stand = { t: QUIET[0], st: 0 }; P.vx = 0; P.sp = null; }
  // THE SIDE ROAD (build 331, owner Dec 8: "I like old road"; drawn anew in build 1083): it leaves his road at TURN_J and goes straight off toward the mountain, in among the trees: the painted
  // road's own cracked surface laid down row by row in the one vanishing point (the horizon at his eye level, the middle of the frame), so its far end moves slower than its near end as he walks.
  const TURN_J = 1660, EYE_Y = 306, TURN_W = 74;
  let TURNC = null;
  function drawTurn(c) {
    const p = R3.part.ground, Y0 = R3.GROUND + 8, Y1 = R3.GROUND + 41, at = y => (y - EYE_Y) / (446 - EYE_Y), X = (y, u) => VW / 2 + (TURN_J - cam - VW / 2 + u) * at(y);
    if (X(Y1, 260) < 0 && X(Y0, 260) < 0 || X(Y1, -260) > VW && X(Y0, -260) > VW) return;
    if (!TURNC) { TURNC = document.createElement('canvas'); TURNC.width = 300; TURNC.height = 68; const q = TURNC.getContext('2d'); q.drawImage(p, 1500, 92, 300, 68, 0, 0, 300, 68); q.globalCompositeOperation = 'destination-in';
      const g = q.createLinearGradient(0, 0, 300, 0); [[0, 0], [.09, 1], [.91, 1], [1, 0]].forEach(([k, a]) => g.addColorStop(k, `rgba(0,0,0,${a})`)); q.fillStyle = g; q.fillRect(0, 0, 300, 68); }      // its edges worn into the verge
    c.save(); for (let y = Y0; y < Y1; y += .5) { const k = (y - Y0) / (Y1 - Y0), w = TURN_W * (1 + 1.1 * Math.pow(Math.max(0, k - .55) / .45, 2)) + 3 * Math.sin(y * 2.1), a = X(y, -w), b = X(y, w); c.globalAlpha = Math.min(1, k * 6); c.drawImage(TURNC, 0, 2 + k * 62, 300, 1, a, y, b - a, .8); } c.restore();      // widening where it meets his road
  }
  // THE CAMERA DRAWS BACK FOR THE MONASTERY (Dec 17, owner: "have to zoom out to see it"): on the walk up, as he nears it, the picture is drawn
  // at a smaller scale (from 1 to .5, the whole lodge to its bell tower in view, then in to .75 at the door for the knock and Phillip), its foot held at the bottom, more sky above
  // and more of the meadow to the right; the far layer's top carried up into the sky it opens.
  // (Build 730: the ash front below is gone; the hillside itself comes down as a painted mud flow, drawFlow, owner: "no smoke just the flow".)
  // THE LAHAR'S OPENING, built again (build 693; owner: "Yes, no mirror", after a second opinion): the lodge faces WEST and is NOT mirrored (he
  // turns round under the veil, so the mountain is on his right going up and behind-left riding down). The land behind it is drawn in code
  // (it cannot move): ONE vast pale flank climbing to the right toward the mountain (never drawn), a darker ridge in front of it with the
  // burned snags, and the old baked hills in front of that; no canyon picture, no video. The moment: the ash front comes over the skyline at
  // the upper right, runs down the slope and passes BEHIND the lodge, its top out of the frame; the dusk light goes out from the right, the
  // snags go over ahead of it, the rumble swells (the ride's own lahar sound, made in code); then the veil and the ride. No shake.
  const LAHM = { on: false, t0: 0, z: 1, z0: 1, then: null, done: false };
  const LAHM_Z = .5, LAHM_IN = 150, LAHM_F0 = 70, LAHM_F1 = 560, LAHM_END = 640;      // build 694 (owner: "bigger and darker too and maybe slower"): the sweep takes about 8 s, the whole moment about 10.7 s
  const flankH = fx => .19 + .62 * Math.pow(Math.max(0, fx), 1.45);      /* build 711: the flank's skyline climbing out of the frame at the right, as in the mock-up */      // skylines as a fraction of the view width above the ground, rising to the right
  const lahmLandA = () => place !== 'south' || RIDING() ? 0 : LAHM.on ? 1 : smooth(WALL_X - 1900, WALL_X - 1100, P.x);      // fades in as the lodge comes up
  const flankY = x => GY - flankH(Math.max(0, x / VW)) * VW + (nB(Math.max(0, x / VW) * 5 + 3) - .5) * 20 * VW / 960;      // the flank's skyline at screen x
  function lahmLand(c, ext) {      // between the far layer and the old hills: the mountain's own flank (build 711: cool pale blue-violet, a rose edge toward the west; the rib in front is in the baked hill now)
    const a0 = lahmLandA(); if (a0 <= .01) return;
    const u = VW / 960, FY = fx => flankY(fx * VW);
    c.save(); c.globalAlpha = a0;
    if (ext > 0) { const g0 = c.createLinearGradient(0, -ext - 20, 0, 0); g0.addColorStop(0, '#202028'); g0.addColorStop(1, '#2b2b34'); c.fillStyle = g0; c.fillRect(-10, -ext - 20, VW + 20, ext + 24); }      // the opened sky, matching the far layer's top
    if (hillPic('sky')) { if (ext > 0) { const g1 = c.createLinearGradient(0, 0, 0, 280); for (let i = 0; i <= 8; i++) { const q = i / 8; g1.addColorStop(q, `rgba(43,43,52,${1 - q * q * (3 - 2 * q)})`); } c.fillStyle = g1; c.fillRect(-10, 4, VW + 20, 280); } c.restore(); return; }      /* build 1148: the old code flank is not drawn behind the painted sky: half faded in, its straight skyline showed as a pale slant across the sky just where Phillip meets him */
    c.beginPath(); c.moveTo(-10, GY + 8); for (let x = -10; x <= VW + 10; x += 8) c.lineTo(x, FY(Math.max(0, x / VW))); c.lineTo(VW + 10, GY + 8); c.closePath();
    let g = c.createLinearGradient(0, GY - .9 * VW, 0, GY); g.addColorStop(0, '#74748a'); g.addColorStop(.55, '#918e9c'); g.addColorStop(1, '#a6a0a6'); c.fillStyle = g; c.fill();      // nearly one flat colour, paler low in the haze
    c.save(); c.clip();
    g = c.createLinearGradient(0, 0, VW * .8, 0); g.addColorStop(0, 'rgba(192,154,146,.34)'); g.addColorStop(1, 'rgba(192,154,146,0)'); c.strokeStyle = g; c.lineJoin = 'round';      // the last light along its edge, toward the west
    for (const [w, al] of [[70 * u, .45], [30 * u, .6]]) { c.lineWidth = w; c.globalAlpha = a0 * al; c.beginPath(); for (let x = -10; x <= VW + 10; x += 8) c.lineTo(x, FY(Math.max(0, x / VW))); c.stroke(); }
    c.restore(); c.globalAlpha = a0;
    g = c.createLinearGradient(0, GY - .26 * VW, 0, GY + 8); g.addColorStop(0, 'rgba(177,154,138,0)'); g.addColorStop(1, 'rgba(177,154,138,.55)'); c.fillStyle = g; c.fillRect(-10, GY - .26 * VW, VW + 20, .26 * VW + 8);      // warm haze at its foot
    c.restore();
  }
  function lahmStart(then) { Object.assign(LAHM, { on: true, t0: G.t, z0: monZoom0(), z: monZoom0(), then, done: false }); LH.t = 0; ph = 'lahar'; G.state = 'wait'; }
  function lahmEnd() { LAHM.on = false; lahcStop(); lahSilence(); }
  const LAHV = { dim: .26 };      // how far the light goes out
  function lahmDraw(c) {      // the clock, the zoom, the rumble and the mud on the meadow (the hillside's flow is a clip: drawFlow)
    if (!LAHM.on || place !== 'south') return;
    const t = G.t - LAHM.t0, u = VW / 960; LAHM.z = LAHM.z0 + (LAHM_Z - LAHM.z0) * smooth(0, LAHM_IN, t);
    if (!LAHM.done && t >= LAHM_END) { LAHM.done = true; const f = LAHM.then; LAHM.then = null; if (f) f(); }
    LH.t++; lahSound(smooth(0, 340, t) * .95); ash.k = Math.max(ash.k, .45 + .5 * smooth(40, 380, t));      // the rumble swells; the char flakes thicken
  }
  function lahmDim(c) {      // over the lodge too: the light going out from the right
    if (!LAHM.on || place !== 'south') return; const t = G.t - LAHM.t0, a = LAHV.dim * smooth(LAHM_F0 + 40, LAHM_F1, t); if (a <= .01) return;
    const g = c.createLinearGradient(VW * .3, 0, VW, 0); g.addColorStop(0, 'rgba(20,16,20,0)'); g.addColorStop(1, `rgba(20,16,20,${a})`); c.fillStyle = g; c.fillRect(0, -UPX - 40, VW, GY + UPX + 80); }
  const monZoom = () => LAHM.on ? LAHM.z : monZoom0(), monZoom0 = () => place !== 'south' || ph === 'drive' || ph === 'arrive' ? 1 : 1 - .3 * smooth(WALL_X - 1900, WALL_X - 900, P.x);      /* build 711: one steady draw-back to .7 (the lodge is far now: no push in at its door) */
  function draw() { drawAll(); forkRings(); if (RG || RGP) { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ringsDraw(ctx); } }
  function drawAll() {
    const z = RIDING() ? 1 - .22 * (LH.cl || 0) : monZoom(); if (z > .999) return drawScene(1);      // build 479: on the ride the camera eases back as the lahar closes in, so the taller flow fits
    const cam0 = cam; VW = VW0 / z; cam = RIDING() ? cam - (VW - VW0) * .2 : clamp(cam - (VW - VW0) * .36, 0, PLACE.south.len - VW);
    try { drawScene(z); } finally { VW = VW0; cam = cam0; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  }
  // THE FIGURES' LOOK (build 481, owner: "the characters seem to washed out"; chose C, "just level 3 for now - can we bring in some color too?"):
  // each figure's own picture laid over itself once more, so his darks go deep as the car's and his lights stay (FIG_LOOK in drawFrame),
  // a warm edge on the side toward the light ahead, and on the road east (build 484) one warm dusk colour on all of them in place of the old grey; was each his own colour: the traveler
  // a worn olive canvas, the professor the cool slate of his car, Phillip a warm umber. Off the road east, in the ash, they stay grey.
  // build 493 (owner: "I like the color ... but desaturate it a little bit to kind of make it that more monochromatic ... just a real light tinted
  // color"): the figures are COLOUR now (sources/level3/colour/): their own picture laid over itself (deep: their darks), their colour held back
  // part way to grey (desat), then a light warm dusk light over them (tint; was a dark grey for the grey figures).
  const LOOK3 = { road: { rim: [240, 206, 156, .55], side: 1, desat: .52, deep: false, tint: '#aea595', shade: [104, 104, 124, .3], foot: [40, 38, 46, .3, .12] }, south: { rim: [214, 200, 186, .3], side: 1, desat: .6, deep: false, tint: '#bab3aa' } };
  // build 688 (owner, Dec 20, of the opening: "is he too light?", chose A): on the road east his tint is deeper, '#aea595' (was '#c9bdab'; his jacket about 104 -> 90 against a mountain of about 100), so he sits in the dusk and reads against it
  // build 484 (owner: "Individual diff coloring doesn't make sense"): ONE colour for everyone, the dusk's own warm light on them all; a colour per figure is out: do not bring back
  const hue3 = () => {};      // build 493: one light for all of them, set with the look
  /* THE FIGURES SIT IN THE ROAD'S LAND (build 1167, a painter's look; the owner: "do characters fit in scenery"): they stand ON the asphalt (FEET_UP; they had stood on the dark edge past the white line, their boots lost), a thin mist at the foot of the wood behind them, a faint warm light flat on the road toward the far light, and a soft shadow thrown back from it */
  const FEET_UP = 11;
  const footMist = c => { const p = cam * R3.TREES[0] + 60, W = 230; for (let i = Math.floor((p - 300) / W); i * W < p + VW + 300; i++) { const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, x = i * W - p + h * 90, rx = 190 + h * 120, ry = 30 + h * 22, a = .13 + .15 * h;
      c.save(); c.translate(x, 374 - h * 6); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(158,153,150,${a})`); g.addColorStop(.55, `rgba(158,153,150,${a * .5})`); g.addColorStop(1, 'rgba(158,153,150,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 1); c.scale(1, .42); c.fillRect(-1, 0, 2, 1); c.restore(); } };
  const roadLight = c => { const g = c.createLinearGradient(0, 398, 0, 446); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, 'rgba(0,0,0,1)'); g.addColorStop(.8, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      const o = roadLight.o || (roadLight.o = document.createElement('canvas')); o.width = 240; o.height = 135; const q = o.getContext('2d'); q.setTransform(.25, 0, 0, .25, 0, 0); const h = q.createLinearGradient(0, 0, VW, 0); h.addColorStop(0, 'rgba(150,128,100,.05)'); h.addColorStop(1, 'rgba(178,146,104,.2)'); q.fillStyle = h; q.fillRect(0, 398, VW, 48); q.globalCompositeOperation = 'destination-in'; q.fillStyle = g; q.fillRect(0, 390, VW, 60);
      c.drawImage(o, 0, 0, VW, VH); };
  const roadShade = (c, x, a) => { if (a < .02) return; const y = GY + FEET_SINK - FEET_UP - 1; c.save(); c.globalAlpha = a; c.translate(x, y); c.transform(1, 0, -1.9, 1, 0, 0);      /* thrown left and a little toward us: the light is ahead, low, past the mountain's shoulder */
      for (const [cx, cy, rx, ry, al] of [[0, 2.2, 58, 4.4, .36], [0, 0, 19, 2.4, .6]]) { c.save(); c.translate(cx, cy); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(16,14,20,${al})`); g.addColorStop(.6, `rgba(16,14,20,${al * .5})`); g.addColorStop(1, 'rgba(16,14,20,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } c.restore(); };
  function drawScene(z) { const t0 = FIG_TINT; FIG_LOOK = RIDING() ? (MOTO ? LOOK3.south : null) : LOOK3[place] || null; if (FIG_LOOK && FIG_LOOK.tint) FIG_TINT = hex(FIG_LOOK.tint); try { drawScene0(z); } finally { FIG_LOOK = null; FIG_TINT = t0; } }
  // the road east: everything beyond the wood's edge by R3, then the trees, the verge, the side road, the road, the people, and the grass at our feet
  function roadEast(c, b) {
    if (b.wait) { c.fillStyle = '#000'; c.fillRect(0, 0, VW, VH); return; } R3.k = DPR;
    r3Back(c, VW, VH, cam, G.t, DPR);
    r3Strip(c, 'trees', cam * R3.TREES[0] + 60, R3.TREES[1], VW); const off = cam - 520, V = 40; r3Strip(c, 'ground', off, R3.GROUND, VW, 0, V); footMist(c); if (TURN_ROAD) drawTurn(c); r3Strip(c, 'ground', off, R3.GROUND, VW, V); c.fillStyle = '#0c0b0c'; c.fillRect(0, R3.GROUND + 175, VW, VH);
    // people and the car, far to near: the car is beyond him on the road (he walks on its near side)
    roadLight(c); if (!SKIP.people) { roadShade(c, stg.x - cam, stg.a); roadShade(c, phl.x - cam, phl.a); roadShade(c, P.x - cam, 1); }
    const np0 = NO_PATCH; NO_PATCH = true; c.save(); c.translate(0, -FEET_UP);
    hue3('st'); if (stg.behind) drawStranger(c);      // build 331: on the car's far side
    c.restore(); drawCar(c, car.x - cam); c.save(); c.translate(0, -FEET_UP);
    hue3('st'); if (!stg.behind) drawStranger(c); hue3('ph'); drawPhillip(c);
    hue3('pg'); drawChristian(P.x - cam, GY, P.face, 1); c.restore(); NO_PATCH = np0;
    // ash flakes
    c.fillStyle = 'rgba(38,34,33,.5)'; for (const f of ash.flakes) c.fillRect(f.x, f.y, f.s * .8, f.s * .8);
    r3Strip(c, 'grass', cam * R3.GRASS[0], R3.GRASS[1], VW);
  }
  function drawScene0(z) {
    const c = ctx; c.setTransform(DPR * z, 0, 0, DPR * z, 0, VH * (1 - z) * DPR);
    const b = bakePlace(place), ext = VH * (1 - z) / z; UPX = ext;
    if (place === 'road') { roadEast(c, b); return; } if (R3.part) r3Free(); if (RD3.gl && !RIDING()) rd3Free(); if (MB3.gl && !RIDING()) mb3Free();      // let go once he is off the road
    for (const part of ['far', 'mid', 'near']) { if (part === 'mid' && place === 'south' && !RIDING()) { lahmLand(c, ext); warmSky(c, ext); } if (part === 'near' && place === 'south' && !RIDING()) { const dy0 = sy(WALL_X) - GY; c.save(); c.translate(0, dy0); drawHillBack(c); c.restore(); }      /* build 730: the far ridge behind the walk up's burnt forest */ const im = b[part], y = place !== 'road' ? -liftOf(part) : 0, u = cam * depthOf(place, part), w = im.width / BAKE_K, h = im.height / BAKE_K;
      const hd = WRAP[place] && b.head && b.head[part], hw = hd ? hd.width / BAKE_K : 0;
      if (part === 'near' && RIDING() && RD3.on && pics().trunks.complete && pics().trunks.naturalWidth && rd3Draw(c, pics().trunks, TRUNKS, cam, VW, VH, ext, DPR * z, VH * .5, VH * .29 / VW, PD().haze)) continue;      /* the test: the hillside as a true ground with solid trunks (ride3d.js, ?ride=3d) */
      if (part === 'near' && RIDING()) { nearSlices(c, im, hd, hw, u, y, w, h, ext); continue; }
      if (part === 'mid' && place === 'south' && hillPic('walk')) continue;      /* build 730: the old code-drawn foothills give way to the painted far ridge behind the walk up */
      if (part === 'near' && place === 'south') { const wl = hillX('walk') + HILL.L.walk[0] + 40; if (wl <= 0) continue; c.save(); c.beginPath(); c.rect(-10, -2000, wl + 10, 5000); c.clip(); c.drawImage(im, -u, y, w, h); c.restore(); continue; }      /* build 730: the painted walk up (l3-hill-walk) stands for the old code-drawn burnt slope; this only where he has gone back past its left end */
      if (!WRAP[place]) { c.drawImage(im, -u, y, w, h); continue; }      // the wrapping stretch: its head first, then the land round and round
      if (hd && u < hw) c.drawImage(hd, -u, y, hw, h);
      if (u + VW > hw) { let x = hw - u; if (x < -w) x = ((x % w) + w) % w - w; for (; x < VW; x += w) if (x + w > 0) c.drawImage(im, x, y, w, h); } }
    if (RIDING()) { drawSteam(c); drawHaze(c); drawRoadDown(c);
      if (ext > 0) {      // build 479: above the hillside, opened by the camera easing back: the lahar's own smoke, rolling, the hillside's top melting into it (no line)
        const D = 170, g = c.createLinearGradient(0, -ext, 0, D), k = ext / (ext + D); g.addColorStop(0, 'rgba(58,52,50,.96)'); g.addColorStop(k * .45, 'rgba(62,56,53,.72)'); g.addColorStop(k, 'rgba(68,62,58,.4)'); g.addColorStop(k + (1 - k) * .5, 'rgba(78,71,67,.15)'); g.addColorStop(1, 'rgba(90,82,78,0)');      // build 481: thin low down, so the trunks fade up into it
        c.fillStyle = g; c.fillRect(0, -ext, VW, ext + D);
        for (let i = 0; i < 14; i++) { const x = ((i * 137 + G.t * .25 * (1 + (i % 3) * .3)) % (VW + 300)) - 150, y = -ext * .55 + 30 * Math.sin(i * 1.7) , r = 70 + (i * 37) % 60, bg = c.createRadialGradient(x, y, 0, x, y, r);
          bg.addColorStop(0, 'rgba(66,60,57,.55)'); bg.addColorStop(1, 'rgba(66,60,57,0)'); c.fillStyle = bg; c.save(); c.translate(x, y); c.scale(1.7, .6); c.translate(-x, -y); c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); } }      // laid over the slope's own haze (drawHaze, drawSmoke), which begins at the old top of the picture
      drawWrecks(c); drawTrack(c); drawRocks(c); drawLahar(c); drawRide(c); drawLights(c); c.fillStyle = 'rgba(38,34,33,.5)'; for (const f of ash.flakes) c.fillRect(f.x, f.y, f.s * .8, f.s * .8); drawFlakes(c);      /* build 397: steam and the spells of falling ash */
      if (R.dis) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = Math.pow(1 - R.dis.t / 36, 1.5); c.drawImage(R.dis.cv, 0, 0); c.restore(); } return; }      // the ride (build 293)
    if (place === 'south') {      // phase 2: the track up to Paradise on its slope; the shelter and Phillip on the level meadow at its top
      if (ext > 0) { const D = 40 + 340 * smooth(0, 220, ext), g = c.createLinearGradient(0, -ext, 0, D), k = ext / (ext + D); g.addColorStop(0, '#24242c'); g.addColorStop(k * .99, 'rgba(43,43,52,.97)'); g.addColorStop(k + (1 - k) * .45, `rgba(92,80,72,${.2 + .35 * smooth(0, 220, ext)})`); g.addColorStop(1, 'rgba(120,104,90,0)');      /* build 570: warming below the land's top line toward the road east's dusk */ c.save(); c.globalAlpha = 1 - .92 * lahmLandA(); c.fillStyle = g; c.fillRect(0, -ext - 2, VW, ext + D + 2); c.restore(); }      // (build 693: faded out where the new land stands, which supplies its own sky) drawn back for the monastery: the dark smoke of the mountain over the sky the bakes never painted, veiling their top edge; build 488 (owner: "there's like a haze that just appears kind of out of nowhere. Maybe have that fade in"): it reaches down over the hillside only as the camera draws back (D), never all at once
      if (ext > 0) { const fA = lahmLandA(); c.save(); if (fA > .01 && !hillPic('sky')) { c.beginPath(); c.moveTo(-10, -ext - 30); c.lineTo(VW + 10, -ext - 30); for (let x = VW + 10; x >= -10; x -= 10) c.lineTo(x, flankY(x) + (1 - fA) * 900); c.closePath(); c.clip(); } cloudBand(c, smooth(0, 160, ext) * (hillPic('sky') ? 1 - hillRise() * hillRise() : 1)); c.restore(); }      /* the old code cloud bank gives way to the painted storm sky as it gathers */      // build 711: the cloud bank lies only over the sky, never across the flank climbing through it
      lahmDraw(c);      // build 693: the ash front, behind the lodge      // build 562 (owner: "Can we have a cloud layer that blends line of transition"): a drifting bank of cloud over the line where the painted land ends and the opened sky begins
      const dy = sy(WALL_X) - GY; c.save(); c.translate(0, dy); drawHill(c); c.restore();      // build 711: the lodge on its hillside, a far layer, the lahar behind it
      drawRoadDown(c);
      c.save(); c.translate(0, dy); drawDoor(c); c.restore(); monAsh(c, 0, dy); monAsh(c, 1, dy);
      if (car.on && car.a > 0) { const cx = car.x + TRUCK.len / 2 - cam, a = Math.atan(slopeAt(car.x + TRUCK.len / 2)) * .9; c.save(); c.translate(cx, sy(car.x + TRUCK.len / 2)); c.rotate(a); c.translate(-cx, -GY); drawCar(c, car.x - cam); c.restore(); }
      c.save(); c.translate(0, dy); drawStranger(c); if (!L.turned) drawPhillip(c); c.restore(); if (L.turned) { c.save(); c.translate(0, sy(phl.x) - GY); drawPhillip(c); c.restore(); }      /* on the slope of the path */
      if (!(ph === 'drive' || ph === 'arrive' || ph === 'veil')) drawChristian(P.x - cam, sy(P.x), P.face, 1);
      c.save(); c.translate(0, dy); drawForeground(c); c.restore();      // build 729: the dark foreground strip, at the stop only
      monAsh(c, 2, dy); lahmDim(c); return;      // build 543: the torn flakes in place of the old pale squares
    }
  }
  function touch(sx, sy) {
    if (RIDING()) { rideTouch(sx, sy); return; }
    if (G.state === 'choice') { if (RG && G.t - RG.t > 20) ringTouch(sx, sy); return; }
  }
  L.ring = () => RG && RG.spots();
  const peek = () => ({ ph: place + ':' + (RIDING() ? R.mode : ph) });
  const music = () => G.state === 'end' ? null : climbF ? (CL3.hush ? null : 'l3c') : 'l3';      /* the climb's own piece: from the foot of the wall, silent from the great shaking until he lifts his head in the cleft */
  Object.assign(L, { bikeHit: BIKE_HIT, colourOff: () => { travColour(false); if (R.eng || PED) engineOff(); }, car, go, start, update, draw, touch, pick, peek, music, jumpRide, jumpMon, jumpClimb, next: () => veil(go4), words: L3_WORDS, rideTest: { R, RK, enterRide, FORKS, bikesIn, danger: () => (RK.rocks[place] || []).some(q => (q.st === 'warn' || q.st === 'fall') && q.x > P.x - 60), paintDown, bakes: () => bakes } });      // rideTest: for the stills scripts
  Object.defineProperty(L, 'cam', { get: () => cam, set: v => { cam = clamp(v, 0, Math.max(0, PLACE[place].len - VW)); } });
  return addLevel(L);
})();
