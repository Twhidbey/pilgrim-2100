// ============================================================
// LEVEL 2: THE SLOUGH OF DESPOND (book {25} to {35}). Loaded by index.html after its own script, and run by its
// engine: the words (talk, caption, hint), the voices, holding to walk, the sound. Everything of its own is inside SL,
// so nothing here can clash with Level 1's names. The look comes from slough-lab.html (approved by the owner):
// a silver picture with a breath of colour, still water that mirrors, one black twisted oak.
//
// The level, in the book's order: the plain in gold, Christian and Pliable talking ({25} to {28}) -> mist comes in, the
// colour drains -> they fall into the bog ({29}) -> Pliable's anger; he struggles out on the side next to his own house
// ({30}) -> the choice (ours, not the book's: going back loses nothing) -> Christian wades on alone toward the gate side,
// each step a note of the tune in the minor ({31}) -> at the far bank he cannot get out: holding does nothing -> Help
// comes ({31}, {32}); the child gives Help his hand -> Help draws him out -> looking back, the lights he gathered settle
// on the hidden steps ({35}), the last phrase of the tune in the major, the gold comes back -> "Go on your way".
//
// World units: x along the level (the oak stands at 0), y = 0 is the water line, up is negative. The camera has a width
// (z: 1 = Level 1's scale, smaller = drawn back), a centre (cx) and the water line's place on the screen (wl).
// ============================================================
const SL = (() => {
  // build 600 (memory, the Studio chat): Level 2's own paintings (the boat, the burning tree, the props, the mud, the harvester and its legs, the shed)
  // were fetched and baked as the page opened, so every level and the book held about 130 MB of Level 2; now each is fetched when Level 2 starts (preload)
  const L2Q = [], L2M = [], l2Later = (f, again) => { L2Q.push(f); if (again) L2M.push(f); }, dropAfter = im => im.addEventListener('load', () => setTimeout(() => im.removeAttribute('src'), 0), { once: true });      // dropAfter (build 614): a painting baked into its own canvas on load is let go at once      // again: the harvester's and the shed's, let go once he is in the water (fieldFree) and fetched again if the level starts over
  const BT = 'Boatman', H = BT;      // build 98: the book's Help, never named
  const DARK = [17, 19, 27], LIGHT = [247, 243, 233], GOLD = [255, 205, 120];
  const tone = v => mix(DARK, LIGHT, clamp(v));
  function rngS(seed) { let s = seed >>> 0 || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function noise2(seed) {
    const h = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7 + seed) * 43758.5453; return v - Math.floor(v); };
    const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      return lerp(lerp(h(i, j), h(i + 1, j), a), lerp(h(i, j + 1), h(i + 1, j + 1), a), b); };
    return (x, y) => { let s = 0, a = 1, t = 0; for (let k = 0; k < 5; k++) { s += a * n(x, y); t += a; a *= .5; x = x * 2.03 + 17; y = y * 2.03 + 9; } return s / t; };
  }

  // ---------- the words ----------
  // BUILD 98 (owner: "Level 2 script approved, build it"; the script app, Level 2, scenes 1 to 6): the 2100 telling, no
  // storyteller. The traveler (PG), the young man (YM, only if he came: pp-alone '0') and the boatman (H: the book's Help,
  // never named). The book's ideas: the talk of the glories on the plain and the burden that will not let him hurry
  // ({25} to {28}); fear that made him flee "the next way" and fall in, the steps through the midst he did not look for
  // ({31}, {35}); the young man out on the side nearest home ({30}); help from outside at the worst moment ({31}, {32});
  // the place that cannot be mended, a thousand loads swallowed, the steps hardly seen ({33} to {35}); "Go on your way".
  const OPEN_WITH = [      // scene 1, the fields: said in pairs as they walk
    [-1741, [[YM, 'What are those?'], [PG, 'Harvesters. They work the fields by themselves. For now.']]],
    [-1530, [[YM, 'Tell me about where we\'re going.'], [PG, 'No more war. No more dying. Everything made new.']]],
    [-1320, [[YM, 'Then come on. Faster.'], [PG, 'I can\'t go any faster. Not with this on my back.']]]];
  const OPEN_ALONE = [[-1560, [[PG, 'Keep it in your eye. Go straight to it.']]]];
  let OPEN_SETS = OPEN_WITH;
  const NEAR_WITH = [[YM, 'The road goes right under the water.'], [PG, 'The posts go on. The road\'s still there. Under it.']];      // scene 2, at the water's edge
  const NEAR_ALONE = [];      // build 299 (owner: "when he gets to the slough no words")
  const HURRY = [[PG, 'Hurry.']];      // choice 1, the short way
  const FALL = [[YM, 'Is this your new world? You can keep it!'], [YM, 'I\'m going back.']];      // scene 3, in the current (with him)
  const ALONE = [];
  const HIDE_SAY = [[PG, 'They can\'t see me here.']], GETDOWN = [[PG, 'I should get down.']], GETDOWN1 = [[PG, 'I should probably get down.']], LISTEN = [[PG, 'Listen.']], LISTEN2 = [[PG, 'Listen. Another drone is coming.']], THATCLOSE = [[PG, 'That was close.']];      // build 706: "That was close." is back at the owner's word (its recording of build 299 kept), said lying flat after the first strike; build 556's rule against it was for its place before the holy ground      // build 691 (owner: "some indication drone can't see him"; "record a line like 'i should get down'"): both spoken by the traveler, recorded alone (sources/level2/voice)
  const ALONE_ON = [[PG, 'I can\'t go back. Not now.']];      // choice 2 alone, "Swim on"
  const FEARS = [], STRUGGLE = [], STILL = [];      // no storyteller: only the sound of the water (and the dark, and the drums)
  const STUCK = [[PG, 'My pack is dragging me down.']];      // build 299 (owner: "when he sinks in 'my pack is dragging me down'")
  // scene 4, the boat: HELP[0] as it glides in; the rest once it has stopped, the middle answering choice 1
  const HELP = [[BT, 'Easy now. I see you.'], [BT, 'What are you doing out here?']];
  const HELP_POSTS = [[BT, 'You were on the old road. The flood eats holes in it. You did right.']];
  // build 794 (owner: "when boatmen asks him what's he doing in water give a few options for responses"): three true answers, each with the boatman's own word back; which one is kept ('pp-l2-why') for a later level
  const WHY = [['drone', 'A drone came. I ran. The water took me.'], ['light', 'I\'m following a light.'], ['city', 'I\'m leaving the city.']];
  const WHY_A = { drone: [[PG, 'A drone came. I ran. The water took me.'], ...HELP_POSTS], light: [[PG, 'I\'m following a light.'], [BT, 'I\'ve seen it. It doesn\'t go out.']], city: [[PG, 'I\'m leaving the city.'], [BT, 'Most folks turn back at the water.']] };
  const SEATLINE = [[BT, 'Grab a seat.']];      // build 794, the owner's words, as he walks back to the motor
  const HELP_HURRY = [];      // build 332 (owner: "Let's cut the post lines"): "Why didn't you keep to the posts?" / "I was afraid. I didn't look." cut (the posts no longer run into the water and he has no choice there); do not bring back
  const GIVE_HAND = [[BT, 'Give me your hand.', 'hand', () => { mv = mv || { t: 0 }; mv.to = NEWR() ? KNEEL_REACH : 150; C2.handGo = true; C2.handT = G.t; }]];      // he is already down on his knee: now he holds out his hand
  const DRAWN = [];
  // scene 5, across to the far bank: each line seen as a pale memory over the water (trucks tipping rock that the flood swallows)
  const HIST = [];      // build 453 (owner: "Remove 4 and 5 and that convo"): the crossing exchange ("Folks have been dumping rock..." / "Then why stay?" / "Somebody has to bring the boat.", build 337) is out: the ride is quiet, the motor and the water only. Do not bring back.
  const STEPS = [];      // the lights settle on the posts' tops: shown, not said
  const WHO = [[BT, 'People call me when they need help.']];      // build 299, the owner's words      // choice 3
  const CLOSE = [[PG, 'That was close.']];
  const HOLY = [[PG, 'This is holy ground.']];      // build 510 (owner: "When he walks past burning bush can he turn and face it a brief moment and whisper to himself 'this is holy ground'")
  const COMETO = [[PG, '...I\'m still here.']];      // build 486 (owner chose it): coming to, lying flat, after a strike knocked him down      // build 299 (owner: "when first drone passes: 'that was close'")
  const ONWAY = [[BT, 'Here. If you\'re ever in the water again, blow that.', 0, () => { if (help) help.give = 0; if (typeof giveWhistle === 'function') giveWhistle((HX + boatOff + 40 - cam.cx) * cam.z + VW / 2, cam.wl - 150 * cam.z); }]      /* build 646: from about where the boatman holds it out */, [BT, 'Go on your way. And keep to the road.']];      // build 393 (owner): he gives the traveler a whistle, for later (the tray)
  const ALL = [...HOLY, ...COMETO, ...OPEN_WITH.flatMap(o => o[1]), ...OPEN_ALONE.flatMap(o => o[1]), ...NEAR_WITH, ...HURRY, ...FALL, ...HIDE_SAY, ...GETDOWN, ...GETDOWN1, ...LISTEN, ...LISTEN2, ...THATCLOSE, ...ALONE_ON, ...STUCK, ...HELP, ...WHY_A.drone, ...WHY_A.light, ...WHY_A.city, ...SEATLINE, ...HELP_HURRY, ...GIVE_HAND, ...HIST, ...WHO, ...ONWAY, ...CLOSE];

  // one patch of mud seen edge-on: a long flat shape with a wavy top and bottom (build 293's far mud, used near and far)
  function wavy(c, sx, gy, w, hUp, hDn, s) {
    const N = Math.max(6, Math.round(w / 6)); c.moveTo(sx, gy);
    for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(sx + w * u, gy - hUp * Math.pow(Math.sin(Math.PI * u), .45) * (.65 + .35 * Math.sin(u * 9 + s))); }
    for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(sx + w * u, gy + hDn * Math.pow(Math.sin(Math.PI * u), .6) * (.6 + .4 * Math.sin(u * 13 + s * 2))); }
    c.closePath();
  }
  // ---------- the land ----------
  const bankN = noise2(4), cloudN = noise2(21);
  // how much standing water there is across the slough (0 by the home bank .. 1 by the far bank), and whether a place
  // (x along the level, yy down the picture from the surface line) is pool (1) or mud (0): see mudMap in build()
  const wetAt = x => smooth(HOME0 + .247 * (BANK_MUD - HOME0), HOME0 + .935 * (BANK_MUD - HOME0), x);
  // (the noise runs between about .3 and .7, so the threshold crosses that range slowly from one bank to the other: a few
  // small pools at first, more and bigger ones further on, open water at last; long across and thin down the picture,
  // since pools are seen edge-on)
  // build 65 (owner: "he's got to be in [the] middle (much larger pool, swept out by current) so [boat] is only reasonable way to
  // help him out"; "Motorboat, for now free parts"): the far bank and the oak stand WIDEN further off, so where he sticks fast
  // (STUCK_X, unchanged) is out in the middle of a wide water; Help comes to him there in a small motorboat (BOAT, below)
  // build 299 (owner: "water should be about twice to three times as long too (so boat can actually run)"): the far bank is WIDEN 3334 off
  // (was 1200) and the rescue SW 700 further out; the mire's mud and pools keep their old extent (BANK_MUD, the old far bank, so the baked
  // mud pictures still fit), and beyond them lies open water the boat runs across
  const DIP_AT = .8, DIP_DY = 115, tireK = () => ph === 'wade' ? lerp(1, .82, smooth(.5, 1, clamp((C2.x - WADE0) / (STUCK_X - WADE0)))) : 1;      /* build 784 (owner: "should he bob down when things get tough and not slow down quite so much"; "the game kinda drags here"): he tires to .82, not to .47 */
  const SWIM_V0 = .98, SWIM_V1 = .84, SWIM_Z0 = 1.02, SWIM_Z1 = .95, WIDEN = 5334, BANK0 = -160 + WIDEN, HOME0 = -1010, BANK_MUD = 1040, SW = 100;      /* build 447 (owner: "The swim can be shorter but the ride in the boat much longer"): the rescue 600 nearer the near bank (SW 100, was 700) and the far bank 2000 further (WIDEN 5334, was 3334): the swim about half, the ride about twice */      // build 86 (owner: "The space between shores should be much longer"): 1200, was 520
                        // where each bank meets the water
  const WU = u => HOME0 + u * (BANK_MUD - HOME0);      // a place a fraction u of the way across (the pools were laid out in fractions of the old width)
  const poolT = (x, yy) => { const w = smooth(WU(.282), WU(.923), x); return .86 - .52 * w - .13 * (1 - w) * smooth(30, 90, yy); };      // build 257: near the home bank a few pools open in the foreground too (the mud under the men stays mud)
  const poolN = (x, yy) => .72 * cloudN(x * .009, yy * .3 + 3) + .28 * cloudN(x * .024 + 9, yy * .55 + 1);      // build 260: less of the fine noise (fewer small islands: the critics' "camouflage")
  const poolAt = (x, yy) => { const T = poolT(x, yy), n = poolN(x, yy); return smooth(T - .06, T + .06, n) * mudEnd(x) + (1 - mudEnd(x)); };      // build 260: a softer edge (it stair-stepped)
  const MUD_X0 = -1250, MUD_W = 2650, MUD_H = 270, MUDK = 1;      // (build 296 tried 2: about 5 s more to bake, too slow)
  // build 260: the map runs on under the far bank and fades there (it ended in a straight upright seam at BANK0)
  const mudEnd = x => 1 - smooth(BANK_MUD - 40, BANK_MUD + 170, x);      // build 203: the map runs from where the water begins (WATER_L): by the home bank it is all mud, no mirror (a paler column showed under Pliable where the mirror faded in)
    const WATER_L = -1250;                                  // the water in front of everything begins here; to the left is the plain
  // build 121 (owner: "feet connecting with ground once Christian hits the right side is a continuous problem"): the far
  // bank rose steadily from its edge, so everyone on it stood and walked on a slope and one foot always hung in the
  // air. It now has a short face, then a LEVEL shelf where the two men stand, then only a slow rise to the oak.
  // (HOME0 was -905: the home bank is 105 further left, so they are well into the slough when they fall, and Pliable
  // has a way to struggle back: owner, "pliable should be further into slough before he exits")
  const bankY = x => x >= BANK0 - 12 ? -(8 * smooth(BANK0 - 12, BANK0 + 12, x) + (22 + (bankN(x * .012, 1) - .5) * 12) * smooth(BANK0 + 190, BANK0 + 600, x))
                   : x <= HOME0 + 55 ? -(20 * smooth(HOME0 + 55, HOME0 - 75, x) + (bankN(x * .012, 7) - .5) * 10 * smooth(HOME0 - 10, HOME0 - 130, x)) : 0;
  // build 118 (owner: "check the pliable leaving - making sure feet are always in contact with ground"): the home bank used
  // to rise slowly over 90 units, but Pliable's climbing video hauls him up a bank with a short steep face, so for a few
  // steps after he stood up his feet were in the air beyond the land's end. The bank now has that short face, standing
  // where the video's bank stood, at its full height by HOME0 + 15
  const hum = x => x > BANK0 ? smooth(BANK0 + 230, BANK0 + 480, x) * (4 + 16 * bankN(x * .0045, 9)) : smooth(HOME0 - 160, HOME0 - 380, x) * (3 + 12 * bankN(x * .0045, 3));
  const START = -8300,      /* build 446 (owner: "move shed and harvester down like one screen length"): the start, the first drone and the burning tree a screen (1400) further back, so the shed and harvester come a screen later; was -6900 */ FALL_X = -760, PLI_FALL = -840, END_X = 720 + WIDEN;      // build 368 (owner: "you can shorten walking path too"): START was -2750, END_X 660
  // the plain's light follows how far he has come (gold at the start, mist by the bog); shared by the walk and the skip link
  const PLAIN_GOLD = x => 1 - smooth(-2050, -1050, x), PLAIN_MIST = x => smooth(-1950, -950, x);      // build 279 (owner: "the transition to barn part is quite abrupt"): the gold and the mist turn over twice the walk (were -1640..-1100, -1560..-1000)      // build 396: the plain a third shorter (START was -2100)
  const ROAD_STOP = HOME0 - 20;      // build 98: where he stops at the water's edge (scene 2)
  const WADE0 = FALL_X + 70;      // build 119: falling, Christian pitches on this much further, so the two are not on top of each other in the mire
  // Help kneels at the edge of the far bank; Christian must come to where his hand meets Help's (measured in slough-lab.html)
  // build 65: Help kneels in his boat's bow where he knelt on the bank before (the boat's deck at the old bank's height, DECK)
  const MIR = -1;      // build 299 (owner: "boat should approach from the left"): the whole rescue mirrored about HX: every offset from HX times MIR
  const HX = 74 + SW, GRASP = { dx: -(82 - 15 + 129), dy: 283 - 55 }, DECK = -6;      // build 76: the deck, where his standing picture matches the haul's end (stand-match.py)
  const HY = () => DECK + 4;
  const STUCK_X = HX + MIR * (360 - 640) * (288 / 463 * CHR_K), STUCK_Y = () => HY() + GRASP.dy * CHR_K;
  const MD_IN = 16, MD_FAR = 28, REACH_F = 88, REACH_X = HX + MIR * 82;      // build 260: see DEEP IN THE MIRE in update()
  const SINK = 100, PLI_SINK = 76, DEEP = 8, OAK_X = 110 + WIDEN, OAK_S = 1.2;
  const C_SINK = 64;      // build 125 (owner: "Christian is too submerged at first ... it'd be nice to see more of him at start"): he falls in to the waist, and sinks from there to SINK + DEEP as he crosses
  // build 115 (owner, of them standing at the bog's edge: "still white space between feet and ground"): on the muddy flat at
  // the water's level they stand a little sunk in it, and every picture of them there is cut at the water line
  const MUDDY = x => 6 * smooth(-6, 0, bankY(x)) + (x <= FALL_X + 5 ? 13 * smooth(HOME0 + 60, FALL_X, x) : 0);      // build 121: walking out over the mire they go in deeper at every step, before the fall                        // how deep each stands in the mire when they fall (feet below the water line)
  // the fall is slow (owner, build 105: "go deeper ... drop more slow ... what it looks like to get [stuck in] mud"): a soft first
  // drop to the knees, then a slow sink over about 5 seconds that goes on while the words begin
  // build 180 (owner: "make sure motions look clean and not jerky or drawn out"): they plunge to the thigh at once, under the splash,
  // so the struggling pictures can take over there, then sink slowly on to the waist (it was .4 then .6: two seconds stiff and upright)
  const sunk = t => .8 * smooth(0, 42, t) + .2 * smooth(30, 330, t);
  // where each man stands when the lift is over, in the lift picture's own pixels (measured from its last frame)
  const LIFT_CHR = 260, LIFT_HELP = 399;
  // ---------- build 76 (owner: "Yes do it"): THE RESCUE IN 2100 ----------
  // Four packs cut by sources/haul/cut-rescue.py into ONE picture space (the haul video's first frame), all drawn at one anchor, so the
  // swimmer, his reach, Help's kneel and the haul meet with no fitting by eye: SWIM (a loop of strokes against the current, the 2100
  // pilgrim chest-deep), REACHN (he stops and lifts his arm to Help's hand), KNEEL (Help standing by the console, then down on one knee in
  // the bow, reaching), HAUL (Help hauls him up over the side; they stand). The videos' zooms are undone in the cut. RW: world units
  // per pixel of that space; the anchor (its x 640, the pilgrim's water line) is drawn at (HX, 0).
  const SWIM = [], REACHN = [], KNEEL = [], HAUL = [], DROPP = [], UPP = [], RISE = [], BOARD = [], WALKP = [];      /* WALKP (build 764, owner: "reanimate boatman's walk from sitting down to kneeling", 56 cents, sources/help-walk/): seated, stands, walks the boat and kneels, one clip, sizes corrected in its cut */
  let tbkAsk = null; const tbkLoad = () => { if (TBK.length || tbkAsk || (ph !== 'plain' && ph !== 'fall')) return; tbkAsk = loadPack('pilgrim-turnback-c', TBK).catch(() => {}).then(() => { tbkAsk = null; if (ph !== 'plain' && ph !== 'fall') { TBK.length = 0; TBK.ready = false; } }); };      // build 691 (owner: "Free the 25 MB on the boat ride"): the bush's turn clip is for the fields only; never fetched, or let go at once, once he is past them      // build 653: asked for once (build 650 asked on every tick until the pack came, hundreds of copies on a jump)
  const TBK = [], TBK_META = { ax: 122, ground: 359 }, TBK_IN = [28, 43], TBK_V = .3;      // build 516: his turn to the burning tree, cut in COLOUR (a colour clip on magenta, for later levels) and drawn here with its colour taken out (FIG_GREY)
  // THE BOARDING (build 339, owner: "let's make a video for how to get him in boat - use green screen and what you learned from climbing mound"):
  // one clip of both men filmed WITH the game's own boat in it, tinted peach on green (sources/boarding/): he gets a hand on the edge, swings a leg
  // over and steps in behind the near side; cut to the two men only (what the hull hid is already gone), laid exactly where it was filmed
  const BOARD_META = { ax: 229.3, ground: 369.8 }, BOARD_STEP = 84 / 96 / 5;      // lift.t runs 0..HAUL_END (84) at the clip's own pace: 96 pictures at 12 a second
  // build 306 (owner: "when boat comes up, we should have boatman sitting in back holding motor handle"): RISE (sources/help-seat/, assets/
  // help-rise.pack, 96 pictures at 12 a second, in game facing): seated at the stern, his hand on the painted tiller's grip, as the boat comes
  // in; it stops, he lets go, stands and walks forward to where the kneel begins (its last picture is KNEEL[0]). Drawn at (HX, the water).
  const RISE_META = { ax: 737.4, ground: 350.1 }, WALK_META = { ax: 736.1, ground: 321.6 }, WALK_SEAT = 15,      /* build 767 (owner: "go back to old boatmen"): the new help-walk clip is NOT loaded (WALKP stays empty, so every WALKP.ready test is false and the old rise and kneel play as in build 763); its source is kept in sources/help-walk/ */      /* build 765 (owner: he has to sit lower in the boat, like before): the old seat picture was drawn 32 lower; the new clip's seated frame is already 17 lower than its standing line, so 15 more */ RISE_FROM = 12; const RISE_K = 1.03, KNEEL_K = 1.05;      /* build 781, MEASURED by matching his head across the clips (owner, four times: he enlarges as he kneels): against the kneel's first picture he is 1.02 to 1.04 in the rise, grows to 1.38 in the kneel between pictures 28 and 54 (it was put right for only 1.22, so the walk looked small beside it and was drawn 1.11), and is 1.08 easing to 1.02 in the boarding clip (BOARD, the one that plays; the haul's own sizes are only its stand-in). One size all through now */
  // build 461 (owner: "animation of pilgrim sitting and then standing back up"; "include boatmen whistle give"): one green-screen clip of three
  // figures (sources/boat-sit/: still.png 15 cents, sit.mp4 56 cents, cut-sit.py): he sits down on the boat's middle bench for the crossing,
  // stands up as it glides in, and the seated boatman holds out the whistle as he gives it. 49 pictures each at 12 a second (5 ticks a picture)
  // build 486 (owner: "when drone hits if he's not down we should have him fly to ground and screen darken ... then he 'wakes up' a second later
  // lying on ground and says something"; "Yes, make the clip", about 56 cents): ONE green-screen clip of two copies of him (sources/blast-down/):
  // the blast knocks him off his feet, flat onto his front (pilgrim-knock, from its 4th picture, where he is first pushed); lying flat he lifts
  // his head, dazed, and lays it down again (pilgrim-wake). He lands KNOCK_BACK pack px behind where the dive clip leaves him; the waking
  // picture lies WAKE_DX px right of its own anchor so it falls exactly on the knock's last picture
  const KNOCKP = [], WAKEP = [], KNOCK_META = { ax: 306, ground: 318 }, WAKE_META = { ax: 306, ground: 357 }, KNOCK0 = 4, WAKE_DX = 56, KNOCK_BACK = 123, KO_DARK = 45, WAKE_SAY = 85, UP_SP = 1.4, WAKE_SP = 1.25;
  const SITP = [], SUPP = [], WHIS = [], SIT_META = { ax: 101, ground: 285 }, SUP_META = { ax: 101.5, ground: 285 }, WHIS_META = { ax: 726.4, ground: 292.1 }, SIT_TPF = 5, SEAT_XF = 16, PT_SP = .5;
  // build 325 (owner: "boatman needs to sit lower in boat and go back to engine before he drives to shore"): seated he sits SEAT_DY lower,
  // easing to his true height as he stands (RISE frames 25 to 45); after the haul, before the boat moves, he walks back to the stern on his
  // own clip's walking frames (40 to 75) mirrored about BACK_W, turns and sits again on its standing-up frames played back (40 to 12)
  const SEAT_DY = 32, seatDy = f => SEAT_DY * (1 - smooth(25, 45, f)), SEAT_X = 16, SEAT_D2 = 6, seatX = f => SEAT_X * (seatDy(f) / SEAT_DY), seatD2 = f => SEAT_D2 * (seatDy(f) / SEAT_DY),      /* build 771 (owner: shift the seated boatman down so his hand grabs the tiller): right 48 units and 13 lower, easing out as he stands, so the hand falls on the tiller's grip */ BACK_W = -60.5 + (196 - 737.4) * CHR_K, BACK_WALK = 175, BACK_SIT = 140;
  const backFrame = t => t < BACK_WALK ? 40 + 35 * t / BACK_WALK : 40 - 28 * clamp((t - BACK_WALK) / BACK_SIT);
  const KNEE_F = 26, DROP_META = { ax: 306, ground: 317, frames: 21 }, UP_META = { ax: 247, ground: 317, frames: 44 }, UP_DX = 179, UP_END_DX = 84;      // build 276: throwing himself flat and getting up (sources/figures/recipes/pilgrim-drop.json, pilgrim-getup.json); the getting up drawn UP_DX pack px right so its lying picture lies where the drop's ends; standing again he is UP_END_DX further on
  const NEWR = () => SWIM.ready && REACHN.ready && KNEEL.ready && HAUL.ready;
  // build 305 (owner: "pilgrim and boatman change size when he pulls pilgrim into boat... also it seems pilgrim gets bigger when he goes into
  // bog"): the videos grew them, measured by their heads against the standing packs: the swimmer and his reach RG too big all through, Help
  // growing to RG as he kneels (kneel frames 20 to 60) and the haul RG until they stand (56 to 70). Each is drawn 1/g about the one anchor
  // they share (HX, the water), so the hands still meet and nothing jumps at the hand-overs
  const HAUL_BF = .09, RG = 1.22, RGK = 1.38, gKneel = f => 1 + (RGK - 1) * smooth(28, 54, f), gHaul = f => 1 + (RG - 1) * (1 - smooth(56, 70, f));
  let FIG_S = 1;
  const RW = 288 / 463 * CHR_K, PIL_DX = (360 - 640) * RW;      // the swimmer's middle, from the anchor
  const HAND = [(585 - 640) * RW, (507 - 679) * RW], HAUL_SPLIT = (622 - 640) * RW;      // where the hands meet; left of SPLIT is the pilgrim
  const SWIM_REST = [0, 28], HAUL_END = 84, KNEEL_DOWN = 48, KNEEL_REACH = 119, KNEEL_OUT = 42, KNEEL_SAY = 8, SWIM_LEAVE = 28, PIL_STAND_DX = -54.1;      // pack frames; where he stands after the haul (sources/haul/stand-match.py)
  // ---------- build 65: THE MOTORBOAT (drawn in code, one dark silhouette like the banks) ----------
  // In its own units from where Help kneels (HX): the bow at -62 (he reaches over it), the stern and motor at STERN.
  // It comes in from the right out of the mist (BOAT_IN), the motor cut part way so it glides to a stop beside him; after the
  // lift it backs slowly (FERRY) until its stern lies against the far bank; when he goes on his way it leaves, bow first.
  const BOAT_IN = 680, BOAT_T = 600,      // build 337 (owner: "can boat move a little slower. and start a little slower"): 600 ticks in (was 460), eased in at the start
    BOW = -132, STERN = 418,      // build 76: the bow left of where he climbs aboard
    FERRY = BANK0 + 12 - (HX + MIR * BOW), FERRY_T = 2300;      /* build 447: about 38 s, was 1000 ticks */      // build 337 (owner: "can boat move a little slower. and start a little slower"): 1000 ticks, eased in and out more gently (smoother), with the crossing's three lines
         // build 332 (review: about 30 s with no words and no control after the haul; the owner's new moment is to go here): half (was 1100); build 299: bow first to the far bank, a long run (was 600 ticks)
  let boatOff = 0, boatV = 0, ferryT = 0, ferryF = 0, ferryV = 0, leaveT = 0, motor = null;
  const inBoat = x => help && x > HX + boatOff + Math.min(MIR * BOW, MIR * STERN) + 10 && x < HX + boatOff + Math.max(MIR * BOW, MIR * STERN) - 2;
  const standY = x => inBoat(x) ? DECK : bankY(x);
  // THE OUTBOARD (build 448, owner: "how can we make boat ride more realistic - sounds, wake, etc?"; an agent's study): a small two-cylinder
  // two-stroke fires twice a turn: idle about 1100 rpm (37 Hz), under way about 4800 (160 Hz). Its voice is a sawtooth at that firing rate
  // heard through two cowling resonances (700 Hz and 1.8 kHz: a phone's speaker carries those, the old 52 Hz buzz under a 340 Hz filter it
  // did not); the exhaust's bark is noise beating at the firing rate, deep at idle (putt-putt), shallower under way (a buzz); a soft low
  // burble for headphones; a lumpy idle from two slow wobbles. v: throttle 0..1 (0 = off); sp: the boat's speed 0..1 (the load)
  // THE OUTBOARD, RECORDED (build 640, owner: "here's outboard motor"): the owner's Pixabay recording, one steady stretch made a seamless
  // loop (sources/level2/outboard/make-outboard.py, assets/sfx/l2-outboard.mp3), played looped and pitched and levelled by the throttle:
  // a slow low putter at idle, higher and louder opened up. Fetched as he gets stuck in the water, long before the boat comes. Until it is
  // in, the code motor below stands in (sound only); once it is, the code motor is silenced.
  const HERON_VOL = .55, OB_VOL = .36, OBS = [.08, 3.18]; let OB_BUF = null, obLoading = false, obm = null;
  function obLoad() { if (OB_BUF || obLoading || typeof AC === 'undefined' || !AC) return; obLoading = true;
    fetch('assets/sfx/l2-outboard.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { OB_BUF = d; }).catch(() => { obLoading = false; }); }
  let HR_BUF = null, hrLoading = false;      // build 640 (owner: "here's heron"): its call, played once as it lifts off, from where it is on the screen
  function heronLoad() { if (HR_BUF || hrLoading || typeof AC === 'undefined' || !AC) return; hrLoading = true;
    fetch('assets/sfx/l2-heron.mp3?v=1').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b)).then(d => { HR_BUF = d; }).catch(() => { hrLoading = false; }); }
  function heronCall(sx) { if (!HR_BUF || !audio() || typeof SFXG === 'undefined') return; try { const src = AC.createBufferSource(), g = AC.createGain(); src.buffer = HR_BUF; g.gain.value = HERON_VOL;
      let out = g; try { const pn = AC.createStereoPanner(); pn.pan.value = clamp((sx / VW - .5) * 1.4, -.8, .8); g.connect(pn); out = pn; } catch (e) {} src.connect(g); out.connect(SFXG); src.start(); } catch (e) {} }
  function motorSet(v, sp = 0) {
    if (!audio() || typeof SFXG === 'undefined' || !NOISE) return;
    obLoad();
    if (OB_BUF) { const now = AC.currentTime, on = v > .001;
      if (!obm) { const src = AC.createBufferSource(), g = AC.createGain(); src.buffer = OB_BUF; src.loop = true; src.loopStart = OBS[0]; src.loopEnd = OBS[1]; g.gain.value = 0;
        let out = g; try { const pn = AC.createStereoPanner(); pn.pan.value = -.2; g.connect(pn); out = pn; } catch (e) {}
        src.connect(g); out.connect(SFXG); src.start(0, OBS[0]); obm = { src, g, v: -1 }; if (motor) motor.g.gain.setTargetAtTime(0, now, .05); }
      if (Math.abs(v - obm.v) > .005) { obm.v = v; const k = Math.min(1, v);
        obm.src.playbackRate.setTargetAtTime(on ? .65 + .34 * k * (.85 + .15 * sp) : .65, now, .3);      /* build 678 (owner: "The boat sounds should be a little quieter and maybe slightly deeper"): volume .5 to .36, pitch about 10% lower (1.8 semitones) */
        obm.g.gain.setTargetAtTime(on ? OB_VOL * (.3 + .7 * k) : 0, now, on ? .25 : .1); }
      return; }
    if (!motor) { const o = AC.createOscillator(), b1 = AC.createBiquadFilter(), b2 = AC.createBiquadFilter(), eg = AC.createGain(), nz = AC.createBufferSource(), ng = AC.createGain(), nb = AC.createBiquadFilter(),
        am = AC.createOscillator(), amg = AC.createGain(), bl = AC.createBiquadFilter(), bg = AC.createGain(), w1 = AC.createOscillator(), w1g = AC.createGain(), w2 = AC.createOscillator(), w2g = AC.createGain(), g = AC.createGain();
      let out = g; try { const pn = AC.createStereoPanner(); pn.pan.value = -.2; g.connect(pn); out = pn; } catch (e) {}
      o.type = 'sawtooth'; o.frequency.value = 37; b1.type = 'bandpass'; b1.frequency.value = 700; b1.Q.value = 1.5; b2.type = 'bandpass'; b2.frequency.value = 1800; b2.Q.value = 2; eg.gain.value = .55;
      o.connect(b1); o.connect(b2); b1.connect(eg); b2.connect(eg); eg.connect(g);
      nz.buffer = NOISE; nz.loop = true; nb.type = 'bandpass'; nb.frequency.value = 1100; nb.Q.value = .8; ng.gain.value = .5; am.type = 'square'; am.frequency.value = 37; amg.gain.value = .45; am.connect(amg); amg.connect(ng.gain);
      nz.connect(nb); nb.connect(ng); ng.connect(g); bl.type = 'lowpass'; bl.frequency.value = 450; bg.gain.value = .6; nz.connect(bl); bl.connect(bg); bg.connect(g);
      w1.frequency.value = .7; w1g.gain.value = 1.4; w1.connect(w1g); w1g.connect(o.frequency); w1g.connect(am.frequency); w2.frequency.value = 1.9; w2g.gain.value = .8; w2.connect(w2g); w2g.connect(o.frequency); w2g.connect(am.frequency);
      g.gain.value = 0; out.connect(SFXG); [o, nz, am, w1, w2].forEach(q => q.start()); motor = { g, o, am, amg, ng, w1g, w2g, v: 0, f: 0 }; }
    const now = AC.currentTime, on = v > .001, f = on ? (1100 + 3700 * Math.min(1, v) * (.82 + .18 * sp)) / 30 : 0;
    if (Math.abs(f - motor.f) > motor.f * .01 || on !== (motor.v > .001)) { motor.f = f; if (on) { motor.o.frequency.setTargetAtTime(f, now, .25); motor.am.frequency.setTargetAtTime(f, now, .25);
        const lump = lerp(.04, .015, Math.min(1, v)) * f; motor.w1g.gain.setTargetAtTime(lump * .6, now, .3); motor.w2g.gain.setTargetAtTime(lump * .4, now, .3); motor.amg.gain.setTargetAtTime(lerp(.48, .2, Math.min(1, v)), now, .3); } }
    if (Math.abs(v - motor.v) > .01) { motor.v = v; motor.g.gain.setTargetAtTime(on ? .1 * (.4 + .6 * Math.min(1, v)) : 0, now, on ? .3 : .08); }      // was .08 at full, a buzz the phone could not carry
  }
  // THE WATER AND THE HULL (build 448): a rush of water along the hull growing with speed; slow lapping when it idles or glides; a slap on the
  // aluminium as the bow comes down on the chop (and drops of spray with it); the gear's clunk, the motor cut (a sputter and a cough), the bow
  // grinding into the mud of the far bank
  let wsnd = null;
  function waterSet(sp, lap) { if (!audio() || typeof SFXG === 'undefined' || !NOISE) return;
    if (!wsnd) { const r = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(), l = AC.createBiquadFilter(), lg = AC.createGain(); r.buffer = NOISE; r.loop = true; b.type = 'bandpass'; b.frequency.value = 900; b.Q.value = .7; g.gain.value = 0;
      l.type = 'lowpass'; l.frequency.value = 700; lg.gain.value = 0; r.connect(b); b.connect(g); g.connect(SFXG); r.connect(l); l.connect(lg); lg.connect(SFXG); r.start(); wsnd = { g, lg }; }
    const now = AC.currentTime; wsnd.g.gain.setTargetAtTime(.09 * Math.pow(Math.max(0, sp), 1.5), now, .2); wsnd.lg.gain.setTargetAtTime(.035 * lap * (.5 + .5 * Math.random()), now, .25); }
  function boatFx(k, v = 1) { if (!audio() || typeof SFXG === 'undefined' || !NOISE) return; try { const t = AC.currentTime;
      const nz = (at, dur, f0, f1, vol, type, q = 1) => { const r = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); r.buffer = NOISE; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, at); fl.frequency.exponentialRampToValueAtTime(f1, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .005); g.gain.exponentialRampToValueAtTime(.0006, at + dur); r.connect(fl); fl.connect(g); g.connect(SFXG); r.start(at, Math.random()); r.stop(at + dur + .05); };
      const tn = (at, dur, f, vol) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .004); g.gain.exponentialRampToValueAtTime(.0006, at + dur); o.connect(g); g.connect(SFXG); o.start(at); o.stop(at + dur + .05); };
      if (k === 'slap') { nz(t, .06, 700, 300, .22 * v, 'bandpass', 1.2); if (Math.random() < .5) { tn(t, .22, 310, .035 * v); tn(t, .16, 820, .02 * v); tn(t, .1, 1450, .012 * v); } }
      else if (k === 'gear') { tn(t, .12, 95, .14); nz(t, .03, 3000, 1800, .1, 'bandpass', 2); tn(t + .01, .08, 1200, .02); }
      else if (k === 'cut') { nz(t, .12, 900, 400, .1, 'bandpass'); nz(t + .18, .1, 800, 350, .07, 'bandpass'); nz(t + .4, .25, 1400, 300, .09, 'lowpass'); }
      else if (k === 'door') { const o = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(210, t); o.frequency.linearRampToValueAtTime(330, t + .5); o.frequency.linearRampToValueAtTime(260, t + .95); fl.type = 'bandpass'; fl.Q.value = 7; fl.frequency.setValueAtTime(700, t); fl.frequency.linearRampToValueAtTime(1150, t + .5); fl.frequency.linearRampToValueAtTime(800, t + .95);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07 * v, t + .12); g.gain.setValueAtTime(.07 * v, t + .75); g.gain.exponentialRampToValueAtTime(.0006, t + 1); o.connect(fl); fl.connect(g); g.connect(SFXG); o.start(t); o.stop(t + 1.05); nz(t, .9, 900, 1300, .03 * v, 'bandpass', 3); tn(t + .98, .12, 140, .1 * v); tn(t + .98, .1, 280, .05 * v); }      /* build 719 (owner: "sound of door opening when he first goes in"): a wooden door's long creak on its hinge, a soft knock when it stops */
      else if (k === 'creak') { const f = 380 + Math.random() * 220, o = AC.createOscillator(), fl = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * (1.15 + Math.random() * .25), t + .22); fl.type = 'bandpass'; fl.Q.value = 6; fl.frequency.value = f * 2.2;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05 * v, t + .03); g.gain.exponentialRampToValueAtTime(.0006, t + .26); o.connect(fl); fl.connect(g); g.connect(SFXG); o.start(t); o.stop(t + .3); tn(t, .07, 150, .06 * v); tn(t, .05, 300, .03 * v); }      /* a floorboard: a short creak and a dull knock (above 400 Hz in body, or its octave, to carry on a phone) */
      else if (k === 'ground') { nz(t, .7, 1200, 400, .16, 'bandpass', .9); for (let i = 0; i < 7; i++) nz(t + .05 + Math.random() * .5, .03, 2500, 1500, .05, 'bandpass', 2); }
    } catch (e) {} }
  // THE CROSSING'S PLAN (build 448): no longer one fixed ease but a throttle and a speed worked out once over the crossing: into gear and
  // puttering off; opened up (the bow lifts, the motor flares); a cruise; throttled back to a troll while they talk (as boatmen do to talk);
  // opened up again; near the bank throttle off, a glide on the water's drag, the motor cut, the bow slides onto the mud. The position is the
  // speed summed and scaled to land exactly at FERRY. FT(u): [where, throttle], u = ferryT / FERRY_T
  const WIRE_U = .36, wireDip = u => Math.exp(-Math.pow((u - WIRE_U) / .035, 2));      /* build 638 (owner chose the ride's moments): throttled back to slip under a sagging power line */
  const FPLAN = (() => { const N = 600, sp = u => (smooth(0, .07, u)  * (1 - smooth(.8, 1, u) * (2 - smooth(.8, 1, u))) + .002) * (1 - .55 * wireDip(u)),
      th = u => u < .006 ? 0 : (.15 + .85 * smooth(.012, .05, u))  * (1 - smooth(.78, .81, u)) * (1 - .6 * wireDip(u)), P = [0];
    for (let i = 1; i <= N; i++) P.push(P[i - 1] + sp((i - .5) / N)); return { P: P.map(q => q / P[N]), th, N }; })();
  const FT = u => { u = clamp(u); const i = u * FPLAN.N, a = Math.floor(i), b = Math.min(FPLAN.N, a + 1); return [lerp(FPLAN.P[a], FPLAN.P[b], i - a), FPLAN.th(u)]; };
  // THE BOAT ON THE WATER (build 448): it sits and moves: trim (the stern squats and the bow lifts as it takes the throttle, overshooting once
  // and settling), a little heave and pitch on the chop growing with speed, and once it stops its own wake catches it up and rocks it.
  // Pivot about six tenths back toward the stern, at the waterline. BM is read when the boat and the two men are drawn
  const BM = { pitch: 0, pv: 0, heave: 0, v: 0, acc: 0, thr: 0, slapT: 0, rockAt: -1, on: false };
  function boatMotion(dv, thr) { const acc = dv - BM.v; BM.acc = acc; BM.v = dv; BM.thr = thr;
    const V = clamp(dv / 3), trim = .03 * V * Math.max(thr, .3) + .9 * Math.max(0, acc) - .35 * Math.max(0, -acc);
    BM.pv += (trim - BM.pitch) * .006; BM.pv *= .93; BM.pitch += BM.pv;
    if (BM.rockAt > 0 && G.t >= BM.rockAt) { BM.pv -= .0025 * MIR; BM.rockAt = -1; }      // its wake arrives
    const tt = G.t / 60, ch = .25 + .75 * V; BM.chop = ch * (.004 * Math.sin(tt * 4.83) + .003 * Math.sin(tt * 2.99 + 1) + .002 * Math.sin(tt * 1.85 + 2)); BM.heave = ch * (1.1 * Math.sin(tt * 3.1 + .5) + .6 * Math.sin(tt * 1.7));
    if (V > .25 && G.t > BM.slapT) { BM.slapT = G.t + (24 + Math.random() * 48) / (.4 + V); boatFx('slap', .5 + .5 * V); for (let i = 0; i < 3; i++) drop(HX + boatOff + MIR * BOW + MIR * (10 + Math.random() * 20), 0, -MIR * (.6 + Math.random()) * V, -(1 + Math.random() * 1.4) * V); } }
  // THE WAKE (build 448): the stern's places kept as it goes (one every 4 ticks); drawn side on as a Kelvin wake's near arm running back and
  // toward us at its 19.5 degrees (squashed by the low view), with short crest dashes along it; the prop's white wash churning just behind
  // the transom and lingering foam along the track, all fading with age. (The old long dark churn slab is no longer laid for the motor.)
  let WAKE = [], FOAM = null;
  function foamPics() { if (FOAM) return FOAM; FOAM = [0, 1, 2].map(k => { const c = mk(256, 40), q = c.getContext('2d'), R = rngS(91 + k);
      for (let i = 0; i < 110; i++) { const x = 8 + Math.pow(R(), .6) * 238, y = 20 + (R() - .5) * 14 * (x / 256 + .25), r = 2.5 + R() * 6 * (.3 + x / 256), a = (.25 + .6 * R()) * (.15 + .85 * x / 256);
        const g = q.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = g; q.fillRect(x - r, y - r, 2 * r, 2 * r); }
      q.globalCompositeOperation = 'destination-in'; const v = q.createLinearGradient(0, 0, 0, 40); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(.35, 'rgba(0,0,0,1)'); v.addColorStop(.65, 'rgba(0,0,0,1)'); v.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = v; q.fillRect(0, 0, 256, 40);
      const hz = q.createLinearGradient(0, 0, 256, 0); hz.addColorStop(0, 'rgba(0,0,0,0)'); hz.addColorStop(.3, 'rgba(0,0,0,1)'); hz.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = hz; q.fillRect(0, 0, 256, 40);      /* no edge anywhere: soft above, below and at its far end */
      return c; }); return FOAM; }
  function drawWake(ctx, X, z, wl) { if (!help || (!WAKE.length && !(BM.v > .1))) return; const st = HX + boatOff + MIR * STERN, foam = css(tone(.92)), dk = css(DARK);
    WAKE = WAKE.filter(w => G.t - w.t < 420); const pts = WAKE.map(w => { const age = G.t - w.t, sp = Math.min(260, age * w.v * .354); return { x: X(w.x), y: wl + (3 + sp * .26) * z, a: (1 - age / 420) * smooth(0, 30, age) * Math.min(1, w.v / 1.6) }; });
    if (pts.length > 1) { ctx.lineCap = 'round';      /* the arm: short separate crests in echelon, each a dark trough and its lit edge, batched by age into four paths */
      /* build 813 (review): its dark troughs, tilted dash after dash, read as a stitched black line behind the boat; now one soft pale fold, wide and faint, thinning with age */
      ctx.strokeStyle = foam; for (const [lw, ak] of [[7, .07], [3.4, .1]]) for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], a = Math.min(p.a, q.a); if (a < .02) continue; ctx.globalAlpha = ak * a; ctx.lineWidth = lw * z; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } }
    const F = foamPics(); for (let i = 0; i < WAKE.length; i += 2) { const w = WAKE[i], age = G.t - w.t, a = (1 - smooth(0, 300, age)) * Math.min(1, w.v / 2) * .22; if (a < .01) continue; const r = (16 + age * .08) * z; ctx.globalAlpha = a; ctx.drawImage(F[i % 3], 0, 0, 256, 40, X(w.x) - r, wl - r * .1, 2 * r, r * .5); }      /* foam lingering on the track */
    const W = clamp(BM.v / 2.2) * Math.max(.25, BM.thr); if (W > .02) { const L = 420 * W * z, sx = X(st), f = G.t / 7;      /* the prop's wash, churning behind the transom */
      for (let k = 0; k < 2; k++) { ctx.globalAlpha = W * (.42 + .18 * Math.sin(f + k * 2)); ctx.save(); ctx.translate(sx, wl); ctx.scale(-MIR, 1); ctx.drawImage(F[(Math.floor(f / 3) + k) % 3], 0, 0, 256, 40, -L, -8 * z, L + 12 * z, 18 * z); ctx.restore(); } }      /* strongest at the transom, thinning behind */
    if (BM.v > .4) { const bx = X(HX + boatOff + MIR * BOW), V = clamp(BM.v / 3); ctx.globalAlpha = .5 * V; ctx.strokeStyle = foam; ctx.lineWidth = 1.6;      /* the bow wave: a bright lip at the forefoot, running back along the waterline */
      ctx.beginPath(); ctx.moveTo(bx - MIR * 6 * z, wl - (3 + 4 * V) * z); ctx.quadraticCurveTo(bx + MIR * 14 * z, wl - 1 * z, bx + MIR * 70 * z * V, wl + 3 * z); ctx.stroke();
      ctx.globalAlpha = .35 * V; ctx.drawImage(F[0], 0, 0, 256, 40, Math.min(bx, bx + MIR * 120 * z), wl - 4 * z, 120 * z, 10 * z); }
    ctx.globalAlpha = 1; }
  const clipHelp = xs => MIR > 0 ? { x0: xs } : { x1: xs }, clipPil = xs => MIR > 0 ? { x1: xs } : { x0: xs };      // build 299: the boatman's side of the haul and the pilgrim's, either way round
  // THE PAINTED BOAT (build 299, owner: "boat should have motor and should be image generated (spend 0.15)"): one picture, an old aluminium
  // jon boat with an outboard, side on, bow right (sources/boat/, assets/boat.webp), toned once to the near things' dark by multiplying so its
  // rivets and dents still show; the hull from the transom to the bow spans STERN..BOW (mirrored by MIR), the sheer 44 above the water
  let BOATIM = null, BOATT = null; const GUN = [[104, 128], [104, 136], [400, 144], [700, 139], [900, 129], [1050, 113], [1190, 89], [1290, 74]]; { const im = new Image(); im.onload = () => { BOATIM = im; }; l2Later(() => { im.src = 'assets/boat.webp?v=1'; }); }      // build 305: GUN, the near gunwale in the picture (px)
  function drawBoat(n, x, a, col) {
    if (!BOATIM) return boatShape(n, x, a, col);
    if (a <= .01) return;
    if (!BOATT) { const c = mk(BOATIM.width, BOATIM.height), k = c.getContext('2d'); k.drawImage(BOATIM, 0, 0); k.globalCompositeOperation = 'multiply'; k.fillStyle = css(tone(.41)); k.fillRect(0, 0, c.width, c.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = .55; k.fillStyle = css(tone(.35)); k.fillRect(0, 0, c.width, c.height); k.globalAlpha = 1; k.globalCompositeOperation = 'destination-in'; k.drawImage(BOATIM, 0, 0); k.globalCompositeOperation = 'destination-out'; k.beginPath(); { const B = [[1300, 66], [1288, 81], [1276, 104], [1264.5, 125], [1255, 142], [1245.5, 157], [1230.5, 174], [1208.5, 197], [1183.5, 219], [1160, 233]]; k.moveTo(1304, 40); k.lineTo(...B[0]); for (let i = 1; i < B.length - 1; i++) k.quadraticCurveTo(B[i][0], B[i][1], (B[i][0] + B[i + 1][0]) / 2, (B[i][1] + B[i + 1][1]) / 2); k.lineTo(1160, 233); k.lineTo(1304, 233); k.closePath(); k.fill(); } k.globalCompositeOperation = 'source-over'; BOATT = c; }      /* build 741 (owner: the bow "looks chopped into"): only the little loop beyond the stem is taken away now, along the stem's own edge, not a rectangle that bit into the stem */      /* build 700 (owner: "a small curved white line at front of boat that need removing"): the painting's bow eye, a little loop on the stem */      // build 305 (owner: "boat can be made flatter so details don't stand out"): a flat mid grey over its detail      // a mid grey: he swims in front of its bow and must read dark against it (the rule: the traveler always reads)
    // build 305 (owner: "the boat hull is tilted towards us ... can we make it straight"): the painting looks a little down into the boat; all
    // above its NEAR gunwale (GUN, picture px) is cut away but the motor, so it is seen straight from the side and the near side hides his legs.
    // The water at picture row 228 (it floats about a third of its side deep)
    const L = STERN - BOW, W = L / .915, H = W * BOATT.height / BOATT.width, kx = W / BOATT.width, ky = H / BOATT.height, ox = -BOW - W, oy = -228 * ky;
    n.save(); n.globalAlpha = a; n.translate(x, 0); n.scale(-MIR, 1);      // the picture's bow is on its right: MIR -1 keeps it so
    n.beginPath(); n.moveTo(ox, oy - 10); n.lineTo(ox + 166 * kx, oy - 10); n.lineTo(ox + 166 * kx, oy + 62 * ky); n.lineTo(ox + 130 * kx, oy + 96 * ky);      // build 337 (owner: "did engine of boat get cut off? maybe repair that?"): the motor's whole hood (it was cut at picture x 104, squaring it off); its own handle (from x 150, below y 64) stays cut, the drawn tiller in its place
    for (const [px, py] of GUN) n.lineTo(ox + px * kx, oy + py * ky); n.lineTo(ox + W + 4, oy + 72 * ky); n.lineTo(ox + W + 4, oy + H + 4); n.lineTo(ox, oy + H + 4); n.closePath(); n.clip();
    n.drawImage(BOATT, ox, oy, W, H); n.restore();
    // THE TILLER (build 327, owner: "his hand should be able to be on the little lever that holds the motor"): the painting's own handle lies
    // above the near gunwale and is cut away with the rest; it is drawn here from the motor's pivot down to where his hand rests seated
    { const px = ox + 112 * kx, py = (78 - 228) * ky, hx = -369.6, hy = -75.4 + SEAT_DY, dx = hx - px, dy = hy - py, L2 = Math.hypot(dx, dy);
      n.save(); n.globalAlpha = a; n.translate(x, 0); n.scale(-MIR, 1); n.lineCap = 'round'; n.strokeStyle = css(mix(col, tone(.5), .55));
      n.lineWidth = 4.2; n.beginPath(); n.moveTo(px, py); n.lineTo(px + dx * .72, py + dy * .72); n.stroke();      // the arm
      n.lineWidth = 6.5; n.strokeStyle = css(mix(col, tone(.3), .5)); n.beginPath(); n.moveTo(px + dx * .72, py + dy * .72); n.lineTo(hx + dx / L2 * 4, hy + dy / L2 * 4); n.stroke(); n.restore(); }      // the rubber grip under his hand
  }
  // build 337: the near gunwale in the world (GUN, as drawBoat lays the picture), as a clip: above (and past the bow, where there is no hull) or below it
  function gunPath(c, bx, above) { const L = STERN - BOW, W = L / .915, k = W / 1300, ox = -BOW - W, oy = -228 * k, sg = -MIR;
    const P = GUN.map(([px, py]) => [bx + sg * (ox + px * k), oy + py * k]).sort((p, q) => p[0] - q[0]), a = P[0], b = P[P.length - 1], bowR = sg > 0, E = 1e5;
    if (bowR) { if (above) { c.moveTo(a[0] - E, -E); c.lineTo(a[0] - E, a[1]); for (const q of P) c.lineTo(q[0], q[1]); c.lineTo(b[0] + .01, E); c.lineTo(b[0] + E, E); c.lineTo(b[0] + E, -E); }
      else { c.moveTo(a[0] - E, a[1]); for (const q of P) c.lineTo(q[0], q[1]); c.lineTo(b[0], E); c.lineTo(a[0] - E, E); } }
    else { if (above) { c.moveTo(b[0] + E, -E); c.lineTo(b[0] + E, b[1]); for (let i = P.length - 1; i >= 0; i--) c.lineTo(P[i][0], P[i][1]); c.lineTo(a[0] - .01, E); c.lineTo(a[0] - E, E); c.lineTo(a[0] - E, -E); }
      else { c.moveTo(b[0] + E, b[1]); for (let i = P.length - 1; i >= 0; i--) c.lineTo(P[i][0], P[i][1]); c.lineTo(a[0], E); c.lineTo(b[0] + E, E); } }
    c.closePath(); }
  function boatShape(n, x, a, col) {
    // build 78 (owner, of the boat beside their photo: "make changes please and yes Dark silhouette"): closer to the photo's jon boat: the
    // hull long and LOW (about ten times as long as it stands out of the water), the sheer nearly straight, rising a little to the bow;
    // the flat bottom raked straight up a sixth of the way from the bow; a seat with a low back just behind the console; a big rounded
    // outboard sitting right on the stern on its bracket, its leg short into the water. One dark tone, with only the rub rail along the
    // sheer a breath lighter, as light catches a rail.
    if (a <= .01) return;
    n.save(); n.globalAlpha = a; n.fillStyle = css(col); n.translate(x, 0); n.scale(MIR, 1); n.beginPath();
    // build 82 (owner: "Should be longer - look at guy in picture!"): the photo's boat is nearly four times as long as a man is tall, its side about a
    // third of his height out of the water: so STERN 418 (550 long against his 150), the sheer -46 at the bow to -40 at the stern
    const L = STERN - BOW, RK = BOW + L * .16;
    n.moveTo(BOW - 3, -46); n.quadraticCurveTo(BOW + L * .25, -41, STERN, -40); n.lineTo(STERN, 6); n.lineTo(RK + 10, 6);      // the sheer and the transom, the flat bottom
    n.quadraticCurveTo(RK, 6, RK - 5, 1); n.lineTo(BOW + 1, -42); n.quadraticCurveTo(BOW - 3, -44, BOW - 3, -46); n.closePath();      // the rake up to the square bow
    n.moveTo(84, -40); n.lineTo(84, -58); n.lineTo(96, -61); n.lineTo(105, -55); n.lineTo(105, -40); n.closePath();      // the console
    n.moveTo(116, -40); n.lineTo(116, -48); n.lineTo(132, -48); n.lineTo(133, -59); n.lineTo(137, -59); n.lineTo(137, -40); n.closePath();      // the seat and its low back
    // the outboard: a big boxy cowling right on the stern, its top rounded, leaning back a little; its leg against the stern, short into the water
    n.moveTo(STERN - 3, -40); n.lineTo(STERN - 5, -70); n.quadraticCurveTo(STERN - 4, -83, STERN + 10, -84); n.lineTo(STERN + 32, -82);
    n.quadraticCurveTo(STERN + 45, -78, STERN + 45, -64); n.lineTo(STERN + 41, -47); n.quadraticCurveTo(STERN + 38, -41, STERN + 28, -40);
    n.lineTo(STERN + 19, 6); n.lineTo(STERN + 1, 6); n.lineTo(STERN + 1, -40); n.closePath();
    n.fill();
    n.strokeStyle = css(mix(col, LIGHT, .14)); n.lineWidth = 1.6; n.beginPath(); n.moveTo(BOW - 2, -44.4); n.quadraticCurveTo(BOW + (STERN - BOW) * .25, -39.4, STERN - 1, -38.4); n.stroke();      // the rub rail
    n.restore();
  }



  // ---------- the oak (the same seed, 18, as the approved still) ----------
  function oak(seed, hero = true, depth = 4) {
    const R = rngS(seed), rr = (a, b) => a + (b - a) * R(), out = [];
    function grow(x, y, a, len, w, d, o = {}) {
      const step = Math.max(2.6, len / 24), n = Math.max(3, Math.round(len / step)), w0 = o.w0 ?? w, pts = [[x, y, Math.max(w, w0)]], taper = o.taper ?? .62;
      let nextKid = rr(.16, .34) * n, side = R() < .5 ? -1 : 1;
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        a += (R() - .5) * (o.wander ?? .36);
        if (R() < (o.elbow ?? .08)) a += (R() < .5 ? -1 : 1) * rr(.3, .65);
        const ga = o.guide ? o.guide(t) : null; if (ga != null) a += (ga - a) * .22; else a -= a * t * t * .13;
        if (y > -14 && !o.guide) a *= .8;
        x += Math.sin(a) * step; y -= Math.cos(a) * step;
        const ww = w * (1 - taper * t) + Math.max(0, w0 - w) * Math.exp(-i * step / (w0 * .6)); pts.push([x, y, ww]);
        if (d > 0 && i >= nextKid && i < n) {
          side = -side; if (R() < .25) side = -side;
          if (o.reach && R() < .75) side = 1;
          const ka = a + side * rr(.45, 1.15), kl = len * (1 - t * .6) * rr(.42, .78), kw = ww * rr(.5, .76);
          if (kl > 6 && kw > .3) grow(x, y, ka, kl, kw, d - 1, { w0: ww * .9 });
          nextKid = i + rr(.09, .22) * n;
        }
      }
      out.push(pts);
      if (d > 0 && !o.stub) { const ew = w * (1 - taper); grow(x, y, a - rr(.3, .7), len * .42, ew * .85, d - 1, { w0: ew }); grow(x, y, a + rr(.3, .7), len * .36, ew * .75, d - 1, { w0: ew }); }
      return [x, y, a];
    }
    if (hero === 'bush') {      // a low bare shrub: many thin stems from one root, fanning out, twiggy at the ends
      const n = 6 + Math.floor(R() * 5); for (let i = 0; i < n; i++) { const a = lerp(-1.25, 1.25, (i + R()) / n); grow(rr(-10, 10), 0, a, rr(45, 105) * (1 - .35 * Math.abs(a)), rr(2.6, 4.2), 2, { wander: .45, taper: .75 }); }
      return out;
    }
    if (!hero) {
      const [x, y] = grow(0, 0, rr(-.15, .15), 80, 20, 0, { taper: .3, wander: .12, elbow: 0 });
      for (const a of [-1.1, -.45, .2, .9]) grow(x, y, a + rr(-.2, .2), rr(150, 230), rr(9, 13), depth);
      return out;
    }
    const [tx, ty, ta] = grow(0, 0, -.06, 92, 58, 0, { wander: .1, elbow: 0, taper: .14, w0: 90, guide: t => lerp(-.06, -.24, t) });
    const limb = (dx, dy, to, len, w, o = {}) => grow(tx + dx, ty + dy, lerp(ta, to, .35), len, w, depth, { w0: 40, ...o,
      guide: t => t < .13 ? lerp(lerp(ta, to, .35), to, t / .13) : o.then ? o.then((t - .13) / .87) : null });
    limb(-8, 9, -1.0, 372, 25, { wander: .2, elbow: .03, taper: .7, reach: true, w0: 44, then: t => t < .6 ? lerp(-1.0, -1.3, t / .6) : lerp(-1.3, -1.08, (t - .6) / .4) });      // build 115 (owner: "helps head is in branch ... can you move branch up"): the long limb leaves higher and sags less (was -1.34, -1.61, -1.3)
    limb(-4, 2, -.74, 250, 24); limb(0, 0, -.1, 236, 22); limb(4, 2, .54, 262, 24);
    limb(9, 14, 1.24, 304, 23, { w0: 44 });
    grow(-2, -30, -2.4, 112, 14, 0, { wander: .12, elbow: 0, taper: .9, w0: 40, guide: t => lerp(-2.5, -1.72, t * 2) });
    grow(4, -30, 2.4, 124, 14, 0, { wander: .12, elbow: 0, taper: .9, w0: 40, guide: t => lerp(2.5, 1.7, t * 2) });
    return out;
  }
  function ribbons(c, tree) {
    c.beginPath();
    for (const p of tree) {
      const n = p.length, L = [], Rr = [];
      for (let i = 0; i < n; i++) {
        const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = Math.max(.35, p[i][2]) / 2;
        L.push([p[i][0] - dy / l * w, p[i][1] + dx / l * w]); Rr.push([p[i][0] + dy / l * w, p[i][1] - dx / l * w]);
      }
      c.moveTo(L[0][0], L[0][1]); for (let i = 1; i < n; i++) c.lineTo(L[i][0], L[i][1]);
      for (let i = n - 1; i >= 0; i--) c.lineTo(Rr[i][0], Rr[i][1]); c.closePath();
    }
    c.fill();
    c.beginPath(); for (const p of tree) if (p[0][2] > 2 && p[0][1] < -30) { c.moveTo(p[0][0] + p[0][2] / 2, p[0][1]); c.arc(p[0][0], p[0][1], p[0][2] / 2, 0, 7); } c.fill();
  }
  // Trees are baked once into pictures (a tree is thousands of ribbons; drawing them every frame would be slow)
  // build 512 (owner: "When the bomb hits it should wrinkle and trim the bush quite a bit"): the tree the first strike lands by, as it is after
  // the blast: every twig thinner than BURN_T of its trunk stripped away (each path cut where it thins past that, so nothing is left hanging),
  // and its limbs kinked, more the further from the foot (a smooth field of position, so joins stay joined); the flames sit on what is left
  const BURN_T = .08, BURN_A = 4, BURN_LEAN = -.23, BURN_SQ = .5, BURN_DROP = .4;      // build 514 (owner: "The branches should be shorter and it should be tilted"): cut at .13 (was .085), and the whole tree leans about 13 degrees left, away from the side the drones come from, pivoting on its foot
  function burntOak(seed) { const tr = oak(seed, false, 4); let wm = 0, H = 0; for (const p of tr) for (const [x, y, w] of p) { wm = Math.max(wm, w); H = Math.min(H, y); } H = -H || 1;
    const T = wm * BURN_T, out = [], drop = tr.map((p, i) => i > 0 && ((Math.sin((i + 1) * 91.7 + seed * 13.1) * 43758.5) % 1 + 1) % 1 < BURN_DROP);
    for (let i = tr.length - 1; i > 0; i--) if (!drop[i]) { const [sx, sy] = tr[i][0]; tr.forEach((p, j) => { if (drop[j] && j !== i && p.some(([x, y]) => Math.abs(x - sx) < 2.5 && Math.abs(y - sy) < 2.5)) drop[j] = false; }); }      /* a limb that still carries a kept twig stays, so nothing floats */
    let pi = 0; for (const p of tr) { const q = []; if (drop[pi++]) continue;      /* build 517 (owner: "Little less. Tighter bush more scraggly. Think top of a scraggly peak"): a share of the limbs gone, the crown drawn in narrow (BURN_SQ), its kinks sharper, like a wind-torn tree on a summit */
      for (const [x0, y, w] of p) { if (w < T) break; const x = x0 * (1 - (1 - BURN_SQ) * Math.min(1, -y / H * 1.6)), d = Math.min(1, Math.hypot(x, y) / H), A = BURN_A * d * d; const kx = x + A * Math.sin(y * .11 + x * .07 + seed), ky = y + A * .55 * Math.cos(x * .09 - y * .05 + seed * .3), cs = Math.cos(BURN_LEAN), sn = Math.sin(BURN_LEAN); q.push([kx * cs - ky * sn, kx * sn + ky * cs, w]); } if (q.length >= 2) out.push(q); }
    return out; }
  const CTREES_B = {};
  // build 529 (owner: "Can we do a painted bush here ... You could have painted one do before after explosion"): the burning tree PAINTED, before and after
  // the strike, one 2K sheet on green (sources/burning-bush/, about 15 cents), cut by cut-bush.py. Each made into a bake putTree can draw: its foot at
  // the code tree's, as tall as the code tree (the stripped one .93 of it), darkened toward the field's tree tone with its washes kept.
  const BUSHPIC = {}, BUSH_FX = { before: 479.5, after: 400.9 }, BUSH_H = { before: 1, after: .93 }, BUSH_INK = .72;
  ['before', 'after'].forEach(n => { const im = new Image(); im.onload = () => { BUSHPIC[n] = im; }; l2Later(() => { im.src = 'assets/l2-bush-' + n + '.webp?v=1'; }); });
  // build 710 (owner: "the fire on bush needs work", 56 cents spent on a clip): the bush's fire is a REAL filmed flame loop (sources/burning-bush/: a generated still of the bush alight, then a video of it; build 712 replaced the first, flames-on-black clip), the flames keyed out, 40 pictures at 12 a second, looped. FIRE_BOX: where the pictures sit on the tree's own 742 x 640 picture.
  const FIRE_BOX = { u: -20.6, v: -27.8, w: 783.5, h: 668 }, FIRE_N = 40; let FIREC = null, FIRE_T = null, fireLoader = null, fireGone = false;      /* build 964: the fire's 40 pictures (19 MB) are let go once the bush is behind him for good (fieldsBehind, fieldFree) and fetched again on a restart */
  l2Later(fireLoader = () => { const im = new Image(); im.onload = () => { const w = 380, h = 324, fs = []; let f = 0; const step = () => { for (let n = 0; n < 3 && f < FIRE_N; n++, f++) { const c = mk(w, h), k = c.getContext('2d'); k.drawImage(im, (f % 8) * w, Math.floor(f / 8) * h, w, h, 0, 0, w, h);
        fs.push(c); }      /* build 712: the pictures carry their own see-through (keyed from the filmed flames, sources/burning-bush/) */
      if (f < FIRE_N) setTimeout(step, 16); else FIREC = fs; }; setTimeout(step, 0); }; im.src = 'assets/l2-bush-fire.webp?v=3'; });
  function bushBake(n, code, col) { const im = BUSHPIC[n]; if (!im || !code) return null; const Hw = -code.y0 * BUSH_H[n], k = im.height / Hw, c = mk(im.width, im.height), g = c.getContext('2d');
    g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = css(col, BUSH_INK); g.fillRect(0, 0, c.width, c.height);
    return { c, x0: -BUSH_FX[n] / k, y0: -Hw, k, n }; }
  function bakeTree(tree, col, k) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of tree) for (const [x, y, w] of p) { x0 = Math.min(x0, x - w); x1 = Math.max(x1, x + w); y0 = Math.min(y0, y - w); y1 = Math.max(y1, y + w); }
    const c = mk(Math.ceil((x1 - x0) * k) + 4, Math.ceil((y1 - y0) * k) + 4), g = c.getContext('2d');
    g.setTransform(k, 0, 0, k, (2 - x0 * k), (2 - y0 * k)); g.fillStyle = css(col); ribbons(g, tree);
    return { c, x0: x0 - 2 / k, y0: y0 - 2 / k, k };
  }
  let MECHS = [];
  // build 5: the two farm machines are ONE painted picture (assets/mech.webp, a walking combine), toned flat and pale
  // twice, far off in the mist BEHIND the ghost trees: [x, parallax, size, tone]
  // build 9: flat SILHOUETTES (one tone, no inner detail), two poses (mech.webp header down, mech2.webp header lifted)
  function loadMech() { MECHS = []; [['mech', -217, .13, 1.71, .72, 1], ['mech2', 175, .085, 1.61, .81, 1]].forEach(m => { const im = new Image(); im.onload = () => { const c = mk(im.width, im.height), k = c.getContext('2d');
      k.drawImage(im, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = css(tone(m[4])); k.fillRect(0, 0, c.width, c.height);
      MECHS.push({ x: m[1], p: m[2], s: m[3], tn: m[4], b: { c, k: im.height / 560, x0: -530, y0: -556 } }); MECHS.sort((u, v) => u.p - v.p); }; im.src = 'assets/' + m[0] + '.webp?v=11'; }); }
  // build 9: a diffuse mist of its own (soft blobs, wrapping sideways), laid over the feet of the far things
  let FARMIST = null;
  // FLOTSAM IN THE FLOOD (build 281, owner: "The water in flood would be pretty deep so upright barrels aren't making a lot of sense -
  // also we should make sure everything fits with farming theme- are these oils style barrels appropriate?", then "Yes make swap"):
  // what a valley farm flood really carries off, all floating low: two round hay bales (about 1.5 m across, their round face toward
  // us, a little more than half under) and a plastic feed drum lying on its side, riding low, no steel hoops. The upright steel
  // oil drums of build 60 are gone: do not bring back. [x, parallax, kind ('b' bale, 'f' feed drum), tilt, how far sunk, seed]
  const OILD = [[-640, .66, 'b', .05, 84, 1], [-1000, .75, 't', .02, 14, 3]      /* build 753 (owner: remove the barrel and put the tyre there; it sinks when touched, like the bale). build 778 (owner: "the tire can be earlier so it's not sticking out in the background of the boat scene"): it floats early in the swim, before the bale (build 781: -1000; 778's -60 still showed behind the boat) */];      // build 305 (owner: "ok to have just one of an item and calmer"): one bale, the sign, the drum, spread along the water; build 700 (owner: "remove floating fence for now"): the gate is out
  // build 290 (owner: "Yes", to putting the painted props in): the bales are the painted round bale and a farm gate drifts among them,
  // tilted, one end deeper (sources/props: one 4K sheet in the figures' watercolour, cut free); each picture is toned once to its
  // depth's tone, keeping the painted detail (PROPT). Until a picture has come the code-drawn shape stands in.
  const PROPS = {}, PROPT = new Map();
  ['bale', 'gate'].forEach(n => { const im = new Image(); im.onload = () => { PROPS[n] = im; }; l2Later(() => { im.src = 'assets/prop-' + n + '.webp?v=1'; }); });
  ['heron-stand', 'heron-crouch', 'heron-up', 'heron-down', 'heron-down2', 'heron-up2', 'heron-climb', 'heron-climb2', 'heron-climb3', 'heron-m1', 'heron-m2', 'heron-m3', 'heron-m4', 'heron-m5', 'heron-m6', 'cat', 'tractor', 'pallet', 'tyre', 'pole', 'pole-can'].forEach(n => { const im = new Image(); im.onload = () => { PROPS[n] = im; }; l2Later(() => { im.src = 'assets/l2-' + n + '.webp?v=1'; }); });      /* build 743 (owner: a smoother heron): six more wingbeat pictures (sources/level2/heron/, 15 cents), the beat at 5 ticks a picture, eleven pictures; build 638: the heron and the flood's farm things (sources/flood-items, one 2K sheet, about 15 cents) */
  const PROP_W = { bale: 147, gate: 343, tyre: 84 };
  // THE POWER POLES OF THE RIDE (build 646): painted weathered wooden poles (sources/level2/poles, one 2K sheet, about 15 cents; their crossarms
  // trimmed to one bracket each, never a cross). poleAt(k): where the far or near pole stands on the screen; its base, scale and lean.
  const POLE_U = 1078 / 1100, POLES = { near: { im: 'pole', p: 1.1, dx: 260, lean: -.03, flip: 1, sink: 330, dy: 85,      /* owner: "front pole could be a little bit lower" */ ax: .263, ins: [[.62, .06], [.91, .047]] }, far: { im: 'pole-can', p: .8, dx: -160, lean: .07, ax: .157, ins: [[.19, .004], [.84, .009]], sink: 260 } };
  function poleAt(k) { const Q = POLES[k], cx = cam.cx, z = cam.z, wl = cam.wl, hor = cam.wl - 140 * cam.z, mx = HX + FERRY * FT(WIRE_U)[0] - 40, s = z * Q.p * .72, gx = ((mx + Q.dx) * Q.p - cx * Q.p) * z + VW / 2;
    const gy = hor + (wl - hor) * GQ(Q.p) + (Q.dy || 0) * s; return { Q, gx, gy, s }; }
  function feetFog(c, x, y, w, h) { c.save(); c.translate(x, y); c.scale(1, h / w); const g = c.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, 'rgba(226,222,210,.97)'); g.addColorStop(.5, 'rgba(226,222,210,.65)'); g.addColorStop(1, 'rgba(226,222,210,0)'); c.fillStyle = g; c.fillRect(-w, -w, 2 * w, 2 * w); c.restore(); }      /* build 753: a soft pool of ground mist round a far machine's feet, no edges */
  function poleDraw(c, nm, P, a) { const im = PROPS[nm]; if (!im) return; const { Q, gx, gy, s } = P, w = im.width * POLE_U * s, h = im.height * POLE_U * s, sk = (Q.sink || 0) * s, col = mix(tone(.62 - .4 * Math.min(1, Q.p)), tone(.8), nm === 'pole' ? .22 : 0);      // build 700: the near pole a little paler, so it does not out-dark the two men
    c.save(); c.globalAlpha = a; if (Q.sink) { c.beginPath(); c.rect(gx - w * 2, -1e4, w * 4, gy + 1e4); c.clip(); } c.translate(gx, gy + sk); c.rotate(Q.lean); if (Q.flip) c.scale(-1, 1); c.drawImage(propToned(nm, col), -Q.ax * w, -h, w, h); c.restore();
    return (u, v) => { const lx = (u - Q.ax) * w, ly = -h + v * h; return [gx + lx * Math.cos(Q.lean) - ly * Math.sin(Q.lean), gy + sk + lx * Math.sin(Q.lean) + ly * Math.cos(Q.lean)]; }; }
  // RIPPLES ROUND WHAT STANDS OR FLOATS IN THE WATER (build 699, owner: "should be ripples around tire"): two slow rings from each thing's waterline, one dark trough with a light crest under it, never more than a hair
  function ripplesAt(c, gx, gy, rx0, s, seed, al = 1, front = false) {      /* build 749 (owner: the rings cannot go through the tyre): front = only the near half of each ring, ending at the waterline on either side of the thing */
    c.save(); c.lineWidth = Math.max(.7, 1.2 * cam.z);
    for (let k = 0; k < 2; k++) { const u = (((G.t / 210 + k / 2 + seed * .37) % 1) + 1) % 1, fa = al * Math.min(1, u * 5) * (1 - u) * .55, rx = rx0 * (1.05 + 1.1 * u), ry = Math.max(1.2, rx * .085 * (1 + u));
      c.strokeStyle = css(tone(.32)); c.globalAlpha = fa; c.beginPath(); c.ellipse(gx, gy + .6, rx, ry, 0, 0, front ? Math.PI : Math.PI * 2); c.stroke();
      c.strokeStyle = css(mix(tone(.7), LIGHT, .5)); c.globalAlpha = fa * .8; c.beginPath(); c.ellipse(gx, gy + .6 + 1.4 * cam.z, rx * 1.01, ry * 1.04, 0, 0, front ? Math.PI : Math.PI * 2); c.stroke(); }
    c.restore(); }
  function drawNearPole(c, a) { if (!PROPS.pole || !PROPS['pole-can'] || !['ferry', 'look', 'help'].includes(ph)) return; const N = poleAt('near'), F = poleAt('far');
    if (Math.max(N.gx, F.gx) < -400 || Math.min(N.gx, F.gx) > VW + 400) return;
    const at = (P, u, v) => { const { Q, gx, gy, s } = P, im = PROPS[Q.im], w = im.width * POLE_U * s, h = im.height * POLE_U * s, sk = (Q.sink || 0) * s, lx = (u - Q.ax) * w * (Q.flip ? -1 : 1), ly = -h + v * h; return [gx + lx * Math.cos(Q.lean) - ly * Math.sin(Q.lean), gy + sk + lx * Math.sin(Q.lean) + ly * Math.cos(Q.lean)]; };
    // the two wires, from the near pole's insulators to the far pole's, each a hanging curve (sampled as a catenary), thicker near us
    c.save(); c.globalAlpha = a; c.strokeStyle = css(tone(.16), .85); c.lineCap = 'round';
    for (let i = 0; i < 2; i++) { const [x0, y0] = at(N, ...N.Q.ins[i]), [x1, y1] = at(F, ...F.Q.ins[i]), sag = 38 * cam.z + 10 * i * cam.z + 16 * cam.z * pokeWob('wire', 150, .16 + .03 * i);      /* build 659: touched, the wires sway and settle */
      TOUCH_HIT.push({ id: 'wire', x: (x0 + x1) / 2, y: (y0 + y1) / 2 + sag, r: 40, kind: 'wire' });
      for (let k = 0; k < 24; k++) { const t0 = k / 24, t1 = (k + 1) / 24, y = t => lerp(y0, y1, t) + sag * 4 * t * (1 - t) * (1 + .15 * Math.cosh(2 * (t - .5)) - .15);
        c.lineWidth = Math.max(.7, lerp(2.4, 1, t0) * cam.z * 1.6); c.beginPath(); c.moveTo(lerp(x0, x1, t0), y(t0)); c.lineTo(lerp(x0, x1, t1), y(t1)); c.stroke(); } }
    c.restore();
    { const [px, py] = at(N, N.Q.ax, .35), [qx, qy] = at(N, N.Q.ax, .75); TOUCH_HIT.push({ id: 'wire', x: px, y: py, r: 36, kind: 'wood' }, { id: 'wire', x: qx, y: qy, r: 36, kind: 'wood' }); }      // build 659: the pole knocks, and the wires shiver with it
    // build 646 (owner: "you should be able to see the base in the water with ripples around it"): its foot in the water, a faint broken
    // reflection under it and slow rings round it
    { const im = PROPS.pole, { Q, gx, gy, s } = N, w = im.width * POLE_U * s, h = im.height * POLE_U * s, sk = Q.sink * s, col = tone(.5);
      const wx0 = gx + Math.sin(Q.lean) * sk;      /* where the leaning trunk meets the water */
      c.save(); c.globalAlpha = a * REFL_A; c.beginPath(); c.rect(gx - w, gy, 2 * w, h - sk); c.clip(); c.translate(gx, gy); c.scale(1, -1); c.translate(0, sk); c.rotate(Q.lean); if (Q.flip) c.scale(-1, 1); c.drawImage(propToned('pole', col), -Q.ax * w, -h, w, h); c.restore();      /* build 743 (owner: the pole's shadow is not lined up): the mirror image of the leaning pole, mirrored about the water line, not an upside-down copy standing straight */      /* build 670 (owner: "The closest pole still needs reflection"): it was shifted down by twice its sunk part, so it fell below the picture */
      c.save(); c.strokeStyle = css(mix(tone(.45), LIGHT, .35)); c.lineWidth = Math.max(.6, 1.3 * cam.z);
      for (let k = 0; k < 3; k++) { const u = ((G.t / 520 + k / 3) % 1), fa = .38 * a * smooth(0, .3, u) * (1 - u), rx = (16 + 62 * u) * s * 3, ry = (2.6 + 6.5 * u) * s * 3; c.lineWidth = Math.max(.8, 1.3 * cam.z);      /* build 787 (owner: "more subtle and not move quite as much"): three, a third as strong, a third as fast, spreading about half as far */      /* build 650 (owner: "can you put ripple rings around base of close telephone pole"): clearer, each a dark trough with a light crest under it */
        c.strokeStyle = css(tone(.2)); c.globalAlpha = Math.min(1, fa * 1.1); c.beginPath(); c.ellipse(wx0, gy + 1, rx, ry, 0, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = css(mix(tone(.6), LIGHT, .5)); c.globalAlpha = Math.min(1, fa * 1.1); c.beginPath(); c.ellipse(wx0, gy + 1 + 2 * cam.z, rx * 1.01, ry * 1.04, 0, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = css(tone(.3), .55 * a); c.beginPath(); c.ellipse(gx + 2 * s, gy + 1, 15 * s * 3, 2.2 * s * 3, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    poleDraw(c, 'pole', N, a); }
  // build 753 (owner: "maybe spend .56 on animation and include the heron with it and maybe a couple other things"): one video (sources/level2/animals/, 56 cents) of OUR painted heron, bear
  // and ducks animated in place on green, cut into three looped sheets with their own see-through (cut-animals.py): 18, 24 and 16 pictures at 12 a second. Each picture becomes PROPS['heron-v0'..],
  // ['bear-v0'..], ['ducks-v0'..]; .ou turns its pixels back into the old sprites' units, WLF is where the waterline lies in a picture (share of its height)
  const VSPR = { 'heron-v': { n: 18, w: 324, h: 308, ou: 1 / (1.5 * .55), wlf: 1 }, 'bear-v': { n: 24, w: 319, h: 99, ou: 1 / (1.2 * .55), wlf: 150 / 180 } }      /* the ducks sheet is no longer loaded (owner: remove ducks): its pictures were memory for nothing */, VANIM = {};
  for (const nm in VSPR) l2Later(() => { const im = new Image(), d = VSPR[nm]; im.onload = () => { let f = 0; const step = () => { for (let q = 0; q < 3 && f < d.n; q++, f++) { const c = mk(d.w, d.h); c.getContext('2d').drawImage(im, (f % 6) * d.w, Math.floor(f / 6) * d.h, d.w, d.h, 0, 0, d.w, d.h); c.ou = d.ou; c.wlf = d.wlf; PROPS[nm + f] = c; } if (f < d.n) setTimeout(step, 16); else VANIM[nm] = true; }; setTimeout(step, 0); }; im.src = 'assets/l2-' + nm + '.webp?v=3'; });
  const FTHINGS = [['tractor', 1250, .7, 4.71, .48, .04], ['pallet', 3250, .86, 1.2, .6, .03]];      /* build 826 (owner: "Remove last floating item"): the upturned rowboat before the far bank is out: do not bring back */      // its width in the flotsam's own units (about 98 to the metre)
  function propToned(n, col) { const key = n + col.join(','); let c = PROPT.get(key); if (c) return c; let im = PROPS[n]; const im0 = im; c = mk(im.width, im.height); const k = c.getContext('2d');
    if (n === 'pole' || n === 'pole-can') { const w = im.width, h = im.height, sm = mk(Math.ceil(w / 2), Math.ceil(h / 2)), sk = sm.getContext('2d'), e = mk(w, h), ek = e.getContext('2d'); sk.imageSmoothingEnabled = true; sk.drawImage(im, 0, 0, sm.width, sm.height);
      ek.imageSmoothingEnabled = true; ek.drawImage(sm, 0, 0, w, h); ek.globalAlpha = .5; ek.drawImage(im, 0, 0); ek.globalAlpha = 1;      /* build 741 (owner: the poles are slightly too detailed, and the far one's canister is white at the top): half the pole's own detail, its bolts, hooks and glints softened ... */
      if (n === 'pole-can') ek.clearRect(w * .3, h * .135, w * .7, h * .18);      /* ... and the far pole's transformer taken off */
      if (n === 'pole') { ek.clearRect(w * .43, h * .16, w, h); ek.clearRect(0, h * .16, w * .09, h); }      /* the climbing pegs on its sides taken off */
      ek.globalCompositeOperation = 'source-atop'; { const g = ek.createLinearGradient(0, 0, 0, h * .16); g.addColorStop(0, 'rgba(85,85,85,.62)'); g.addColorStop(.5, 'rgba(85,85,85,.4)'); g.addColorStop(1, 'rgba(85,85,85,0)'); ek.fillStyle = g; ek.fillRect(0, 0, w, h * .16); }      /* build 743 (owner: the very tops look cut into grey): a long fade, not a hard band */      /* the white insulator tips toned down to the pole's own grey */
      im = e; }
    k.drawImage(im, 0, 0); k.globalCompositeOperation = 'multiply'; k.fillStyle = css(mix(col, LIGHT, .25)); k.fillRect(0, 0, c.width, c.height);
    if (n === 'mailbox') { k.globalCompositeOperation = 'source-atop'; k.fillStyle = css(mix(col, LIGHT, .25), .5); k.fillRect(0, 0, c.width, c.height); }      // build 700 (owner: "mailbox looks off ... more monochromatic like other elements"): its painted lights and darks were the strongest of any thing in the flood; half a veil of its own tone, so it sits in the same grey
    k.globalCompositeOperation = 'destination-in'; k.drawImage(im, 0, 0); PROPT.set(key, c); return c; }
  // AN EASTER EGG (build 284, owner: "Easter egg -When you click on bobbing things they sink"): a touch on a bale or the drum sends it
  // down: it tips a little and sinks under gravity (slow at first, faster as it fills), with a soft plop, rings spreading on the water
  // and a few bubbles coming up after it; it stays down. SUNK: the touch's time for each piece; FLOT_HIT: where each is on the screen.
  let SUNK = {}, FLOT_HIT = [];
  // BUILD 660, EVERYTHING ANSWERS A TOUCH (owner: "like level one can you make basically everything clickable even if very slight reaction"):
  // the fields' trees, the shed and the harvester; the flood's things, the heron, the power poles and their wires, the boat, the far bank's
  // tree. Far things are hit boxes on the screen (TOUCH_HIT, filled as they are drawn); the near ground's are worked out in world units in
  // touch(). A touch gives a small sound of the thing's own stuff (stuffSound) and a small move: a rock, a bob, a wire's sway, a few twigs,
  // motes or rust flakes (PUFFS, worked out from their start, so nothing ticks them), a ring on the water. Never a ding.
  let TOUCH_HIT = [], POKE = {}, PUFFS = [];
  const poked = (id, d = 80) => { const t = POKE[id] == null ? 1e9 : G.t - POKE[id]; return t >= 0 && t < d ? 1 - t / d : 0; };
  const pokeWob = (id, d = 80, f = .3) => { const k = poked(id, d); return k ? Math.sin((G.t - POKE[id]) * f) * k * k : 0; };
  function tPuff(x, y, kind, n, world, sc = 1) { for (let i = 0; i < n; i++) PUFFS.push({ x, y, kind, world, sc, t0: G.t, a: Math.random() * 6.28, vx: (Math.random() - .5) * (kind === 'dust' ? .9 : .7), vy: kind === 'dust' ? -.25 - Math.random() * .35 : -.4 - Math.random() * .8, life: kind === 'dust' ? 90 + Math.random() * 50 : 60 + Math.random() * 40, d: i * 2 }); if (PUFFS.length > 120) PUFFS.splice(0, PUFFS.length - 120); }
  function stuffSound(kind) { if (!audio()) return;
    if (kind === 'wood') { if (typeof knockWood === 'function') knockWood(0, .45); else hiss(900, 2, .02, .12); }
    else if (kind === 'metal') { const f = 470 + Math.random() * 90; sweep(f, f * .985, 1.1, .011, true); sweep(f * 2.76, f * 2.71, .6, .005, true); hiss(2600, 3, .008, .07); }
    else if (kind === 'twig') { hiss(3400, 1.1, .011, .28); hiss(5400, 2, .006, .16, 'bandpass', .06); hiss(2200, 1.5, .005, .2, 'bandpass', .14); }
    else if (kind === 'wire') { const f = 610 + Math.random() * 40; sweep(f, f * .96, 1.8, .009, true); sweep(f * 2.01, f * 1.93, 1.2, .0035, true); }
    else if (kind === 'rubber') { hiss(520, 1.4, .024, .16); sweep(560, 430, .18, .012); }
    else if (kind === 'hull') { if (typeof knockWood === 'function') knockWood(0, .3); hiss(760, 2.5, .012, .35, 'bandpass', .02); }
    else if (kind === 'water') { if (!(typeof sfxPlay === 'function' && sfxPlay('bog-plop', 3, .22))) hiss(900, 1.5, .02, .2); } }
  // one piece in its own units (about 98 to the metre), standing on 0, drawn in its tone col
  function catMew() { if (!audio() || typeof SFXG === 'undefined') return; try { const t = AC.currentTime, o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(940, t + .16); o.frequency.linearRampToValueAtTime(620, t + .5); f.type = 'bandpass'; f.frequency.setValueAtTime(1300, t); f.frequency.linearRampToValueAtTime(2100, t + .2); f.frequency.linearRampToValueAtTime(1400, t + .5); f.Q.value = 3.5;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.1, t + .05); g.gain.exponentialRampToValueAtTime(.0006, t + .55); o.connect(f); f.connect(g); g.connect(SFXG); o.start(t); o.stop(t + .6); } catch (e) {} }      /* build 753: a kitten's small mew, made in code, high enough to carry on a phone */
  function flotsam(c, kind, seed, col) {
    const pn = kind === 'b' ? 'bale' : kind === 'g' ? 'gate' : kind === 't' ? 'tyre' : null;
    if (pn && PROPS[pn]) { const t = propToned(pn, col), w = PROP_W[pn], h = w * t.height / t.width; c.drawImage(t, -w / 2, -h, w, h); return; }
    if (kind === 'g') return;
    if (kind === 's') { c.fillStyle = css(col); c.fillRect(-4, -128, 8, 140); c.beginPath(); c.moveTo(0, -215); c.lineTo(48, -167); c.lineTo(0, -119); c.lineTo(-48, -167); c.closePath(); c.fill(); return; }      // a road sign on its post, its face plain (an arrow read as a cross)
    const dk = css(mix(col, [10, 12, 16], .35)), lt = mix(col, LIGHT, .3);
    c.fillStyle = css(col);
    if (kind === 'b') {      // a round bale, its face: a slightly ragged circle, the rolled layers as faint rings, a pale catch of light on its top
      const R = 72, cy = -R; c.beginPath();
      for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, r = R * (1 + .025 * Math.sin(a * 7 + seed) + .015 * Math.sin(a * 13 + 2 * seed)); i ? c.lineTo(r * Math.cos(a), cy + r * Math.sin(a)) : c.moveTo(r * Math.cos(a), cy + r * Math.sin(a)); }
      c.closePath(); c.fill(); c.save(); c.clip();
      const g = c.createLinearGradient(0, cy - R, 0, cy + R); g.addColorStop(0, css(lt, .45)); g.addColorStop(.45, css(lt, .1)); g.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = g; c.fillRect(-R - 4, cy - R - 4, 2 * R + 8, 2 * R + 8);
      c.strokeStyle = dk; c.globalAlpha *= .35; c.lineWidth = 2.2; for (const r of [16, 31, 46, 60]) { c.beginPath(); c.arc(2, cy + 2, r, 0, Math.PI * 2); c.stroke(); }
      c.restore(); return;
    }
    // a plastic feed drum on its side: a capsule, rounded ends, a shallow moulded rib near each end, shaded as a cylinder
    c.beginPath(); if (c.roundRect) c.roundRect(-46, -58, 92, 58, 18); else c.rect(-46, -58, 92, 58); c.fill(); c.save(); c.clip();
    const g = c.createLinearGradient(0, -58, 0, 0); g.addColorStop(0, 'rgba(0,0,0,.2)'); g.addColorStop(.3, css(lt, .45)); g.addColorStop(.55, css(lt, .12)); g.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = g; c.fillRect(-50, -62, 100, 66);
    c.fillStyle = dk; c.globalAlpha *= .5; for (const x of [-30, 30]) c.fillRect(x - 1.2, -58, 2.4, 58);
    c.restore();
  }
  let MISTB = null, MISTDK = null, VEIL = null;      // VEIL: build 454's soft-edged mist bank on the water
  // build 785 (owner: a faint vertical line near the far harvester): a mist drawn in tiles met at a part of a pixel and left a hairline; every tile's edge now falls on a whole pixel of the screen
  function tiles(c, im, off, w, y, h) { const S = cv.width / VW; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const W = Math.round(w * S), y0 = Math.round(y * S), H = Math.round(h * S); for (let x = Math.round(off * S); x < VW * S; x += W) c.drawImage(im, x, y0, W, H); c.restore(); }
  function farMist() { if (FARMIST) return FARMIST; const c = mk(512, 96), k = c.getContext('2d'); let sd = 41; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) { const x = rnd() * 512, y = 30 + rnd() * 44, r = 34 + rnd() * 54, a = .1 + rnd() * .13;
      for (const dx of [-512, 0, 512]) { const g = k.createRadialGradient(x + dx, y, 0, x + dx, y, r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); k.fillStyle = g; k.save(); k.translate(x + dx, y); k.scale(2.6, .5); k.translate(-x - dx, -y); k.fillRect(x + dx - r, y - r, 2 * r, 2 * r); k.restore(); } }
    // tinted to the level's light once
    k.globalCompositeOperation = 'source-in'; k.fillStyle = css(LIGHT); k.fillRect(0, 0, 512, 96); return FARMIST = c; }
  // build 789 (owner: "make its reflection wavy or faded to fit with mud"): a little tree's reflection laid in thin rows that wander sideways, more with depth, and thin away
  function reflTree(c, b, x, gy, s, al) { const W = b.c.width / b.k * s, g0 = -b.y0 * b.k, H = g0 / b.k * s, n = Math.max(8, Math.ceil(H / 3)), sh = g0 / n; for (let k = 0; k < n; k++) { const v = k / n, dx = (1 + 9 * v) * s * 4 * (Math.sin(k * .9 + G.t * .03) + .6 * Math.sin(k * 2.3 - G.t * .043)); c.globalAlpha = al * Math.pow(1 - v, 1.3); c.drawImage(b.c, 0, g0 - (k + 1) * sh, b.c.width, sh, x + b.x0 * s + dx, gy + v * H, W, H / n + .4); } }
  const putTree = (c, b, x, y, s, sy = s) => c.drawImage(b.c, x + b.x0 * s, y + b.y0 * sy, b.c.width / b.k * s, b.c.height / b.k * sy);
  // FIBRE CAUGHT ON A FAR THING (a machine or a tree; b its bake): its top outline is read once from the bake, then a few
  // lines are laid over it from high point to high point, sagging between, and a few more run from a high point down to the
  // fields either side, as lines from spent drones lie over whatever stood in their way (owner's photographs)
  function drapes(b, seed, nO = 5, nG = 9) { if (b.fib) return b.fib; const c = b.c, w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, T = [];
    for (let i = 1; i < 40; i++) { const col = Math.floor(w * i / 40); for (let row = 0; row < h; row++) if (d[(row * w + col) * 4 + 3] > 140) { T.push([b.x0 + col / b.k, b.y0 + row / b.k]); break; } }
    const r = rngS(seed), F = [], ext = (b.c.width / b.k) * .5; if (T.length < 3) return b.fib = F;
    T.sort((u, v) => u[0] - v[0]);
    const hi = T.filter(t => t[1] < b.y0 * .35 + (b.y0 + b.c.height / b.k) * .65);      // the upper part of the thing
    const P = hi.length > 2 ? hi : T;
    for (let k = 0; k < nO; k++) { const i = Math.floor(r() * (P.length - 2)), j = Math.min(P.length - 1, i + 2 + Math.floor(r() * 6)); F.push({ a: P[i], b: P[j], sag: 8 + 30 * r() }); }
    for (let k = 0; k < nG; k++) { const A = P[Math.floor(r() * P.length)], sd = r() < .5 ? -1 : 1; { let dx = sd * ext * (1.3 + 2.6 * r()); if (b.fibCapL && A[0] + dx < -b.fibCapL) dx = -b.fibCapL - A[0] - 40 * r(); F.push({ a: A, b: [A[0] + dx, 2 + 22 * r()], gr: 1.6 + 1.6 * r() }); } }      /* build 753 (owner: the cables should not run from the harvester past the shed, take out the super long ones): fibCapL stops a thing's leftward lines short (NMECH: before the shed) */      // long and low, far out over the fields (short steep ones read as tent ropes)
    if (b.fibDrop != null) F.splice(b.fibDrop, 1);      /* build 787 (owner: "one less cable on the big harvester"): the one across its shovel arm */
    return b.fib = F; }
  // build 414 (owner: "make sure those lines are there from the location they first appear"): how far a thing's draped lines reach either side
  // of it (in its own units), so it is drawn, lines and all, as soon as any of its lines could be on screen, not only once the thing itself is
  function fibReach(b, seed) { if (!b || !b.c) return 0; if (b.reach != null && b.reachSd === seed) return b.reach; const F = seed >= 400 ? drapes(b, seed, 0, 3) : seed >= 300 ? drapes(b, seed, 3, 0) : drapes(b, seed); let m = 0;
    for (const f of F) m = Math.max(m, Math.abs(f.a[0]), Math.abs(f.b[0])); b.reachSd = seed; return b.reach = m; }
  function drapeLines(c, b, seed, gx, gy, s, tn, sunX, col, disc, cx, into, lw) { const P = into || [], z = cam.z;
    for (const f of (seed >= 400 ? drapes(b, seed, 0, 3) : seed >= 300 ? drapes(b, seed, 3, 0) : drapes(b, seed))) {      // a bush (seed 300 on) carries three over its own branches and none running off it: build 787 (owner: "a couple more on the bushes ... remove these dark fine lines in water": the long ones off the flood's bushes lay on the water as dark hairlines)
      const pts = [], N = seed >= 400 ? 30 : s < .5 ? 6 : 12; for (let i = 0; i <= N; i++) { const t = i / N, ux = lerp(f.a[0], f.b[0], t), uy = f.gr ? lerp(f.a[1], f.b[1], 1 - Math.pow(1 - t, f.gr)) : lerp(f.a[1], f.b[1], t) + f.sag * 4 * t * (1 - t);      // gr: down from the thing, then lying along the ground
        pts.push([gx + ux * s, gy + uy * s, ux * 2 + seed * 50]); }
      P.push({ pts, w: lw || Math.max(.4, .5 * z), base: css(tone(Math.round((tn - .1) * 10) / 10), .45), g: .8, sd: seed }); }
    if (!into) fibres(c, P, sunX, col, disc, cx); }      // into: gathered, to be stroked together in one pass
  let HOLEC = null, mudA = 1, coughT = 0; const MISTY = .5, MUD_OPEN = .14, REFL_A = .45, HERON = { t0: 0 }, BEAR = { t0: 0, x: 0 }, HR_CLIMB = 55, HR_BEAT = ['heron-up', 'heron-m1', 'heron-m2', 'heron-m3', 'heron-m4', 'heron-down2', 'heron-down', 'heron-m5', 'heron-climb3', 'heron-m6', 'heron-up2'], HR_UP = ['heron-climb2', 'heron-climb', 'heron-climb3', 'heron-climb'];      // build 658: the heron's flight pictures, in order (seven ticks each)
  let SHB = null, FARMUD = [], FARMUD2 = [], mudDk = null, mudLt = null, shC = null, mistC = null, fogC = null, SHN = [], SH0 = [];
  // build 111 (owner: "make level 2 load fast too"): the three mud textures (mudMap, mudDk, mudLt) took about 3 s to compute on the level's
  // first start (a noise sum for every pixel of a 2650 x 270 strip). They are baked once into pictures (tools/bake-l2.js writes
  // assets/l2-mud*.webp) that load with the page; build() uses them when they match the strip's size and computes them only if they
  // are missing or stale (or with ?rebake). Change the mud's look in build() and run the bake tool again, or the old pictures are used.
  const BAKED = {}, MUD_BAKE_V = 1, REBAKE = /[?&]rebake/.test(location.search);
  if (!REBAKE) for (const k of ['mudmap', 'muddk', 'mudlt']) { const im = new Image(); im.onload = () => { BAKED[k] = im; }; l2Later(() => { im.src = 'assets/l2-' + k + '.webp?v=' + MUD_BAKE_V; }); }
  const baked = k => { const im = BAKED[k]; return im && im.width === MUD_W * (k === 'mudmap' ? 1 : MUDK) && im.height === MUD_H * (k === 'mudmap' ? 1 : MUDK) ? im : null; };
  let FIBRE = null, SHRUBS = [], SHORE = null, OAK = null, GHOSTS = null, skyMist = null, skyClear = null, paper = null, threads = null, puff = null, fogBank = null, mudMap = null, built = false;
  function build() {
    if (built) return; built = true;
    OAK = bakeTree(oak(18), tone(.02), 1.3);
    // THE SHORES ARE CONTOURED (owner: "the shore on the right side looks a little flat and unnatural"; then, of grass and
    // reeds: "too busy - I liked old clean lines - I meant right shore was just too flat (vs contoured slightly)"): the
    // land stays one clean silhouette; beyond where people stand it swells and dips gently, and the oak's foot flares.
    SHORE = true;
    // build 10: a 5th entry marks a tree of the PLAIN's composition (one, framing the left; it never crosses a machine); the others belong to the mire and come in as the machines go
    GHOSTS = [[-760, .5, 3, .8], [-1500, .36, 5, .88], [-230, .3, 9, .9], [-2300, .42, 12, .86], [-3100, .4, 14, .85], [-1075, .5, 21, .8, 1]]
      .map(g => { const t = oak(g[2], false, 3); return { x: g[0], p: g[1], pl: !!g[4], tn: g[3], b: bakeTree(t, tone(g[3]), .7), d: bakeTree(t, tone(.74 - g[1] * .42), .7) }; });   // d (build 7): a darker copy for the plain, where the trees stand in front of the far machines
    // SHRUBS IN THE SWAMP (owner: "we need more shrubbery to highlight cables", then "too much, the opening scene looked
    // great without more schrubbery... just when we entered swamp area there wasn't any"): none on the plain; low bare
    // bushes stand in the far mire at many depths, coming in as the mire's ghost trees do, one tone each by depth (nearer
    // darker), with fibre caught over them (drapes), running down and away along the mud (lines strung from bush to bush
    // read as a fence: not drawn)
    { const r = rngS(77); SHRUBS = [];
      // build 305 (owner: "bushes need to vary in size depending on where they are ... bushes at pilgrims level should be biggest ... match the tone of
      // that level"; "too many bushes"): seven, spread along the water, each sized by its depth alone (all one real size, about 3 m, seen at
      // that distance) and toned like the mire's rows at that depth, a step darker
      for (let k = 0; k < 7; k++) { const p = .42 + .36 * ((k * 3) % 7) / 6,      // build 306 (owner: "bushes in mud should always be back a bit from pilgrims level"): no nearer than .78
        t = oak(610 + k * 7, false, 3), q = (p - .3) / .7, tn = clamp((.4 + (.84 - .4) * Math.pow(1 - q, 1.1)) * .82), b = bakeTree(t, tone(tn), .5); b.n = 170 / (b.c.height / b.k); SHRUBS.push({ x: -900 + (BANK0 - 600 + 900) * (k + .25 + .5 * r()) / 7, p, sc: 1, tn, b }); }      // build 277 (owner: "the little bushes near barn don't look so good, the trees earlier are great, can make a few bushes using same style"): eleven little bare trees in the trees' own style (was 30 of the 'bush' kind)
      { const T = FTHINGS[0]; SHRUBS = SHRUBS.filter(h => { const o = h.x - T[1] * h.p; return o < -330 || o > 330; }); }      /* build 784 (owner: "tree right next to tractor can go"): none stands within about three metres of the tractor as the boat goes by it */
      SHRUBS.sort((u, v) => u.p - v.p); SHRUBS.shift(); { const h = SHRUBS.reduce((a, b) => (a.x + 300 * a.p < b.x + 300 * b.p ? a : b)); h.x = FTHINGS[0][1] * h.p + 620; } }      /* build 789 (owner: the first bush in the water "seems out of place ... or move [it] to the far right"): it stands past the tractor now, seen only once the boat is on its way */      /* build 788 (owner: "one or two less bushes in distance"): the farthest of the flood's bushes out, and one of the fields' far trees (GHOSTS, -1950) */
    // 2100: two farm machines far off over the fields (build 5), see loadMech
    loadMech();
    // two skies baked once (misty and clear) and mixed by the mist; the far light is drawn over them live
    const sky = (skyV, mistV) => { const c = mk(240, 135), k = c.getContext('2d'), d = k.createImageData(240, 135);
      for (let j = 0; j < 135; j++) for (let i = 0; i < 240; i++) {
        const fy = j / 134, cl = cloudN(i * .016, j * .06), cl2 = cloudN(i * .05 + 40, j * .16 + 3);
        let v = lerp(skyV, .97, Math.pow(fy, 1.25)) + (smooth(.42, .72, cl) * .34 + (cl2 - .5) * .1) * (1 - fy * .75);
        v = lerp(v, .93, mistV * .62 + (1 - mistV) * .5 * smooth(.8, 1, fy));
        const col = tone(v), o = (j * 240 + i) * 4; d.data[o] = col[0]; d.data[o + 1] = col[1]; d.data[o + 2] = col[2]; d.data[o + 3] = 255;
      }
      k.putImageData(d, 0, 0); return c; };
    skyMist = sky(.36, 1); skyClear = sky(.24, .2); skyBake();
    paper = mk(256, 256); { const c = paper.getContext('2d'), d = c.createImageData(256, 256), r = rngS(5);
      for (let i = 0; i < d.data.length; i += 4) { const v = 200 + r() * 55; d.data[i] = v; d.data[i + 1] = v - 1; d.data[i + 2] = v - 4; d.data[i + 3] = 255; }
      c.putImageData(d, 0, 0); }
    // thin mist lying low over the water: drawn small and stretched, so it is soft
    // one soft round of mist, drawn many times over for the banks of mist that hide Help and the steps (build 106)
    puff = mk(64, 64); { const c = puff.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, css(tone(.93), 1)); g.addColorStop(.5, css(tone(.93), .6)); g.addColorStop(1, css(tone(.93), 0)); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }
    // THE MIST ROUND HELP, build 118 (owner: "make fog / mist around help less circular"): one long bank baked once from
    // cloud noise: a ragged top, tall and thick at its left end (where Help stands) and lower and thinner to the right,
    // torn into wisps, its left edge uneven. No round shapes. Drawn small and stretched, so it is soft.
    // THE SLOUGH IS MUD WITH POOLS IN IT (build 132, owner: "maybe reflection can taper on as we go right. think pools and
    // mud and how they interact - really stress big picture thinking"). One map of the whole surface between the banks
    // says, for every place, mud (opaque, dull, nothing mirrored) or standing water (clear: it mirrors). By the home
    // bank it is all mud; going right, small flat pools open in it, grow, join, and by the far bank it is open water
    // with only a few tongues of mud. The mirror is never faded: a place either mirrors or it does not, and "more
    // reflection to the right" comes from more water. Pools are long and flat (we see them edge-on) and bigger toward
    // us. mudMap: 1 px to the unit across, MUD_H rows down from the surface line; white, its alpha = mud.
    // THE MUD IS ONE STYLE, FAR AND NEAR (build 298, owner: "i think we need to get mud from beyond in front not the other
    // way around. it just needs to coalesce more on the left than the right"; the far mud's wavy look was liked in build 293).
    // Both are rows of long flat patches with wavy tops and bottoms (lay, wavy). By the home bank the patches are long and
    // close, so they run together into one mass of mud with only slits of water; going right they shorten and part, and open
    // water lies between them. FARMUD: the rows running back from the surface line to the horizon (q = how near, drawn each
    // frame in draw()); the near mud is the same patches baked into mudMap, which hides the mirror wherever there is mud.
    const lay = (rnd, x0, x1, hk, gk = 1) => { const ps = [];
      for (let x = x0; x < x1;) { const c = 1 - .9 * wetAt(x), L = 110 + 640 * c * rnd() + 60 * rnd();
        if (rnd() < .3 + .7 * c) ps.push({ x, L, h: hk * (.8 + .5 * rnd()), s: rnd() * 9 }); x += L + 4 + 260 * gk * Math.pow(1 - c, 1.3) * rnd(); }
      return ps; };
    FARMUD = []; { let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k < 14; k++) { const q = Math.pow((k + 1) / 14, 1.35); FARMUD.push({ q, ps: lay(rnd, START - 1500, BANK0 + 900, 14) }); } }
    FARMUD2 = []; { let sd = 91; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (const q of [1.08, 1.2, 1.34, 1.52, 1.76, 2.06, 2.45]) FARMUD2.push({ q, ps: lay(rnd, START - 1500, BANK0 + 900, 11, 1.2) }); }      /* build 749 (owner: the same grey patches below him when he swims, not only above and beyond) */
    if (baked('mudmap') && baked('muddk') && baked('mudlt')) { mudMap = baked('mudmap'); mudDk = baked('muddk'); mudLt = baked('mudlt'); } else {      // build 111: the baked pictures
    mudMap = mk(MUD_W, MUD_H); { const c = mudMap.getContext('2d'); let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      c.fillStyle = '#fff';
      // build 303 (owner: "little less stripy in the front ... instead of thickening strips can you just make more to cover
      // white strips (the up and down of new one is too much)"): the patches keep build 298's gentle height; there are just
      // twice as many rows, with shorter gaps, so they cover the white between them
      for (let k = 0; k <= 36; k++) { const j = 2 + 268 * Math.pow(k / 36, 1.6), hk = 3 + .14 * j;
        for (const m of lay(rnd, MUD_X0 - 300, MUD_X0 + MUD_W + 300, hk, .6)) { c.beginPath(); wavy(c, m.x - MUD_X0, j, m.L, m.h, m.h * .8, m.s); c.fill(); } }
      // fade out under the far bank as before (mudEnd)
      c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, MUD_W, 0);
      for (let i = 0; i <= 20; i++) g.addColorStop(i / 20, 'rgba(255,255,255,' + mudEnd(MUD_X0 + MUD_W * i / 20).toFixed(3) + ')');
      c.fillStyle = g; c.fillRect(0, 0, MUD_W, MUD_H); c.globalCompositeOperation = 'source-over'; }
    // MUD THAT LOOKS LIKE MUD (build 257, owner: "I don't like that it's all grey underneath them ... more bog look like the
    // wavy edges closer to tree - it's too plain"). Two overlays baked once, the same size as mudMap, laid over the mud only:
    // mudDk darkens it (a dark wet rim round every pool, so the pools' wavy edges are drawn into the mud near and far; broad
    // flat patches of wetter mud), mudLt lightens it (a few long thin bands of dull sheen where the sky catches wet mud,
    // flat because we see them edge-on). One tone throughout, only darker and lighter.
    mudDk = mk(MUD_W * MUDK, MUD_H * MUDK); mudLt = mk(MUD_W * MUDK, MUD_H * MUDK);
    { const dd = mudDk.getContext('2d').createImageData(MUD_W * MUDK, MUD_H * MUDK), dl = mudLt.getContext('2d').createImageData(MUD_W * MUDK, MUD_H * MUDK), cd = tone(.12), cl = tone(.9);
      for (let j = 0; j < MUD_H * MUDK; j++) for (let i = 0; i < MUD_W * MUDK; i++) {
        const x = MUD_X0 + i / MUDK, yy = Math.pow(j / MUDK + 1, .82), T = poolT(x, yy), n = poolN(x, yy), a = (1 - smooth(T - .06, T + .06, n)) * mudEnd(x);      // build 296: a softer edge still (owner: "pixelized edge")
        const rim = smooth(T - .11, T - .015, n), patch = smooth(.46, .66, cloudN(x * .005 + 30, yy * .06 + 7)), streak = smooth(.56, .7, cloudN(x * .0022 + 70, yy * .75 + 11));
        const dk = clamp(.42 * rim + .2 * patch) * smooth(0, 6, yy + 2), lt = .2 * streak * (1 - rim) * (1 - .6 * patch);
        const o = (j * MUD_W * MUDK + i) * 4;
        dd.data[o] = cd[0]; dd.data[o + 1] = cd[1]; dd.data[o + 2] = cd[2]; dd.data[o + 3] = 255 * dk * a;
        dl.data[o] = cl[0]; dl.data[o + 1] = cl[1]; dl.data[o + 2] = cl[2]; dl.data[o + 3] = 255 * lt * a;
      }
      mudDk.getContext('2d').putImageData(dd, 0, 0); mudLt.getContext('2d').putImageData(dl, 0, 0); } }
    // FIBRE-OPTIC LINES LYING OVER THE LAND (owner, with three photographs of drone country: "add fibre optic cable laying
    // over landscape ... how sun interacts with cable lying on ground and bushes and fields"): the hair-thin lines that
    // spent drones leave behind, hundreds of them, lying in long loose strands roughly across the view, crossing and
    // wandering, sagging over the stubble. Mostly unseen; where the low light catches them they shine in short broken
    // glints, brightest toward the far light (photo 1). FIBRE: the far fields (depth q, as the mud rows), each strand a list of
    // points made once. Owner: "it's need to be in the distance strung over mech and trees": none on the near ground; the
    // far machines and trees each carry lines caught over them and running down to the fields (drapes(), drawn with them).
    { const r = rngS(2100), mkS = (n, x0, x1, f, Lk, st) => { const out = []; for (let k = 0; k < n; k++) { const L = Lk * (.25 + r()), xa = x0 + (x1 - x0 + L) * r() - L, o = f(r);
          const a1 = .5 + r(), a2 = .5 + r(), ph1 = 9 * r(), ph2 = 9 * r(), ph3 = 9 * r(), pts = [];
          for (let x = xa; x <= xa + L; x += st) { const u = x - xa; pts.push([x, Math.sin(u * .006 * a1 + ph1) + .5 * Math.sin(u * .021 * a2 + ph2) + .7 * Math.max(0, Math.sin(u * .035 + ph3)) - .35]); }      // the last term lifts a strand over a bush here and there
          out.push({ ...o, pts, sd: 40 * r() }); } return out; };
      FIBRE = mkS(150, START - 1500, BANK0 + 1400, r => { const q = .04 + .96 * Math.pow(r(), .7); return { q, amp: (.008 + .025 * r()) * (.4 + q), tilt: (r() - .5) * .00012 }; }, 1300, 20);
    }
    fogBank = mk(360, 96); { const c = fogBank.getContext('2d'), d = c.createImageData(360, 96), col = tone(.93);
      for (let j = 0; j < 96; j++) for (let i = 0; i < 360; i++) {
        const u = i / 359, up = 1 - j / 95;
        const top = (.92 - .5 * smooth(.05, .9, u)) * (.72 + .56 * cloudN(u * 7 + 3, 9.5)) ;
        let a = smooth(0, .3, top - up) * (.5 + .7 * cloudN(i * .035, j * .1 + 20)) * (.75 + .5 * cloudN(i * .09 + 50, j * .22));
        a *= smooth(0, .05 + .07 * cloudN(up * 5, 31), u) * (1 - smooth(.55, 1, u)) * smooth(0, .2, up);      // it melts away downward over the water too
        const o = (j * 360 + i) * 4; d.data[o] = col[0]; d.data[o + 1] = col[1]; d.data[o + 2] = col[2]; d.data[o + 3] = 255 * clamp(a * 1.25);
      }
      c.putImageData(d, 0, 0); }
    threads = mk(240, 40); { const c = threads.getContext('2d'); 
      for (let i = 0; i < 7; i++) { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css(LIGHT, .5)); g.addColorStop(1, css(LIGHT, 0)); c.save(); c.translate((i * 67 + 20) % 240, 14 + (i % 3) * 6); c.scale(48, 5); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); } }
  }

  // ---------- the people ----------
  const HELPF = [], REACH = [], LIFT = [], PLIC = [], PLOUT = [], WADE = [], STUCKP = [], PSTOP = [], HWALK = [], HTURN = [];
  const META = { help: { ax: 94, ground: 309 }, reach: { ax: 70, ground: 307 }, lift: { ax: 257, ground: 307 },
    climb: { ax: 363, ground: 342, top: 38, end: 440, sink: 39, c0: 168, top0: 143 },      // c0, top0: the middle and the head of him in the first frame (build 106)
    // Christian struggling through the mud (build 104): a loop, waist-deep in the video; ground = where his feet would be
    // build 214 (owner: two videos made in deep mud, about $1.12): WADE = wading through the mud, a loop (christian-wade.pack,
    // 48 pictures, he leans in, heaves, drags each leg); STUCKP = in the mud to the chest (christian-stuck.pack, 120 pictures:
    // 0..5 settling, 6..58 heaving and straining on the spot, played back and forth, 60..119 lifting his head and raising his
    // right arm high for help, held). Both are cut at the video's own mud line, 122 pictures-pixels (63 units) above his feet.
    wade: { ax: 85, ground: 298 }, stuck: { ax: 120, ground: 299 },
    // build 76 (THE RESCUE IN 2100): the new packs share one picture space (see RES below)
    res: { ax: 280, ground: 397 },
    // Pliable coming to a stop (build 115, one video, about 56 cents: first frame his walk frame 0, last frame his standing
    // picture one step further on): pack frames 0..49 he slows over two or three steps and stops (video 0..98), 50..119 he
    // stands breathing (video 100..238, played back and forth). ax/ground = where walk frame 0's ax and ground fall in the
    // pack, so frame 0 lies exactly on the walk frame; at the end his feet are STOPD further on
    stop: { ax: 100.8, ground: 308 },
    // build 502: his way out, one video made in mud (owner: "lets pay the big bucks"): he turns from Christian, wades to
    // his own bank, grips it, climbs up and stands. Drawn unmirrored (the video's bank is on the left, as the home bank is).
    // ax = the video's bank edge, ground = its mud line; bank = how far its bank stands above the mud; b0/b1 = his body at the
    // first and last frame (pack px)
    out: { ax: 261, ground: 378, bank: 46.8, b0: 605, b1: 109 },
    // HELP WALKS IN (build 119, owner: "can bring in help by walking"; the book, {31}: "a man came to him"): one video
    // (about 56 cents, right first time; first frame a striding frame of his kneel video, last frame his standing
    // picture; the camera still, he walks across). assets/help-walk.pack: 96 frames (every second video frame), each cut
    // round his own middle, so the pack holds no travel: HW_OFF is how far (pack px) each frame stands from where he
    // stops. The video's feet slid (he walked faster than he travelled), so HW_OFF was worked out from the planted foot
    // instead (each foot stays where it lands), not from where the video put him. ax/ground: the last frame lies exactly
    // on HELPF[0].
    hwalk: { ax: 92, ground: 317 },
    // HELP TURNS AND WALKS AWAY (build 120, owner: "should we have help walk away? i'm not sure i like him standing there
    // like a statue"; one video, about 56 cents, right first time: first frame his standing picture, last frame the same
    // mirrored; he turns on the spot with his back to us). assets/help-turn.pack: 80 frames (video 0..76 every 2nd,
    // 82..160 every 6th: he lingers with his back to us, 164..216 every 2nd). Frame 0 lies on HELPF[0]; his middle is on
    // ax in the first and the last frame, so his mirrored walk (HWALK frames 16..31, one full stride, a loop) joins on.
    hturn: { ax: 88, ground: 309 } };
  const HW_OFF = [1106.2, 1097.2, 1084.2, 1072.2, 1059.2, 1046.2, 1033.2, 1020.2, 1007.2, 994.2, 981.2, 968.2, 955.2, 944.7, 930.7, 916.2, 902.7, 890.7, 877.7, 864.7, 851.7, 838.7, 825.2, 812.2, 799.2, 786.2, 773.2, 760.2, 747.2, 733.7, 719.2, 705.7, 693.2, 680.2, 667.2, 654.2, 641.2, 627.2, 614.2, 601.2, 588.2, 575.2, 562.2, 549.2, 535.2, 521.2, 506.7, 493.7, 480.2, 469.7, 456.7, 443.7, 429.7, 414.7, 401.7, 388.7, 375.2, 362.7, 351.2, 338.2, 325.2, 313.2, 301.2, 290.2, 279.2, 269.2, 256.2, 243.2, 231.7, 218.7, 208.2, 196.7, 187.2, 177.2, 167.7, 158.7, 145.7, 132.7, 119.7, 106.7, 93.7, 80.7, 67.7, 54.7, 41.7, 28.7, 24.0, 18.0, 14.0, 11.0, 7.5, 5.0, 3.0, 1.5, 1.0, 0.0];
  // build 120: he comes from further off, out of the mist at the picture's right edge: one full stride of the walk
  // (frames 16..31, which join end to start) is walked three times over before the video's own frames 32..95
  // build 388 (owner: "can help appear out of the fog and then a very short walk then kneel ... maybe he doesn't walk quite so
  // fast"): he starts at the video's own first frame (32), about 360 units from where he kneels, in the mist right of the trunk (was three strides more, about 690),
  // at the edge of the mist bank (moved 180 nearer), fades into sight out of it, and walks at his video's own pace (.2 a
  // tick, was .3)
  const HW_START = 48;
  const HW_LOOP = HW_OFF[16] - HW_OFF[32], HSEQ = [...Array(112).keys()].map(i => i < 48 ? [16 + i % 16, HW_OFF[16 + i % 16] + (2 - Math.floor(i / 16)) * HW_LOOP] : [i - 16, HW_OFF[i - 16]]);
  // where the stop video can begin (build 115, measured by shape overlap): for each walk frame, the stop video frame that
  // matches it best and how far ahead (pack px) that frame's figure stands, or null (no good match: walk on a frame or
  // two); and how far each of the first 50 stop frames' figure has come from walk frame 0's place (pack px; 72.5 standing)
  const STOP_ENTRY = [[0, 0], [1, 1], [1, 1], null, null, [33, 69], [14, 25], null, [15, 28], [16, 31], [16, 31], null, null, null, null, [29, 57], [29, 57], [30, 61], [31, 65], [12, 22], [32, 68], [13, 24], [33, 70], [14, 26], [15, 29], [15, 28], [16, 31], [16, 30], [17, 33], [17, 33], [0, -1], [0, -1]];
  const STOP_OFFS = [0, 0.1, 2.1, 4.1, 4.7, 5.2, 7.4, 9.8, 12.3, 13.8, 14.8, 17.1, 20.2, 22.3, 24.6, 28.5, 31.7, 34.5, 36.3, 37, 37.4, 39.8, 41.2, 42.1, 44, 46.5, 49.7, 52.5, 54.8, 56.5, 59.2, 63.3, 66.2, 68.5, 71.2, 75.1, 77.5, 78.7, 79.2, 79.2, 77.6, 76.1, 75, 74.7, 74.3, 73.8, 73.4, 72.8, 72.5, 72.5];
  const stopOff = t => (t >= 49 ? 72.5 : STOP_OFFS[Math.floor(t)]) * CHR_K, STOPD = 72.5 * CHR_K;
  // build 116 (owner, with a picture: "see how theres space between foot and ground!"): standing, his front foot is drawn
  // 14 pack px higher than his back foot (the pose is seen a little from the front), so it hung above the ground. As he
  // comes to rest he is set FOOT_DROP lower: the front foot meets the ground and the back foot overlaps it a little,
  // which reads as nearer to us (the owner's rule: feet overlapping the ground look right, a gap looks wrong)
  const FOOT_DROP = 0;      // build 118: his raised leg was lengthened in the pictures themselves (stop frames 41 on, and his standing picture), so both feet are level and nothing is lowered
  const HELP_SRC = [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 114, 116, 118, 120, 122, 124, 126, 128, 130, 132, 136, 140, 144, 148, 152, 156, 160, 164, 168, 172, 176, 180, 184, 188, 192, 196, 200, 204, 208, 212, 216, 220, 224, 228, 232, 236];
  const REACH_SRC = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100, 102, 104, 106, 108, 110, 112, 114, 116, 118, 120, 122, 124, 128, 134, 140, 146, 152, 158, 164, 170, 176, 182, 188, 194, 200, 206, 212, 218, 224, 230, 236];
  const LIFT_SRC = [...Array(76).keys()].map(i => i * 2).concat([...Array(11).keys()].map(i => 156 + i * 8));
  const at = (src, t) => { let k = 0; while (k + 1 < src.length && src[k + 1] <= t) k++; return k; };
  let loading = null;
  // Pliable climbing out (builds 97, 101): one video of him heaving through the mud, facing right, drawn mirrored. sink = how much
  // deeper (game units) he is drawn while wading, since the video kept him only knee-deep; cut at the water line. META.climb: ax = the bank's edge, ground = the water
  // line, top = how high the bank stands in the video (pack pixels), end = where his feet are in the last frame. Without the pack
  // he wades to his own bank and rises out of the water as he walks into the mist.
  function preload() {
    while (L2Q.length) L2Q.shift()();
    if (!loading) loading = Promise.all([lpC('pilgrim-drop', DROPP), lpC('pilgrim-getup', UPP), lpC('pilgrim-knock', KNOCKP).catch(() => {}), lpC('pilgrim-wake', WAKEP).catch(() => {})]).catch(() => {});      // build 607: the drone fields' own figures
    return loading;
  }
  // BUILD 607 (memory, the Studio chat): the water's figures (the swim, the reach, the boatman's rise, kneel and haul, the boarding, the seat,
  // the whistle: about 530 MB as pictures) were fetched with the level's start; now only once he reaches the shed (waterLoad, from update), well
  // before the water's edge, which already waits for them (NEWR); and the fields' own figures and pictures are let go once he is swimming (fieldFree)
  let loadingW = null;
  // BUILD 614 (memory, the Studio chat; owner: "have the memory chat trim the water figures"): each picture of these packs is mostly empty
  // frame (the figure fills 7 to 49% of the water's); as a pack loads, each picture is cropped to the box its figure fills (tools/pack-crops.py,
  // assets/pack-crops.json, checked against the pack's byte size) and carries where it was cut (__crop: x, y and the whole picture's size);
  // figure(), amap() and the wet shadow draw and measure it back at its old place, so the screen is the same. About 645 MB of pictures -> 175.
  let CROPS = null;
  const cropsLoad = () => CROPS || (CROPS = fetch('assets/pack-crops.json?v=' + PACK_V).then(r => r.ok ? r.json() : {}).catch(() => ({})));
  function cropPack(name, arr) { return cropsLoad().then(T => { const t = T[name]; if (!t || arr.bytes !== t.bytes || arr.length !== t.f.length || !window.createImageBitmap) return;
    return Promise.all(arr.map((im, i) => { const [x, y, w, h, W, H] = t.f[i]; if (!im || im.__crop || im.width !== W || im.height !== H || w * h > .9 * W * H) return;
      return createImageBitmap(im, x, y, w, h).then(b => { b.__crop = [x, y, W, H]; if (arr[i] === im) arr[i] = b; }).catch(() => {}); })); }); }
  const lpC = (name, arr) => cropsLoad().then(T => { arr.cropT = T[name]; return loadPack(name, arr); }).then(() => cropPack(name, arr));      /* build 836: loadPack0 cuts each picture as it decodes (arr.cropT), so a whole pack is never held at once; cropPack is left for anything not cut */
  function waterLoad() {
    if (!loadingW) loadingW = Promise.all([lpC('pilgrim-swim', SWIM), lpC('pilgrim-reach', REACHN), lpC('help-kneel', KNEEL), lpC('haul', HAUL)]).catch(() => {});      // build 248 (owner: "remove old stuff from game"): only the 2100 figures; the old Help, his lift, the old Christian wading and reaching and old Pliable are no longer fetched (he waits at the water's edge until these are in, so they never stand in)
    return loadingW;
  }
  // BUILD 836 (memory, the Studio chat; owner: "Let's do level 2 changes but be really careful that nothing gets broke"): the water's later figures
  // (the boatman rising and sitting, the boarding, his sitting and standing up in the boat, the whistle: about 62 MB) are fetched once he falls into the
  // water (or a jump puts him past the fields), not at the shed, so the fields no longer hold them; the boatman does not come in until they are in
  // (W2), so they are always there before they are drawn, as before
  let loadingW2 = null, W2 = false, haulSlim = false;
  // build 842 (memory, the Studio chat; the Level 2 chat's finding): once the boarding clip is in (BOARD.ready), the haul is drawn only at its
  // last picture (HAUL[HAUL_END], the boatman after; the haul itself is the boarding clip since build 339), so the other 119 pictures (about 50 MB)
  // are let go; if the boarding clip never comes, the haul is kept whole and plays as before
  function haulTrim() { if (haulSlim || !W2 || !BOARD.ready || !HAUL.ready || !HAUL[HAUL_END]) return; haulSlim = true;
    for (let i = 0; i < HAUL.length; i++) if (i !== HAUL_END && HAUL[i]) { if (HAUL[i].close) HAUL[i].close(); HAUL[i] = null; } }
  function waterLoad2() {
    if (!loadingW2) loadingW2 = Promise.all([lpC('help-rise', RISE).catch(() => {}), lpC('pilgrim-sit', SITP).catch(() => {}), lpC('pilgrim-standup', SUPP).catch(() => {}), lpC('help-whistle', WHIS).catch(() => {}), lpC('board', BOARD).then(() => { BOARD.ready = BOARD.length === 96; }).catch(() => {})]).catch(() => {}).then(() => { W2 = true; });
    return loadingW2;
  }
  let fieldGone = false, allGone = true, shedLoader = null, shedGone = false;
  // BUILD 768 (memory, the Studio chat; owner, via the Level 2 chat: the Level 2 link went dark and pictures disappeared at the water on an iPhone):
  // in the fields, what he can no longer walk back to (he goes back only as far as the last cover he reached, FLD.lastCover) is let go: the turn
  // to the burning tree once the shed is his last cover, the shed once the harvester is; and once the game takes over the last run to the water
  // (past FD_END, no going back, no more strikes on him), the rest of the fields (fieldFree, measured against the camera's left edge)
  function fieldsBehind() { const F = FLD; if (!F || ph !== 'plain') return;
    const barn = COVERS.find(q => q.kind === 'barn').x, mech = COVERS.find(q => q.kind === 'mech').x;
    if (TBK.length && !C2.hg && F.lastCover != null && F.lastCover >= barn) { TBK.length = 0; TBK.ready = false; }
    if (NSHED && F.lastCover != null && F.lastCover >= mech && C2.x > mech) { NSHED = NSHED_IN = null; s3dFree(); shedGone = true; }
    if (FIREC && F.lastCover != null && F.lastCover >= barn && COVERS[0].x + 900 < cam.cx - VW / (2 * Math.min(cam.z || 1, .6)) - 200) { FIREC = FIRE_T = null; fireGone = true; }      /* build 964: the burning bush (drawn only in the fields) once he cannot walk back to it and it is well off the picture's left */
    if (C2.x >= FD_END && G.state === 'auto' && !F.pose) fieldFree(); }
  const WATER_PACKS = [SWIM, REACHN, KNEEL, HAUL, RISE, SITP, SUPP, WHIS, BOARD];
  function waterFree() { for (const a of WATER_PACKS) { a.length = 0; a.ready = false; } loadingW = null; loadingW2 = null; W2 = false; haulSlim = false; }
  // once another level runs, all of Level 2's figures and the fields' pictures are let go (from the engine's update); start() fetches them again
  function freeAll() { if (allGone) return; allGone = true; BACK = SKYP = null; backGone = true; waterFree(); fieldGone = false; fieldFree(true); }
  function fieldFree(all) {
    if (!fieldGone) { fieldGone = true; for (const a of [UPP, KNOCKP, WAKEP, TBK]) { a.length = 0; a.ready = false; } loading = null; }
    if (FIREC) { FIREC = FIRE_T = null; fireGone = true; }      /* build 964: out of the fields the bush is never drawn again (bushFlames runs only while ph is 'plain') */
    if (DROPP.length && (all || (ph !== 'plain' && ph !== 'fall'))) { DROPP.length = 0; DROPP.ready = false; }      /* build 781: his throw-down is ALSO his fall into the water (build 743), so it is kept until he is in; build 768 let it go on the last run and the fall turned back into a plain tip (owner: "the transition into water was better before, we had an animation for it") */
    const camL = cam.cx - VW / (2 * Math.min(cam.z || 1, .6)) - 200, far = x => all || x < Math.max(C2.x - 3000, camL);      // well off the picture's left (build 768: also once left of even the widest view), and he only goes on to the right from here
    if ((BOOM.sliced || all) && !BOOM.slicing && (!FLD || ph !== 'plain' && ph !== 'fall' || FLD.blasts.every(b => far(b.x + 700)))) {      /* build 836: once he is in the water no strike is drawn again (drawBlasts and drawFieldDrones run only in the fields; a restart fetches them again) */ BOOM.fs = BOOM.fg = null; BOOM.im = []; BOOM.glow = null; BOOM.sliced = false; BOOM.asked = false; }
    const mc = COVERS.find(q => q.kind === 'mech');
    if ((NMECH || NSHED) && far(mc.x + (NMECH ? NMECH.c.width / NMECH.k * MECH_S / 2 + 120 : 1100))) { mechFree(); s3dFree(); NMECH = NSHED = NSHED_IN = null; L2Q.push(...L2M); }
  }
  // the middle of Pliable in a frame of his climbing video (measured once per frame, on a small copy), to mirror him about himself
  const plCenC = {};
  function plCen(f) {
    if (plCenC[f] != null) return plCenC[f];
    const im = PLIC[f], w = 64, h = Math.round(64 * im.height / im.width), c = mk(w, h), k = c.getContext('2d'); k.drawImage(im, 0, 0, w, h);
    const d = k.getImageData(0, 0, w, Math.round(h * .8)).data; let sx = 0, sa = 0;      // the lower fifth is left out: splashes
    for (let i = 0; i < d.length; i += 4) { sx += d[i + 3] * ((i / 4) % w + .5); sa += d[i + 3]; }
    return plCenC[f] = sa ? sx / sa * im.width / w : META.climb.c0;
  }
  // build 385: the top of Pliable in a frame of his climbing video (pack pixels), so that while one picture is shown he can
  // be slid smoothly toward the next one's height: the clip rises up to 7 px between pictures as he stands up out of the mud
  const plTopC = {};
  function plTop(f) {
    if (plTopC[f] != null) return plTopC[f];
    const im = PLIC[f], w = 128, h = Math.round(128 * im.height / im.width), c = mk(w, h), k = c.getContext('2d'); k.drawImage(im, 0, 0, w, h);
    const d = k.getImageData(0, 0, w, h).data; let top = h;
    for (let y = 0; y < h && top === h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 120) { top = y; break; }
    return plTopC[f] = top * im.height / h;
  }
  // one tinted figure, feet at world (x, y); nothing below the water line when `cut` (each figure has its own small canvas)
  const tintC = {}; let FIG_GREY = 0, FIG_DIP = 0, HEADM = null, RCLIP = null;      // build 76: RCLIP clips a figure to part of the world (x0..x1, above y1)
  // the last row of a picture that has body in it (some packs keep a few blank rows at the bottom); found once per picture
  const lastRows = new WeakMap();
  function lastRow(im, fc) { let r = lastRows.get(im); if (r !== undefined) return r; r = { r: im.height - 1, x0: 0, x1: 0 };
    try { const d = fc.getContext('2d').getImageData(0, 0, im.width, im.height).data, on = (x, y) => d[(y * im.width + x) * 4 + 3] > 128;
      for (; r.r > 0; r.r--) { let k = 0; for (let x = 0; x < im.width; x += 2) if (on(x, r.r)) k++; if (k > 8) break; }
      // the body is the longest unbroken run in that row (splashes the video painted beside him are shorter runs)
      let run = 0; for (let x = 0; x <= im.width; x++) { if (x < im.width && on(x, r.r)) run++; else { if (run > r.x1 - r.x0) { r.x0 = x - run; r.x1 = x; } run = 0; } } } catch (e) {}
    lastRows.set(im, r); return r; }
  function figure(c, slot, im, meta, x, y, face, tint, cut, alpha = 1) {
    if (!im || alpha <= 0) return;
    const cr = im.__crop, cx = cr ? cr[0] : 0, cy = cr ? cr[1] : 0;      // build 614: a cropped picture is drawn and measured at its old place
    im = solidOf(im);      // build 202: no clear spots inside the figure (solidOf, in index.html)
    const fc = tintC[slot] || (tintC[slot] = mk(8, 8)); if (fc.width !== im.width || fc.height !== im.height) { fc.width = im.width; fc.height = im.height; }
    const f = fc.getContext('2d'); f.globalCompositeOperation = 'source-over'; f.clearRect(0, 0, fc.width, fc.height);
    f.drawImage(im, 0, 0); if (FIG_GREY) { f.globalCompositeOperation = 'saturation'; f.fillStyle = `rgba(128,128,128,${FIG_GREY})`; f.fillRect(0, 0, im.width, im.height); }      /* build 516: a colour figure greyed like the rest (Level 3's FIG_LOOK.desat); the destination-in below keeps it to his outline */
    f.globalCompositeOperation = 'multiply'; f.fillStyle = css(tint); f.fillRect(0, 0, im.width, im.height);
    // build 129: the wading and climbing videos painted PALE mud over the men's waists, which read as their bodies fading to
    // white above the surface. FIG_DIP (pack px, set by the caller) darkens that much of the figure above the mud line
    // to the tone of his own dark clothes, so he goes into the mire as a solid body.
    if (FIG_DIP && cut) { const r0 = meta.ground - y / CHR_K - cy, g = f.createLinearGradient(0, r0 - FIG_DIP, 0, r0), d = [tint[0] * .34, tint[1] * .34, tint[2] * .34];
      g.addColorStop(0, css(d, 0)); g.addColorStop(.55, css(d, .8)); g.addColorStop(1, css(d, .96)); f.globalCompositeOperation = 'source-atop'; f.fillStyle = g; f.fillRect(0, r0 - FIG_DIP, im.width, FIG_DIP + 4); }
    // build 143: what has been under the mud stays dark and wet (FIG_WET: D = how far above the picture's ground line the
    // mud reached, or r = that row; x1 = only columns left of it; a = how dark)
    if (FIG_WET) { const W = FIG_WET, r = (W.r ?? meta.ground - W.D / CHR_K) - cy, d = [tint[0] * .4, tint[1] * .38, tint[2] * .36];
      if (r < im.height) { const g = f.createLinearGradient(0, r - 9, 0, r + 5); g.addColorStop(0, css(d, 0)); g.addColorStop(1, css(d, W.a));
        f.globalCompositeOperation = 'source-atop'; f.fillStyle = g; f.fillRect(0, r - 9, W.x1 != null ? W.x1 - cx : im.width, im.height - r + 9); } }
    if (cut && alpha > .2 && y > -2) SHN.push({ im, cr, meta, x, y, face, a: alpha });      // build 257: for the wet shadow under everyone standing in the mud (drawn the next frame)
    if (MREC && cut && alpha > .25 && (!RECS[MREC] || alpha >= RECS[MREC].a)) RECS[MREC] = { im, cr, meta, x, y, face, a: alpha };
    f.globalCompositeOperation = 'destination-in'; f.drawImage(im, 0, 0); f.globalCompositeOperation = 'source-over';
    c.save(); c.globalAlpha = alpha;
    if (cut) { c.beginPath(); c.rect(-1e5, -1e5, 2e5, 1e5); c.clip(); }
    if (RCLIP) { const x0 = RCLIP.x0 ?? -1e5, x1 = RCLIP.x1 ?? 1e5; c.beginPath(); c.rect(x0, -1e5, x1 - x0, (RCLIP.y1 ?? 1e5) + 1e5); c.clip(); if (RCLIP.path) { c.beginPath(); RCLIP.path(c); c.clip(); } }
    c.translate(x, y); if (TALKM) c.transform(1, 0, TALKM.sh, 1, 0, 0);      // build 118: whoever is speaking leans a hair with his own voice (talkMove in index.html)
    c.scale(face * CHR_K * FIG_S, CHR_K * FIG_S * (TALKM ? TALKM.sy : 1));
    if (!HEADM || meta !== META.stuck) c.drawImage(fc, cx - meta.ax, cy - meta.ground);
    else {
      // build 451: the stuck video's calm frames: hood and head (right of x 76, above y 86) turn by HEADM.a about the neck
      // (98, 88); the body is drawn with a few rows of overlap under the head, so no gap opens at the neck
      const X = -meta.ax, Y = -meta.ground, hx = X + 76, hy = Y + 86, px = X + 98, py = Y + 88;
      c.save(); c.beginPath(); c.rect(X - 2, hy - 6, im.width + 4, im.height); c.rect(X - 2, Y - 2, hx - X + 2, hy - Y + 4); c.clip(); c.drawImage(fc, X, Y); c.restore();
      c.save(); c.translate(px, py); c.rotate(HEADM.a); c.translate(-px, -py); c.beginPath(); c.rect(hx, Y - 2, X + im.width - hx + 2, hy - Y + 2); c.clip(); c.drawImage(fc, X, Y); c.restore();
    }
    // build 141 (owner: "a flickering blank space between Christian and mud shortly after they enter"): the wading and
    // climbing pictures end at their own video's mud line (the waist). Whenever he stands higher than that (still sinking
    // after the fall, or heaving up), the picture ended above the surface and blank paper showed under him. The body's
    // own width at its last row is now carried straight down to the surface as one dark shape, so there is always body where
    // he enters the mud.
    if (FIG_DIP && cut) { const r0 = meta.ground - y / CHR_K, l0 = lastRow(im, fc), lr = { r: l0.r > 0 ? l0.r + cy : 0, x0: l0.x0 + cx, x1: l0.x1 + cx }; if (r0 > lr.r - 1 && lr.x1 > lr.x0) { c.fillStyle = css([tint[0] * .34, tint[1] * .34, tint[2] * .34]); c.fillRect(lr.x0 - meta.ax, lr.r - 1 - meta.ground, lr.x1 - lr.x0, r0 - lr.r + 4); } }
    c.restore();
  }

  // ---------- sound: the tune in the minor, low and slow on bowed tones ----------
  function bowed(midi, v = .05, d = 1.8, when = 0) {
    if (!audio()) return;
    const t = AC.currentTime + when, f = hz(midi), g = AC.createGain(), lp = AC.createBiquadFilter(), vib = AC.createOscillator(), vg = AC.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 700 + midi * 6; lp.Q.value = .7;
    vib.frequency.value = 4.6; vg.gain.value = f * .006; vib.connect(vg);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .35); g.gain.setTargetAtTime(v * .7, t + .4, .4); g.gain.setTargetAtTime(0, t + d, .35);
    for (const dt of [-3, 3]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; vg.connect(o.frequency); o.connect(lp); o.start(t); o.stop(t + d + 2); }
    lp.connect(g); g.connect(OUT); g.connect(ECHO); vib.start(t); vib.stop(t + d + 2);
  }
  // Amazing Grace, the first three phrases, a step for each note: in G minor (B -> B flat, E -> E flat), an octave down.
  // It breaks off one phrase short at the far bank; the last phrase comes in the major as the steps light up.
  const m = { D: 50, E: 51, G: 55, A: 57, B: 58, d: 62 };
  // build 96 (owner: "No amazing grace in this game please"): a plain low line in C minor (the key of Level 1's music, darkened) in place of the hymn
  // LEVEL 2'S MUSIC ALL THROUGH (build 299, owner: "music in the background of level 2 should go throughout level (i like music at end
  // card)"; "make more background music consistent sound effect when he grabs help's hand. also background music when we get stuck in bog
  // should be more inline with level's music"): l2-fields from the first step to the end card; stuck in the flood it gives way to l2-stuck
  // (the same cello and strings, D minor, darker), and as his hand is taken to l2-hand (a warm swell opening into D major), then back.
  // The old bowed tune, the fears' notes and the drums are off (they were in other keys). Chosen by music(), asked by musCue in index.html.
  const L2_MUSIC_ALL = true; let handT = -1e9;
  const HAND_S = 30;      // build 634 (owner: the rescue's violin cue "more consistent with the music in the level"): l2-hand made again (sources/music/gen-l2-hand2.py, about 8 cents): the fields' own cello, pad and far piano warming toward an open D, 34 s; the old swell kept in sources/music/l2-hand-old.mp3
  function music() { if ((ph === 'stuck' || ph === 'help') && !lift) return 'stuck'; if (G.t - handT < HAND_S * 60) return 'hand'; return 'fields'; }
  const WADE_TUNE = [48, 55, 53, 51, 48, 51, 53, 55, 58, 55, 53, 51, 48, 43, 48, 55, 53, 51, 53, 55, 51, 48, 46, 48, 51, 50, 48, 48];
  // build 55 (owner: "work on second level now - putting on pilgrim sprite"): on dry ground he is the 2100 pilgrim of Level 1
  // (index.html: PW the walk, PST the start, whose frame 0 is his standing picture); in the mire the wading, stuck, reach and
  // lift videos are still the old figure until new ones are made. Until the new packs load, the old walk and stand stand in.
  const NEWP = () => typeof PW !== 'undefined' && PW.ready && PST.ready;
  const wkSet = () => NEWP() ? PW : CHR, wkMeta = () => NEWP() ? PW_META : CHR_META, wkStep = () => NEWP() ? PW_STEP : CHR_STEP;
  const TURN_TICKS = 50, HTURN_TICKS = 44, HTURN_N = 80;      // build 248: HTURN_N, the old Help's turn's frame count, still times the mist after the boatman leaves (the pack is no longer fetched)      // build 365: Christian's and Help's turns, quick pivots (see A QUICK TURN in update())
  // build 376 (owner's rule: Amazing Grace is saved to come whole and in tune at the Cross): the lights on the steps no
  // longer sing the hymn's last phrase; each rings one soft tone of a single rising chord, the gold coming back
  const LAST = [67, 71, 74, 79, 74, 78, 83];
  const NO_POST_LIGHTS = true;      // build 299: the lights settling on the posts are out for now (the owner's word); false brings them back
  const sfxS = {
    // build 491 (owner: "Can we add sound effects to all of bog"): recorded mud (assets/sfx/bog-*.mp3, CC0, OpenGameArt), each
    // falling back to the old made sound until its file has loaded. wade = a heavy heave (a turn in the mud, a man flung round),
    // step = one wading squelch, strain = a smaller heave at the far bank, lift = the long suck as Help draws him out.
    wade: () => { if (!(typeof sfxPlay === 'function' && sfxPlay('bog-heave', 2, .5))) { hiss(520, .8, .05, .5, 'lowpass'); hiss(1500, 1.5, .012, .3, 'bandpass', .05); } },
    step: () => { if (!(typeof sfxPlay === 'function' && sfxPlay('bog-wade', 6, typeof STEP_VOL === 'number' ? STEP_VOL * .9 : .17))) { hiss(520, .8, .05, .5, 'lowpass'); hiss(1500, 1.5, .012, .3, 'bandpass', .05); } },
    lift: () => { if (typeof sfxPlay === 'function' && audio()) sfxPlay('bog-lift', 1, .8, .15); },
    // build 487: the two plunge into thick mud, Pliable a breath after Christian (mudFall, rendered sample by sample in index.html)
    fall: () => { if (typeof mudFall === 'function') { mudFall(0, 1, 0); mudFall(.2, .8, 1); } else { hiss(380, .7, .16, 1.2, 'lowpass'); hiss(1800, 1, .05, .7); sweep(90, 45, 1.2, .08); } },
    fear: () => { const r = Math.random() * 3 | 0; if (!L2_MUSIC_ALL) { bowed(38 + r, .022, 3.5); bowed(39 + r, .016, 3.2, .4); } hiss(900 + Math.random() * 600, 3, .006, 2.2, 'bandpass', .3); },
    strain: () => { if (!(typeof sfxPlay === 'function' && sfxPlay('bog-heave', 2, .24))) { hiss(300, .8, .07, .7, 'lowpass'); sweep(70, 52, .9, .05); } },
    grip: () => { bowed(55, .045, 4); bowed(59, .04, 4, .05); bowed(62, .04, 4, .1); note(71, .07, 5); },
  };

  // ---------- state ----------
  let ph = 'plain', cam = { cx: 0, z: 1, wl: 440 }, look = { mist: 0, veil: 0, gold: 1, disc: 1, sky: 0 };
  let pli = null, help = null, mv = null, lift = null, rings = [], motes = [], steps = [], gloom = 0, gloomTo = 0, noteI = 0, lastFoot = 0;
  let prints = [], fogH = 1, fogS = 1, strain = 0, slipT = 0, fearT = 0, fearsSaid = false, goldT = 0, onwayT = 0, capsSaid = new Set(), nearSaid = true, pliGo = 0, alone = false, cityT = -1, fearT2 = -1;
  const C2 = { x: START, y: 0, face: 1, anim: 12, alpha: 1, sink: 0, reach: 0, stand: 0, st: 0 };

  // the picture behind the title page when Level 2 is the child's level (build 119): the oak over the bog, nobody in it
  function title() {
    build(); preload(); SL.show = true; ph = 'plain'; help = null; mv = null; lift = null; boatOff = 0; ferryT = 0; ferryF = 0; ferryV = 0; if (motor || obm) motorSet(0); if (wsnd) waterSet(0, 0); WAKE = []; BM.pitch = BM.pv = 0; pli = null; fogH = 0; steps = []; rings = []; motes = [];
    Object.assign(cam, { cx: -240, z: .6, wl: 392 }); Object.assign(look, { mist: .55, veil: 0, gold: .12, disc: 1, sky: .5 });
  }
  function start() { if (typeof whenIdle === 'function') whenIdle().then(() => { burstLoad(); setTimeout(flameFrames, 400); tbkLoad(); }); else burstLoad();      /* build 473: the strike's pictures fetched as soon as the level is in (after its veil, so the start is not held back) */
    if (backGone) { backGone = false; if (!L2Q.includes(backLoad)) L2Q.push(backLoad); }
    if (shedGone) { shedGone = false; if (!L2Q.includes(shedLoader)) L2Q.push(shedLoader); }
    if (fireGone) { fireGone = false; if (!L2Q.includes(fireLoader)) L2Q.push(fireLoader); }      // build 946      // build 768
    SL.on = true; SL.show = false; if (!allGone) waterFree(); fieldGone = false; allGone = false; build(); preload();
    document.getElementById('title').style.display = 'none';
    document.getElementById('endc').className = 'card';
    document.body.classList.add('playing', 'slough'); G.opening = null; hush();
    Object.assign(G, { t: 0, capQ: [], cap: 0, hint: null, act: null, actT: 0, ring: null, auto: null, guard: 0, autoT: 0, taps: [], roll: { t: 999, x: 0, y: 0 }, ended: false });
    downs.clear(); keys.r = keys.push = false;
    // build 134 (owner: "level 2 opening - can't move on phone"): G.t starts again from 0 here, but G.calm (the moment
    // the last words ended; a finger only walks him if it went down after that) still held Level 1's clock, thousands
    // of ticks ahead, so no finger counted until the clock caught up. Keys were never affected, so the tests passed.
    G.calm = 0;
    C2.seat = null; C2.rt = 0; C2.sp = null; C2.sw = 0; C2.pt = null; C2.dip = null; C2.dragT = 0; C2.underAt = 0; C2.bob = 0; C2.dipDone = false; C2.rf = null; C2.handGo = false; C2.gripQ = false; C2.whoAsked = false; whoT = 0; C2.tv = null; C2.fy = null; C2.md = null; C2.rq0 = null; C2.q = 0; C2.hf = null; C2.hb = 0; C2.reachGo = false; C2.handT = 0; C2.tr = false; C2.tp = 0; C2.trF = 27; drops = []; churns = []; fReset(); strings = []; RECS = {}; for (const k in MS) delete MS[k]; C2.D = 0;
    ph = 'plain'; Object.assign(C2, { x: START, y: bankY(START) + 4, face: 1, anim: 12, alpha: 1, sink: 0, reach: 0, stand: 1, sd: 0, st: 0, faceA: 1, done: 0, hg: null });      // build 306 (owner: "when we first see pilgrim his legs are wide apart ... make sure he's standing when he's not being moved"): QUIET[0] is the old stand's clock; for the 2100 man it put him on his start clip's last frame, mid stride
    // build 69 (owner: "alone in level 2 if he doesn't get joined"): if the young man stayed in town at the end of Level 1
    // (pp-alone, set by index.html at choice 5), the pilgrim crosses the plain alone: no talk on the plain, no quarrel in the mire
    alone = true;      // build 123 (owner: "The skinny guy should hang with him till he gets to gate but then skedaddle ... that simplifies level two"): he always leaves at the barricade, so Level 2 is always the traveler alone (the young man's Level 2 code is kept, unused)
    pli = alone ? null : { x: START - 80, y: 0, face: 1, anim: 0, alpha: 1, sink: 0, mode: 'follow', px: START - 80, stop: { t: 50, x0: START - 80 - 72.5 * CHR_K, cx: START } };      // he starts standing (his stop video's breathing part)      // he starts standing (his stop video's breathing part)
    prints = []; mudA = 1; coughT = 0; HERON.t0 = 0; HERON.called = 0; BEAR.t0 = 0; fogH = 1; fogS = 1; help = null; mv = null; lift = null; boatOff = 0; ferryT = 0; ferryF = 0; ferryV = 0; if (motor || obm) motorSet(0); if (wsnd) waterSet(0, 0); WAKE = []; BM.pitch = BM.pv = 0; rings = []; steps = []; gloom = gloomTo = 0; noteI = 0; strain = 0; slipT = 0; fearT = 300; fearsSaid = false; histT = 0; histA = 0; travT = 0; travA = 0; struggleSaid = false; stillSaid = false; goldT = 0; onwayT = 0; OPEN_SETS = alone ? OPEN_ALONE : OPEN_WITH; capsSaid = new Set(); nearSaid = false; roadT = -1; road = null; drone = null; SUNK = {}; fdReset(); if (WY2) wyReset(); C2.run = false; G.whistle = null; if (typeof whistlePic === 'function') whistlePic(ctx, -9999, -9999, 1, 0);      /* build 445: fetch the painted whistle early */ drift = 0; pliGo = 0; cityT = -1; fearT2 = -1; fearHelpT = 0; preDk = 0; beatT = -1e9; quietT = 0; helpSayT = 0; helpWaitT = 0;
    motes = [...Array(LAST.length)].map((_, i) => ({ ox: -30 - Math.random() * 50, oy: -112 - Math.random() * 40, x: START, y: -150, tw: Math.random() * 6, i }));
    // BUILD 98, THE DROWNED ROAD (scene 2): a line of leaning marker posts runs along the road from the plain, down into the
    // flood and on out across it to the far bank, showing where the road still is, under the water. The steps are the posts:
    // at the end the lights he gathered settle on the tops of the seven nearest the moored boat's bow ({35}: steps hardly seen).
    POSTS = []; { const R = rngS(33); let px = HOME0 - 330;
      while (px < BANK0 + 90) { const land = px < HOME0 + 10 || px > BANK0 - 6, h = land ? 64 + R() * 10 : 30 + R() * 26, lean = (R() - .5) * (land ? .1 : .26);
        POSTS.push({ bx: px, g: land ? bankY(px) + 3 : 2, h, lean }); px += 86 + R() * 46; }
      { let wet = 0; POSTS = POSTS.filter(q => q.g !== 2 || (q.bx < BANK_MUD && ++wet <= 2)); } }      // build 305 (owner: "i think we remove the posts in the bog now"): the road's posts on land and the first two into the water only
    { const ws = POSTS.filter(q => q.g === 2 && q.bx < HX + FERRY + BOW - 30).slice(-LAST.length).reverse(); if (ws.length)
      LAST.forEach((nt, i) => { const q = ws[i] || ws[ws.length - 1]; steps.push({ x: q.bx + Math.sin(q.lean) * q.h, h: q.h * Math.cos(q.lean) - q.g, w: 10, nt, lit: 0, i, post: true }); }); }
    Object.assign(cam, { cx: START + 150, z: 1, wl: 440 });
    if (audio()) { AC.resume(); for (const [who, txt] of ALL) vox(who, txt); }
    // SKIP-AHEAD LINK (build 122, owner: "can you give me link to entrance into water"): ?level=2&at=bog starts the two on the
    // home bank a few steps from the mire, the talk on the plain already said, the mist already in
    const AT2 = { bog: -1090 }[new URLSearchParams(location.search).get('at')];
    if (typeof dropPlace === 'function') dropPlace();
    if (AT2) {
      C2.x = AT2; C2.y = bankY(AT2) + 4; if (pli) { pli.x = pli.px = AT2 - 80; pli.stop = { t: 50, x0: AT2 - 80 - 72.5 * CHR_K }; }
      capsSaid = new Set(OPEN_SETS.map((_, i) => i));
      const f = smooth(-1650, FALL_X, AT2), mi = PLAIN_MIST(AT2);
      Object.assign(cam, { cx: lerp(AT2 + 150, -470, f), z: lerp(1, .8, f), wl: lerp(440, 392, f) });
      Object.assign(look, { mist: mi, veil: .5 * smooth(-1300, FALL_X, AT2), gold: PLAIN_GOLD(AT2), disc: lerp(1, .3, mi), sky: mi });
    }
    G.state = 'wait'; setTimeout(() => { if (SL.on && G.state === 'wait') { G.state = 'play';  } }, 1400);
  }
  // the Pliable talk is said while they walk, a line at a time, at places along the plain
  const openAt = () => OPEN_SETS.map(o => o[0]);      // build 98: where each pair of lines on the plain begins
  let road = null, roadT = -1, drone = null, drift = 0, POSTS = [];      // build 98: choice 1 ('posts' or 'hurry'), the wait at the water's edge, the drone, the current's drift
  // BUILD 98: the level's three choices go through Level 1's offer() (index.html) with kinds of their own, which its pick()
  // hands on here: 'road' (choice 1, at the water's edge), 'who' (choice 2, at the far bank; the "go back" choice was removed in build 684)
  function pick(home) {
    const kind = G.choiceKind; G.choiceKind = null; document.getElementById('chThird').style.display = 'none'; document.body.classList.remove('talking');
    if (kind === 'road') {      // keep to the posts (the drone comes right over them) or hurry the short way; either way the current takes them
      road = home === true ? 'posts' : 'hurry'; if (drone) drone.ph = 'over';
      if (road === 'hurry') talk(HURRY, () => { G.state = 'play'; G.calm = 0; }); else { G.state = 'play'; G.calm = 0; }
      return;
    }
    if (kind === 'why') { const k = WHY[home === true ? 0 : home === false ? 1 : 2][0]; try { localStorage.setItem('pp-l2-why', k); } catch (e) {} talk(WHY_A[k], () => { help.askHand = true; }); return; }
    if (kind === 'who') {      // "Who are you?" / "Thank you." / say nothing: the boatman answers or nods, then "Go on your way"
      /* build 785 (owner: "are pilgrims selected lines recorded?"): he now says the answer picked, in the recordings Level 1 already has */ if (home === true) talk([[PG, 'And who are you?'], ...WHO], onWay); else if (home === false) talk([[PG, 'Thank you.']], () => { G.state = 'auto'; whoT = 40; }); else { G.state = 'auto'; whoT = 110; }
      return;
    }
  }
  let whoT = 0;
  function onWay() { turnC(1, 1.5); ph = 'onway'; talk(ONWAY, () => { ph = 'on'; if (!WY2) hint('walk2', 'Hold to go on your way.'); if (help) help.lv = { t: 0, w: 0, d: 0 }; }); }
  // SPLASHES (build 121, owner: "splashes are great - maybe crank that up a bit"): drops of mud thrown up from the water
  // line wherever someone heaves, falls or is hauled out; they rise, fall back and leave a small ring
  let drops = [], churns = [];
  function splash(x, n = 7, k = 1, still) { if (!still) churns.push({ x, a: Math.min(1, .5 + n * .05) }); for (let i = 0; i < n; i++) drop(x + (Math.random() - .5) * 30, 0, (Math.random() - .5) * 2 * k, -(1.1 + Math.random() * 2.1) * k, .7 + Math.random() * 1.1); }
  // ============================================================
  // THE MUD ANSWERS THE FIGURES (build 143; owner, build 141: "the way it acts does not look good - it doesn't stick to
  // character [or] act like coordinated response to their movements"). The figures move by their videos; the mud used to
  // move by its own random timers at each figure's middle. Now there is ONE mud surface, fed by the figures' own
  // pictures. Every picture of a figure in the mire is recorded as it is drawn (MREC, in figure()); sense() then reads,
  // in that very picture, where the body and each arm cross the mud line, and compares with the last picture:
  //  (1) the surface line is a slow heavy height field (fh, fv, fStep): a body edge moving out pushes the mud up ahead of
  //      it, an edge drawing back leaves a sag; sinking lifts the mud round the body, heaving up lets it fall;
  //  (2) a collar of mud hugs every crossing, heavier the more he is moving (coll() in draw);
  //  (3) an arm going in (a new crossing) makes a plop: a dip with a swell either side, a slow ring, a few heavy drops;
  //  (4) an arm coming out (a crossing gone) draws a string of mud up after the hand, followed in the picture itself
  //      until it is too long, when it breaks and falls back as drops (strings, handAt);
  //  (5) what has been under stays dark and wet (FIG_WET in figure(): Christian when he heaves up and after the lift,
  //      Pliable as he climbs out), drying very slowly.
  // ============================================================
  const FIG_SHADOW = false;      // build 565 (owner: "remove semicircle of darkness under him as he swims"): the squashed dark copy of each figure laid on the water under him (build 257's wet shadow in the mud) is not drawn: do not bring back
  const MUD_BAND = false;      // build 451: the heaped mud band round the figures at the surface is not drawn (it read as a grey ring in the flood)
  const FX0 = HOME0 - 30, FD = 3, FN = Math.ceil((BANK0 + 40 - FX0) / FD), fh = new Float32Array(FN), fv = new Float32Array(FN);
  const fAt = x => { const u = (x - FX0) / FD, i = Math.floor(u); return i < 0 || i >= FN - 1 ? 0 : lerp(fh[i], fh[i + 1], u - i); };
  // push the surface at x: amt raises (or, negative, lowers) it in a soft hump sig wide
  function fPush(x, amt, sig = 6) { const i0 = Math.max(1, Math.floor((x - 3 * sig - FX0) / FD)), i1 = Math.min(FN - 2, Math.ceil((x + 3 * sig - FX0) / FD));
    for (let i = i0; i <= i1; i++) { const q = (FX0 + i * FD - x) / sig; fh[i] += amt * Math.exp(-q * q); } }
  // heavy mud: the swell travels slowly and only a short way, and settles
  function fStep() { for (let i = 1; i < FN - 1; i++) fv[i] += .02 * (fh[i - 1] + fh[i + 1] - 2 * fh[i]) - .004 * fh[i] - .2 * fv[i];      // build 310: thicker
    for (let i = 1; i < FN - 1; i++) fh[i] = clamp(fh[i] + fv[i], -2.5, 4.5); }      // build 306: lower humps (was -4..9)
  function fReset() { fh.fill(0); fv.fill(0); }
  // each picture's see-through mask, at half size, measured once (and its last row with body in it)
  const AM = new WeakMap();
  function amap(im, cr) { let a = AM.get(im); if (a) return a;
    const w = Math.ceil((cr ? cr[2] : im.width) / 2), h = Math.ceil((cr ? cr[3] : im.height) / 2), A = new Uint8Array(w * h); a = { w, h, A: null, lr: h - 1 };
    try { const c = mk(w, h), k = c.getContext('2d'); if (cr) { const F = mk(cr[2], cr[3]); F.getContext('2d').drawImage(im, cr[0], cr[1]); k.drawImage(F, 0, 0, w, h); } else k.drawImage(im, 0, 0, w, h);      /* build 614: a cropped picture measured whole */ const d = k.getImageData(0, 0, w, h).data;
      for (let i = 0; i < w * h; i++) A[i] = d[i * 4 + 3] > 110 ? 1 : 0; a.A = A;
      for (; a.lr > 0; a.lr--) { let n = 0; for (let x = 0; x < w; x++) n += A[a.lr * w + x]; if (n > 4 && n < w * .9) break; } } catch (e) {}
    AM.set(im, a); return a; }
  // the crossings in one row of a mask: runs of body (a run across nearly the whole picture is a cutting edge, not body)
  function runsAt(a, row) { const out = []; if (!a.A || row < 0 || row >= a.h) return out; const o = row * a.w; let run = 0;
    for (let x = 0; x <= a.w; x++) { if (x < a.w && a.A[o + x]) run++; else { if (run >= 4 && run < a.w * .9) out.push([x - run, x]); run = 0; } } return out; }
  const wxOf = (r, c) => r.x + r.face * (c * 2 - r.meta.ax) * CHR_K, wyOf = (r, row) => r.y + (row * 2 - r.meta.ground) * CHR_K;
  let haulLate = -1, MREC = null, FIG_WET = null, RECS = {}, strings = [], sndT = 0;
  const MS = {};      // per figure: the last picture's crossings, how hard he is moving (act), cool-downs
  // build 305 (owner: "decrease the drips a little or make them more mud like (it looks like water now)"): fewer of them, and
  // heavy: thrown lower and slower, thicker, falling back sooner (MUD_G), drawn as short round globs
  const MUD_G = .27;
  function drop(x, y, vx, vy, r = 1) { if (Math.random() < .6) return; drops.push({ x, y, vx: vx * .55, vy: vy * .6, r: r * 1.8, t: 0 }); }
  // (3) an arm goes in: a dip where the hand enters and a swell either side, a slow ring, a few heavy drops, a thick sound
  function plop(x, w, S) { if (G.t - (S.pt ?? -99) < 6) return; S.pt = G.t;
    fPush(x, -1.8, 4); fPush(x - 9 - w * .3, 1, 5); fPush(x + 9 + w * .3, 1, 5);
    rings.push({ x, y: 0, t: 0, k: .42 }); churns.push({ x, a: .45 });
    if (!S.dry) for (let i = 0; i < 2 + (Math.random() * 2 | 0); i++) drop(x + (Math.random() - .5) * w, -1, (Math.random() - .5) * .9, -(.7 + Math.random() * .9), .8 + Math.random() * .6);
    if (G.t - sndT > 10 && audio()) { sndT = G.t; if (!(typeof sfxPlay === 'function' && sfxPlay('bog-plop', 3, .24))) { hiss(240, .7, .045, .3, 'lowpass'); sweep(125, 55, .26, .04); } } }
  // (4) an arm comes out: the mud is drawn up after the hand in a string
  function pullOut(o, x, S) { if (G.t - (S.ot ?? -99) < 5) return; S.ot = G.t;
    fPush(x, 1.1, 5); churns.push({ x, a: .3 });
    if (!S.dry && strings.filter(s => s.o === o).length < 3) strings.push({ o, x, tx: x, ty: -1, t0: G.t });
    if (G.t - sndT > 10 && audio()) { sndT = G.t; if (!(typeof sfxPlay === 'function' && sfxPlay('bog-suck', 3, .18))) { hiss(650, 2.2, .018, .22); sweep(55, 120, .18, .025); } } }
  function sense() {
    for (const o in RECS) {
      const r = RECS[o], a = r.am = amap(r.im, r.cr); if (!a.A) continue;
      const r0 = (r.meta.ground - r.y / CHR_K) / 2; r.rs = Math.round(Math.min(r0 - 1.5, a.lr - 1));
      const runs = runsAt(a, r.rs).map(([c0, c1]) => { const p = wxOf(r, c0), q = wxOf(r, c1); return [Math.min(p, q), Math.max(p, q)]; })
        .filter(([p, q]) => (p + q) / 2 > HOME0 + 10 && (p + q) / 2 < BANK0 - 4);
      let bi = -1, bw = 0; runs.forEach((u, i) => { if (u[1] - u[0] > bw) { bw = u[1] - u[0]; bi = i; } });
      r.body = bi >= 0 ? runs[bi] : null; r.arms = runs.filter((_, i) => i !== bi);
      const S = MS[o] || (MS[o] = { act: 0, cd: 0, arms: [] }), dt = G.t - (S.t ?? -99); S.dry = r.meta === META.res;      /* build 784 (owner: remove the drips from his arms as he swims): no drops or strings of water off the swimmer; his rings and sounds stay */
      if (dt <= 0) continue;
      if (S.meta === r.meta && dt <= 10) {
        const k = Math.min(dt, 4), near = (u, list) => list.find(v => v[0] - 5 < u[1] && v[1] + 5 > u[0]);
        if (S.body && r.body) {
          const b = r.body, dL = clamp((b[0] - S.body[0]) / dt, -3, 3), dR = clamp((b[1] - S.body[1]) / dt, -3, 3), dy = clamp((r.y - S.y) / dt, -3, 3);
          // (1) ahead of an edge moving out the mud heaps up; behind one drawing back it sags; sinking lifts it, rising drops it
          { const sw = r.meta === META.res ? .25 : 1; fPush(b[1] + 7, (dR * .2 + dy * .12) * k * sw, 6); fPush(b[0] - 7, (-dL * .2 + dy * .12) * k * sw, 6); }      // build 306 (owner: "front hump of mud moves too much forward and back as we swim"): the swimmer's strokes push it less than half as much
          S.act = lerp(S.act, clamp((Math.abs(dL) + Math.abs(dR)) * .7 + Math.abs(dy) * .8), .06);
          // a hard lunge throws a few drops ahead of it
          if (S.cd <= 0 && Math.max(Math.abs(dL), Math.abs(dR)) > 1.3) { const right = Math.abs(dR) > Math.abs(dL), sx = right ? b[1] + 2 : b[0] - 2, dir = Math.sign(right ? dR : dL) || 1;
            if (!S.dry) for (let i = 0; i < 2 + (Math.random() * 2 | 0); i++) drop(sx, -1, dir * (.5 + Math.random() * 1.1), -(.9 + Math.random() * 1.4), .8 + Math.random() * .7); S.cd = 14; }
          if (S.act > .25 && G.t - (S.ct ?? -99) > 30) { S.ct = G.t; churns.push({ x: (b[0] + b[1]) / 2, a: .25 + .45 * S.act }); }
        } else if (S.body && !r.body) { pullOut(o, S.body[0] + 3, S); pullOut(o, S.body[1] - 3, S); }      // the whole body leaves the mud (hauled out): strings from both sides
        for (const u of r.arms) if (!near(u, S.arms)) plop((u[0] + u[1]) / 2, u[1] - u[0], S);
        for (const u of S.arms) if (!near(u, r.arms)) pullOut(o, (u[0] + u[1]) / 2, S);
      }
      // build 180: the collar's own shape follows the body softly (a run of body could jump 20 units in one picture when an
      // arm joined it, and the collar jumped with it); an arm's collar grows in as it enters and fades as it leaves
      const kk = 1 - Math.pow(.7, Math.min(dt, 6)), same = S.meta === r.meta && dt <= 10;
      if (r.body) { if (!S.sb || !same) S.sb = r.body.slice(); else { S.sb[0] += (r.body[0] - S.sb[0]) * kk; S.sb[1] += (r.body[1] - S.sb[1]) * kk; } } else S.sb = null;
      const prevA = same ? S.armRuns || [] : [];
      S.armRuns = r.arms.map(u => { const m = prevA.find(v => v[0] - 5 < u[1] && v[1] + 5 > u[0]); return [u[0], u[1], (m ? m[2] : 0) + dt]; });
      S.ghost = (S.ghost || []).map(g => [g[0], g[1], g[2] - dt * .1]).filter(g => g[2] > 0);
      for (const v of prevA) if (!S.armRuns.find(u => v[0] - 5 < u[1] && v[1] + 5 > u[0])) S.ghost.push([v[0], v[1], 1]);
      S.cd -= dt; S.t = G.t; S.meta = r.meta; S.body = r.body; S.arms = r.arms; S.y = r.y;
    }
    for (const o in MS) if (!RECS[o]) { MS[o].body = null; MS[o].arms = []; MS[o].act *= .9; MS[o].meta = null; }
  }
  // where a hand is now, above the place a string leaves the mud: the lowest body in the picture over that place, or 'in'
  // if the arm has gone back under, or null if nothing is there
  function handAt(r, wx) {
    const a = r.am, c = Math.round(((wx - r.x) / (r.face * CHR_K) + r.meta.ax) / 2), on = (x, y) => x >= 0 && x < a.w && y >= 0 && y < a.h && a.A[y * a.w + x];
    for (let x = c - 3; x <= c + 3; x++) if (on(x, r.rs) || on(x, r.rs - 1)) return 'in';
    for (let y = r.rs - 2; y > r.rs - 40; y--) { let best = null; for (let x = c - 6; x <= c + 6; x++) if (on(x, y) && (best == null || Math.abs(x - c) < Math.abs(best - c))) best = x; if (best != null) return [wxOf(r, best), wyOf(r, y + 1)]; }
    return null;
  }
  // the lift (both men in one picture): what was under is Christian below his chest, which rises with him. Measured in the
  // lift pack: the top of his head by frame, and a column left of which is Christian (Help is to the right)
  const LIFT_HEAD = [[0, 245], [12, 242], [18, 208], [24, 192], [30, 175], [36, 128], [42, 105], [48, 100], [54, 70], [60, 48], [66, 38], [72, 30], [78, 20], [86, 20]];
  const LIFT_SPLIT = [[0, 215], [18, 235], [36, 255], [48, 270], [60, 300], [72, 315], [86, 320]];
  const tab = (T, f) => { for (let i = 1; i < T.length; i++) if (f <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (f - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
  const liftWet = (f, a = .78) => ({ r: tab(LIFT_HEAD, f) + 75, x1: tab(LIFT_SPLIT, f), a });
  // BUILD 183 (owner: "still feels a little jerky"): his struggling video was played at up to 1.3 times its own speed in
  // bursts and dropped to a fifth in an instant. Now it never runs faster than its own 12 pictures a second (.2 a tick),
  // and its speed eases from one pace to the next (waStep); each picture melts into the next (see drawChr).
  function waStep(to) { C2.waV = lerp(C2.waV ?? .1, to, .05); C2.wa = (C2.wa || 0) + C2.waV; }
  function wadeOn() { ph = 'wade'; G.state = 'play'; if (!C2.tv) heave(1); caption(ALONE); }
  // (E, build 368) a heave round in the mire, as Pliable's (build 140): he faces Pliable in the quarrel, and back toward the
  // far bank when he struggles on; the picture swaps under a splash (there are no frames of him turning in the mud)
  // build 502: Pliable's way out on his own video (META.out), at its own pace (12 pictures a second). Where he was wallowing
  // (the old clip) is carried and faded out while he wades, so he does not jump; deeper in the game's mud than in the
  // video (OUT_D) while he wades, raised to the game's bank as he climbs.
  const OUT_D = 34;
  function outTick() {
    const M = META.out, last = PLOUT.length - 1, endX = HOME0 + (M.b1 - M.ax) * CHR_K;
    if (pli.ot == null) { const C = META.climb, f = Math.floor(pli.ct || 0), old = pli.ct != null && PLIC[f] ? pli.x + (C.ax - plCen(f)) * CHR_K : pli.x;
      pli.ot = 0; pli.ox0 = old - (HOME0 + (M.b0 - M.ax) * CHR_K); pli.oy0 = pli.y + 24; splash(old, 12, 1.3); rings.push({ x: old, y: 0, t: 0, k: 1.2 }); if (audio()) sfxS.wade();      // he heaves up out of his wallowing under a splash (the swap of pictures)
      pli.duck = 0; pli.fa = 1; pli.wk = 1; pli.maxY = Math.max(pli.maxY || 0, OUT_D + 40); }
    const c0 = Math.floor(pli.ot / 13); pli.ot = Math.min(last, pli.ot + .2);
    if (Math.floor(pli.ot / 13) > c0 && pli.ot < last * .75 && audio()) { if (!(typeof sfxPlay === 'function' && sfxPlay('bog-heave', 2, .3))) sfxS.wade(); }
    const p = pli.ot / last, up = smooth(.58, .82, p), yEnd = bankY(endX) + 4 + M.bank * CHR_K;
    pli.x = HOME0 + pli.ox0 * (1 - smooth(0, .55, p)); pli.face = 1;
    pli.y = lerp(lerp(pli.oy0, OUT_D, smooth(0, .12, p)), yEnd, up);
    if (pli.ot >= last) { pli.out = true; pli.x = endX; pli.y = bankY(endX) + 4; pli.anim = 0; pli.face = -1; }
  }
  function heave(d) { if (C2.face === d) return; C2.face = C2.faceA = d; rings.push({ x: C2.x, y: 0, t: 0, k: 1.2 }); if (audio()) sfxS.wade(); }
  // CHRISTIAN REALLY TURNS (build 120, owner: "christian turns and looks a couple times and i don't like the flip back and
  // forth without body moving, could we use turns from other levels"): Level 1's turning video (TURN, left to right),
  // played backwards to turn him to the left. C2.tv = its clock; d = the way he will face; k = how fast (twice as fast in
  // the mire, where only his head and the sack show). Without the pack: the old dissolve.
  function turnC(d, k = 1) { if (C2.face === d) return; /* build 670 (owner: "the turn still jumps, there isn't an easy way to use a clip from level 1?"): the bush clip's picture 43 is a back view, so a turn from his side-on pose popped to it; and a melt between the two profiles ghosts: he turns by Level 1's own real turn pictures (PTN, head first, 26 of them) instead, mirrored for a turn to the right */ if (PTN.ready && !C2.pt && ['drawn', 'ferry', 'look', 'hist', 'onway', 'on', 'plain'].includes(ph)) { C2.pt = { t: 0, d }; return; }      /* build 646 (owner: "the turn needs work (it just flips in instant)", "dont' we have video for this"): on the boat and the far bank he turns by his own filmed turn (PTN, Level 1's head-first turn, kept loaded), mirrored for a turn to the right */ if (((NEWP() && C2.y <= 2) || (NEWR() && C2.y > 2)) && !(TURN.length && ['drawn', 'ferry', 'look', 'hist', 'onway', 'on'].includes(ph))) {      /* build 646: on the boat and the far bank he turns by his own turning clip, never a flip */ C2.face = C2.faceA = d; return; } if (TURN.length) C2.tv = { t: d > 0 ? 0 : TURN.length - 1, d, k }; else C2.face = d; }
  function finish() {
    G.state = 'end'; G.ended = false;
    const e = document.getElementById('endc');
    e.querySelector('h1').textContent = 'Across the flood';
    e.querySelectorAll('p')[0].textContent = 'He went on toward the light.';
    e.querySelectorAll('p')[1].textContent = 'Next: The mountain';
    document.getElementById('on2').style.display = '';      /* build 921 (owner: "fix level 2 card"): Level 3 is on the note, so the card goes on to it as Level 1's goes on to the fields (it had only "Walk again" since build 85) */
  }
  // a touch: on the water it makes rings; in the act, Help's hand takes his
  const handPt = () => NEWR() ? [HX + MIR * HAND[0], HAND[1]] : [HX - 82 * CHR_K, HY() - 55 * CHR_K];
  // build 451 (owner: "he shouldn't reach out his hand till after help says and then it can just be the animation (the
  // still arm/hand seems a little long)"): Help's hand can be taken once it is out and "Give me your hand" has been said
  // (his recording over); only then does Christian reach, the stuck video playing on at its own pace, and the lift
  // follows the moment his hand is up: no held still pose with the arm out
  const helpSaid = () => !(SPK && SPK.who === H && AC && (AC.currentTime - SPK.t0) * 20 < SPK.env.length + 2) && G.t - (C2.handT || 0) > 12;
  // build 806 (owner: "there's a long pause after boatman kneels to when light circle appears ... should be more instantaneous"): his hand is out by picture 52 of the kneel (52 to 119 hardly move), so it can be taken from there, not 113; he says his line on the way down (from 30), not once he is down, and stands a little less before it (from 8)
  // build 854 (owner: "there's again a long wait between when boatman kneels and circles form ... need to make note of this because it came back"): measured, it had not
  // changed since build 806 (2.8 s): he stood nearly still for the first second and a half, and the circle waited for his voice to end. Now the kneel starts briskly, he
  // speaks as he starts down, and THE CIRCLE NEVER WAITS FOR THE VOICE: it shows the moment his hand is out (picture 42); a touch then is kept (C2.gripQ) and taken as
  // his line ends. tools/hand-wait.js measures it and fails over 1.5 s: run it after any change to the rescue
  const handOut = () => !!(mv && mv.t >= (NEWR() ? KNEEL_OUT : 150) && C2.handGo && !C2.reachGo && !lift), handReady = () => handOut() && helpSaid();
  // ---------- THE WALK BY ITSELF AND THE RINGS (build 1146; owner, Dec 30 2026: "what are some choices (with circles) we can put in here and now we have automatic walk", then "Yeah" to a test link) ----------
  // ONLY with ?play=ways: Level 2 without it is untouched. He walks, and in the drone fields runs, by himself; the child looks after him. A touch on the ground still drops him flat, and he gets up
  // by himself once the drone has gone. Plain glowing rings (index.html, WAY_RING 1's look), never while a drone aims or dives: (1) the ditch or the open field, the one place he waits; (2) at the
  // shed and under the harvester: touch it and he stops there, hidden, till the ring on the road is touched; not touched, he runs on; (3) in the flood, the boulder: he rests at it, and
  // is not dragged under later. Swimming is still held. The ditch (DI): nearer us than the field's path, cut in the ground's own layer, to his chest: no drone sees him, he is slow, and his pack
  // is soaked, so he swims slower after. Kept for later levels: pp-l2-way ('ditch' or 'field').
  const WY2 = /[?&]play=ways\b/.test(location.search), DI = { a: -6800, b: F3.on ? -5110 : -5230, d: 80, v: 1.75 }, WY_FORK = -6930, ROCK_X = 40;
  let WY = {};
  const diK = x => smooth(DI.a, DI.a + 260, x) * (1 - smooth(DI.b - 260, DI.b, x)), inDitch = () => WY2 && ph === 'plain' && WY.way === 'ditch' && C2.x > DI.a && C2.x < DI.b, low = () => !inDitch() ? 0 : V3 ? 70 * smooth(0, 120, F3.ditchIn(C2.x, wyDz())) : DI.d * diK(C2.x);
  // HOW FAR FROM US HE WALKS, in 3D (build 1166, owner: "can the walk push him into distance just a bit and the ditch push him into foreground a bit", "If he wades he should be in middle of water of ditch"): by the field a
  // little further off (and so through the shed, not along its wall), by the ditch nearer us, down the middle of its water; each a slow slant from his line and back to it. dz: his depth; dzT: his size and place for it
  const wyDz = () => !V3 || !WY2 || ph !== 'plain' || !WY.way ? 0 : WY.way === 'ditch' ? -365 * smooth(-6900, -6430, C2.x) * (1 - smooth(-5520, -5070, C2.x)) : 150 * smooth(-6900, -6480, C2.x) * (1 - smooth(-5260, -5010, C2.x));
  const dzP = () => F3.D0 / (F3.D0 + wyDz()), dzT = (n, S) => { const p = dzP(), z = cam.z; n.setTransform(S * z * p, 0, 0, S * z * p, S * (VW / 2 - cam.cx * z * p), S * (cam.wl - 140 * z + 140 * z * p)); }, dzX = (x, p) => (x - cam.cx) * p + cam.cx, dzY = (y, p) => -140 + (y + 140) * p;
  const wyReset = () => { WY = { way: null, rings: [], used: {}, hide: null, go: null, rock: null, pick: null, forkT: 0 }; };
  // where he can hide: a place well inside each cover
  const wySpots = () => { const b = COVERS.find(c => c.kind === 'barn').x; return [['shed', b - 10, b - 185], ['leg', -4344], ['leg2', -3476], ['blade', -2960]]; };
  const wyBusy = () => { const P = FLD && FLD.pass; return !!(P && (P.ph === 'lock' || P.ph === 'dive')); };
  const wySx = x => (x - cam.cx) * cam.z + VW / 2, wySy = y => cam.wl + y * cam.z;
  function wyWant() {      // does he go on by himself this tick?
    if (G.state !== 'play') return false; const F = FLD;
    if (ph === 'on') return true;
    if (ph === 'wade') return WY.rock === 'go';
    if (ph !== 'plain' || !F || WY.fork || WY.hide) return false;
    if (F.duckTo || F.tapDown) { const P = F.pass, near = P && !P.past && P.ph !== 'leave' && P.x > C2.x - 420; if (near || wyBusy()) WY.upT = G.t; return G.t - Math.max(WY.upT || 0, F.dropT || 0) > 50; }
    return true;
  }
  function wyTick() {
    const F = FLD; if (!F) return; const put = (id, x, y) => WY.rings.push({ id, x, y }); const was = WY.rings.map(q => q.id).join(); WY.rings = [];
    if (WY.pick && G.t - WY.pick.t > 34) WY.pick = null;
    if (ph === 'plain') {
      if (!WY.way && C2.x >= WY_FORK && G.state === 'play' && !C2.hg && !F.autoWalk && !F.lock) { WY.fork = 1; if (!WY.forkT) WY.forkT = G.t; }
      if (WY.fork) { if (V3) put('ditch', dzX(-6560, 1.2), dzY(-18, 1.2)); else put('ditch', DI.a + 250, 16); put('field', DI.a + 330, -74); if (G.hint !== 'fork' && !saying()) hint('fork', 'The ditch, or the open field? Touch one.'); if (keys.r && G.t - WY.forkT > 90) wyTake('field'); }
      const at = wySpots();
      if (WY.go && (C2.x >= WY.go.x || G.state !== 'play' || F.rs || F.pose)) { if (C2.x >= WY.go.x && C2.x < WY.go.x + 60 && !F.pose && !F.rs) { WY.hide = { ...WY.go, t: G.t, seen: 0 }; WY.used[WY.go.id] = 1; } WY.go = null; }
      const H = WY.hide;
      if (H) { if (F.pose || F.rs) WY.hide = null; else { const P = F.pass; if (P && Math.abs(P.x - C2.x) < 500) H.seen = 1; const gone = H.seen && (!P || P.x < C2.x - 150); if (!P && !H.seen && F.started) F.quiet += 3;      // no long wait: the next drone comes a little sooner while he hides
          if (G.t - H.t > 40 && !wyBusy()) put('road', C2.x + 250, -60);
          if (!saying() && G.cap <= 0 && !G.capQ.length && !['hid', 'cover', 'dive'].includes(G.hint)) { const k = gone ? 'wygo' : 'wywait'; if (G.hint !== k && WY.told !== k) { hint(k, gone ? 'It has gone. Touch the ring to go on.' : 'Hidden. Wait for the drone to pass, then touch the ring.'); if (G.hint === k) WY.told = k; } } } }
      else if (WY.way && !WY.fork && !WY.go && !F.rs && !F.pose && !F.duckTo && !inDitch() && !wyBusy() && C2.x < FD_END) for (const [id, x, rx = x] of at) if (!WY.used[id] && x - C2.x > 60 && wySx(rx) < VW - 46 && x - C2.x < 900) { put(id, rx, -78); break; }
      if (inDitch()) { WY.wet = 1; if (C2.sd == null && G.t % 26 === 0) { rings.push({ x: C2.x, y: 0, t: 0, k: .01 }); if (audio() && !(typeof sfxPlay === 'function' && sfxPlay('bog-wade', 6, .22))) sfxS.wade(); } }
    }
    if (ph === 'wade') {
      if (!WY.rock && C2.x > WADE0 + 90 && wySx(ROCK_X) < VW - 80 && C2.x < ROCK_X - 130) { put('rock', ROCK_X + 96, -52); put('swim', C2.x + 210, 62); if (!WY.rockT && !saying() && G.cap <= 0) { hint('wyrock', 'Touch the rock to rest there, or hold to swim on.'); if (G.hint === 'wyrock') WY.rockT = G.t; } }
      if (WY.rock === 'go' && C2.x >= ROCK_X - 40) { WY.rock = 'rest'; WY.restT = G.t; WY.rested = 1; clearHint('wade'); }
      if (WY.rock === 'rest') { if (G.t - WY.restT > 150) put('swim', ROCK_X + 170, 40); if (G.t - WY.restT > 160 && !saying() && G.cap <= 0 && G.hint !== 'wyrest') hint('wyrest', 'He has his breath back. Touch the ring, and hold to swim on.'); if (keys.r && G.t - WY.restT > 260) wyTake('swim'); }
      if (G.hint === 'wyrock' && (WY.rock || C2.x > ROCK_X - 150)) clearHint('wyrock'); }
    else if (G.hint === 'wyrock' || G.hint === 'wyrest') clearHint(G.hint);
    for (const q of WY.rings) { const o = WY.born && WY.born[q.id]; q.t = o || G.t; } WY.born = Object.fromEntries(WY.rings.map(q => [q.id, q.t]));
  }
  function wyTake(id) {
    const q = WY.rings.find(o => o.id === id); if (q) WY.pick = { x: q.x, y: q.y, t: G.t }; clearHint('fork'); clearHint('wywait'); clearHint('wygo'); clearHint('hid'); clearHint('wyrock'); clearHint('wyrest');
    if (id === 'ditch' || id === 'field') { WY.way = id; WY.fork = 0; try { localStorage.setItem('pp-l2-way', id); } catch (e) {} }
    else if (id === 'road') WY.hide = null;
    else if (id === 'rock') WY.rock = 'go'; else if (id === 'swim') WY.rock = 'done';
    else { const a = wySpots().find(o => o[0] === id); if (a) WY.go = { id, x: a[1] }; }
  }
  const wyHit = (sx, sy) => { let b = null, bd = 74; for (const q of WY.rings) { const d = Math.hypot(sx - wySx(q.x), sy - wySy(q.y)); if (d < bd) { bd = d; b = q; } } return b; };
  function wyTouch(sx, sy) { const q = wyHit(sx, sy); if (!q) return false; wyTake(q.id); return true; }
  function wyRings(c) {
    const one = (ex, ey, t, n, u) => { let a = clamp(t / 26); if (u != null) a *= 1 - Math.max(0, u - .5) / .5; if (a <= 0) return; const br = Math.sin(G.t * .05 + n * 2.1), R = 12 * (1 + .07 * br) * (u != null ? 1 + .25 * Math.min(1, u * 2) : 1); c.save(); c.globalCompositeOperation = 'lighter';
      const q = c.createRadialGradient(ex, ey, 0, ex, ey, R * 2.6); q.addColorStop(0, `rgba(255,230,174,${.16 * a})`); q.addColorStop(.45, `rgba(255,230,174,${.12 * a})`); q.addColorStop(1, 'rgba(255,230,174,0)'); c.fillStyle = q; c.fillRect(ex - R * 2.6, ey - R * 2.6, R * 5.2, R * 5.2);
      c.globalCompositeOperation = 'source-over'; c.strokeStyle = '#ffe6ae'; c.shadowColor = 'rgba(255,214,140,.9)'; c.shadowBlur = 8; c.lineWidth = u != null ? 2.4 : 1.8; c.globalAlpha = a * (.78 + .12 * br); c.beginPath(); c.arc(ex, ey, R, 0, 6.2832); c.stroke(); c.restore(); };
    WY.rings.forEach((q, n) => one(wySx(q.x), wySy(q.y), G.t - q.t, n)); if (WY.pick) one(wySx(WY.pick.x), wySy(WY.pick.y), 99, 0, (G.t - WY.pick.t) / 34);
  }
  // THE DITCH, drawn over the finished ground: its far wall and its water in the ground's own dark, then him to the chest in it, then the near bank (the field's own painted earth again) over him
  const diFar = x => bankY(x) + 5 + 2.2 * bankN(x * .05, 4), diNear = x => diFar(x) + (44 + 12 * bankN(x * .021, 6)) * diK(x), diWat = x => diFar(x) + 5 + 7 * diK(x) + 3 * bankN(x * .04, 8);
  function drawDitch(X, Y, z, wl, land, S) {
    if (ph !== 'plain') return; const x0 = Math.max(DI.a, cam.cx - VW / 2 / z - 20), x1 = Math.min(DI.b, cam.cx + VW / 2 / z + 20); if (x1 <= x0) return; const c = ctx, st = 5, line = f => { for (let x = x0; x <= x1; x += st) c.lineTo(X(x), Y(f(x))); };
    c.save(); c.setTransform(S, 0, 0, S, 0, 0); c.save(); c.beginPath(); c.moveTo(X(x0), Y(diFar(x0))); line(diFar); for (let x = x1; x >= x0; x -= st) c.lineTo(X(x), Y(diNear(x) + 2)); c.closePath(); c.save(); c.clip();
    c.fillStyle = css(tone(.06)); c.fillRect(X(x0), Y(-40), X(x1) - X(x0), 120 * z);      // the far bank's wet earth
    c.beginPath(); c.moveTo(X(x0), Y(80)); line(diWat); c.lineTo(X(x1), Y(80)); c.closePath(); c.clip();      // the water: the pale sky lying in it, paler far off, darker under the near bank
    const g = c.createLinearGradient(0, Y(-6), 0, Y(42)); g.addColorStop(0, css(tone(.47))); g.addColorStop(.45, css(tone(.36))); g.addColorStop(1, css(tone(.15))); c.fillStyle = g; c.fillRect(X(x0), Y(-20), X(x1) - X(x0), 90 * z);
    for (let x = Math.ceil(x0 / 26) * 26; x < x1; x += 26) { const u = bankN(x * .031, 11), y = -2 + 34 * bankN(x * .077, 9), w = 24 + 46 * u; c.globalAlpha = .3 * (.6 + .4 * Math.sin(G.t * .018 + x * .05)); c.fillStyle = css(tone(u > .5 ? .6 : .15)); c.beginPath(); c.ellipse(X(x), Y(y), w * z, 1.1 * z, 0, 0, 7); c.fill(); }      // slow streaks of light and dark along it
    if (inDitch() && low() > 20) { const cx0 = C2.x, a = smooth(20, 70, low()); c.globalAlpha = .4 * a; c.fillStyle = css(tone(.08)); for (let q = 0; q < 9; q++) { const w = (30 - 2 * q) * (.8 + .3 * Math.sin(G.t * .05 + q * 1.7)); c.beginPath(); c.ellipse(X(cx0 + 3 * Math.sin(G.t * .04 + q)), Y(3 + q * 4), w * z, 1.7 * z, 0, 0, 7); c.fill(); }      // his shape broken in the water, and the rings he pushes ahead of him
      c.lineWidth = 1.2 * z; for (const h of [0, .5]) { const q = (G.t / 70 + h) % 1; c.globalAlpha = .4 * a * (1 - q); c.strokeStyle = css(tone(.8)); c.beginPath(); c.ellipse(X(cx0), Y(1), (30 + 70 * q) * z, (3 + 8 * q) * z, 0, 0, 7); c.stroke(); } c.globalAlpha = 1; }
    c.restore(); c.restore();
    if (inDitch() && low() > .5) { TALKM = null; const f0 = FIG_WET; FIG_WET = null; FIG_GREY = 1; c.save(); c.setTransform(S * z, 0, 0, S * z, S * (VW / 2 - cam.cx * z), S * wl); drawChr(c, mix(WY.fig, tone(.03), .5 * smooth(0, 40, low())), 1); c.restore(); FIG_WET = f0; FIG_GREY = 0; }
    { const e = 30; for (let q = 0; q < 6; q++) { c.beginPath(); c.moveTo(X(x0), Y(diNear(x0))); line(diNear); for (let x = x1; x >= x0; x -= st) c.lineTo(X(x), Y(diNear(x) + e * (1 - q / 6) * diK(x))); c.closePath(); c.globalAlpha = .3; c.fillStyle = css(land); c.fill(); } c.globalAlpha = 1; }      // the near bank's dark lip, going down softly into the field
    // the near bank's grass: the far shore's painted grass, thin slices along its edge
    if (BACK) { const b = BK.bank, P = b[2] / 2, q = 6; for (let x = Math.floor(x0 / q) * q; x < x1; x += q) { const k = diK(x); if (k < .05) continue; let u = ((x % (2 * P)) + 2 * P) % (2 * P); if (u >= P) u = 2 * P - u - q; c.globalAlpha = smooth(.05, .5, k); c.drawImage(BACK, b[0] + Math.min(b[2] - 2 * q, Math.max(0, u * 2)), b[1], 2 * q, 60, X(x), Y(diNear(x) - 15), (q + .5) * z, 30 * z); } c.globalAlpha = 1; }
    c.restore();
  }
  // THE DITCH IN 3D (build 1166; owner: "ditch start (point) doesn't lol right"): its water and banks are in the ground itself (fields3d.js, dit); here only he in it, cut at the water where he stands, his broken shape
  // and rings on it, and the dead grass along its two edges, the near one over him
  function ditch3(S) { const [a, b] = F3.DITCH, z = cam.z, hor = cam.wl - 140 * z, P = (x, y, zz) => { const p = F3.D0 / (F3.D0 + zz); return [(x - cam.cx) * z * p + VW / 2, hor + (120 - y) * z * p, p]; }, c = ctx, hw = VW / z; if (a - cam.cx > hw || cam.cx - b > hw) return; c.save(); c.setTransform(S, 0, 0, S, 0, 0); c.lineCap = 'round';
    const edge = (x, sd) => { let lo = 0, hi = 330; const m = -385 + 20 * Math.sin(x * .0061); if (F3.ditchIn(x, m) <= 4) return null; for (let i = 0; i < 12; i++) { const q = (lo + hi) / 2; if (F3.ditchIn(x, m + sd * q) > 0) lo = q; else hi = q; } return m + sd * lo; };
    const grass = (sd, h0) => { for (let i = Math.ceil(Math.max(a, cam.cx - hw * .56) / 13); i * 13 < Math.min(b, cam.cx + hw * .56); i++) { const x = i * 13, R = rngS(Math.abs(i) * 7 + (sd > 0 ? 3 : 11)); R(); const e = edge(x, sd); const cl = smooth(.42, .74, bankN(x * .017, sd > 0 ? 5 : 8)); if (e == null || R() > .12 + .88 * cl) continue; for (let q = 0; q < 2 + Math.round(4 * cl); q++) { const zz = e + sd * (4 + 26 * R()), [X0, Y0, p] = P(x + 13 * R(), 0, zz), hh = h0 * (.4 + .8 * R()) * z * p, le = (R() - .4) * 13 * z * p; c.strokeStyle = css(tone(.05 + .17 * R() + (sd > 0 ? .05 : 0)), .9); c.lineWidth = (.9 + .6 * R()) * z * p; c.beginPath(); c.moveTo(X0, Y0 + 1); c.quadraticCurveTo(X0 + le * .2, Y0 - hh * .6, X0 + le, Y0 - hh); c.stroke(); } } };
    grass(1, 13);
    const dz = wyDz(); if (dz < -.5 && WY.fig) { const [hx, wy, p] = P(C2.x, -8, dz), lw = low(), wet = lw > 1, f0 = FIG_WET; TALKM = null; FIG_WET = null; FIG_GREY = 1;
      if (wet) { const a2 = smooth(6, 60, lw); c.save(); c.globalAlpha = .3 * a2; c.beginPath(); c.moveTo(hx - 130 * z, wy); c.lineTo(hx + 130 * z, wy); for (let q = 6; q >= -6; q--) { const x = C2.x + q * 18, e = edge(x, -1); if (e != null) { const [X0, Y0] = P(x, 0, e); c.lineTo(X0, Math.max(wy, Y0)); } } c.closePath(); c.clip(); c.translate(0, 2 * wy); c.scale(1, -1); { const q = c.getTransform(), k = z * p; c.transform(k, 0, 0, k, VW / 2 - cam.cx * k, hor + 140 * k); drawChr(c, tone(.14), .34 * a2); c.setTransform(q); } c.restore();
        c.lineWidth = 1.1 * z * p; for (const h of [0, .5]) { const q = (G.t / 70 + h) % 1; c.globalAlpha = .5 * a2 * (1 - q); c.strokeStyle = css(tone(.85)); c.beginPath(); c.ellipse(hx + 6 * z, wy, (26 + 74 * q) * z * p, (2.4 + 7 * q) * z * p, 0, 0, 7); c.stroke(); } c.globalAlpha = 1; }
      c.save(); if (wet) { c.beginPath(); c.rect(0, -50, VW, wy + 50); c.clip(); } dzT(c, S); drawChr(c, WY.fig, 1); c.restore();
      if (wet) { c.globalAlpha = .5 * smooth(6, 40, lw); c.fillStyle = css(tone(.12)); c.beginPath(); c.ellipse(hx, wy, 25 * z * p, 2 * z * p, 0, 0, 7); c.fill(); c.globalAlpha = 1; } FIG_WET = f0; FIG_GREY = 0; }
    grass(-1, 24); c.restore(); }
  // THE BOULDER in the flood (build 1149, owner: "Let's do rock instead of tree"; the drowned tree is out: do not bring back): a solid stone (fields3d.js), a little beyond him
  function drawWayRock(x0, x1) { if (!['fall', 'pli', 'wade', 'stuck', 'help', 'drawn', 'ferry'].includes(ph) || ROCK_X + 400 < x0 || ROCK_X - 400 > x1 || !F3.ready(BACK)) return; ctx.save(); ctx.setTransform(DPR, 0, 0, DPR, 0, 0); F3.rock(ctx, V3C(), ROCK_X + 104, 110, .30); ctx.restore(); }
  function touch(sx, sy) {
    if (WY2 && wyTouch(sx, sy)) return;
    for (const f of FLOT_HIT) if (Math.hypot(sx - f.x, sy - f.y) < f.r) { SUNK[f.i] = G.t; if (audio() && !(typeof sfxPlay === 'function' && sfxPlay('bog-plop', 3, .3))) sfxS.wade(); return; }      // build 284: the easter egg (see SUNK)
    const wx = (sx - VW / 2) / cam.z + cam.cx, wy = (sy - cam.wl) / cam.z;
    if (G.act === 'hand') { const [hx, hy] = handPt(); if (handOut() && Math.hypot(wx - hx, wy - hy) * cam.z < 120) { grip(); } else G.actT = Math.max(G.actT, 60); return; }
    if (touchThing(sx, sy, wx, wy)) return;
    if (wy > 0 && wx > WATER_L) { rings.push({ x: wx, y: Math.max(0, wy), t: 0, k: .7 }); if (!(typeof sfxPlay === 'function' && sfxPlay('bog-plop', 3, .35))) sfxS.wade(); }
  }
  function touchThing(sx, sy, wx, wy) {
    const go = (id, kind, px, py, world, sc = 1) => { if (POKE[id] != null && G.t - POKE[id] < 14) return true; POKE[id] = G.t; stuffSound(kind);
      if (kind === 'twig') tPuff(px, py, 'twig', 5, world, sc); else if (kind === 'metal') tPuff(px, py, 'rust', 6, world, sc); else if (kind === 'wood' && world) tPuff(px, py, 'dust', 6, world, sc); return true; };
    for (let i = TOUCH_HIT.length - 1; i >= 0; i--) { const h = TOUCH_HIT[i]; if (Math.hypot(sx - h.x, sy - h.y) > h.r) continue;
      if (h.kind === 'heron') { if (!HERON.t0) HERON.t0 = G.t - 1; return true; }      // touched, the heron lifts off
      if (h.id === 'tractor' && !HERON.t0 && ph === 'ferry') HERON.t0 = G.t - 1;      // a knock on its tractor and it goes too
      go(h.id, h.kind, sx, sy, false); if (h.ring) { PUFFS.push({ kind: 'ring', x: h.ring[0], y: h.ring[1], sc: h.ring[2], t0: G.t, life: 70, d: 0 }); stuffSound('water'); } return true; }
    if (ph === 'plain') { const inB = (x0, y0, w, h) => wx > x0 + w * .12 && wx < x0 + w * .88 && wy > y0 + h * .08 && wy < y0 + h;      // inside the thing's drawn box, its thin edges left out
      for (const c of COVERS) { const g = bankY(c.x) + 4 + (c.dy || 0), T = c.kind === 'tree' && CTREES[c.seed];
        if (T && inB(c.x + T.x0 * c.s, g + T.y0 * c.s, T.c.width / T.k * c.s, T.c.height / T.k * c.s)) return go('cov' + c.x, 'twig', wx, wy, true);
        if (c.kind === 'barn' && NSHED) { const W = SHED_W, H = W * NSHED.height / NSHED.width; { const u = W / 2752, [hx, hy, hw, hh] = SHED_HOLES[1], X0 = c.x - W / 2 + hx * u, Y0 = g + 6 - H + hy * u; if (wx > X0 && wx < X0 + hw * u && wy > Y0 && wy < Y0 + hh * u) { if (!(FLD && FLD.cat > 0 && G.t - FLD.cat < 420)) { FLD.cat = G.t; catMew(); } return go('cov' + c.x, 'wood', wx, wy, true); } }      /* build 753 (owner: "something in the barn window when you click on it"): a kitten looks out of the window for a few seconds */
          if (inB(c.x - W / 2, g + 6 - H, W, H)) return go('cov' + c.x, 'wood', wx, wy, true); }
        if (c.kind === 'mech' && NMECH) { const W = NMECH.c.width / NMECH.k * MECH_S, H = NMECH.c.height / NMECH.k * MECH_S; if (inB(c.x + NMECH.x0 * MECH_S, bankY(c.x) + 14 + NMECH.y0 * MECH_S, W, H)) return go('cov' + c.x, 'metal', wx, wy, true); } } }
    if (help && !help.gone && Math.abs(wx - (HX + boatOff)) < 470 && wy > -110 && wy < 30) { if (G.t - (POKE.boat || -99) > 20) { POKE.boat = G.t; BM.pv += .0022; stuffSound('hull'); } return false; }      // the boat rocks a little (and the water still rings)
    if (ph !== 'plain' && OAK && OAK.c) { const x0 = OAK_X + OAK.x0 * OAK_S, y0 = bankY(OAK_X) + 4 + OAK.y0 * OAK_S, w = OAK.c.width / OAK.k * OAK_S, h = OAK.c.height / OAK.k * OAK_S; if (wx > x0 + w * .05 && wx < x0 + w * .95 && wy > y0 + h * .04 && wy < bankY(OAK_X) - 30) return go('oak', 'twig', wx, wy, true, 1.3); }
    return false;
  }
  function drawPuffs(c) { if (!PUFFS.length) return; c.save();
    PUFFS = PUFFS.filter(q => G.t - q.t0 < q.life + q.d);
    for (const q of PUFFS) { const t = G.t - q.t0 - q.d; if (t < 0) continue; const u = t / q.life, a = Math.sin(Math.PI * Math.min(1, u * 3)) * (1 - u);
      if (q.kind === 'ring') { c.strokeStyle = css(mix(tone(.6), LIGHT, .45)); c.lineWidth = 1.2; c.globalAlpha = .7 * (1 - u); c.beginPath(); c.ellipse(q.x, q.y, (20 + 90 * u) * q.sc, (3 + 9 * u) * q.sc, 0, 0, Math.PI * 2); c.stroke(); continue; }
      const g = q.kind === 'dust' ? -.002 : .028, wx = q.x + q.vx * t * q.sc, wy = q.y + (q.vy * t + .5 * g * t * t) * q.sc;
      const X = q.world ? (wx - cam.cx) * cam.z + VW / 2 : wx, Y = q.world ? cam.wl + wy * cam.z : wy, k = q.world ? cam.z : 1;
      c.globalAlpha = Math.max(0, a) * (q.kind === 'dust' ? .35 : .85); c.fillStyle = q.kind === 'dust' ? css(mix(tone(.75), LIGHT, .4)) : css(tone(q.kind === 'rust' ? .22 : .12));
      c.save(); c.translate(X, Y); c.rotate(q.a + t * .12); if (q.kind === 'twig') c.fillRect(-4 * k * q.sc, -.7 * k, 8 * k * q.sc, 1.4 * k); else { c.beginPath(); c.arc(0, 0, (q.kind === 'dust' ? 2.6 : 1.3) * k * q.sc, 0, 6.3); c.fill(); } c.restore(); }
    c.restore(); }
  function grip() {
    if (G.act !== 'hand' || !handReady()) { if (G.act === 'hand' && handOut()) { C2.gripQ = true; G.ring = null; } return; }
    C2.reachGo = true; C2.rq0 = C2.hf ?? null; G.ring = null; dMore.textContent = '';
  }
  function liftGo() {
    if (lift) return;
    lift = { t: 0 }; if (L2_MUSIC_ALL) handT = G.t; else sfxS.grip(); sfxS.lift(); splash(C2.x + 10, 12, 1.4, true); G.ring = null; next(true); caption(DRAWN);
  }

  // ---------- each tick ----------

  // ============================================================
  // BUILD 276, THE DRONE FIELDS (owner: "this level should start with pilgrim walking, the drone with fiber optic cable
  // attacks ... then several screen widths of avoiding drones, then fall into swamp, then rescue"; chosen: the first drone
  // dives, misses, its line fouls in a bare tree and it drops into the field; cover to cover; the drones drive him in; the
  // old rule "drones fly high" is lifted for this level). The book: Beelzebub's arrows come later ({57}); here the fear that
  // makes him run "the next way" and miss the steps ({31}, {35}). Nothing harms him: caught in the open, a drone hangs over
  // him and he must lie still until it goes (it costs time, never a restart).
  // ============================================================
  // build 299 (owner: "the drone dodge part needs to be about twice as long"): START -6900 (was -4700); two sheds and two harvesters to hide by.
  // Cover is only what really hides him (owner: "hide behind harvester legs, or behind shed (shed should be 'filled in' to count). trees are not
  // filled in enough"): the sheds (walls now, drawn in front of him) and the harvesters' legs; the bare trees are only on the way.
  const FD_ATK = -8040, SNAG_X = -7730, FD_END = HOME0 - 20 - 410;      // build 325 (owner: "he should be vulnerable to attack from drones until he's at waters edge... but no drone should come when he's within ten feet or so"): the passes run on to about 3 m (410 units) short of the water's edge (were -2450, build 306)      // build 306 (owner: "once we see bog, no drone should appear till were at waters edge then it shows up and we run in"): the passes end before the bog comes into view (was -1720)
  // build 305 (owner: "only one harvester and one shed... a lot of open ground is fine")
  // build 321 (owner: "can you move shed and trees further from mech"): the harvester spans about -4700 to -2700; the shed and the next tree a good walk clear of it
  // build 332 (review): the first tree a little clear of the shed; a restart mark (kind 'mark', nothing drawn) between the harvester and the next tree
  // build 507 (owner: "we need bush to be pushed back into scene a bit so he doesn't almost walk over it - also explosion can happen at that slight level if he lays down"):
  // the burning tree stands a little back in the field, its foot BACK_DY up the field and drawn BACK_K its size; a strike that misses him because
  // he lies flat (and the first drone's, by the tree) lands at that same depth, as far back and as much smaller
  const BACK_DY = -26, BACK_K = .8, FIRST_DY = -10, FIRST_K = .93, FIRST_WAIT = 12, HG_RUN = 90, FIRST_DK = .72, HG_AT = 30, HG_CAM = 110;      /* build 749 (owner: he turns to look at the burning bush slightly sooner, so the bush sits more central or a little left): was 30 */      // build 547 (owner: "so he say this is holy ground in front of it"): he stops right in front of the burning tree (was 190 past it, the camera back 230)      // build 537 (owner: "That first drone strike can be moved forward a little"; "forward in terms of viewer, not so far away"): the first strike nearer us than the tree it sets alight
  const COVERS = [{ x: -7650, w: 150, kind: 'tree', seed: 23, s: .62 * BACK_K, dy: BACK_DY }, { x: -5650, w: 420, kind: 'barn' }, { x: -3700, w: 760, kind: 'mech' }, { x: -2850, w: 200, kind: 'mark' }, { x: -2050, w: 150, kind: 'tree', seed: 37, s: .6 },
    { x: -1500, w: 150, kind: 'tree', seed: 41, s: .58 }];
  const HIDES = c => c.kind === 'barn' || c.kind === 'mech';
  const SHORE_L = () => ph === 'ferry' ? smooth(.6, .94, ferryF / FERRY_T) : 0;
  let HGT = 0, FWA = 0, HWA = 0, PMA = 1, SWP = 0, HOL = 1, HCE = 0, ONEW = 0, EGD = 0, LTE = 0, GLX = null, GLC = 0, MISTL = null, BEARX = null; let FLD = null, SNAG = null, CTREES = {}, NMECH = null, FMECH = null, FSUN = null, FZ = 1, SHADE = null;      // SHADE: build 441's small canvas for the covers' soft shadows
  const GFOG = () => mix(tone(.16), tone(.4), .35);      // build 305: the ground haze's tone, between the near ground and the nearest rows
  // build 337 (owner: "need to make it harder to survive drones - maybe give just two lives. maybe the automatic falls makes it to easy"):
  // two lights (were three), and lying flat only saves him if he goes down as the drone DIVES (from PRE ticks before): flat in the open
  // before that, it sees him lying there, keeps its aim and dives at him; only real cover hides him early
  const LIVES = 2;
  function fdReset() { FLD = { atk: null, pass: null, quiet: 0, started: false, caught: 0, duckTo: 0, pose: null, lock: false, hinted: 0, downed: null, lives: LIVES, restarts: 0, blasts: [], olds: [], lost: null, rs: null, tapped: false, lastCover: null };
    if (!SNAG && typeof oak === 'function') { SNAG = bakeTree(oak(29, false, 4), tone(.05), 1); for (const c of COVERS) if (c.kind === 'tree') CTREES[c.seed] = bakeTree(oak(c.seed, false, 4), tone(.06), 1); CTREES_B[COVERS[0].seed] = bakeTree(burntOak(COVERS[0].seed), tone(.05), 1); } }
  // THE PAINTED BACKGROUND (build 850, owner: "Can you paint the background ... think sheet"): one 4K sheet (sources/level2/backdrop/, about 25 cents), painted over the
  // code's own outlines in flat grey daylight and baked in the game's greys (bake-backdrop.py): BACK the hills, the barn, the bridge, the poles, the posts, the field's
  // earth and the far bank's grass (BK their places in it); SKYP the clouds alone, laid on the level's own sky gradient (skyBake), so its light and mist are as they were
  let BACK = null, SKYP = null, backGone = false;
  // LEVEL 2 IN 3D (fields3d.js, build 1149), only with ?view=3d: V3 is true once its pictures are in. Then every thing stands where its pace says (GF, GQ: a thing at pace p has its foot at p of the way from the
  // horizon to his own ground line), on one true ground. V3C is the view it is drawn with.
  let V3 = false, GND3 = null; const GF = () => V3 ? 1 : .55, GQ = p => V3 ? p : (p - .3) / .7, V3C = () => ({ cx: cam.cx, z: cam.z, hor: cam.wl - 140 * cam.z, vw: VW, vh: VH, S: DPR, A: DARK, B: LIGHT, t: G.t });
  const BK = { ridge: [0, 0, 2752, 133], barn: [0, 340, 1088, 645], bridge: [0, 140, 1710, 158], p0: [1100, 340, 155, 587], p1: [1260, 340, 155, 587], p2: [1420, 340, 155, 587], p3: [1580, 340, 155, 587], p4: [1740, 340, 155, 587], q0: [1960, 340, 27, 91], q1: [2020, 340, 31, 114], q2: [2080, 340, 28, 104], q3: [2140, 340, 31, 119], q4: [2200, 340, 35, 108], q5: [2260, 340, 30, 118], field: [0, 990, 2752, 290], bank: [0, 1285, 1120, 151] }, PLEAN = [-.02, .03, .05, -.03, .02];
  const bk = (c, n, x, y, w, h) => { const b = BK[n]; c.drawImage(BACK, b[0], b[1], b[2], b[3], x, y, w, h); };
  const bkPole = (c, i, k) => bk(c, 'p' + i, -70.2 / .748 * k, -587 / .748 * k, 155 / .748 * k, 587 / .748 * k);      // its foot at 0, 0
  const backLoad = () => { const a = new Image(), b = new Image(); a.onload = () => { BACK = a; }; b.onload = () => { SKYP = b; skyBake(); }; a.src = 'assets/l2-back.webp?v=1'; b.src = 'assets/l2-sky.webp?v=1'; };
  l2Later(backLoad);
  function skyBake() { if (!SKYP) return; const W = 960, H = 326, t = mk(W, H), k = t.getContext('2d', { willReadFrequently: true }); k.imageSmoothingQuality = 'high'; k.drawImage(SKYP, 0, 0, W, H); const s = k.getImageData(0, 0, W, H).data;
    const sky = (skyV, mistV) => { const c = mk(W, H), q = c.getContext('2d'), d = q.createImageData(W, H), r = rngS(9);
      for (let j = 0; j < H; j++) { const fy = j / (H - 1), v0 = lerp(skyV, .97, Math.pow(fy, 1.25)), m = mistV * .62 + (1 - mistV) * .5 * smooth(.8, 1, fy), am = (1 - fy * .75);
        for (let i = 0; i < W; i++) { const o = (j * W + i) * 4, v = lerp(v0 + (.13 + SKY_AMP * (s[o] - 128) / 42) * am, .93, m), dt = (r() - .5) * 1.2; for (let e = 0; e < 3; e++) d.data[o + e] = DARK[e] + (LIGHT[e] - DARK[e]) * clamp(v) + dt; d.data[o + 3] = 255; } }
      q.putImageData(d, 0, 0); return c; };
    skyMist = sky(.36, 1); skyClear = sky(.24, .2); }
  const SKY_AMP = .125;
  // the wet grass standing on a bank's own edge, over the feet of whoever walks there: thin upright slices, each set on the ground's line
  function bankGrass(n, x0, x1) { if (!BACK) return; const b = BK.bank, st = 6, P = b[2] / 2; n.save(); n.beginPath(); n.rect(x0, -200, x1 - x0, 201); n.clip();
    for (let x = Math.floor(x0 / st) * st; x < x1; x += st) { const g = bankY(x), a = x > 0 ? smooth(BANK0 + 60, BANK0 + 330, x) : smooth(-2300, -1700, x) * (1 - smooth(HOME0 - 330, HOME0 - 130, x)); if (a < .01 || g > -2) continue;
      let u = ((x % (2 * P)) + 2 * P) % (2 * P); if (u >= P) u = 2 * P - u - st; n.globalAlpha = a; n.drawImage(BACK, b[0] + Math.min(b[2] - 2 * st, Math.max(0, u * 2)), b[1], 2 * st, b[3], x, Math.min(g, x > 0 ? g + 1 - hum(x) : g) - 17, st + .4, b[3] / 2); }
    n.restore(); }
  // the field's wet earth and stubble, in the dark ground below his feet
  function fieldEarth(X, wl, z, end, soft, al) { if (!BACK || al < .01) return; const b = BK.field, k = .8 * z, w = b[2] * k, h = b[3] * k, x00 = X(-9000), cut = end - soft * .35;
    const strip = (sx, sw, a) => { if (sw <= 0) return; ctx.globalAlpha = al * a; let x = sx; while (x < sx + sw) { const u = (((x - x00) % w) + w) % w, d = Math.min(sx + sw - x, w - u); ctx.drawImage(BACK, b[0] + u / k, b[1], Math.max(.5, d / k), b[3], x, wl, d, h); x += Math.max(d, .5); } };
    strip(0, Math.min(VW, cut), 1); for (let i = 0; i < 24; i++) { const s = soft / 24, x = cut + i * s; if (x + s > 0 && x < VW) strip(x, s, 1 - (i + .5) / 24); } ctx.globalAlpha = 1; }
  // build 854 (owner: "The black layer on bottom can blend slightly more with layer above it"): the tone lying just above the dark strip is taken, once a frame, onto a
  // small canvas and laid down over the strip's top, thinning away, so the two melt with no straight line between them
  let BANDC = null; function bandBlend(wl, z, end, soft, al) { if (al < .01) return; const W = 32, H = 48, c = BANDC || (BANDC = mk(W, H)), k = c.getContext('2d'), S = DPR, h = 95 * z; k.globalCompositeOperation = 'copy'; k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high';
    k.drawImage(ctx.canvas, 0, Math.round((wl - 5) * S), Math.round(VW * S), Math.max(1, Math.round(2 * S)), 0, 0, W, H); k.drawImage(c, 0, 0, W, H, 0, 0, 12, H); k.drawImage(c, .5, 0, 11, H, 0, 0, W, H); k.globalCompositeOperation = 'destination-in';
    let g = k.createLinearGradient(0, 0, 0, H); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, `rgba(0,0,0,${Math.pow(1 - smooth(0, 1, i / 8), 1.2)})`); k.fillStyle = g; k.fillRect(0, 0, W, H);
    if (end < VW + 10) { g = k.createLinearGradient((end - soft * .6) / VW * W, 0, end / VW * W, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = g; k.fillRect(0, 0, W, H); }
    ctx.globalAlpha = al; ctx.drawImage(c, 0, (Math.floor(wl * S) - 2) / S, VW, h); ctx.globalAlpha = 1; }
  // THE SHED (build 305, owner: "shed's too small - needs more character (i'm ok with .15 on painting)"): one painting (sources/shed/,
  // assets/shed.webp), about 7 m long against his 1.8; toned dark like the harvester, its boards a quiet shade only
  { const im = new Image(); im.onload = () => {      // build 299: the harvester painting (sources/harvester/, assets/mech-near.webp); build 305: dark and soft (darkPic); build 306: full size, loaded with the level's script so it is ready long before it is seen
        { const w = 760, h = Math.round(im.height * 760 / im.width), f = mk(w, h), q = f.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(im, 0, 0, w, h); q.globalCompositeOperation = 'source-in'; q.fillStyle = css(FARK()); q.fillRect(0, 0, w, h); FMECH = { c: f, k: h / 560, x0: -w / (h / 560) / 2, y0: -556 }; }      /* build 785 (owner: the far harvester's shovel is not there, then appears; a leg goes): it was drawn from the near harvester's own picture, which is taken apart as it loads (the arm cut out, the legs changed for close-ups); now a small flat shape of its own, whole from the start */
        m3Load(); const W = M3.bad ? 3600 : 900, sm = mk(W, Math.round(im.height * W / im.width)); sm.getContext('2d').imageSmoothingQuality = 'high'; sm.getContext('2d').drawImage(im, 0, 0, sm.width, sm.height); const c = darkPic(sm, .36), kk = c.height / 560; NMECH = { c, k: kk, x0: -c.width / kk / 2, y0: -556, fibCapL: 760, fibDrop: 10 }; };      /* build 823 (owner: "Remove old unused pictures"): the machine is the 3D model now (mech3d.js); of its painting only a small copy is kept, for its size, the cables, the shadow and the far shape (full size, and drawn flat, only where there is no WebGL). The close-up legs, the far-leg mask and the two older ways of drawing it (the flat split picture, build 795's depth sheet) are gone; their pictures are in sources/harvester/cut */
    l2Later(() => { dropAfter(im); im.src = 'assets/mech-near.webp?v=4'; }, 1); }      // build 313 (owner: "need higher resolutions parts of mech"): painted again sharp (sources/harvester/harvester-sharp.png, gen-sharp.py), its flat dark lighter (.36) so the detail reads
  const FARK = () => tone(.2), FAR_A = .15, FAR_BOOM1 = -6100, FAR_BOOM2 = -6700, FAR_BOOM_END = -6150, FAR_MECH_X = -6500, FAR_MECH_Y = -98;      /* where the far, faint harvester stands (build 749) */
  const MECH_SHADE = false, MISS_D = 200;      // build 582: the far legs (flat dark shapes painted like shadows) not drawn; FAR_LEGS true brings them back hazed
  let shedFlat = () => {}; const shed3 = (n, front, x, g) => { const W = SHED_W, U = W / 2752, L = x - W / 2, T = g + 6 - 1351 * U, S = cv.width / VW, z = cam.z; if (!S3D.draw(n, front, { sx: ((L - cam.cx) * z + VW / 2) * S, sy: (cam.wl + T * z) * S, k: U * z * S, ex: (cam.cx - L) / U, ey: (-140 - T) / U, A: tone(.3), B: tone(.1), C: tone(.065) }) && S3D.bad) shedFlat(); };
  let NSHED = null, NSHED_IN = null; { const im = new Image(); im.onload = () => { const hf = mk(1376, Math.round(im.height / 2)), sw = Math.round(clamp(SHED_W * DPR * 1.3, 800, 1376)), sm = mk(sw, Math.round(im.height * sw / im.width)); for (const [a, b] of [[im, hf], [hf, sm]]) { const q = b.getContext('2d'); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.drawImage(a, 0, 0, b.width, b.height); }      /* build 867 (owner: the shed "flickers a little"): the painting was 2752 wide and is shown at 500 to 900, so its thin board lines jumped between pixels as the camera slid; now made once, smoothly, at the size it is shown (and a fifth of the memory) */
      const d = darkPic(sm), f = mk(d.width, d.height), k = f.getContext('2d'), i = mk(d.width, d.height), ki = i.getContext('2d');
      { const sx = d.width / 2752, kd = d.getContext('2d'), fy = 1346 * sx;      // build 691 (owner: "right edge of right portion of shed is 'floating' and needs to be blended into ground"): the lean-to's wall ended 140 rows and its post 55 rows above the ground line; their last rows are drawn on down to it, and the whole foot is let sink into the ground's tone
        const foot = (x0, x1, y0) => { const w = (x1 - x0) * sx, t = mk(Math.ceil(w), 5), kt = t.getContext('2d'); kt.drawImage(d, x0 * sx, (y0 - 5) * sx, w, 5 * sx, 0, 0, w, 5); kd.drawImage(t, 0, 0, t.width, 5, x0 * sx, (y0 - 1) * sx, w, fy - (y0 - 1) * sx); };
        foot(2030, 2325, 1207); foot(2548, 2594, 1290);
        kd.save(); kd.globalCompositeOperation = 'source-atop'; kd.fillStyle = css(tone(.065), .5); kd.fillRect(2030 * sx, 1207 * sx, 295 * sx, 140 * sx); kd.restore();      // the drawn-down foot a shade darker than the wall above, so its stretched boards do not streak
        kd.save(); kd.globalCompositeOperation = 'source-atop'; const g = kd.createLinearGradient(0, 1215 * sx, 0, 1351 * sx); g.addColorStop(0, css(tone(.065), 0)); g.addColorStop(1, css(tone(.065), .8)); kd.fillStyle = g; kd.fillRect(0, 1215 * sx, d.width, d.height - 1215 * sx); kd.restore(); }
      k.drawImage(d, 0, 0); k.globalCompositeOperation = 'destination-out'; ki.fillStyle = css([27, 28, 31], 1);      /* build 846 (owner: "the shed with the black in the window and the door ... a little too stark. Maybe a lighter shade of black, a dark gray"): between the boards' tone and build 785's near black (9, 10, 14) */
      for (const [x, y, w, h] of SHED_HOLES) { const sx = d.width / 2752, r = [x * sx, y * sx, w * sx, h * sx]; k.fillRect(...r); const e = 14 * sx; ki.fillRect(r[0] - e, r[1] - e, r[2] + 2 * e, r[3] + 2 * e); }      /* build 867: the inside reaches a little past each opening, behind the wall: cut to the same edge, a hairline of bright sky showed between them and twinkled as he ran by */
      // build 867 (owner: "the grey in window and door should be painted"): the inside is the shed's own painted boards, its back wall seen through the openings: smaller, being further in, dim, and darker toward the top and the near edge
      { const sx = d.width / 2752, S0 = [1040, 662, 385, 205]; ki.save(); ki.imageSmoothingQuality = 'high'; ki.globalCompositeOperation = 'source-atop';
        for (const [x0, y0, w0, h0] of SHED_HOLES) { const x = x0 - 14, y = y0 - 14, w = w0 + 28, h = h0 + 28; ki.save(); ki.beginPath(); ki.rect(x * sx, y * sx, w * sx, h * sx); ki.clip(); const q = .8, th = S0[3] * q; for (let v = 0, m = 0; v < h; v += th, m++) { ki.save(); ki.translate(x * sx, (y + v + (m % 2 ? th : 0)) * sx); if (m % 2) ki.scale(1, -1); ki.drawImage(sm, S0[0] * sx, S0[1] * sx, S0[2] * sx, S0[3] * sx, 0, 0, S0[2] * q * sx, th * sx + .6); ki.restore(); }
          ki.globalCompositeOperation = 'multiply'; ki.fillStyle = 'rgb(43,44,49)'; ki.fillRect(x * sx, y * sx, w * sx, h * sx); ki.globalCompositeOperation = 'source-atop'; ki.fillStyle = css([27, 28, 31], .3); ki.fillRect(x * sx, y * sx, w * sx, h * sx);
          let g = ki.createLinearGradient(0, y * sx, 0, (y + Math.min(h, 260)) * sx); g.addColorStop(0, css([12, 13, 17], .55)); g.addColorStop(1, css([12, 13, 17], 0)); ki.fillStyle = g; ki.fillRect(x * sx, y * sx, w * sx, h * sx);
          g = ki.createLinearGradient(x * sx, 0, (x + w * .5) * sx, 0); g.addColorStop(0, css([12, 13, 17], .5)); g.addColorStop(1, css([12, 13, 17], 0)); ki.fillStyle = g; ki.fillRect(x * sx, y * sx, w * sx, h * sx); ki.restore(); } ki.restore(); }
      NSHED = f; NSHED_IN = i; { const sc = COVERS.find(q => q.kind === 'barn'), W = SHED_W, H = W * f.height / f.width, pyOf = t => (H - 6 - t) / H * f.height; coverMask('barn', f, sc.x - W / 2, W, pyOf(120), pyOf(60)); } }; const flat = () => { dropAfter(im); im.src = 'assets/shed.webp?v=2'; };
    // build 1068 (owner: "Can we make the shed he hides in 3d"): the shed is a model now (shed3d.js); NSHED only says it is there and how big; the flat painting above is made only where there is no WebGL
    shedFlat = () => { shedFlat = () => {}; NSHED = NSHED_IN = null; flat(); }; l2Later(shedLoader = () => { if (S3D.bad) return flat(); s3dLoad(); NSHED = NSHED_IN = SHED3; const sc = COVERS.find(q => q.kind === 'barn'), arr = new Uint8Array(240); arr.fill(1, SHED_COV[0], SHED_COV[1]); COVMASK.barn = { x0: sc.x - SHED_W / 2, w: SHED_W, arr }; }, 1); }
  const SHED3 = { width: 2752, height: 1351 }, SHED_COV = [1, 238];
  // build 306 (owner: "can we make shed 25% smaller (now too big) ... he can 'go thru' shed and appear in door and window"): its door and
  // window are open (cut out of the front, in the painting's px), a dim inside drawn behind him, so passing behind it he shows in them
  const SHED_HOLES = [[462, 662, 176, 556], [1452, 728, 196, 180]], SHED_W = 7 * 136 * .5 * 1.25;      // half its build 305 size: true scale against him would be about a third; at half his head shows in the window
  // a painting made dark and soft (build 305, owner: "harvester details are too blotchy ... can also tint pretty dark (like before) so details
  // don't distract, but are subtle"): drawn at half size and up again (softer), multiplied dark, then two thirds laid over with one flat dark
  function darkPic(im, flat = .5) { const w = im.width, h = im.height, c = mk(w, h), k = c.getContext('2d'); k.imageSmoothingEnabled = true; k.drawImage(im, 0, 0, w, h);
    k.globalCompositeOperation = 'multiply'; k.fillStyle = css(tone(.3)); k.fillRect(0, 0, w, h);
    k.globalCompositeOperation = 'destination-in'; k.drawImage(im, 0, 0, w, h);
    k.globalCompositeOperation = 'source-atop'; k.globalAlpha = flat; k.fillStyle = css(tone(.1)); k.fillRect(0, 0, w, h); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; return c; }
  const MECH_S = 1.3 * 1.5;      // build 299 (owner: "harvester needs to be about 50% bigger")      // build 278 (owner: "the scale of the mech in the foreground is way off - it should be almost 3 times that big"): was .45; he walks under its belly between its legs
  // HIDDEN ONLY WHERE HIS TORSO IS (build 325, owner: "pilgrim only hidden from drones when we can't see at his torso"): once the shed's and
  // the harvester's pictures are in, each is sampled across his torso's height (60 to 120 units above the ground) column by column; he is
  // hidden where at least seven tenths of that band is solid (behind a wall or a leg; never in the doorway, between the legs or under the
  // open lean-to). Until a picture is in, the old width round its middle stands in.
  const COVMASK = {};
  function coverMask(key, img, wx0, ww, py0, py1) { try { const w = img.width, h = img.height, y0 = Math.max(0, Math.floor(py0)), y1 = Math.min(h, Math.ceil(py1)), d = img.getContext('2d').getImageData(0, 0, w, y1).data, N = 240, arr = new Uint8Array(N);
      for (let i = 0; i < N; i++) { const px = Math.floor((i + .5) / N * w); let on = 0, n = 0; for (let y = y0; y < y1; y += 2) { n++; if (d[(y * w + px) * 4 + 3] > 140) on++; } arr[i] = n && on / n >= .7 ? 1 : 0; }
      // build 786 (owner: "when he's behind leg and in shed (anywhere) he's safe"): the shed hides him from its left wall to the end of the lean-to, doorway and window too; a leg (or the shovel) hides him from the moment he is partly behind it (32 units, about half his width, each side)
      { const u = ww / N, on = []; for (let i = 0; i < N; i++) if (arr[i]) on.push(i); if (on.length) { if (key === 'barn') arr.fill(1, Math.max(0, on[0] - Math.ceil(20 / u)), Math.min(N, on[on.length - 1] + 1 + Math.ceil(20 / u))); else for (const i of on) arr.fill(1, Math.max(0, i - Math.ceil(32 / u)), Math.min(N, i + 1 + Math.ceil(32 / u))); } }
      COVMASK[key] = { x0: wx0, w: ww, arr }; } catch (e) {} }
  const MECH_COV = [[-4420, -4268], [-3552, -3400], [-3100, -2720]];      // build 823: where the harvester hides him, near legs and blade (it was read from the old pictures each time; checked at eight places)
  const covered = x => (WY2 && inDitch() && diK(x) > .4) || COVERS.some(c => { if (!HIDES(c)) return false; if (c.kind === 'mech') return MECH_COV.some(([a, b]) => x >= a && x <= b); const m = COVMASK[c.kind]; if (!m) return Math.abs(x - c.x) < c.w / 2; const u = (x - m.x0) / m.w; return u >= 0 && u < 1 && m.arr[Math.floor(u * m.arr.length)] === 1; });
  const ease = t => t * t * (3 - 2 * t);
  // where the first drone's line catches: a high fork of the bare tree
  const SNAG_PT = () => ({ x: SNAG_X - 34, y: -150 });
  // build 341: one far timpani stroke in D (the fields' key) as a drone's dive window opens
  function diveCue() { if (typeof SFXB === 'undefined' || !SFXB['timp-c'] || !audio()) return; try { const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = SFXB['timp-c']; s.playbackRate.value = 1.1225; g.gain.value = .32; s.connect(g); g.connect(SFXG); s.start(); } catch (e) {} }
  const inFields = () => ph === 'plain' && FLD && C2.x > COVERS[0].x - 260 && C2.x < FD_END && !FLD.rs;
  // a touch below his waist (or below the picture) is a touch on the ground
  const groundAt = (sx, sy) => ph === 'plain' && FLD && !(WY2 && wyHit(sx, sy)) && !(WY2 && (WY.fork || WY.hide || inDitch())) && (sy - cam.wl) / cam.z > (C2.y || 0) - 110;
  // a touch on the ground drops him the moment it lands while a drone has him (or the first drone waits for it)
  const dropNow = () => ph === 'plain' && FLD && ((FLD.lesson && FLD.atk && !FLD.atk.go) || (inFields() && FLD.atk && FLD.atk.done && FLD.pass && (FLD.pass.ph === 'lock' || FLD.pass.ph === 'dive' || (FLD.pass.ph === 'sweep' && !FLD.pass.past && FLD.pass.x > C2.x))));
  function fieldsTick(want) {
    if (!FLD) fdReset(); const F = FLD;
    // his own moves: down flat (the drop, 21 pictures at 12 a second), lying still, and up again (44 pictures)
    if (F.duckTo && (!F.pose || F.pose.k === 'up')) { F.pose = { k: 'drop', t: F.pose ? 40 : 0 }; F.dropT = G.t; }      // build 337: down again while getting up, so an early drop can be mended
    if (F.pose) { const P0 = F.pose; P0.t += P0.k === 'drop' ? (P0.sp || 1) : P0.k === 'up' ? (F.knee ? .8 : UP_SP) : P0.k === 'wake' ? WAKE_SP : 1;      /* build 575 (owner: "he needs to get up slightly faster especially with drone frequency"): up again at 1.4 times its pace, coming to at 1.25, a shorter dark, a shorter wait flat before he rises */
      if (P0.k === 'drop' && P0.t >= (DROP_META.frames - 1) * 5) { P0.k = 'down'; P0.t = 0; }
      if (P0.k === 'knock' && P0.t >= (KNOCKP.length - 1 - KNOCK0) * 5) { P0.k = 'out'; P0.t = 0; }      /* build 486: thrown down; out for a moment in the dark */
      if (P0.k === 'out' && P0.t >= KO_DARK) { P0.k = 'wake'; P0.t = 0; }
      if (P0.k === 'wake') { if (!P0.said && P0.t >= WAKE_SAY) { P0.said = 1; caption(COMETO); } if (P0.t >= (WAKEP.length - 1) * 5) { C2.x -= KNOCK_BACK * CHR_K; P0.k = 'down'; P0.t = 0; F.duckTo = 0; F.hitUp = 0; } }
      if (P0.k === 'down' && !F.duckTo && P0.t > 16) { P0.k = 'up'; P0.t = 0; }
      if (P0.k === 'up' && F.knee && P0.t >= KNEE_F * 5) { P0.t = KNEE_F * 5; F.kneeT++; if (F.kneeT === 24 && !F.kneeSaid) { F.kneeSaid = 1; caption(HOLY); } if (F.kneeSaid && !saying() && ++F.kneeEnd > 28) F.knee = 0; }      // build 706: he rests there on one knee, hand on it, while he says it
      if (P0.k === 'up' && P0.t >= (UP_META.frames - 1) * 5) { F.pose = null; F.knee = 0; F.upGrace = G.t + 110; C2.x += UP_END_DX * CHR_K; C2.sd = 0; C2.sp = null; C2.stand = 1; } }
    F.duck = F.pose ? 1 : 0;
    // the first drone (build 306, owner: "when drone first shows up can it dive, pilgrim lays down (very quickly) and it blow up in front of him
    // (not get caught in branches)"): it comes up behind him, dives; he throws himself flat at once (his drop at 2.5 times its pace) and it
    // strikes the field a few steps ahead of him and bursts. (The snag in the tree, builds 276 to 305, is out: do not bring back.)
    if (!F.atk && C2.x >= FD_ATK && ph === 'plain' && G.state === 'play') { F.atk = { t: 0, x: C2.x + 1300, y: -400, vx: 0, vy: 0 }; burstLoad();      /* build 405: the four filmed ground bursts fetched as the first drone comes */
      /* build 343 (owner: "can we make all drones come from the right now - since that's 'enemy territory'"): from ahead of him */ F.lock = true; G.state = 'auto'; clearHint('walk'); }
    const A = F.atk;
    if (A && !A.done) { A.t++; const t = A.t, hx = C2.x;
      // build 341 (owner: "the ducking not being initiated by me feels strange"; "tap the ground to drop and we highlight ground first time drone
      // shows up"): it comes up behind him and HANGS, aiming, the ground round him glowing, until the child taps the ground; then it dives and
      // bursts ahead of him as he throws himself flat (nothing throws him down that the child did not do)
      if (A.goAt && !A.go && t >= A.goAt) { A.go = t; diveCue(); }      /* build 543 (owner: "can drone not dive quite so soon after he hits ground"): it dives FIRST_WAIT after he is down */
      if (!A.go && !A.goAt && (A.over || (A.over = t > 60 && A.x < hx - 180))) { F.lesson = true; if (!F.gd1) { F.gd1 = 1; caption(GETDOWN1); }      /* build 703: he says it first */
        if (G.hint !== 'lesson' && !F.lessonSaid && G.cap <= 0 && !G.capQ.length) { G.hint = 'lesson'; words('', 'Tap the ground to drop flat!', 'cap hint'); document.body.classList.add('capped'); F.lessonSaid = 1; }      /* the scene runs in 'auto', where hint() keeps quiet, so the message is put up directly */      /* build 416 (owner: "when he first dodges the first drone, there's no message about touching the ground"): said once it hangs over him (tried each tick until no line is being spoken) */      /* build 348 (owner: "the first drone should fly over high in the air and then hit ground on other side of him once he ducks"): it waits once it has crossed high over him */ if (!F.lessonHint) { F.lessonHint = 1; hint('dive', 'Tap the ground to drop flat.'); }
        if (!F.tapped && (A.runs || 0) >= 3 && Math.abs(A.x - hx) < 420 && !saying()) F.tapped = true;      /* build 703 (owner: \"if viewer doesn't do it then after three runs back and forth thru clouds he gets down on his own as drone swings by him\") */
        if (F.tapped) { F.tapped = false; F.lesson = false; clearHint('lesson'); A.goAt = t + FIRST_WAIT; { const bt = COVERS.find(c => c.kind === 'tree'), d = bt ? bt.x - hx : 0; A.far = bt && Math.abs(d) > 230 && Math.abs(d) < 900 ? d : A.x < hx ? 340 : -340; }      /* build 444 (owner: "after the explosion, the bush should be on fire - think Moses"): it strikes beside the bare tree, which takes fire */      /* build 442 (owner: "it should hit a little further away from him"): 340, was 190 */      /* it dives over him and strikes the ground on his far side */ F.duckTo = 1; F.tapDown = 1; F.pose = { k: 'drop', t: 0, sp: 2.5 }; F.dropT = G.t; clearHint('dive'); } }
      if (!A.boom) {
        if (!A.over) quadFly(A, hx - 300, -625, { vmax: 9, kp: .03 });      /* build 553 (owner: "drone should higher up and smaller"): -625 and -580, were -560 and -500; drawn at FIRST_DK */      // in from the right, high over his head
        else if (!A.go) { A.side = A.side || -1; if (Math.abs(A.x - (hx + A.side * 640)) < 60) { A.side = -A.side; A.runs = (A.runs || 0) + 1; } quadFly(A, hx + A.side * 640, -590, { vmax: 6, kp: .03, kv: .12, amax: .2 }); }      /* build 703 (owner: \"drone going in and out of cloud (can't see all the time) and more in the distance\"): it patrols about six hundred units either way, just past the edges of the picture, higher and small, in and out of the clouds; each turn at the end of its run is counted (A.runs) */      // (owner: "you could have it go back and forth until we select ground"): to and fro high over him
        else if (!A.cx || A.path) cRun(A, hx);      /* build 558: a C-shaped attack run at him */ else diveFly(A, A.cx != null ? A.cx : hx + A.far);      /* build 487: straight in, gathering speed */
        if (A.go && A.cx == null && !A.path) { A.gdy = FIRST_DY; const cx = preAt(A); if (cx != null) { A.cx = cx; blast(cx, true, 0, 'first'); } }      /* build 494: the strike begins 5 ft up, at the point it will hit */
        lineTick(A, A.over && !A.go);      /* build 357 (owner: "spool should not spool out cable while it's hovering"): while it patrols no new line leaves the spool; what it laid stays and sinks */
        if (A.go && (A.path ? A.s >= A.pathL : (diveHit(A) || t > A.go + 130))) { A.boom = t; if (A.cx == null) { A.cx = A.x; blast(A.x, true, 0, 'first'); } { const bt = COVERS.find(c => c.kind === 'tree'); if (bt && Math.abs(bt.x - A.x) < 500) F.bush = { c: bt, t0: G.t + 18 }; } if (A.tr) F.olds.push({ tr: A.tr, a: .6 }); A.tr = null; } }
      else if (t >= A.boom + 120) A.done = true; }
    for (const o of F.olds) { ropeTick(o.tr, null); o.a -= .006; }      /* build 440: let go, the whole thread falls to the field and lies there a while */ F.olds = F.olds.filter(o => o.a > 0);      // the lines of drones gone on, lying in the field and fading
    if (A && A.done && F.lock && !F.atkUp) { F.atkUp = G.t + 40; }
    if (F.atkUp > 0 && G.t >= F.atkUp && F.lock && !F.pass) {      /* build 706 (owner: "after he gets up ... say 'that was close' then lay there a second and as he gets up pause, rest on his knees and say 'this is holy ground'"): a beat flat, "That was close.", a second more flat, then up to his knees (the getting-up pictures to the one-knee pause, F.knee), "This is holy ground." there, and on up */
      if (!F.said1) { F.said1 = 1; caption(THATCLOSE); F.liePast = 0; }
      else if (!saying() && ++F.liePast >= 66) { F.lock = false; F.atkUp = -1; G.state = 'auto'; G.calm = 0; F.duckTo = 0; F.tapDown = 0; F.knee = 0; F.kneeT = 0; F.kneeEnd = 0; F.autoWalk = 1;      /* build 715 (owner: "remove this is holy ground and kneel and just have him get up"): no rest on one knee, no line; build 706's kneel code stays but is never switched on */ clearHint('walk'); } }      /* build 556 (owner: "After first explosion let's have him walk till he right in front of tree then turn and say holy ground line then run after that"; "an errant 'that was close' line"): he gets up by himself and walks to the burning tree (F.autoWalk), no "That was close." (do not bring back) */      // build 341: he stays down (his own drop) until the child holds
    // HOLY GROUND (build 510, owner: "When he walks past burning bush can he turn and face it a brief moment and whisper to himself 'this is holy
    // ground'"): once, just past the burning tree, he stops, turns his head and then himself back toward it (Level 1's head-first turn), whispers
    // the line, stands a moment, and turns back to the road; the child's hold is set aside meanwhile, then he walks on as before
    { const BB = F.bush;
      if (F.afterLook > 0) { if (++F.afterLook > 150 || ph !== 'plain' || F.pass) { F.afterLook = 0; F.autoWalk = 0; if (G.state === 'auto') G.state = 'play'; } }
      if (BB && !F.hg && ph === 'plain' && (G.state === 'play' || F.autoWalk) && !F.lock && !F.pass && !F.duckTo && !F.pose && PTN.ready && G.t > BB.t0 + 120 && C2.x > BB.c.x + HG_AT && C2.x < BB.c.x + 620) { F.hg = 1; C2.hg = { i: 0, st: 'in', t: 0 }; F.lock = true; G.state = 'auto'; }
      const H = C2.hg; if (H) { const N1 = PTN.length - 1; H.t++; if (H.st !== 'say' && G.state === 'play') G.state = 'auto';
        if (TBK.ready) { H.f = H.f || 0; if (H.st === 'out') H.f = Math.min(TBK.length - 1, Math.max(H.f, TBK_IN[1]) + TBK_V); else H.f = H.st === 'in' ? Math.min(TBK_IN[0], H.f + TBK_V) : Math.min(TBK_IN[1], H.f + .09); }      // build 516: his own colour turn, away from us to his back and round again
        if (H.st === 'in') { H.i = Math.min(1, H.i + 1 / 7); if (H.i >= 1 && (!TBK.ready || H.f >= TBK_IN[0])) { H.st = 'look'; H.t = 0; } }
        else if (H.st === 'look' && H.t >= 150) { H.st = 'stay'; H.t = 0; }      /* build 706: past the bush he stops and looks, and says nothing (the line is said on his knee) */
        else if (H.st === 'stay' && H.t >= 30) H.st = 'out';
        else if (H.st === 'out') { H.i = Math.max(0, H.i - 1 / 7); if (H.i <= 0 && (!TBK.ready || H.f >= TBK.length - 1)) { C2.hg = null; C2.face = C2.faceA = 1; F.lock = false; F.afterLook = 1; F.autoWalk = 1; F.noRun = true; }      /* build 710 (owner: "after he looks he can walk on a few steps before player takes over"): he walks on by himself about 2.5 seconds, then the child has him */      /* build 556: then he sets off running (F.autoRun), held or not; after that he runs while held as before */ } } }
    // THE PASSES, A GAME (build 281; owner: "would like this drone avoidance to be game like - maybe start with a life bar and drones
    // explode next to you ... if three do, you have to start over"; of the two agents' designs, chosen: "hide and dive only", three lives
    // with a restart at the last cover, a soft blast "yes", no shooting or throwing). From the first cover on a drone comes over from behind
    // every so often, high. Under cover it passes over. In the open it SEES him: it stops ahead of him, its red light steady, its whine
    // rising (LOCK), then DIVES. A tap as it dives throws him flat and it overshoots and bursts in the field past him (harmless). Tap too
    // soon and he lies there; it waits over him and tries again once he is up. No tap: it bursts beside him, he is thrown flat and a light
    // goes out. Three out: the picture goes dark and he stands again at the last cover he reached, with three lights. Walk back under cover
    // while it is aiming and it loses him. After restarts it aims longer and the tap window is wider. Nothing in the blast but soft earth
    // and smoke (PG: no fire, no pieces, never on him).
    const LOCK = 104 + (F.heard === 1 ? 26 : 0) + 25 * Math.min(2, F.restarts),      /* build 793 (owner: "enough time you think?"): it aims longer, so a child who acts only when it stops over him still has about 1.4 s (1.9 with the first drone) to start down and be flat in time */
          PRE = 22 + 10 * Math.min(2, F.restarts), DIVE = 70, FLAT_T = 58;      // build 390 (owner: "let's put drone higher always (until it dives)"): every drone keeps high, about twice his height up and more, until it dives
   
    for (const c of COVERS) if (Math.abs(C2.x - c.x) < c.w / 2) F.lastCover = c.x;
    if (A && A.done && !F.lock && !F.rs && !F.pass && C2.x < FD_END && C2.x > COVERS[0].x - 260) {
      if (!F.pose || F.pose.k === 'down' && F.duckTo) F.quiet++;      /* build 575: the gap before the next drone counts only while he is up (or lying low by choice), not while he is knocked down, coming to or getting up */ if (!F.started && C2.x > COVERS.find(c => c.kind === 'barn').x - 1000) {      /* build 446: once the shed is in sight (it is a screen past the burning tree now) */ F.started = true; F.pass = { x: cam.cx + VW / 2 / cam.z + 1150, y: -470, vx: -6, vy: 0, t: 0, ph: 'sweep', cloudy: true }; F.quiet = 0; F.hinted = 1; F.noRun = false; F.autoRun = HG_RUN; if (WY2 && inDitch()) F.heard = 1; else caption(GETDOWN); F.heard = 1;      /* build 802 (owner: "he should not say listen when he has that other thing to say when the second drone shows up"): "Listen." only with the next two */ F.hintDue = WY2 && inDitch() ? 0 : 1; }      /* build 691 (owner: "maybe he starts running again when next drone is heard ... a line like 'i should get down' and a note to get the player to get him to ground"): he walked on after the holy ground; the drone's whine and he runs and says it, then the note */      // the first: as he comes under the first tree
      else if (F.started && F.quiet > 300) { if ((F.heard = (F.heard || 0) + 1) <= 3) { caption(LISTEN2); F.hintDue = 2; } else if (F.heard === 4) caption(LISTEN);      /* build 870 (owner: "How about 'listen another drone is coming' two times and the third time just 'listen'"): the whole line with the next two drones, its message with it; the one after, only "Listen." */ F.pass = { x: cam.cx + VW / 2 / cam.z + 1150, y: -515, vx: -6, vy: 0, t: 0, ph: 'sweep', cloudy: (F.passN = (F.passN || 0) + 1) % 2 === 1 };      /* build 706 (owner: "i like the smaller drone hiding in clouds ... include this variety with other drones"): the next, the third and so on alternate: one in and out of the clouds and a little smaller while it sweeps, the other plain */ F.quiet = 0; } }
    if (!F.farBoom && F.hg && !C2.hg && ph === 'plain' && !F.lock && !F.pass && !F.pose && C2.x > -7080 && C2.x < -6700 && (G.state === 'play' || F.autoWalk)) { F.farBoom = 1; burstLoad(); FLD.blasts.push({ x: FAR_BOOM1, t: 0, miss: 0, d: -80, k: .3, fy: 1.14, q: 2, far: 1, lay: .61 }); F.farBoom2 = G.t + 150;      /* build 753 (owner: the far strikes only between the bush and the shed): both stand at fixed places in that gap, and the second only goes off if he is still in it */ if (typeof SFXB !== 'undefined' && SFXB['field-blast'] && typeof audio === 'function' && audio()) fxPlay(SFXB['field-blast'], .35, .34, .6); else blastSynth(.3);      /* build 749 (owner: "a drone explosion off in the distance when he's walking between the burning bush and the first harvester ... a really scaled down version of the explosion"): the strike, a fifth the size, far off on the horizon, and its thump a good deal later and lower, answered by the valley */ }
    if (F.farBoom2 && G.t >= F.farBoom2 && ph === 'plain') { F.farBoom2 = 0; if (C2.x < FAR_BOOM_END) { burstLoad(); FLD.blasts.push({ x: FAR_MECH_X - 860, t: 0, miss: 0, d: -84, k: .3, q: 1, far: 1, lay: .64 }      /* build 781 (owner: "several yards to the left" of the distant harvester, in its layer) */); if (typeof SFXB !== 'undefined' && SFXB['field-blast'] && typeof audio === 'function' && audio()) fxPlay(SFXB['field-blast'], .6, .16, .8); else blastSynth(.15); } }      /* build 752 (owner: "one more even more in distance a couple beats later, almost like warfare"): a second, smaller and higher on the horizon, a couple of seconds on, quieter */
    // build 867 (owner: a player "found 'listen' line confusing"): measured, the message came 3.3 seconds after "Listen.", when the drone had already seen him (it waited for the line's words to
    // clear, though they are hidden): now it comes up in the same moment as his voice, and says what he hears and what to do ('keep': it leaves the voice speaking)
    if (F.hintDue && F.pass && G.state === 'play' && ph === 'plain' && !G.capQ.length) { F.hintDue = 0; F.hintT = 0; G.cap = 0; G.hint = 'cover'; words('', F.heard === 1 ? WY2 ? 'Listen! A drone is coming. Tap the ground to lie flat, or hide where a ring glows.' : 'Listen! A drone is coming. Tap the ground to lie flat, or hide in the shed.' : 'Listen! Another drone is coming. Tap the ground to lie flat, or hide.', 'cap hint keep'); document.body.classList.add('capped'); }
    { const bn = COVERS.find(c => c.kind === 'barn'), inS = bn && ph === 'plain' && Math.abs(C2.x - bn.x) < bn.w / 2 - 40;      /* build 719: the shed's door and floor, heard (the first time he goes in, the door; then a creak on a few of his steps) */
      if (inS && !F.shedIn) { F.shedIn = 1; F.shedX = C2.x; F.shedD = 0; boatFx('door', 1); }
      else if (!inS && F.shedIn) F.shedIn = 0;
      if (inS && F.shedIn) { F.shedD += Math.abs(C2.x - F.shedX); F.shedX = C2.x; if (F.shedD > 70 + Math.random() * 40 && G.t > (F.shedT || 0)) { F.shedD = 0; F.shedT = G.t + 40; boatFx('creak', .7 + .5 * Math.random()); } } }
    { const hidden = F.pass && (F.pass.ph === 'sweep' || F.pass.ph === 'lock') && Math.abs(F.pass.x - C2.x) < 420 && covered(C2.x) && ph === 'plain';      // build 691 (owner: "when he's behind foot or in shed there should be some indication drone can't see him"): he says so the first time, and a note stays while it is true
      if (hidden) { if (!F.hidSaid) { if (!saying()) { F.hidSaid = 1; caption(HIDE_SAY); } } else if (G.hint !== 'hid' && G.state === 'play' && G.cap <= 0 && !G.capQ.length) hint('hid', 'Hidden. The drone can\'t see him here.'); }
      else if (G.hint === 'hid') clearHint('hid'); }
    const Pz = F.pass;
    if (Pz) { Pz.t++;
      // build 287: every pass flown by quadFly: it cruises leaning into its speed, brakes nose up to hang over him, dives nose down
      if (Pz.ph === 'sweep') quadFly(Pz, 0, -515, { vx: -6, vmax: 7 });
      else if (Pz.ph === 'lock') quadFly(Pz, C2.x + 40, -485, { vmax: 6, kp: .05, kv: .14, amax: .2 });
      else if (Pz.ph === 'wait') quadFly(Pz, C2.x + 60, -495, { vmax: 5, kp: .04 });
      else if (Pz.ph === 'dive') { if (Pz.ax == null) Pz.ax = Pz.miss ? C2.x + (Pz.side || -1) * 340 : C2.x - 150; diveFly(Pz, Pz.cx != null ? Pz.cx : Pz.ax); if (Pz.cx == null) { const cx = preAt(Pz); if (cx != null) { Pz.cx = cx; blast(cx, Pz.miss, null, !!Pz.gdy); } } }      /* build 494: the strike begins 5 ft up */      /* build 487: its aim taken as it dives, straight in */
      lineTick(Pz, Pz.ph === 'lock' || Pz.ph === 'wait');      /* build 411: hanging over him to aim, it pays out no line, as the first drone */
      // build 786 (owner: "if he gets down before drone is 1/4 way down, then drone should continue on"; since build 793 a third): down in time, while it aims or in the first third of its dive, it loses him, levels out and flies on, and does not turn on him again; later than that it strikes beside him and a light is lost (build 793; it struck off to one side, unhurt, since build 505)
      // build 793 (owner: "if it dives more than 1/3 of the way before he hits the ground, it's going to explode ... more realistic"): what counts is when he is FLAT, not when he starts down (FLAT_T, about a second into the drop, a little less after each restart); the third grows a little after each restart too
      { const lv = Math.min(2, F.restarts), flat = F.pose && F.pose.k !== 'up' && (F.pose.k !== 'drop' || F.pose.t >= FLAT_T - 12 * lv), q = Pz.ph === 'dive' ? (Pz.y - Pz.dy) / Math.max(1, bankY(C2.x) - Pz.dy) : 0; Pz.q = q;
        if ((Pz.ph === 'lock' || Pz.ph === 'dive') && flat && !covered(C2.x) && q < .34 + .1 * lv && Pz.cx == null && !F.lost) { Pz.ph = 'sweep'; Pz.past = 1; clearHint('dive'); } }
      if (Pz.ph === 'sweep') {
        if (!Pz.past && Math.abs(Pz.x - C2.x) < 240 && !covered(C2.x) && G.state === 'play' && C2.x < FD_END && !(F.pose && F.pose.k !== 'up') && !F.duckTo) { Pz.ph = 'lock';      /* build 700 (owner: "if he's down when a drone passes, it goes on ... only if it gets close when he falls does it explode"): a drone that comes by while he is already lying flat does not see him and flies on; only one already locked on him still dives */ Pz.t = 0; Pz.lx = Pz.x; Pz.ly = Pz.y; clearHint('cover'); if ((F.diveHint || 0) < 4) { F.diveHint = (F.diveHint || 0) + 1; hint('dive', 'It has seen you! Tap the ground to get down!'); } }
        if (Pz.x < C2.x - 1300) { if (Pz.tr) F.olds.push({ tr: Pz.tr, a: .6 }); F.pass = null; } }
      else if (Pz.ph === 'lock') {
        if (covered(C2.x)) { Pz.ph = 'sweep'; clearHint('dive'); }      // back under cover: it has lost him and flies on
        else if (Pz.t >= LOCK) { Pz.ph = 'dive'; Pz.t = 0; Pz.dx = Pz.x; Pz.dy = Pz.y; Pz.diveT = G.t; } }      // build 337: lying flat early no longer loses it (build 299 let it fly on): it keeps its aim
      else if (Pz.ph === 'wait') { if (!F.pose) { Pz.ph = 'lock'; Pz.t = 0; } }
      else if (Pz.ph === 'dive') { const miss = Pz.miss;
        if (diveHit(Pz) || Pz.t >= DIVE + 90) { /* it reaches the ground (about DIVE ticks) */ if (Pz.cx == null) blast(Pz.x, miss, null, !!Pz.gdy); if (Pz.tr) F.olds.push({ tr: Pz.tr, a: .6 }); F.pass = null; F.quiet = 0;
          if (!miss && !Pz.saved) { F.lives--; F.lost = { t: 0, x: C2.x, y: C2.y - 60 }; F.duckTo = 1;      /* build 486: caught standing, the blast throws him down and the screen goes dark a moment; he comes to lying there */
            if (!F.pose && KNOCKP.ready && WAKEP.ready && F.lives > 0) { F.pose = { k: 'knock', t: 0 }; F.hitUp = 0; } else F.hitUp = G.t + 50; if (F.lives <= 0) F.rs = { t: 0 }; } } }
      if (Pz && Pz.ph === 'lock' && Pz.t === LOCK - PRE) diveCue();      // build 341: the window opens: one far drum stroke in the music's key, its light flickering
      if (F.pass && F.pass.ph === 'dive' && covered(C2.x)) { if (F.pass.cx != null) F.pass.saved = true; else { F.pass.ph = 'leave'; F.pass.t = 0; } }
      if (F.pass && F.pass.ph === 'leave') { quadFly(F.pass, C2.x + 1500, -900, { vmax: 9, kp: .03, amax: .3 }); if (F.pass.t > 260 || F.pass.y < -850) { if (F.pass.tr) F.olds.push({ tr: F.pass.tr, a: .6 }); F.pass = null; F.quiet = 0; } } }
    // LET GO TO LIE FLAT (build 299, owner: "dodging on iphone was a little tricky - it sometimes didn't swipe down - is there a more obvious way"):
    // while a drone is near, letting go of the screen throws him flat in the ground fog; holding again, he gets up and runs on
    { const near = Pz && (Pz.ph === 'lock' || Pz.ph === 'dive' || Math.abs(Pz.x - C2.x) < 700), inF = C2.x > COVERS[0].x - 260 && C2.x < FD_END && A && A.done && !F.lock && !F.rs;
      // build 341: letting go no longer throws him flat (the owner: "the ducking not being initiated by me feels strange"); he only stops
      if (F.tapDown && F.duckTo && want && !F.lock && !(Pz && Pz.ph === 'dive')) { F.duckTo = 0; F.tapDown = 0; clearHint('walk'); } }      // down by his own tap, he stays down until the child holds again
    if (F.tapped) { if ((!F.pose || F.pose.k === 'up') && !covered(C2.x) && C2.x > COVERS[0].x - 260 && C2.x < FD_END && A && A.done && !F.rs) { F.duckTo = 1; F.tapDown = 1; } F.tapped = false; clearHint('dive'); }
    if (F.duckTo && F.hitUp && G.t > F.hitUp && !F.rs) { F.duckTo = 0; F.hitUp = 0; }
    if (F.lost) { F.lost.t++; if (F.lost.t > 45) F.lost = null; }
    for (const b of F.blasts) b.t++; F.blasts = F.blasts.filter(b => b.t < 1500);      // build 535: kept until its smoke has thinned away (about 25 s)
    // three lights out: the picture darkens, and he stands again at the last cover he reached
    if (F.rs) { F.rs.t++; if (F.rs.t === 70) { C2.x = F.lastCover || COVERS[0].x; C2.y = bankY(C2.x) + 4; F.pose = null; F.duckTo = 0; F.hitUp = 0; C2.sd = 0; C2.sp = null; C2.stand = 1; F.lives = LIVES; F.restarts++; F.pass = null; F.quiet = 0; cam.cx = C2.x + 150; }
      if (F.rs.t > 140) { F.rs = null; F.glowT = G.t; hint('cover', 'Try again from here. When you hear a drone, get down or hide.'); } }
    if (Pz && Pz.ph === 'sweep' && Pz.x < C2.x - 150) clearHint('cover');
    if (G.hint === 'dive') { F.dhT = F.dhT || G.t; if (G.t - F.dhT > 300) { clearHint('dive'); F.dhT = 0; } } else F.dhT = 0;
    if (G.hint === 'cover') { F.hintT = F.hintT || G.t; if (G.t - F.hintT > 420) { clearHint('cover'); F.hintT = 0; } } else F.hintT = 0;
    // its whine: the one drone sound, by how near the nearest drone is
    if (typeof droneSound === 'function' && !drone) { const D = A && !A.done ? A : Pz; const near = D ? 1 - smooth(120, D === Pz ? 1900 : 1300, Math.hypot(D.x - C2.x, D.y + 100)) : 0;      /* build 793 (owner: hide at the SOUND of the drone, a couple of seconds before it is seen): it starts about 2.4 s off, out of the picture, and swells from the first moment (it was all but silent until it came into sight) */
      droneSound(.5 * (D && !(A && D === A && (A.fall || A.swing)) ? (D === Pz && Pz ? .06 * smooth(0, 70, Pz.t) : .02) + .13 * near + (D.ph === 'lock' || D.ph === 'dive' ? .08 : 0) : A && A.swing ? .03 : 0),      /* build 335: half as loud (it was about 9 dB over Level 1's drone) */ D === A && A && A.swing ? .7 : D && D.ph === 'dive' ? 1.45 : D && D.ph === 'lock' ? 1.2 + .15 * clamp(D.t / 80) : 1 + (D && D.y > -120 ? .15 : 0)); }
    return F.lock || !!F.pose || !!F.rs;
  }
  // a drone bursting on the ground: soft earth and smoke, a crack and a thud (build 281)
  // EVERY DRONE'S LINE LIKE THE FIRST'S (build 411, owner: "the other drones need to have their fiber optic cable act like the first drone's"): while a drone
  // hangs (patrols, aims, waits) no new line leaves the spool: what it laid lies on the field and a slack loop hangs from its end up to the spool;
  // once it goes on (a dive, flying on, away) the loop becomes part of the laid line and it pays out again as it flies (build 389's first drone).
  // THE LINE AS A REAL THREAD (build 440, owner: "how line plays out when drone attacks still doesn't seem right"): the patches of builds 343
  // to 411 (a cone holding it up near the drone, a slack loop drawn and then frozen into points) made kinks, a stiff loop that dropped as a
  // stripe and tangles. Now the line is a chain of short links with weight: each link falls under gravity against air drag (a hair-thin glass
  // thread drifts down, about 1.8 m/s at most), lies on the field with friction, and no link may stretch longer than its length. The spool
  // holds the end: line pays out ONLY as the drone flies away from it; while the drone hangs, patrols or aims (hang) nothing leaves the
  // spool and the line hangs from it, slack down to where it lies (builds 357, 389, 411). Level 2 only; Level 1 keeps trailTick.
  const ROPE_L = 14, ROPE_G = .28, ROPE_D = .93, ROPE_IT = 6, ROPE_GY = -8, ROPE_MAX = 700;
  function ropeNew(sx, sy) { const p = [];      // as trailNew: laid back the way it came (to the right), down to the field and along it
    for (let i = 90; i >= 1; i--) { const x = sx + i * ROPE_L, y = Math.min(ROPE_GY, sy + 4.6 * i); p.push([x, y, x, y, y >= ROPE_GY ? 1 : 0]); } return { p, smooth: 7 }; }      /* build 553 (owner: "line shouldn't take such sharp turn when it decides to dive"): drawn eased over seven passes, so where the hanging line meets what it pays out in the dive the bend is a wide curve */
  function ropeTick(T, sx, sy, hang) { const P = T.p, L = ROPE_L; if (!P.length) return; const pin = sx != null;
    if (pin && !hang) { let q = P[P.length - 1], dx = sx - q[0], dy = sy - q[1], d = Math.hypot(dx, dy);      /* pay out only what the drone's own flight pulled away */
      while (d > L && P.length < ROPE_MAX + 60) { const nx = q[0] + dx / d * L, ny = q[1] + dy / d * L; q = [nx, ny, nx, ny, 0]; P.push(q); dx = sx - nx; dy = sy - ny; d = Math.hypot(dx, dy); } }
    for (const q of P) { if (q[4]) { q[2] = q[0]; q[3] = q[1]; continue; }      /* lying on the field: friction holds it */
      const vx = (q[0] - q[2]) * ROPE_D, vy = (q[1] - q[3]) * ROPE_D; q[2] = q[0]; q[3] = q[1]; q[0] += vx; q[1] += vy + ROPE_G;
      if (q[1] >= ROPE_GY) { q[1] = ROPE_GY; q[4] = 1; q[2] = q[0]; q[3] = q[1]; } }
    for (let it = 0; it < ROPE_IT; it++) {
      if (pin) { const q = P[P.length - 1], dx = q[0] - sx, dy = q[1] - sy, d = Math.hypot(dx, dy); if (d > L) { q[0] = sx + dx / d * L; q[1] = sy + dy / d * L; } }
      for (let k = P.length - 2; k >= 0; k--) { const a = P[k], b = P[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d <= L) continue;
        const wa = a[4] ? .12 : 1, wb = b[4] ? .12 : 1, f = (d - L) / d / (wa + wb);
        a[0] += dx * f * wa; a[1] += dy * f * wa; b[0] -= dx * f * wb; b[1] -= dy * f * wb; } }
    for (const q of P) { if (q[1] > ROPE_GY) q[1] = ROPE_GY; if (q[4] && q[1] < ROPE_GY - 1.5) q[4] = 0; }      /* pulled up off the field: it hangs and falls again */
    if (P.length > ROPE_MAX) P.splice(0, P.length - ROPE_MAX); }
  function lineTick(D, hang) { const [sx, sy] = spoolAt(D, ldir(D)); if (!D.tr) D.tr = ropeNew(sx, sy); ropeTick(D.tr, sx, sy, hang); }
  // THE FILMED GROUND BURSTS (build 405, owner: "something new", "starting with a point of light because the drone's small"): four drone strikes
  // filmed in ONE paid clip on a flat backdrop in this level's tones and cut out by their difference from it (sources/drone-burst/), one sheet each,
  // 8 pictures a second; each ends (fades) where it would have run into its neighbour in the clip, and the code smoke takes over from there.
  // build 441 (owner: "explosion looks too low resolution. we should maybe do one explosion well before making multiple"): ONE strike filmed
  // LARGE (sources/drone-burst/burst-big.mp4, cut-burst-big.py), about three times the detail: two smoke sheets (4 by 8 pictures each) and
  // one glow sheet (light on black, ADDED); the fast first 1.5 s at 12 pictures a second, the slow smoke after at 6 (TIMES in ticks)
  const DUSK_R = 1100;      // build 442: how far from a cover the dark has let go again
  let BOOMC = null;      // build 442: the strike drawn here first, to be put in the scene's own light
  const BOOM = { t: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280, 290, 300, 310, 320, 330, 340, 350, 360, 370, 380, 390, 400],
    tw: 854, th: 478, cols: 4, per: 32, sheets: ['l2-boom-0', 'l2-boom-1'], ox: 403, oy: 476, k: 1, im: [], glow: null };      /* build 442 (owner: "make it slightly smaller"): .86, was 1.05 */      // k: world units a sheet pixel (about .75 a filmed pixel: the cloud about 400 units tall, a little under twice his height)
  // build 473 (owner: "The drone impact still doesn't create explosion right away"): the sheets (2.3 MB) were fetched only when the first drone came, and a
  // phone unpacks a big picture the first time it is drawn, so the strike's pictures could come late while its sound played on time: now fetched as the level
  // starts, unpacked (decode) and drawn once off screen before they count as in, so the first strike is drawn the tick the drone meets the ground
  function jumpDrone2(at) { if (ph !== 'plain' || !FLD) return; const F = FLD, bx = COVERS.find(c => c.kind === 'barn').x; F.atk = { t: 999, x: COVERS[0].x, y: -400, vx: 0, vy: 0, done: true, boom: 1, go: 1 }; F.hg = 1; F.lesson = false; F.lock = false; F.started = false; F.pass = null; F.quiet = 0; C2.x = at ?? bx - 1150; C2.y = bankY(C2.x) + 4; cam.cx = C2.x + 150; burstLoad(); G.state = 'play'; }      /* build 571 (owner: "Can you give link to second drone"): ?level=2&m=the-second-drone starts him just short of the shed with the first drone over, so the first sweeping drone comes in a few steps on */
  function burstLoad() { if (BOOM.asked) return; BOOM.asked = true;
    const warm = im => { try { const c = mk(8, 8), k = c.getContext('2d'); k.drawImage(im, 0, 0, 8, 8); } catch (e) {} };
    if (!BOOMC) BOOMC = mk(760, 430); if (!BOOM.bl) BOOM.bl = mk(100, 60);      /* build 498: the strike's working canvases made now, not in the frame of the first strike (a hitch on a phone) */
    const get = (src, put) => { const im = new Image(); im.onload = () => { const done = () => { warm(im); put(im); }; if (im.decode) im.decode().then(done, done); else done(); }; im.src = src; };
    BOOM.sheets.forEach((nm, q) => get('assets/' + nm + '.webp?v=' + PACK_V, im => { BOOM.im[q] = im; }));
    get('assets/l2-boom-glow.webp?v=796', im => { BOOM.glow = im; }); }
  // build 553 (owner: "animation of explosion seems to stutter - maybe loading issue"): each strike picture was copied out of three huge sheets
  // (3416 px wide, up to 6214 tall), and a phone hitches whenever it has to take one of those up again; once they are in, every picture is cut
  // out ONCE into its own small canvas, a few each tick so the level does not stall, at .45 size (the smoke is drawn at half size anyway, the glow
  // is soft), and the sheets are let go: about a fifth of the memory, and no big picture is drawn while the strike plays
  const BOOM_SS = .65, BOOM_SG = .4;      /* build 796: the glow's sheet is kept ready-shrunk to .4 (342 x 191 a picture; the full one in sources/explosion): 13 MB as it loads, was 81, and no longer taller than a phone's 4096 */      /* build 710 (owner: "explosion clouds are a little too blurry"): the smoke pictures kept at .65 (was .45) and drawn at 1/1.3 size (was 1/2); the glow stays small, it is light */
  function boomSlice() { if (BOOM.sliced || BOOM.slicing || !BOOM.im[0] || !BOOM.im[1] || !BOOM.glow) return; BOOM.slicing = true; const M = BOOM, N = M.t.length, w = Math.round(M.tw * BOOM_SS), h = Math.round(M.th * BOOM_SS), wg = Math.round(M.tw * BOOM_SG), hg = Math.round(M.th * BOOM_SG), fs = [], fg = []; let f = 0;
    const step = () => { for (let n = 0; n < 4 && f < N; n++, f++) { const i = f % M.per, a = mk(w, h), b = mk(wg, hg);
        a.getContext('2d').drawImage(M.im[Math.floor(f / M.per)], (i % M.cols) * M.tw, Math.floor(i / M.cols) * M.th, M.tw, M.th, 0, 0, w, h);
        b.getContext('2d').drawImage(M.glow, (f % M.cols) * wg, Math.floor(f / M.cols) * hg, wg, hg, 0, 0, wg, hg); fs.push(a); fg.push(b); }
      if (f < N) setTimeout(step, 16); else { M.fs = fs; M.fg = fg; M.sliced = true; M.slicing = false; M.im = []; M.glow = null; } };      /* build 836: slicing set back once done (it never was, so fieldFree and freeAll could never let the pictures go) */
    setTimeout(step, 0); }
  const boomPic = (f, glow) => BOOM.sliced ? (glow ? [BOOM.fg[f], 0, 0, BOOM.fg[0].width, BOOM.fg[0].height] : [BOOM.fs[f], 0, 0, BOOM.fs[0].width, BOOM.fs[0].height]) : glow ? [BOOM.glow, (f % BOOM.cols) * 342, Math.floor(f / BOOM.cols) * 191, 342, 191] : [BOOM.im[Math.floor(f / BOOM.per)], (f % BOOM.per % BOOM.cols) * BOOM.tw, Math.floor(f % BOOM.per / BOOM.cols) * BOOM.th, BOOM.tw, BOOM.th];
  // A DIVE INTO THE GROUND (build 487, owner: "Drone should hit ground going high speed (not slow down) and impact explosion and sound should happen
  // at an instant"): quadFly steers toward a point and brakes as it nears it, so a diving drone eased in over the last metres and the strike came after
  // it had all but stopped; now a dive is its own flight: it goes straight at its aim point on the field, gathering speed all the way (to about twice
  // its old top speed), nose down along its path, and it bursts the tick it meets the field (diveHit)
  // THE FIRST DRONE'S ATTACK RUN, A C (build 558, owner: "What if drone path goes in a c shape starting high arcing to left and the across to right
  // like it's going to hit him so his falling to ground is literally dodging the drone and it hits ground after him"): from where it hangs it swings
  // out high to the left and down, levels out low behind him, and comes straight across at his chest's height, gathering speed; he is already going
  // down (the child's tap), so it passes just over him and strikes the field beyond him, by the bare tree. Two cubic curves laid end to end, the
  // second leaving the first along its own line (no corner), walked by arc length; the strike starts PRE_T ticks before it touches, as the dive's did.
  function cRun(D, hx) {
    if (!D.path) { const g = bankY(hx) + 4, ix = hx + D.far, gy = bankY(ix) + 4 + FIRST_DY, P0 = [D.x, D.y], E = [hx - 330, g - 235], C2a = [hx - 600, g - 330], C1b = [E[0] + (E[0] - C2a[0]) * .6, E[1] + (E[1] - C2a[1]) * .6];
      const cub = (a, b, c, d, n, out) => { for (let i = out.length ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u*u*u*a[0] + 3*u*u*t*b[0] + 3*u*t*t*c[0] + t*t*t*d[0], u*u*u*a[1] + 3*u*u*t*b[1] + 3*u*t*t*c[1] + t*t*t*d[1]]); } return out; };
      const P = cub(P0, [P0[0] - 220, P0[1] - 30], C2a, E, 70, []); cub(E, C1b, [ix - 120, gy - 170], [ix, gy], 70, P);      /* build 561 (owner: "doesn't have to go quite so far down (can arc more)"): the C's foot higher, about his head's height behind him, and the way across a rounder arc down into the field (were g - 135 and an 80 high approach) */
      const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      D.path = P; D.pl = L; D.pathL = L[L.length - 1]; D.s = 0; D.sp = 4; D.ix = ix; D.gdy = FIRST_DY; }
    D.sp = Math.min(15, D.sp + .17); D.s = Math.min(D.pathL, D.s + D.sp); const L = D.pl, P = D.path; let i = 1; while (i < L.length - 1 && L[i] < D.s) i++;
    const f = (D.s - L[i - 1]) / ((L[i] - L[i - 1]) || 1), nx = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, ny = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f;
    D.vx = nx - D.x; D.vy = ny - D.y; D.x = nx; D.y = ny; const want = Math.max(-1.15, Math.min(1.15, Math.atan2(D.vx, Math.abs(D.vy) + 6))); D.rot = (D.rot || 0) + (want - (D.rot || 0)) * .25;
    const fd = D.vx > 1.2 ? 1 : D.vx < -1.2 ? -1 : (D.fd || 1); D.fd = fd; if (D.yaw == null) D.yaw = fd; D.yaw += Math.max(-.08, Math.min(.08, fd - D.yaw));
    if (D.cx == null && D.pathL - D.s <= D.sp * PRE_T) { D.cx = D.ix; blast(D.ix, true, 0, 'first'); } }
  function diveFly(D, ax) { const gy = bankY(ax) + 4 + (D.gdy || 0), dx = ax - D.x, dy = gy - D.y, d = Math.hypot(dx, dy) || 1;
    D.dsp = Math.min(14, (D.dsp == null ? 2 : D.dsp) + ((D.q || 0) < .34 ? .13 : .6));      /* build 793: it tips over slowly, the first third in about .6 s, then comes down hard */      /* build 489 (owner: "doesn't need to be so fast"): 14, was 22 */
    const k = D.cx != null ? 1 : d < 60 ? .12 : .35;      /* build 494: once its strike has begun, straight down the line into its centre */ D.vx = (D.vx || 0) + (dx / d * D.dsp - (D.vx || 0)) * k; D.vy = (D.vy || 0) + (dy / d * D.dsp - (D.vy || 0)) * k;
    D.x += D.vx; D.y += D.vy; const want = Math.max(-1.15, Math.min(1.15, Math.atan2(D.vx, Math.abs(D.vy) + 6))); D.rot = (D.rot || 0) + (want - (D.rot || 0)) * .3;
    const f = D.vx > 1.2 ? 1 : D.vx < -1.2 ? -1 : (D.fd || 1); D.fd = f; if (D.yaw == null) D.yaw = f; D.yaw += Math.max(-.08, Math.min(.08, f - D.yaw)); }
  // build 505: he is down as it dives: it strikes the field off to one side of him, ahead or behind, and he is spared
  function downMiss(D) { D.saved = true; if (!D.miss) { D.miss = true; D.gdy = BACK_DY; D.side = Math.random() < .5 ? -1 : 1; D.ax = C2.x + D.side * (MISS_D + 40 * Math.random());      /* build 582 (owner: "make miss explosions not to far away"): 200 to 240 off, was 320 to 380 */ } }
  const diveHit = D => D.y + Math.max(0, D.vy || 0) + 14 >= bankY(D.x) + (D.gdy || 0);
  // build 494 (owner: "have it play as the drone is 5 feet from the ground"; "where the drone hits should be the center of the explosion"): the strike
  // starts while the drone is still PRE_H (5 ft, his height being 1.8 m in 241 units) above the field, AT the point where it will hit (its fall
  // worked out from its speed), and the drone flies on straight into it; what the strike does to him is still settled on the touch
  // Tried at 5 ft: the first drone falls slowly there, and it was seen flying a third of a second through a strike already grown; so the lead is
  // in TIME, PRE_T ticks (a tenth of a second, about the lag of a phone's sound and screen), the drone a foot or two up as it begins
  const PRE_H = 204, PRE_T = 6, preAt = D => { const h = bankY(D.x) + 4 + (D.gdy || 0) - D.y; if (h > PRE_H) return null; const vy = Math.max(1, D.vy || 0), tg = Math.max(0, h - 14 - vy) / vy;      /* to the frame diveHit will fire, a little above the field */ if (tg > PRE_T) return null; return D.x + (D.vx || 0) * tg; };      /* build 489 (owner: "the animation almost needs to start as it's hitting the ground"): it bursts on the frame its spool would touch the field, not the frame after its middle has reached it */
  function blast(x, miss, q, back) { burstLoad(); const d = back === 'first' ? FIRST_DY : back ? BACK_DY : 0; (FLD.scars = FLD.scars || []).push([x, d]); FLD.blasts.push({ x, t: 0, miss, d, k: back === 'first' ? FIRST_K : back ? BACK_K : 1, q: q == null ? Math.floor(Math.random() * 4) : q }); blastSound(); }
  const bgy = b => bankY(b.x) + 4 + (b.d || 0);      /* build 507: a strike's ground, back in the field for a miss */
  // build 442 (owner: "explosion sound should be louder"): its own sound, made in code, louder than the far rifle crack it borrowed: a hard crack,
  // the blast's body, a deep thump with its octave above (a phone's speaker gives little under about 400 Hz), and a long rumble rolling off
  // THE BUSH ON FIRE (build 444, owner: "After the explosion, the bush should be on fire - think Moses and the burning bush"): the first strike
  // lands beside the bare tree and it takes fire, and goes on burning, and is not burnt up: its dark branches stay whole under the flames, no
  // smoke, no ash, nothing falls. Flames sit along its upper branches (their points read from the tree's own drawing, oak()), each a soft tongue
  // of light ADDED, flickering in its own time and leaning a little with the wind; a warm glow round it and a soft pool on the ground; a few
  // sparks rising slowly. It catches from the side nearest the strike and spreads over about two seconds. A quiet fire's breath in the sound.
  let BUSHPTS = null, FLAME = null, BUSHSND = null;
  function bushPts(c) { if (BUSHPTS && BUSHPTS.seed === c.seed) return BUSHPTS;
    const PB = CTREES_B[c.seed]; if (PB && PB.n) { const w = PB.c.width, h = PB.c.height, d = PB.c.getContext('2d').getImageData(0, 0, w, h).data, cand = [];      /* build 529: the flames on the painted tree's own branches, found from its picture; above the trunk, thin limbs favoured */
      for (let y = 4; y < h * .8; y += 5) for (let x = 2; x < w - 2; x += 5) if (d[(y * w + x) * 4 + 3] > 200) { let th = 0; for (let k = -6; k <= 6; k++) if (d[(y * w + Math.min(w - 1, Math.max(0, x + k))) * 4 + 3] > 128) th++; if (th < 10) cand.push([x, y]); }
      const pts = []; for (let i = 0; i < 85 && cand.length; i++) { const j = Math.floor((((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1) * cand.length), [x, y] = cand.splice(j, 1)[0]; pts.push([(x / PB.k + PB.x0) * c.s, (y / PB.k + PB.y0) * c.s, 2]); }
      return BUSHPTS = { seed: c.seed, pts, H: -PB.y0 * c.s }; } const tr = burntOak(c.seed);      /* build 511: on the stripped tree */ let H = 0; for (const p of tr) for (const q of p) H = Math.min(H, q[1]);
    const pts = []; let i = 0; for (const p of tr) for (const [x, y, w] of p) { if (y < H * .18 && w > .55 && (i++ % 3 === 0)) pts.push([x * c.s, y * c.s, Math.max(1, w * c.s)]); }
    const keep = pts.filter((q, j) => j % Math.max(1, Math.round(pts.length / 85)) === 0);      /* build 520 (owner: "Less and smaller fire - more twigs"): about 55 tongues, was 110; build 522 (owner: "Not that twiggy, still need to match original tree. Little more fire now"): about 85 */      /* build 498 (owner: "a little more flame, but smaller, spread out, and maybe a little more variety"): about 110 tongues, from lower down the crown and out along thinner branches (were about 44) */ return BUSHPTS = { seed: c.seed, pts: keep, H: -H * c.s }; }      /* about 44 tongues along its branches */
  let FLAMEB = null;
  // a flame's tongue: round at its foot, pointed at its tip with a little S, filled hot at the foot and fading out up the tip; drawn small and
  // stretched up so its edge is soft (build 444)
  function tongue(cols, core) { const c = mk(40, 100), k = c.getContext('2d'), sm = mk(20, 50), q = sm.getContext('2d'); q.scale(.5, .5);
    q.beginPath(); q.moveTo(20, 97); q.bezierCurveTo(core ? 9 : 3, 92, core ? 10 : 2, 62, core ? 15 : 10, 44); q.bezierCurveTo(16, 28, 26, 22, 21, 3); q.bezierCurveTo(30, 22, core ? 32 : 39, 50, core ? 30 : 37, 72); q.bezierCurveTo(35, 90, 28, 97, 20, 97); q.closePath();
    const g = q.createLinearGradient(0, 100, 0, 0); cols.forEach(([o, col]) => g.addColorStop(o, col)); q.fillStyle = g; q.fill();
    k.imageSmoothingEnabled = true; k.drawImage(sm, 0, 0, 40, 100); return c; }
  function flameBody() { return FLAMEB || (FLAMEB = tongue([[0, 'rgba(255,190,90,.95)'], [.35, 'rgba(240,120,40,.85)'], [.7, 'rgba(200,70,25,.45)'], [1, 'rgba(150,40,15,0)']])); }      /* laid ON (added light alone is lost against the pale dusk sky) */
  function flameSprite() { return FLAME || (FLAME = tongue([[0, 'rgba(255,240,190,.95)'], [.5, 'rgba(255,190,90,.6)'], [1, 'rgba(255,150,60,0)']], 1)); }      /* its hot core, ADDED */
  // build 476 (owner: "Can we animate fire on bush"): the flames ANIMATED: a loop of 24 flame pictures made once in code, each a tongue whose
  // edge is torn by turbulence rising through it, so it licks, curls and sheds little wisps at its tip; the loop joins seamlessly (two passes
  // of the noise blended across it); a body laid on and a hot core added, as before; each tongue plays it at its own place in the loop and pace
  const FL_N = 24, FL_W = 36, FL_H = 84; let FLAMES = null;
  function flameFrames() { if (FLAMES) return FLAMES;
    const hs = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
    const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), w = yf * yf * (3 - 2 * yf);
      const a = hs(xi, yi), b = hs(xi + 1, yi), c = hs(xi, yi + 1), d = hs(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w; };
    const fbm = (x, y) => vn(x, y) * .55 + vn(x * 2.1 + 5.2, y * 2.1 + 1.3) * .3 + vn(x * 4.3 + 9.1, y * 4.3 + 7.7) * .15;
    const L = 6, body = [], core = [];
    for (let f = 0; f < FL_N; f++) { const ph = f / FL_N, t = ph * L;
      const cb = mk(FL_W, FL_H), cc = mk(FL_W, FL_H), kb = cb.getContext('2d'), kc = cc.getContext('2d'), ib = kb.createImageData(FL_W, FL_H), ic = kc.createImageData(FL_W, FL_H);
      const ss = (a, b, x) => { const q = Math.max(0, Math.min(1, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
      for (let py = 0; py < FL_H; py++) for (let px = 0; px < FL_W; px++) { const u = (px + .5) / FL_W * 2 - 1, up = 1 - (py + .5) / FL_H;
        const nz = fbm(u * 1.4 + 3, up * 2.6 - t) * (1 - ph) + fbm(u * 1.4 + 3, up * 2.6 - t + L) * ph;      /* two passes blended: the loop joins */
        const nzC = fbm(u * 2.6 + 11, up * 4.2 - t * 1.6) * (1 - ph) + fbm(u * 2.6 + 11, up * 4.2 - t * 1.6 + L * 1.6) * ph;      /* tears its upper edge: wisps break off */
        const xs = u + (nz - .5) * 1.5 * Math.pow(up, 1.2), wd = .9 * Math.pow(1 - up, .85) * Math.pow(ss(-.05, .16, up), .35) + .03;      /* curls more toward the tip; a round foot */
        let v = 1 - Math.abs(xs) / wd; v = v * (1 - Math.pow(up, 1.4) * .5) - Math.pow(up, 1.3) * .9 * (nzC - .35); v = Math.max(0, Math.min(1, v));
        const o = (py * FL_W + px) * 4, al = ss(0, .55, v) * ss(0, .1, up);
        ib.data[o] = 230 + 25 * ss(.2, .9, v); ib.data[o + 1] = 85 + 120 * Math.pow(ss(.15, 1, v), 1.4); ib.data[o + 2] = 30 + 60 * Math.pow(ss(.6, 1, v), 2); ib.data[o + 3] = 235 * al;
        const ca = ss(.55, 1, v) * ss(0, .1, up); ic.data[o] = 255; ic.data[o + 1] = 235 + 20 * ca; ic.data[o + 2] = 170 + 70 * ca; ic.data[o + 3] = 200 * ca; }
      kb.putImageData(ib, 0, 0); kc.putImageData(ic, 0, 0);
      const sb = mk(FL_W * 2, FL_H * 2), sc = mk(FL_W * 2, FL_H * 2); sb.getContext('2d').drawImage(cb, 0, 0, FL_W * 2, FL_H * 2); sc.getContext('2d').drawImage(cc, 0, 0, FL_W * 2, FL_H * 2);      /* stretched up: soft edges */
      body.push(sb); core.push(sc); }
    return FLAMES = { body, core }; }
  // the tongues themselves, drawn on the land's own layer right after the tree, so he walks IN FRONT of the fire (build 444)
  function bushFlames(ctx, X, Y, z) { const B = FLD && FLD.bush; if (!B || !CTREES[B.c.seed]) return; const c = B.c, g = bankY(c.x) + 4 + (c.dy || 0), P = bushPts(c), sp = Math.max(0, G.t - B.t0), T = G.t / 10,
      PB = CTREES_B[c.seed];
    if (FIREC && PB && PB.n === 'after') { const side = B.side == null ? (B.side = Math.sign((FLD.atk && FLD.atk.x || c.x) - c.x) || 1) : B.side, wipe = clamp((sp - 20) / 130), fi = Math.floor(G.t * .2 + Math.floor(G.t / 240) * 0) % FIRE_N;      /* 12 a second at 60 ticks: one picture every 5 ticks */
      const wx = c.x + (FIRE_BOX.u / PB.k + PB.x0) * c.s, wy = g + (FIRE_BOX.v / PB.k + PB.y0) * c.s, ww = FIRE_BOX.w / PB.k * c.s, hh = FIRE_BOX.h / PB.k * c.s;
      if (wipe > 0) { if (!FIRE_T) FIRE_T = mk(380, 324); const k = FIRE_T.getContext('2d'); k.globalCompositeOperation = 'source-over'; k.globalAlpha = 1; k.clearRect(0, 0, 380, 324); k.drawImage(FIREC[fi], 0, 0);
        k.globalCompositeOperation = 'destination-in'; const e = side > 0 ? 380 : 0, gr = k.createLinearGradient(e, 0, e - side * 380, 0), q = wipe * 1.4; gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(clamp(q - .35), 'rgba(0,0,0,1)'); gr.addColorStop(clamp(q), 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = gr; k.fillRect(0, 0, 380, 324);
        ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = .96; ctx.drawImage(FIRE_T, X(wx), Y(wy), ww * z, hh * z); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .3; ctx.drawImage(FIRE_T, X(wx), Y(wy), ww * z, hh * z); ctx.restore(); }
      return; }
    const nz = (a, b) => .5 + .25 * Math.sin(a * 1.7 + b) + .25 * Math.sin(a * 3.1 + b * 2.3);
    ctx.save();
    const F = flameSprite(), FB = flameBody(), side = B.side == null ? (B.side = Math.sign((FLD.atk && FLD.atk.x || c.x) - c.x) || 1) : B.side;
    P.pts.forEach(([x, y, w], i) => { const reach = clamp((sp - 20 - 80 * (.5 - side * x / (P.H * .9 + 1))) / 50); if (reach <= 0) return;      /* catches from the strike's side */
      const r1 = ((Math.sin(i * 91.7) * 4375.85) % 1 + 1) % 1, r2 = ((Math.sin(i * 37.3) * 2917.13) % 1 + 1) % 1, f = nz(T + i * .37, i * 1.3), rs = .35 + .8 * r1 * r1, h = .8 * (22 + 31 * f) * rs * (.75 + .25 * Math.min(1, w / 3)) * reach * z,      /* build 498: smaller, and of many sizes, mostly small licks with a few taller tongues */ wd = h * .4, sx = X(c.x + x), sy = Y(g + y) + 3 * z, lean = (nz(T * 1.6 + i, i * .7) - .5) * h * .5 - h * .08;      /* its tip flickers to and fro, leaning a little with the wind */
      const FA = flameFrames(), fi = Math.floor(G.t * (.15 + .1 * r2) + i * 7.3) % FL_N, H2 = h * .9, W2 = H2 * FL_W / FL_H * (.8 + .7 * r2), mir = r1 > .5 ? -1 : 1;      /* build 498: flickers at about half the old pace; each its own width, some mirrored */      /* build 476: its own place and pace in the loop */
      ctx.save(); ctx.translate(sx, sy); ctx.transform(1, 0, -lean * .5 / Math.max(1, h), 1, 0, 0); ctx.scale(mir, 1);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = (.5 + .25 * f) * (.7 + .3 * Math.min(1, rs)) * reach; ctx.drawImage(FA.body[fi], -W2 / 2, -H2 * .94, W2, H2);
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (.22 + .12 * f) * reach; ctx.drawImage(FA.core[fi], -W2 / 2, -H2 * .94, W2, H2); ctx.restore(); });
    ctx.restore(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  function drawBush(ctx, X, Y, z) { const B = FLD && FLD.bush; if (!B) return; const c = B.c, g = bankY(c.x) + 4 + (c.dy || 0), bx = X(c.x), P = bushPts(c);
    const sp = Math.max(0, G.t - B.t0); if (bx < -600 * z || bx > VW + 600 * z) { bushSound(0); return; }
    const on = smooth(0, 120, sp), nz = (a, b) => .5 + .25 * Math.sin(a * 1.7 + b) + .25 * Math.sin(a * 3.1 + b * 2.3), T = G.t / 6;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    { const gy = Y(g - P.H * .55), r = (220 + 20 * nz(T * .3, 1)) * z, gg = ctx.createRadialGradient(bx, gy, 0, bx, gy, r); gg.addColorStop(0, `rgba(255,170,90,${.14 * on})`); gg.addColorStop(.5, `rgba(240,120,50,${.05 * on})`); gg.addColorStop(1, 'rgba(200,80,30,0)'); ctx.fillStyle = gg; ctx.fillRect(bx - r, gy - r, 2 * r, 2 * r); }      /* the glow round it (build 502: build 501's stronger glow and big flames undone, owner: "I like the old one better") */      /* the glow round it */
    { const gy = Y(g), r = 340 * z; ctx.save(); ctx.translate(bx, gy); ctx.scale(1, .16); const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, r); gg.addColorStop(0, `rgba(255,160,80,${.22 * on})`); gg.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = gg; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore(); }      /* its light on the ground */
    for (let i = 0; i < 9; i++) { const life = 220, ph = ((G.t + i * 53) % life) / life, x0 = P.pts[(i * 7) % P.pts.length]; if (!x0) break;      /* sparks, rising slowly and going out */
      const sx = X(c.x + x0[0] - 30 * ph), sy = Y(g + x0[1] - 260 * ph) + Math.sin(ph * 9 + i) * 4 * z; ctx.globalAlpha = on * (1 - ph) * .8; ctx.fillStyle = 'rgba(255,200,120,1)'; ctx.fillRect(sx, sy, 1.6 * z + .6, 1.6 * z + .6); }
    ctx.restore(); ctx.globalAlpha = 1;
    bushSound(on * clamp(1 - Math.abs(bx - VW / 2) / (VW * 1.2))); }
  function bushSound(v) { if (typeof AC === 'undefined' || !AC || !NOISE) return; try {
      if (!BUSHSND) { if (v <= 0) return; const r = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); r.buffer = NOISE; r.loop = true; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = .7; g.gain.value = 0;
        r.connect(f); f.connect(g); g.connect(SFXG); r.start(); BUSHSND = { g, r }; }
      const t = AC.currentTime, G2 = BUSHSND.g.gain; G2.cancelScheduledValues(t); G2.setValueAtTime(G2.value, t); G2.linearRampToValueAtTime(muted ? 0 : .09 * v * (.7 + .3 * Math.random()), t + .05); G2.linearRampToValueAtTime(0, t + .45); } catch (e) {} }      /* each frame holds it up; when frames stop calling (another place, another level) it dies away by itself */
  // build 467 (owner: "Burst big sounds good"): the blast is the strike clip's OWN sound (Google's video model recorded it with sources/drone-burst/burst-big.mp4,
  // the very clip the strike is cut from), trimmed, EQ'd for a phone, -13 LUFS; build 466's CC0 layering kept in sources/drone-burst/sound/.
  // build 466 (owner: "need generated sound effect"; a sound designer's study): a REAL recorded blast, layered from CC0 recordings (a crack, the body
  // of a chunky explosion), earth falling back and the valley answering made in code, EQ'd to carry on a phone (assets/sfx/field-blast.mp3,
  // sources/drone-burst/sound/); until it has loaded, a rebuilt synth (a crack, a soft-clipped thump, the whump of earth, the roar, grit, echoes)
  function blastSound() { if (typeof SFXB !== 'undefined' && SFXB['field-blast'] && typeof audio === 'function' && audio()) { fxPlay(SFXB['field-blast'], 0, 1, 0); return; } blastSynth(); }      /* build 469: played at once, at its own level, no added echo (its own rumble is the echo) */
  function blastSynth(k = 1) { if (typeof AC === 'undefined' || !AC || muted || !NOISE) return; try {
      const t = AC.currentTime + .01, R = Math.random;
      // one bus for the blast: a compressor makes it loud without clipping; a lowpassed delay line is the valley answering
      const bus = AC.createGain(), comp = AC.createDynamicsCompressor(), out = AC.createGain();
      comp.threshold.value = -18; comp.knee.value = 8; comp.ratio.value = 6; comp.attack.value = .002; comp.release.value = .25;
      const lim = AC.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .1;
      bus.connect(comp); comp.connect(out); out.gain.value = 2.2 * k; out.connect(lim); lim.connect(SFXG);
      const send = AC.createGain(), eLp = AC.createBiquadFilter(), eHp = AC.createBiquadFilter(); send.gain.value = .32;
      eLp.type = 'lowpass'; eLp.frequency.value = 1300; eHp.type = 'highpass'; eHp.frequency.value = 160; bus.connect(send); send.connect(eHp); eHp.connect(eLp);
      for (const [d, g] of [[.37, .9], [.69, .5], [1.08, .28]]) { const dl = AC.createDelay(2), dg = AC.createGain(); dl.delayTime.value = d * (.92 + .16 * R()); dg.gain.value = g; eLp.connect(dl); dl.connect(dg); dg.connect(comp); }
      const env = (g, at, v, a, dur) => { g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + a); g.gain.exponentialRampToValueAtTime(.0005, at + dur); };
      const nz = (at, dur, type, f0, f1, q, v, a = .003, dest = bus) => { const r = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); r.buffer = NOISE; f.type = type; f.Q.value = q;
        f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + dur); env(g, at, v, a, dur); r.connect(f); f.connect(g); g.connect(dest); r.start(at, R() * 1.5); r.stop(at + dur + .05); };
      // 1. the crack: a hard 30 ms snap high up, the first thing a phone can carry
      nz(t, .045, 'bandpass', 5200, 2200, .8, 1.4, .001); nz(t, .09, 'highpass', 1800, 900, .7, .7, .001);
      // 2. the body: a thump falling 210 to 62 Hz, driven through a soft clip so its overtones (420, 630, 840 Hz...) sound on a small speaker
      const o = AC.createOscillator(), sh = AC.createWaveShaper(), og = AC.createGain(), curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; curve[i] = Math.tanh(x * 4) / Math.tanh(4); } sh.curve = curve;
      o.type = 'sine'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(62, t + .4); env(og, t, .75, .004, .65);
      o.connect(sh); sh.connect(og); og.connect(bus); o.start(t); o.stop(t + .8);
      // 3. the whump of earth heaved up: noise round 250 to 400 Hz
      nz(t + .005, .7, 'bandpass', 480, 220, 1.1, 1.8, .006);
      // 4. the roar of the cloud: noise whose top closes from bright to dull over a second and a half
      nz(t + .01, 1.6, 'lowpass', 3800, 260, .9, 1.0, .01); nz(t + .15, 2.2, 'lowpass', 900, 150, .7, .45, .25);
      // 5. earth falling back: short clicks of grit and clods, thick at first, thinning out
      const grit = AC.createBiquadFilter(); grit.type = 'highpass'; grit.frequency.value = 700; grit.connect(bus);
      for (let i = 0; i < 46; i++) { const at = t + .4 + -Math.log(1 - R() * .97) * .55; if (at > t + 2.5) continue;
        const v = .35 * (.3 + .7 * R()) * Math.exp(-(at - t - .4) / .9); nz(at, .012 + R() * .03, 'bandpass', 900 + R() * 2600, 700 + R() * 1500, 1.6, v, .001, grit); }
      nz(t + .45, 1.8, 'bandpass', 1600, 900, .6, .06, .15, grit);
      setTimeout(() => { try { lim.disconnect(); } catch (e) {} }, 4500);
    } catch (e) {} }
  const mechFree = () => m3Free();
  // build 800: the machine as a real model (mech3d.js), seen from the camera's middle at the height of the horizon (140 over the water line, as `hor`)
  const m3View = (mx, my, q) => { const U = NMECH.c.width / NMECH.k * MECH_S / 1800, L = mx + NMECH.x0 * MECH_S, T = my + NMECH.y0 * MECH_S, S = cv.width / VW; return { sx: ((L - cam.cx) * cam.z + VW / 2) * S, sy: (cam.wl + T * cam.z) * S, k: U * cam.z * S, ex: (cam.cx - L) / U, ey: (-140 - T) / U, A: tone(.3), B: tone(.1), H: tone(.36), ...q }; };
  // before its sheet is in nothing is drawn (true); false only where there is no WebGL: then the flat picture
  const mechDraw3 = (n, mx, my) => M3.draw(n, false, m3View(mx, my)) || !M3.bad, farLegs = (n, mx, my, fog) => M3.draw(n, true, m3View(mx, my - 4, { fade: fog ? [850, 955] : [945, 995] }));      // the far legs, in a pass of their own behind him; fog: their shape for cutting the ground mist
  // the sheds' walls, in front of him (build 299: "shed should be 'filled in' to count"): plank walls under the roof, a dark doorway, so he is hidden behind it
  function drawFieldsFront(n, x0, x1) { if (!FLD) return;
    for (const c of COVERS) { const hw = c.kind === 'mech' && NMECH ? Math.max(NMECH.c.width / NMECH.k * MECH_S * .6, fibReach(NMECH, 71) * MECH_S) + 300 : 900; if (c.x + hw < x0 || c.x - hw > x1) continue; const g = bankY(c.x) + 4;      // build 306 (owner: "when harvester comes into view it 'appears' along with wire"): its whole width, so it slides in
      if (c.kind === 'barn' && NSHED === SHED3) shed3(n, 1, c.x, g); else if (c.kind === 'barn' && NSHED) { const W = SHED_W, H = W * NSHED.height / NSHED.width; n.drawImage(NSHED, c.x - W / 2, g + 6 - H, W, H); }      // 136 units a metre (he is 1.8 m, about 245)
      else if (c.kind === 'mech' && NMECH) { const deep = mechDraw3(n, c.x, g + 10); n.save(); n.translate(c.x, g + 10);
        if (!deep) putTree(n, NMECH, 0, 0, MECH_S);
        if (deep) { const m = M3.D / (M3.D + 64), ey = -140 - g - 10; n.translate(cam.cx - c.x, ey); n.scale(m, m); n.translate(c.x - cam.cx, -ey); }      /* build 795: the lines over it move with its roof */
        if (FSUN && (!deep || M3.gl)) drapeLines(n, NMECH, 71, 0, 0, MECH_S, .3, FSUN.x - c.x, FSUN.col, FSUN.disc, 0, null, 1.3); n.restore(); } } }      // build 299 (owner: "fiber optic cable drapped over it")
  // the near things of the fields: the bare tree that caught the first drone, the covers, the downed drone and its line
  // build 785: the far harvester and the far strikes are laid before the covers, so their mist never lies in the shed's dark doorway
  function drawFarMech(n, x0, x1) { if (!FLD) return;
    if (FMECH) { const xw = FAR_MECH_X, dxm = cam.cx - xw, xx = xw + dxm * .64; if (xx > x0 - 1500 && xx < x1 + 1500) { n.save(); n.globalAlpha = FAR_A * smooth(-7450, -6850, cam.cx);      /* build 752 (owner: not to be seen in the bush scene, fog over it; it comes up as he walks on) */ n.translate(xx, FAR_MECH_Y); putTree(n, FMECH, 0, 0, MECH_S * .085); { const fw = FMECH.c.width / FMECH.k * MECH_S * .085, fh = FMECH.c.height / FMECH.k * MECH_S * .085; n.globalAlpha = 1; feetFog(n, 0, 2, fw * .78, fh * .2); }      /* build 753 (owner: more fog at the far harvesters' feet to blend them in) */ n.restore(); } }
  }
  // WHERE A TREE OR A POST GOES INTO THE GROUND, in 3D (build 1161, owner: "Tree is floating over its shadow"): the trunk ended in a flat cut, and the first bush stood 26 units above its own shadow. Now the
  // trunk spreads a little into roots with dry grass before it, behind him; its shadow lies right at its foot (in draw, soles3); the same grass at the road's posts
  function feet3(n, x0, x1) { n.save(); n.lineCap = 'round';
    const tuft = (x, y, w, k, h) => { const R = rngS(Math.abs(Math.round(x)) + 5); for (let i = 0; i < k; i++) { const u = R() + R() - 1, gx = x + u * w, hh = h * (.4 + .6 * R()) * (1 - .4 * Math.abs(u)), le = (R() - .5) * 8 + u * 5; n.strokeStyle = css(tone(.05 + .09 * R()), .9); n.lineWidth = .7 + .5 * R(); n.beginPath(); n.moveTo(gx, y + 1); n.quadraticCurveTo(gx + le * .3, y - hh * .6, gx + le, y - hh); n.stroke(); } };
    for (const c of COVERS) if (c.kind === 'tree' && c.x > x0 - 100 && c.x < x1 + 100) { const y = bankY(c.x) + (c.dy ? c.dy + 4 : 0), w = 7.5 * c.s / .58; n.fillStyle = css(tone(.05)); if (!c.dy) { n.beginPath(); n.moveTo(c.x - w * .5, y - w * 2.4); n.bezierCurveTo(c.x - w * .95, y - w * .9, c.x - w * 1.3, y - w * .25, c.x - w * 2.2, y + 1); n.lineTo(c.x + w * 2, y + 1); n.bezierCurveTo(c.x + w * 1.25, y - w * .25, c.x + w * .95, y - w * .9, c.x + w * .5, y - w * 2.4); n.closePath(); n.fill(); }      /* the painted first bush has roots of its own */ tuft(c.x, y, w * 4.6, 30, 12); }
    for (const q of POSTS) if (q.g < 0 && q.bx > x0 && q.bx < x1) tuft(q.bx, bankY(q.bx), 12, 9, 10);
    n.restore(); }
  function drawFieldsNear(n, x0, x1) {
    if (!FLD) return; const land = tone(.065);
    // build 332: the snag tree is no longer drawn (the first drone bursts ahead of him since build 312; two bare trees stood together at the start)
    for (const c of COVERS) { const mg = c.kind === 'barn' ? 900 : 300; if (c.x + mg < x0 || c.x - mg > x1) continue; const g = bankY(c.x) + 4 + (c.dy || 0);      /* build 1166 (owner: "Shed flickers into view instead of being there to begin with"): its far wall and roof show long before its front does; at 300 they came in at once */
      if (c === COVERS[0] && CTREES[c.seed] && !CTREES[c.seed].n && BUSHPIC.before && BUSHPIC.after) { const code = CTREES[c.seed]; CTREES_B[c.seed] = bushBake('after', code, tone(.05)); CTREES[c.seed] = bushBake('before', code, tone(.06)); BUSHPTS = null; }      // build 529: the painted pair, once both are in
      if (c.kind === 'tree' && CTREES[c.seed]) { putTree(n, (FLD.bush && FLD.bush.c === c && CTREES_B[c.seed]) || CTREES[c.seed], c.x, g, c.s); { const hit = FLD.bush && FLD.bush.c === c; if (!hit) c.burnT = null; else if (c.burnT == null) c.burnT = G.t; const la = hit ? 1 - clamp((G.t - c.burnT) / 70) : 1; if (FSUN && la > .01) { n.save(); if (hit) { n.beginPath(); const cut = lerp(0, 900, 1 - la); n.rect(-1e5, -1e5, 1e5 + c.x - cut, 2e5); n.rect(c.x + cut, -1e5, 1e5, 2e5); n.clip(); n.globalAlpha = .4 + .6 * la; }      /* build 795 (owner: "what happens to fibre optic cables when drone explodes on bush?": they went out in one frame): the strike burns them away from the bush outward in a little over a second */
        drapeLines(n, CTREES[c.seed], 400 + c.seed, c.x, g, c.s, .3, FSUN.x, FSUN.col, FSUN.disc, 0, null, 1.3); n.restore(); } } if (FLD.bush && FLD.bush.c === c) bushFlames(n, x => x, y => y, 1); }
      else if (c.kind === 'barn' && NSHED_IN) { const W = SHED_W, H = W * NSHED_IN.height / NSHED_IN.width; if (NSHED_IN === SHED3) shed3(n, 0, c.x, g); else n.drawImage(NSHED_IN, c.x - W / 2, g + 6 - H, W, H);
        if (FLD && FLD.cat > 0 && PROPS['cat']) { const age = G.t - FLD.cat, ca = smooth(0, 40, age) * (1 - smooth(340, 420, age)); if (ca > .01) { const u = W / 2752, [hx, hy, hw, hh] = SHED_HOLES[1], X0 = c.x - W / 2 + hx * u, Y0 = g + 6 - H + hy * u, cw = hw * u * .42, ch = cw * PROPS['cat'].height / PROPS['cat'].width, rise = (1 - smooth(0, 60, age)) * ch * .35;
            n.save(); n.beginPath(); n.rect(X0, Y0, hw * u, hh * u); n.clip(); n.globalAlpha = ca * .92; n.drawImage(propToned('cat', mix(tone(.66), tone(.9), .5)), X0 + (hw * u - cw) / 2 + 1.5 * Math.sin(age * .02), Y0 + hh * u - ch + rise + 3, cw, ch); n.restore(); } } } }
    // build 749 (owner: "between the burning bush and the shed, one very, very faint harvester in the distance"): the harvester's own picture, small and very pale, standing far off
    // on the horizon (it slides at about a third of the near pace, so it reads as far); NMECH is already dark and soft, so a low alpha is a ghost in the mist
    // build 753 (owner: the 3D shadow left a floating grey piece): not a copy hanging behind the legs but a CAST shadow, the machine's own shape thrown flat along the ground to the left (the light is
    // on the right): every point lands on the ground, so it joins the feet; the throw lengthens and shortens a little as he walks under, which is what gives the legs their depth
    { const c = COVERS.find(q => q.kind === 'mech'); if (NMECH && NMECH.c && c.x + 3000 > x0 && c.x - 3000 < x1) { if (!NMECH.sil) { const w = Math.ceil(NMECH.c.width / 4), h = Math.ceil(NMECH.c.height / 4), sc = mk(w, h), sk = sc.getContext('2d'); sk.imageSmoothingEnabled = true; sk.drawImage(NMECH.c, 0, 0, w, h); sk.globalCompositeOperation = 'source-in'; sk.fillStyle = 'rgb(8,8,12)'; sk.fillRect(0, 0, w, h); NMECH.sil = sc; }
        const dxm = Math.max(-2000, Math.min(2000, cam.cx - c.x)), kk = .8 + dxm * .00018, ww = NMECH.c.width / NMECH.k * MECH_S, hh = NMECH.c.height / NMECH.k * MECH_S;
        n.save(); n.translate(c.x - ww * .06, bankY(c.x) + 15); n.scale(ww * .46, 9); { const g = n.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(8,8,12,.34)'); g.addColorStop(.7, 'rgba(8,8,12,.2)'); g.addColorStop(1, 'rgba(8,8,12,0)'); n.fillStyle = g; n.fillRect(-1, -1, 2, 2); } n.restore(); } }      /* build 759 (owner: "the shadows need to be simpler and more aligned"): ONE soft flat pool along the ground under the harvester, where its feet stand, in place of the skewed silhouette of its whole shape */
    { const c = COVERS.find(q => q.kind === 'mech'); if (NMECH && !M3.bad && c.x + 2600 > x0 && c.x - 2600 < x1) { farLegs(n, c.x, bankY(c.x) + 14); } }      /* build 749 (owner: the legs more 3D, a slight perspective shift as we move under them): the far legs sit deeper, so they slide a little slower than the near ones and lean a little the other way as he passes */      // build 337: the far legs, behind him
    // build 332 (review: "fibre lines cross in front of the near shed"): the lines of drones gone on are laid here, on the land's own layer, so the
    // shed and the harvester (drawFieldsFront) stand in front of them; they fade twice as fast
    for (const o of FLD.olds) trailDraw(n, o.tr, q => q, q => q, null, null, lineCol(), o.a * .8, .9);
  }
  // a small quadcopter side on, in its own units (as in Level 1); lying (down) it rests tipped on the ground, rotors still
  // build 278 (owner, with a photograph: "drone should look more realistic"): the real fibre-optic FPV drone (fpvDrone in level1.js); returns where its line leaves the spool
  // build 390 (owner: "let's not have drone flip when it goes back but just rotate"): a drone over the fields keeps the way it first faced (toward him:
  // they all come from the right) and moves either way by tilting, as a quad does; it never turns round and flips
  const ldir = D => D.f0 || (D.f0 = (D.vx || 0) > 0 ? 1 : -1);
  const quad = (c, x, y, k, tilt, col, down, aim, dir = 1) => fpvDrone(c, x, y, k, tilt, dir, css(col), { still: down, light: !down && (aim || Math.sin(G.t / 9) > 0) });
  // the flying drones of the fields, over everything near (screen coordinates through X, Y)
  // build 277 (owner: "All drones should have cable"); build 278 (owner: "think about how drone flys while unspooling cable - ... it's not
  // suspending in air but getting laid out by drone's spool"): the line pays out of the spool's rear cap, curves back and down to the
  // field just behind the road, and lies there along the way the drone came (build 287: the line it really laid, trailNew/trailTick/trailDraw in level1.js); it fades once the drone is far on
  const lineCol = () => css(tone(.4 + .2 * look.mist));
  // THE STRIKE IN TWO PASSES (build 466, owner: "please get some art directors sub agents on problem of syntheses of explosion"; two art
  // directors' reviews put together): PASS 0, its smoke and earth, is drawn INSIDE the field's layers, before the dark ground mist and the dusk,
  // so the real mist drifts over its foot as it does over him and the dusk and the covers' shade fall on it; PASS 1, its fire and light, is
  // laid on after, never dimmed. The smoke is drawn at half size and stretched (soft like the painted world), lit from the low light on the
  // right and dark on its left, pulled toward the horizon's silver low down, its belly lit by the fire while it burns, its top thinning as it
  // ages, its flat filmed floor dissolved; a soft dust skirt rolls out along the ground (no clipped oval: do not bring back); the wind takes it
  // to the left, it lifts and spreads, hands over to three soft code puffs, and leaves a dark scar on the field. No camera shake.
  // build 469 (owner: "should happen instant drone hits ground and should go faster"): the clip's clock (blastTc): its first picture is the flash, the
  // next two dark (the fire not yet up), so those pass in 3 ticks and the fire is there at once; after that the whole strike plays 1.6 times as fast
  // build 483 (owner: "Need drone hit to match sound - still delay"): the clip now STARTS at its fourth picture, where the fire is already up (the first
  // three are a thin streak and two dark pictures, about a quarter second before the fireball filled out after the bang), and a hot flash sits on
  // the ground point itself for the first sixth of a second (pass 1), so the eye sees the hit on the same frame as the crack
  const blastTc = t => t < 6 ? 25 + t * 2.5 : t < 136 ? 40 + (t - 6) * 1.1 : 183 + (t - 136) * .55;      /* build 735 (owner: the dirt kicked up falls too slowly): the throw and fall play at 1.1 (was .85), the slow smoke after as before; the big filmed clods are painted out of the sheets (sources/drone-burst/despeck-boom.py) */      /* build 535 (owner: "Smoke clears too fast"): once the fire is past (T 150) the smoke plays at .55 */      /* build 498 (owner: "there seems to be a lag ... it should seem like boom"): the clip's fire is a third of its peak at T 15 and full only at T 30 to 40 (measured), so it now starts at T 25 and races to T 40 in the 6 ticks before the touch (PRE_T): at the touch the fire is at its height; then .85 for the smoke */      /* build 489 (owner: "the explosion itself can slow down a little bit once it has that initial bang"): the bang at 1.6 times, then the fire and smoke at .85 */
  const blastX = b => b.lay ? b.x + (cam.cx - b.x) * b.lay : b.x;      /* build 780 (owner: the second far explosion should act like it is in the far harvester's layer): a strike with .lay slides across the screen at the far harvester's own pace (it moves at .36 of the near pace, like FAR_MECH_X's picture), not at the near pace */
  function blastAt(b, X, Y, z) { const M = BOOM, T = M.t, N = T.length, t = blastTc(b.t); let f0 = 0; while (f0 < N - 1 && T[f0 + 1] <= t) f0++;
    const fr = f0 < N - 1 ? clamp((t - T[f0]) / (T[f0 + 1] - T[f0])) : 0, wind = -.22 * Math.max(0, t - 60), lift = .1 * Math.max(0, t - 150), grow = 1 + Math.max(0, t - 200) / 900;
    const bk = b.k || 1, fx = b.fx || 1, fy = b.fy || 1, bx = X(blastX(b) + wind * bk), by = Y(bgy(b)) - lift * z * bk * fy, w = M.tw * M.k * z * grow * bk * fx, h = M.th * M.k * z * grow * bk * fy;      /* build 752: fx and fy squash a far strike wider and flatter */
    return { M, T, N, t, f0, fr, bx, by, bx0: X(blastX(b)), by0: Y(bgy(b)), w, h, x0: bx - M.ox * M.k * z * grow * bk * fx, y0: by + (b.far ? 36 : 3) * z * bk - M.oy * M.k * z * grow * bk * fy,
      out: 1 - smooth(380, 720, t), fire: 1 - smooth(20, 150, t), age: smooth(40, 280, t), flick: .85 + .15 * Math.sin(t * .73) * Math.sin(t * .29 + 1) }; }
  function drawBlasts(ctx, X, Y, z, pass0) {
    const farPass = pass0 === 'far0', pass = farPass ? 0 : pass0;      /* build 779 (owner: the far explosions behind the pilgrim, their base in the ground): 'far0' draws only the far strikes' smoke, under the near layer (him included); pass 0 skips them */
    if (!FLD) return; const BI = BOOM.sliced || (BOOM.im[0] && BOOM.im[1] && BOOM.glow); boomSlice();      /* build 441: until its pictures are in nothing is drawn for it (build 406: never a stand-in) */
    const soft = (cx, cy, rx, ry, col, al) => { if (al <= .005 || rx <= .5) return; const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css(col, al)); g.addColorStop(.6, css(col, al * .45)); g.addColorStop(1, css(col, 0)); ctx.save(); ctx.translate(cx, cy); ctx.scale(rx, ry); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); };
    if (pass === 0 && !farPass) for (const sc of FLD.scars || []) { const sx = sc[0] == null ? sc : sc[0], x = X(sx), y = Y(bankY(sx) + 4 + (sc[1] || 0)); if (x < -200 || x > VW + 200) continue; soft(x, y + 1 * z, 80 * z, 13 * z, tone(.05), .5); soft(x, y, 40 * z, 7 * z, tone(.03), .45); }      /* the scar left on the field, flat */
    for (const b of FLD.blasts) { if (farPass ? !b.far : (pass === 0 && b.far)) continue; const t = blastTc(b.t);
      if (farPass) soft(X(blastX(b)), Y(bgy(b)) + 14 * z, (150 + 150 * smooth(0, 40, t)) * z * (b.k || 1) * 3.2, 26 * z * (b.k || 1) * 3.2, mix(tone(.86), [214, 210, 198], .35), .55 * (1 - smooth(300, 700, t)));      /* a flat bank of the far haze along the ground under the cloud, so its base is in the ground, not above it */
      if (pass === 0 && !b.far) soft(X(blastX(b)), Y(bgy(b)) + 2 * z, (90 + 50 * smooth(0, 20, t)) * z, (16 + 6 * smooth(0, 20, t)) * z, tone(.04), .5 * (1 - smooth(200, 320, t)));      /* the fresh scorch, flattened */
      if (pass === 1 && b.t < 14 && !b.far) { const fl = 1 - smooth(0, 14, b.t), r = VW * .8, gy = Y(bgy(b) - 4) - 120 * z, g = ctx.createRadialGradient(X(blastX(b)), gy, 0, X(blastX(b)), gy, r); g.addColorStop(0, css([255, 236, 210], .3 * fl)); g.addColorStop(.35, css([240, 228, 210], .14 * fl)); g.addColorStop(1, css([240, 228, 210], 0)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.restore(); }      /* the flash from its point, on the sky's underside and the mist, not a flat sheet */
      if (pass === 1 && b.t < 12) { const k = (1 - b.t / 12) * (b.far ? .4 : 1), px = X(blastX(b)), py = Y(bgy(b)) - 14 * z * (b.k || 1), r = (60 + 90 * (b.t / 12)) * z * (b.far ? .5 : 1), g = ctx.createRadialGradient(px, py, 0, px, py, r);      /* build 483: the hit itself, a hot flash on the ground */
        g.addColorStop(0, css([255, 250, 230], .95 * k)); g.addColorStop(.35, css([255, 214, 140], .6 * k)); g.addColorStop(1, css([255, 170, 90], 0)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(px - r, py - r, 2 * r, 2 * r); ctx.restore(); }
      if (!BI) continue; const A = blastAt(b, X, Y, z), { M, N, f0, fr, bx, by, w, h, x0, y0, out, fire, age, flick } = A;
      if (pass === 0) {
        if (t < 720) { const D2 = 1.3, W = Math.ceil(w / D2), H = Math.ceil(h / D2); if (!BOOMC || BOOMC.width < W || BOOMC.height < H) BOOMC = mk(Math.max(W, BOOMC ? BOOMC.width : 0), Math.max(H, BOOMC ? BOOMC.height : 0));
          const k = BOOMC.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, BOOMC.width, BOOMC.height);
          const putk = (f, al) => { if (f < 0 || f >= N || al <= .01) return; const [im, sx, sy, sw, sh] = boomPic(f); k.globalAlpha = al; k.drawImage(im, sx, sy, sw, sh, 0, 0, W, H); };
          if (fr > .01 && f0 + 1 < N) { putk(f0, 1 - fr); k.globalCompositeOperation = 'lighter'; putk(f0 + 1, fr); k.globalCompositeOperation = 'source-over'; } else putk(f0, 1);      /* build 541 (owner: "it flickers in a strange way"): a true cross-fade, the two pictures' light and cover summed in their shares; laid one over the other the smoke grew thicker between pictures and thinned again at each, a pulse */
          const sx = clamp(bx / VW), dk = .6 * (FLD.dusk || 0) * (sx < .5 ? lerp(.42, .24, sx / .5) : sx < .85 ? lerp(.24, .08, (sx - .5) / .35) : .06), cv = covered(b.x) ? .11 : 0;      /* the real dusk now falls on it too: 60% of build 442's own darkening */
          k.globalCompositeOperation = 'source-atop'; k.globalAlpha = 1;
          { const g = k.createLinearGradient(0, 0, W, 0), dA = clamp(.24 + dk * 1.1 + cv + .14 * age) * (b.far ? .45 : 1);      /* lit from the low light on the right, dark on the left */
            g.addColorStop(0, css(DARK, Math.min(.9, dA + .25))); g.addColorStop(.5, css(DARK, dA * .75)); g.addColorStop(.8, css([196, 190, 172], .05)); g.addColorStop(1, css([214, 207, 186], .24 * (1 - 3 * cv))); k.fillStyle = g; k.fillRect(0, 0, W, H); }
          { const g = k.createLinearGradient(0, 0, 0, H), hz = [178, 175, 166];      /* air between: toward the horizon's silver, most low down */
            g.addColorStop(0, css(hz, .07)); g.addColorStop(.65, css(hz, .12)); g.addColorStop(1, css(hz, .26)); k.fillStyle = g; k.fillRect(0, 0, W, H); }
          if (b.far) { k.fillStyle = css(FARK(), .93); k.fillRect(0, 0, W, H); }      /* build 785 (owner: "more flat like the harvester (match greys there)"): the far harvester's own flat dark, laid on at its own faintness (FAR_A) */      /* build 753 (owner: the far strikes' smoke should match the lightness of the far layer it lands in): hazed toward the horizon's own pale */
          if (fire > .01 && !b.far) { const cx = M.ox / M.tw * W, cy = H * .97, r = W * .42, g = k.createRadialGradient(cx, cy, 0, cx, cy, r);      /* the fire lighting the smoke's belly */
            g.addColorStop(0, css([255, 176, 104], .55 * fire * flick)); g.addColorStop(.5, css([230, 150, 96], .18 * fire * flick)); g.addColorStop(1, css([220, 140, 90], 0)); k.fillStyle = g; k.fillRect(0, 0, W, H); }
          k.globalCompositeOperation = 'destination-out';
          if (age > .01) { const g = k.createLinearGradient(0, 0, 0, H * .6); g.addColorStop(0, css([0, 0, 0], .28 * age)); g.addColorStop(1, css([0, 0, 0], 0)); k.fillStyle = g; k.fillRect(0, 0, W, H * .6); }      /* its top thinning into the dusk */
          { const g = k.createLinearGradient(0, H * .84, 0, H); g.addColorStop(0, css([0, 0, 0], 0)); g.addColorStop(1, css([0, 0, 0], .95)); k.fillStyle = g; k.fillRect(0, H * .84, W, H * .16 + 1); }      /* the clip's flat floor dissolved */
          { const sk = smooth(200, 400, t); if (sk > .01) { for (const e of [0, 1]) { k.save(); k.translate(e * W, H); k.scale(W * .46, H * .56); const g = k.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css([0, 0, 0], sk)); g.addColorStop(.6, css([0, 0, 0], sk * .92)); g.addColorStop(1, css([0, 0, 0], 0)); k.fillStyle = g; k.fillRect(-1, -1, 2, 2); k.restore(); }
            for (const e of [0, 1]) { const g = k.createLinearGradient(e * W, 0, e ? W * .88 : W * .12, 0); g.addColorStop(0, css([0, 0, 0], sk)); g.addColorStop(1, css([0, 0, 0], 0)); k.fillStyle = g; k.fillRect(e ? W * .88 : 0, 0, W * .12 + 1, H); } } }      /* build 813 (review): the filmed dust far out along the ground lingered as a row of round bushes, cut straight at the film's edge; it settles as the smoke lifts */
          k.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = out * (b.far ? FAR_A * 1.05 : 1); ctx.drawImage(BOOMC, 0, 0, W, H, x0, y0, w, h); if (!b.far) { const th = .55 * smooth(40, 160, t) * out; if (th > .01) { ctx.globalAlpha = th; ctx.drawImage(BOOMC, 0, 0, W, H, x0, y0, w, h); } } ctx.globalAlpha = 1; }      /* build 541 (owner: "Smoke shouldn't be as transparent"): once it is smoke it is laid a second time, so it reads thick and solid */
        if (b.far) { const m = 1 - smooth(480, 760, t), c = [226, 222, 210], gy = Y(bgy(b)); soft(X(blastX(b)), gy + 4 * z, w * .85, 46 * z, c, .85 * m); soft(X(blastX(b)) - w * .2, gy - h * .28, w * .9, h * .34, c, .3 * m); }      /* build 785 (owner: slightly more mist around them): the far harvester's own ground mist over their feet, and a thinner veil across them */
        else { const sp = smooth(5, 320, t), q = 1 - smooth(480, 820, t), ear = mix(tone(.12), [92, 78, 62], .3);      /* the dust skirt rolling out along the ground, more to the left with the wind */
          soft(bx - 30 * sp * z, A.by0 - 8 * z, w * (.28 + .36 * sp), (26 + 14 * sp) * z, ear, .55 * q);
          soft(bx - 60 * sp * z, A.by0 - (40 + 16 * sp) * z, w * (.42 + .5 * sp), (32 + 22 * sp) * z, mix(tone(.4), [196, 190, 172], .3), .24 * q * (1 - .5 * age)); }
        if (t > 220 && !b.far) for (let i = 0; i < 3; i++) { const u = clamp((t - 220 - 40 * i) / 560); if (u <= 0) continue;      /* the code smoke carrying on: three soft puffs rising and leaning left, growing and thinning */
          const px = bx + (-40 + 40 * i - 160 * u) * z, py = A.by0 - (220 + 60 * i + 260 * u) * z, r = (150 + 60 * i + 220 * u) * z, al = .42 * Math.sin(Math.PI * u) * (1 - .25 * i);
          soft(px, py, r, r * .7, mix(DARK, tone(.35), .45), al); }
      } else {
        if (b.far || t >= 480) continue; ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const put = (f, al) => { if (f < 0 || f >= N || al <= .01) return; ctx.globalAlpha = al; const [im, sx, sy, sw, sh] = boomPic(f, 1); ctx.drawImage(im, sx, sy, sw, sh, x0, y0, w, h); };
        put(f0, (1 - fr) * out); put(f0 + 1, fr * out);      /* the fire and the flash: light, ADDED */
        if (fire > .01) { const W = w / 2, H = h / 2, bw = Math.ceil(W / 6), bh = Math.ceil(H / 6); if (!BOOM.bl) BOOM.bl = mk(bw + 4, bh + 4); if (BOOM.bl.width < bw || BOOM.bl.height < bh) { BOOM.bl.width = bw + 4; BOOM.bl.height = bh + 4; } const bk = BOOM.bl.getContext('2d');      /* the fire's bloom, scattered by the smoke and air */
          bk.globalCompositeOperation = 'source-over'; bk.globalAlpha = 1; bk.clearRect(0, 0, BOOM.bl.width, BOOM.bl.height); { const [im, sx, sy, sw, sh] = boomPic(f0, 1); bk.drawImage(im, sx, sy, sw, sh, 0, 0, bw, bh); }
          ctx.globalAlpha = .5 * out * fire * smooth(6, 40, t); ctx.drawImage(BOOM.bl, 0, 0, bw, bh, x0 - w * .06, y0 - h * .04, w * 1.12, h * 1.08); }
        const lg = Math.max(1 - smooth(2, 26, t), .32 * fire * flick); if (lg > .01) { const r = 560 * z, gy = A.by0 - 20 * z, g = ctx.createRadialGradient(A.bx0, 0, 0, A.bx0, 0, r); g.addColorStop(0, css([255, 214, 168], .3 * lg)); g.addColorStop(.4, css([250, 206, 164], .1 * lg)); g.addColorStop(1, css([250, 200, 160], 0));      /* its light on the field, the tree and him, held while the fire burns */
          ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.translate(0, gy); ctx.scale(1, .5); ctx.fillRect(A.bx0 - r, -r, 2 * r, 2 * r); }
        ctx.restore(); ctx.globalAlpha = 1; } } }
  function drawFieldDrones(ctx, X, Y, z) {
    if (!FLD) return; const L = [], gy = Y(0) - 8 * z;
    if (FLD.atk && !FLD.atk.done && !FLD.atk.boom) L.push([FLD.atk, false]);
    if (FLD.pass) L.push([FLD.pass, false]);
    for (const [D, down] of L) { const x = X(D.x), y = Y(D.y), caught = D === FLD.atk && (D.swing || D.fall), a = .6 * (1 - smooth(700, 1300, Math.abs(D.x - C2.x)));      /* build 343: they come in from the right now */
      if (caught) trailDraw(ctx, D.tr, X, Y, null, null, lineCol(), .6, 1.1);
      if (x < -80 || x > VW + 80) { if (!caught) trailDraw(ctx, D.tr, X, Y, null, null, lineCol(), a, Math.max(.8, 1.1 * z)); continue; }
      const tilt = D.swing ? D.swing.a * .6 : D.fall ? Math.min(1.2, (D.t || 0) * .01) : D.rot || 0;      // build 287: its lean is its flight (quadFly)
      const patrol = (D === FLD.atk && D.over && !D.go && !D.boom) || (D === FLD.pass && D.cloudy && D.ph === 'sweep'), cvT = patrol ? smooth(.3, .7, .5 + .5 * Math.sin(D.x * .0046 + G.t * .0016 + 1.1)) : 1;      // build 703: on its patrol it goes in and out of the clouds, and keeps its distance (smaller)
      D.cv = (D.cv == null ? 1 : D.cv) + (cvT - (D.cv == null ? 1 : D.cv)) * .05; D.dk = (D.dk == null ? 1 : D.dk) + ((patrol ? .8 : 1) - (D.dk == null ? 1 : D.dk)) * .04;
      ctx.save(); ctx.globalAlpha *= D.cv;
      const [ex, ey] = quad(ctx, x, y, z * FIRST_DK * D.dk, tilt, tone(.18 + .25 * look.mist), down, D.ph === 'lock' || D.ph === 'dive', caught ? 1 : ldir(D)); ctx.restore();
      if (caught) { const P = SNAG_PT(), px = X(P.x), py = Y(P.y);      // caught: from the spool up over the fork (the rest of its line hangs from there and lies back along its way)
        ctx.save(); ctx.strokeStyle = lineCol(); ctx.globalAlpha = .6; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.quadraticCurveTo((ex + px) / 2 + 6, Math.max(ey, py) + 10, px, py); ctx.stroke(); ctx.restore(); }
      else trailDraw(ctx, D.tr, X, Y, ex, ey, lineCol(), a * D.cv, Math.max(.8, 1.1 * z)); }
    drawBlasts(ctx, X, Y, z, 1);      // build 466: the strike's fire and light (its smoke is drawn inside the field's layers, pass 0)
    // his three lights, steady at the top of the picture while the drones are about; one flies up and goes out at each blast beside him
    const show = FLD.atk && FLD.atk.done && C2.x > COVERS[0].x - 400 && C2.x < FD_END + 150;
    if (show || FLD.rs) { const sx = i => VW / 2 + (i - 1) * 24, sy = 24;
      for (let i = 0; i < LIVES; i++) { const on = i < FLD.lives || (FLD.lost && i === FLD.lives);
        if (on && !(FLD.lost && i === FLD.lives)) mote(ctx, sx(i), sy, 3, .95); else { ctx.strokeStyle = css(LIGHT, .35); ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(sx(i), sy, 3.5, 0, 7); ctx.stroke(); } }
      if (FLD.lost) { const u = smooth(0, 1, FLD.lost.t / 40), fx = lerp(X(FLD.lost.x), sx(FLD.lives), u), fy = lerp(Y(FLD.lost.y), sy, u) - 60 * Math.sin(Math.PI * u); mote(ctx, fx, fy, 3, 1 - smooth(.85, 1, u)); } }
    // three out: the picture goes dark, and comes back with him at the last cover
    if (FLD.rs) { const t = FLD.rs.t, a = t < 70 ? smooth(0, 60, t) : 1 - smooth(80, 140, t); ctx.fillStyle = css(DARK, a); ctx.fillRect(0, 0, VW, VH); }
    { const P0 = FLD.pose, kn = P0 && P0.k === 'knock' ? (KNOCKP.length - 1 - KNOCK0) * 5 : 0;      /* build 486: knocked down, the picture darkens as he lands, holds a second, and lifts as he comes to */
      const a = !P0 ? 0 : P0.k === 'knock' ? .9 * smooth(kn - 40, kn, P0.t) : P0.k === 'out' ? .9 : P0.k === 'wake' ? .9 * (1 - smooth(0, 60, P0.t)) : 0;
      if (a > .01 && !FLD.rs) { ctx.fillStyle = css(DARK, a); ctx.fillRect(0, 0, VW, VH); } }
  }
  // CABLES READY BEFORE THEY ARE SEEN (build 321, owner: "calculate when first cable comes into view so its already generated and doesn't
  // flash in out of nowhere"): the fibre caught over each machine, tree and bush (drapes()) used to be worked out the first time it was
  // drawn, reading its whole picture as it came on screen (the near harvester's is 3600 px); now one is worked out each tick from the
  // level's start until all are ready
  function warmDrapes() { const L = []; if (NMECH) L.push([NMECH, 71]); for (const m of (typeof MECHS !== 'undefined' && MECHS) || []) if (m.b) L.push([m.b, m.x & 255]);
    for (const g of GHOSTS || []) { if (g.d) L.push([g.d, 7]); if (g.b) L.push([g.b, (g.x & 255) + 3]); } SHRUBS.forEach((h, i) => L.push([h.b, 300 + i]));
    for (const [b, sd] of L) if (b && b.c && !b.fib) { if (sd >= 300) drapes(b, sd, 3, 0); else drapes(b, sd); return; } }
  function update() {
    warmDrapes();
    if (!loadingW && (ph !== 'plain' || C2.x > COVERS.find(q => q.kind === 'barn').x)) waterLoad(); if (loadingW && !loadingW2 && ph !== 'plain') waterLoad2(); haulTrim(); if (ph !== 'plain' && ph !== 'fall') fieldFree(); fieldsBehind();      /* build 650: on a jump straight to the ride, the turn clip too */      // build 607: memory (waterLoad, fieldFree)
    /* build 783 (owner: "transitions need to be gradual ... as he swims right it should become more like boat comes slowly ... make sure effects don't switch but one slowly moves to the other"): ONE share, how far he has swum (0 where he comes up, 1 where he sticks), carries the water, the grey, the mire's patches, the sky's dark and the light's path from the first look to the boat's */
    { const sp = ph === 'plain' || ph === 'fall' || ph === 'pli' ? 0 : ph === 'wade' ? smooth(WADE0, STUCK_X, C2.x) : 1; SWP += clamp(sp - SWP, -.02, .0035); HOL += ((['fall', 'pli', 'wade', 'stuck', 'help'].includes(ph) && !lift ? 1 : 0) - HOL) * .02; }
    const NW = ph === 'plain' ? smooth(-2100, -1450, C2.x) : 1;      /* build 791 (owner: "when he's approaching and then running into water the water has that old gray look initially"): the swim's water is there already as the shore comes into sight, by his place, not from the moment he is in */
    ONEW += (NW - ONEW) * .03;      /* build 784: the two waters, beyond him and before him, made one (see ONE WATER) */
    { if (GLX == null) GLX = cam.cx * cam.z; else if (!['help', 'drawn', 'ferry', 'look', 'hist', 'onway', 'on'].includes(ph)) GLX += (cam.cx - GLC) * cam.z; GLC = cam.cx; }      /* build 793 (owner: "that white ripple should be tied to boat and not move when camera moves"): the small lights on the water are the sky's light toward us, so from the boat on they keep their place in the picture; in the swim they slide by as before. The dark streaks still pass */
    PMA += ((['stuck', 'help', 'drawn'].includes(ph) || (ph === 'ferry' && ferryT < 160) ? 0 : 1) - PMA) * .02;      /* build 808: nor while he stands and sits in the boat before it sets off (one crossed there and paled him, the hull and his reflection) */      /* build 782 (owner: the fog behind seems to move when the boat shows up, on the direct link into the water): the two passing banks of mist (build 306) run on the game's own clock, and that link always lands at the same tick, so one always crossed as the boat came; none crosses during the rescue */
    { const b = ['help', 'drawn', 'ferry', 'look', 'hist'].includes(ph) && help ? 1 : ['plain', 'on', 'onway'].includes(ph) ? 0 : .85 * SWP; HWA += (b - HWA) * (['onway', 'on'].includes(ph) ? .006 : .02); }      /* the boat scene's light and far mist: nearly all there by the time he sticks, the last of it with the boat */
    { const f = ph === 'plain' ? NW : ['fall', 'pli', 'wade', 'stuck'].includes(ph) || (ph === 'help' && !help) ? 1 - .9 * SWP : 0; FWA += (f - FWA) * (f > FWA ? .018 : .015); }      /* build 781: one eased share (0 to 1) for the swim's extra water (grey far rows, front patches, wash, swells, glints), so it fades out about a second after the boat comes instead of switching off with the phase */
    gloom += (gloomTo - gloom) * .02; if (C2.sd != null) C2.sd = NEWP() ? Math.max(0, C2.sd - .4) : C2.sd + .4; for (const pr of prints) pr.t++; C2.faceA = clamp((C2.faceA ?? 1) + (C2.face - (C2.faceA ?? 1)) * .06, -1, 1);
    if (WY2) wyTick(); const want = WY2 && ph !== 'wade' ? wyWant() || !!(ph === 'plain' && FLD && FLD.autoWalk && !FLD.pose && !C2.hg) : (G.state === 'play' && WY.rock !== 'rest' && (keys.r || held() || (WY2 && wyWant()))) || !!(ph === 'plain' && FLD && FLD.autoWalk && !FLD.pose && !C2.hg);      // build 556: he walks to the burning tree by himself
    fStep();
    // (5) how high the mud has reached on him, above his feet (it stays when he rises, and dries off very slowly)
    if (['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help'].includes(ph) && !lift) C2.D = Math.max(C2.D || 0, C2.y);
    else if (ph === 'drawn' || ph === 'ferry' || ph === 'hist' || ph === 'look' || ph === 'onway' || ph === 'on') C2.D = Math.max(48, (C2.D || 0) - .008);
    // A QUICK TURN (build 365, owner: "it'd be nice for help turning to be a quick turn and go instead of drawn out slow turn
    // with feet walking look ... much prefer a pivot on one foot or something quick ... christian also turns slow"): his
    // turn video is played through in TURN_TICKS ticks (under a second), eased in and out, instead of at its own speed
    // (over three seconds, the feet stepping round); the owner's own exception to "every clip at its own speed"
    if (C2.tv) { C2.tv.p = Math.min(1, (C2.tv.p || 0) + 1 / TURN_TICKS); const e = C2.tv.p * C2.tv.p * (3 - 2 * C2.tv.p), N1 = TURN.length - 1;
      C2.tv.t = C2.tv.d > 0 ? e * N1 : (1 - e) * N1;
      if (C2.tv.p >= 1 || (ph === 'on' && want)) { C2.face = C2.faceA = C2.tv.d; C2.tv = null; } }
    if (C2.pt) { C2.pt.t += C2.pt.b ? TBK_V : PT_SP; if (C2.pt.t >= (C2.pt.b ? C2.pt.e : PTN.length - 1)) { C2.face = C2.faceA = C2.pt.d; C2.pt = null; } }
    // --- Christian ---
    if (ph === 'plain' || ph === 'on') {
      // stop points for the words (owner, build 106; as in Level 1): while the storyteller or the two of them are still
      // speaking, he cannot reach the next place where new words begin (so nothing is cut off by the fall, or said late)
      let v = want ? MAXV : 0;
      const fLock = ph === 'plain' && fieldsTick(want); if (fLock) v = 0;
      // build 345 (owner: "as we run up to water, game takes over run (so he can't stop) and drone appears and that sequence becomes automated"):
      // once the drone game is behind him (about 3 m short of the water, no drone on him, not lying flat), he runs on by himself, the last drone
      // comes in from the right low over him, and he runs straight into the flood; no stop at the edge
      if (ph === 'plain' && !nearSaid && FLD && FLD.atk && FLD.atk.done && C2.x >= FD_END && G.t > (FLD.upGrace || 0) && !(FLD.pass && (FLD.pass.ph === 'lock' || FLD.pass.ph === 'dive')) && !FLD.pose && !FLD.rs && G.state === 'play' && NEWR()) {      /* a drone still sweeping over flies on past (it no longer aims here) */
        nearSaid = true; G.state = 'auto'; road = 'hurry'; roadT = -1; C2.frun = false; C2.run = true; C2.ra = C2.ra || 3; C2.sd = null; C2.sp = null; v = 0;
        if (FLD.pass) { drone = FLD.pass; drone.ph = 'chase'; drone.t = 0; FLD.pass = null; } else drone = { x: C2.x + 1100, y: -565, ph: 'chase', t: 0 };      /* one drone: one already over the fields turns on him */ clearHint('walk'); clearHint('cover'); clearHint('dive'); }
      // build 283 (owner: "Ok he should be running"): in the drone fields he RUNS while the child holds (the run pack); let go and he stands
      { const inF = ph === 'plain' && FLD && FLD.atk && FLD.atk.done && C2.x > COVERS[0].x - 600 && C2.x < ROAD_STOP - 60 && !C2.run && !FLD.autoWalk; if (FLD && FLD.autoRun > 0) FLD.autoRun--;      // build 324 (owner: "he should be able to run to slough"): he runs on past the drone fields to the water's edge
        if (WY2 && (WY.fork || WY.hide || inDitch())) FLD.autoRun = 0;
        if (inF && !(WY2 && inDitch()) && (want || FLD.autoRun > 0) && !fLock && !FLD.noRun && (!heldBack() || C2.face === -1)) { if (!C2.frun) { C2.frun = true; C2.ra = 3; } }
        else if (C2.frun) { C2.frun = false; C2.sd = 0; C2.sp = null; C2.stand = 1; } }
      if (ph === 'plain' && C2.frun) v = PR_META.vpx * CHR_K * .4;
      if (ph === 'plain' && C2.run) v = PR_META.vpx * CHR_K * .4;
      if (v && ph === 'plain' && saying()) { const nx = Math.min(...openAt().filter((x, i) => !capsSaid.has(i)), nearSaid ? Infinity : ROAD_STOP, FALL_X); if (C2.x + v >= nx - 1) v = 0; }
      if (v && ph === 'plain' && !nearSaid && C2.x + v >= ROAD_STOP) v = 0;      // build 98: he stops at the water's edge for scene 2
      if (v && WY2 && inDitch()) v = DI.v;
      if (v && ph === 'plain' && road === 'hurry') v *= 1.4;      // "Hurry. Straight across."
      // STOPPING AS IN LEVEL 1 (owner, build 114: the dissolve into standing "is jerky"): letting go, he finishes his
      // stride to walk frame 28 or 1, where his own stopping video joins (STD from 0, or from STAND_FROM_1), and that video
      // plays on into his quiet breathing; holding again starts the walk from frame 1. No dissolve. (C2.sd = the standing
      // video's clock, null while walking.)
      // build 55, the 2100 pilgrim as in Level 1: letting go, he walks on to loop frame PST_JOIN, then his start plays backwards
      // into his standing picture (C2.sd 13 -> 0); setting off, it plays forwards with the distance walked (C2.sp) and joins the loop
      const nw = NEWP(), WS = wkSet(), WM = wkMeta();
      const fr0 = ((Math.floor(C2.anim) % WS.length) + WS.length) % WS.length;
      if (nw) {
        if (v) { if (C2.sd != null) { C2.sp = C2.sd; C2.sd = null; } }
        else if (C2.sd == null) { if (C2.sp != null || fr0 === PST_JOIN) { C2.sd = C2.sp ?? PST_END; C2.sp = null; } else v = MAXV; }
      } else {
        if (v) { if (C2.sd != null) { C2.sd = null; C2.anim = 1; } }
        else if (C2.sd == null) { if (fr0 === 28 || fr0 === 1 || !STD.length) C2.sd = fr0 === 28 ? 0 : STAND_FROM_1; else v = MAXV; }
      }
      const bkHold = ph === 'plain' && FLD && FLD.atk && FLD.atk.done && (heldBack() ? (C2.face !== -1 || C2.x <= (FLD.lastCover != null ? FLD.lastCover : C2.x)) : C2.face === -1);      /* build 759 (owner: "moving backwards should always be a run"): going back he runs, and his feet stand still while he turns or waits at the last cover */
      if (C2.run || C2.frun) { C2.sd = null; C2.sp = null; C2.ra = (C2.ra || 0) + (bkHold ? 0 : v) / (PR_META.vpx * CHR_K); }
      if (C2.hg) { v = 0; C2.frun = false; C2.run = false; }      // build 510: still while he faces the burning tree
      let dirv = 1;
      if (ph === 'plain' && FLD && FLD.atk && FLD.atk.done && !C2.hg && !C2.run && !fLock && G.state === 'play' && !FLD.pose && !FLD.lock) {      /* build 753 (owner: "is it possible to let pilgrim move backward in the drone scene, maybe just to the last hiding place, no further"): the left arrow, or a hold on the left edge of the picture, turns him and walks him back as far as the last cover he reached, no further; forward again turns him round */
        const back = heldBack(), lim = FLD.lastCover != null ? FLD.lastCover : C2.x;
        if (back) { if (C2.face !== -1) { if (!C2.pt) turnC(-1); v = 0; } else if (C2.x <= lim) v = 0; else dirv = -1; }
        else if (C2.face === -1 && want) { if (!C2.pt) turnC(1); v = 0; } }
      if (C2.pt && ph === 'plain') v = 0;
      C2.x += v * dirv;
      if (nw && C2.sp != null) { C2.sp += v / PW_STEP; if (C2.sp >= PST_END) { C2.anim = PST_JOIN + (C2.sp - PST_END); C2.sp = null; } }
      else C2.anim = stepAnim(C2.anim, v, wkStep(), WM);
      C2.y = standY(C2.x) + 4 + (inBoat(C2.x) ? 0 : MUDDY(C2.x)) + (WY2 ? low() : 0);
      C2.stand = C2.sd != null ? 1 : 0;
      // faint wet footprints in the soft ground near the bog (owner's idea, build 114: "mud prints or feet sinking slightly")
      const fr1 = ((Math.floor(C2.anim) % WS.length) + WS.length) % WS.length;
      // build 492: his steps on the grass of the plain and of the far side
      if (v && fr1 !== fr0 && WM.rest.includes(fr1) && audio()) { if (typeof stepOn === 'function') stepOn('grass', 1, .6); else sfx.step(false, .6); }
      if (ph === 'plain' && v && fr1 !== fr0 && WM.rest.includes(fr1) && C2.x > -1700) prints.push({ x: C2.x + 8 + (fr1 === WM.rest[0] ? 0 : 5), t: 0 });
      if (ph === 'plain') {
        openAt().forEach((x, i) => { if (C2.x > x && !capsSaid.has(i)) { capsSaid.add(i); caption(OPEN_SETS[i][1]); } });
        // BUILD 98, SCENE 2: at the water's edge he stops; the road runs on under the flood, the posts out across it; a drone's hum
        // comes up behind them over the fields; then choice 1 (roadTick)
        if (!nearSaid && C2.x >= ROAD_STOP - MAXV - 1 && !saying() && G.state === 'play' && C2.sd != null && NEWR()) { nearSaid = true; G.state = 'auto'; const nl = alone ? NEAR_ALONE : NEAR_WITH, goOn = () => { G.state = 'auto'; roadT = 0; drone = { x: C2.x + 900, y: -340, ph: 'chase', t: 0 }; }; if (nl.length) talk(nl, goOn); else goOn(); }
        if (C2.x >= FALL_X) { C2.run = false; C2.stand = 0; C2.sd = null; C2.sp = null; ph = 'fall'; G.state = 'auto'; G.capQ.length = 0; C2.fallT = 0; C2.fy = C2.y; sfxS.fall(); clearHint('walk'); splash(C2.x, 13, 1.15); if (pli) splash(pli.x, 11, 1.1); for (const fx of [C2.x, pli ? pli.x : null]) if (fx != null) { fPush(fx, -3, 9); fPush(fx - 20, 2.4, 8); fPush(fx + 20, 2.4, 8); } }
        if (!G.walked && G.t > 400 && C2.x < START + 20) { G.walked = true; if (!WY2) hint('walk', 'Hold to walk.'); }
        if (want) clearHint('walk');
      } else {
        C2.stand = nw ? (C2.sd != null ? 1 : 0) : clamp(C2.stand + (want ? -.08 : .04));      // build 55: the new pilgrim stops and sets off by his own frames, no dissolve
        if (C2.x > END_X - 340) C2.alpha = 1 - smooth(END_X - 340, END_X, C2.x);      /* build 784 (owner: "as he walks at end make him not fade quite so quickly"): he goes 250 further and fades over 340, twice as long, softly; the mist he walks into stands back with him */      // build 124: he lasts until he is well into the mist, which hides him first
        if (C2.x >= END_X && G.state === 'play') finish();
      }
    }
    if ((ph === 'fall' || ph === 'pli') && C2.fallT < 340) {
      C2.fallT++; const top = smooth(0, 40, C2.fallT), topP = smooth(4, 44, C2.fallT);
      if (C2.fallT > 44 && C2.fallT < 100) C2.x += C2.face * .62; if (C2.fallT > 55 && C2.fallT < 116) { const g = q => 64 * smooth(56, 114, q); C2.x += C2.face * (g(C2.fallT) - g(C2.fallT - 1)); }      /* build 784 (owner: he should come up a couple more feet to the right): two feet more (64 units), softly, once he is under and as he rises */      /* build 749: under the water he carries on a little way, about two feet (62 units) */
      C2.sink = C_SINK * sunk(C2.fallT); C2.y = lerp(C2.fy ?? bankY(FALL_X) + 4, C2.sink, top);
      // build 347 (owner: "his descent/fall into water can be made smooth as it's essentially an animation from run to when he starts swimming"):
      // he carries his running speed into the water and it dies away there (was: a dead stop, then a slow glide), his run going on, slowing
      // with him, until the swim takes over under the splash
      { const D = WADE0 - FALL_X, v0 = PR_META.vpx * CHR_K * .4 * 1.4, nx = FALL_X + D * (1 - Math.exp(-C2.fallT * v0 / D)); if (C2.fallT < 46) C2.ra = (C2.ra || 0) + Math.max(0, nx - C2.x) / (PR_META.vpx * CHR_K) * 1.6; C2.x = Math.max(C2.x, nx); }
      if (pli && (pli.mode !== 'climb' || pli.wal)) { pli.sink = PLI_SINK * sunk(C2.fallT - 4); pli.sy = lerp(pli.fy ?? bankY(pli.wx ?? pli.x) + 4, pli.sink, topP); if (pli.mode !== 'climb') pli.y = pli.sy; }
      // THEY WALLOW (build 119; the book, {29}: "they wallowed for a time"; owner: "can we [have] some flailing from both?
      // the in water action seems a little stale"): from the fall on, Christian heaves in his wading loop and Pliable in
      // the opening of his climbing video, played back and forth, with rings and a slosh; each is nearly still while one
      // of them speaks. Pliable faces Christian until his angry speech, then turns toward his own side.
      if (pli && pli.mode === 'in' && PLIC.length && C2.fallT >= 24) { pli.mode = 'climb'; pli.wal = true; pli.wk = 0; pli.fa = 1; pli.wx = pli.x; pli.wf = Math.floor(pli.anim) % (PLI.length || 1); }
    }
    // DEEP IN THE MIRE (build 260, owner: "He doesn't sink enough in the slough - when he reaches toward help, animation has
    // to jump to put him at right level. I want Christian pretty far down"): the wading and stuck pictures are drawn MD units
    // deeper than their own mud line (C2.md): MD_IN where they fall in, going down as he wades to MD_FAR by the far bank,
    // which is exactly where the lift's first picture has him (shoulder-deep; measured by matching the stuck video's
    // high-arm frame REACH_F to the lift's frame 0), so the grip and lift follow on with no jump
    { const p = clamp((C2.x - WADE0) / (STUCK_X - WADE0)), to = ph === 'wade' ? lerp(MD_IN, MD_FAR, smooth(0, .9, p)) : ph === 'stuck' || ph === 'help' ? MD_FAR : MD_IN;
      C2.md = C2.md == null ? to : C2.md + (to - C2.md) * .04; }
    const calm = !!(SPK && SPK.who !== N);      // one of the two is speaking: they hold nearly still
    // build 76: his strokes against the current, at the video's own pace (slower while someone speaks or Help talks to him)
    // TREADING WATER (build 306, owner: "no swimming arms when user is not moving pilgrim, treading water arms would be better"): let go while
    // swimming, or stuck, or waiting for the boat, and once his stroke comes round to its arms-down frames he sculls gently there (frames
    // 23 to 31, back and forth, C2.trF); held on again, the stroke goes on from where he is. The reach leaves from frame 28, inside it.
    if (['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help'].includes(ph)) { const L = SWIM.length || 1, fi = ((Math.floor(C2.sw || 0) % L) + L) % L, tread = SWIM.ready && ((ph === 'wade' && !want) || ph === 'stuck' || (ph === 'help' && C2.rf == null));
      if (C2.tr) { if (!tread) { C2.sw = C2.trF; C2.tr = false; } else { C2.tp += .042; C2.trF = 27 + 4 * Math.sin(C2.tp); } }
      else { C2.sw = (C2.sw || 0) + (calm || ph === 'help' ? .24 : .4) * (ph === 'wade' ? tireK() : 1); if (tread && fi >= 23 && fi <= 31) { C2.tr = true; C2.tp = Math.asin(clamp((fi - 27) / 4, -1, 1)); C2.trF = fi; } } }
    // build 121 (owner: "struggling feels a bit repetitive"): they struggle in bursts with a breath between, each at his own
    // changing pace (burst(k): 0 resting .. 1 heaving), so no two heaves fall alike; drops fly while they heave
    const burst = k => smooth(.3, .7, .5 + .5 * Math.sin(G.t / (52 + 9 * k) + 2.2 * Math.sin(G.t / (131 + 17 * k) + k)));
    if (['fall', 'pli', 'backtalk'].includes(ph)) { const b = burst(1); waStep(calm ? .06 : .07 + .13 * b); }      // (build 143: the mud's answer comes from his pictures: see sense())
    if (ph === 'fall') {
      if (C2.fallT === 26 || C2.fallT === 34) { splash(C2.x + C2.face * 20, 9, 1.2); rings.push({ x: C2.x + C2.face * 20, y: 0, t: 0, k: 1.5 }); }
      if (C2.fallT === 8 || C2.fallT === 14) { rings.push({ x: C2.x, y: 0, t: 0, k: 1.3 }); if (pli) rings.push({ x: pli.x, y: 0, t: 0, k: 1.1 }); }
      if (C2.fallT === 120) { ph = 'pli'; heave(-1); { const go = () => { if (pli) { pli.mode = 'climb'; pli.wal = false; pli.turn = 1; } pliGo = 1; }; if (alone) { G.state = 'play'; go(); } else talk(FALL, go); } }
    } else if (ph === 'pli' && pliGo) {
      // build 368, STORY MOVES (owner: "less game and more intentional story building moves"): (D) the choice waits until
      // Pliable has climbed out and gone into the mist; Christian is seen alone in the bog first (the camera comes in on him)
      pliGo++; if ((!pli || pli.alpha < .25 || pliGo > 900) && G.state === 'play' && !saying()) { pliGo = 0; note(55, .04, 3); wadeOn(); caption(ALONE_ON); }      // build 332 (review): no "Go back / Swim on" choice; he says his own line and swims on; build 684 (owner: "i think we should remove the go back"): the choice and its whole walk back are gone
    } else if (ph === 'wade') {
      // build 120 (owner: "can we make christian move across possibly happen quicker? it's a bit of a slog"): he makes more
      // ground with each heave (.55 a tick, was .32: about 14 s of holding, was 24); the tune still has a note for each footfall
      const p = clamp((C2.x - WADE0) / (STUCK_X - WADE0)), v = want && !C2.tv ? lerp(SWIM_V0, SWIM_V1, smooth(0, 1, p)) * (NEWR() ? 1.35 : 1) : 0;      // build 406 (owner: "draw out his movement across slough a tad"): .58 a tick slowing to .42 by the far bank (was .7 all the way), as the going gets heavier      // (build 183: DEEP 8, was 22: more of him shows at the far bank, head, shoulders and chest; owner: "show a bit more of Christian at the far bank")
      const dv = (C2.dip ? .55 : 1) * v * (WY2 ? (WY.rested ? 1 : tireK()) * (WY.wet && !WY.rested ? .84 : 1) : tireK()); C2.x = Math.min(STUCK_X, C2.x + dv); if (!C2.tv) C2.face = 1;
      waStep(v ? .2 : .08);
      if (v) { C2.anim += v / CHR_STEP * 3; footfall(); } else C2.anim = stepAnim(C2.anim, 0, CHR_STEP, CHR_META);
      // build 114 (owner: "make christian sink even further as he moves from one end of pond to other (till just head is
      // barely above water)"): deeper and deeper as he wades (DEEP below where he fell in, by the far bank only his head
      // shows); reaching up for Help's hand he heaves back up to where the grip needs him (see drawChr, 'help')
      C2.y = C_SINK + (SINK + DEEP - C_SINK) * smooth(0, .9, p);
      // build 634 (owner chose "he tires in the swim"): near the far side he slips under once, the water closing over his head, and comes up
      // again with a splash, then swims on more slowly (tireK); the strokes have been slowing since half way
      // (build 789: he no longer bobs on the way across; he starts as he says his pack is dragging him down, see 'help')
      if (p > .1 && !struggleSaid && quiet(90)) { struggleSaid = true; caption(STRUGGLE); }      // build 411
      if (p > .38 && struggleSaid && !fearsSaid && quiet(110)) { fearsSaid = true; caption(FEARS); fearT2 = 0; }      // build 380: only after a quiet breath since the last line
      if (p > .78 && fearsSaid && !stillSaid && fearT2 > 300 && quiet(110)) { stillSaid = true; caption(STILL); }      // build 411: as the dark grows
      if (--fearT <= 0) { fearT = 260 + Math.random() * 260; sfxS.fear(); }
      if (G.state === 'play' && !want && G.cap <= 0 && !G.capQ.length && G.t % 600 === 300) hint('wade', 'Hold to swim on.');
      if (want) clearHint('wade');
      if (C2.x >= STUCK_X) { ph = 'stuck'; strain = 0; slipT = 0; obLoad(); heronLoad(); }      /* build 650: the turn clip again (let go when the fields were), for his turns on the boat and the far bank */
    } else if (ph === 'stuck') {
      // (build 119: Help walks in while the storyteller says he came; he speaks when he has come)
      // THE HEART OF THE LEVEL: he cannot get out alone. Holding does nothing but strain; he slips back; then Help comes.
      slipT++;
      waStep(want ? .2 : .07);
      if (want) { strain++; C2.anim += .5; if (strain % 95 === 1) sfxS.strain(); }      // build 491: a heave about every 1.6 s (recorded, so spaced wider than the old hiss)
      C2.x = STUCK_X - 4 * Math.max(0, Math.sin(slipT / 50)) * smooth(60, 160, slipT);
      if (!fearsSaid && quiet(110)) { fearsSaid = true; struggleSaid = true; caption(FEARS); fearT2 = 0; }
      if (fearsSaid && !stillSaid && fearT2 > 300 && quiet(110)) { stillSaid = true; caption(STILL); }      // build 411
      // build 380: the storyteller waits until the drums have played and the dark has begun to lift, then a quiet breath
      // build 828 (owner: "we click swim but he doesn't move - maybe skip that part and move straight to bobbing - feels slow"): no straining on the spot any more (2 s of holding, near 4 s of waiting): the tick he can go no further he says his line and begins to bob
      if (G.state === 'play' && !saying()) { fearsSaid = struggleSaid = stillSaid = true; if (fearT2 < 0) fearT2 = 0; clearHint('wade'); ph = 'help'; C2.x = STUCK_X; C2.dragT = 1; C2.underAt = 0; talk(STUCK, () => { C2.underAt = G.t + Math.max(0, 250 - C2.dragT); helpWaitT = C2.underAt + 255; }); }      // build 337 (owner: "can boatman not show right away after pilgrim gets stuck... a few beats of waiting first"): about 3 s alone first
    } else if (ph === 'help') {
      // build 789 (owner: "he should start to bob when he says pack is dragging him down and then go under a beat and back up before boatman shows up"): lower and lower with each bob while he speaks, then right under for about a second, and up again before the boat
      // build 791 (owner: "the bobs need to be much slower"): one bob in about three and a half seconds (was 1.7), then down over a second and a half, under for a beat, and up as slowly
      { const dT = C2.dragT || 0, uT = C2.underAt && G.t > C2.underAt ? G.t - C2.underAt : 0; let b = 0; if (dT && !help) { C2.dragT++; b = (4 + 6 * smooth(0, 200, dT)) * (1 - Math.cos(dT * .03)) * (1 - smooth(10, 90, uT)); }
        if (uT && uT < 400) { if (uT === 74 || uT === 150) { rings.push({ x: C2.x, y: 0, t: 0, k: 1.2 }); if (audio()) sfxS.wade(); } b = Math.max(b, (WY2 && WY.rested ? 16 : 50) * smooth(0, 100, uT) * (1 - smooth(110, 225, uT))); }
        C2.bob = b < .05 && !C2.bob ? 0 : (C2.bob || 0) + (b - (C2.bob || 0)) * .15; }
      if (!help && helpWaitT && G.t >= helpWaitT && W2) { helpWaitT = 0; help = { a: 0, t: 0, w: 0, bt: 0 }; boatOff = BOAT_IN; helpSayT = G.t + 75; }
      if (help && C2.reach < 1) C2.reach = Math.min(1, C2.reach + .05);
      // build 121 (owner: "help should rush in a little fast (like he knows it's [an emergency] - not run but quick nonetheless)
      // and kneel right away ... maybe Christian raises arm right before help gets there?"): he comes at half as fast again
      // as his video walks (.3 a tick), goes straight down on one knee at the edge (mv to video frame 82: kneeling, his arm
      // still low) and asks his question from there; at "Give me your hand" he holds it out (mv.to 150). Christian sees
      // him coming, lifts his head and has his arm up as Help arrives (C2.rt, his own clock; the two used to share mv).
      // build 65: he comes by boat: out of the mist from the right, the motor cut part way, gliding to a stop beside him;
      // there he kneels in the bow (his video from standing, mv from 0) and the old order goes on
      if (help && help.w < HSEQ.length - 1) {
        help.bt = (help.bt || 0) + 1; const u = Math.min(1, help.bt / BOAT_T), o = MIR * BOAT_IN * (1 - .5 * smooth(0, 1, u) - .5 * (1 - Math.pow(1 - u, 2.4)));
        boatV = boatOff - o; boatOff = o; motorSet(1 - smooth(.42, .58, u));
        if (help.bt % 7 === 0 && u < .9) rings.push({ x: HX + boatOff + MIR * BOW + 6 * MIR, y: 0, t: 0, k: .5 + 1.4 * (1 - u) });
        if (u >= 1) { help.w = HSEQ.length - 1; boatOff = 0; C2.face = MIR; C2.faceA = MIR; if (RISE.ready && NEWR()) help.rise = WALKP.ready ? 0 : RISE_FROM; else mv = { t: 0, to: NEWR() ? KNEEL_DOWN : 82 }; } }
      else if (help && help.rise != null) { help.rise += .2; if (help.rise >= (WALKP.ready ? WALKP.length - 1 : RISE.length - 1)) { help.rise = null; if (WALKP.ready) { mv = { t: KNEEL_REACH, to: KNEEL_REACH }; help.xf = 0; } else mv = { t: 8, to: C2.handGo ? KNEEL_REACH : KNEEL_DOWN }; } }      // build 306: he stands and walks to the bow, at the video's pace
      else if (help && !mv && help.rise == null) mv = { t: 40, to: 82 };
      // build 287 (owner: "can christian not extend his hand, until it prompts him to take hand?"): he keeps struggling
      // while they talk and only lifts his head and arm once Help says "Give me your hand" (C2.handGo)
      // build 421 (owner: "Christian doesn't reach for help till help reaches for him"): he begins only once Help's hand is
      // most of the way out (mv.t 130 of 150), then reaches at the stuck video's own pace
      // build 451: while Help comes and talks he rises out of his heaving (the stuck video plays on, forward, at its own
      // pace, to frame 66: chest-deep, upright, his arms down, looking toward Help) and holds there, the body easing
      // between 66 and 72 as he breathes (C2.hf, C2.hb; his head moves too, see drawChr); once the child takes Help's
      // hand (C2.reachGo) the video plays on to REACH_F and the lift begins as his hand is up
      if (help && NEWR()) {
        // build 76: he swims on until the child takes Help's hand; then, when his stroke comes round to the frame the reach leaves from,
        // he lifts his arm to Help's (REACHN, at its video's pace), and the haul begins as their hands meet
        if (C2.reachGo && !lift) {
          if (C2.rf == null) { if (C2.tr ? Math.abs(C2.trF - SWIM_LEAVE) < .7 : ((Math.floor(C2.sw || 0) % SWIM.length) + SWIM.length) % SWIM.length === SWIM_LEAVE) { C2.rf = 0; C2.tr = false; } }
          else { C2.rf = Math.min(REACHN.length - 1, C2.rf + .3);      // build 306 (owner: "when click on helps... less waiting before getting hoisted up"): the reach half again its video's pace
 if (C2.rf >= REACHN.length - 1) liftGo(); }
        }
      } else if (help) {
        if (C2.hf == null) C2.hf = Math.min(58, C2.q || 6);
        if (!C2.reachGo) { if (C2.hf < 66) { C2.hf = Math.min(66, C2.hf + .2); C2.hb = 0; } else { C2.hb++; C2.hf = 69 - 3 * Math.cos(C2.hb * Math.PI * 2 / 360); } }
        else if (!lift) {
          if (C2.rq0 == null) C2.rq0 = C2.hf;
          C2.hf = Math.min(REACH_F, C2.hf + .2); C2.rt = Math.min(150, (C2.rt || 0) + .9);
          if (STUCKP.ready ? C2.hf >= REACH_F : C2.rt >= 150) liftGo();
        }
      }
      if (helpSayT && G.t >= helpSayT) { helpSayT = 0; talk(HELP.slice(0, 1), () => {}); }      // build 380: a breath between "could not get out" and "Then a man came"
      if (help && help.w >= HSEQ.length - 1 && !help.said && !helpSayT && G.state === 'play') { help.said = true; talk(HELP.slice(1), () => offer('why', ...WHY.map(w => w[1]))); }      /* build 700 (owner: "there's a gap between 'give me your hand' and christian taking it"): he said it while still sitting at the stern and the hand could not be taken until he had walked the boat and knelt; now he says it kneeling at the bow, his arm coming out with it */
      if (help && help.askHand && help.rise == null && mv && mv.t >= KNEEL_SAY && G.state === 'play' && !saying()) { help.askHand = false; talk(GIVE_HAND, () => {}); }
      if (lift && NEWR()) { lift.t = Math.min(HAUL_END, lift.t + (BOARD.ready ? BOARD_STEP : .2)); if (lift.t >= HAUL_END) { ph = 'drawn'; C2.done = 0; C2.x = HX + MIR * PIL_STAND_DX; C2.y = DECK; C2.D = 95; C2.face = MIR; C2.faceA = MIR; C2.stand = 1; C2.sd = 0; C2.rf = null; } }      // build 76: the haul, at its video's pace
      else if (lift) { lift.t = Math.min(236, lift.t + .4); if (lift.t >= 236) { ph = 'drawn'; C2.done = 0; C2.x = HX + (LIFT_CHR - META.lift.ax) * CHR_K; C2.y = DECK + 4; C2.D = (META.lift.ground - liftWet(LIFT.length - 1).r) * CHR_K; C2.face = 1; C2.faceA = 1; C2.stand = 1; C2.sd = QUIET[0]; } }
    } else if (ph === 'drawn') {
      // the lift's last picture dissolves into the two men standing apart, then he turns to look back
      C2.done = Math.min(1, C2.done + .03);
      // BUILD 106, the book's order ({32} then {35}): Help bids him go on his way first; only then is the dreamer told of
      // the steps, so he looks back and the lights settle on them after "Go on your way" (it was the other way round)
      // build 417: Help tells of the slough's history first (a memory of the labourers in the mire), then Christian looks back
      // as the lights find the steps (Help's line of the steps), then "Go on your way", and Help goes
      if (C2.done >= 1 && ph === 'drawn' && G.state === 'play' && !saying()) { ph = 'ferry'; ferryT = 0; ferryF = 0; ferryV = 0; }
    }
    if (C2.seat) { if (C2.seat.up == null) C2.seat.t++; else if (++C2.seat.up >= SUPP.length * SIT_TPF + SEAT_XF) C2.seat = null; }
    if (C2.seat && C2.seat.up === SUPP.length * SIT_TPF) C2.face = C2.faceA = -1;      // build 646 (owner: "the turn needs work (it just flips in instant)"): the stand-up clip faces the stern, so his standing picture under it does too; his turn to the bank after is his turning clip (turnC), no flip      // build 461: sitting, seated, standing
    if (help && help.give != null) { help.give++; if (help.give > WHIS.length * SIT_TPF * 2 + 150) help.give = null; }      // build 461: the whistle held out, held, and the arm back down
    if (wsnd && ph !== 'ferry') waterSet(0, help && !help.gone && ['look', 'hist', 'onway', 'on'].includes(ph) ? .45 : 0);      // build 448: the lapping goes on by the bank while the boat is there
    if (ph === 'ferry') {
      // build 65: the boat backs slowly to the far bank with the two of them standing in it (eased in and out), the motor low
      if (help && RISE.ready && NEWR() && (help.back ?? 0) < BACK_WALK + BACK_SIT) { help.back = (help.back ?? 0) + 1; if (help.back >= 30 && !help.seatSaid) { help.seatSaid = G.t; caption(SEATLINE); } } else { const want = G.state !== 'play' || keys.r || held() || ferryT >= FERRY_T - 260;      /* build 781: from the last stretch the boat glides in by itself */ ferryV += ((want ? 1 : 0) - ferryV) * (want ? .035 : .06); if (ferryV < .004) ferryV = 0; ferryF += ferryV; ferryT = Math.floor(ferryF); if (G.state === 'play' && ferryT < FERRY_T - 200 && ferryV === 0 && G.t > (help.idleHint ?? (help.idleHint = G.t + 150)) && !saying()) { help.idleHint = G.t + 900; hint('boat', 'Hold to take the boat across.'); } else if (ferryV > .2) clearHint('boat'); }      /* build 753 (owner: the boat moving should be controlled by the arrows): the boat goes while the child holds (an arrow, a touch), eases up to speed and eases down when let go; during a spoken exchange it keeps its way */      // build 325: he goes back to the motor and sits first
      const fu = clamp(ferryF / FERRY_T), [fp, thr] = FT(fu), o = FERRY * fp, dv = o - boatOff; boatOff = o; C2.x += dv;      /* build 448: the crossing by its plan (FPLAN), not one fixed ease */
      if (!C2.seat && !help?.stood && SITP.length && SUPP.length && help && help.seatSaid && G.t > help.seatSaid + 40 && (!saying() || G.t > help.seatSaid + 240)) C2.seat = { t: 0 };      /* build 794 (owner: "he stands till boatman tells him to 'grab a seat' as boatman walks back his place") */      /* build 461: he sits down on the middle bench as the boatman goes back to the motor */
      if (C2.seat && C2.seat.up == null && ferryT >= FERRY_T - 170) { C2.seat.up = 0; help.stood = 1; }      /* build 781 (owner: when the boat lands, his getting up keeps repeating): since the boat waits for a held touch (build 753), letting go near the shore ended the stand-up before the landing and he was sat down again, over and over; he stands once (help.stood) */      /* and stands as it glides in, up by the time it touches */
      const run = ferryT > 0 && fu < .845; if (ferryT === 1 && !help.gear) { help.gear = 1; boatFx('gear'); } if (fu >= .845 && !help.cut) { help.cut = 1; boatFx('cut'); } if (fu >= .995 && !help.grounded) { help.grounded = 1; boatFx('ground'); BM.rockAt = G.t + 70; }
      if (!coughT && C2.x > BANK0 - 2650) coughT = G.t;      // build 638: the motor coughs twice as they run into the mist, and picks up
      const ck = coughT ? G.t - coughT : 999, cough = 1 - .85 * Math.max(smooth(0, 3, ck) * (1 - smooth(9, 14, ck)), smooth(26, 29, ck) * (1 - smooth(36, 42, ck)), .5 * smooth(58, 61, ck) * (1 - smooth(64, 70, ck)));
      motorSet(run ? Math.max(.06, thr * cough) : (ferryT === 0 && help && help.back > BACK_WALK ? .06 : 0), clamp(dv / 3)); waterSet(clamp(dv / 3), 1 - clamp(dv / 1.5)); boatMotion(dv, thr);
      if (ferryT % 4 === 0 && dv > .3) WAKE.push({ x: HX + boatOff + MIR * STERN, t: G.t, v: dv });
      if (ferryT === 60 && help && !help.histSaid && HIST.length) { help.histSaid = true; talk(HIST, () => {}); }      // build 337: the owner's crossing exchange
      if (ferryT % 9 === 0 && dv > .2) rings.push({ x: HX + boatOff + MIR * STERN, y: 0, t: 0, k: .9 });
      if (ferryT % 10 === 0 && dv > .2) churns.push({ x: HX + boatOff + MIR * STERN, a: .75, slow: 1 });      // build 305 (owner: "we can have some muddy texture in water after boat moves right"): the motor stirs up the mud behind it, settling over some seconds
      if (ferryT >= FERRY_T + 30 && G.state === 'play') { ph = 'look'; goldT = 0; }      // build 299 (owner: "remove the boatmen's dialogue about history of bog and the light up the posts... i'll put something back here later"): HIST and the lights are left out here; the owner's new moment goes HERE
    } else if (ph === 'look') {
      if (!C2.tv) goldT++;
      // the lights leave him one by one and settle on the steps, each a note of the last phrase
      if (!NO_POST_LIGHTS) motes.forEach((mo, i) => { if (!mo.to && goldT > 60 + i * 55) { mo.to = steps[i]; } });
      
      if (goldT > (NO_POST_LIGHTS ? 90 : 60 + LAST.length * 55 + 160) && !saying() && G.state === 'play' && !C2.whoAsked) { C2.whoAsked = true; turnC(1, 1.5); offer('who', 'And who are you?', 'Thank you.', '(say nothing)'); }      // build 98: choice 3
      if (whoT > 0 && --whoT === 0) onWay();
    }
    if (ph === 'on' && want) clearHint('walk2');
    histA += ((ph === 'hist' ? 1 : 0) - histA) * .02; travA += ((ph === 'look' && !NO_POST_LIGHTS && goldT > 50 && goldT < 520 ? 1 : 0) - travA) * .02;
    if (histA > .005 || ph === 'hist') histT++; if (ph === 'look') travT = goldT;
    // MIST THAT HIDES (owner, build 106: "help appears out of nowhere. it would be nice if there were mist there hiding him
    // and it blows away - justifying why you can't see him. for that matter mist over the stones would justify why
    // christian can't see them and falls in"). A bank of mist lies on the far bank, where Help will stand; when Help comes
    // it drifts away to the right and thins (about 4 s, with a breath of wind) and he is seen coming out of it. A low mist
    // lies over the middle of the bog where the steps are (the book, {35}: "these steps are hardly seen"); it thins as the
    // lights settle on the steps.
    // build 115 (owner: "instead of making help appear can you have [the fog] move to the right and then as it clears you can see
    // [him] ... has physical explanation"): Help is there from the first, whole, inside the fog; the fog bank moves off to the
    // right and uncovers him, and only thins once it has moved on
    if (help) {
      if (fogH === 1) hiss(260, .5, .05, 3.5, 'lowpass');
      // the mist thins once he has come; it gathers again as he walks back into it, and closes behind Christian at the end
      const to = ph === 'on' ? .28 : help.lv && help.lv.t >= HTURN_N - 1 ? .5 : 0;
      fogH = to < fogH ? Math.max(to, fogH - .0013) : Math.min(to, fogH + .004); help.a = Math.min(1, help.a + .022);      // build 388: he comes into sight out of the mist (about 3/4 s)
      const lv = help.lv;
      if (lv && !help.gone) {
        if (lv.t < HTURN_N - 1) { lv.p = Math.min(1, (lv.p || 0) + 1 / HTURN_TICKS); lv.t = lv.p >= 1 ? HTURN_N - 1 : lv.p * lv.p * (3 - 2 * lv.p) * (HTURN_N - 1); }      // build 365: a quick pivot (it took nearly seven seconds, walking round), then he goes
        else { lv.w += .2; lv.d += 13.1 * .2 * CHR_K; }      // 13.1 pack px of ground to each frame of his walk (HW_OFF)
      }
      // build 65: he does not walk away: he goes as he came, by boat, bow first back out over the water into the mist
      if (lv && help.boatGo == null && C2.x > HX + boatOff + Math.max(MIR * BOW, MIR * STERN) + 12) help.boatGo = 0;      // build 82: only once he has stepped off onto the bank
      if (help.boatGo != null && !help.gone) { help.boatGo++; const u = help.boatGo; boatOff = FERRY - 900 * Math.pow(smooth(40, 900, u), 1.6); motorSet(smooth(20, 90, u) * (1 - smooth(600, 900, u)));
        if (u % 8 === 0 && u > 60) rings.push({ x: HX + boatOff + MIR * STERN, y: 0, t: 0, k: 1.2 });
        if (u > 900) { help.gone = true; motorSet(0); }
      }
    }
    fogS = ph === 'look' ? 1 - smooth(60, 60 + LAST.length * 55 + 120, goldT) : ph === 'on' ? Math.max(0, fogS - .01) : fogS;
    if (help && help.xf != null && help.xf < 1) help.xf = Math.min(1, help.xf + .08);
    if (mv) mv.t = Math.min(mv.to ?? 150, mv.t + (NEWR() ? (mv.to === KNEEL_REACH ? .45 : mv.t < 26 ? .5 : .3) : .4));      // build 700: his arm comes out at twice the kneel's pace      // build 76: the kneel pack is every 2nd frame of its video
    if (G.act === 'hand') { G.actT++; if (C2.gripQ && handReady()) { C2.gripQ = false; grip(); } else if (handOut() && !G.ring && !C2.gripQ) { dMore.textContent = 'take his hand ✦'; const [hx, hy] = handPt(); G.ring = () => [(hx - cam.cx) * cam.z + VW / 2, cam.wl + hy * cam.z]; } }
    // --- BUILD 98: choice 1 waits at the water's edge while the drone's hum comes up behind them; the drone, by his progress ---
    if (roadT >= 0 && !road) { roadT++; if (roadT === 60 && G.state === 'auto') { road = 'hurry'; C2.run = true; C2.ra = 0; C2.sd = null; C2.sp = null; } }      // build 276: no choice: the last drone drives him off the posts and into the flood
    if (ph !== 'plain' && ph !== 'on') drift += .07;      // the current: the old drums drift slowly by
    if (drone) { const D = drone; D.t++; let tx = D.x, ty = D.y;
      if (D.ph === 'over' && ph !== 'plain') { D.ph = 'leave'; D.t = 0; }
      if (D.ph === 'come') { tx = C2.x + lerp(900, 560, smooth(0, 220, D.t)); ty = -520; }
      else if (D.ph === 'chase') { if (ph !== 'plain') { D.ph = 'leave'; D.t = 0; } tx = C2.x + lerp(900, 120, smooth(0, 150, D.t)); ty = lerp(-565, -485, smooth(60, 150, D.t)); }      /* build 565 (owner: "drones should be new size and flight height across level"): every drone as the first: higher by about 45 and drawn at FIRST_DK */      // build 143 (owner): higher (was -260, over the posts -205)
      else if (D.ph === 'over') { const u = smooth(HOME0 - 30, FALL_X, C2.x); tx = C2.x - lerp(-560, road === 'posts' ? 10 : -240, u); ty = lerp(-360, road === 'posts' ? -330 : -350, u); }
      if (D.ph === 'leave') { quadFly(D, 0, D.y - 60, { vx: 6, vmax: 7 }); }      // home, to the right      // build 287: flown by quadFly (level1.js)
      else quadFly(D, tx, ty, { vmax: 7, kp: .045 });
      lineTick(D, D.ph !== 'leave' && Math.hypot(D.vx || 0, D.vy || 0) < 1.2);      /* build 411: hanging over him it pays out no line */
      if (D.ph === 'leave' && D.t > 320) drone = null;
      if (typeof droneSound === 'function') { const near = drone ? 1 - smooth(150, 1100, Math.abs(drone.x - C2.x)) : 0; droneSound(.5 * (drone ? .025 + .11 * near : 0), 1 + Math.min(.25, Math.abs(D.vx || 0) * .03)); } }
    // --- Pliable ---
    if (pli) {
      if (pli.mode === 'follow') {
        // PLIABLE STOPS IN HIS OWN VIDEO (owner, build 115: his "transition not great ... new video would be worth it"): when
        // Christian stands, Pliable walks on to walk frame 0 (where the video begins) and the video brings him to a stop, then
        // he breathes; when Christian walks again, his standing frame dissolves quickly into his walk, from where he stood
        const halt = C2.sd != null && PSTOP.length > 0;
        if (pli.stop && !halt && C2.x > (pli.stop.cx ?? -1e9) + .5) {      // build 385: he leaves his stand only once Christian has really moved (at the start he walked into his stop again while Christian stood)
          const t = pli.stop.t; pli.x = pli.stop.x0 + stopOff(t); pli.leave = { f: Math.min(Math.floor(t), PSTOP.length - 1), x: pli.stop.x0, a: 1 }; pli.stop = null; pli.anim = 0; }
        if (pli.stop) { pli.stop.t += .2; pli.y = bankY(pli.x) + 4 + MUDDY(pli.x); pli.st = 0; }
        else {
        const tx = C2.x - 80 - (halt ? 30 : 0), fNow = ((Math.floor(pli.anim) % PLI_META.frames) + PLI_META.frames) % PLI_META.frames;
        let v = clamp(tx - pli.x, 0, MAXV * 1.05);
        if (halt && v < .05) { const e = STOP_ENTRY[fNow]; if (e) pli.stop = { t: e[0], x0: pli.x - e[1] * CHR_K, cx: C2.x }; else v = MAXV; }      // into the stop video at the frame that matches his step (or a step on to one that does)
        if (!pli.stop) { pli.x += v; pli.anim = stepAnim(pli.anim, v, PLI_STEP, PLI_META); }
        pli.y = bankY(pli.x) + 4 + MUDDY(pli.x); pli.face = 1;
        }
        if (pli.leave && (pli.leave.a -= .12) <= 0) pli.leave = null;
        if (!PSTOP.length && !pli.stop) { const atRest = PLI_META.rest.includes(Math.floor(pli.anim) % PLI_META.frames); pli.st = clamp((pli.st || 0) + (pli.x !== pli.px2 ? -.1 : atRest && PLI_ST ? .06 : -.1)); } pli.px2 = pli.x;      // (without the video: the old dissolve)      // he stands too (build 110); build 114: the standing picture comes in over the walk frame, then the walk frame goes (no see-through middle)
        if (ph === 'fall') { pli.mode = 'in'; pli.fy = pli.y; pli.st = 0; pli.stop = null; pli.leave = null; }
      } else if (pli.mode === 'climb' && PLOUT.length && !pli.wal && !pli.out) { outTick();
      } else if (pli.mode === 'climb' && PLIC.length && !pli.out) {
        // the video: he wades crossly to the bank, climbs up it and steps off; raised to meet the game's bank as he climbs
        // BUILD 106 (owner: "when pliable gets out sprite jumps around (skips locations)"): two jumps fixed. (1) At the end
        // he jumped 80 sideways into his walk: the video is drawn mirrored, so his feet in its last frame are LEFT of the
        // bank's edge (endX had the wrong sign). (2) At the start the video's first frame stood him about 36 to the right
        // of where he had sunk, and a little lower: that difference (dx0, dy0, measured once when the climb begins) is
        // carried and faded out over the first quarter of the climb, so he wades from where he was into the video's path.
        const M = META.climb, last = PLIC.length - 1, endX = HOME0 + (M.ax - M.end) * CHR_K;
        if (pli.ct == null) { pli.dx0 = pli.x - (HOME0 + (M.ax - M.c0) * CHR_K); pli.dy0 = (pli.y - (PLI_META.ground - 5) * CHR_K) - (M.sink - (M.ground - M.top0) * CHR_K); pli.c0 = 0; }
        if (pli.dxo == null) pli.dxo = pli.dx0;
        const pong = () => { const L = 34; pli.ct = 2 + L * (1 - Math.cos(Math.PI * pli.wt / L)) / 2; pli.c0 = pli.ct; };      // build 180: eased at each turn (it reversed at full speed, a jerk)
        if (pli.wal) {      // wallowing: the video's first three seconds back and forth, in bursts, sinking with Christian
          const b = burst(4); pli.wtV = lerp(pli.wtV ?? .1, calm ? .04 : .05 + .09 * b, .05); pli.wt = (pli.wt || 0) + pli.wtV; pong();
          pli.dy0 = ((pli.sy ?? pli.y) - (PLI_META.ground - 5) * CHR_K) - (M.sink - (M.ground - M.top0) * CHR_K); pli.wk = Math.min(1, pli.wk + .11);
        } else if (pli.dxo > .5) {      // build 121: he is well out in the slough: he struggles back toward his own side first
          pli.dxo = Math.max(0, pli.dxo - 1); pli.wtV = lerp(pli.wtV ?? .2, .14, .05); pli.wt = (pli.wt || 0) + pli.wtV; pong();
        } else { const p0 = (pli.ct || 0) / last, tgt = p0 > .58 && p0 < .92 ? .24 : .34; pli.cv = lerp(pli.cv ?? .06, tgt, .05); const c0 = Math.floor((pli.ct || 0) / 13); pli.ct = Math.min(last, (pli.ct || 0) + pli.cv); if (Math.floor(pli.ct / 13) > c0 && pli.ct < last && audio()) { if (!(typeof sfxPlay === 'function' && sfxPlay(pli.ct < last * .6 ? 'bog-heave' : 'bog-wade', pli.ct < last * .6 ? 2 : 6, pli.ct < last * .6 ? .32 : .26))) sfxS.wade(); } }      // build 385: the climb eases in from the struggle and slows as he stands up out of the mud (owner: "pliable exiting bog looks jerky")      // build 371 (owner: "make pliable get out faster ... struggle once then rise out"): the climb .34 a tick (was .2), the struggle back 1 (was .32)
        // BUILD 140: HIS TURN IN THE MUD IS A HEAVE ROUND, not a slow dissolve between mirrored pictures (there are no
        // frames of him turning). He ducks into the mud with a splash; the picture swaps over a few ticks at the bottom of
        // the duck, under the splash; he comes up facing the other way. tq: 0 to 1 over about half a second.
        { const tgt = pli.turn ? -1 : 1;
          if (pli.tgt !== tgt) { pli.tgt = tgt; pli.from = pli.fa ?? -1; pli.tq = pli.from === tgt ? 1 : 0; }
          if (pli.tq < 1) { const q0 = pli.tq; pli.tq = Math.min(1, q0 + .03);
            if (q0 < .42 && pli.tq >= .42) { const sx = pli.x + (M.ax - M.c0) * CHR_K; splash(sx, 12, 1.3); rings.push({ x: sx, y: 0, t: 0, k: 1.2 }); if (audio()) sfxS.wade(); } }
          pli.fa = lerp(pli.from, tgt, smooth(.4, .6, pli.tq)); pli.duck = 16 * Math.sin(Math.PI * pli.tq); }
        const p = pli.ct / last, fade = 1 - smooth(0, .25, (pli.ct - pli.c0) / Math.max(1, last - pli.c0));
        pli.face = -1; pli.x = HOME0 + pli.dxo; const up = smooth(.6, .93, p); pli.y = (1 - up) * M.sink + up * (bankY(endX) + 4 + M.top * CHR_K) + pli.dy0 * fade + pli.duck; if (up < .05) pli.maxY = Math.max(pli.maxY || 0, pli.y);
        if (pli.ct >= last) { pli.out = true; pli.x = endX; pli.y = bankY(endX) + 4; pli.anim = 0; }
      } else if (pli.mode === 'climb') {
        // struggling back to the bank next to his own house, then out and away into the mist
        pli.face = -1; pli.ov = Math.min(pli.x > HOME0 + 10 ? .55 : 1.55, (pli.ov || 0) + .025); const v = pli.ov;      // build 385: he sets off from standing, not at full pace at once
              /* build 125: once out he hurries away (half as fast again as a walk) and the mist takes him sooner */ pli.x -= v; pli.anim += v / PLI_STEP * (pli.x > HOME0 ? 2.2 : 1);
        if (pli.x > HOME0) pli.y = PLI_SINK * clamp((pli.x - HOME0) / (PLI_FALL - HOME0)) + (1 - clamp((pli.x - HOME0) / (PLI_FALL - HOME0))) * (bankY(HOME0 - 30) + 4);
        else pli.y = bankY(pli.x) + 4;
        if (pli.x < PLI_FALL - 20 && pli.x > HOME0 + 30 && G.t % 30 === 0) rings.push({ x: pli.x, y: 0, t: 0, k: .9 });
        pli.alpha = clamp((pli.x - (HOME0 - 190)) / 130);
        if (pli.alpha <= 0) pli = null;
      }
    }
    // --- THOUGHTS (build 370): what he sees in his mind; each comes, lingers and goes by itself ---
    if (cityT >= 0) cityT++;
    if (fearT2 >= 0) fearT2++;
    { const pw = clamp((C2.x - WADE0) / (STUCK_X - WADE0)), tgt = ph === 'wade' || ph === 'stuck' ? .3 * Math.pow(pw, 1.8) : ph === 'help' ? preDk : 0; preDk += (tgt - preDk) * .008; }      // build 337 (owner: "the darkness the comes down as he swims [should be] more gradual"): lower (.3, was .4), later in the crossing and slower to follow; less dark all through (about two thirds)
    if (help && !fearHelpT && fearT2 >= 0) fearHelpT = G.t;      // build 398: noted in the update (it was in the drawing, so it waited for a picture to be drawn)
    if (saying() || G.state === 'dialog') quietT = G.t;
    if (fearT2 >= 0 && !fearHelpT) for (const [k, v] of DRUMS) if (fearT2 === k) { beatT = G.t; if (!L2_MUSIC_ALL) drum(v); }      // build 299: the level's own music carries the dark now (l2-stuck), no drums      // build 380: the drum beats
    // --- the lights he gathered: a slow cloud behind his shoulder; at the end they fly to the steps ---
    for (const mo of motes) {
      mo.tw += .03;
      if (mo.to) {
        const tx = mo.to.x, ty = -(mo.to.h + 2.5);      // build 365: each light settles ON its stone (they used to stop in the air above it)
        mo.x += (tx - mo.x) * .04; mo.y += (ty - mo.y) * .04;
        if (!mo.to.lit && Math.hypot(tx - mo.x, ty - mo.y) < 6) { mo.to.lit = .01; note(mo.to.nt, .06, 4); rings.push({ x: tx, y: 0, t: 0, k: .6 }); }
      } else { mo.x += (C2.x + mo.ox * C2.face - mo.x) * .05; mo.y += (C2.y + mo.oy + Math.sin(mo.tw) * 6 - mo.y) * .05; }
    }
    for (const s of steps) if (s.lit) s.lit = Math.min(1, s.lit + .02);
    for (const r of rings) r.t++; rings = rings.filter(r => r.t < 150);
    for (const d of drops) { d.t++; d.x += d.vx * .97; d.y += d.vy; d.vy += MUD_G; if (d.y > 0 && Math.random() < .12 * wetAt(d.x)) rings.push({ x: d.x, y: 0, t: 70, k: .22 }); }
    drops = drops.filter(d => d.y <= 0 && d.t < 120);
    for (const c of churns) c.a -= c.slow ? .001 : .0045; churns = churns.filter(c => c.a > 0); if (churns.length > 160) churns.splice(0, churns.length - 160);
    // --- the camera draws back in the mire, and the look follows the story: gold on the plain, mist and grey in the bog ---
    let t, p = clamp((C2.x - FALL_X) / (STUCK_X - FALL_X));
    if (ph === 'plain') { const f = smooth(-1650, FALL_X, C2.x);      // build 279: the camera's swing ahead of him begins earlier and goes slower (was -1350)
      t = { cx: lerp(C2.x + 150, -470, f), z: lerp(1, .8, f), wl: lerp(440, 392, f) }; HGT = clamp(HGT + (C2.hg ? 1 : -1) / 130); t.cx -= HG_CAM * smooth(0, 1, HGT); }      /* build 780 (owner: the screen moving as he turns to look at the fire is jerky): the sideways shift to the fire is eased in and out over about 2 s by a smoothstep of its own clock, not a jump of the camera's target the instant he turns */      // build 510: facing the burning tree, the camera eases back to hold both
    // build 299 (owner: "when drones are attacking we should zoom out (similar to level 1) so the drone can be 'high' in the sky"): while a
    // drone is coming or overhead the camera eases back (to .7) and the ground sinks a little, so the drone has sky to be high in
    if (ph === 'plain' && t) { const F = FLD, dn = F && ((F.atk && !F.atk.done && F.atk.t > 0) || F.pass) ? 1 : 0; FZ += (lerp(1, .7, dn) - FZ) * .012; t.z *= FZ; t.wl += (1 - FZ) * 70; }
    // build 202 (owner: the mire "just doesn't look right ... think very carefully about composition"): the struggle was a
    // twentieth of the picture's height, jammed in the bottom-left corner on the words, the right two-thirds empty sky. Now
    // the camera pushes in slowly as they fall (the plain's .8 eases to 1.05), the two men about a fifth of the picture's
    // height, their home bank at the left edge, the oak's long limb reaching in over them; the water line is higher so
    // a band of mud lies between them and the words
    else if (ph === 'pli' && (!pli || pli.alpha < .6 || pli.out)) t = { cx: C2.x + 40, z: .86, wl: 380 };      // build 182 (owner: "When he falls in he enlarges quite a bit"): .86 (was 1.2): he swims at nearly the plain's size      // build 368 (D): he is left alone
    else if (['fall', 'pli', 'back', 'backtalk'].includes(ph)) t = { cx: -620, z: .84, wl: 384 };      // build 182: .84, was 1.05 (the plain ends at .8)      // build 395: a little right, so the oak's long limb reaches in over them
    // build 114: the oak is bigger, so at the far bank the camera draws back a little more and the water line sits lower,
    // so the whole crown is in the picture (the top of the screen must be above about 640 units over the water: wl / z)
    // build 202: wading he starts on the left third, close, with open mud ahead; the camera draws back as he nears the far
    // bank, so the oak comes into the picture as his goal
    else if (ph === 'wade' || ph === 'stuck') { const q = smooth(.45, 1, p); t = { cx: lerp(C2.x + 150, HX + MIR * -164, q), z: lerp(SWIM_Z0, SWIM_Z1, q), wl: lerp(380, 365, q) }; }      /* build 634 (owner, the water review: the swim long and unchanging, him small): closer, 1.02 easing to .95 (was .86 to .9), and about 30% quicker (SWIM_V0/1) */      // build 182: starts at .86 (was 1.05)      // build 183: a little closer at the far bank (was .6); Help's coming draws it back to .6 for the oak
    // build 202: "he could not get out" is seen close, as he struggles at the far bank; only when Help comes does the camera
    // draw back to the whole oak
    else if (ph === 'help' && !help) t = { cx: HX + MIR * -164, z: SWIM_Z1, wl: 365 };      // build 86: the cameras of the rescue go with HX
    else if (ph === 'help' || ph === 'drawn') t = { cx: HX - 60, z: .6, wl: 392 };      // build 299: the boat in from the left and him both in the picture
    else if (ph === 'ferry') t = { cx: HX - 60 + boatOff, z: .6, wl: 392 };      // build 65: it follows the boat to the far bank
    else if (ph === 'hist') t = { cx: (HOME0 + HX + FERRY + STERN) / 2 - 90, z: .4, wl: 400 };      // build 98: a little further left, so the trucks at the home bank are seen      // build 86: from the boat at the bank back over the wide water      // build 65: the boat at the far bank and the home bank both in the picture      // its left edge stays right of where the mire begins      // build 417: back far enough to see the home bank, where the labourers come
    else if (ph === 'look') t = { cx: HX - 60 + FERRY, z: .6, wl: 392 };      // build 299: no wide look back over the water (the lights on the posts are out)      // build 368 (C): the camera draws back from bank to bank while the lights find the steps
    else t = { cx: Math.max(-330 + FERRY, C2.x + 120), z: .66, wl: 425 };
    const e = ph === 'plain' ? .06 : ph === 'help' && help ? .009 * (HCE = Math.min(1, HCE + .008)) : (HCE = 0, .02);      /* build 769 (owner: the mist in the background moved a lot when the boat showed up): the draw-back from the close swim to the boat's picture (zoom .77 to .6, a pan of 100) is slow and soft, not a quick settle */
    cam.cx += (t.cx - cam.cx) * e; cam.z += (t.z - cam.z) * e; cam.wl += (t.wl - cam.wl) * e;
    let L;
    // build 306 (owner: "lets not have scene turn so grey when we see bog"): the mist rises only to about .6 on the plain and .7 in the water,
    // and a little of the gold stays (it went to full mist and no gold)
    if (ph === 'plain') { const mi = .6 * PLAIN_MIST(C2.x); L = { mist: mi, veil: .3 * smooth(-1300, FALL_X, C2.x), gold: .3 + .7 * PLAIN_GOLD(C2.x), disc: lerp(1, .3, mi), sky: lerp(0, 1, mi) }; }
    else if (ph === 'fall' || ph === 'pli' || ph === 'back' || ph === 'backtalk') L = { mist: .7, veil: .3, gold: .25, disc: .7, sky: .8 };      // build 395: less veil (the oak stays in the picture), a brighter far light
    else if (ph === 'wade' || ph === 'stuck' || ph === 'help') L = { mist: lerp(.7, .3, p), veil: lerp(.3, 0, smooth(.3, 1, p)), gold: lerp(.25, .15, p), disc: lerp(.7, .15, p), sky: lerp(.8, .5, p) };
    else if (ph === 'drawn' || ph === 'ferry' || ph === 'hist') L = { mist: .3, veil: 0, gold: .1 + .7 * SHORE_L(), disc: ph === 'hist' ? 1 : .15 + .85 * SHORE_L(), sky: .5 };      /* build 784 (owner: "you can forgo the sun in the distance a bit till we reach shore"): the far sun and the break in the cloud stay down to a hint through the swim and the ride, and come up over the last stretch of it, and the gold with them (owner: "more golden ... a bit sooner, maybe the half screen or so as he's nearing the shore it can slowly change") */
    else L = { mist: .25, veil: 0, gold: ph === 'look' ? lerp(.8, 1, smooth(60, 60 + LAST.length * 55 + 120, goldT)) : 1, disc: 1, sky: .4 };
    for (const k in L) look[k] += (L[k] - look[k]) * .03;
    // --- sound: no rain here; a dark hum in the mist, a warm one in the gold, the burden's creak while he strains ---
    if (AC && G.t % 8 === 0) {
      const now = AC.currentTime;
      const hum = musOn() ? 0 : 1;      // build 335: the hum steps aside while the fields music plays, as in Level 1 (it was as loud as the music and two of its notes clashed with its D minor)
      rainG.gain.setTargetAtTime(0, now, .8); padG.gain.setTargetAtTime(.04 * hum, now, .8);
      warmG.gain.setTargetAtTime(.05 * look.gold * hum, now, .8); gloomG.gain.setTargetAtTime((.05 * look.mist + .04 * gloom) * hum, now, .8);
      MUFF.frequency.setTargetAtTime(20000, now, .3);
      creakG.gain.setTargetAtTime(ph === 'stuck' && want ? .03 : 0, now, .08); creakO.frequency.setTargetAtTime(48 + 14 * Math.sin(G.t / 13), now, .1);
      // build 335: no bird chirps (owner: no birds anywhere)
      if (typeof sfxLoop === 'function') sfxLoop('bog-bubbles', ['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help', 'drawn', 'hist'].includes(ph) ? .06 * (1 - .5 * (lift ? clamp(lift.t / 236) : 0)) : 0);      // build 337 (owner: "the mud sloshing is a little loud"): the suck .18 (was .32), the plop .24 (was .4), these bubbles .06 (was .09); build 491: slow bubbles under the mire
    }
  }
  // a footfall in the water: rings, a slosh, and the next note of the tune
  function footfall() {
    const f = Math.floor(C2.anim) % CHR_META.frames, down = CHR_META.rest.includes(f);
    if (down && lastFoot !== f) {
      if (C2.x > HOME0 - 10 && C2.x < BANK0 + 10) sfxS.step(); else if (typeof stepOn === 'function') stepOn('grass', 1, .6); else sfx.step(false, .6);      // build 491/492: squelch in the mire, a step on land
      if (ph === 'wade' && noteI < WADE_TUNE.length && !L2_MUSIC_ALL) bowed(WADE_TUNE[noteI++], .05, 1.9);
    }
    lastFoot = down ? f : -1;
  }

  // ---------- drawing ----------
  const SWREF = .5; let CREF = null, fogM = 0, nearC = null, mudC = null, mudGd = null, bandC = null, profC = null, chrLate = 0; const mudCh = [];
  function draw() {
    if (!nearC || nearC.width !== cv.width || nearC.height !== cv.height) nearC = mk(cv.width, cv.height);
    RECS = {}; chrLate = 0; haulLate = -1; SH0 = SHN; SHN = []; TOUCH_HIT = [];
    const { z, cx, wl } = cam, hor = wl - 140 * z, S = DPR;
    const X = x => (x - cx) * z + VW / 2, Y = y => wl + y * z;
    // build 279 (owner: "the transition to barn part is quite abrupt - it seems lighting changes dramatically in a couple spots and style
    // of land does too here ... introduce new pieces somewhat slowly"): the fields hand over to the flooded valley along a long walk
    // (VALE 0..1 from -2300 to -1150), each piece in its own turn: the far ridges, the firs, shed and bridge, the barn, the poles, the
    // drowned trees and little trees, the drums; the machines and the plain's tree fade as they come. It was all keyed on the camera
    // between -1300 and -1000, which it crosses in a few seconds as it swings ahead of him.
    
    const VALE = ph === 'plain' ? smooth(-2300, -1150, C2.x) : 1, inV = (a, b) => smooth(a, b, VALE);
    // (build 662, art direction: the level's last picture was a wide gold burst with rays, too near the Cross's sunrise)
    // as he walks on into the mist the gold cools toward silver-cream, and the shafts are fewer and fainter
    const ahead0 = ph === 'on' ? smooth(-120 + WIDEN, 360 + WIDEN, C2.x) : 0;
    EGD += ((['ferry', 'look', 'hist', 'onway', 'on'].includes(ph) ? 1 : 0) - EGD) * .02; const GLD = mix(GOLD, [255, 196, 96], EGD);      /* build 854 (owner: "think we should do gold lighting at the end and not amber - very light gold I think"): a very light gold, one hue all through (it was amber, [246, 163, 74], builds 784 to 849; do not bring back) */      /* build 820 (owner: "There's still a color layer that looks pretty yellow orange"): five glows of it lie one on another behind the oak, and the strong amber piled up into a hot yellow-orange patch; now a little softer, and the small glows close round the light nearly white (lightCol, and the 520 one weaker), so there the light grows and not the colour, and the gold lies evenly over the sky */      /* build 784 (owner: the ending slightly more golden than yellow): the end's gold deeper, toward amber; the fields' opening gold as it was */
    const warmth = look.gold * (1 - .25 * ahead0), lightCol = mix(LIGHT, GLD, warmth * lerp(.8, .3, EGD));
    // the far light: in the oak's branches when he is near, far off over the plain before
    const near = smooth(-1300, -250, cx);
    // build 124: as he goes on his way the far light is ahead of him again, low in the mist on the right (ahead: 0 at the oak .. 1)
    const ahead = ph === 'on' ? smooth(-120 + WIDEN, 360 + WIDEN, C2.x) : 0;
    const discX = lerp(lerp(VW / 2 + (OAK_X + 72 * OAK_S - cx) * z * .12, X(OAK_X + 72 * OAK_S), near), VW * .8, ahead), discY = lerp(lerp(150, Y(-258 * OAK_S), near), hor - 105, ahead);      // the far light in the oak's branches
    FSUN = { x: (discX - VW / 2) / z + cx, col: lightCol, disc: look.disc };      // build 299: the far light in world units, for the fibre over the near harvesters
    ctx.setTransform(S, 0, 0, S, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    // sky: the clear one, the misty one over it
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(skyClear, 0, 0, VW, hor + 1);
    ctx.globalAlpha = clamp(look.sky * .6 + look.mist * .4); ctx.drawImage(skyMist, 0, 0, VW, hor + 1); ctx.globalAlpha = 1;
    // (1) THE PLACE HE TELLS OF, IN HIS MIND (build 370; owner: "it should be like what he sees in his mind - thoughts"):
    // on "We shall shine like the sun" a far city on a hill and tall shining ones stand faintly in the gold sky over the
    // far light, wavering as a thought does, and fade before the mist comes (the book, {27}, {28})
    if (cityT >= 0 && ph === 'plain') { const a = smooth(20, 150, cityT) * (1 - smooth(520, 760, cityT)) * (1 - look.mist);
      if (a > .01) { const T = thoughts(), c = T.city, w = 460 + 12 * Math.sin(G.t / 70), h = w * c.height / c.width, y = discY - h * .62 - 10 - cityT * .03;
        ctx.globalAlpha = a * (.6 + .06 * Math.sin(G.t / 47)); ctx.drawImage(c, discX - w / 2, y, w, h);
        ctx.globalAlpha = a * .2; ctx.drawImage(c, discX - w * .51 + 6 * Math.sin(G.t / 31), y - 4, w * 1.02, h * 1.02); ctx.globalAlpha = 1; } }
    if (warmth > .02) { ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createRadialGradient(discX, discY, 10, discX, discY, 700); g.addColorStop(0, css(GLD, .7 * warmth)); g.addColorStop(1, css(GLD, .15 * warmth)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, hor + 1); ctx.globalCompositeOperation = 'source-over'; }
    if (gloom > .01) { ctx.fillStyle = css(DARK, .3 * gloom); ctx.fillRect(0, 0, VW, hor + 1); }
    const disc = look.disc * (1 - .5 * gloom);
    glow(ctx, discX, discY, 210, lightCol, .5 * disc); glow(ctx, discX, discY, 70, lightCol, .7 * disc);
    { const R = 15 * z / .66, g = ctx.createRadialGradient(discX, discY, 0, discX, discY, R * 1.6), c0 = mix(LIGHT, GLD, warmth * .35); g.addColorStop(0, css(c0, .9 * disc)); g.addColorStop(.5, css(c0, .8 * disc)); g.addColorStop(.68, css(c0, .25 * disc)); g.addColorStop(1, css(c0, 0)); ctx.fillStyle = g; ctx.fillRect(discX - 2 * R, discY - 2 * R, 4 * R, 4 * R); }      // build 260: a soft-edged sun (a hard disc in a soft sky)
    // the water (or, over the plain, the far fields): pale under the mist at the horizon, deeper toward us
    { const g = ctx.createLinearGradient(0, hor, 0, VH); g.addColorStop(0, css(tone(.95))); g.addColorStop(.3, css(tone(lerp(.84, .9, look.mist))));
      g.addColorStop(1, css(tone(lerp(.5, .66, look.mist)))); ctx.fillStyle = g; ctx.fillRect(0, hor, VW, VH - hor); }
    F3.DITCH[2] = WY2 ? 1 : 0; V3 = F3.on && F3.ready(BACK); if (V3) { F3.ground(ctx, V3C(), HOME0 + 10, false, lerp(.5, .62, look.mist)); }
    glow(ctx, discX, 2 * hor - discY + 30, 150, lightCol, .4 * disc);
    if (warmth > .3) { ctx.globalCompositeOperation = 'soft-light'; glow(ctx, discX, hor + 40, 520, GLD, lerp(.5, .15, EGD) * warmth); ctx.globalCompositeOperation = 'source-over'; }
    // far shore, and the ghost trees, each with a short reflection
    // build 260 (three critics: "a hard double line across the whole sky at the horizon"): the far shore is no longer a
    // flat band with a hard top; it is a low haze that thickens down to the water line and melts into it
    { const g = ctx.createLinearGradient(0, hor - 16 * z, 0, hor + 8 * z), c0 = tone(.86); g.addColorStop(0, css(c0, 0)); g.addColorStop(.6, css(c0, .55)); g.addColorStop(.72, css(c0, .6)); g.addColorStop(1, css(c0, 0));
      ctx.fillStyle = g; ctx.fillRect(0, hor - 16 * z, VW, 24 * z); }
    // build 9: the rows are the GROUND's texture, so they are drawn first; the machines and trees stand on them
    // the mire running back behind them (FARMUD): nearer rows slide more with the camera, are taller and darker
    for (const [ri, row] of FARMUD.entries()) { if (V3 || row.q < .22 || (row.q < .7 && ri % 2 === 0)) continue;      /* build 700 (owner: "when scene first opens there are many stacked layers of land in the distance - almost too many lines close together"): the faint far rows are dropped and the middle ones thinned to every other; the near ones stay */
      const q = row.q, p = .3 + .7 * q, gy = hor + (wl - hor) * q, hz = (.2 + .8 * q) * z;
      const gw = FWA > .01;      /* build 755 (owner, chose A: "layers beyond also that grey"): the far rows take the near patches' grey while he first wades */
      ctx.fillStyle = gw ? css(mix(mix(tone(.4), tone(.84), Math.pow(1 - q, 1.1)), mix(tone(.4), tone(.8), .05), FWA), lerp(.6 + .4 * q, 1, FWA) * (1 - .5 * ONEW)) : css(mix(tone(.4), tone(.84), Math.pow(1 - q, 1.1)), (.6 + .4 * q) * (1 - .5 * ONEW)); ctx.beginPath();
      for (const m of row.ps) { const sx = (m.x - cx * p) * z + VW / 2, w = m.L * z; if (sx > VW + 20 || sx + w < -20) continue; wavy(ctx, sx, gy, w, m.h * hz * .5, m.h * .3 * hz * .5, m.s); }
      ctx.fill();
    }
    if (FWA > .01 && !V3) { ctx.save(); ctx.globalAlpha = FWA; const MV = (typeof window !== 'undefined' && window.__MV) || 'A';      /* build 753 (owner: four options for the layers below Christian as he first enters the water): A rows of flat grey patches, B many thin streaks, C a few big pale patches, D the far rows mirrored in the water */
      if (MV === 'A') for (const row of FARMUD2) {
        const q = row.q, p = .3 + .7 * q, gy = hor + (wl - hor) * q, hz = (.2 + .8 * q) * z, aq = smooth(.0, 1, 1 - (q - 1.08) / 1.5) * .5 + .4;
        ctx.fillStyle = css(mix(tone(.4), tone(.8), .15), (.9 * aq + .2) * .85); ctx.beginPath();      /* build 755: a little less of the front strips: fainter and every third patch left out */
        let mi = 0; for (const m of row.ps) { if (mi++ % 3 === 2) continue; const sx = (m.x - cx * p) * z + VW / 2, w = m.L * z; if (sx > VW + 20 || sx + w < -20) continue; wavy(ctx, sx, gy, w, m.h * hz * .55, m.h * .2 * hz, m.s); }
        ctx.fill(); }
      else if (MV === 'B') for (let r = 0; r < 14; r++) { const q = 1.04 + r * .1 + .02 * r * r * .15, p = .3 + .7 * q, gy = hor + (wl - hor) * q, hz = (.2 + .8 * q) * z, row = FARMUD2[r % FARMUD2.length], off = r * 173;
        ctx.fillStyle = css(mix(tone(.42), tone(.82), .2), .5 + .25 * Math.min(1, r / 6)); ctx.beginPath();
        for (const m of row.ps) { const sx = (m.x + off - cx * p) * z + VW / 2, w = m.L * z * 1.3; if (sx > VW + 20 || sx + w < -20) continue; wavy(ctx, sx, gy, w, m.h * hz * .3, m.h * .1 * hz, m.s + r); }
        ctx.fill(); }
      else if (MV === 'C') for (const row of FARMUD2.slice(1, 6)) { const q = row.q + .1, p = .3 + .7 * q, gy = hor + (wl - hor) * q, hz = (.2 + .8 * q) * z;
        ctx.fillStyle = css(mix(tone(.55), tone(.86), .3), .5); ctx.beginPath();
        for (const m of row.ps) { const sx = (m.x - cx * p) * z + VW / 2, w = m.L * z * 2.2; if (sx > VW + 20 || sx + w < -20) continue; wavy(ctx, sx, gy, w, m.h * hz * .9, m.h * .35 * hz, m.s); }
        ctx.fill(); }
      else if (MV === 'D') for (const row of FARMUD) { if (row.q < .5) continue; const q = row.q, p = .3 + .7 * q, gy0 = hor + (wl - hor) * q, gy = wl + (wl - gy0) * 1.9 + 8 * z, hz = (.2 + .8 * q) * z;
        ctx.fillStyle = css(mix(tone(.42), tone(.82), .3), .42 * (1 - (gy - wl) / (VH - wl) * .7)); ctx.beginPath();
        for (const m of row.ps) { const sx = (m.x - cx * p) * z + VW / 2, w = m.L * z; if (sx > VW + 20 || sx + w < -20) continue; wavy(ctx, sx, gy, w, m.h * hz * .5, m.h * .3 * hz * .5, m.s); }
        ctx.fill(); } ctx.restore(); }
    // the fibre-optic lines over the far fields (FIBRE, see build()): each at its depth q, sliding with the rows there
    { const P = [], aFib = (1 - ONEW) * (1 - inV(.35, .9));      /* build 787 (owner: "remove these dark fine lines in water"): these lie on the fields only; they fade as the land gives way to the flood */
      if (aFib > .01) for (const f of FIBRE) { if (V3 && f.q > .4) continue;      /* in 3D none lies as a bright line at his feet */ const q0 = f.q, p = .3 + .7 * q0, sx0 = (f.pts[0][0] - cx * p) * z + VW / 2, sx1 = (f.pts[f.pts.length - 1][0] - cx * p) * z + VW / 2;
        if (sx1 < -10 || sx0 > VW + 10) continue; const pts = [];
        for (const [x, w] of f.pts) { const q = clamp(q0 + f.amp * w + f.tilt * (x - f.pts[0][0]), .01, 1); pts.push([(x - cx * p) * z + VW / 2, hor + (wl - hor) * q, x]); }
        const b = Math.round(q0 * 4) / 4; P.push({ pts, w: (.3 + .7 * b) * z, base: css(tone(lerp(.6, .34, b)), .14 + .3 * b), g: .35 + .65 * q0, sd: f.sd }); }
      if (P.length) { ctx.globalAlpha = aFib; fibres(ctx, P, discX, lightCol, disc, cx); ctx.globalAlpha = 1; } }
    { const aF = 1 - inV(.3, .8); if (aF > .01) for (const m of MECHS) { const s = z * m.p * .9 * m.s, gx = (m.x - cx * m.p) * z + VW / 2, gy = hor + (wl - hor) * m.p * GF();
        ctx.globalAlpha = aF; putTree(ctx, m.b, gx, gy, s); { const fw = m.b.c.width / m.b.k * s, fh = m.b.c.height / m.b.k * s; ctx.save(); ctx.globalAlpha = aF; feetFog(ctx, gx, gy + 2, fw * .62, fh * .2); ctx.restore(); } drapeLines(ctx, m.b, m.x & 255, gx, gy, s, m.tn, discX, lightCol, disc, cx); ctx.globalAlpha = 1; } }
    for (const g of GHOSTS) {
      const s = z * g.p * .9, gx = (g.x - cx * g.p) * z + VW / 2, gy = hor + (wl - hor) * g.p * .55, rr = Math.max(260, 30 + s * Math.max(g.pl ? fibReach(g.d, 7) : 0, fibReach(g.b, (g.x & 255) + 3)));
      if (gx < -rr || gx > VW + rr) continue;
      const dk = g.pl ? 1 - inV(.35, .8) : 1 - inV(.45, .9);
      if (g.pl) { if (dk > .01) { ctx.globalAlpha = dk; putTree(ctx, g.d, gx, gy, s); drapeLines(ctx, g.d, 7, gx, gy, s, .74 - g.p * .42, discX, lightCol, disc, cx); ctx.globalAlpha = 1; } continue; }
      if (dk > .99) continue;
      ctx.globalAlpha = 1 - dk; putTree(ctx, g.b, gx, gy, s); drapeLines(ctx, g.b, (g.x & 255) + 3, gx, gy, s, g.tn, discX, lightCol, disc, cx); ctx.globalAlpha = V3 ? 0 : .3 * (1 - dk); putTree(ctx, g.b, gx, gy, s, -s * .7); ctx.globalAlpha = 1;
    }
    // BUILD 265, THE DROWNED VALLEY (owner: "Yes go ahead with all of it": the flood should say farm valley; the episode is the Snoqualmie
    // Valley farmland, Duvall to Carnation, in flood): far, pale, quiet shapes standing out of the water, each at its own depth like the
    // ghost trees, coming in with the mire, mirrored faintly by the water: the valley's wooded ridges in the mist behind everything; a
    // barn and firs (build 275, after the owner's photographs); a run of power poles leaning, one-sided brackets only (never a crossarm),
    // the wire sagging into the flood; a far truss bridge; a road sign and drift. One or two in the picture at a time, all far behind him.
    if (BACK) { const p = .05, b = BK.ridge, u = .909 * z; ctx.save(); ctx.globalAlpha = lerp(.4, .8 + .15 * look.mist, inV(0, .4)); ctx.drawImage(BACK, b[0], b[1], b[2], b[3], (-1400 - cx * p) * z + VW / 2, hor + 2 * z - b[3] * .6 * z, b[2] * u, b[3] * .6 * z); ctx.restore(); }      /* build 850: the painted hills, far and pale, all through the level (over the fields there was nothing on the horizon) */
    { const aV = inV(0, .4); if (aV > .01) {
      const put = (wx, p, draw, tn, a = 1) => { if (a < .01) return; const s = z * p * .9, gx = (wx - cx * p) * z + VW / 2, gy = hor + (wl - hor) * p * GF(); if (gx < -900 * s - 40 || gx > VW + 1300 * s + 40) return;
        const col = css(tone(tn));
        ctx.save(); ctx.globalAlpha = aV * a; ctx.translate(gx, gy); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; draw(ctx); ctx.restore();
      };      // build 666 (owner: "The far ones don't need shadows"): the valley's far shapes have no reflection (it was .22, then .55 in build 665)
      // build 275, after the owner's photographs of the Carnation flood (news pictures, a guide only): a red barn's end with its round
      // (Gothic-arch) roof, a hay hood over the loft door, a cupola on the ridge, a lean-to wing, the big doors' tops just out of the
      // water; tall firs behind it; a small shed further off; far off, a long steel truss bridge over the river (Pratt panels: the
      // diagonals all lean one way to the middle, never an X); nearer, a road sign leaning in the current and a raft of drift
      const fir = (c, x, h, w) => { const N = 13, R = []; for (let i = 1; i <= N; i++) R.push(w * (.12 + .88 * Math.pow(i / N, .8)) * (.7 + .3 * Math.abs(Math.sin(x * .7 + i * 2.3))));
        c.beginPath(); c.moveTo(x, -h); for (let i = 1; i <= N; i++) { const y = -h + h * .9 * i / N, r = R[i - 1]; c.lineTo(x + r * .3, y - h * .045); c.lineTo(x + r, y + h * .012); c.lineTo(x + r * .2, y); }
        c.lineTo(x + w * .06, 0); c.lineTo(x - w * .06, 0); for (let i = N; i >= 1; i--) { const y = -h + h * .9 * i / N, r = R[(i + 4) % N]; c.lineTo(x - r * .2, y); c.lineTo(x - r, y + h * .012); c.lineTo(x - r * .3, y - h * .045); } c.closePath(); c.fill(); };
      // build 305 (owner: "trees next to barn are no good, please remove"): no firs
      // (build 305: about three quarters its first size; build 306: at its own depth, .32; build 850: painted, in the same outline)
      if (V3) F3.barn(ctx, V3C(), { x: -768 + 130 / .32, p: .32, s: .648 / .6, tn: .56, mist: 0, a: inV(.35, .75) * (1 - .7 * smooth(150, 1500, C2.x)) });      /* fields3d.js: the barn a solid */
      if (BACK && !V3) put(130, .32, c => { c.scale(.72, .72); bk(c, 'barn', -711 / .6, -645 / .6, 1088 / .6, 645 / .6); }, .7, inV(.35, .75) * (1 - .7 * smooth(150, 1500, C2.x)));      // build 792 (owner: "barn disappeared... can we keep it but it can get very dim"): it dims slowly to under a third as the boat goes and slides away behind, never gone at once (build 305 had it gone by 700)
      // build 305: the small shed out (a calmer valley)
      if (BACK) put(-500, .13, c => bk(c, 'bridge', -647.5 / .375, -152.5 / .375, 1710 / .375, 158 / .375), .7, inV(.1, .45));
      // build 305: the road sign is drawn in the flood among the flotsam now, in front of the rows at its depth (OILD kind 's')
      /* build 813 (review): the drift of brush at 110 is out: with its bush gone it read as a sunken roof under the barn */ // drift: branches and brush, matted
      // the power line: poles leaning more and more toward the water's flow, the wire from top to top, the last span down into the flood
      const POLES = [[430, .26, -.02], [650, .26, .11]];      /* build 867 (owner: "Can you remove a couple poles then"): two, were four */      /* build 861 (owner: "Telephone pole and barn too close"): the first stood at 240, on the barn's edge; the row still ends near where it did */      // build 306 (owner: "light polls can be later on, not right next to barn"): out over the water, seen as he swims
      const aP = inV(.5, .9); if (BACK) POLES.forEach(([wx, p, lean], i) => { const q = [0, 4][i]; put(wx, p, c => { c.rotate(lean - PLEAN[q]); bkPole(c, q, .94); }, .72, aP * .72); });
      { const p = .26, s = z * p * .9, gy = hor + (wl - hor) * p * GF(), tops = POLES.map(([wx, , lean]) => [(wx - cx * p) * z + VW / 2 + Math.sin(lean) * 720 * s + 70 * s, gy - Math.cos(lean) * 656 * s]);
        ctx.save(); ctx.globalAlpha = aV * aP * .85; ctx.strokeStyle = css(tone(.72)); ctx.lineWidth = Math.max(.6, 7 * s); ctx.beginPath();
        for (let i = 0; i < tops.length - 1; i++) { const [x0, y0] = tops[i], [x1, y1] = tops[i + 1]; ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 70 * s, x1, y1); }
        const [xl, yl] = tops[tops.length - 1]; ctx.moveTo(xl, yl); ctx.quadraticCurveTo(xl + 120 * s, yl + 260 * s, xl + 260 * s, gy);      // the last span down into the water
        ctx.stroke(); ctx.restore(); }
      // A SECOND RUN OF POWER POLES (build 454, owner: "Let's do second row of power lines and bank of mist"): nearer than the first and darker,
      // passed in the middle of the boat ride: five poles, one-sided brackets only (never a crossarm), each leaning its own way, one snapped
      // short, the wire sagging span to span, broken at the snapped pole, its loose ends trailing down into the flood
      { const P2 = [[1580, -.03, 1], [1880, .06, 1], [2150, .14, .55], [2400, -.08, 1]], p = .6, a2 = 1;      /* build 854 (owner: "One set of telephone poles just disappears as we moved to end - can you make that not happen"): they faded out before the far bank; now they stand a little nearer and earlier, one fewer, and slide off behind him before the bank */
        if (a2 > .01) { if (BACK) P2.forEach(([wx, lean, h], i) => { const q = [4, 0, 2, 3, 1][i]; put(wx, p, c => { c.rotate(lean - PLEAN[q]); bkPole(c, q, 1); }, .6, a2); });      /* the snapped one ends in a splintered top */
          const s2 = z * p * .9, gy2 = hor + (wl - hor) * p * GF(), top = ([wx, lean, h]) => [(wx - cx * p) * z + VW / 2 + Math.sin(lean) * (h === 1 ? 690 : 760 * h) * s2 + (h === 1 ? 76 * s2 : 0), gy2 - Math.cos(lean) * (h === 1 ? 697 : 760 * h) * s2];
          ctx.save(); ctx.globalAlpha = aV * a2 * .8; ctx.strokeStyle = css(tone(.6)); ctx.lineWidth = Math.max(.7, 7 * s2); ctx.beginPath();
          for (let i = 0; i < P2.length - 1; i++) { const A = top(P2[i]), B = top(P2[i + 1]); if (P2[i][2] < 1 || P2[i + 1][2] < 1) { const Q = P2[i][2] < 1 ? B : A, dir = P2[i][2] < 1 ? -1 : 1;      /* a span broken at the snapped pole: its loose end hangs into the water */
              ctx.moveTo(Q[0], Q[1]); ctx.quadraticCurveTo(Q[0] + dir * 90 * s2, Q[1] + 260 * s2, Q[0] + dir * 150 * s2, gy2); continue; }
            ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo((A[0] + B[0]) / 2, Math.max(A[1], B[1]) + 80 * s2, B[0], B[1]); }
          /* no second loose end from the last pole: one hanging down each side read as a tent */
          ctx.stroke(); ctx.restore(); } }
    } }
    // build 9: the diffuse mist over the far things' feet: two layers drifting against each other
    { const M = V3 ? (F3.fm || (F3.fm = (() => { const c = mk(512, 96), k = c.getContext('2d'); k.drawImage(farMist(), 0, 0); k.globalCompositeOperation = 'destination-in'; const g = k.createLinearGradient(0, 0, 0, 96); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.3, '#000'); g.addColorStop(.5, '#000'); g.addColorStop(.75, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = g; k.fillRect(0, 0, 512, 96); return c; })())) : farMist(), w = VW * 1.5, h = 120 * z, y = hor - 62 * z; ctx.globalAlpha = .55 + .3 * look.mist;
      for (const [sp, pp, dy] of [[.012, .16, 0], [-.008, .3, 22]]) { let x0 = (((G.t * sp - cx * pp * .3) % w) + w) % w - w; tiles(ctx, M, x0, w, y + dy * z, h); }
      ctx.globalAlpha = 1; }
    // mist lying on the far water, hiding the horizon
    { const g = ctx.createLinearGradient(0, hor - 90, 0, wl + 20); g.addColorStop(0, css(LIGHT, 0)); g.addColorStop(.5, css(LIGHT, .3 + .45 * look.mist)); if (V3) { const m0 = .22 + .38 * look.mist; g.addColorStop(.7, css(LIGHT, m0)); g.addColorStop(.8, css(LIGHT, m0 * .62)); g.addColorStop(.9, css(LIGHT, m0 * .2)); g.addColorStop(.95, css(LIGHT, m0 * .06)); } else g.addColorStop(.75, css(LIGHT, .22 + .38 * look.mist)); g.addColorStop(1, css(LIGHT, 0));
      ctx.fillStyle = g; ctx.fillRect(0, hor - 90, VW, wl + 110 - hor); }
    // build 395: the horizon back as one soft pale line across the mire (it had melted into the mist, so sky and mud were one grey)
    if (ph !== 'plain') { const h0 = hor - 5 * z, g = ctx.createLinearGradient(0, h0, 0, h0 + 12 * z), k = .28 * look.mist; g.addColorStop(0, css(LIGHT, 0)); g.addColorStop(.5, css(LIGHT, k)); g.addColorStop(1, css(LIGHT, 0)); ctx.fillStyle = g; ctx.fillRect(0, h0, VW, 12 * z); }

    // the flotsam (OILD, see flotsam()): far off behind him, each riding at its own depth in the flood (the rows' rule: parallax
    // p = .3 + .7 q, q down from the horizon), one tone by depth, drifting on the current, bobbing and rocking a little; a soft
    // band of water lies along its waterline so it sits in the flood and never floats on top of it. (Build 60's steel drums are gone.)
    FLOT_HIT = [];
    // build 749 (owner: the tree's reflection shows on the barrel): the little trees' reflections (build 665; the mud hides them where the water is mire) are drawn here, UNDER the floating things, not over them
    { const dk = inV(.55, .95); if (dk > .01) SHRUBS.forEach((h, i) => { const s = z * h.p * .72 * h.sc * (h.b.n || 1), gx = (h.x - cx * h.p) * z + VW / 2, gy = hor + (wl - hor) * GQ(h.p) + 2 * s, rr = 260; if (gx < -rr || gx > VW + rr || (V3 && h.x / h.p < HOME0 + 500)) return; let al = dk;
        if (help && !help.gone && ['ferry', 'look', 'hist', 'onway'].includes(ph)) { const b0 = X(HX + boatOff + Math.min(MIR * BOW, MIR * STERN)), b1 = X(HX + boatOff + Math.max(MIR * BOW, MIR * STERN)), d = Math.max(b0 - gx, gx - b1, 0) / z; al = dk * smooth(20, 160, d); }
        ctx.save(); reflTree(ctx, h.b, gx, gy, s, al * REFL_A * .8); ctx.restore(); }); }
    { const aD = inV(.7, 1); if (aD > .01) OILD.forEach((d, i) => {
        const [x0d, p, kind, tilt, sink, sd] = d, x = x0d - drift * (kind === 's' ? 0 : kind === 'b' ? .75 : kind === 'g' ? .9 : 1.05), q = GQ(p), s = z * p * .72, gx = (x - cx * p) * z + VW / 2, gy = hor + (wl - hor) * q;
        if (gx < -100 || gx > VW + 100 || (V3 && kind === 's')) return;
        const col = mix(tone(.7 - .4 * p), tone(.9), MISTY), wat = mix(tone(.4), tone(.84), Math.pow(1 - q, 1.1)), w = kind === 'b' ? 76 : kind === 'g' ? 150 : kind === 's' ? 10 : 50, h = kind === 'b' ? 144 : kind === 'g' ? 150 : kind === 's' ? 230 : kind === 't' ? 44 : 58, cw = kind === 'g' ? 230 : 110;
        const st = SUNK[i] != null ? G.t - SUNK[i] : -1, down = st < 0 ? 0 : Math.min(h + 10, .5 * .011 * st * st + .12 * st), gone = down >= h + 10;      // its own units: under gravity, slowly at first
        if (st < 0 && kind !== 's') FLOT_HIT.push({ i, x: gx, y: gy - .3 * (h - sink) * s, r: Math.max(24, w * s * 1.2) });
        if (!gone) {
          const bob = drift > 0 && st < 0 && kind !== 's' ? Math.sin(G.t * .012 + x0d) : 0, tip = st < 0 ? 0 : (kind === 'b' ? .25 : -.35) * smooth(0, 90, st);
          for (const m of [-1, 1]) { ctx.save(); ctx.globalAlpha = aD * (m < 0 ? REFL_A : 1); ctx.translate(gx, gy); if (m < 0) ctx.scale(1, -1); ctx.beginPath(); ctx.rect(-cw * s, -260 * s, 2 * cw * s, 260 * s); ctx.clip();      // build 663: its reflection first
          ctx.save(); ctx.scale(s, s); ctx.translate(0, sink + 2.5 * bob + down); ctx.rotate(tilt + tip + .05 * Math.sin(G.t * .007 + x0d * .3) * (drift > 0 && kind !== 's')); flotsam(ctx, kind, sd, col); ctx.restore(); ctx.restore(); }
          ctx.save(); ctx.globalAlpha = aD * (1 - smooth(h * .6, h + 10, down)); ctx.fillStyle = css(wat); ctx.beginPath(); ctx.ellipse(gx, gy + .5 * s, w * s, 4.5 * s, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.restore(); if (st < 0 && kind !== 's') ripplesAt(ctx, gx, gy, kind === 't' ? 44 * s : w * s * .6, s, x0d, .8, kind === 't');
        }
        if (st >= 0 && st < 420) {      // rings spreading on the water, flat (seen edge-on), and bubbles coming up after it
          ctx.save(); ctx.globalAlpha = aD; ctx.strokeStyle = css(mix(wat, LIGHT, .55)); ctx.lineWidth = Math.max(.6, 2 * s);
          for (const t0 of [0, 40, 90]) { const u = (st - t0) / 330; if (u <= 0 || u >= 1) continue; ctx.globalAlpha = aD * .55 * (1 - u); ctx.beginPath(); ctx.ellipse(gx, gy, (w + 260 * u) * s, (4 + 14 * u) * s, 0, 0, Math.PI * 2); ctx.stroke(); }
          ctx.fillStyle = css(mix(wat, LIGHT, .6));
          for (let k = 0; k < 7; k++) { const t0 = 20 + k * 38 + (k * 17 % 23), u = (st - t0) / 50; if (u <= 0 || u >= 1) continue;
            ctx.globalAlpha = aD * .7 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.arc(gx + ((k * 37) % 50 - 25) * s, gy - 2 * s - u * 6 * s, (2.5 + k % 3) * s, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore(); }
      }); }
    // BUILD 635 (owner: "for the heron, we can do a generated heron ... a bunch of interesting items that would be kind of in that landscape"):
    // a few farm things in the flood, one of each, spread out (the calm rule), from one painted sheet: a mailbox on its post in the swim, a
    // tyre and a pallet floating, a tractor sunk to its bonnet with a GREY HERON standing on it. The
    // heron lifts off as the boat comes: it crouches, then flies off ahead and up into the mist, wings beating slowly (four painted
    // poses). The one bird in the game, at the owner's word (the old rule: no birds). [name, x where he passes it, depth, metres wide, share under water, tilt]
    { const aT = inV(.7, 1); if (aT > .01) for (const [nm, meet, p, mw, sk, tl] of FTHINGS) { const im = PROPS[nm]; if (!im) continue;
        const s = z * p * .72, x = meet * p, gx = (x - cx * p) * z + VW / 2, gy = hor + (wl - hor) * GQ(p), w = mw * 98, h = w * im.height / im.width;
        if (gx < -w * s - 200 || gx > VW + w * s + 200) continue;
        const col = mix(tone(.7 - .4 * p), tone(.9), MISTY), t = propToned(nm, col),      /* build 692 (owner: "the objects in water like tire and tractor need to blend into mist more ... feel a tad busy"): half way to the mist's tone */ bob = (nm === 'tractor' || nm === 'mailbox' ? 0 : Math.sin(G.t * .012 + meet)) + 3 * pokeWob(nm, 110, .18);      /* build 659: touched, it rocks and bobs and settles */
        TOUCH_HIT.push({ id: nm, x: gx, y: gy - .35 * h * (1 - sk) * s, r: Math.max(26, w * s * .55), kind: { tractor: 'metal', mailbox: 'wood', pallet: 'wood', tyre: 'rubber', rowboat: 'hull' }[nm], ring: [gx, gy, s] });
        ctx.save(); ctx.globalAlpha = aT; ctx.translate(gx, gy);
        for (const m of [-1, 1]) { ctx.save(); if (m < 0) { ctx.globalAlpha = aT * REFL_A; ctx.scale(1, -1); }      /* build 663 (owner: "boat is reflected but poles and other items aren't - everything in non mucky part of water needs reflecting"): each mirrored at its own water line first, faint; the mud laid over later hides it where the water is mire */
          ctx.beginPath(); ctx.rect(-w * s, -h * 2 * s, 2 * w * s, h * 2 * s); ctx.clip();
          ctx.scale(s, s); ctx.translate(0, sk * h + 2 * bob); ctx.rotate(tl + .02 * bob + (nm === 'tractor' ? .012 : nm === 'mailbox' ? .05 : 0) * pokeWob(nm, 110, .18)); ctx.drawImage(t, -w / 2, -h, w, h); ctx.restore(); }
        ctx.fillStyle = css(mix(tone(.4), tone(.84), Math.pow(1 - (p - .3) / .7, 1.1)), .8); ctx.beginPath(); ctx.ellipse(0, .5 * s, w * .45 * s, 4 * s, 0, Math.PI, Math.PI * 2); ctx.fill();
        ripplesAt(ctx, 0, 0, w * s * .42, s, meet, .9, true);
        if (nm === 'tractor') { const H = HERON; if (!H.t0 && ph === 'ferry' && C2.x > meet - 330) H.t0 = G.t;
          const t = H.t0 ? G.t - H.t0 : -1, fl = t - 26, fr = t < 0 ? 'heron-stand' : t < 26 ? 'heron-crouch' : fl < HR_CLIMB ? (VANIM['heron-v'] ? 'heron-v' + (Math.floor(fl / 5) % 18) : HR_BEAT[Math.floor(fl / 5) % HR_BEAT.length]) : (VANIM['heron-v'] ? 'heron-v' + (Math.floor((fl - HR_CLIMB + HR_CLIMB) / 5) % 18) : HR_UP[Math.floor((fl - HR_CLIMB) / 7) % HR_UP.length]), hi = PROPS[fr] || PROPS['heron-up'];      /* build 658 (owner: "an intermediate sprite of heron mid flight and then going up"): the first beats level, with the climbing picture between strokes; then it climbs away, body tilted up */
          const ha = t < 0 ? 1 : 1 - smooth(330, 480, fl); if (t >= 22 && !H.called) { H.called = 1; heronCall(gx); }
          if (hi && ha > .01) { TOUCH_HIT.push({ id: 'heron', x: gx + (.16 * w - w / 2) * s, y: gy + (sk * h - .64 * h - 50) * s, r: 60 * s + 20, kind: 'heron' }); const hk = .97 / p, hh = 98 * hi.height * (hi.ou || 1) / 200 * hk, hw = hh * hi.width / hi.height, fx = hk * (fl > 0 ? 2.6 * fl + .009 * fl * fl : 0), fy = hk * (fl > 0 ? -46 * smooth(0, 60, fl) + 26 * smooth(70, 190, fl) - 5 * Math.sin(fl * .05) - 40 * smooth(300, 480, fl) : 0);      /* build 788 (owner: "the heron can fly more over the water and less up"): it lifts clear of the tractor, settles low and flies level over the water for some six seconds, rising only a little as the mist takes it */      /* build 752 (owner: the tractor further back, the tyre closer, the same size): the heron keeps its own size, drawn bigger in the tractor's smaller units */      /* climbing: it rises faster */
            const ht = propToned(fr, mix(col, tone(.3), .3)); ctx.globalAlpha = aT * ha; ctx.scale(s, s); ctx.drawImage(ht, .16 * w - hw / 2 + fx, sk * h - .64 * h - hh + 4 + fy, hw, hh); if (fl > 0) { ctx.globalAlpha = aT * ha * REFL_A * .55 * smooth(10, 70, fl); ctx.scale(1, -1); ctx.drawImage(ht, .16 * w - hw / 2 + fx, sk * h - .64 * h - hh + 4 + fy, hw, hh); } } }
        ctx.restore(); }
      // DUCKS TURNED DOWN (owner, build 760: "Remove ducks": do not bring back); was: A FEW DUCKS DRIFTING (build 753, owner: "a couple other things"): the painted ducks from the animals video, drifting slowly left, far off between the heron and the bear
      if (false && aT > .01 && ph === 'ferry' && VANIM['ducks-v'] && PROPS['ducks-v15']) { const p = .6, dx = 2700 - .05 * ferryT, ds = z * p * .72, dgx = (dx * p - cx * p) * z + VW / 2, dgy = hor + (wl - hor) * GQ(p), dw = 320, di = PROPS['ducks-v' + (Math.floor(G.t / 5) % 16)], dh = dw * di.height / di.width;
        if (dgx > -dw * ds - 100 && dgx < VW + dw * ds + 100) { const dcol = mix(mix(tone(.7 - .4 * p), tone(.9), MISTY), tone(.9), .4), dt = propToned('ducks-v' + (Math.floor(G.t / 5) % 16), dcol);
          ctx.save(); ctx.translate(dgx, dgy); ctx.save(); ctx.scale(1, -1); ctx.beginPath(); ctx.rect(-dw * ds, -dh * 2 * ds, 2 * dw * ds, dh * 2 * ds); ctx.clip(); ctx.scale(ds, ds); ctx.globalAlpha = aT * REFL_A * .8; ctx.drawImage(dt, -dw / 2, -dh + dh * .04, dw, dh); ctx.restore();
          ctx.beginPath(); ctx.rect(-dw * ds, -dh * 2 * ds, 2 * dw * ds, dh * 2 * ds); ctx.clip(); ctx.scale(ds, ds); ctx.globalAlpha = aT; ctx.drawImage(dt, -dw / 2, -dh + dh * .04, dw, dh); ctx.restore(); } }
      // A BEAR SWIMMING ACROSS, FAR OFF (build 745, owner: "let's do bear painted with multiple sprites to build simple animation"): one painted sheet
      // (sources/level2/bear/, about 15 cents), six pictures of one slow stroke, cycled; it moves left at its own slow pace while the boat goes right, head
      // and back above the water, a faint wake trailing behind, never turning toward the boat. Calm; at the far depth, half into the mist.
      // the power line (build 646, owner: "The near telephone pole should be in front of the boat. So they kind of pass under the line and between
      // the two poles ... the base can almost be going into the water off screen in front of us"): the far pole, with its transformer, stands
      // in the water across the way (here, so it is mirrored); the near one and the wires are drawn in front of the boat (drawNearPole)
      if (aT > .01 && PROPS['pole-can'] && ['ferry', 'look', 'help'].includes(ph)) { const P = poleAt('far'); if (P.gx > -200 && P.gx < VW + 200) { ctx.save(); ctx.translate(0, 2 * P.gy); ctx.scale(1, -1); poleDraw(ctx, 'pole-can', P, aT * REFL_A); ctx.restore(); poleDraw(ctx, 'pole-can', P, aT); } } }      // build 663: and its reflection
    // THE BEAR, build 781 (owner: "is bear even moving?"; the tree in front of the bear): it swims by its own clock (BEAR.t0), at a bear's pace, whether the boat goes or not; every stroke lifts and
    // dips it and leaves a ring on the water where it was; and it is drawn among the little trees by depth (the farther trees behind it, the nearer in front), not under all of them
    const bearDraw = () => { const a0 = inV(.7, 1); if (a0 <= .01 || ph !== 'ferry' || !VANIM['bear-v'] || !PROPS['bear-v23']) return;
      const p = .72, k = z * p, s = k * .72; if (!BEAR.t0) { if (boatOff < FERRY * .4) return; BEAR.t0 = G.t; BEAR.x = cx + (VW / 2 + 240 * s) / k; }
      /* build 784 (owner: "moves a little too fast now and bobs a little too fast... more lumbering and slow and epic"): .7 a tick (was 1.35), one great stroke in two and a half seconds (was 1.1), a surge forward with each, a little larger, a longer deeper roll; the pictures melt one into the next so the slow stroke stays smooth */ const V = .7, ST = 150, t = G.t - BEAR.t0, at = u => BEAR.x - V * u - 9 * Math.sin(u / ST * 6.283), gx = (at(t) - cx) * k + VW / 2, gy = hor + (wl - hor) * GQ(p), bw = 335; BEARX = gx;
      if (gx < -700 * s || gx > VW + 400 * s) return;
      const fr = t * 24 / ST, i0 = Math.floor(fr) % 24, bc = mix(mix(tone(.7 - .4 * p), tone(.9), MISTY), tone(.9), .12), im = propToned('bear-v' + i0, bc), im2 = propToned('bear-v' + (i0 + 1) % 24, bc), fk = fr % 1, bh = bw * im.height / im.width, w6 = t / ST * 6.283, lift = 6 * Math.sin(w6), tilt = .05 * Math.sin(w6 + 1.1), low = bh * .27;
      ctx.save(); ctx.lineWidth = Math.max(.8, 1.3 * z);
      for (let q = Math.floor(t / ST), m = 0; m < 4 && q - m >= 0; m++) { const u = t - (q - m) * ST, v = u / (4 * ST), rx = (26 + 210 * v) * s; ctx.strokeStyle = css(mix(tone(.6), LIGHT, .5)); ctx.globalAlpha = a0 * .5 * (1 - v); ctx.beginPath(); ctx.ellipse((at((q - m) * ST) + 40 - cx) * k + VW / 2, gy + 1, rx, rx * .1, 0, 0, 6.283); ctx.stroke(); }
      ctx.translate(gx, gy);
      for (const m of [-1, 1]) { ctx.save(); if (m < 0) ctx.scale(1, -1); ctx.globalAlpha = a0 * (m < 0 ? REFL_A * .8 : 1); ctx.beginPath(); ctx.rect(-bw * s, -bh * 2 * s, 2 * bw * s, bh * 2 * s); ctx.clip(); ctx.scale(s, s); ctx.translate(0, low - lift); ctx.rotate(tilt); ctx.drawImage(im, -bw / 2, -bh, bw, bh); if (im2) { ctx.globalAlpha *= fk; ctx.drawImage(im2, -bw / 2, -bh, bw, bh); } ctx.restore(); }
      ctx.strokeStyle = css(mix(tone(.7), LIGHT, .6)); ctx.globalAlpha = a0 * (.45 + .2 * Math.sin(w6)); ctx.lineCap = 'round';
      for (const m of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-bw * .4 * s, m * s); ctx.quadraticCurveTo(-bw * .05 * s, m * 5 * s, bw * .75 * s, m * 13 * s); ctx.stroke(); }
      ctx.restore(); };
    // the shrubs in the swamp and the fibre caught on them (SHRUBS, see build()); they come in with the mire's things, each
    // standing in the mire's rows at its own depth as the drums do, its foot sunk a little
    { const dk = inV(.55, .95); if (dk > .01) { ctx.globalAlpha = dk; const P = []; let bearIn = false;
        SHRUBS.forEach((h, i) => { if (!bearIn && h.p > .725) { bearIn = true; bearDraw(); ctx.globalAlpha = dk; } const s = z * h.p * .72 * h.sc * (h.b.n || 1), gx = (h.x - cx * h.p) * z + VW / 2, gy = hor + (wl - hor) * GQ(h.p) + 2 * s;
          const rr = Math.max(260, 30 + s * fibReach(h.b, 300 + i)); if (gx < -rr || gx > VW + rr || (V3 && h.x / h.p < HOME0 + 500)) return;      /* in 3D the near side is dry field: no drowned tree stands in it */
          if (help && !help.gone && ['ferry', 'look', 'hist', 'onway'].includes(ph)) { const b0 = X(HX + boatOff + Math.min(MIR * BOW, MIR * STERN)), b1 = X(HX + boatOff + Math.max(MIR * BOW, MIR * STERN)), d = Math.max(b0 - gx, gx - b1, 0) / z; ctx.globalAlpha = dk * smooth(20, 160, d); }      /* build 448: a little tree passing behind the hull looked to stand in the boat: it fades out there */
          putTree(ctx, h.b, gx, gy, s); ctx.globalAlpha = dk; drapeLines(ctx, h.b, 300 + i, gx, gy, s, h.tn, discX, lightCol, disc, cx, P); });      // build 332 (review: "lines sagging off both sides like tent ropes"): one tree in three carries fibre, one line over it and one long and low
        if (!bearIn) bearDraw();      /* build 784: with no nearer tree left the bear is drawn after them all */
        fibres(ctx, P, discX, lightCol, disc, cx); ctx.globalAlpha = 1; } }
    if (V3 && VALE < .95) { ctx.save(); ctx.globalAlpha = 1 - inV(.3, .95); F3.crops(ctx, V3C()); ctx.restore(); }      /* the orchard, the fence and the wheat (fields3d.js) */
    // --- everything near, painted apart so the water can mirror it: banks, oak, people, steps, lights ---
    const n = nearC.getContext('2d'); n.setTransform(1, 0, 0, 1, 0, 0); n.clearRect(0, 0, nearC.width, nearC.height);
    n.setTransform(S * z, 0, 0, S * z, S * (VW / 2 - cx * z), S * wl);
    const x0 = cx - VW / 2 / z - 20, x1 = cx + VW / 2 / z + 20, land = tone(.065), /* build 674 (owner: "characters tone should be similar to boat", then "make boat and them darker a hair"): on the water the men are tone .40 (was .3) and the boat .45 (was .5), so they sit in it */ fig = mix(tone((['help', 'drawn', 'ferry', 'look', 'hist'].includes(ph) ? .36 : .3) - .1 * warmth), [70, 54, 34], .25 * warmth);
    const HOME3 = V3 && cx < 1500;      /* in 3D the field needs no raised dark edge on the home side: it is one ground */
    n.fillStyle = css(land); if (!HOME3) { n.beginPath(); n.moveTo(x0, 0); for (let x = x0; x <= x1; x += 5 / z) n.lineTo(x, bankY(x)); n.lineTo(x1, 0); n.fill(); }
    // build 114 (owner: "tree trunk too close to help (and not tall enough?) his position is obscured slightly by trunk.
    // should tree be enlarged overall maybe"): the oak stands further right (OAK_X) and a little bigger (OAK_S)
    if (X(OAK_X - 420 * OAK_S) < VW + 50 && X(OAK_X + 330 * OAK_S) > -50) putTree(n, OAK, OAK_X, bankY(OAK_X) + 4, OAK_S);
    if (SHORE && !HOME3) {
      n.fillStyle = css(land);
      // the trunk flares smoothly into the ground on both sides, as an old oak's foot does
      { const g0 = bankY(OAK_X) + 4, fg = n.createLinearGradient(0, g0 - 60, 0, g0 - 6); for (let i = 0; i <= 6; i++) fg.addColorStop(i / 6, css(tone(lerp(.02, .065, smooth(.1, 1, i / 6))))); n.fillStyle = fg;      /* build 790 (owner: "blur this little sharp transition in final tree trunk"): the flare was all in the bank's tone, a hard edge across the darker trunk; now it runs from the trunk's own dark into the bank's */
        for (const sd of [-1, 1]) { const xa = OAK_X + sd * 30 * OAK_S, xb = OAK_X + sd * 115 * OAK_S, yb = bankY(xb) + 2;
          n.beginPath(); n.moveTo(OAK_X, g0 - 46); n.lineTo(xa, g0 - 40); n.bezierCurveTo(xa + sd * 10, g0 - 8, lerp(xa, xb, .5), yb - 2, xb, yb); n.lineTo(xb, yb + 3); n.lineTo(OAK_X, g0 + 3); n.closePath(); n.fill(); } n.fillStyle = css(land); }
      // beyond where people stand the shore is gently contoured: a few long, low swells and dips in one clean line
      // (drawn over the ground, which is unchanged)
      n.beginPath(); n.moveTo(x0, 2); for (let x = x0; x <= x1; x += 3 / z) n.lineTo(x, bankY(x) < -2 ? bankY(x) + 1 - hum(x) : 2); n.lineTo(x1, 2); n.closePath(); n.fill();
    }
    // build 98: the marker posts of the drowned road, in the land's dark tone (the water mirrors them)
    n.fillStyle = css(mix(land, tone(.35), .12));
    for (const q of POSTS) { if (q.bx < x0 - 20 || q.bx > x1 + 20) continue; n.save(); n.translate(q.bx, q.g); n.rotate(q.lean); if (BACK) bk(n, 'q' + Math.abs(Math.round(q.bx / 37)) % 6, -4.2, -q.h, 8.4, q.h); n.restore(); }
    if (ph === 'plain') drawFarMech(n, x0, x1);
    if (ph === 'plain') { n.save(); n.setTransform(S, 0, 0, S, 0, 0); drawBlasts(n, X, Y, z, 'far0'); n.restore(); }      /* build 781 (owner: the explosion should be IN FRONT of the distant harvester, and behind the pilgrim): the far strikes' smoke goes on the near layer right after the fields (the far harvester is drawn there) and before him */
    if (ph === 'plain') drawFieldsNear(n, x0, x1);
    if (V3 && ph === 'plain') feet3(n, x0, x1);      // build 276: the drone fields
    // Pliable. In the mire he is drawn later, straight onto the screen (pliMire): never mirrored, and after the mud
    // surface so its collar and strings lie on him (build 143)
    const pliIn = pli && PLIC.length && pli.mode === 'climb' && !pli.out;
    const pliMire = n => {
      if (pli.ot != null && PLOUT.length) { const p = pli.ot / (PLOUT.length - 1);
        MREC = 'P'; FIG_WET = { D: pli.maxY || 0, a: .78 }; FIG_DIP = 30 * (1 - smooth(.55, .75, p));
        figure(n, 'pli', PLOUT[Math.floor(pli.ot)], META.out, pli.x, pli.y, 1, fig, true, pli.alpha);
        FIG_DIP = 0; MREC = null; FIG_WET = null; return; }
        // wallowing he faces Christian (the same frames, mirrored about his own middle), then turns to his own side
        const im = PLIC[Math.floor(pli.ct || 0)], wk = pli.wal ? pli.wk : 1, fl = (1 - (pli.fa ?? -1)) / 2, cw = 2 * (META.climb.ax - plCen(Math.floor(pli.ct || 0))) * CHR_K;
        if (wk < .5) figure(n, 'pli0', PLI[pli.wf || 0], PLI_META, pli.wx, pli.sy, 1, fig, true, pli.alpha);      // build 395: a clean swap (a see-through double showed)
        MREC = 'P'; FIG_WET = { D: pli.maxY || 0, a: .78 }; FIG_DIP = 60 * (1 - smooth(.6, .8, (pli.ct || 0) / 119));
        // build 183: each picture of his climbing video melts into the next (12 a second, each held five ticks, was steppy)
        const f0 = Math.floor(pli.ct || 0), f1 = Math.min(PLIC.length - 1, f0 + 1), slide = pli.wal ? 0 : ((pli.ct || 0) - f0) * (plTop(f1) - plTop(f0)) * CHR_K;      // build 385: slid toward the next picture's height (smooth rising)
        const pc = pli.ct || 0, im2 = PLIC[Math.min(PLIC.length - 1, Math.floor(pc) + 1)], bk = 0 * pc;      // build 212: no melting of one picture into the next (two poses laid over each other read as a pale, see-through double outline)
        if (fl < .99) { const a2 = pli.alpha * (wk >= .5 ? 1 : 0) * (1 - smooth(.5, 1, fl)); figure(n, 'pli2', im, META.climb, pli.x + cw, pli.y + slide, 1, fig, true, a2); if (bk > .03) figure(n, 'pli2b', im2, META.climb, pli.x + cw, pli.y, 1, fig, true, a2 * bk); }
        if (fl > .01) { const a1 = pli.alpha * (wk >= .5 ? 1 : 0) * smooth(0, .5, fl); figure(n, 'pli', im, META.climb, pli.x, pli.y + slide, -1, fig, true, a1); if (bk > .03) figure(n, 'plib', im2, META.climb, pli.x, pli.y, -1, fig, true, a1 * bk); }
        FIG_DIP = 0; MREC = null; FIG_WET = null;
    };
    TALKM = talkMove(YM);
    if (pli && !pliIn) {
      if (pli.stop && pli.mode === 'follow' && PSTOP.length) {
        const t = pli.stop.t, L = PSTOP.length - 50, f = t < 50 ? Math.floor(t) : 50 + Math.floor(((u => u < L ? u : 2 * L - u))((t - 50) % (2 * L)));
        figure(n, 'plistop', PSTOP[Math.min(PSTOP.length - 1, f)], META.stop, pli.stop.x0, pli.y + FOOT_DROP * smooth(38, 49, t), pli.face, fig, pli.y > 2, pli.alpha);
      }
      else {
        if (pli.leave && pli.mode === 'follow') figure(n, 'plileave', PSTOP[pli.leave.f], META.stop, pli.leave.x, pli.y + FOOT_DROP * smooth(38, 49, pli.leave.f), pli.face, fig, pli.y > 2, pli.alpha * pli.leave.a);
        const st = pli.mode === 'follow' && PLI_ST ? pli.st || 0 : 0;
        if (pli.out) FIG_WET = { D: 58, a: .7 };      // out of the mire: wet to the waist
        if (st < 1) figure(n, 'pli', PLI[Math.floor(pli.anim) % (PLI.length || 1)], PLI_META, pli.x, pli.y, pli.face, fig, pli.y > 2 && !(PLIC.length && pli.mode === 'climb'), pli.alpha * (1 - smooth(.5, 1, st))); FIG_WET = null;
        if (st > 0) figure(n, 'plist', PLI_ST, PLI_ST_META, pli.x, pli.y, pli.face, fig, pli.y > 2, pli.alpha * smooth(0, .5, st));
      }
    }
    // Help: he comes out of the mist on the far bank, steps to the edge, kneels and holds out his hand
    // build 448: the boat and whoever is in it pitch and heave together on the water (BM), about a point six tenths back toward the stern
    const boatOn = help && !help.gone && ['ferry', 'look', 'hist', 'onway', 'on'].includes(ph); if (boatOn && ph !== 'ferry') boatMotion(0, 0);
    n.save(); if (boatOn) { const px = HX + boatOff + MIR * (BOW + .6 * (STERN - BOW)), pa = BM.pitch + BM.chop; n.translate(px, BM.heave); n.rotate(-MIR * pa); n.translate(-px, 0); }
    TALKM = null;
    const vt = mv ? mv.t : 0, lt = lift ? lift.t : -1, mixIn = lift ? clamp(lt / 3.2) : 0, talkH = talkMove(H), talkC = talkMove(PG);
    if (ph === 'drawn' || ph === 'ferry' || ph === 'hist' || ph === 'look' || ph === 'onway' || ph === 'on') {
      const d = ph === 'drawn' ? C2.done : 1;
      const hgo = help && help.boatGo ? 1 - smooth(560, 880, help.boatGo) : 1;
      if (NEWR()) {      // build 76: the haul's last picture melts into the two of them standing apart; Help stays in it, in his boat, and goes in it
        if (d < 1) { if (BOARD.ready) figure(n, 'lift', BOARD[BOARD.length - 1], BOARD_META, HX, 0, 1, fig, false, 1 - smooth(.5, 1, d)); else figure(n, 'lift', HAUL[HAUL_END], META.res, HX, 0, MIR, fig, false, 1 - d); }      // build 339: the boarding clip's last picture melts into them standing apart
        if (!(help && help.gone)) {
          if (ph !== 'drawn' && RISE.ready && help && help.back != null) { const t = help.back, f = backFrame(t), im = RISE[Math.round(f)];
            if (t < BACK_WALK) { FIG_S = RISE_K; figure(n, 'help', im, RISE_META, HX + boatOff + BACK_W, seatDy(f), -1, fig, false, hgo); FIG_S = 1; }      /* walking back, mirrored. build 778 (owner: when he goes back to sit down he is not in the right place): the walk across is drawn RISE_K (1.11) bigger since build 743, but his walk back, sitting down and the seat after were still drawn at 1.0, so he sat smaller and off his seat; now all at RISE_K */
            else if (help.give != null && WHIS.length) { const N = WHIS.length, g = help.give / SIT_TPF, wf = g < N ? g : g < N + 30 ? N - 1 : Math.max(0, 2 * N + 30 - g);      /* build 461: he holds out the whistle, holds it there, and his arm comes back */
              TALKM = talkH; FIG_S = RISE_K; figure(n, 'help', WHIS[Math.min(N - 1, Math.floor(wf))], WHIS_META, HX + boatOff + SEAT_X, SEAT_DY + SEAT_D2, 1, fig, false, hgo); FIG_S = 1; }
            else { TALKM = talkH; FIG_S = RISE_K; figure(n, 'help', im, RISE_META, HX + boatOff + seatX(f), seatDy(f) + seatD2(f), 1, fig, false, hgo); FIG_S = 1; } }      // sitting at the tiller (and seated from then on)
          else { TALKM = talkH; RCLIP = clipHelp(HX + boatOff + MIR * HAUL_SPLIT); figure(n, 'help', HAUL[HAUL_END], META.res, HX + boatOff, 0, MIR, fig, false, smooth(0, .5, d) * hgo); RCLIP = null; } }
      } else FIG_WET = liftWet(LIFT.length - 1); if (!NEWR() && d < 1) figure(n, 'lift', LIFT[LIFT.length - 1], META.lift, HX, HY(), 1, fig, true, 1 - d); FIG_WET = null;
      const hx0 = HX + (LIFT_HELP - META.lift.ax) * CHR_K, lv = help && help.lv;
      if ((help && help.gone) || NEWR()) {}
      else { TALKM = talkH || { sh: 0, sy: breath(3) }; figure(n, 'help', HELPF[0], META.help, hx0 + boatOff, HY(), 1, fig, false, d * (help && help.boatGo ? 1 - smooth(560, 880, help.boatGo) : 1)); }      // build 65: he stays in his boat, and goes in it
      { const kO = smooth(OAK_X - 300, OAK_X - 140, C2.x) * (1 - smooth(OAK_X + 140, OAK_X + 300, C2.x)), figO = mix(fig, tone(.08), .55 * kO);      // build 332 (review: "he walks in front of the oak's trunk and turns pale and see-through"): the gold in the branches lightened him over the dark trunk; there he is taken darker, solid
      TALKM = talkC; FIG_WET = NEWR() ? null : { D: C2.D || 0, a: .72 }; /* build 808: no dark wet band coming on him as the boarding clip ends and fading as he stands */ drawChr(n, figO, smooth(0, .5, d)); TALKM = null; FIG_WET = null; }
    } else {
      TALKM = vt > 0 ? null : talkH || { sh: 0, sy: breath(3) };      // not while he kneels and reaches: his hand must stay where Christian's meets it; standing, he breathes (build 120)
      if (help && NEWR()) {      // build 76: the 2100 Help: standing by the console as his boat comes in, then down on one knee in the bow, reaching
        if (help.w < HSEQ.length - 1) { if (WALKP.ready) { FIG_S = RISE_K; figure(n, 'help', WALKP[0], WALK_META, HX + boatOff, WALK_SEAT, 1, fig, false, help.a); FIG_S = 1; } else if (RISE.ready) { FIG_S = RISE_K; figure(n, 'help', RISE[RISE_FROM], RISE_META, HX + boatOff + seatX(RISE_FROM), SEAT_DY + seatD2(RISE_FROM), 1, fig, false, help.a); FIG_S = 1; } else figure(n, 'help', KNEEL[0], META.res, HX + boatOff, 0, MIR, fig, false, help.a); }
        else if (help.rise != null && WALKP.ready) { const f = Math.min(WALKP.length - 1, Math.floor(help.rise)); FIG_S = RISE_K; figure(n, 'help', WALKP[f], WALK_META, HX, WALK_SEAT * (1 - smooth(10, 30, f)), 1, fig, false, help.a); FIG_S = 1; }
        else if (help.rise != null) { const f = Math.min(RISE.length - 1, Math.floor(help.rise)); FIG_S = RISE_K; figure(n, 'help', RISE[f], RISE_META, HX + seatX(f), seatDy(f) + seatD2(f), 1, fig, false, help.a); FIG_S = 1; }
        else if (mixIn < 1) { const kf = Math.min(KNEEL.length - 1, Math.floor(vt)); FIG_S = KNEEL_K / gKneel(kf);      /* build 753 (owner: he gets small as he kneels, then grows at the end): the whole kneel is drawn KNEEL_K bigger, like the walk across. build 743 (owner: "when he walks across, that's when he gets small, make that 11% bigger"): the kneel is as it was; the walking-across picture is drawn 11% bigger instead (RISE_K) */ if (WALKP.ready && help.xf != null && help.xf < 1) { FIG_S = RISE_K; figure(n, 'help', WALKP[WALKP.length - 1], WALK_META, HX, 0, 1, fig, false, help.a * (1 - mixIn) * (1 - help.xf)); FIG_S = KNEEL_K / gKneel(kf); }      /* the clip's last picture melts into the kneel pack's, the same pose */
          figure(n, 'help', KNEEL[kf], META.res, HX, -7 * smooth(28, 54, kf), MIR, fig, false, help.a * (1 - mixIn) * (help.xf != null ? help.xf : 1)); FIG_S = 1; }
      }
      else if (help && help.w < HSEQ.length - 1) figure(n, 'help', HELPF[0], META.help, HX + boatOff, HY(), 1, fig, false, help.a);      // build 65: standing in his boat as it comes in
      else if (help && mixIn < 1) figure(n, 'help', HELPF[at(HELP_SRC, vt)], META.help, HX, HY(), 1, fig, false, help.a * (1 - mixIn));
      TALKM = null;
      // build 76: the haul: Help's side (right of HAUL_SPLIT) here, behind the hull; the pilgrim's side later, in front of it (haulLate)
      if (lift && NEWR() && BOARD.ready) haulLate = Math.min(HAUL_END, Math.floor(lt));      // build 339: the boarding clip is drawn whole, late (in front of the hull)
      else if (lift && NEWR()) { RCLIP = clipHelp(HX + MIR * HAUL_SPLIT); const hf = Math.min(HAUL_END, Math.floor(lt)), kb = 1 / gHaul(hf), bf = lerp(KNEEL_K / RGK, 1, smooth(50, 72, hf)) / kb;      /* build 775 (owner: he enlarges at the very end as he leans over and puts his arm out): measured (heads at drawn size), the haul's boatman was drawn .83 while the kneel ended at .91, so he shrank 12% at the join, then swelled 20% as he stood (.82 to 1.0, pictures 56 to 70). Now the kneel's .91 carries through the pull and eases to 1.0 only as he stands, pictures 50 to 72 */      /* build 753: it starts where the bigger kneel left him and eases to its own size */      /* build 700 (owner: "the boatman increases in size by maybe 10% in the reaching"): the haul's picture of him is about 9% bigger than the kneel's, so at the join he swelled; drawn smaller there, easing to its own size by picture 60, about his hand so the two hands stay joined */ FIG_S = kb * bf; figure(n, 'lift', HAUL[hf], META.res, HX + MIR * kb * (1 - bf) * HAND[0], kb * (1 - bf) * HAND[1], MIR, fig, false, mixIn); FIG_S = 1; RCLIP = null; haulLate = Math.min(HAUL_END, Math.floor(lt)); }
      else if (lift) { const lf = at(LIFT_SRC, lt); MREC = 'L'; FIG_WET = liftWet(lf); figure(n, 'lift', LIFT[lf], META.lift, HX, HY(), 1, fig, true, mixIn); MREC = null; FIG_WET = null; }
      chrLate = 0;
      if (!lift || mixIn < 1) { if (['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help'].includes(ph)) chrLate = 1 - mixIn; else if (WY2 && (V3 ? wyDz() < -.5 : inDitch() && low() > .5)) WY.fig = fig; else { TALKM = C2.reach > 0 ? null : talkC; if (WY2 && WY.wet && ph === 'plain') FIG_WET = { D: 92, a: .5 }; const dz = wyDz(); if (dz) { n.save(); dzT(n, S); } drawChr(n, fig, 1 - mixIn); if (dz) n.restore(); TALKM = null; if (WY2) FIG_WET = null; } }
    }
    if (ph === 'plain') drawFieldsFront(n, x0, x1);      // build 299: the sheds' walls in front of him
    // build 65: the boat's hull in front of whoever is in it (it hides their legs below the gunwale, as a boat's side does)
    if (help && !help.gone) drawBoat(n, HX + boatOff, help.boatGo ? 1 - smooth(560, 880, help.boatGo) : 1, land);
    // build 808 (owner: "his reflection changes tone ... make sure his reflection is same moment to moment"): while they are filmed boarding, the two men are laid on this near layer too, so the water's one true mirror has them all through (they had a fainter copy of their own till the clip ended, then the mirror's darker one)
    if (haulLate >= 0 && BOARD.ready && lift) figure(n, 'boardN', BOARD[Math.min(BOARD.length - 1, Math.floor(lift.t / HAUL_END * (BOARD.length - 1)))], BOARD_META, HX, 0, 1, fig, false, clamp(lift.t / 3.2));
    n.restore();      // build 448: the boat's pitch and heave
    // the lights he gathered
    // FEET IN THE SOFT GROUND (owner, build 114: feet "floating above ground a little - maybe sink them in a bit", and
    // the idea of "mud prints or feet sinking slightly in mud"): the land's own edge is laid again over the bottom of
    // everyone standing on it, a little ragged, so feet sink slightly into the ground; and faint wet prints (a little
    // sky caught in them) are left in the soft ground near the bog
    if (!HOME3) { n.fillStyle = css(land); n.beginPath(); n.moveTo(x0, 0); for (let x = x0; x <= x1; x += 3 / z) n.lineTo(x, bankY(x) < -2 ? bankY(x) - 1.2 - 1.6 * bankN(x * .09, 2) : 0); }      // build 115: only on real ground (it ran as a dark line along the bog) n.lineTo(x1, 0); n.fill();
    if (!HOME3) bankGrass(n, x0, x1);
    // REALISM IN THE BOG (build 129): drops are small dark streaks along their own flight (drawn with the mud surface,
    // after the mirror, since build 143); the low heave of mud round each body (mound) is now the collar of the surface
    if (0) for (const pr of prints) { const a = .22 * (1 - smooth(900, 1600, pr.t)); if (a < .01) continue; n.fillStyle = css(LIGHT, a); n.beginPath(); n.ellipse(pr.x, bankY(pr.x) + 1.2, 6, .9, 0, 0, 7); n.fill(); }
    // build 114 (owner: "not sure about light dots above pliable's head"): the lights he gathered are no longer shown
    // following him; they first appear behind his shoulder when he looks back, and fly to the steps
    // THE STEPS (build 365, owner: "the stepping stones don't show up any more - how does this fit with story in the book?").
    // The stones were no longer drawn: only the mist over them thinned and the lights stopped in the air. In the book
    // ({35}) the King's labourers laid "good and substantial steps ... through the very midst of this slough", hard to see
    // in foul weather; Christian, fleeing in fear, never looked for them ({33}). So: low flat stones lying in a line across
    // the slough, hidden until his lights find them; each light settles on its stone and leaves a warm edge on its top
    // build 396: each stone an uneven low shape (two humps), a small one beside it now and then, and its light a soft flat
    // warmth lying on it, not a bright line and dot
    for (const st of steps) { const c = smooth(0, .6, st.lit || 0); if (c < .01) continue;
      if (st.post) { n.save(); n.globalCompositeOperation = 'lighter'; glow(n, st.x, -st.h - 1, 16, mix(GLD, LIGHT, .25), .55 * c); n.restore(); continue; }
      const x0s = st.x - st.w, x1s = st.x + st.w, top = -st.h, k = st.lean * .04, hm = st.hump ?? .5, xm = lerp(x0s, x1s, hm);
      n.globalAlpha = c; n.fillStyle = css(mix(land, tone(.42), .22)); n.beginPath(); n.moveTo(x0s, 2);
      n.bezierCurveTo(x0s + 1, top * .5, lerp(x0s, xm, .5), top - k, xm, top * .82); n.bezierCurveTo(lerp(xm, x1s, .35), top * .7 + k, lerp(xm, x1s, .7), top * 1.05, x1s - 1, top * .35); n.lineTo(x1s, 2); n.closePath(); n.fill();
      if (st.sub) { const u = st.sub, ux = st.x + u.dx; n.beginPath(); n.moveTo(ux - u.w, 2); n.quadraticCurveTo(ux - u.w * .3, -u.h * 1.3, ux + u.w * .2, -u.h); n.quadraticCurveTo(ux + u.w, -u.h * .6, ux + u.w, 2); n.closePath(); n.fill(); }
      const sg = c * (.5 + .25 * (1 - smooth(.6, 1, st.lit || 0)));
      n.save(); n.globalAlpha = 1; n.globalCompositeOperation = 'lighter'; n.translate(st.x, top * .7); n.scale(1, .2); glow(n, 0, 0, st.w * 2.2, mix(GLD, LIGHT, .25), .5 * sg); n.restore(); n.globalAlpha = 1; }
    if (histA > .01 || travA > .01) memories(n);
    for (const mo of motes) { if (NO_POST_LIGHTS || (!mo.to && ph !== 'look')) continue;      // build 332 (review: "stray orange specks beside his head at the far bank"): with the post lights out they have nowhere to settle
      const a = (.55 + .3 * Math.sin(mo.tw * 1.7)) * (ph === 'look' ? smooth(0, 50, goldT) : 1); const fl = mo.to ? 1 - .55 * smooth(.15, 1, mo.to.lit || 0) : 1; mote(n, mo.x, mo.y, mo.to ? 3 * (.5 + .5 * fl) : 1.8, mo.to ? fl : a); }      // build 396: a settled light melts into its stone
    // BEHIND THE PEOPLE, NOT ACROSS THEM (build 128, owner: "you don't think white mist between mud and the character looks
    // strange?"): the thin mist over the water and the low mist round the two in the bog were drawn over the figures, so a
    // white band lay between each body and the dark mud it stands in. Both are now laid BEFORE the near picture: the
    // mist lies behind and beside them and their bodies go straight down into the mud. (On the plain, at the bog's edge,
    // the thin mist still lies over their feet, as the owner chose in build 115: see further down.)
    const threadsNow = () => { ctx.globalAlpha = .55 * look.mist; const o = (G.t * .15) % VW; ctx.drawImage(threads, -o, wl - 22, VW, 40); ctx.drawImage(threads, VW - o, wl - 22, VW, 40); ctx.globalAlpha = 1; };
    // (build 129: the low mist over the hidden steps lay across the two men's waists as well; it is behind the near picture now)
    const bank = (xa, xb, y0, h, rad, a, n, seed, flat) => { if (a <= .01) return; const R = rngS(seed);
      for (let i = 0; i < n; i++) { const u = R(), v = R() * R(), r = (.6 + .5 * R()) * rad * z, e = flat ? .25 + .15 * R() : .55 + .3 * R(), ph = R() * 6, k = .35 + .3 * R();
        const x = X(xa + u * (xb - xa) + Math.sin(G.t * .003 + ph) * 8), y = Y(y0 - v * h);
        if (x + r < 0 || x - r > VW) continue;
        ctx.globalAlpha = Math.min(1, a * k); ctx.drawImage(puff, x - r, y - r * e, 2 * r, 2 * r * e); }
      ctx.globalAlpha = 1; };
    if (!(V3 && ph === 'plain')) for (const st of steps) { const c = st.lit || 0; bank(st.x - 70 + c * 90, st.x + 70 + c * 90, 12, 10, 120, (1 - smooth(0, 1, c)) * (.55 + .3 * look.mist) * (ph === 'look' || ph === 'onway' || ph === 'on' ? 1 : fogS), 6, 11 + st.i, true); }
    // RIPPLES GO ROUND THEM (build 130, owner: "how do we make circles go around them?"). Each ripple was drawn whole, on top
    // of everything, in front of the body, so it lay before him like a hoop on the ground. Now its FAR half is drawn
    // here, before the near picture (the body hides its middle), and its NEAR half later, in front of him: the ripple
    // passes behind his waist and comes round in front. Ripples in thick mud: two slow dull swells to each, a dark trough
    // with a faint light on the near lip (bright thin rings read as clear water; broken pieces looked like a target).
    // ONE RING, GOING ROUND (build 143, owner: "upper half of mud circle and lower half should really tie together -
    // currently they seem like distinct halves"). Both halves are now the same ring: the same curve, the same weight and
    // tone, the same light lip, ending at exactly the same two points; the far half is only a little fainter. And both
    // are laid over the same mud: the far half used to go down before the dark churned mud, which then covered it.
    // The far half is kept off the banks (it would lie across their faces).
    const ripples = far => {
      if (far) { ctx.save(); ctx.beginPath(); ctx.rect(X(HOME0 + 15), 0, X(BANK0 - 12) - X(HOME0 + 15), VH); ctx.clip(); }
      ctx.lineCap = 'butt';
      for (const r of rings) {
        const u = r.t / 150, cxr = X(r.x), cyr = wl + 1 + r.y * z, a0 = far ? Math.PI : 0, a1 = far ? 2 * Math.PI : Math.PI;
        const wet = MUD_BAND ? wetAt(r.x) : 1;      // build 451: the level is all flood water now: every ring a water ripple, a thin light line with no dark trough (the dark mud trough read as a grey ring round him); build 132: in mud a slow dark swell; the more water there is, the quicker, wider and brighter the ring
        // build 310 (owner: "mud still acts little water - needs more viscosity"): in mud a ring is one slow, thick, dull swell that
        // eases to a stop close to where it began (u ** .45), with hardly any sheen; the second ring and the bright lip only in water
        const vis = 1 - smooth(.25, .75, wet), ue = lerp(u, Math.pow(u, .45), vis), n = wet > .4 ? 2 : 1;
        for (let i = 1; i <= n; i++) { const rx = (14 + i * 18 + ue * lerp(18, 78, wet)) * z * r.k, ry = rx * .08, a = (1 - u) * (1 - i * .28) * (far ? .82 : 1);
          ctx.lineWidth = lerp(3.4, 2.4 * (1 - .45 * wet), 1 - vis); if (MUD_BAND) { ctx.strokeStyle = css(DARK, .36 * a * (1 - .5 * wet)); ctx.beginPath(); ctx.ellipse(cxr, cyr, rx, ry, 0, a0, a1); ctx.stroke(); }
          ctx.lineWidth = 1; ctx.strokeStyle = css(LIGHT, (.24 + .4 * wet) * a * (1 - .8 * vis) * (MUD_BAND ? 1 : .45));      /* build 451: a quiet ripple */ ctx.beginPath(); ctx.ellipse(cxr, cyr + 1.9, rx, ry, 0, a0, a1); ctx.stroke(); }
      }
      if (far) ctx.restore(); };
    if (ph !== 'plain') threadsNow();
    if (FWA > .01 && !V3) { ctx.save(); ctx.globalAlpha = FWA; const gg = ctx.createLinearGradient(0, hor, 0, wl), gc = mix(tone(.4), tone(.8), .15); gg.addColorStop(0, css(gc, 0)); gg.addColorStop(.25, css(gc, .4)); gg.addColorStop(.8, css(gc, .4)); gg.addColorStop(1, css(gc, 0)); ctx.fillStyle = gg; ctx.fillRect(0, hor, VW, wl - hor); const gn = ctx.createLinearGradient(0, wl, 0, VH), nc = tone(.78); gn.addColorStop(0, css(nc, .0)); gn.addColorStop(.25, css(nc, .38)); gn.addColorStop(1, css(nc, .5)); ctx.fillStyle = gn; ctx.fillRect(0, wl, VW, VH - wl); ctx.restore(); }      /* build 760 (owner: "the water in front still doesn't look grey enough"): the near water lifted toward the same grey */      /* build 758 (owner: "more grey in far layers"): a grey wash over the far water, drawn after the mist, fading out at the waterline where he swims */
    // (build 785, owner: "there are like two suns at the same time at end ... keep the old one and remove the 'light' i added": build 761's break in the cloud and its rays are out: do not bring back)
    if (FWA > .01 && !V3) for (const v of ((typeof window !== 'undefined' && window.__FW) ? [window.__FW] : [1, 2])) { const rr = (() => { let sd = 5; return () => (sd = (sd * 16807) % 2147483647) / 2147483647; })(), y0 = wl + 6, H2 = VH - y0, off = GLX ?? cam.cx * z;      /* build 773 (owner: "I like options 1 and 2" for the foreground water as he first enters): the long soft swells (1) and the pale glints (2), both on by default, sliding with the camera like the water; window.__FW picks one for a test */
      ctx.save(); ctx.globalAlpha = FWA; ctx.beginPath(); ctx.rect(ph === 'plain' ? Math.max(0, X(WATER_L)) : 0, y0, VW, H2); ctx.clip();
      if (v === 1) { /* build 783 (owner: the just-in water too busy, more cohesive): five swells, not eleven, nearly in step so their crests do not cross, their light lines a third as strong */ for (let r = 0; r < 5; r++) { const q = Math.pow((r + 1) / 5, 1.5), y = y0 + q * H2 * .9, amp = 3 + 9 * q, wl2 = 420 + 520 * q, ph0 = r * .7, ox = off * (.7 + .3 * q); ctx.beginPath(); for (let x = -20; x <= VW + 20; x += 8) { const yy = y + Math.sin((x + ox) / wl2 * 6.283 + ph0) * amp * .5 + Math.sin((x + ox) / (wl2 * .43) + ph0 * 1.7) * amp * .2; x < 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.lineTo(VW + 20, VH); ctx.lineTo(-20, VH); ctx.closePath(); ctx.fillStyle = css(tone(.3), .06 + .06 * q); ctx.fill(); ctx.strokeStyle = css(tone(.95), .08 + .12 * q); ctx.lineWidth = 1.2 + 2 * q; ctx.beginPath(); for (let x = -20; x <= VW + 20; x += 8) { const yy = y + Math.sin((x + ox) / wl2 * 6.283 + ph0) * amp * .5 + Math.sin((x + ox) / (wl2 * .43) + ph0 * 1.7) * amp * .2; x < 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } }
      else if (v === 2) { ctx.globalCompositeOperation = 'lighter'; for (let n2 = 0; n2 < 60; n2++) { const q = Math.pow(rr(), 1.5), y = y0 + 6 + q * (H2 - 12), w = (60 + 360 * q) * (.5 + rr()), x0g = rr() * VW * 1.6, x = ((x0g - off * (.6 + .5 * q)) % (VW * 1.6) + VW * 1.6) % (VW * 1.6) - VW * .3, h = 1.2 + 4.5 * q; const g = ctx.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, css([240, 238, 230], .34 * (.5 + .5 * rr()))); g.addColorStop(1, css([236, 234, 226], 0)); ctx.save(); ctx.translate(x, y); ctx.scale(1, h / w); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.fillRect(x - w, y - w, 2 * w, 2 * w); ctx.restore(); } }
      else if (v === 3) { const g = ctx.createLinearGradient(0, y0, 0, VH); g.addColorStop(0, css(tone(.9), .0)); g.addColorStop(.1, css(tone(.95), .5)); g.addColorStop(.5, css(tone(.6), .3)); g.addColorStop(1, css(tone(.2), .62)); ctx.fillStyle = g; ctx.fillRect(0, y0, VW, H2);
        const cg = ctx.createRadialGradient(VW * .6, y0, 10, VW * .6, y0, VW * .45); cg.addColorStop(0, css(tone(.99), .65)); cg.addColorStop(1, css(tone(.97), 0)); ctx.save(); ctx.translate(VW * .6, y0); ctx.scale(1, 1.9); ctx.translate(-VW * .6, -y0); ctx.fillStyle = cg; ctx.fillRect(0, y0, VW, VH); ctx.restore(); }
      else if (v === 4) { for (let n2 = 0; n2 < 26; n2++) { const q = Math.pow(rr(), 1.2), y = y0 + 10 + q * (H2 - 30), x = rr() * VW, rx = (40 + 150 * q) * (.6 + rr() * .8); for (let k = 0; k < 4; k++) { ctx.strokeStyle = css(tone(.97), (.6 - k * .12) * (.55 + .45 * q)); ctx.lineWidth = 1.5 + 2.5 * q; ctx.beginPath(); ctx.ellipse(x, y, rx * (1 + k * .55), rx * (1 + k * .55) * .09, 0, 0, 6.283); ctx.stroke(); } } }
      ctx.restore(); }
    // ONE WATER (build 784, owner: "a lack of cohesion between the water that is between us and him and the water between him and the sky"): beyond him it was crisp dark streaks on pale, before him soft and dark with pale glints. Now one shade runs from the
    // far mist to our feet with no step at his water line, and the same long streaks and the same small lights lie on both sides of him, larger toward us
    if (ONEW > .01 && FARMUD2.length && !V3) { ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0); if (ph === 'plain') { ctx.beginPath(); ctx.rect(0, 0, VW, wl); ctx.rect(Math.max(0, X(WATER_L)), wl, VW, VH); ctx.clip(); } ctx.globalAlpha = ONEW;
      { const g = ctx.createLinearGradient(0, hor + 10 * z, 0, VH), u = (wl - hor - 10 * z) / (VH - hor - 10 * z), c = tone(.3); g.addColorStop(0, css(c, 0)); g.addColorStop(u * .5, css(c, .06)); g.addColorStop(u, css(c, .2)); g.addColorStop(Math.min(.99, u + .12), css(c, .1)); g.addColorStop(1, css(c, 0)); ctx.fillStyle = g; ctx.fillRect(0, hor + 10 * z, VW, VH - hor - 10 * z); }
      for (const [ri, row] of FARMUD2.entries()) { const q = row.q, p = .3 + .7 * q, gy = hor + (wl - hor) * q, hz = (.2 + .8 * q) * z; if (gy > VH + 20) break;
        ctx.fillStyle = css(tone(.34), .3 - .025 * ri); ctx.beginPath(); let mi = 0; for (const m of row.ps) { if (mi++ % 3 === 2) continue; const sx = (m.x - cx * p) * z + VW / 2, w = m.L * z * (1 + .25 * ri); if (sx > VW + 20 || sx + w < -20) continue; wavy(ctx, sx, gy, w, m.h * hz * .42, m.h * .15 * hz, m.s); } ctx.fill(); }
      { let sd = 23; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647; ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 46; i++) { const q = .35 + 1.5 * rr(), y = hor + (wl - hor) * q, k = .3 + .7 * q, W2 = VW * 1.6, x = ((rr() * W2 - (GLX ?? cx * z) * k) % W2 + W2) % W2 - VW * .3, w = (40 + 90 * q) * (.5 + rr()), h = .8 + 1.1 * q; ctx.save(); ctx.translate(x, y); ctx.scale(w, h); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css([240, 238, 230], .2)); g.addColorStop(1, css([240, 238, 230], 0)); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); } }
      ctx.restore(); }
    if (ONEW > .01 && PROPS['pole-can'] && ['ferry', 'look', 'help'].includes(ph)) { const P = poleAt('far'); if (P.gx > -200 && P.gx < VW + 200) { ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0); poleDraw(ctx, 'pole-can', P, inV(.7, 1)); ctx.restore(); } }      /* build 789 (owner: "the whiteish glint to water under boat should go behind telephone poles when they [pass]"): the far pole again over the small lights just laid */
    // LOW MIST ROUND THE TWO IN THE BOG (build 125, owner: "more fog beneath Christian and pliable when they're in [the] bog
    // but not as much near their faces"): a flat lens of mist hugs the surface round each of them, thickest at the mud
    // line and gone by chest height, so heads and shoulders stand clear above it
    { const low = (x, a, ry = 40) => { if (a <= .02) return; const mx = X(x), my = wl - 9 * z; if (mx < -200 || mx > VW + 200) return;
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, wl); ctx.clip(); ctx.translate(mx, my); ctx.scale(150 * z, ry * z); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);      // build 203: only above the surface (below it, on the darker mud, it showed as a pale grey disc under each man)
        g.addColorStop(0, css(tone(.93), .5 * a)); g.addColorStop(.5, css(tone(.93), .3 * a)); g.addColorStop(1, css(tone(.93), 0));
        ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); };
      if (['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help'].includes(ph)) { const deep = smooth(C_SINK + 10, SINK + DEEP, C2.y);      // the deeper he is, the lower and thinner it lies: his head must stay clear
        if (!NEWR()) low(C2.x + 6, (ph === 'fall' ? smooth(20, 120, C2.fallT) : 1) * (lift ? 1 - clamp(lift.t / 60) : 1) * (1 - .45 * deep), lerp(40, 13, deep)); }
      if (pli && pli.mode === 'climb' && !pli.out && pli.ot != null) low(pli.x + (lerp(META.out.b0, META.out.b1, smooth(0, .7, pli.ot / 119)) - META.out.ax) * CHR_K, 1 - smooth(.55, .8, pli.ot / 119));
      else if (pli && pli.mode === 'climb' && !pli.out) low(pli.x + (META.climb.ax - META.climb.c0) * CHR_K * (1 - .6 * smooth(.25, .7, (pli.ct || 0) / 119)), (pli.wk ?? 1) * (1 - smooth(.6, .85, (pli.ct || 0) / 119))); }
    { const vm = HWA > .01 ? HWA * inV(.7, 1) : 0; if (vm > .01) { ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0); const mg = ctx.createLinearGradient(0, hor - 16 * z, 0, hor + 34 * z); mg.addColorStop(0, css(LIGHT, 0)); mg.addColorStop(.5, css(LIGHT, .26 * vm)); mg.addColorStop(1, css(LIGHT, 0)); ctx.fillStyle = mg; ctx.fillRect(0, hor - 16 * z, VW, 50 * z); ctx.restore(); } }      /* build 753 (owner: the thin fog layer goes over the boatman's upper body as he stands: put it behind him) */
    if (WY2) drawWayRock(x0, x1);
    // IN 3D THE GROUND IS ONE PICTURE (build 1151, owner: "Why do rows beyond him not match row between us and him - why isn't this just one layer?"): it was drawn a second time over his soles, without the
    // mist that lay on the first, so it stepped at his feet. Now the finished ground itself is kept a moment (GND3) and laid back over the soles, the very same pixels; never draw the ground twice
    const keep3 = () => { if (!GND3 || GND3.width !== cv.width || GND3.height !== cv.height) GND3 = mk(cv.width, cv.height); const k = GND3.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'copy'; k.drawImage(cv, 0, 0); return k; };
    const soles3 = V3 && X(HOME0 + 200) > 0; if (soles3) { const sh = (x, y, rx, ry, a) => { if (x + rx < x0 || x - rx > x1) return; ctx.save(); ctx.translate(X(x), Y(y)); ctx.scale(rx * z, ry * z); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css(DARK, a)); g.addColorStop(.45, css(DARK, a * .7)); g.addColorStop(1, css(DARK, 0)); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); };
      // what stands on it darkens the ground at its foot, soft and flat (part of the ground, so it lies before and behind the foot alike)
      if (ph === 'plain') { if (!(WY2 && inDitch() && low() > 6) && C2.y < 4 + low()) { const p = dzP(); sh(dzX(C2.x + 4, p), dzY(bankY(C2.x) - 4, p), (FLD && FLD.pose ? 170 : 74) * p, 13 * p, .62); } for (const c of COVERS) { const g = bankY(c.x) + 2; if (c.kind === 'barn') { sh(c.x, g, SHED_W * .62, 26, .6); sh(c.x, g, SHED_W * .56, 12, .5); } else if (c.kind === 'mech' && NMECH && NMECH.c) sh(c.x - NMECH.c.width / NMECH.k * MECH_S * .06, g + 6, NMECH.c.width / NMECH.k * MECH_S * .52, 34, .6); else if (c.kind === 'tree') { const y = g + (c.dy ? c.dy + 1 : -5); sh(c.x - 30, y + 1, 150, 17, .42); sh(c.x, y, 58, 9, .75); } } for (const q of POSTS) if (q.g < 0) { sh(q.bx - 5, q.g - 5, 30, 6, .5); sh(q.bx, q.g - 5, 13, 4, .75); } }
      keep3(); }
    ctx.drawImage(nearC, 0, 0, VW, VH);
    if (soles3) { ctx.save(); ctx.beginPath(); ctx.moveTo(0, VH); for (let x = x0; x <= x1; x += 5 / z) ctx.lineTo(X(x), Y(bankY(x) - 1.2 - 1.6 * bankN(x * .09, 2))); ctx.lineTo(VW, VH); ctx.closePath(); ctx.clip(); ctx.drawImage(GND3, 0, 0, VW, VH); ctx.restore(); }
    if (V3 && WY2 && ph === 'plain') ditch3(S);
    if (V3 && ph === 'plain') F3.crops(ctx, V3C(), true);      /* build 1164 (owner: "Wheat should extend all the way to viewer"): the wheat, and the fence, between him and us */
    // GROUND FOG IN THE DRONE FIELDS (build 299, owner: "put a layer of fog on the ground so he blends in well and explains why drone doesn't see
    // him"): a low layer of mist lying on the fields, about knee high, drifting; standing he is in it to the knee, lying flat he is hidden in it
    // build 306 (owner: "can remove the haze (it's make ground layer be a strip i don't like"): no ground haze; lying flat he still takes its tone (GFOG)
    if (ph === 'plain') drawBlasts(ctx, X, Y, z, 0);      // build 466: the strike's smoke and earth, under the ground mist and the dusk
    // DARK GROUND MIST IN THE FIELDS (build 323, owner: "there still seems to be light mist on ground can you darken that mist and use it to
    // blend base of mech and cabin into ground and also hide pilgrim slightly when he dives down"): in front of everything near the ground,
    // a soft mist in the ground's own dark tone, thickest at the ground and gone by about a man's height lying flat; two drifting layers of
    // its texture over the gradient keep its top uneven, never a straight strip (build 305's even band was turned down)
    if (ph === 'plain') { const fa = (V3 ? 0 : 1) * (1 - smooth(-2750, -1550, C2.x)); if (fa > .01) {
        if (!MISTDK) { const c = mk(1024, 192), k = c.getContext('2d'); k.drawImage(farMist(), 0, 0, 512, 96, 0, 0, 1024, 192); k.globalCompositeOperation = 'source-in'; k.fillStyle = css(tone(.1)); k.fillRect(0, 0, 1024, 192); MISTDK = c; }
        // build 789 (owner: "mud layers should not go over big harvester shadow legs"): near the harvester the dark ground mist is put together on its own canvas and the far legs are cut out of it, so it lies behind them
        const mc = COVERS.find(q => q.kind === 'mech'), legs = NMECH && M3.gl && Math.abs(cam.cx - mc.x) < 1900, L = legs ? (MISTL && MISTL.width === cv.width && MISTL.height === cv.height ? MISTL : (MISTL = mk(cv.width, cv.height))) : null, ct = legs ? L.getContext('2d') : ctx;
        if (legs) { ct.setTransform(1, 0, 0, 1, 0, 0); ct.globalCompositeOperation = 'source-over'; ct.globalAlpha = 1; ct.clearRect(0, 0, L.width, L.height); ct.setTransform(S, 0, 0, S, 0, 0); }
        const y0 = Y(-70), y1 = Y(14), col = tone(.1), g = ct.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, css(col, 0)); g.addColorStop(.45, css(col, .3 * fa)); g.addColorStop(.75, css(col, .62 * fa)); g.addColorStop(1, css(col, .8 * fa)); ct.fillStyle = g; ct.fillRect(0, y0, VW, y1 - y0);
        const w = VW * 1.6, h = 120 * z;
        for (const [sp, pp, dy, al] of [[.025, .95, -8, .9], [-.018, 1, 8, .7]]) { ct.globalAlpha = fa * al; let x0 = (((G.t * sp - cx * pp * z) % w) + w) % w - w; tiles(ct, MISTDK, x0, w, Y(-34) + dy * z - h / 2, h); }
        if (legs) { ct.globalAlpha = 1; ct.globalCompositeOperation = 'destination-out'; ct.setTransform(S * z, 0, 0, S * z, S * (VW / 2 - cx * z), S * wl); farLegs(ct, mc.x, bankY(mc.x) + 14, true); ct.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.drawImage(L, 0, 0, VW, VH); }
        ctx.globalAlpha = 1; } }
    // DUSK AND COVER IN THE DRONE FIELDS (build 441, owner: "would be nice for level to feel more 'atmospheric' dark and light elements so it really
    // emphasises the hiding from the drones aspect"): the fields sink toward late dusk, darkest at the top and on the left, behind him, away from
    // the one light: a low pale glow on the right, where the drones come from. The REAL cover only (the shed and the harvester, the two things that
    // hide him) throws a long soft shadow left through the mist, away from that light; stepping into it he darkens with it, so hidden and seen
    // read at a glance. Bare trees throw none (they hide nothing). It eases out as the fields hand over to the flood.
    // build 442 (owner: "it's gotten a bit too dark overall - maybe light and dark back and forth more"): the dusk lighter, and it swings with
    // where he is, never with the clock: out in the open between covers the light comes back (exposed, seen), and it closes in dark round the
    // shed and the harvester (hidden), over a long walk each way (DUSK_R), so the picture breathes light, dark, light as he goes cover to cover
    if (ph === 'plain') { const fa0 = (1 - smooth(-2700, -1500, C2.x)) * (1 - smooth(-1500, -900, C2.x)); let nc = 0;
      for (const c of COVERS) if (c.kind === 'barn' || c.kind === 'mech') nc = Math.max(nc, 1 - smooth(250, DUSK_R, Math.abs(C2.x - c.x)));
      const fa = fa0 * (.42 + .58 * nc), op = fa0 * (1 - nc); if (FLD) FLD.dusk = fa;
      if (op > .01) { ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, 0, VW, 0); g.addColorStop(0, css(LIGHT, .03 * op)); g.addColorStop(1, css(LIGHT, .11 * op)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; }      /* the open: a pale lift, stronger toward the light */
      if (fa > .01) {
        { const g = ctx.createLinearGradient(0, 0, VW, 0); g.addColorStop(0, css(DARK, .42 * fa)); g.addColorStop(.5, css(DARK, .24 * fa)); g.addColorStop(.85, css(DARK, .08 * fa)); g.addColorStop(1, css(DARK, .03 * fa)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); }
        { const g = ctx.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, css(DARK, .3 * fa)); g.addColorStop(1, css(DARK, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, hor); } }
      if (fa0 > .01) {
        { ctx.globalCompositeOperation = 'screen'; const gx = VW * 1.02, gy = hor - 20 * z, g = ctx.createRadialGradient(gx, gy, 0, gx, gy, VW * .55); g.addColorStop(0, css(LIGHT, (.2 + .14 * (1 - nc)) * fa0)); g.addColorStop(.5, css(LIGHT, .08 * fa0)); g.addColorStop(1, css(LIGHT, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; }
        { const D = 10, w = Math.ceil(VW / D), h = Math.ceil(VH / D); if (!SHADE || SHADE.width !== w || SHADE.height !== h) SHADE = mk(w, h);      /* the shadows drawn small and stretched up: every edge soft */
          const k = SHADE.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, w, h); k.setTransform(1 / D, 0, 0, 1 / D, 0, 0); k.fillStyle = css(DARK);
          const poly = (pts, a) => { k.globalAlpha = a; k.beginPath(); pts.forEach(([x, y], q) => q ? k.lineTo(X(x), Y(y)) : k.moveTo(X(x), Y(y))); k.closePath(); k.fill(); };
          let any = false;
          for (const c of COVERS) {
            if (c.kind === 'barn' && NSHED) { const W = SHED_W, H = W * NSHED.height / NSHED.width, g = bankY(c.x) + 10, l = c.x - W / 2, eave = g - H * .62, L = Math.min(1500, 2.6 * H * .62);
              if (X(c.x) < -40 || X(l - L) > VW + 40) continue; any = true;
              for (const f of [.7, .45, .25]) poly([[l + W * .04, g - 5], [l - L * f * .55, g - 5], [l - L * f * .55, g + 5], [l + W * .04, g + 5]], .09); }      /* build 762 (owner: "the shadow on the shed still looks off": simpler and more aligned): the wedge up the wall is gone; three flat bands lie along the ground to the left of the shed, each shorter than the last, so the shadow tapers and stays level */
            else if (c.kind === 'mech' && NMECH && MECH_SHADE) {      /* build 582: off (owner: "revise or remove") */ const g = bankY(c.x) + 14, hw = -NMECH.x0 * MECH_S, l = c.x - hw, r = c.x + hw * .7, belly = g + NMECH.y0 * MECH_S * .5, L = Math.min(1700, 2.2 * (g - belly));
              if (X(r) < -40 || X(l - L) > VW + 40) continue; any = true;
              for (const f of [.25, .5, .72]) { const tp = belly + (g - belly) * f; poly([[l + hw * .2, tp], [r - hw * .05, tp], [r - hw * .15, g + 4], [l + hw * .1, g + 4]], .11); }      /* the shade under its belly, pooling toward the ground between its legs, where he hides */
              for (const f of [1, .6]) { const tp = belly + (g - belly) * .55; poly([[l + hw * .3, tp], [l + hw * .1, tp], [l - L * f, g + 4], [l + hw * .45, g + 4]], .13); } } }
          if (any) { ctx.globalAlpha = fa0; ctx.imageSmoothingEnabled = true; ctx.drawImage(SHADE, 0, 0, w * D, h * D); ctx.globalAlpha = 1; } } } }
    // build 341 (owner: "we highlight ground first time drone shows up"): while the first drone waits, and once after a restart while a drone
    // has him, the ground round him glows softly, slowly breathing: a flat pale pool of light over the dark ground mist, no ring, no box
    if (ph === 'plain' && FLD) { const on = FLD.lesson ? 1 : FLD.glowT && G.t - FLD.glowT < 900 && FLD.pass && (FLD.pass.ph === 'lock' || FLD.pass.ph === 'dive') ? 1 : 0; FLD.glowA = (FLD.glowA || 0) + (on - (FLD.glowA || 0)) * .05;
      if (FLD.glowA > .01) { const a = FLD.glowA * (.4 + .18 * Math.sin(G.t / 22)); ctx.save(); ctx.translate(X(C2.x), Y((C2.y || 0) + 4)); ctx.scale(z, z * .1);
        const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, 420); gr.addColorStop(0, css(LIGHT, a)); gr.addColorStop(.5, css(LIGHT, a * .45)); gr.addColorStop(1, css(LIGHT, 0)); ctx.fillStyle = gr; ctx.fillRect(-420, -420, 840, 840); ctx.restore(); } }
    if (ph === 'plain') drawBush(ctx, X, Y, z);
    if (ph === 'plain') drawFieldDrones(ctx, X, Y, z);
    // BUILD 98: the drone over the fields (a small quadcopter side on, as in Level 1), in the dark tone of the near things
    if (drone) { const D = drone, x = X(D.x), y = Y(D.y), k = z, a = .6 * (D.ph === 'leave' ? 1 - smooth(200, 320, D.t) : 1), la = D.ph === 'leave' ? .6 * (1 - smooth(0, 40, D.t)) : a;      /* build 634 (owner, the water review: a stray line across the sky as he falls in): once he is in the water the last drone climbs away and its line, which hung from it across the sky, fades out at once */
      if (x > -60 && x < VW + 60) { const [ex, ey] = fpvDrone(ctx, x, y, k * FIRST_DK, D.rot || 0, ldir(D), css(tone(.18 + .25 * look.mist)), { light: Math.sin(G.t / 9) > 0 });      // build 287: its lean is its flight; its line the one it laid
        if (la > .01) trailDraw(ctx, D.tr, X, Y, ex, ey, lineCol(), la, Math.max(.8, 1.1 * k)); }
      else if (la > .01) trailDraw(ctx, D.tr, X, Y, null, null, lineCol(), la, Math.max(.8, 1.1 * k)); }
    // --- the mirror: the near picture upside down under the water line, in thin strips that wander more the nearer they are ---
    const wx0 = Math.max(0, X(WATER_L));
    // the mirror below is laid over all past WATER_L; where that is still field, the ground as it now stands is kept, cut to the land's own shape, and put back after it
    const LAND3 = V3 && wx0 < VW && X(HOME0 + 500) > 0; if (LAND3) { const k = keep3(); k.setTransform(DPR, 0, 0, DPR, 0, 0); k.globalCompositeOperation = 'destination-in'; F3.ground(k, V3C(), HOME0 + 10, true, .5); k.globalCompositeOperation = 'destination-out'; k.fillStyle = '#000'; k.fillRect(0, 0, VW, wl); }
    if (wx0 < VW) {
      // build 260: strips one picture-pixel high (they were two, each upright inside, so every slanting edge of the oak's
      // reflection came out as a staircase)
      // build 784 (owner: the front of the boat not smooth): the rows are whole pixels of the screen, laid edge to edge (they overlapped by a part of one, and every slanting edge, the bow's most of all, showed as a comb)
      { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const top = Math.round(wl * S), n1 = cv.height - top, sm = ctx.imageSmoothingEnabled;
      for (let r = 0; r < n1; r++) { const y = r / S, d = y / (VH - wl), dx = (wob(y * .045 + G.t * .004, 2) - .5) * (1 + 6 * d) + Math.sin(y * .12 + G.t * .02) * d * 1.2;      // build 260: a gentler, slower wander (the big per-row jitter tore the oak's reflection into sawteeth)
        if (top - r - 1 < 0) break; ctx.globalAlpha = lerp(.9, .56, d);
        ctx.drawImage(nearC, wx0 * S, top - r - 1, (VW - wx0) * S, 1, (wx0 + dx) * S, top + r, (VW - wx0) * S, 1); }
      ctx.imageSmoothingEnabled = sm; ctx.restore(); }
      ctx.globalAlpha = 1;
    }
    // MIRE, NOT A MIRROR, WHERE THEY FLOUNDER (build 123, owner: "the reflection [is] stunningly beautiful but i'm not sure it
    // works where characters are (maybe where tree is it could be watery-er)"). The clear mirror belongs to still water:
    // under the oak and along the far bank, where it is now a little stronger. Across the slough where they fall and wade
    // the surface is thick mud with only a dull sheen (mud(x): thickest by the home bank, clearing toward the far side),
    // and wherever someone has just heaved or splashed it is churned for a few seconds (churns, fed by splash()) and then
    // settles. It is laid over the mirror in narrow upright bands of the mire's own tones. The grip and the lift at the
    // far bank are left clear on purpose.
    if (wx0 < VW) {
      const g = ctx.createLinearGradient(0, hor, 0, VH); g.addColorStop(0, css(tone(.86))); g.addColorStop(.3, css(tone(lerp(.7, .78, look.mist)))); g.addColorStop(1, css(tone(lerp(.44, .56, look.mist))));
      // build 127 (owner: "let's see more of the mud instead"): the mire is a shade darker than the water, and where it has
      // just been churned a dark wet patch shows at the surface round whoever is struggling, with the rings lying on it
      const gd = ctx.createLinearGradient(0, wl, 0, wl + 44 * z); gd.addColorStop(0, css(tone(.24), .72)); gd.addColorStop(.4, css(tone(.3), .36)); gd.addColorStop(1, css(tone(.34), 0));      // build 143: from the surface down; above it the mud surface itself (collars) meets the bodies
      const bw = 5; mudCh.length = 0; mudGd = gd;
      // the mud, laid over the mirror through the map of mud and pools; wherever someone has just churned it, a pool is
      // stirred to mud for a few seconds (churns) and then clears again. (Christian in the mire is drawn after the mirror
      // is made, chrLate, so he never has a reflection: where he flounders no pool would stay clear.)
      if (!mudC || mudC.width !== cv.width || mudC.height !== cv.height) mudC = mk(cv.width, cv.height);
      { const mc = mudC.getContext('2d'); mc.setTransform(S, 0, 0, S, 0, 0); mc.globalCompositeOperation = 'source-over'; mc.globalAlpha = 1; mc.clearRect(0, 0, VW, VH);
        mc.imageSmoothingEnabled = true; mc.drawImage(mudMap, X(MUD_X0), wl + 1, MUD_W * z, MUD_H * z);
        { const g = mc.createLinearGradient(X(HX - 700), 0, X(HX - 200), 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); mc.globalCompositeOperation = 'destination-out'; mc.fillStyle = g; mc.fillRect(Math.max(0, X(HX - 700)), wl, VW, VH - wl); mc.globalCompositeOperation = 'source-over'; }      // build 332 (review: "the dark mud blobs in the foreground read as a repeating camouflage pattern at the rescue"): fewer toward the rescue, more still water
        for (const c of churns) { const a = Math.min(1, c.a * 2.2), mx = X(c.x); if (mx < -200 || mx > VW + 200) continue;
          mc.save(); mc.translate(mx, wl); mc.scale(105 * z, 95 * z); const q = mc.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(255,255,255,' + a + ')'); q.addColorStop(.6, 'rgba(255,255,255,' + a * .85 + ')'); q.addColorStop(1, 'rgba(255,255,255,0)');
          mc.fillStyle = q; mc.fillRect(-1, 0, 2, 1); mc.restore(); }
        // build 396: CALMER MUD. In the bog the gaps between the rows of mud showed as many small pale dashes (water); now they are
        // mostly filled over the middle and near mire (the still water under the oak is kept), and the old pools' dark wet rims
        // and patches (mudDk) lie on it as broad dark wet ground
        if (nearDk > .01) { if (!MCOV) MCOV = mk(96, 54); const m = MCOV.getContext('2d'), sx = 96 / VW, sy = 54 / VH; m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, 96, 54);
          const gx = m.createLinearGradient(X(-440) * sx, 0, X(-180) * sx, 0); gx.addColorStop(0, 'rgba(255,255,255,1)'); gx.addColorStop(1, 'rgba(255,255,255,0)'); m.fillStyle = gx; m.fillRect(0, 0, 96, 54);
          const gy = m.createLinearGradient(0, wl * sy, 0, 54); gy.addColorStop(0, 'rgba(0,0,0,' + (.55 * nearDk) + ')'); gy.addColorStop(1, 'rgba(0,0,0,' + (.92 * nearDk) + ')');
          m.globalCompositeOperation = 'destination-in'; m.fillStyle = gy; m.fillRect(0, 0, 96, 54); m.globalCompositeOperation = 'source-over';
          mc.save(); mc.beginPath(); mc.rect(0, wl + 1, VW, VH); mc.clip(); mc.drawImage(MCOV, 0, 0, VW, VH); mc.restore(); }
        mc.globalCompositeOperation = 'source-in'; const q = mc.createLinearGradient(0, hor, 0, VH); q.addColorStop(0, css(tone(.64))); q.addColorStop(.3, css(tone(lerp(.5, .56, look.mist)))); q.addColorStop(1, css(tone(lerp(.3, .38, look.mist))));      // build 202: the mire a clear step darker than the sky (it was nearly the sky's own pale, and read as mist or water): heavy earth under a bright horizon, the pools bright in it
        mc.fillStyle = q; mc.fillRect(0, wl, VW, VH - wl);
        mc.globalCompositeOperation = 'source-atop'; mc.drawImage(mudLt, X(MUD_X0), wl + 1, MUD_W * z, MUD_H * z);      // build 257
        if (nearDk > .01) { mc.globalAlpha = .85 * nearDk; mc.drawImage(mudDk, X(MUD_X0), wl + 1, MUD_W * z, MUD_H * z); mc.globalAlpha = 1; }
        if (ph === 'wade' || ph === 'stuck' || ph === 'help') { const k = ph === 'wade' ? smooth(WADE0 + 150, WADE0 + 600, C2.x) : 1;      // build 700 (owner: "once we get a good distance into water, the half circle of darkness under him - please remove"): the patch of mud under the swimmer is cleared, softly
          if (k > .01) { mc.save(); mc.globalCompositeOperation = 'destination-out'; mc.translate(X(C2.x), wl + 8 * z); mc.scale(1, .3); const rg = mc.createRadialGradient(0, 0, 0, 0, 0, 1300 * z); rg.addColorStop(0, 'rgba(0,0,0,' + k * .5 + ')'); rg.addColorStop(.35, 'rgba(0,0,0,' + k * .38 + ')'); rg.addColorStop(.7, 'rgba(0,0,0,' + k * .14 + ')'); rg.addColorStop(1, 'rgba(0,0,0,0)'); mc.fillStyle = rg; mc.fillRect(-1300 * z, -1300 * z, 2600 * z, 2600 * z);      /* build 741 (owner: the mud under him is lighter and does not match the mud beyond): half as strong and about two and a half times as wide, so it fades into the mud round it instead of showing as a pale lens */ mc.restore(); } }
        mc.globalCompositeOperation = 'source-over'; }
      { const tgt = ['help', 'drawn', 'ferry', 'hist', 'look', 'on'].includes(ph) && (help || ph !== 'help') ? MUD_OPEN : ph === 'wade' || ph === 'stuck' || ph === 'help' ? lerp(.12, MUD_OPEN, SWP) : ph === 'fall' || ph === 'pli' ? .12 : ph === 'plain' ? lerp(1, .12, smooth(-2100, -1450, C2.x)) : 1;      /* build 781 (owner: when he says "my pack is dragging me down" the water flickers and changes quick): ph is 'help' with no boat yet for a while, which fell through to 1 and blackened the mire, then back when the boat came */      /* build 743 (owner: the water before the boatman comes is dark in front and pale behind, a break; after he comes it is pale all through, which they like): the swim now has most of it */ mudA += (tgt - mudA) * (ph === 'plain' ? 1 : .025); }      /* build 634 (owner, the water review: flat dark blotches on the water by the boat): out on the open water the old mire's patches fade to a breath (MUD_OPEN), leaving the still reflections */
      ctx.globalAlpha = mudA; ctx.drawImage(mudC, 0, 0, VW, VH); ctx.globalAlpha = 1;
      for (let sx = Math.floor(wx0 / bw) * bw; sx < VW; sx += bw) {
        const x = (sx + bw / 2 - VW / 2) / z + cx;
        let ch = 0;
        for (const c of churns) { if (c.slow) continue; const u = (x - c.x) / 75; if (u > -2.6 && u < 2.6) ch = Math.max(ch, Math.min(1, c.a * 2.2) * Math.exp(-u * u)); }      // the strongest one counts (summed, many churns made a flat slab with hard ends)
        if (ch > .01) mudCh.push([sx, Math.pow(ch, 1.4)]);
      }
      ctx.globalAlpha = 1;
    }
    // over the plain the near ground is land, not water: it ends in a soft edge where the bog begins
    // build 279: as the valley comes in it greys toward the flood's own tone and melts into it over a long soft edge (it was near
    // black, faded over 140, and stood as a dark block against the pale water)
    if (V3) { if (LAND3) { ctx.drawImage(GND3, 0, 0, VW, VH); } }
    else if (wx0 > 0) { const fg = mix(land, tone(lerp(.4, .5, look.mist)), .6 * VALE), e = lerp(140, 420, VALE) * z, g = ctx.createLinearGradient(wx0 - 10, 0, wx0 + e, 0);
      g.addColorStop(0, css(fg)); g.addColorStop(.5, css(fg, .45)); g.addColorStop(1, css(fg, 0)); ctx.fillStyle = g; ctx.fillRect(0, wl - 1, Math.min(VW, wx0 + e), VH - wl + 1); fieldEarth(X, wl, z, wx0, e, 1 - VALE);
      if (VALE > .02) { const g2 = ctx.createLinearGradient(wx0 - 200 * z, 0, wx0 + 20 * z, 0); g2.addColorStop(0, css(land)); g2.addColorStop(1, css(land, 0)); ctx.fillStyle = g2; for (let i = 0; i < 16; i++) { const u = 1 - i / 16; ctx.globalAlpha = VALE * u * u; ctx.fillRect(0, wl - 1 + i * 5 * z, Math.min(VW, wx0 + 20 * z), 5 * z + .5); } ctx.globalAlpha = 1; } }      /* build 813 (review): the field's dark goes down into the grey softly; it ended in a hard straight line */
    // WET SHADOWS AND SHORE MIST (build 257, owner: "all grey underneath them - maybe we should put in some shadows ... the
    // dark shore on two sides is too thin and high contrast - maybe make it reflect or shadow down and maybe some mist to
    // blend in"). Under everyone standing in the mud, and under the home bank (which stands on mud, so has no mirror), wet
    // mud gives back a dull dark smear of what stands on it: the figure's (or the bank's) own outline turned down, squashed
    // and blurred (drawn small and stretched), dark at the surface and gone a short way down. Not a mirror (no detail, no
    // light), not a disc (it has the body's own lumpy shape). Then a thin low mist lies along both shores at the water line,
    // so the black banks melt into the slough instead of sitting on it as hard slivers.
    // build 317 (owner: "the shadow now looks kinda pixelized"): at a sixth of the size the squashed figure was only a few rows
    // tall and its edge stepped when stretched back up; now soft across (KX) but four times the rows down (KY)
    // build 319 (owner: "still looks pixelated because of how it acts with the strips of mud"): its own edges (the squashed
    // outline) lined up with the thin strips of mud and pools and read as steps; now it is blurred smoothly in stages (down to a
    // quarter and back up through a half, each step bilinear) into one soft darkening with no edges, and laid a little fainter
    { const KX = 3, KY = 1.5, W = Math.ceil(VW / KX) + 2, H = Math.ceil((VH - wl) / KY) + 2;
      if (!shC || shC.width !== W || shC.height !== H) shC = mk(W, H);
      const s = shC.getContext('2d'); s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'source-over'; s.globalAlpha = 1; s.clearRect(0, 0, W, H);
      s.setTransform(z / KX, 0, 0, z / KY, (VW / 2 - cx * z) / KX, 0);
      const hx1 = Math.min(x1, HOME0 + 60);
      if (hx1 > x0 && !V3) { s.save(); s.scale(1, -1.5); s.fillStyle = '#000'; s.beginPath(); s.moveTo(x0, 0); for (let x = x0; x <= hx1; x += 4 / z) s.lineTo(x, bankY(x) < -2 ? bankY(x) - hum(x) : 0); s.lineTo(hx1, 0); s.fill(); s.restore(); }
      if (FIG_SHADOW) for (const r of SH0) { if (r.x < WATER_L - 40) continue; const r0 = r.meta.ground - r.y / CHR_K;
        s.save(); s.globalAlpha = r.a; s.translate(r.x, 0); s.scale(r.face * CHR_K, -CHR_K * .42); s.drawImage(r.im, (r.cr ? r.cr[0] : 0) - r.meta.ax, (r.cr ? r.cr[1] : 0) - r0); s.restore(); }
      s.setTransform(1, 0, 0, 1, 0, 0); s.globalAlpha = 1;
      s.globalCompositeOperation = 'source-in'; s.fillStyle = css(tone(.1)); s.fillRect(0, 0, W, H);
      s.globalCompositeOperation = 'destination-in'; { const g = s.createLinearGradient(0, 0, 0, 58 * z / KY); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.35, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); s.fillStyle = g; s.fillRect(0, 0, W, H); }
      s.globalCompositeOperation = 'source-over';
      const w2 = Math.ceil(W / 2), h2 = Math.ceil(H / 2), w4 = Math.ceil(W / 4), h4 = Math.ceil(H / 4);
      if (!SHB || SHB[0].width !== w2 || SHB[0].height !== h2) SHB = [mk(w2, h2), mk(w4, h4), mk(w2, h2)];
      const [b2, b4, u2] = SHB, c2 = b2.getContext('2d'), c4 = b4.getContext('2d'), cu = u2.getContext('2d');
      for (const c of [c2, c4, cu]) { c.imageSmoothingEnabled = true; c.globalCompositeOperation = 'copy'; }
      c2.drawImage(shC, 0, 0, w2, h2); c4.drawImage(b2, 0, 0, w4, h4); cu.drawImage(b4, 0, 0, w2, h2);
      ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .5; ctx.drawImage(u2, 0, 0, w2, h2, 0, wl, w2 * 2 * KX, h2 * 2 * KY); ctx.globalAlpha = 1; if (wx0 > 0 && !V3) bandBlend(wl, z, wx0, lerp(140, 420, VALE) * z, 1 - VALE);
      // the mist along the shores: one long flat layer lying on the water line, thickest over the bank's foot, thinning
      // upward over the land and quickly downward over the mud; it fades in and out along the shore (no round puffs: they
      // read as pale discs)
      const MH = Math.ceil(44 * z), M = ctx.createLinearGradient(0, wl - 30 * z, 0, wl + 14 * z), ma = .34 + .22 * look.mist, mc0 = tone(.9);
      M.addColorStop(0, css(mc0, 0)); M.addColorStop(.45, css(mc0, ma * .55)); M.addColorStop(.7, css(mc0, ma)); M.addColorStop(.82, css(mc0, ma * .5)); M.addColorStop(1, css(mc0, 0));
      if (!mistC || mistC.width !== Math.ceil(VW) || mistC.height !== MH) mistC = mk(Math.ceil(VW), MH);
      const m = mistC.getContext('2d'); m.setTransform(1, 0, 0, 1, 0, -(wl - 30 * z)); m.globalCompositeOperation = 'source-over'; m.clearRect(0, wl - 30 * z, VW, MH);
      m.fillStyle = M; m.fillRect(0, wl - 30 * z, VW, MH);
      m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = 'destination-in';
      { const hx = X(HOME0 + 50), bx = X(BANK0 - 4), g = m.createLinearGradient(0, 0, VW, 0), st = (sx, a) => { const u = sx / VW; if (u > 0 && u < 1) g.addColorStop(u, 'rgba(0,0,0,' + a + ')'); };
        const f = sx => Math.max(.3 * smooth(hx - 420 * z, hx - 160 * z, sx) * (1 - smooth(hx - 90 * z, hx + 30 * z, sx)), smooth(bx - 30 * z, bx + 120 * z, sx) * .6);      // build 813 (review): .3 there, at full strength the bright middle made the bank look like a metal tube      // build 324 (owner: "white mist as bottom needs to go"): on the home side only along the shore itself, not all over the fields
        g.addColorStop(0, 'rgba(0,0,0,' + f(0) + ')'); for (let k = 1; k < 24; k++) st(k * VW / 24, f(k * VW / 24)); g.addColorStop(1, 'rgba(0,0,0,' + f(VW) + ')');
        m.fillStyle = g; m.fillRect(0, 0, VW, MH); }
      m.globalCompositeOperation = 'source-over';
      ctx.drawImage(mistC, 0, wl - 30 * z, VW, MH);
    }
    // build 395: THE NEAR MIRE DARKER AND WETTER (the mud was one mid grey from the horizon to the words): a deep wash
    // from a little below the water line down to the foot of the picture, laid before the figures in the mire
    { const dT = Math.max(0, Math.min(120, G.t - (ndT ?? G.t))); ndT = G.t; nearDk += ((['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help', 'drawn'].includes(ph) || (ph === 'ferry' && !(ferryT > 0)) ? 1 : 0) - nearDk) * (1 - Math.pow(ph === 'drawn' || ph === 'ferry' ? .9945 : .98, dT));      /* build 796 (the full check): the front water's dark lifted in half a second the moment he landed in the boat; now over about ten seconds, and (build 808) only once the boat sets off, so his reflection keeps one tone while he stands and sits */
      if (nearDk > .01) { const g = ctx.createLinearGradient(0, wl + 20 * z, 0, VH); g.addColorStop(0, css(DARK, 0)); g.addColorStop(.45, css(DARK, .28 * nearDk)); g.addColorStop(1, css(DARK, .58 * nearDk)); ctx.fillStyle = g; ctx.fillRect(0, wl + 20 * z, VW, VH); } }
    // --- THE MIRE, IN FRONT OF THE MIRROR (build 143): the churned mud, the far half of every ring, the figures in the mire,
    // then the mud surface that answers them (see "THE MUD ANSWERS THE FIGURES"), the strings, the drops, and the near
    // half of every ring ---
    // build 203 (owner: "the grey circles (shadows) below Christian and pliable don't look right"): the churned patch only a faint, shallow darkening at the surface
    if (mudGd) { ctx.fillStyle = mudGd; for (const [sx, a] of mudCh) { ctx.globalAlpha = a * .35; ctx.fillRect(sx, wl, 5, 16 * z); } ctx.globalAlpha = 1; }
    if (['ferry', 'look', 'hist', 'onway', 'on'].includes(ph)) drawWake(ctx, X, z, wl);      // build 448: the boat's wake
    ripples(true);
    ctx.setTransform(S * z, 0, 0, S * z, S * (VW / 2 - cx * z), S * wl);
    // (3) THE FEARS (build 381): the dark mist (see darkMist)
    FP = fearDark();
    if (FP > .01) { ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0); const B = darkMist().band, bw = 1200, bh = 110, off = (((-cx * .12 - G.t * .1) % bw) + bw) % bw;      /* build 789 (owner: "the mist parallaxes when we zoom out when boat shows up"): it was laid from the picture's left edge at the near pace and the camera's zoom, so the pull-back slid it some 220 across the scene; far mist now: its own size, a slow drift, barely moved by the camera */      // build 381: a low band of dark mist lying flat across the mire behind him (drawn before the figures, so never over him)
      ctx.globalAlpha = Math.min(1, .85 * FP) * DARK_K; tiles(ctx, B, off - bw, bw, wl - 190 * z, bh); ctx.restore(); }
    if (pliIn) { TALKM = talkMove(YM); pliMire(ctx); TALKM = null; }
    if (WY2 && !V3) drawDitch(X, Y, z, wl, land, S);
    if (haulLate >= 0 && BOARD.ready && lift) { const bf = Math.min(BOARD.length - 1, Math.floor(lift.t / HAUL_END * (BOARD.length - 1))); figure(ctx, 'board', BOARD[bf], BOARD_META, HX, 0, 1, fig, false, clamp(lift.t / 3.2)); }      /* build 339: both men, as filmed with the boat. build 776 (owner: "if the boat gets a reflection then they should, when they meet"): the two men are mirrored under the water line like the hull, faint */
    else if (haulLate >= 0) { const f = haulLate, a = clamp(lift ? lift.t / 3.2 : 1), bk = 1 - smooth(31, 36, f); FIG_S = 1 / gHaul(f);
      // build 337 (owner: "when pilgrim climbs into boat he interacts with side in funny way and his feet are clipped off"): he is cut by the near
      // gunwale's own line (gunPath), not a level line rising over him: above it he is in front; below it, in front only while he is still out in
      // the water, fading quickly as he goes over (f 31 to 36), so his knee is not seen on the outside of the hull and his feet are never cut off
      RCLIP = { ...clipPil(HX + MIR * HAUL_SPLIT), y1: 0, path: c => gunPath(c, HX + boatOff, true) }; figure(ctx, 'haulP', HAUL[f], META.res, HX, 0, MIR, fig, false, a);
      if (bk > .01) { RCLIP = { ...clipPil(HX + MIR * HAUL_SPLIT), y1: 0, path: c => gunPath(c, HX + boatOff, false) }; figure(ctx, 'haulP2', HAUL[f], META.res, HX, 0, MIR, fig, false, a * bk); }
      FIG_S = 1; RCLIP = null; }      // build 76: up over the side      // build 76: up over the side
    if (chrLate > 0) { MREC = 'C'; FIG_WET = NEWR() ? null : { D: C2.D || 0, a: .8 }; TALKM = C2.reach > 0 ? null : talkMove(PG);
      // HIS REFLECTION (build 782, owner: "he should have a faint reflection, even a wavy one, all the time he's in water"): he is drawn once more upside down on a small canvas and laid under the water
      // line in thin rows that wander sideways and fade with depth, before he is drawn himself
      { const w = Math.ceil(420 * z), h = Math.ceil(230 * z), L = X(C2.x) - w / 2; if (!CREF || CREF.width < w * S || CREF.height < h * S) CREF = mk(Math.ceil(w * S) + 8, Math.ceil(h * S) + 8);
        const k = CREF.getContext('2d'), m0 = MREC; MREC = null; k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, CREF.width, CREF.height); k.setTransform(S * z, 0, 0, -S * z, S * (w / 2 - C2.x * z), 0); drawChr(k, fig, chrLate); MREC = m0;
        ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0); for (let y = 0; y < h; y += 2) { const d = y / (150 * z); if (d >= 1) break; const dx = (1.2 + 9 * d) * z * (Math.sin(y / (7 * z) + G.t * .035) + .6 * Math.sin(y / (3.1 * z) - G.t * .05)); ctx.globalAlpha = SWREF * (1 - d) * (.8 + .2 * Math.sin(y / (2.3 * z) + G.t * .06)); ctx.drawImage(CREF, 0, y * S, w * S, 2 * S, L + dx, wl + 1 + y, w, 2.2); }
        ctx.restore(); }
      drawChr(ctx, fig, chrLate); TALKM = null; MREC = null; FIG_WET = null; }
    sense();
    { // (1), (2): the surface line, lifted by the field and by a collar hugging every crossing; seen near the bodies and
      // wherever the mud has been moved, and only where there is mud
      const runs = [];
      for (const o in RECS) { const r = RECS[o], S = MS[o] || {}, act = S.act || 0, b = S.sb || r.body;
        if (b) runs.push([b[0], b[1], 2.4 + 2.6 * act]);      // build 337 (owner: "the mud around his body moves to much as is too thick, can we lower the profile a bit and make it move more slowly"): lower (was 3.2 + 4.5), its stir followed slower (.06, was .15), the field's swell slower
        for (const u of S.armRuns || []) runs.push([u[0], u[1], (1.7 + 1.3 * act) * smooth(0, 8, u[2])]);
        for (const g of S.ghost || []) runs.push([g[0], g[1], (1.7 + 1.3 * act) * g[2]]); }
      const coll = x => { let c = 0, p = 0;
        for (const [a, b, C] of runs) { const d = x < a ? a - x : x > b ? x - b : 0;
          if (!d) { c = Math.max(c, C * (.62 + .38 * Math.exp(-(((Math.min(x - a, b - x)) / 5) ** 2)))); p = 1; }
          else { c = Math.max(c, C * Math.exp(-((d / 7) ** 2))); p = Math.max(p, Math.exp(-((d / 26) ** 2))); } }
        return [c, p]; };
      // drawn as ONE shape on its own canvas (bandC), then faded along its length by a one-row picture of how much it
      // shows at each place (profC): narrow strips side by side showed as a comb
      const MUDK = mix(tone(.1), fig, .3), xa = Math.max(HOME0 + 12, cx - VW / 2 / z - 10), xb = Math.min(BANK0 - 4, cx + VW / 2 / z + 10), st = 2;
      // build 451 (owner: "Can you remove semicircle of grey under traveler as he swims on darkening landscape"): the mud collar and heaped
      // surface band read as a flat grey ring round him in the flood (Level 2 is all water now, no mud): not drawn (MUD_BAND)
      if (MUD_BAND && xb > xa) {
        const N = Math.ceil((xb - xa) / st) + 1, tops = new Float32Array(N), al = new Uint8ClampedArray(N * 4); let any = false;
        for (let k = 0; k < N; k++) { const x = xa + k * st, [c, p] = coll(x), h = fAt(x); tops[k] = -(h + c);
          const a = clamp(p * .95 + Math.abs(h) * .22) * Math.max(1 - .75 * wetAt(x), p * .9) * smooth(HOME0 + 12, HOME0 + 70, x) * (1 - smooth(BANK0 - 60, BANK0 - 4, x)); /* build 385: fades out against each bank (a flat slab with a hard edge stood against the home bank) */ al[k * 4 + 3] = 255 * a; if (a > .02) any = true; }
        if (any) {
          const BH = Math.ceil(80 * S); if (!bandC || bandC.width !== cv.width || bandC.height !== BH) bandC = mk(cv.width, BH);      // a strip round the surface only
          if (!profC || profC.width !== N) { profC = mk(N, 1); }
          profC.getContext('2d').putImageData(new ImageData(al, N, 1), 0, 0);
          const b = bandC.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, bandC.width, bandC.height);
          b.setTransform(S * z, 0, 0, S * z, S * (VW / 2 - cx * z), S * 60);
          b.beginPath(); b.moveTo(xa, 3.5); for (let k = 0; k < N; k++) b.lineTo(xa + k * st, tops[k]); b.lineTo(xa + (N - 1) * st, 3.5); b.closePath();
          b.fillStyle = css(MUDK); b.fill();
          const g = b.createLinearGradient(0, 3, 0, 9); g.addColorStop(0, css(MUDK, .7)); g.addColorStop(1, css(MUDK, 0)); b.fillStyle = g; b.fillRect(xa, 3, xb - xa, 6);
          // a faint wet light along the top of the mud where it is heaped up
          b.beginPath(); for (let k = 0; k < N; k++) b.lineTo(xa + k * st, tops[k] + .4); b.lineWidth = .8; b.strokeStyle = css(LIGHT, .16); b.stroke();
          b.globalCompositeOperation = 'destination-in'; b.imageSmoothingEnabled = true; b.drawImage(profC, xa - st / 2, -60, N * st, 80); b.globalCompositeOperation = 'source-over';
          ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(bandC, 0, Math.round((wl - 60) * S)); ctx.setTransform(S * z, 0, 0, S * z, S * (VW / 2 - cx * z), S * wl);
        }
      }
      // (4) strings of mud after a hand that has come out: followed in the picture itself, until they are too long
      for (const sg of strings) {
        const r = RECS[sg.o]; if (!r || !r.am || !r.am.A) { sg.dead = 1; continue; }
        const hd = handAt(r, sg.tx), age = G.t - sg.t0;
        if (hd === 'in') { sg.dead = 1; continue; }
        const L = hd ? Math.hypot(hd[0] - sg.x, hd[1]) : 99;
        if (!hd || L > 30 || age > 70) { for (const k of [.3, .6, .85]) drop(lerp(sg.x, sg.tx, k), Math.min(-1, lerp(0, sg.ty, k)), (Math.random() - .5) * .3, .1, 1 + Math.random() * .5); fPush(sg.x, -.5, 4); sg.dead = 1; continue; }
        sg.tx = hd[0]; sg.ty = hd[1];
      }
      strings = strings.filter(sg => !sg.dead);
      for (const sg of strings) {
        const L = Math.hypot(sg.tx - sg.x, sg.ty), th = 1 - smooth(16, 30, L), b0 = -(fAt(sg.x) + coll(sg.x)[0]) + .5, my = (b0 + sg.ty) / 2 + 1.5 + L * .1;
        ctx.strokeStyle = css(MUDK, .9); ctx.lineCap = 'round';
        let px = sg.x, py = b0;
        for (let i = 1; i <= 6; i++) { const t = i / 6, x = (1 - t) * (1 - t) * sg.x + 2 * t * (1 - t) * (sg.x + sg.tx) / 2 + t * t * sg.tx, y = (1 - t) * (1 - t) * b0 + 2 * t * (1 - t) * my + t * t * sg.ty;
          ctx.lineWidth = lerp(2.8, .6, t) * (.55 + .45 * th); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke(); px = x; py = y; }
      }
    }
    ctx.strokeStyle = css(ph === 'plain' ? fig : tone(.6)); ctx.lineCap = 'round';      /* build 796: over the water the splash is water's own mid grey; in the men's dark it read as black specks by his feet */
    for (const d of drops) { ctx.globalAlpha = clamp(1.4 - d.t / 60); ctx.lineWidth = d.r; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.vx * .45, d.y - d.vy * .45); ctx.stroke(); } ctx.globalAlpha = 1;
    ctx.setTransform(S, 0, 0, S, 0, 0);
    ripples(false);      // the near half of every ripple, in front of the figures
    // the banks of mist (see "MIST THAT HIDES" in update)
    // bank(from, to, base, height, size of each puff, strength, how many, seed, flat): soft rounds of mist laid between
    // two places along the level, thicker low down; each drifts a little
    // the mist round Help: one soft dense veil just to the right of where he stands (Christian, stuck close by on the
    // left, stays clear of it), with a few slow puffs in it; it drifts right as it thins
    // build 114 (owner: "fog hiding help is too localized - would be nice if it spread more to the right and looked more
    // natural"): a long bank of mist lies along the far shore from where Help will stand far off to the right, highest
    // and thickest at his place and lower and thinner further right, with slow soft rounds drifting in it; it all drifts
    // right as it thins
    // build 118: the long ragged bank (fogBank), laid twice so it is dense enough to hide him, the second a little wider
    // and slower so the two slide over each other as it moves off to the right and thins
    // build 120 (owner: "there doesn't need to be nearly as much mist around tree now that help is walking in"): the bank
    // is turned round and moved off to the right: its thick end lies beyond the oak at the picture's right edge, where
    // Help comes from and goes back to, and it has thinned to nothing before the trunk. It no longer slides away: it thins.
    // build 260 (three critics: Help "reads as a ghost ... a pale grey figure laid over the black trunk"): the bank was laid
    // OVER him as he walked out of it, so he came in pale. Now while he walks in it lies only behind and right of him (cut
    // away softly from his back), so he steps out of the mist whole and dark, as the rule says (mist never between a
    // figure and us)
    // build 299: with the boat from the left, the bank hides only its coming: it lies on the left while he is stuck and the boat comes, and
    // thins once it is there; it is not laid over the fields or the swim (its run-on to the picture's edge then covered everything)
    fogM = 0;      /* build 789: the bank that hid the boat's coming (build 299) stood in the near world and was cut away as the boat ran in, so it moved with the zoom: not laid any more; the boat comes in from the picture's edge */
    if (fogH > .01 && fogM > .01) { const a = smooth(0, .45, fogH) * fogM, by = Y(64);
      if (!fogC || fogC.width !== cv.width || fogC.height !== cv.height) fogC = mk(cv.width, cv.height);
      const f = fogC.getContext('2d'); f.setTransform(S, 0, 0, S, 0, 0); f.globalCompositeOperation = 'source-over'; f.globalAlpha = 1; f.clearRect(0, 0, VW, VH); f.imageSmoothingEnabled = true;
      f.save(); f.translate(X(HX + MIR * 820), 0); f.scale(-MIR, 1);      // build 299: on the side the boat comes from (MIR)
      // build 265 (owner: "Yes go ahead with all of it", of the hard dark edge on the right as the boat comes): the bank thinned to nothing at
      // its far end, which lay just past the oak; when the camera draws back for the rescue that end came into the picture as an upright
      // wall of mist. Now its thick body (from a tenth of the way in) is carried on, the same, to past the picture's right edge.
      const runOn = Math.min(VW, (MIR < 0 ? X(HX + MIR * 820) : VW - X(HX + MIR * 820)) + 20), layB = (ox, w, h, al) => { const k = w / 360, cut = 40; f.globalAlpha = al;
        f.drawImage(fogBank, cut, 0, 360 - cut, 96, ox + cut * k, by - h, w - cut * k, h);
        f.drawImage(fogBank, cut, 0, 3, 96, ox - Math.max(0, runOn) - 2, by - h, Math.max(0, runOn) + 2 + cut * k + 1, h); };
      layB(0, 800 * z, 470 * z, a); layB((-50 + Math.sin(G.t * .004) * 10) * z, 900 * z, 410 * z, a * .8);
      { const g = f.createLinearGradient(520 * z, 0, 880 * z, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); f.globalCompositeOperation = 'destination-out'; f.globalAlpha = 1; f.fillStyle = g; f.fillRect(520 * z, by - 520 * z, 900 * z, 540 * z); f.globalCompositeOperation = 'source-over'; }      // build 332 (review: "a visible upright right edge, like a pale box"): mirrored (build 299) the bank's far end faces him; it is feathered out
      f.restore(); f.globalAlpha = 1;
      // build 265 (owner: "Yes go ahead with all of it", of the two men going half see-through at the far bank): once he is told to go on his
      // way the bank gathers again, but nothing was cut away any more, so it lay OVER the moored boat and both men. Now it stays cut away
      // from the boat while the boat is there, and from just ahead of him, so he walks into it whole (mist never between a figure and us)
      // build 299: the boat comes from the left now: the bank is cut away from its stern and motor rightward (over the boat, both men and the water ahead)
      const hx = help && !help.gone ? HX + boatOff + MIR * STERN + MIR * 60 : null;
      if (hx != null) { const x0 = X(hx), g = f.createLinearGradient(x0 - 120 * z, 0, x0, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        f.globalCompositeOperation = 'destination-out'; f.fillStyle = g; f.fillRect(x0 - 120 * z, 0, VW - x0 + 120 * z + 10, VH); f.globalCompositeOperation = 'source-over'; }
      ctx.drawImage(fogC, 0, 0, VW, VH); }
    // THE MIST HE WALKS INTO, AND THE LIGHT THROUGH IT (build 124, owner: "make fog get more and more on the right (but make
    // light shining thru in cool way)"): as he goes on his way the mist ahead thickens, more and more toward the right
    // (it stands in the world, from 380 to 840 and solid beyond, so he walks into it and it hides him), and the far
    // light, ahead of him again, glows through it and throws long soft shafts down across the mist, slowly shifting
    if (ph === 'on') {
      const s1 = smooth(-150 + WIDEN, 260 + WIDEN, C2.x), xa = X(500 + WIDEN), xb = X(1080 + WIDEN), fogCol = mix(tone(.93), GLD, .22 * warmth);
      if (s1 > .01 && xa < VW) { const g = ctx.createLinearGradient(xa, 0, xb, 0); g.addColorStop(0, css(fogCol, 0)); g.addColorStop(.45, css(fogCol, .5 * s1)); g.addColorStop(1, css(fogCol, .97 * s1));
        ctx.fillStyle = g; ctx.fillRect(Math.max(0, xa), 0, VW, VH); }
      if (ahead > .02) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        glow(ctx, discX, discY, 380, mix(LIGHT, GLD, .18), .45 * ahead); glow(ctx, discX, discY, 120, LIGHT, .5 * ahead);
        for (let i = 0; i < 5; i += 2) for (const wd of [1, .66, .33]) {      /* build 813 (review): soft at the edges (three widths, one in another), and none laid across the oak */
          const a0 = 1.75 + i * .2 + .05 * Math.sin(G.t * .004 + i * 1.7), hw = (.034 + .022 * ((i * 7) % 3)) * wd, len = 1000;
          const k = .05 * ahead * (.55 + .45 * Math.sin(G.t * .007 + i * 2.3)), g = ctx.createRadialGradient(discX, discY, 30, discX, discY, len);
          g.addColorStop(0, css(mix(LIGHT, GLD, .15), k)); g.addColorStop(.5, css(mix(LIGHT, GLD, .15), k * .45)); g.addColorStop(1, css(GLD, 0));
          ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(discX, discY); ctx.lineTo(discX + Math.cos(a0 - hw) * len, discY + Math.sin(a0 - hw) * len); ctx.lineTo(discX + Math.cos(a0 + hw) * len, discY + Math.sin(a0 + hw) * len); ctx.fill();
        }
        ctx.restore();
      }
    }
    // the low mist over the middle of the bog, where the steps are: wide, flat and smooth
    // build 115 (owner: "fog clears to reveal them instead of them appearing out of nowhere"): the low mist over the
    // steps is laid step by step; over each step it moves off to the right and thins as that step's light lands (s.lit),
    // so the stones are uncovered in place, one by one, from the far bank back toward the plain. Straight across, flat
    // (an arc toward us was offered and advised against: it would bring back the perspective the picture avoids)
    if (ph === 'plain') threadsNow();
    // rings in the mud, under the mist. Build 126 put them back under the low mist after build 125's heavy rings on top of it
    // "stuck out"; build 127 thins that mist at the surface, so the dark churned mud and its rings are seen together
    // build 212: the veil starts to the right of Christian (with the closer camera of build 200 he stood inside it and was washed pale)
    // build 395: the veil was a hard-edged pale band over the mud too: now it comes in over a long soft stretch, and below
    // the water line it thins away, so it lies over the far mist and not as a stripe down the near mire
    if (look.veil > .01) { const v0 = Math.min(VW * .8, Math.max(VW * .42, X(C2.x) + 150 * z)), v1 = Math.max(VW + 120, v0 + 620);
      if (!VEILC) VEILC = mk(96, 54); const q = VEILC.getContext('2d'), sx = 96 / VW, sy = 54 / VH; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, 96, 54);
      const g = q.createLinearGradient(v0 * sx, 0, v1 * sx, 0); g.addColorStop(0, css(tone(.93), 0)); g.addColorStop(.35, css(tone(.93), look.veil * .4)); g.addColorStop(.7, css(tone(.93), look.veil * .78)); g.addColorStop(1, css(tone(.93), look.veil)); q.fillStyle = g; q.fillRect(0, 0, 96, 54);
      const wy = cam.wl * sy, h = q.createLinearGradient(0, wy - 8, 0, 54); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(.35, 'rgba(0,0,0,.45)'); h.addColorStop(1, 'rgba(0,0,0,.12)');
      q.globalCompositeOperation = 'destination-in'; q.fillStyle = h; q.fillRect(0, 0, 96, 54); q.fillStyle = '#000'; q.fillRect(0, 0, 96, Math.max(0, wy - 8)); q.globalCompositeOperation = 'source-over';
      ctx.imageSmoothingEnabled = true; ctx.drawImage(VEILC, 0, 0, VW, VH); }
    // the gold coming back from the oak outward
    if (warmth > .01) { ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createRadialGradient(discX, discY + 60, 20, discX, discY + 60, 760);
      g.addColorStop(0, css(GLD, lerp(.8, .5, EGD) * warmth)); g.addColorStop(.55, css(GLD, lerp(.4, .42, EGD) * warmth)); g.addColorStop(1, css(GLD, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; }
    // build 823 (owner: "Lighten amber a bit especially at end screen"): LTE, how far the end is lightened: a third as he comes to the shore, whole as he walks into the light; the burned edges let go and the amber is lifted toward cream
    LTE += ((['look', 'onway'].includes(ph) ? .4 : ph === 'on' ? lerp(.4, 1, ahead) : ph === 'ferry' ? .4 * smooth(.45, .9, warmth) : 0) - LTE) * .02;
    // the edges burned in as in a darkroom print, and paper grain
    { const g = ctx.createRadialGradient(VW * .5, VH * .5, VH * .42, VW * .5, VH * .5, VW * .78); g.addColorStop(0, css(DARK, 0)); g.addColorStop(1, css(DARK, (.5 + .2 * gloom) * (1 - .75 * LTE))); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
      const t = ctx.createLinearGradient(0, 0, 0, VH * .3); t.addColorStop(0, css(DARK, .28 * (1 - .75 * LTE))); t.addColorStop(1, css(DARK, 0)); ctx.fillStyle = t; ctx.fillRect(0, 0, VW, VH * .3);
      if (LTE > .01) { ctx.globalCompositeOperation = 'soft-light'; const l = ctx.createRadialGradient(discX, discY, 0, discX, discY, VW * .9); l.addColorStop(0, css([255, 240, 214], .5 * LTE)); l.addColorStop(.6, css([255, 240, 214], .42 * LTE)); l.addColorStop(1, css([255, 240, 214], 0)); ctx.fillStyle = l; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; } }
    if (FP > .01) { ctx.setTransform(S, 0, 0, S, 0, 0); const D = darkMist(), t = G.t / 60, bt = Math.exp(-(G.t - beatT) / 26);      // build 381: an even dimming, then dark mist closing in from the edges (no pool of light round him)
      ctx.fillStyle = css(DARK, .24 * FP * DARK_K); ctx.fillRect(0, 0, VW, VH);
      D.f.forEach((c, i) => { const k = 1.08 - .05 * bt - .03 * FP, sw = Math.sin(t * (.11 + .05 * i) + i * 2), dx = 18 * sw + (i ? -1 : 1) * 10 * Math.sin(t * .07), dy = 8 * Math.cos(t * (.09 + .04 * i) + i);
        const w = VW * k, h = VH * k; ctx.globalAlpha = Math.min(1, FP * (.85 + .25 * bt)) * DARK_K; ctx.drawImage(c, (VW - w) / 2 + dx, (VH - h) / 2 + dy, w, h); });
      ctx.globalAlpha = 1; }
    // MIST DRIFTING IN FRONT (build 306, owner: "what do you think about mist kinds of floating in front of everything every now and then to set
    // the mood"): now and then a soft bank of mist drifts slowly across in front of everything, low in the picture, on the wind (right to left),
    // never thick enough to hide him; two banks on their own long cycles (about 45 and 62 s), each in sight about 18 s of it
    { ctx.setTransform(S, 0, 0, S, 0, 0); if (!MISTB) { const c = mk(1024, 192), k = c.getContext('2d'); k.drawImage(farMist(), 0, 0, 512, 96, 0, 0, 1024, 192);      // its ends and top and bottom faded (the tile's own edges are straight)
        k.globalCompositeOperation = 'destination-in'; const gx = k.createLinearGradient(0, 0, 1024, 0); gx.addColorStop(0, 'rgba(0,0,0,0)'); gx.addColorStop(.3, '#000'); gx.addColorStop(.7, '#000'); gx.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = gx; k.fillRect(0, 0, 1024, 192);
        const gy = k.createLinearGradient(0, 0, 0, 192); gy.addColorStop(0, 'rgba(0,0,0,0)'); gy.addColorStop(.4, '#000'); gy.addColorStop(.75, '#000'); gy.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = gy; k.fillRect(0, 0, 1024, 192); MISTB = c; }
      const M = MISTB;
      for (const [P, ph0, yk, am] of [[2700, 0, .52, .2], [3700, 1500, .66, .16]]) { const u = ((G.t + ph0) % P) / 1100; if (u >= 1) continue;
        const w = VW * 1.5, h = VH * .42, x = lerp(VW + 40, -w - 40, u), a = am * PMA * Math.sin(Math.PI * u); if (a < .004) continue;
        ctx.globalAlpha = a; ctx.drawImage(M, x, VH * yk - h / 2, w, h); }
      ctx.globalAlpha = 1; }
    { const vk = HWA > .01 ? HWA * inV(.7, 1) : 0; if (vk > .01) { ctx.save(); ctx.setTransform(S, 0, 0, S, 0, 0);      /* build 789: before the near pole, which stands in front of it */
        // the light's path on the water: a pale lane under the break at the horizon, broken by the ripples, and a thin mist lying along the far water so the far poles and shrubs go into it
        { const lx = VW * .55, lg = ctx.createLinearGradient(0, wl - 40 * z, 0, VH); lg.addColorStop(0, css(LIGHT, 0)); lg.addColorStop(.18, css(LIGHT, .2 * vk)); lg.addColorStop(1, css(LIGHT, .04 * vk));
          ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = lg;
          ctx.fillStyle = css(LIGHT, 1); for (let n = 0; n < 34; n++) { const d = Math.pow(n / 34, 1.7), y = wl + 4 * z + d * (VH - wl - 10), hw = (60 + 230 * d) * (.72 + .28 * Math.sin(n * 12.9 + G.t * .004)), cx0 = lx + 50 * Math.sin(n * 3.7 + G.t * .005) * (.3 + d); ctx.globalAlpha = (.16 - .09 * d) * vk; ctx.beginPath(); ctx.ellipse(cx0, y, Math.max(2, hw), 1 + 1.1 * d, 0, 0, Math.PI * 2); ctx.fill(); }
          ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        }      /* build 753: the thin mist along the far water is laid before the people and the boat now (see drawImage(nearC)), not over them */
        ctx.restore(); } }
    { ctx.setTransform(S, 0, 0, S, 0, 0); drawNearPole(ctx, inV(.7, 1)); drawPuffs(ctx); }
    // THE BOAT'S LIGHT, AS A PHOTOGRAPH'S (build 692, owner: "atmospheric, Ansel Adams, realistic"): the ride's tones sat between about 60 and 220 of 255, the sky and the water
    // both mid grey; one broad luminous break at the horizon behind the boat (the highlight), the sky's top and the picture's corners let fall away toward black (the shadow), so the
    // range runs wider and the eye goes to the two men, who are the darkest thing in front of the brightest
    { const vk = HWA > .01 ? HWA * inV(.7, 1) : 0;
      if (vk > .01) { ctx.setTransform(S, 0, 0, S, 0, 0); ctx.save();
        const gx = VW * .55, gy = hor - 10 * z, g = ctx.createRadialGradient(gx, gy, 10, gx, gy, VW * .5); g.addColorStop(0, css(LIGHT, .2 * vk)); g.addColorStop(.5, css(LIGHT, .07 * vk)); g.addColorStop(1, css(LIGHT, 0)); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over';
        const sk = ctx.createLinearGradient(0, 0, 0, hor - 40 * z); sk.addColorStop(0, css([8, 9, 14], .3 * vk)); sk.addColorStop(1, css([8, 9, 14], 0)); ctx.fillStyle = sk; ctx.fillRect(0, 0, VW, hor);
        const vg = ctx.createRadialGradient(VW / 2, hor + 20 * z, VH * .42, VW / 2, hor + 20 * z, VW * .72); vg.addColorStop(0, css([8, 9, 14], 0)); vg.addColorStop(1, css([8, 9, 14], .36 * vk));
        if (HOL > .01) { if (!HOLEC) HOLEC = mk(VW >> 1, VH >> 1); if (HOLEC.width !== (VW >> 1) || HOLEC.height !== (VH >> 1)) { HOLEC.width = VW >> 1; HOLEC.height = VH >> 1; } const hk = HOLEC.getContext('2d'), hx = X(C2.x) / 2, hy = (wl - 6 * z) / 2;      /* build 753 (owner: when the darkness comes down, none right round the pilgrim): the dark is laid on a small canvas, a soft hole is cut round him, and it is laid over the scene */
          hk.setTransform(1, 0, 0, 1, 0, 0); hk.globalCompositeOperation = 'source-over'; hk.clearRect(0, 0, HOLEC.width, HOLEC.height); hk.scale(.5, .5); hk.fillStyle = vg; hk.fillRect(0, 0, VW, VH); hk.setTransform(1, 0, 0, 1, 0, 0);
          hk.globalCompositeOperation = 'destination-out'; const hg = hk.createRadialGradient(hx, hy, 40, hx, hy, 300); hg.addColorStop(0, `rgba(0,0,0,${HOL})`); hg.addColorStop(.6, `rgba(0,0,0,${.8 * HOL})`); hg.addColorStop(1, 'rgba(0,0,0,0)'); hk.fillStyle = hg; hk.fillRect(0, 0, HOLEC.width, HOLEC.height); hk.globalCompositeOperation = 'source-over'; ctx.drawImage(HOLEC, 0, 0, VW, VH); }
        else { ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH); }
        ctx.restore(); } }      // build 646: the near power pole and the wires, in front of the boat
    // A BANK OF MIST ON THE WATER (build 454, owner: "bank of mist"): lying still on the flood where the ride is longest, so the boat runs
    // into it, the far things go, and the far bank and the oak come up out of it as it runs out the other side. Fixed in the world (it is the
    // boat that moves), soft at both ends and top and bottom (one small baked veil, stretched), never quite hiding the two men; slow folds
    // drifting inside it so it breathes
    if (MISTB && ph !== 'plain') { const x0 = X(BANK0 - 2500), x1 = X(BANK0 - 1250); if (x1 > -VW && x0 < 2 * VW) { ctx.setTransform(S, 0, 0, S, 0, 0);
        if (!VEIL) { VEIL = mk(64, 32); const q = VEIL.getContext('2d'), d = q.createImageData(64, 32), c = tone(.9);
          for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) { const i = (y * 64 + x) * 4, u = x / 63, v = y / 31, a = smooth(0, .3, u) * (1 - smooth(.7, 1, u)) * smooth(0, .4, v) * (1 - smooth(.8, 1, v)); d.data[i] = c[0]; d.data[i + 1] = c[1]; d.data[i + 2] = c[2]; d.data[i + 3] = 255 * a; }
          q.putImageData(d, 0, 0); }
        for (const mir of [0, 1]) { const mk1 = mir ? .8 : 1; if (mir) { ctx.save(); ctx.beginPath(); ctx.rect(0, wl, VW, VH - wl); ctx.clip(); ctx.translate(0, 2 * wl); ctx.scale(1, -1); }      /* build 813 (review): the mist lies on the water, so the water gives it back: the men and the boat went pale in it while their reflection stayed dark */
        const e = 300 * z, top = hor - 200 * z, bot = wl + 90 * z, w = x1 - x0 + 2 * e; ctx.imageSmoothingEnabled = true; ctx.globalAlpha = .42 * mk1; ctx.drawImage(VEIL, x0 - e, top, w, bot - top);      /* build 634 (owner, the water review: both men nearly vanished in it): thinner, .42 (was .55), folds .7 as strong */
        for (const [dy, hk, sp, al] of [[-.3, .8, .02, .32], [.1, .6, -.014, .28], [.45, .5, .03, .25]]) { const h = (bot - top) * hk, yy = top + (bot - top) * (.5 + dy * .5) - h / 2, tw = w * .5, off = ((G.t * sp * 60 * z) % tw + tw) % tw;      /* drifting folds inside it */
          for (let x = x0 - e - tw + off; x < x1 + e; x += tw * .75) { const m = x + tw / 2, fa = smooth(x0 - e, x0 + e, m) * (1 - smooth(x1 - e, x1 + e, m)); if (fa < .01) continue; ctx.globalAlpha = al * fa * mk1; ctx.drawImage(MISTB, x, yy, tw, h); } } if (mir) ctx.restore(); }      /* each fold fades out toward the bank's ends */
        ctx.globalAlpha = 1; } }
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .13; ctx.fillStyle = ctx.createPattern(paper, 'repeat'); ctx.fillRect(0, 0, VW, VH);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    // build 817 (owner: "Got a orange yellow mix at end- should pick one"): the end's gold is ONE hue, amber (36 degrees), across the blue-grey it stands against; the glows laid one on another ran from orange to yellow. Only its light and strength change, never its hue
    { const hA = EGD * smooth(.25, .7, warmth); if (hA > .01) { ctx.setTransform(S, 0, 0, S, 0, 0); ctx.globalCompositeOperation = 'hue'; const g = ctx.createRadialGradient(discX, discY, 0, discX, discY, VW * .85), c = [240, 186, 88]; g.addColorStop(0, css(c, hA)); g.addColorStop(.6, css(c, hA)); g.addColorStop(1, css(c, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'screen'; const g2 = ctx.createRadialGradient(discX, discY, 0, discX, discY, VW * .85); g2.addColorStop(0, css([11, 2, 3], hA)); g2.addColorStop(.6, css([11, 2, 3], hA)); g2.addColorStop(1, css([11, 2, 3], 0)); ctx.fillStyle = g2; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over';      /* a breath of red, felt only in the darks: at this hue the dark land read olive */ } }
    // touches, the ring that shows where to touch, the things he carries
    for (const tp of G.taps) { tp.t++; ctx.strokeStyle = css(LIGHT, .5 * (1 - tp.t / 40)); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(tp.x, tp.y, 6 + tp.t * .8, 0, 7); ctx.stroke(); }
    G.taps = G.taps.filter(tp => tp.t < 40);
    if (WY2 && (WY.rings.length || WY.pick)) wyRings(ctx);
    if (G.ring) { const [x, y] = G.ring(); ctx.strokeStyle = '#ffe6ae'; ctx.lineWidth = 2; for (const k of [0, .5]) { const q = (G.t / 80 + k) % 1; ctx.globalAlpha = .65 * (1 - q); ctx.beginPath(); ctx.arc(x, y, 14 + q * 40, 0, 6.2832); ctx.stroke(); } ctx.globalAlpha = 1; }
    if (SL.on) drawItems();
  }
  const wob = noise2(9);
  // MEMORIES OF THE SLOUGH (build 417): pale wavering ghosts in the mire, drawn in world units on the near picture (n).
  // Each is a figure's own picture made one pale tone, kept at half size (so it is soft when stretched) and laid twice,
  // the second fainter and a little off, as the city in the sky is: a thought, not a scene
  const GH = new Map(), MEM = [104, 98, 94];      // a dim grey, as far people in the mist (pale ghosts did not read against the pale mist)
  function ghostOf(im) { let g = GH.get(im); if (g) return g; im = solidOf(im);
    const h = mk(Math.max(1, im.width >> 1), Math.max(1, im.height >> 1)), q = h.getContext('2d'); q.drawImage(im, 0, 0, h.width, h.height);
    q.globalCompositeOperation = 'source-in'; q.fillStyle = css(MEM); q.fillRect(0, 0, h.width, h.height); GH.set(im, h); return h; }
  function ghost(n, im, meta, x, y, face, a, sink = 0) {
    if (!im || a <= .01) return; const g = ghostOf(solidOf(im));
    n.save(); n.beginPath(); n.rect(x - 400, -2000, 800, 2001); n.clip();      // nothing below the surface shows
    n.translate(x + 2 * Math.sin(G.t / 37 + x), y + sink); n.scale(face * CHR_K, CHR_K);
    n.globalAlpha = a; n.drawImage(g, -meta.ax, -meta.ground, g.width * 2, g.height * 2);
    n.globalAlpha = a * .35; n.drawImage(g, -meta.ax + 5 * Math.sin(G.t / 29), -meta.ground - 3, g.width * 2.04, g.height * 2.04); n.restore(); n.globalAlpha = 1; }
  // build 418 (owner: "Need giant carts to fill slough"): GREAT WAGONS, taller than the men, each one silhouette (one path,
  // filled once, so no part shows darker through another): a deep box of planks heaped high, two great wheels, a long
  // shaft; it tips forward about its front wheel. x is the front wheel, y the ground under it
  // BUILD 98 (scene 5): the memory is of dump trucks tipping rock into the flood, not of carts and labourers. One plain silhouette
  // in the memory's pale tone: a cab on the left, the chassis, three wheels, and the bed hinged at its back end, tipping up
  // to pour over the bank's edge. Its load and pour are drawn by memories() from the hinge (TRK) and the tip.
  const TRK = { L: 300, H: 82, R: 36 }, trkHinge = (x, y) => [x + 30, y - 2 * TRK.R - 4];
  function truck(n, x, y, tip, a, heap) {
    if (a <= .01) return; const { L, H, R } = TRK;
    n.save(); n.globalAlpha = a; n.fillStyle = css(MEM); n.translate(x, y);
    n.fillRect(-L - 150, -2 * R - 4, L + 190, 16);      // the chassis
    n.beginPath(); n.moveTo(-L - 170, -R + 6); n.lineTo(-L - 170, -R - 70); n.lineTo(-L - 150, -R - 112); n.lineTo(-L - 62, -R - 112); n.lineTo(-L - 56, -R + 6); n.closePath(); n.fill();      // the cab
    for (const wx of [-L - 110, -L + 60, -L + 150]) { n.beginPath(); n.arc(wx, -R, R, 0, 7); n.fill(); }      // the wheels
    n.save(); n.translate(30, -2 * R - 4); n.rotate(tip);      // the bed, hinged at its back
    n.beginPath(); n.moveTo(-L, -H); n.lineTo(0, -H); n.lineTo(0, 0); n.lineTo(-L + 20, 0); n.closePath();
    if (heap > .02) { const hh = 36 * heap; n.moveTo(-L + 4, -H); for (let u = 0; u <= 1.001; u += .05) n.lineTo(lerp(-L + 4, -4, u), -H - hh * Math.pow(Math.sin(Math.PI * u), .6) * (.9 + .1 * Math.sin(u * 11))); n.closePath(); }
    n.fill(); n.restore();
    n.globalAlpha = a * .5; n.strokeStyle = css(mix(MEM, LIGHT, .35)); n.lineWidth = 2; n.beginPath(); n.moveTo(-L - 150, -R - 66); n.lineTo(-L - 70, -R - 66); n.stroke();      // a faint window line
    n.restore(); n.globalAlpha = 1; }
  function memories(n) {
    // (1) THE TRUCKS (build 98; build 418's wagons and labourers before): a steady line of dump trucks comes along the home bank
    // to the very edge; it tips, and its load pours down into the slough in a long fall of clods; the heap
    // spreads out across the mire and slowly sinks away, and the next wagon is already coming. The slough swallows it all
    if (histA > .01) {
      const P = 420, F = 1000;      // a wagon every five seconds; each lives about sixteen
      for (let i = Math.max(0, Math.floor((histT - F) / P)); i * P <= histT; i++) {
        const T = histT - i * P, lane = (i * 29) % 26, edge = HOME0 + 34 + lane, x0 = edge - 560, walk = smooth(0, 300, T);
        const x = lerp(x0, edge - 14, walk), tip = .5 * smooth(320, 420, T) * (1 - smooth(600, 680, T)), pour = clamp((T - 360) / 240);
        const a = histA * .66 * smooth(0, 50, T) * (1 - smooth(660, 760, T)), stepping = T < 300, gy = bankY(Math.min(x, HOME0 - 4)) + 4;
        truck(n, x, gy, tip, a, 1 - smooth(.15, .95, pour));
        // the fall: a stream of earth from the tipped front lip down into the mire, and clods tumbling in it
        if (pour > 0 && pour < 1) { const c = Math.cos(tip), sn = Math.sin(tip), [hx0, hy0] = trkHinge(x, gy), lx0 = hx0 + TRK.H * sn, ly0 = hy0 - TRK.H * c, fl = Math.min(1, pour * 5) * Math.min(1, (1 - pour) * 3), bw = 30 * fl;
          n.save(); n.fillStyle = css(MEM); n.globalAlpha = histA * .5 * fl; n.beginPath(); n.moveTo(lx0 - 6, ly0); n.quadraticCurveTo(lx0 + 30, ly0 + 10, lx0 + 46 + bw, 4); n.lineTo(lx0 + 20 - bw * .3, 4); n.quadraticCurveTo(lx0 + 8, ly0 + 40, lx0 - 10, ly0 + 6); n.closePath(); n.fill();
          for (let j = 0; j < 16; j++) { const u = ((T * 1.1 + j * 31) % 60) / 60, px = lx0 + 4 + 44 * u + (j % 4) * 5, py = ly0 + (4 - ly0) * u * u;
            n.globalAlpha = histA * .55 * fl; n.beginPath(); n.ellipse(px, py, 6 + (j % 3) * 3, 4 + (j % 2) * 2, j, 0, 7); n.fill(); }
          n.restore(); n.globalAlpha = 1; }
        // the heap in the mire: it grows as the load pours, spreads, and sinks away
        const g = smooth(0, 1, pour), sk = smooth(560, 940, T); if (g > .01 && sk < 1) { const hx = x + 90, w = (150 + 170 * sk) * g, h = 64 * g * (1 - sk) * (1 - sk);
          n.save(); n.globalAlpha = histA * .6 * (1 - sk); n.fillStyle = css(MEM); n.beginPath(); n.moveTo(hx - w, 3); n.bezierCurveTo(hx - w * .5, 3 - h * .9, hx - w * .15, 3 - h, hx, 3 - h); n.bezierCurveTo(hx + w * .2, 3 - h, hx + w * .55, 3 - h * .7, hx + w, 3); n.closePath(); n.fill();
          n.strokeStyle = css(MEM); n.lineWidth = 1.4; n.globalAlpha = histA * .35 * sk * (1 - sk) * 4; n.beginPath(); n.ellipse(hx, 3, w * 1.2, 5 + 8 * sk, 0, 0, 7); n.stroke(); n.restore(); n.globalAlpha = 1; }
      }
    }
  }
  // THOUGHTS, baked once, small (so they are soft when stretched), every edge fading into a vignette like a memory
  let THK = null, VEILC = null, nearDk = 0, MCOV = null, ndT = null;
  function thoughts() {
    if (THK) return THK;
    const vign = (c, cx, cy, r) => { const g = c.getContext('2d'); g.globalCompositeOperation = 'destination-in'; const v = g.createRadialGradient(cx, cy, 0, cx, cy, r);
      v.addColorStop(0, 'rgba(0,0,0,1)'); v.addColorStop(.55, 'rgba(0,0,0,.85)'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height); };
    const R = rngS(70);
    // the city on its hill and the shining ones, pale gold on nothing
    const city = mk(240, 150), g = city.getContext('2d'), P = [255, 240, 206];
    glow(g, 120, 92, 95, [255, 226, 160], .55);
    g.fillStyle = css(P, .55); g.beginPath(); g.moveTo(20, 150); g.bezierCurveTo(60, 116, 90, 100, 120, 100); g.bezierCurveTo(150, 100, 182, 116, 222, 150); g.fill();
    g.fillStyle = css(P, .8);
    for (let x = 84; x < 158; x += 4 + R() * 5) { const hh = 8 + R() * 16 * (1 - Math.abs(x - 120) / 44), w = 3 + R() * 3; g.fillRect(x, 101 - hh, w, hh + 2);
      if (R() < .5) { g.beginPath(); g.moveTo(x - .5, 101 - hh); g.lineTo(x + w / 2, 101 - hh - 4 - R() * 6); g.lineTo(x + w + .5, 101 - hh); g.fill(); }
      else { g.beginPath(); g.arc(x + w / 2, 101 - hh, w / 2 + .4, Math.PI, 0); g.fill(); } }
    g.fillRect(117, 64, 6, 38); g.beginPath(); g.moveTo(116, 64); g.lineTo(120, 44); g.lineTo(124, 64); g.fill();
    // (the shining ones round the city were taken out in build 372, owner: "light figures please remove")
    vign(city, 120, 92, 118);
    // home: his cottage far off in the mist, its door lit, his wife's dark shape in it
    const soft = (c, r) => { const m = mk(c.width, c.height), q = m.getContext('2d'); for (let i = 0; i < 16; i++) { const a = i * 2.4, d = r * Math.sqrt((i + .5) / 16); q.globalAlpha = 1 / (i + 1); q.drawImage(c, Math.cos(a) * d, Math.sin(a) * d); } return m; };      // a thought has no hard edges: kept small, so it is soft when stretched
    return THK = { city: soft(city, 2.4) };
  }
  // THE FEARS (build 380, owner: "remove bumps but darken whole scene dramatically - that would make it intense, some drum
  // beats"): no shapes at all. On the FEARS line the whole picture sinks into the dark (FP, up to .66, a little less round
  // Christian so he still reads), and slow low drum beats come in heartbeat pairs, louder and closer together, the dark
  // swelling a breath at each; it lifts over about 3 s, and quickly once Help comes (he is the light coming back).
  // the beats, in ticks from the FEARS line (each [tick, loudness])
  const DRUMS = [[40, .5], [58, .32], [150, .6], [168, .38], [250, .72], [266, .45], [335, .85], [350, .55], [410, 1], [424, .65], [480, 1.1]];
  const FEAR_END = 560;      // build 398: the drums are done by here (the dark no longer lifts by the clock: only when Help comes)
  const HELP_KEEP = .62;
  const DARK_K = .5;      // build 277 (owner: "darkness when swimming is too much, maybe half the amount of it"): the dark that closes in while he is in the flood, at half
  let FP = 0, preDk = 0, histT = 0, histA = 0, travT = 0, travA = 0, struggleSaid = false, stillSaid = false, fearHelpT = 0, beatT = -1e9, quietT = 0, helpSayT = 0, helpWaitT = 0;
  function drum(v) {      // a low skin drum, felt more than heard: a pitch falling from about 80 to 40 Hz, a dull thump of noise
    sweep(82, 40, .7, .13 * v, true); sweep(58, 34, 1, .07 * v); hiss(120, .7, .07 * v, .45, 'lowpass'); hiss(700, .9, .01 * v, .09, 'bandpass');
  }
  const quiet = n => !saying() && G.state !== 'dialog' && G.t - quietT > n;      // build 380: so many ticks since anyone last spoke
  // build 381 (owner: "don't like the circle of light around him - the darkness can be a mist around perimeter of scene
  // and then as a mist layer over parts of scene"): the dark is dark MIST, never a pool of light. Baked once, small (so it
  // is soft when stretched): two ragged frames of dark mist, thickest in the corners and along the top, and one long low
  // band of dark mist that wraps sideways, laid flat across the mire behind him.
  let DMIST = null;
  // build 396: the dark mist's blobs showed as streaky bands once stretched to the picture: each bake is blurred by
  // shrinking it and drawing it back up twice
  function soft4(c) { const W = c.width, H = c.height, t = mk(Math.max(1, W >> 2), Math.max(1, H >> 2)), q = t.getContext('2d'), o = c.getContext('2d');
    for (let i = 0; i < 2; i++) { q.clearRect(0, 0, t.width, t.height); q.imageSmoothingEnabled = true; q.drawImage(c, 0, 0, t.width, t.height); o.clearRect(0, 0, W, H); o.imageSmoothingEnabled = true; o.drawImage(t, 0, 0, W, H); }
    return c; }
  function darkMist() {
    if (DMIST) return DMIST;
    const blob = (q, x, y, r, a) => { const g = q.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, css(DARK, a)); g.addColorStop(.5, css(DARK, a * .55)); g.addColorStop(1, css(DARK, 0)); q.fillStyle = g; q.fillRect(x - r, y - r, 2 * r, 2 * r); };
    const frame = seed => { const W = 320, H = 180, c = mk(W, H), q = c.getContext('2d'); let r = seed;
      const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
      // build 265 (owner: "Yes go ahead with all of it", of the hard dark edge on the right as he sticks fast): the blobs lay packed along
      // the four sides, so on a wide picture the right side's dark gathered into an upright band with a plain inner edge. Now they lie
      // all over the frame, each darker the further it is from the middle (an oval falloff), so the dark closes in as a soft ring with
      // no straight edge anywhere
      for (let i = 0; i < 240; i++) { const x = rnd() * W, y = rnd() * H, yy = (y - H / 2) / (H / 2), d = Math.hypot((x - W / 2) / (W / 2), yy > 0 ? yy * .35 : yy), rad = 20 + rnd() * 46;      // build 337 (owner: "i don't like dark semi-circle beneath him when darkness sets"): the dark gathers above and at the sides; below him only a little, so no rim of dark curves under him
        const a = (.12 + .1 * rnd()) * smooth(.45, 1.35, d); if (a > .004) blob(q, x, y, rad * (.8 + .5 * d), a); }
      return soft4(c); };
    const band = (() => { const W = 480, H = 48, c = mk(W, H), q = c.getContext('2d'); let r = 7;
      const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 90; i++) { const x = rnd() * W, y = H * (.45 + .3 * (rnd() - .5)), rad = 10 + rnd() * 22, a = .18 + .14 * rnd();
        for (const dx of [-W, 0, W]) { q.save(); q.translate(x + dx, y); q.scale(2.6, .55); blob(q, 0, 0, rad, a); q.restore(); } }
      return soft4(c); })();
    return (DMIST = { f: [frame(11), frame(97)], band });
  }
  function fearDark() {
    // build 398 (owner: "The darkness should come on slowly and leave only when help arrives"): it gathers over about six
    // seconds, holds however long he struggles, and lifts only as Help comes out of the mist (quickly at first, so he is seen stepping out of it, gone in about two seconds)
    // build 406 (owner: "have the darkness come on more and more slowly (like things getting worse)"): a first dimness creeps
    // in as he wades out and deepens with every step across (preDk, up to .4 by the far bank); from the fears line it goes on
    // darkening over about ten seconds, slowly at first and then faster, so things only get worse until Help comes
    const u = fearT2 < 0 ? 0 : fearT2, up = Math.max(preDk, fearT2 < 0 ? 0 : Math.pow(smooth(0, 1300, u), 1.5)), down = 1, helpK = fearHelpT ? lerp(HELP_KEEP, 1, 1 - smooth(0, 480, G.t - fearHelpT)) * (mv && C2.handGo ? 1 - smooth(82, 340, mv.t) : 1) : 1;      // build 421 (owner: "lighten darkness a tad when help arrives but keep some darkness till he reaches out"): to HELP_KEEP as he comes, the rest as his hand goes out
    // build 783: no swell of the dark at each drum beat (the drums went in build 299, so it read as a flicker), the lift as the boat comes over eight seconds, not two, and the whole a little less deep (.85), as the boat's own dark now grows under it
    return clamp(.85 * up * down * helpK * (ph === 'ferry' ? 1 - smooth(1150, 1950, ferryT) : ['look', 'onway', 'on'].includes(ph) ? 0 : 1));      /* build 813 (review): what was left of it (HELP_KEEP) stayed over the whole crossing and the golden end, and put out the light he walks to; it goes as the far bank comes */
  }

  // fibre-optic strands (see build()): a faint base line each, then glints in three strengths where the light catches
  // them: strongest in a broad band below the far light (the low sun's track), broken along each line by noise that
  // shifts a little as the camera moves, so the glints run along the lines as he walks (as on a real field)
  function fibres(c, P, sunX, col, disc, cx) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    const G0 = new Map(); for (const s of P) { const key = s.base + '|' + s.w; let g = G0.get(key); if (!g) G0.set(key, g = []); g.push(s); }      // one stroke for each tone and width
    for (const L of G0.values()) { c.strokeStyle = L[0].base; c.lineWidth = L[0].w; c.beginPath(); for (const s of L) s.pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
    const k = .3 + .7 * disc, gc = mix(col, LIGHT, .55), B = [[], [], []];
    for (const s of P) for (let i = 1; i < s.pts.length; i++) { const [x0, y0, wx] = s.pts[i - 1], [x1, y1] = s.pts[i], d = (x0 - sunX) / (VW * .3);
      const sp = smooth(.55, .75, cloudN(wx * .045 + s.sd + cx * .004, s.sd * 3)), a = sp * (.2 + .8 * Math.exp(-d * d)) * s.g;
      if (a > .1) B[a > .55 ? 2 : a > .28 ? 1 : 0].push([x0, y0, x1, y1, s.w]); }
    B.forEach((L, j) => { if (!L.length) return; c.strokeStyle = css(gc, [.3, .55, .9][j] * k); c.beginPath(); let w = 0;
      for (const [x0, y0, x1, y1, sw] of L) { c.moveTo(x0, y0); c.lineTo(x1, y1); w += sw; } c.lineWidth = w / L.length * (1 + .2 * j); c.stroke(); });
  }
  function glow(c, x, y, r, col, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, css(col, a)); g.addColorStop(.35, css(col, a * .45)); g.addColorStop(1, css(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  function mote(c, x, y, r, a) { glow(c, x, y, r * 7, GOLD, a * .6); c.fillStyle = css(mix(GOLD, LIGHT, .5), a); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  // Christian: walking (cut at the water line while he is in it), reaching up to Help, or standing on sound ground
  function drawChr(n, fig, alpha) {
    if (alpha <= 0) return;
    if (C2.seat && SITP.length && SUPP.length) { const S0 = C2.seat, up = S0.up != null, P = up ? SUPP : SITP, f = Math.min(P.length - 1, Math.floor((up ? S0.up : S0.t) / SIT_TPF));      // build 461: sitting down, seated, standing up
      const xf = up ? clamp((S0.up - SUPP.length * SIT_TPF) / SEAT_XF) : 0, wet = FIG_WET; FIG_WET = null;      /* build 646 (owner: "he resizes himself a little bit when he stands up ... a shadow kind of around his midsection when he's sitting"): no wet band on him seated (it fell across his waist), and the stand-up melts into his standing picture over SEAT_XF ticks, no swap */
      if (xf > 0) { FIG_WET = wet; C2.seat = null; drawChr(n, fig, alpha); C2.seat = S0; FIG_WET = null; }      /* his standing picture solid underneath, the stand-up's last fading off over it: never two see-through figures */
      figure(n, 'chr0', P[f], up ? SUP_META : SIT_META, C2.x, C2.y, C2.face, fig, false, alpha * C2.alpha * (1 - xf)); FIG_WET = wet; return; }
    if (C2.pt && C2.pt.b && TBK.ready) { FIG_GREY = 1; figure(n, 'chr0', TBK[Math.min(C2.pt.e, Math.round(C2.pt.t))], TBK_META, C2.x, C2.y, 1, fig, false, alpha * C2.alpha); FIG_GREY = 0; return; }      // build 650: the turn by the bush's clip (its pictures face right as drawn)
    if (C2.pt && !C2.pt.b && PTN.ready) { figure(n, 'chr0', PTN[Math.min(PTN.length - 1, Math.floor(C2.pt.t))], PTN_META, C2.x, C2.y, C2.pt.d > 0 ? -1 : 1, fig, false, alpha * C2.alpha); return; }      // build 646: his filmed turn on the boat
    if (C2.hg && TBK.ready && C2.hg.f != null) { FIG_GREY = 1; figure(n, 'chr0', TBK[Math.round(C2.hg.f)], TBK_META, C2.x, C2.y, 1, fig, false, alpha * C2.alpha); FIG_GREY = 0; return; }      // build 516 (owner: "He should face bush not viewer"): a clip of his own turn AWAY from us, his back to us facing into the field
    if (C2.hg && PTN.ready) { const u = clamp(C2.hg.i), N1 = PTN.length - 1, a = alpha * C2.alpha;      /* build 512 (owner: "He should face bush not viewer when he turns"): no longer through the turn's front-facing middle; a quick melt from his profile facing right (picture 0) to his profile facing left (the last), toward the tree */
      if (PTN.dxc == null) { const mid = im => { const c = mk(im.width, im.height), k = c.getContext('2d'); k.drawImage(im, 0, 0); const d = k.getImageData(0, 0, im.width, im.height).data; let sx = 0, sw = 0; for (let y = Math.floor(im.height * .6); y < im.height; y += 2) for (let x = 0; x < im.width; x++) { const w = d[(y * im.width + x) * 4 + 3]; sx += w * x; sw += w; } return sw ? sx / sw : im.width / 2; }; PTN.dxc = (mid(PTN[0]) - mid(PTN[N1])) * CHR_K; }      /* the two profiles' legs on one centre (the pack lies on opposite sides), so the pivot happens in one place */
      if (u < 1) figure(n, 'chr0', PTN[0], PTN_META, C2.x, C2.y, 1, fig, false, a * Math.min(1, 2 * (1 - u))); if (u > 0) figure(n, 'turn', PTN[N1], PTN_META, C2.x + PTN.dxc, C2.y, 1, fig, false, a * Math.min(1, 2 * u)); return; }      // build 510: turned to the burning bush (Level 1's head-first turn: its picture 0 faces right, its last faces left)
    if (C2.tv && TURN.length) {      // his real turn; in the mire it comes in and goes out over his floundering
      const u = C2.tv.t / (TURN.length - 1), ta = C2.y > 2 ? smooth(0, .2, u) * (1 - smooth(.8, 1, u)) : 1;
      // build 121 (owner: "turning looks clunky"): the turn has only four pictures a second, so each one now melts into the next
      const tf = clamp(C2.tv.t, 0, TURN.length - 1), f0 = Math.floor(tf), ka = alpha * C2.alpha * smooth(0, .5, ta);
      figure(n, 'turn', TURN[f0], TURN_META, C2.x, C2.y, 1, fig, C2.y > 2, ka);
      if (f0 + 1 < TURN.length && tf - f0 > .02) figure(n, 'turn2', TURN[f0 + 1], TURN_META, C2.x, C2.y, 1, fig, C2.y > 2, ka * (tf - f0));
      if (ta >= 1) return; alpha *= 1 - smooth(.5, 1, ta);
    }
    let blendIm = null, blendK = 0;
    const inWater = C2.y > 2 && ph !== 'look' && ph !== 'onway' && ph !== 'on' && ph !== 'drawn' && ph !== 'ferry' && ph !== 'hist';
    const WS = wkSet(); let walkIm = WS[((Math.floor(C2.anim) % WS.length) + WS.length) % WS.length], walkM = wkMeta();
    if (NEWP() && C2.sp != null) { walkIm = PST[Math.min(PST_END, Math.floor(C2.sp))]; walkM = PST_META; }
    if (PR.ready && (((C2.run || C2.frun) && ph === 'plain') || (ph === 'fall' && C2.fallT < 46))) { walkIm = PR[Math.floor(C2.ra || 0) % PR.length]; walkM = PR_META; }      // build 347: still running as he plunges in      // build 276: running from the last drone
    if (ph === 'plain' && FLD && FLD.pose && DROPP.ready && UPP.ready) { const P0 = FLD.pose;      // build 276: flat on the ground under a drone, and up again
      if (P0.k === 'knock' || P0.k === 'out' || P0.k === 'wake') { const k = P0.k === 'knock' ? smooth(40, (KNOCKP.length - 1 - KNOCK0) * 5, P0.t) : 1;      /* build 486: knocked down, out, coming to */
        if (P0.k === 'wake') figure(n, 'chr0', WAKEP[Math.min(WAKEP.length - 1, Math.floor(P0.t / 5))], WAKE_META, C2.x + WAKE_DX * CHR_K, C2.y, 1, mix(fig, GFOG(), .6), false, alpha * C2.alpha);
        else figure(n, 'chr0', KNOCKP[P0.k === 'out' ? KNOCKP.length - 1 : Math.min(KNOCKP.length - 1, KNOCK0 + Math.floor(P0.t / 5))], KNOCK_META, C2.x, C2.y, 1, mix(fig, GFOG(), .6 * k), false, alpha * C2.alpha);
        return; }
      if (P0.k === 'up') figure(n, 'chr0', UPP[Math.min(UPP.length - 1, (FLD && FLD.knee && Math.floor(P0.t / 5) >= KNEE_F ? Math.round(KNEE_F - 1 + 1.5 * Math.sin((FLD.kneeT || 0) * .05 + .73)) : Math.floor(P0.t / 5)))], UP_META, C2.x + UP_DX * CHR_K, C2.y, 1, fig, false, alpha * C2.alpha);
      else { const k = P0.k === 'down' ? 1 : smooth(0, (DROP_META.frames - 1) * 5, P0.t);
        { n.save(); n.translate(C2.x + 50, C2.y - 22); n.scale(1, .22); const g = n.createRadialGradient(0, 0, 0, 0, 0, 150); g.addColorStop(0, css(tone(.5), .32 * k)); g.addColorStop(.6, css(tone(.5), .14 * k)); g.addColorStop(1, css(tone(.5), 0)); n.fillStyle = g; n.fillRect(-150, -150, 300, 300); n.restore(); }      // build 332 (review: "lying flat on the open field he almost vanishes"): a soft paler patch of ground behind him, so a child can find him
        figure(n, 'chr0', DROPP[P0.k === 'down' ? DROPP.length - 1 : Math.min(DROPP.length - 1, Math.floor(P0.t / 5))], DROP_META, C2.x, C2.y, 1, mix(fig, GFOG(), k), false, alpha * C2.alpha); }      // build 305: flat, he takes the ground haze's tone
      return; }      // build 55: setting off from standing
    // in the mire he heaves and struggles (one video loop) instead of walking
    // build 141: his floundering picture ends at the waist, so it only comes in once he has sunk nearly that far (it came
    // in by the clock, while he was still knee-deep, and blank paper showed under him)
    // build 180: the struggling picture comes in quickly (about a sixth of a second) once he is in to the hips, under the
    // splash, instead of a long double picture while he sank from 44 to 57
    const wk = ph === 'fall' ? smooth(36, 46, C2.fallT) : smooth(36, 40, C2.y); let wa = 1;      // build 119: he flounders from the fall on
    // build 76: in the water he is the 2100 pilgrim swimming (SWIM), or lifting his arm to Help (REACHN), cut at the water line;
    // drawn about his own middle, so he faces either way without jumping
    if (NEWR() && inWater && (wk > 0 || (ph === 'fall' && PR.ready)) && ['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help'].includes(ph)) {      // build 347: the whole fall drawn here, cut at the water
      const bl = ph === 'fall' ? smooth(60, 62, C2.fallT) : 1, rise = ph === 'fall' ? 95 * (1 - smooth(66, 110, C2.fallT)) : ph === 'help' ? C2.bob || 0 : 0;      /* build 749 (owner: he goes completely under, travels a little, and should rise up into the swimming position, not fade in): the swimmer starts well under the water and comes up to the surface (fall ticks 74 to 120) */      /* build 741 (owner: "he kind of just tips and then turns into the swimmer"): he keeps tipping forward to nearly flat as he goes under, and the swimmer is faded in over him (about a third of a second) instead of swapped in */
      if (ph === 'fall' ? bl < 1 : wk < .5) { if (ph === 'fall' && DROPP.ready && C2.fallT >= 6) { figure(n, 'chr0', DROPP[Math.min(DROPP.length - 1, Math.floor((C2.fallT - 6) / 2.7))], DROP_META, C2.x, lerp(C2.fy ?? C2.y, C2.sink ?? C2.y, smooth(28, 70, C2.fallT)), C2.face, fig, true, alpha * C2.alpha * (1 - smooth(54, 68, C2.fallT))); if (bl <= 0) return; }      /* build 743 (owner: entering the water should be an animation): he goes in on his own painted fall, the flat throw-down of the drone lesson (21 pictures, about two thirds of a second), cut at the water; the swimmer is faded in under him */
      else { const lean = ph === 'fall' ? 1.3 * smooth(10, 56, C2.fallT) : 0;      // build 347: he pitches forward into the water as he sinks, so the swim takes over from a dive, not from standing
        if (lean > .001) { n.save(); n.beginPath(); n.rect(-1e5, -1e5, 2e5, 1e5); { const bh = 55 * smooth(.4, .8, lean / 1.3); if (bh > .5) n.rect(C2.x - C2.face * 20 - (C2.face > 0 ? 200 : 0), -bh, 200, bh); } n.clip('evenodd'); n.translate(C2.x, 0); n.rotate(lean * C2.face); n.translate(-C2.x, 0);      /* about the water line where he is; his kicking boot, just over the water behind him, is under the splash */ figure(n, 'chr0', walkIm, walkM, C2.x, C2.y, C2.face, fig, false, alpha * C2.alpha * (1 - bl)); n.restore(); }
        else figure(n, 'chr0', walkIm, walkM, C2.x, C2.y, C2.face, fig, true, alpha * C2.alpha * (1 - bl)); if (ph !== 'fall' || bl <= 0) return; } }
      let im = SWIM[C2.tr ? Math.round(C2.trF) : ((Math.floor(C2.sw || 0) % SWIM.length) + SWIM.length) % SWIM.length], fc = C2.face;
      if (ph === 'help' && C2.rf != null) { im = REACHN[Math.min(REACHN.length - 1, Math.floor(C2.rf))]; fc = MIR; }
      FIG_DIP = 0; FIG_S = 1 / RG; figure(n, 'swim', im, META.res, C2.x - fc * PIL_DX, 1 + rise, fc, fig, true, alpha * C2.alpha); FIG_S = 1; return;
    }
    if (WADE.length && inWater && wk > 0 && ['fall', 'pli', 'back', 'backtalk', 'wade', 'stuck', 'help'].includes(ph)) {
      if (wk < .5) figure(n, 'chr0', walkIm, walkM, C2.x, C2.y, C2.face, fig, true, alpha * C2.alpha);      // build 395: a clean swap under the splash, never both at once
      const wf = C2.wa || 0; walkIm = WADE[Math.floor(wf) % WADE.length]; walkM = META.wade;
      // build 214: heaving on the spot (the fall, Pliable's quarrel, going back, stuck at the far bank) is the stuck video;
      // only the wading forward is the wading video
      if (STUCKP.ready && ph !== 'wade') { const q = wf < 6 ? wf : 6 + 52 * (1 - Math.cos(Math.PI * (((wf - 6) / 52) % 2))) / 2; walkIm = STUCKP[Math.min(58, Math.floor(q))]; walkM = META.stuck; C2.q = Math.min(58, q); } wa = wk >= .5 ? 1 : 0; FIG_DIP = 46; blendIm = WADE[(Math.floor(wf) + 1) % WADE.length]; blendK = 0; }      // build 212: no melting (see Pliable's climb)
    // build 260: THE REACH IS ONE PLAY OF THE STUCK VIDEO. It used to cross-fade from his heaving picture to the reach
    // (two poses half see-through for a moment) and then end higher than the lift began, so he dropped at the grip. Now,
    // once he sees Help coming (C2.rt), the stuck video simply plays on from the picture he is in (C2.rq0) to its own
    // high-arm frame REACH_F, slower than or at its own speed, at the far bank's depth, drifting a step toward Help; then it
    // holds there breathing. REACH_F at REACH_X is where the lift's first picture has him, hand in Help's hand.
    if (ph === 'help' && STUCKP.ready && C2.hf != null) {
      const r0 = C2.reachGo && C2.rq0 != null ? C2.rq0 : null, e = r0 == null ? 0 : smooth(r0, REACH_F, C2.hf), f = Math.round(clamp(C2.hf, 0, REACH_F));
      // HIS HEAD BREATHES AND TALKS (build 451, owner: "while he's waiting for help and also talking with help can we make
      // his head move a little to suggest he's breathing and then later talking"): in the calm frames (62 to 80) his hood
      // and head turn a hair about the neck: lifting as he breathes in, and with the rise and fall of his own voice
      const hk = smooth(62, 66, C2.hf) * (r0 == null ? 1 : 1 - smooth(r0, r0 + 5, C2.hf)), tm = talkMove(PG);
      if (hk > 0 && f >= 62 && f <= 80) HEADM = { a: hk * (-.022 * Math.sin(C2.hb * Math.PI * 2 / 360 - .6) + (tm ? -(tm.sy - 1) * 3.2 + tm.sh * 1.4 : 0)) };
      FIG_DIP = 46; figure(n, 'reach', STUCKP[f], META.stuck, lerp(C2.x, REACH_X, e), 64 + (C2.md ?? MD_FAR), 1, fig, true, alpha); FIG_DIP = 0; HEADM = null;
      return;
    }
    if (ph === 'help' && !STUCKP.ready && C2.reach > 0) {
      const gx = HX + GRASP.dx * CHR_K, gy = STUCK_Y() + (C2.y - STUCK_Y()) * (1 - smooth(20, 140, C2.rt || 0));      // the old reaching picture, only until the stuck video loads
      if (C2.reach < 1) figure(n, 'chr', walkIm, walkM, C2.x, C2.y, 1, fig, true, alpha * (1 - C2.reach)); FIG_DIP = 0;
      figure(n, 'reach', REACH[at(REACH_SRC, C2.rt || 0)], META.reach, gx, gy, 1, fig, true, alpha * C2.reach);
      return;
    }
    if (C2.stand > .9 && NEWP() && C2.y <= 2) { P.seen = G.t; const tk = P.trick && trickPose(); if (tk) { figure(n, 'chr0', tk[0], tk[1], C2.x, C2.y, C2.face, fig, false, alpha * C2.alpha); trickLight(C2.x, C2.y - 9, C2.face, alpha * C2.alpha, n); return; } }      /* he blows the whistle or holds up the lantern (index.html, trickTick) */
    if (C2.stand > 0 && (NEWP() || STD.length)) {
      const nw = NEWP(), im = nw ? PST[Math.round(clamp(C2.sd ?? 0, 0, PST_END))] : STD[atTime(STD_META, breathT(C2.sd ?? QUIET[0] + G.t * .4))], sm = nw ? PST_META : STD_META;
      const fr = nw ? (C2.face > 0 ? 1 : 0) : (1 + C2.faceA) / 2;      // build 55: the new pilgrim turns about at once (Level 1's plain turn), never two mirrored pictures
      const cutS = C2.y > 2;
      if (fr > .01) figure(n, 'std', im, sm, C2.x, C2.y, 1, fig, cutS, alpha * C2.stand * C2.alpha * fr);
      if (fr < .99) figure(n, 'std2', im, sm, C2.x, C2.y, -1, fig, cutS, alpha * C2.stand * C2.alpha * (1 - fr));
      if (C2.stand < 1) figure(n, 'chr', walkIm, walkM, C2.x, C2.y, C2.face, fig, false, alpha * (1 - C2.stand) * C2.alpha);
      return;
    }
    // build 180: the struggling picture is never shown higher than its own mud line (58: five units of filled body, hidden by the
    // collar); while he is still shallower than that it stands a little deeper than his walking picture, under the splash
    const wy = walkM === META.wade || walkM === META.stuck ? 64 + (C2.md ?? MD_IN) : C2.y;      // build 214: the new videos carry their own depth (waist-deep wading, chest-deep stuck): their mud line lies on the surface
    figure(n, 'chr', walkIm, walkM, C2.x, wy, C2.face, fig, inWater, alpha * C2.alpha * wa);
    if (blendIm && blendK > .03) figure(n, 'chrB', blendIm, walkM, C2.x, wy, C2.face, fig, inWater, alpha * C2.alpha * wa * blendK);      // the next picture melts in over this one
    FIG_DIP = 0;
  }

  // for testing: SL.peek() tells where the story is
  // grow, ribbons: the tree grower and its painter, for Level 3's oak in leaf (hill.js, bakeOak): keep these exports
  // oakPic: the great oak baked small in one colour, for Level 1's far glimpse of the Slough (index.html, drawFarSlough)
  return { still: () => C2.sd != null && C2.stand > .9 && C2.y <= 2 && !C2.pt && !C2.tv && !C2.hg && !C2.run && !(FLD && FLD.pose) && (ph === 'plain' || ph === 'onway' || ph === 'on' || ph === 'look'), turnDbg: () => C2.pt && { t: +C2.pt.t.toFixed(1), e: C2.pt.e, d: C2.pt.d, b: C2.pt.b }, hits: () => TOUCH_HIT, camNow: () => cam, pokes: () => POKE, jumpDrone2, freeAll, cov: x => covered(x), ways: () => { WY.ready = NEWR(); return WY; }, c2: () => C2, wayRing: id => { const q = WY.rings.find(o => o.id === id); return q && [wySx(q.x), wySy(q.y)]; }, mech: () => NMECH, music, fld: () => FLD, flot: () => FLOT_HIT, diving: () => !!(FLD && ((FLD.pass && FLD.pass.ph === 'dive') || (FLD.lesson && FLD.atk && !FLD.atk.go))), tapField: () => { if (ph === 'plain' && FLD) FLD.tapped = true; }, groundAt: (sx, sy) => groundAt(sx, sy), dropNow: () => dropNow(), inFields: () => inFields(), bakes: () => ({ mudMap, mudDk, mudLt }), on: false, show: false, title, start, phase: () => ph, update, draw, touch, grip, pick, preload, lines: ALL, oakPic: (col, k) => bakeTree(oak(18), col, k), grow: (seed, hero, depth) => oak(seed, hero, depth), ribbons, peek: () => ({ ph, ft: C2.fallT, bear: BEARX, ferry: ferryT, boom: !!BOOM.sliced, hg: C2.hg && C2.hg.st, fld: FLD && { lives: FLD.lives, restarts: FLD.restarts, rs: !!FLD.rs, pose: FLD.pose && FLD.pose.k, ptick: FLD.pass && FLD.pass.t, atk: FLD.atk && (FLD.atk.done ? 'done' : FLD.atk.t), pass: FLD.pass && FLD.pass.ph, px: FLD.pass && Math.round(FLD.pass.x), cov: COVERS.some(c => Math.abs(C2.x - c.x) < c.w / 2 - 20), nextCov: (COVERS.find(c => c.x > C2.x) || {}).x, caught: FLD.caught, lock: FLD.lock }, dr: drone && { ph: drone.ph, y: Math.round(drone.y) }, nd: nearDk, hw: help && help.w, ask: help ? !!help.askHand : null, rise: help ? help.rise : null, mvt: mv ? mv.t : null, hs: help ? !!help.said : null, give: help ? help.give : null, seat: C2.seat ? (C2.seat.up ?? -C2.seat.t) : null, thk: { cityT, fearT2 }, mem: { histT, histA, travT, travA }, x: C2.x, y: C2.y, mv: mv && mv.t, lift: lift && lift.t, pli: pli && pli.mode, plx: pli && Math.round(pli.x), plStop: !!(pli && pli.stop), cam, mud: { strings: strings.length, hmax: Math.max(...fh), hmin: Math.min(...fh), drops: drops.length, rings: rings.length, recs: Object.fromEntries(Object.entries(RECS).map(([o, r]) => [o, { body: r.body, arms: (r.arms || []).length, act: MS[o] ? MS[o].act : 0, y: r.y, a: r.a }])) }, c2: { wa: C2.wa, D: C2.D, rt: C2.rt, hf: C2.hf, reachGo: C2.reachGo, reach: C2.reach, fallT: C2.fallT }, pl: pli && { y: pli.y, ct: pli.ct, wk: pli.wk, wal: pli.wal, fa: pli.fa, wt: pli.wt, x: pli.x, duck: pli.duck, mode: pli.mode, out: pli.out, ot: pli.ot } }) };
})();
