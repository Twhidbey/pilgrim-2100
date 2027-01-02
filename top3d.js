// THE SUMMIT IN 3D, A TEST (owner, Dec 30 2026: "we need to make hilltop 3d and then paint onto it later", "The zoomed in version that is"): the Cross's
// summit crag (the settled painting assets/l5-top.webp) as a SOLID: one height field of jointed rock, drawn live with WebGL through one long lens from
// a fixed eye, so the game's moving view window is a true crop of it, crisp at every zoom. Plain grey stone for now (no paint); its faces are to be painted
// later to this model, as the lodge was (build 910). Only with ?top=3d: the live summit keeps its painting until the owner has seen this.
// Metres: X across (right), Y up, Z away from the eye. The crest he walks lies at Z = D, where a metre is K picture units (the game's own scale, S_MAN 22 =
// 1.8 m), so his path (SUM_PATH), the cross and the cliff the pack falls down (FACE) keep their picture numbers: the crest's top line IS his path.
// The eye is at the height of his eye on the top (the one vanishing point at his eye level): a point (X, Y, Z) shows at picture x = CX + F X / Z,
// y = HY - F Y / Z.
const TP3 = { on: /[?&]top=3d\b/.test(location.search), gl: null, bad: false, cv: null, K: 22 / 1.8, D: 300, CX: 640, HY: 105, ZN: 200, ZF: 340, n: 0 };
TP3.F = TP3.K * TP3.D;
// THREE PEAKS TO CHOOSE FROM (owner, on build 1103: "maybe scratch current look and make 3 different 3d peaks of your own and I can pick one"): ?peak=a, b or c.
// Each is built of the same big planes (a flat top tipped toward us; under its lip two upright faces meeting at a prow, the axe head), but its own shape.
// All three keep the spot he stands on by the cross (picture x 960 to 1066 at y 124 to 125); the ridge he climbs is each peak's own (his path to be laid
// on the chosen one). P: the crest, in picture units; PROW: where the axe's edge is (picture x); DP: how far out from his line the top reaches there (m);
// LS, RS: how fast the top narrows to the left and right of the prow (the faces' turn); TS: the top's tip toward us; BAND: the pale band along the ramp (m);
// W: where the ground under the lip is upright faces (picture x: rising from W[0] to W[1], falling from W[2] to W[3]); RAMP: the steepness elsewhere.
TP3.PEAKS = {
  a: { name: 'The axe', P: [[-160, 500], [60, 520], [300, 512], [480, 478], [600, 420], [700, 320], [800, 222], [900, 146], [960, 125], [1066, 124], [1072, 140], [1095, 400], [1118, 760], [1300, 1100], [1440, 1100]],
    PROW: 950, DP: 14, LS: .3, RS: 1.4, TS: .55, BAND: 8, W: [740, 830, 1110, 1170], RAMP: 1.1 },
  b: { name: 'The fin', P: [[-160, 430], [40, 470], [200, 560], [420, 562], [600, 500], [720, 360], [820, 220], [900, 150], [940, 128], [985, 125], [1066, 124], [1072, 134], [1082, 300], [1104, 520], [1132, 760], [1300, 1100], [1440, 1100]],
    PROW: 1010, DP: 7, LS: .55, RS: 1.0, TS: .45, BAND: 4, W: [600, 700, 1120, 1180], RAMP: 2.2 },
  c: { name: 'The anvil', P: [[-160, 520], [60, 540], [380, 560], [560, 520], [640, 380], [700, 230], [760, 150], [800, 136], [900, 130], [985, 125], [1066, 124], [1074, 132], [1086, 380], [1140, 420], [1160, 560], [1176, 760], [1300, 1100], [1440, 1100]],
    PROW: 860, DP: 19, LS: .7, RS: .9, TS: .32, BAND: 6, W: [640, 720, 1100, 1160], RAMP: 1.6 } };
TP3.peak = TP3.PEAKS[(location.search.match(/[?&]peak=([abc])/) || [0, 'a'])[1]];
function tp3Rng(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function tp3Crest() {      // the crest's height for each picture x (-160..1440, a unit apart), in metres: his path, the flat top, then the sheer face
  const P = TP3.peak.P;
  const out = new Float32Array(1601); let j = 0;
  for (let i = 0; i <= 1600; i++) { const x = i - 160; while (j < P.length - 2 && P[j + 1][0] < x) j++; const [x0, y0] = P[j], [x1, y1] = P[j + 1], t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); out[i] = (TP3.HY - (y0 + (y1 - y0) * t)) / TP3.K; }
  return out; }
function tp3Field() {      // the rock: X columns by rows along each slice's outline; returns {nx, nz, P}
  const { K, D, CX } = TP3, C = tp3Crest(), sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const xs = []; for (let X = (-160 - CX) / K; X <= (1440 - CX) / K; X += .3) xs.push(X);
  const crest = X => { const f = CX + X * K + 160, i = Math.max(0, Math.min(1599, Math.floor(f))), t = Math.max(0, Math.min(1, f - i)); return C[i] + (C[i + 1] - C[i]) * t; };
  // THE BIG SHAPE, AS THREE PLANES (owner, on build 1101: "think of it as consisting of three planes, two vertical ones which come together like an axe
  // head and one flat one on top ... the rest is just cracks in the rock"): the FLAT TOP, one slab tipped a little toward us, out from his line to its lip;
  // under the lip TWO UPRIGHT FACES meeting at a sharp edge that points toward us (the axe head's edge, the PROW): the left face turned toward us and a little
  // left, the right face turned well to the right, back to the cliff; seen from above, the top is the axe head's outline. Along the ramp the top runs on as
  // a pale band over a steep slope; on the left, slabs. No ledges, no plates: the cracks are for the paint.
  const { PROW, DP, TS, LS, RS, BAND, W, RAMP } = TP3.peak, hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  // THE TOP ROUNDS OVER AWAY FROM US (owner, on build 1113: "as columns get further from viewer they can descend a little more curving top edge"): out past
  // the prow toward the cliff, where the axe's right face turns back away from us, the rock sits a little lower and lower, more and more, so the skyline
  // curves down over the brink instead of running flat (about 2.2 m lower at the far end); the columns, the old ridge along his line and his path all follow
  const xa = (PROW - CX) / K - 2, xb = (PROW - CX) / K + (DP + .3) / RS + 1.5, fall = x => { const t = Math.max(0, Math.min(1, (x - xa) / (xb - xa))); return 2.2 * t * t * t; }, crestF = X => crest(X) - fall(X);
  TP3.crestF = crestF;
  const topW = px => { const dx = (px - PROW) / K;      // the top's width out from his line (metres): the axe head's outline, and the ramp's band
    const axe = dx < 0 ? DP + dx * LS : DP - dx * RS;      // the left face a little off square to us; the right face turned back to the cliff
    return Math.max(0, Math.min(axe, px < PROW ? BAND + 99 * sm(W[0], W[1], px) : 99)) * sm(W[0] - 220, W[0] - 80, px) * (1 - sm(1066, 1090, px)); };
  const wall = px => sm(Math.max(W[0], 790), Math.max(W[1], 850), px) * (1 - sm(W[2], W[3], px));      // its turn to upright only under the columns (from picture x 760): left of them the turn folded into a bright streak      // how much the ground under the lip is the axe head's upright faces
  const env = (X, d) => { const c = crestF(X); if (d <= 0) return c - 1.1 * Math.pow(-d, 1.15) - .4 * (-d);
    const px = CX + X * K, tw = topW(px), steep = (.5 + (RAMP - .5) * sm(W[0] - 200, W[0], px)) * (1 - wall(px)) + 16 * wall(px);
    if (tw <= 0) return c - steep * d;
    const R = .7; return c - (TS * d + (steep - TS) * R * Math.log1p(Math.exp((d - tw) / R))); };      // the top, then the fall below its lip (the lip rounded over under a metre)
  const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
  // THE TOP AS GRANITE (owner, on build 1105: "can we now add variation to top face - think about how granite acts"): granite weathers in its own way, and
  // the flat top shows it: (1) it DOMES a little, shedding its skin in curved sheets (exfoliation); (2) a few of those thin SHEETS still lie on it, peeling
  // back, each a low patch with a rounded edge a hand to a foot high (never steps: the owner turned steps down, build 939); (3) it splits along two sets of
  // straight JOINTS that cross nearly square, worn into shallow grooves; (4) rain sitting on the flat dissolves shallow round WEATHERING PANS. All of it
  // only on the top's face: none on his line (the crest stays exactly his path) and none at the lip.
  const GR = (() => { const r = tp3Rng(7741), x0 = (760 - CX) / K, x1 = (1070 - CX) / K, R = (a, b) => a + (b - a) * r();
    const sheets = []; for (let k = 0; k < 4; k++) { const a = R(x0, x1 - 6), w = R(5, 13); sheets.push({ a, b: Math.min(x1, a + w), d0: R(1.6, 3.5), d1: R(5, 11), t: R(.3, .55), ph: R(0, 6.3), f: R(.25, .6) }); }
    const ang = R(-.25, .25), J1 = [], J2 = []; for (let X = x0 + R(2, 6); X < x1; X += R(4, 9)) J1.push(X); for (let d = R(3, 5); d < 18; d += R(3.5, 7)) J2.push(d);
    const pans = []; for (let k = 0; k < 7; k++) pans.push({ x: R(x0 + 2, x1 - 2), d: R(2.5, 12), rad: R(.7, 1.6), dep: R(.12, .28) });
    return { sheets, ang, J1, J2, pans }; })();
  const granite = (X, d, tw) => { if (tw < 2.5 || d <= .8) return 0; const m = sm(.8, 2, d) * (1 - sm(tw - 1.4, tw - .3, d)); if (m <= 0) return 0; let y = .8 * Math.sin(Math.PI * Math.min(1, d / tw));
    for (const q of GR.sheets) { const edge = q.d1 + .9 * Math.sin(X * q.f + q.ph) + .5 * Math.sin(X * q.f * 2.3 + q.ph * 1.7), ins = sm(q.a, q.a + 1.2, X) * (1 - sm(q.b - 1.2, q.b, X)) * sm(q.d0, q.d0 + .5, d) * (1 - sm(edge - .25, edge, d)); y += q.t * ins; }
    let g1 = 0, g2 = 0; for (const jx of GR.J1) { const dist = Math.abs(X - jx - d * GR.ang); g1 = Math.max(g1, Math.max(0, 1 - dist / .22)); } for (const jd of GR.J2) { const dist = Math.abs(d - jd - (X - (900 - CX) / K) * .08); g2 = Math.max(g2, Math.max(0, 1 - dist / .45)); }
    y -= .12 * g1 * g1 + .45 * g2 * g2;      // the joints running toward us fine and shallow (seen end on they read as stripes); those across the top deeper
    for (const p of GR.pans) { const rr = Math.hypot(X - p.x, (d - p.d) * 1.1) / p.rad; if (rr < 1.25) y -= p.dep * (1 - sm(.7, 1.25, rr)); }
    return y * m; };
  // THE BLOCK AS COLUMNS (owner, on build 1110: "I would compose it out of 100 tall prisms put together so tops are semi smooth slanted triangle"): the summit
  // block under the axe head's outline is about a hundred tall upright columns packed together, as granite and basalt stand in columnar joints: in plan each
  // column is one cell of the block (cells made even by two rounds of moving each to its middle), from far below up to its own flat top; each top is tipped
  // with the slanted triangle (the flat top, TS toward us) and by a little of its own, a hand higher or lower than its neighbours, so together the tops make
  // one semi-smooth slanted triangle and the joints between the columns are the cracks. The back of the block is his line (the crest, Z = D).
  const PR = (() => { const r = tp3Rng(9203), Xp = (PROW - CX) / K, X0 = (760 - CX) / K - .45, M = .3,      /* the columns start a little left of where the old rock is cut, so their face hides its edge */ X1 = Xp + (DP + M) / RS;
    const foot = [[X0, 0], [X1, 0], [Xp, DP + M], [X0, DP + M + (X0 - Xp) * LS]];      // the axe head's outline in plan (metres across, metres out from his line), a little proud of the old lip
    const clip = (poly, nx, nd, c) => { const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], fa = a[0] * nx + a[1] * nd - c, fb = b[0] * nx + b[1] * nd - c;
      if (fa <= 0) out.push(a); if ((fa < 0) !== (fb < 0) && fa !== fb) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; };
    const inside = (x, d) => { for (let i = 0; i < 4; i++) { const a = foot[i], b = foot[(i + 1) % 4]; if ((b[0] - a[0]) * (d - a[1]) - (b[1] - a[1]) * (x - a[0]) < 0) return false; } return true; };
    const F0 = foot.map(q => q.slice()), inside0 = (x, d) => { for (let i = 0; i < 4; i++) { const a = F0[i], b = F0[(i + 1) % 4]; if ((b[0] - a[0]) * (d - a[1]) - (b[1] - a[1]) * (x - a[0]) < 0) return false; } return true; };
    const distIn = (x, d) => { let m = 1e9; for (let i = 1; i < 4; i++) { const a = F0[i], b = F0[(i + 1) % 4], ex = b[0] - a[0], ed = b[1] - a[1], l = Math.hypot(ex, ed); m = Math.min(m, Math.abs((x - a[0]) * ed - (d - a[1]) * ex) / l); } return m; };      // how far in from the old front and side edges (not his line)
    // VARIED (owner, on build 1112: "add variation in thickness and height and allow the edge to change a bit"): the columns are placed with a spacing that
    // wanders over the block (thin ones packed in some places, thick ones in others; evened only a little), so no two neighbours need match; the block's
    // outline is let run past the axe head's line by a metre and a half, where only some columns stand, each stepped down a good way (broken off), so the
    // edge is ragged; within, the tops vary a hand near his line (so his walk stays even) and more further out, a few standing proud.
    const E = 1.5, off = (poly, dist) => { const n = poly.length, L = []; for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n], ex = b[0] - a[0], ed = b[1] - a[1], l = Math.hypot(ex, ed), nx = ed / l, nd = -ex / l, o = dist[i]; L.push([a[0] - nx * o, a[1] - nd * o, ex, ed]); }
      return L.map((p, i) => { const q = L[(i + n - 1) % n], den = p[2] * q[3] - p[3] * q[2], t = ((q[0] - p[0]) * q[3] - (q[1] - p[1]) * q[2]) / den; return [p[0] + p[2] * t, p[1] + p[3] * t]; }); };
    const footE = off(foot, [0, E, E, E]);      // the back edge (his line) stays where it is
    const vnz = (x, y) => { const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
    const inE = (x, d) => { for (let i = 0; i < 4; i++) { const a = footE[i], b = footE[(i + 1) % 4]; if ((b[0] - a[0]) * (d - a[1]) - (b[1] - a[1]) * (x - a[0]) < 0) return false; } return true; };
    const rad = (x, d) => 2.2 + .8 * vnz(x * .12 + 3.1, d * .12 - 1.7);      /* FEWER AND BIGGER (owner, on build 1139: "reduce number of columns but make sure the gaps and incongruences are small") */      // how far apart the columns stand here: thin and packed, or thick
    let seeds = []; { const xs0 = Math.min(...footE.map(v => v[0])), xs1 = Math.max(...footE.map(v => v[0])), ds1 = Math.max(...footE.map(v => v[1]));
      for (let t = 0; t < 6000 && seeds.length < 400; t++) { const sx = xs0 + (xs1 - xs0) * r(), sd = ds1 * r(); if (!inE(sx, sd)) continue; const rr = rad(sx, sd); if (seeds.some(q => (q[0] - sx) ** 2 + (q[1] - sd) ** 2 < rr * rr)) continue; seeds.push([sx, sd]); } }
    const foot0E = footE.map(q => q.slice()); foot.splice(0, 4, ...footE);      // the cells are cut to the larger outline; foot0's line still says where the axe head's edge was
    const cellOf = i => { let poly = foot.map(q => q.slice()); const [ax, ad] = seeds[i];
      for (let j = 0; j < seeds.length; j++) { if (j === i) continue; const [bx, bd] = seeds[j], nx = bx - ax, nd = bd - ad; if (nx * nx + nd * nd > 49) continue; poly = clip(poly, nx, nd, nx * (ax + bx) / 2 + nd * (ad + bd) / 2); if (poly.length < 3) break; } return poly; };
    const mid = poly => { let A = 0, cx = 0, cd = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], w = a[0] * b[1] - b[0] * a[1]; A += w; cx += (a[0] + b[0]) * w; cd += (a[1] + b[1]) * w; } return A ? [cx / (3 * A), cd / (3 * A), A / 2] : [poly[0][0], poly[0][1], 0]; };
    seeds = seeds.map((q, i) => { const c = mid(cellOf(i)); return c[2] > 0 ? [c[0] * .35 + q[0] * .65, c[1] * .35 + q[1] * .65] : q; });      // evened only a little: thick and thin both kept
    const cols = []; for (let i = 0; i < seeds.length; i++) { const poly = cellOf(i); if (poly.length < 3) continue; const [cx, cd, A] = mid(poly); if (A < .05) continue;
      const back = poly.some(v => v[1] < .01), out = !back && !inside0(cx, cd), edgeD = distIn(cx, cd), g = (crestF(cx + .2) - crestF(cx - .2)) / .4, h0 = crestF(cx) - TS * cd;
      // the joins kept small (owner, on build 1139): a column only a few centimetres off its neighbours, more only along the outer edge
      let o = (r() - .5) * (.06 + .2 * sm(1.5, 6, cd)), gx = g + (r() - .5) * .04, gd = -TS + (r() - .5) * .04, hh = h0;
      if (out) { if (r() < .25) continue; o = -(.3 + 1.2 * r()); }      // past the old edge: most stand, each stepped down a little (broken off)
      else if (!back && edgeD < 1.6 && cd > 1.5 && r() < .3) o -= .2 + .6 * r();      // some along the edge a little down
      if (!out && cd > 3 && r() < .06) o += .15 + .3 * r();      // a few standing a hand proud
      if (back) {      // a column on his line meets the ridge exactly at both ends of its back edge, so his path runs on from one to the next with no step
        const bx = poly.filter(v => v[1] < .01).map(v => v[0]), xa = Math.min(...bx), xb = Math.max(...bx);
        gx = xb - xa > .05 ? (crestF(xb) - crestF(xa)) / (xb - xa) : g; gd = -TS; o = 0; hh = crestF(xa) + gx * (cx - xa) - TS * cd; }
      cols.push({ poly, cx, cd, h0: hh, gx, gd, o }); }
    // THE FACE WE LOOK AT, AFTER THE PAINTING (owner, on build 1116: "The zoomed out needs much more foreground columns of varying heights and thickness up
    // the face that we are looking at"; on build 1128: "look at original and make columns produce something like that"; on build 1131: "give some of the
    // columns angle and we think of the dark sides (of original) as the length and the light sides (of original) the tops"). In the painting the ramp and
    // the tower are ONE pale shoulder, rounding over from his line down toward us, of a few dozen great slabs lying like tilted shingles along the ridge,
    // and that shoulder is cut off by one sheer dark face whose edge runs down to the left across the picture, stepping out in buttresses; the low ground
    // at the far left is the same shoulder in rounder boulders. So here: one target top (surf), the summit block's own slanted triangle carried on out in
    // front of it and along the whole ramp (so no wall stands between block and ramp: the owner's "why do columns stop at long column down middle?"),
    // steepening as it goes out; one edge (EDGE, in plan), past which the columns are broken off far down; and ONE packing of columns over all of it, long
    // slabs on the shoulder, great round upright ones at the edge and down the face.
    const XL = (-200 - CX) / K, SL0 = .8, SMAX = 12, XRt = X1 + 15, Q2 = .03;
    const inPoly = (poly, x, d) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > d) !== (b[1] > d) && x < (b[0] - a[0]) * (d - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    // the edge of the shoulder in plan, from the cliff's side round the prow and away to the left: close under the tower, then stepping out toward us in
    // three buttresses (the painting's proud buttress at the tower's left the first of them)
    const tip = foot0E[2], EDGE = [foot0E[1], tip, [Xp - 2.5, tip[1] + .5], [Xp - 3, 20], [15, 21.5], [14.5, 23.5], [3, 24], [2.5, 25.5], [-10, 26], [XL - 20, 27]], PL = [[XL - 20, 0]].concat(EDGE);
    const edgeAt = (x, d) => { let m = 1e9, px = 0, pd = 0, k = 0; for (let i = 0; i < EDGE.length - 1; i++) { const a = EDGE[i], b = EDGE[i + 1], ex = b[0] - a[0], ed = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (d - a[1]) * ed) / (ex * ex + ed * ed))), qx = a[0] + ex * t, qd = a[1] + ed * t, l = Math.hypot(x - qx, d - qd); if (l < m) { m = l; px = qx; pd = qd; k = i; } }
      return { s: inPoly(PL, x, d) ? -m : m, x: px, d: pd, k }; };      // s: metres out past the edge (inside the shoulder: below 0); x, d: the edge's nearest point; k: which stretch of it
    const dB = X => X < Xp ? Math.max(3, DP + (X - Xp) * LS) : Math.max(0, DP - (X - Xp) * RS);      // how far out the top keeps the block's own even tip before it starts to round over
    const surf = (X, d) => { const e = Math.max(0, d - dB(X)); return crestF(Math.min(X, X1 - .5)) - TS * d - Q2 * e * e };
    // how long a slab is along the ridge for its width: about two to one on the shoulder (the painting's long shingles), rounder among the boulders at
    // the far left, and round at the edge and down the face
    const asp = (x, s) => 1 + .35 * sm(1, 6, -s) * (.4 + .6 * sm(-26, -14, x));      /* ALL MEDIUM (owner, on build 1142: "The right side is quite fine ... while the left is coarse ... can we even out and make it all medium"): the slabs only a little longer along the ridge, and the same size as the block's and the front's columns */
    const us = [];
    // first a rim of slabs close round the summit block (a metre out from its whole columns, three or four metres apart), so the shoulder meets the block
    // all the way round: left to chance, the nearest slab was often some metres off, and the block's wall stood bare in the gap
    for (const k of [1, 2, 3]) { const a = F0[k], b = F0[(k + 1) % 4], ex = b[0] - a[0], ed = b[1] - a[1], l = Math.hypot(ex, ed); for (let t = 1.2 + r(); t < l - .8; t += 2.6 + 1.4 * r()) { const x = a[0] + ex * t / l + ed / l, d = a[1] + ed * t / l - ex / l; if (d > SL0 + .3) us.push([x, d]); } }
    for (let t = 0; t < 40000 && us.length < 700; t++) { const sx = XL + (XRt - XL) * r(), sd = SL0 + (44 - SL0) * r(); if (inE(sx, sd)) continue; const e = edgeAt(sx, sd); if (e.s > SMAX) continue;
      const a = asp(sx, e.s), rr = e.s < 0 ? 2.3 + .8 * vnz(sx * .07 + 7.7, sd * .13 - 4.1) : 2.3 + .8 * vnz(sx * .12 - 5.3, sd * .12 + 2.9);
      if (us.some(q => ((q[0] - sx) / a) ** 2 + (q[1] - sd) ** 2 < rr * rr)) continue; us.push([sx, sd]); }
    const rect0 = [[XL - 5, SL0], [XRt + 2, SL0], [XRt + 2, 48], [XL - 5, 48]];
    for (let i = 0; i < us.length; i++) { let poly = rect0.map(q => q.slice()); const [ax, ad] = us[i];
      // each cell: nearer to its own middle than to any other's, the distance along the ridge counted short by the slab's length there (so the cells come out long)
      for (let j = 0; j < us.length && poly.length >= 3; j++) { if (j === i) continue; const [bx, bd] = us[j], nx = bx - ax, nd = bd - ad; if (nx * nx / 9 + nd * nd > 400) continue; const mx = (ax + bx) / 2, md = (ad + bd) / 2, a = asp(mx, edgeAt(mx, md).s), n0 = nx / (a * a); poly = clip(poly, n0, nd, n0 * mx + nd * md); }
      for (let j = 0; j < seeds.length && poly.length >= 3; j++) { const [bx, bd] = seeds[j], nx = bx - ax, nd = bd - ad; if (nx * nx + nd * nd > 100 || !inside0(bx, bd)) continue;      /* cut only against the block's whole columns: the slab runs in over the broken ones at the block's ragged edge, or the block's wall stood bare over the slabs */ poly = clip(poly, nx, nd, nx * (ax + bx) / 2 + nd * (ad + bd) / 2); }
      if (poly.length < 3) continue; const [cx, cd, A] = mid(poly); if (A < .3) continue; const e = edgeAt(cx, cd);
      if (e.s < 0) {
        // ON THE SHOULDER: a slab. Its top is tipped a little less than the shoulder where it lies, along the ridge and out toward us, so its lower end
        // stands proud of the next slab down and its upper end tucks under the next one up: tilted shingles running up to the right with the ridge.
        // It LEANS, square to its top (the painting's pale planes are tops, its dark faces long sides), so the proud end's side faces down, in shade.
        // Beside his line it lies even with the ridge (no shingling, never above it: his feet must show); at the edge it stands upright, to make the face.
        const minD = Math.min(...poly.map(v => v[1])), nearL = sm(1.5, 6, minD), bl = 1 - sm(-26, -14, cx), h = surf(cx, cd), g = surf(cx + .5, cd) - surf(cx - .5, cd), sd = surf(cx, cd + .5) - surf(cx, cd - .5);
        const gx = g * (1 - .16 * nearL) + (r() - .5) * .12 * nearL + (r() - .5) * .5 * bl, gd = sd * (1 - (.12 + .1 * r()) * sm(1.5, 6, cd)) + (r() - .5) * .4 * bl; let o = (r() - .5) * (.1 + .7 * nearL) - 1.0 * bl * r() * nearL;
        let dev = -1e9; for (let k = 0; k < poly.length; k++) for (let t = 0; t < 1; t += .25) { const a = poly[k], b = poly[(k + 1) % poly.length], x = a[0] + (b[0] - a[0]) * t, d = a[1] + (b[1] - a[1]) * t; if (d < 3 || nearL > 0) dev = Math.max(dev, h + gx * (x - cx) + gd * (d - cd) - surf(x, d)); }
        const allow = .05 + 1.8 * nearL; if (dev + o > allow || nearL < .01) o = allow - dev;      /* a slab that reaches his line lies right up against the ridge there, or the old rock along his line stood over it as a blue rim */
        cols.push({ poly, cx, cd, h0: h, gx, gd, o, slope: 1, lean: .85 * sm(.5, 5, -e.s) });
      } else {
        // PAST THE EDGE: broken off far down, out of the picture, so the shoulder ends in one sheer face made by the long sides of the great upright
        // columns at its edge (the painting's dark faces); round the cliff's side they step down and out, so the tower's foot spreads as the painting's
        // does; their tops are tipped away from us and do not show (a heap of pale tops in front of the tower read as rubble, and as organ pipes: do
        // not bring back); only here and there one stands as a pale ledge a little under the edge
        const base = surf(e.x, e.d), flank = e.k === 0, ledge = !flank && e.s < 5 && r() < .12, drop = ledge ? 2 + 4 * r() : flank ? (9 + 4 * e.s) * (.9 + .2 * r()) : 30 + 5 * e.s;
        cols.push({ poly, cx, cd, h0: base, gx: flank ? -.25 - .4 * r() : (r() - .5) * .3, gd: ledge ? -.3 : .2 + (r() - .5) * .1, o: -drop, front: 1, lean: 0 }); } }
    const inSlope = (x, d) => x > XL && x < X0 + .1 && d > SL0, inBand = (x, d) => d > SL0 && x < XRt && edgeAt(x, d).s < SMAX - 1;
    const topY = (q, x, d) => q.h0 + q.gx * (x - q.cx) + q.gd * (d - q.cd) + q.o;
    const inner = (x, d) => { const e = .15; return inside(x, d) && inside(x - e, d) && inside(x + e, d) && inside(x, d + e) && (d < e || inside(x, d - e)); };
    const backY = X => { let best = null, bd = 1e9; for (const q of cols) { if (q.front || q.slope) continue; const dd = (q.cx - X) ** 2 + q.cd * q.cd * .0; if (q.poly.some(v => v[1] < .01)) { const xs = q.poly.filter(v => v[1] < .01).map(v => v[0]); if (X >= Math.min(...xs) - 1e-6 && X <= Math.max(...xs) + 1e-6) return topY(q, X, 0); } } return null; };
    return { cols, topY, inside, inner, backY, X0, X1, inBand, inSlope }; })();
  TP3.cols = PR;
  // EACH SLICE MEASURED ALONG ITS OWN OUTLINE: the rows of the mesh are spaced evenly along the big shape's outline (out in front and down), not evenly in
  // depth, so a near-vertical wall gets as many rows as a slope (a plain height grid snapped the walls' lips row to row: teeth and stripes); one row lies
  // exactly on his line. P: the points, nx by nz, x y z each.
  const NB = 34, NF = 230, nz = NB + 1 + NF, nx = xs.length, P = new Float32Array(nx * nz * 3), DB = -15.6, DF = 72;
  const ds = []; for (let d = 0; d <= DF; d += .05) ds.push(d);
  for (let i = 0; i < nx; i++) { const X = xs[i];
    // the outline in front: its length so far at each fine step
    const L = new Float32Array(ds.length); let prev = env(X, 0); for (let k = 1; k < ds.length; k++) { const y = env(X, ds[k]); L[k] = L[k - 1] + Math.hypot(.05, y - prev); prev = y; }
    const tw = topW(CX + X * K), at = (j, d) => { const e = env(X, d); let y = e + granite(X, d, tw); if (d > 0 && ((X > PR.X0 + .02 && X < PR.X1 + .05) || PR.inBand(X, d) || PR.inSlope(X, d))) y = -400;      // the block is the columns alone: the old rock in front of his line there is taken away (sunk far out of sight), or its walls poked out through the columns' faces
      const sl = Math.abs(env(X, d + .3) - e) / .3;
      y += ((vn(X * .6, (D - d) * .6) - .5) * .18 + (vn(X * 2.3, (D - d) * 2.3) - .5) * .06) * sm(0, 1.5, Math.abs(d)) / (1 + sl * sl);      // only a little unevenness: the cracks are for the paint
      const o = (j * nx + i) * 3; P[o] = X; P[o + 1] = Math.max(y, -140); P[o + 2] = D - d; };
    for (let j = 0; j < NB; j++) at(j, DB * (1 - j / NB));      // behind his line: plain steps (it only falls away)
    at(NB, 0);
    let k = 0; for (let j = 1; j <= NF; j++) { const want = L[L.length - 1] * Math.pow(j / NF, 1.25); while (k < L.length - 2 && L[k + 1] < want) k++; const t = (want - L[k]) / Math.max(1e-6, L[k + 1] - L[k]); at(NB + j, ds[k] + .05 * Math.max(0, Math.min(1, t))); }
  }
  return { nx, nz, P };
}
function tp3LineY(px) {      // the picture y of the rock's top on his line at picture x (the columns' backs where they stand, else the ridge), for laying his path on peak A
  const F = TP3.field || (TP3.field = tp3Field()), X = (px - TP3.CX) / TP3.K, y = TP3.cols.backY(X);
  if (y !== null) return TP3.HY - TP3.F * y / TP3.D;
  return TP3.HY - TP3.F * TP3.crestF(X) / TP3.D; }      // else the ridge itself (with its fall toward the cliff)
function tp3Init() {
  if (TP3.gl || TP3.bad) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl || !gl.getExtension('OES_element_index_uint')) { TP3.bad = true; return; }
  const { nx, nz, P } = TP3.field || (TP3.field = tp3Field()), V = new Float32Array(nx * nz * 6), pt = (i, j) => (j * nx + i) * 3;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const o = pt(i, j), ok = k => P[k + 1] > -300 ? k : o, a = ok(pt(Math.max(0, i - 1), j)), b = ok(pt(Math.min(nx - 1, i + 1), j)), c = ok(pt(i, Math.max(0, j - 1))), d = ok(pt(i, Math.min(nz - 1, j + 1)));      // a neighbour taken away (under the columns) is not leaned on, or the edge strip lit up bright
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[c], vy = P[d + 1] - P[c + 1], vz = P[d + 2] - P[c + 2];
    let nX = uy * vz - uz * vy, nY = uz * vx - ux * vz, nZ = ux * vy - uy * vx; if (nY < 0 || (Math.abs(nY) < 1e-9 && nZ > 0)) { nX = -nX; nY = -nY; nZ = -nZ; } const l = Math.hypot(nX, nY, nZ) || 1;
    V.set([P[o], P[o + 1], P[o + 2], nX / l, nY / l, nZ / l], (j * nx + i) * 6); }
  const I = new Uint32Array((nx - 1) * (nz - 1) * 6); let q = 0;
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if (P[a * 3 + 1] < -300 || P[b * 3 + 1] < -300 || P[c * 3 + 1] < -300 || P[d * 3 + 1] < -300) continue; I.set([a, c, b, b, c, d], q); q += 6; }      // none where the old rock is taken away (under the columns)
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error('top3d', gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram();
  // W: the view window (its left, top, width and height in picture units)
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `attribute vec3 p; attribute vec3 nn; uniform vec4 W; varying vec3 n; varying vec3 q;
    void main(){ float Z = p.z; gl_Position = vec4(((${TP3.CX.toFixed(1)} - W.x) * Z + ${TP3.F.toFixed(2)} * p.x) / W.z * 2. - Z, Z - ((${TP3.HY.toFixed(1)} - W.y) * Z - ${TP3.F.toFixed(2)} * p.y) / W.w * 2.,
      ((Z - ${TP3.ZN.toFixed(1)}) / ${(TP3.ZF - TP3.ZN).toFixed(1)} * 2. - 1.) * Z, Z); n = nn; q = p; }`));
  // plain stone in the dawn: sky light from above (its tops pale), the low warm light from behind on the right (the sun not yet up), the faces toward us in shade
  // THE PAINT (owner, Dec 30 2026: "Look at level 3 granite pic and wall"): the Level 3 wall's own painted granite columns (assets/l5-granite.webp, baked by
  // sources/level5/top3d/bake-granite.py), laid on from three sides at once so each face takes it square on (upright faces from the front and the side,
  // the top from above), each repeat shifted along so it does not read as a pattern, at 4 times the wall's own size (the summit is far bigger, and seen from 300 m); the light
  // in the model still shades it (the faces toward us blue in shade, the tops pale, the dawn's warmth from the right). Plain stone until it has loaded.
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision mediump float; varying vec3 n; varying vec3 q; uniform sampler2D T; uniform float tex;
    vec3 pt(vec2 w){ vec2 u = vec2(w.x / 32., -w.y / 8.7); u.x += fract(floor(u.y) * .618); return texture2D(T, u).rgb; }
    // a face turned away from the eye is never drawn (the columns' inner walls showed through as a thin bright line)
    void main(){ vec3 N = normalize(n), L = normalize(vec3(.55, .55, .6)); if (dot(N, -q) < 0.) discard; float up = clamp(N.y, 0., 1.), tp = step(1.5, length(n));
      vec3 face = vec3(.40, .43, .57), top = vec3(.88, .85, .90), c = mix(face, top, max(tp * (.82 + .18 * up), smoothstep(.35, .92, up)));      // faces toward us in blue shade, tops pale under the sky
      c += vec3(.30, .20, .14) * max(0., dot(N, L)) * smoothstep(.2, .8, up);      // the dawn's warmth on the tops that lean to it
      vec3 L2 = normalize(vec3(.85, .35, -.25)); c *= mix(1., .72 + .5 * max(0., dot(N, L2)), smoothstep(.5, .95, up));      // the low light from the right picks out the top's small hollows and sheet edges
      c = mix(c, top * (.84 + .16 * up) + vec3(.04, .01, 0.), tp * .7);      // a column's top is pale however it is tipped (the painting's pale planes are the tops)
      c += vec3(.10, .07, .05) * max(0., N.x);      // a little warmth on what faces right, toward the light
      c *= 1. - .3 * max(0., -N.x);
      c *= 1. - .55 * max(0., -N.y);      // a leaning column's long side, facing down toward us, deeper in shade (the painting's dark faces)      // what faces left, away from the light, a little darker (the block's left side seen edge on read as a bright line)
      float d = clamp((${TP3.D.toFixed(1)} - q.z) / 70., 0., 1.); c *= 1. - .14 * d;
      if (tex > .5) { vec3 a = pow(abs(N), vec3(4.)); a /= a.x + a.y + a.z; vec3 g = pt(q.zy) * a.x + pt(vec2(q.x, q.z * 1.7)) * a.y + pt(q.xy) * a.z;
        c *= mix(vec3(1.), g / vec3(.61, .58, .56), .55); }      // the light's own colour kept; the paint's marks laid in it, gently
      gl_FragColor = vec4(c, 1.); }`));
  gl.linkProgram(pr); gl.useProgram(pr);
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I.subarray(0, q), gl.STATIC_DRAW);
  const ap = gl.getAttribLocation(pr, 'p'), an = gl.getAttribLocation(pr, 'nn'); gl.enableVertexAttribArray(ap); gl.enableVertexAttribArray(an);
  gl.vertexAttribPointer(ap, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(an, 3, gl.FLOAT, false, 24, 12);
  // the columns: each a flat top and sides down out of sight along its own axis, every face with its own flat normal (so each column reads as a solid)
  // SOME LEAN (owner, on build 1131: "give some of the columns angle and we think of the dark sides (of original) as the length and the light sides (of
  // original) the tops"): in the painting the pale planes are the columns' tops and the dark faces their long sides, so a column there stands square to
  // its top, leaning with it: the shoulder's slabs lean out toward us, square to their tipped tops (lean .85, easing to upright at the shoulder's edge, where their long sides make the sheer face);
  // their long sides then face down toward us, in shade. The summit block's own columns stay upright (his walk is on them).
  const CV = [], D = TP3.D, push = (x, y, d, n) => CV.push(x, y, D - d, n[0], n[1], n[2]);
  for (const q of TP3.cols.cols) { const poly = q.poly, top = poly.map(v => TP3.cols.topY(q, v[0], v[1])), nl = Math.hypot(q.gx, 1, q.gd), nt = [-2 * q.gx / nl, 2 / nl, 2 * q.gd / nl];      /* a top's normal is sent at twice the length: that is how the paint knows a top from a side */
    const ln = q.lean || 0, ax0 = -q.gx / nl * ln, ay0 = 1 - ln + ln / nl, ad0 = -q.gd / nl * ln, al = Math.hypot(ax0, ay0, ad0), A = [ax0 / al, ay0 / al, ad0 / al];      // its axis, in metres across, up and out toward us
    for (let i = 1; i < poly.length - 1; i++) for (const k of [0, i, i + 1]) push(poly[k][0], top[k], poly[k][1], nt);
    const bot = (v, t) => { const L = (t + 150) / A[1]; return [v[0] - A[0] * L, -150, v[1] - A[2] * L]; };
    for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], ta = top[i], tb = top[(i + 1) % poly.length];
      const e = [b[0] - a[0], tb - ta, b[1] - a[1]]; let n = [e[1] * A[2] - e[2] * A[1], e[2] * A[0] - e[0] * A[2], e[0] * A[1] - e[1] * A[0]]; const l = Math.hypot(n[0], n[1], n[2]) || 1; n = n.map(v => v / l);
      const mx = (a[0] + b[0]) / 2 - q.cx, md = (a[1] + b[1]) / 2 - q.cd; if (n[0] * mx + n[2] * md < 0) n = n.map(v => -v); const ns = [n[0], n[1], -n[2]];
      const ba = bot(a, ta), bb = bot(b, tb);
      for (const [x, y, d] of [[a[0], ta, a[1]], [b[0], tb, b[1]], bb, [a[0], ta, a[1]], bb, ba]) push(x, y, d, ns); } }
  const cb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, cb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(CV), gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST); Object.assign(TP3, { vb, cb, ap, an, nc: CV.length / 6, gl, cv, pr, n: q, uW: gl.getUniformLocation(pr, 'W'), uTex: gl.getUniformLocation(pr, 'tex'), tx: null });
}
function tp3Draw(c, view, vw, vh, dpr, paint) {      // view: [left, top, width] in picture units of the window shown; c drawn to in screen units; paint: the granite tile, once loaded
  if (!TP3.on) return false; tp3Init(); if (TP3.bad || !TP3.gl) return false;
  if (paint && !TP3.tx) { const gl = TP3.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, paint);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); TP3.tx = t; }
  const { gl, cv } = TP3; gl.uniform1f(TP3.uTex, TP3.tx ? 1 : 0); const W = Math.round(vw * dpr), H = Math.round(vh * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniform4f(TP3.uW, view[0], view[1], view[2], view[2] * vh / vw);
  gl.bindBuffer(gl.ARRAY_BUFFER, TP3.vb); gl.vertexAttribPointer(TP3.ap, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(TP3.an, 3, gl.FLOAT, false, 24, 12); gl.drawElements(gl.TRIANGLES, TP3.n, gl.UNSIGNED_INT, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, TP3.cb); gl.vertexAttribPointer(TP3.ap, 3, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(TP3.an, 3, gl.FLOAT, false, 24, 12); gl.drawArrays(gl.TRIANGLES, 0, TP3.nc);
  c.save(); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.drawImage(cv, 0, 0, vw, vh); c.restore(); return true;
}
