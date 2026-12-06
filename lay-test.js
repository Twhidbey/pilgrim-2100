// A TEST ROAD (toolkit step 2, build 233): the first level written as a layout, to try the runner (runner.js) on a phone.
// Open it with ?lay=test. Not offered on the note. A road at dusk under burned ridges, the traveler, one line, one choice.
LAY.layout({
  key: 'test', n: 9, name: 'A test road',
  length: 2200, start: 140,
  light: { sky: ['#2b3346', '#6f7584', '#c9b79a'], ground: '#3b3a40', fig: '#6c6f79', glow: '#f4efe2' },
  layers: [
    { kind: 'ridges', depth: .06, height: 130, wide: 460, rough: .4, seed: 11, tone: .16, lift: 14 },
    { kind: 'mist', height: 110, alpha: .45 },
    { kind: 'ridges', depth: .22, height: 74, wide: 210, rough: .5, seed: 4, tone: .42 },
    { kind: 'ridges', depth: .5, height: 30, wide: 120, rough: .55, seed: 9, tone: .72 },
  ],
  ground: { surf: 'dirt', road: true },
  pieces: [
    { kind: 'snag', x: 700, h: 175, seed: 3 },
    { kind: 'stone', x: 980, w: 30 },
    { kind: 'post', x: 1320, lean: 9 },
    { kind: 'snag', x: 1720, h: 140, seed: 8 },
  ],
  events: [
    { at: 0, hint: 'Hold anywhere to walk.' },
    { at: 520, say: [[PG, 'The road goes on.']] },
    { at: 1100, ask: { say: [[PG, 'Which way now?']], options: [
      { label: 'Keep to the road.', say: [[PG, 'Straight on, then.']], remember: 'road' },
      { label: 'Rest a while.', say: [[PG, 'Only a moment.']], remember: 'rest' },
    ] } },
    { at: 1900, end: { title: 'A test road', lines: ['The runner works.', 'From here, levels are written as layouts.'] } },
  ],
});
