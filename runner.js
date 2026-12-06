// THE LEVEL RUNNER (toolkit step 2, build 233; the plan: https://claude.ai/artifact/RWhApQH5bSX4ZG8dCZFthe). A level written
// as a LAYOUT: a short file (lay-*.js) that only says what is in the level, read by this one runner, which plugs it into the
// engine (addLevel in index.html). The layout gives:
//   key, n, name          its address (?lay=key opens it), its number, its name
//   length, start         how long the road is and where he starts, in world units (the traveler is about 145 tall)
//   light                 { sky: [top, middle, horizon], ground, fig, glow }: the colours of the time of day; fig tints the
//                         people; glow: the far light just past the right edge (as in Level 1, never seen, only its glow)
//   layers                far to near: { kind: 'ridges', depth (0 far .. 1 near: how fast it slides), height, wide (how
//                         broad its hills), rough, seed, tone (0 the haze's colour .. 1 the ground's) }; 'mist': a band
//   ground                { surf: 'dirt' | 'grass' | 'stone' (his footsteps), road: true for a narrow straight road }
//   pieces                things placed on the road: { kind: 'post' | 'snag' | 'stone', x, ... } (scenery library, step 5)
//   events                in order along the road, each once: { at, hint } a side message; { at, cap: [[who, words]] }
//                         said as he walks; { at, say: [[who, words]] } he stops for it; { at, ask: { say, options: [
//                         { label, say, remember } ] } } a choice (two or three ways; remember keeps it on the device for
//                         later levels, localStorage 'pp-lay-<key>-<at>'); { at, end: { title, lines } } the end card
// Hold to walk; letting go he finishes his stride and stands (his own start and stop videos, as in Level 1). Nothing else
// moves on its own. Speakers: PG (the traveler) and any name; a line with no recording is silent and its words show.
const LAY = (() => {
  const all = {};
  // a seeded value noise along a line: the same hills every time, sampled at fixed places on the land (never from the screen)
  function line1d(seed, wide, rough) {
    const r = rng(seed), knots = [], at = i => (knots[i] ??= r());
    for (let i = 0; i < 4; i++) at(i);
    return u => { let v = 0, a = 1, w = wide, tot = 0;
      for (let o = 0; o < 3; o++) { const p = u / w + o * 37.1, i = Math.floor(p), f = p - i, s = f * f * (3 - 2 * f); v += a * lerp(at(Math.abs(i) * 3 + o), at(Math.abs(i + 1) * 3 + o), s); tot += a; a *= rough; w /= 2.3; }
      return v / tot; };
  }
  function layout(def) {
    const L = { n: def.n || 9, key: def.key, name: def.name || def.key, on: false, def, arranging: false, overlay: null };
    // THE OWNER'S ARRANGEMENT (build 235, arrange.js): in editor mode the owner moves the pieces and the events along the road;
    // it is kept on the device ('pp-arrange-<key>') and laid over the layout here, so the level plays as arranged.
    // L.orig keeps the layout as written, for Reset and for the text the owner copies back.
    L.orig = JSON.parse(JSON.stringify({ start: def.start, pieces: def.pieces || [], at: (def.events || []).map(e => e.at) }));
    try { const a = JSON.parse(localStorage.getItem('pp-arrange-' + def.key) || 'null');
      if (a && a.at && a.at.length === (def.events || []).length) { def.start = a.start; def.pieces = a.pieces; a.at.forEach((x, i) => { def.events[i] = { ...def.events[i], at0: def.events[i].at, at: x }; }); } } catch (err) {}
    const light = def.light, SKY = light.sky.map(hex), GRD = hex(light.ground), FIG = hex(light.fig || light.ground);
    const W = def.length, GYL = GY;      // the road's line on the screen, as in every level
    let cam = 0, done = new Set(), bakes = null, endT = 0;
    const camFor = x => clamp(x - VW * .36, 0, Math.max(0, W - VW));      // the returning frame: he walks at the left third
    // ---------- the scenery, baked once: each layer's outline sampled every 6 units of its own (parallax) space ----------
    function bake() {
      bakes = (def.layers || []).map(ly => {
        if (ly.kind !== 'ridges') return { ly };
        const span = (W - VW) * ly.depth + VW + 40, f = line1d(ly.seed || 1, ly.wide || 220, ly.rough ?? .45), pts = [];
        for (let u = -20; u <= span; u += 6) pts.push([u, GYL - (ly.lift || 0) - ly.height * (.35 + .65 * f(u + 500))]);
        return { ly, pts, col: mix(mix(SKY[1], SKY[2], .3), GRD, ly.tone ?? .4) };      // far layers go into the cool haze of the middle sky, near ones toward the ground
      });
    }
    // ---------- the traveler: Level 1's own walking core (walkTick in index.html), without Level 1's stops ----------
    function walk(dir, limit) {
      if (P.blend && ++P.blend.t >= P.blend.n) P.blend = null;
      if (dir) {
        if (P.stand) { if (pstOn() && P.stand.pf == null) P.sp = P.stand.st || 0; else P.anim = 1; P.stand = null; }
        P.face = dir; P.vx = dir * MAXV;
      } else if (!P.stand) {
        const f = pwFrame();
        if (P.sp != null || f === PST_JOIN) { P.stand = { t: 0, st: P.sp != null ? P.sp : PST_END }; P.sp = null; P.vx = 0; }
        else P.vx = P.face * MAXV;      // he finishes his stride first
      } else { P.vx = 0; if (P.stand.st > 0) P.stand.st = Math.max(0, P.stand.st - .4); P.stand.t += .4; }
      if (!P.vx) return;
      const nx = clamp(P.x + P.vx, 30, limit), moved = Math.abs(nx - P.x), f0 = pwFrame(); P.x = nx;
      if (P.sp != null) { P.sp += Math.max(moved, .25) / PW_STEP; if (P.sp >= PST_END) { P.anim = PST_JOIN + (P.sp - PST_END); P.sp = null; } }
      else { P.anim += Math.max(moved, .25) / PW_STEP; const f1 = pwFrame(); if (f1 !== f0 && PW_META.rest.includes(f1)) stepOn((def.ground || {}).surf || 'dirt', L1_STEP); }
      if (moved < .01 && nx >= limit) { P.vx = 0; }
    }
    // ---------- the events along the road ----------
    let evs = [];
    L.order = () => { evs = (def.events || []).map((e, i) => ({ ...e, i, at0: e.at0 ?? e.at })).sort((a, b) => a.at - b.at || a.i - b.i); };      // events happen in the order they lie along the road
    L.order();
    const nextEv = () => evs.find(e => !done.has(e.i));
    function fire(e) {
      done.add(e.i);
      if (e.hint) { hint('lay', e.hint); return; }
      if (e.cap) { caption(e.cap); return; }
      if (e.say) { talk(e.say, () => { G.state = 'play'; G.calm = 0; }); return; }
      if (e.ask) { const a = e.ask; L.asking = e; const go = () => offer('lay', ...a.options.map(o => o.label)); a.say ? talk(a.say, go) : go(); return; }
      if (e.end) finish(e.end);
    }
    function pick(home) {
      const e = L.asking; L.asking = null; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
      const i = home === true ? 0 : home === false ? 1 : 2, o = e.ask.options[i] || e.ask.options[0];
      if (o.remember) try { localStorage.setItem(`pp-lay-${def.key}-${e.at0}`, o.remember); } catch (err) {}
      if (o.say) talk(o.say, () => { G.state = 'play'; G.calm = 0; }); else { G.state = 'play'; G.calm = 0; }
    }
    function finish(end) {
      G.state = 'end'; G.ended = false; endT = G.t;
      const c = document.getElementById('endc'); c.querySelector('h1').textContent = end.title || L.name;
      const ps = c.querySelectorAll('p'); ps[0].textContent = (end.lines || [])[0] || ''; ps[1].textContent = (end.lines || [])[1] || '';
      document.getElementById('on2').style.display = 'none';
    }
    // ---------- start, tick, draw, touch ----------
    function go() {
      CR.on = false; CR.stop(); RM.on = false; RM.stop(); SL.on = false; SL.show = false; HL.on = false; HL.show = false; bookless(true);
      const t = document.getElementById('title'); t.style.opacity = 0; setTimeout(() => { t.style.display = 'none'; }, 900); start();
    }
    function start() {
      for (const m of PLUGS) m.on = false; CR.on = RM.on = SL.on = HL.on = false; SL.show = HL.show = false; L.on = true;
      if (!bakes) bake();
      document.getElementById('title').style.display = 'none'; document.getElementById('endc').className = 'card';
      document.body.classList.add('playing'); document.body.classList.remove('slough'); G.opening = null; hush();
      Object.assign(G, { t: 0, state: 'play', capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], ended: false, choiceKind: null });
      downs.clear(); keys.r = keys.push = false; G.calm = 0; done = new Set(); L.asking = null;
      Object.assign(P, { x: def.start || 120, face: 1, vx: 0, anim: 1, sp: null, stand: { t: QUIET[0], st: 0 }, blend: null, run: false, climb: null, crouch: null, turnV: null, weep: null });
      FIG_TINT = FIG; cam = camFor(P.x);
    }
    function update() {
      if (L.arranging) return;      // arranging (arrange.js): the world holds still
      const want = G.state === 'play' && (keys.r || held());
      if (want) clearHint('lay');
      const e = nextEv(), limit = e && e.at > P.x - 1 ? Math.min(W - 40, e.at) : W - 40;      // he cannot pass the next event until it has happened
      walk(want ? 1 : 0, limit);
      if (G.state === 'play' && e && P.x >= e.at - .5) fire(e);
      cam += (camFor(P.x) - cam) * .08;
    }
    function draw() {
      const c = ctx; c.setTransform(DPR, 0, 0, DPR, 0, 0);
      // the sky: three colours from the top down to the horizon
      const g = c.createLinearGradient(0, 0, 0, GYL); g.addColorStop(0, css(SKY[0])); g.addColorStop(.62, css(SKY[1])); g.addColorStop(1, css(SKY[2]));
      c.fillStyle = g; c.fillRect(0, 0, VW, VH);
      if (light.glow) {      // the far light just past the right edge: only its glow comes in (Level 1's rule)
        const r = c.createRadialGradient(VW + 60, GYL - 90, 0, VW + 60, GYL - 90, VW * .7); r.addColorStop(0, css(hex(light.glow), .55)); r.addColorStop(1, css(hex(light.glow), 0));
        c.fillStyle = r; c.fillRect(0, 0, VW, VH);
      }
      for (const b of bakes) {
        const ly = b.ly;
        if (ly.kind === 'mist') { const m = c.createLinearGradient(0, GYL - (ly.height || 90), 0, GYL); m.addColorStop(0, css(SKY[2], 0)); m.addColorStop(1, css(SKY[2], ly.alpha ?? .5)); c.fillStyle = m; c.fillRect(0, GYL - (ly.height || 90), VW, (ly.height || 90) + 2); continue; }
        const off = cam * ly.depth; c.fillStyle = css(b.col); c.beginPath(); c.moveTo(-2, GYL + 2);
        for (const [u, y] of b.pts) { const x = u - off; if (x < -12) continue; c.lineTo(x, y); if (x > VW + 12) break; }
        c.lineTo(VW + 2, GYL + 2); c.closePath(); c.fill();
      }
      // the ground and the road (a narrow straight band: the right way, rule 8)
      c.fillStyle = css(GRD); c.fillRect(0, GYL, VW, VH - GYL);
      if ((def.ground || {}).road) { c.fillStyle = css(mix(GRD, SKY[2], .22)); c.fillRect(0, GYL + 3, VW, 11); }
      for (const p of def.pieces || []) piece(c, p, p.x - cam);
      drawChristian(P.x - cam, GYL, P.face, 1);
      if (L.overlay) L.overlay(c, cam);
    }
    // a few plain things for the road (the scenery library grows in step 5); each in the ground's own dark tone
    function piece(c, p, x) {
      if (x < -200 || x > VW + 200) return;
      const dk = css(mix(GRD, [10, 12, 18], .45));
      c.fillStyle = dk; c.strokeStyle = dk;
      const lean = p.lean ? p.lean * Math.PI / 180 : 0;      // a lean turns the piece about its foot (build 235: any piece)
      if (lean) { c.save(); c.translate(x, GYL + 6); c.rotate(lean); c.translate(-x, -GYL - 6); }
      if (p.kind === 'post') c.fillRect(x - 3, GYL + 6 - (p.h || 62), 6, (p.h || 62));
      else if (p.kind === 'stone') { c.beginPath(); c.ellipse(x, GYL + 4, p.w || 26, (p.w || 26) * .45, 0, Math.PI, 0); c.fill(); }
      else if (p.kind === 'snag') {      // a dead tree, burned bare: a trunk and a few broken limbs, all leaning one way
        const h = p.h || 170, r = rng(p.seed || 5); c.lineCap = 'round';
        c.lineWidth = 7; c.beginPath(); c.moveTo(x, GYL + 6); c.quadraticCurveTo(x + 4, GYL - h * .5, x + 10, GYL - h); c.stroke();
        for (let k = 0; k < 4; k++) { const y0 = GYL - h * (.45 + .14 * k), dir = k % 2 ? -1 : 1, L2 = (20 + r() * 34) * (1 - k * .15);
          c.lineWidth = 3.4 - k * .5; c.beginPath(); c.moveTo(x + 2 + k * 2, y0); c.lineTo(x + 2 + k * 2 + dir * L2, y0 - L2 * (.5 + r() * .4)); c.stroke(); }
      }
      if (lean) c.restore();
    }
    function touch(sx, sy) {}      // things that answer a touch come with the play pieces (step 6)
    Object.assign(L, { go, start, update, draw, touch, pick, next: null, W, camFor });
    Object.defineProperty(L, 'cam', { get: () => cam, set: v => { cam = clamp(v, 0, Math.max(0, W - VW)); } });
    all[def.key] = L; return addLevel(L);
  }
  return { layout, all };
})();
