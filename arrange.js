// ARRANGE (toolkit step 2b, build 235; owner: "Both, but maybe start with your ideas but me options to move around things").
// In editor mode (?edit) on a level written as a layout (runner.js), an "Arrange" button stops the world and lets the owner:
//   drag a piece along the road; drag empty ground to scroll; tap a piece to make it bigger or smaller, lean it, or remove it;
//   add a post, a stone or a burned tree; drag the story's moments (the flags: lines, choices, the end) and his start.
// The arrangement is kept on this device ('pp-arrange-<key>', laid over the layout by runner.js on load) and "Copy" gives
// it as text for the owner to paste into the chat, so Claude writes it into the level's lay-*.js file. "Reset" goes back
// to the layout as written. "Done" plays the level again from his start.
const ARR = (() => {
  if (!ED.on) return { on: false };
  const st = document.createElement('style');
  st.textContent = `.arb{font:13px Georgia,serif;color:#f0d9a8;background:rgba(14,15,22,.78);border:1.5px solid rgba(232,194,124,.85);border-radius:14px;padding:5px 10px;min-height:32px;cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap}
.arb:active{background:rgba(232,194,124,.25)}
#arrgo{position:absolute;left:50%;top:13%;transform:translateX(-50%);z-index:31;display:none}
.arbar{position:absolute;left:50%;transform:translateX(-50%);display:none;gap:6px;z-index:32;flex-wrap:wrap;justify-content:center;width:96%}
#arrbar{bottom:3%}#arrsel{top:22%}
body.portrait #arrbar{bottom:auto;top:calc(100% + 14px)}body.portrait #arrsel{top:calc(100% + 112px)}body.portrait #arrgo{top:auto;bottom:calc(100% + 8px)}
body.arranging #dlg{visibility:hidden}
#arrcopy{position:fixed;inset:10% 8%;background:rgba(14,12,12,.96);border:1.5px solid rgba(232,194,124,.7);border-radius:12px;z-index:62;padding:12px;display:none;flex-direction:column;gap:8px;font:14px Georgia,serif;color:#f0d9a8}
#arrcopy textarea{flex:1;background:#151313;color:#f0d9a8;border:1px solid rgba(232,194,124,.4);font:12px monospace;padding:6px}`;
  document.head.appendChild(st);
  const stage = document.getElementById('stage');
  const mk = (txt, parent, fn) => { const b = document.createElement('button'); b.className = 'arb'; b.textContent = txt; parent.appendChild(b); b.addEventListener('pointerdown', e => e.stopPropagation()); b.onclick = e => { e.stopPropagation(); fn(); }; return b; };
  const bar = document.createElement('div'); bar.id = 'arrbar'; bar.className = 'arbar'; stage.appendChild(bar);
  const sel = document.createElement('div'); sel.id = 'arrsel'; sel.className = 'arbar'; stage.appendChild(sel);
  const goB = mk('✥ Arrange', stage, () => begin()); goB.id = 'arrgo';
  const box = document.createElement('div'); box.id = 'arrcopy'; box.innerHTML = '<div>Copy this and paste it to Claude in the chat:</div><textarea readonly></textarea>'; document.body.appendChild(box);
  mk('Close', box, () => { box.style.display = 'none'; });
  let L = null, pick = null, drag = null;
  const lvOn = () => { const m = newLevelOn(); return m && m.def && m.orig ? m : null; };
  // the arrangement as it now stands, and keeping it
  const now = () => ({ start: Math.round(L.def.start), pieces: L.def.pieces, at: L.def.events.map(e => Math.round(e.at)) });
  const save = () => { try { localStorage.setItem('pp-arrange-' + L.key, JSON.stringify(now())); } catch (e) {} L.order(); };
  // what is where on the screen
  const SIZE = { post: ['h', 62], stone: ['w', 26], snag: ['h', 170] };
  const extent = p => p.kind === 'stone' ? [(p.w || 26) + 6, (p.w || 26) * .5 + 10] : [p.kind === 'snag' ? 40 : 16, (p[SIZE[p.kind][0]] || SIZE[p.kind][1]) + 8];
  const flagY = i => 34 + (i % 4) * 26;
  const flagName = e => e.hint ? 'hint' : e.cap ? 'words' : e.say ? 'line' : e.ask ? 'choice' : e.end ? 'end' : '?';
  const flags = () => [{ k: 'start', x: L.def.start, y: flagY(0) - 0, label: '▶ start' }, ...L.def.events.map((e, i) => ({ k: i, x: e.at, y: flagY(i + 1), label: flagName(e) + ((e.say || e.cap || (e.ask && e.ask.say)) ? ': ' + ((e.say || e.cap || e.ask.say)[0][1]).slice(0, 18) : '') }))];
  function hit(sx, sy) {
    const cam = L.cam, wx = sx + cam;
    for (const f of flags()) { const x = f.x - cam, w = Math.max(40, f.label.length * 6.4 + 10); if (sx > x - 4 && sx < x + w && sy > f.y - 14 && sy < f.y + 8) return { flag: f }; }
    const ps = L.def.pieces;
    for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i], [ex, ey] = extent(p); if (Math.abs(wx - p.x) < ex && sy > GY + 8 - ey && sy < GY + 16) return { piece: p }; }
    return null;
  }
  // the overlay drawn over the level while arranging
  function overlay(c, cam) {
    c.save(); c.font = '12px Georgia, serif'; c.textBaseline = 'middle';
    for (const f of flags()) { const x = f.x - cam; if (x < -200 || x > VW + 20) continue;
      const w = Math.max(40, f.label.length * 6.4 + 10), on = drag && drag.flag && drag.flag.k === f.k;
      c.strokeStyle = 'rgba(232,194,124,.55)'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x, f.y + 8); c.lineTo(x, GY + 10); c.stroke(); c.setLineDash([]);
      c.fillStyle = on ? 'rgba(232,194,124,.9)' : 'rgba(14,15,22,.78)'; c.fillRect(x, f.y - 11, w, 20);
      c.fillStyle = on ? '#141016' : '#f0d9a8'; c.fillText(f.label, x + 5, f.y); }
    if (pick) { const [ex, ey] = extent(pick), x = pick.x - cam; c.strokeStyle = '#f0d9a8'; c.lineWidth = 1.5; c.strokeRect(x - ex, GY + 10 - ey, ex * 2, ey + 4); }
    c.restore();
  }
  function showSel() {
    sel.innerHTML = ''; sel.style.display = pick ? 'flex' : 'none'; if (!pick) return;
    const [k] = SIZE[pick.kind], grow = f => { pick[k] = Math.round((pick[k] || SIZE[pick.kind][1]) * f); save(); };
    mk('Bigger', sel, () => grow(1.15)); mk('Smaller', sel, () => grow(1 / 1.15));
    mk('Lean ◂', sel, () => { pick.lean = (pick.lean || 0) - 4; save(); }); mk('Lean ▸', sel, () => { pick.lean = (pick.lean || 0) + 4; save(); });
    mk('Remove', sel, () => { L.def.pieces.splice(L.def.pieces.indexOf(pick), 1); pick = null; save(); showSel(); });
  }
  const add = kind => { const p = { kind, x: Math.round(L.cam + VW * .55) }; if (kind === 'snag') p.seed = 1 + Math.floor(Math.random() * 20); L.def.pieces.push(p); pick = p; save(); showSel(); };
  mk('+ Post', bar, () => add('post')); mk('+ Stone', bar, () => add('stone')); mk('+ Burned tree', bar, () => add('snag'));
  mk('Copy', bar, () => copy()); mk('Reset', bar, () => reset()); mk('Done', bar, () => end());
  function begin() {
    L = lvOn(); if (!L || G.state === 'end') return;
    if (!L.def.pieces) L.def.pieces = [];
    L.arranging = true; L.overlay = overlay; downs.clear(); keys.r = false; pick = null;
    goB.style.display = 'none'; bar.style.display = 'flex'; showSel(); document.body.classList.add('arranging');
  }
  function end() {
    L.arranging = false; L.overlay = null; pick = null; drag = null; bar.style.display = 'none'; showSel(); document.body.classList.remove('arranging'); L.start();
  }
  function reset() {
    if (!confirm('Put everything back as the level was written?')) return;
    const o = JSON.parse(JSON.stringify(L.orig)); L.def.start = o.start; L.def.pieces = o.pieces; L.def.events.forEach((e, i) => { e.at = o.at[i]; });
    try { localStorage.removeItem('pp-arrange-' + L.key); } catch (e) {} pick = null; L.order(); showSel();
  }
  function copy() {
    const a = now(), lines = [`ARRANGEMENT for lay-${L.key}.js (from the editor)`, `start: ${a.start},`, 'pieces: ['];
    for (const p of a.pieces) lines.push('  { ' + Object.entries(p).map(([k, v]) => `${k}: ${typeof v === 'string' ? `'${v}'` : v}`).join(', ') + ' },');
    lines.push('],', 'events at (in the order written): ' + L.def.events.map((e, i) => `${flagName(e)} ${a.at[i]}`).join(', '));
    const t = lines.join('\n'), ta = box.querySelector('textarea'); ta.value = t; box.style.display = 'flex'; ta.focus(); ta.select();
    try { navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}); } catch (e) {}
  }
  // touches while arranging: taken before the game sees them (capture), so he never walks
  stage.addEventListener('pointerdown', e => {
    if (!L || !L.arranging || e.target.closest('button')) return;
    e.preventDefault(); e.stopPropagation();
    const [sx, sy] = scenePt(e), h = hit(sx, sy);
    drag = { id: e.pointerId, x0: sx, y0: sy, cam0: L.cam, moved: false, ...(h || {}) };
    if (h && h.piece) drag.dx = h.piece.x - (sx + L.cam);
    if (h && h.flag) drag.dx = h.flag.x - (sx + L.cam);
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  }, true);
  stage.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const [sx, sy] = scenePt(e); if (Math.hypot(sx - drag.x0, sy - drag.y0) > 6) drag.moved = true; if (!drag.moved) return;
    const wx = clamp(Math.round(sx + L.cam + (drag.dx || 0)), 0, L.W);
    if (drag.piece) drag.piece.x = wx;
    else if (drag.flag) { if (drag.flag.k === 'start') L.def.start = clamp(wx, 30, L.W - 60); else L.def.events[drag.flag.k].at = wx; }
    else L.cam = drag.cam0 - (sx - drag.x0);
    if (sx < 40 && (drag.piece || drag.flag)) L.cam -= 6; if (sx > VW - 40 && (drag.piece || drag.flag)) L.cam += 6;      // near an edge it scrolls on
  });
  const up = e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved) { pick = drag.piece || null; showSel(); } else if (drag.piece || drag.flag) save();
    drag = null;
  };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  // the button shows only on a layout level in play
  setInterval(() => { const m = lvOn(); goB.style.display = m && !m.arranging && G.state !== 'title' && G.state !== 'end' && !KS.paused ? 'block' : 'none'; if (!m && L && L.arranging) { L.arranging = false; L.overlay = null; bar.style.display = 'none'; pick = null; showSel(); document.body.classList.remove('arranging'); } }, 300);
  return { on: true, begin, end, get L() { return L; } };
})();
