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
  function pics() { if (!PIC) PIC = { truck: img('assets/l3-truck.webp'), truckBody: img('assets/l3-truck-body.webp'), truckWheel: img('assets/l3-truck-wheel.webp'), bicycle: img('assets/l3-bicycle.webp'), mtbs: img('assets/l3-mtb-side.webp'), mxp: img('assets/l3-mx-parked.webp'), bikeFrame: img('assets/l3-bike-frame.webp'), bikeWheels: img('assets/l3-bike-wheels.webp'), trunks: img('assets/l3-trunks.webp') }; return PIC; }
  const TRUCK = { w: 900, foot: 346, wheels: [[200, 262], [751, 262]], r: 86, len: 5.2 * 1.12 * M }, STR_META = { ax: 80, ground: 516 }, STR_K = 1.86 * M / 520;
  // ---------- the scenery: the look still (sources/level3/look.html), painted once into three sliding layers per place ----------
  function rngL(seed) { return rng(seed); }
  function noise1(seed) { const r = rngL(seed), v = []; for (let i = 0; i < 512; i++) v.push(r()); return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[i & 511] * (1 - u) + v[(i + 1) & 511] * u; }; }
  function fbm(n) { return x => { let s = 0, a = 1, t = 0; for (let k = 0; k < 5; k++) { s += a * n(x * Math.pow(2, k) + k * 13); t += a; a *= .5; } return s / t; }; }
  const nB = fbm(noise1(21)), nC = fbm(noise1(44)), nD = fbm(noise1(71)), nE = fbm(noise1(83)), nF = fbm(noise1(97));
  const DEPTH = { far: .03, mid: .1, near: .3 }, BAKE_K = 1.5;
  const TLINE = x => { const t = Math.max(0, Math.min(1, (x - 700) / 450)); return t * t * (3 - 2 * t); };      // the walk up's tree line (near-layer bake x): full forest before 700, a few short scraggly snags past 1150, where Paradise and the shelter are
  const depthOf = (p, part) => p !== 'road' && part === 'far' ? .075 : DEPTH[part];      // build 293: on the ride the mountain falls back behind him as he goes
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
      const LX = X0 + 960 * .78, LY = H * .13;      // the far light, low past the mountain's right shoulder (hidden under it, close)
      if (!close) { g = c.createRadialGradient(LX, LY, 0, LX, LY, 330); g.addColorStop(0, 'rgba(255,241,201,.8)'); g.addColorStop(.12, 'rgba(233,183,96,.35)'); g.addColorStop(.45, 'rgba(233,183,96,.12)'); g.addColorStop(1, 'rgba(233,183,96,0)'); c.fillStyle = g; c.fillRect(0, 0, W, HOR + 2); }
      soft(q => { const r = rngL(3);
        for (let i = 0; i < 16 * W / 960; i++) { const x = r() * W * 1.2 - 60, y = 20 + r() * 90, rx = 110 + r() * 180, ry = 10 + r() * 14; q.fillStyle = `rgba(62,60,68,${.12 + r() * .16})`; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); }
        for (let i = 0; i < 10 * W / 960; i++) { const x = r() * W, y = 150 + r() * 70, rx = 80 + r() * 120, ry = 5 + r() * 6; q.fillStyle = `rgba(200,172,134,${.10 + r() * .12})`; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, 7); q.fill(); } }, 6);
      const ridge = (y0, amp, freq, n, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, HOR + 4); for (let x = 0; x <= W; x += 3) c.lineTo(x, y0 - amp * n(x * freq)); c.lineTo(W, HOR + 4); c.closePath(); c.fill(); };
      if (!close) { ridge(H * .655, 34, .006, nB, '#8b8f9c'); ridge(H * .68, 22, .01, nC, '#808592');
        g = c.createRadialGradient(X0 + 60, HOR - 6, 0, X0 + 60, HOR - 6, 90); g.addColorStop(0, 'rgba(200,172,134,.28)'); g.addColorStop(1, 'rgba(200,172,134,0)'); c.fillStyle = g; c.fillRect(0, HOR - 100, X0 + 200, 110); }      // the war, far off: a warm smudge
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
      c.fillStyle = g; c.fill();
      c.clip(); const gl = c.createLinearGradient(TX(150), 0, TX(620), 0); gl.addColorStop(0, 'rgba(70,72,92,.5)'); gl.addColorStop(1, 'rgba(70,72,92,0)'); c.fillStyle = gl; c.fillRect(-W, 0, 3 * W, H);
      c.restore();
      // the shelter's one light (build 331, owner: the shelter is at Paradise, high on the mountain's south side): a dim yellow pinpoint up on
      // the right flank, above the foothills, seen from the road east; not drawn close under the mountain (the door is there)
      if (!close && TURN_ROAD) { const SX = TX(592), SY = TY(138);      // build 332 (owner: "lower it a little bit ... Paradise is a little more on the flanks"): lower and further out on the flank, about a quarter of the way up the mountain
        g = c.createRadialGradient(SX, SY, 0, SX, SY, 32); g.addColorStop(0, 'rgba(233,183,96,.45)'); g.addColorStop(.35, 'rgba(233,183,96,.16)'); g.addColorStop(1, 'rgba(233,183,96,0)'); c.fillStyle = g; c.fillRect(SX - 33, SY - 33, 66, 66);
        g = c.createRadialGradient(SX, SY, 0, SX, SY, 2.2); g.addColorStop(0, 'rgba(255,226,160,.95)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(SX - 2, SY - 2, 4, 4); }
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
      if (!close) {
        const F1 = x => traced(ext([[-20, 135], [300, 112], [400, 96], [470, 110], [530, 128], [580, 150], [620, 166], [660, 158], [700, 150], [790, 150]]), nD, 3)(x) + DROP;
        const FJ = x => traced(ext([[-20, 104], [40, 110], [110, 118], [180, 128], [250, 140], [310, 152], [355, 166], [395, 182], [430, 197], [470, 207], [520, 214], [790, 220]]), nD, 3)(x) + DROP;
        const F2 = x => traced(ext([[-20, 330], [290, 318], [360, 292], [400, 266], [430, 240], [455, 226], [500, 221], [560, 212], [620, 202], [680, 193], [740, 187], [790, 184]]), nE, 4)(x) + DROP * .7;
        mistBand(H * .60, H * .07, .55);
        layer(F1, '#8b8f9c', '#7c808e', { n: 2600, h: 2.6, w: .4, depth: 60, blow: 1 }, 501);
        mistBand(H * .62, H * .05, .45);
        layer(FJ, '#5f6577', '#565c6e', { n: 1400, h: 2.2, w: .4, depth: 60, grain: 1 }, 509);
        mistBand(H * .665, H * .05, .05);      // build 450 (owner: "make that pale strip a more varied layer of fog rising off ground"): a thin even band, and over it fog lifting off the valley floor in uneven wisps, some low and wide, some climbing in soft plumes, warm like the haze
        soft(q => { const r = rngL(611);
          for (let i = 0; i < 150 * W / 960; i++) { const x = r() * W, lift = .3 + 1.6 * Math.pow(nD(x * .0035 + 7), 2), base = H * (.64 + r() * .05), rx = 12 + r() * 34 + 20 * lift, hh = (8 + r() * 26) * lift, a = (.05 + r() * .11) * (.5 + .7 * nE(x * .006 + 2));
            const cy = base - hh * .5, g2 = q.createRadialGradient(x, cy, 0, x, cy, rx); g2.addColorStop(0, `rgba(184,171,150,${a})`); g2.addColorStop(.55, `rgba(184,171,150,${a * .4})`); g2.addColorStop(1, 'rgba(184,171,150,0)');
            q.save(); q.translate(x, cy); q.scale(1, Math.max(.25, hh / rx)); q.translate(-x, -cy); q.fillStyle = g2; q.fillRect(x - rx, cy - rx, rx * 2, rx * 2); q.restore(); } }, 4);
        layer(F2, '#5b5550', '#433e3a', { n: 2200, h: 6, w: .45, depth: 55, logs: 5 }, 502);
        // the living forest fills the middle ridge's lower slopes; the burn lies above it, the border torn into upright fingers
        const r = rngL(733), live = x => nE(x * .004 + 41); c.fillStyle = '#524c47';
        for (let x = 0; x <= W; x++) { const a = clamp((.62 - live(x)) / .2); let top = F2(x) + a * 70 * (.7 + .3 * nD(x * .04 + 5));
          if (a < .02) top = F2(x) - (r() < .12 ? 2 + r() * 4 : r() * 1.6); else top -= Math.max(0, nF(x * .35 + 3) - .45) * 30 * Math.min(1, a * 3) - Math.max(0, nD(x * .5 + 9) - .7) * 14;
          c.fillRect(x, top, 1.15, H - top); }
        mistBand(H * .76, H * .03, .15);
        // the shelter far off at the mountain's foot: only its one light, a dim yellow pinpoint (owner, Dec 8); (build 331: with TURN_ROAD
        // on, the light is up on the mountain's south flank instead, at Paradise; see 'far')
        if (!TURN_ROAD) { const SX = X0 + 960 * .615, SY = F2(SX) - 3;
          g = c.createRadialGradient(SX, SY, 0, SX, SY, 9); g.addColorStop(0, 'rgba(255,214,140,.45)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(SX - 10, SY - 10, 20, 20);
          g = c.createRadialGradient(SX, SY, 0, SX, SY, 2.2); g.addColorStop(0, 'rgba(255,226,160,.95)'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(SX - 2, SY - 2, 4, 4); }
      } else {      // under the mountain: one long pale ridge of the blown-down forest at its foot, steam low in the valley
        const F1 = x => H * .63 - 40 * Math.pow(nD(x * .0022 + 3), 1.4) + (nE(x * .03) - .5) * 4;
        mistBand(H * .62, H * .06, .5);
        layer(F1, '#8b8f9c', '#7c808e', { n: 2600, h: 4, w: .45, depth: 60, grain: 1 }, 521);
        mistBand(H * .70, H * .05, .35);
      }
      return cv;
    }
    // near: the living fir mass on the road east; under the mountain, burned slopes of grey ash with dead trunks standing thick
    const F3 = close ? (x => H * .74 - 30 * nE(x * .003 + 11) - 10 * nF(x * .02)) : (x => H * .74 - 22 * nE(x * .0025 + 5) - 6 * nF(x * .02));
    if (!close) {
      const r = rngL(611), tops = new Float32Array(Math.ceil(W) + 9).fill(1e9);
      for (let sx = -20; sx < W + 20; sx += 1.5 + r() * 2.5) { const lone = r() < .05, base = F3(sx) + 4, h = lone ? 10 + r() * 8 : 3 + r() * 6, half = h * (.22 + r() * .1);
        for (let x = Math.max(0, Math.floor(sx - half)); x <= Math.min(W + 8, Math.ceil(sx + half)); x++) { const d = Math.abs(x - sx) / half, y = base - h * (1 - Math.pow(d, 1.5)) + (d > .3 ? r() * 1.6 * d : 0); if (y < tops[x]) tops[x] = y; } }
      soft(q => { q.fillStyle = '#2c2826'; q.beginPath(); q.moveTo(0, H); for (let x = 0; x <= W + 8; x++) q.lineTo(x, Math.min(tops[x], F3(x) + 6)); q.lineTo(W + 8, H); q.closePath(); q.fill(); }, 1.25);
    } else layer(F3, '#57504a', '#2c2826', { n: 900, h: 22, w: 1.4, depth: 40, logs: 7 }, 541);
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
    const len = (PLACE[p] || PLACE.d1).len, close = p !== 'road', b = {};
    for (const part of ['far', 'mid', 'near']) b[part] = (PRE[p] && PRE[p][part]) || (p === 'road' ? paint(part, VW + (len - VW) * depthOf(p, part) + 4, close) : layerOf(p, part));      // down: the ride's own (build 293); south: the same burned hillside, walked UP to Paradise (phase 2)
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
  function farClip(c) {      // only above the near hill's line: the road and the car are beyond it
    const off = cam * DEPTH.near; c.beginPath(); c.moveTo(0, 0); for (let x = 0; x <= VW; x += 6) c.lineTo(x, F3ROAD(x + off) - 1); c.lineTo(VW, 0); c.closePath(); c.clip();
  }
  function drawFarRoad(c) {
    const off = cam * FAR_D; c.save(); farClip(c); c.fillStyle = 'rgba(176,170,158,.5)';
    for (let s = 0; s <= FAR_TOT; s += 1.5) { const p = farAt(s), w = farW(s), a = s > FAR_TOT * .7 ? 1 - (s - FAR_TOT * .7) / (FAR_TOT * .3) : 1;
      c.globalAlpha = a; c.beginPath(); c.ellipse(p.x - off, p.y, w, Math.max(.6, w * .28), 0, 0, 7); c.fill(); }
    c.restore();
  }
  // THE CAR FROM BEHIND (build 338, owner: "facing away - need behind shot of car"; build 342: seen far off on the first stretch of the
  // far road, going away). The picture of its back (assets/l3-truck-rear.webp) waits on a paid picture; until then a rear view drawn
  // here in the truck's own dusk tones: the tail door with its covered spare wheel, the rear window, one thin light line, two big tyres.
  let REAR = null, REAR_STAND = null;
  function rearPic() {
    if (REAR) return REAR; if (REAR_STAND) return REAR_STAND;
    const im = new Image(); im.src = 'assets/l3-truck-rear.webp?v=' + PACK_V; im.onload = () => { const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d');
      q.drawImage(im, 0, 0); q.globalCompositeOperation = 'multiply'; const g = q.createLinearGradient(0, 0, 0, o.height); g.addColorStop(0, '#c9c3b6'); g.addColorStop(.4, '#a8a296'); g.addColorStop(1, '#605b52');
      q.fillStyle = g; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0); REAR = o; };
    // the stand-in, drawn once: 200 wide, 190 tall, its tyres' foot at the bottom
    const o = document.createElement('canvas'); o.width = 200; o.height = 190; const q = o.getContext('2d');
    q.fillStyle = '#302d29'; for (const x of [16, 146]) q.fillRect(x, 118, 38, 72);      // the tyres
    let g = q.createLinearGradient(0, 18, 0, 150); g.addColorStop(0, '#86806f'); g.addColorStop(.45, '#625d53'); g.addColorStop(1, '#46423b');
    q.fillStyle = g; q.beginPath(); q.moveTo(30, 18); q.lineTo(170, 18); q.lineTo(184, 34); q.lineTo(188, 128); q.lineTo(176, 140); q.lineTo(24, 140); q.lineTo(12, 128); q.lineTo(16, 34); q.closePath(); q.fill();
    q.fillStyle = '#3c3833'; q.fillRect(16, 112, 168, 30);      // the dark under-body over the arches
    q.fillStyle = '#2a2724'; q.beginPath(); q.moveTo(38, 30); q.lineTo(162, 30); q.lineTo(156, 58); q.lineTo(44, 58); q.closePath(); q.fill();      // the rear window
    q.fillStyle = 'rgba(214,190,180,.55)'; q.fillRect(22, 70, 156, 2);      // the thin light line across the tail
    q.fillStyle = '#3c3237'; q.beginPath(); q.arc(100, 96, 27, 0, 7); q.fill(); q.fillStyle = '#4a3f44'; q.beginPath(); q.arc(100, 96, 20, 0, 7); q.fill();      // the covered spare wheel
    q.fillStyle = 'rgba(160,140,146,.35)'; q.fillRect(30, 18, 140, 3);      // the roof's edge catching the sky
    return REAR_STAND = o;
  }
  function drawFarCar(c) {
    const F = car.far; if (!F || F.wait > 0 || F.a <= .01) return;
    const p = farAt(F.s), k = 1 - .5 * F.s / FAR_TOT, x = p.x - cam * FAR_D, y = p.y + .6;
    // away from us on the first stretch (its back), side on along the bends; a short blend at each corner
    const away = p.seg <= 3 ? clamp((farLen[3] + 8 - F.s) / 16) : 0;
    c.save(); farClip(c); c.globalAlpha = .82 * F.a;
    c.fillStyle = 'rgba(176,152,148,.12)'; for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(x - p.dir * (1 - away) * (5 * k + i * 3 * k), y - 1.5 - i * .5 - away * i, 1.2 + i * .9 * k, 0, 7); c.fill(); }      // a little dust behind it
    const o = truckCanvas(), r = REAR || rearPic();
    if (away > 0 && r) { const w = 9 * k, h = w * r.height / r.width; c.globalAlpha = .82 * F.a * away; c.drawImage(r, x - w / 2, y - h, w, h); }
    if (away < 1 && o) { const w = 17 * k, h = w * o.height / o.width; c.globalAlpha = .82 * F.a * (1 - away); c.translate(x, y); c.scale(p.dir, 1); c.drawImage(o, -w / 2, -h, w, h); }
    c.restore();
  }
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
  const PW3 = [], PST3 = [], PTN3 = [], PW3_META = { ax: 122, ground: 359, frames: 46, vpx: 5.1, rest: [20, 43] }, PST3_META = { ax: 122, ground: 359, frames: 14 }, PTN3_META = { ax: 122, ground: 359, frames: 35, step: .3 };
  let SWAP = null;
  function colourPacks() { if (PW3.asked) return; PW3.asked = 1; loadPack('phillip-stand-c', PHS3).catch(() => {}); loadPack('pilgrim-walk-c', PW3).catch(() => {}); loadPack('pilgrim-start-c', PST3).catch(() => {}); loadPack('pilgrim-turn-c', PTN3).catch(() => {}); }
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
  let monIm = null, MONV = null, FOGP = null, LAMP3 = null, MISTC = null, STEAMP = null, SMOKP = null;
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
  // FOG TO BLEND THE PAINTING IN (owner, Dec 18 2026: "Need some fog to blend in painted image"): free, in code. (1) The painting veiled
  // once, by the dusk's own air: its top (the cliff and the tower) sinks toward the dark smoke of the sky, its middle a breath of grey
  // haze, its foot toward the pale ash mist, so its tones sit in the scene's range and no edge of it stands out against the sky
  // (monVeiled, baked once, only over its own pixels). (2) Banks of ash fog drifting slowly across it at two heights, one soft puff
  // stretched wide and drawn a few times a frame (monFog), thicker low down, thin round the porch, a wisp across the cliff.
  function monVeiled() {
    if (MONV) return MONV; if (!monIm || !monIm.complete || !monIm.naturalWidth) return null;
    return MONV = veilOf(monIm);
  }
  function veilOf(im) {      /* the lodge's veil, for the painting and for its repaint at the full rise (risVeiled) alike */
    const o = document.createElement('canvas'); o.width = MON.w; o.height = MON.h; const q = o.getContext('2d'); q.drawImage(im, 0, 0, MON.w, MON.h);
    q.globalCompositeOperation = 'source-atop';
    let g = q.createLinearGradient(0, 0, 0, MON.h); g.addColorStop(0, 'rgba(38,38,50,.55)'); g.addColorStop(.3, 'rgba(56,54,62,.32)'); g.addColorStop(.6, 'rgba(110,104,100,.12)'); g.addColorStop(.85, 'rgba(160,150,140,.14)'); g.addColorStop(1, 'rgba(180,170,158,.3)');
    q.fillStyle = g; q.fillRect(0, 0, MON.w, MON.h);
    g = q.createLinearGradient(MON.w * .55, 0, MON.w, 0); g.addColorStop(0, 'rgba(46,45,56,0)'); g.addColorStop(1, 'rgba(46,45,56,.3)'); q.fillStyle = g; q.fillRect(0, 0, MON.w, MON.h * .7);      // the cliff's far side into the dark
    // build 549 (owner: "Yes" to mending the lodge's left foot): the painting's own strip of flat ground under its left part ended on a
    // straight line and a square corner; it is worn away from below on a ragged edge, deepest at the far left, to nothing before the door
    q.globalCompositeOperation = 'destination-out'; const DX = MON.door[0];
    for (let x = 0; x < DX - 120; x += 3) { const k = 1 - smooth(DX - 420, DX - 140, x), d = (46 + 34 * hsh(Math.floor(x / 9) * 1.7 + 5) + 14 * Math.sin(x * .031)) * k + 70 * (1 - smooth(560, 900, x));
      if (d < 2) continue; const y0 = MON.h - d, g2 = q.createLinearGradient(0, y0, 0, y0 + d * .7); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = g2; q.fillRect(x, y0, 3, d + 2); }      /* exactly 3 wide: overlapping strips would erase twice and stripe */
    q.globalCompositeOperation = 'source-over';
    return o;
  }
  // THE LODGE SEEN FROM A RISING EYE (owner, Dec 18 and 19 2026: "we are looking at it from the level of christian so the top of the roof
  // descend rapidly from that low pespective. however when we zoom out we are gaining elevation", "each face should be streched evenly in a
  // linear fashion", "i think we need a physics person in here", "Eaves, follow camera"): free. A geometry agent fitted a 3D model to the
  // painting (sources/level3/monastery/rise3d/: the painter's eye level, 1.84 m up, 36 m from the door; one long gabled hall, to 3 px): raising
  // a level eye moves each point straight up by f dh / Z, an affine map on each flat face. So as the camera draws back the eye rises with it,
  // from the painting's 1.84 m (zoom 1) to the eaves, 5.28 m (zoom .5: the long roofline level), r = 1/z - 1: the lodge is drawn as painted, then
  // what lies behind its faces (l3-mon-behind.webp, a quarter size, seen only where a face moves off), then each face again, back to front, by
  // triangles each one linear map, its corners moved up by r times their rise at the eaves (MRISE, make-rise.py). The door stays put.
  // Dec 19 (owner: "i think you need to 3d model the [dormers] and their windows", "and the stair case"): the dormers are boxes on the roof,
  // the stair 24 steps, the ground its own face (the agent's mrise.py); 239 triangles.
  const MRISE = [[1420.0,588.0,1420.0,0.0,2337.0,0.0,43.8,43.8,75.1],[2337.0,0.0,2337.0,1232.0,2200.0,1232.0,75.1,75.1,70.4],[2337.0,0.0,2200.0,1232.0,2080.0,1232.0,75.1,70.4,66.3],[2337.0,0.0,2080.0,1232.0,2080.0,1150.0,75.1,66.3,66.3],[2337.0,0.0,2080.0,1150.0,2145.0,835.0,75.1,66.3,68.5],[2337.0,0.0,2145.0,835.0,2030.0,665.0,75.1,68.5,64.6],[2337.0,0.0,2030.0,665.0,1865.0,662.0,75.1,64.6,59.0],[2337.0,0.0,1865.0,662.0,1726.0,480.0,75.1,59.0,54.2],[2337.0,0.0,1726.0,480.0,1420.0,588.0,75.1,54.2,43.8],[1420.0,588.0,1410.0,559.7,1730.9,450.4,53.6,43.5,54.4],[2174.8,831.9,2109.6,1154.8,2096.9,1207.2,69.6,67.3,66.9],[2096.9,1207.2,2200.0,1202.0,2337.0,1202.0,66.9,70.4,75.1],[2096.9,1207.2,2337.0,1202.0,2337.0,1232.0,66.9,75.1,41.0],[2096.9,1207.2,2337.0,1232.0,2200.0,1232.0,66.9,41.0,41.0],[2096.9,1207.2,2200.0,1232.0,2080.0,1232.0,66.9,41.0,48.1],[2174.8,831.9,2096.9,1207.2,2080.0,1232.0,69.6,66.9,48.1],[2174.8,831.9,2080.0,1232.0,2080.0,1150.0,69.6,48.1,48.1],[2174.8,831.9,2080.0,1150.0,2145.0,835.0,69.6,48.1,53.7],[2045.8,639.5,2174.8,831.9,2145.0,835.0,65.1,69.6,53.7],[2045.8,639.5,2145.0,835.0,2030.0,665.0,65.1,53.7,61.8],[1880.6,636.4,2045.8,639.5,2030.0,665.0,59.5,65.1,61.8],[1880.6,636.4,2030.0,665.0,1865.0,662.0,59.5,61.8,6.6],[1730.9,450.4,1880.6,636.4,1865.0,662.0,54.4,59.5,6.6],[1730.9,450.4,1865.0,662.0,1726.0,480.0,54.4,6.6,0.7],[1730.9,450.4,1726.0,480.0,1420.0,588.0,54.4,0.7,53.6],[1962.0,1250.0,2080.0,1232.0,2337.0,1232.0,43.7,41.0,41.0],[1962.0,1250.0,2337.0,1232.0,2337.0,1266.0,43.7,41.0,-22.4],[2337.0,1266.0,600.0,1266.0,600.0,1256.0,-22.4,-22.4,-3.7],[600.0,1256.0,628.0,1215.0,1046.0,1252.0,-3.7,88.9,8.2],[1046.0,1252.0,1094.0,1248.1,1277.0,1244.8,8.2,11.0,17.1],[1046.0,1252.0,1277.0,1244.8,1423.9,1260.5,8.2,17.1,-12.1],[600.0,1256.0,1046.0,1252.0,1423.9,1260.5,-3.7,8.2,-12.1],[2337.0,1266.0,600.0,1256.0,1423.9,1260.5,-22.4,-3.7,-12.1],[1962.0,1250.0,2337.0,1266.0,1423.9,1260.5,43.7,-22.4,-12.1],[1962.0,1250.0,1423.9,1260.5,1962.0,1248.3,43.7,-12.1,10.7],[1062.0,522.0,1048.0,520.0,1133.0,422.0,91.1,90.8,93.0],[1062.0,740.0,1062.0,522.0,1133.0,422.0,91.1,91.1,93.0],[1133.0,422.0,1133.0,332.0,1143.0,332.0,93.0,93.0,93.2],[1133.0,422.0,1143.0,332.0,1143.0,422.0,93.0,93.2,93.2],[1062.0,740.0,1133.0,422.0,1143.0,422.0,91.1,93.0,93.2],[1143.0,422.0,1230.0,518.0,1213.0,522.0,93.2,95.5,95.0],[1062.0,740.0,1143.0,422.0,1213.0,522.0,91.1,93.2,95.0],[1213.0,522.0,1213.0,740.0,1062.0,740.0,95.0,95.0,91.1],[1423.9,815.2,690.0,984.0,663.8,988.4,-12.1,127.0,132.4],[1721.3,480.2,1726.2,499.7,1423.9,815.2,7.5,0.7,-12.1],[1721.3,480.2,1423.9,815.2,1513.0,619.0,7.5,-12.1,21.1],[1721.3,480.2,1513.0,619.0,1394.0,601.0,7.5,21.1,56.5],[881.6,778.8,1721.3,480.2,1394.0,601.0,136.6,7.5,56.5],[1394.0,601.0,1373.0,656.0,1287.0,644.0,56.5,46.2,71.6],[1287.0,644.0,1271.0,684.0,1216.0,677.0,71.6,64.3,80.3],[1287.0,644.0,1216.0,677.0,1212.0,675.0,71.6,80.3,81.9],[1287.0,644.0,1212.0,675.0,1212.0,665.0,71.6,81.9,84.7],[1394.0,601.0,1287.0,644.0,1212.0,665.0,56.5,71.6,84.7],[881.6,778.8,1394.0,601.0,1212.0,665.0,136.6,56.5,84.7],[881.6,778.8,1212.0,665.0,1011.0,736.0,136.6,84.7,115.8],[1011.0,736.0,1000.0,774.0,936.0,767.0,115.8,107.7,126.1],[881.6,778.8,1011.0,736.0,936.0,767.0,136.6,115.8,126.1],[881.6,778.8,936.0,767.0,929.0,791.0,136.6,126.1,121.0],[881.6,778.8,929.0,791.0,876.0,785.0,136.6,121.0,136.2],[663.8,988.4,881.6,778.8,876.0,785.0,132.4,136.6,136.2],[876.0,785.0,869.0,810.0,822.0,805.0,136.2,130.9,144.3],[836.0,890.0,857.0,870.0,860.0,871.0,116.5,116.9,115.8],[836.0,890.0,860.0,871.0,860.0,883.0,116.5,115.8,112.4],[836.0,890.0,860.0,883.0,886.0,877.0,116.5,112.4,107.5],[886.0,877.0,915.0,850.0,918.0,851.0,107.5,107.8,106.7],[886.0,877.0,918.0,851.0,918.0,870.0,107.5,106.7,101.3],[836.0,890.0,886.0,877.0,918.0,870.0,116.5,107.5,101.3],[804.0,898.0,836.0,890.0,918.0,870.0,122.4,116.5,101.3],[949.0,862.0,982.0,829.0,985.0,830.0,95.7,96.7,95.6],[949.0,862.0,985.0,830.0,966.0,902.0,95.7,95.6,80.0],[918.0,870.0,949.0,862.0,966.0,902.0,101.3,95.7,80.0],[804.0,898.0,918.0,870.0,966.0,902.0,122.4,101.3,80.0],[1093.0,877.0,1099.0,853.0,1135.0,741.0,54.7,60.0,82.7],[1093.0,877.0,1135.0,741.0,1167.0,742.0,54.7,82.7,74.3],[1093.0,877.0,1167.0,742.0,1163.0,755.0,54.7,74.3,71.6],[1093.0,877.0,1163.0,755.0,1163.0,805.0,54.7,71.6,57.3],[1093.0,877.0,1163.0,805.0,1214.0,792.0,54.7,57.3,48.0],[1214.0,792.0,1251.0,755.0,1254.0,756.0,48.0,49.1,48.1],[1214.0,792.0,1254.0,756.0,1254.0,783.0,48.0,48.1,40.4],[1093.0,877.0,1214.0,792.0,1254.0,783.0,54.7,48.0,40.4],[1093.0,877.0,1254.0,783.0,1310.0,769.0,54.7,40.4,30.1],[1310.0,769.0,1354.0,725.0,1357.0,726.0,30.1,31.4,30.4],[1310.0,769.0,1357.0,726.0,1357.0,752.0,30.1,30.4,23.0],[1093.0,877.0,1310.0,769.0,1357.0,752.0,54.7,30.1,23.0],[1093.0,877.0,1357.0,752.0,1421.0,736.0,54.7,23.0,11.2],[1483.0,673.0,1513.0,619.0,1423.9,815.2,13.3,21.1,-12.1],[1421.0,736.0,1483.0,673.0,1423.9,815.2,11.2,13.3,-12.1],[1093.0,877.0,1421.0,736.0,1423.9,815.2,54.7,11.2,-12.1],[966.0,902.0,1093.0,877.0,1423.9,815.2,80.0,54.7,-12.1],[966.0,902.0,1423.9,815.2,663.8,988.4,80.0,-12.1,132.4],[804.0,898.0,966.0,902.0,663.8,988.4,122.4,80.0,132.4],[804.0,866.0,804.0,898.0,663.8,988.4,131.5,122.4,132.4],[804.0,866.0,663.8,988.4,876.0,785.0,131.5,132.4,136.2],[803.2,866.1,821.0,803.5,836.7,851.8,131.7,136.2,116.0],[836.7,851.8,821.0,803.5,906.1,812.4,116.0,136.2,120.7],[836.7,891.1,803.2,899.3,803.2,866.1,116.0,122.2,122.2],[836.7,891.1,803.2,866.1,821.0,803.5,116.0,122.2,118.9],[821.0,803.5,836.7,851.8,836.7,891.1,118.9,116.0,116.0],[836.7,891.1,836.7,851.8,875.8,853.2,116.0,116.0,116.9],[875.8,853.2,836.7,851.8,821.0,809.0,116.9,116.0,118.9],[821.0,809.0,906.1,812.4,875.8,853.2,118.9,120.7,116.9],[858.5,847.8,875.0,784.1,888.8,834.2,122.8,127.0,106.8],[888.8,834.2,875.0,784.1,963.7,793.8,106.8,127.0,111.4],[888.8,877.0,858.5,884.4,858.5,847.8,106.8,112.4,112.4],[888.8,877.0,858.5,847.8,875.0,784.1,106.8,112.4,109.3],[875.0,784.1,888.8,834.2,888.8,877.0,109.3,106.8,106.8],[888.8,877.0,888.8,834.2,931.0,835.7,106.8,106.8,107.8],[931.0,835.7,888.8,834.2,875.0,790.0,107.8,106.8,109.3],[875.0,790.0,963.7,793.8,931.0,835.7,109.3,111.4,107.8],[916.9,831.0,934.7,765.7,949.5,816.3,112.7,119.6,95.3],[949.5,816.3,934.7,765.7,1026.7,776.2,95.3,119.6,100.3],[949.5,862.8,916.9,870.9,916.9,831.0,95.3,101.3,101.3],[949.5,862.8,916.9,831.0,934.7,765.7,95.3,101.3,98.1],[934.7,765.7,949.5,816.3,949.5,862.8,98.1,95.3,95.3],[949.5,862.8,949.5,816.3,995.0,818.1,95.3,95.3,96.5],[995.0,818.1,949.5,816.3,934.7,772.0,96.5,95.3,98.1],[934.7,772.0,1026.7,776.2,995.0,818.1,98.1,100.3,96.5],[963.8,915.9,1028.0,668.6,1094.0,875.0,79.2,66.5,53.4],[1094.0,875.0,1028.0,668.6,1150.3,694.1,53.4,66.5,88.0],[1150.3,694.1,1094.0,875.0,1028.0,687.0,70.0,53.4,66.5],[1423.9,1260.5,699.8,1183.3,699.8,958.9,-12.1,131.6,131.6],[699.8,958.9,969.3,905.4,963.8,915.9,131.6,78.1,79.2],[1423.9,1260.5,699.8,958.9,963.8,915.9,-12.1,131.6,79.2],[1028.0,668.6,1101.0,890.0,1094.0,880.7,66.5,52.0,53.4],[963.8,915.9,1028.0,668.6,1094.0,880.7,79.2,66.5,53.4],[1423.9,1260.5,963.8,915.9,1094.0,880.7,-12.1,79.2,53.4],[1094.0,880.7,1423.9,815.2,1423.9,1260.5,53.4,-12.1,-12.1],[1161.9,755.0,1190.8,672.1,1215.2,732.7,71.9,74.0,47.6],[1215.2,732.7,1190.8,672.1,1301.9,686.7,47.6,74.0,55.6],[1215.2,792.5,1161.9,805.8,1161.9,755.0,47.6,57.4,57.4],[1215.2,792.5,1161.9,755.0,1190.8,672.1,47.6,57.4,52.1],[1190.8,672.1,1215.2,732.7,1215.2,792.5,52.1,47.6,47.6],[1215.2,792.5,1215.2,732.7,1271.5,735.7,47.6,47.6,49.4],[1271.5,735.7,1215.2,732.7,1190.8,680.0,49.4,47.6,52.1],[1190.8,680.0,1301.9,686.7,1271.5,735.7,52.1,55.6,49.4],[1252.7,727.5,1285.5,642.5,1313.2,702.6,56.5,61.9,29.5],[1313.2,702.6,1285.5,642.5,1400.3,658.5,29.5,61.9,38.5],[1313.2,768.4,1252.7,783.5,1252.7,727.5,29.5,40.6,40.6],[1313.2,768.4,1252.7,727.5,1285.5,642.5,29.5,40.6,34.6],[1285.5,642.5,1313.2,702.6,1313.2,768.4,34.6,29.5,29.5],[1313.2,768.4,1313.2,702.6,1374.2,706.1,29.5,29.5,31.6],[1374.2,706.1,1313.2,702.6,1285.5,651.0,31.6,29.5,34.6],[1285.5,651.0,1400.3,658.5,1374.2,706.1,34.6,38.5,31.6],[1355.7,699.1,1392.7,599.9,1423.7,671.5,38.4,39.6,10.5],[1423.7,671.5,1392.7,599.9,1515.2,617.8,10.5,39.6,20.8],[1423.7,736.0,1355.7,753.2,1355.7,699.1,10.5,23.0,23.0],[1423.7,736.0,1355.7,699.1,1392.7,599.9,10.5,23.0,16.2],[1392.7,599.9,1423.7,671.5,1423.7,736.0,16.2,10.5,10.5],[1423.7,736.0,1423.7,671.5,1482.6,675.2,10.5,10.5,12.8],[1482.6,675.2,1423.7,671.5,1392.7,609.0,12.8,10.5,16.2],[1392.7,609.0,1515.2,617.8,1482.6,675.2,16.2,20.8,12.8],[1100.0,1012.0,1107.5,1020.3,950.2,1014.7,52.2,50.7,44.9],[950.2,1014.7,947.0,1009.0,1100.0,1012.0,44.9,45.6,52.2],[1107.5,1020.3,1112.9,1026.4,953.6,1020.7,50.7,49.3,43.8],[953.6,1020.7,950.2,1014.7,1107.5,1020.3,43.8,44.9,50.7],[1112.9,1026.4,1116.5,1030.5,955.9,1024.7,49.3,49.3,43.8],[955.9,1024.7,953.6,1020.7,1112.9,1026.4,43.8,43.8,49.3],[1116.5,1030.5,1120.2,1034.5,958.2,1028.7,49.3,47.8,42.7],[958.2,1028.7,955.9,1024.7,1116.5,1030.5,42.7,43.8,49.3],[1120.2,1034.5,1123.8,1038.6,960.5,1032.7,47.8,47.8,42.7],[960.5,1032.7,958.2,1028.7,1120.2,1034.5,42.7,42.7,47.8],[1123.8,1038.6,1127.8,1043.1,963.1,1037.3,47.8,46.3,41.6],[963.1,1037.3,960.5,1032.7,1123.8,1038.6,41.6,42.7,47.8],[1127.8,1043.1,1131.4,1047.1,965.4,1041.3,46.3,46.3,41.6],[965.4,1041.3,963.1,1037.3,1127.8,1043.1,41.6,41.6,46.3],[1131.4,1047.1,1134.4,1050.6,967.4,1044.9,46.3,45.0,40.5],[967.4,1044.9,965.4,1041.3,1131.4,1047.1,40.5,41.6,46.3],[1134.4,1050.6,1137.6,1055.1,970.0,1049.5,45.0,45.0,40.5],[970.0,1049.5,967.4,1044.9,1134.4,1050.6,40.5,40.5,45.0],[1137.6,1055.1,1141.2,1060.0,972.9,1054.6,45.0,43.7,39.2],[972.9,1054.6,970.0,1049.5,1137.6,1055.1,39.2,40.5,45.0],[1141.2,1060.0,1144.4,1064.5,975.5,1059.1,43.7,43.7,39.2],[975.5,1059.1,972.9,1054.6,1141.2,1060.0,39.2,39.2,43.7],[1144.4,1064.5,1147.3,1068.4,979.3,1063.3,43.7,42.5,37.5],[979.3,1063.3,975.5,1059.1,1144.4,1064.5,37.5,39.2,43.7],[1147.3,1068.4,1150.5,1072.9,983.9,1067.9,42.5,42.5,37.5],[983.9,1067.9,979.3,1063.3,1147.3,1068.4,37.5,37.5,42.5],[1150.5,1072.9,1154.1,1077.9,989.0,1073.0,42.5,41.2,35.2],[989.0,1073.0,983.9,1067.9,1150.5,1072.9,35.2,37.5,42.5],[1154.1,1077.9,1156.9,1081.8,993.2,1077.2,41.2,41.2,35.2],[993.2,1077.2,989.0,1073.0,1154.1,1077.9,35.2,35.2,41.2],[1156.9,1081.8,1159.8,1085.8,997.3,1081.3,41.2,40.0,33.2],[997.3,1081.3,993.2,1077.2,1156.9,1081.8,33.2,35.2,41.2],[1159.8,1085.8,1163.0,1090.3,1001.9,1085.9,40.0,40.0,33.2],[1001.9,1085.9,997.3,1081.3,1159.8,1085.8,33.2,33.2,40.0],[1163.0,1090.3,1165.8,1094.2,1006.0,1090.0,40.0,38.8,31.1],[1006.0,1090.0,1001.9,1085.9,1163.0,1090.3,31.1,33.2,40.0],[1165.8,1094.2,1169.4,1099.2,1011.1,1095.1,38.8,38.8,31.1],[1011.1,1095.1,1006.0,1090.0,1165.8,1094.2,31.1,31.1,38.8],[1169.4,1099.2,1174.4,1104.1,1016.3,1100.3,38.8,37.0,28.8],[1016.3,1100.3,1011.1,1095.1,1169.4,1099.2,28.8,31.1,38.8],[1174.4,1104.1,1178.6,1108.1,1020.4,1104.4,37.0,37.0,28.8],[1020.4,1104.4,1016.3,1100.3,1174.4,1104.1,28.8,28.8,37.0],[1178.6,1108.1,1183.3,1112.6,1023.5,1109.0,37.0,35.2,27.3],[1023.5,1109.0,1020.4,1104.4,1178.6,1108.1,27.3,28.8,37.0],[1183.3,1112.6,1188.0,1117.0,1026.3,1113.6,35.2,35.2,27.3],[1026.3,1113.6,1023.5,1109.0,1183.3,1112.6,27.3,27.3,35.2],[1188.0,1117.0,1192.2,1120.9,1028.9,1117.6,35.2,33.4,26.0],[1028.9,1117.6,1026.3,1113.6,1188.0,1117.0,26.0,27.3,35.2],[1192.2,1120.9,1196.9,1125.4,1031.7,1122.2,33.4,33.4,26.0],[1031.7,1122.2,1028.9,1117.6,1192.2,1120.9,26.0,26.0,33.4],[1196.9,1125.4,1202.1,1130.3,1034.9,1127.3,33.4,31.4,24.5],[1034.9,1127.3,1031.7,1122.2,1196.9,1125.4,24.5,26.0,33.4],[1202.1,1130.3,1207.3,1135.2,1038.1,1132.4,31.4,31.4,24.5],[1038.1,1132.4,1034.9,1127.3,1202.1,1130.3,24.5,24.5,31.4],[1207.3,1135.2,1212.5,1140.1,1041.2,1137.5,31.4,29.4,23.1],[1041.2,1137.5,1038.1,1132.4,1207.3,1135.2,23.1,24.5,31.4],[1212.5,1140.1,1217.2,1144.5,1044.1,1142.1,29.4,29.4,23.1],[1044.1,1142.1,1041.2,1137.5,1212.5,1140.1,23.1,23.1,29.4],[1217.2,1144.5,1222.3,1149.4,1047.3,1147.2,29.4,27.5,21.6],[1047.3,1147.2,1044.1,1142.1,1217.2,1144.5,21.6,23.1,29.4],[1222.3,1149.4,1226.4,1154.7,1050.7,1152.8,27.5,27.5,21.6],[1050.7,1152.8,1047.3,1147.2,1222.3,1149.4,21.6,21.6,27.5],[1226.4,1154.7,1230.2,1160.1,1054.0,1158.4,27.5,26.0,20.0],[1054.0,1158.4,1050.7,1152.8,1226.4,1154.7,20.0,21.6,27.5],[1230.2,1160.1,1233.7,1164.9,1057.1,1163.5,26.0,26.0,20.0],[1057.1,1163.5,1054.0,1158.4,1230.2,1160.1,20.0,20.0,26.0],[1233.7,1164.9,1236.5,1168.8,1059.5,1167.6,26.0,24.7,18.7],[1059.5,1167.6,1057.1,1163.5,1233.7,1164.9,18.7,20.0,26.0],[1236.5,1168.8,1240.0,1173.6,1062.6,1172.7,24.7,24.7,18.7],[1062.6,1172.7,1059.5,1167.6,1236.5,1168.8,18.7,18.7,24.7],[1240.0,1173.6,1244.5,1179.9,1066.6,1179.3,24.7,23.1,17.0],[1066.6,1179.3,1062.6,1172.7,1240.0,1173.6,17.0,18.7,24.7],[1244.5,1179.9,1248.4,1185.2,1069.9,1184.9,23.1,23.1,17.0],[1069.9,1184.9,1066.6,1179.3,1244.5,1179.9,17.0,17.0,23.1],[1248.4,1185.2,1251.5,1189.6,1073.1,1189.5,23.1,21.8,15.5],[1073.1,1189.5,1069.9,1184.9,1248.4,1185.2,15.5,17.0,23.1],[1251.5,1189.6,1255.0,1194.4,1076.7,1194.5,21.8,21.8,15.5],[1076.7,1194.5,1073.1,1189.5,1251.5,1189.6,15.5,15.5,21.8],[1255.0,1194.4,1259.1,1200.2,1081.0,1200.7,21.8,20.4,13.6],[1081.0,1200.7,1076.7,1194.5,1255.0,1194.4,13.6,15.5,21.8],[1259.1,1200.2,1261.2,1205.5,1084.9,1206.2,20.4,20.4,13.6],[1084.9,1206.2,1081.0,1200.7,1259.1,1200.2,13.6,13.6,20.4],[1261.2,1205.5,1262.8,1209.4,1087.7,1210.3,20.4,19.7,12.0],[1087.7,1210.3,1084.9,1206.2,1261.2,1205.5,12.0,13.6,20.4],[1262.8,1209.4,1264.7,1214.2,1091.0,1215.4,19.7,19.7,12.0],[1091.0,1215.4,1087.7,1210.3,1262.8,1209.4,12.0,12.0,19.7],[1264.7,1214.2,1267.2,1220.5,1091.6,1222.0,19.7,18.8,11.4],[1091.6,1222.0,1091.0,1215.4,1264.7,1214.2,11.4,12.0,19.7],[1267.2,1220.5,1269.6,1226.5,1092.2,1228.0,18.8,18.8,11.4],[1092.2,1228.0,1091.6,1222.0,1267.2,1220.5,11.4,11.4,18.8],[1269.6,1226.5,1271.8,1232.0,1092.7,1233.6,18.8,17.8,11.2],[1092.7,1233.6,1092.2,1228.0,1269.6,1226.5,11.2,11.4,18.8],[1271.8,1232.0,1274.3,1238.0,1093.2,1239.6,17.8,17.8,11.2],[1093.2,1239.6,1092.7,1233.6,1271.8,1232.0,11.2,11.2,17.8],[1274.3,1238.0,1277.0,1244.8,1094.0,1248.1,17.8,17.1,11.0],[1094.0,1248.1,1093.2,1239.6,1274.3,1238.0,11.0,11.2,17.8],[1100.0,1009.0,1100.0,1012.0,947.0,1009.0,52.2,52.2,45.6],[947.0,1009.0,947.0,963.5,1100.0,1009.0,45.6,45.6,52.2],[1094.0,1246.0,1072.0,1203.0,1091.0,1215.0,10.9,16.1,11.7],[628.0,1215.0,818.0,970.0,884.0,970.0,88.9,63.6,46.6],[628.0,1215.0,884.0,970.0,902.0,1010.0,88.9,46.6,41.3],[628.0,1215.0,902.0,1010.0,918.0,1040.0,88.9,41.3,37.3],[628.0,1215.0,918.0,1040.0,935.0,1070.0,88.9,37.3,33.1],[628.0,1215.0,935.0,1070.0,962.0,1110.0,88.9,33.1,27.4],[628.0,1215.0,962.0,1110.0,993.0,1150.0,88.9,27.4,21.4],[628.0,1215.0,993.0,1150.0,1020.0,1190.0,88.9,21.4,15.7],[628.0,1215.0,1020.0,1190.0,1030.0,1203.0,88.9,15.7,13.7],[1030.0,1203.0,1046.0,1252.0,628.0,1215.0,13.7,8.2,88.9],[1072.0,1203.0,1030.0,1203.0,1020.0,1190.0,16.4,13.7,15.7],[1072.0,1203.0,1020.0,1190.0,993.0,1150.0,16.4,15.7,21.4],[1072.0,1203.0,993.0,1150.0,962.0,1110.0,16.4,21.4,27.4],[1072.0,1203.0,962.0,1110.0,935.0,1070.0,16.4,27.4,33.1],[1072.0,1203.0,935.0,1070.0,918.0,1040.0,16.4,33.1,37.3],[1072.0,1203.0,918.0,1040.0,902.0,1010.0,16.4,37.3,41.3],[1072.0,1203.0,902.0,1010.0,884.0,970.0,16.4,41.3,46.6],[884.0,970.0,938.0,968.0,947.0,1009.0,46.6,48.1,43.4],[884.0,970.0,947.0,1009.0,976.0,1060.0,46.6,43.4,36.6],[1072.0,1203.0,884.0,970.0,976.0,1060.0,16.4,46.6,36.6],[1072.0,1203.0,976.0,1060.0,1021.0,1105.0,16.4,36.6,29.3],[1072.0,1203.0,1021.0,1105.0,1049.0,1150.0,16.4,29.3,23.1],[1049.0,1150.0,1070.0,1185.0,1072.0,1203.0,23.1,18.3,16.4],[628.0,1215.0,628.0,1191.0,818.0,946.0,88.9,145.9,108.2],[884.0,946.0,938.0,944.0,938.0,968.0,95.1,84.3,48.6],[818.0,946.0,884.0,946.0,938.0,968.0,108.2,95.1,48.6],[818.0,946.0,938.0,968.0,884.0,970.0,108.2,48.6,47.0],[818.0,946.0,884.0,970.0,818.0,970.0,108.2,47.0,63.6],[818.0,946.0,818.0,970.0,628.0,1215.0,108.2,63.6,88.9],[1046.0,1252.0,1030.0,1203.0,1072.0,1203.0,15.2,14.6,16.1],[1072.0,1203.0,1094.0,1246.0,1046.0,1252.0,16.1,16.9,15.2],[1962.0,1250.0,1962.0,880.0,2140.0,850.0,43.7,43.7,50.3],[1962.0,1250.0,2140.0,850.0,2080.0,1150.0,43.7,50.3,48.1],[2080.0,1150.0,2080.0,1232.0,1962.0,1250.0,48.1,48.1,43.7],[1950.0,874.0,1840.0,660.0,2030.0,665.0,43.0,54.6,61.8],[1950.0,874.0,2030.0,665.0,2145.0,835.0,43.0,61.8,53.7],[2145.0,835.0,2140.0,852.0,1950.0,874.0,53.7,52.2,43.0],[2040.0,762.0,2012.0,742.0,2090.0,686.0,52.5,51.5,54.3],[2040.0,762.0,2090.0,686.0,2126.0,738.0,52.5,54.3,55.6],[2040.0,762.0,2126.0,738.0,2112.0,796.0,52.5,55.6,55.1],[2112.0,796.0,2060.0,796.0,2040.0,762.0,55.1,53.3,52.5],[1423.9,1260.5,1423.9,815.2,1726.2,475.5,-12.1,-12.1,0.7],[1423.9,1260.5,1726.2,475.5,2012.0,842.0,-12.1,0.7,12.8],[2012.0,842.0,1990.0,984.0,1962.0,984.0,12.8,11.8,10.7],[1423.9,1260.5,2012.0,842.0,1962.0,984.0,-12.1,12.8,10.7],[1962.0,984.0,1962.0,1248.3,1423.9,1260.5,10.7,10.7,-12.1]];
  const MRA = MRISE.map(([ax, ay, bx, by, cx, cy, ua, ub, uc]) => {      // up = al + be x + ga y through the three corners; the triangle pushed out .8 px (no hairline gaps)
    const D = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay), be = ((ub - ua) * (cy - ay) - (uc - ua) * (by - ay)) / D, ga = ((bx - ax) * (uc - ua) - (cx - ax) * (ub - ua)) / D, al = ua - be * ax - ga * ay;
    const mx = (ax + bx + cx) / 3, my = (ay + by + cy) / 3, P = [[ax, ay], [bx, by], [cx, cy]].map(([x, y]) => { const d = Math.hypot(x - mx, y - my) || 1; return [x + (x - mx) / d * .8, y + (y - my) / d * .8]; });
    const sx = Math.max(0, Math.floor(Math.min(ax, bx, cx) - 4)), sy = Math.max(0, Math.floor(Math.min(ay, by, cy) - 4));
    const y1 = [ay - ua, by - ub, cy - uc], tx = Math.max(0, Math.floor(Math.min(...y1) - 4));
    return { al, be, ga, P, sx, sy, sw: Math.ceil(Math.max(ax, bx, cx) + 4) - sx, sh: Math.ceil(Math.max(ay, by, cy) + 4) - sy, ty: tx, th: Math.ceil(Math.max(...y1) + 4) - tx }; });
  // Dec 19 (owner: "Can you have it paint the new angle using your generated one", "Yes put it in game"): the lodge REPAINTED at the full
  // rise from this 3D view (sources/level3/monastery/gen-risen.py, make-risen.py: l3-mon-risen.webp, in the lodge's own frame, its edges eased
  // into the warp); it fades in over the last quarter of the rise, each of its triangles carried DOWN from its place at the full rise to
  // where the warp has it (the inverse map), so the two never ghost; at the full rise it is drawn as painted. The stair's wall is a thick
  // trapezoid with a straight rail, the right wing and the cliff are faces too (mrise.py); 295 triangles.
  let risIm = null, RISV = null;
  function risVeiled() {
    if (RISV) return RISV; if (!risIm) { risIm = new Image(); risIm.src = 'assets/l3-mon-risen.webp?v=' + PACK_V; return null; }
    if (!risIm.complete || !risIm.naturalWidth) return null; RISV = veilOf(risIm); risIm = null; monRr = -1; return RISV;
  }
  let MZOOM = 1, mbIm = null, MONB = null;
  let MONR = null, monRr = -1;
  function monDraw(c, x0, top) {
    const src = monVeiled() || monIm, r = clamp(1 / MZOOM - 1, 0, 1);
    if (r < .01 || !MONV) { c.drawImage(src, x0, top, MON.w, MON.h); return; }
    if (!MONB) { if (!mbIm) { mbIm = new Image(); mbIm.src = 'assets/l3-mon-behind.webp?v=' + PACK_V; } if (!mbIm.complete || !mbIm.naturalWidth) { c.drawImage(src, x0, top, MON.w, MON.h); return; }
      const o = document.createElement('canvas'); o.width = mbIm.width; o.height = mbIm.height; const q = o.getContext('2d'); q.drawImage(mbIm, 0, 0);      // veiled as the lodge is (monVeiled)
      q.globalCompositeOperation = 'source-atop'; let g = q.createLinearGradient(0, 0, 0, o.height); g.addColorStop(0, 'rgba(38,38,50,.55)'); g.addColorStop(.3, 'rgba(56,54,62,.32)'); g.addColorStop(.6, 'rgba(110,104,100,.12)'); g.addColorStop(.85, 'rgba(160,150,140,.14)'); g.addColorStop(1, 'rgba(180,170,158,.2)');
      q.fillStyle = g; q.fillRect(0, 0, o.width, o.height); MONB = o; mbIm = null; }
    if (r > .75 && !RISV) risVeiled();      /* starts it loading; once in, it asks for one more bake (monRr = -1) */
    if (!MONR || Math.abs(r - monRr) > .02 || (r === 1) !== (monRr === 1)) {      // baked again only when the eye has risen 2% more (the faces are 239 triangles: too many to draw every frame on a phone)
      if (!MONR) { MONR = document.createElement('canvas'); MONR.width = MON.w; MONR.height = MON.h; }
      const q = MONR.getContext('2d'); q.clearRect(0, 0, MON.w, MON.h); q.drawImage(MONV, 0, 0); q.drawImage(MONB, 0, 0, MON.w, MON.h);
      for (const t of MRA) { q.save(); q.beginPath(); for (const [x, y] of t.P) q.lineTo(x, y - r * (t.al + t.be * x + t.ga * y)); q.closePath(); q.clip();
        q.transform(1, -r * t.be, 0, 1 - r * t.ga, 0, -r * t.al); q.drawImage(MONV, t.sx, t.sy, t.sw, t.sh, t.sx, t.sy, t.sw, t.sh); q.restore(); }
      const RV = r > .75 ? risVeiled() : null;
      if (RV) { q.globalAlpha = smooth(.75, 1, r);
        if (r > .999) q.drawImage(RV, 0, 0);
        else for (const t of MRA) { const k = (1 - r) / (1 - t.ga); q.save(); q.beginPath(); for (const [x, y] of t.P) q.lineTo(x, y - r * (t.al + t.be * x + t.ga * y)); q.closePath(); q.clip();
          q.transform(1, k * t.be, 0, 1 + k * t.ga, 0, k * t.al); q.drawImage(RV, t.sx, t.ty, t.sw, t.th, t.sx, t.ty, t.sw, t.th); q.restore(); }
        q.globalAlpha = 1; }
      monRr = r; }
    c.drawImage(MONR, x0, top, MON.w, MON.h);
  }
  function monFog(c, x0, top) {
    if (!FOGP) { const mk = col => { const o = document.createElement('canvas'); o.width = 256; o.height = 64; const q = o.getContext('2d'); const g = q.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(.45, `rgba(${col},.55)`); g.addColorStop(1, `rgba(${col},0)`); q.save(); q.scale(1, .25); q.fillStyle = g; q.fillRect(0, 0, 256, 256); q.restore(); return o; };
      FOGP = { warm: mk('196,180,160'), cool: mk('156,158,168') }; }      // build 566 (owner: "Yes please do" to cool on top, warm at the bottom): the fog's low banks a warm ash, its high ones a cool slate
    const T = G.t, W = MON.w + 900;
    const banks = [[.97, 1700, 230, .55, .10], [.9, 1300, 170, .42, -.07], [.84, 1000, 130, .3, .13], [.74, 1400, 150, .24, -.09], [.62, 900, 110, .18, .06], [.4, 1200, 170, .16, .05], [.22, 1000, 200, .14, -.04], [1.0, 2200, 260, .4, -.05]];
    for (let i = 0; i < banks.length; i++) { const [fy, w, h, a, v] = banks[i]; const x = ((i * 733 + T * v) % W + W) % W - 450;
      c.globalAlpha = a * (.8 + .2 * Math.sin(T * .004 + i)); const fp = fy >= .8 ? FOGP.warm : FOGP.cool; c.drawImage(fp, x0 + x - w / 2, top + MON.h * fy - h / 2, w, h); c.drawImage(fp, x0 + x - w / 2 + (v > 0 ? -W : W), top + MON.h * fy - h / 2, w, h); }
    // build 551 (owner: "Yeah" to the steam and the smoke): steam rising from the painted fissure in the cliff above the roof, soft
    // puffs that swell, lean left with the wind and thin out; and the mountain's dark smoke drifting slowly over the cliff's upper part
    // and the sky above the lodge, so the rock's top melts into it and no hard outline stands against the sky. Worked out from the clock.
    if (!STEAMP) { const mk = (r, g, b) => { const o = document.createElement('canvas'); o.width = o.height = 128; const q = o.getContext('2d'), gr = q.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g},${b},1)`); gr.addColorStop(.5, `rgba(${r},${g},${b},.45)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`); q.fillStyle = gr; q.fillRect(0, 0, 128, 128); return o; }; STEAMP = mk(196, 196, 202); SMOKP = mk(33, 34, 44); }
    { const sx = x0 + 1685, sy0 = top + 480;
      for (let i = 0; i < 14; i++) { const a = ((T * .0022 + i / 14) % 1 + 1) % 1, r = 16 + 90 * a, x = sx - 70 * a * a - 30 * a + 9 * Math.sin(T * .02 + i * 2.1), y = sy0 - 460 * a;
        c.globalAlpha = .3 * Math.sin(Math.PI * Math.min(1, a * 1.25)) * (1 - a * .4); c.drawImage(STEAMP, x - r, y - r, r * 2, r * 2); } }
    { const span = MON.w + 1600;
      for (let i = 0; i < 9; i++) { const h1 = hsh(i * 5.3 + 2), h2 = hsh(i * 2.7 + 9), x = ((h1 * span + T * (.12 + .1 * h2)) % span) - 800, y = top - UPX - 80 + (h2 * .8 + .1) * (UPX + 420), r = 260 + 220 * h1;
        c.globalAlpha = (.22 + .2 * (1 - h2)) * (.85 + .15 * Math.sin(T * .003 + i)); c.drawImage(SMOKP, x0 + x - r * 1.4, y - r * .7, r * 2.8, r * 1.4); } }
    c.globalAlpha = 1;
  }
  const monX = () => DOOR_X + .55 * M - MON.door[0];      // its left edge in the world: its door where the old door stood
  // THE LODGE'S FOOT (build 488, owner, through the ride chat: "the bottom of the monastery, it's not blending in with the ground. So maybe we
  // have some like rocks there or something to kind of blend it in, some mist"): a ragged bank of ash and scree heaped along the foot of its
  // stone base on the level meadow, from where the ride chat's scree lip under its left part thins out (3480) to the cliff; stones of the cliff's grey, each shaded from
  // above, half sunk in the bank; few and low before the door, so its threshold stays clear; the pale mist laid over their feet. Baked once.
  let SKIRT = null;
  function monSkirt() {
    if (SKIRT) return SKIRT;
    const x0 = 3480, x1 = monX() + MON.w - 30, w = x1 - x0, y0 = GY - 110, h = 190, K = 2, sy0 = sy(WALL_X);
    const cv = document.createElement('canvas'); cv.width = Math.ceil(w * K); cv.height = h * K; const q = cv.getContext('2d'); q.scale(K, K);
    const r = rngL(4881), base = x => GY + 6 + Math.max(0, sy(x) - sy0) - y0;      // the ground line under the wall, in the canvas
    const doorX = monX() + MON.door[0], clear = x => Math.min(1, Math.abs(x - doorX) / 120);      // 0 at the door's middle
    const noise = (x, f) => Math.sin(x * f) * .5 + Math.sin(x * f * 2.3 + 1.7) * .3 + Math.sin(x * f * 5.1 + .4) * .2;
    const topAt = x => base(x) - (10 + 22 * (.5 + .5 * noise(x, .021))) * (.25 + .75 * clear(x)) * Math.min(1, (x - x0) / 90, (x1 - x) / 60);
    let g = q.createLinearGradient(0, 60, 0, 118); g.addColorStop(0, '#7a726a'); g.addColorStop(1, '#4b443e');
    q.fillStyle = g; q.beginPath(); q.moveTo(0, base(x0)); for (let x = 0; x <= w; x += 4) q.lineTo(x, topAt(x0 + x)); for (let x = w; x >= 0; x -= 4) q.lineTo(x, base(x0 + x) + 2); q.closePath(); q.fill();
    for (let x = 0; x <= w; x += 4) { const b0 = base(x0 + x), gg = q.createLinearGradient(0, b0, 0, b0 + 16); gg.addColorStop(0, 'rgba(70,63,57,.9)'); gg.addColorStop(1, 'rgba(70,63,57,0)'); q.fillStyle = gg; q.fillRect(x, b0, 4.5, 16); }      // the bank's foot melting into the track
    for (let i = 0; i < 260; i++) {      // the stones: big ones low by the wall, small ones up the bank
      const x = x0 + r() * w, cl = clear(x); if (r() > .25 + .75 * cl) continue;
      const t = topAt(x), b0 = base(x), rx = (2.5 + r() * r() * 11) * (.5 + .5 * cl), ry = rx * (.5 + r() * .25), y = Math.min(b0 - ry * .4, t + (b0 - t) * (.3 + .75 * r())), sx = x - x0;
      const v = 74 + r() * 34, rot = (r() - .5) * .5;
      q.save(); q.translate(sx, y); q.rotate(rot);
      q.fillStyle = `rgb(${v * .92 | 0},${v * .88 | 0},${v * .84 | 0})`; q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 7); q.fill();
      const sg = q.createLinearGradient(0, -ry, 0, ry); sg.addColorStop(0, 'rgba(225,215,200,.12)'); sg.addColorStop(.45, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(25,20,18,.55)');
      q.fillStyle = sg; q.beginPath(); q.ellipse(0, 0, rx, ry, 0, 0, 7); q.fill();
      q.fillStyle = 'rgba(40,34,30,.35)'; q.beginPath(); q.ellipse(0, ry * .9, rx * 1.05, ry * .35, 0, 0, 7); q.fill();      // its shadow on the bank
      q.restore(); }
    return SKIRT = { cv, x0, y0, w, h };
  }
  function drawDoor(c) {
    if (!monIm) { monIm = new Image(); monIm.src = 'assets/l3-monastery.webp?v=' + PACK_V; }
    const x0 = monX() - cam, top = GY + 6 - MON.door[1];
    if (x0 > VW + 60 || x0 + MON.w < -60) return;
    if (monIm.complete && monIm.naturalWidth) {
      monDraw(c, x0, top);
      monFog(c, x0, top);
      // build 490 (owner: "the bottom of the lodge, there's like a gap, and then I can see the lodge again down there ... like the picture has been both overlaid and also stretched down"): its stone wall is no longer copied down in strips to the slope; the scree bank (trackSide) rises under it instead
    }
    { const sk = monSkirt(); if (sk) c.drawImage(sk.cv, sk.x0 - cam, sk.y0, sk.w, sk.h); }      // build 491: rocks heaped along its foot on the level meadow (the ride chat's footLip covers its left part, where the track still climbs)
    { if (!MISTC) { MISTC = document.createElement('canvas'); MISTC.width = MON.w - 700; MISTC.height = 230; const q = MISTC.getContext('2d'); let g = q.createLinearGradient(0, 0, 0, 230); g.addColorStop(0, 'rgba(198,180,156,0)'); g.addColorStop(1, 'rgba(198,180,156,.55)'); q.fillStyle = g; q.fillRect(0, 0, MISTC.width, 230); q.globalCompositeOperation = 'destination-in'; g = q.createLinearGradient(0, 0, 240, 0); for (let i = 0; i <= 8; i++) { const t = i / 8; g.addColorStop(t, `rgba(0,0,0,${t * t * (3 - 2 * t)})`); } q.fillStyle = g; q.fillRect(0, 0, MISTC.width, 230); }      /* build 549: baked once with one smooth ease: the 4 px strips of build 490 overlapped and drew fine vertical stripes */
      c.drawImage(MISTC, x0 + 700, GY + 6 - 230); }      /* build 490: eased in over 240 px in fine steps (12 px steps showed as stripes) */      // its left end eased in, so it never stops on a straight edge      // a pale breath of ash mist along the cliff's foot, so he reads against the dark rock (art rule 6)
    // the one cold lamp over the door (painted), breathing a soft glow; it flickers when he knocks
    const lx = monX() + MON.lamp[0] - cam, ly = top + MON.lamp[1], a = door.lamp * (door.flick > 0 ? (Math.sin(G.t * 1.7) > .2 ? .25 : 1) : 1);
    let g = c.createRadialGradient(lx, ly, 0, lx, ly, 60); g.addColorStop(0, `rgba(200,220,245,${.22 * a})`); g.addColorStop(1, 'rgba(200,220,245,0)'); c.fillStyle = g; c.fillRect(lx - 60, ly - 60, 120, 120);
    // build 543 (owner: "Do the falling ash and lamp light"): its cold light reaches past the painting: the fog lit round the door, a faint
    // pool on the ash at the door's foot, wider than the door and soft at its ends; and it catches the falling ash near it (LAMP3, monAsh)
    g = c.createRadialGradient(lx, ly + 40, 0, lx, ly + 40, 260); g.addColorStop(0, `rgba(190,208,232,${.22 * a})`); g.addColorStop(.5, `rgba(190,208,232,${.08 * a})`); g.addColorStop(1, 'rgba(190,208,232,0)'); c.fillStyle = g; c.fillRect(lx - 260, ly - 220, 520, 520);
    { const fy = top + MON.door[1] + 2; c.save(); c.translate(lx, fy); c.scale(1, .11); g = c.createRadialGradient(0, 0, 0, 0, 0, 230); g.addColorStop(0, `rgba(205,218,236,${.5 * a})`); g.addColorStop(.6, `rgba(205,218,236,${.18 * a})`); g.addColorStop(1, 'rgba(205,218,236,0)'); c.fillStyle = g; c.fillRect(-230, -230, 460, 460); c.restore(); }
    LAMP3 = { x: lx, y: ly, a };
    // the two bikes left by the wall (owner, Dec 17 2026: "We need to do new bike now too"): the old full-suspension mountain bike, and
    // the motocross bike he will ride down, in the wall's shadow facing left; both paintings in colour, held back to the place's light
    for (const [k, x, len, face] of [['mxp', BIKE_AT()[0][1], 2.0, -1], ['mtbs', BIKE_AT()[1][1], 1.92, 1]]) {      /* build 577 (owner: "bike-first just sitting there alone right size", "Let's get a mountain bike in there to-first profile of it right size"): the motocross 2.0 m so its wheels and wheelbase match the one he rides (MXR); the mountain bike now in true PROFILE (the old picture was three-quarter), 1.92 m long so its wheels are 29 inch, 0.74 m, its wheelbase 1.18 m */ const im = pics()[k]; if (!im.complete || !im.naturalWidth) continue;
      if (!PARKT[k]) { const o = document.createElement('canvas'); o.width = im.width; o.height = im.height; const q = o.getContext('2d'); q.drawImage(im, 0, 0);
        q.globalCompositeOperation = 'saturation'; q.fillStyle = 'rgba(128,128,128,.6)'; q.fillRect(0, 0, o.width, o.height); q.globalCompositeOperation = 'multiply'; q.fillStyle = k === 'mxp' ? '#8f8a84' : '#a8a199'; q.fillRect(0, 0, o.width, o.height);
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
  function walk(dir, limit) {
    if (P.blend && ++P.blend.t >= P.blend.n) P.blend = null;
    const V = MAXV * heavyK;
    if (dir) { if (P.stand) { if (pstOn() && P.stand.pf == null) P.sp = P.stand.st || 0; else P.anim = 1; P.stand = null; } P.face = dir; P.vx = dir * V; }
    else if (!P.stand) { const f = pwFrame();
      if (P.sp != null || f === PST_JOIN) { P.stand = { t: 0, st: P.sp != null ? P.sp : PST_END }; P.sp = null; P.vx = 0; } else P.vx = P.face * V; }
    else { P.vx = 0; if (P.stand.st > 0) P.stand.st = Math.max(0, P.stand.st - .4); P.stand.t += .4; }
    if (!P.vx) return;
    const nx = clamp(P.x + P.vx, 30, limit), moved = Math.abs(nx - P.x), f0 = pwFrame(); P.x = nx;
    if (P.sp != null) { P.sp += Math.max(moved, .25) / PW_STEP; if (P.sp >= PST_END) { P.anim = PST_JOIN + (P.sp - PST_END); P.sp = null; } }
    else { P.anim += Math.max(moved, .25) / PW_STEP; const f1 = pwFrame(); if (f1 !== f0 && PW_META.rest.includes(f1)) stepOn('dirt', L1_STEP, place === 'south' ? 1 - heavyK + .2 : 0); }
    if (moved < .01 && nx >= limit) P.vx = 0;
  }
  function standStill() { P.vx = 0; if (!P.stand) P.stand = { t: 0, st: 0 }; P.sp = null; }
  // ---------- the far booms of the mountain (natural; no shake: only sound, steam and ash) ----------
  function phComes() { phl.x = PH_SOUTH; phl.face = 1; phl.to = 1; wait(40, () => talk(sentAway() ? L3_WORDS.phil2 : L3_WORDS.phil, () => asked('ask4', ['A man told me there was an easier way.', '(say nothing)', 'Will they still let me in?']))); }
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
  function loadBikes() { const k0 = MOTO ? RS().k : 'bi'; if (bikesAsked[k0]) return; bikesAsked[k0] = true; pics(); if (MOTO && HT) { loadPack('pilgrim-ht', HTP).catch(() => {}); pedalLoad(); } else if (MOTO) { loadPack('pilgrim-mx', MXP).catch(() => {}); engineLoad(); } else for (const k in BP) loadPack('pilgrim-bike-' + k, BP[k]).catch(() => {}); }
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
  function enterRide() { if (LAHM.on) lahmEnd();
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
  function jumpMon(x = 1650) { way = 'car'; remember('way', 'car'); clearHint('l3'); setPlace('south', x); car.on = false; stg.a = stg.to = 0; phl.a = phl.to = 0;
    L.heavy = x >= HEAVY_X ? 1 : 0; L.wrong = x >= WRONG_X ? 1 : 0; ph = 'track'; play(); hint('l3', 'Hold anywhere to walk.'); }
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
      if (R.fork < i && x > F.x - 560) { R.fork = i; R.pick[i] = 0; hint('l3', 'The track forks. Touch the smooth line, or keep to the stones.'); }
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
    let vmax = 2.8 * ((R.line ? 5.4 : onStones ? 2.8 : 4.2) + sl * 22) * (1 + .5 * clamp((sl - .09) / .05));      /* half as fast again on the steep runs (owner, Dec 10) */      /* even faster (owner, Dec 10: "he can go even faster") */      /* the steep runs carry him faster (owner: "faster", "more downhill") */ if (near < 420 && !MOTO) vmax = Math.min(vmax, .4 + near / 420 * 3);      // twice as fast (owner, Dec 10)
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
    c.fillStyle = 'rgba(20,14,18,.35)'; c.beginPath(); c.ellipse(x + 8, sy(P.x + 8) + 5 + R.lineY, 66, 3, Math.atan(slopeAt(P.x)) * .9, 0, 7); c.fill();
    c.translate(x, footY); c.rotate(pitch);
    c.strokeStyle = S.ink; c.lineWidth = HT ? .5 : .7;
    const sp = sstep(3, 16, R.v), ga = c.globalAlpha;      // build 592 (owner: "even some blurring of the wheel might be useful to sort of give it a sense of speed"): the faster, the more the spokes smear round into a soft spinning disc
    for (const [hx, hy, L, hub] of [rear, fr]) { const cx = (hx - ref) * K, cy = (hy - S.foot) * K;
      if (sp > .01) { const g = c.createRadialGradient(cx, cy, hub * K, cx, cy, L * K); g.addColorStop(0, `rgba(70,64,60,${.22 * sp})`); g.addColorStop(.85, `rgba(70,64,60,${.12 * sp})`); g.addColorStop(1, 'rgba(70,64,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, L * K, 0, 7); c.fill(); }
      const N = sp > .01 ? 4 : 1, da = Math.min(.5, R.v / MXR() * .9) / N;      // the spokes laid again a little behind themselves: a turning blur, fainter as it speeds
      for (let j = 0; j < N; j++) { c.globalAlpha = ga * (N > 1 ? (1 - .85 * sp) * (j ? .45 : 1) : 1); c.beginPath();
        for (let i = 0; i < S.spokes; i++) { const an = R.spin - j * da + i / S.spokes * Math.PI * 2, tw = (i % 2 ? .12 : -.12); c.moveTo(cx + Math.cos(an + tw) * hub * K, cy + Math.sin(an + tw) * hub * K); c.lineTo(cx + Math.cos(an) * L * K, cy + Math.sin(an) * L * K); }
        c.stroke(); } }
    c.globalAlpha = ga;
    const him = (p, al) => { const im = PK[clamp(p[1], 0, PK.length - 1)]; if (!im) return; drawFrame(im, PM, (PM.ax - ref) * K, (PM.ground - S.foot) * K - FEET_SINK, 1, 0); blendIn(c, im, -ref * K, -S.foot * K, al); };      // build 592: drawn by blendIn, so he and the bike sit in the hillside's air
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
  function footLip(c) {      // build 490 (owner: the lodge's bottom "not blending in with the ground"): where the track still climbs under its left part, a ragged lip of scree laid OVER the lodge's foot, so its picture never ends on a straight line; it thins to nothing before the door and the bikes
    const L0 = monX() + 600, L1 = 3640, base = sy(WALL_X) + 34; if (L0 > cam + VW || L1 < cam) return;
    const RT = x => sy(x + cam) - 6, ph = wx => hsh(Math.floor(wx / 7) * 1.91 + 3), x0 = Math.max(-8, L0 - cam), x1 = Math.min(VW + 8, L1 - cam);
    const hk = x => smooth(L0, L0 + 120, x + cam) * (1 - smooth(L1 - 160, L1, x + cam)), tp = x => Math.min(RT(x), base) - (16 + 16 * ph(x + cam) + 8 * Math.sin((x + cam) * .02)) * hk(x);
    const g = c.createLinearGradient(0, base - 50, 0, base + 30); g.addColorStop(0, 'rgba(110,103,95,0)'); g.addColorStop(.35, 'rgba(110,103,95,.85)'); g.addColorStop(1, '#5d564f'); c.fillStyle = g;
    c.beginPath(); c.moveTo(x0, RT(x0) + 2); for (let x = x0; x <= x1; x += 5) c.lineTo(x, tp(x)); c.lineTo(x1, RT(x1) + 2); for (let x = x1; x >= x0; x -= 10) c.lineTo(x, RT(x) + 2); c.closePath(); c.fill();
    const im = rockPics();
    for (let i = Math.floor((x0 + cam) / 38); i <= Math.floor((x1 + cam) / 38); i++) { const wx = i * 38 + hsh(i * 1.3) * 30, x = wx - cam, k = hk(x); if (k < .3 || hsh(i * 2.9 + 1) > .7) continue;
      const size = (8 + 16 * hsh(i * 4.1)) * k, y = Math.min(RT(x), base) - 4 * hsh(i * 7.7), w = size * 2, hh = size * 1.33; c.drawImage(im[i % im.length], x - w / 2, y - hh * .9, w, hh); }
  }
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
    const under = wx => wx < L - 60 ? 0 : Math.max(0, sy(wx) - sy(WALL_X) + 26) * smooth(L - 60, L + 40, wx);      // build 490: under the lodge, where the track still climbs, the bank rises to its stone foot
    const bank = wx => { const t = clamp((wx - (L - 760)) / 760); return Math.max(t * t * (3 - 2 * t) * 70 * (1 + .12 * Math.sin(wx * .03)), under(wx)); };
    const BEND = 3620;
    if (L - 760 < cam + VW && BEND > cam) { const x0 = Math.max(-8, L - 760 - cam), x1 = Math.min(VW + 8, BEND - cam);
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
  function rideTouch(sx, sy) {
    const i = R.fork, F = FORKS[i]; if (i < 0 || !F || P.x >= F.x - 10 || R.spilled[i]) return;
    const ry = sy - (gAt(sx + cam) - R.camY);      // the touch's height against the road under it
    if (ry > GY - 34 && ry < GY - 7) { R.pick[i] = 1; clearHint('l3'); } else if (ry >= GY - 7 && ry < GY + 26) { R.pick[i] = 0; clearHint('l3'); }
  }
  // ---------- the story ----------
  const play = () => { G.state = 'play'; G.calm = 0; };
  const asked = (kind, opts) => { G.state = 'wait'; L.asking = kind; offer('l3', ...opts); };
  // build 651 (owner: "instead of having words to select can you make it so one can click on option they want"): the two bikes by the
  // wall ARE the choice: a touch on one picks it (no word buttons); the engine lets a touch through to the scene while G.choiceKind is 'scene'
  const BIKE_AT = () => [['dirt', WALL_X + 250, 2.0], ['bicycle', WALL_X + 445, 1.92]], BIKE_HIT = {};      // BIKE_HIT: each bike's box on the screen as last drawn (the door is drawn zoomed)
  function bikeAsk() { G.state = 'play'; hint('l3', 'Touch the bike you want.'); G.state = 'choice'; G.choiceKind = 'scene'; L.asking = 'ask5'; }
  function go() {
    CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true); store.set(3);
    const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start();
  }
  function setPlace(p, x, face = 1) {
    place = p; bakePlace(p);
    Object.assign(P, { x, face, vx: 0, anim: 1, sp: null, stand: { t: QUIET[0], st: 0 }, blend: null, run: false, climb: null, crouch: null, turnV: null, weep: null });
    cam = camFor(x); ash.flakes.length = 0; R.camY = gAt(x);
    FIG_TINT = hex(p === 'road' ? '#6b6966' : RIDE_TINT);      // off the road east, in the ash, he is toned grey (owner: "tint him grey")
  }
  const camFor = x => clamp(x - VW * .36, 0, PLACE[place].len - VW);
  function start() {
    for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true; pics();
    document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card';
    document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
    Object.assign(G, { t: 0, state: 'play', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
    downs.clear(); keys.r = keys.push = false; G.calm = 0; L.asking = null; timer = null; way = null; booms = [1800, 2400, 2950, 3300]; heavyK = 1; L.kept = L.heavy = L.wrong = 0;
    Object.assign(car, { x: -700, v: 0, face: 1, on: false, a: 1, spin: 0, gone: false, goAway: false, leave: null, sink: 0, far: null, rear: null });
    Object.assign(stg, { a: 0, to: 0, x: ST_X, face: -1, mode: 'stand', anim: 0, g: 0, turnT: 0, behind: false, then: null }); strangerPacks(); colourPacks(); Object.assign(phl, { a: 0, to: 0, x: PH_ROAD, face: -1, st: 0 });
    Object.assign(ash, { k: .12 }); Object.assign(door, { lamp: 1, flick: 0 });
    if (LAHM.on) lahmEnd();
    FIG_TINT = hex('#6b6966'); ph = 'walk'; setPlace('road', 170);
    hint('l3', 'Hold anywhere to walk.');
    if (/[?&]at=bikes\b/.test(location.search)) { jumpMon(DOOR_STOP); ph = 'door'; phl.x = PH_SOUTH; phl.face = 1; phl.a = phl.to = 1; P.face = -1; standStill(); clearHint('l3'); bikeAsk(); }      // build 682 (owner: "link ... right after you are given choice of bikes"): ?level=3&at=bikes starts at the door with Phillip there and the bike choice waiting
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
    talk(L3_WORDS.meet, () => asked('ask1', ['I\'m going to the light.', '(lift the Bible)', '(say nothing)']));
  }
  function theOffer() { talk(L3_WORDS.offer.map((l, i) => i === 1 ? [l[0], l[1], null, () => stGesture(-1)] : i === 4 ? [l[0], l[1], null, () => stLater(300, -1, 'invite')] : l), () => asked('ask2', ['Show me the way.', 'I\'ll keep to the road.', '(say nothing)'])); }      // build 331: toward the mountain, toward the car
  // THE CLIMB (build 654; owner: "we can remove car now and have rock climb instead", "Climb, then walk up", the professor leads): under a
  // veil the level hands over to the climb itself, climb.html?embed=1 in a frame over the scene (the Studio's climb, shortened, with the
  // mountain's rocks to dodge, the clips to take out and the ledge's old pin: see its own notes); it tells the level what happens by
  // postMessage: 'start' (the professor's "Climb where I climb..."), 'hard' (at the ledge, "He's a hard man..." from above), 'pin' (the old
  // pin pocketed), 'done' (over the top: the walk up to the monastery, as the car's drop was)
  let climbF = null;
  function toClimb() {
    way = 'car'; remember('way', 'car'); ph = 'climb'; G.state = 'wait';      // (pp-l3-way 'car' still means "went south", for Level 4)
    veil(() => { stg.a = stg.to = 0;
      if (navigator.webdriver && !/[?&]climb=1\b/.test(location.search)) { climbF = {}; climbMsg({ data: { climb: 'done' }, source: undefined, skip: 1 }); return; }      // the route tests walk on past the climb (its own test: climb.html?embed=1, or &climb=1)
            CL3.intro = CL3.led = CL3.said = 0; climbF = document.createElement('iframe'); climbF.src = 'climb.html?embed=1&v=' + PACK_V;
      climbF.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;border:0;z-index:4;background:#15161b'; climbF.setAttribute('allow', 'autoplay');
      document.body.appendChild(climbF); addEventListener('message', climbMsg); }, 900, 500);
  }
  const CL3 = { intro: 0, led: 0, said: 0 };
  function climbDrive() { if (CL3.intro && CL3.led && !CL3.said) { CL3.said = 1; talk([L3_WORDS.drive[0]], () => {}); } }
  function climbMsg(e) {
    const m = e.data && e.data.climb; if (!m || !climbF || (!e.skip && e.source !== climbF.contentWindow)) return;
    if (m === 'start') wait(60, () => talk(L3_WORDS.climbIn, () => { CL3.intro = 1; climbDrive(); }));      // Dec 20: at the foot, then he climbs first (Draft B); "Climb where I climb" waits until the child can climb
    if (m === 'led') { CL3.led = 1; climbDrive(); }
    if (m === 'hard') talk([L3_WORDS.drive[1]], () => {});
    if (m === 'pin') remember('pin', '1');
    if (m === 'done') { removeEventListener('message', climbMsg);
      veil(() => { if (climbF && climbF.remove) climbF.remove(); climbF = null; setPlace('south', DROP_X - 40); P.face = 1; ph = 'drop'; G.state = 'wait';
        wait(50, () => talk(L3_WORDS.drop, () => { ph = 'track'; play(); hint('l3', 'Hold anywhere to walk.'); })); }, 900, 600); }
  }
  function getIn() {      // Scene 3: he gets in (a short veil), south off the road (the car: no longer used, build 654)
    way = 'car'; remember('way', 'car'); ph = 'veil';
    veil(() => { setPlace('south', DRIVE_FROM); ph = 'drive'; stg.a = stg.to = 0; Object.assign(car, { on: true, x: DRIVE_FROM - 100, v: 3.2, face: 1, a: 1, goAway: false }); cam = clamp(car.x + TRUCK.len / 2 - VW / 2, 0, PLACE.south.len - VW);
      G.state = 'wait'; wait(70, () => talk(L3_WORDS.drive, () => { ph = 'arrive'; G.state = 'wait'; })); }, 500, 400);
  }
  function walksOff() { ph = 'road'; play(); if (stMoves()) stWalkTo(cam + VW + 260, () => { stg.a = stg.to = 0; }); else stg.to = 0; }      // build 654: he walks off on ahead, toward the cliff
  function drivesOff() { ph = 'parting';
    const go = () => wait(30, () => { car.v = 1.2; car.leave = 'straight'; ph = 'road'; play(); });      // build 336: straight on, over the brow, then far off
    if (stMoves() && stg.a > .5) { play(); ph = 'parting'; stWalkTo(car.x + 170, () => { stg.a = stg.to = 0; go(); }); }      // build 331: back round the car, in at its far side
    else { stg.to = 0; wait(20, go); } }
  function pick(home) {
    const k = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    const i = home === true ? 0 : home === false ? 1 : 2;
    if (k === 'ask1') { talk(L3_WORDS.ask1[i].map((l, j) => i === 0 && j === 1 ? [l[0], l[1], null, () => stLater(40, -1, 'point')] : l), theOffer); return; }      // build 479: he points far ahead at the light
    if (k === 'ask2') {
      if (i === 0) talk(L3_WORDS.ask2[0], toClimb);
      else if (i === 1) { way = 'road'; remember('way', 'road'); talk(L3_WORDS.ask2[1].map((l, j) => j === 1 ? [l[0], l[1], null, () => stLater(10, -1, 'shrug')] : l), walksOff); }
      else talk(L3_WORDS.ask2[2].map(l => [l[0], l[1], null, () => stLater(20, -1, 'invite')]), () => { ph = 'choose'; play(); hint('l3', 'Touch the professor to go with him, or walk on.'); });
      return;
    }
    if (k === 'ask4') { const then = () => talk(L3_WORDS.door, bikeAsk); i === 1 ? (G.state = 'wait', wait(110, () => talk(L3_WORDS.ask4[1], then))) : talk(L3_WORDS.ask4[i === 0 ? 0 : 2], then); return; }
    if (k === 'ask5') {      // the ride down is still to come (steps 2 and 3): under a veil he is back on the road east
      remember('bike', i === 0 ? 'dirt' : 'bicycle');      // (two ways only: a third answer cannot come)
      MOTO = true; HT = i === 1; loadBikes();      /* build 586: the bicycle answer rides the hardtail clip */      // the dirt bike: the motocross (build 515); the bicycle: the old grey ride until the mountain bike's clip is made
      { talk(L3_WORDS.ask5[i], () => lahmStart(() => { ph = 'veil'; G.state = 'wait'; veil(() => { phl.a = phl.to = 0; car.on = false; stg.a = stg.to = 0; enterRide(); }, 700, 600); })); return; }      // build 292: the bicycle, the ride down

    }
  }
  function finish(title) {
    G.state = 'end'; G.ended = false; ph = 'end';
    const c = document.getElementById('endc'); c.querySelector('h1').textContent = title;
    const ps = c.querySelectorAll('p'); ps[0].textContent = way === 'road' ? 'The game remembers he kept to the road.' : 'He went the easier way, and came back.'; ps[1].textContent = '';
    document.getElementById('on2').style.display = 'none';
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
          if (ph === 'arrive') { ph = 'drop'; setPlaceKeep(car.x - 50); P.face = 1; wait(30, () => talk(L3_WORDS.drop, () => { ph = 'leave'; G.state = 'wait'; car.v = .4; car.goAway = true; wait(80, () => { ph = 'track'; play(); hint('l3', 'Hold anywhere to walk.'); }); })); } } }
      car.x += car.v; car.spin += car.v / (TRUCK.r * TRUCK.len / TRUCK.w); carSprings();
    }
    if (car.far) { const F = car.far;      // build 336, 342: the car small and far off, up the valley
      if (F.wait > 0) F.wait = P.x > PH_ROAD - 820 ? 0 : F.wait - 1; else {      /* 30 s, or sooner once he nears Phillip, so it is out before Phillip is */ const p = farAt(F.s); F.s += .13 * (1 - .5 * F.s / FAR_TOT) * (.4 + .6 * Math.min(1, p.bend * .15)); F.a = Math.min(1, F.a + .02);
        if (F.s > FAR_TOT * .8) F.a = Math.max(0, 1 - (F.s - FAR_TOT * .8) / (FAR_TOT * .2)); if (F.s >= FAR_TOT) car.far = null; } }
    // the traveler
    const want = G.state === 'play' && (keys.r || held());
    if (want) clearHint('l3');
    let limit = PLACE[place].len - 40;
    if (!RIDING() && LHS) lahSilence();
    if (RIDING()) { rideUpdate(want); cam += (clamp(P.x + Math.min(R.v * 16, 170) * (1 - .8 * LH.k) - VW * (.36 + .2 * (LH.cl || 0)),      /* build 466: as the lahar closes in the camera eases back to show it, him nearer the middle */ 0, PLACE[place].len - (NEXT_STRETCH[place] ? 0 : VW)) - cam) * Math.min(.3, .08 + R.v * .006);      /* the faster he goes, the closer the camera keeps up, so he stays left with the road ahead in view */      /* the camera looks ahead with speed, never so far he is lost at the left */ R.camOff = (R.camOff || 0) + (80 * clamp((slopeAt(P.x + 200) - .07) / .09) - (R.camOff || 0)) * .02; R.camY += (gAt(P.x) + R.camOff - R.camY) * .1;      /* on a steep run the camera sinks a little to show the road falling away ahead (owner, Dec 10) */ weatherTick(); return ashTick(); }
    if (place === 'road') {
      if (ph === 'walk' && P.x > 560 && !car.on) profCome();
      if (ph === 'profcome' || ph === 'meet') limit = MEET;
      if (ph === 'choose') { limit = PLACE.road.len - 40; if (P.x > ST_X + 160) { way = 'road'; remember('way', 'road'); clearHint('l3'); walksOff(); } }
      if (ph === 'road' && P.x >= KEEP_X && !L.kept) { L.kept = 1; caption(L3_WORDS.keep); }
      if (ph === 'road') { if (P.x > PH_ROAD - 700) { phl.to = 1; phl.x = PH_ROAD; phl.face = -1; } limit = PH_STOP; if (P.x >= PH_STOP - .5 && G.state === 'play') { ph = 'kept'; standStill(); talk(sentAway() ? L3_WORDS.kept2.concat(L3_WORDS.kept.slice(1)) : L3_WORDS.kept, () => { ph = 'on'; play(); }); } }
      if (ph === 'on' || ph === 'back') { limit = END_X; if (ph === 'on' && P.x > PH_STOP + 300) phl.to = 0; if (ph === 'back' && P.x >= BACK_X + 260 && !L.kept) { L.kept = 1; caption(L3_WORDS.keep); }
        if (P.x >= END_X - .5 && G.state === 'play') finish(way === 'road' ? 'He kept to the road.' : 'He went back to the road.'); }
    } else {
      if (ph === 'track') { limit = DOOR_STOP;
        heavyK = 1 - .2 * clamp((P.x - DROP_X) / (DOOR_STOP - DROP_X));      // (Dec 17, owner: "when he walks up to [the monastery] don't make him walk so slow": slows to .8 at the door, was .55)
        ash.k = Math.max(ash.k, .2 + .6 * clamp((P.x - DROP_X) / (DOOR_STOP - DROP_X)));
        if (booms.length && P.x > booms[0]) { booms.shift(); boom(.7 + .3 * Math.random()); }
        if (P.x >= HEAVY_X && !L.heavy) { L.heavy = 1; caption(L3_WORDS.heavy); }
        if (P.x >= WRONG_X && !L.wrong) { L.wrong = 1; caption(L3_WORDS.wrong); }
        if (P.x >= DOOR_STOP - .5 && G.state === 'play' && !G.capQ.length && G.cap <= 0) { ph = 'door'; standStill(); G.state = 'wait'; boom(.9); wait(150, () => { boom(.6); P.face = -1; wait(60, phComes); }); } }      // build 696 (owner: "flee, no knock"; in the book he never reaches the house): the mountain rumbles as he nears the door, he turns away, and Phillip comes
      if (ph !== 'drive' && ph !== 'arrive' && G.t % 540 === 270 && P.x > 3000) boom(.6);
    }
    const dir = want ? (P.face < 0 && ph === 'door' ? 0 : 1) : 0;
    if (place === 'south' && (ph === 'drive' || ph === 'arrive')) { /* he is in the car */ }
    else walk(dir, limit);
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
  // THE TURN ROAD (build 331; the look still's, owner Dec 8: "I like old road"): where the car stops, a wide smooth road leaves his narrow
  // one and winds away south into the foothills toward the mountain, the easier-looking way (rule 8), lost among the trees of the near
  // hill. Drawn each frame from far to near as flat ovals: each point lies at its own depth (1 at the junction, about .15 far off), so
  // it turns away into the distance as the camera moves, and a point behind the near hill's top line (the 'near' bake) is not drawn.
  const TURN_J = 1660, TURN = [], F3ROAD = x => VH * .74 - 22 * nE(x * .0025 + 5) - 6 * nF(x * .02);
  { const ref = TURN_J - VW * .45; for (let i = 0; i <= 260; i++) { const t = i / 260, e = 1 - Math.pow(1 - t, .7), d = 1 - .85 * e;
      const sx = TURN_J - ref + 300 * Math.pow(t, .9) + Math.sin(t * Math.PI * 1.3) * 55 * (1 - e * .5);
      TURN.push([sx + ref * d, GY + 2 - (GY + 2 - 368) * e, 46 * Math.pow(1 - e, 1.6) + 2, e, d]); } }
  function drawTurn(c) {
    for (let i = TURN.length - 1; i >= 0; i--) { const [u, y, w, e, d] = TURN[i], x = u - cam * d;
      if (x < -60 || x > VW + 60 || y < F3ROAD(x + cam * DEPTH.near) + 4) continue;
      c.fillStyle = `rgb(${150 + e * 14},${145 + e * 12},${134 + e * 10})`; c.beginPath(); c.ellipse(x, y, w, Math.max(.8, w * .16), 0, 0, 7); c.fill(); }
  }
  // THE CAMERA DRAWS BACK FOR THE MONASTERY (Dec 17, owner: "have to zoom out to see it"): on the walk up, as he nears it, the picture is drawn
  // at a smaller scale (from 1 to .5, the whole lodge to its bell tower in view, then in to .75 at the door for the knock and Phillip), its foot held at the bottom, more sky above
  // and more of the meadow to the right; the far layer's top carried up into the sky it opens.
  // THE LAHAR'S OPENING, built again (build 693; owner: "Yes, no mirror", after a second opinion): the lodge faces WEST and is NOT mirrored (he
  // turns round under the veil, so the mountain is on his right going up and behind-left riding down). The land behind it is drawn in code
  // (it cannot move): ONE vast pale flank climbing to the right toward the mountain (never drawn), a darker ridge in front of it with the
  // burned snags, and the old baked hills in front of that; no canyon picture, no video. The moment: the ash front comes over the skyline at
  // the upper right, runs down the slope and passes BEHIND the lodge, its top out of the frame; the dusk light goes out from the right, the
  // snags go over ahead of it, the rumble swells (the ride's own lahar sound, made in code); then the veil and the ride. No shake.
  const LAHM = { on: false, t0: 0, z: 1, z0: 1, then: null, done: false };
  const LAHM_Z = .4, LAHM_IN = 150, LAHM_F0 = 70, LAHM_F1 = 560, LAHM_END = 640;      // build 694 (owner: "bigger and darker too and maybe slower"): the sweep takes about 8 s, the whole moment about 10.7 s
  const flankH = fx => .17 + .09 * fx + .30 * fx * fx, ridgeH = fx => .085 + .21 * Math.pow(Math.max(0, fx), 1.35);      // skylines as a fraction of the view width above the ground, rising to the right
  const SNAGS = []; for (let i = 0; i < 52; i++) SNAGS.push({ fx: (i + .15 + .7 * hsh(i * 3.7)) / 52, h: 7 + 18 * hsh(i * 5.1 + 2), lean: (hsh(i * 9.3) - .5) * .14, w: 1.2 + hsh(i * 2.3) });
  const lahmLandA = () => place !== 'south' || RIDING() ? 0 : LAHM.on ? 1 : smooth(WALL_X - 1900, WALL_X - 1100, P.x);      // fades in as the lodge comes up
  const lahmEdge = () => { if (!LAHM.on) return 9; const t = G.t - LAHM.t0; return .8 - 1.15 * Math.pow(clamp((t - LAHM_F0) / (LAHM_F1 - LAHM_F0)), 1.15); };      // where the front's leading edge is, as a fraction of the view width (it runs right to left)
  let lahmCl = null, lahmClT = null;
  function lahmCloudPic() { if (lahmClT) return lahmClT; if (!lahmCl) lahmCl = img('assets/l3-lahar-cloud.webp'); if (!lahmCl.complete || !lahmCl.naturalWidth) return null;
    const mk = (fill, a) => { const o = document.createElement('canvas'); o.width = lahmCl.naturalWidth; o.height = lahmCl.naturalHeight; const q = o.getContext('2d'); q.drawImage(lahmCl, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(${fill},${a})`; q.fillRect(0, 0, o.width, o.height); return o; };
    return lahmClT = { dark: mk('22,18,19', .86), lit: mk('100,80,70', .4) }; }      // the mass behind: near black; the leading billows: lit warm from the dusk
  function lahmLand(c, ext) {      // between the far layer and the old hills
    const a0 = lahmLandA(); if (a0 <= .01) return;
    const u = VW / 960, FY = fx => GY - flankH(fx) * VW + (nB(fx * 5 + 3) - .5) * 20 * u, RY = fx => GY - ridgeH(fx) * VW + (nC(fx * 7 + 1) - .5) * 14 * u, e = lahmEdge();
    c.save(); c.globalAlpha = a0;
    if (ext > 0) { const g0 = c.createLinearGradient(0, -ext - 20, 0, 0); g0.addColorStop(0, '#202028'); g0.addColorStop(1, '#2b2b34'); c.fillStyle = g0; c.fillRect(-10, -ext - 20, VW + 20, ext + 24); }      // the opened sky, matching the far layer's top
    let g = c.createLinearGradient(0, GY - flankH(1) * VW, 0, GY); g.addColorStop(0, '#8e7e72'); g.addColorStop(.5, '#7c6e65'); g.addColorStop(1, '#675c56');      // the flank: pale, the mountain's own, going out of the frame
    c.fillStyle = g; c.beginPath(); c.moveTo(-10, GY + 8); for (let x = -10; x <= VW + 10; x += 8) c.lineTo(x, FY(Math.max(0, x / VW))); c.lineTo(VW + 10, GY + 8); c.closePath(); c.fill();
    g = c.createLinearGradient(0, GY - ridgeH(1) * VW, 0, GY); g.addColorStop(0, '#7a6c66'); g.addColorStop(1, '#5e544f');      // a darker ridge in front of it, the burned snags on its top
    c.fillStyle = g; c.beginPath(); c.moveTo(-10, GY + 8); for (let x = -10; x <= VW + 10; x += 8) c.lineTo(x, RY(Math.max(0, x / VW))); c.lineTo(VW + 10, GY + 8); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(58,48,46,.9)'; c.lineCap = 'round';
    for (const sn of SNAGS) { const x = sn.fx * VW, y = RY(sn.fx), fall = LAHM.on ? clamp((sn.fx + .04 - e) / .08) : 0, ang = -fall * 1.45 + sn.lean; c.lineWidth = sn.w * u; c.beginPath(); c.moveTo(x, y + 2 * u); c.lineTo(x + Math.sin(ang) * sn.h * u, y + 2 * u - Math.cos(ang) * sn.h * u); c.stroke(); }
    g = c.createLinearGradient(0, GY - .1 * VW, 0, GY + 8); g.addColorStop(0, 'rgba(126,114,104,0)'); g.addColorStop(1, 'rgba(126,114,104,.6)'); c.fillStyle = g; c.fillRect(-10, GY - .1 * VW, VW + 20, .1 * VW + 8);      // haze at the foot
    c.restore();
  }
  let lahmLy = null, lahmMud = null, lahmBandI = null, lahmCrestI = null;
  function lahmMudPics() { if (lahmMud) return lahmMud; if (!lahmBandI) { lahmBandI = img('assets/l3-lahar-band.webp'); lahmCrestI = img('assets/l3-lahar-crest.webp'); }
    if (!(lahmBandI.complete && lahmBandI.naturalWidth && lahmCrestI.complete && lahmCrestI.naturalWidth)) return null;
    const mk = (im, fill, a) => { const o = document.createElement('canvas'); o.width = im.naturalWidth; o.height = im.naturalHeight; const q = o.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(${fill},${a})`; q.fillRect(0, 0, o.width, o.height); return o; };
    return lahmMud = { band: mk(lahmBandI, '26,20,19', .62), crest: mk(lahmCrestI, '30,24,22', .6) }; }
  function lahmStart(then) { Object.assign(LAHM, { on: true, t0: G.t, z0: monZoom0(), z: monZoom0(), then, done: false }); LH.t = 0; ph = 'lahar'; G.state = 'wait'; }
  function lahmEnd() { LAHM.on = false; lahSilence(); }
  const LAHV = { cap: .25, rows: 6, rg: .045, hg: .45, mass: .9, sky: .2, dim: .26, mud: .125, gnd: 30, gr: .085 };      // build 694 (owner chose B of three, "hug surface more"): the front hugs the ground under a ceiling of a quarter of the view width, thick mud, little sky darkening
  function lahmDraw(c) {      // behind the lodge: the ash front
    if (!LAHM.on || place !== 'south') return;
    const t = G.t - LAHM.t0, u = VW / 960; LAHM.z = LAHM.z0 + (LAHM_Z - LAHM.z0) * smooth(0, LAHM_IN, t);
    if (!LAHM.done && t >= LAHM_END) { LAHM.done = true; const f = LAHM.then; LAHM.then = null; if (f) f(); }
    const fp = clamp((t - LAHM_F0) / (LAHM_F1 - LAHM_F0)), e = lahmEdge(), xe = e * VW, top = -UPX - 40;
    LH.t++; lahSound(smooth(0, 340, t) * .95); ash.k = Math.max(ash.k, .45 + .5 * smooth(40, 380, t));      // the rumble swells; the char flakes thicken
    const FY = fx => GY - flankH(Math.max(0, Math.min(1, fx))) * VW;
    // the dusk light going out: the sky darkens from the right, ahead of the front
    let g = c.createLinearGradient(xe - .26 * VW, 0, xe + .08 * VW, 0); g.addColorStop(0, 'rgba(34,28,31,0)'); g.addColorStop(1, `rgba(28,23,25,${LAHV.sky * smooth(LAHM_F0 - 30, LAHM_F0 + 180, t)})`);
    c.fillStyle = g; c.fillRect(-10, top, VW + 20, GY - top + 10);
    const mp = LAHV.mud && lahmMudPics(); if (mp) {      // the MUD along the ground: low, dark, dragging behind the ash (the cloud leads, the flow follows), flowing left
      const xm = xe + .22 * VW, k0 = xm - .05 * VW; c.save(); c.beginPath(); c.moveTo(k0, GY + 14);
      for (let x = k0; x <= VW + 20; x += 10) { const k = clamp((x - k0) / (.17 * VW)); c.lineTo(x, GY - (.014 + (LAHV.mud || .055) * Math.pow(k, .55)) * VW - Math.sin(x * .02 + t * .06) * 3 * u * k); }
      c.lineTo(VW + 20, GY + 14); c.closePath(); c.clip();
      c.fillStyle = '#251e1c'; c.fillRect(k0 - 5, GY - .14 * VW, VW + 30, .15 * VW);
      const bh = .17 * VW, bw = bh * mp.band.width / mp.band.height, off = (t * 2.4 * u) % bw; c.globalAlpha = .9; for (let x = k0 - bw * 2 - off; x < VW + bw; x += bw) c.drawImage(mp.band, x, GY - bh * .86, bw + 1, bh);
      c.restore();
      const cw = .15 * VW, ch = cw * mp.crest.height / mp.crest.width; c.save(); c.globalAlpha = .92 * smooth(LAHM_F0, LAHM_F0 + 120, t); c.drawImage(mp.crest, xm - cw * .72, GY - .045 * VW - ch * .8 + Math.sin(t * .05) * 3 * u, cw, ch); c.restore();
      c.save(); c.globalCompositeOperation = 'lighter'; const gg = c.createRadialGradient(xm, GY - .02 * VW, 0, xm, GY - .02 * VW, .11 * VW); gg.addColorStop(0, `rgba(205,96,44,${.22 * fp})`); gg.addColorStop(1, 'rgba(205,96,44,0)'); c.fillStyle = gg; c.fillRect(xm - .12 * VW, GY - .14 * VW, .24 * VW, .24 * VW); c.restore(); }
    const cp = lahmCloudPic(), c0 = c; let LY = null;      // build 694 (owner: "too in the sky ... hug surface more"): the cloud is drawn on a layer under a CEILING (LAHV.cap of the view width above the ground), its top fading out
    if (cp && LAHV.cap) { const cw = Math.ceil(VW + 20), oy = GY - LAHV.cap * VW - 30, ch = Math.ceil(GY - oy + 40); if (!lahmLy || lahmLy.width !== cw || lahmLy.height !== ch) { lahmLy = document.createElement('canvas'); lahmLy.width = cw; lahmLy.height = ch; } LY = { cv: lahmLy, oy }; c = lahmLy.getContext('2d'); c.setTransform(1, 0, 0, 1, 10, -oy); c.clearRect(-10, oy, cw, ch); }
    if (cp) {      // the front: painted billows stamped down the slope, boiling; small, lit and crisp at the leading edge, huge and dark behind it
      for (let n = 210; n >= 0; n--) { const id = n * 7 + 3, d = .06 + Math.pow(hsh(id), .75) * .9, xc = xe + (d + (hsh(id + 1) - .5) * .05) * VW; if (xc - .3 * VW > VW) continue;
        const rowK = hsh(id + 2), base = FY(xc / VW) + .03 * VW, hgt = (.015 + rowK * (.22 + .6 * d) * LAHV.hg) * VW, r = (.07 + .09 * hsh(id + 5) + .26 * d) * VW * LAHV.mass, yc = base - hgt - r * .3 + Math.sin(t * .03 + id * 1.7) * 5 * u, rim = false;
        c.save(); c.globalAlpha = (rim ? .86 : .8 + .15 * hsh(id + 6)) * smooth(LAHM_F0 - 50, LAHM_F0 + 30, t); c.translate(xc, yc); c.rotate((hsh(id + 9) - .5) * .9 + Math.sin(t * .02 + id) * .06); const sc = 1 + .05 * Math.sin(t * .04 + id) + .1 * fp * hsh(id + 3); c.drawImage(rim ? cp.lit : cp.dark, -r * sc, -r * .63 * sc, r * 2 * sc, r * 1.26 * sc); c.restore(); } }
    if (cp) for (let j = 0; j < LAHV.rows; j++) { const id = j * 11 + 500, base = FY((xe + .02 * VW) / VW) + .03 * VW, r = (.105 + .06 * hsh(id)) * VW, xc = xe + (hsh(id + 1) - .2) * .08 * VW + Math.sin(t * .05 + j) * 6 * u, yc = base - j * LAHV.rg * VW - r * .3 + Math.sin(t * .04 + j * 2.1) * 4 * u;      // the leading wall: lit billows from the slope up past the top of the frame
      c.save(); c.globalAlpha = .78 * smooth(LAHM_F0 - 50, LAHM_F0 + 30, t); c.translate(xc, yc); c.rotate((hsh(id + 3) - .5) * .8); const sc = 1 + .06 * Math.sin(t * .05 + j); c.drawImage(cp.lit, -r * sc, -r * .63 * sc, r * 2 * sc, r * 1.26 * sc); c.restore(); }
    if (cp) for (let n = LAHV.gnd - 1; n >= 0; n--) { const id = n * 13 + 900, d = Math.pow(hsh(id), .8) * .85, xc = xe + (.02 + d) * VW; if (xc - .2 * VW > VW) continue;      // ground-hugging rolls: the cloud and mud pouring along the land itself, small near the front, bigger behind
      const r = (.05 + .07 * hsh(id + 2) + .08 * d) * VW * LAHV.gr / .09, yc = GY - r * .2 - hsh(id + 3) * .05 * VW + Math.sin(t * .035 + id) * 3 * u;
      c.save(); c.globalAlpha = .86 * smooth(LAHM_F0 - 50, LAHM_F0 + 30, t); c.translate(xc, yc); c.rotate((hsh(id + 4) - .5) * .7); c.drawImage(d < .12 ? cp.lit : cp.dark, -r, -r * .63, r * 2, r * 1.26); c.restore(); }
    if (LY) { c = c0; const q = LY.cv.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'destination-in'; const m = q.createLinearGradient(0, 0, 0, LY.cv.height); const f = 30 / LY.cv.height + .0; m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(Math.min(.9, f + .45 * (1 - f)), 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = m; q.fillRect(0, 0, LY.cv.width, LY.cv.height); q.globalCompositeOperation = 'source-over'; c.drawImage(LY.cv, -10, LY.oy); }
    c.save(); c.globalCompositeOperation = 'lighter'; g = c.createRadialGradient(xe + .05 * VW, FY(e) - .02 * VW, 0, xe + .05 * VW, FY(e) - .02 * VW, .16 * VW); g.addColorStop(0, `rgba(210,104,48,${.2 * fp})`); g.addColorStop(1, 'rgba(210,104,48,0)'); c.fillStyle = g; c.fillRect(xe - .12 * VW, FY(e) - .18 * VW, .34 * VW, .34 * VW); c.restore();      // the dim ember light under its foot
  }
  function lahmDim(c) {      // over the lodge too: the light going out from the right
    if (!LAHM.on || place !== 'south') return; const t = G.t - LAHM.t0, a = LAHV.dim * smooth(LAHM_F0 + 40, LAHM_F1, t); if (a <= .01) return;
    const g = c.createLinearGradient(VW * .3, 0, VW, 0); g.addColorStop(0, 'rgba(20,16,20,0)'); g.addColorStop(1, `rgba(20,16,20,${a})`); c.fillStyle = g; c.fillRect(0, -UPX - 40, VW, GY + UPX + 80); }
  const monZoom = () => LAHM.on ? LAHM.z : monZoom0(), monZoom0 = () => place !== 'south' || ph === 'drive' || ph === 'arrive' ? 1 : 1 - .5 * smooth(WALL_X - 1900, WALL_X - 900, P.x) + .25 * smooth(DOOR_STOP - 380, DOOR_STOP - 10, P.x);
  function draw() {
    const z = RIDING() ? 1 - .22 * (LH.cl || 0) : monZoom(); MZOOM = z; if (z > .999) return drawScene(1);      // build 479: on the ride the camera eases back as the lahar closes in, so the taller flow fits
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
  const LOOK3 = { road: { rim: [240, 206, 156, .55], side: 1, desat: .5, deep: false, tint: '#aea595' }, south: { rim: [214, 200, 186, .3], side: 1, desat: .6, deep: false, tint: '#bab3aa' } };
  // build 688 (owner, Dec 20, of the opening: "is he too light?", chose A): on the road east his tint is deeper, '#aea595' (was '#c9bdab'; his jacket about 104 -> 90 against a mountain of about 100), so he sits in the dusk and reads against it
  // build 484 (owner: "Individual diff coloring doesn't make sense"): ONE colour for everyone, the dusk's own warm light on them all; a colour per figure is out: do not bring back
  const hue3 = () => {};      // build 493: one light for all of them, set with the look
  function drawScene(z) { const t0 = FIG_TINT; FIG_LOOK = RIDING() ? (MOTO ? LOOK3.south : null) : LOOK3[place] || null; if (FIG_LOOK && FIG_LOOK.tint) FIG_TINT = hex(FIG_LOOK.tint); try { drawScene0(z); } finally { FIG_LOOK = null; FIG_TINT = t0; } }
  function drawScene0(z) {
    const c = ctx; c.setTransform(DPR * z, 0, 0, DPR * z, 0, VH * (1 - z) * DPR);
    const b = bakePlace(place), ext = VH * (1 - z) / z; UPX = ext;
    for (const part of ['far', 'mid', 'near']) { if (part === 'mid' && place === 'south' && !RIDING()) { lahmLand(c, ext); warmSky(c, ext); } const im = b[part], y = place !== 'road' ? -liftOf(part) : 0, u = cam * depthOf(place, part), w = im.width / BAKE_K, h = im.height / BAKE_K;
      const hd = WRAP[place] && b.head && b.head[part], hw = hd ? hd.width / BAKE_K : 0;
      if (part === 'near' && RIDING()) { nearSlices(c, im, hd, hw, u, y, w, h, ext); continue; }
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
      if (ext > 0) cloudBand(c, smooth(0, 160, ext));
      lahmDraw(c);      // build 693: the ash front, behind the lodge      // build 562 (owner: "Can we have a cloud layer that blends line of transition"): a drifting bank of cloud over the line where the painted land ends and the opened sky begins
      drawRoadDown(c); const dy = sy(WALL_X) - GY;
      c.save(); c.translate(0, dy); drawDoor(c); c.restore(); footLip(c); monAsh(c, 0, dy); monAsh(c, 1, dy);
      if (car.on && car.a > 0) { const cx = car.x + TRUCK.len / 2 - cam, a = Math.atan(slopeAt(car.x + TRUCK.len / 2)) * .9; c.save(); c.translate(cx, sy(car.x + TRUCK.len / 2)); c.rotate(a); c.translate(-cx, -GY); drawCar(c, car.x - cam); c.restore(); }
      c.save(); c.translate(0, dy); drawStranger(c); drawPhillip(c); c.restore();
      if (!(ph === 'drive' || ph === 'arrive' || ph === 'veil')) drawChristian(P.x - cam, sy(P.x), P.face, 1);
      monAsh(c, 2, dy); lahmDim(c); return;      // build 543: the torn flakes in place of the old pale squares
    }
    // the road: one narrow, straight, level band, pale with dust; under the mountain the track of loose ash, wider and paler
    const south = place !== 'road', RT = GY - 6, RB = GY + 12;
    let g = c.createLinearGradient(0, RT - 14, 0, RT); g.addColorStop(0, 'rgba(64,58,52,0)'); g.addColorStop(1, south ? 'rgba(72,66,58,.9)' : 'rgba(64,58,52,.9)'); c.fillStyle = g; c.fillRect(0, RT - 14, VW, 14);
    { const v = b.verge, off = (cam % 1920 + 1920) % 1920; c.drawImage(v, -off, RT - 28); c.drawImage(v, 1920 - off, RT - 28); }
    if (place === 'road' && TURN_ROAD) { drawFarRoad(c); drawFarCar(c); drawTurn(c); }      // build 331; build 336, 342: the far road and the car on it
    g = c.createLinearGradient(0, RT, 0, RB); g.addColorStop(0, south ? '#a99e8e' : '#6c6458'); g.addColorStop(1, south ? '#8a7f70' : '#575046');      /* build 481: the road east a step darker, so it does not glare under the deeper figures (owner: "the very light ground feels incongruous to their shade") */ c.fillStyle = g; c.fillRect(0, RT, VW, RB - RT);
    g = c.createLinearGradient(0, RB, 0, VH); g.addColorStop(0, south ? '#3b3430' : '#332d29'); g.addColorStop(1, '#191513'); c.fillStyle = g; c.fillRect(0, RB, VW, VH - RB);
    if (!south) { g = c.createLinearGradient(VW * .4, 0, VW, 0); g.addColorStop(0, 'rgba(240,210,160,0)'); g.addColorStop(1, 'rgba(240,210,160,.12)'); c.fillStyle = g; c.fillRect(0, RT, VW, RB - RT); }      /* build 493 (owner: "That ivory it feels a little bright. Doesn't seem to fit the darkness of the characters"): the road east a darker earth, its warm glow fainter */
    if (place === 'south') drawDoor(c);
    // people and the car, far to near: the car is beyond him on the road (he walks on its near side)
    hue3('st'); if (stg.behind) drawStranger(c);      // build 331: on the car's far side
    drawCar(c, car.x - cam);
    hue3('st'); if (!stg.behind) drawStranger(c); hue3('ph'); drawPhillip(c);
    hue3('pg'); if (!(south && (ph === 'drive' || ph === 'arrive' || ph === 'veil'))) drawChristian(P.x - cam, GY, P.face, 1);
    // ash flakes
    c.fillStyle = 'rgba(38,34,33,.5)'; for (const f of ash.flakes) c.fillRect(f.x, f.y, f.s * .8, f.s * .8);
  }
  function touch(sx, sy) {
    if (RIDING()) { rideTouch(sx, sy); return; }
    if (L.asking === 'ask5' && G.state === 'choice') {
      for (const b of ['dirt', 'bicycle']) { const h = BIKE_HIT[b]; if (h && sx > h[0] - 12 && sx < h[2] + 12 && sy > h[1] - 25 && sy < h[3] + 25) { clearHint('l3'); pick(b === 'dirt'); return; } }
      return; }
    if (ph === 'choose') { const x = sx + cam; if (Math.abs(x - stg.x) < 70 && sy > GY - 2.4 * M && sy < GY + 20) { clearHint('l3'); toClimb(); } }      // build 654: touch the professor
  }
  const peek = () => ({ ph: place + ':' + (RIDING() ? R.mode : ph) });
  const music = () => G.state === 'end' ? null : 'l3';
  Object.assign(L, { bikeHit: BIKE_HIT, colourOff: () => { travColour(false); if (R.eng || PED) engineOff(); }, car, go, start, update, draw, touch, pick, peek, music, jumpRide, jumpMon, next: null, words: L3_WORDS, rideTest: { R, RK, enterRide, FORKS, bikesIn, danger: () => (RK.rocks[place] || []).some(q => (q.st === 'warn' || q.st === 'fall') && q.x > P.x - 60), paintDown, bakes: () => bakes } });      // rideTest: for the stills scripts
  Object.defineProperty(L, 'cam', { get: () => cam, set: v => { cam = clamp(v, 0, Math.max(0, PLACE[place].len - VW)); } });
  return addLevel(L);
})();
