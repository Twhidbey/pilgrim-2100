/* THE CLIMB OF LEVEL 3 (build 1078; the owner, Dec 29 2026: "Build into Level 3 and cut memory"): one wall from the grass to the top, a maze; climb.html, in the level as climb.html?embed=1 (level3.js, toClimb), which hears from it by postMessage: start, led, quake, hard, pin, done, and answers 'go'
   when the professor's first lines are said. ?free=1: the maze alone, no story (the tests). Made in sources/level3/climb/maze (the wall: wall/, the pictures: pack-game.py). The old crack climb is in git before this build.
   STOPS are on a grid (column 1.48 m, row 1.64 m), always hang A (left leg up). A touch takes him a whole way to the next stop: UP = two moves (twist and high step, or two lunges, right
   and back), ACROSS = two sideways moves. A LEDGE is on every way from row 3 to row 4 (pull up onto it, step on: 2.43 m), and at the top. MAP is the maze: U ways up, L ways up by lunges (no way back down),
   X ways across to the right-hand neighbour, C ways up a chimney, F ways up a flake, E ledges over a stop, DEAD the end of a false trail, under a roof. There is ONE right way (the owner: "not quite so many right answer"). A false trail is two ways long, one of them one and one of them three; from far enough back its roof shows.
   DEAD: the stops where the false ways end.
   A hop = one filmed move, hung on its own base. */
{
/* he starts on the ground in the dry grass, a little rock over him; one touch and he climbs from there to the first hold ('1,0'), and the grass drops away (the owner, Dec 29 2026). He gets on at the foot of the open rock, so that his first move is up (the owner: "Let's not have him move so much side to side when he first gets on"; do not bring back a start that shuffles sideways) */
const START = 'foot';
const K = 222, CX = .74, RY = 1.64, FPS = 20, LEDGE = 1.98, ON = .45, TUFT = 1.7, cv = document.getElementById('c'), g = cv.getContext('2d'), msg = document.getElementById('m');
const A = [[-.28, 1.98], [.32, 1.84], [-.30, .24], [.14, 0]];
const MAP = {
  U: ['0,0', '1,0', '1,1', '1,2', '2,1', '3,1', '2,4', '0,5', '3,5', '1,5', '1,6'],
  L: ['2,2'], C: ['3,2', '0,6'], F: ['0,1', '-1,5'],
  X: ['0,0', '1,1', '2,1', '2,5', '1,5', '0,5', '-1,5'],
  E: ['2,3'], T: ['0,7'],
  DEAD: '0,2 1,3 3,3 3,6 1,7 -1,6'.split(' '),
  /* THE SIGN: the rock itself BLOCKS the false ways (the owner; pins, cords and a water-worn groove are out, do not bring back). All of it is ONE painting (the owner: "everything has to be as one... subtle not like pieces stuck
     together"): play/wall-0..3.webp, made in wall/ (guide2.py holds where the overhangs, clefts, flakes and ledges are, in these same metres). WALL: its left, top, width and height in metres */
  WALL: [-6.1, 18.94, 15.2, 21.84],
};
const Q_ = location.search, EMB = /[?&]embed=1\b/.test(Q_), FREE = /[?&]free=1\b/.test(Q_), V = (Q_.match(/[?&]v=([\w.]+)/) || [0, 1])[1], post = m => { try { if (parent !== window) parent.postMessage({ climb: m }, '*') } catch (e) {} };
let hold = null, M, S0 = 1, S = 1, W, H, D, img = {}, N = {}, at = START, run = null, cam = { x: 1.6, y: .9 }, look = null, said = '', t0 = 0, holds = [], hist = [], told = 0, TOPY = 0, rest = 0, stood = 0, dead = 0, slotTold = 0, chims = [], flakes = [];
const say = s => { if (s !== said) { said = s; msg.textContent = s; msg.style.opacity = s ? 1 : 0 } }, rnd = s => { const v = Math.sin(s * 127.1) * 43758.5; return v - Math.floor(v) };
const put = (x, y) => { let h = holds.find(h => Math.hypot(h.x - x, h.y - y) < .085); if (!h) holds.push(h = { x, y, a: 0 }); return h }, hang = (x, y, s) => A.map(h => put(x + s * h[0], y + h[1]));
const rowY = r => r * RY + (r > 3 ? LEDGE + ON - RY : 0);
function build() {
  const node = (c, r) => { const k = c + ',' + r; return N[k] || (N[k] = { k, x: c * CX * 2, y: rowY(r), s: 1, up: [], dead: MAP.DEAD.includes(k) }) };
  const hop = (m, b, dir, e, adj) => { const h = { m, b, dir, e, adj: adj || 0 }; h.h = M[m].mid.map(q => put(b.x + b.s * q[0], b.y + q[1])).concat(e.stand || e.mid ? [] : hang(e.x, e.y, e.s)); return h }, cr = k => k.split(',').map(Number);
  const rise = (k, ms) => { const [c, r] = cr(k), a = node(c, r), z = node(c, r + 1), e = M[ms[0]].end, mid = { x: a.x + e[0], y: a.y + e[1], s: -1 }; a.up.push({ to: z.k, way: 'up', m: ms[0], hops: [hop(ms[0], a, 1, mid), hop(ms[1], mid, 1, z, z.y - mid.y - M[ms[1]].end[1])] }) };
  MAP.U.forEach((k, i) => rise(k, i % 2 ? ['high', 'twist'] : ['twist', 'high'])); MAP.L.forEach(k => rise(k, ['lunge', 'lunge']));
  MAP.X.forEach((k, i) => { const [c, r] = cr(k), a = node(c, r), z = node(c + 1, r), mid = { x: a.x + CX, y: a.y, s: 1 }, m = i % 2 ? ['swing', 'cross'] : ['cross', 'swing'];
    a.up.push({ to: z.k, way: 'right', hops: [hop(m[0], a, 1, mid), hop(m[1], mid, 1, z)] }); z.up.push({ to: k, way: 'left', hops: [hop(m[1], mid, -1, mid), hop(m[0], a, -1, a)] }) });
  for (const k of MAP.E.concat(MAP.T)) { const [c, r] = cr(k), a = node(c, r), l = N['ledge ' + k] = { k: 'ledge ' + k, x: a.x, y: a.y + LEDGE, s: 1, up: [], stand: 1, top: MAP.T.includes(k) }; a.up.push({ to: l.k, way: 'ledge', hops: [hop('mantle', a, 1, l)] }); if (!l.top) { const z = node(c, r + 1); l.up.push({ to: z.k, way: 'up', hops: [hop('on', l, 1, z)] }) } }
  const slot = (k, m1, m2, dx, dy, list) => { const [c, r] = cr(k), a = node(c, r), z = node(c, r + 1); list.push(a); a.up.push({ to: z.k, way: 'up', m: m1, hops: [hop(m1, a, 1, { x: a.x + dx, y: a.y + dy, s: 1, mid: 1 }), hop(m2, a, 1, z)] }) };
  MAP.C.forEach(k => slot(k, 'chimin', 'chimup', 0, .76, chims)); MAP.F.forEach(k => slot(k, 'flakein', 'flakeup', .07, .74, flakes));
  /* every way up is a way down too, but for the lunges: the moves backwards, last first; the twist and the ledge have their own ways down */
  for (const k in N) for (const u of N[k].up.slice()) if ((u.way === 'up' || u.way === 'ledge') && u.m !== 'lunge') N[u.to].up.push({ to: k, way: 'down', m: u.m, hops: u.hops.map((p, i) => ({ m: p.m === 'twist' ? 'down' : p.m === 'mantle' ? 'off' : p.m, b: p.b, dir: p.m === 'twist' || p.m === 'mantle' ? 1 : -1, adj: p.adj, e: i ? u.hops[i - 1].e : N[k], h: p.h })).reverse() });
  /* the first small climb: off the ground (the step onto the wall) and one high step, both moves mirrored, so that he ends hung at '1,0'. No way back down to the grass */
  { const a = N['1,0'], mid = { x: a.x + M.high.end[0], y: a.y - M.high.end[1], s: -1 }, f = N.foot = { k: 'foot', x: mid.x, y: mid.y - M.on.end[1], s: -1, up: [], stand: 1, foot: 1 }; f.up.push({ to: '1,0', way: 'up', hops: [hop('on', f, 1, mid), hop('high', mid, 1, a)] }) }
  for (const k in N) { N[k].h = N[k].stand ? [] : hang(N[k].x, N[k].y, 1); TOPY = Math.max(TOPY, N[k].y) }
}
/* only holds in use are drawn: all of them where he hangs and on the ways he can take now, the ones he came by, and far off a single grip for each stop and half stop still open to him */
function live() {
  for (const h of holds) h.w = 0; const seen = {}, Q = [at]; while (Q.length) { const k = Q.pop(); if (seen[k]) continue; seen[k] = 1; if (N[k].h[0]) N[k].h[0].w = .7; for (const u of N[k].up) { for (const p of u.hops) if (p.h.length > 3) p.h[p.h.length - 4].w = .7; if (u.way !== 'down') Q.push(u.to) } }
  const n = N[at], e = hist[hist.length - 1]; if (e) for (const p of e.u.hops) for (const h of p.h) h.w = .5; for (const u of n.up) for (const p of u.hops) for (const h of p.h) h.w = Math.max(h.w, u.way === 'down' ? .5 : .85); for (const h of n.h) h.w = 1; for (const k in N) N[k].on = !!seen[k];
}
function size() { D = Math.min(devicePixelRatio || 1, 2.5); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; S0 = Math.min(W / 2.8, H / 4) }
const X = x => W / 2 + (x - cam.x) * S, Y = y => H * .5 - (y - cam.y) * S;
const mark = u => { if (story.only) return [.02, 12.35]; if (u.way === 'down' && !N[u.to].stand) return [N[u.to].x + .02, N[at].y - .8]; if (N[u.to].stand) return [N[u.to].x, N[u.to].y + .02]; const h = N[u.to].h, q = u.way === 'right' ? h[1] : h[0]; return [q.x, q.y] };
/* the lunge that comes back is 6 cm too tall for the grid: he takes it up in the air, between leaving his holds and catching the next */
const lift = (p, i) => p.adj * Math.max(0, Math.min(1, (i / M[p.m].f.length - .42) / .2));
/* a painted frame a little darker and cooler, near the rock's own values (build 1137, the artist: he looked laid on top of it); in the cleft (sh) his back and pack in its shade, his knees and boots less so. One small canvas, painted again only when the frame changes */
const TN = document.createElement('canvas'), tg = TN.getContext('2d'); let tk = '';
function toned(pic, f, sh) {
  const k = [f[0], f[1], f[2], f[3], f[6], sh.toFixed(2)].join(); if (k === tk && TN.pic === pic) return TN; tk = k; TN.pic = pic; const w = Math.ceil(f[2]), h = Math.ceil(f[3]); if (TN.width < w || TN.height < h) { TN.width = Math.max(TN.width, w); TN.height = Math.max(TN.height, h) }
  tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, TN.width, TN.height); tg.drawImage(pic, f[0], f[1], f[2], f[3], 0, 0, f[2], f[3]); tg.globalCompositeOperation = 'source-atop'; tg.fillStyle = 'rgba(38,38,60,.13)'; tg.fillRect(0, 0, w, h);
  if (sh > .01) { const e = tg.createLinearGradient(0, h * .1, w, h * .75); e.addColorStop(0, 'rgba(14,15,30,' + sh + ')'); e.addColorStop(.45, 'rgba(14,15,30,' + sh * .8 + ')'); e.addColorStop(1, 'rgba(14,15,30,0)'); tg.fillStyle = e; tg.fillRect(0, 0, w, h) }
  return TN;
}
/* THE HEIGHT (build 1137, the artist's first word): a pale cool mist lying on the wall below him, none near the grass, more the higher he is; it lies on the rock behind him, never over him, its top edge soft and uneven, drifting very slowly */
function mist(t) {
  const by = story.feet(), a = Math.max(0, Math.min(1, (by - 3.5) / 7)), m = .74 * a * a * (3 - 2 * a); if (m < .01) return; const y0 = Y(by - .15), y1 = Y(by - 2.5); if (y0 > H) return;
  const e = g.createLinearGradient(0, y0, 0, y1); e.addColorStop(0, 'rgba(150,154,176,0)'); e.addColorStop(.3, 'rgba(150,154,176,' + m * .16 + ')'); e.addColorStop(.65, 'rgba(150,154,176,' + m * .62 + ')'); e.addColorStop(1, 'rgba(150,154,176,' + m + ')'); g.fillStyle = e; g.fillRect(0, y0, W, H - y0);
  for (let i = 0; i < 7; i++) { const x = X(-6 + ((i * 2.43 + t * .00004 * (1 + i % 3 * .4)) % 15)), y = Y(by - 1.75 - .5 * Math.sin(i * 2.1 + t * .00009)), r = (1.5 + .5 * Math.sin(i * 1.7)) * S; if (x < -r * 1.6 || x > W + r * 1.6) continue; g.save(); g.translate(x, y); g.scale(1.6, .55); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, 'rgba(166,170,190,' + m * .4 + ')'); q.addColorStop(.5, 'rgba(166,170,190,' + m * .2 + ')'); q.addColorStop(1, 'rgba(166,170,190,0)'); g.fillStyle = q; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore() }
}
/* THE SHADOW HE THROWS ON THE ROCK (build 1167, the owner: "his shadow on climb should be better too"): no longer his own outline shifted a little all over, like a sticker's. His hands and boots touch the rock, so their shadow meets them; his back and pack stand well out from it,
   so theirs falls away down to the right, as the overhangs' painted shadows do (far: how far, in metres), and is softer the farther it falls. Drawn small (a quarter), so it is soft and costs little; kept until the frame changes, one for each man */
const SHD = {}; let SHF = .12;
function cast(who, pic, f, s, far) {
  const q = SHD[who] || (SHD[who] = { a: document.createElement('canvas'), b: document.createElement('canvas'), k: '' }), Z = 4, P_ = 24, w = Math.ceil(f[2] / Z), h = Math.ceil(f[3] / Z), k = [f[0], f[1], f[6], s, far].join(); if (k === q.k && q.pic === pic) return q; q.k = k; q.pic = pic; q.w = w + 2 * P_; q.h = h + 2 * P_;
  const A_ = q.a.getContext('2d'), B = q.b.getContext('2d'); if (q.a.width < w || q.a.height < h) { q.a.width = Math.max(w, q.a.width); q.a.height = Math.max(h, q.a.height) } A_.globalCompositeOperation = 'source-over'; A_.clearRect(0, 0, q.a.width, q.a.height); A_.drawImage(pic, f[0], f[1], f[2], f[3], 0, 0, w, h); A_.globalCompositeOperation = 'source-in'; A_.fillStyle = '#1b1c30'; A_.fillRect(0, 0, w, h);
  if (q.b.width < q.w || q.b.height < q.h) { q.b.width = Math.max(q.w, q.b.width); q.b.height = Math.max(q.h, q.b.height) } B.clearRect(0, 0, q.b.width, q.b.height);
  const n = 26, m = far * M.twist.k / Z, out = v => Math.pow(Math.sin(Math.PI * Math.max(0, Math.min(1, v))), .85);
  for (const [r, al] of [[.72, .2], [.9, .22], [1.08, .2], [1.26, .14]]) { B.globalAlpha = al; for (let i = 0; i < n; i++) { const v0 = i / n, v1 = (i + 1) / n, y0 = P_ + v0 * h + m * r * out(v0), y1 = P_ + v1 * h + m * r * out(v1); B.drawImage(q.a, 0, v0 * h, w, h / n, P_ + s * .72 * m * r * out((v0 + v1) / 2) + .6 * s, y0 + .8, w, y1 - y0) } } B.globalAlpha = 1; return q;
}
function lay(who, pic, f, s, far) { const q = cast(who, pic, f, s, far), Z = 4; g.imageSmoothingEnabled = true; g.drawImage(q.b, 0, 0, q.w, q.h, -f[4] - 24 * Z, -f[5] - 24 * Z, q.w * Z, q.h * Z) }
function man() {
  let m = 'twist', i = 0, b = N[at], dy = 0;
  if (hold) { b = hold.b; m = hold.in; i = M[m].f.length - 1 } else if (b.stand) { m = 'mantle'; i = M.mantle.f.length - 1; b = { x: b.x, y: b.y - LEDGE, s: b.s } }
  /* left a while in any pose he shakes his arms out, one and then the other */
  if (!run && rest > 6) { const q = hold ? [hold.in === 'chimin' ? 'shakeC' : 'shakeF'] : N[at].stand ? ['shakeS'] : ['shake', 'shakeR']; let k = Math.floor((rest - 6) * 15), n = 0; while (n < q.length && k >= M[q[n]].f.length) k -= M[q[n++]].f.length + 12; if (n >= q.length) rest = 0; else if (k >= 0) { m = q[n]; i = k; if (N[at].stand && !hold) b = N[at] } }
  if (run) { m = run.m; i = run.i; b = run.b; dy = lift(run, i) }  const got = strip(m, i), was = got ? (shown = { m, i, b, dy, k: got }) : shown; if (!was) return; ({ m, i, b, dy } = was); const pic = (got || was.k), f = M[m].f[i], z = S / M[m].k; if (!pic.width) return;
  /* his shade on the turf, going as he leaves the ground */
  const F = N.foot, sh = story.hide ? 0 : run ? run.b === F ? Math.max(0, 1 - i / run.L * 1.6) : 0 : at === 'foot' ? 1 : 0; if (sh) { g.save(); g.translate(X(F.x), Y(F.y - .03)); g.scale(S, S * .16); const q = g.createRadialGradient(0, 0, .04, 0, 0, .5); q.addColorStop(0, 'rgba(30,26,28,' + .62 * sh + ')'); q.addColorStop(1, 'rgba(30,26,28,0)'); g.fillStyle = q; g.fillRect(-.5, -.5, 1, 1); g.restore() }
  g.save(); g.translate(X(b.x), Y(b.y + dy)); g.scale(b.s * z, z);
  /* his own shadow on the rock, thrown by the same light, down and to the right */
  if (W3.on && W3.use) { SHF += ((b.stand || m === 'on' || m === 'off' ? .12 : /^chim|shakeC/.test(m) ? .1 : .3) - SHF) * .1; lay('he', pic, f, b.s, Math.round(SHF * 50) / 50) }
  g.drawImage(toned(pic, f, 0), 0, 0, f[2], f[3], -f[4], -f[5], f[2], f[3]); g.restore();
  /* the grass in front of his boots */
  { const h = TUFT * img.tuft.height / img.tuft.width; g.drawImage(img.tuft, X(F.x - TUFT / 2), Y(F.y - .06 + h), TUFT * S, h * S) }
}
/* the way he has just come by is marked too, but fainter: it is no new choice */
const came = u => hist.length && hist[hist.length - 1].from === u.to;
function draw(t) {
  g.setTransform(D, 0, 0, D, 0, 0); if (W3.draw(cam, S, W, H, D)) g.clearRect(0, 0, W, H);
  else { g.fillStyle = '#17191c'; g.fillRect(0, 0, W, H); const [x, y, w, h] = MAP.WALL; for (let i = 0; i < 4; i++) { const a = Y(y - h * i / 4), b = Y(y - h * (i + 1) / 4); if (b > 0 && a < H && img['wall-' + i]) g.drawImage(img['wall-' + i], X(x), a, w * S, b - a + .6) } }
  mist(t); story.behind(t);
  if (!story.hide) man();
  story.front(t);
  if (hold && !story.lock) { const a = X(hold.e.x), p = .5 + .45 * Math.sin(t / 420); g.strokeStyle = 'rgba(243,234,210,' + p + ')'; g.lineWidth = 2.5; for (const [dy, f] of [[2.25, -1], [-.35, 1]]) { const b = Y(hold.e.y + dy); g.beginPath(); g.ellipse(a, b, 17, 14, 0, 0, 7); g.moveTo(a - 7, b + f * 20); g.lineTo(a, b + f * 27); g.lineTo(a + 7, b + f * 20); g.stroke() } }
  if (!run && !hold && !story.lock) for (const u of ways()) { const [x, y] = mark(u), dn = u.way === 'down', p = came(u) ? .1 : .5 + .5 * Math.sin(t / 420); g.strokeStyle = 'rgba(243,234,210,' + (.5 + .45 * p) + ')'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(X(x), Y(y - .03), Math.max(17, .16 * S), Math.max(14, .13 * S), 0, 0, 7); g.stroke(); if (dn) { const a = X(x), b = Y(y - .03) + Math.max(14, .13 * S) + 6; g.beginPath(); g.moveTo(a - 7, b); g.lineTo(a, b + 7); g.lineTo(a + 7, b); g.stroke() } }
}
/* the ways he can take now: in the great shaking only the cleft */
const ways = () => story.only ? N[at].up.filter(u => u.to === story.only) : N[at].up;
function hint() {
  if (story.arrive()) return;
  const n = N[at]; if (n.top) return say(FREE ? 'The top!' : ''); if (n.dead) return say(dead++ ? 'A great roof of rock. No way over. He has to go back.' : 'The rock is in his way. He has to go back. Look up for open rock.'); if (at === START && !hist.length) return say('Touch a marked hold. He climbs to it. Drag to look up.'); if (n.stand && !stood++) return say('A ledge. A good place to look up.');
  if (n.up.filter(u => !came(u)).length > 1 && told++ < 2) return say('Which way? Drag to look first.'); say('');
}
/* a chimney or a flake is a place to rest: touch while he climbs into it and he stays there (hold), until he is sent on or back */
function start(hops, to, from) {
  const list = hops.slice(), done = [], next = () => {
    const l = done[done.length - 1]; if (l && l.e.mid && run && run.stay) { hold = { e: l.e, b: l.b, in: M && (l.m === 'chimin' || l.m === 'chimup') ? 'chimin' : 'flakein', on: list.slice(), to, off: undo(done, from), from }; run = null; rest = 0; return say('') }
    const p = list.shift(); if (!p) { at = to; run = null; live(); hint(); return } done.push(p); const L = M[p.m].f.length; story.move(p); run = { m: p.m, b: p.b, dir: p.dir, adj: p.adj || 0, L, i: p.dir > 0 ? 0 : L - 1, t: performance.now(), next, after: list[0], from: run ? run.e : hold ? hold.e : N[at], e: p.e }; hold = null; if (story.only && p.e.mid) run.stay = 1; if (p.e.mid && !slotTold++ && !story.only) say('Touch, and he will rest here.') };
  look = null; rest = 0; say(''); next();
}
const undo = (hops, from) => hops.map((p, i) => ({ m: p.m, b: p.b, dir: -p.dir, adj: p.adj, e: i ? hops[i - 1].e : N[from] })).reverse();
function go(u) { hist.push({ from: at, u }); start(u.hops, u.to, at) }
function tap(px, py) {
  if (story.tap(px, py) || story.lock) return;
  if (run) { if (run.e.mid) run.stay = 1; return } const x = cam.x + (px - W / 2) / S, y = cam.y - (py - H / 2) / S, n = N[at], e = hist[hist.length - 1]; if (hold) { const h = hold, up = N[h.to].y > N[h.from].y; if ((y > h.e.y + .9) === up) start(h.on, h.to, h.from); else { hist.pop(); start(h.off, h.from, h.from) } return } let best = null, bd = 9;
  for (const u of ways()) { const [hx, hy] = mark(u), d = Math.hypot(hx - x, hy - y); if (d < bd) { bd = d; best = u } }
  if (best && bd < 1.1) return go(best); if (y < n.y + .8 && e && e.u.m === 'lunge') say('That was a leap. There is no way back down.');
}
function frame(t) {
  requestAnimationFrame(frame); if (!M) return; let c = N[at]; if (!run) rest += Math.min(60, t - t0) / 1000;
  if (run && !strip(run.m, run.dir > 0 ? Math.min(run.L - 1, Math.max(0, Math.floor((t - run.t) / 1000 * FPS))) : Math.max(0, run.L - 1 - Math.max(0, Math.floor((t - run.t) / 1000 * FPS))))) run.t += Math.min(60, t - t0);
  if (run) { const i = Math.floor((t - run.t) / 1000 * FPS); if (i >= run.L) run.next(); else run.i = run.dir > 0 ? Math.max(0, i) : run.L - 1 - Math.max(0, i) }
  if (run) { const u = Math.min(1, Math.max(0, (t - run.t) / 1000 * FPS / run.L)), a = run.from, b = run.e, e = u * u * (3 - 2 * u); c = { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e } } else c = hold ? hold.e : N[at];
  const sc = story.cam(); const wx = sc ? sc[0] : look ? look.x : c.x, wy = sc ? sc[1] : look ? look.y : c.y + (run ? 1.3 : c.foot ? .3 * H / S : c.stand ? 2.1 : c.y < 1 ? 2.4 : 1.65), dt = Math.min(60, t - t0), q = 1 - Math.exp(-dt / (look ? 40 : 260)); t0 = t; cam.x += (wx - cam.x) * q; cam.y += (wy - cam.y) * q; story.tick(Math.min(60, dt), t); tend(t); S += (S0 * (sc ? sc[2] : look ? .5 : run ? .86 : N[at].foot ? .8 : N[at].stand ? .52 : .66) - S) * (1 - Math.exp(-dt / 420));
  /* never past the painting's edges */
  { const [x, y, w, h] = MAP.WALL, c = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)); S = Math.max(S, W / w); cam.x = c(cam.x, x + W / 2 / S, x + w - W / 2 / S); cam.y = c(cam.y, y - h + H / 2 / S, y - H / 2 / S) }
  const j = story.shake(t), kx = cam.x, ky = cam.y; cam.x += j[0] / S; cam.y += j[1] / S; draw(t); cam.x = kx; cam.y = ky;
}
let p = null; const LK = .5;
addEventListener('pointerdown', e => { if (e.target.tagName === 'BUTTON') return; p = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, far: 0 } });
addEventListener('pointermove', e => { if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (Math.hypot(dx, dy) > 12) p.far = 1; if (p.far && !run && !story.lock) look = { x: Math.max(-3.8, Math.min(6.6, p.cx - dx / S0 / LK)), y: Math.max(-.4, Math.min(TOPY + 2, p.cy + dy / S0 / LK)) } });
addEventListener('pointerup', e => { if (p && !p.far) tap(e.clientX, e.clientY); p = null }); addEventListener('pointercancel', () => { p = null }); document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
{ const b = document.getElementById('b'); if (EMB) b.style.display = 'none'; b.onclick = () => { at = START; run = null; hold = null; look = null; hist = []; story.reset(); live(); hint() } } addEventListener('resize', size); size(); S = S0 * .8;
/* MEMORY (the owner: "cut memory"; all of it unpacked was 558 MB): every move is short strips of a few pictures (about 3.5 MB each unpacked). The files stay packed; a strip is unpacked just before it is needed and let go a second after: at a stop the first strip of each way he can take, on the way this
   strip and the next two. The wall's own pictures are let go once they are on the graphics chip */
const DIR = 'assets/maze/', PK = {}, SQ = []; let going = 0, shown = null;
const url = f => DIR + f + '?v=' + V, grab = f => fetch(url(f)).then(r => { if (!r.ok) throw f; return r.blob() });
const unpack = b => window.createImageBitmap ? createImageBitmap(b) : new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(b); i.onload = () => { URL.revokeObjectURL(u); ok(i) }; i.onerror = no; i.src = u });
const pk = (m, n) => PK[m + '-' + n] || (PK[m + '-' + n] = { f: m + '-' + n + '.webp', b: null, bm: null, busy: 0, last: -1e9 });
function fetchIt(k) { if (k.b || k.get) return k.get || Promise.resolve(k.b); return k.get = grab(k.f).then(b => { k.b = b; return b }).catch(() => { k.get = null; k.fail = (k.fail || 0) + 1; throw k.f }) }
function need(m, n) { if (n < 0 || n >= M[m].n) return; const k = pk(m, n); k.last = performance.now(); if (k.bm || k.busy) return; k.busy = 1; fetchIt(k).then(unpack).then(b => { k.bm = b; k.busy = 0 }).catch(() => { setTimeout(() => { k.busy = 0 }, 800) }) }
const strip = (m, i) => { const n = M[m].f[i][6], k = pk(m, n); if (k.bm) { k.last = performance.now(); return k.bm } need(m, n); return null };
const nearBy = (m, i, dir) => { const n = M[m].f[i][6]; need(m, n); need(m, n + dir); need(m, n + 2 * dir) };
function tend(t) {
  need('twist', 0); const first = p => need(p.m, p.dir > 0 ? 0 : M[p.m].n - 1);
  if (run) { nearBy(run.m, run.i, run.dir); if (run.after && Math.abs((run.dir > 0 ? run.L - 1 : 0) - run.i) < 22) first(run.after) }
  else if (hold) { need(hold.in, M[hold.in].n - 1); if (hold.on[0]) first(hold.on[0]); if (hold.off[0]) first(hold.off[0]) }
  else { if (N[at].stand) need('mantle', M.mantle.n - 1); for (const u of ways()) first(u.hops[0]) }
  if (!run && rest > 4.5 && !story.lock) for (const q of hold ? [hold.in === 'chimin' ? 'shakeC' : 'shakeF'] : N[at].stand ? ['shakeS'] : ['shake', 'shakeR']) need(q, 0);
  const now = performance.now(); for (const k in PK) { const q = PK[k]; if (q.bm && now - q.last > 1200 && !(shown && shown.k === q.bm)) { if (q.bm.close) q.bm.close(); q.bm = null } }
  while (going < 3 && SQ.length) { const k = SQ.shift(); if (k.b) continue; going++; fetchIt(k).then(() => { going-- }, () => { going--; if (k.fail < 5) SQ.push(k) }) }
}
const load = f => grab(f + (/\./.test(f) ? '' : '.webp')).then(unpack).then(b => { img[f.replace(/\..*/, '')] = b; return b }), WALLS = ['wall-0', 'wall-1', 'wall-2', 'wall-3'];
/* THE STORY ON THE WALL (the owner, Dec 29 2026: the professor "needs to match holes"; "how rope should look"; "he can press himself backwards into it and hide"; "shake and falling rocks, also a darkness"). The professor goes first, the rope between them. At the first stop the mountain shakes a little: he takes fright,
   goes up the WRONG way (over 1,3, where a roof blocks it) and is lost in the dust, and the rope comes down loose. Alone, the storm's dark gathering, the old chalk is the only sign of the way. At the foot of the upper chimney, which every way passes, the great shaking: the cleft is the one place of
   shelter; he makes a quarter turn in it (the owner, Dec 30 2026: "I think he should turn 90 not 180 and rest head down with feet pushed against one side"; a full turn to face us: do not bring back), his back on one side and both boots on the other, and rests with his head down; stones break on the brow over him; then quiet, a little light, he lifts his head, turns back to the rock and climbs on through it. Nothing ever strikes him */
const story = (() => {
  const o = { lock: 0, only: null, hide: 0 }, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = v => { v = cl(v); return v * v * (3 - 2 * v) }, HX = 0, HY = 10.63, CH = 11.9, BROW = 13.45;
  let P, rope, did, T, H, sh, stones, puffs, spawn, dust, gl, lit, wait, pin, goat, ac = null;
  const clear = () => { P = rope = H = pin = goat = null; did = {}; T = dust = gl = lit = 0; sh = []; stones = []; puffs = []; spawn = []; wait = []; o.lock = 0; o.only = null; o.hide = 0 }; clear();
  const after = (s, f) => wait.push([T + s, f]);
  /* --- sound: the rumble's body also over 400 Hz, for a phone */
  const audio = () => { if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)() } catch (e) {} if (ac && ac.state === 'suspended') ac.resume(); return ac };
  function noise(dur, type, f, q, gain, a = .05) { if (!ac || ac.state !== 'running') return; const n = Math.ceil(ac.sampleRate * dur), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = b; fl.type = type; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + a); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(fl); fl.connect(g); g.connect(ac.destination); s.start() }
  const rumble = (d, v = 1) => { noise(d, 'lowpass', 160, .7, .8 * v, .5); noise(d * .9, 'bandpass', 480, 1.2, .30 * v, .4) }, crack = v => { noise(.3, 'bandpass', 1100, 1.6, .32 * v, .005); noise(.55, 'lowpass', 300, .8, .5 * v, .01) };
  addEventListener('pointerdown', audio);
  addEventListener('message', e => { if (e.source === parent && e.data && e.data.climb === 'go' && !did.go) go() });
  /* --- the professor: a list of moves, each hung on its own base like the traveler's */
  const mv = (m, fps, a, b, loop) => ({ m, fps, a: a || 0, b: b === undefined ? M[m].f.length - 1 : b, loop, t: 0 }), idle = () => mv('pidle', 7, 0, undefined, 1);
  const pf = q => { const n = Math.abs(q.b - q.a), k = Math.floor(q.t * q.fps); if (!q.loop) return [Math.min(n, k), k > n]; const r = k % (2 * n); return [r > n ? 2 * n - r : r, false] };
  function profTick(dt) { if (!P) return; const q = P.q[0]; if (!q) return; const i = q.a + (q.b > q.a ? 1 : -1) * pf(q)[0]; if (!strip(q.m, i)) return; need(q.m, M[q.m].f[i][6] + (q.b > q.a ? 1 : -1)); if (P.q[1]) need(P.q[1].m, M[P.q[1].m].f[P.q[1].a][6]); q.t += dt;
    if (pf(q)[1]) { const e = q.b > q.a ? M[q.m].end : [0, 0]; if (e[1]) { P.x += P.s * e[0]; P.y += e[1]; P.s = -P.s } P.q.shift(); if (q.then) q.then(); if (P && !P.q.length) P.q.push(idle()) } }
  function profPose() { const q = P.q[0], i = q.a + (q.b > q.a ? 1 : -1) * pf(q)[0], e = q.b > q.a ? M[q.m].end : [0, 0], u = sm(i / M[q.m].f.length); return { m: q.m, i, x: P.x + P.s * e[0] * u, y: P.y + e[1] * u } }
  function figure(m, i, bx, by, s, a) { const pic = strip(m, i); let q = pic && { m, i, bx, by, s, pic }; if (m !== 'hide') { if (!q) q = P && P.last; else if (P) P.last = q } if (!q || !q.pic.width) return; const f = M[q.m].f[q.i], z = S / M[q.m].k; g.save(); g.globalAlpha = a; g.translate(X(q.bx), Y(q.by)); g.scale(q.s * z, z); if (W3.on && W3.use) lay(q.m === 'hide' ? 'he' : 'prof', q.pic, f, q.s, q.m === 'hide' ? .1 : .3); g.drawImage(toned(q.pic, f, q.m === 'hide' ? shade() : 0), 0, 0, f[2], f[3], -f[4], -f[5], f[2], f[3]); g.restore() }
  /* --- the rope: thirty points held a length apart, with weight; its two ends in the two harnesses until it is let go; it ends in the grass */
  const body = () => { if (!run) return hold ? hold.e : N[at]; const u = cl(run.i / run.L), e = sm(run.dir > 0 ? u : 1 - u), a = run.from, b = run.e; return { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e } };
  const belt = () => { const b = body(); return [b.x + .03, b.y + .96] }, his = () => { const p = profPose(); return [p.x + .04 * P.s, p.y + 1.02] };
  function ropeTick(dt) {
    if (!rope || rope.still) return; const n = 30, R = rope; if (!R.p.length) { const a = belt(), b = his(); for (let i = 0; i < n; i++) { const u = i / (n - 1), x = a[0] + (b[0] - a[0]) * u + .16 * Math.sin(Math.PI * u), y = a[1] + (b[1] - a[1]) * u; R.p.push([x, y, x, y]) } }
    const k = Math.max(1, Math.round(dt * 120)), h = dt / k; for (let s = 0; s < k; s++) {
      const A = R.lo ? null : belt(), B = R.up || !P ? null : his(); if (A && B) R.L = Math.hypot(B[0] - A[0], B[1] - A[1]) * 1.045 / (n - 1);
      for (const p of R.p) { const g_ = p[1] <= -1.5, d = g_ ? .7 : .9965, vx = (p[0] - p[2]) * d, vy = (p[1] - p[3]) * d; p[2] = p[0]; p[3] = p[1]; p[0] += vx; p[1] += vy - 9.8 * h * h * (A && B ? .5 : 1) }
      for (let c = 0; c < 12; c++) { if (A) { R.p[0][0] = A[0]; R.p[0][1] = A[1] } if (B) { R.p[n - 1][0] = B[0]; R.p[n - 1][1] = B[1] } for (let i = 1; i < n; i++) { const a = R.p[i - 1], b = R.p[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1e-6; if (l > R.L) { const f = (l - R.L) / l / 2; a[0] += dx * f; a[1] += dy * f; b[0] -= dx * f; b[1] -= dy * f } } }
      R.p.forEach((p, i) => { const fl = -1.5 - .05 * rnd(i + 3); if (p[1] < fl) { p[1] = fl; p[0] += (rnd(i * 7 + 1) - .5) * .02 } }) }
    if (R.lo && T - R.lo > 5) R.still = 1;
  }
  function ropeDraw() { if (!rope || !rope.p.length) return; const p = rope.p, w = Math.max(2, .019 * S), line = (dx, dy, st, lw) => { g.strokeStyle = st; g.lineWidth = lw; g.beginPath(); g.moveTo(X(p[0][0]) + dx, Y(p[0][1]) + dy); for (let i = 1; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; g.quadraticCurveTo(X(a[0]) + dx, Y(a[1]) + dy, X((a[0] + b[0]) / 2) + dx, Y((a[1] + b[1]) / 2) + dy) } const e = p[p.length - 1]; g.lineTo(X(e[0]) + dx, Y(e[1]) + dy); g.stroke() }; g.lineCap = g.lineJoin = 'round'; line(.03 * S, .045 * S, 'rgba(22,24,42,.30)', w * 1.3); line(0, 0, 'rgb(60,53,47)', w * 1.35); line(-w * .12, -w * .1, 'rgb(134,119,96)', w * .75) }
  /* --- the shaking: one knock, then long rolling waves that die away, never a jitter; the stones: they fall, strike a ledge, lose speed, break and bound off */
  const quake = (dur, a) => sh.push({ t: T, dur, a });
  o.shake = () => { let x = 0, y = 0; for (const q of sh) { const u = T - q.t; if (u < 0 || u > q.dur) continue; const e = q.a * Math.pow(1 - u / q.dur, 1.2) * Math.min(1, u * 8) * S / 150, k = 2 * Math.exp(-u * 4); x += e * (Math.sin(u * 21) + .6 * Math.sin(u * 34 + 1) + k * Math.sin(u * 46)); y += e * (.8 * Math.sin(u * 25 + 2) + .6 * Math.sin(u * 39) + k * Math.sin(u * 52 + 1)) } return [x, y] };
  function rain(n, dur, cx, gap, shelter) { for (let i = 0; i < n; i++) spawn.push([T + .25 + Math.random() * dur, cx, gap, shelter]) }
  function drop(cx, gap, shelter) { const big = Math.random() < .4, brow = shelter && Math.random() < .35, x = brow ? cx + (Math.random() - .5) * .9 : cx + (Math.random() < .5 ? -1 : 1) * (gap + Math.random() * 1.1), top = cam.y + H_() + .3; stones.push({ x, y: top, vx: (Math.random() - .5) * .3, vy: -1, r: big ? .12 + Math.random() * .11 : .035 + Math.random() * .05, a: Math.random() * 6.3, w: (Math.random() - .5) * 8, k: Math.floor(Math.random() * 9), hit: brow ? BROW : top - 1 - Math.random() * (2 * H_() - 1.6), away: brow ? Math.sign(x - cx) || 1 : 0 }) }
  const H_ = () => canvasH() / 2 / S, canvasH = () => innerHeight;
  function stonesTick(dt) {
    spawn = spawn.filter(q => { if (T < q[0]) return true; drop(q[1], q[2], q[3]); return false }); const more = [];
    for (const s of stones) { s.vy -= 7 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.a += s.w * dt; if (s.hit !== null && s.y < s.hit) { puffs.push({ x: s.x, y: s.hit, r: s.r, t: T }); if (s.r > .08) crack(cl(s.r * 5)); s.y = s.hit; s.hit = null; s.vy *= -(.22 + Math.random() * .16); s.vx = s.away ? s.away * (.8 + Math.random() * .7) : (Math.random() - .5) * 1.6; s.w *= -1.4; if (s.r > .06) { for (let i = 0; i < 3; i++) more.push({ x: s.x, y: s.y, vx: s.vx + (Math.random() - .5) * 1.4, vy: s.vy * (.5 + Math.random() * .8), r: s.r * (.18 + Math.random() * .22), a: Math.random() * 6, w: (Math.random() - .5) * 14, k: (s.k + i + 1) % 9, hit: null }); s.r *= .8 } } }
    stones = stones.concat(more).filter(s => s.y > cam.y - H_() - .6); puffs = puffs.filter(p => T - p.t < .75);
  }
  const DUST = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'); for (let i = 0; i < 90; i++) { const x = rnd(i) * 256, y = rnd(i + 91) * 256, r = 24 + 50 * rnd(i + 200), a = .05 + .10 * rnd(i + 300); for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) { if (x + dx + r < 0 || x + dx - r > 256 || y + dy + r < 0 || y + dy - r > 256) continue; const e = q.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); e.addColorStop(0, 'rgba(150,143,137,' + a + ')'); e.addColorStop(1, 'rgba(150,143,137,0)'); q.fillStyle = e; q.fillRect(0, 0, 256, 256) } } return c })();
  function dustDraw(a) { if (a < .01) return; g.save(); g.globalAlpha = cl(a * .45); g.fillStyle = 'rgb(118,112,107)'; g.fillRect(0, 0, W, canvasH()); g.globalAlpha = cl(a); for (const [z, vx, vy] of [[3.2, 14, 26], [5, -9, 40]]) { const w = 256 * z, ox = (T * vx * 3 % w + w) % w, oy = (T * vy * 3 % w + w) % w; for (let x = -ox; x < W; x += w) for (let y = -oy; y < canvasH(); y += w) g.drawImage(DUST, x, y, w, w) } g.restore() }
  /* --- the turns of the story */
  o.begin = () => { clear(); if (FREE) return; o.lock = 1; say(''); P = { x: 1.6, y: .92, s: -1, q: [idle()], a: 1 }; rope = { p: [], L: 1, lo: 0, up: 0 }; post('start'); after(EMB && parent !== window ? 40 : 1.8, () => { if (!did.go) go() }) };
  function go() { did.go = 1; const L = M.look, n = L.f.length - 1; P.q = [mv('ptwist', 25), Object.assign(mv('look', 20, n, L.turn), { then: () => { P.q = [mv('look', 10, 0, L.turn - 1, 1)]; o.lock = 0; post('led'); live(); hint() } })] }
  o.move = p => { if (P && !did.on && p.b === N.foot) { did.on = 1; P.q = [mv('look', 26, M.look.turn), mv('ptwist', 17), mv('phigh', 17)] } };
  o.arrive = () => {
    if (FREE) return false; if (o.lock) return true; const n = N[at];
    if (at === '1,0' && !did.q1) { did.q1 = 1; first(); return true }
    if (at === '0,6' && !did.q2) { did.q2 = 1; great(); return true }
    if (at === '2,5' && !did.stir) { did.stir = 1; quake(2.6, 1.6); rumble(2.2, .5); rain(4, 1.2, n.x, .8) }
    if (n.top && !did.top) { did.top = 1; o.lock = 1; say(''); if (goat) goat.leap = T + .5; after(2.6, () => post('done')); return true }
    if (at === 'ledge 2,3' && !did.pin) { did.pin = 1; post('hard'); pin = { x: 3.60, y: 8.62, t: T, gone: 0 }; after(4, () => { if (pin && !pin.gone && at === 'ledge 2,3' && !run) say('Something old is stuck in the crack. Touch it.') }) }
    return false };
  function first() { o.lock = 1; say(''); after(.7, () => { post('quake'); quake(5, 5); rumble(3.4); rain(15, 3, 1.5, .75); did.gloom = 1; P.q = [mv('phigh', 34), mv('ptwist', 34), mv('phigh', 34)]; P.flee = T }); after(1.7, () => { rope.up = T }); after(2.3, () => { rope.lo = T }); after(7, () => { P = null; o.lock = 0; live(); hint(); say('The professor is gone. Find your own way up.') }) }
  function great() { o.only = '0,7'; live(); say('The mountain is shaking! Touch the dark cleft.'); post('hush'); post('quake'); quake(60, 4); rumble(4); did.big = T; for (let i = 1; i < 6; i++) after(i * 2.6, () => { if (!H || H.t < 5) rumble(3.4) }); rain(26, 9, 0, .95, 1); after(8, () => { if (!run && !hold && o.only) window.setTimeout(() => { const u = ways()[0]; if (u && !run && !hold) goWay(u) }, 0) }) }
  /* the cleft, by its clock: the quarter turn, he settles and his head sinks, he rests; at 8.6 he lifts his head; from 11.1 he turns back the way he came. Over the first and last instant, and where the lifted head meets the turn back, one picture melts into the next (melt) */
  function hideAt() { const t = H.t, h = M.hide, L = h.f.length - 1; if (t < .13 || t > 12.87) return -1; if (t < .25) return 0; if (t < 1.55) return Math.min(h.sit, Math.floor((t - .25) * 24)); if (t < 3.3) return Math.min(h.rest - 1, h.sit + Math.floor((t - 1.55) * 12)); if (t < 8.6) { const n = h.lift - 1 - h.rest, k = Math.floor((t - 3.3) * 3) % (2 * n); return h.rest + (k > n ? 2 * n - k : k) } if (t < 11.1) return Math.min(L, h.lift + Math.floor((t - 8.6) * 12)); return Math.max(0, h.sit + 12 - Math.floor((t - 11.1) * 26)) }
  const shade = () => !H ? 0 : .20 * sm((H.t - 1) / 1.4) * (1 - sm((H.t - 10.9) / 1.2)) * (1 - .45 * lit);
  const melt = () => H.t < .25 ? (H.t - .13) / .12 : H.t > 12.75 ? (12.87 - H.t) / .12 : 1;
  o.cam = () => { if (!H && P && W > innerHeight) { const z = Math.min(.8, innerHeight / 6.3 / S0), b = body().y; return look && !o.lock ? null : [1.6, b - .9 + innerHeight / 2 / (S0 * z), z] } if (!H) return null; const z = sm((H.t - 1) / 5) * (1 - sm((H.t - 12) / 1.2)); return H.t > 13 ? null : [HX, 11.95 + .1 * z, .92 + .43 * z] };
  o.tick = (dt, t) => {
    dt = cl(dt / 1000, 0, .06); T += dt; for (const w of wait.splice(0)) if (T >= w[0]) w[1](); else wait.push(w); profTick(dt); if (P && P.flee) P.a = 1 - sm((profPose().y - 4.25) / .55); ropeTick(dt); stonesTick(dt);
    if (o.only && hold) { o.only = null; o.lock = 1; H = { t: 0 }; say('') }
    if (H) { const a = H.t; if (strip('hide', Math.max(0, hideAt()))) H.t += dt; const h = M.hide, k = h.f[Math.max(0, hideAt())][6], back = h.f[h.sit + 12][6]; need('hide', k); need('hide', k + 1); if (H.t > 8 && H.t < 12.8) for (let n = back; n >= 0; n--) need('hide', n); o.hide = H.t >= .25 && H.t <= 12.75 ? 1 : 0; if (a < 5.2 && H.t >= 5.2) { for (const q of sh) if (q.dur > 50) { q.t = T - 0; q.dur = 1.8; q.a = 2.4 } spawn = [] } if (a < 13 && H.t >= 13) { o.lock = 0; live(); say('It is quiet now. Climb on.') } if (H.t > 16) H = null }
    const y = body().y, want = did.big && !did.calm ? .92 : did.calm ? .30 - .2 * cl((y - 10.6) / 3.5) : did.gloom ? .20 + .40 * cl(y / 10.6) : 0; if (H && H.t > 8.2 && !did.calm) { did.calm = 1; post('calm') } gl += (want - gl) * (1 - Math.exp(-dt * (did.calm ? .55 : .7)));
    lit += ((H && H.t > 8.4 || did.calm ? 1 : 0) - lit) * (1 - Math.exp(-dt * .9)); let d = 0; if (P && P.flee) d = .30 * sm((T - P.flee) * 2); else if (did.q1 && !did.big && T - (o.t1 || (o.t1 = T)) < 3) d = .30 * (1 - (T - o.t1) / 3); if (did.big && !did.calm) d = Math.max(d, .22 * sm((T - did.big) / 1.5) * (H ? 1 - sm((H.t - 4.5) / 3) : 1)); if (H) d = Math.max(d, .45 * sm(1 - Math.abs(H.t - .3) / .6)); dust = d;
    if (!goat && !FREE && y > 8 && !did.goat) { did.goat = 1; const A = f => fetch('assets/climb/' + f + '?v=2').then(r => r.blob()).then(unpack); Promise.all([A('goat-idle.webp'), A('goat-leap.webp')]).then(p => { goat = { a: p[0], b: p[1], leap: did.top ? T + .5 : 0 } }).catch(() => {}) } };
  o.behind = t => { ropeDraw(); if (P && P.a > .01) { const p = profPose(); figure(p.m, p.i, P.x, P.y, P.s, P.a) } if (goat) goatDraw() };
  function goatDraw() { const u = goat.leap ? (T - goat.leap) / 1.1 : -1; if (u > 1) return; if (u < 0) { const f = Math.floor(T * 8) % 64, h = .82 * S; g.drawImage(goat.a, f % 8 * 280, Math.floor(f / 8) * 280, 280, 280, X(1.9) - h / 2, Y(16.95) - h * .95, h, h) } else { const h = .72 * S, w = h * goat.b.width / goat.b.height; g.save(); g.globalAlpha = 1 - sm((u - .6) / .4); g.drawImage(goat.b, X(1.9 + 1.7 * u) - w / 2, Y(16.95 + .45 * Math.sin(Math.min(1, u * 1.15) * Math.PI) + .3 * u) - h * .8, w, h); g.restore() } }
  let pinPic = null; if (!FREE) { pinPic = new Image(); pinPic.src = 'assets/climb/pin-crack.webp?v=1' }
  function pinDraw(t) { if (!pinPic.naturalWidth) return; const h = .42 * S, w = h * pinPic.naturalWidth / pinPic.naturalHeight, x = X(pin.x), y = Y(pin.y); g.save(); g.translate(x, y); g.rotate(-1.25); g.drawImage(pinPic, -w / 2, -h * .62, w, h); g.restore() }
  o.front = t => { if (pin && !pin.gone) pinDraw(t);
    const HH = canvasH(); if (H && hideAt() >= 0) { figure('hide', hideAt(), HX, HY, 1, melt()); if (H.t >= 11.1 && H.t < 11.3) figure('hide', M.hide.f.length - 1, HX, HY, 1, 1 - (H.t - 11.1) / .2); const x = X(HX), y = Y(CH), r = .95 * S, e = g.createRadialGradient(x, y, 0, x, y, r); const a = (.34 - .20 * lit) * melt(); e.addColorStop(0, 'rgba(12,12,18,' + a + ')'); e.addColorStop(.6, 'rgba(12,12,18,' + a * .8 + ')'); e.addColorStop(1, 'rgba(12,12,18,0)'); g.fillStyle = e; g.fillRect(x - r, y - r, 2 * r, 2 * r) }
    for (const p of puffs) { const u = (T - p.t) / .75, r = (p.r * 2 + .5 * u * (.4 + p.r * 4)) * S, x = X(p.x), y = Y(p.y + .1 * u), e = g.createRadialGradient(x, y, 0, x, y, r); e.addColorStop(0, 'rgba(178,170,162,' + .45 * Math.pow(1 - u, 1.5) * Math.min(1, p.r * 12) + ')'); e.addColorStop(1, 'rgba(178,170,162,0)'); g.fillStyle = e; g.fillRect(x - r, y - r, 2 * r, 2 * r) }
    for (const s of stones) { const r = Math.max(1.5, s.r * S); g.save(); g.translate(X(s.x), Y(s.y)); g.rotate(s.a); g.drawImage(img.stones, s.k * 96, 0, 96, 96, -r, -r, 2 * r, 2 * r); g.restore() }
    if (P && P.flee) { const u = T - P.flee, a = sm((P.y - 3.0) / .9) * (1 - sm((u - 5.4) / .9)); for (let i = 0; i < 7; i++) { const x = X(1.55 + (rnd(i + 5) - .5) * 1.5), y = Y(6.1 + (rnd(i + 15) - .5) * 2.3 - .12 * u), r = (.75 + .45 * rnd(i + 25)) * S * (.7 + .3 * a), e = g.createRadialGradient(x, y, 0, x, y, r); e.addColorStop(0, 'rgba(132,126,122,' + .62 * a + ')'); e.addColorStop(.5, 'rgba(132,126,122,' + .36 * a + ')'); e.addColorStop(1, 'rgba(132,126,122,0)'); g.fillStyle = e; g.fillRect(x - r, y - r, 2 * r, 2 * r) } }
    dustDraw(dust);
    if (gl > .01) { const b = body(), x = X(H ? HX : b.x), y = Y(H ? CH : b.y + 1.1), R = Math.min(W, HH * .62) * (did.big && !did.calm ? .46 : .62), e = g.createRadialGradient(x, y, R * .3, x, y, R * 1.6); e.addColorStop(0, 'rgba(11,14,28,' + gl * .16 + ')'); e.addColorStop(.45, 'rgba(11,14,28,' + gl * .40 + ')'); e.addColorStop(1, 'rgba(11,14,28,' + gl * .62 + ')'); g.fillStyle = e; g.fillRect(0, 0, W, HH);
      /* the storm's dark comes down from above, cooler and heavier there (build 1137) */
      const q = g.createLinearGradient(0, 0, 0, HH * .72); q.addColorStop(0, 'rgba(8,11,30,' + gl * .60 + ')'); q.addColorStop(.35, 'rgba(8,11,30,' + gl * .30 + ')'); q.addColorStop(.7, 'rgba(8,11,30,' + gl * .06 + ')'); q.addColorStop(1, 'rgba(8,11,30,0)'); g.fillStyle = q; g.fillRect(0, 0, W, HH) }
    if (lit > .01 && H) { const x = X(.22), y = Y(12.75), r = 1.15 * S, a = lit * (1 - sm((H.t - 13) / 3)), e = g.createRadialGradient(x, y, 0, x, y, r); g.save(); g.globalCompositeOperation = 'lighter'; e.addColorStop(0, 'rgba(120,102,76,' + .55 * a + ')'); e.addColorStop(1, 'rgba(120,102,76,0)'); g.fillStyle = e; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore() }
    if (pin && !pin.gone && T - pin.t > 3.5) { const x = X(pin.x), y = Y(pin.y), r = (.20 + .03 * Math.sin(t * .006)) * S, e = g.createRadialGradient(x, y, 0, x, y, r); e.addColorStop(0, 'rgba(255,236,190,.42)'); e.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = e; g.fillRect(x - r, y - r, 2 * r, 2 * r) } };
  o.tap = (px, py) => { if (!pin || pin.gone || run || T - pin.t < 1 || Math.hypot(px - X(pin.x), py - Y(pin.y)) > 40) return false; pin.gone = 1; post('pin'); if (ac) for (const [f, d] of [[2400, .18], [3100, .12]]) { const s = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime; s.frequency.value = f; v.gain.setValueAtTime(.06, t); v.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(v); v.connect(ac.destination); s.start(); s.stop(t + d) } say(''); return true };
  o.feet = () => H ? HY : body().y; o.reset = () => { delete o.t1; o.begin() }; o.dbg = () => ({ T, H: H && H.t, gl, lit, P: P && [P.x, P.y, P.a], did, stones: stones.length }); return o;
})();
const goWay = u => go(u);
fetch(url('moves.json')).then(r => r.json()).then(async j => { M = null; await Promise.all(WALLS.concat('tuft', 'stones').map(load)); const dp = await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = url('depth.png') });
  W3.lost = () => WALLS.map(load); W3.make(WALLS.map(k => img[k]), dp, MAP.WALL); if (W3.on && W3.use) for (const k of WALLS) { if (img[k].close) img[k].close(); img[k] = null }
  M = j; build(); need('twist', 0); need('mantle', M.mantle.n - 1); need('on', 0); if (!FREE) { need('look', 0); need('pidle', 0) } for (const m of ['on', 'high', 'ptwist', 'look', 'phigh', 'pidle', 'twist', 'cross', 'swing'].concat(Object.keys(M))) for (let n = 0; n < M[m].n; n++) { const k = pk(m, n); if (!SQ.includes(k)) SQ.push(k) }
  const t1 = performance.now(); while (!strip('mantle', M.mantle.f.length - 1) || !FREE && !strip('pidle', 0)) { await new Promise(r => setTimeout(r, 60)); if (performance.now() - t1 > 20000) throw 0 }
  live(); hint(); story.begin(); { const v = document.getElementById('veil'); v.style.opacity = 0; setTimeout(() => v.remove(), 900) }
  window.MZ = { N, holds, came, story, PK, at: () => at, busy: () => !!run, held: () => !!hold, wait: v => { rest = v }, X, Y, mark, ways, jump: k => { at = k; hist = []; hold = null; live() }, look: (x, y, z) => { look = { x, y } }, zoom: z => { S0 *= z }, mb: () => { let s = 0; for (const k in PK) if (PK[k].bm) s += PK[k].bm.width * PK[k].bm.height * 4; for (const k in img) if (img[k]) s += img[k].width * img[k].height * 4; return s / 1e6 } };
}).catch(() => { say('It could not load.'); document.getElementById('veil').style.opacity = 0; if (EMB) setTimeout(() => post('done'), 2500) });
requestAnimationFrame(frame);
}
