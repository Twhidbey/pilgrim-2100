// THE KEY MOMENTS OF EACH LEVEL (object MO, build 663; art direction chat; owner: "using the menu to move between parts
// of level is clunky"). One list for the whole game: the contents page in a level (keepsakes.js) shows the current
// level's moments as chapter lines and goes to one at a touch; the editor's jump list (editor.js) uses the same list.
//   MO.POINTS      [level, name, [[editor's name, test, the child's short name] ...]]
//   MO.jumpTo(i, j, done)   begins level POINTS[i] again and fast-forwards silently, as the play-through test plays
//                  (holds to walk, passes lines, does every act, picks the way on), until moment j's test is true
//   MO.reached(lv) how far the child has been in that level on this device (kept in localStorage 'pp-seen')
//   MO.here()      the moment he is at now in the current level
// A moment is listed for the child only once reached, so nothing is given away. Add a level's moments here when a
// level is built or its phases change.
const MO = (() => {
  const lvl = () => levelNo();      // build 229: the engine works it out in one place (levelNo in index.html)
  const text = () => { const d = document.getElementById('dlg'); return d.classList.contains('on') && !d.classList.contains('hint') ? d.querySelector('.t').textContent : ''; };
  const said = (a, i = 0) => () => { const t = text(), w = a && a[i] && a[i][1]; return !!(t && w && t.slice(0, 24) === w.slice(0, 24)); };
  const P3 = (...ps) => () => ps.includes(HL.peek().ph), P2 = (...ps) => () => ps.includes(SL.peek().ph), P5 = (...ps) => () => ps.includes(CR.peek().ph), R4 = id => () => RM.peek().room === id;
  const END = () => G.state === 'end';
  const L3P = ph => () => typeof L3 !== 'undefined' && L3.on && L3.peek().ph === ph;
  const L3R = place => () => typeof L3 !== 'undefined' && L3.on && L3.peek().ph.startsWith(place + ':');      // on the ride, in that stretch      // build 326: the 2100 Level 3's phases (place:phase)
  const L4P = f => () => { const s = typeof L4 !== 'undefined' && L4.on && L4.dbg(); return !!(s && f(s)); };
  const POINTS = [
    [1, 'The city', [['The start: he wakes', null, 'He wakes'], ['Phillip under the highway', said(typeof EVAN !== 'undefined' && EVAN), 'Phillip'], ['The onlookers (the run)', said(typeof WATCH !== 'undefined' && WATCH), 'The onlookers'], ['The two men in the port', said(typeof FRIENDS !== 'undefined' && FRIENDS), 'The two men'], ['The choice', () => G.state === 'choice' && P.x > RUN_END, 'The choice'], ['After the two men (the tank)', () => G.neigh && G.alone && G.state === 'play', 'After the two men'],      /* build 188 (owner: "the jump to the choice take me back to phillip instead of two guys, can you add jump to right after 2 guys"): the choice is the two men's (it matched Phillip's first); then just after they are done */ ['The barricade', () => typeof GATE_STOP !== 'undefined' && P.x > GATE_STOP - 80 && (G.state === 'dialog' || G.state === 'choice'), 'The barricade'], ['The end card', END]]],
    [2, 'The fields', [['The start: the fields', null, 'The fields'], ['The second drone', null, 'The second drone', () => SL.jumpDrone2()], ['Into the flood', P2('fall'), 'The flood'], ['The young man turns back, the choice', P2('pli'), 'Turning back'], ['Swimming alone', P2('wade'), 'Swimming alone'], ['Out in the middle', P2('stuck'), 'Out in the middle'], ['Help comes in his boat', P2('help'), 'Help'], ['The heron, on the ride', () => SL.on && SL.peek().ph === 'ferry' && SL.peek().x > 330, 'The heron'], ['Hauled out; the history', P2('drawn', 'hist'), 'Hauled out'], ['Looking back', P2('look'), 'Looking back'], ['"Go on your way"', P2('onway', 'on'), 'On his way'], ['The end card', END]]],
    [3, 'The mountain', [['The start: the road east', null, 'The road east'], ['The stranger', L3P('road:meet'), 'The stranger'], ['The climb', L3P('climb'), 'The climb', () => L3.jumpClimb()], ['Keeping to the road', L3P('road:road'), 'The road'], ['Phillip further on', L3P('road:kept'), 'Phillip'], ['The monastery', () => typeof L3 !== 'undefined' && L3.on && L3.peek().ph.startsWith('south:'), 'The monastery', () => L3.jumpMon(1650)], ['The ride: the switchbacks', L3R('d2'), 'The ride', () => L3.jumpRide('d2', 260)], ['The ride: half way down', () => typeof L3 !== 'undefined' && L3.on && L3.peek().ph.startsWith('d2:') && P.x > 48000, 'Half way down', () => L3.jumpRide('d2', 48300)], ['The ride: the last stretch', L3R('down'), 'The last stretch', () => L3.jumpRide('down', 300)], ['The end card', END]]],      // build 326: the 2100 Level 3 (level3.js); a jump plays the way on (the road's moments); the ride's moments jump straight onto the bicycle (their 4th item, owner Dec 10: "can we make links for bike ride in jump to menu")
    [4, 'The gate', [['The start: the wood', null, 'The wood'], ['The searchlight', L4P(s => !s.inside && s.heliOn), 'The searchlight', () => L4.jump('light')], ['The hill', L4P(s => !s.inside && P.x > 3700), 'The hill', () => L4.jump('hill')], ['The door', L4P(s => !s.inside && s.door.ph !== 'none'), 'The door', () => L4.jump('door')], ['The keeper', L4P(s => s.inside && s.inside.room), 'The keeper', () => L4.jump('room')], ['The tower', L4P(s => s.inside && !s.inside.room && s.inside.ph !== 'power'), 'The tower', () => L4.jump('tower')], ['The power room', L4P(s => s.inside && s.inside.ph === 'power'), 'The power room', () => L4.jump('power')], ['The end card', END]]]];
  // how far he has been, per level, kept on the device
  const seen = (() => { try { return JSON.parse(localStorage.getItem('pp-seen') || '{}') || {}; } catch (e) { return {}; } })();
  const keep = () => { try { localStorage.setItem('pp-seen', JSON.stringify(seen)); } catch (e) {} };
  let cur = 0, curLv = 0, busy = false;
  // watch the level as it is played: note the latest moment whose test is true
  setInterval(() => {
    if (busy || typeof G === 'undefined' || G.state === 'title' || (typeof KS !== 'undefined' && KS.paused)) return;
    const lv = lvl(); if (!POINTS[lv - 1]) return; const ps = POINTS[lv - 1][2];      // build 229: a level that plugs in may have no moments listed yet
    if (lv !== curLv) { curLv = lv; cur = 0; }
    for (let j = ps.length - 2; j > 0; j--) { let ok = false; try { ok = ps[j][1] && ps[j][1](); } catch (e) {}
      if (ok) { cur = j; if (!(seen[lv] >= j)) { seen[lv] = j; keep(); } break; } }
  }, 300);
  const quiet = on => { try { if (typeof AC !== 'undefined' && AC && MASTER) { MASTER.gain.cancelScheduledValues(AC.currentTime); MASTER.gain.setTargetAtTime(on || muted ? 0 : 1, AC.currentTime, on ? .005 : .25); } } catch (e) {} };
  function begin(lv) { if (G.state === 'title' && typeof openBook === 'function') openBook(); hush(); dlg.className = ''; choiceEl.className = ''; document.body.classList.remove('talking', 'capped', 'slough');
    G.capQ.length = 0; G.cap = 0; G.hint = null; G.act = null; G.ring = null; G.state = 'wait'; document.getElementById('endc').className = 'card';
    if (lv === 5) go5(); else if (lv === 4) go4(); else if (lv === 3) go3(); else if (lv === 2) go2(); else { if (typeof QUICK !== 'undefined') QUICK = true; start(); } cur = 0; curLv = lv; }      // build 110: no dream or waking on a jump
  // one tick of play as the play-through test plays it
  function tick() { if (G.state === 'choice') pick(false); keys.r = G.state === 'play'; if (typeof SL !== 'undefined' && SL.on && SL.diving && SL.diving()) SL.tapField();      /* build 641: a jump through Level 2's drone fields drops him flat as each drone dives (the first waits for that tap: every jump past it stalled there) */
    if (G.state === 'dialog') { if (G.act === 'gate' || G.act === 'walkon' || (RM.on && RM.HOLDS.includes(G.act))) keys.push = true; else if (G.act === 'hand') SL.grip(); else if (G.act === 'light') lightTouched(); else if (CR.on && G.act) CR.key(); else if (RM.on && G.act) RM.key(); else if (HL.on && G.act) HL.key(); else if (!G.act) next(true); }
    update(); }
  function settle() { keys.r = keys.push = false; downs.clear(); G.calm = G.t; G.guard = 0; dlg.classList.remove('wait'); }
  let busyEl = null, hold = false;
  function jumpTo(i, j, done) {
    if (busy || (typeof KS !== 'undefined' && KS.paused)) return false; busy = true; quiet(true);
    if (!busyEl) { busyEl = document.createElement('div'); busyEl.id = 'mobusy'; busyEl.textContent = '';
      busyEl.style.cssText = "position:fixed;inset:0;z-index:61;display:none;background:#0f0f13;opacity:0;transition:opacity .2s ease"; document.body.appendChild(busyEl); }
    busyEl.style.display = 'block'; busyEl.style.transition = 'opacity .2s ease'; void busyEl.offsetWidth; busyEl.style.opacity = 1;      // build 110: a soft veil, no words
    const [lv, , ps] = POINTS[i], direct = ps[j][3]; let cond = ps[j][1]; begin(lv);      // a moment with a 4th item goes there directly once the level has begun
    const t0 = Date.now(), poll = setInterval(() => {
      if ((G.state === 'wait' || G.state === 'title') && Date.now() - t0 < 10000) return;
      if (lv === 1 && j >= 2 && typeof loadLate === 'function') loadLate(j === 2 ? NEIGH_X - 1200 : j <= 4 ? NEIGH_X : j === 5 ? [NEIGH_X, NEIGH_X + 600] : [NEIGH_X, NEIGH_X + 600, GATE]);      // build 192: a jump past Phillip fetches the level's second half first
      if (lv === 1 && j >= 3 && typeof OBS !== 'undefined' && Date.now() - t0 < 90000 && !(j <= 4 ? BMW.ready && YMW.ready && !PZ.friends : j === 5 ? !!TANK_IM && BMW.ready && YMW.ready && !PZ.friends && !PZ.tank : j === 6 ? !PZ.wall && !PZ.friends && !PZ.tank && CLB.ready && BMW.ready && YMW.ready : true)) return;      /* build 455 (owner: lag on jumps): each jump waits only for what its own scene needs (the two men; the tank; the wall), not the whole second half */      // build 188: the two men's pictures must be in, or a jump runs straight past where they stand
      clearInterval(poll);
      if (direct) { direct(); cond = null; }
      // a time limit, not a tick count: the house changes rooms on real timers, so while a room waits ('wait') the page is
      // let run a moment before ticking on
      const tStop = Date.now() + 90000; const run = () => { const tEnd = performance.now() + 250;      /* build 110: longer bursts (was 40 ms): the veil covers the picture, so a quicker jump */
        while (cond && !cond() && G.state !== 'end' && performance.now() < tEnd) { if (G.state === 'wait' && !G.waitFn) break; tick(); }      // build 110: a pause counted in game ticks (later(), G.waitFn) is ticked through, not waited out in real time
        if (cond && !cond() && G.state !== 'end' && Date.now() < tStop) return setTimeout(run, G.state === 'wait' && !G.waitFn ? 40 : 0);
        settle(); cur = j; hold = true; (typeof whenIdle === 'function' ? whenIdle() : Promise.resolve()).then(() => { hold = false; quiet(false); busyEl.style.transition = 'opacity .45s ease'; busyEl.style.opacity = 0; setTimeout(() => { if (!busy) busyEl.style.display = 'none'; }, 480); });      /* build 406: the jump's dark lifts only once the place's pictures are in */ busy = false;      /* build 653 (owner: "when i click link it's black for a while even while level is playing - can you make it so it doesn't play till everythign is loaded"): the game is held still and silent (hold) until the place's pictures are in, then the dark lifts and it plays */ if (done) done(); };
      run(); }, 50);
    return true;
  }
  return { POINTS, jumpTo, lvl, reached: lv => seen[lv] || 0, here: () => cur, get busy() { return busy; }, get hold() { return hold; } };
})();
