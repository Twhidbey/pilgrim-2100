// LEVEL 1, THE CITY: its words, its scenery and its own moments (toolkit step 1, build 229; owner: "Yes" to taking the engine
// apart, so that a new level never needs the engine changed). Moved here unchanged from index.html, in the same order, so
// index.html is the engine and this file is Level 1's. It loads right after the engine's script and before every other
// file (they may use what is here while they load). tools/split-check.js proves that nothing in the engine needs these
// names while the page loads; tools/same-stills.js proves the pictures are the same. Bump its ?v= in index.html when it
// changes. Still in index.html for now and to come out later: Level 1's figures, its touches (touchAt), its moves
// (walkTick), the far lamps and the opening.
// ---------- from index.html (before build 229, its lines 1556 to 2034) ----------
// THE WORDS KEEP CLOSE TO BUNYAN'S (owner, build 56: "bring the words closer to book"): his sentences, shortened and with
// the oldest words made plain for a child, in his order ({10} to {28} of book/pilgrims-progress-part-one.txt).
// BUILD 16: SCENE 2, HIS STREET (the owner's script app, approved; no narrator; 1 Peter 4:1-5: done with the wasted years, and
// the party across the street thinks it strange he will not join). The party is the lit door of the building beside his
// (ROW[0], opened in reset()). Then choice 1 (partyChoice).
// Build 37 (owner: "The discussion with friends should save for later just that last line and then he's walking"): the opening is
// the radio and his last line only, then he walks. The talk with the friend at the party, his dread and choice 1 are kept here
// for a later scene (INTRO_SAVED, PARTY_NO, partyChoice: not played now).
const INTRO_SAVED = [
  [PG, 'What am I to do?'],
  [RD, 'Sdot launched another attack today. Troops have massed near Hillal.'],
  [FR, 'There he is! Get in out of the rain. We saved you a seat.'],
  [PG, 'Not tonight.'],
  [FR, 'Not tonight? You\'ve never said that.'],
  [PG, 'They all go on as if it will always be the same. I know how it\'s going to end.'],
  [PG, '"It is appointed for us once to die, and after that, the judgment." I found it in this book. I\'m overcome with dread.', 0, () => { if (WEEP.ready && !pwOn()) P.weep = { t: 0 }; }],
  [PG, 'I\'ve wasted enough time. What should I do? Who should I go to?'],
];
// build 46 (owner: "The newscaster can just be a screen in storefront in background, not [a] script item ... could it be a touchable item?"):
// the news is a TV in the shop window of his building (room() style 10); a touch on it plays the report (TV_NEWS). The opening is his line only.
const TV_NEWS = [INTRO_SAVED[1], [RD, 'Troops are still massing near Hillal tonight.'], [RD, 'Officials say there is no cause for alarm.'], [RD, 'The river is over its banks in the valley. The east road is under water.']],
  TV_UP = [[RD2, 'Fighting has spread to the north. All roads out of the city are closed tonight.'], [RD2, 'Command says the citadel will fall within days.'], [RD2, 'Two drones were brought down over the port wall this evening.'], [RD2, 'Power will be cut again tonight in the lower districts.']];      // build 151 (owner: "tv in window should only have one line (womens), male announcer can be another tv later (maybe in window upstairs)"): the shop window's TV has the woman's report only; the man's is on a TV in an upstairs window further on (TV_RUN_A)
let tvOn = false, TVR2 = null;      // build 413 (owner: "when we clicked the second TV, it only had one audio message"; "remove the one about the pub being open"): the upstairs TV answers a touch too, the next of its reports each time (TVR2); the pubs report is out (do not bring back)
// the report: the two announcers one after the other; anything else said stops it
// build 346 (owner: "8 new lines for TVs - news about context that cycle thru"): each TV says ONE report at a time, the next on its list each time (a touch on the shop's, a run past the upstairs one), round again at the end; where it is in its list is kept on the device (pp-tv0, pp-tv1)
function tvNext(news) {
  const k = news === TV_UP ? 'pp-tv1' : 'pp-tv0'; let i = 0;
  try { i = (+localStorage.getItem(k) || 0) % news.length; localStorage.setItem(k, (i + 1) % news.length); } catch (e) { i = tvNext[k] = ((tvNext[k] == null ? -1 : tvNext[k]) + 1) % news.length; }
  return [news[i]];
}
async function tvNews(news = TV_NEWS) {
  if (tvOn) return; tvOn = true;
  try { for (const [w, t] of tvNext(news)) {
    await say(w, t); const src = voxSrc, me = sayN;
    if (!src || !SPK || SPK.who !== w) return;
    await new Promise(r => { src.onended = r; });
    if (me !== sayN) return; SPK = null;
    await new Promise(r => setTimeout(r, 450)); if (me !== sayN) return;
  } } finally { tvOn = false; }
}
// build 51 (owner chose the words): he whispers as he wakes. Not recorded yet (the voice account has no credit): shown as words until it is.
const WAKE = [PG, '...Again. The same dream.'], WAKE2 = [PG, 'I\'ve wasted enough time. What should I do?'];      // build 367: WAKE2 said over his stare too (wakeEyes); the recording is the first part of INTRO_SAVED[7]'s, cut at its pause
const INTRO = [[PG, 'Who should I go to?']];      // build 367 (owner chose "Move first two over face"): only the last question is left for the street, the rest is said over his face; the recording is the end of INTRO_SAVED[7]'s, cut at its pause. Was [INTRO_SAVED[7]]      // build 57 (owner): WAKE is said over his stare in the opening (wakeEyes), not in the street
const PARTY_NO = [[PG, 'No. I can\'t.']];
// {11}, {12}: "he would also walk solitarily in the fields, sometimes reading, and sometimes praying"
const FIELDS = [];      // build 16: no narrator
// BUILD 16: SCENE 3, THE FIELDS (approved). Phillip (still drawn with the old Evangelist's pictures) gives him the
// cylinder; choice 2 (ask: "Where do I go?" / "Leave me alone.", after which Phillip only waits); the gate and the
// light; choice 3 (name: "And who are you?" / "Thank you." / say nothing); Phillip fades away (G.phFade).
const EVAN = [
  [PH, 'Son, you look like a man who\'s woken up.'],      // build 51 (owner chose it; was "Why are you crying?"); to be recorded when the voice account has credit
  [PG, 'This book says I must die, and then be judged. I\'m not ready for either.'],
  [PH, 'Flee from the wrath to come.', 0,      /* build 73 (owner): Phillip says it as he hands over the slip (was the traveler reading it) */ () => { G.roll = { t: 0, x: G.evan.x - G.cam + 30, y: GY - 92 }; if (audio()) { hiss(2400, .6, .012, .32); hiss(800, .8, .008, .28, 'bandpass', .05); } slipShow(true); }      /* build 153 (owner: "no need to make 'ding' when i get it - something more subtle"): a quiet paper rustle */],
];
const ASK_GO = [[PG, 'Where do I go?']], ASK_NO = [[PG, 'Leave me alone.']];
const EVAN2 = [
  [PH, 'Do you see that gate over there?', 0, () => { G.evan.go = true; G.turnWait = true; }],
];
// build 146 (owner: "can travelor not say no (to can you see gat[e] question) till he's turned around"): his "No." waits until his turn is done, then a short beat
const EVAN2_NO = [[PG, 'No.']];
// build 129 (owner: "after he turns and says no there should be pause before see that light"): about 1.5 s of quiet (evan3)
const EVAN3 = [
  [PH, 'Do you see that light?', 'light', () => { turnToLight(); P.lookUp = 1; }],
  [PG, 'I think I do.'],
  [PH, 'Keep it in your eye and go straight to it. The one they call Tikvaw keeps it burning. There you\'ll find the gate.'],      /* build 265 (owner: "can we change to 'the one they call tikvah keeps it burning'"; "Yes, change it") */
];
const NAME_ASK = [[PG, 'And who are you?'], [PH, 'Phillip.']], NAME_THANKS = [[PG, 'Thank you.']];
const GONE = [[PG, '...Gone.']], GONE2 = [[PG, 'Don\'t look back.']];      // build 89 (owner: "Then I'll run is too close to 'gone' ... weak line"; chose "Don't look back.", after Bunyan: he "looked not behind him"): said after a pause of about 2.5 s
const RUNS = [[N, 'So I saw in my dream that the man began to run.', 'quick']];      // {18}
// He is already running (from Evangelist, as in the book) when the door of his own house is flung open and his family
// cry after him. THE CHILD CHOOSES (owner, build 49), without being asked: keep holding and he runs straight past, as in
// the book (fingers in his ears, "Life! Life! Eternal life!", he does not look behind him: FAMILY_RUN); let go by the
// house and he stops, turns his back to us and stands with his family framed in the lit door, until the child holds to
// run on (FAMILY: the owner's picture of build 45).
// build 501 (owner: the line lasted too long to run past): shortened from "He had told his wife and children of the danger, but they would not believe him. Now they saw him run." (10.2 s) to about 4 s
const DOOR_WORDS = [[N, 'His family would not believe him. Now they saw him run.', 'quick']];      // vision chat: {11}, {18}      // said as the door flies open
const FAMILY_RUN = [[W, 'Come back! Come home to us!', 'quick']];
const FAMILY = [
  [W, 'Come back! Come home to us!', 0, () => { P.wantBack = true; }],      // he turns to look: his back to us, his family framed in the lit door
  [C, 'I cannot stay. I must find the way, for all of us.'],
  [W, 'Christian! Come back!', 'walkon', () => { P.turn = 1; G.walkFrom = P.x; G.runZone = true; }],      // build 110: his fingers go in his ears once she has been heard (coverEars when the talk ends)
];
const LIFE = [[C, 'Life! Life! Eternal life!', 'quick']];      // said as he runs ('quick': they pass as soon as they are heard)
// {19} to {24}: the neighbours come out while he is still running; two set out to fetch him back, and overtake him
// BUILD 27: SCENE 4, BACK DOWN THE STREET (approved; no narrator): said as he runs past the party and the doorways (1 Peter 4:4: they think it strange)
// build 52 (owner): the onlookers' words as he runs by (was the friend, "He's lost his mind.", "Thinks he's better than us now.")
const WATCH = [[TW, 'He\'s running the wrong way...', 'quick'], [DM, 'There\'s nothing out there but the war.', 'quick'], [OL, '...Unless he knows something we don\'t.', 'quick']];      /* build 232 (owner: "make the words of the bus stop bystanders more whispers to themselves and not loud ... better lines that fit with context of man running the wrong way"; chose A of two sets): whispered, each to themselves, so quieter than the other voices (the game plays each at its own level) */      // build 69: scene 4 as approved in the script app (only the onlookers)
const FETCH = [];      // build 27: no narrator
// build 175 had the first two called out as the two caught up with him; since build 506 (owner) they are said once they have met (the book, {19}): NEIGH_CALL opens the talk NEIGH
// (people() below)
// BUILD 27: SCENE 5, TWO NEIGHBOURS CATCH UP (approved), then choice 4 (pick: 'neigh'), the young man comes, the big man goes home (PART)
// BUILD 64: SCENE 5 REWRITTEN (owner: "them in front of him stopping him (ominously) ... they aren't friends but potential hooligans"; the pilgrim
// "not snarky, just man of few words"; approved in the script app). Two strangers stand in his way in the port; choice 4; the big man waves him
// on and walks back to town; choice 5 decides whether the young man comes (only "Do you see that light?" brings him).
const NEIGH_CALL = [[BM, 'Where you running to?']];
// build 136 (owner: "a couple more choices in conversation but conversation goes basically same way in the end"; approved in the script app): two choices inside the standoff, each coming back to the same talk.
// Choice A ('call') after "Where you running to?"; choice B ('pack') after "What's in the pack?"; then "Out here, everything's ours." "Open it." and choice 4 as before
const CALL_A = [[PG, 'Out of this forsaken place.']], CALL_B = [[PG, 'Somewhere else.'], [BM, 'There\'s no somewhere else.']], CALL_C = [[BM, 'I asked you something.']], CALL_END = [[BM, 'Nobody goes out. Not past us.']];
const PACK_ASK = [[YM, 'What\'s in the pack?']], PACK_A = [[PG, 'Nothing of yours.']], PACK_B = [[PG, 'All I have.']], PACK_C = [[YM, 'Look at him.']], PACK_END = [[BM, 'Out here, everything\'s ours.'], [YM, 'Open it.']];      // build 124 (owner: "a little more back and forth before moving on- think tense standoff before they decide he's not worth the trouble"): three lines more, then a long silence before the choice
const NEIGH_BURN = [[PG, 'Nothing you\'d want. It\'s all going to burn.'], [BM, 'Burn?'], [PG, 'All of it.'], [YM, 'He\'s crazy.']], NEIGH_HOME = [[PG, 'Let me pass.'], [BM, 'Or what?']];
const NEIGH_WALK = [[PG, 'I\'m just walking.']], NEIGH_WORTH = [[YM, 'He\'s got nothing. He\'s not worth it.']];      // build 124: after "Or what?" a long pause (owner: "Or what? *long pause* I'm just walking")
const NEIGH_SHOVE = [[BM, 'Next time, I won\'t ask.']];      // build 133: said with his hand on the traveler's chest, the owner's pick of four
const NEIGH_GO = [[BM, 'You\'re out of your mind. Go on, then. Get out of here.']], YOUNG_ASK = [[YM, 'Where would you even go?']];
const YOUNG_LIGHT = [[PG, 'Do you see that light?']], YOUNG_AWAY = [[PG, 'Away from here.'], [YM, 'That\'s not a place.']];
// BUILD 194 (owner wrote scene 5 anew: the two are the traveler's friends again, Obstinate and Pliable as the book has them, trying to talk him
// back; no choices): the young man ("Friend 1, skinny") and the big man ("Friend 2, bigger"); then the big man walks up and shoves him
// (build 133's video) on his last words, and the two go back to the town together: the traveler always goes on alone
// build 194 (owner: "can you get some choices in there"; then "Go ahead", the map at claude.ai/artifact/VoYzvfdn8Y2bn9BGRLRmvr): three choices,
// each branch rejoining the talk, the lines a little shorter for young listeners
const FR_OPEN = [[YM, 'Where are you going, friend? They\'ve shut the city. Nobody gets in or out.']];      /* build 303 (owner: "i think we should remove didn't you hear sirens line"): the big man's "Didn't you hear the sirens?" is out */
const FR1_A = [[PG, 'I\'m leaving.'], [YM, 'No you\'re not.']], FR1_B = [[PG, 'Out. Past the wall.'], [YM, 'Past the wall? You\'re out of your mind.']], FR1_C = [[BM, 'He\'s not even listening.'], [YM, 'Friend. Listen to me.']];
const FR_WAR = [[YM, 'It\'s war out there. The drones would get you before you reached the wall.'], [BM, 'Come back with us. Let\'s have some fun before the night\'s over.']];
const FR2_A = [[PG, 'I can\'t. This city will perish.']], FR2_B = [[PG, '...Just for tonight?']], FR2_B2 = [[PG, 'No. I can\'t. This city will perish.']], FR2_C = [[YM, 'Don\'t be like that.']];
const FR_FINE = [[BM, 'The city will be fine. Our troops are about to take the citadel. Forget all this. Come back to the pub with us.']];
const FR3_A = [[PG, 'I\'ve seen the light. I can\'t stop now.']], FR3_B = [[PG, 'Come with me.'], [YM, '...Come with you? Where?'], [BM, 'Don\'t listen to him, Ply.']], FR3_C = [[BM, 'Hey. I\'m talking to you.']];
const FRIENDS = FR_OPEN;      // (moments.js: "The two men in the port")
const FRIENDS_SHOVE = [[BM, 'You think you know better than us? Go on, then. See how far you get.']];      /* build 265 (owner: "'I won't cry if you get crushed' is strange wording"; chose "See how far you get") */      // said with his hand on the traveler's chest
const FRIENDS_GO = [[BM, 'Come on, Ply. Leave the fool.']], PLY_LUCK = [[YM, '...Good luck, friend.']];      /* build 271 (owner: "ply should say his last line right after he passes pilgrim not before"): Ply's line is said as a caption once he has walked past the traveler (index.html, his walk home) */      /* build 265 (owner: "Ply should say something as he leaves"; chose "...Good luck, friend."): quietly, as they go */      // as the two turn back to the town
const NEIGH = [
  [C, 'That cannot be. Come with me instead, good neighbors.'],
  [O, 'What! And leave our friends and our comforts behind us?'],      // {20}; then the child chooses (the choice is ours, not the book's)
];
const HOME = [
  [N, 'Christian turned back toward home. The rain fell harder, and the light grew dim.'],
  [C, 'No. I cannot stay here. My burden is too heavy.', null, () => { G.gloomTo = 0; }],
];
const ONWARD = [[C, 'Yes. All you leave behind is not worth a little of what I seek. Come with me, and see for yourselves.']];
const PART = [[YM, '...If it\'s real, I\'ll come.']];      // build 64: only after "Do you see that light?"; build 71 (owner: "big guy doesn't say anything after he leaves"): his "Then you're both fools." cut
// FOR LEVEL 2 (owner, build 68: "pliable's discussion with christian should move to beginning of level 2"). In the book
// ({25} to {28}) Christian and Pliable "went talking over the plain" after Obstinate has gone back, and that talk ends
// with both of them falling into the Slough of Despond ({29}). These four lines were said on the road to the gate here
// until build 67; they are kept in this file, unused, only so that tools/make-voice.py keeps their recordings
// (assets/voice: Pliable 79435d33 and 8b9d84ab, Christian 6de755c6 and e7e8bfd6). Level 2 should open with them, said
// while the two walk, and move this list (and the voice tool's reading of it) to wherever Level 2 lives.
const LEVEL2_OPENING = [
  [PL, 'Tell me more of the place where we are going.'],
  [C, 'There shall be no more crying, nor sorrow. We shall shine like the sun.'],
];
// BUILD 27: SCENE 6, THE BARRICADE (approved)
const GATE_TIP = [TIP, isTouch ? 'Hold the gate to push it open.' : 'Hold the gate (or the space bar) to push it open.', 'gate'];      // a side message, never spoken
const GATEWORDS = [
  [YM, 'They\'ve walled the city in.'],
  [PG, 'Then we go through.'],
];
const WALLED = [[PG, 'The city is walled off.']], WALLED_X = GATE_STOP - 300;      // build 240 (owner: "When pilgrim near barricade, he should say to himself 'city is walled off'"): said as he walks, once the tank is behind him and the barricade fills the road ahead
const GATE_ALONE = [];      // build 64: the young man stayed behind: the pilgrim comes to the barricade alone, in silence
// BUILD 74: THREE WAYS THROUGH THE BARRICADE (owner: "how do they get thru gate by just pushing- think how to make this realistic...maybe
// give player some options"; "Do all three please"). A sentry stands beyond the gate (SENTRY_X). Choice 6 (gateChoice, pick 'gate'): ask
// the guard (only works if the young man came: he knows him; alone, the sentry turns him away and the choice comes again without it), wait
// for the tank (it turns and rolls out behind the barricade, the sentry hauls the gate open for it and watches it go; they slip through), or
// the train (build 78, owner: "Drain option is corny- what about jump on train car instead - involving going back"; the drain is gone, DO
// NOT BRING IT BACK): a far horn; chosen, a freight train comes rolling out of the town (OTR), he runs back to meet it and jumps onto
// its flatcar's empty deck, the young man after him, and it carries them out behind the barricade (trainTick, drawOutTrain). The way taken is kept (pp-gate).
// Words approved in the script app (scene 6, build 106): all recorded (the sentry's in build 112, voice B).
const NO_GATE = true;      // build 172: the barricade has no gate, only more heap (the gate's code kept for the shelved ways)
const SN = 'Sentry', SENTRY_X = 9390 + 960;      /* build 244: by the heap's left end, where he climbs now, so he is in the picture (was 9800 + 960) */      /* build 210: in front of the painted barricade near its right end, where the level now ends (was DOOR1 + 45, now out of the picture) */
const outX = () => DOOR1 + 90;      // where they go out through the gateway
// SCENE 6 AGAIN (owner, Dec 8 2026: "need dialogue between gate guard and pilgrim redone"; the draft "sounds good"; "Yes record it"; the sentry's
// new voice D, a deep slow sergeant, "quite diff than pilgrims"): the drone falls; "Third one tonight." (still looking at the sky), "That's far
// enough."; "I need to get out." / "Nobody gets out. There's nothing out there but mud and drones."; a choice of three answers (pick 'sn': he
// climbs whichever is chosen; kept as pp-sentry: light, stay, silent), each sent home; "Get down." twice as he climbs, the rifle at the
// sentry's hip, never fired; and once he is over, "He's going to die anyway." Recorded together (sources/voice/takes-scene6.json).
// build 403 (owner: "after the sentry says, third attack tonight, he says that's far enough, and that's kind of a weird place to have that line ... So maybe Christian says something at this point, I'd like to get out, and then the sentry says, no one can go out. The city is shut down ... I need to see the light. There is no light. Just go home. And then Christian says, I can't go home. And then he starts to walk. And then the guard says, hey, stop."; "make sure there's like the correct number of beats between each"):
// ONE fixed exchange, no choice, each line with its own pause after it (ticks, 60 a second): his plain ask is answered at once and flatly; a second while the sentry looks past him; a longer beat after "the light", which the sentry has to take in; the longest after "Go home.", while he stands and decides; then "I can't go home." and he turns to the heap. The old lines (SN_OUT, SN_LIGHT, SN_STAY, SN_HOME, "That's far enough.") are kept, unsaid.
/* Dec 17 2026 (owner: "remove that second pair of lines ... and just go right to, there's nothing out there ... the dialogue just seems like it drags on kind of in a repetitive manner"): "I need to reach the light." / "There's no light. Go home." are out: do not bring back */
const SN_SCENE = [[PG, 'I need to get out.', 0, null, 30], [SN, 'Nobody gets out. The city\'s shut.', 0, null, 60], [PG, 'I can\'t stay. The city\'s gonna burn.', 0, null, 35]      /* (the voice says "gonna" in every take, so the words match what he says) */];
const SN_OUT = [[PG, 'I need to get out.'], [SN, 'Nobody gets out. There\'s nothing out there but mud and drones.']];
const SN_LIGHT = [[PG, 'There\'s a light out there.'], [SN, 'There\'s no light. Go home.']], SN_STAY = [[PG, 'I can\'t stay here.'], [SN, 'Everybody stays. Go home.']], SN_HOME = [[SN, 'Go home.']];
const SN_STUPID = [[SN, 'Don\'t be stupid. These walls keep you alive. Out there, there\'s nothing but mud and drones.']];      /* Dec 17 2026 (owner chose option B and ending b: "I don't think the sentry should necessarily stop ... he can kind of continue that line down to the end, which is like nothing out there but mud and drones"): a whole line; if the child starts the climb while it is said, it breaks off there (a short fade, cutLine) */      /* build 419 (owner: "line 6 should be the kind of longer one, like don't be stupid, and then he gets interrupted"): said as he turns to the heap and starts up; it breaks off and "Hey. What are you doing?" follows */
const SN_DOWN = [[SN, 'Stop.']],      /* Dec 17 2026 (owner: "Don't have the guard say, 'What are you doing?' ... have the guard immediately say, 'Stop'"): only "Stop.", cut from the same take as "Stop, or I'll shoot." (take 3, sources/voice/sentry-warnings/), so their tone matches */      /* build 419 (owner: "he'd be like, hey, what are you doing? Hey, stop."); build 403: "Hey. Stop."; was "Stop." */  SN_DOWN2 = [[SN, 'Stop, or I\'ll shoot.']];      /* build 402 (owner: "the way he said it isn't quite right ... He's going to say, stop. And he's going to keep going and he's going to say, stop or I'll shoot."): were "Get down." and "...Get down." (kept in sources/voice/sentry-get-down*.mp3) */
const SENTRY_STOP = [[SN, 'Third attack tonight.'], [SN, 'That\'s far enough.']];      /* build 351 (owner: "maybe third attack tonight would be appropriate"; "needs to be follow by three beat pause"): was "Third one tonight."; said alone, then three beats, then the rest (sentryStop) */      // build 172 (owner: "how about no gate too just more heaped garbage"): "The gate's shut." cut from the take (assets/voice/3be1c29a.mp3, the first 1.15 s of 37c84a2e.mp3)
const GUARD_ASK = [[PG, 'Let us through. Please.']], GUARD_ASK1 = [[PG, 'Let me through. Please.']];
const GUARD_YES = [[YM, 'It\'s me. Open up.'], [SN, '...You? Out here?'], [YM, 'We\'re leaving.'], [SN, 'Go on, then. I never saw you.']];
const GUARD_NO = [[SN, 'Orders. Nobody goes out. Go home, friend.']];
// BUILD 111, FACE THE GUARD (owner: "confront guard--their dialogue should be more intense--basically he gets past by the spirit"; approved in the
// script app, scene 6, and recorded in build 117): he does not plead; he stands his ground; on his quiet last word the rain
// hushes and the far light swells behind him.
// Build 115 (owner: "\"Confront the guard\" - he doesn't say they can go, they just do with confidence"; "guard lifts gun and trains it on them as they
// walk but doesn't shoot"): the sentry never gives leave ("Go. Before I change my mind." and "Let me go." are cut); the gate is opened and they
// walk through; he raises his rifle (SNA) and keeps it on them, silent, and never fires.
const FACE = [[PG, 'Open the gate.'], [SN, 'You deaf? Nobody goes out. Turn around.'], [PG, 'No.'], [SN, 'I said turn around. I won\'t say it again.'],
  [PG, 'This city is going to burn. I\'ve seen it. I\'m not staying. And you shouldn\'t either.', null, () => { G.flare = 1.2; lightSwell(); G.hushT = 360; }],
  [SN, '...Who are you?'], [PG, 'Nobody.']];
// BUILD 134: OVER THE FENCE (owner, build 119: "run back a bit and then scale fence"; build 134: "Yes please do", the climb cut into the
// game in place of the gate opening). Confronting the guard, the words are the same, but on "Nobody." he does not wait for the gate: he
// runs back to where the barricade's left end is a chain-link fence (FENCE_A..FENCE_B, drawn in code, fenceGap()), climbs it, sits astride
// its top rail, climbs down the far side facing us, drops, stands and walks off behind the barricade. The sentry raises his rifle at him
// as he climbs, and when he is down on the far side lowers it: "He's going to die anyway." Two videos cut into one pack (pilgrim-climb,
// sources/fence/cut-climb.py): CLB_META.off is each picture's top left from the fence's middle on the ground, in pack units; 'behind'
// marks the pictures where he is on the far side, drawn before the barricade so the wire and the wall cover him (fenceBehind()).
// build 145 (owner: "lower top of fence so he can transition from climbing to straddling naturally"): 210 (2.4 m, was 254, the video's 2.9 m);
// the high part of the climb is lowered with it (CLB_DROP, pack units, from 0 on the ground to 84.6 astride: 44 road units times his lift
// over 199), so he still sits astride exactly on the top rail, with less of a hop to get there
const FENCE_A = GATE - 730, FENCE_B = FENCE_A + 300, FENCE_C = FENCE_A + 150, FENCE_H = 210;
const CLB_DROP = [];      // build 169: the new climb carries its own lift in CLB_META.off (sources/fence/cut-nofence.py)
const FENCE_SAY = [[SN, 'He\'s a dead man.']], FENCE_SAY2 = [[SN, '...Maybe we all are.']]      /* build 439 (owner: "he's a dead man... (longer pause - then to himself) maybe we all are..."); was "...We all are." */, PRAYER = [[PG, 'I don\'t know what to do, but my eyes are on you.']];      /* build 334 (owner: "I like the Jehoshaphat line ... Can you make that singular though? Like, I don't know what to do, but my eyes are on you."; 2 Chronicles 20:12): whispered on top of the heap as he looks up */      /* build 330 (owner: "'He's a dead man,' and then maybe a pause. We're all dead men ... something like that"; chose "...We all are."): quietly, to himself, after a pause */      // owner, Dec 8 2026: "He's a dead man ... would that be better line?" (was "He's going to die anyway.", builds 122 to 258): a verdict, said low as the rifle comes down
const TANK_WAIT = [[PG, 'Wait.']], TANK_NOW = [[PG, 'Now.']];
const TRAIN_SEE = [[PG, 'A train. It\'s going out.']], TRAIN_RUN = [[YM, 'It\'s moving!'], [PG, 'Run.']], TRAIN_RUN1 = [[PG, 'Run.']];
const GATE_ALL = [...SN_SCENE, ...SN_STUPID, ...FACE, ...FENCE_SAY, ...FENCE_SAY2, ...PRAYER, ...SENTRY_STOP, ...SN_OUT, ...SN_LIGHT, ...SN_STAY, ...SN_HOME, ...SN_DOWN, ...SN_DOWN2, ...GUARD_ASK, ...GUARD_ASK1, ...GUARD_YES, ...GUARD_NO, ...TANK_WAIT, ...TANK_NOW, ...TRAIN_SEE, ...TRAIN_RUN];
// BUILD 123 (owner: "The skinny guy should hang with him till he gets to gate but then skedaddle when guy at gate threatens - that simplifies
// level two significantly"): as the sentry says "That's far enough" he raises his rifle at them (SNA); the young man turns and goes back toward
// the town (his walk, mode 'home') and is gone; the sentry lowers the rifle (the raise played back, then his standing loop); the traveler
// faces the three ways alone, and Level 2 is always alone (slough.js).
function youngFlees() {
  const p = G.pli; if (p) { p.mode = 'home'; p.st = 1; p.face = -1; }
  G.alone = true; try { localStorage.setItem('pp-alone', '1'); } catch (e) {}
  G.state = 'wait'; later(150, () => { if (G.sentryAim) G.sentryAim.dn = 0; later(90, gateChoice); });
}
// BUILD 244 (owner: "need to redo animation of him climbing wall"; "Let's try left end"): he climbs the painted heap's LEFT END, its sloping
// side seen in profile: a new video made on white with the painting itself as a pale teal backdrop (sources/climb-left: make-frames.py,
// video-left.py, cut-left.py), so every picture sits where the video had him on the painting's own sandbags; on the crest it goes on with
// build 177's pictures (he stands with his back to us, looks up at the sky); build 246 (owner: "His jump off looks corny. Can we have him
// descend slowly out of view between two fence pieces"): then a second video made the same way (video-down.py, cut-down.py): he looks down
// the far side and climbs slowly down it, sinking behind the crest between the two leaning fence panels. CLB_META: x0 where he starts on
// the road, off each picture's top left from there and from the foot line (pack units), crest where he stands, behind the picture from
// which he is drawn between the two paintings (the front heap hides him as he drops).
const climbX = i => CLB_META.x0;      // build 174 (owner: "transition between walk and starting to climb needs to be synced up"): he climbs on the spot where he stops (the cut keeps his torso there, X_STOP), so the climb begins and ends where he stands; it was worked out from each picture's box, which put the start 57 back, and he turned left to walk there and round again      // his body in picture i, on the road
// build 148 (owner: "when he climbs fence, the fall on the other side is slightly jerky"): the drop from the fence (pictures FALL[0]..FALL[1]) fell at
// one speed in steps (8 units a picture, each held 5 ticks) and stopped dead. Now it falls under gravity (FALL[2] ticks, height growing with
// the square of time) and slides between pictures: the picture nearest his height is drawn, raised by the rest (P.climb.dy), so his feet
// follow the curve exactly. CLB_FEET: his feet above the road in each picture (road units, with CLB_DROP)
const CLB_FEET = [91.7, 87.7, 79.2, 67.7, 59.2, 51.2, 43.3, 35.1, 27.3, 19.3, 10.9, 3.0, 1.4], FALL = [-1, -1, 24];      // build 169: the drop is in the new climb's own pictures (true speed), so this is off
const CLB_END = Infinity, PTN_FROM = 11;      // build 169: off: the new climb ends side on, facing right, his head whole      // build 168: where the climb hands over to his turn (see climbTick)
const climbLift = i => 0, climbLiftOld = i => { const C = P.climb; if (!C || !C.top || !CLB[i]) return 0; const L = -(CLB_META.off[i][1] + CLB[i].height - 4) * CHR_K; return C.top * clamp(L / 147); };      // build 175: the climb was cut for a top 218 high; lifted (or lowered) to the heap's own top there, in step with his own lift
const climbMeta = i => ({ ax: (P.x - CLB_META.x0) / CHR_K - CLB_META.off[i][0], ground: -CLB_META.off[i][1], s: TCOL ? 1 : 0 });
const fenceBehind = () => P.climb ? Math.floor(P.climb.i) >= CLB_META.behind : !!P.overFence;
const climbFar = () => P.climb ? clamp((P.climb.i - CLB_META.far) / 4) : P.overFence ? 1 : 0;      // 0 between the two paintings, 1 behind the back one
function fenceRun() {
  if (!CLB.ready) { G.state = 'wait'; later(20, fenceRun); return; }
  // build 168 (owner: "transition into climbing doesn't have to have so many turns. he facing the right direction from beginning he can start
  // climbing right away"): he stops at the fence facing it (GATE_STOP, 3 short of the climb's first picture): once he stands, the climb begins
  // where he is (the old way walked him the 3 back, which turned him left, then turned him round again)
  if (P.face > 0 && Math.abs(P.x - climbX(0)) < 40) { G.state = 'wait'; const go = () => { if (!P.stand) { later(3, go); return; } poseChange(10); P.x = climbX(0); const t = heapTop(X_CL); P.climb = { i: 0, top: t == null ? 0 : (GY - t) - 218 }; }; go(); return; }      // build 145: the pictures not here yet: wait for them (the old way out opened the gate, and he walked through it)
  G.state = 'auto'; G.auto = { dir: -1, to: climbX(0), wait: true, then: () => { G.state = 'wait'; P.climbWait = true; turnToLight(); } };      // he stops, turns to the fence (his quick turn), and climbs
}
function climbTick() {
  if (P.climbWait && !P.turnV && P.face > 0) { P.climbWait = false; poseChange(10); P.x = climbX(0); P.climb = { i: 0 }; }      /* build 254: on the climb's own spot, wherever his stopping steps left him */
  const C = P.climb; if (!C || !CLB.ready) return;
  // Dec 17 2026 (the reviewer: the level's last minute ran with nothing for the child to do; owner chose "Hold to climb"): after his
  // first few steps (which break into the sentry's line by themselves) he goes up only while the child holds, as he walks; on the crest he
  // stands and prays by himself (pictures 100 to 158); then he goes down only while held. Let go and he waits where he is; after a
  // moment of quiet a side message says what to do. The sentry's lines are keyed to the climb's pictures, so they keep their order.
  const hand = held() || keys.r, gated = C.i < 100 || C.i >= 158;      /* Dec 17 2026 (owner: "have a little reminder to hold, to put your finger down, to make it move ... then have the guard immediately say, 'Stop'"): he does not set off by himself; a reminder shows as soon as nobody is speaking, and "Stop." comes as his first steps go up */
  if (gated && !hand) { C.idle = (C.idle || 0) + 1; if ((C.i < .3 ? C.idle > 20 : C.idle > 12 && !saying()) && (G.hint !== 'climb' || !dlg.classList.contains('on')))      /* at the foot the reminder comes at once, over the sentry's line (owner: "The text should say that you can click to move") */ { G.hint = 'climb'; words('', C.i < 100 ? 'Hold to climb.' : 'Hold to climb down.', 'cap hint keep');      /* build 549: 'keep': the sentry's line plays on under it; shown again if his line's words clear it */ document.body.classList.add('capped'); } }
  else { C.idle = 0; if (G.hint === 'climb') clearHint('climb'); }
  const stall = gated && !hand;
  G.capGo = true;      /* build 328 (owner: "the guard doesn't tell him to stop until after he's disappeared. We need to tell him to stop when he's just starting to climb"): the sentry's words are said as he climbs, not held until the level's end */
  const N = CLB.length, D = CLB_META.down;
  if (C.i >= FALL[0] && C.i < FALL[1]) {      // build 148: the drop, under gravity
    C.ft = (C.ft || 0) + 1; const H0 = CLB_FEET[0], H1 = CLB_FEET[CLB_FEET.length - 1], h = H0 - (H0 - H1) * Math.min(1, (C.ft / FALL[2]) ** 2);
    let k = 0; while (k < CLB_FEET.length - 2 && CLB_FEET[k + 1] > h) k++;
    C.i = FALL[0] + k; C.dy = h - CLB_FEET[k];
    if (C.ft >= FALL[2]) { C.i = FALL[1]; C.dy = 0; }
  } else { C.dy = 0; if (C.pr && !C.prDone && !saying()) C.prDone = G.t; const held = C.i >= 140 && C.i < 156 && !(C.prDone && G.t - C.prDone > 30); C.i = Math.min(N - 1, C.i + (stall ? 0 : held ? .035 : C.i >= 100 && C.i < 158 ? .14 : .2)); }      /* build 423 (owner chose the slower take 3 of the two warnings recorded together): near the end of the look up he all but stops until the prayer has been said and half a second more, so he never starts down while praying */      /* build 421 (owner: "Christian can kind of be standing looking up, like contemplating his prayer"): his look up on the crest (pictures 100 to 158) at .7 of the videos' pace, so two beats of quiet and the prayer both fit before he starts down */      // at the videos' own pace (12 pictures a second)
  /* the order (owner, Dec 8 2026: "the last lines aren't timed right. he starts to go over wall. then guard tells him to stop, then guard raising rifle ... then pilgrim ignores and goes over, then 'he's a dead man'"): he is a second into the climb when the sentry says "Get down."; only then the rifle comes up (it takes about four seconds to level); "...Get down." with the rifle on him as he gains the top; he stands, looks up, climbs down the far side; and once he is GONE, a beat, "He's a dead man.", and the rifle comes down */
  if (!C.cut && C.i > .3) { C.cut = true; G.capQ = G.capQ.filter(q => q[1] !== SN_STUPID[0][1]); if (SPK && SPK.txt === SN_STUPID[0][1]) cutLine(); }      /* Dec 17 2026: the sentry's line breaks off as the child starts him up the heap */
  if (!C.dn1 && C.i > 2) { C.dn1 = true; caption(SN_DOWN); }      /* build 402 (owner: "move the first stop to right as he starts to climb"): "Stop." as his first step goes up (was a second in); the carbine starts up just after it (picture 16, was 30); "Stop, or I'll shoot." (1.8 s) from picture 70, about 5.8 s in, so it is said before he gains the top at about picture 100 and before his prayer (102) */
  if (!C.aim && C.i > 16 && C.dn1 && !G.capQ.includes(SN_DOWN[0])) {      /* build 419: the carbine comes up only once "Hey. What are you doing?" has begun */ C.aim = true; G.sentryAim = { t: 0, face: -1 }; }
  if (C.dn1 && !C.hT && !saying()) C.hT = G.t;      /* build 421 (owner: "hey, what are you doing? Stop. That line needs to have a pause after it before the next line"): two beats of quiet after it */
  if (!C.dn2 && C.i > 58 && C.hT && G.t - C.hT >= 120) { C.dn2 = true; caption(SN_DOWN2); }      /* build 419: from picture 58 (was 70), so the pause after it still ends before he starts down */
  if (C.dn2 && !C.qT && !saying()) C.qT = G.t;      /* build 419 (owner: "there should be like a pause, a couple beat pause, and then the prayer"): two beats of quiet on the crest after "Stop, or I'll shoot." */
  if (!C.pr && C.i > 102 && C.qT && G.t - C.qT >= 120) { C.pr = true; caption(PRAYER); }      /* build 334: his whispered prayer (3.9 s), once "...Get down." has been said, while he stands on the crest looking up (pictures about 100 to 158) */      /* he does not fire */      // he raises his rifle and keeps it on him as he climbs
  /* ("He's a dead man." is said once he is gone: below, where the climb ends) */      // down on the far side: he lowers it
  // build 168 (owner: "when he gets off make that transition smooth please"): the climb's last pictures (from 184) lose the top of his head
  // in the video's frame, and it ended facing us with a jump into the walk: now it ends at CLB_END (he has just stood up, facing us) and
  // goes on by his own turn's pictures (PTN) from the one most like it (PTN_FROM, facing us) round to facing right, then he walks on
  if (C.i >= CLB_END && PTN.ready) {
    P.x = climbX(CLB_END); poseChange(10); P.climb = null;      /* P.x first: the fading climb picture is placed from it */ P.overFence = true; P.face = 1; P.stand = { t: QUIET[0] }; P.turnV = { t: PTN.length - 1 - PTN_FROM, n: 1 }; G.state = 'wait';
    const on = () => { if (P.turnV) { later(2, on); return; } G.state = 'auto'; G.auto = { dir: 1, to: FENCE_B + 150, then: () => { G.state = 'wait'; finish(); } }; }; later(2, on); return;
  }
  if (C.i >= N - 1) {      // standing on the far side, a step to the right: on he walks, behind the barricade, and out of sight
    P.x = CLB_META.crest + 40; poseChange(8, true); P.climb = null; P.overFence = true; P.face = 1; P.stand = null; P.anim = PW_META.rest[0];
    G.state = 'wait'; later(8, () => { caption(FENCE_SAY); later(300, () => { caption(FENCE_SAY2);      /* build 439: a longer pause before it (300 ticks from the first line's start, was 170) */ later(110, () => { if (G.sentryAim) G.sentryAim.dn = 0; later(120, finish); }); }); });      /* build 330: "He's a dead man." (1.3 s), a pause of about a second and a half, "...We all are.", then the carbine comes down */      /* build 328 (owner: "right as he disappears, the guard says 'He's a dead man'"): 8 ticks, was 45 */      /* gone: a beat, the sentry's verdict, the rifle comes down, and the level ends */
  }
}
// the chain-link fence at the barricade's left end (build 134): two posts, a top rail, the diamond mesh; the wall is cut away behind it, so
// the misty yard shows through.
// build 164 (owner: "the little piece of fence different than the rest of the barracade looks funny - how do we make it more cohesive while
// still making it work with our climbing animation"; chose all three): (1) the fence is the barricade's backbone: the same posts, rail and a
// fainter mesh run on in front of the barricade both ways (FENCE_RUN), so the bare stretch reads as the one place the barricade was never
// piled up behind it; (2) the barricade's two ends are ragged (gatePainted's clip) with slumped sandbags piled at their feet, kept to the
// outer 45 units of the gap; (3) coils of razor wire along the top rail, and over the rail where he climbs (FENCE_C - 60 .. + 46, his body
// measured in every climb picture) an old tarp thrown over the wire, as if others have gone this way.
// build 174 (owner: "some more tires and make them more realistic"): a tyre seen side on (lying flat in a stack: its tread band, the
// grooves across it, a light along its top edge, a dark seam under it) and a tyre on end (the ring: tread notches round its edge, the
// sidewall's soft ring, the rim's hole showing what is behind), turned a little away (sx) and tipped (a). Shared by the barricade's
// picture and the heap in the gap.
function tyreSide(c, x, y, w, h, base) {
  c.fillStyle = base; c.beginPath(); if (c.roundRect) c.roundRect(x - w / 2, y - h, w, h, h * .42); else c.rect(x - w / 2, y - h, w, h); c.fill();
  c.fillStyle = 'rgba(0,0,0,.3)'; for (let gx = x - w / 2 + 6; gx < x + w / 2 - 6; gx += 3.6) c.fillRect(gx, y - h + 3, 1.1, h - 6);
  c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x - w / 2 + 6, y - h + 1.2, w - 12, 1.3);
  c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x - w / 2 + 4, y - 1.4, w - 8, 1.4);
}
function tyreEnd(c, x, y, r, a, sx, base, hole) {
  c.save(); c.translate(x, y); c.rotate(a); c.scale(sx, 1);
  c.fillStyle = base; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(0,0,0,.35)'; for (let t = 0; t < 6.283; t += .19) { c.save(); c.rotate(t); c.fillRect(r - 2.6, -1, 2.6, 2); c.restore(); }
  c.strokeStyle = 'rgba(255,255,255,.09)'; c.lineWidth = r * .1; c.beginPath(); c.arc(0, 0, r * .76, 0, 7); c.stroke();
  c.fillStyle = hole; c.beginPath(); c.arc(0, 0, r * .5, 0, 7); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, 0, r * .5, 0, 7); c.stroke();
  c.restore();
}
// build 173 (owner: "can standardize the shape of the razor wire across all its instances"): ONE coil, drawn in the world at one size,
// tilt and weight wherever razor wire is: along the fence's rail and along the barricade's top (whose coils body() only records)
const COIL = { rx: 11.5, ry: 13, tilt: -.35, w: 1.35, step: 9 };
function coil(c, x, y, k) { const f = (Math.sin(k * 12.9898) * 43758.5453) % 1, g = Math.abs(f); c.globalAlpha = .6 + .25 * g; c.beginPath(); c.ellipse(x, y, COIL.rx, COIL.ry, COIL.tilt + .1 * (g - .5), 0, 7); c.stroke(); }
// BUILD 188 (owner: "make some items then have google animate climbing up and over them"; "yes build it in"): where he climbs, the
// barricade is a painted stretch of wall (sources/heap: gen-wall4.py, wall-climb.mp4, cut-wall.py; assets/climb-wall.webp, the video's own
// still background), baked into the barricade's tone like the rest (bakeTint) and drawn over it, its ends feathered into it; he climbs it
// in the video's own frames (the camera held still, so each picture sits exactly where the video has him on it), lifted onto its crest for
// the look up, and drops behind it.
const CW = { x: 9149.1 + 960, y: -344.1, w: 705.9, h: 397.1 }; let CW_P = null;
// BUILD 210 (owner: "redo barrier with painting (at least foremost level across entire width and edges)"; "left should be enough of wall to
// see. can you do a painting for the next level back, broken fences, stacked tires, empty flag pole"): all he sees of the barricade (road 9860
// to 10860, since build 201's move a screen on; the camera stops there) is painted: the front heap grown out of the climb painting by the image model, its ragged
// left end of spilled sandbags by the port, the climb stretch laid back exactly as the climb video has it (sources/barricade: gen-long.py,
// make-assets.py; assets/barricade-front.webp), and behind it a paler back heap: broken chain-link panels, stacked tyres, planks, an empty
// flag pole (gen-back.py; assets/barricade-back.webp). The old code barricade is no longer drawn once these are in. BF, BB: their
// places (y above the ground, as CW) and their top lines (picture px), for heapTop() and the razor wire (on two stretches of the front's crest).
const BF = { x: 8900 + 960, y: -375.5, w: 999.8, h: 428.5, top: [[0,777],[8,777],[16,777],[24,777],[32,777],[40,777],[48,630],[56,619],[64,617],[72,617],[80,617],[88,615],[96,613],[104,595],[112,592],[120,591],[128,590],[136,584],[144,582],[152,584],[160,572],[168,567],[176,528],[184,528],[192,526],[200,528],[208,531],[216,528],[224,523],[232,519],[240,498],[248,493],[256,489],[264,461],[272,455],[280,448],[288,434],[296,424],[304,373],[312,372],[320,373],[328,371],[336,371],[344,369],[352,369],[360,369],[368,367],[376,359],[384,348],[392,339],[400,333],[408,328],[416,312],[424,308],[432,301],[440,297],[448,293],[456,288],[464,281],[472,276],[480,276],[488,275],[496,275],[504,275],[512,275],[520,277],[528,277],[536,279],[544,277],[552,277],[560,276],[568,272],[576,268],[584,265],[592,264],[600,263],[608,263],[616,266],[624,272],[632,276],[640,283],[648,287],[656,290],[664,295],[672,296],[680,296],[688,295],[696,293],[704,290],[712,287],[720,285],[728,287],[736,291],[744,296],[752,303],[760,306],[768,309],[776,313],[784,309],[792,306],[800,303],[808,298],[816,291],[824,285],[832,281],[840,282],[848,285],[856,289],[864,290],[872,289],[880,289],[888,288],[896,286],[904,283],[912,280],[920,277],[928,274],[936,270],[944,268],[952,266],[960,266],[968,265],[976,266],[984,269],[992,273],[1000,277],[1008,280],[1016,283],[1024,285],[1032,285],[1040,280],[1048,275],[1056,272],[1064,274],[1072,278],[1080,281],[1088,283],[1096,288],[1104,294],[1112,297],[1120,298],[1128,300],[1136,302],[1144,304],[1152,303],[1160,302],[1168,301],[1176,300],[1184,299],[1192,296],[1200,295],[1208,294],[1216,294],[1224,295],[1232,296],[1240,297],[1248,300],[1256,299],[1264,293],[1272,287],[1280,282],[1288,279],[1296,276],[1304,272],[1312,271],[1320,270],[1328,270],[1336,272],[1344,273],[1352,274],[1360,275],[1368,277],[1376,277],[1384,278],[1392,279],[1400,275],[1408,272],[1416,270],[1424,269],[1432,271],[1440,274],[1448,277],[1456,282],[1464,289],[1472,295],[1480,298],[1488,299],[1496,299],[1504,299],[1512,299],[1520,297],[1528,296],[1536,296],[1544,296],[1552,297],[1560,296],[1568,297],[1576,299],[1584,300],[1592,303],[1600,306],[1608,308],[1616,309],[1624,302],[1632,295],[1640,289],[1648,286],[1656,283],[1664,279],[1672,275],[1680,275],[1688,275],[1696,276],[1704,277],[1712,281],[1720,284],[1728,285],[1736,281],[1744,281],[1752,284],[1760,291],[1768,295],[1776,298],[1784,296],[1792,295],[1800,297],[1808,295]] }, BB = { x: 8900 + 960, y: -613.7, w: 999.8, h: 666.7, top: [[0,1209],[8,1209],[16,1209],[24,1209],[32,1209],[40,1209],[48,1209],[56,1209],[64,1209],[72,1209],[80,1209],[88,1209],[96,1209],[104,1078],[112,1046],[120,1014],[128,986],[136,961],[144,689],[152,685],[160,689],[168,709],[176,707],[184,704],[192,702],[200,699],[208,697],[216,695],[224,692],[232,689],[240,687],[248,684],[256,682],[264,679],[272,677],[280,674],[288,672],[296,669],[304,667],[312,663],[320,653],[328,657],[336,655],[344,652],[352,649],[360,647],[368,645],[376,642],[384,640],[392,637],[400,635],[408,632],[416,629],[424,627],[432,624],[440,621],[448,618],[456,616],[464,613],[472,610],[480,585],[488,575],[496,576],[504,594],[512,619],[520,646],[528,671],[536,698],[544,725],[552,753],[560,776],[568,797],[576,795],[584,792],[592,789],[600,782],[608,775],[616,768],[624,774],[632,766],[640,758],[648,754],[656,751],[664,750],[672,750],[680,749],[688,748],[696,748],[704,585],[712,583],[720,582],[728,580],[736,578],[744,576],[752,574],[760,573],[768,571],[776,569],[784,567],[792,534],[800,533],[808,547],[816,572],[824,594],[832,567],[840,557],[848,553],[856,546],[864,540],[872,538],[880,520],[888,500],[896,493],[904,482],[912,474],[920,473],[928,472],[936,456],[944,442],[952,435],[960,432],[968,428],[976,424],[984,420],[992,407],[1000,393],[1008,395],[1016,395],[1024,384],[1032,378],[1040,375],[1048,371],[1056,368],[1064,368],[1072,371],[1080,374],[1088,106],[1096,85],[1104,126],[1112,237],[1120,356],[1128,376],[1136,373],[1144,374],[1152,374],[1160,373],[1168,377],[1176,381],[1184,381],[1192,379],[1200,370],[1208,364],[1216,364],[1224,361],[1232,357],[1240,357],[1248,360],[1256,354],[1264,351],[1272,349],[1280,351],[1288,354],[1296,361],[1304,362],[1312,364],[1320,370],[1328,385],[1336,389],[1344,393],[1352,400],[1360,407],[1368,413],[1376,426],[1384,432],[1392,437],[1400,444],[1408,453],[1416,458],[1424,457],[1432,461],[1440,467],[1448,473],[1456,474],[1464,478],[1472,482],[1480,488],[1488,493],[1496,494],[1504,497],[1512,496],[1520,496],[1528,497],[1536,502],[1544,514],[1552,526],[1560,533],[1568,556],[1576,574],[1584,588],[1592,601],[1600,611],[1608,626],[1616,641],[1624,652],[1632,657],[1640,657],[1648,666],[1656,671],[1664,667],[1672,668],[1680,676],[1688,682],[1696,701],[1704,714],[1712,729],[1720,742],[1728,754],[1736,764],[1744,776],[1752,776],[1760,786],[1768,784],[1776,793],[1784,786],[1792,788],[1800,785],[1808,800]] }; let BF_P = null, BB_P = null;
const BAR_END = 9898 + 960;      // (owner: "you can delete the old barrier to the right and move the rightmost boundary of level to the right end of the drawn barrier"; "i meant right end of left part (total width of shown barrier doesn't have to be long)") the camera never shows past the front painting's right end; the code barricade is no longer drawn once the paintings are in
const barWire = (T, runs, u, X = BF.x) => { const W = []; for (const [a, b] of runs) for (let x = a; x <= b; x += COIL.step) { const ix = (x - X) / u, j = Math.min(T.length - 1, Math.round(ix / 8)); W.push([ix, T[j][1] + 6]); } return W; };      // coils sat on the crest (picture px)

// BUILD 175 (owner: "the sitting on top looks slightly funny ... you patched over the fence instead of just removing it and making the whole
// barricade like what's on the left - i think that would be best. i you want to take a couple bent fence layers and put them on top, that'd
// be great"): no fence in a gap: the barricade's own heap runs on unbroken (gatePainted), and he climbs it where he stops (X_CL). heapTop(x)
// finds the heap's top in the world from the pieces drawn this frame (PIECES, each picture's recorded top line); the climb is lifted to it
// (climbMeta). A few sheets of chain-link lie bent over the top of the heap here and there (FENCE_DRAPES), never where he climbs.
const X_CL = CLB_META.crest, PIECES = [];
function heapTop(x) {
  for (const p of PIECES) { if (!p.B.top || x < p.x || x > p.x + p.w) continue;
    const sx = p.w / p.B.cool.width, sy = p.h / p.B.cool.height, ix = p.flip ? (p.x + p.w - x) / sx : (x - p.x) / sx, T = p.B.top;
    const j = Math.max(0, Math.min(T.length - 2, Math.floor((ix - T[0][0]) / 8))), a = T[j], b = T[j + 1]; if (!a || !b || ix < T[0][0] || ix > T[T.length - 1][0]) continue;
    const u = clamp((ix - a[0]) / Math.max(1, b[0] - a[0])); return p.y + (a[1] + (b[1] - a[1]) * u) * sy; }
  return null;
}
// BUILD 184 (owner: "define some things he is holding onto and standing on in the video and then build those into the wall, or build the
// wall around those items"): where his feet plant in the climb (sources/fence/holds.json, measured picture by picture) real things sit in the
// heap, each top exactly where a foot rests: an oil drum on its side (both feet, 37), a stack of three tyres (49), a crate on the drum (67), a
// crate on the tyres (87), concrete blocks (114), a plank end and a tyre on end where his hands take hold, and a pallet thrown across the
// crest (227) that he stands on. [x0, x1] from X_CL, heights above the road.
function climbHolds(c) {
  const X = X_CL, Y = h => GY - h, base = hGrad(c, ...layerCol(.8), 1, 1, G.cam), dk = 'rgba(8,9,12,.5)', dark = 'rgba(8,9,12,.6)', lite = 'rgba(255,255,255,.07)';
  const fillD = (f) => { c.fillStyle = base; f(); c.fill(); c.fillStyle = dk; f(); c.fill(); };      // the barricade's own tone, darkened like its tyres
  const bag = (x, h, w, t, a) => fillD(() => { c.beginPath(); c.ellipse(X + x, Y(h), w / 2, t / 2, a, 0, 7); });
  const crate = (x0, x1, h0, h1, tilt) => { c.save(); c.translate(X + (x0 + x1) / 2, Y(h0)); c.rotate(tilt); const w = x1 - x0, h = h1 - h0;
    fillD(() => { c.beginPath(); c.rect(-w / 2, -h, w, h); });
    c.fillStyle = dark; c.fillRect(-w / 2 + 3, -h * .52, w - 6, 1.6); c.fillRect(-w / 2 + 2, -h + 2, 2, h - 4); c.fillRect(w / 2 - 4, -h + 2, 2, h - 4);      // a board across, the corner posts
    c.fillStyle = lite; c.fillRect(-w / 2 + 2, -h + 1, w - 4, 1.4); c.restore(); };
  // the drum on its side (both feet, 37): its body, two rolling hoops, its end's rim
  fillD(() => { c.beginPath(); if (c.roundRect) c.roundRect(X - 46, Y(38), 60, 38, 5); else c.rect(X - 46, Y(38), 60, 38); });
  c.fillStyle = dark; for (const u of [.33, .66]) c.fillRect(X - 46 + 60 * u, Y(38) + 1, 2.4, 36); c.fillRect(X + 10, Y(38) + 3, 3.5, 32); c.fillStyle = lite; c.fillRect(X - 42, Y(38) + 2, 50, 1.5);
  for (let k = 0; k < 3; k++) tyreSide(c, X + 18, GY + 1 - k * 16.5, 52, 16.5, 'rgba(30,32,38,.95)');      // the tyre stack (right foot, 49)
  crate(-34, -1, 38, 67.4, .03);      // a crate on the drum (left foot, 67)
  crate(3, 31, 49.5, 87.8, -.03);      // a crate on the tyres (right foot, 87)
  for (let k = 0; k < 3; k++) { const y = Y(67 + 16 * (k + 1)) + .5; fillD(() => { c.beginPath(); c.rect(X - 38 + (k % 2) * 2, y, 30, 15.4); }); c.fillStyle = dark; c.fillRect(X - 26 + (k % 2) * 2, y + 4, 7, 7); c.fillRect(X - 38 + (k % 2) * 2, y, 30, 1); }      // concrete blocks (left foot, 114)
  c.save(); c.translate(X - 48, Y(190)); c.rotate(-.06); fillD(() => { c.beginPath(); c.rect(0, 0, 40, 7); }); c.fillStyle = lite; c.fillRect(0, 0, 40, 1.2); c.restore();      // a plank end, for his left hand
  tyreEnd(c, X + 20, Y(196), 18, .2, .55, 'rgba(30,32,38,.95)', hGrad(c, ...layerCol(.6), 1, 1, G.cam));      // a tyre on end, for his right hand
  // the crest: packed bags up to the pallet, then the pallet across it (he stands on it, 227): its deck boards seen edge on, the blocks under
  for (const [x, w] of [[-30, 26], [-6, 28], [18, 26], [36, 18]]) bag(x, 214, w, 13, 0);
  fillD(() => { c.beginPath(); c.rect(X - 38, Y(227), 80, 4.5); c.rect(X - 38, Y(220.5), 80, 4); for (const bx of [-36, 0, 36]) c.rect(X + bx, Y(222.5), 6, 2.5); });
  c.fillStyle = lite; c.fillRect(X - 36, Y(227) + .5, 76, 1.1);
}
const FENCE_DRAPES = [[120, 270, 2], [470, 620, 3], [900, 1040, 1]];      // (none over the barricade's sloping left end, where its top is cut away)      // [from, to] from X_CL, seed
function fenceGap() {
  const c = ctx, col = hGrad(c, ...layerCol(.8), 1, 1, G.cam);
  // build 185 (owner, of build 184's holds: "doesn't look natural, the items don't blend into wall like rest"): climbHolds() off, kept for now
  return;      // build 210: the painted heaps have their own fences (build 406: and the old ones are never drawn while those load)
  for (const [a, b, sd] of FENCE_DRAPES) { const x0 = X_CL + a, x1 = X_CL + b; if (x1 < G.cam - 40 || x0 > G.cam + VW + 40 || (x0 < CW.x + CW.w && x1 > CW.x)) continue;
    const pts = []; for (let x = x0; x <= x1; x += 6) { const t = heapTop(x); if (t != null) pts.push([x, t]); } if (pts.length < 4) continue;
    const R = rng(1750 + sd), up = pts.map(([x, t], i) => [x, t - 10 - 5 * Math.sin(i * .5 + sd)]), lo = pts.map(([x, t], i) => [x, t + 22 + 8 * Math.sin(i * .37 + sd * 2) + 5 * R()]);
    c.save(); c.beginPath(); up.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); for (let i = lo.length - 1; i >= 0; i--) c.lineTo(lo[i][0], lo[i][1]); c.closePath();
    c.fillStyle = css(layerCol(.8)[0], .12); c.fill(); c.clip();
    c.strokeStyle = col; c.globalAlpha = .75; c.lineWidth = .95; c.beginPath(); const yt = Math.min(...up.map(p => p[1])) - 10, yb = Math.max(...lo.map(p => p[1])) + 10, h = yb - yt;
    for (let x = x0 - h; x < x1 + h; x += 12) { c.moveTo(x, yb); c.lineTo(x + h, yt); c.moveTo(x, yt); c.lineTo(x + h, yb); }
    c.stroke(); c.restore(); c.globalAlpha = 1;
    c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = 3.5; c.beginPath(); up.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();      // its rail, rolled over the top
    c.lineWidth = 1.3; c.beginPath(); lo.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.lineCap = 'butt'; }      // its torn lower edge
}
// build 145 (owner: "shelf a lot of the development of leaving level 1 ... he see barrier and there's no choice but to climb barrier"): no choice;
// after "That's far enough. The gate's shut." he climbs the fence where he stands (he stops at it: GATE_STOP), the gate stays shut.
// The ways shelved (their code kept, unused): confront the guard, wait for the tank (build 111), jump the train (build 93; out in build 144).
function sentryStop(then) { talk([SENTRY_STOP[0]], () => { G.state = 'wait'; later(180, then); }); }      /* build 403: "That's far enough." is no longer said: after the three beats the traveler speaks first */
function gateChoice() { talk(SN_SCENE, () => { try { localStorage.setItem('pp-gate', 'fence'); localStorage.setItem('pp-sentry', 'light'); } catch (e) {} G.capGo = true; caption(SN_STUPID); G.state = 'wait'; later(130, fenceRun); });      /* build 419: he sets off a little over two seconds into the sentry's line, so it breaks off as he is a step or two up */ }      /* build 403: the fixed exchange, then he climbs (the three-way choice is out; sentryAnswer is kept, unused) */
function sentryAnswer(home) {      // whichever he answers, he is sent home, and climbs
  const go = () => { try { localStorage.setItem('pp-gate', 'fence'); localStorage.setItem('pp-sentry', home === true ? 'light' : home === false ? 'stay' : 'silent'); } catch (e) {} fenceRun(); };
  if (home === true) talk(SN_LIGHT, go); else if (home === false) talk(SN_STAY, go); else { G.state = 'wait'; later(70, () => talk(SN_HOME, go)); }
}
// the gate opens by itself (the sentry hauls it from beyond): the light, the tune, then on through it (as when it was pushed)
function openGate(sneak) { G.state = 'wait'; G.gateOpening = { sneak }; }
function gateTick() {
  G.hushA = (G.hushA || 0) + (((G.hushT || 0) > 0 ? 1 : 0) - (G.hushA || 0)) * .03; if (G.hushT > 0) G.hushT--;      // build 111: the hush as he faces the guard
  const A = G.sentryAim;      // build 115: the sentry's aim: he faces the gateway and keeps the rifle on them as they walk into it
  if (A && SNA.ready) { A.t++; A.fk = clamp((A.fk ?? 0) + (A.face > 0 ? .07 : -.07)); if (A.dn != null && ++A.dn > (SNA_HOLD - SNA_FROM) / SNA_DOWN + SNA_FADE) G.sentryAim = null; }      // build 123: lowered, he stands again
  const o = G.gateOpening; if (!o) return;
  G.gateOpen = Math.min(1, G.gateOpen + .005);
  if (G.gateOpen >= 1) { G.gateOpening = null; gateOpened(); const go = () => { G.through = true; G.throughT = G.t; G.state = 'play'; G.idle = 0; caption(END); }; if (o.sneak) talk(TANK_NOW, go); else go(); }
}
// THE TRAIN (build 88; owner: "Is there a tunnel gate for train a while back and put train in foreground ... they can walk back and then
// hop", with a picture of a modern road diesel for its look; then "Train getting smaller looks bad": it never curves away). A track runs just
// behind the road (p .9) straight into a rail tunnel at the barricade's near end (TR.UT, railPortal()). Chosen, a freight train comes out of
// the town on it: an engine (20 m, after the owner's picture: our own plain silhouette, no markings) and a flatcar (13 m) with a 20-foot
// container on its front half. The engine rumbles by behind them; they run back to meet the flatcar and hop up onto its empty rear deck; the
// train carries them into the tunnel. Each car is painted on a small canvas and laid on the track in thin slices (trainCar). Places along
// the track (u) are road places, as lineUp uses; a car is its length x 88 long in u. (The curve code, trP, is kept but unused.)
const TR = { pN: .9, pF: .55, U0: 1e9, U1: 1e9, UT: 11400 + 960, v: 3 }, OTR = { loco: 20, gap: 1, flat: 13 };
const trP = u => u <= TR.U0 ? TR.pN : u >= TR.U1 ? TR.pF : lerp(TR.pN, TR.pF, smooth(TR.U0, TR.U1, u));
const trX = (u, cam) => { const p = trP(u); return lineUp(u, p) - cam * p; }, trY = u => HORIZON + 140 * trP(u);
// the cars, front first: [rear u, front u, kind, length in m]
const trCars = F => { const k = 88, lr = F - OTR.loco * k, fr = lr - OTR.gap * k; return [[lr, F, 'loco', OTR.loco], [fr - OTR.flat * k, fr, 'flat', OTR.flat]]; };
// a point on a car (metres from its rear end, metres up) on the screen, with the depth there
const carPt = (car, ox, oy, cam) => { const u = car[0] + ox * 88, p = trP(u); return { x: trX(u, cam), y: trY(u) - oy * 88 * p, p }; };
function trainGo() { const cam = G.camDraw ?? G.cam; G.train = { F: (-60 - 325 + cam * TR.pN) / TR.pN + 325, t: 0 }; trainHorn(.1); }      // its front just off the left of the picture
function toTrain() {
  G.train.ph = 'back'; G.state = 'auto'; G.auto = { dir: -1, to: -1e9 };      // he runs back toward it (a story move: the child need not hold)
  if (G.pli && G.pli.mode === 'follow') G.pli.mode = 'train';
}
const DECK = [.5, 5.6], HIDE_OX = [10.2, 8.6];      // the flatcar's empty rear deck, metres from its rear; where the two stand hidden behind its container
function trainTick() {
  const T = G.train; if (!T) return; T.t++; T.F += TR.v; trainSound(TR.v);
  const cam = G.camDraw ?? G.cam, px = P.x - cam, flat = trCars(T.F)[1], l = carPt(flat, DECK[0], 0, cam).x, r = carPt(flat, DECK[1], 0, cam).x;
  if (T.ph === 'back' && r - 30 >= px && l < px) {      // the empty deck has come up to him: he stops and hops up
    G.auto = null; G.state = 'wait'; P.vx = 0; P.face = 1; T.ph = 'hop';
    T.h = { t: 0, x0: px, ox: clamp(DECK[0] + (px + 30 - l) / (r - l) * (DECK[1] - DECK[0]), DECK[0] + .6, DECK[1] - .4) };
  } else if (T.ph === 'hop') { T.h.t++; T.pOn = true; if (T.h.t >= 40) { T.ph = 'ride'; T.r = G.t; } }
  if (T.ph === 'ride' && !T.done) { const q = carPt(flat, T.h.ox, 1.25, cam); P.x = q.x + cam; if (q.x > portalArchL() + 50 - cam && G.t > T.r + 30) { T.done = true; finish(); } }      // into the tunnel: the end
  // the young man runs back with him and hops up a little after him
  const p = G.pli;
  if (p && p.mode === 'train') { p.face = -1; const tx = P.x + 55; if (p.x > tx) p.x = Math.max(tx, p.x - 3.2); if ((T.ph === 'hop' && T.h.t > 14) || T.ph === 'ride') { p.mode = 'trainhop'; p.face = 1; p.h = { t: 0, x0: p.x - cam, ox: Math.max(DECK[0] + .3, T.h.ox - 1.1) }; } }
  if (p && p.mode === 'trainhop') p.h.t = Math.min(40, p.h.t + 1);
  // build 98 (owner: "Can we have them hide behind a container so guard doesn't see them" ... "On train"): once up on the deck they walk
  // forward and stand behind the container on its front half (6.5 to 12.6 m), hidden from the sentry as they ride past him
  const walkOn = (h, to, meta) => { if (!h) return; if (h.t >= 40 && h.ox < to) { h.wk = true; h.ox = Math.min(to, h.ox + .4 * meta.vpx * CHR_K * TR.pN / 88); h.wf = (h.wf || 0) + .4; } else h.wk = false; };
  if (T.ph === 'ride') walkOn(T.h, HIDE_OX[0], PW_META);
  if (p && p.mode === 'trainhop') walkOn(p.h, HIDE_OX[1], pliSet()[1]);
}
// the rails, all along: behind the road, then curving away to the tunnel (drawn in the far pass, under everything of the train)
function trainRails(cam) {
  const c = ctx, col = css(portCol(.6, VW / 2, .1)); c.fillStyle = col;
  for (let u = PORT_A - 200; u < TR.UT + 200; u += 12) { const x = trX(u, cam), x2 = trX(u + 12, cam); if (x2 < -10 || x > VW + 10) continue; const y = trY(u), p = trP(u);
    c.fillRect(x, y - 1.5 * p, x2 - x + .5, 2 * p); if ((u - PORT_A) % 48 === 0) c.fillRect(x, y - 1.5 * p, 2.6 * p, 6 * p); }      // the rail and its ties
}
// THE RAIL TUNNEL (build 88; owner: "far right end past the gate"; build 96, owner: "Shouldn't be part of barricade", then "Needs to be a lot
// farther to right", with a photo of an old railway tunnel). Well past the gate (TR.UT 11400, in the 1200 the level gained) the barricade
// ends against a grassy embankment, and the track goes into the embankment through an old tunnel after the photo: a tall flat stone
// headwall, a big round-topped arch, a sloping wing wall on its right (no date, no words). Drawn BEFORE the train, which passes in front
// of the barricade and is cut off at the arch's near side, so it goes into the dark. Only the train ride's camera goes past the old end.
const camMax = () => (G.train && G.train.ph === 'ride' ? LEVEL_W : Math.min(OLD_W, BAR_END)) - VW;      /* build 210: Level 1 ends with the painted barricade */
const HW = { x0: TR.UT - 120, w: 6.4 * 88, h: 7.4 * 88, aw: 4.4 * 88, ah: 5.9 * 88 }, WALL_END = HW.x0 + 30;
const portalArchL = () => HW.x0 + (HW.w - HW.aw) / 2;      // the arch's near side (road place)
function railPortal(cam) {
  const c = ctx, m = 88, b = GY + 3, { x0, w, h, aw, ah } = HW, ax = portalArchL(), top = b - h;
  const earth = hGrad(c, ...layerCol(.8), 1, 1, cam), stone = hGrad(c, ...layerCol(.55), 1, 1, cam);
  // the embankment: from the barricade's top up to the headwall, then on behind it and off the picture, grass along its top
  const ey = x => x < x0 ? b - lerp(4.2 * m, h + 10, smooth(x0 - 260, x0, x)) : b - h - 14 - 10 * smooth(x0 + w, x0 + w + 500, x) + 6 * Math.sin(x * .021) + 3 * Math.sin(x * .07);
  c.globalAlpha = 1; c.fillStyle = earth; c.beginPath(); c.moveTo(x0 - 260, b);
  for (let x = x0 - 260; x <= LEVEL_W + 200; x += 12) c.lineTo(x, ey(x)); c.lineTo(LEVEL_W + 200, b); c.closePath(); c.fill();
  for (let x = x0 - 240; x < LEVEL_W + 200; x += 19) c.fillRect(x, ey(x) - 4 - (x % 6), 1.3, 5 + (x % 6));      // the grass
  // the headwall: a tall flat face with a coping along its top; the wing wall sloping down on its right
  c.fillStyle = stone; c.fillRect(x0, top, w, h + 3); c.fillRect(x0 - 6, top - 10, w + 12, 12);
  c.beginPath(); c.moveTo(x0 + w, top + .2 * m); c.lineTo(x0 + w + 3.6 * m, b); c.lineTo(x0 + w, b); c.closePath(); c.fill();
  c.fillStyle = HINT; c.fillRect(x0 + w, top + .2 * m, 3, h - .2 * m);      // the wing wall's edge catching a little light
  // the arch, dark inside
  c.fillStyle = DOORC; c.beginPath(); c.moveTo(ax, b); c.lineTo(ax, b - ah + aw / 2); c.arc(ax + aw / 2, b - ah + aw / 2, aw / 2, Math.PI, 0); c.lineTo(ax + aw, b); c.closePath(); c.fill();
  c.fillStyle = 'rgba(6,7,10,.6)'; c.fill();
}
// one car: painted in metres on a small canvas, then laid on the track in narrow upright slices, each at its own place and depth,
// so in the curve it bends away into the distance and foreshortens (one stretched shape looked broken)
const CARC = mk(8, 8), CAR_S = 48, CAR_H = 5.2;      // 48 pixels a metre (sharp at the road's scale), 5.2 m tall
function trainCar(car, cam, col, dk, part) {      // part (the flatcar): 'base' without its container, 'box' the container alone
  const [ur, uf, kind, L] = car; if (trX(uf, cam) < -40 || trX(ur, cam) > VW + 40) return;
  const W = Math.ceil(L * CAR_S), H = Math.ceil(CAR_H * CAR_S); if (CARC.width !== W || CARC.height !== H) { CARC.width = W; CARC.height = H; }
  const c = CARC.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.setTransform(CAR_S, 0, 0, CAR_S, 0, H);
  const R = (x, y, w, h, k = col) => { c.fillStyle = css(k); c.fillRect(x, -y - h, w, h); };
  const truck = (x, n) => { R(x - 1.2 * n, .65, 2.4 * n, .4, dk); c.fillStyle = css(dk); for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x + (i - (n - 1) / 2) * 1.5, -.5, .5, 0, 7); c.fill(); } };
  if (kind === 'loco') {      // after the owner's picture: a long hood, the rear radiators raised, the cab and its nose at the front, the walkway's handrail
    truck(3.7, 3); truck(L - 3.7, 3); R(6.6, .7, 6.8, 1, dk);      // two three-axle trucks, the fuel tank between them
    R(0, 1.15, L, .45); R(.15, .6, .5, .6, dk); R(L - .65, .6, .5, .6, dk);      // the frame and walkway, the steps at the ends
    R(.8, 1.6, L - 6, 2.75); R(.8, 4.35, 5.4, .4); R(7.4, 4.35, .6, .3, dk);      // the long hood, the raised radiators at the rear, the exhaust stack
    R(L - 5.2, 1.6, 3.6, 3.2); R(L - 5.3, 4.8, 3.8, .14, dk);      // the cab and its roof
    c.fillStyle = css(col); c.beginPath(); c.moveTo(L - 1.6, -1.6); c.lineTo(L - 1.6, -3.5); c.lineTo(L - .6, -3.3); c.lineTo(L - .2, -2.6); c.lineTo(L - .2, -1.6); c.fill();      // the nose
    const wn = mix(dk, [0, 0, 0], .3); R(L - 4.7, 3.6, 1.3, .8, wn); R(L - 3.1, 3.6, 1.1, .8, wn); R(L - 1.45, 3.05, .55, .35, wn);      // its windows, dark
    R(.4, 2.7, L - .8, .07, dk); for (let x = 1.4; x < L - 1; x += 2.6) R(x, 1.6, .06, 1.1, dk);      // the handrail and its posts
    R(1.2, 2.4, 4.2, .9, mix(col, dk, .35));      // the radiator grilles, a shade darker
  } else {      // the flatcar: a deep frame, a 20-foot container on its front half, the rear half empty
    if (part !== 'box') { truck(2, 2); truck(L - 2, 2);
    c.fillStyle = css(col); c.beginPath(); c.moveTo(0, -1.25); c.lineTo(L, -1.25); c.lineTo(L, -.95); c.lineTo(L * .8, -.7); c.lineTo(L * .2, -.7); c.lineTo(0, -.95); c.fill();
    }
    const bc = boxCol(.66, trX(ur, cam), 41, .1); if (part !== 'base') { R(6.5, 1.25, 6.1, 2.6, bc); for (let x = 6.9; x < 12.4; x += .45) R(x, 1.4, .05, 2.3, mix(bc, dk, .3)); R(6.5, 3.7, 6.1, .15, mix(bc, dk, .45)); }      // the container, its ribs and top rail
  }
  const N = Math.ceil(L / .2);
  for (let i = 0; i < N; i++) { const o0 = i * L / N, o1 = (i + 1) * L / N, u0 = ur + o0 * 88, u1 = ur + o1 * 88, x0 = trX(u0, cam), x1 = trX(u1, cam); if (x1 < -5 || x0 > VW + 5) continue;
    const um = (u0 + u1) / 2, m = 88 * trP(um), y = trY(um);
    ctx.drawImage(CARC, o0 * CAR_S, 0, (o1 - o0) * CAR_S, H, x0, y - CAR_H * m, Math.max(.5, x1 - x0) + .7, CAR_H * m); }
}
// the train in two passes: what is further than the tank (p < .7) before it, the rest after it, each with whoever rides it
function drawOutTrain(cam, far) {
  const T = G.train; if (far) { G.camDraw = cam; return; } if (!T) return; trainRails(cam);      // build 202 (owner: "there's a thin blue line at the bottom of everything now"): the shelved train way's rail and ties ran as a thin pale line along the whole port and across the barricade's foot; drawn only if a train runs
  ctx.save(); ctx.beginPath(); ctx.rect(-9999, -9999, portalArchL() - cam + 9999, 99999); ctx.clip();      // nothing of it shows past the arch's near side
  const cars = trCars(T.F), flat = cars[1];
  for (const car of cars) { const p = trP((car[0] + car[1]) / 2);
    const col = portCol(lerp(.6, .8, (p - TR.pF) / (TR.pN - TR.pF)), trX(car[1], cam), .14), dk = mix(col, [0, 0, 0], .28); trainCar(car, cam, col, dk, car === flat ? 'base' : undefined);
    if (car === flat) {      // the two jumping up and riding (at the car's depth)
      const hop = (h, im, meta) => { const q = carPt(flat, h.ox, 1.25, cam), u = Math.min(1, h.t / 40), e = u * u * (3 - 2 * u), x = lerp(h.x0, q.x, e), y = lerp(GY, q.y, e) - Math.sin(Math.PI * u) * 26, k = lerp(1, q.p, e);
        drawFrame(im, meta, x, y + 1, 1, 1, CHR_K * k); };
      if (T.h && T.pOn) hop(T.h, ...(T.ph === 'hop' && T.h.t < 32 && PW.ready ? [PW[10], PW_META] : T.h.wk && PW.ready ? [PW[Math.floor(T.h.wf) % PW.length], PW_META] : PST.ready ? [PST[0], PST_META] : [PW[0], PW_META]));
      const p2 = G.pli; if (p2 && p2.mode === 'trainhop') { const [W, M, S, SM] = pliSet(); hop(p2.h, p2.h.t < 32 ? W[4] : p2.h.wk ? W[Math.floor(p2.h.wf) % W.length] : S, p2.h.t < 32 || p2.h.wk ? M : SM); }
      trainCar(car, cam, col, dk, 'box');      // build 98: the container in front of them: once they have walked up behind it, they are hidden
    } }
  ctx.restore();
}
// the train's sounds, made in code: the horn (two low reed tones, long and short), and the wheels' clack over the rail joints with its speed
let TRN_SND = null;
function trainHorn(v = .09) {
  if (!AC || muted) return;
  try { const t = AC.currentTime, g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; g.gain.value = 0; lp.connect(g); g.connect(SFXG);
    for (const f of [185, 233]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(t); o.stop(t + 3.4); }
    g.gain.setTargetAtTime(v, t, .08); g.gain.setTargetAtTime(0, t + 1.5, .06); g.gain.setTargetAtTime(v, t + 1.85, .08); g.gain.setTargetAtTime(0, t + 2.9, .1);
  } catch (e) {}
}
function trainSound(v) {
  if (!AC || muted) return;
  if (!TRN_SND) { const nb = AC.createBuffer(1, AC.sampleRate * .12, AC.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (AC.sampleRate * .02)); TRN_SND = { nb, dist: 0 }; }
  TRN_SND.dist += v; if (TRN_SND.dist < 60) return; TRN_SND.dist = 0;      // a rail joint every 60 units: two quick clacks (the two axles of a bogie)
  for (const dt of [0, .09]) { try { const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = TRN_SND.nb; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.2; g.gain.value = .35; s.connect(f); f.connect(g); g.connect(SFXG); s.start(AC.currentTime + dt); } catch (e) {} }
}
const END = [];      // build 27: no narrator

// ---------- from index.html (before build 229, its lines 2888 to 2909) ----------
// Christian's own house, at the back of the road: a watercolour like the people and the things (assets/house.webp), with
// see-through holes for the door and windows; light is painted behind the holes. The door opens as he passes: warm light
// inside, and his wife and two children on the step (assets/family.webp, drawn by drawFrame like everyone else).
const HOUSE_META = {"w": 438.0, "h": 336.8, "door": [183.6, 189.6, 70.4, 146.0], "wins": [[88.8, 200.4, 37.6, 61.8], [314.8, 199.6, 37.2, 61.0]], "ch": [333, 2]};      // a small one-room cottage (build 45; the long one of build 40 was too big), sizes at the road's scale (its doorway is 146 high, just taller than his wife)
const FAM_META = {"ax": 93, "ground": 254}, OBS_ST_META = {"ax": 89, "ground": 311}, PLI_ST_META = {"ax": 67, "ground": 300};      // build 116: ground set at his front foot, which the picture draws 13 px above the back one, so no foot hangs above the ground
const HOUSE_DEPTH = .26;      /* build 187 (owner: "yes lift the near shopfronts and road a step"): was .44; he must read against them */      // the tone of his house and its row: paler than the people, so Christian shows in front of them
const HOUSE_K = .95;      /* build 845: 1.03 before; a little smaller, so the painted rooflines and cornices show under the top of the picture */      /* build 200 (owner: "how about .75 of his size"): the street fronts at .75 of his scale against him (were about .65 at .9) */      // the cottage's size against its picture's sizes (build 50: it and the family a little smaller)
const BACK_META = {"ax": 72, "ground": 298};      // Christian seen from behind (assets/christian-back.webp), for the moment his wife calls
let BACK = null, RIM = null;
// a figure's shape as a shadow, made once: dark at the feet, fainter toward the head
const mkShadow = im => { const m = mk(Math.ceil(im.width / 7), Math.ceil(im.height / 7)),      // kept very small, so it is soft when stretched out on the ground
  c = m.getContext('2d'); c.drawImage(im, 0, 0, m.width, m.height); const f = c.createLinearGradient(0, 0, 0, m.height); f.addColorStop(0, 'rgba(6,8,14,.25)'); f.addColorStop(1, 'rgba(6,8,14,1)'); c.globalCompositeOperation = 'source-in'; c.fillStyle = f; c.fillRect(0, 0, m.width, m.height); return m; };
let FAM_SH = null, WIFE_SH = null;
// Windows and people (build 75; owner: the people "look right but now a tad small relative to windows height"): the
// cottages were painted with small windows set high (sills at two thirds of the door's height). The window openings in
// the three pictures were cut lower, to half the door's height, with a plain sill drawn in code (sills()), and the people
// in doorways came up a little. If it still looks off, repaint the cottages with true proportions (about 45 cents).
const sills = (c, wins, k, y, dark) => { c.fillStyle = dark; for (const w of wins) if (w[3] > 50) c.fillRect(w[0] * k - 2, y + (w[1] + w[3]) * k - 1, w[2] * k + 4, 2); };
const DOOR_FIG = .78;      // people standing in a doorway, against the other figures (was .93; owner, build 73: "need to be smaller to be more proportional to size of door")
const WIFE_DX = -2;      // build 81 (owner: "wife's hand can be on sill of door"): she stands toward the left jamb so her raised hand rests on the door frame
let WIFE = null; const WIFE_META = {"ax": 45, "ground": 254};      // his wife alone, watching him from the door at the opening (assets/wife.webp)
let HOUSE = null, FAM = null, OBS_ST = null, PLI_ST = null;

// ---------- from index.html (before build 229, its lines 2911 to 4099) ----------
// The house stands on the 'mid' level, a little way back from the road (owner: "House is big ... put wife and kids at an
// intermediate level"), so it and the family are smaller than Christian and slide a little slower than the road.
const doorX = cam => lineUp(HOME_X, LEVELS.home.par) - cam * LEVELS.home.par;      // where the middle of the doorway is on the screen
// His house stands in a row (owner, build 50: "house really sticks out ... put row of houses there and make it blend in
// more with background"; build 51: the code-drawn neighbours "look too disjoint from his. doesn't feel like part of a
// town"). Since build 54 the neighbours are cottages painted by the same image model from his cottage as the reference
// (assets/house-b.webp: tall, gable end toward us; assets/house-c.webp: long and low), in the same tone and with the same
// share of their painting showing, doors shut, a candle-lit room behind some of their windows. Only his door opens.
const NB_META = {
  b: {"w": 334.5, "h": 384.0, "wins": [[150.9, 93.8, 32.2, 42.4], [214.5, 246.7, 36.7, 62.0]], "door": [73.4, 235.7, 86.9, 146.0], "ch": [238, 25]},
  c: {"w": 647.5, "h": 342.0, "wins": [[91.3, 204.8, 38.2, 60.3], [287.4, 204.8, 36.1, 59.3]], "door": [381.2, 192.4, 82.5, 146.0], "ch": [540, 3]},
};
const NB = {}, ROW = [];
// THE FRONTS ARE PAINTED (build 845; owner, Dec 23 2026: "I think we need storefronts and also overpass and city in the background all painted and then lit and
// shaded with code"; Dec 24: "8, 10 even ... they should be kind of from the same neighborhood"): ten fronts on one paid sheet over the game's own true-size
// drawing (sources/street: make-guide.js, gen-fronts.py), cut and lit for the night and the dawn by bake-fronts.py, which writes this line. streetFront() below
// is kept: it draws the guide.
const FRONTS = {"b4":{"w":334.5,"h":566,"pad":26,"solid":12.1,"door":[77.0,386.2,79.8,179.8],"wins":[[172.8,380.1,148.8,152.1],[14.1,380.1,46.9,152.1],[46.0,109.2,75.1,135.2]],"fr":[[51,61,75],[103,86,63]],"signs":[],"ch":[234,6]},"h":{"w":438,"h":566,"pad":26,"solid":12.1,"door":[178.9,386.2,79.8,179.8],"wins":[[14.1,380.1,146.9,152.1],[277.0,380.1,146.9,152.1]],"fr":[[42,51,65],[87,74,58]],"signs":[],"ch":[307,6]},"c1":{"w":647.5,"h":414,"pad":26,"solid":97.7,"door":[382.2,234.2,79.8,179.8],"wins":[[28.2,228.1,146.0,152.1],[484.0,228.1,136.2,152.1],[200.0,228.1,160.1,152.1]],"fr":[[43,50,63],[84,70,54]],"signs":[],"ch":[453,92]},"b2":{"w":334.5,"h":566,"pad":26,"solid":12.8,"door":[77.0,386.2,79.8,179.8],"wins":[[172.8,380.1,148.8,152.1],[14.1,380.1,46.9,152.1]],"fr":[[58,66,79],[121,102,75]],"signs":[],"ch":[234,7]},"c2":{"w":647.5,"h":566,"pad":26,"solid":12.1,"door":[382.2,386.2,79.8,179.8],"wins":[[268.1,365.1,75.1,131.9],[36.2,365.1,75.1,131.9],[152.1,365.1,75.1,131.9],[516.0,365.1,75.1,131.9],[152.1,109.2,75.1,135.2]],"fr":[[45,52,65],[98,78,57]],"signs":[],"ch":[453,6]},"b3":{"w":334.5,"h":600,"pad":26,"solid":12.8,"door":[77.0,420.2,79.8,179.8],"wins":[[172.8,414.1,148.8,152.1],[214.1,108.9,75.1,135.2],[14.1,414.1,46.9,152.1]],"fr":[[47,56,68],[89,76,57]],"signs":[],"ch":[234,7]},"c3":{"w":647.5,"h":414,"pad":26,"solid":98.4,"door":[382.2,234.2,79.8,179.8],"wins":[[28.2,228.1,146.0,152.1],[200.0,228.1,160.1,152.1],[484.0,228.1,136.2,152.1]],"fr":[[49,57,70],[105,91,67]],"signs":[],"ch":[453,92]},"b1":{"w":334.5,"h":600,"pad":26,"solid":12.8,"door":[77.0,420.2,79.8,179.8],"wins":[[172.8,414.1,148.8,152.1],[46.0,108.9,75.1,135.2],[14.1,414.1,46.9,152.1]],"fr":[[47,53,66],[103,78,57]],"signs":[],"ch":[234,7]}}, BACKS = [[751.6,1133.7],[671.6,893.7],[700.0,600.0],[387.4,600.0]];
for (const k in FRONTS) if (k !== 'h') NB_META[k] = FRONTS[k];
Object.assign(HOUSE_META, FRONTS.h);
// THE OVERPASS AND THE CITY ARE PAINTED TOO (build 847; owner: "Sounds good!" to one more sheet): sources/city, every outline the game's own as before. The far
// skyline, the low blocks and the highway's bank are pictures laid over their layers (cityPaint); the overpass keeps its drawn shapes and shading, and the painted
// concrete's stains and seams are laid into them (stone, 'overlay': middle grey changes nothing).
const CT = {}, CT_MID = .15,      /* the old interchange in the gap between the far city and the bank (make-ramps.py; owner: "Maybe a maze of highways and overpass") */
  CT_AT = { mid: [['mid', -60, 224, 1540, 176]], 1: [['far', 0, -8.24, 1594, 300.2]], 2: [['near', 1175, 218.6, 3130, 178.4], ['bank', 0, 246, 1185, 166]] },
  CT_ST = { col: [4, 4, 92, 752], beam: [4, 764, 1000, 74], deck: [410, 4, 610, 330], dirt: [410, 344, 610, 130] }, CT_TH = { bin: [2, 2, 106, 176], news: [114, 2, 101, 184], mail: [221, 2, 117, 227] };
// THE PORT, THE TRAIN, THE STREET'S IRON AND THE TELEVISIONS ARE PAINTED (build 849; owner: "let's do some painting of the stuff in the container yard, like the
// crane, towers in the background ... train and train cars and the cargo container"; "What about tvs too"): sources/port. Each thing in the outline and the tones it
// had (PT_AT: its place on the sheet, then its own units: left end, top above the foot, width, height); the containers, the road and the kerb are marks round middle
// grey laid over the game's own colours ('overlay'). Until the pictures are in, the drawn shapes show nothing painted.
const PT_AT = {"lamp":[2,2,232,835,-10.67,376.67,105.33,379.33],"pole":[240,2,104,764,-20.58,344.58,47.1,347.1],"bus":[350,2,206,756,-32.22,234.22,64.44,236.39],"craneUp":[562,2,242,599,-74.76,312.76,127.59,315.52],"portal":[810,2,417,501,-43.9,206.9,173.81,208.81],"craneOut":[1233,2,739,436,-274.42,227.42,388.79,229.7],"reader":[1978,2,62,293,-10.33,93.33,20.67,97.67],"shelves":[2,843,225,245,9.0,731.0,662.0,722.0],"counter":[233,843,181,245,9.0,731.0,532.0,722.0],"room":[420,843,225,245,9.0,731.0,662.0,722.0],"stacker":[651,843,226,202,-63.08,83.08,94.19,84.19],"tvOld":[883,843,208,183,-8.0,428.0,496.0,436.0],"newsM":[1097,843,202,150,9.0,426.0,562.0,417.0],"tvFlat":[1305,843,236,161,-8.0,438.0,656.0,446.0],"newsW":[1547,843,266,146,9.0,439.0,782.0,430.0],"loco":[2,1094,603,135,-0.5,5.1,23.19,5.19],"shed":[611,1094,1035,123,-3.48,73.48,646.96,76.96],"tankcar":[2,1235,417,107,-4.43,77.43,308.93,78.93],"flatcar":[425,1235,417,37,-4.54,25.54,309.04,27.12]}, PT_MK = {"b400":[2,2,444,92],"b401":[452,2,444,92],"b402":[2,98,444,92],"b403":[452,98,444,92],"b200":[2,194,222,92],"b201":[228,194,222,92],"b202":[454,194,222,92],"b203":[680,194,222,92],"road":[2,290,940,120],"kerb":[2,414,940,60]};
const PR_AT = {"sunlamp":[2,2,428,648,-36.29,292.29,194.57,294.57],"gateFrame":[436,2,246,496,-8.35,204.35,102.65,206.76],"bay":[688,2,372,487,-5.82,209.82,161.59,211.59],"bayTorn":[1066,2,372,487,-5.82,209.82,161.59,211.59],"gateLeaf":[1444,2,213,453,-2.05,172.05,82.05,174.1],"shuttle":[2,656,701,428,-1.95,201.95,333.9,203.9],"pillar":[709,656,147,416,-1.67,171.67,61.25,173.33],"charge":[862,656,103,314,-1.43,129.43,42.86,130.89],"tent":[971,656,528,300,-2.05,148.05,264.1,150.0],"tank":[1505,656,193,265,-1.82,153.82,113.64,155.68],"barrier":[2,1090,447,218,-1.48,97.48,202.96,98.89],"cart":[455,1090,227,208,-1.29,85.29,94.52,86.61],"flood":[688,1090,668,208,-2.0,102.0,334.0,104.0],"heat":[1362,1090,362,111,-1.6,63.6,213.2,65.2],"sign0":[1730,1090,81,102,-1.0,33.0,27.0,34.0],"panels":[2,1314,448,98,-1.74,55.74,263.48,57.39],"sign1":[456,1314,63,81,-1.0,26.0,21.0,27.0],"pud0":[525,1314,389,50,-1.6,29.6,243.2,31.2],"pud4":[920,1314,485,47,-1.6,27.6,303.2,29.2],"track":[2,1418,666,46,-1.45,21.45,332.91,22.91],"pud3":[674,1418,293,44,-1.6,25.6,183.2,27.2],"pud1":[973,1418,245,40,-1.6,23.6,153.2,25.2],"pud2":[1224,1418,181,34,-1.6,19.6,113.2,21.2]}, PR_MK = {"conc":[2,2,640,190],"k0":[2,200,444,92],"k1":[452,200,444,92],"k2":[902,200,444,92],"k3":[2,296,444,92],"k4":[452,296,444,92],"k5":[902,296,444,92],"q0":[1352,200,222,92]};
// THE STREET ITSELF, THE GUARD'S POST, THE FENCE AND GATE, THE RAILWAY, AND A NEWER CITY WORN OUT (build 852; owner: "How about the street (several different runs)
// too and puddles. Maybe barrier for guard to be behind or tent or something, also any element of run down city but slightly futuristic"; "barbed wire could be image
// too"; "Also gate into container yard"; "And train tracks (with perspective)"; "More container variety"): sources/ruin, on its own sheet (PR_AT, PR_MK).
const PRUNS = [[1250, 3000, 0], [3000, 5000, 1], [5000, 7050, 0], [7050, 11200, 2]],      /* the road: from, to, which run; each melts into the next over 240 */
  PUDS = [['pud3', 1290, 34], ['pud0', 1820, 58], ['pud2', 2330, 24], ['pud4', 2860, 62], ['pud1', 3390, 30], ['pud0', 3960, 66], ['pud3', 4560, 26], ['pud1', 5010, 60], ['pud4', 5480, 38], ['pud2', 6070, 22], ['pud0', 6620, 56], ['pud1', 7330, 28], ['pud3', 8230, 64], ['pud4', 8560, 36], ['pud2', 9200, 60], ['pud1', 9640, 26]],      /* [which, road place, how far below the road's edge its middle lies] */
  RUIN = [['flood', 6400, 1, 'boom']];      /* [what, its left end on the road, size, a touch's sound, its lean]; build 885: the shuttle bus and the two charging posts are out, build 891 the solar lamp post ("it conflicts with other lights") (owner: do not bring back) */
let LITX = [];      /* the lit shop windows on the screen, as drawn a moment ago: they shine back out of the puddles */
function ptSub(c, n, u0, v0, u1, v1, x, y, w, h, al = 1) {      /* a part of a painted thing, laid where it is told */
  const B = CT.pr; if (!B || w <= 0) return; const [sx, sy, sw, sh] = PR_AT[n], wm = warm(clamp((x + w / 2) / VW)), ga = c.globalAlpha, q = B.warm.width / B.cool.width, X = sx + u0 * sw, Y = sy + v0 * sh, W = (u1 - u0) * sw, H = (v1 - v0) * sh; c.globalAlpha = ga * al; c.drawImage(B.cool, X, Y, W, H, x, y, w, h); if (wm > .01) { c.globalAlpha = ga * al * wm; c.drawImage(B.warm, X * q, Y * q, W * q, H * q, x, y, w, h); } c.globalAlpha = ga; }
function ptRuin(cam) {      /* in screen units: what stands along the kerb, behind him */
  if (!CT.pr || levelNo() !== 1) return; const c = ctx; for (const [i, [n, a, k, snd, lean]] of RUIN.entries()) { const K1 = k * WALK, w = PR_AT[n][6] * K1, x = lineUp(a, WALK) - cam * WALK; if (x > VW + 60 || x + w < -60) continue; const id = 'ru' + i, sw = pkSway(id, 30, 1.3) * 1.1, up = PR_AT[n][5] * K1;
    { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(8,11,18,.5)'); g.addColorStop(1, 'rgba(8,11,18,0)'); c.save(); c.translate(x + w * .48, walkY); c.scale(w * (n === 'sunlamp' ? .1 : .56), 6); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }      /* its weight on the wet ground */
    c.save(); c.translate(x + sw + (lean ? w / 2 : 0), walkY + 1); if (lean) { c.rotate(lean); c.translate(-w / 2, 0); } if (RUIN_D[n]) ptSolid(c, n, 0, 0, K1, GD / WALK, RUIN_D[n]); pt(c, n, 0, 0, K1, 1, x + w / 2); c.restore(); if (snd) pkBox(id, snd, x, walkY - up, x + w, walkY + 3); } }
function ptTrack(cam) {      /* THE RAILWAY, FINE AND IN PERSPECTIVE (owner: "The rails need to be much finer and done with perspective instead of being stretched"; do not bring back the painted strip pulled along): a standard track lying on the port's floor, 1.44 m between its rails, ties of 2.6 m every 60 cm running away from us to the same point as the road's lines */
  const c = ctx, A0 = TRAIN_A, p = TRAIN_P, yc = HORIZON + 140 * p, al = x => css(ink, x), ink = mix(portCol(.8, VW / 2, 0), [58, 50, 48], .25), X = (a, y) => { const x = lineUp(a, p) - cam * p; return x + (x - gv()) * (y - yc) / (GE - GY + yc); }, xl = Math.max(0, X(A0, yc)), xr = Math.min(VW, X(PORT_B, yc)); if (xr <= xl) return;
  { const g = c.createLinearGradient(0, yc - 4, 0, yc + 5); g.addColorStop(0, al(0)); g.addColorStop(.3, al(.42)); g.addColorStop(.65, al(.5)); g.addColorStop(1, al(0)); c.save(); c.beginPath(); c.moveTo(xl, yc - 4); c.lineTo(xr, yc - 4); c.lineTo(xr, yc + 5); c.lineTo(xl - 14, yc + 5); c.clip(); c.fillStyle = g; c.fillRect(xl - 14, yc - 4, xr - xl + 14, 9); c.restore(); const t0 = lineUp(PORT.train[0], p) - cam * p, t1 = t0 + (PORT.train[1].length * 15.3 + 22.6) * 75 * p; if (t1 > 0 && t0 < VW) { const q = c.createLinearGradient(0, yc - 2.5, 0, yc + 3); q.addColorStop(0, 'rgba(12,14,20,0)'); q.addColorStop(.5, 'rgba(12,14,20,.5)'); q.addColorStop(1, 'rgba(12,14,20,0)'); c.fillStyle = q; c.fillRect(Math.max(0, t0 + 6), yc - 2.5, Math.min(VW, t1) - Math.max(0, t0 + 6), 5.5); } }      /* the gravel, and the train's own shadow on it */
  const y0 = yc - 1.1, y1 = yc + 1.2; c.fillStyle = al(.6); c.beginPath(); for (let a = A0; a < PORT_B; a += 14) {      /* build 892 (owner: "should be closer together (more fine) and built using vanishing point"): a tie every 14 (they were 45 apart and three times as thick), each running to the point on the horizon */ const f = X(a, y0), n = X(a, y1); if (Math.max(f, n) < -12 || Math.min(f, n) > VW + 12) continue; c.moveTo(f, y0); c.lineTo(f + 2.5, y0); c.lineTo(n + 3, y1); c.lineTo(n, y1); } c.fill();
  for (const [y, w] of [[yc - .8, .4], [yc + .5, .5]]) { c.fillStyle = al(.95); c.fillRect(xl, y, xr - xl, w); c.fillStyle = css(mix(portCol(.4, VW / 2, .2), [214, 220, 228], .35), .8); c.fillRect(xl, y - .35, xr - xl, .45); } }
function ptGate(c, GT, x, xr, a, b, base, cam, p) {      /* the painted gate: a slice of fence each side, its frame, and its leaf swung in on its hinges, drawn slice by slice at each one's own depth */
  if (!CT.pr) return false; const h = 211.6 * p, y0 = base - 209.8 * p + 2, T0 = 1.309 * GT.open, hx = xr - 3, W0 = (xr - x - 4) / p, mx = (GT.L + GT.R) / 2 - cam * p, N = 18, at = t => { const k = 757 / (757 + W0 * t * Math.sin(T0)); return [mx + ((hx - mx) / p - W0 * t * Math.cos(T0)) * p * k, k]; }, H1 = h * .87;      /* build 853 (owner: "Door needs to blend into surrounding fence better"): one bay of the fence itself, as wide and as high as its neighbours and in their tone, that swings; its rail and its wires run on over it */
  const col = portCol(.82, VW / 2, 0), dk = css(mix(col, [8, 11, 18], .3)), yb = k => HORIZON + (base - 1 - HORIZON) * k, line = (hh, w) => { c.lineWidth = w; c.strokeStyle = dk; c.beginPath(); for (const t of [0, .25, .5, .75, 1]) { const [X, k] = at(t); t ? c.lineTo(X, yb(k) - hh * p * k) : c.moveTo(X, yb(k) - hh * p * k); } c.stroke(); };
  /* THE LEAF IS A REAL GATE (build 935, owner: "chain link door looks little fake"): it was the fence's flat picture squeezed as it swung, so its mesh curled and its frame was thin lines. Shut, it is still the fence's own painted bay, to match its neighbours; as it swings that gives way to
     wires strung one by one between two points of the frame, each true to the vanishing point (a straight wire stays straight), thinning as the leaf turns edge-on; the frame a round steel tube with a lit side, two hinges on the post, a forked latch */
  const op = smooth(.01, .16, GT.open), PT = (t, hh) => { const [X, k] = at(t); return [X, yb(k) - hh * p * k, k]; }, B0 = 6, B1 = 180, ga = c.globalAlpha;
  if (op < 1) { c.globalAlpha = ga * (1 - op); for (let i = N; i--;) { const [X0, k0] = at(i / N), [X1, k1] = at((i + 1) / N), k = (k0 + k1) / 2; ptSub(c, 'bay', .97 - (i + 1) / N * .94, .136, .97 - i / N * .94, 1, Math.min(X0, X1), yb(k) - h * .864 * k, Math.abs(X0 - X1) + .4, h * .864 * k); } c.globalAlpha = ga; }
  if (op > 0) { const fw = Math.abs(at(1)[0] - at(0)[0]) / (W0 * p), wire = mix(col, [8, 11, 18], .12), PI = 9.2, Hh = B1 - B0, SL = Hh / W0, n = Math.ceil((W0 + Hh) / PI); c.lineWidth = .62; c.strokeStyle = css(wire, op * lerp(.26, .66, Math.min(1, fw * 1.7))); c.beginPath();
    for (let q = 1; q < n; q++) { const d = q * PI; for (const m of [0, 1]) { let u0 = Math.max(0, d - Hh), u1 = Math.min(W0, d), h0 = d - u0, h1 = d - u1; if (m) { h0 = Hh - h0; h1 = Hh - h1; } const A = PT(u0 / W0, B0 + h0), B = PT(u1 / W0, B0 + h1); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); } } c.stroke(); }
  const tube = (a, b, r) => { const [xa, ya, ka] = a, [xb, yb_, kb] = b, k = (ka + kb) / 2, up = Math.abs(xb - xa) < Math.abs(yb_ - ya), o = r * p * k; for (const [W, C, d] of [[o, css(mix(col, [8, 11, 18], .46)), 0], [o * .64, css(mix(col, [8, 11, 18], .16)), .1], [o * .22, css(mix(col, [196, 206, 220], .16)), .18]]) { c.lineWidth = W; c.strokeStyle = C; c.beginPath(); c.moveTo(xa + (up ? o * d : 0), ya - (up ? 0 : o * d)); c.lineTo(xb + (up ? o * d : 0), yb_ - (up ? 0 : o * d)); c.stroke(); } }, r = 4.6; c.lineCap = 'round';
  tube(PT(.03, B0), PT(1, B0), r); tube(PT(.03, B1), PT(1, B1), r); tube(PT(.03, 92), PT(1, 92), r * .8); tube(PT(.035, B0), PT(.035, B1), r); tube(PT(1, B0), PT(1, B1), r * 1.08); c.lineCap = 'butt';
  for (const hh of [34, 150]) { const [X, Y, k] = PT(.02, hh); c.fillStyle = css(mix(col, [8, 11, 18], .5)); c.fillRect(X - 1.5, Y - 4 * p, 6, 8 * p); c.fillStyle = css(mix(col, [196, 206, 220], .14)); c.fillRect(X - 1.5, Y - 4 * p, 6, .8); }      /* its hinges */
  { const [X, Y, k] = PT(1, 98), [X2] = PT(.93, 98), s = Math.sign(X2 - X) || 1, w = Math.max(3.4, Math.abs(X2 - X)); c.fillStyle = css(mix(col, [8, 11, 18], .7)); c.fillRect(Math.min(X, X + s * w), Y - 5 * p * k, w, 13 * p * k); c.fillRect(X - 3.4 * p * k, Y - 7 * p * k, 6.8 * p * k, 3.4 * p * k); c.fillStyle = css(mix(col, [196, 206, 220], .18)); c.fillRect(Math.min(X, X + s * w), Y - 5 * p * k, w, .7); }      /* the latch */
  /* THE WIRE GOES WITH THE GATE (build 1013, owner: "gate into container yard should carry a wire with it no? ... how is this done in real gates?"): on a real yard gate the fence's barbed wire is tied off at the two gate posts, and the leaf has its own three strands on short upright arms (straight up, since leaning ones would foul the fence), which swing away with it; the opening is clear to the sky. The wire and rail that ran on over the open gate: do not bring back */
  for (const t of [.035, .5, 1]) tube(PT(t, B1), PT(t, 203), r * .72);
  c.lineWidth = .9 * p; c.strokeStyle = css(mix(col, [8, 11, 18], .5)); for (const [q, hh] of [186.4, 193.9, 201.4].entries()) { c.beginPath(); for (let i = 0; i <= 12; i++) { const [X, Y] = PT(.035 + .965 * i / 12, hh - .8 * Math.sin(Math.PI * (i % 6) / 6)); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } for (let i = 0; i < 9; i++) { const u = .07 + (i + q * .33) * .104; if (u > .98) continue; const [X, Y, k] = PT(u, hh), d = (i % 2 ? 1 : -1) * 1.3 * p * k; c.moveTo(X - d, Y - 1.9 * p * k); c.lineTo(X + d, Y + 1.8 * p * k); } c.stroke(); }      /* its barbs single ticks */
  ptSub(c, 'bay', 0, 0, .098, .118, x - 8.1, y0, 161.6 * p * .098, h * .118); ptSub(c, 'bay', 0, .118, .066, 1, x - 8.1, y0 + h * .118, 161.6 * p * .066, h * .882); ptSub(c, 'bay', .915, 0, 1, 1, x - 8.1 + 161.6 * p * .915, y0, 161.6 * p * .085, h); return true; }
function ptIn() { return !!CT.pt; }
// THE BOXY THINGS ON THE PAVEMENT AND THE ROOFS ARE SOLIDS TOO (build 898, owner: "when we have non flat picture we need small 3d model to make it look right as viewer shift"): behind the painted front the same shape
// in shade, step by step back to its real depth, each step drawn toward the vanishing point whatever the front's own place, lean or mirroring (solidT); the dark copies are made once (propDk).
const PDK = {}; function propDk(key, im, sx, sy, sw, sh, bare = 0) { const o = PDK[key]; if (o && o.im === im) return o.c; const c = mk(Math.ceil(sw / 2), Math.ceil(sh / 2)), q = c.getContext('2d'); q.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(10,13,22,.5)'; q.fillRect(0, 0, c.width, c.height); if (bare) q.clearRect(0, 0, c.width, c.height * bare); PDK[key] = { im, c }; return c; }
function solidT(c, z, d, x, y, w, h, fn) { const t = c.getTransform(), ox = gv() * DPR, oy = HORIZON * DPR + OYD, cx = [x, x + w].map(v => Math.abs(t.a * v + t.e - ox)), cy = [y, y + h].map(v => Math.abs(t.d * v + t.f - oy)), N = Math.max(1, Math.min(24, Math.ceil(Math.max(...cx, ...cy) * (1 - z / (z + d)) / 1.7)));
  c.save(); for (let i = N; i > 0; i--) { const k = z / (z + d * i / N); c.setTransform(t.a * k, t.b * k, t.c * k, t.d * k, ox + (t.e - ox) * k, oy + (t.f - oy) * k); fn(); } c.restore(); }
function ptSolid(c, n, x, foot, k, z, d) { const R = TR_AT[n] || PR_AT[n], B = TR_AT[n] ? CT.tr : R ? CT.pr : CT.pt; if (!B) return; const [sx, sy, sw, sh, x0, up, w, h] = R || PT_AT[n], X = x + x0 * k, Y = foot - up * k, D = propDk(n, B.cool, sx, sy, sw, sh, n === 'cart' ? .3 : 0);      /* its aerial is a thin rod, not a fin */ solidT(c, z, d, X, Y, w * k, h * k, () => c.drawImage(D, X, Y, w * k, h * k)); }
const RUIN_D = { pillar: 22, cart: 62, flood: 10 };
const TR_AT = {"loco":[2,2,1206,270,-0.5,5.1,23.19,5.19],"tankcar":[2,278,803,205,-4.43,77.43,308.93,78.93]};      /* build 909: cut finer from the same sheet (sources/port/bake-train.py) */
function pt(c, n, x, foot, k, al = 1, wx = x) {      /* one painted thing: its own 0 at x, its foot at foot, k screen units to one of its own */
  const R = TR_AT[n] || PR_AT[n], B = TR_AT[n] ? CT.tr : R ? CT.pr : CT.pt; if (!B) return false; const [sx, sy, sw, sh, x0, up, w, h] = R || PT_AT[n], X = x + x0 * k, Y = foot - up * k, wm = warm(clamp(wx / VW)), ga = c.globalAlpha;
  c.globalAlpha = ga * al; c.drawImage(B.cool, sx, sy, sw, sh, X, Y, w * k, h * k); if (wm > .01) { const q = B.warm.width / B.cool.width; c.globalAlpha = ga * al * wm; c.drawImage(B.warm, sx * q, sy * q, sw * q, sh * q, X, Y, w * k, h * k); } c.globalAlpha = ga; return true; }
function ptPic(c, n, x, y, w, h, al, op) { const B = CT.pt; if (!B) return false; const [sx, sy, sw, sh] = PT_AT[n], ga = c.globalAlpha, go = c.globalCompositeOperation; c.globalAlpha = ga * al; if (op) c.globalCompositeOperation = op; c.drawImage(B.cool, sx + 1, sy + 1, sw - 2, sh - 2, x, y, w, h); c.globalAlpha = ga; c.globalCompositeOperation = go; return true; }
function ptMark(c, n, x, y, w, h, al, flip) { const R = PR_MK[n], M = R ? CT.prm : CT.marks; if (!M) return false; const [sx, sy, sw, sh] = R || PT_MK[n], ga = c.globalAlpha, go = c.globalCompositeOperation; c.globalAlpha = ga * al; c.globalCompositeOperation = 'overlay'; if (flip) { c.save(); c.translate(2 * x + w, 0); c.scale(-1, 1); } c.drawImage(M, sx, sy, sw, sh, x, y, w, h); if (flip) c.restore(); c.globalAlpha = ga; c.globalCompositeOperation = go; return true; }
function ptMist(c, x, y, rx, ry, al) { const m = mix(PAL.hazeC, PAL.hazeW, warm(clamp(x / VW))); c.save(); c.translate(x, y); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css(m, al)); g.addColorStop(.5, css(m, al * .6)); g.addColorStop(1, css(m, 0)); c.fillStyle = g; c.fillRect(-1, -1, 2, 1); c.restore(); }
// THE GROUND IN TRUE PERSPECTIVE (owner, Dec 24 2026: "the road also is not at right angle - need to angled toward us almost at right angle for scene and for that
// reason needs to be done with perspective ... Same with street"): the walk and the road are a floor running away from us to one point on the horizon, behind him (VPX,
// HORIZON). The plan of the ground (assets/l1-ground.webp, sources/ground) is laid on it by WebGL, a pixel at a time, so every joint, bay line and crack comes toward
// us by the same lines, and every depth slides at its own pace. A thing's place: a (along the road), z (its distance from us, GD at the road's edge), height h.
const GD = 900, GE = GY - HORIZON, gv = () => VW * .5, gx = (a, z, cam) => gv() + (a - gv() - cam) * GD / z, gy = (z, h = 0) => GY - GE + (GE - h) * GD / z, GK = { y0: 316 };      /* THE VANISHING POINT is on the horizon, at eye level, in the middle of the picture (owner: "Think of vanishing point"; of the yard's gate: "The vanishing point is horizon not the floor"); build 853's lines met too high, in the sky: do not bring back */
// THE STREET AS A TRUE MODEL (owner: "Sidewalk needs vanishing point too and curb ... analyze how all pieces fit together. May need 3d model"): 75 units a metre, the
// eye 140 up and 900 (12 m) from the road's edge, looking square at the shops. The shops' foot is at 1154; the walk runs 2.9 m from them to the kerb (KERB.z), a stone
// 15 cm high with a top and a face; the road lies that much lower, and he walks on it by the gutter (his feet at 912). In the port, past KERB.end, all is one level.
// What stands on the walk stands at WALK (its depth), its foot and its size by the same sum.
const KERB = { z: 935, h: 11, end: 6750 }, KCR = 75, WALK = 900 / 978, walkY = HORIZON + 140 * WALK, kerbY = HORIZON + 140 * 900 / KERB.z;
const GSEQ = [3, 13, 3, 13, 3, /* build 891 (owner: "can we paint ground under overpass"): five lengths of broken slabs west of the shops, under the highway */ 0, 1, 2, 10, 3, 12, 11, 4, 14, 4, 5, 15, 5];      /* (the road itself is laid a fifth darker than painted: owner, "darken roads a bit") the six painted lengths of street (assets/l1-ground.webp, sources/ground), one after another every 780 units from the overpass on, each melting into the next: 0 parking bays, 1 the crossing, 2 old brick, 3 broken slabs, 4 the port, 5 mud and tank tracks; ten more: the same one turned round */
function gkInit(im) {
  if (GK.gl || GK.bad || !im) return; const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 3072) { GK.bad = true; return; }      /* with none, the road stays plain */
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, `#version 300 es
    in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float; uniform sampler2D t, f2; uniform float fl, F; uniform vec4 R, S; uniform vec3 C; uniform float Q[18]; out vec4 o;
    vec3 tile(int i, float a, float v, float d){ float q = Q[clamp(i, 0, 17)], m = step(9.5, q), n = q - m * 10., x = (a + 52.) / 884.; x = mix(x, 1. - x, m); return textureGrad(t, vec2(x, (n + clamp(v, .006, .994)) / 6.), vec2(d / 884., 0.), vec2(0., .0004)).rgb; }
    vec3 at(float w, float v, float d){ float u = (w + 2650.) / 780., f = (u - floor(u)) * 780.; int i = int(floor(u)); vec3 k = tile(i, f, v, d); if (f < 52. && i > 0) k = mix(tile(i - 1, f + 780., v, d), k, smoothstep(-52., 52., f)); if (f > 728. && i < 17) k = mix(k, tile(i + 1, f - 780., v, d), smoothstep(728., 832., f)); return k; }
    vec3 flat2(float w, float v, float y0, float h, float len){ float q = abs(fract(w / len * .5) * 2. - 1.); vec2 uv = vec2(q, (y0 + clamp(v, .004, .996) * h) / 1024.); return textureGrad(f2, uv, vec2(dFdx(w) / len, 0.), vec2(0., dFdy(v) * h / 1024.)).rgb; }      // the painted sidewalk, kerb and earth, flat from above, every other length turned round so its ends meet
    float row(float z){ return (300. + 126000. / z - 409.) / 131.; }      // where that distance lies in the painting
    vec3 kerb(float run, float v, float pz){ vec2 uv = vec2(abs(fract(run / 1200.) * 2. - 1.), (436. + v * 100.) / 1024.); return textureGrad(f2, uv, vec2(pz / 600., 0.), vec2(0., .004)).rgb; }      // the painted kerbstones (build 946), their top and their face, along the stone whichever way it runs
    float pd(float w, float z){ float s = w > (S.x + S.y) * .5 ? w - S.y : S.x - w, f = z - ${KERB.z}.; vec2 q = ${KCR}. - vec2(s, f); return q.x > 0. && q.y > 0. ? ${KCR}. - length(q) : min(s, f); }
    void main(){ float x = gl_FragCoord.x / R.x, y = R.z + (R.y - gl_FragCoord.y) / R.x;
      if (fl > .5 && y < 300. + ${140 + KERB.h}. * 900. / ${KERB.z}. && (y >= 409. || C.z > .5)) {      // the side street (build 940): the same paintings, turned to run away from us to the horizon point; build 941: its road lies a kerb's height lower, and the kerb is a solid stone (top, joints and face) that turns both corners on a metre's round: pd, how far in from the kerb's edge
        float yt0 = 300. + 140. * 900. / ${KERB.z}., z = 126000. / (y - 300.), w = C.y + (x - C.y) * z / 900. + C.x, zr = ${140 + KERB.h}. * 900. / (y - 300.), wr = C.y + (x - C.y) * zr / 900. + C.x, wk0 = C.y + (x - C.y) * ${KERB.z}. / 900. + C.x, d = pd(w, z), pz = z * z / 126000. / R.x, pw = z / 900. / R.x, aa = max(length(vec2(dFdx(d), dFdy(d))) * .6, .01); bool top = y < yt0, mouth = wk0 > S.x - ${KCR}. && wk0 < S.y + ${KCR}.;
        if ((top ? w > S.z && w < S.w : mouth) && !(top && y >= 409. && w >= S.y && d >= 15.5) && !(top && y >= 409. && wk0 >= S.y + ${KCR}.)) { vec3 g = vec3(.5), r = vec3(.5); float m = top ? smoothstep(-aa, aa, d) : 0.;
          if (m < 1.) { float dr = pd(wr, zr), e = min(wr - S.x, S.y - wr), f = zr + 330., mm = mod(floor(f / 884.), 2.), q = fract(f / 884.), u = clamp((wr - S.x) / (S.y - S.x), 0., 1.); q = mix(q, 1. - q, mm);
            r = textureGrad(t, vec2(q, (3.27 + .7 * u) / 6.), vec2(0., pw * .7 / 600. / 6.), vec2(pz / 884., 0.)).rgb; float n = dot(r, vec3(.333)); r = clamp((r - .5) * 1.3 + .5, 0., 1.) * .8; float wear = smoothstep(.36, .62, n), bar = smoothstep(19. + pw, 19. - pw, abs(fract((wr - S.x - 22.) / 79.4) - .5) * 79.4) * smoothstep(968. - pz, 968. + pz, zr) * smoothstep(1130. + pz, 1130. - pz, zr) * step(22., e);
            float dash = smoothstep(5. + pw, 5. - pw, abs(wr - (S.x + S.y) * .5)) * smoothstep(100. + pz, 100. - pz, abs(fract((zr - 1260.) / 420.) * 420. - 100.)) * step(1240., zr); r = mix(r, vec3(.74), bar * (.14 + .5 * wear)); r = mix(r, vec3(.74), dash * (.2 + .4 * wear)); r *= 1. - .42 * (1. - smoothstep(0., 30., -dr));
            float h2 = clamp(-d / max(dr - d, .01), 0., 1.), rf = z < ${KERB.z + KCR}. ? w + z : z; vec3 fc = (kerb(rf, .46 + .5 * h2, pz) - .5) * 1.1 + .50 - .12 * h2; fc = fc * (1. - .5 * smoothstep(.75, 1., h2)); r = mix(r, fc, smoothstep(-aa, aa, dr)); }      // the road; and the stone's face, where the look passes the kerb's top edge and comes down behind its foot
          if (m > 0.) { float v = clamp(1. - (d - 14.) / 138., .004, .996); vec2 uv = vec2(abs(fract(z / 1010. * .5) * 2. - 1.), (4. + v * 420.) / 1024.); g = textureGrad(f2, uv, vec2(0., pw * 3. / 1024.), vec2(pz / 1010., 0.)).rgb; g = clamp((g - .5) * 1.25 + .56, 0., 1.); float j = abs(fract(z / 75.) - .5) * 75.; g *= 1. - .4 * smoothstep(36.6 - pz, 37.2, j) * min(1., 2. / max(pz, 1.));
            float run = z < ${KERB.z + KCR}. ? w + z : z, jj = 0.; vec3 kb = clamp((kerb(run, .40 - .38 * clamp(d / 15.5, 0., 1.), pz) - .5) * 1.1 + .62, 0., 1.); g = mix(kb, g, smoothstep(15. - aa, 15. + aa, d)); g *= 1. - .34 * (1. - smoothstep(0., 1.4 + aa, abs(d - 15.))); if (w > S.y) g *= .62 + .38 * smoothstep(0., 90., S.w - w); }
          vec3 k = mix(r, g, m); k = mix(k, vec3(.5), .85 * smoothstep(1700., 6200., z)); o = vec4(k, 1.); return; }
        if (y < 409. && C.z > .5) { o = vec4(0.); return; } }      // (worked out first and left at once, so the rest of the floor costs nothing here)
      float pk = 900. / ${KERB.z}., wk = C.y + (x - C.y) / pk + C.x, L = smoothstep(S.z - 40., S.z + 60., wk), h = L * (1. - smoothstep(${KERB.end - 400}., ${KERB.end}., wk)), E = 140. + ${KERB.h}. * h, yt = 300. + 140. * pk, yb = 300. + E * pk, z, w; vec3 k; float px = 1. / R.x;
      bool yd = y >= 409. && y < 423.2 && fl > .5 && C.y + (x - C.y) * 140. / (y - 300.) + C.x > F;      // build 984: the port's pavement ends at its fence; behind it all is yard
      if ((y < 409. && fl > .5) || yd) { z = 126000. / (y - 300.); w = C.y + (x - C.y) * z / 900. + C.x; float v = abs(fract((z - 1156.) / 560.) * 2. - 1.), px2 = z / 900. / R.x; vec2 uv = vec2(abs(fract(w / 620. * .5 + .21) * 2. - 1.), (550. + (.01 + .98 * v) * 462.) / 1024.); vec3 g = textureGrad(f2, uv, vec2(px2 / 620., 0.), vec2(0., z * z / 126000. / R.x / 280. * 462. / 1024.)).rgb; g = clamp((g - .5) * 1.25 + .44, 0., 1.); k = mix(vec3(dot(g, vec3(.333))), g, .3); float gu = abs(w - floor(w / 1e5) * 1e5); { float aw = z * z / 126000. / R.x, n = dot(g, vec3(.333)) - .44, ax = z / 900. / R.x, on = smoothstep(1562. - aw, 1562. + aw, z), rd = smoothstep(1700. - aw, 1700. + aw, z) * (1. - smoothstep(2350. - aw, 2350. + aw, z)); vec3 wk2 = vec3(.60, .605, .62) + n * .7, ro = vec3(.335, .35, .385) + n * .55; float jx = abs(fract(w / 110.) - .5) * 110.; wk2 *= 1. - .3 * (1. - smoothstep(.7, .7 + ax * 1.6, jx)) * min(1., 2.5 / max(ax, 1.));
          float ds = (1. - smoothstep(9. - aw * .5, 9. + aw, abs(z - 2010.))) * (1. - smoothstep(70., 70. + ax * 2., abs(fract(w / 330.) - .5) * 330.)) * smoothstep(-.12, .1, n + .06); ro = mix(ro, vec3(.62), ds * .6); ro += .10 * smoothstep(.0, .12, -n) * smoothstep(1750., 2100., z);      // its worn line; a wet gleam in the hollows
          vec3 b = mix(wk2, ro, rd); b = mix(b, vec3(.74), (1. - smoothstep(4., 4. + aw, abs(z - 1692.))) * .55 + (1. - smoothstep(5., 5. + aw, abs(z - 2362.))) * .6); b *= 1. - .45 * (1. - smoothstep(5., 5. + aw, abs(z - 1708.))) - .5 * (1. - smoothstep(6., 6. + aw, abs(z - 2342.))); if (R.w > .5 || yd) { vec2 u2 = vec2(abs(fract(w / 1500. * .5 + .37) * 2. - 1.), (550. + (.01 + .98 * abs(fract((z - 1156.) / 1900.) * 2. - 1.)) * 462.) / 1024.); vec3 g2 = textureGrad(f2, u2, vec2(px2 / 1500., 0.), vec2(0., z * z / 126000. / R.x / 950. * 462. / 1024.)).rgb; float m = dot(g2, vec3(.333)); k = mix(k, vec3(.47 + (m - .62) * .95), .62); k = mix(k, vec3(.5), .8 * smoothstep(1700., 6000., z)); }      // build 913: the port's bare yard, on back past the train
          else { k = mix(k, b, on); k = mix(k, vec3(.5), .35 * smoothstep(2000., 2700., z)); } } }      // build 903: the bare ground of the alleys and the open lot, on back to the far row
      else if (y < yt) { z = 126000. / (y - 300.); w = C.y + (x - C.y) * z / 900. + C.x; k = at(w, row(z), 26.); k = clamp((k - .55) * 1.5 + .57, 0., 1.);      // the walk: the painting's colour, its slabs a metre square ruled here, each row set over from the next
        float q = (z - ${KERB.z + 16}.) / 68., n = floor(q), g = abs(fract((w + n * 37.5) / 75.) - .5) * 75., e = 37.5 - g, aw = fwidth(w), az = fwidth(z), zz = min(fract(q), 1. - fract(q)) * 68.; if (q > 0.) { k += (fract(sin(n * 17.3 + floor((w + n * 37.5) / 75.) * 3.7) * 43.7) - .5) * .07; k *= 1. - .5 * (1. - smoothstep(.9, .9 + max(aw, .4), e)) * min(1., 2.6 / max(aw, 1.)); k *= 1. - .34 * (1. - smoothstep(.8, .8 + max(az, .4), zz)) * step(.5, q) * min(1., 3. / max(az, 1.)); }
        if (fl > .5) { vec3 wkf = flat2(w, 1. - (z - ${KERB.z + 16}.) / 203., 4., 420., 1010.); wkf = clamp((wkf - .5) * 1.25 + .60, 0., 1.); vec3 eaf = flat2(w, 1. - (z - 900.) / 256., 548., 468., 560.); eaf = clamp((eaf - .5) * 1.15 + .47, 0., 1.); eaf = mix(vec3(dot(eaf, vec3(.333))), eaf, .45); k = mix(eaf, wkf, step(S.y, w)); }      // build 892: painted paving, the port's too; bare earth west of the shops
        float dz = z - ${KERB.z}., jz = px * z / 140. * z / 900.; if (dz < 16. && fl > .5) { vec3 kf = flat2(w, .02 + .38 * (1. - dz / 16.), 436., 100., 600.); k = mix(k, clamp((kf - .5) * 1.1 + .66, 0., 1.), h); } else if (dz < 16.) { k = mix(k, vec3(.66), .55 * h); float j = abs(fract(w / 256. + .5) - .5) * 256.; k *= 1. - .45 * h * (1. - smoothstep(1., 1.6 + z / 900. / R.x, j)); } k *= 1. - .5 * h * (1. - smoothstep(0., 1.2 + jz, abs(dz - 16.))); }      // the kerbstone's top, its joints
      else if (y < yb) { float t = (y - yt) / max(yb - yt, .01); w = wk; k = vec3(.60 - .16 * t) + (at(w, .2, 1. / pk / R.x) - .55) * .5; float j = abs(fract(w / 256. + .5) - .5) * 256.; k *= 1. - .5 * (1. - smoothstep(1., 1.6 + 1. / R.x, j)); if (fl > .5) k = clamp((flat2(w, .46 + .5 * t, 436., 100., 600.) - .5) * 1.1 + .52 - .13 * t, 0., 1.); k *= 1. - .55 * smoothstep(.8, 1., t); k = mix(vec3(.5), k, h); }      // its face, a hand and a half high
      else { z = E * 900. / (y - 300.); w = C.y + (x - C.y) * z / 900. + C.x; k = at(w, max(row(z - ${KERB.z - 900}. * h), .245), z / 900. / R.x); k = clamp((k - .5) * 1.3 + .5, 0., 1.) * .78; k *= 1. - .34 * h * (1. - smoothstep(0., 26., ${KERB.z}. - z)) * (1. - smoothstep(S.x - ${KCR + 20}., S.x - ${KCR - 40}., w) * (1. - smoothstep(S.y + ${KCR - 40}., S.y + ${KCR + 20}., w))); }      // the road below it, its gutter in shade
      float al = yd || y < 409. ? (fl > .5 ? 1. : 0.) : (fl > .5 ? 1. : y < yb ? smoothstep(S.y, S.y + 90., y < yt ? w : wk) : mix(smoothstep(440., 442., y), 1., L)) * smoothstep(409., mix(424., 411., smoothstep(S.y, S.y + 90., (y < yt ? w : wk))), y);      // west of the shops there is no walk: only the road, from its edge on
      o = vec4(k * al, al); }`)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { GK.bad = true; return; }
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB565, gl.RGB, gl.UNSIGNED_SHORT_5_6_5, im); gl.generateMipmap(gl.TEXTURE_2D); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  if (CT.floor) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB565, gl.RGB, gl.UNSIGNED_SHORT_5_6_5, CT.floor); gl.generateMipmap(gl.TEXTURE_2D); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); gl.activeTexture(gl.TEXTURE0); }
  gl.uniform1i(gl.getUniformLocation(pr, 't'), 0); gl.uniform1i(gl.getUniformLocation(pr, 'f2'), 1); gl.uniform1f(gl.getUniformLocation(pr, 'fl'), CT.floor ? 1 : 0);
  cv.addEventListener('webglcontextlost', () => { if (GK.cv === cv) { GK.gl = null; GK.lost = true; gpuCheck(); } }); const U = n => gl.getUniformLocation(pr, n); gl.uniform1fv(U('Q'), new Float32Array(GSEQ)); Object.assign(GK, { cv, gl, key: '', R: U('R'), C: U('C'), S: U('S'), F: U('F') }); }
function gkFree() { const g = GK.gl; GK.gl = GK.cv = null; GK.lost = false; if (g) { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } }
// THE YARD'S GROUND (build 913, owner: "can we get painted layer or coded layer between where sidewalk ends and train begins to fill that gap"): from the fence back to the stacks' feet lay only pale mist; now the painted earth
// of assets/l1-floor.webp, its stones, ruts and puddles, laid by the street's own shader to the one vanishing point and sinking into the haze as it goes back. portX: where it begins on the screen (the last shop's corner)
function portX(cam) { const it = ROW[ROW.length - 1], p = LEVELS.home.par; if (!it || cam + VW < 5200) return 1e9; return Math.max(0, it.x + rowMeta(it.key).w * p * HOUSE_K - cam * p - 2); }
function portEdge() { const it = ROW[ROW.length - 1]; return it ? gv() + (it.x + rowMeta(it.key).w * LEVELS.home.par * HOUSE_K - gv()) * 1154 / GD : 1e9; }      /* the same corner on the ground's own plan */
function portStrip(cam) {      /* build 984 (owner: "shoudn't fence be beyond sidewalk, not in the middle of it?"): from the shops' line to the fence's foot it is yard ground, in the yard's own tone; the pavement ends at the fence, on a low concrete footing */
  const A = portEdge(), Zf = 126000 / 123.2, y0 = 408.5, y1 = 423.2, c = ctx, xa = gx(A, 1154, cam), xb = gx(A, Zf, cam); if (Math.min(xa, xb) >= VW) return; c.save(); c.beginPath(); c.moveTo(xa, y0); c.lineTo(VW + 2, y0); c.lineTo(VW + 2, y1); c.lineTo(xb, y1); c.closePath(); c.clip();
  for (let x = Math.max(0, Math.min(xa, xb)); x < VW; x += 60) { const wm = warm((x + 30) / VW), l = layerCol(.86); c.fillStyle = css(mix(mix(l[0], l[1], wm), mix(PAL.hazeC, PAL.hazeW, wm), .3)); c.fillRect(x, y0, 60.6, y1 - y0); } c.restore(); }
function portFoot(cam) { const xb = Math.max(0, gx(portEdge(), 126000 / 123.2, cam)), c = ctx; if (xb >= VW) return; const m = portCol(.82, VW / 2, 0); c.fillStyle = css(mix(m, [8, 11, 18], .45), .75); c.fillRect(xb, 423, VW - xb, 1.5); c.fillStyle = css(mix(m, [196, 206, 220], .25), .5); c.fillRect(xb, 422.3, VW - xb, .8); }
function portGround(cam) { const x0 = portX(cam), c = ctx, y0 = 318, y1 = 411; if (x0 >= VW || levelNo() !== 1 || CS.yard) return; for (let x = x0; x < VW; x += 60) { const w = Math.min(60, VW - x), wm = warm((x + w / 2) / VW), l = layerCol(.86), near = mix(l[0], l[1], wm), hz = mix(PAL.hazeC, PAL.hazeW, wm), g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, css(mix(near, hz, .9), 0)); g.addColorStop(.09, css(mix(near, hz, .86))); g.addColorStop(.4, css(mix(near, hz, .6))); g.addColorStop(1, css(mix(near, hz, .3))); c.fillStyle = g; c.fillRect(x, y0, w + .6, y1 - y0); }
  if (GK.on) { const k = GK.k, go = c.globalCompositeOperation; c.globalCompositeOperation = 'overlay'; c.drawImage(GK.cv, x0 * k, (y0 + 4 - GK.y0) * k, (VW - x0) * k, (y1 - y0 - 4) * k, x0, y0 + 4, VW - x0, y1 - y0 - 4); c.globalCompositeOperation = go; } }
// THE SIDE STREET (build 940; owner: "Overpass is so close to that first building ... should there be a road he crosses?"; "Yes, build the side street"): a city keeps a street between a highway and its first houses. From the first shop's corner to
// the left: its pavement 2 m, two lanes 8 m, a pavement 2 m, then the hill's low wall. It runs straight back to the one vanishing point, through a gap in the tin fence, and sinks into the mist; the same painted road and paving as the main
// street, turned (gkInit's shader); a worn crossing at its mouth. Empty: no cars, no signals. 'far' is laid in midGround, under what stands beside it; 'near', from the shops' line to the road, before ptGround.
function sideX() { const x = ROW[0] ? ROW[0].x + 3 : 1182, A0 = gv() + (x - gv()) * 1154 / GD; return { A0, r1: A0 - 150, r0: A0 - 750, l0: A0 - 900, x }; }
function sideStreet(cam, part) {      /* 'foot' (build 941): the last hand's height of the kerbs at the mouth, over the main road's floor */
  if (levelNo() !== 1 || CS.yard || !ROW[0]) return; const c = ctx, q = sideX(), far = part === 'far', kq = Math.min(DPR, 2, 2560 / VW), ys = GK.y0 + Math.round((409 - GK.y0) * kq) / kq; if (q.x - cam * LEVELS.home.par < -4) return;
  const at = (y, h) => (GE - h) * GD / (y - HORIZON), P = (a, z, h) => [gx(a, z, cam), gy(z, h)], fill = (C, pts) => { c.fillStyle = C; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); }, wm = warm(clamp(gx((q.r0 + q.r1) / 2, 1154, cam) / VW)), hz = mix(PAL.hazeC, PAL.hazeW, wm), l = layerCol(.7), g0 = layerCol(1), rd = mix(mix(g0[0], g0[1], wm), mix(l[0], l[1], wm), ROAD_LIFT), lw = layerCol(.93), pvS = sg => mix(mix(lw[0], lw[1], warm(clamp(gx(sg > 0 ? q.A0 : q.l0, 1154, cam) / VW))), [150, 158, 170], .1);
  const G2 = (C, m) => { const g = c.createLinearGradient(0, gy(KERB.z), 0, gy(7400)); for (let i = 0; i <= 10; i++) { const t = i / 10, z = 126000 / (gy(KERB.z) + (gy(7400) - gy(KERB.z)) * t - HORIZON), d = smooth(900, 7000, z); g.addColorStop(t, css(mix(C, hz, m + (.64 - m) * d), 1 - .9 * smooth(4400, 7400, z))); } return g; };
  const H = -KERB.h, Zk = KERB.z, R = KCR, yT = far ? gy(7400) : ys, yB = far ? ys + 2 : gy(Zk, H), walk = (sg, h) => { const e = sg > 0 ? q.r1 : q.r0, o = sg > 0 ? (far ? q.A0 - (h ? 60 : 0) : q.r1 + R + .5) : q.l0 + (h ? 60 : 0), zT = at(yT, h), p = [P(o, zT, h), P(e, zT, h)]; if (far) { const zB = at(yB, h); p.push(P(e, zB, h), P(o, zB, h)); } else { for (let i = 0; i <= 8; i++) { const t = i / 8 * Math.PI / 2; p.push(P(e + sg * R * (1 - Math.cos(t)), Zk + R * (1 - Math.sin(t)), h)); } p.push(P(o, Zk, h)); } return p; };
  c.save(); if (!far) { c.beginPath(); if (part === 'foot') c.rect(-20, GY, VW + 40, 60); else c.rect(-20, ys, VW + 40, 99); c.clip(); }
  if (!far) { c.beginPath(); c.rect(-20, 0, VW + 40, VH); walk(1, 0).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.clip('evenodd'); }      /* the shops' own walk is already there */
  { const a0 = far ? q.r0 - 12 : q.r0 - R, a1 = far ? q.r1 + 12 : q.r1 + R, zT = at(yT, H), zB = far ? at(yB, H) : Zk; fill(G2(rd, 0), [P(a0, zB, H), P(a1, zB, H), P(a1, zT, H), P(a0, zT, H)]); }
  for (const sg of [-1, 1]) { const pv = pvS(sg), F = G2(mix(pv, [10, 13, 20], .16), 0); for (let h = H; h < 0; h += 2) fill(F, walk(sg, h)); if (far || sg < 0) fill(G2(pv, 0), walk(sg, 0)); }      /* the kerb's height built up from the road's level to the walk's */
  c.restore(); const poly = (a, b) => { c.beginPath(); c.rect(-20, gy(7400), VW + 40, ys - gy(7400)); c.clip(); c.beginPath(); for (const [i, p] of [P(a, at(ys, 0), 0), P(b, at(ys, 0), 0), P(b, 7400, 0), P(a, 7400, 0)].entries()) i ? c.lineTo(...p) : c.moveTo(...p); c.closePath(); };
  if (far) { gkRender(cam); GK.fresh = false; if (GK.on) { const k = GK.k, go = c.globalCompositeOperation, y1 = ys; c.save(); poly(q.l0, q.A0); c.clip(); c.globalCompositeOperation = 'overlay'; c.drawImage(GK.cv, 0, 0, GK.cv.width, (y1 - GK.y0) * k, 0, GK.y0, GK.cv.width / k, y1 - GK.y0); c.restore(); } } }
// WHAT STANDS ALONG IT AS IT GOES (build 940, owner: "Need intermediate layer as road fades into fog"): between the near yard and the mist the street has its own steps of distance: telephone poles down its left pavement, one behind another to the
// horizon point, their wires with them, and low buildings on both sides, each paler than the one before; and the mist lies in patches BETWEEN them, not in one bar at the end. DEEP: [what, its left end (a pole: its foot), distance, metres wide,
// how far gone into the haze]; drawn far to near in with MIDG. Do not bring back one bank of fog at the street's end.
const DEEP = [['mist', 900, 8200, 60, 6, .5], ['brick2', -820, 7600, 17, .8], ['flats', 1425, 7000, 7.7, .76], ['brick2', 2030, 7100, 15, .78], ['mist', 760, 6400, 34, 3.4, .4], ['pole', 528, 5900, 0, .64], ['garage', -460, 5500, 12, .6], ['garage', 1440, 5100, 12, .56], ['mist', 1150, 4700, 24, 2.3, .32], ['pole', 528, 4300, 0, .48], ['flats', -140, 3950, 7.7, .36], ['mist', 640, 3400, 16, 1.5, .26], ['pole', 528, 3050, 0, .28], ['mist', 1250, 2450, 11, .9, .2], ['pole', 528, 2060, 0, .08]], HAZED = {};
function hazed(n, h) { const key = n + h; if (HAZED[key]) return HAZED[key]; const [, , sw, sh] = UP_AT[n], pole = n === 'pole', q = pole ? .5 : clamp(1500 / (5500 * h + 600), .3, .6), m = pole ? mk(40, POLE_H * q + 6) : mk(Math.ceil(sw * q), Math.ceil(sh * q)), c = m.getContext('2d'), o = OYD; if (pole) { const u = UPT.warm; UPT.warm = UPT.cool; poleUp(c, 20, POLE_H * q + 3, q, 0); UPT.warm = u; } else upPart(c, n, 0, 0, 1, 1, 0, 0, sw * q, sh * q, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = css(mix(mix(PAL.hazeC, PAL.hazeW, .15), [58, 68, 90], .7), h); c.fillRect(0, 0, 9999, 9999); if (!pole) { const d = c.getImageData(m.width * .2 | 0, m.height * .2 | 0, m.width * .6 | 0, m.height * .3 | 0).data, t = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 3; j++) t[j] += d[i + j]; m.tone = t.map(v => v / (d.length / 4) * .92); }      /* tone: its front's own colour, a step darker, for its side */ return HAZED[key] = m; }
function deepGround(cam, z0, z1, LE, near, hz) { const c = ctx, POL = DEEP.filter(d => d[0] === 'pole'); for (const [n, a, z, m, h, al] of DEEP) { if (z <= z0 || z > z1) continue; const k = GD / z, x = gx(a, z, cam); if (n === 'mist') { air(c, a, z, m, h, al, cam, z); continue; }
    const im = hazed(n, h); if (n === 'pole') { const H = POLE_H * k; if (x > -30 && x < LE + 30) c.drawImage(im, x - 20 * k / .5, gy(z) - (POLE_H * .5 + 3) * k / .5 + 2 * k, 40 * k / .5, (POLE_H * .5 + 6) * k / .5); const nx = POL[POL.findIndex(d => d[2] === z) - 1]; if (nx) { c.strokeStyle = css(mix(mix(near, [8, 11, 18], .5), mix(hz, [50, 60, 82], .7), h), .7); c.lineWidth = Math.max(.35, 2.2 * k); for (const e of [-6, 7]) { const x1 = gx(nx[1] + e, nx[2], cam), y1 = gy(nx[2], POLE_H - 70), ya = gy(z, POLE_H - 70); c.beginPath(); c.moveTo(x + e * k, ya); c.quadraticCurveTo(lerp(x, x1, .42), lerp(ya, y1, .5) + 26 * k, x1, y1); c.stroke(); } } continue; }
    const [, , sw, sh, pad, bw] = UP_AT[n], q = m * 75 * k / bw, W = m * 75 * k, fw = (bw + pad[0] + pad[2]) * q, fh = sh * fw / sw, y = gy(z) + pad[3] * q - fh; if (x > LE || x + W < -80) continue;
    { const right = a > 900, e = right ? x : x + W; if (right ? e > gv() : e < gv()) deepSide(c, 'gable', right ? a : a + m * 75, z, z + 640, (fh - (pad[3] + 9) * q) * z / GD, cam, 9.6, hz, .12, hazed('gable', Math.min(.86, h + .06))); }      /* its side, along the street */
    c.drawImage(im, x - pad[0] * q, y, fw, fh); } }
function gkRender(cam) { GK.on = GK.fresh = false; if (!GK.gl) return; const gl = GK.gl, k = Math.min(DPR, 2, 2560 / VW), key = [cam, VW, VH, k, kerbY, gv()].join(); if (GK.key === key) { GK.on = GK.fresh = true; return; } GK.key = key;      /* build 931 (owner: "how is memory doing - is 3d stuff adding to much work?"): the painted ground was by far the dearest thing in the frame; it is drawn anew only when the view has moved, and at twice the picture's size, not three times */ const w = Math.ceil(VW * k), h = Math.ceil((VH - GK.y0) * k); if (GK.cv.width !== w || GK.cv.height !== h) { GK.cv.width = w; GK.cv.height = h; } gl.viewport(0, 0, w, h); gl.uniform4f(GK.R, k, h, GK.y0, 0); gl.uniform3f(GK.C, cam, gv(), 0); gl.uniform1f(GK.F, portEdge()); const sq = sideX(); gl.uniform4f(GK.S, sq.r0, sq.r1, sq.l0, sq.A0); gl.enable(gl.SCISSOR_TEST); const hr = Math.ceil((VH - 409) * k) + 1; gl.scissor(0, 0, w, hr); gl.drawArrays(gl.TRIANGLES, 0, 3); for (const [, x0, x1] of gaps(cam)) { const a = Math.max(0, Math.floor((x0 - 3) * k)), b = Math.min(w, Math.ceil((x1 + 3) * k)); if (b > a) { gl.scissor(a, hr, b - a, h - hr); gl.drawArrays(gl.TRIANGLES, 0, 3); } }      { const X = [[sq.l0, 1154], [sq.A0, 1154], [sq.l0, 7600], [sq.A0, 7600]].map(q => gx(q[0], q[1], cam)), a = Math.max(0, Math.floor(Math.min(...X) * k)), b = Math.min(w, Math.ceil(Math.min(Math.max(...X), sq.x - cam * LEVELS.home.par + 4) * k)); if (b > a) { gl.uniform3f(GK.C, cam, gv(), 1); gl.scissor(a, hr, b - a, h - hr); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.uniform3f(GK.C, cam, gv(), 0); } } /* above the shops' foot only what shows between them (and the side street) */ { const p0 = portX(cam); if (p0 < VW) { gl.uniform4f(GK.R, k, h, GK.y0, 1); const a = Math.max(0, Math.floor(p0 * k)); gl.scissor(a, hr, w - a, h - hr); gl.drawArrays(gl.TRIANGLES, 0, 3); } } GK.k = k; GK.on = true; GK.fresh = true; }
function ptGround(cam, part) {      /* 'walk' (behind the road, drawn before the street) lays the whole floor once; 'road' takes the rest of it */
  if (levelNo() !== 1 || CS.yard) return; if (part === 'walk') { if (GK.lost) { GK.lost = false; Promise.all([loadImg('l1-ground.webp'), loadImg('l1-floor.webp')]).then(([im, fl]) => { if (!streetPics.off) { CT.floor = fl; gkInit(im); CT.floor = null; for (const q of [im, fl]) if (q && q.close) q.close(); } }); } if (!GK.fresh) gkRender(cam); GK.fresh = false; }
  if (!GK.on) return; const c = ctx, k = GK.k, go = c.globalCompositeOperation, sk = Math.round((kerbY - GK.y0) * k), s0 = part === 'walk' ? Math.round((409 - GK.y0) * k) : sk, s1 = part === 'walk' ? sk : GK.cv.height;
  if (part === 'road') for (let x = 0; x < VW; x += 12) { const w = gv() + (x + 6 - gv()) * KERB.z / GD + cam, h = 1 - smooth(KERB.end - 400, KERB.end, w), sq = sideX(), lf = w < (sq.r0 + sq.r1) / 2, al = lf ? smooth(sq.l0 - 40, sq.l0 + 60, w) * (w < sq.r0 - KCR + 8 ? 1 : 0) : w > sq.r1 + KCR - 8 ? 1 : 0; if (h <= .01 || al <= .01) continue; const wm = warm(x / VW), l = layerCol(.93); c.globalAlpha = al; c.fillStyle = css(mix(mix(l[0], l[1], wm), [150, 158, 170], .1)); c.fillRect(x, kerbY, 12.5, KERB.h * h * GD / KERB.z); c.globalAlpha = 1; }      /* the kerb's face, the walk's own stone */
  if (part === 'road') sideStreet(cam, 'foot'); else portStrip(cam);
  c.globalCompositeOperation = 'overlay'; c.globalAlpha = 1; c.drawImage(GK.cv, 0, s0, GK.cv.width, s1 - s0, 0, GK.y0 + s0 / k, GK.cv.width / k, (s1 - s0) / k); c.globalCompositeOperation = go; if (part === 'walk') portFoot(cam); }
function ptRoad(cam) {      /* in screen units: the road's floor, then its puddles, each at its own depth */
  if (levelNo() !== 1) return; const c = ctx; ptGround(cam, 'road'); roadGleam(c, cam);
  if (CT.pr) for (const [n, a, dy] of PUDS) { const p = (GY + dy - HORIZON) / (140 + (a < KERB.end ? KERB.h : 0)), M = PR_AT[n], w = M[6] * p * .8, h = M[7] * p * .8, x = gx(a, GD / p, cam), y = GY + dy; if (x > VW + 20 || x + w < -20) continue; const ga = c.globalAlpha; pt(c, n, x, y + h / 2, p * .8, .96, x + w / 2);
      c.save(); c.beginPath(); c.ellipse(x + w * .5, y, w * .43, h * .3, 0, 0, 7); c.clip(); c.globalCompositeOperation = 'lighter'; const shine = (lx, lw, al) => { if (lx + lw < x || lx - lw > x + w) return; const g = c.createLinearGradient(lx - lw, 0, lx + lw, 0); g.addColorStop(0, css(PAL.win, 0)); g.addColorStop(.35, css(PAL.win, al)); g.addColorStop(.65, css(PAL.win, al)); g.addColorStop(1, css(PAL.win, 0)); c.fillStyle = g; c.fillRect(lx - lw, y - h, lw * 2, h * 2); };
      for (const [lx, lw] of LITX) shine(lx, lw * .8, .3); for (const l of LAMPS) if (l.lit) shine(l.x + LAMP_DX - cam, 34, .4); c.restore(); c.globalAlpha = ga; } }
// THE GUARD'S BARRIERS (owner: "the barrier are the right type but the 3d ify of them didn't work out"; "Yes, buy the sheet"): build 884, the real New Jersey shape as a solid on the road's own floor
// (sources/barrier/model.js has the whole of it), wrapped in painted concrete (assets/barrier.webp, sources/barrier: gen-sheet.py, bake.py), nearly in line with the road (one turned far
// round read as a wedge: do not bring back). Each face is laid down in short lengths, so its perspective holds as the camera passes.
const BARR = [[10366, 872, -.04, 0], [10112, 846, .13, 1]], BAR_PR = [[22.9, 0], [22.9, 5.6], [9.6, 24.8], [4.6, 60.8]], BAR_V = [191, 175.5, 107, 0];      /* [middle along the road, its distance, how it is turned, which side]; the profile, 75 units a metre, and where each of its edges lies in the painting */ let BAR_IM = null;
// THE BARRICADE'S HEAPS IN COLOUR (build 897, owner: "the barriers at end could be less flat"; "We gotta make barricade identical in shape because climb is so connected to it"): the old paintings, bag for bag
// (the climb was filmed on them), each bag, tyre and board given its own colour and rounded by a light from the upper right (sources/loader-rooms/colour-heap.py). Never move a bag. The grey heap: do not bring back.
function bakeHeap(im, k) { const out = {}; for (const [n, i] of [['cool', 0], ['warm', 1]]) { const c = mk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0); sceneLit(q, im, i, im.width, im.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = css(i ? PAL.hazeW : PAL.hazeC, k); q.fillRect(0, 0, im.width, im.height); out[n] = c; } return out; }
function bakeBar(im) { return [0, 1].map(i => { const c = mk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0); sceneLit(q, im, i, im.width, im.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(22,24,30,.2)'; q.fillRect(0, 0, im.width, im.height); return c; }); }
// THE GUARD'S SHACK (build 986, owner: "the tent shift around in wrong way when we zoom out and in"; "redo it to make more realistic element like a makeship guard shack"): a small solid of scrap, 2.4 m wide, 1.8 m deep, 2.35 m high
// in front and lower behind, standing by the heap on the road's own floor, so it holds its place as the camera draws back; its flat painted faces (assets/shack.webp, sources/shack) laid on by strips to the one vanishing point: the
// front with its open doorway and lookout, the inside behind them (boards, a cape, a shelf with a field radio), the side that faces us, the roof's edge with its hem of tarpaulin, a row of sandbags. The army tent: do not bring back.
const SHACK_AT = {"front": [2, 2, 480, 470], "side": [490, 2, 360, 470], "back": [2, 480, 480, 412], "roof": [490, 480, 590, 94], "bags": [490, 600, 590, 110], "flap": [860, 2, 106, 406], "floor": [490, 730, 480, 360], "stool": [980, 2, 74, 108]}, SHK = { a: 10562, z: 906, d: 135, w: 180, h: 176, hb: 152 }; let SHACK_IM = null;
function shack3(cam) {
  if (!SHACK_IM || levelNo() !== 1) return; const c = ctx, { a, z, d, w, h, hb } = SHK, z1 = z + d, X = (u, q) => gx(a + u, q, cam), Y = (v, q) => gy(q, v), xl = X(0, z), xr = X(w, z); if (xl > VW + 80 || xr < -80) return;
  const wm = warm(clamp((xl + xr) / 2 / VW)), ga = c.globalAlpha, put = (n, u0, v0, u1, v1, x, y, W, H, k = 1) => { const [sx, sy, sw, sh] = SHACK_AT[n]; for (const [im, al] of [[SHACK_IM[0], 1], [SHACK_IM[1], wm]]) if (al > .01) { c.globalAlpha = ga * k * al; c.drawImage(im, sx + u0 * sw, sy + v0 * sh, (u1 - u0) * sw, (v1 - v0) * sh, x, y, W, H); } c.globalAlpha = ga; };
  const poly = (C, p) => { c.fillStyle = C; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); }, sw = pkSway('shack', 60, .5);
  { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(8,11,18,.62)'); g.addColorStop(.6, 'rgba(8,11,18,.4)'); g.addColorStop(1, 'rgba(8,11,18,0)'); c.save(); c.translate((xl + xr) / 2, Y(0, z) - 1); c.scale((xr - xl) * .62, 9); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }      /* its weight on the ground */
  poly('rgb(24,23,25)', [[xl + 2, Y(0, z)], [xr - 2, Y(0, z)], [xr - 2, Y(h, z) + 2], [xl + 2, Y(h, z) + 2]]);      /* the dark inside */
  for (let i = 0; i < 16; i++) { const q0 = z1 - d * i / 16, q1 = z1 - d * (i + 1) / 16; put('floor', 0, i / 16, 1, (i + 1) / 16, X(0, q0), Y(0, q0), X(w, q0) - X(0, q0), Y(0, q1) - Y(0, q0) + .4, .7); }
  put('back', 0, 0, 1, 1, X(0, z1), Y(hb, z1), X(w, z1) - X(0, z1), Y(0, z1) - Y(hb, z1));
  for (const u of [0, w]) { const e0 = X(u, z), e1 = X(u, z1); if (u ? e1 >= e0 : e1 <= e0) continue; const N = Math.max(2, Math.min(24, Math.ceil(Math.abs(e0 - e1) * DPR / 3))); for (let i = N; i--;) { const q0 = z + d * i / N, q1 = z + d * (i + 1) / N, xa = X(u, q0), xb = X(u, q1), qm = (q0 + q1) / 2, H = h + (hb - h) * (i + .5) / N; put('back', .34 + .2 * i / N, 0, .34 + .2 * (i + 1) / N, 1, Math.min(xa, xb) - .2, Y(H, qm), Math.abs(xa - xb) + .5, Y(0, qm) - Y(H, qm)); }
    poly('rgba(8,9,13,.38)', [[e0, Y(0, z)], [e0, Y(h, z)], [e1, Y(hb, z1)], [e1, Y(0, z1)]]); }      /* its side walls from within */
  { const q = z + d * .62, k = GD / q; put('stool', 0, 0, 1, 1, X(118, q), Y(38, q), 27 * k, 39 * k); }
  { const q = z + 5, k = GD / q, W = 27 * k; c.save(); c.translate(X(15, q), Y(150, q)); c.transform(1, 0, sw * .05, 1, 0, 0); put('flap', 0, 0, 1, 1, 0, 0, W, 148 * k); c.restore(); }      /* the canvas flap, tied back inside the doorway */
  const side = xl > gv() ? 0 : xr < gv() ? w : -1;      /* the side that shows: the one toward the middle of the picture */
  if (side >= 0) { const e0 = X(side, z), e1 = X(side, z1), N = Math.max(2, Math.min(28, Math.ceil(Math.abs(e0 - e1) * DPR / 2.4))); for (let i = N; i--;) { const q0 = z + d * i / N, q1 = z + d * (i + 1) / N, xa = X(side, q0), xb = X(side, q1), qm = (q0 + q1) / 2, H = h + (hb - h) * (i + .5) / N, u = side ? i / N : 1 - (i + 1) / N; put('side', u, 1 - H / h, u + 1 / N, 1, Math.min(xa, xb) - .2, Y(H, qm), Math.abs(xa - xb) + .5, Y(0, qm) - Y(H, qm)); }
    poly('rgba(14,16,24,.3)', [[e0, Y(0, z)], [e0, Y(h, z)], [e1, Y(hb, z1)], [e1, Y(0, z1)]]); }      /* away from the light, a step darker */
  put('front', 0, 0, 1, 1, xl, Y(h, z), xr - xl, Y(0, z) - Y(h, z));
  { const zf = z - 14, ov = 17, F = Y(h + 9, zf), zr = z1 + 8;
    /* THE ROOF'S UNDERSIDE (build 1013, owner: "sentry guard shed roof underside looks off"): it was one dark stick, with the bank seen between it and the wall. Now a real eave: the iron sheet's ribbed underside from the wall's top out to the roof's edge, three rafters' ends under it, and the edge board along it, all to the one vanishing point */
    if (side >= 0) { const s0 = side ? 1 : -1, ue = side + s0 * ov, HT = (u, q) => h + 6 + (hb - h) * (q - z) / d, E = (u, q, v = 0) => [X(side + s0 * u * ov, q), Y(HT(u, q) + v, q)], N = 13;
      poly('rgb(27,27,31)', [E(1, zf, -4), E(1, zr, -4), E(1, zr, 0), E(-.1, zr), [X(side, zr), Y(hb - 3, zr)], [X(side, zf), Y(h - 4, zf)], E(-.1, zf), E(1, zf)]); poly('rgb(27,27,31)', [E(1, zf, -6), E(1, zr, -6), [X(side, z1), Y(hb - 3, z1)], [X(side, z), Y(h - 5, z)]]);      /* nothing of the bank shows between the wall's top and the roof */
      poly('rgb(40,40,44)', [E(-.1, zf), E(1, zf), E(1, zr), E(-.1, zr)]); for (let i = 0; i < N; i++) { const u = i / N; poly(i % 2 ? 'rgba(92,88,86,.34)' : 'rgba(10,11,16,.34)', [E(u, zf), E(u + 1 / N, zf), E(u + 1 / N, zr), E(u, zr)]); }
      for (const q of [z + 8, z + d * .5, z1 - 6]) poly('rgba(20,18,20,.85)', [E(-.1, q), E(.94, q), E(.94, q, -5), E(-.1, q, -5)]);
      const M = Math.max(2, Math.min(30, Math.ceil(Math.abs(E(1, zf)[0] - E(1, zr)[0]) * DPR / 2.4))); for (let i = M; i--;) { const q0 = zf + (zr - zf) * i / M, q1 = zf + (zr - zf) * (i + 1) / M, a = E(1, q0, 3), b = E(1, q1, 3), t0 = Math.min(a[1], b[1]), f0 = E(1, (q0 + q1) / 2, -10)[1]; put('roof', .2 + .4 * i / M, 0, .2 + .4 * (i + 1) / M, .35, Math.min(a[0], b[0]) - .2, (a[1] + b[1]) / 2, Math.abs(a[0] - b[0]) + .5, f0 - (a[1] + b[1]) / 2); }      /* the same iron edge and board as the front's */
      poly('rgba(12,14,22,.3)', [E(1, zf, 3), E(1, zr, 3), E(1, zr, -10), E(1, zf, -10)]); }
    const g = c.createLinearGradient(0, F + 22, 0, F + 48); g.addColorStop(0, 'rgba(8,10,16,.5)'); g.addColorStop(1, 'rgba(8,10,16,0)'); c.fillStyle = g; c.fillRect(xl, F + 22, xr - xl, 26);      /* its shadow on the wall */
    const k = GD / zf, W = (w + ov * 2) * k; c.save(); c.translate(X(-ov, zf), F - 2); c.transform(1, 0, sw * .02, 1, 0, 0); put('roof', 0, 0, 1, 1, 0, 0, W, 35 * k); c.restore(); }
  { const zb = z - 26, L = 78, W = 212, H = 37, N = 16; for (let i = N; i >= 0; i--) { const q = zb + i * 22 / N, k = GD / q; put('bags', 0, 0, 1, 1, X(L, q), Y(H, q), W * k, H * k); } }      /* the sandbags under the lookout, a bag deep */
  pkBox('shack', 'flap', xl, Y(h, z), xr, Y(0, z)); }
function barrier3(c, a, z, yaw, sd, cam) {
  const L = 112.5, cs = Math.cos(yaw), sn = Math.sin(yaw), wm = warm(clamp(gx(a, z, cam) / VW)), V = (l, w, h) => { const Z = z - l * sn - w * cs; return [gx(a + l * cs - w * sn, Z, cam), gy(Z, h)]; }, ga = c.globalAlpha;
  const lay = (p0, p1, p3, sx, sy, sw, sh) => { c.save(); c.transform((p1[0] - p0[0]) / sw, (p1[1] - p0[1]) / sw, (p3[0] - p0[0]) / sh, (p3[1] - p0[1]) / sh, p0[0], p0[1]); c.drawImage(BAR_IM[0], sx, sy, sw, sh, 0, 0, sw + .7, sh + .7); if (wm > .01) { c.globalAlpha = ga * wm; c.drawImage(BAR_IM[1], sx, sy, sw, sh, 0, 0, sw + .7, sh + .7); } c.restore(); };
  c.fillStyle = 'rgba(6,8,13,.15)'; for (const g of [2, 6, 11, 17]) { c.beginPath(); [[-L - g, -23], [L + g, -23], [L + g, 23 + g * .8], [-L - g, 23 + g * .8]].forEach(([l, w], i) => { const [x, y] = V(l, w, 0); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.fill(); }
  for (const e of [-1, 1]) { const A = V(e * L, -22.9, 60.8), B = V(e * L, 22.9, 60.8), D = V(e * L, -22.9, 0); if ((B[0] - A[0]) * e >= 0) continue; lay(A, B, D, 670, 2, 134, 178); }      /* the end that faces us */
  const N = 6; for (let i = 0; i < N; i++) { const l0 = -L + 2 * L * i / N, l1 = l0 + 2 * L / N, sx = 2 + 110 * i; lay(V(l0, -4.6, 60.8), V(l1, -4.6, 60.8), V(l0, 4.6, 60.8), sx, 393, 110, 26);
    for (let k = 2; k >= 0; k--) { const [w0, h0] = BAR_PR[k], [w1, h1] = BAR_PR[k + 1]; lay(V(l0, w1, h1), V(l1, w1, h1), V(l0, w0, h0), sx, 2 + sd * 196 + BAR_V[k + 1], 110, BAR_V[k] - BAR_V[k + 1]); } }
  /* DRAWN IN INK (build 1026, owner: "can you give a faint outline to the concrete barriers at the end of this level so they look drawn"): a fine, slightly uneven pen line round each, and a fainter one where its faces meet, as the shack beside them has; worked out on the solid, so it holds as the camera passes */
  const ink = (p, q, al, lw, sn_) => { const n = 9, D = [q[0] - p[0], q[1] - p[1]], len = Math.hypot(...D) || 1, at = t => { const j = Math.sin(t * 21 + sn_ * 7.3) * .22 + Math.sin(t * 47 + sn_ * 3.1) * .13, e = Math.min(1, t * 8, (1 - t) * 8); return [p[0] + D[0] * t - D[1] / len * j * e, p[1] + D[1] * t + D[0] / len * j * e]; }, run = (t0, t1, a_, w_) => { c.strokeStyle = `rgba(17,18,24,${a_})`; c.lineWidth = w_; c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = at(lerp(t0, t1, i / n)); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }, m = .2 + .25 * Math.abs(Math.sin(sn_ * 5.7)); run(0, 1, al * .72, lw * .8); run(m, Math.min(1, m + .42), al * .45, lw * 1.15); };
  c.lineCap = c.lineJoin = 'round'; const S0 = sd * 11; ink(V(-L, 4.6, 60.8), V(L, 4.6, 60.8), .5, .8, S0 + 1); ink(V(-L, -4.6, 60.8), V(L, -4.6, 60.8), .72, 1, S0 + 2); ink(V(-L, 22.9, 0), V(L, 22.9, 0), .72, 1, S0 + 3); ink(V(-L, 9.6, 24.8), V(L, 9.6, 24.8), .26, .7, S0 + 4); ink(V(-L, 22.9, 5.6), V(L, 22.9, 5.6), .22, .7, S0 + 5);
  for (const e of [-1, 1]) { const A = V(e * L, -22.9, 60.8), B = V(e * L, 22.9, 60.8), shows = (B[0] - A[0]) * e < 0; for (let k = 0; k < 3; k++) { const [w0, h0] = BAR_PR[k], [w1, h1] = BAR_PR[k + 1]; ink(V(e * L, w0, h0), V(e * L, w1, h1), shows ? .55 : .72, shows ? .8 : 1, S0 + 6 + k + e); if (shows) ink(V(e * L, -w0, h0), V(e * L, -w1, h1), .72, 1, S0 + 12 + k + e); } ink(V(e * L, 4.6, 60.8), V(e * L, -4.6, 60.8), .72, 1, S0 + 16 + e); if (shows) ink(V(e * L, 22.9, 0), V(e * L, -22.9, 0), .72, 1, S0 + 18 + e); } }
function ptPost(cam) { if (!BAR_IM || levelNo() !== 1 || BARR[0][0] - cam > VW + 400 || BARR[0][0] - cam < -400) return; for (const [a, z, y, sd] of BARR) barrier3(ctx, a, z, y, sd, cam); }
// THE TOWERS' OWN WINDOWS (build 892, owner: "the lights when he's approaching phillip are the old ones - need update one with current city backdrop... need also clickable lights on sky scrapers"): every
// dark pane the painting itself has (sources/city/bake-city.py, panes.txt: x, y, w, h in base 36, two pixels a unit). As he walks to Phillip each drum lights one of THESE (farWindow in index.html; the
// old city's places, with a round glow on each, are out: do not bring back); a touch on a tower lights a few near the finger, one after another, and they stay lit. One pane here and there
// flickers faintly by itself, so a child may wonder.
const PANES = [], TWL = { lit: new Map(), t: -1e9 }; { const s = '0ww3z4815q42ke16a42ke16v42je1654kfa16l4kea1674yda16l4yea1655cfb16k5cfb1275lib12p5l6b12w5l4b0tu5q490tz5q590pe5w6b0q65w6b0t1636a0t9634a0tu634a172656b0pe6b6c0t16h6a0t96h4a0tu6h4a16d6k691236pd912h6pc90pe6r6c0t16v6a0t96v4a0tu6v4a16d6x5a1726x4b1776x4b12472c912g72d91cl73jk0vr745a24v75hc25d75fc25t75gc269756c26g754c0oi765f0oo765f0qo766f0qv766f0t9795b0tu794b1247gc912h7gc912t7g790iw7l572587ld925m7ld925z7le926d7l4926i7l490t17n6b0t97n4b0oi7p5e0op7p4d0ov7p6d0pf7q4c0qo7q5c12t7t4912y7t491e97v4a0ip7w571q87w580iw7w570j87w670mk7x5b0mq7x4b25z7yd90t981470tu80460oi865e0ov866d0pf864d12986gb0ip87570iw87460j887670oo875c0qw875d1q888581qu88e91r988c91rl88d90mk8c4d0mq8d4c0ip8i560jg8i661qv8kca1r88kda1rl8k9a1rv8k8a1248lda12i8lba12t8l6a1q88l582598nda25n8nca25z8nea0ov8o6c0qo8o6c0qw8o5c0ip8s570j88s570iw8t460mk8t4c0u78u4d16l8yeb16z8y7b1qv8yc91r78yd91238zda12g8z9a12q8z7a25991d90iw93460j893560op944d0ov946d0qo946d0qw945d0mk994c0mq994c0u79b5d1ql9bd91qz9bb91ra9bd90jf9b761259dca12h9dca25w9eaa2679e8a0jy9i6a0oj9l4e0oo9l6e0ov9l6e0qo9l6e0qw9m6d1qj9ob91qv9ob91r69o690mq9p4c0nw9p6c0u79s5e1259sca12h9sca16l9sea2589sd925l9se92609sc926c9s4926h9s490i89w6a0jy9w6a1qta1eb1r8a1cb1rka1eb1rya17b1q8a24a0oja34d0ooa35d0ova36d0r3a36d259a5da25na5ca25za5da12ha6ca16la6aa16wa68a1toa6570i8aa590jyaa590u7aa5d1r6agd9258ajea25majda260ajda26daj6a0ooak5e0ovak6e0p2ak4e0qwak5e0r3ak6e125akba12hakca16makdb0mqam4c0nwam6c0i8ao5b0u7ar5e1toat671qlaud91qzaub91raaud91rnaud9259awga25paw5a25vaw4a12hazc915kaz4a0mlb24d0nwb26e0oob25d0qwb25d0r3b26d0i8b35b0jyb35c1qmb7ba1qyb7ca1rab7da1rnb7ca0u7b95d259b9cb25lb94b25qb94b0wvbb6b129bcgb12pbc6b12wbc4b16zbe7b1u3bfca0i8bi5d0jpbi6d0jybi5d0qwbj5f0nwbk6c0oobk6e0ovbk6e0r3bk6e1qxblda1rbblba1rnblca1rzbl7a25cbneb0u7br5e12gbsda16lbtaa16wbt8a0beby680jxbz6d0nwc06c25ac2ca25mc2da260c2ca0ooc36e0ovc36e0qwc35e0r3c36e1u3c4db124c6a912ec64912jc6391e3c66a16lc7ea16zc77a0u7c95e1qlcdd91qycdd91rbcdc90jxcg6e0nwcg6c259cgda25mcgda25zcg9a269cg7a0wvcl5715kcl4a16lcleb0oocm6e0q6cm6e0qwcm5e0r3cm6e1r6cqe91rlcqc90u7cr5g25dcugb25ucufb269cu8b0nwcw6b0i8cy5c0jxcy6c16md0eb1qyd3d91rcd3b91rnd3c90qwd45e0r3d46d1u2d7d925dd9gb25ud9fb12gda9b12qda7b0mqdb4d0nwdb6d0u7db5e0i8de5b0jpde6b16tdfab0qwdl5g0ojdm470oodm6f0ovdm6e0q6dm6f24xdogc25ddogc25udofc26adofc0wwdp4a12gdpd91qmdsb91r8dsc90i8dt5d0jpdt6c0jxdt6c0nwdt6b0u7dt5f16mdteb1u3dvc912he2c912te24912ye24925de3ac25oe39c0ooe56e0owe55e0q6e56e0r3e56e1qme5b91qxe5d91rae5c91rme5491rre5390nwe86b1u2e8da0i8e95d0jpe96d0jxe96d', n = (a, b) => parseInt(s.slice(a, b), 36); for (let i = 0; i < s.length; i += 7) PANES.push([n(i, i + 3) / 2, n(i + 3, i + 5) / 2 - 8.24, n(i + 5, i + 6) / 2, n(i + 6, i + 7) / 2]); }
const TWB = (() => { const m = {}; for (const p of PANES) { const k = Math.floor(p[0] / 26), b = m[k] || (m[k] = [k * 26, 1e9, k * 26 + 26, -1e9]); b[1] = Math.min(b[1], p[1] - 3); b[3] = Math.max(b[3], p[1] + p[3] + 3); } return Object.values(m); })();
function paneLit(c, w, off, lv) { if (lv < .01) return; const x = w[0] - off, y = w[1], ga = c.globalAlpha; if (x < -20 || x > VW + 20) return; c.globalAlpha = ga * Math.min(1, lv) * lerp(.95, .4, warm(clamp(x / VW))); const g = c.createLinearGradient(0, y, 0, y + w[3]); g.addColorStop(0, 'rgb(255,212,136)'); g.addColorStop(1, 'rgb(206,164,98)'); c.fillStyle = g; c.fillRect(x, y, w[2], w[3]); c.globalAlpha = ga * .2 * Math.min(1, lv); c.fillStyle = 'rgb(255,206,122)'; c.fillRect(x - 1.2, y - 1.2, w[2] + 2.4, w[3] + 2.4); c.globalAlpha = ga; }      /* the pane itself is lit, its frame stays; no round glow */
function towerLights(c, cam, off) { if (levelNo() !== 1 || CS.yard) return; if (G.t < 3 || !G.tw) { G.tw = true; TWL.lit.clear(); }
  for (const s of LIGHTS) if (s.tube && !s.port && s.got && s.pane) paneLit(c, s.pane, off, tubeLevel(G.t - s.gt));
  for (const [p, t] of TWL.lit) paneLit(c, p, off, litU(t) * (G.t < t ? 0 : 1));
  if (PANES.length) { const n = Math.floor(G.t / 150), u = (G.t % 150) / 150; for (let j = 0; j < 9; j++) { const p = PANES[(n * 37 + j * 41) % PANES.length]; if (!TWL.lit.has(p)) paneLit(c, p, off, .3 * Math.sin(Math.PI * u) ** 2 * (Math.sin(G.t * .5 + j * 2) > -.7 ? 1 : .5)); } }
  const pH = LEVELS.home.par, solid = [...ROW.map(it => [it.x - cam * pH, rowMeta(it.key).w * pH * HOUSE_K]), [doorX(cam) - (HOUSE_META.door[0] + HOUSE_META.door[2] / 2) * pH * HOUSE_K, HOUSE_META.w * pH * HOUSE_K]];
  TWB.forEach((b, i) => { let x0 = b[0] - off, x1 = b[2] - off; if (x1 < 0 || x0 > VW || solid.some(([x, w]) => x1 > x && x0 < x + w)) return; pkBox('tw' + i, 'tower', x0, b[1], x1, b[3], { off }); }); }
function towerTouch(sx, sy, off) { const N = PANES.filter(p => !TWL.lit.has(p)).map(p => [Math.hypot(p[0] + p[2] / 2 - off - sx, p[1] + p[3] / 2 - sy), p]).filter(q => q[0] < 46).sort((a, b) => a[0] - b[0]).slice(0, 6); N.forEach((q, i) => TWL.lit.set(q[1], G.t + i * 11)); pkSnd('flick'); }
// THE LOW BLOCKS BEHIND THE BACK STREET (build 909, owner: "the third layer of bulldings slides in a way it should not"): they slid at .62, faster than the back street in front of them (.34), as if they stood nearer. Behind
// the shops they now have the pace of their own size (a storey about 18 units high: .08), and the haze of that distance; elsewhere (the bank by the underpass, the port) the layer is as it was. rowSpan: the shops' two ends on the screen
const LOW_P = .08, LOW_X = 80; function rowSpan(cam) { const a = ROW[0], b = ROW[ROW.length - 1], p = LEVELS.home.par; if (!a || !BROW.pics || !SCN.length) return null; const x0 = a.x - cam * p + 3, x1 = b.x - cam * p + rowMeta(b.key).w * p * HOUSE_K - 3; return x1 < 0 || x0 > VW ? null : [x0, x1]; }
function lowBlocks(cam, al, S) { const B = CT.near; if (!B) return; if (!B.far) B.far = ['cool', 'warm'].map((k, i) => { const im = B[k], o = mk(Math.ceil(im.width * .6), Math.ceil(im.height * .6)), q = o.getContext('2d'); q.drawImage(im, 0, 0, o.width, o.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = css(i ? PAL.hazeW : PAL.hazeC, .36); q.fillRect(0, 0, o.width, o.height); return o; });
  const c = ctx, [, , y, w, h] = CT_AT[2][0], x = LOW_X - cam * LOW_P, a = Math.max(0, S[0], x), b = Math.min(VW, S[1], x + w); if (b <= a) return; const cut = (im, p, q) => { const k = im.width / w; c.drawImage(im, (p - x) * k, 0, (q - p) * k, im.height, p, y, q - p, h); }; c.globalAlpha = al; cut(B.far[0], a, b); for (const s of SEG) if (s[2] > .004) { const p = Math.max(a, s[0] / DPR), q = Math.min(b, s[1] / DPR); if (q > p) { c.globalAlpha = al * s[2]; cut(B.far[1], p, q); } } c.globalAlpha = 1; }
function cityPaint(i, cam, al) { const c = ctx, mid = i === 'mid', par = mid ? CT_MID : SCN[i].par, LE = mid && ROW[0] ? ROW[0].x - cam * LEVELS.home.par + 3 : VW; if (LE <= 0 || al < .01) return;      /* the old interchange: only left of the shops */
  for (const [n, x0, y, w, h] of CT_AT[i] || []) { const B = CT[n]; if (!B || n === 'bank' && UPT.cool) continue; const x = x0 - cam * par, a = Math.max(0, x, n === 'near' && UPT.cool && ROW[0] ? ROW[0].x - cam * LEVELS.home.par + 3 : 0), b = Math.min(VW, LE, x + w); if (b <= a) continue;      /* build 925: the old ramps only behind the shops; left of them the middle ground */
    const cut = (im, p, q) => { const k = im.width / w; c.drawImage(im, (p - x) * k, 0, (q - p) * k, im.height, p, y, q - p, h); }; c.globalAlpha = al; cut(B.cool, a, b);
    if (n === 'bank') { const wm = warm(clamp((a + b) / 2 / VW)); if (wm > .004) { c.globalAlpha = al * wm; cut(B.warm, a, b); } } else for (const s of SEG) if (s[2] > .004) { const p = Math.max(a, s[0] / DPR), q = Math.min(b, s[1] / DPR); if (q > p) { c.globalAlpha = al * s[2]; cut(B.warm, p, q); } } } if (i === 1 && CT.far && al > .3) { c.globalAlpha = al; towerLights(c, cam, cam * par); } c.globalAlpha = 1; }
function stone(c, n, x, y, w, h, al = 1, i = 0) { const T = CT.stone; if (!T || w <= 0 || h <= 0) return; const [sx, sy, sw, sh] = CT_ST[n], go = c.globalCompositeOperation, ga = c.globalAlpha; c.globalCompositeOperation = 'overlay'; c.globalAlpha = ga * al; c.drawImage(T.cool, sx + i * 100, sy, sw, sh, x, y, w, h); c.globalCompositeOperation = go; c.globalAlpha = ga; }
function stoneRun(c, n, x0, x1, off, y, w, h, al) { for (let x = x0 - (((x0 - off) % w) + w) % w; x < x1; x += w) stone(c, n, x, y, w + .5, h, al); }      /* the same piece on and on, sliding with off */
function thing(c, n, x, foot, k) { const T = CT.things; if (!T) return; const [sx, sy, sw, sh] = CT_TH[n], q = k / 2.4; c.drawImage(T.cool, sx, sy, sw, sh, x, foot - (sh - 3 * 2.4) * q, sw * q, sh * q); }
const SHOP_X = 7000, shopNeed = () => levelNo() === 1 && !(typeof P !== 'undefined' && P && P.x > SHOP_X);
// BUILD 905 (owner: "really trim down memory"): the shopfronts, the far row, their glass, rooms and furniture are held only while the street of shops can be seen: past SHOP_X they are let go (he does not come back that
// way), and they are not fetched again when he comes out of the yard; a start or a jump further back fetches them again behind its dark (shopTick, once a tick)
async function shopPics() { if (shopPics.on) return; shopPics.on = true; upPics(); opPics(); const two = async n => { const [cool, warm] = await Promise.all([loadImg(n + '.webp'), loadImg(n + '-w.webp')]); return cool && { cool, warm: warm || cool }; }, [all, more] = await Promise.all([Promise.all([Promise.all([frontsTick(), ...Object.keys(FRONTS).flatMap(k => [keptBlob('st-' + k + '.webp'), keptBlob('st-' + k + '-w.webp')]), ...PORT_F.map(n => keptBlob(n + '.webp'))]), ...BACKS.map((b, i) => two('st-back-' + i))]), Promise.all(['st-bits', null, null, 'st-side', 'ct-things', 'st-bits-w', 'st-far'].map(n => n && loadImg(n + '.webp'))), piecesTick(true)]);
  if (!shopPics.on || streetPics.off) { shopPics.on = false; return; } CT.bits = more[0] && { cool: more[0], warm: more[5] || more[0] }; CT.side = more[3]; CT.frooms = more[6]; CT.things = more[4] && { cool: more[4] }; BROW.pics = all.slice(1); }
// BUILD 1023 (memory; owner: "Seems to be lagging. Lower memory"): the shops' rooms and what stands in them were two whole sheets held for the length of the street. Now each wall, table and person is a piece of its own (PCS), held only while a front that shows it is held (frontsTick);
// both sheets are opened, cut and let go again when a new shop comes near.
const PCS = {}; function piecesNeed() { const N = new Set(), solid = n => { for (const q in SOLID_AT) if (q.replace(/\d+$/, '') === n || q === n) N.add('s:' + q); }, room = nm => { const D = ROOMS[nm]; if (!D) return; for (const q of [D.B, D.L, D.R]) N.add('r:' + q[0]); N.add('r:' + D.F).add('r:' + D.C); if (D.stair) { N.add('r:wains'); solid('tread'); solid('step'); } for (const q of D.S || []) solid(q[0]); };
  for (const key of Object.keys(FRONTS)) if (rowPic(key) || FRB[key] || frontNear(key)[0]) { for (const nm of [...(ROOMN[key] || []), DOORN[key]]) if (nm) room(nm); for (const h in HOMES) if (h.slice(0, -1) === key) for (const q of HOMES[h]) solid(q[0]); } return N; }
async function piecesTick(first) { if (piecesTick.busy || !first && (!CT.rooms || G.t % 20)) return; const N = piecesNeed(), miss = [...N].filter(n => !PCS[n]); for (const n in PCS) if (!N.has(n)) { pieceShut(PCS[n]); delete PCS[n]; } if (!miss.length) { CT.rooms = CT.solid = true; return; }
  piecesTick.busy = true; pendUp(null); try { const [r, o] = await Promise.all(['st-rooms.webp', 'st-solid.webp'].map(loadKept)); await Promise.all(miss.map(async n => { const im = n[0] === 'r' ? r : o, [x, y, w, h] = (n[0] === 'r' ? ROOM_AT : SOLID_AT)[n.slice(2)]; if (!im) return; const b = await cutOut(im, x, y, w, h); if (!shopPics.on || streetPics.off) pieceShut({ im: b }); else PCS[n] = { im: b, w, h }; })); for (const im of [r, o]) if (im && im.close) im.close(); if (shopPics.on && !streetPics.off) CT.rooms = CT.solid = true; } catch (e) {} finally { piecesTick.busy = false; pendDown(null); } }
const cutOut = async (im, x, y, w, h) => { try { return await createImageBitmap(im, x, y, w, h); } catch (e) { const c = mk(w, h); c.getContext('2d').drawImage(im, x, y, w, h, 0, 0, w, h); return c; } }, pieceShut = p => { if (p.im) { if (p.im.close) p.im.close(); else p.im.width = p.im.height = 0; } if (p.dk) p.dk.width = p.dk.height = 0; }, piecesFree = () => { for (const n in PCS) { pieceShut(PCS[n]); delete PCS[n]; } };
// BUILD 963 (memory; owner: "get memory usage down if possible"): of the eight fronts only those near him are held (about fifteen seconds of running ahead, a screen and a half behind); each is fetched, and let go, by itself
// Their files are all fetched before the street is first seen and kept as they came (packed, under 1 MB in all), so what he walks toward is only unpacked, never waited for on a poor line
const KEPT = {}, keptBlob = n => KEPT[n] || (KEPT[n] = fetch('assets/' + n + '?v=' + PACK_V).then(r => r.ok ? r.blob() : null).catch(() => null).then(b => { if (!b) delete KEPT[n]; return b; })), loadKept = n => keptBlob(n).then(b => b && toImage(b)).catch(() => null);
const FRB = {}; function frontNear(key) { const p = LEVELS.home.par, M = rowMeta(key), it = key === 'h' ? null : ROW.find(r => r.key === key), x = key === 'h' ? doorX(0) - (HOUSE_META.door[0] + HOUSE_META.door[2] / 2) * LEVELS.home.k * HOUSE_K : it ? it.x : 0, at = typeof P !== 'undefined' && P ? P.x : 0, a = x / p, b = (x + M.w * p * HOUSE_K) / p; return [a < at + 3000 && b > at - 1500, a > at + 3400 || b < at - 1900]; }
function frontsTick() { const jobs = []; for (const key of Object.keys(FRONTS)) { const [near, far] = frontNear(key), B = rowPic(key); if (near && !B && !FRB[key]) { FRB[key] = true; pendUp(null); jobs.push(Promise.all([loadKept('st-' + key + '.webp'), loadKept('st-' + key + '-w.webp')]).then(([cool, warm]) => { if (!cool) return; const o = { cool, warm: warm || cool }; if (!shopPics.on || streetPics.off) { cool.close && cool.close(); warm && warm.close && warm.close(); return; } if (key === 'h') HOUSE = o; else NB[key] = o; }).finally(() => { FRB[key] = false; pendDown(null); })); }
    else if (far && B) { rowMeta(key).pic = null; for (const k of ['cool', 'warm']) if (B[k] && B[k].close) B[k].close(); if (key === 'h') HOUSE = null; else delete NB[key]; } }
  return Promise.all(jobs); }
// the side street's sheet (11 MB) is needed only by the overpass and that street; further on only its telephone pole is held, cut out of it, and it is fetched whole again if he walks back
function upTrim() { const at = P.x; if (upTrim.busy || !UPT.cool || !shopPics.on) return; if (at > 3600 && !(UPT.cool instanceof PackCrop)) { upTrim.busy = true; const I = [UPT.cool, UPT.warm], R = I.map(im => { const q = im.width / UPT.cool.width, [x, y, w, h] = UP_AT.pole; return [Math.floor((x - 2) * q), Math.floor((y - 2) * q), Math.ceil((w + 4) * q), Math.ceil((h + 4) * q)]; });
    Promise.all(I.map((im, i) => createImageBitmap(im, ...R[i]))).then(([a, b]) => { if (UPT.cool !== I[0]) { a.close(); b.close(); return; } UPT.cool = new PackCrop(a, R[0][0], R[0][1], I[0].width, I[0].height); UPT.warm = new PackCrop(b, R[1][0], R[1][1], I[1].width, I[1].height); I.forEach(im => im.close && im.close()); }).catch(() => {}).finally(() => { upTrim.busy = false; }); }
  else if (at < 3300 && UPT.cool instanceof PackCrop) { upTrim.busy = true; upPics().finally(() => { upTrim.busy = false; }); } }
// the port's marks and train, the yard seen through its gate and the roof panels: fetched from here on, not at the first step
const PORT_X = 2600, PORT_F = ['pt-marks', 'pr-marks', 'gate-yard', 'roof-panels', 'train', 'train-w']; async function portPics() { if (portPics.on) return; portPics.on = true; const [a, b, g, f, t, tw] = await Promise.all(PORT_F.map(n => loadKept(n + '.webp'))); if (streetPics.off || !portPics.on) { portPics.on = false; for (const im of [a, b, g, f, t, tw]) if (im && im.close) im.close(); return; }
  CT.marks = a; CT.prm = b; CT.gate = g && sceneLit2(g); CT.panels = f && sceneLit2(f); CT.tr = t && { cool: t, warm: tw || t }; for (const im of [g, f]) if (im && im.close) im.close(); }
function picDrop() { HOUSE_META.pic = null; for (const k in NB_META) NB_META[k].pic = null; }      /* the windows' hold on the fronts (paneIn) */
function shopFree() { figsFree(); picDrop(); upFree(); opFree(); shopPics.on = false; const shut = o => { if (o) for (const k in o) if (o[k] && o[k].close) o[k].close(); }; shut(HOUSE); HOUSE = null; for (const k in NB) { shut(NB[k]); delete NB[k]; } for (const b of BROW.pics || []) shut(b); BROW.pics = null; shut(CT.bits); CT.bits = null; piecesFree(); CT.rooms = CT.solid = null; for (const k of ['side']) { if (CT[k] && CT[k].close) CT[k].close(); CT[k] = null; } CT.things = null; for (const k in SIDES) delete SIDES[k]; }
function shopTick() { if (levelNo() !== 1 || CS.yard || !SCN.length || streetPics.off) return; if (!portPics.on && P.x > PORT_X) portPics(); if (CT.gate && P.x > 9250) { for (const k of ['gate', 'panels']) { for (const c of CT[k] || []) c.width = c.height = 0; CT[k] = null; } } if (shopPics.on && shopNeed()) { frontsTick(); piecesTick(); upTrim(); if (OPT.sec && P.x > 5000) secFree(); else if (OPT.im && !OPT.sec && P.x < 4700) secBack(); } if (shopPics.on && !shopNeed()) { if (P.x > SHOP_X + 60) shopFree(); } else if (!shopPics.on && shopNeed()) shopPics(); }
async function streetPics() {      /* the ten, fetched before the street is first seen, and again when Level 1 comes back */
  const two = async n => { const [cool, warm] = await Promise.all([loadImg(n + '.webp'), loadImg(n + '-w.webp')]); return cool && { cool, warm: warm || cool }; }, more = await Promise.all([shopNeed() ? shopPics() : null, two('ct-far'), two('ct-near'), two('ct-bank'), loadImg('ct-stone.webp'), null, two('ct-mid'), two('pt-things'), null, two('pr-things'), typeof P !== 'undefined' && P && P.x > PORT_X ? portPics() : null, loadImg('l1-ground.webp'), null, null, loadImg('l1-floor.webp'), null, null, null, loadImg('loader.webp'), loadImg('lot.webp'), null, loadImg('pier-feet.webp')]); more.shift(); CT.feet = more[20];
  if (streetPics.off) return; ['far', 'near', 'bank'].forEach((n, i) => { CT[n] = more[i]; }); CT.stone = more[3] && { cool: more[3] }; CT.mid = more[5]; CT.pt = more[6] && { cool: small(more[6].cool, 2040, 1346), warm: small(more[6].warm, 1020, 673) }; CT.pr = more[8] && { cool: small(more[8].cool, 1900, 1468), warm: small(more[8].warm, 950, 734) }; CT.floor = more[13]; ld3Init(more[17], more[18]); gkInit(more[10]); CT.floor = null; for (const i of [10, 13, 17, 18]) if (more[i] && more[i].close) more[i].close();      /* build 903: 45 MB closed at once, not whenever the browser gets to it */      /* the picture itself is let go: the graphics card has it */ }
function frontPic(c, B, M, x, y, k, wm) { const q = M.pad || 0, w = (M.w + 2 * q) * k, h = M.h * k; c.drawImage(B.cool, x - q * k, y, w, h); if (wm > .01) { c.globalAlpha = wm; c.drawImage(B.warm, x - q * k, y, w, h); c.globalAlpha = 1; } }
const rowMeta = key => key === 'h' ? HOUSE_META : NB_META[key], rowPic = key => key === 'h' ? HOUSE : NB[key];      // ROW: { key, x (left edge on the level), flip, lit: which windows show a lit room }
// THE STREET (build 13; owner: "change townhouses ... [for] city street foreground"). The painted cottages of his row are
// replaced by plain city buildings drawn here, one per old painting and at its width: a shopfront floor at the street
// (the old door and window holes kept exactly where they were, so the doors, the lit rooms and the people in doorways
// work as before) and floors of dark windows above, a cornice, a box, a tank or a mast on the roof. Each is made once
// as a grey picture and baked like the paintings were (bakeTint). floors = how many floors above the shop.
// Build 14 (owner, with photographs of Queen Anne: "Queen Anne for street view"): brick, a low shop strip with an awning and a tall
// blade sign (unlit: the power is spotty; no neon, by the art direction), paired windows, a corbelled cornice.
// Build 31 (owner, with photographs of Queen Anne's low brick shops, downtown's glass storefronts and Pioneer Square: "More on getting
// Seattle streets look to level 1"): each front is drawn from those streets: brick of its own shade (tan Queen Anne brick, darker red
// Pioneer Square brick), upper windows as sashes with sills and lintels (arched heads on the Pioneer Square one), a fire escape with
// railings, a painted sign band under a cornice (its panel blank: no words), a shop floor of tall plate glass in thin frames over a
// low kickplate with a transom of small panes, cast-iron pilasters with caps between the bays, a blade sign hung from a scrolled
// iron bracket (blank), and on the low Queen Anne shop a café closed for the night: a low iron railing, chairs tipped against
// their tables, umbrellas furled, a barrel planter. Grey pictures, baked like the paintings (bakeTint).
// build 180 (owner: "lowered the top of the new buildings just a bit"): fewer floors, not shorter ones: his block and the café low
// (one floor over the shop, and the shop alone), the Pioneer Square block tall and cut by the top of the picture, carrying the scale
const STREET = { h: { floors: 1, roof: 'box', pairs: true, brick: '#929292', bracket: 1 }, b: { floors: 3, roof: 'tank', esc: true, blade: 'side', brick: '#7c7c7c', arch: true, pil: true }, c: { floors: 0, roof: 'step', awning: true, blade: 'tall', brick: '#9c9c9c', cafe: true } };
// BUILD 176 (owner: "buildings don't seem to scale, windows seem too close together to be separate stories"): true sizes, about 75 to
// a metre against him (the doorways, 146, are 2 m): a shop floor 4 m high (300), each floor above 3.2 m (240), windows 1.45 m by .85
// (108 by 64) with their sills .9 m above the floor, bays 2.6 m wide. So the fronts now rise past the top of the picture, as real
// three- and four-storey blocks do beside a man (before: floors 1.4 m apart, the shop 2.6 m). The old window holes above the shop
// (the lit rooms, the TV upstairs) are moved into the first floor's window nearest them.
// BUILD 199 (owner: "door and windows don't seem to match or math the building"): every piece at the size of a real early-1900s brick
// block (75 to a metre): the upper windows 1.0 m by 1.8 m double-hung sashes, sills .75 m above the floor (were 1.45 m tall, .85 wide);
// in pairs in 3.4 m bays or singly in 2.6 m ones; the storefront as such blocks are built: a kickplate .45 m, plate glass up to the door's
// head (2.5 m), a transom of small panes .65 m above it, the sign band over that; the doors 1.07 m by 2.4 m (42 in.) in their own entry
// between brick piers, their heads in line with the glass. The old cottage holes (lit rooms, the TV) are now whole panes of the shop
// glass or whole sashes upstairs, their frames kept (they were small odd boxes cut into the glass)
const SF = { FL: 240, shop: 300, ww: 75, wh: 135, sill: 56, bay: 195, pbay: 255, kick: 34, glass: 186, dw: 80, dh: 180, pier: 12 };
// opt (build 180, the row set back): { M: its own sizes, F: its own style }; its door is drawn shut and nothing is cut out
function streetFront(key, opt = {}) {
  const M = opt.M || rowMeta(key), F = opt.F || STREET[key], FL = SF.FL, shop = SF.shop, H0 = Math.round(M.h), E = shop + F.floors * FL + 26 - H0, H = H0 + E, W = Math.ceil(M.w);
  const sh = v => [v[0], v[1] + E, v[2], v[3]];
  M.door = sh(M.door); M.wins = M.wins.map(sh); M.h = H;
  const cols = Math.max(1, Math.round(W / (F.pairs ? SF.pbay : SF.bay))), cw = W / cols, PANES = F.pairs ? [cw / 2 - SF.ww - 12, cw / 2 + 12] : [cw / 2 - SF.ww / 2];      // each window's left, from its bay's left
  const winTop = f => 26 + (f + 1) * FL - SF.sill - SF.wh;      // f = 0 is the top floor; from the front's top
  { const dc = M.door[0] + M.door[2] / 2, foot = M.door[1] + M.door[3]; M.door = [dc - SF.dw / 2, foot - SF.dh, SF.dw, SF.dh]; }
  // the shop floor's bays: brick piers at the ends, the entry round the door, bays of plate glass between (one or two panes each)
  const BAYS = [], PANE = [], dX0 = M.door[0], dX1 = dX0 + SF.dw;
  for (const [a, b] of [[0, dX0 - 16], [dX1 + 16, W]]) if (b - a > 40) { const n = Math.max(1, Math.round((b - a) / 200)), bw = (b - a) / n; for (let i = 0; i < n; i++) BAYS.push([a + i * bw, bw]); }
  for (const [bx, bw] of BAYS) { const gx = bx + SF.pier / 2 + 3, gw = bw - SF.pier - 6; if (gw > 130) PANE.push([gx, gw / 2 - 1.5], [gx + gw / 2 + 1.5, gw / 2 - 1.5]); else PANE.push([gx, gw]); }
  const used = new Set();
  M.wins = M.wins.map(v => { const mid = v[0] + v[2] / 2;
    if (v[1] + v[3] > H - 150 || !F.floors) { let bi = -1; PANE.forEach((q, i) => { if (!used.has(i) && (bi < 0 || Math.abs(q[0] + q[1] / 2 - mid) < Math.abs(PANE[bi][0] + PANE[bi][1] / 2 - mid))) bi = i; });
      if (bi < 0) return v; used.add(bi); return [PANE[bi][0], H - SF.glass, PANE[bi][1], SF.glass - SF.kick]; }      // a hole on the shop floor: one whole pane of the plate glass
    let best = null; for (let i = 0; i < cols; i++) for (const a of PANES) { const x = i * cw + a; if (!best || Math.abs(x + SF.ww / 2 - mid) < Math.abs(best + SF.ww / 2 - mid)) best = x; }
    return [best, winTop(F.floors - 1), SF.ww, SF.wh]; });      // above it: one whole sash window of the first floor
  const T = 130, m = mk(W, H + T), c = m.getContext('2d'), Rr = rng(key.charCodeAt(0) * 31 + 7), r = (a, b) => a + (b - a) * Rr();      // T: room above for the roof things and the tall sign
  const G = T + H, rect = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  rect(F.brick || '#8c8c8c', 0, T, W, H);
  for (let y = T + 20; y < G; y += 5) { c.fillStyle = `rgba(0,0,0,${r(.05, .1)})`; c.fillRect(0, y, W, 1); for (let x = (y / 5 % 2) * 7; x < W; x += 14) c.fillRect(x, y - 4, 1, 4); }      // brick courses
  for (let i = 0; i < 900 * H / 530; i++) { c.fillStyle = `rgba(${Rr() < .5 ? '255,255,255' : '0,0,0'},${r(.02, .08)})`; c.fillRect(r(0, W), T + r(0, H), r(3, 9), r(1, 3)); }      // and weather on them
  // the cornice: a projecting top, a row of corbels, a plain frieze
  rect('#6a6a6a', -4, T, W + 8, 9); rect('#7e7e7e', -2, T + 9, W + 4, 4); c.fillStyle = '#727272'; for (let x = 6; x < W - 6; x += 16) c.fillRect(x, T + 13, 6, 7); rect('#848484', 0, T + 20, W, 3);
  const sy = G - shop;
  // upper windows: two-pane sashes with a stone sill and a lintel (an arched brick head on the Pioneer Square front)
  for (let f = 0; f < F.floors; f++) { const y = T + winTop(f) - 12, wh = SF.wh;
    for (let i = 0; i < cols; i++) for (const a of PANES) {
      const x = i * cw + a, w = SF.ww;
      if (F.arch) { c.fillStyle = '#9a9a9a'; c.beginPath(); c.moveTo(x - 4, y + 10); c.quadraticCurveTo(x + w / 2, y - 6, x + w + 4, y + 10); c.lineTo(x + w + 4, y + 15); c.quadraticCurveTo(x + w / 2, y, x - 4, y + 15); c.fill(); }
      else rect('#a2a2a2', x - 3, y + 5, w + 6, 5);      // the lintel
      rect('#3e3e3e', x, y + 12, w, wh); rect('#525252', x + 2, y + 14, w - 4, wh * .46); rect('#4a4a4a', x + 2, y + 16 + wh * .48, w - 4, wh * .46);      // the sashes, the upper catching a little more sky
      rect('#383838', x, y + 12 + wh * .47, w, 2.5); if (!opt.plain) rect('#363636', x + w / 2 - 1, y + 12, 2, wh);
      rect('#b0b0b0', x - 4, y + 12 + wh, w + 8, 4); rect('#6a6a6a', x - 3, y + 16 + wh, w + 6, 2);      // the sill and its shadow
    } }
  if (F.esc) {      // a fire escape: a landing with railings at each floor, a ladder between
    const ex = W * .6, ew = W * .32; c.strokeStyle = '#363636'; c.fillStyle = '#363636';
    for (let f = 0; f < F.floors; f++) { const y = T + 26 + (f + 1) * FL - 6; c.fillRect(ex, y, ew, 4); c.fillRect(ex, y - 66, ew, 2.5); c.fillRect(ex, y - 34, ew, 1.5); for (let x = ex; x <= ex + ew; x += 9) c.fillRect(x, y - 66, 1.3, 66); c.lineWidth = 3; c.beginPath(); c.moveTo(ex + (f % 2 ? 10 : ew - 10), y); c.lineTo(ex + (f % 2 ? ew - 10 : 10), y + FL - 10); c.stroke(); } }      // railings 0.9 m
  // the sign band (.6 m) over the storefront, under a small cornice, with one blank framed panel
  rect('#7a7a7a', -3, sy - 2, W + 6, 5); rect('#646464', 0, sy + 3, W, 46); rect('#545454', W * .14, sy + 10, W * .72, 32); rect('#6c6c6c', W * .14 + 2, sy + 12, W * .72 - 4, 28);
  // the storefront: in each bay a transom of small panes, plate glass in thin frames up to the door's head, a low kickplate
  const gt = G - SF.glass, gb = G - SF.kick, tt = gt - 56;
  const transom = (x, w) => { rect('#4c4c4c', x, tt, w, 50); c.fillStyle = '#7a7a7a'; const n = Math.max(2, Math.round(w / 22)); for (let u = 1; u < n; u++) c.fillRect(x + w * u / n - 1, tt, 2, 50); rect('#7a7a7a', x, tt + 50, w, 4); };
  for (const [bx, bw] of BAYS) { const x = bx + SF.pier / 2, w = bw - SF.pier;
    transom(x, w); rect('#343434', x, gt, w, gb - gt); const g = c.createLinearGradient(0, gt, 0, gb); g.addColorStop(0, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(x, gt, w, gb - gt);      // dark glass, a faint sheen at its top
    c.fillStyle = '#808080'; c.fillRect(x, gt, w, 3); c.fillRect(x, gt, 3, gb - gt); c.fillRect(x + w - 3, gt, 3, gb - gt); if (w - 6 > 130) c.fillRect(x + w / 2 - 1.5, gt, 3, gb - gt);      // thin light frames, as in the Queen Anne shops
    rect('#5a5a5a', x, gb, w, SF.kick); rect('#6e6e6e', x, gb, w, 3); }      // the kickplate
  transom(dX0 - 4, SF.dw + 8);      // over the door, the transom runs on
  c.fillStyle = F.pil ? '#5c5c5c' : F.brick || '#8a8a8a';      // the piers: brick, or cast-iron pilasters with caps (Pioneer Square)
  const piers = [0, W, ...BAYS.slice(1).map(([bx]) => bx).filter(x => Math.abs(x - dX1 - 16) > 2), dX0 - 10, dX1 + 10];
  for (const x of piers) { c.fillRect(x - SF.pier / 2, sy + 3, SF.pier, shop - 3); if (F.pil) { rect('#6e6e6e', x - 8, sy + 49, 16, 6); rect('#6e6e6e', x - 7, G - 10, 14, 10); c.fillStyle = '#5c5c5c'; } }
  if (F.awning) { c.fillStyle = '#4e4e4e'; c.beginPath(); c.moveTo(-4, sy + 49); c.lineTo(W + 4, sy + 49); c.lineTo(W + 4, sy + 63); c.lineTo(-4, sy + 63); c.fill(); for (let x = 0; x < W; x += 30) rect('#585858', x, sy + 49, 15, 14); }      // a long awning over the shops
  if (!opt.M) M.signs = [];      // build 661: where each sign is, for a touch
  const bracketSign = (bx, by, dir) => {      // a blank sign hung from a scrolled iron bracket on the wall
    if (!opt.M) M.signs.push([Math.min(bx + dir * 14, bx + dir * 44), by + 6, 30, 30]);
    c.fillStyle = '#323232'; c.fillRect(bx, by, 3, 10); c.fillRect(bx, by, dir * 46, 2.5);
    c.strokeStyle = '#323232'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(bx + 1, by + 10); c.quadraticCurveTo(bx + dir * 6, by + 3, bx + dir * 24, by + 2); c.stroke(); c.beginPath(); c.arc(bx + dir * 9, by + 6, 3, 0, 6); c.stroke();
    const sx = bx + dir * 14, sw = dir * 30; c.fillRect(sx + dir * 4, by + 2, 1.2, 6); c.fillRect(sx + sw - dir * 5, by + 2, 1.2, 6); rect('#3c3c3c', Math.min(sx, sx + sw), by + 8, Math.abs(sw), 26); rect('#5a5a5a', Math.min(sx, sx + sw) + 3, by + 11, Math.abs(sw) - 6, 20); };
  if (F.blade === 'tall') { const bx = W * .22; if (!opt.M) M.signs.push([bx, T - 110, 30, sy - T + 84]); c.fillStyle = '#3e3e3e'; c.fillRect(bx, T - 96, 30, sy - T + 70); c.beginPath(); c.moveTo(bx - 4, T - 96); c.lineTo(bx + 15, T - 118); c.lineTo(bx + 34, T - 96); c.fill(); c.fillStyle = '#4a4a4a'; for (let y = T - 84; y < sy - 40; y += 24) c.fillRect(bx + 7, y, 16, 15); }      // a tall blade sign, unlit
  if (F.blade === 'side') bracketSign(W - 6, sy - 64, -1);
  if (F.bracket) bracketSign(6, sy - 64, 1);
  if (F.cafe) {      // a café shut for the night: a low iron railing, chairs tipped against their tables, umbrellas furled, a barrel planter
    const cy = G, rx0 = W * .05, rx1 = W * .95; c.fillStyle = '#2e2e2e';
    for (let k2 = 0; k2 < 5; k2++) { const tx = rx0 + 30 + k2 * (rx1 - rx0 - 60) / 4;
      c.fillRect(tx - 1.5, cy - 30, 3, 30); c.fillRect(tx - 10, cy - 31, 20, 2.5);      // a little table
      c.save(); c.translate(tx + 12, cy); c.rotate(-.35); c.fillRect(0, -26, 2, 26); c.fillRect(0, -26, 10, 2); c.fillRect(10, -26, 2, 26); c.fillRect(0, -14, 12, 2); c.restore();      // a folding chair leaned on it
      if (k2 % 2 === 0) { c.fillRect(tx - 1, cy - 78, 2, 48); c.beginPath(); c.moveTo(tx - 4, cy - 50); c.lineTo(tx, cy - 82); c.lineTo(tx + 4, cy - 50); c.fill(); } }      // a furled umbrella
    c.fillRect(rx0, cy - 34, rx1 - rx0, 2.5); c.fillRect(rx0, cy - 16, rx1 - rx0, 1.6); for (let x = rx0; x <= rx1; x += 7) c.fillRect(x, cy - 34, 1.2, 34);      // the railing
    rect('#444', rx1 - 20, cy - 22, 18, 22); c.fillStyle = '#2e2e2e'; c.beginPath(); c.ellipse(rx1 - 11, cy - 24, 12, 6, 0, 0, 7); c.fill(); }      // the barrel planter
  if (F.roof === 'step') { c.fillStyle = F.brick || '#8c8c8c'; c.fillRect(W * .55, T - 18, W * .3, 18); c.fillRect(W * .62, T - 30, W * .16, 12); }
  else if (F.roof === 'box') { c.fillStyle = '#7a7a7a'; c.fillRect(W * .58, T - 22, W * .2, 22); c.fillRect(W * .2, T - 9, W * .08, 9); }
  else if (F.roof === 'tank') { c.fillStyle = '#6e6e6e'; const tx = W * .28; c.fillRect(tx, T - 34, 44, 22); c.beginPath(); c.moveTo(tx - 2, T - 34); c.lineTo(tx + 22, T - 40); c.lineTo(tx + 46, T - 34); c.fill(); for (const lx of [4, 20, 36]) c.fillRect(tx + lx, T - 12, 3, 12); }
  else { c.fillStyle = '#6e6e6e'; c.fillRect(W * .66, T - 16, W * .12, 16); c.fillRect(W * .7, T - 30, 6, 14); c.fillRect(W * .3, T - 10, W * .1, 10); }      // vents and boxes (a mast with a crossbar read as a cross)
  if (!opt.M) for (const v of M.wins) { c.clearRect(v[0], T + v[1], v[2], v[3]);      // the holes for lit rooms: the glass only, its frames drawn again over it
    if (v[1] + v[3] < H - 150) { const y = T + v[1]; rect('#383838', v[0], y, v[2], 2.5); rect('#383838', v[0], y + v[3] - 2.5, v[2], 2.5); rect('#383838', v[0], y, 2.5, v[3]); rect('#383838', v[0] + v[2] - 2.5, y, 2.5, v[3]); rect('#383838', v[0], y + v[3] * .47, v[2], 3); rect('#363636', v[0] + v[2] / 2 - 1, y, 2, v[3]); } }
  { const [dx, dy, dw, dh] = M.door; rect('#2e2e2e', dx - 4, T + dy - 4, dw + 8, dh + 4); rect('#3c3c3c', dx, T + dy, dw, dh); rect('#505050', dx + dw * .14, T + dy + dh * .08, dw * .72, dh * .55); rect('#7a7a7a', dx + dw * .14, T + dy + dh * .08 + dh * .27, dw * .72, 2); }      // a shut glass-paned door, set back in its entry
  M.h = H + T; M.door = sh2(M.door, T); M.wins = M.wins.map(v => sh2(v, T)); if (M.ch) M.ch = [M.ch[0], T + 2];      // ch: where a touch on the roof sends up smoke
  return m;
}
const sh2 = (v, T) => [v[0], v[1] + T, v[2], v[3]];
// THE ROW SET BROW (build 180, owner: "put a couple of the old building set back a bit (with smaller doors of course)"): a second row of
// fronts a block behind his street, at the same true sizes but further off (p .36: smaller, slower, paler, softer), so their windows
// read small because they are far. Quiet: no lit windows, doors shut. Seen over the low fronts and between them; none by the underpass.
const ROAD_LIFT = .4;
// THE ALLEYS (build 903, owner: "Need to build alley ways then", "Need to build alley too still"): three of the shops stand an alley apart (ALLEY, 2.7 m), and the open lot is a real lot: bare wet ground, painted (the
// earth of assets/l1-floor.webp, laid by the street's own shader), running back between the walls to the far row, all to the one vanishing point; what stands in them stands at its own distance (ALLEY_AT:
// [the thing, how far across (0..1), its distance]); the fog lies over the far end.
// THE BACK STREET (build 905, owner: "have a street back there or another layer to finish them off"): the near buildings are 5.5 m deep and end at BSTREET; behind them a street runs side to side like ours: its
// near walk to 1700, a wet road with a worn broken line, the far kerb at 2350, the far walk, and the far row on it (BACK_Z). In the street's own shader, so its lines and joints run to the one point. Nothing stands in it: calm.
// THE OVERPASS SHEET (build 925, owner: "the shadow i think need to be painted instead of generated"; of the first shop's side "looks so plain (maybe image for that side face)"; "where all the intermediate layers, objects,
// things between that layer and city and overpass"; `sources/overpass`): the bank under the deck painted in its shadow, the low wall, the telephone pole, and between the first shop, the overpass and the old highways a
// MIDDLE GROUND, each thing at its own distance and so its own size, foot and pace: MIDG [piece, road place of its left end, distance, metres wide]. Held only with the shops (shopPics).
const UP_AT = {"flats":[2,1190,320,457,[0,0,0,0],700],"garage":[326,1190,500,312,[0,0,0,0],1440],"restaurant":[830,1190,420,234,[0,0,0,0],1150],"gate":[1254,1190,150,105,[0,0,0,0],800],"gable":[830,1428,420,221,[0,0,0,0],1790],"bumps":[1254,1300,96,38,[0,0,0,0],636],"coon1":[326,1506,96,104,[0,0,0,0],430],"coon2":[425,1506,96,104,[0,0,0,0],430],"coon3":[524,1506,96,104,[0,0,0,0],430],"coon4":[623,1506,96,104,[0,0,0,0],430],"coon5":[722,1506,96,104,[0,0,0,0],430],"coon6":[1254,1344,96,104,[0,0,0,0],430],"bank":[2,2,1422,202,[0,10,0,0],5384],"fence":[2,206,1270,151,[20,30,20,16],2700],"wall":[2,356,1000,83,[0,0,0,0],3600],"pipes":[1010,356,300,95,[60,20,130,6],400],"workshop":[2,472,724,250,[0,8,0,6],1200],"trailer":[732,472,620,233,[6,0,6,0],840],"brick2":[2,740,486,272,[0,6,0,0],1120],"yard":[500,740,800,217,[0,0,0,0],1920],"pole":[1358,206,64,978,[0,60,0,0],140]}, UPT = {}, MIDG = [['brick2', 1470, 3700, 13], ['workshop', -650, 2700, 14], ['restaurant', 1440, 2640, 9], ['trailer', -470, 2300, 10.5], ['gate', 452, 1962, 3.5], ['fence', -190, 1950, 24, 0, .3405], ['fence', 1400, 1950, 24, .3405, 1], ['pipes', 120, 1640, 4]];      /* build 940: on both sides of the side street, the tin fence open where it goes through (the last two: which part of the painting) */
async function upPics() { const [cool, warm, side] = await Promise.all(['up-things.webp', 'up-things-w.webp', 'st-side4.webp'].map(n => loadKept(n))); if (!shopPics.on || streetPics.off) return; Object.assign(UPT, { cool, warm: warm || cool, side }); }
function upFree() { for (const k in HAZED) delete HAZED[k]; for (const k in UPT) { if (UPT[k] && UPT[k].close) UPT[k].close(); delete UPT[k]; } BUMPS = null; }
function upPart(c, n, u0, v0, u1, v1, x, y, w, h, wx = x) { if (!UPT.cool || w <= 0 || h <= 0) return false; const [sx, sy, sw, sh] = UP_AT[n], wm = warm(clamp(wx / VW)), ga = c.globalAlpha; for (const [im, al] of [[UPT.cool, 1], [UPT.warm, wm]]) if (al > .01) { const q = im.width / UPT.cool.width; c.globalAlpha = ga * al; c.drawImage(im, (sx + u0 * sw) * q, (sy + v0 * sh) * q, (u1 - u0) * sw * q, (v1 - v0) * sh * q, x, y, w, h); } c.globalAlpha = ga; return true; }
// THE PILE OF PIPES (build 944, owner: "The pile of pipes may need 3d model to look good"): ten real round pipes, 4 m long and 45 cm through, four, three, two and one, on two baulks of timber with a chock before each: every one a solid at its own distance, its
// length seen square on, its open mouth (the one toward the horizon point) a true round in perspective with its wall and the dark inside; the sides are the old painting's own four pipes. Do not bring back the flat picture, whose mouths stayed the same from everywhere.
const PIPE = { r: 17, L: 300, up: 11, tex: [[45, 70, 910, 91], [80, 49, 940, 68], [110, 29, 980, 47], [140, 11, 1010, 27]] };
function pipePile(c, a, z, cam, hz) {
  const { r, L, up, tex } = PIPE, zF = z + r, wm = warm(clamp(gx(a + L / 2, z, cam) / VW)), tone = (C, k) => css(mix(mix(mix(C, hz, .16), [9, 11, 18], k), [255, 236, 200], wm * .06)), fill = (C, pts) => { c.fillStyle = C; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); }, P = (q, zz, h) => [gx(q, zz, cam), gy(zz, h)], zB = zF + 7 * r;
  const box = (a0, a1, z0, z1, h1, C) => { const right = gx(a1, z0, cam) < gv(), e = right ? a1 : a0; fill(tone(C, .1), [P(a0, z0, h1), P(a1, z0, h1), P(a1, z1, h1), P(a0, z1, h1)]); if (right || gx(a0, z0, cam) > gv()) fill(tone(C, .5), [P(e, z0, 0), P(e, z0, h1), P(e, z1, h1), P(e, z1, 0)]); fill(tone(C, .34), [P(a0, z0, 0), P(a1, z0, 0), P(a1, z0, h1), P(a0, z0, h1)]); };
  { const g = c.createLinearGradient(0, gy(zB), 0, gy(z) + 5); g.addColorStop(0, 'rgba(7,9,15,.5)'); g.addColorStop(.8, 'rgba(7,9,15,.55)'); g.addColorStop(1, 'rgba(7,9,15,0)'); fill(g, [P(a - 4, zB, 0), P(a + L + 4, zB, 0), P(a + L + 8, z - 26, 0), P(a - 8, z - 26, 0)]); }
  const B = [a + 44, a + L - 62]; for (const b of B) box(b, b + 17, z - 22, zB, up, [74, 72, 70]);
  const all = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) all.push([zF + j * r + i * 2 * r, up + r + j * r * 1.732, j, i]); all.sort((p, q) => q[0] - p[0] || p[1] - q[1]);
  for (const [zc, h, j, i] of all) { const s = Math.sin(j * 7.1 + i * 3.7), a0 = a + s * 2.5, a1 = a + L + Math.sin(j * 5.3 + i * 9.1) * 2.5, ph = Math.atan2(h - 140, zc), dl = Math.asin(r / Math.hypot(h - 140, zc)), y0 = HORIZON - Math.tan(ph + dl) * GD, y1 = HORIZON - Math.tan(ph - dl) * GD, zt = zc - r * .5, x0 = gx(a0, zt, cam), x1 = gx(a1, zt, cam), ring = (q, R) => Array.from({ length: 26 }, (_, n) => { const t = n / 26 * 6.2832; return P(q, zc + R * Math.cos(t), h + R * Math.sin(t)); });
    if (x1 < -30 || x0 > VW + 30) continue; const back = i > 0 ? .3 : 0; for (const q of [a0, a1]) fill(tone([58, 66, 76], .3 + back), ring(q, r));
    const [u0, v0, u1, v1] = tex[j], hh = y1 - y0; if (i === 0) { upPart(c, 'pipes', u0 / 1200, v0 / 95, u1 / 1200, v1 / 95, x0, y0, x1 - x0, hh, x0 + (x1 - x0) / 2); } else { c.fillStyle = tone([58, 66, 76], .4); c.fillRect(x0, y0, x1 - x0, hh); }
    { const g = c.createLinearGradient(0, y0, 0, y1); for (const [t, C] of [[0, 'rgba(8,10,16,.42)'], [.1, 'rgba(176,190,210,.10)'], [.26, 'rgba(176,190,210,.17)'], [.5, 'rgba(8,10,16,0)'], [.8, 'rgba(8,10,16,.36)'], [1, 'rgba(8,10,16,.62)']]) g.addColorStop(t, C); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, hh); }
    const right = gx(a1, zc, cam) < gv() - 1, left = gx(a0, zc, cam) > gv() + 1; if (right || left) { const e = right ? a1 : a0; fill(tone([104, 114, 126], .34 - j * .04 + i * .05), ring(e, r)); c.save(); const m = ring(e, r * .84); c.beginPath(); m.forEach((p, n) => n ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.clip(); const g = c.createLinearGradient(0, y0 + hh * .1, 0, y1 - hh * .06); g.addColorStop(0, 'rgb(7,9,14)'); g.addColorStop(.62, 'rgb(12,15,22)'); g.addColorStop(1, tone([78, 88, 102], .42)); c.fillStyle = g; c.fill(); c.restore(); c.strokeStyle = 'rgba(9,11,17,.5)'; c.lineWidth = .5; c.beginPath(); ring(e, r).forEach((p, n) => n ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.stroke(); } }      /* its mouth: the cut edge, the dark, and the floor of it lit a little way in */
  for (const b of B) box(b + 1, b + 16, z - 16, z + 3, up + 11, [74, 72, 70]); }
// A WALL OR A GATE RUNNING AWAY FROM US ALONG THE SIDE STREET (build 946): a painting stood on the line a, from z0 back to z1, h high, laid a strip at a time to the one vanishing point; mw: how many metres of it the painting is wide
function deepSide(c, n, a, z0, z1, h, cam, mw, hz, al, im) {
  const x0 = gx(a, z0, cam), x1 = gx(a, z1, cam), N = Math.ceil(Math.abs(x1 - x0) * DPR / 3), [, , sw, sh] = UP_AT[n]; if (N < 1 || Math.max(x0, x1) < -2 || Math.min(x0, x1) > VW + 2) return; const ia = 1 / z0, ib = 1 / z1;
  for (let i = 0; i < N; i++) { const za = 1 / lerp(ia, ib, i / N), zb = 1 / lerp(ia, ib, (i + 1) / N), xa = gx(a, za, cam), xb = gx(a, zb, cam), zm = (za + zb) / 2, y = gy(zm, h), u0 = ((za - z0) / 75 / mw) % 1, u1 = Math.min(1, u0 + (zb - za) / 75 / mw), l = Math.min(xa, xb) - .1, ww = Math.abs(xb - xa) + .3, hh = gy(zm) - y; if (im) c.drawImage(im, u0 * im.width, 0, Math.max(.5, (u1 - u0) * im.width), im.height, l, y, ww, hh); else upPart(c, n, u0, 0, u1, 1, l, y, ww, hh, x0); }
  if (n === 'gate') return; c.fillStyle = css(mix([9, 11, 20], hz, al), .3); c.beginPath(); c.moveTo(x0, gy(z0, h)); c.lineTo(x1, gy(z1, h)); c.lineTo(x1, gy(z1)); c.lineTo(x0, gy(z0)); c.closePath(); c.fill(); }      /* the side away from the dawn */
let BUMPS = null; function sideBumps(cam) {      /* the bumpy paving at each end of the crossing, flat on the walk behind the kerbstone (build 946) */
  if (levelNo() !== 1 || CS.yard || !UPT.cool || !ROW[0]) return; const q = sideX(), c = ctx; if (gx(q.r1 + 100, 985, cam) < 0 || gx(q.r0 - 100, 985, cam) > VW) return; if (!BUMPS) { const [sx, sy, sw, sh] = UP_AT.bumps; BUMPS = mk(sh * 2, sw * 2); const g = BUMPS.getContext('2d'); g.translate(sh * 2, 0); g.rotate(Math.PI / 2); g.drawImage(UPT.cool, sx, sy, sw, sh, 0, 0, sw * 2, sh * 2); }
  const y0 = gy(1140), y1 = gy(1012), st = 1 / Math.min(DPR, 2), ga = c.globalAlpha; c.globalAlpha = .62; for (const [a0, a1] of [[q.r1 + 20, q.r1 + 68], [q.r0 - 68, q.r0 - 20]]) for (let y = y0; y < y1; y += st) { const z = 126000 / (y + st / 2 - HORIZON), v = (1140 - z) / 128, xa = gx(a0, z, cam), xb = gx(a1, z, cam); if (xb > 0 && xa < VW && v >= 0 && v < 1) c.drawImage(BUMPS, 0, v * BUMPS.height, BUMPS.width, Math.max(.5, BUMPS.height * st / (y1 - y0)), xa, y, xb - xa, st + .1); } c.globalAlpha = ga; }
function midGround(cam) { const b4 = ROW[0]; if (!UPT.cool || !b4 || levelNo() !== 1) return; const c = ctx, LE = Math.min(VW, b4.x - cam * LEVELS.home.par + 4); if (LE <= 0) return; c.save(); c.beginPath(); c.rect(0, -400, LE, 1400); c.clip();
  const wm = warm(clamp(LE / VW / 2)), hz = mix(PAL.hazeC, PAL.hazeW, wm), l = layerCol(.86), near = mix(l[0], l[1], wm), Y0 = 330, Y1 = LEVELS.home.base + 4; { const g = c.createLinearGradient(0, Y0 - 8, 0, Y1); g.addColorStop(0, css(mix(near, hz, .62), 0)); g.addColorStop(.12, css(mix(near, hz, .56))); g.addColorStop(.5, css(mix(near, hz, .3))); g.addColorStop(1, css(mix(near, hz, .1))); c.fillStyle = g; c.fillRect(0, Y0 - 8, LE, Y1 - Y0 + 8); }
  for (let y = Y0 + 8; y < Y1; y += 2) { const z = 126000 / (y + 1 - HORIZON), tw = 900 * GD / z, d = z / 75 / 11 % 2, v = d > 1 ? 2 - d : d, i0 = Math.floor((gv() + cam + (0 - gv()) * z / GD) / 900); c.globalAlpha = .75 * smooth(4200, 1500, z); for (let i = i0; ; i++) { const x = gx(i * 900, z, cam); if (x > LE) break; upPart(c, 'yard', 0, Math.min(.985, v), 1, Math.min(1, v + .014), x, y, tw + .5, 2.1, LE / 2); } }      /* the wet yard, laid flat to the horizon point */
  c.globalAlpha = 1; sideStreet(cam, 'far'); let dz = 1e9; for (const [n, a, z, m, u0 = 0, u1 = 1] of [...MIDG, ['', 0, 0, 0]]) { if (z < dz) { deepGround(cam, z, dz, LE, near, hz); dz = z; } if (!n) break; if (n === 'gate') { deepSide(c, 'gate', a, z, z + m * 75, 184, cam, m, hz, .04); continue; } if (n === 'trailer') air(c, 900, 2600, 24, 1.6, .42, cam, 1); const [, , sw, sh, pad, bw] = UP_AT[n], k = m * 75 * GD / z / bw, q = sw / (bw + pad[0] + pad[2]), x = gx(a, z, cam) - pad[0] * k, w = (bw + pad[0] + pad[2]) * k, h = sh / q * k, y = gy(z) + pad[3] * k - h; if (u1 < 1 || u0) { const wp = w * (u1 - u0); if (x > LE || x + wp < 0) continue; const g = c.createLinearGradient(0, gy(z) - 6, 0, gy(z) + 17); g.addColorStop(0, 'rgba(12,15,23,0)'); g.addColorStop(.3, 'rgba(12,15,23,.4)'); g.addColorStop(1, 'rgba(12,15,23,0)'); c.fillStyle = g; c.fillRect(x, gy(z) - 6, wp, 23); upPart(c, n, u0, 0, u1, 1, x, y, wp, h, x + wp / 2); continue; } if (x > LE || x + w < 0) continue;
    { const xa = gx(a, z, cam), W = m * 75 * GD / z, r = 9 * GD / z * 2; const g = c.createLinearGradient(0, gy(z) - r * .3, 0, gy(z) + r); g.addColorStop(0, 'rgba(12,15,23,0)'); g.addColorStop(.3, 'rgba(12,15,23,.4)'); g.addColorStop(1, 'rgba(12,15,23,0)'); c.fillStyle = g; c.fillRect(xa, gy(z) - r * .3, W, r * 1.3); }      /* its weight on the ground */
    if (n === 'brick2' || n === 'workshop' || n === 'restaurant') { const xa = gx(a, z, cam), xb = xa + m * 75 * GD / z, H = (h - (pad[3] + 9) * k) * z / GD; if (xa > gv()) deepSide(c, 'gable', a, z, z + 640, H, cam, 9.6, hz, .12); else if (xb < gv()) deepSide(c, 'gable', a + m * 75, z, z + 640, H, cam, 9.6, hz, .12); }
    if (n === 'trailer') { const xa = gx(a, z, cam), W = m * 75 * GD / z, u = 1.25 * 75 * GD / z, g = c.createLinearGradient(0, gy(z) - u, 0, gy(z)); g.addColorStop(0, 'rgba(26,32,44,.86)'); g.addColorStop(1, 'rgba(26,32,44,.5)'); c.fillStyle = g; c.fillRect(xa + W * .012, gy(z) - u, W * .976, u); }      /* the dark under it */
    if (n === 'pipes') { pipePile(c, a, z, cam, hz); continue; } upPart(c, n, 0, 0, 1, 1, x, y, w, h, x + w / 2); }
  { const b = b4.x - cam * LEVELS.home.par, K = 1154 / BSTREET, X1 = gv() + (b - gv()) * K, ya = LEVELS.home.base + 4, yb = HORIZON + (ya - HORIZON) * K; if (b > gv()) for (let i = 0; i < 9; i++) { const d = 46 * (1 - i / 9) ** 1.5; c.fillStyle = 'rgba(6,8,14,.085)'; c.beginPath(); c.moveTo(b, ya); c.lineTo(b - d, ya); c.lineTo(X1 - d * K, yb); c.lineTo(X1, yb - 1); c.closePath(); c.fill(); } }      /* the first shop's wall, dark along its foot on the wet ground */
  c.restore(); }
const BSTREET = 1570, ALLEY = 160, ALLEY_AT = { b4: [['pud1', .5, 1290], ['cart', .76, 1382], ['pud2', .4, 1470]], c1: [['dump', .045, 1300], ['pud2', .5, 1240]], b2: [['pud2', .45, 1260], ['cart', .1, 1420]], c2: [['cartb', .16, 1330], ['pud3', .55, 1420]] };      /* mostly empty: puddles and Seattle's wheeled carts, 3D models (build 915, owner: "a more updated garbage can like they'd have in seattle"; do not bring back the old steel can) (garbage cans and puddles only (owner: "Alleys can be most empty", "Garbage cans are ok"), and in the open lot a dumpster, a 3D model (owner: "Dumpster not can", "Give it 3d"); do not bring back the parked car (build 908), tanks, fans, fences or carts in them */
function gaps(cam) { const p = LEVELS.home.par, k = p * HOUSE_K, A = ROW.map(it => [it.key, it.x - cam * p, it.x - cam * p + rowMeta(it.key).w * k]); { const x = doorX(cam) - (HOUSE_META.door[0] + HOUSE_META.door[2] / 2) * LEVELS.home.k * HOUSE_K; A.push(['h', x, x + HOUSE_META.w * k]); } A.sort((a, b) => a[1] - b[1]); return A.slice(0, -1).map((a, i) => [a[0], a[2], A[i + 1][1]]).filter(g => g[2] - g[1] > 40 && g[2] > -4 && g[1] < VW + 4); }
function alleyGround(cam) { gkRender(cam); const c = ctx, y0 = BACK_Y - 5, y1 = LEVELS.home.base + 4; for (const [, x0, x1] of gaps(cam)) { const a = Math.max(0, x0 - 2), b = Math.min(VW, x1 + 2); if (b <= a) continue; const wm = warm((a + b) / 2 / VW), l = layerCol(.93), near = mix(l[0], l[1], wm), hz = mix(PAL.hazeC, PAL.hazeW, wm), g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, css(mix(near, hz, .55))); g.addColorStop(.5, css(mix(near, hz, .22))); g.addColorStop(1, css(near)); c.fillStyle = g; c.fillRect(a, y0, b - a, y1 - y0);
    if (GK.on) { const k = GK.k, go = c.globalCompositeOperation; c.globalCompositeOperation = 'overlay'; c.drawImage(GK.cv, a * k, (y0 - GK.y0) * k, (b - a) * k, (y1 - y0) * k, a, y0, b - a, y1 - y0); c.globalCompositeOperation = go; } } }
// THE BINS OPEN (build 946; owner: "Can we make trash can open when we click it to reveal raccoon (to scale)"; "Need a few images for quick animation"): a touch on an alley's wheeled bin and its lid swings up on its hinge (loader3d.js, seven positions). In the
// first one, beside the bicycle shop, a raccoon lives (sources/side-street, six pictures, true to size: its head 20 cm in its fur, the bin 1.05 m): its eyes over the rim, up with its paws on it, its head to one side, a crust, a bite, and down; the lid falls.
// COON: [from this tick, picture]. COON_H: how high each stands over the rim, of its cell. The other bins are empty.
const COON = [[24, 1], [60, 2], [98, 6], [142, 3], [170, 5], [182, 3], [196, 5], [208, 3], [222, 1], [250, 4], [262, 0]], COON_H = [0, .34, .74, .85, .235, .83, .71], COON_END = 276, BIN_END = 84;
function binDraw(c, n, key, a, z, cam, wm, g0, g1) {
  const id = 'bin-' + key, t = pkAge(id), has = key === 'b4', E = has ? COON_END : BIN_END, up = t >= E + 14 ? 0 : t < 18 ? 1 - (1 - t / 18) ** 3 : t < E ? 1 : 1 - ((t - E) / 14) ** 2, st = Math.round(up * 6); ld3Draw(c, a, z, cam, wm, mix(PAL.hazeC, PAL.hazeW, wm), .16, st ? n + st : n);
  const zr = z - 25.5, M = 75 * GD / zr, xl = gx(a, zr, cam), yr = gy(zr, 75); if (xl + M * .3 > g0 && xl + M * .3 < g1) pkBox(id, 'bin', xl, gy(zr, 82), xl + .6 * M, gy(zr), { pri: 1, has });
  if (!has || t >= E || t < COON[0][0] || !UPT.cool) return; let i = 0; while (i + 1 < COON.length && t >= COON[i + 1][0]) i++; const p = COON[i][1], q = i ? COON[i - 1][1] : 0, e = clamp((t - COON[i][0]) / 9), pic = p || q, h = .33 * M, w2 = .303 * M, dy = (COON_H[pic] - lerp(COON_H[q], COON_H[p], e * e * (3 - 2 * e))) * h, x = xl + .3 * M - w2 / 2;
  c.save(); if (dy > .2 || pic === 1 || pic === 4) { c.beginPath(); c.rect(x - 9, yr - 2 * h, w2 + 18, 2 * h); c.clip(); } upPart(c, 'coon' + pic, 0, 0, 1, 1, x, yr - h * 420 / 468 + dy, w2, h, x); c.restore(); }
function alleyThings(cam) { const c = ctx; for (const [key, g0, g1] of gaps(cam)) { const L = ALLEY_AT[key]; if (!L) continue; c.save(); c.beginPath(); c.rect(g0, -400, g1 - g0, 1400); c.clip();
    if (g1 - g0 < 250) { const g = c.createLinearGradient(0, 230, 0, LEVELS.home.base + 4); g.addColorStop(0, 'rgba(7,9,16,0)'); g.addColorStop(.6, 'rgba(7,9,16,.2)'); g.addColorStop(1, 'rgba(7,9,16,.32)'); c.fillStyle = g; c.fillRect(g0, 230, g1 - g0, LEVELS.home.base - 226); }      /* a narrow alley is dark */
    for (const [n, u, z] of [...L].sort((a, b) => b[2] - a[2])) { const x = gv() + (g0 + u * (g1 - g0) - gv()) * 1154 / z, y = HORIZON + 126000 / z, k = .95 * GD / z, al = 1 - smooth(1500, 2600, z) * .55; if (n.startsWith('pud')) { c.save(); c.translate(x, y); c.scale(1, 1.1); pt(c, n, -110 * k, 0, k, .7 * al, x); c.restore(); continue; }
      if (n.startsWith('cart')) { binDraw(c, n, key, (g0 + u * (g1 - g0) - gv()) / .78 + gv() + cam, z, cam, warm(clamp(x / VW)), g0, g1); continue; }
      if (n === 'dump') { const wm = warm(clamp(x / VW)); ld3Draw(c, (g0 + u * (g1 - g0) - gv()) / .78 + gv() + cam, z, cam, wm, mix(PAL.hazeC, PAL.hazeW, wm), .16, n); continue; }      /* true 3D models (loader3d.js) */
      { const r = 35 * k; c.save(); c.translate(x + 20 * k, y); c.scale(r, r * .16); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(5,7,12,${.6 * al})`); g.addColorStop(1, 'rgba(5,7,12,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
      c.globalAlpha = al; thing(c, 'bin', x, y + 3 * k, k); c.globalAlpha = 1; }
    c.restore(); } }
const BACK_P = .3, BACK_M = .34, /* build 903 (owner: "Did you get vanishing point right?"): the far row was the size of buildings some 17 m further back but stood at the near shops' foot and slid at .66; now its size, its foot (BACK_Y) and its pace all belong to one distance, 2647 (20 m behind the shops), and its feet are in the fog */ BACK_Z = 2647, BACK_Y = 347.6, BACK_DEPTH = .2, BACK_DETAIL = .22, BROW = [];      // build 228 (owner: "the secondary layer slides along in a weird way"): drawn at the size of p .34 but moving at .66, close to the near row's .78, since it stands on the same ground
/* (build 845: painted too, st-back-*.webp) */
function bakeBack() {
  BROW.length = 0; BROW.ws = BACKS.map(b => b[0]); BROW.hs = BACKS.map(b => b[1]); const R = rng(4242);
  let a = lineUp(1500, BACK_M); const end = lineUp(5750, BACK_M);      // its left end always hidden behind the near row (never over the underpass's embankment), clear of the port
  for (let i = 0; a < end; i++) { const n = (i * 3 + (R() < .3 ? 1 : 0)) % BACKS.length, w = BROW.ws[n]; BROW.push({ n, x: a, flip: R() < .5 }); a += w * BACK_P + (R() < .45 ? 4 + R() * 10 : 40 + R() * 90); }      // some fronts side by side, then sky between
}
// THE BUILDINGS ARE SOLID (build 902, owner: "Stairs look better now , we gotta now make simple 3d model for buildings"): each front has the two side walls of its building behind it, running to the street's one
// vanishing point, so in an open lot, over a lower neighbour and at the ends of the row its side comes into sight, turns and closes as he passes. The wall is one flat painting (assets/st-side.webp,
// sources/buildings/make-side.py) in each building's own colour; the side toward the far light (its right) is the paler, the other in shade. sideWall: ex the corner on the screen, at the front's distance z0;
// back to z1; yt and yf its top and foot at z0; u the metres one picture is wide.
const BACK_TOP = [.05, .045, .055, .06], SIDE_C = {"mid-brick2":[[86,92,106],[158,136,108]],"mid-workshop":[[74,80,94],[146,122,94]],"b4":[[40,45,55],[92,71,51]],"h":[[43,47,56],[96,76,55]],"c1":[[45,51,62],[88,72,54]],"b2":[[42,49,60],[101,86,64]],"c2":[[41,48,60],[98,78,57]],"b3":[[39,44,55],[82,67,51]],"c3":[[47,54,65],[101,86,63]],"b1":[[45,51,61],[107,82,57]],"back-0":[[84,95,109],[158,134,103]],"back-1":[[88,100,114],[169,145,110]],"back-2":[[84,95,109],[155,133,102]],"back-3":[[80,91,106],[148,126,98]]}, SIDES = {};
function sidePic(key) { if (SIDES[key]) return SIDES[key]; const im = CT.side; if (!im) return null; const one = v => { const n = mk(128, 256), q = n.getContext('2d'); q.drawImage(im, 0, 0, 128, 256); q.globalCompositeOperation = 'multiply'; q.fillStyle = css(v.map(t => Math.min(255, t * 1.72))); q.fillRect(0, 0, 128, 256); return n; }; return SIDES[key] = SIDE_C[key].map(one); }
function sideWall(c, key, ex, z0, z1, yt, yf, wm, haze = 0) {
  const vx = gv(); if (Math.abs(ex - vx) < 2) return; const X = z => vx + (ex - vx) * z0 / z, Y = (v, z) => HORIZON + (v - HORIZON) * z0 / z, xb = X(z1); if (Math.max(ex, xb) < -4 || Math.min(ex, xb) > VW + 4) return; const own = key === 'b4' && UPT.side, T = own ? [own, own] : sidePic(key); if (!T) return; const TW = own ? own.width / 2 : 128, TH = own ? own.height : 256, MW = own ? (z1 - z0) / 75 + .01 : 7.6;      /* build 925: the first shop's side is a painting of its own, whole */
  const left = ex > vx, d = left ? -1 : 1, px = Math.abs(xb - ex), h0 = yf - yt, top = own ? 0 : 1 - Math.min(1, h0 * z0 / GD / 75 / 7.6), path = () => { c.beginPath(); c.moveTo(ex, yt); c.lineTo(xb, Y(yt, z1)); c.lineTo(xb, Y(yf, z1)); c.lineTo(ex, yf); c.closePath(); }; c.save(); path(); c.clip();      /* clipped to its true outline: its top and foot run smooth */
  const fd = u => 1 - .1 * u, slope = Math.max(Math.abs(Y(yt, z1) - yt), Math.abs(Y(yf, z1) - yf)) / px, stop = Math.max(4, Math.min(12, Math.round(1.6 / Math.max(.05, slope)))),      /* build 1023: as wide as the slope allows */ E = ex * DPR, n = Math.ceil(px * DPR / stop), ga = c.globalAlpha;      /* build 905 (owner: "make edge of buildings not go so deep and have a street back there"): a building a few metres deep, with a true back corner; the air only thickens toward it. Its strips meet on whole pixels, so no seam shows */
  for (let i = 0; i < n; i++) { const p0 = Math.round(E + d * i * stop) / DPR, p1 = Math.round(E + d * Math.min((i + 1) * stop, px * DPR)) / DPR, u = (Math.abs((p0 + p1) / 2 - ex)) / px, a0 = fd(u); if (a0 < .01) break; const za = (ex - vx) * z0 / (p0 - vx), zc = (ex - vx) * z0 / (p1 - vx), zm = (za + zc) / 2, s0 = (Math.max(0, za - z0) / 75 / MW % 1) * TW, sw = Math.max(.5, Math.min(TW - s0, (zc - za) / 75 / MW * TW)), ym = Math.abs(Y(yt, za) - Y(yt, zc)) / 2 + .3, a = Y(yt, zm) - ym, b = Y(yf, zm) + ym, l = Math.min(p0, p1), w = Math.abs(p1 - p0); if (l > VW || l + w < 0) continue; const ch = (b - a) * .026 / (1 - top); if (w <= 0) continue;
    for (const [k, al] of [[0, 1], [1, wm]]) if (al > .01) { c.globalAlpha = ga * a0 * al; const o = own && k ? TW : 0; c.drawImage(T[k], o + s0, 0, sw, TH / 64, l, a, w, ch); c.drawImage(T[k], o + s0, TH * .026 + top * TH * .974, sw, (1 - top) * TH * .974, l, a + ch, w, b - a - ch); } }
  c.globalAlpha = ga; const hz = mix(PAL.hazeC, PAL.hazeW, wm), lay = (rgb, al0, al1) => { const g = c.createLinearGradient(ex, 0, xb, 0); for (let i = 0; i <= 8; i++) { const u = i / 8; g.addColorStop(u, css(rgb, fd(u) * lerp(al0, al1, u))); } c.fillStyle = g; c.fill(); };
  { const q = h0 * .026 / Math.max(.05, 1 - top); c.beginPath(); c.moveTo(ex, yt + q - .2); c.lineTo(xb, Y(yt + q - .2, z1)); c.lineTo(xb, Y(yt + q + 1.5, z1)); c.lineTo(ex, yt + q + 1.5); c.closePath(); lay([8, 8, 14], .62, .4); }      /* the shadow under its coping stone */
  path(); lay([9, 11, 20], left ? .42 : .16, left ? .3 : .1); path(); lay(hz, haze, haze + .26); c.restore(); if (UPT.side && RELIEF[key]) sideRelief(c, UPT.side, ex, z0, z1, yt, yf, wm, hz, key); }
// WHAT STANDS OUT FROM THE FIRST SHOP'S SIDE, AND WHAT LIES BACK IN IT (build 942, owner: "Side of building could use a little 3d work"): the painting gave the wall its brick, but it was flat as paper. Now, worked out in the round to the one vanishing
// point: the two bricked-up windows lie a hand's width back (the far jamb and the head seen), their stone sills stand out, the front's cornice comes round, the concrete foot steps out with a ledge, and the drainpipe is a round pipe clear of the wall on its brackets,
// its shadow beside it. Every part is cut from the wall's own painting. u, v: places on the painting (690 by 900); o: how far out from the wall (75 a metre; less than 0: back in it).
// EVERY SIDE THAT SHOWS (build 948, owner: "3d ify sides of building when relevant and if not to much memory"): the other shops' sides take the same parts, their brick and stone cut from the first shop's painting and their cornice from their own front, so nothing more is
// held. RELIEF: win: bricked-up windows [metres back from the front, to, metres up, to]; pipe: the drainpipe's metres back (0: none). The first shop's lie where its painting has them.
const RELIEF = { b4: { win: [], pipe: 4.92 }, h: { win: [], pipe: 0 }, c1: { win: [[2.1, 3.15, 1.35, 2.95]], pipe: 4.9 }, b2: { win: [[1.35, 2.35, 1.3, 3.05], [3.2, 4.2, 4.35, 6.05]], pipe: 4.95 }, c2: { win: [[1.3, 2.25, 4.4, 6.05], [3.3, 4.25, 4.4, 6.05]], pipe: 4.95 }, b3: { win: [[2.6, 3.6, 1.35, 3.1]], pipe: 4.9 }, b1: { win: [[1.4, 2.4, 4.5, 6.2]], pipe: 4.9 }, c3: { win: [], pipe: 2.95 } };
function sideRelief(c, own, ex, z0, z1, yt, yf, wm, hz, key) { const RL = RELIEF[key], first = key === 'b4', DM = (z1 - z0) / 75, HM = (yf - yt) * z0 / GD / 75, um = m => m / DM * 690, vm = m => 900 * (1 - m / HM), WINS = first ? [[368, 492, 166, 397, 354, 503, 0], [118, 241, 482, 713, 104, 253, 0]] : RL.win.map(([a, b, lo, hi], i) => [um(a), um(b), vm(hi), vm(lo), um(a - .11), um(b + .11), i % 2 + 1]), TF = 900 * .53 / HM, V0 = 900 - TF - 1;      /* the foot stands .53 m high */
  const vx = gv(), left = ex > vx, s = left ? -1 : 1, kk = GD / z0, U = u => z0 + u / 690 * (z1 - z0), X = (u, o) => vx + (ex + s * o * kk - vx) * z0 / U(u), Y = (v, u) => HORIZON + (yt + (yf - yt) * v / 900 - HORIZON) * z0 / U(u), TW = own.width / 2, q = TW / 690, qv = own.height / 900, D = left ? .36 : .33, ga = c.globalAlpha;      /* (toward the dawn too it stands in the alley's own dusk: build 948, its pipe and sills had shone) */
  if (Math.abs(X(690, 0) - ex) < 14) return; const shade = (rgb, d = 0) => css(mix(mix(rgb, hz, .1), [9, 11, 20], clamp(D + d))), stone = mix([74, 92, 100], [140, 134, 112], wm), brick = mix([72, 62, 72], [118, 96, 76], wm), pipe = mix([58, 82, 98], [118, 116, 104], wm), P = (u, v, o) => [X(u, o), Y(v, u)];
  const fill = (C, ...p) => { c.fillStyle = C; c.beginPath(); p.forEach((a, i) => i ? c.lineTo(...P(...a)) : c.moveTo(...P(...a))); c.closePath(); c.fill(); }, tex = (u0, u1, v0, v1, o, t0 = v0, t1 = v1, dk = .04, s0 = u0, s1 = u1) => { c.save(); c.beginPath(); [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].forEach(([u, v], i) => i ? c.lineTo(...P(u, v, o)) : c.moveTo(...P(u, v, o))); c.closePath(); c.clip(); const n = Math.max(1, Math.ceil(Math.abs(X(u1, o) - X(u0, o)) * DPR / 5)); for (const [off, al] of [[0, 1], [TW, wm]]) if (al > .01) { c.globalAlpha = ga * al; for (let i = 0; i < n; i++) { const a = lerp(u0, u1, i / n), b = lerp(u0, u1, (i + 1) / n), m = (a + b) / 2, xa = X(a, o), xb = X(b, o); if (Math.min(xa, xb) > VW || Math.max(xa, xb) < 0) continue; const e = Math.abs(Y(v0, a) - Y(v0, b)) + Math.abs(Y(v1, a) - Y(v1, b)) + .4; c.drawImage(own, off + (s0 + (a - u0) / (u1 - u0) * (s1 - s0)) * q, t0 * qv, Math.max(.5, (s1 - s0) / n * q), (t1 - t0) * qv, Math.min(xa, xb) - .15, Y(v0, m) - e, Math.abs(xb - xa) + .3, Y(v1, m) - Y(v0, m) + 2 * e); } } c.globalAlpha = ga; c.restore(); fill(`rgba(9,11,20,${D + dk})`, [u0, v0, o], [u1, v0, o], [u1, v1, o], [u0, v1, o]); };
  c.save();
  { const M = rowMeta(key), F = NB[key] || M.pic || {}, im = [F.cool, F.warm], VP = v => (v - yt) * 900 / (yf - yt), t0 = yt - (key[0] === 'c' && key !== 'c2' ? 7.7 : 11.97), v0 = VP(t0), v1 = VP(t0 + 9.4), v2 = VP(t0 + 15.6), o = 5.4;
    fill('rgba(6,7,12,.4)', [0, v2 - 2, 0], [690, v2 - 2, 0], [690, v2 + 26, 0], [0, v2 + 26, 0]); fill(shade(stone, .4), [0, v2, 0], [690, v2, 0], [690, v1, o], [0, v1, o]); fill(shade(stone, .12), [0, v0, o], [690, v0, o], [690, v1, o], [0, v1, o]);
    if (im[0] && im[0].width) { const iq = im[0].height / M.h, ix = im[0].width, iy = (M.solid - 12.1 + 6.1) * iq, n = Math.ceil(Math.abs(X(690, o) - X(0, o)) * DPR / 5); c.save(); c.beginPath(); [[0, v0, o], [690, v0, o], [690, v1, o], [690, v2, 0], [0, v2, 0], [0, v1, o]].forEach((a, i) => i ? c.lineTo(...P(...a)) : c.moveTo(...P(...a))); c.closePath(); c.clip(); for (const [m, al] of [[im[0], 1], [im[1], wm]]) if (m && m.width && al > .01) { c.globalAlpha = ga * al; for (let i = 0; i < n; i++) { const u = 690 * i / n, w = 690 * (i + 1) / n, xa = X(u, o), xb = X(w, o); if (Math.min(xa, xb) > VW + 6 || Math.max(xa, xb) < -6) continue; const md = (u + w) / 2, e = Math.abs(Y(v0, u) - Y(v0, w)) / 2 + .3, ya = Y(v0, md) - e, yb = Y(v2, md) + e; const mq = m.width / ix; c.drawImage(m, (.12 + u / 690 * .74) * ix * mq, iy * mq, Math.max(.5, .74 / n * ix * mq), 19.7 * iq * mq, Math.min(xa, xb) - 1, ya, Math.abs(xb - xa) + (i ? 1.2 : 5), yb - ya); } } c.globalAlpha = ga; c.restore();
      fill(`rgba(9,11,20,${D * .55})`, [0, v0, o], [690, v0, o], [690, v1, o], [0, v1, o]); fill(`rgba(9,11,20,${D * .55 + .2})`, [0, v1, o], [690, v1, o], [690, v2, 0], [0, v2, 0]); } }      /* build 942 (owner: "Top of building corner needs cohesion"): the front's own cornice goes on round the corner, at its height, with its shape and its stone: its face, and the moulding drawing in beneath it; do not bring back a coping of another kind lower down */
  tex(0, 690, V0, 899, 7, 836, 899, first ? .04 : .12); fill(shade(stone, first ? -.12 : .04), [0, V0, 0], [690, V0, 0], [690, V0, 7], [0, V0, 7]); fill(shade(stone, .02), [0, V0, 0], [0, V0, 7], [0, 899, 7], [0, 899, 0]); fill('rgba(6,7,12,.22)', [0, V0 - 10, 0], [690, V0 - 10, 0], [690, V0, 0], [0, V0, 0]);      /* the foot, its ledge and its end */
  if (RL.pipe) { const u = um(RL.pipe), r = 5.5, o = 15, xm = X(u, o), kz = kk * z0 / U(u), rr = r * kz, y0 = Y(22, u), y1 = Y(900 - TF * .5, u), BR = first ? [70, 315, 542, 802] : [.93, .64, .36, .12].map(q => 900 * (1 - q)); fill('rgba(6,7,12,.4)', [u + 14, 22, 0], [Math.min(690, u + 56), 22, 0], [Math.min(690, u + 56), V0, 0], [u + 14, V0, 0]); fill('rgba(6,7,12,.3)', [u - 16, 22, 0], [u + 18, 22, 0], [u + 18, V0, 0], [u - 16, V0, 0]);
    for (const v of BR) { const y = Y(v, u), xw = X(u, 0); c.fillStyle = shade(pipe, .3); c.fillRect(Math.min(xm, xw), y - 1, Math.abs(xw - xm), 2); }
    const g = c.createLinearGradient(xm - rr, 0, xm + rr, 0); [[0, .3], [.3, .02], [.62, -.16], [.82, 0], [1, .3]].forEach(([t, d]) => g.addColorStop(left ? t : 1 - t, shade(pipe, d))); c.fillStyle = g; c.fillRect(xm - rr, y0, rr * 2, y1 - y0); for (const v of BR) { const y = Y(v, u); c.fillRect(xm - rr - .9, y - 2.2, rr * 2 + 1.8, 4.4); c.fillStyle = 'rgba(6,7,12,.4)'; c.fillRect(xm - rr - .9, y + 2.2, rr * 2 + 1.8, 1); c.fillStyle = g; }
    fill(shade(pipe, .12), [u - 26, 16, 23], [u + 26, 16, 23], [u + 18, 58, 22], [u - 18, 58, 22]); fill(shade(pipe, -.06), [u - 26, 16, 0], [u - 26, 16, 23], [u - 18, 58, 22], [u - 18, 58, 4]); fill(shade(pipe, -.2), [u - 28, 13, 24], [u + 28, 13, 24], [u + 28, 19, 24], [u - 28, 19, 24]); fill(shade(pipe, -.24), [u - 28, 13, 0], [u - 28, 13, 24], [u - 28, 19, 24], [u - 28, 19, 0]);      /* the rain box under the eaves that it hangs from */
    c.fillStyle = g; c.beginPath(); c.moveTo(xm - rr, y1 - 4); c.quadraticCurveTo(xm - rr, y1 + 3, xm - rr + s * 3, y1 + 5); c.lineTo(xm + rr + s * 3, y1 + 7); c.quadraticCurveTo(xm + rr, y1 + 4, xm + rr, y1 - 4); c.closePath(); c.fill(); }      /* the drainpipe on its brackets, turned out at its foot */
  for (const [a, b, v0, v1, sa, sb, ti] of WINS) { const N = -13; c.save(); c.beginPath(); [[a, v0], [b, v0], [b, v1], [a, v1]].forEach(([u, v], i) => i ? c.lineTo(...P(u, v, 0)) : c.moveTo(...P(u, v, 0))); c.closePath(); c.clip(); fill(shade(brick, .3), [a - 20, v0 - 20, 0], [b + 20, v0 - 20, 0], [b + 20, v1 + 20, 0], [a - 20, v1 + 20, 0]); if (ti) tex(a, b, v0, v1, N, ti > 1 ? 172 : 488, ti > 1 ? 392 : 708, .16, ti > 1 ? 372 : 122, ti > 1 ? 488 : 237); else tex(a, b, v0, v1, N);
      fill('rgba(6,7,12,.34)', [a, v0, N], [b, v0, N], [b, v0 + 46, N], [a, v0 + 30, N]); fill(shade(brick, .1), [b, v0, 0], [b, v0, N], [b, v1, N], [b, v1, 0]); fill(shade(brick, .42), [a, v0, 0], [b, v0, 0], [b, v0, N], [a, v0, N]); c.restore();      /* back in the wall: the bricked panel under the head's shadow, the far jamb toward us, the head from below */
    const o = 11, h = 24, low = Y(v1 + h, sa) < HORIZON; fill('rgba(6,7,12,.38)', [sa + 6, v1 + h, 0], [sb + 6, v1 + h, 0], [sb + 6, v1 + h + 22, 0], [sa + 10, v1 + h + 22, 0]); if (low) fill(shade(stone, .36), [sa, v1 + h, 0], [sb, v1 + h, 0], [sb, v1 + h, o], [sa, v1 + h, o]); else fill(shade(stone, -.2), [sa, v1, 0], [sb, v1, 0], [sb, v1, o], [sa, v1, o]); fill(shade(stone, .04), [sa, v1, o], [sb, v1, o], [sb, v1 + h, o], [sa, v1 + h, o]); fill(shade(stone, -.1), [sa, v1, 0], [sa, v1, o], [sa, v1 + h, o], [sa, v1 + h, 0]); }      /* the sill: its shadow, underside or top, face, and end toward us */
  c.restore(); }
const nearWarm = v => warm(v) * lerp(.35, 1, smooth(5000, 9000, G.cam));      /* build 957: the near walls take the dawn's gold only toward the port: with the haze off them it was a muddy khaki in the blue street */
function rowSides(cam) { if (!ptIn() || !CT.side) return; const p = LEVELS.home.par, k = p * HOUSE_K, yf = LEVELS.home.base + 3, all = ROW.map(it => [it.key, it.x - cam * p, it.flip]); if (HOUSE) all.push(['h', doorX(cam) - (HOUSE_META.door[0] + HOUSE_META.door[2] / 2) * LEVELS.home.k * HOUSE_K, false]);
  { const B = all.map(([key, x]) => { const M = rowMeta(key); return [x, x + M.w * k, yf - (M.h - M.solid) * k + 3]; }).sort((a, b) => a[0] - b[0]), c = ctx; for (let i = 0; i < B.length - 1; i++) { const g0 = B[i][1] - 2, g1 = B[i + 1][0] + 2, t = Math.max(B[i][2], B[i + 1][2]); if (g1 - g0 < 4.5 || g1 - g0 > 44 || g1 < 0 || g0 > VW) continue; const l = layerCol(.98); c.fillStyle = css(mix(mix(l[0], l[1], warm(g0 / VW)), [10, 13, 22], .45)); c.fillRect(g0, t, g1 - g0, yf - t); } }      /* build 907: a gap too narrow to be an alley is only dark, no fog shows through it */
  for (const [key, x] of all) { const M = rowMeta(key), w = M.w * k, yt = yf - (M.h - M.solid) * k + 3; if (x > VW + 300 || x + w < -300) continue; const wm = nearWarm((x + w / 2) / VW), z1 = key === 'c3' ? 1420 : BSTREET;
    if (x > gv()) sideWall(c0(), key, x + 1, 1154, z1, yt, yf, wm); else if (x + w < gv()) sideWall(c0(), key, x + w - 1, 1154, z1, yt, yf, wm); } }
const c0 = () => ctx;
// THE AIR (build 920, owner: "let's rethink how we want mist /fog implemented in level - right now it reads as bands and not always feeling right locationally", then "Build fog and light"): the mist had been flat strips at one
// height of the SCREEN, laid across near walls and far streets alike, and haze painted into the foot of every shop. Now distance decides: a far thing is paler by its own layer, a near wall is clear; and mist lies only where it
// would, in soft uneven patches, each at a PLACE and a DISTANCE (AIR: road place, distance, width in metres, height in metres, strength), drifting slowly at that place's own pace. Do not bring back a strip of mist across the
// picture, or mist over a shop's face. airPuff: three soft clouds, made once from round breaths of white, cool and warm.
const AIR = { bank: [[120, 1150, 9, 1.5, .5], [470, 1130, 10, 1.7, .55], [860, 1150, 9, 1.4, .42]],      /* build 957: low and thin before the bank's wall, behind the people, so the two of them stand clear of it */
  deck: [[-500, 3000, 26, 2.2, .4], [420, 3400, 30, 2.6, .42], [1300, 2800, 24, 2.2, .45]],
  yard: [[6900, 2500, 22, 2, .4], [7700, 1700, 15, 1, .3], [8300, 3600, 34, 3, .55], [8700, 2100, 18, 1.3, .34], [9400, 4400, 38, 3.4, .55], [9750, 1900, 17, 1.1, .32], [10500, 3000, 30, 2.4, .5], [11300, 4200, 36, 3, .5]] };
let PUFF = null; function airPuff() { if (PUFF) return PUFF; const R = rng(77); return PUFF = [0, 1, 2].map(() => { const m = mk(256, 72), c = m.getContext('2d'); for (let i = 0; i < 26; i++) { const u = R(), x = 34 + u * 188, y = 56 - Math.pow(R(), 1.6) * 34 * Math.sin(Math.PI * (.12 + .76 * u)), r = 13 + R() * 21 * Math.sin(Math.PI * (.1 + .8 * u)); c.save(); c.translate(x, y); c.scale(Math.min(r * 1.5, x - 1, 255 - x), Math.min(r * .62, y - 1, 71 - y)); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(255,255,255,${.16 + R() * .14})`); g.addColorStop(.5, 'rgba(255,255,255,.08)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } return [tinted(m, PAL.hazeC.map(v => v * .9)), tinted(m, PAL.hazeW)]; }); }
function air(c, a, z, wm_, hm, al, cam, i) {      /* one patch: a its place on the road, z its distance */
  const k = 75 * GD / z, w = wm_ * k * 1.5, h = hm * k * 1.7, x = gx(a, z, cam) + Math.sin(G.t / 900 + i * 2.1) * wm_ * k * .22, y = gy(z) + h * .16; if (x + w / 2 < 0 || x - w / 2 > VW) return; const P2 = airPuff()[i % 3], wm = warm(clamp(x / VW)), ga = c.globalAlpha, br = .86 + .14 * Math.sin(G.t / 700 + i * 1.7); for (const [im, q] of [[P2[0], 1 - wm], [P2[1], wm * .8]]) if (q > .02) { c.globalAlpha = Math.min(1, ga * al * q * br * 1.5); c.drawImage(im, x - w / 2, y - h, w, h); } c.globalAlpha = ga; }
function airAt(name, cam, z0 = 0, z1 = 1e9) { if (levelNo() !== 1) return; AIR[name].forEach((q, i) => { if (q[1] >= z0 && q[1] < z1) air(ctx, q[0], q[1], q[2], q[3], q[4], cam, i); }); }
// THE LIT WINDOWS LIGHT THE PAVEMENT (build 920): each lays a warm patch from the wall's foot out to the kerb, widening as it comes, in the ground's own perspective; GLOWS: [middle, half its width, how lit], as drawn a moment ago
let GLOWS = []; function windowGlow() { if (levelNo() !== 1 || CS.yard) return; const c = ctx; c.save(); c.globalCompositeOperation = 'screen'; for (const [x, w, u] of GLOWS) { if (x < -160 || x > VW + 160) continue; const y0 = gy(1150), y1 = gy(KERB.z), g = c.createLinearGradient(0, y0, 0, y1 + 16), q = u * lerp(1, .55, warm(clamp(x / VW))); g.addColorStop(0, `rgba(214,138,66,${.34 * q})`); g.addColorStop(.55, `rgba(190,116,54,${.17 * q})`); g.addColorStop(1, 'rgba(170,100,46,0)'); c.fillStyle = g; for (const e of [0, .16, .32]) { const s0 = w * (1 - e * .7), s1 = w * (1.5 - e); c.globalAlpha = .42; c.beginPath(); c.moveTo(x - s0, y0); c.lineTo(x + s0, y0); c.lineTo(x + (x - gv()) * .18 + s1, y1 + 16); c.lineTo(x + (x - gv()) * .18 - s1, y1 + 16); c.fill(); } } c.restore(); }
// EVERY FIGURE'S SHADOW, FROM ONE LIGHT (build 920, owner: "where does light come from and how would that help us make realistic shadows for figures in game"): the dawn, low and pale past the right edge, seen through rain. So: a
// tight dark touch under the feet; a soft faint shadow lying to the LEFT, a little toward us, longer and clearer as he nears the wall; the wet ground's dim reflection; by a lit window a warm-side shadow falling toward us.
// SIL: his own shape, small, so its edges are soft. figGround is called by drawFrame (index.html) instead of the plain dark patch, in Level 1 only
const SIL = document.createElement('canvas'), dawnAt = x => clamp(.22 + .55 * smooth(3000, 10000, G.cam) + .5 * warm(clamp(x / VW)));
function figGround(im, meta, x, y, face, alpha, w, h, K) {
  const c = ctx, W = Math.max(6, Math.ceil(w / 5)), H = Math.max(10, Math.ceil(h / 5)), q = SIL.getContext('2d'), under = x > UP.sx0 && x < UP.sx1 ? .45 : 1, d = dawnAt(x) * under, fy = y + FEET_SINK; if (SIL.width !== W || SIL.height !== H) { SIL.width = W; SIL.height = H; } const shape = (g) => { q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); q.drawImage(im, 0, 0, W, H); q.globalCompositeOperation = 'source-in'; q.fillStyle = g; q.fillRect(0, 0, W, H); }, put = (sx, sy, dx, al) => { c.save(); c.translate(x, fy - 4); c.transform(face * sx, 0, dx / h, sy, 0, 0); c.globalAlpha = al * alpha; c.drawImage(SIL, -meta.ax * K, -meta.ground * K, w, h); c.restore(); };
  { const g = q.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(5,7,13,0)'); g.addColorStop(.35, 'rgba(5,7,13,.35)'); g.addColorStop(1, 'rgba(5,7,13,1)'); shape(g); }
  put(1, -.075 - .035 * d, h * (.6 + .75 * d), .46 + .45 * d);      /* away from the dawn */
  let near = 0; for (const [gx0, gw, u] of GLOWS) near = Math.max(near, u * smooth(gw + 70, gw * .6, Math.abs(gx0 - x))); if (near > .02) put(1.1, -.2, (x - gv()) * -.12, .5 * near);      /* away from a lit window, toward us */
  { const g = q.createLinearGradient(0, 0, 0, H); g.addColorStop(.45, 'rgba(8,11,18,0)'); g.addColorStop(1, 'rgba(8,11,18,1)'); shape(g); put(.96, -.42, 0, .42); }      /* the wet ground's reflection */
  const F = feetOf(im), g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(3,5,10,.94)'); g.addColorStop(.55, 'rgba(3,5,10,.68)'); g.addColorStop(1, 'rgba(4,6,11,0)'); c.fillStyle = g;      /* build 1031 (owner: "The shadows on figures feet look funny... make shoes look bigger"): only a thin touch under each sole, inside its length and a little away from the dawn; the wide black oval past toe and heel read as shoe: do not bring back */
  for (const [u, hw, v, on] of F) { const X = x + face * (u * im.width - meta.ax) * K, Y = fy + (v * im.height - meta.ground) * K - .3, rx = Math.max(2, hw * w) * 1.1; c.save(); c.translate(X - rx * .1, Y); c.scale(rx, clamp(rx * .19 / 3.2) * 3.2); c.globalAlpha = alpha * Math.sqrt(on); c.fillRect(-1, -1, 2, 2); c.restore(); } }
// WHERE EACH FOOT IS (build 931, owner: "back foot of all the figures doesn't have shadow"): one patch lay under the middle of him, so the back foot of a stride or a stance stood outside it. Each picture is measured once: along its foot,
// how low it comes, split where that jumps; each sole is [its middle, half its width, its height, all as shares of the picture, how near the ground]; a foot lifted in the stride has little or none.
const FEET = new WeakMap(), FTC = document.createElement('canvas'); function feetOf(im) {
  let F = FEET.get(im); if (F) return F; F = []; const W = 96, H = Math.max(16, Math.round(W * im.height / im.width)), q = FTC.getContext('2d', { willReadFrequently: true }); if (FTC.width !== W || FTC.height !== H) { FTC.width = W; FTC.height = H; } else q.clearRect(0, 0, W, H); q.drawImage(im, 0, 0, W, H); const d = q.getImageData(0, 0, W, H).data, low = []; let y0 = H, y1 = 0;
  for (let x = 0; x < W; x++) { let l = -1; for (let y = H - 1; y >= 0; y--) if (d[(y * W + x) * 4 + 3] > 110) { l = y; break; } low.push(l); if (l > y1) y1 = l; } for (let y = 0; y < H && y0 === H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 110) { y0 = y; break; }
  const fh = Math.max(8, y1 - y0), lim = y1 - fh * .1; let a = -1; const end = b => { if (a < 0) return; const n = b - a, L = Math.max(...low.slice(a, b)), up = (y1 - L) / fh; if (n >= 2) F.push([(a + b) / 2 / W, n / 2 / W, (L + 1) / H, clamp(1.15 - up / .075)]); a = -1; };
  for (let x = 0; x <= W; x++) { const l = x < W ? low[x] : -1; if (l < lim) end(x); else if (a < 0) a = x; else if (Math.abs(l - low[x - 1]) > fh * .022) { end(x); a = x; } } FEET.set(im, F); return F; }
const EDGE = document.createElement('canvas');
// EACH PERSON'S PAINT IS MIXED ONCE A PICTURE (build 1023): the scratch picture was resized and painted eight times over for everyone in sight, every frame, which an iPhone does slowly; yet a bystander changes only twelve times a second. FIGS keeps the last few, each used again until
// its picture, its size, its light (in steps too small to see) or its side changes. Level 1 only.
const FIGS = []; let FIG_N = 0; const FIG_ID = new WeakMap(); function figSlot(im, W, H, key) { for (let i = FIGS.length; i--;) if (FIGS[i].t < G.t - 60 || FIGS[i].t > G.t) { FIGS[i].el.width = FIGS[i].el.height = 0; FIGS.splice(i, 1); } let id = FIG_ID.get(im); if (!id) FIG_ID.set(im, id = ++FIG_N); key = id + key; let s = FIGS.find(q => q.key === key); if (s) { s.t = G.t; return [s.el, true]; } s = FIGS.filter(q => q.W === W && q.H === H && q.t < G.t - 1).sort((a, b) => a.t - b.t)[0]; if (!s && FIGS.length < 12) FIGS.push(s = { el: document.createElement('canvas') }); if (!s) s = FIGS.sort((a, b) => a.t - b.t)[0]; if (s.W !== W || s.H !== H) { s.el.width = s.W = W; s.el.height = s.H = H; } s.key = key; s.t = G.t; return [s.el, false]; }
function figsFree() { for (const s of FIGS) s.el.width = s.el.height = 0; FIGS.length = 0; }
function figRim(c, im, W, H, face, x) {      /* the dawn's thin pale edge on the side that faces it: his shape less the same shape moved a hair */
  const e = EDGE.getContext('2d'), s = Math.max(1.5, 1.5 * DPR) * (face < 0 ? -1 : 1), d = x > UP.sx0 && x < UP.sx1 ? Math.max(.5, dawnAt(x) * 1.6) : dawnAt(x);      /* build 931: under the dark deck the open sky ahead draws his edge, or he is lost against the bank */ if (EDGE.width < W) EDGE.width = W; if (EDGE.height < H) EDGE.height = H; e.globalCompositeOperation = 'source-over'; e.clearRect(0, 0, W, H); e.drawImage(im, 0, 0, W, H); e.globalCompositeOperation = 'destination-out'; e.drawImage(im, -s, 0, W, H); e.drawImage(im, -s, s * s * .12, W, H); e.globalCompositeOperation = 'source-in'; const g = e.createLinearGradient(0, 0, 0, H), C = mix([176, 192, 214], [250, 226, 178], warm(clamp(x / VW))); g.addColorStop(0, css(C, .2 * d + .03)); g.addColorStop(.5, css(C, .15 * d + .02)); g.addColorStop(1, css(C, .03 * d));      /* build 984 (owner: "do figures have white edge to them on purpose?"): a third of what it was; a hard white line cut them out like paper: do not bring back */ e.fillStyle = g; e.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; c.drawImage(EDGE, 0, 0); }
// THE WET ROAD'S GLEAM (build 920): the pale sky caught here and there in the wet by the gutter: small, faint, broken, each at its own place, never one stripe along the kerb (tried: it read as a band; do not bring back)
const GLEAM = Array.from({ length: 74 }, (_, i) => { const r = n => { const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); }; return [-900 + i * 178 + r(1) * 150, 24 + r(2) * 62, 6 + r(3) * r(3) * 40, .07 + r(4) * .13, 1.5 + r(5) * 1.7]; });
function roadGleam(c, cam) { for (const [a, rx, dy, al, ry] of GLEAM) { const y = GY + dy, z = 126000 * 1.07 / (y - HORIZON), x = gx(a, z, cam); if (x + rx < 0 || x - rx > VW || (x > UP.sx0 && x < UP.sx1)) continue; const C = mix([150, 166, 190], [226, 200, 152], warm(clamp(x / VW))); c.save(); c.translate(x, y); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, css(C, al)); g.addColorStop(.5, css(C, al * .5)); g.addColorStop(1, css(C, 0)); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } }
// THE FOG BETWEEN THE ROWS (build 903): one soft bank of it lying on the ground behind the shops, over the far row's feet; it thins upward to nothing well under the low roofs, so it has no edge of its own, and
// the shops' fronts cover its two ends.
function rowFog(cam) { const c = ctx, L = gaps(cam); L.forEach(([key, x0, x1], n) => { c.save(); c.beginPath(); c.rect(x0, -400, x1 - x0, 1400); c.clip(); const wide = (x1 - x0) / 58, at = (u, z) => gv() + cam + (x0 + u * (x1 - x0) - gv()) / .78; [[.3, 2560, 1.5, 2.6, .62], [.8, 2300, 1.2, 1.7, .5], [.15, 1720, .9, 1.1, .34]].forEach(([u, z, ww, hm, al], i) => { const a = gv() + cam + (x0 + u * (x1 - x0) - gv()) * z / GD; air(c, a, z, Math.max(5, wide * ww), hm, al, cam, i + n); }); c.restore(); }); }      /* build 920: patches lying in the alleys and the open lot, where it was one bank from end to end */
// THE FAR ROW'S WINDOWS OPEN TOO (build 994, owner: "is it too much to ask for touchable windows in next layer back, maybe just very little detail on those but painted nonetheless"): the buildings across the back street have their own windows (BWIN: each
// painting's size, then every window's place in it, home windows first, then its shop windows from BWIN[3] on). Touched, the lamp comes on and the blind goes up on a small painted room, laid to the same vanishing point, with now and then somebody in it, half way
// back; touched again it goes down. Only what is not hidden by the near houses can be touched. Build 1000 (owner: "a sheet of new interiors for that second row", "can be smaller since farther
// away"): twenty small painted rooms of their own (FAR, assets/st-far.webp, sources/rooms-far: [x, y, w, h, where its subject is]), twelve homes and eight shops. Build 1002: PAINTED IN THE STREET'S OWN PERSPECTIVE (owner: "we need vanishing point lines to guide perspective and redo paint"; make-guide2.py):
// upstairs seen from below, ceilings and undersides, no floor and no table top; the shops flat. Only three of the twenty have somebody in them, each at a thing: behind her plants, his bench, his boat ("lessen people and have them in more natural places in room").
const FAR = {"cradle":[1,1,108,172,0.5],"carpenter":[111,1,108,172,0.5],"desk":[221,1,108,172,0.5],"jars":[331,1,108,172,0.5],"loaves":[441,1,108,172,0.5],"crutches":[551,1,108,172,0.5],"basin":[661,1,108,172,0.5],"table":[771,1,108,172,0.5],"prayer":[881,1,108,172,0.5],"linen":[991,1,108,172,0.5],"stove":[1101,1,108,172,0.5],"wind":[1211,1,108,172,0.5],"farm":[1,175,250,172,0.5],"clinic":[253,175,250,172,0.5],"bank":[505,175,250,172,0.5],"church":[757,175,250,172,0.5],"water":[1009,175,250,172,0.5],"signs":[1,349,250,172,0.5],"fishing":[253,349,250,172,0.5],"phones":[505,349,250,172,0.5],"burial":[757,349,250,172,0.5],"lamps":[1009,349,250,172,0.5],"birds":[1,523,250,172,0.584]};
const FARW = {"slats":[1,697,62,128],"slatsS":[65,697,104,128],"paper":[171,697,62,128],"paperS":[235,697,104,128],"ochre":[341,697,62,128],"ochreS":[405,697,104,128],"red":[511,697,62,128],"redS":[575,697,104,128],"blue":[681,697,62,128],"blueS":[745,697,104,128],"pale":[851,697,62,128],"paleS":[915,697,104,128]},      /* THE LIT WINDOWS ARE PAINTED TOO (build 1006, owner: "Can 'lit' windows still have paint look to them - maybe several options"): the near row's painted blinds and curtains with a lamp behind them (sources/rooms-far/build.py). Build 1008 (owner: "Details seem too large for so far away , also continuity of type within building is important"): fine and soft, and ONE KIND TO A BUILDING, its homes and its shops ('S') alike */
  FKIND = ['slats', 'pale', 'paper', 'ochre', 'red', 'blue'], FROLL = { slats: 1, paper: 1 };      /* by the building's place in BROW; FROLL those that roll up, the rest part to the sides */
const BWIN = [[443, 668, [380, 240, 98].flatMap(y => [53, 158, 261, 364].map(x => [x, y, 37, 77])).concat([[30, 562, 132, 83], [240, 562, 87, 83], [343, 562, 80, 83]]), 12], [396, 526, [238, 97].flatMap(y => [60, 118, 241, 301].map(x => [x, y, 38, 78])).concat([[24, 421, 118, 82], [224, 421, 151, 82]]), 8], [412, 353, [33, 91, 160, 218, 289, 346].map(x => [x, 66, 40, 77]).concat([[25, 250, 92, 81], [135, 250, 90, 81], [308, 250, 84, 81]]), 6], [228, 353, [[49, 66, 37, 74], [146, 66, 38, 74], [126, 250, 81, 81]], 2]], BWS = {},
  BROOM = { '0_12': 'farm', '0_13': 'clinic', '2_6': 'bank', '2_7': 'church', '2_8': 'water', '3_8': 'signs', '3_9': 'fishing', '4_13': 'phones', '4_14': 'burial', '5_13': 'lamps', '5_14': 'birds',
    '0_3': 'cradle', '0_5': 'carpenter', '0_10': 'desk', '2_2': 'jars', '2_4': 'loaves', '3_1': 'crutches', '3_2': 'basin', '3_4': 'table', '3_7': 'prayer', '4_7': 'linen', '5_4': 'stove', '5_10': 'wind' };      /* THE FAR ROW TELLS THE STORY OF CHRIST, quietly, in the order he walks (build 1015, owner: "All the windows in far building should have story of Christ - farm store (birth) , then clinic (pediatric), bank (wise men), then a church (temple), then water purifying place (baptism) , a sign store (miracles) , fishing shop (discipleship), phone store (talking with God), burial /mortuary shop (death), lamp store (new life) , bird store (Holy Spirit as dove)"): the eleven shops at street level in the order they come into view (through a narrow alley he sees a far building's RIGHT end first; across the open lot he reads left to right: the bank, the temple, the water, the signs, the fishing shop), and over them homes that echo them: the cradle, the carpenter, the boy's books; the six water jars, the loaves and two fish; the crutches left, the basin and towel, the long table, the prayer; the linen folded; breakfast on the coals, the wind. Nobody says so. Each room belongs to ONE window ("No repetition right?"), by its building in BROW and its place in BWIN (a mirrored building's windows run the other way). Every other window only lights up at a touch, its blind down. */
function backHid(cam) { const p = LEVELS.home.par, k = p * HOUSE_K, yf = LEVELS.home.base + 3, L = ROW.map(it => [it.key, it.x - cam * p]); L.push(['h', doorX(cam) - (HOUSE_META.door[0] + HOUSE_META.door[2] / 2) * LEVELS.home.k * HOUSE_K]); const r0 = ROW[0], r1 = ROW[ROW.length - 1], ends = r0 ? [[-1e5, r0.x - cam * p + 3, -1e5], [r1.x - cam * p + rowMeta(r1.key).w * k - 3, 1e5, -1e5]] : []; return L.map(([key, x]) => { const M = rowMeta(key), w = M.w * k, q = 1154 / BSTREET, f = v => gv() + (v - gv()) * q; return [Math.min(x, f(x)), Math.max(x + w, f(x + w)), yf - (M.h - M.solid) * k]; }).concat(ends); }      /* what the near houses and their sides cover: [from, to, down from here] */
function backWins(cam, it, i, x, y, w, h, wm, hid) {
  const [iw, ih, W, ns] = BWIN[it.n], sx = w / iw, sy = h / ih, c = ctx, T = CT.frooms; if (!T) return;
  W.forEach(([px, py, pw, ph], j) => { const ww = pw * sx, hh = ph * sy, x0 = it.flip ? x + w - px * sx - ww : x + px * sx, y0 = y + py * sy, xc = x0 + ww / 2; if (x0 > VW || x0 + ww < 0) return; const id = 'bw' + i + '_' + j, st = BWS[id], shop = j >= ns, room = BROOM[i + '_' + j], base = 0;      /* build 1017 (owner: "windows should be grey before you click (no indication you can click)"): no lamp behind the cloth until a touch; a far window looks like any other. The faint lamp of builds 1005 to 1015: do not bring back */
   
    const o = !room ? 0 : st ? st.on ? smooth(0, 46, G.t - st.t) : 1 - smooth(0, 40, G.t - st.t) : 0, lit = st ? st.on ? smooth(0, 10, G.t - st.t) : Math.max(room ? o : 1 - smooth(0, 20, G.t - st.t), base) : base;
    if (!hid.some(b => xc > b[0] - 2 && xc < b[1] + 2 && y0 + hh * .6 > b[2])) pkBox(id, 'backwin', xc - Math.max(ww / 2, 13), y0 - 2, xc + Math.max(ww / 2, 13), y0 + hh + 2, { par: BACK_M });
    if (lit > .01) farBlind(c, x0, y0, ww, hh, o, lit, shop, FARW[FKIND[i % 6] + (shop ? 'S' : '')], !FROLL[FKIND[i % 6]], room);
    if (lit > .01) { c.fillStyle = `rgba(44,50,62,${(.8 * lit).toFixed(3)})`; if (shop) c.fillRect(xc - .5, y0, 1, hh); else c.fillRect(x0, y0 + hh * .49, ww, 1.1); } }); }      /* the sash's one rail, or the shop front's one post */
function farBlind(c, x0, y0, ww, hh, o, lit, shop, [ax, ay, aw, ah], side, room) {      /* a covering with the lamp behind it, and the room as it opens: o how far. A wide shop front has two, one to each side of its post */
  const T = CT.frooms, two = shop && ww > hh * 1.25, hz = css(mix(mix(PAL.hazeC, PAL.hazeW, warm((x0 + ww / 2) / VW)), [70, 74, 86], .5), .24); if (o > .01) farRoom(c, x0, y0, ww, hh, side ? 1 : o, shop, FAR[room]);
  if (lit > .35) { const cx = x0 + ww / 2, cy = y0 + hh / 2, R = Math.max(ww, hh) * 1.2, g = c.createRadialGradient(cx, cy, hh * .25, cx, cy, R), al = .09 * (lit - .35); g.addColorStop(0, `rgba(216,196,140,${al.toFixed(3)})`); g.addColorStop(1, 'rgba(216,196,140,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(cx - R, cy - R, 2 * R, 2 * R); c.globalCompositeOperation = 'source-over'; }      /* its breath in the mist, only once it is on */
  c.save(); c.beginPath(); c.rect(x0, y0, ww, hh); c.clip(); c.globalAlpha = lit * .88;
  if (side) { const k = 1 - .86 * o, h = ww / 2, put = (x, v, sx, sw) => { c.drawImage(T, sx, ay, sw, ah, x, y0, v, hh); c.fillStyle = hz; c.fillRect(x, y0, v, hh); }; if (two) { put(x0, h * k, ax, aw); put(x0 + ww - h * k, h * k, ax, aw); } else { put(x0, h * k, ax, aw / 2); put(x0 + ww - h * k, h * k, ax + aw / 2, aw / 2); } }
  else if (o < .99) { const v = hh * (1 - o), sv = ah * (1 - o); for (let i = 0; i < (two ? 2 : 1); i++) { const w = two ? ww / 2 : ww; c.drawImage(T, ax, ay + ah - sv, aw, sv, x0 + i * w, y0, w, v); } c.fillStyle = hz; c.fillRect(x0, y0, ww, v); }
  c.restore(); }
function farRoom(c, x0, y0, ww, hh, o, shop, [ax, ay, aw, ah, cx]) {      /* a room painted whole for its window: its subject in the middle, slid a little toward the vanishing point as a wall some way behind the glass is, never past its own edge */
  const T = CT.frooms, y1 = y0 + hh; if (!T) return; const H = 1.9 * 75 * GD / BACK_Z, W = H * aw / ah, wide = Math.max(0, (ww - W) / 2),      /* build 1005 (owner: "judge based on size of building"): every room at ONE scale, the building's own (its doors 2.0 m): a cell is 1.9 m high */
     l = wide ? x0 + wide : clamp(x0 + ww / 2 + (gv() - x0 - ww / 2) * .02 - cx * W, x0 + ww - W, x0), t = shop ? y1 - H : clamp(y0 + (hh - H) * .55 + (HORIZON - y0 - hh / 2) * .02, y1 - H, y0);
  c.save(); c.beginPath(); c.rect(x0, y1 - hh * o, ww, hh * o); c.clip(); if (wide) { c.drawImage(T, ax + 1, ay, 2, ah, x0, t, wide + 1, H); c.drawImage(T, ax + aw - 3, ay, 2, ah, l + W - 1, t, wide + 1, H); } c.drawImage(T, ax, ay, aw, ah, l, t, W, H); c.fillStyle = css(mix(mix(PAL.hazeC, PAL.hazeW, warm((x0 + ww / 2) / VW)), [70, 74, 86], .5), .2); c.fillRect(x0, y0, ww, hh); c.fillStyle = 'rgba(38,30,26,.8)'; c.fillRect(x0, y1 - hh * o - 1, ww, 1.4); c.restore(); }
function drawBackRow(cam) {
  if (!BROW.pics) return;
  const p = BACK_P, m = BACK_M, c = ctx; alleyGround(cam); const hp = LEVELS.home.par, HK = hp * HOUSE_K, r0 = ROW[0], r1 = ROW[ROW.length - 1]; if (!r0) return; const bx0 = r0.x - cam * hp + 3, bx1 = r1.x - cam * hp + rowMeta(r1.key).w * HK - 3; if (bx1 < 0 || bx0 > VW) return; c.save(); c.beginPath(); c.rect(bx0, -400, bx1 - bx0, 1400); c.clip();      /* only behind the shops, never over the highway's bank or the port */
  const hid = backHid(cam); for (const [bi, it] of BROW.entries()) {
    const B = BROW.pics[it.n]; if (!B) continue; const w = BROW.ws[it.n] * p, h = BROW.hs[it.n] * p, x = it.x - cam * m, y = BACK_Y - h; if (x > VW + 260 || x + w < -260) continue;
    const wm = warm((x + w / 2) / VW); { const e = w * .035, yt = y + h * BACK_TOP[it.n]; if (x + e > gv()) sideWall(c, 'back-' + it.n, x + e, BACK_Z, 3240, yt, BACK_Y, wm * (x > gv() ? .7 : 1), .12); else if (x + w - e < gv()) sideWall(c, 'back-' + it.n, x + w - e, BACK_Z, 3240, yt, BACK_Y, wm * (x > gv() ? .7 : 1), .12); }      /* build 902: these have sides too */
    c.save(); if (it.flip) { c.translate(x + w, 0); c.scale(-1, 1); } else c.translate(x, 0);
    c.drawImage(B.cool, 0, y, w, h); if (wm > .01) { c.globalAlpha = wm; c.drawImage(B.warm, 0, y, w, h); c.globalAlpha = 1; }
    c.restore(); backWins(cam, it, bi, x, y, w, h, wm, hid);
  }
  c.restore();
}
function buildRow() {
  const p = LEVELS.home.par, k = p * HOUSE_K, D = lineUp(HOME_X, p), left = D - (HOUSE_META.door[0] + HOUSE_META.door[2] / 2) * k, right = left + HOUSE_META.w * k;
  ROW.length = 0;
  ROW.gaps = [[right, right + 12]];      // the spaces between the houses
  ROW.push({ key: 'b4', x: left - ALLEY - NB_META.b4.w * k, flip: false });
  ROW.push({ key: 'c1', x: right + 12, flip: false });
  // THE NEIGHBOURS' DOORS (owner, build 72: "should we make neighbors smaller and put them in doorways of houses" ...
  // "let's build it that way"). A second group of cottages stands further down the street (the same two paintings, so
  // they must not share the picture with the first group's: mirrored and well apart). As he runs by, each door opens in
  // turn, lit like his own, with one neighbour in it: who = which neighbour, a = where on the road Christian is when he
  // is level with that door. [painting, mirrored?, neighbour, a]
  // Build 78 (owner: Obstinate and Pliable "should be lower and large or smaller and where they are (but maybe in
  // house?)"): they are now at the neighbours' size on the same level, Obstinate in a doorway of his own (a cottage of
  // the same painting as Christian's, mirrored; his own is far back up the street) and Pliable on the step outside it.
  // build 106: the neighbours stand 300 further on, so his family's words are done before theirs begin
  // build 114 (owner: "when pass pliable and obstinate i think their door doesn't look good and i don't like how pliable
  // just appears next to door (should he have his own house or window?)"): each has his own cottage and door now, opening
  // as Christian comes like the others: Obstinate in the long low cottage, Pliable in the tall one beside it (no longer a
  // copy of Christian's own cottage, and Pliable no longer pops up in the lane)
  for (const [key, flip, who, a] of [['b2', true, 'a', 4400 - (2 * ALLEY - 12) / .78], ['c2', true, 'b', 4740 - (ALLEY + 2) / .78], ['b3', false, 'c', 5250], ['b1', true, 'pli', 5655], ['c3', false, 'obs', 6191]]) {      /* build 892 (owner: "there need to be a better transition from shops to container yard - seems too abrupt"): the low shop comes last, so the street steps down, three floors, one floor, the wall, the fence, and the yard's cranes and the loader show over its roof first */
    const M = rowMeta(key), dc = (M.door[0] + M.door[2] / 2) * k;      // the door's middle, from the house's left
    ROW.push({ key, flip, who, a, x: lineUp(a, p) - (flip ? M.w * k - dc : dc), on: false, open: 0, f: -1 });
  }
  ROW.forEach((it, i) => { it.lit = rowMeta(it.key).wins.map(() => 0); it.lt = []; it.ct = [];      /* build 888 (owner: "darken shops too? less light elements unless you click and open"): every window dark till a touch lights it, every door shut till a touch opens it */ it.st = 1 + i % (WIN_STYLES - 1); });      // each house its own window style (his own is 0), no two alike (build 97)
  // build 51 (owner: "he'll pass an open window with TV lights flickering with news reporters"): the house at road 5250 has a TV left on in its
  // first shop window (room() style 10); the news plays as he runs past it (TV_RUN_A)
  const tvh = ROW.find(it => it.a === TV_RUN_A); if (tvh) { const M = rowMeta(tvh.key), up = M.wins.map((v, i) => [v, i]).filter(([v]) => v[1] <= M.h - 200), f1 = Math.max(...up.map(([v]) => v[1])), sh = M.wins.find(v => v[1] > M.h - 200) || [0];
    const pk = up.filter(([v]) => v[1] === f1).sort((p, q) => Math.abs(p[0][0] - sh[0]) - Math.abs(q[0][0] - sh[0]))[0]; tvh.tv = pk ? pk[1] : -1; if (tvh.tv >= 0) tvh.lit[tvh.tv] = 1; }      // build 151: in the window of the first floor up, over the shop window
}
// chimney smoke (a touch on a roof): soft pale puffs that swell, drift with the wind and fade
function drawSmoke(cam) {
  if (!G.smoke || !G.smoke.length) return;
  const c = ctx, p = LEVELS.home.par;
  for (const m of G.smoke) {
    if (m.t <= 0) continue; const x = m.x - cam * p; if (x < -80 || x > VW + 80) continue;
    const u = m.t / 320, r = (3 + 22 * Math.sqrt(u)) * m.s, a = .2 * Math.min(1, m.t / 20) * (1 - u) * (1 - u);
    const tone = mix(mix(PAL.hazeC, [226, 228, 232], .45), mix(PAL.hazeW, [240, 232, 214], .45), warm(x / VW)), g = c.createRadialGradient(x, m.y, 0, x, m.y, r);
    g.addColorStop(0, css(tone, a)); g.addColorStop(1, css(tone, 0)); c.fillStyle = g; c.fillRect(x - r, m.y - r, r * 2, r * 2);
  }
}
// UTILITY POLES (build 14; Queen Anne's streets): wooden poles along the kerb, a little nearer than the buildings, with two
// wires sagging between them. Each pole has a one-sided bracket with insulators, never a symmetric crossarm (it would read as a
// cross). Places on the road, clear of the doors. Drawn at the 'mid' level, after the buildings.
const POLES = [1700, 2560, 3200, 3860, 4570, 5060, 5560, 6080, 6560];
// THE POLES AT THEIR TRUE HEIGHT (build 920, owner: "are telephone poles tall enough"): they were 4.4 m; a street's wooden pole stands about 10.6 m, so it goes up out of the picture, its power wires with it (seen when the camera
// draws back), and what crosses the sky low down are the telephone and cable lines, slung about 6 m up. The painting's plain shaft is laid on again and again to reach (poleUp)
const POLE_H = 795, POLE_TEL = 452;
function poleUp(c, x, y, k, wx) { const [, , sw, sh, , bw] = UP_AT.pole, u = 530 * k, h = sh * u / (2080 + 0), w = sw * u / 2080 * (2140 / sh) , H0 = u * 2140 / 2080; if (!UPT.cool) return; let yb = y + 2 * k - H0 * .974 + 1.2 * k, flip = true; const v0 = .42, v1 = .66, n = (v1 - v0) * H0, X = x + 2 * k - w / 2; for (; yb > -OYD / DPR - 4 && y - yb < POLE_H * k; yb -= n - .8) { if (flip) { c.save(); c.translate(0, 2 * yb - n + 1.2); c.scale(1, -1); upPart(c, 'pole', 0, v0, 1, v1, X, yb - n, w, n, wx); c.restore(); } else upPart(c, 'pole', 0, v0, 1, v1, X, yb - n, w, n, wx); flip = !flip; } upPart(c, 'pole', 0, .026, 1, 1, X, y + 2 * k - H0 * .974, w, H0 * .974, wx); }
function drawPoles(cam) {
  const L = LEVELS.mid, p = L.par, k = L.k, c = ctx, top = levelNo() === 1 ? (POLE_H - 14) * k : 330 * k;
  const pts = POLES.map(a => [lineUp(a, p) - cam * p, L.base + 4]);
  if (pts[0][0] > VW + 60 || pts[pts.length - 1][0] < -60) return;
  const wm = warm(.5), dark = css(mix(layerCol(.95)[0], layerCol(.95)[1], wm));
  c.strokeStyle = dark; c.lineWidth = 1.1;
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1] = pts[i + 1]; if (x1 < -20 || x0 > VW + 20) continue;
    const sw = (pkSway('pw' + i, 110, .21) + .7 * pkSway('pp' + i, 110, .21) + .7 * pkSway('pp' + (i + 1), 110, .21)) * 9 * k;      /* build 661: a touch sets the wires swinging */
    pkBox('pw' + i, 'hum', x0 + 20 * k, y0 - POLE_TEL * k - 8 * k, x1 + 12 * k, y0 - (POLE_TEL - 24) * k + 48 * k);
    for (const [dy, sag, lw = 1.1] of [[top - 6 * k, 18 * k], [top - 26 * k, 24 * k], [POLE_TEL * k, 15 * k, 1.9], [(POLE_TEL - 24) * k, 19 * k]]) { c.lineWidth = lw; c.beginPath(); c.moveTo(x0 + 16 * k, y0 - dy); c.quadraticCurveTo((x0 + x1) / 2 + 8 * k, y0 - dy + sag * 2 + sw * (dy > (POLE_TEL - 10) * k ? 1 : .8), x1 + 16 * k, y0 - dy); c.stroke(); } }
  c.fillStyle = dark;
  for (const [i, [x, y]] of pts.entries()) { if (x < -40 || x > VW + 40) continue;
    pkBox('pp' + i, 'hum', x - 7 * k, y - top - 10 * k, x + 21 * k, y);
    if (ptIn()) { c.save(); if (i % 3 !== 1) { c.beginPath(); c.rect(x - 4.6 * k, 0, 60 * k, VH); c.clip(); } poleUp(c, x, y, k, x); c.restore(); c.fillStyle = dark; for (const u of [POLE_TEL, POLE_TEL - 24]) { c.fillRect(x + 3 * k, y - u * k - 1.4 * k, 13 * k, 2.4 * k); c.fillRect(x + 14 * k, y - u * k - 3 * k, 4 * k, 6 * k); } continue; }      /* the transformer on every third only */
    c.beginPath(); c.moveTo(x - 4.5 * k, y); c.lineTo(x - 3 * k, y - top - 8 * k); c.lineTo(x + 3 * k, y - top - 8 * k); c.lineTo(x + 4.5 * k, y); c.fill();
    c.fillRect(x, y - top + 2 * k, 20 * k, 3 * k); c.fillRect(x, y - top + 22 * k, 20 * k, 3 * k); c.fillRect(x + 1, y - top + 2 * k, 2 * k, 24 * k);      // one-sided brackets
    for (const yy of [y - top - 2 * k, y - top + 18 * k]) c.fillRect(x + 14 * k, yy, 4 * k, 5 * k);      // insulators
    if (i % 3 === 1) { c.fillRect(x - 15 * k, y - top + 50 * k, 11 * k, 24 * k); c.fillRect(x - 6 * k, y - top + 58 * k, 4 * k, 2 * k); }      // a transformer on every third
  }
}
// THE PORT AND RAIL YARD (build 51; owner, of the fields between the street and the barricade: "field is too rural"; chose "Port and rail
// yard"). Seattle's industrial edge by the bay, from the town's edge (road 6600) to the barricade, in the layered look and by the one
// perspective rule (a thing at depth p stands on HORIZON + 140 p, is p as big and slides p as fast): far off, three container cranes
// standing still in the mist, two with their booms raised (a level boom across the legs could read as a cross: kept to one, and
// asymmetric, with its stays); nearer, stacked containers and a long warehouse; a string of freight wagons on the rails; a chain-link
// fence along the lane. Nothing lit, nothing moving: the power is spotty, the yard is stopped (the machines to come will stop too).
const PORT_A = 6700, PORT_B = 9800 + 960;      // build 209: the yard runs on to the barricade, a screen further
const portIn = a => smooth(PORT_A - 300, PORT_A + 200, a);
function portCol(d, x, haze = 0) { const c = layerCol(d), m = mix(c[0], c[1], warm(x / VW)); return haze ? mix(m, mix(PAL.hazeC, PAL.hazeW, warm(x / VW)), haze) : m; }
// BUILD 65 (owner, with photographs of a container port and rail yard: "to build more realistic world"): what the pictures taught, drawn
// in the same layered tones: ship-to-shore cranes (an A-frame portal with braced legs, the machinery house, the boom raised when idle or out
// over the water with a trolley and a container hanging on its spreader), one portal crane (a slewing house on a four-legged portal, its jib
// angled up, a container on the hook); containers in stacks of uneven height with corrugated ribs, top and bottom rails, corner castings and,
// on the stack's ends, the doors with their locking bars, each in a faded colour of its own (rust red, blue, yellow, teal, orange, white,
// maroon) held far back toward the layer's tone by the rain and the haze (colour is kept for grace: a breath of it only); a reach stacker
// parked with a container lifted on its mast; on the rails, flatcars carrying containers (two short or one long) and a tank car with its
// ladder, each on two bogies of two wheels. Nothing lit, nothing moving: the yard is stopped.
// EVERY THING IN THE PORT AT THE SIZE AND THE PACE OF ONE DISTANCE (build 909, owner: "all objects need correct size given vanishing pt: tank , train, cranes, other buildings"): a thing that slides at the pace p stands at
// 900 / p, its foot at 300 + 140 p, and a metre on it is 75 p units. The cranes (85 m with the boom up) and the far stacks at CRANE_P, the stacks and the shed at STACK_P, the train at TRAIN_P (it had been a quarter of its
// true size), and its track only from TRAIN_A on, past the yard he wanders in, and so far off (60 m) that it needs no 3D model: its side hardly shifts (owner: "we can put the train far enough away that we don't need 3d model") (owner: "don't put track in part of yard he wanders, just introduce them after on the right"). portA: a road place kept where it stood on the
// screen as he meets the two men (7850), at another pace.
const CRANE_P = .05, STACK_P = .16, TRAIN_P = .2, TRAIN_A = 10230, portA = (a, was, p) => 7850 + (a - 7850) * was / p;
const PORT = {
  cranes: [[7150, 1, .9], [8250, 0, 1], [9250, 1, .82]],      // ship-to-shore: [road place, boom raised?, size]
  portal: [10900, .85],      /* build 849: clear of the three, where its arm tangled with theirs */      // one portal crane (luffing jib): [road place, size]
  far: [[6900, [3, 4, 4, 2, 3]], [7950, [2, 3, 5, 5, 4, 2, 3]], [8900, [4, 3, 3, 5, 2]]],      // far stacks, a broken skyline of boxes in the mist
  boxes: [[7600, [2, 3, 1, 2, 2]], [8000, [3, 4, 2, 1]], [8750, [1, 2, 3, 3, 2, 1]], [9450, [2, 1, 2]]],      // stacks: each a column's height
  stacker: 8560,      // a reach stacker parked, a container lifted on its mast
  shed: [8350, 640],      // a long low warehouse: [road place, length in its own units]
  train: [TRAIN_A + 60, ['T']],      // the rail string: F2 two short containers, F1 one long, T a tank car
};
// the photographs' container colours, faded
const BOXC = [[150, 62, 48], [56, 92, 140], [190, 150, 52], [58, 126, 122], [176, 98, 50], [196, 196, 188], [112, 48, 58], [70, 104, 150]];
const portHash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };      // a fixed hash: the same box keeps its colour
function boxCol(d, x, n, sat) { return mix(portCol(d, x, .2), BOXC[Math.floor(portHash(n) * BOXC.length)], sat * .5); }
// one container side on: body, ribs, top and bottom rails, corner castings; doors with locking bars at the end that faces out (door: -1 left, 1 right)
const CK40 = ['k0', 'k1', 'k5', 'b400', 'k2', 'k4', 'k0', 'k3', 'k5', 'b402', 'k4', 'k1'];      /* the kinds of long container, the rusty ones few */
function cbox(c, x, y, w, h, col, al, door, sd = 0) { if (x > VW + 4 || x + w < -4) return;      /* sd: the box's own number, so it keeps its kind whatever the light */
  c.fillStyle = css(col, al); c.fillRect(x, y, w, h);
  if (CT.marks && h > 12 && al > .02) { const H1 = portHash(sd * 1.37 + 5.1), H2 = portHash(sd * 2.71 + 1.9), long = w / h > 3.4; ptMark(c, long ? (CT.prm ? CK40[Math.floor(H1 * CK40.length)] : 'b40' + Math.floor(H1 * 4)) : CT.prm && H1 < .5 ? 'q0' : 'b20' + Math.floor(H1 * 4), x, y, w, h, al * .9, H2 < .5); return; }      /* build 849: painted; build 852: more kinds */
  const dk = mix(col, [0, 0, 0], .32), lt = mix(col, [255, 255, 255], .12);
  if (w > 14) { const n = Math.max(4, Math.round(w / 5)); c.fillStyle = css(dk, al * .32); c.beginPath(); for (let r = 1; r < n; r++) c.rect(x + r * w / n, y + h * .1, Math.max(.6, w / n * .28), h * .8); c.fill(); }      // the corrugation
  c.fillStyle = css(dk, al * .7); c.fillRect(x, y, w, Math.max(.8, h * .07)); c.fillRect(x, y + h * .93, w, Math.max(.8, h * .07));      // top and bottom rails
  c.fillStyle = css(lt, al * .25); c.fillRect(x, y + h * .07, w, Math.max(.5, h * .03));
  const cc = Math.max(1, h * .09); c.fillStyle = css(dk, al * .9); for (const xx of [x, x + w - cc]) for (const yy of [y, y + h - cc]) c.fillRect(xx, yy, cc, cc);      // corner castings
  if (door && w > 18) { const dx = door > 0 ? x + w - w * .16 : x + w * .04; c.fillStyle = css(dk, al * .55); for (const u of [.25, .75]) c.fillRect(dx + w * .12 * u, y + h * .12, Math.max(.6, w * .006), h * .76); }      // locking bars
}
function drawPort(cam) {
  if (cam + VW < PORT_A - 900 || cam > PORT_B + 200) return;
  const c = ctx;
  // far (p .12): a broken skyline of stacked boxes, the cranes over them, all pale in the mist
  { const p = CRANE_P, base = HORIZON + 140 * p, cw = 12.2 * 75 * p, chh = 2.6 * 75 * p;
    for (const [a, cols] of PORT.far) { const x0 = lineUp(portA(a, .12, p), p) - cam * p, al = portIn(a); if (x0 > VW + 40 || x0 + cols.length * cw < -40 || al < .01) continue;
      cols.forEach((n, i) => { for (let j = 0; j < n; j++) cbox(c, x0 + i * cw, base - (j + 1) * chh, cw, chh + .2, boxCol(.22, x0, a + i * 7 + j, .1), al, 0); }); }
    for (const [a, up, sz] of PORT.cranes) {
      const x = lineUp(portA(a, .12, p), p) - cam * p, al = portIn(a); if (x < -320 || x > VW + 320 || al < .01) continue;
      const h = 240 * sz, lw = h * .34, cy = base - h * .62, col = portCol(.2, x, .45), lx = x - lw / 2, rx = x + lw / 2;
      c.fillStyle = css(col, al); c.strokeStyle = css(col, al);
      if (!pt(c, up ? 'craneUp' : 'craneOut', x, base, sz, al)) {
      for (const lg of [lx, rx]) { c.beginPath(); c.moveTo(lg - 4, base); c.lineTo(lg - 1.5, cy); c.lineTo(lg + 3, cy); c.lineTo(lg + 4, base); c.fill(); }      // the two legs, wider at the foot
      c.lineWidth = 1.3; c.beginPath();      // the legs braced: a sill near the ground and one diagonal (never a symmetric cross)
      c.moveTo(lx, base - h * .14); c.lineTo(rx, base - h * .14); c.moveTo(lx, base - h * .14); c.lineTo(rx, cy + 6); c.stroke();
      c.fillRect(lx - 4, cy, lw + 8, 6);      // the portal beam the trolley runs on
      c.lineWidth = 2.6; c.beginPath(); c.moveTo(x - lw * .22, cy); c.lineTo(x - lw * .04, cy - h * .3); c.lineTo(x + lw * .2, cy); c.stroke();      // the A-frame above: two struts to one apex
      c.fillRect(x + lw * .05, cy - 16, lw * .34, 15);      // the machinery house, set to the land side
      c.lineWidth = 1.1; c.beginPath();
      if (up) {      // idle: the boom raised steeply, held by its stays from the apex
        const bx = lx, tx = bx - h * .1, ty = cy - h * .66;
        c.moveTo(bx - 2, cy + 2); c.lineTo(tx - 2, ty); c.lineTo(tx + 3, ty + 2); c.lineTo(bx + 4, cy + 2); c.closePath(); c.fill();
        c.moveTo(x - lw * .04, cy - h * .3); c.lineTo(tx + 1, ty + h * .1); c.stroke();
      } else {       // working: the boom out over the water to one side, a back-reach the other, the trolley out on it, a container on the spreader
        const L = h * .95; c.fillRect(lx - L, cy - 5, L + lw + h * .28, 6);
        c.moveTo(x - lw * .04, cy - h * .3); c.lineTo(lx - L * .9, cy - 3); c.moveTo(x - lw * .04, cy - h * .3); c.lineTo(rx + h * .26, cy - 3); c.stroke();
        const tx = lx - L * .55; c.fillRect(tx - 7, cy + 1, 14, 5);      // the trolley
        c.lineWidth = .8; c.beginPath(); c.moveTo(tx - 4, cy + 6); c.lineTo(tx - 4, cy + h * .3); c.moveTo(tx + 4, cy + 6); c.lineTo(tx + 4, cy + h * .3); c.stroke();
        c.fillRect(tx - 16, cy + h * .3, 32, 2);      // the spreader
        cbox(c, tx - 15, cy + h * .3 + 2, 30, 7, boxCol(.2, x, a, .12), al, 0);
      } }
      ptMist(c, x, base + 4, lw * 1.5 + 30, h * .34, .8 * al);      /* mist over the feet, soft on every side (build 851: it was a box, and its edge showed) */
    }
    // the portal crane: four-legged portal, a pedestal, the slewing house, its jib angled up, a container on the hook
    { const [a, sz] = PORT.portal, x = lineUp(portA(a, .12, p), p) - cam * p, al = portIn(a);
      if (x > -200 && x < VW + 200 && al > .01) { const h = 200 * sz, col = portCol(.24, x, .4); c.fillStyle = css(col, al); c.strokeStyle = css(col, al);
        const pw = h * .3, py = base - h * .26;
        if (!pt(c, 'portal', x, base, sz, al)) {
        for (const lg of [x - pw / 2, x + pw / 2]) { c.beginPath(); c.moveTo(lg - 3, base); c.lineTo(lg + (lg < x ? 4 : -4), py); c.lineTo(lg + (lg < x ? 8 : -8), py); c.lineTo(lg + 3, base); c.fill(); }      // splayed legs
        c.fillRect(x - pw / 2, py - 5, pw, 6);      // the portal's deck
        c.fillRect(x - 5, py - h * .14, 10, h * .14);      // the pedestal
        c.fillRect(x - h * .1, py - h * .14 - h * .1, h * .2, h * .1);      // the slewing house
        c.beginPath(); c.moveTo(x - h * .02, py - h * .2); c.lineTo(x + h * .55, py - h * .74); c.lineTo(x + h * .57, py - h * .71); c.lineTo(x + h * .06, py - h * .16); c.fill();      // the jib, up and out to the right
        c.lineWidth = 1; c.beginPath(); c.moveTo(x - h * .02, py - h * .38); c.lineTo(x + h * .55, py - h * .74); c.moveTo(x - h * .04, py - h * .24); c.lineTo(x - h * .02, py - h * .4); c.stroke();      // the luffing stay and its mast
        c.lineWidth = .8; c.beginPath(); c.moveTo(x + h * .56, py - h * .72); c.lineTo(x + h * .56, base - h * .3); c.stroke();      // the rope
        cbox(c, x + h * .56 - 14, base - h * .3, 28, 7, boxCol(.22, x, a + 3, .12), al, 0); }
        ptMist(c, x, base + 4, h * .55, h * .27, .7 * al); } }
  }
  if (!GK.fresh) gkRender(cam); portGround(cam);
  // middle: stacks of containers in faded colours, the warehouse, a reach stacker
  { const p = STACK_P, base = HORIZON + 140 * p, k = p * 7.5 / 3.2, cw = 12.2 * 75 * p, chh = 2.6 * 75 * p;      // one container: about 2.6 m high, 12 m long
    const [sa, slen] = PORT.shed, sx = lineUp(portA(sa, .3, p), p) - cam * p, sw = slen * k * 3.2, sh = 60 * k * 3.2, sal = portIn(sa);
    if (sx < VW + 40 && sx + sw > -40 && !pt(c, 'shed', sx, base, k * 3.2, sal, sx + sw / 2)) { c.fillStyle = css(portCol(.42, sx, .18), sal); c.beginPath(); c.moveTo(sx, base); c.lineTo(sx, base - sh); c.lineTo(sx + sw * .5, base - sh - sh * .12); c.lineTo(sx + sw, base - sh); c.lineTo(sx + sw, base); c.fill();
      c.fillStyle = css(portCol(.55, sx, .1), sal * .5); for (let r = 0; r < 7; r++) c.fillRect(sx + sw * (.08 + r * .13), base - sh * .55, sw * .07, sh * .45); }      // its loading doors
    for (const [a, cols] of PORT.boxes) { const x0 = lineUp(portA(a, .3, p), p) - cam * p, al = portIn(a); if (x0 > VW + 40 || x0 + cols.length * cw < -40 || al < .01) continue;
      pkBox('box' + a, 'boom', x0, base - Math.max(...cols) * chh, x0 + cols.length * cw, base, { floor: base, par: p });      /* build 661: a stack of containers, touched: a deep steel boom, rain shaken off its top */
      { const X0 = Math.max(-20, x0 - 8), X1 = Math.min(VW + 20, x0 + cols.length * cw + 8), g = c.createLinearGradient(0, base - 2, 0, base + 7); g.addColorStop(0, `rgba(12,15,22,${.5 * al})`); g.addColorStop(.35, `rgba(12,15,22,${.3 * al})`); g.addColorStop(1, 'rgba(12,15,22,0)'); if (X1 > X0) { c.fillStyle = g; c.fillRect(X0, base - 2, X1 - X0, 9); } }      /* build 915 (owner: "containers in distance look like they're floating with gap betwen them"): their weight on the ground, and each box fills its whole place, a thin dark seam between */
      cols.forEach((n, i) => { const x = x0 + i * cw; for (let j = 0; j < n; j++) {
        const short = portHash(a + i * 13 + j * 5) < .3, door = i === 0 ? -1 : i === cols.length - 1 ? 1 : 0;      // some are 20-foot boxes, two to a slot
        if (short) for (const u of [0, .5]) cbox(c, x + u * cw, base - (j + 1) * chh, cw / 2, chh + .3, boxCol(.4, x, a + i * 11 + j * 3 + u * 2, .2), al, door, a + i * 17 + j * 5 + u * 2);
        else cbox(c, x, base - (j + 1) * chh, cw, chh + .3, boxCol(.4, x, a + i * 11 + j * 3, .2), al, door, a + i * 17 + j * 5); }
        c.fillStyle = `rgba(14,17,25,${.34 * al})`; for (let j = 0; j < n; j++) c.fillRect(x, base - (j + 1) * chh, cw, .8); c.fillRect(x, base - n * chh, .8, n * chh); });
    }
    // the reach stacker: a low body and cab, a long boom leaning up, a container held high on its spreader
    { const a = PORT.stacker, x = lineUp(portA(a, .3, p), p) - cam * p, al = portIn(a); if (x > -200 && x < VW + 200 && al > .01) {
      const col = portCol(.46, x, .14), u = k * 3.2, sd = pkSway('stack', 90, .23) * 2.2 * u; c.fillStyle = css(col, al);      /* build 661: touched, its boom creaks and gives a little (sd) */
      pkBox('stack', 'creak', x - 95 * u, base - 106 * u, x + 26 * u, base);
      if (!pt(c, 'stacker', x, base, u, al)) {
      c.fillRect(x - 40 * u, base - 16 * u, 66 * u, 10 * u); c.fillRect(x + 6 * u, base - 30 * u, 16 * u, 15 * u);      // the body, the cab
      c.fillStyle = css(mix(col, [0, 0, 0], .3), al); for (const w of [-30, 14]) { c.beginPath(); c.arc(x + w * u, base - 6 * u, 6 * u, 0, 7); c.fill(); }      // the wheels
      c.fillStyle = css(col, al); c.beginPath(); c.moveTo(x - 30 * u, base - 18 * u); c.lineTo(x - 58 * u, base - 76 * u + sd); c.lineTo(x - 52 * u, base - 79 * u + sd); c.lineTo(x - 22 * u, base - 20 * u); c.fill();      // the boom
      }
      /* build 915: the container over its arm is out (it hung in the air: owner, "look like they're floating") */ } }
  }
  // the rail line (p .55): two rails and their ties, a string of flatcars with containers and a tank car on it
  { const p = TRAIN_P, base = HORIZON + 140 * p, k = p * 75 / 20, x0 = lineUp(TRAIN_A, p) - cam * p, x1 = lineUp(PORT_B, p) - cam * p;
    if (x1 > 0 && x0 < VW && CT.pr) ptTrack(cam); else if (x1 > 0 && x0 < VW) { const col = portCol(.6, VW / 2, .05), g = c.createLinearGradient(x0, 0, x0 + 500, 0); g.addColorStop(0, css(col, 0)); g.addColorStop(1, css(col, .9));
      c.fillStyle = g; c.fillRect(Math.max(0, x0), base - 1, Math.min(VW, x1) - Math.max(0, x0), 2); c.fillRect(Math.max(0, x0), base + 3, Math.min(VW, x1) - Math.max(0, x0), 1.5);
      for (let t = Math.ceil(Math.max(x0, 0) / 9) * 9; t < Math.min(x1, VW); t += 9) c.fillRect(t, base - 1, 2.4, 6); }      // the ties
    const [a0, cars] = PORT.train, L = 300 * k, gap = 6 * k, al = portIn(a0);
    cars.forEach((kind, i) => { const x = lineUp(a0, p) - cam * p + i * (L + gap) + pkSway('car' + i, 26, 1.7) * 1.6 * k; if (x > VW + 20 || x + L < -20) return;
      pkBox('car' + i, 'clank', x, base - 62 * k, x + L, base);      /* build 661: a wagon, touched: its coupler clanks, it jolts a hair */
      const col = portCol(.64, x, .05), dk = portCol(.76, x, 0), fh = 9 * k, fy = base - 13 * k - fh;
      if (!pt(c, kind === 'T' ? 'tankcar' : 'flatcar', x, base, k, al, x + L / 2)) {
      c.fillStyle = css(dk, al);      // the two bogies: a frame and two wheels each, the coupler at each end
      for (const u of [.1, .9]) { c.fillRect(x + L * u - 20 * k, base - 13 * k, 40 * k, 4 * k); for (const v of [-11, 11]) { c.beginPath(); c.arc(x + L * u + v * k, base - 5 * k, 6 * k, 0, 7); c.fill(); } }
      c.fillRect(x - gap / 2, fy + fh * .3, L + gap, 3 * k);
      c.fillStyle = css(col, al); }
      if (kind === 'T') { if (!ptIn()) {      // the tank car: a long round-ended tank on a thin frame, a dome and its ladder in the middle
        c.fillRect(x + 4 * k, fy, L - 8 * k, fh * .6); const th = 44 * k, ty = fy - th; c.beginPath(); c.roundRect ? c.roundRect(x + 2 * k, ty, L - 4 * k, th, th / 2) : c.rect(x + 2 * k, ty, L - 4 * k, th); c.fill();
        c.fillRect(x + L / 2 - 10 * k, ty - 6 * k, 20 * k, 6 * k);
        c.strokeStyle = css(dk, al * .8); c.lineWidth = 1; c.beginPath(); for (const v of [-4, 4]) { c.moveTo(x + L / 2 + v * k, ty - 6 * k); c.lineTo(x + L / 2 + v * k, fy + fh * .6); } for (let r = 0; r < 6; r++) { const y = ty + r * th / 6; c.moveTo(x + L / 2 - 4 * k, y); c.lineTo(x + L / 2 + 4 * k, y); } c.stroke();
        c.fillStyle = css(mix(col, [255, 255, 255], .1), al * .4); for (const u of [.25, .5, .75]) c.fillRect(x + L * u, ty + 2, 1, th - 4);      // its seams
      } } else {      // a flatcar: a deep-bellied frame, its containers on it
        if (!ptIn()) { c.beginPath(); c.moveTo(x, fy); c.lineTo(x + L, fy); c.lineTo(x + L, fy + fh * .6); c.lineTo(x + L * .86, fy + fh * .6); c.lineTo(x + L * .8, fy + fh); c.lineTo(x + L * .2, fy + fh); c.lineTo(x + L * .14, fy + fh * .6); c.lineTo(x, fy + fh * .6); c.fill(); }
        const ch = 50 * k, cy = fy - ch;
        if (kind === 'F2') for (const u of [0, .5]) cbox(c, x + 4 * k + u * (L - 8 * k), cy, (L - 8 * k) / 2 - 1.5, ch, boxCol(.6, x, a0 + i * 9 + u * 4, .24), al, u ? 1 : -1, i * 3 + u * 2 + 40);
        else cbox(c, x + 4 * k, cy, L - 8 * k, ch, boxCol(.6, x, a0 + i * 9, .24), al, 1, i * 3 + 60);
      } });
    // build 144 (owner: "use the train image I gave you to make a more realistic locomotive and put it in the background rail yard"; the picture,
    // a stock drawing kept only as a guide in sources/locomotive-reference.jpg): a six-axle diesel freight engine at the head of the string,
    // its cab toward the gate, after the picture's shape and real size (22.3 m; 4.6 m to the cab roof; 1 m = 20 units here, so it stands a
    // little above the containers on their flatcars, as in life), in our plain look: one faded rust colour, darker running gear, no markings
    { const m = 20 * k, x = lineUp(a0, p) - cam * p + cars.length * (L + gap) + gap, Lm = 22.3; if (x < VW + 20 && x + Lm * m > -20) {
      const col = mix(portCol(.64, x, .05), [176, 98, 50], .22), dk = portCol(.76, x, 0), win = mix(dk, [0, 0, 0], .25);
      pkBox('loco', 'hiss', x, base - 4.6 * m, x + Lm * m, base, { par: p });      /* build 661: the locomotive, touched: a hiss of air and vapour under it */
      if (!pt(c, 'loco', x, base, m, al, x + Lm * m / 2)) { const R = (x0, y0, w, h, k2 = col, a2 = 1) => { c.fillStyle = css(k2, al * a2); c.fillRect(x + x0 * m, base - (y0 + h) * m, w * m, h * m); };
      for (const tc of [3.9, Lm - 3.9]) { R(tc - 3.1, .55, 6.2, .55, dk); c.fillStyle = css(dk, al); for (const v of [-2, 0, 2]) { c.beginPath(); c.arc(x + (tc + v) * m, base - .52 * m, .5 * m, 0, 7); c.fill(); } }      // two three-axle trucks
      R(7.6, .55, 7.1, .75, dk); R(9, .3, 4.2, .3, dk, .8);      // the fuel tank between them, and the air reservoirs under it
      R(.35, 1.1, Lm - .7, .45, dk);      // the deep frame (the dark band under the walkway)
      R(-.25, .8, .6, .3, dk); R(Lm - .35, .8, .6, .3, dk);      // the couplers
      R(.55, 1.55, 6.3, 3.05); R(.55, 4.45, 6.3, .2, dk, .7);      // the rear: the radiator section, tallest of the hood, its dark top
      R(6.85, 1.55, 4.2, 2.6); R(7.3, 4.15, .5, .35, dk);      // the middle of the hood, lower, and the exhaust stack
      R(11.05, 1.55, 5.6, 2.85);      // the front of the hood
      R(16.65, 1.55, 3.6, 3.05); R(16.55, 4.6, 3.8, .12, dk);      // the cab and its roof
      c.fillStyle = css(col, al); c.beginPath(); c.moveTo(x + 20.25 * m, base - 1.55 * m); c.lineTo(x + 20.25 * m, base - 3.85 * m); c.lineTo(x + 21.05 * m, base - 3.75 * m); c.lineTo(x + 21.55 * m, base - 3.2 * m); c.lineTo(x + 21.6 * m, base - 1.55 * m); c.fill();      // the nose, sloping down from the cab's windscreen
      R(17.15, 3.45, 1.45, .75, win); R(18.85, 3.45, .5, .75, win); R(20.35, 3.35, .45, .35, win);      // the cab windows, dark (no one in it)
      R(1, 3.4, 5.4, .6, dk, .45); R(7.8, 3.35, 2.6, .45, dk, .4); R(11.5, 3.6, 2.4, .45, dk, .4); R(14.3, 3.6, .9, .45, dk, .4);      // the grilles and louvres, a shade darker
      R(.1, 2.55, Lm - .2, .06, dk, .8); for (let u = .2; u < Lm - .1; u += 1.9) R(u, 1.55, .05, 1, dk, .7);      // the walkway handrail and its posts
      R(-.05, .55, .35, 1.1, dk, .7); R(Lm - .3, .55, .35, 1.1, dk, .7);      // the end steps
    } } }
  }
  airAt('yard', cam);      /* build 920 */
  if (levelNo() === 1 && !CS.yard) for (const q of CS.gates) gateYard(cam, q);      /* build 892: the fence itself is drawn after the mist and the pavement (laneFront), so its posts stand clear to their feet */
  csGate(cam);      /* the open gate's leaf and its light */
}
const LANE_H = 184, FENCE_LEFT = 700;      /* build 851 (owner: "Fence needs to be higher to be realistic"): 2.45 m, 75 units a metre, the wire above it (was 1.6 m) */      // build 285 (owner: "Can you make start of fence extend to building"): the lane fence begins 700 further left (was at PORT_A), so it runs on to the last brick building
function laneFront(cam) { if (levelNo() !== 1 || CS.yard) return; const it = ROW[ROW.length - 1]; if (!it) return laneFence(cam); const p = LEVELS.home.par, x = it.x + rowMeta(it.key).w * p * HOUSE_K - cam * p; ctx.save(); ctx.beginPath(); ctx.rect(x, -20, VW + 40 - Math.min(0, x), VH + 40); ctx.clip(); laneFence(cam); ctx.restore(); }      /* from the last shop's corner on */
function laneFence(cam) {      // build 160: the fence along the lane, its own function so the tank can pass behind it
  // the fence along the lane (p .88): posts, a top rail, the mesh as a faint veil
  const c = ctx; c.save(); { const p = .88, base = HORIZON + 140 * p, k = p, h = LANE_H * k, a0 = PORT_A - FENCE_LEFT, a1 = PORT_B - 260;
    const x0 = lineUp(a0, p) - cam * p, x1 = lineUp(a1, p) - cam * p; if (x1 > -10 && x0 < VW + 10) {
      { c.beginPath(); c.rect(-20, 0, VW + 40, VH); let n = 0; for (const q of CS.gates) { const gx = q.L - cam * p; if (gx < VW + 10 && gx > -170) { c.rect(gx, base - h - 40, q.R - q.L, h + 60); n++; } } if (n) c.clip('evenodd'); }      /* the open bay (csGateBack) */
      const col = portCol(.82, VW / 2, 0), xs = Math.max(-10, x0), xe = Math.min(VW + 10, x1);
      const PF = !!CT.pr; if (PF) { const bh = 211.6 * k, by = base - 209.8 * k + 2, bq = pkSway('barb', 70, .55) * 1.4; let i = 0; for (let x = x0; x < x1 - 60; x += 150 * k, i++) { if (x < -170 || x > VW + 20) continue; const n = i % 9 === 5 ? 'bayTorn' : 'bay', al = Math.min(1, .25 + i * .3); ptSub(c, n, 0, .118, 1, 1, x - 5.1, by + bh * .118, 161.6 * k, bh * .882, al); if (i >= 4) ptSub(c, n, 0, 0, 1, .118, x - 5.1, by + bq, 161.6 * k, bh * .118, al); } }      /* build 852: the fence is painted, one bay in nine torn */
      if (!PF) { const g = c.createLinearGradient(x0, 0, x0 + 260, 0); g.addColorStop(0, css(col, 0)); g.addColorStop(1, css(col, .16)); c.fillStyle = g; c.fillRect(xs, base - h, xe - xs, h);      // the mesh
      c.fillStyle = css(col, .9); c.fillRect(xs, base - h, xe - xs, 2); }      // the top rail
      pkBox('fence', 'rattle', xs, base - h, xe, base); { const fa = pkAge('fence'); if (fa < 46 && PK.at.fence) { const tx = PK.at.fence[0], al2 = .16 * (1 - fa / 46); c.fillStyle = css(col.map(v => Math.min(255, v * 1.5)), al2); for (const sd of [-1, 1]) { const fx = tx + sd * fa * 7; if (fx > xs && fx < xe) c.fillRect(fx - 7, base - h, 14, h); } } }      /* build 661: touched, a rattle runs along the mesh both ways */
      if (!PF) for (let x = x0; x < x1; x += 150 * k) if (x > -10 && x < VW + 10) c.fillRect(x, base - h - 3, 3, h + 3);
      // build 286 (owner: "Should we put angled barbed wire lines on it?" "Yes please"): barbed wire along its top, from a little way into the
      // port (not by the building): a short arm above each post leaning a little toward the road (seen nearly end on in our flat view, so
      // only slightly tilted, one-sided, never a cross), three thin strands sagging a touch between the arms, a small slanted tick for each barb (never an X: it read as a cross); a
      // shade darker than the mesh so it reads against the sky without getting busy
      const wa = x0 + 4 * 150 * k, ah = 20 * k, lean = 3 * k, dk = col.map(v => v * .72), top = base - h;
      const bsw = pkSway('barb', 70, .55) * 3, btx = PK.at.barb ? PK.at.barb[0] : -1e9;      /* build 661: touched, the strands twang and quiver near the finger */
      if (x1 > wa && wa < VW + 10) { pkBox('barb', 'twang', Math.max(wa, -10), top - ah - 2, xe, top + 1); if (!PF) {
        c.strokeStyle = css(dk, .8); c.lineWidth = 1.6; c.beginPath();
        for (let x = x0; x < x1; x += 150 * k) if (x >= wa - 1 && x > -20 && x < VW + 20) { c.moveTo(x + 1.5, top - 2); c.lineTo(x + 1.5 + lean, top - ah); }
        c.stroke();
        c.strokeStyle = css(dk, .42); c.lineWidth = .8; c.beginPath();
        for (let x = x0; x < x1 - 150 * k; x += 150 * k) { if (x < wa - 1 || x + 150 * k < -20 || x > VW + 20) continue; const xb = x + 150 * k;
          for (let j = 1; j <= 3; j++) { const f = j / 3, ya = top - 2 - (ah - 2) * f, xa = x + 1.5 + lean * f, xe2 = xb + 1.5 + lean * f; c.moveTo(xa, ya); c.quadraticCurveTo((xa + xe2) / 2, ya + 1.4 + bsw * Math.exp(-Math.abs((xa + xe2) / 2 - btx) / 120), xe2, ya);
            for (let bx = xa + 9 + j * 5; bx < xe2 - 6; bx += 19) { const by = ya + 1.4 * (1 - Math.pow(2 * (bx - xa) / (xe2 - xa) - 1, 2)); c.moveTo(bx, by); c.lineTo(bx + 1.2, by - 1.8); }      /* each barb one small slanted tick standing off the strand, never through it (little X's read as crosses: owner's rule) */ } }
        c.stroke(); }
      }
      { const px = x0 + CHAIN.post * 150 * k; if (px > -40 && px < VW + 40) drawChain(c, px + 6 * k, base - h + 8 * k, k, col.map(v => v * .55)); else CHAINR = null; }      /* build 399: the loose chain (drawChain) */
    } } c.restore();
}
// THE DRONE (build 51; owner: "they pass a quadcopter scout drone humming"): a small quadcopter hanging in the air over the road past the
// big man's place (road 8950), drawn in code: a dark body, two rotors seen side on (soft blurred discs), a camera under it. It turns
// to watch him, drifts along to keep him in view, and lifts away as he nears the barricade. Its hum is made in code (two detuned saw
// tones through a low-pass, wobbling a little), through the effects' own loudness (SFXG), stronger as he comes near.
// build 71 (owner: "can we have drone show up before guys and whirr over head then back to the right (like it scouted him and that's
// why guys showed up)"): as he nears the end of his run (DRONE_A) it comes in fast from the right, drops to hang just over his head,
// keeps over him a few seconds, then turns and flies back off to the right, the way the two men will come from. It moves by its
// place relative to him (rx, ry), so it keeps over him whether he runs, walks or stops. Its hum is louder and has a higher whine.
const DRONE_GAP = 30; let DRONE_SND = null;      // build 256: about 1.5 s after the two men are out of sight (DRONE_A, before them, is gone)
function droneSound(v, pitch = 1) {
  if (!AC || muted) { if (DRONE_SND) DRONE_SND.g.gain.value = 0; return; }
  if (!DRONE_SND) { try {
    const g = AC.createGain(), lp = AC.createBiquadFilter(), o1 = AC.createOscillator(), o2 = AC.createOscillator(), o3 = AC.createOscillator(), g3 = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain();
    g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 2400; o1.type = o2.type = 'sawtooth'; o1.frequency.value = 168; o2.frequency.value = 175.5;
    o3.type = 'triangle'; o3.frequency.value = 342; g3.gain.value = .5;      // the rotors' whine, an octave up, so a phone's small speaker carries it
    lfo.frequency.value = 6.3; lg.gain.value = 3.5; lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency); lg.connect(o3.frequency);
    o1.connect(lp); o2.connect(lp); o3.connect(g3); g3.connect(lp); lp.connect(g); g.connect(SFXG); o1.start(); o2.start(); o3.start(); lfo.start(); DRONE_SND = { g, os: [o1, o2, o3], f0: [168, 175.5, 342] };
  } catch (e) { return; } }
  const g = DRONE_SND.g.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v, t, .2); g.setTargetAtTime(0, t + .5, .3);      // falls silent by itself if the level stops drawing it
  DRONE_SND.os.forEach((o, i) => o.frequency.setTargetAtTime(DRONE_SND.f0[i] * pitch, t, .15));      // it whines higher as it speeds up
}
function droneTick() {
  if (!G.drone) { G.drone = { ph: 'gone' }; return; }      /* build 257 (owner: "I think only one drone this level - maybe let's see the tank then the one over the wall"): the scout drone no longer comes at all; the enemy's drone over the wall (wallDroneTick) is Level 1's one drone. Its code is kept, unused (build 256 had it after the two men) */
  const D = G.drone; if (D.ph === 'gone') return; D.t++;
  const rx0 = D.rx;
  if (D.ph === 'in') { const u = Math.min(1, D.t / 130),      /* build 256: was 170 */ e = 1 - Math.pow(1 - u, 3); D.rx = lerp(760, 18, e); D.ry = lerp(-430, -350, e); if (u >= 1) { D.ph = 'hover'; D.t = 0; } }
  else if (D.ph === 'hover') { D.rx = 18 + Math.sin(D.t / 40) * 14; D.ry = -350 + Math.sin(D.t / 55) * 5; if (D.t > 150) { D.ph = 'out'; D.t = 0; } }      /* build 256: hovers 2.5 s (was 3.3), so the tank still stops well short of the barricade */      // build 143 (owner: "make drone not fly so low over head, but stay pretty high"): was -212, about 60 over his head
  else if (D.ph === 'out') { const u = D.t / 190; D.rx = 18 + 900 * u * u; D.ry = -350 - 110 * u; if (u >= 1) { D.ph = 'gone'; droneSound(0); return; } }
  D.vx = D.rx - rx0;
  D.f += ((D.ph === 'out' && D.t > 25 ? 1 : -1) - D.f) * .06;      // it faces him, then turns away to leave
  const near = 1 - smooth(120, 900, Math.abs(D.rx)); droneSound(.05 * near,      /* build 228: was .13 (owner: "drone is too loud. Half as loud or less") */ 1 + Math.min(.25, Math.abs(D.vx) * .03));
}
function drawDrone(cam) {
  const D = G.drone; if (!D || D.ph === 'gone') return;
  const bob = Math.sin(G.t / 37) * 3 + Math.sin(G.t / 13) * 1, x = P.x + D.rx - cam, y = GY + D.ry + bob;
  if (x < -60 || x > VW + 60 || y < -40) return;
  const c = ctx, col = css(mix(layerCol(.92)[0], layerCol(.92)[1], warm(x / VW))), s = 1, f = D.f;
  c.save(); c.translate(x, y); c.rotate(-.06 * f + clamp(D.vx * .012, -.22, .22) + Math.sin(G.t / 29) * .02);      // leaning into its flight
  c.fillStyle = col; c.beginPath(); if (c.roundRect) c.roundRect(-13 * s, -4 * s, 26 * s, 8 * s, 3 * s); else c.rect(-13 * s, -4 * s, 26 * s, 8 * s); c.fill();      // the body
  c.fillRect(-25 * s, -2 * s, 50 * s, 2.4 * s);      // the arms, side on
  for (const ax of [-25, 25]) { c.fillRect(ax * s - 1.2, -6 * s, 2.4, 5 * s);      // the motor posts and the spinning rotors, a soft blur
    c.globalAlpha = .35 + .15 * Math.sin(G.t * 1.7 + ax); c.beginPath(); c.ellipse(ax * s, -6.5 * s, 13 * s, 1.6 * s, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
  c.beginPath(); c.arc(7 * f * s, 6 * s, 3.4 * s, 0, 7); c.fill();      // the camera under it, toward him
  c.fillRect(-9 * s, 4 * s, 2 * s, 4 * s); c.fillRect(7 * s, 4 * s, 2 * s, 4 * s);      // its legs
  c.restore();
}
// THE DRONE OVER THE WALL (build 254, owner: "Let's have drone after (change that rule) and have fiber optic cable stringing from it and make it
// much fast coming in and then crack! falling from the sky"): as he comes up to the barricade a second drone, the enemy's, comes in FAST and
// high from beyond the wall (from the right), a fibre-optic line paying out behind it back the way it came (a hairline with a slow sag: such
// drones are flown down a thread of glass so they cannot be jammed); over the barricade a CRACK from guns we never see beyond the wall, its
// whine stops dead, and it tumbles out of the sky under gravity, turning, its rotors still, and drops out of sight behind the heap (it is
// drawn before the barricade, which hides it); the line goes slack and sinks away. No pieces, no fire (PG). The sentry does not fire. Then
// the sentry speaks (the engine waits for G.wd.done). World x from the camera at the moment it starts, so it is the same wherever he stands.
// build 348 (owner: "Drone that comes in on level one should be higher up. How about siren should sound right before and screen shift right
// and out so we can see the drone in air (make it small and far away) then spotlight hits it and multiple lines of red tracers - wire sinks
// to ground with drone - very tense music - lot of build up and drama to get viewer excited about drones"): THE SCENE AT THE WALL.
// 'pre' (2.5 s): an air-raid siren winds up beyond the wall, the city music sinks, low drums begin, and the camera draws right back
// (WD_Z) so the whole heap and a great height of sky are in the picture. 'in': the drone comes in from the right, SMALL, FAR and HIGH
// (WD_K, WD_H), slowly, laying its line; a searchlight from behind the heap sweeps the sky, finds it and holds it; then three guns we
// never see send up lines of red tracer, wide at first, closing in, as it weaves; the drums quicken. Over the heap's left end it is hit:
// everything stops dead; it tumbles down with its line following it to the ground behind the heap; a far thud; the light goes out, the
// siren winds down, the camera comes back in, and the sentry speaks (the engine waits for G.wd.done). No fire, no pieces (PG); the sentry
// never fires. All drawn before the barricade, which hides the light's lamp and the guns' mouths.
const WD_AT = GATE_STOP - 90, WD_HIT = GATE_STOP + 420, WD_Z = .46, WD_K = .25,      /* build 357 (owner: "drone can be even smaller (half what they are now)") */  WD_H = -720, WD_V = 3.8, WD_PRE = 190,      /* build 350 (owner: "when it's hit it should take parabolic path down - the path before can be straight and faster"; "Maybe light goes on before it shows"): straight and faster (3.8, was 2.6, no weave), hit further right so that, keeping its own speed, it falls in a curve behind the heap; the searchlight sweeps the empty sky for 2.5 s before the drone shows */ WD_LAMP = [GATE_STOP + 770, -70], WD_GUNS = [[GATE_STOP + 170, -45], [GATE_STOP + 950, -60]];      /* build 357 (owner: "gun tracers can come from different locations"): three behind the heap, far apart, and one off in the port to the left, behind the stacks; each [x, y], never seen */
// the far explosion's fire (owner: "maybe animate with google"; made FREE on Wan 2.2, sources/explosion/): a real billowing fireball on black, its pictures in one sheet, laid over the crane by ADDING light; w, h its size in the scene, ox, oy where the burst's heart lies in a picture
const WD_BOOM = { tw: 344, th: 256, w: 330, h: 245.6, ox: .5, oy: .8, at: [0, 5, 12, 23, 44, 70, 102, 140, 184, 232, 290, 356] };      /* build 1013 (owner: "the explosion of drone should look more like game painted look ... make sure it's set on the object that is exploding"): twelve PAINTED stills (sources/explosion/painted), four by three, each with the fire on the crane's own machinery house (ox, oy); at: the tick each has its moment, one melting into the next. The photographic fireball on a stem: do not bring back */
const WD_LAMP2 = [GATE_STOP + 925, -60], WD_CAM = BAR_END - VW0 / WD_Z;      // the camera's left edge when drawn right back
// the top of the far container crane it bursts against (PORT.cranes[2], drawn by drawPort on the far level p .12), in the picture, for a camera at cam
function wdCrane(cam) { const p = CRANE_P, [a, , sz] = PORT.cranes[2], h = 240 * sz, lw = h * .34; return [lineUp(portA(a, .12, p), p) - cam * p + lw * .22, HORIZON + 140 * p - h * .62 - 8.5]; }      /* build 352 (owner, circling it on a still: "can we make it hit that tank like structure"): the middle of the crane's machinery house, the box on its portal beam (was the A-frame's top) */
// the far burst's sound, a second and a half after its flash: one low soft boom and its long roll
function wdBoom() {
  if (!audio() || !NOISE) return; try {
    const t = AC.currentTime + .02, out = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 620; out.gain.value = 1.25; lp.connect(out); out.connect(OUT);      /* build 352: bigger: louder, a harder first thump, a longer roll */
    const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(78, t); o.frequency.exponentialRampToValueAtTime(30, t + 2.2); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .015); g.gain.exponentialRampToValueAtTime(.0005, t + 3.4); o.connect(g); g.connect(lp); o.start(t); o.stop(t + 2.7);
    const r = AC.createBufferSource(), fl = AC.createBiquadFilter(), ng = AC.createGain(); r.buffer = NOISE; r.loop = true; fl.type = 'lowpass'; fl.frequency.setValueAtTime(900, t); fl.frequency.exponentialRampToValueAtTime(60, t + 3); ng.gain.setValueAtTime(0, t); ng.gain.linearRampToValueAtTime(.8, t + .012); ng.gain.exponentialRampToValueAtTime(.0008, t + 4); r.connect(fl); fl.connect(ng); ng.connect(lp); r.start(t, Math.random()); r.stop(t + 4.1);
  } catch (e) {}
}
const wdSpool = D => { const [sx, sy] = spoolAt(D, -1); return [D.x + (sx - D.x) * WD_K, D.y + (sy - D.y) * WD_K]; };
function wallDroneTick() {
  if (!G.wd) { if (G.state !== 'play' || P.x < WD_AT || P.overFence || P.climb) return; G.wd = { ph: 'pre', t: 0, T: 0, cam: true, done: false, tz: [], lit: 0, beam: 0 }; wdSiren(true); if (!WD_BOOM.im && !WD_BOOM.asked) { WD_BOOM.asked = true; const im = new Image(); im.onload = () => { WD_BOOM.im = im; }; im.src = 'assets/l1-boom.webp?v=' + PACK_V; } }      /* the explosion's pictures are fetched as the scene begins, well before they are needed */
  const D = G.wd; if (D.ph === 'gone') return; D.t++; D.T++;
  if (!D.boom) wdMusic(D);
  { const swx = WD_LAMP[0] - 300 + 310 * Math.sin(D.T * .03 + 4.4),      /* (build 352: never leaning right past the second light, so the two beams never cross) */ swy = WD_H - 40 + 150 * Math.sin(D.T * .047); D.sw = [swx, swy]; }      // where the light sweeps while it searches
  // build 352 (owner: "can we get another spot light that doesn't spot the drone but just moves around a little"): a second lamp further right behind the heap, its beam nearly straight up, wandering a little; it never finds anything; out a few seconds after the burst
  D.beam2 = clamp((D.beam2 || 0) + (D.T > 15 && !(D.boom && D.boom.t > 150) ? .03 : -.02)); D.b2 = [WD_LAMP2[0] - 320 + 430 * Math.sin(D.T * .011 - 1.25) + 24 * Math.sin(D.T * .023), -1000];      /* build 374 (owner: "the second spotlight should move across sky at beginning"): on first, it starts leaning far left and crosses the whole sky to the right over the first four and a half seconds, then keeps a slow wide swing (real searchlights cross: the two beams may pass through each other) */
  if (D.ph === 'pre') { D.beam = Math.min(1, D.beam + (D.t > 110 ? .04 : 0)); D.bx = D.sw[0]; D.by = D.sw[1]; if (D.t >= WD_PRE) { const x0 = BAR_END + 70; Object.assign(D, { ph: 'in', t: 0, x: x0, y: WD_H, x0, vx: -WD_V, vy: 0, rot: -.25, w: 0 }); D.m = [[170, -66]].map(([dx, dy]) => ({ x: x0 + dx, y: WD_H + dy, y0: WD_H + dy, vx: -WD_V, vy: 0, rot: -.25, yaw: -1, fd: -1, k: 1 })); } return; }
  // build 351 (owner: "maybe only two drones and the other should continue and explode against skyscraper the distance"; "tower should be something in container yard"): ONE follows the first; when the first is hit the second flies on over the wall, high over his head, sinking and shrinking into the distance, and bursts against a far container crane in the port (wdCrane): a small flash, a thread of smoke that stays, a boom that comes late. No people, no pieces.
  for (const m of D.m || []) { if (m.gone) continue; if (D.ph === 'in') { quadFly(m, m.x - 200, m.y0, { vx: -WD_V, vmax: 5, kp: .05 }); continue; }
    const [cx, cy] = wdCrane(WD_CAM), tx = cx + WD_CAM, ty = cy - GY; if (m.xh == null) m.xh = m.x; const pr = clamp((m.xh - m.x) / (m.xh - tx));
    quadFly(m, m.x - 200, m.y0 + (ty - m.y0) * smooth(0, 1, pr), { vx: -5.2, vmax: 7, kp: .08 }); m.k = 1 - .62 * pr; droneSound(.11 * smooth(2600, 300, Math.abs(m.x - P.x)) * (1 - .6 * pr), 1.7);
    if (m.x <= tx + 6) { m.gone = true; D.boom = { t: 0 }; droneSound(0); wdMusic(D, true); } }
  if (D.boom) { const B = D.boom; B.t++; if (B.t === 80) wdBoom(); if (B.t === 600) wdSiren(false);      /* build 374 (owner: "the siren should still be going"): it wails on through the burst and the sentry's first words, winding down ten seconds after */  if (B.t > 170) D.cam = false; if (B.t > 230) D.done = true; }
  // its tracers fly on whatever happens to it
  for (const q of D.tz) { q[0] += q[2]; q[1] += q[3]; q[3] += .05; q[4]++; } D.tz = D.tz.filter(q => q[4] < 70 && q[1] > -1500);
  if (D.ph === 'in') {
    const lock = smooth(12, 50, D.t), fire = D.t > 55;      // found soon after it shows; it holds its line, straight and fast
    quadFly(D, D.x - 200, WD_H, { vx: -WD_V, vmax: 5, kp: .05 });
    if (!D.tr) D.tr = trailNew(...wdSpool(D), -10, 1, WD_V); trailTick(D.tr, ...wdSpool(D));
    droneSound(.11 * smooth(2600, 300, Math.abs(D.x - P.x)), 1.6);      // far and high: thin and quiet
    D.beam = Math.min(1, D.beam + .04); D.lit = lock;
    // where the light points: a slow sweep of the sky that closes on the drone
    const [swx, swy] = D.sw; D.bx = swx + (D.x - swx) * lock; D.by = swy + (D.y - swy) * lock;
    if (fire) { const left = clamp((D.x - WD_HIT) / (D.x0 - WD_HIT - 55 * WD_V));      // the guns' aim closes in as it comes
      wdShots(D, (gx, gy, i) => { const tt = Math.hypot(D.x - gx, D.y - gy) / 24; return [D.x + D.vx * tt + (rnd() - .5) * (24 + 150 * left) - (i - .5) * 170 * left, D.y + D.vy * tt + (rnd() - .5) * (20 + 90 * left) - 120 * left - .025 * tt * tt]; }); }
    if (D.x <= WD_HIT) { D.ph = 'fall'; D.t = 0; D.w = -.1;      /* it keeps the speed it had and falls in a curve */ D.hx = D.x; D.hy = D.y; droneSound(0); if (DRONE_SND && AC) { const g = DRONE_SND.g.gain; g.cancelScheduledValues(AC.currentTime); g.setValueAtTime(0, AC.currentTime); } wdHit(); }
  } else if (D.ph === 'fall') { if (!D.thud) { D.vy += .2; D.vx *= .985; D.x += D.vx; D.y += D.vy; D.rot += D.w; }
    if (!D.thud) trailTick(D.tr, ...wdSpool(D)); else trailTick(D.tr);      // its line comes down with it
    D.lit = Math.max(0, D.lit - .012);
    // build 359 (owner: "the second spot light should see drone 2 but not long and lose it. in the dark sky"): the first light follows the falling one down and goes out; the SECOND light swings onto the one still flying, holds it for about a second while the guns go for it, then loses it, and it flies on unseen in the dark
    D.bx = D.x; D.by = D.y; if (D.t > 50) D.beam = Math.max(0, D.beam - .03);
    { const m = (D.m || [])[0]; D.k2 = m && !m.gone ? smooth(0, 26, D.t) * (1 - smooth(78, 120, D.t)) : 0; if (D.k2 > 0) { const lag = 2.2 * Math.max(0, D.t - 70); D.b2 = [D.b2[0] + (m.x + lag - D.b2[0]) * D.k2, D.b2[1] + (m.y - D.b2[1]) * D.k2]; }
      if (m && !m.gone && D.t > 22 && D.t < 100) wdShots(D, (gx, gy, i) => [m.x + 40 + (D.t - 22) * 1.6 + (rnd() - .5) * 60 + (i - .5) * 60, m.y + (rnd() - .5) * 50 + 30]); }      // the guns swing after it and fall behind
    if (D.y > -40 && !D.thud) { D.thud = true; D.t2 = D.t; }      // down behind the heap, unheard (build 357, owner: "drone shouldn't make sound effect when it lands"; the soft thump is out, do not bring back)
  }
}
// the siren: an air-raid wail from beyond the wall, made in code; it winds up before the drone is seen and winds down when it is hit
let WD_SIR = null;
function wdSiren(on) {
  if (!on) { if (WD_SIR && AC) { const t = AC.currentTime, S = WD_SIR; WD_SIR = null; try { for (const o of S.os) { o.frequency.cancelScheduledValues(t); o.frequency.setTargetAtTime(S.os.indexOf(o) === 2 ? 400 : 200, t, 1.1); o.stop(t + 4.2); } S.g.gain.cancelScheduledValues(t); S.g.gain.setTargetAtTime(0, t, 1); } catch (e) {} } return; }
  if (!audio() || WD_SIR || !SFXG) return; try {
    // build 404 (owner: "I didn't hear it on my phone"): a phone's small speaker carries little below about 400 Hz, and the old wail (190 to 520 Hz, cut above 1100) sat mostly under that. Now it winds up from 280 to 640 Hz and wails between 560 and 640, with a third voice an octave above, the cut-off opened to 2600 Hz, and nearly twice as loud
    const t = AC.currentTime, g = AC.createGain(), lp = AC.createBiquadFilter(), os = [1, 1.012, 2.004].map((d, i) => { const o = AC.createOscillator(), og = AC.createGain(); o.type = i < 2 ? 'sawtooth' : 'triangle'; og.gain.value = i < 2 ? 1 : .6; const f = o.frequency;
      f.setValueAtTime(280 * d, t); f.exponentialRampToValueAtTime(640 * d, t + 2.6); for (let k = 0; k < 14; k++) { f.exponentialRampToValueAtTime(560 * d, t + 4.1 + k * 3); f.exponentialRampToValueAtTime(640 * d, t + 5.6 + k * 3); }
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + 55); return o; });
    lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = .7; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.13, t + 1.6); lp.connect(g); g.connect(SFXG); WD_SIR = { g, os };
  } catch (e) {}
}
// the hit and the fall, heard from where he stands (build 350, owner: "The sound when it gets hit needs to be better - not sure we'd hear it from where we are"): it is small, far and high, so no rifle crack: a third of a second after we see it, a small dull pop with a thin flutter of its rotors dying; when it comes down behind the heap, a soft low thump a moment late
function wdHit(down) {
  if (!AC || muted || !NOISE || !SFXG) return; try {
    const t = AC.currentTime + (down ? .22 : .36), shot = (at, dur, f0, f1, v, type) => { const r = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); r.buffer = NOISE; fl.type = type; fl.frequency.setValueAtTime(f0, at); fl.frequency.exponentialRampToValueAtTime(f1, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .012); g.gain.exponentialRampToValueAtTime(.0008, at + dur); r.connect(fl); fl.connect(g); g.connect(SFXG); r.start(at, Math.random()); r.stop(at + dur + .05); };
    if (down) { shot(t, .45, 160, 50, .2, 'lowpass'); return; }
    shot(t, .22, 520, 140, .16, 'lowpass'); shot(t + .5, .7, 300, 110, .05, 'lowpass');      // the pop, and its faint roll back off the wall
    const o = AC.createOscillator(), g = AC.createGain(), lp = AC.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(250, t); o.frequency.exponentialRampToValueAtTime(70, t + 1.1); lp.type = 'lowpass'; lp.frequency.value = 900;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.03, t + .03); g.gain.exponentialRampToValueAtTime(.0005, t + 1.1); o.connect(lp); lp.connect(g); g.connect(SFXG); o.start(t); o.stop(t + 1.2);      // its rotors winding down, thin and far
  } catch (e) {}
}
// the guns beyond the wall: quick dull thumps, a little uneven, far off
// build 374 (owner: "maybe only two tracer runs and we need the sounds of the rat-ta-tat-tat"): TWO guns, each firing in bursts (about three quarters of a second of fire at ten rounds a second, a third of a second's pause, the two out of step); every round is one tracer and one crack
function wdShots(D, aim) { WD_GUNS.forEach(([gx, gy], i) => { if ((D.T + i * 29) % 64 >= 44 || (D.T + i * 3) % 7) return;      /* (build 404: about eight and a half rounds a second, a heavy gun's rate; was ten) */  const [ax, ay] = aim(gx, gy, i), m = Math.hypot(ax - gx, ay - gy) || 1; D.tz.push([gx, gy, (ax - gx) / m * 24, (ay - gy) / m * 24, 0]); wdGun(i); }); }
// one round heard from beyond the wall (build 404, owner: "Doesn't sound like real guns. It sounds kind of like fake guns ... I don't know what guns sound like at a distance"): heard from a few hundred metres, behind a wall, a heavy gun has NO sharp crack (the air and the wall take the high sounds away): each round is a dull, flat THUMP with a short hollow knock in it, and the street throws it back, so a burst runs together into a rolling thud-thud-thud with a tail. So: a low knock (a tone falling from about 240 to 110 Hz, with its octave so a phone carries it), a soft burst of noise cut off above 900 Hz, every round a little different in loudness and time, and ALL the rounds go through three echoes with feedback (the gun bus), which gives the tail
let WD_GBUS = null;
function wdGunBus() { if (WD_GBUS) return WD_GBUS; const inp = AC.createGain(), dry = AC.createGain(), lp = AC.createBiquadFilter(), wet = AC.createGain(); dry.gain.value = 1; wet.gain.value = .5; lp.type = 'lowpass'; lp.frequency.value = 2000; inp.connect(dry); dry.connect(SFXG);      /* build 455: the echo lets the knock's middle through (was 1100) */
  for (const [dt, fb] of [[.093, .34], [.157, .3], [.241, .24]]) { const d = AC.createDelay(.5), f = AC.createGain(); d.delayTime.value = dt; f.gain.value = fb; inp.connect(d); d.connect(f); f.connect(d); d.connect(lp); } lp.connect(wet); wet.connect(SFXG); return WD_GBUS = inp; }
function wdGun(i) {
  if (!AC || muted || !NOISE || !SFXG) return; try {
    const bus = wdGunBus(), t = AC.currentTime + Math.random() * .014, v = .75 + .4 * Math.random(), k = (i ? 1.18 : 1) * (.96 + .08 * Math.random());
    for (const [f0, f1, gv] of [[240 * k, 110 * k, .3], [520 * k, 250 * k, .26], [1040 * k, 480 * k, .12]]) {      /* build 455 (owner: "Can't hear guns on iPhone"): a phone's speaker gives little below about 400 Hz, so the thump now has a body at 520 to 250 Hz and an octave above it, still dull, no crack */ const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + .07); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gv * v, t + .004); g.gain.exponentialRampToValueAtTime(.0006, t + .11); o.connect(g); g.connect(bus); o.start(t); o.stop(t + .13); }
    const r = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); r.buffer = NOISE; fl.type = 'bandpass'; fl.Q.value = .9; fl.frequency.setValueAtTime(1300 * k, t); fl.frequency.exponentialRampToValueAtTime(500, t + .08); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.42 * v, t + .003);      /* build 455: the knock's noise centred where a phone carries it (1300 to 500 Hz; was a lowpass from 900) */ g.gain.exponentialRampToValueAtTime(.0008, t + .1); r.connect(fl); fl.connect(g); g.connect(bus); r.start(t, Math.random()); r.stop(t + .13);
  } catch (e) {}
}
// the scene's music, made in code in the city music's key: a low tremolo of C and G that swells and brightens, and low drum strokes
// that come quicker and louder as the drone comes in (from one every .62 s to one every .2 s); at the hit it all stops dead
let WD_MUS = null;
function wdMusic(D, stop) {
  if (stop) { if (WD_MUS && AC) { const t = AC.currentTime, M = WD_MUS; WD_MUS = null; try { M.g.gain.cancelScheduledValues(t); M.g.gain.setTargetAtTime(0, t, .012); for (const o of M.os) o.stop(t + .3); if (M.lastG) M.lastG.gain.setTargetAtTime(0, t, .012); } catch (e) {} } return; }
  if (!audio()) return; const t = AC.currentTime, u = clamp(D.T / 600);
  if (!WD_MUS) { try { const g = AC.createGain(), lp = AC.createBiquadFilter(), tr = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain(), os = [65.4, 98, 130.8, 196.6].map((f, i) => { const o = AC.createOscillator(), og = AC.createGain(); o.type = 'sawtooth'; o.frequency.value = f * (1 + (i % 2 ? .003 : -.002)); og.gain.value = i < 2 ? .5 : .28; o.connect(og); og.connect(tr); o.start(t); o.stop(t + 40); return o; });
      lfo.frequency.value = 8.5; lg.gain.value = .35; tr.gain.value = .65; lfo.connect(lg); lg.connect(tr.gain); lfo.start(t); lfo.stop(t + 40); os.push(lfo); lp.type = 'lowpass'; lp.frequency.value = 260; g.gain.value = 0; tr.connect(lp); lp.connect(g); g.connect(OUT); WD_MUS = { g, lp, os, next: t + .3 }; } catch (e) { return; } }
  const M = WD_MUS; M.g.gain.setTargetAtTime(.05 + .2 * u * u, t, .3); M.lp.frequency.setTargetAtTime(260 + 1500 * u * u, t, .3);
  if (t > M.next - .12 && SFXB['timp-c']) { const at = Math.max(t, M.next), b = AC.createBufferSource(), g = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500 + 900 * u; M.n = (M.n || 0) + 1;
    b.buffer = SFXB['timp-c']; b.playbackRate.value = M.n % 4 === 0 ? .75 : .5; g.gain.value = (.5 + .9 * u) * (M.n % 2 ? .7 : 1); b.connect(lp); lp.connect(g); g.connect(OUT); b.start(at); M.last = b; M.lastG = g; M.next = at + (.62 - .42 * u); }
}
function farCrack(thud) {      // a rifle crack from beyond the wall (a short hard burst of noise, then its roll off the heap), or the soft thud of the thing coming down; made in code
  if (!AC || muted || !NOISE) return; try {
    const t = AC.currentTime, shot = (at, dur, f0, f1, v, type) => { const r = AC.createBufferSource(), fl = AC.createBiquadFilter(), g = AC.createGain(); r.buffer = NOISE; fl.type = type; fl.frequency.setValueAtTime(f0, at); fl.frequency.exponentialRampToValueAtTime(f1, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .004); g.gain.exponentialRampToValueAtTime(.0008, at + dur); r.connect(fl); fl.connect(g); g.connect(SFXG); r.start(at, Math.random()); r.stop(at + dur + .05); };
    if (thud) { shot(t, .35, 220, 60, .22, 'lowpass'); return; }
    shot(t, .09, 5200, 1800, .55, 'bandpass'); shot(t + .012, .5, 1400, 300, .3, 'lowpass'); shot(t + .34, .9, 700, 180, .1, 'lowpass');      // the crack, its body, its echo rolling back
  } catch (e) {}
}
// A REAL FIBRE-OPTIC FPV DRONE, side on (build 278, owner, with a photograph of one: "think about how drone flys while unspooling cable -
// ... it's not suspending in air but getting laid out by drone's spool - also drone should look more realistic (goes for level 1 too)"):
// an X-frame racing quad: thin arms (the far pair paler), four motors with their props a soft blur (a thin bar when stopped), the stack
// and camera pod on top, the battery strapped over it, and the fibre spool, a fat canister slung under the frame, the line paying out of
// its rear cap. Drawn in its own units (about 50 across), nose toward dir. Returns the screen point the line leaves the spool.
// build 279 (owner: "can you use image maker to draw drone - i'd say it's worth .15"): the drone is now a painting (sources/drone/,
// gen-drone.py, cut-drone.py): assets/drone-fly.webp (props a blur) and drone-still.webp, toned to the scene's colour; the code drawing
// below stays only until they are in. Each picture 360 px wide drawn 66 units wide, its frame at DRONE_PIC[k].oy, its spool's rear cap at .cap.
const DRONE_PIC = { fly: { cap: [40.6, 83.6], oy: 62 }, still: { cap: [50.1, 69.7], oy: 50 } }, DRONE_W = 66;
if (!XMAS_ONLY) for (const kd of ['fly', 'still']) { const im = new Image(); im.onload = () => { DRONE_PIC[kd].im = im; }; im.src = 'assets/drone-' + kd + '.webp?v=' + PACK_V; }
let droneTint = null;
function fpvDrone(c, x, y, k, rot, dir, col, o = {}) {
  const P = DRONE_PIC[o.still ? 'still' : 'fly'];
  if (!P.im) { const lx = -15.5 * dir * k, ly = 7.3 * k, cs = Math.cos(rot), sn = Math.sin(rot); return [x + lx * cs - ly * sn, y + lx * sn + ly * cs]; }      /* build 406: until its painting is in a drone is not drawn (the old code-drawn drone below is no longer a stand-in) */
  if (P.im) { const s = DRONE_W / P.im.width, w = P.im.width, h = P.im.height;
    if (!droneTint) droneTint = mk(w, 160); const t = droneTint.getContext('2d'); t.globalCompositeOperation = 'source-over'; t.clearRect(0, 0, droneTint.width, droneTint.height); t.drawImage(P.im, 0, 0);
    t.globalCompositeOperation = 'source-atop'; t.fillStyle = col; t.globalAlpha = .5; t.fillRect(0, 0, w, h); t.globalAlpha = 1;      // toned to the scene, its own painting showing through
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k * dir * s, k * s); c.drawImage(droneTint, 0, 0, w, h, -w / 2, -P.oy, w, h);
    if (o.light) { c.fillStyle = 'rgba(255,70,50,.9)'; c.beginPath(); c.arc(-8, 15, 3.2, 0, 7); c.fill(); }
    c.restore();
    const lx = (P.cap[0] - w / 2) * s * dir * k, ly = (P.cap[1] - P.oy) * s * k, cs = Math.cos(rot), sn = Math.sin(rot); return [x + lx * cs - ly * sn, y + lx * sn + ly * cs]; }
  const mot = (mx, my) => { c.fillRect(mx - 1.8, my - 4.2, 3.6, 4.2);
    if (o.still) c.fillRect(mx - 8, my - 5.4, 16, 1.2); else { const a = c.globalAlpha; c.globalAlpha = a * (.35 + .15 * Math.sin(G.t * 1.7 + mx)); c.beginPath(); c.ellipse(mx, my - 5, 11, 1.4, 0, 0, 7); c.fill(); c.globalAlpha = a; } };
  const rr = (x0, y0, w, h, r) => { c.beginPath(); if (c.roundRect) c.roundRect(x0, y0, w, h, r); else c.rect(x0, y0, w, h); c.fill(); };
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(k * dir, k); c.fillStyle = col; const a0 = c.globalAlpha;
  c.globalAlpha = a0 * .55; c.fillRect(-19, -2.4, 38, 1.5); mot(-19, -2); mot(19, -2); c.globalAlpha = a0;      // the far arms and motors
  c.fillRect(-25, -.8, 50, 2.2); mot(-25, -.6); mot(25, -.6);      // the near arms and motors
  rr(-9, -2.8, 18, 3.6, 1); rr(-6, -10, 11, 7.6, 1.5); rr(4, -11.5, 7.5, 7, 2); rr(-5.5, -14.5, 10, 4.2, 1.5);      // frame plate, stack, camera pod forward, battery on top
  c.fillRect(-2, .5, 3, 4); rr(-14, 3.8, 18, 7, 3.4); c.fillRect(-15.5, 3.4, 2.6, 7.8);      // the spool canister under it and its rear cap
  if (o.light) { c.fillStyle = 'rgba(255,70,50,.95)'; c.beginPath(); c.arc(-4, 1.6, .9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,70,50,.2)'; c.beginPath(); c.arc(-4, 1.6, 2.2, 0, 7); c.fill(); }
  c.restore();
  const lx = -15.5 * dir * k, ly = 7.3 * k, cs = Math.cos(rot), sn = Math.sin(rot); return [x + lx * cs - ly * sn, y + lx * sn + ly * cs];
}
// BUILD 287 (owner: "Drone flight looks fake and I'm not sure wire spools out like it should - can we find video or analyze physics").
// HOW A QUADCOPTER FLIES: its four rotors push only along its own up axis, so to move it must LEAN: the lean is the push it needs
// (to speed up or brake, to hold its height against gravity, to hold its speed against the air) turned into an angle. It brakes by
// leaning back (nose up), dives nose down, and its body takes a moment to turn (it flies by the lean it HAS, not the one it wants).
// Its rotors cannot push it DOWN: to dive it throttles back and falls, or (an attack run) pitches far over and drives forward and
// down along its line, a little thrust holding the lean (o.lean, o.lift).
// One tick: aim for a velocity toward the target, find the push for it, lean toward that push, then fly by the push at the lean it
// really has, less the air's drag (part rotor drag, which grows with speed, part plain air, with its square), and a little gusty air.
// It turns to face the way it flies (yaw), seen side on as a short narrowing. Units about 80 a metre, 60 ticks a second (g .22).
const QG = .22, QD1 = .008, QD2 = .0004;
function quadFly(D, tx, ty, o = {}) {
  if (D.vx == null) D.vx = 0; if (D.vy == null) D.vy = 0; if (D.rot == null) D.rot = 0; if (D.sd == null) D.sd = (D.x * .013) % 6.28;
  const vmax = o.vmax || 5, kp = o.kp || .035, kv = o.kv || .12, amax = o.amax || .3, drag = v => QD1 * v + QD2 * v * Math.abs(v);
  let dvx = o.vx != null ? o.vx : (tx - D.x) * kp, dvy = (ty - D.y) * kp; const m = Math.hypot(dvx, dvy); if (m > vmax) { dvx *= vmax / m; dvy *= vmax / m; } if (o.down && D.y < ty - 60) dvy = Math.max(dvy, o.down);
  let ax = (dvx - D.vx) * kv, ay = (dvy - D.vy) * kv; const am = Math.hypot(ax, ay); if (am > amax) { ax *= amax / am; ay *= amax / am; }
  const Tx = ax + drag(D.vx), Ty = Math.min(-(o.lift || .02), ay - QG + drag(D.vy)), lim = o.lean || .8, want = Math.max(-lim, Math.min(lim, Math.atan2(Tx, -Ty)));      /* about 45 degrees at most */
  D.rot += (want - D.rot) * (o.snap || .2); const T = Math.min(Math.hypot(Tx, Ty), -Ty / Math.cos(want), QG * 3);      // held at its lean limit, it never lifts more than it was asked to
  const gu = .02 * Math.sin(G.t * .071 + D.sd) * Math.sin(G.t * .023 + 2 * D.sd), gv = .015 * Math.sin(G.t * .053 + 3 * D.sd);      // gusty air
  D.vx += T * Math.sin(D.rot) - drag(D.vx) + gu; D.vy += -T * Math.cos(D.rot) + QG - drag(D.vy) + gv; D.x += D.vx; D.y += D.vy; if (o.floor != null && D.y > o.floor) { D.y = o.floor; D.vy = Math.min(0, D.vy); }
  const f = D.vx > 1.2 ? 1 : D.vx < -1.2 ? -1 : (D.fd || o.face || 1); D.fd = f; if (D.yaw == null) D.yaw = f; D.yaw += Math.max(-.08, Math.min(.08, f - D.yaw));
}
const quadDir = D => { const y = D.yaw == null ? 1 : D.yaw; return (y < 0 ? -1 : 1) * Math.max(.18, Math.abs(y)); };      // its yaw as drawn: never thinner than a sliver
// where the line leaves its spool's rear cap, in its own world units (fpvDrone's 'fly' picture at k 1)
function spoolAt(D, dir) { const lx = -25.55 * dir, ly = 3.96, c = Math.cos(D.rot || 0), s = Math.sin(D.rot || 0); return [D.x + lx * c - ly * s, D.y + lx * s + ly * c]; }
// THE FIBRE: such spools pay the glass out from inside a fixed canister with almost no pull, so the line leaves the drone nearly at
// rest in the air where the drone just was, and sinks. A hair-thin line (a quarter of a millimetre, about a tenth of a gram a metre)
// falls broadside at a metre or two a second, so it traces the drone's own path, lowest where it is oldest, a long slope back down
// to the ground behind a fast drone, steeper behind a slow one, and lies along the way it came, draped over what it falls on.
// A trail: points oldest first [x, y, vy, rest]; gy the ground's height (a number, or a function of x).
const FIB_VT = 2, FIB_STEP = 10;
function trailNew(ex, ey, gy, back, v) { const T = { p: [], gy }, g = x => typeof gy === 'function' ? gy(x) : gy;
  for (let i = 90; i >= 1; i--) { const x = ex + back * i * 14, y = ey + FIB_VT * i * 14 / Math.max(1, v), gr = g(x); T.p.push(y >= gr ? [x, gr, 0, 1] : [x, y, FIB_VT, 0]); }
  return T; }
function trailTick(T, ex, ey, slope) { if (!T) return; const P = T.p, g = x => typeof T.gy === 'function' ? T.gy(x) : T.gy;      // slope (build 343, Level 2): a hovering drone's line still slants back the way it came, never hangs straight down under it
  if (ex != null) { const L = P[P.length - 1], K = P[P.length - 6]; if (!L || (Math.hypot(ex - L[0], ey - L[1]) > FIB_STEP && (!K || Math.abs(ex - K[0]) > 3.5 * FIB_STEP))) P.push([ex, ey, 0, 0]); }      /* build 357 (owner: "make drone not spool out more thread when it hovers and flies small circles back and forth"): a new length is laid only when it has really gone on (35 units along from the sixth point back), so hovering and circling on the spot lay none; the line still runs to its spool */
  for (const q of P) { if (q[3]) continue; q[2] = Math.min(T.vt || FIB_VT, q[2] + (T.vt ? T.vt * .075 : .15));      /* T.vt: a level's own falling speed (Level 2, build 411); Level 1 unchanged */ q[1] += q[2]; if (slope && ex != null && Math.abs(q[0] - ex) < 140) { const cap = ey + Math.abs(q[0] - ex) * slope; if (q[1] > cap) { q[1] = cap; q[2] = 0; } }      /* only the last stretch by the drone: further back the line sinks free (never strung through the air) */ const gr = g(q[0]); if (q[1] >= gr) { q[1] = gr + .8 * Math.sin(q[0] * .07); q[3] = 1; } }
  if (P.length > 420) P.splice(0, P.length - 420); }
function trailPin(T, x, y) { if (T) T.p.push([x, y, 0, 2]); }      // caught on something (rest 2: it hangs there)
function trailDraw(c, T, X, Y, ex, ey, col, a, w = 1) { if (!T || !T.p.length || a <= 0) return;
  c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); let on = false;
  // build 543 (owner: "cable looks a little to sharp and not rounded"): the links' corners eased twice and drawn as one smooth curve through
  // their midpoints, its two ends where they were (the spool's end held)
  let P = T.p.map(q => [X(q[0]), Y(q[1])]); if (ex != null) P.push([ex, ey]);
  for (let r = 0; r < (T.smooth || 2) && P.length > 2; r++) P = P.map((q, i) => i === 0 || i === P.length - 1 ? q : [(P[i - 1][0] + 2 * q[0] + P[i + 1][0]) / 4, (P[i - 1][1] + 2 * q[1] + P[i + 1][1]) / 4]);
  c.moveTo(P[0][0], P[0][1]); if (P.length < 3) for (let i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]);
  else { for (let i = 1; i < P.length - 1; i++) c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); c.lineTo(P[P.length - 1][0], P[P.length - 1][1]); }
  c.stroke(); c.restore(); }
function drawWallDrone(cam) {
  const D = G.wd; if (!D || D.ph === 'gone') return;
  const c = ctx, X = q => q - cam, Y = q => GY + q, pre = D.ph === 'pre', x = pre ? VW + 500 : X(D.x), y = pre ? 0 : Y(D.y), base = mix(layerCol(.92)[0], layerCol(.92)[1], warm(clamp(x / VW))), fall = D.ph === 'fall', lit = D.lit || 0;
  // the searchlight: one soft pale beam from a lamp hidden behind the heap, widening up into the sky and fading out beyond what it points at
  if (D.beam > .01 && D.bx != null) { const lx = X(WD_LAMP[0]), ly = Y(WD_LAMP[1]), tx = X(D.bx), ty = Y(D.by), d = Math.hypot(tx - lx, ty - ly) || 1, ux = (tx - lx) / d, uy = (ty - ly) / d, far = d + 520, ex = lx + ux * far, ey = ly + uy * far, w0 = 5, w1 = 5 + far * .04, g = c.createLinearGradient(lx, ly, ex, ey), a = .2 * D.beam;
    g.addColorStop(0, `rgba(226,234,246,${(a * 1.2).toFixed(3)})`); g.addColorStop(d / far, `rgba(226,234,246,${(a * .7).toFixed(3)})`); g.addColorStop(1, 'rgba(226,234,246,0)');
    c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(lx - uy * w0, ly + ux * w0); c.lineTo(ex - uy * w1, ey + ux * w1); c.lineTo(ex + uy * w1, ey - ux * w1); c.lineTo(lx + uy * w0, ly - ux * w0); c.closePath(); c.fill(); c.restore(); }
  if (D.beam2 > .01 && D.b2) { const lx = X(WD_LAMP2[0]), ly = Y(WD_LAMP2[1]), tx = X(D.b2[0]), ty = Y(D.b2[1]), d = Math.hypot(tx - lx, ty - ly) || 1, ux = (tx - lx) / d, uy = (ty - ly) / d, far = d + 300, ex = lx + ux * far, ey = ly + uy * far, w0 = 5, w1 = 5 + far * .04, g = c.createLinearGradient(lx, ly, ex, ey), a = (.15 + .05 * (D.k2 || 0)) * D.beam2;      // the second light: the same soft beam, a little fainter
    g.addColorStop(0, `rgba(226,234,246,${(a * 1.2).toFixed(3)})`); g.addColorStop(.6, `rgba(226,234,246,${(a * .6).toFixed(3)})`); g.addColorStop(1, 'rgba(226,234,246,0)');
    c.save(); c.fillStyle = g; c.beginPath(); c.moveTo(lx - uy * w0, ly + ux * w0); c.lineTo(ex - uy * w1, ey + ux * w1); c.lineTo(ex + uy * w1, ey - ux * w1); c.lineTo(lx + uy * w0, ly - ux * w0); c.closePath(); c.fill(); c.restore(); }
  // the tracers: short bright strokes along their way, a faint wider glow under each (build 352, owner: "red tracers should not be red just lit up": a pale warm white; do not bring back the red)
  if (D.tz.length) { c.save(); c.lineCap = 'round'; for (const q of D.tz) { const m = Math.hypot(q[2], q[3]) || 1, x1 = X(q[0]), y1 = Y(q[1]), x0 = x1 - q[2] / m * 20, y0 = y1 - q[3] / m * 20, a = Math.min(1, q[4] / 3) * (1 - smooth(45, 70, q[4]));
      c.strokeStyle = `rgba(255,236,200,${(.2 * a).toFixed(3)})`; c.lineWidth = 4.5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = `rgba(255,246,226,${(.95 * a).toFixed(3)})`; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); } c.restore(); }
  // how much of the beam falls on a point of the picture (0 outside it)
  const inBeam = (px, py) => { if (!(D.beam > .01) || D.bx == null) return 0; const lx = X(WD_LAMP[0]), ly = Y(WD_LAMP[1]), tx = X(D.bx), ty = Y(D.by), d = Math.hypot(tx - lx, ty - ly) || 1, ux = (tx - lx) / d, uy = (ty - ly) / d, sA = (px - lx) * ux + (py - ly) * uy, w = 5 + sA * .04; return sA > 0 ? D.beam * smooth(w * 1.7, w * .6, Math.abs((py - ly) * ux - (px - lx) * uy)) : 0; };
  // the two that follow: faint dark specks in the night sky, pale only where the light's edge brushes them
  // the far burst on the crane's machinery house (build 352, owner: "a decently sized explosion ... with a boom"): a white flash that lights the sky round it, a fireball of rolling blobs that swells, climbs and cools from white-yellow through orange to dark red and turns to smoke, a glow left on the crane for a few seconds, and then a thick column of smoke leaning with the wind, which stays. In code. No pieces, no people.
  if (D.boom) { const [bx, by] = wdCrane(cam), t = D.boom.t, dk = mix(portCol(.2, bx, .45), [40, 45, 56], .64).map(v => v | 0)      /* build 358 (owner: "can we make smoke not black but grey to match distances"): the far crane's own misted tone, a step darker, not near-black */, blob = (qx, qy, r, col, a) => { if (a <= .004 || r <= 0) return; const g = c.createRadialGradient(qx, qy, 0, qx, qy, r); g.addColorStop(0, `rgba(${col},${Math.min(1, a).toFixed(3)})`); g.addColorStop(.55, `rgba(${col},${Math.min(1, a * .6).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(qx - r, qy - r, 2 * r, 2 * r); };
    // the column that stays (build 359, owner: "smoke can trickle to top edge of frame"): a thin thread of puffs that climbs all the way up out of the top of the picture, leaning with the wind, widening and thinning as it goes; a new puff every half second for as long as the level lasts
    // build 361 (owner: "the smoke needs to be less puffs and more continous"): ONE plume, a ribbon along the way the smoke climbs (fast at first, then steadily, leaning left with the wind), widening with age, drawn three times at lessening widths so its edges are soft, strongest low down and thinning to nothing at its top; slow billows drift up it
    { const T2 = Math.min(4200, t - 270); if (T2 > 6) { const at = a => { const up = a * .16;      /* build 374 (owner: "then a plume should start and go up slowly (not formed all at once)"): it starts as the fire dies and its top climbs steadily, about ten units a second: the top of the picture after half a minute or more */  return [bx - up * .42 + Math.sin(a * .011 - t * .016) * (3 + a * .012), by - 10 - up, 5 + a * .034]; }, n = Math.max(2, Math.ceil(T2 / 40)), pts = []; for (let i = 0; i <= n; i++) pts.push(at(T2 * i / n));
        const [x0, y0] = pts[0], [x1, y1] = pts[n], g = c.createLinearGradient(x0, y0, x1, y1), A = .34 * Math.min(1, T2 / 120), col = dk.join(','); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(Math.min(.2, 30 / T2), `rgba(${col},${A.toFixed(3)})`); g.addColorStop(.6, `rgba(${col},${(A * .6).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`);
        c.save(); c.fillStyle = g; for (const k of [1, .68, .38]) { c.beginPath(); for (let i = 0; i <= n; i++) { const q = pts[i], r = pts[Math.min(n, i + 1)], o = pts[Math.max(0, i - 1)], dx = r[0] - o[0], dy = r[1] - o[1], d = Math.hypot(dx, dy) || 1, w = q[2] * k * (1 + .18 * Math.sin(i * 1.3 + t * .01)); c[i ? 'lineTo' : 'moveTo'](q[0] - dy / d * w, q[1] + dx / d * w); }
          for (let i = n; i >= 0; i--) { const q = pts[i], r = pts[Math.min(n, i + 1)], o = pts[Math.max(0, i - 1)], dx = r[0] - o[0], dy = r[1] - o[1], d = Math.hypot(dx, dy) || 1, w = q[2] * k * (1 + .18 * Math.sin(i * 2.1 - t * .008)); c.lineTo(q[0] + dy / d * w, q[1] - dx / d * w); } c.closePath(); c.fill(); } c.restore(); } }
    { const sky = Math.max(0, 1 - t / 34); if (sky > 0) blob(bx, by - 14, 200 + 4 * t, '255,214,160', .24 * sky * sky); }      // the sky lit round it for a moment
    if (WD_BOOM.im) { const M = WD_BOOM, A = M.at, n = A.length; let f = 0; while (f < n - 1 && t >= A[f + 1]) f++; const u = f < n - 1 ? (t - A[f]) / (A[f + 1] - A[f]) : 0, end = 1 - smooth(A[n - 1] + 10, A[n - 1] + 130, t), put = (q, al, k) => { if (al <= .01) return; const W = M.w * k, H = M.h * k; c.globalAlpha = al; c.drawImage(M.im, (q % 4) * M.tw, Math.floor(q / 4) * M.th, M.tw, M.th, bx - M.ox * W, by - M.oy * H, W, H); };
      c.save(); put(f, (f < n - 1 ? 1 - smooth(.45, 1, u) : 1) * end, 1 + .05 * u); if (f < n - 1) put(f + 1, smooth(0, .62, u), .95 + .05 * u); c.restore();      /* each still grows a little on the spot it burns on as it gives way to the next */
      { const hz = smooth(0, 10, t) * (1 - smooth(60, 260, t)); if (hz > .01) { c.save(); c.globalCompositeOperation = 'lighter'; blob(bx, by - 16, 92 + t * .15, '255,160,84', .13 * hz); c.restore(); } } }      /* its warmth in the mist */
    c.save(); c.globalCompositeOperation = 'lighter';
    /* (build 406: no code-drawn fireball as a stand-in while its pictures load) */      // (until its pictures are in: the blobs drawn in code)
    { const core = Math.max(0, 1 - t / 10); if (core > 0) blob(bx, by - 2, 16 + 3 * t, '255,246,226', .8 * core); } c.restore();      // the white heart of the first instant
    blob(bx, by - 2, 12, '255,150,70', (.3 + .12 * Math.sin(t * .37) * Math.sin(t * .11)) * smooth(420, 80, t) * smooth(20, 60, t)); }      // what still burns on the crane, small, flickering, dying down
  const inBeam2 = (px, py) => { if (!(D.beam2 > .01) || !D.b2) return 0; const lx = X(WD_LAMP2[0]), ly = Y(WD_LAMP2[1]), tx = X(D.b2[0]), ty = Y(D.b2[1]), d = Math.hypot(tx - lx, ty - ly) || 1, ux = (tx - lx) / d, uy = (ty - ly) / d, sA = (px - lx) * ux + (py - ly) * uy, w = 5 + sA * .04; return sA > 0 ? D.beam2 * smooth(w * 1.7, w * .6, Math.abs((py - ly) * ux - (px - lx) * uy)) : 0; };
  for (const m of D.m || []) { if (m.gone) continue; const mx = X(m.x), my = Y(m.y); if (mx < -80 || mx > VW + 120 || my < -1400) continue; const l = Math.max(inBeam(mx, my), inBeam2(mx, my));
    fpvDrone(c, mx, my, WD_K * .92 * (m.k || 1), m.rot, quadDir(m), css(mix(base, [18, 20, 26], .35)), {}); if (l > .03) { const r = 9, g = c.createRadialGradient(mx, my, 0, mx, my, r); g.addColorStop(0, `rgba(255,255,250,${Math.min(1, l).toFixed(3)})`); g.addColorStop(.22, `rgba(244,248,255,${(.55 * l).toFixed(3)})`); g.addColorStop(1, 'rgba(236,242,255,0)'); c.fillStyle = g; c.fillRect(mx - r, my - r, 2 * r, 2 * r); } }
  if (x < -80 || x > VW + 200 || y > GY + 40) return;
  // build 374 (owner: "the drones should be dark and then become points of light almost when light shines on them... think realistics"): far off at night a drone is a dark speck with no light of its own; caught in the searchlight it does not turn pale, it GLINTS: one small hard point of white with a tight glow
  const u = fall ? clamp(D.t / 140) : 0, dark = css(mix(base, [18, 20, 26], .35)), glint = (gx, gy, k) => { if (k < .03) return; const r = 9, g = c.createRadialGradient(gx, gy, 0, gx, gy, r); g.addColorStop(0, `rgba(255,255,250,${Math.min(1, k).toFixed(3)})`); g.addColorStop(.22, `rgba(244,248,255,${(.55 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(236,242,255,0)'); c.fillStyle = g; c.fillRect(gx - r, gy - r, 2 * r, 2 * r); };
  fpvDrone(c, x, y, WD_K, D.rot, -1, dark, { still: fall }); glint(x, y, lit * (fall ? .55 + .45 * Math.sin(D.t * .9) : 1));      // (falling, it flashes as it tumbles)
  // build 350 (owner: "We probably can't see line from where we're at either - what if we just see a glint of like from spot light"): its line is far too thin to see from here: it shows ONLY where the searchlight crosses it, a short thread of glints behind the drone, sliding as the beam moves, coming down with it
  if (D.tr && D.tr.p.length) { const P = D.tr.p, [sx, sy] = wdSpool(D); let qx = D.thud ? null : X(sx), qy = D.thud ? null : Y(sy); c.save(); c.lineWidth = 1; c.lineCap = 'round';
    for (let i = P.length - 1; i >= Math.max(0, P.length - 70); i--) { const px = X(P[i][0]), py = Y(P[i][1]); if (qx != null) { const a = inBeam((px + qx) / 2, (py + qy) / 2) * (.55 + .45 * Math.sin(P[i][0] * .9 + G.t * .22));
        if (a > .04) { c.strokeStyle = `rgba(244,247,252,${Math.min(.9, a * .95).toFixed(3)})`; c.beginPath(); c.moveTo(qx, qy); c.lineTo(px, py); c.stroke(); } } qx = px; qy = py; }
    c.restore(); }
  if (fall) { const k = clamp(D.t / 60), px = X(D.hx), py = Y(D.hy);      // where it was hit, a soft grey puff that spreads and fades (no fire, no pieces, no smoke line)
    c.save(); const rgb = base.map(v => Math.round(v)).join(','); for (const [ox, oy, r0] of [[0, 0, 7], [-5, -2, 5], [5, -4, 6], [2, 4, 5], [-2, -7, 5]]) { const qx = px + ox * (1 + 2 * k), qy = py + oy * (1 + 2 * k) - 8 * k, rr = r0 * (1 + 2.5 * k), g = c.createRadialGradient(qx, qy, 0, qx, qy, rr); g.addColorStop(0, `rgba(${rgb},${(.34 * (1 - k)).toFixed(3)})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(qx - rr, qy - rr, 2 * rr, 2 * rr); }
    c.restore(); }
}
// THE TANK (build 52; owner, with pictures of a modern main battle tank side on: "then a rumbling tank (see pics and scale)"). One painted
// picture (sources/tank: gen-tank.py, cut-tank.py; assets/tank.webp), no markings, gun level, toned to its level like the port: on its own
// level between the rails and the fence (p .7), well behind him, at real scale (2.6 m high against a man's 1.8 m; 61 px a metre at p .7).
// It waits past the drone and, as he comes, rolls slowly toward the town (about 5 km/h) with a little shudder and a low rumble made in code.
// build 164 (owner: "make it slower and much louder"): TANK_V its speed on the road (was 2.2), TANK_LOUD how much louder than build 160's
const TANK_V = .8, TANK_LOUD = 3;      // build 197 (owner: "tank should go pretty slow"): .8 (was 1.4)      // build 166 (owner: "tank should be even louder"): 3 (was 1.8)
const TANK_IN = 1050, TANK_AFTER = 450, TANK_HEAR = 120, TANK_PRE = 420;      /* build 168: the drums begin sooner (heard 120 past the men, was 300) and run 7 s */      /* build 166: heard 300 past the men (was 150), so the calm city music has settled before it comes */      // build 163: heard from TANK_HEAR, seen TANK_PRE ticks later (TANK_AFTER is no longer used)      // build 120: how far ahead of him the tank starts when it follows the two men's scene
// build 119: TANK.go is where the gate opens and the tank comes out through it
const TANK = { a: 9650, p: .95, k: .289, gnd: 869, deck: [60, 330, 405], go: 9300, run: 380 }; let TANK_IM = null, TANK_SND = null;      // build 108 (owner: "The tank should roll by well before barricade"): it sets off as he reaches 8500 (was 9400), so it rolls out and stops by the barricade while he is still well back
// BUILD 160 (owner: "Tank should pass a little sooner, can be behind fence. Animate the wheels and turret slightly, get the sound of treads
// clunking and engine louder so it really shocks. Should be shockingly big"): it now rolls along the lane BEHIND the lane's chain-link
// fence (TANK_LP, laneFence() drawn after it), half as big again as life (TANK_BIG), and sets off half a screen after the two men (was
// one). Its picture is cut in three at the bake (TK): the body, the turret (above the hull deck, y < 394) and the gun (x >= 1505): the
// six road wheels' and the drive sprocket's hubs turn as it rolls (each a disc of the picture turned about its hub, TK.wheels, at the
// speed it rolls), the turret slowly swings a little (seen side on: it narrows a touch about its ring, the gun more) and the gun lifts and
// settles. The tracks clank (tankClank(): a metallic clank made in code for each link that comes round, a heavier one every few).
// build 162 (owner: "scale tank to the exact right size"): TRUE size at its depth: he stands 147 px at p 1 (283 px of picture at CHR_K .52) for
// 1.8 m, 82 px a metre; the painted tank is 250 of its pixels a metre (9.7 m long with the gun, 2399 px), so TANK.k * TANK_BIG / TANK.p = 82 / 250
const TANK_LP = .95,      /* build 879 (owner: "the tank can be redone and put in front of fence instead of behind"): on the road's far edge, in front of the lane fence (was .86, behind it: do not bring back) */ TANK_BIG = (75 / 248) / (.289 / .95);      /* build 163: the Abrams, 248 of its pixels a metre (TK.pxm) */
// build 163 (owner: "tanks should be M1A2 SEPv3"; "yes make the abrams painting"): the picture is now an M1A2 SEPv3 Abrams (sources/tank:
// gen-abrams.py, cut-abrams.py; assets/abrams.webp; the Leopard 2 of build 52 kept as sources/tank/tank.png). Its measures: 248 of its pixels
// a metre (hull 7.9 m, 9.8 m with the gun), ground row 869; the turret is cut above its bustle and hull deck (y < 391 to x 502, y < 447 to
// x 1590), the gun from x 1590 (y < 430); seven road wheels and the rear sprocket (TK.spr its pitch radius)
const TK = { cuts: [[0, 0, 502, 391], [502, 0, 1088, 447]], gunX: 1590, gunY: 430, ring: 1046, root: [1596, 327], wheels: [[409, 753, 52], [596, 753, 52], [782, 753, 52], [970, 753, 52], [1159, 753, 52], [1346, 753, 52], [1573, 753, 52], [248, 623, 58]], roll: 80, spr: 70, pxm: 248 };
// BUILD 884 (owner: "the tank can be redone"): painted in COLOUR over the old outline (sources/barrier/sheet.png, cut by sources/tank/cut-colour.py), so every mark in TK still fits; the
// picture is half size (TANK_W, TANK_H are its measures in TK's pixels). It keeps its own colours in the scene's light (sceneLit), no longer one flat grey tone (do not bring back).
const TANK_W = 2441, TANK_H = 873;
function sceneLit(q, im, i, w, h) {      /* a coloured painting in the scene's light: 0 the cool side, 1 the warm */ q.globalCompositeOperation = 'destination-over'; for (let j = 0; j < 4; j++) q.drawImage(im, 0, 0, w, h);      /* its soft edges filled first, or the tint shows along them as a pale line */ q.globalCompositeOperation = 'source-atop'; q.fillStyle = css(layerCol(.95)[i], .2); q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'multiply'; q.fillStyle = css(i ? [186, 164, 130] : [152, 166, 194]); q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 0, 0, w, h); q.globalCompositeOperation = 'source-over'; }
function bakeTank(im) { const out = {}, k = im.width / TANK_W, W = TANK_W, H = TANK_H, cv = (w, h) => { const c = mk(Math.round(w * k), Math.round(h * k)), q = c.getContext('2d'); q.scale(k, k); return [c, q]; }; for (const [n, i] of [['cool', 0], ['warm', 1]]) { const [c, q] = cv(W, H); q.drawImage(im, 0, 0, W, H); sceneLit(q, im, i, W, H); out[n] = c;
    const box = (q, x, y, w, h) => { q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); q.drawImage(c, 0, 0, W, H); q.restore(); };
    { const [d, dq] = cv(TK.gunX, 447); for (const b of TK.cuts) box(dq, ...b); out[n + 'Tur'] = d; } { const [d, dq] = cv(W - TK.gunX, TK.gunY); dq.drawImage(c, -TK.gunX, 0, W, H); out[n + 'Gun'] = d; }
    const [b, bq] = cv(W, H); bq.drawImage(c, 0, 0, W, H); for (const [x, y, w, h] of TK.cuts) bq.clearRect(x, y, w, Math.min(h, 391));      /* below the hull deck the body keeps the turret's underside, so no gap opens as it swings */ bq.clearRect(TK.gunX, 0, W - TK.gunX, TK.gunY); bq.globalCompositeOperation = 'destination-out'; for (const [hx, hy, r] of TK.wheels) { bq.beginPath(); bq.arc(hx, hy, r, 0, 7); bq.fill(); } out[n + 'Body'] = b; }      /* the hubs cut out too, so each is drawn once, turned */
  return out; }
// BUILD 164 (owner: "let's animate... make it slower and much louder"): the Abrams rolls by real frames: a Google video of the painting
// (sources/tank: video-abrams.py, abrams-roll.mp4), the camera kept with it, its wheels and tracks turning and its turret
// moving only a touch, the gun level; 35 pictures (video frames 33 to 135, every third: a loop), loaded as he
// nears the port (it is the painting with code-turned wheels, tankParts below, until they are in). Each covers TROLL_BOX in the painting's
// pixels; the frames step with the distance it rolls, TROLL_PX of the painting's pixels a picture (the track runs about 2 video pixels a video
// frame), so the tracks keep pace with the ground. Toned for the light at draw time through one scratch canvas (TROLL_C), as bakeTank tones.
// Build 884: only its wheels and tracks are frames now (assets/abrams-gear.pack, the same clip, in the painting's colours); the hull is one still picture and the turret and gun move in code.
const TROLL = [], TROLL_BOX = [0, 540, 2441, 333.3], TROLL_PX = 12.9; let TROLL_C = null;
function tankFrame(T, n, c) {
  const im = TROLL[Math.floor(T.vf || 0) % TROLL.length]; if (!im) return;
  if (!TROLL_C) TROLL_C = mk(im.width, im.height); const q = TROLL_C.getContext('2d');
  q.globalCompositeOperation = 'copy'; q.drawImage(im, 0, 0); sceneLit(q, im, n === 'warm' ? 1 : 0, im.width, im.height);
  c.drawImage(TROLL_C, TROLL_BOX[0], TROLL_BOX[1], TROLL_BOX[2], TROLL_BOX[3]);
}
// the tank drawn in its picture's own pixels (the caller has scaled to it): the body, the turning wheel hubs, the turret and the gun
function tankParts(T, n, c = ctx) {
  const im = TANK_IM, u = T.ru || 0, sw = .5 - .5 * Math.cos(Math.min(1, u / 520) * Math.PI), sT = 1 - .02 * sw, sG = 1 - .12 * sw, el = -.011 * Math.sin(u / 95) * Math.min(1, u / 120);
  c.drawImage(im[n + 'Body'], 0, 0, TANK_W, TANK_H);
  if (TROLL.ready) tankFrame(T, n, c); else for (const [hx, hy, r] of TK.wheels) { c.save(); c.beginPath(); c.arc(hx, hy, r + 2, 0, 7); c.clip(); c.translate(hx, hy); c.rotate((T.rot || 0) * TK.roll / (hx < 300 ? TK.spr : TK.roll)); c.translate(-hx, -hy); c.drawImage(im[n], 0, 0, TANK_W, TANK_H); c.restore(); }
  c.save(); c.translate(TK.ring, 0); c.scale(sT, 1); c.translate(-TK.ring, 0); c.drawImage(im[n + 'Tur'], 0, 0, TK.gunX, 447); c.restore();
  const rx = TK.ring + (TK.root[0] - TK.ring) * sT, ry = TK.root[1];
  c.save(); c.translate(rx, ry); c.rotate(el); c.scale(sG, 1); c.translate(-TK.root[0], -ry); c.drawImage(im[n + 'Gun'], TK.gunX, 0, TANK_W - TK.gunX, TK.gunY); c.restore();
}
function tankSound(v, pan = 0) {
  if (!AC || muted) { if (TANK_SND) TANK_SND.g.gain.value = 0; return; }
  if (!TANK_SND) { try {
    const g = AC.createGain(), lp = AC.createBiquadFilter(), o = AC.createOscillator(), o2 = AC.createOscillator(), n = AC.createBufferSource(), nb = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = nb.getChannelData(0), nf = AC.createBiquadFilter(), ng = AC.createGain();
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; n.buffer = nb; n.loop = true; nf.type = 'lowpass'; nf.frequency.value = 140; ng.gain.value = .9;
    g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 170; o.type = 'sawtooth'; o.frequency.value = 37; o2.type = 'square'; o2.frequency.value = 9.5;      // the engine, and the tracks' slow clatter
    const og = AC.createGain(); og.gain.value = .35; o2.connect(og);
    const pn = AC.createStereoPanner ? AC.createStereoPanner() : AC.createGain(); pn.connect(SFXG);      /* build 163: all the tank's sound through one panner, so it comes from where it is */
    o.connect(lp); og.connect(lp); n.connect(nf); nf.connect(ng); ng.connect(lp); lp.connect(g); g.connect(pn); o.start(); o2.start(); n.start(); TANK_SND = { g, pn };
  } catch (e) { return; } }
  // build 71 (owner: "need rumbling sound - check that free sound site"): a recorded rumble (assets/sfx/tank-rumble.mp3: a heavy engine
  // loop and a low rumble from OpenGameArt, see CREDITS.txt), looped, takes the place of the code engine once it has loaded
  if (!TANK_SND.rec && SFXB['tank-rumble']) { try { const r = AC.createBufferSource(), rg = AC.createGain(); r.buffer = SFXB['tank-rumble']; r.loop = true; rg.gain.value = 0; r.connect(rg); rg.connect(TANK_SND.pn); r.start(); TANK_SND.rec = rg; } catch (e) {} }
  // build 161 (owner, with a recording of tank tracks rattling: "here's some sound of tank treads you can layer on"): assets/sfx/tank-tracks.mp3
  // (the owner's file, sources/tank/track-rattle-owner.mp3, made mono and into a 4.5 s loop), looped under the engine while it rolls
  if (!TANK_SND.trk && SFXB['tank-moving']) { try { const r = AC.createBufferSource(), rg = AC.createGain(); r.buffer = SFXB['tank-moving']; r.loop = true; rg.gain.value = 0; r.connect(rg);      /* build 167 (owner, with a new recording: "this tank movement is better, the other one sounds like drums when you lowered freq"): assets/sfx/tank-moving.mp3 (sources/tank/tank-moving-owner.mp3, 10 to 31 s, a 20 s loop), at its own pitch; the rattle of builds 161/162 is out */ rg.connect(TANK_SND.pn); r.start(); TANK_SND.trk = rg;      /* build 162 (owner: "way too high pitched"): played at .6 of its speed (about 9 semitones down) through a low-pass */ } catch (e) {} }
  const t = AC.currentTime, roll = G.tank && G.tank.go ? clamp(G.tank.v / TANK_V) ** 1.3 : G.tank && G.tank.pre != null ? 1 : 0;      // build 197: the tracks fade with its speed as it brakes (was on or off at v .3)
  // build 197: the Abrams' gas turbine: a soft whine that rises with its speed and falls as it slows, to a low idle whine when it stands
  if (!TANK_SND.wh) { try { const o = AC.createOscillator(), o2 = AC.createOscillator(), bp = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; o2.type = 'triangle'; bp.type = 'bandpass'; bp.Q.value = 6; g.gain.value = 0;
    o.connect(bp); o2.connect(bp); bp.connect(g); g.connect(TANK_SND.pn); o.start(); o2.start(); TANK_SND.wh = { o, o2, bp, g }; } catch (e) {} }
  if (TANK_SND.wh) { const s = G.tank && G.tank.go ? clamp(G.tank.v / TANK_V) : 1, f = 640 + 460 * s; TANK_SND.wh.o.frequency.setTargetAtTime(f, t, .5); TANK_SND.wh.o2.frequency.setTargetAtTime(f * 1.503, t, .5); TANK_SND.wh.bp.frequency.setTargetAtTime(f * 1.2, t, .5);
    TANK_SND.wh.g.gain.cancelScheduledValues(t); TANK_SND.wh.g.gain.setTargetAtTime(v * (.05 + .05 * s), t, .4); TANK_SND.wh.g.gain.setTargetAtTime(0, t + .5, .4); }
  if (TANK_SND.pn.pan) TANK_SND.pn.pan.setTargetAtTime(pan, t, .2);
  for (const [g, k] of [...(TANK_SND.rec ? [[TANK_SND.g.gain, 0], [TANK_SND.rec.gain, 2.6]] : [[TANK_SND.g.gain, 1]]), ...(TANK_SND.trk ? [[TANK_SND.trk.gain, 2.4 * roll]] : [])]) { g.cancelScheduledValues(t); g.setTargetAtTime(v * k, t, .3); g.setTargetAtTime(0, t + .5, .4); }
}
// THE DRUMS BEFORE IT (build 167, owner: "a long booming ominous drums before it shows up might be best lead up"): while it is heard and
// not yet seen (TANK_PRE, 6 s), deep strokes on our timpani tuned an octave and more down (timp-c at .48, CC0), each with a low thump
// under it (a 46 Hz sine falling away over two seconds) for weight: far apart and soft at first, closer and louder, the last a double
// stroke as it rolls into the picture. Through OUT with the music (they are its music here), low-passed so they boom.
const TANK_DRUMS = [[0, .45], [96, .55], [180, .65], [252, .75], [312, .85], [360, .95], [396, 1.05], [420, 1.25], [432, .9]];      // build 168 (owner: "make drums louder and earlier"): over 7 s, louder
function tankDrums(T) {
  if (!audio()) return;
  for (const [at, k] of TANK_DRUMS) if (T.pre === at + 1) {
    const t = AC.currentTime + .02, out = AC.createGain(), lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; out.gain.value = 1.6 * k; lp.connect(out); out.connect(OUT);
    if (SFXB['timp-c']) { const b = AC.createBufferSource(); b.buffer = SFXB['timp-c']; b.playbackRate.value = .48; b.connect(lp); b.start(t); }
    const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(58, t); o.frequency.exponentialRampToValueAtTime(42, t + 1.6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.8, t + .02); g.gain.exponentialRampToValueAtTime(.0005, t + 2.2); o.connect(g); g.connect(lp); o.start(t); o.stop(t + 2.3);
  }
}
// the tracks' clank (build 160): one short metallic clank made in code (a few inharmonic ringing tones, a click of noise and a low thud), played
// for each track link that comes round over the sprocket, each a little different in pitch and loudness, a heavier one every few
let CLANK_B = null;
function tankClank(T) {
  if (!AC || muted || !SFXG) return;
  if (!CLANK_B) { const sr = AC.sampleRate, n = sr * .16 | 0; CLANK_B = AC.createBuffer(1, n, sr); const d = CLANK_B.getChannelData(0);
    const tones = [[610, .5, 38], [1180, .35, 46], [1930, .25, 60], [2870, .16, 75]];
    for (let i = 0; i < n; i++) { const t = i / sr; let v = 0; for (const [f, a, k] of tones) v += a * Math.sin(2 * Math.PI * f * t + f) * Math.exp(-k * t);
      v += (Math.random() * 2 - 1) * .7 * Math.exp(-260 * t) + .9 * Math.sin(2 * Math.PI * 62 * t) * Math.exp(-28 * t); d[i] = v * .45 * Math.min(1, t * 2000); } }
  const pitch = 47;      /* build 163: the Abrams' track pitch, about .19 m */      // a link's length along the track, in the picture's pixels
  T.link = (T.link || 0) + T.v * tankP(T) / (pitch * tankK(T)); if (T.link < 1) return; T.link -= 1; T.links = (T.links || 0) + 1;
  const near = 1 - smooth(300, 2600, Math.abs(T.a - P.x)); if (near <= 0) return;
  try { const s = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter(), heavy = T.links % 4 === 0;
    s.buffer = CLANK_B; s.playbackRate.value = ((heavy ? .72 : .9) + Math.random() * .22) * .55; f.type = 'lowpass'; f.frequency.value = 500 + 900 * near;      /* build 162: lower, like the rattle */
    g.gain.value = (heavy ? .55 : .22 + Math.random() * .14) * near * TANK_LOUD; s.connect(f); f.connect(g); g.connect(TANK_SND && TANK_SND.pn || SFXG); s.start(); } catch (e) {}
}
// FAR GUNFIRE (build 72, owner: "There should be sounds of far off gunfire as they near barrier at end"): a 32 s loop of sparse
// distant shots, short bursts and one far boom (assets/sfx/far-gunfire.mp3: CC0 recordings from OpenGameArt, muffled and given a long
// echo; see CREDITS.txt), coming in as he nears the barricade and loudest at it. Heard only: nothing of it is shown.
let GUN_SND = null;
function farGunfire() {
  if (!AC || muted || !SFXB['far-gunfire']) { if (GUN_SND) GUN_SND.gain.value = 0; return; }
  if (!GUN_SND) { try { const r = AC.createBufferSource(), g = AC.createGain(); r.buffer = SFXB['far-gunfire']; r.loop = true; g.gain.value = 0; r.connect(g); g.connect(SFXG); r.start(); GUN_SND = g; } catch (e) { return; } }
  const v = .5 * smooth(8700 + 960, 9500 + 960, P.x) * (G.state === 'end' ? .5 : 1), t = AC.currentTime;
  GUN_SND.gain.cancelScheduledValues(t); GUN_SND.gain.setTargetAtTime(v, t, .6); GUN_SND.gain.setTargetAtTime(0, t + .6, .5);      // falls silent by itself if the level stops ticking it
}
// BUILD 197 (owner: "can the tank stop right in front of him and just stay there... think about sounds of tank stopping"): it no longer rolls
// on into the town. Coming in from the right toward him, it brakes at a steady rate (a heavy thing slowing, not easing in) so that it
// stops with its gun's muzzle TANK_STOP_GAP ahead of him on the screen, never over him, and stays there, idling, for good. Its sounds
// of stopping: the tracks' recording fades with its speed (at its own pitch); the turbine's whine falls; in the last second the tracks
// squeal; as it halts, the tracks clank and settle with a deep thud, and the hull nods forward on its suspension and rocks back
// (T.pitch, a damped spring drawn in drawTank); then only the idling engine and the turbine's low whine. The music comes back 4 s after.
const TANK_STOP_GAP = 70, TANK_BRAKE = 100, TANK_BAR_GAP = 60;      // screen units between his front and the muzzle; road units it takes to brake from full speed
function tankBrake(T, v) {
  if (T.stopAt) return 0;
  const cam = G.camDraw ?? G.cam, W = TANK_W * tankK(T), aT = (T.held ? null : T.aT) ?? Math.min(tankAt(T, P.x - cam + TANK_STOP_GAP + W / 2), tankAt(T, BB.x - cam - TANK_BAR_GAP - W / 2)), d = T.a - aT;      /* build 256: never stopping against the barricade (TANK_BAR_GAP screen units clear of its back painting), even if he has walked far on */      /* while he stands held it aims at the spot in front of him as the camera settles */      // once braking, the stop is fixed (he may walk on; it does not chase him)
  const vb = Math.sqrt(2 * (TANK_V * TANK_V / (2 * TANK_BRAKE)) * Math.max(0, d));      // the speed from which a steady braking stops it at aT
  if (vb < v) { if (!T.braking) { T.braking = G.t; T.aT = aT; } v = vb; }
  if (T.braking && v < .55 && !T.squeal) { T.squeal = true; tankSqueal(T); }
  if (d <= .6 || (T.braking && v < .03)) { T.stopAt = G.t; T.pv = (T.pv || 0) + .0016; tankHalt(T); return 0; }
  return v;
}
function tankPitch(T) {      // the hull's nod on its suspension: dips while braking, rocks as it stops, settles
  const target = T.braking && !T.stopAt ? .007 * clamp((G.t - T.braking) / 40) : 0;
  T.pv = (T.pv || 0) + (target - (T.pitch || 0)) * .012 - (T.pv || 0) * .075; T.pitch = (T.pitch || 0) + T.pv;
}
function tankNear(T) { return 1 - smooth(300, 2600, Math.abs(T.a - P.x)); }
function tankSqueal(T) {      // the tracks squealing in the last second of the stop: two metallic tones a little apart, wavering, falling a touch
  if (!AC || muted || !TANK_SND) return; const t = AC.currentTime, near = tankNear(T), out = AC.createGain(), bp = AC.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 2000; bp.Q.value = 1.4; out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.05 * near, t + .25); out.gain.setValueAtTime(.05 * near, t + .85); out.gain.exponentialRampToValueAtTime(.0004, t + 1.25);
  bp.connect(out); out.connect(TANK_SND.pn);
  for (const [f, a] of [[1610, .6], [2290, .4], [3150, .2]]) { const o = AC.createOscillator(), g = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * .94, t + 1.2); lfo.frequency.value = 7 + Math.random() * 4; lg.gain.value = f * .006; lfo.connect(lg); lg.connect(o.frequency);
    g.gain.value = a; o.connect(g); g.connect(bp); o.start(t); lfo.start(t); o.stop(t + 1.3); lfo.stop(t + 1.3); }
}
function tankHalt(T) {      // it halts: the tracks clank and settle, a deep thud through the ground
  if (!AC || muted || !TANK_SND) return; const t = AC.currentTime + .02, near = tankNear(T), dest = TANK_SND.pn;
  if (!CLANK_B) tankClank({ v: 0 });      // (builds the clank sound)
  for (const [dt, r, g] of [[0, .42, .7], [.16, .5, .45], [.42, .38, .3]]) if (CLANK_B) { const b = AC.createBufferSource(), gg = AC.createGain(), lp = AC.createBiquadFilter(); b.buffer = CLANK_B; b.playbackRate.value = r; lp.type = 'lowpass'; lp.frequency.value = 900; gg.gain.value = g * near * TANK_LOUD * .5; b.connect(lp); lp.connect(gg); gg.connect(dest); b.start(t + dt); }
  const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(62, t); o.frequency.exponentialRampToValueAtTime(38, t + .7);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55 * near, t + .015); g.gain.exponentialRampToValueAtTime(.0005, t + .9); o.connect(g); g.connect(dest); o.start(t); o.stop(t + 1);
}
function tankTick() {      // build 71: its movement in the update, not the drawing (it moved only when drawn)
  if (!TANK_IM) return; const T = G.tank || (G.tank = { a: TANK.a, go: false });
  // build 109 (owner: "The tank - how can you make it continue on and not come back"): it rolls out from behind the barricade's slope as he
  // reaches TANK.go, eases up to speed and keeps on toward the town, past him, and is gone once it is far behind (T.gone)
  // build 119 (owner: "the first tank we see should come out of the gate and that is the tank he gets on ... it just disappears to left"):
  // as he nears the barricade the sentry opens the gate, the tank rolls out through it onto the road (T.road, cut off inside the gateway),
  // the gate shuts behind it, and it rumbles on past him toward the town and away off the left of the picture (T.gone)
  const cam = G.camDraw ?? G.cam;
  if (!TROLL.ld && P.x > RUN_END - 400) { TROLL.ld = true; LZ = 'tank'; loadPack('abrams-gear', TROLL).catch(() => {}); LZ = null; }      /* build 455: counted in the tank's zone, so a dark screen elsewhere does not wait for it */      // build 164: its rolling frames, loaded as he nears the port
  // build 163 (owner, asked whether music before it shows up would build the moment, chose the sound build-up): it is HEARD first, for
  // TANK_PRE ticks (about 3.5 s) before it rolls into the picture: its engine and tracks rise from far off on the right (panned right)
  // while the music sinks (musTick), and it bursts in at its loudest. The hearing starts TANK_HEAR past the two men's place.
  if (!T.go && !T.ret && T.pre == null && TANK_IM && G.neigh && G.nchose && P.x > NEIGH_X + TANK_HEAR && P.x < GATE_STOP - 420 && G.state === 'play') T.pre = 0;      // build 257: heard as soon as he is past the two men again (no scout drone before it)      /* build 192: and only once its picture is in (it loads with the level's second half) */      /* build 254: never from a jump to the barricade (it would halt beside him there and the sentry would wait for it for ever) */      /* build 192: and only once its picture is in (it loads with the level's second half) */
  if (T.pre != null && T.pre < TANK_PRE + 40) { T.pre++; tankDrums(T); }
  /* build 241 (owner: "when tank shows up pilgrim can still walk"): he is no longer held while it comes (build 197 stopped him short of the old drums, G.state 'wait', T.held, until a beat after it halted); it still aims to stop just ahead of him when it starts braking, and stays there behind the fence */      // build 197: he stops short of the old drums by the road, listening, and waits for it      // (counted on a little after it sets off, for the last stroke)
  if (!T.go && !T.ret && T.pre >= TANK_PRE && (G.state === 'play' || T.held)) {      /* build 145 (owner: "the tank shows up a little after he leaves two men (maybe one screen length)"): once he has walked about a screen on from them, never through the gate (it opened the gate when he came first, build 119) */ T.go = true; Object.assign(T, { road: false, p: TANK_LP, big: TANK_BIG, dir: -1, sx: 1, v: 0, ru: 0, rot: 0, out: 'roll' }); T.a = Math.max(P.x + TANK_IN, tankAt(T, VW + 90 + TANK_W * tankK(T) / 2)); }      /* build 241: he is not stopped as it rolls into sight (build 197 held him, G.state 'wait', till it had stopped) */      /* build 161: wholly past the right edge, so it rolls in and never appears from nothing (big as it is now) */      // build 120 (owner: "after he leaves them tank should be shortly after"): as the scene with the two men ends it rolls in from just past the picture's right edge (the same tank, on the road, so it is the one that comes back)
  if (T.ret) tankRide(T);
  else if (T.go && !T.gone) {
    if (T.out === 'open') { G.gateOpen = Math.min(.999, G.gateOpen + .006); if (G.gateOpen > .6) T.out = 'roll'; }
    else { T.ru++; T.v = tankBrake(T, TANK_V * smooth(0, 110, T.ru)); T.a -= T.v; T.rot = (T.rot || 0) + T.v * tankP(T) / (TK.roll * tankK(T)); T.vf = (T.vf || 0) + T.v * tankP(T) / (tankK(T) * TROLL_PX);       /* build 167: the code clanks are out (pitched down they could read as drums too); tankClank() kept, unused */ const cx = lineUp(T.a, tankP(T)) - cam * tankP(T), W = TANK_W * tankK(T);
      if (T.out === 'roll' && cx + W / 2 < DOOR0 - cam - 30) T.out = 'shut';
      if (T.out === 'shut' && !G.gateOpening && !G.through) G.gateOpen = Math.max(0, G.gateOpen - .006);
      if (!T.stopAt && cx + W / 2 < -80 && T.a < P.x - 900) { T.gone = true; T.v = 0; } } }      // build 197: once it has stopped it stays (never gone)
  if (T.go) tankPitch(T);
  if (T.held && T.stopAt && G.t - T.stopAt > 70 && G.state === 'wait') { T.held = false; G.state = 'play'; G.idle = 0; }      // build 197: a beat after it halts, he may go on
  const tNear = a => 1 - smooth(300, 2600, Math.abs(a - P.x));      // build 164: heard from further (was 2000)
  if (!T.go && T.pre != null) { const a0 = Math.max(P.x + TANK_IN, tankAt(T.p ? T : { p: TANK_LP }, VW + 90 + TANK_W * TANK.k * TANK_LP / TANK.p * TANK_BIG / 2)), u = clamp(T.pre / TANK_PRE); tankSound(.35 * TANK_LOUD * tNear(a0) * u * u * (3 - 2 * u), .8); }      // build 163: heard, not yet seen
  else tankSound(T.go && !T.gone ? (.09 + .07 * clamp(T.v / TANK_V)) * (T.road ? 1 : 2.2 * TANK_LOUD) * tNear(T.a) : 0,      /* build 197: the engine falls to its idle as it slows (was a step at v .05) */ T.go ? clamp((lineUp(T.a, tankP(T)) - cam * tankP(T) - VW / 2) / (VW / 2), -1, 1) * .7 : 0);      // build 160: louder (2.2 times) and heard from further, so it shocks
  farGunfire();
}
// BUILD 111, THE TANK WAY (owner: "If traveler selects tank as option, it returns and he can 'jump on back' ... at right moment"; then "Tank comes
// out of gate and back thru it"; "They need to really crouch on back not to be seen"): "Wait."; he steps back from the gate; the sentry hauls it
// open and the tank comes out through it, onto the road (T.road: drawn in front of the barricade at TW_P, cut off inside the gateway), rolls
// past him toward the town and stops; swings round (seen end on for a moment); comes back toward the gate, and as its low rear deck comes level
// with him it stops and the gold prompt asks for the jump; a touch and he hops up ("Now."), the young man after him; both duck down behind
// its turret, out of sight (drawn behind the tank, sunk below the turret's line); it rolls in through the gate, and the level ends.
const TW_P = .97;      // the tank's depth on the road, just behind where he walks
const tankP = T => T.p || TANK.p, tankK = T => TANK.k * tankP(T) / TANK.p * (T.big || 1);
const tankDeckX = (T, cam, f) => { const p = tankP(T), x = lineUp(T.a, p) - cam * p, d = TANK.deck, px = lerp(d[0], d[1], f) - TANK_W / 2; return x + px * tankK(T) * (T.dir || -1) * (T.sx ?? 1); };
const tankDeckY = T => HORIZON + 140 * tankP(T) + 2 - (TANK.gnd - TANK.deck[2]) * tankK(T);
const tankAt = (T, sx) => (sx + (G.camDraw ?? G.cam) * tankP(T) - 325) / tankP(T) + 325;      // the road place whose tank centre is at screen x
// BUILD 119, THE TANK WAY AGAIN (owner: "once we choose to use tank, we are going to be running left a screen width and hide behind a oil barrel
// in foreground (layer in front of tank), then when tank come we leap from hiding spot and then like a expert rodeo star mounts a bronco we leap
// on back of tank"): "Wait."; he runs back left to the old drums by the road (TANK_DRUM, drawn in front of everything, drumPair()); he
// crouches behind them (assets/pilgrim-crouch.pack: down, the held crouch with a look back, played back and forth, then the spring);
// the same tank comes back in from the left, heading for the gate, and stops just past the drums, its engine idling; a touch, and he
// springs out ("Now.") and, in one move, runs, grabs the rear deck and swings up onto it and lies flat (assets/pilgrim-mount.pack, drawn on
// the deck: the grey block in its video stood where the deck is); as he grabs, it rolls on; the gate opens for it and it carries him in.
// The young man, if he came, stands behind the second drum and hops up after him (his old hop), then lies low behind the turret (T.dk).
const TANK_DRUM = GATE_STOP - 469;
const tankWayPacks = () => { if (CRH.asked) return; CRH.asked = true; loadPack('pilgrim-crouch', CRH).catch(() => {}); loadPack('pilgrim-mount', MNT).catch(() => {}); };      // build 149: only for the shelved tank way
function tankBack() {
  tankWayPacks();
  const T = G.tank; Object.assign(T, { gone: true, go: true, road: true, p: TW_P, dir: 1, sx: 1, v: 0, ru: 0, ret: 'hide', h: null, pOn: false, dk: 0 });
  G.state = 'auto'; G.auto = { dir: -1, to: TANK_DRUM, then: () => { G.state = 'wait'; P.face = 1; P.run = false; P.stand = { t: 0 }; P.crouch = { i: 0, h: 0, in: 0 }; T.ret = 'come'; T.gone = false; T.ru = 0;
    T.a = tankAt(T, -TANK_W * tankK(T) * .7); } };
  if (G.pli && G.pli.mode === 'follow') G.pli.mode = 'tankrun';
}
const MNT_X = (T, cam) => tankDeckX(T, cam, 0) + MNT_OX * CHR_K + MNT_IN * tankK(T) / .295;      // where his mount frames stand: the deck's rear end, as the block's near end in the video
function tankRide(T) {
  const cam = G.camDraw ?? G.cam, px = P.x - cam, cx = lineUp(T.a, tankP(T)) - cam * tankP(T), W = TANK_W * tankK(T), C = P.crouch, M = P.mount;
  // his crouch: down (24 a second), then held, breathing and looking back (12 a second, back and forth); sprung, it runs on through to the spring
  if (C) { C.in = Math.min(1, C.in + .1);
    if (!C.go) { if (C.i < 20) C.i = Math.min(20, C.i + .4); else { C.h += .2; const n = 49, q = C.h % (2 * n); C.i = 21 + (q < n ? q : 2 * n - q); } }
    else if (C.i < 70) C.i = Math.min(70, C.i + .8); else C.i += .4;
    if (C.go && C.i >= CRH.length - 1) { P.crouch = null; P.mount = { t: 0 }; T.ret = 'mount'; T.pOn = true; } }
  if (T.ret === 'come') { const d = px - MNT_X(T, cam); T.ru++; T.v = 1.3 * smooth(0, 80, T.ru) * clamp(d / 220); T.a += T.v;      // it rolls in and stops with its rear deck just past him
    if (d < 2) { T.ret = 'wait'; T.v = 0; talk([[TIP, isTouch ? 'Touch the tank to jump on.' : 'Touch the tank (or the space bar) to jump on.', 'tankjump']]); } }
  if (M) { if (M.t < 48) M.t += .2; else if (M.t < 80) M.t += .4; else { M.h = (M.h || 0) + .067; const n = MNT.length - 82, q = M.h % (2 * n); M.t = 81 + (q < n ? q : 2 * n - q); }
    if (!M.grab && M.t >= 49) { M.grab = true; T.ret = 'ride'; T.ru = 0;      // he has hold of it: it rolls on, and the young man hops up after him
      const p = G.pli; if (p && p.mode === 'tankrun') { p.mode = 'tankhop'; p.face = 1; p.h = { t: -20, x0: p.x - cam, f: .3 }; } }
    P.x = MNT_X(T, cam) + cam; }
  if (T.ret === 'ride') { T.ru++; T.v = 1.2 * smooth(0, 140, T.ru); T.a += T.v;
    if (cx + W / 2 > DOOR0 - cam - 260) G.gateOpen = Math.min(.999, G.gateOpen + .008);      // the sentry opens the gate for it
    if (cx - W / 2 > DOOR0 - cam + 40 && !T.done) { T.done = true; finish(); } }      // in through the gate: the end
  const p = G.pli;
  if (p && p.mode === 'tankrun') { const tx = (G.auto ? P.x + 55 : TANK_DRUM + 40); p.face = p.x > tx + 1 ? -1 : 1; if (p.x > tx) p.x = Math.max(tx, p.x - 2.6); }
  if (p && p.mode === 'tankhop') { p.h.t = Math.min(40, p.h.t + 1); if (p.h.t >= 40) T.dk = Math.min(1, T.dk + 1 / 30); }
}
function tankJump() {      // the touch: he springs out of hiding
  const T = G.tank; if (!T || T.ret !== 'wait' || !P.crouch) return;
  T.ret = 'spring'; P.crouch.go = true; G.ring = null; next(true); G.state = 'wait'; caption(TANK_NOW);
}
// his mount, drawn on the tank's deck, lifted as he comes up onto it so he lies on the deck's top (the video's block was a little lower)
function drawMount(cam) {
  const T = G.tank, M = P.mount; if (!T || !M || !MNT.ready) return false;
  // build 128 (owner: "He looks too big when he's climbing too"): measured frame by frame (his area), the video draws him steadily bigger
  // from the leap on, about 1.8 times by the time he lies flat; so his size is brought back by the same amount as it grows (MNT_GROW), and
  // he is scaled about the corner of the block he grabs (MNT_CORNER, in pack units), which is held on the hull's back edge, so his hands
  // stay where they grip. As he comes down (u) the corner goes from the video's block height to the deck's real top; lying (v), his boots
  // go to the hull's back end and his underside onto the deck's top line (MNT_LIE).
  const u = smooth(52, 78, M.t), v = smooth(56, 80, M.t), K = CHR_K / (1 + MNT_GROW * smooth(22, 74, M.t)) * lerp(1, tankP(T), u);
  const cx = MNT_X(T, cam) + (MNT_CORNER[0] - MNT_META.ax) * CHR_K, cy = lerp(GY - (MNT_META.ground - MNT_CORNER[1]) * CHR_K, tankDeckY(T), u);
  const xa = cx - (MNT_CORNER[0] - MNT_META.ax) * K, ya = cy + (MNT_META.ground - MNT_CORNER[1]) * K;
  const x1 = tankDeckX(T, cam, 0) + 4 - (MNT_LIE.lx - MNT_META.ax) * K, y1 = tankDeckY(T) + 3 - (MNT_LIE.by - MNT_META.ground) * K;
  const jit = T.v > .05 ? Math.sin(G.t * 1.9) * .35 + Math.sin(G.t * .7) * .25 : 0;
  const f = GATE_P && GATE_META ? gateFit() : null, hy = f ? f.y + GATE_META.hole[1] * f.k : GY - 236; ctx.save();      // into the gateway with the tank: cut off as it is
  ctx.beginPath(); ctx.rect(-9999, -9999, DOOR0 - cam + 9999, 99999); ctx.rect(DOOR0 - cam, hy, DOOR1 - DOOR0, 9999); ctx.clip();
  NO_PATCH = M.t >= 46; drawFrame(MNT[Math.min(MNT.length - 1, Math.floor(M.t))], MNT_META, lerp(xa, x1, v), lerp(ya, y1, v) + jit * u, 1, 1, K); NO_PATCH = false; ctx.restore(); return true;
}
// two old oil drums by the road, in front of everything (he hides behind them)
function drumPair(cam) {
  const x0 = TANK_DRUM - cam; if (x0 < -120 || x0 > VW + 120) return;      // on his own road, drawn after him
  const c = ctx, k = 1, w0 = warm(x0 / VW), col = css(mix(mix(mix(PAL.nearC, PAL.nearW, w0), [24, 20, 18], .7), [70, 52, 40], .12));      // dark, a breath of rust
  for (const [dx, h, r] of [[-14, 1, 0], [36, .96, -.03]]) {
    const w = 46 * k, hh = 66 * k * h, x = x0 + dx * k, y = GY + 6 * k;
    c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2, -hh); c.quadraticCurveTo(0, -hh - 5 * k, w / 2, -hh); c.lineTo(w / 2, 0); c.closePath(); c.fill();
    c.fillStyle = css(mix(mix(PAL.nearC, PAL.nearW, w0), [24, 20, 18], .5)); for (const f of [.3, .68]) c.fillRect(-w / 2 - 1.5 * k, -hh * f - 2 * k, w + 3 * k, 3.4 * k);      // the two rolling hoops, standing proud
    c.restore(); }
}
// build 265 (owner, asked for an easter egg on the tank: "Child's chalk sun"): a child has drawn a sun in chalk on the side skirt,
// faded by the rain, hardly there until the tank is touched; then it comes up softly, as if the light found it, and stays. A wobbly
// ring and uneven rays, one hand, never a symbol drawn large (it is a hand's width on a 10 m machine). Drawn in the tank's own
// picture units, so it rides and nods with the hull (a sun reads the same mirrored).
function tankChalk(T, cx, cy, K) {
  // build 266 (owner: "can we have sun there before we click just dark and faded and then it lights up"): before the touch it is
  // there, dark and faded (old chalk gone grey with grime); a touch lights it: it turns pale gold and a soft warm glow comes up
  // round it and settles
  const u = T.chalk != null ? smooth(0, 60, G.t - T.chalk) : 0, r = 38 * K, c = ctx;
  if (u > 0) { const gl = u * (.5 + .5 * (1 - smooth(60, 200, G.t - T.chalk))), R = r * 2.6,      /* build 269 (owner: "slightly less glow"): .18 (was .32), a little smaller (2.6 r, was 3.2) */  g = c.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, `rgba(255,214,150,${(.18 * gl).toFixed(3)})`); g.addColorStop(1, 'rgba(255,214,150,0)'); c.save(); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill(); c.restore(); }      /* a round fill, laid on normally (a square fill in 'screen' showed its box) */
  const col = [lerp(206, 252, u), lerp(200, 232, u), lerp(184, 188, u)], a = lerp(.5, .8, u);      /* pale chalk on the painted tank (build 884; it was a dark ring on the grey one) */
  c.save(); c.strokeStyle = `rgba(${col.map(Math.round).join(',')},${a.toFixed(3)})`; c.lineCap = 'round'; c.lineWidth = Math.max(.8, 5 * K);
  c.beginPath(); for (let i = 0; i <= 26; i++) { const t = i / 26 * 6.5, rr = r * (1 + .07 * Math.sin(t * 3 + 1) + .04 * Math.sin(t * 7)); i ? c.lineTo(cx + rr * Math.cos(t), cy + rr * Math.sin(t) * .96) : c.moveTo(cx + rr * Math.cos(t), cy + rr * Math.sin(t)); } c.stroke();      // the ring, drawn round once and a little past where it began
  c.beginPath(); for (let i = 0; i < 9; i++) { const t = i / 9 * 6.283 + .2 + .12 * Math.sin(i * 2.3), l0 = r * 1.3, l1 = r * (1.75 + .3 * Math.sin(i * 1.7)); c.moveTo(cx + l0 * Math.cos(t), cy + l0 * Math.sin(t)); c.lineTo(cx + l1 * Math.cos(t + .05), cy + l1 * Math.sin(t + .05)); } c.stroke();      // nine uneven rays
  c.globalAlpha = .6; c.beginPath(); c.arc(cx - r * .32, cy - r * .18, r * .08, 0, 7); c.arc(cx + r * .32, cy - r * .18, r * .08, 0, 7); c.stroke(); c.beginPath(); c.arc(cx, cy + r * .05, r * .42, .5, 2.64); c.stroke();      // and, as children do, a face
  c.restore();
}
function drawTank(cam, pass) {
  const T = G.tank; if (!TANK_IM || !T || !T.go || T.gone || !!T.road !== (pass === 'road')) return;      // build 145: not seen until it sets off (it waited behind the fence, the gate no longer opening for it)
  const p = tankP(T), K = tankK(T), x = lineUp(T.a, p) - cam * p, base = HORIZON + 140 * p, w = TANK_W * K, h = TANK_H * K;
  if (x + w < -40 || x - w > VW + 40) return;
  const jit = T.v > .05 ? Math.sin(G.t * 1.9) * .35 + Math.sin(G.t * .7) * .25 : 0, y = base + 2 - TANK.gnd * K + jit, wm = warm(x / VW), c = ctx;
  c.save();
  if (T.road) { const f = GATE_P && GATE_META ? gateFit() : null, hy = f ? f.y + GATE_META.hole[1] * f.k : GY - 236;      // build 111: on the road it is cut off inside the gateway
    c.beginPath(); c.rect(-9999, -9999, DOOR0 - cam + 9999, 99999); c.rect(DOOR0 - cam, hy, DOOR1 - DOOR0, 9999); c.clip(); }
  // the two riding: up onto its rear deck in front of it; then, ducking down behind its turret, behind it and out of sight
  const hop = (hh, im, meta, behind) => { if (!!behind !== (T.dk > 0)) return; const u = clamp(hh.t / 40), e = u * u * (3 - 2 * u), d = T.dk || 0, qx = tankDeckX(T, cam, lerp(hh.f, hh.f + .8, d)), qy = tankDeckY(T) + 105 * d, k = lerp(1, p, e);
    drawFrame(im, meta, lerp(hh.x0, qx, e), lerp(GY, qy, e) - Math.sin(Math.PI * u) * 26 + 1, 1, 1, CHR_K * k); };
  const riders = behind => { const p2 = G.pli; if (p2 && p2.mode === 'tankhop' && p2.h.t >= 0) { const [W, M, S, SM] = pliSet(); hop(p2.h, p2.h.t < 32 ? W[4] : S, p2.h.t < 32 ? M : SM, behind); }
    if (T.h && T.pOn) hop(T.h, ...(T.h.t < 32 && PW.ready ? [PW[10], PW_META] : PST.ready ? [PST[0], PST_META] : [PW[0], PW_META]), behind); };
  riders(true);
  c.save(); c.translate(x, 0); c.scale((T.dir || -1) * (Math.sign(T.sx ?? 1) || 1) * Math.max(.22, Math.abs(T.sx ?? 1)), 1);
  if (T.pitch) { const gy = base + 2; c.translate(0, gy); c.rotate(T.pitch); c.translate(0, -gy); }      // build 197: the hull's nod as it stops (picture coordinates: its front is to the right)      // the picture faces right: toward the town it is mirrored; swinging round it shows end on for a moment
  if (T.rot != null && TANK_IM.coolBody) { c.translate(-w / 2, y); c.scale(K, K); tankParts(T, 'cool'); if (wm > .01) { c.globalAlpha = wm; tankParts(T, 'warm'); c.globalAlpha = 1; } tankChalk(T, 980, 580, 1); }
  else { c.drawImage(TANK_IM.cool, -w / 2, y, w, h); if (wm > .01) { c.globalAlpha = wm; c.drawImage(TANK_IM.warm, -w / 2, y, w, h); c.globalAlpha = 1; } tankChalk(T, -w / 2 + 980 * K, y + 580 * K, K); }
  c.restore();
  T.box = [x - w / 2, y + h * .3, x + w / 2, base + 4];      // build 265: where a touch finds it
  riders(false);
  c.restore();
}
// THE ONLOOKERS (build 52; owner: "when [he] runs can we not have doors fly open but instead a little crowd of curious onlookers: 'why is he
// running?' 'That man looks silly'"). Four ordinary people on the pavement (the 'mid' level), each its own pack (sources/crowd: gen-crowd.py,
// video-turn.py, cut-crowd.py; assets/crowd-1..4.pack, video frames 120..239, every second one, played back and forth: small natural movements).
// The video was asked for a slow turn but added a passer-by in front of them; only its clean end is used. Each turns to keep facing him
// as he passes (the picture mirrored, with a short dissolve), one after another along the row, as the old doorway watchers did.
const CROWD = [[4250, 51, .91], [4400, 47, .965], [4520, 44, .945], [4640, 44, .9]].map(([a, ax, s], i) => ({ s,      /* build 890 (owner: "should they be slightly smaller to match vanishing pt"): each his own real height, 1.66, 1.76, 1.72 and 1.64 m at their distance (all four were 1.82) */ a, f: -1, pk: [], meta: { ax, ground: 292, frames: 60 }, o: i * 13 }));
// THE BUS STOP (build 84; owner, with a photo of a city bus stop sign: "Can you make people he passes waiting for bus. Use bus stop sign").
// The onlookers wait at a bus stop: a plain grey pole, a sign panel at the top after the photo (a dark band and a light strip at its
// head, a dark square with a small bus in it, a light timetable block, a blue band at its foot; no words, only faint lines), and the
// slim timetable holder half way down the pole. Its colours are only a breath, held toward the layer's tone like the port's boxes.
const BUS_A = 4170;
function busStop(cam) {
  const L = LEVELS.mid, p = L.par, x = lineUp(BUS_A, p) - cam * p; if (x < -60 || x > VW + 60) return;
  const c = ctx, base = L.base + 2 - FEET_SINK, MH = 270 * CHR_K * L.k, wm = warm(x / VW);
  const lay = layerCol(L.depth), tone = mix(lay[0], lay[1], wm), C = (rgb, a) => css(mix(tone, rgb, a));
  const top = base - MH * 1.62, pw = Math.max(1.5, MH * .022), sw = MH * .24, sh = MH * .38, sx = x - sw * .5 + pw * .5;
  if (ptIn()) { pkBox('bus', 'rattle', x - MH * .16, top - 3, x + MH * .16, base); c.save(); c.translate(pkSway('bus', 36, 1.4) * 1.6, 0); pt(c, 'bus', x, base + 2, (base - top) / 230); c.restore(); return; }
  c.fillStyle = C([40, 42, 46], .45); c.fillRect(x - pw / 2, top, pw, base - top + 2);      // the pole
  pkBox('bus', 'rattle', sx - 3, top - 3, sx + sw + 3, base); const bj = pkSway('bus', 36, 1.4) * 1.6; c.save(); c.translate(bj, 0);      /* build 661: touched, the sign rattles on its pole */
  c.fillStyle = C([30, 30, 32], .35); c.fillRect(sx - 1, top - 1, sw + 2, sh + 2);      // the panel's dark edge
  const band = (y0, h, rgb, a) => { c.fillStyle = C(rgb, a); c.fillRect(sx, top + sh * y0, sw, sh * h); };
  band(0, 1, [214, 170, 62], .24);      // the yellow body
  band(0, .06, [160, 52, 44], .26); c.fillStyle = C([64, 120, 70], .26); c.fillRect(sx + sw * .3, top, sw * .7, sh * .12);      // the red and green head
  c.fillStyle = C([24, 24, 26], .45); c.fillRect(sx + sw * .06, top + sh * .1, sw * .42, sh * .26);      // the dark square
  c.fillStyle = C([236, 236, 230], .38);      // a small bus in it: a rounded body, a windscreen dark, two wheels
  const bx = sx + sw * .12, by = top + sh * .14, bw = sw * .3, bh = sh * .17;
  c.fillRect(bx, by, bw, bh); c.fillStyle = C([24, 24, 26], .45); c.fillRect(bx + bw * .15, by + bh * .15, bw * .7, bh * .35);
  c.fillStyle = C([236, 236, 230], .38); c.fillRect(bx + bw * .1, by + bh, bw * .22, bh * .18); c.fillRect(bx + bw * .68, by + bh, bw * .22, bh * .18);
  band(.42, .3, [238, 238, 232], .24);      // the timetable block
  c.fillStyle = C([120, 120, 120], .3); for (let i = 0; i < 4; i++) c.fillRect(sx + sw * .1, top + sh * (.47 + i * .06), sw * (i % 2 ? .5 : .7), Math.max(.6, sh * .015));
  band(.8, .2, [44, 78, 140], .28);      // the blue foot
  c.fillStyle = C([236, 236, 230], .3); c.fillRect(sx + sw * .06, top + sh * .85, sw * .12, sh * .1);      // the small square at its corner
  const hy = base - MH * .95, hw = pw * 2.6, hh = MH * .3;      // the timetable holder on the pole
  c.fillStyle = C([30, 30, 32], .3); c.fillRect(x - hw / 2 - .6, hy - .6, hw + 1.2, hh + 1.2);
  c.fillStyle = C([236, 236, 230], .3); c.fillRect(x - hw / 2, hy, hw, hh);
  c.fillStyle = C([120, 120, 120], .3); for (let i = 1; i < 8; i++) c.fillRect(x - hw * .3, hy + hh * i / 8, hw * .6, Math.max(.5, hh * .012));
  c.restore();
}
function drawCrowd(cam) {
  const L = LEVELS.mid, p = L.par, y = L.base + 2 - FEET_SINK;
  for (const w of CROWD) {
    if (!w.pk.ready) continue; const K = CHR_K * L.k * w.s; const x = lineUp(w.a, p) - cam * p; if (x < -80 || x > VW + 80) continue;
    w.f += ((P.x - cam > x + 6 ? 1 : -1) - w.f) * .12; const u = (w.f + 1) / 2;
    const n = w.pk.length, t = Math.floor(G.t * .2 + w.o) % (2 * n - 2), fr = w.pk[t < n ? t : 2 * n - 2 - t];
    const rf = rxFrame(w.rx); if (w.rx && w.rx.dead) w.rx = null; const ra = rf ? rf[2] : 0;      /* build 662: his reaction, dissolving in and out of his loop */
    if (ra < 1) { if (u < .99) drawFrame(fr, w.meta, x, y, -1, (u < .5 ? 1 : 2 * (1 - u)) * (1 - ra), K); if (u > .01) drawFrame(fr, w.meta, x, y, 1, (u < .5 ? 2 * u : 1) * (1 - ra), K); }
    if (rf) { if (u < .99) drawFrame(rf[0], rf[1], x, y, -1, (u < .5 ? 1 : 2 * (1 - u)) * ra, K); if (u > .01) drawFrame(rf[0], rf[1], x, y, 1, (u < .5 ? 2 * u : 1) * ra, K); }
    { const H = 270 * K; pkBox('crowd' + w.a, 'react', x - H * .16, y - H, x + H * .16, y, { w }); }      /* build 661, 662: touched, an onlooker reacts */
  }
}
// THE UNDERPASS (build 37; owner: "The field doesn't work for a meeting place - there no field in Queen Anne Seattle - what about an
// under pass"). Where he wanders and Phillip meets him, a highway crosses over the street, as the interstate crosses below Queen Anne:
// a deep concrete deck overhead (UP.a to UP.b on the road), plain concrete piers in two rows behind him (no caps or crossbeams, which
// would read as crosses), one sodium lamp still working under the deck where Phillip stands (the power is spotty: the others are dark),
// its light a soft pool on the wet road; it is dry under the deck (the rain stops at its edges, drops fall from its lip) and darker.
// The grassy bank behind is the highway's embankment. 'back': the piers (after the houses' row); 'top': the deck, the shade, the lamp.
const UP = { a: -660, b: 930, lamp: 430,      /* build 635 (owner: "the deck should not overlap the house at all, so we need to move the whole highway over to the left quite a bit ... he really kind of sees the overpass only after he starts to walk"): the highway 400 further left (was -260 to 1330), its columns with it; the lamp and Phillip where they were, under it */ sx0: 0, sx1: 0, dy: 64 };
// THE NEAR ROW'S LAST PILLAR UNDER ITS BEAM'S END (build 898, owner: "Can you move rightmost pillar of over pass over to match the level beyond it"): the deck's edge over the near row now slides with that row's own depth
// (it slid with the road, faster than the pillars under it, so no pillar could stay by the beam's end), and the last pillar stands just inside the beam's end like the rows beyond (UP_LAST).
const UP_END = 994, UP_LAST = 885, upNearEnd = cam => { const p = LEVELS.home.par; return lineUp(UP_LAST, p) - cam * p + 27; };
const UP_GFAN = .5, UP_PERSP = .107, UP_GSLANT = .7, UP_GGAP = 96, UP_STRAIGHT = .42, UP_NIGHT = [6, 8, 12], UP_EASE = .3, UP_TAIL = .3, UP_GIRDERS = 8, UP_STATIONS = [-2320, -1880, -1440, -1000, -560, -140, 300, 740], UP_DIP_R = .1, UP_DIP = .52, UP_GREY = [58, 61, 66], UP_DARK = .45, upDk = v => mix(v, [0, 0, 0], UP_DARK);      /* build 619 (owner: "Darken entire surface quite a bit and tops of pillars"): the whole underside taken 45% toward black */      // build 574: how far toward eye height the deck's far edge comes down; the soffit's dark concrete grey
function upGirders(c, cam, top, botY, col, ph) {      /* build 612: parallel girders sliding with the deck; build 618: drawn bay by bay; build 620 (owner: "we need to think about realistic distance and perspective of things going off into distance"; a Fable review of the owner's third sketch): in each bay the girders are steep at the left and turn, girder by girder, until they lie along the deck's straight far edge where the bay meets it (UP_GFAN rad steeper at the left); spaced, sized and sliding by the bay's depth, in perspective (a thing over us at depth z sits (HZ - y) from the horizon, so its size is that times a constant); each band the same width on the screen, about five eighths dark */
  const HZ = GY - 96, bot = botY(VW * .5), ym = (top + bot) * .5, dk = Math.max(.12, (HZ - ym) / (HZ - UP.dy)), gap = Math.max(16, UP_GGAP * dk), A = Math.atan(Math.max(.12, UP.sl || .2)),
    Rx = UP.lipX ? UP.lipX(ym) : VW, Lx = Rx - VW, off = ((-cam * .62 * Math.min(1.2, dk) + (ph || 0)) % gap + gap) % gap, H = Math.max(botY(-80), bot) - top + 20;
  c.save(); c.beginPath(); c.moveTo(-80, top - 2); c.lineTo(VW + 80, top - 2); for (let i = 0; i <= 96; i++) { const x = VW + 80 - i * (VW + 160) / 96; c.lineTo(x, botY(x) + 1); } c.closePath(); c.clip();
  { const h = H - 16, w = h * 2.6 + 260 * dk; stoneRun(c, 'deck', -80, VW + 80, -cam * .62 * Math.min(1.2, dk) + (ph || 0) * 3, top - 2, w, h + 6, 1); }      /* the painted concrete between the girders */
  c.strokeStyle = col;
  for (let x = off - gap * 2; x < VW + 80 + H / Math.tan(A) + gap; x += gap) { const xm = x - (ym - top) / Math.tan(A + UP_GFAN * .5), u = clamp((xm - Lx) / Math.max(1, Rx - Lx)), an = A + UP_GFAN * (1 - u), t = Math.tan(an);
    c.lineWidth = gap * Math.sin(an) * .63; c.beginPath(); c.moveTo(x, top - 4); c.lineTo(x - H / t, top - 4 + H); c.stroke(); }
  c.restore(); }
function upBeamEnd(lipY, y) { const yc = y + UP_PERSP * (GY - 96 - y) * .5; if (UP.lipX && lipY === UP.lipY && yc < GY - 103) return clamp(UP.lipX(yc), -400, VW + 400); for (let x = -80; x < VW + 400; x += 3) if (lipY(x) < yc) return x; return VW + 400; }      /* build 929 (owner: "one of the flickers was the back pillars shifting a bit"): worked out exactly; it was looked for in steps of 3, so the last pillar of each back row jumped along instead of gliding */
function upCaps(c, lipY, y, k, TOPY, wm, xe0) {      /* build 595 (owner: "supports need to go between the beams at the same layer ... sort of horizontally instead of out of the page and into the page"): a concrete cap beam along each ROW of columns; build 599 (owner: "beams need to be completely horizontal. They can't be dipping with the road. The road is dipping because it's turning ... So the beam should just be straight horizontal, even in the distance"): each row's beam LEVEL across the picture at its row's height, seen only under the deck (clipped to the soffit above its far edge), so where the road has turned away above it the beam passes out of sight behind the deck's edge; beams sloping with the deck's edge: do not bring back */
  const cc = (q, a) => css(upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, q)), a), h = UP_PERSP * (GY - 96 - y), xe = xe0 ?? upBeamEnd(lipY, y);      /* build 620: the beam's depth in perspective, from its distance above the horizon */      /* build 615 (owner's third sketch): each beam runs level to the straight far edge and ENDS there square, its end face a step darker */
  if (xe < -60) return;
  const bc = upBeamCol(wm, k), xt = xe + h * .3, yb = y + h;      /* build 639: a farther beam darker, into the night */
  /* build 655 (owner: "where the beams fit, I wonder if you could round the corners there or make them look more like the beams in a standard one. Maybe with some curvature"): the end of each beam tapers like a real pier cap's, its underside curving up to a shallower end face (build 620's stepped end, square corners: do not bring back) */
  c.fillStyle = bc; c.beginPath(); c.moveTo(-80, y - 2); c.lineTo(xt, y - 2); c.lineTo(xt, y + h * .56); c.lineTo(xt - h * .95, yb); c.lineTo(-80, yb);      /* build 898 (owner: "is the rounded edge of the beam unusual - make the beam end it a typical way"): a plain pier cap's end, a square face and a straight sloping underside; the rounded end of build 655: do not bring back */ c.closePath(); c.fill(); c.save(); c.clip(); stoneRun(c, 'beam', -80, xt, xe, y - 2, 1000 * h / 74, h + 3, 1); c.restore();
  const eg = c.createLinearGradient(xe - h * 1.3, 0, xt, 0); eg.addColorStop(0, 'rgba(4,6,10,0)'); eg.addColorStop(1, 'rgba(4,6,10,.38)'); c.fillStyle = eg; c.fill(); }
const upBlink = () => 1 - .3 * Math.max(0, Math.sin(G.t * .0061)) ** 90 * (Math.sin(G.t * .9) > 0 ? 1 : 0);      /* build 929 (owner: "there's a flicker with behind layers there when we approach"): the lamp blinked twice a second, and the wall and the bank with it; now it burns steady, a faint stutter about every quarter minute, on the lamp and the road only */
function pkLampK() { const a = pkAge('uplamp'); return a < 64 ? ((a % 9 < 4 && a < 44) ? .25 : 1) : 1; }      /* build 661: touched, the sodium lamp stutters with its buzz */
function upBeamCol(wm, k) { return css(mix(upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, .55)), UP_NIGHT, k * .75 + (k < .1 ? .4 : 0))); }      /* build 667 (owner: "The near beams can be darker"): the near row's beam (and its flares) 40% further into the dark */
function upHaunch(c, x, w, yb, h, col, xm = 1e9) {      /* xm: where the beam's underside begins to curve up to its end: no flare runs out past it (build 891, owner: "see little gap?") */      /* build 655: where a column meets its beam, a soft curved flare (a haunch) on each side, no hard inside corner */
  const r0 = Math.min(w * .55, h * .7); c.fillStyle = col; c.beginPath();
  for (const sg of [-1, 1]) { const xs = x + sg * w * .5, r = sg > 0 ? Math.min(r0, xm - xs) : r0; if (r < .5) continue; c.moveTo(xs, yb - 1); c.lineTo(xs + sg * r, yb - 1); c.quadraticCurveTo(xs, yb, xs, yb + r); c.closePath(); }
  c.fill(); }
// THE HILL AND THE WALL THAT HOLDS IT (build 937; owner: "How hill interacts with left side of leftmost building doesn't feel right"; "The barriers under overpass start and stop at pillars doesn't feel right"). The hill had been one flat picture sliding
// at its crest's pace, so its foot slid on under the first shop's wall; and the low wall ended dead at the last pillar. Now the hill is a slope with depth: its crest stands far (the pace SCN[2].par), its foot near (the street's own .78), every row
// between at its own distance; and its foot is held by ONE low cast wall that runs on behind the pillars, out from under the deck into the open, to an end of its own, 2.4 m short of the shop (WALL_GAP): between them the wet yard comes through to the
// pavement, dark along the shop's foot. Its joints fall between the pillars. Under the deck both lie in its shadow (the painting's own tone), past it in the grey of the open. Do not bring back a wall ending at a pillar, or a hill touching the shop.
const WALL_GAP = 140, HILL_U = 480; function wallEnd() { return (ROW[0] ? ROW[0].x : 1179) - WALL_GAP; }      /* (in the overpass's own places: hillWall and underpass add SIDE_D to the camera) */
function hillMap() { const P0 = SCN[2].par, P1 = LEVELS.home.par, v = gv(); return { P0, P1, v, s: clamp((v + (wallEnd() - 6 - v) * P0 / P1 - HILL_U) / (1185 - HILL_U), .35, 1) }; }      /* s: how far the right half is drawn in, so its toe ends behind the wall's end */
function hillY(sx, cam) { const u = sx + cam * SCN[2].par, m = hillMap(); return SCN[2].gy(UPT.cool && u > HILL_U ? HILL_U + (u - HILL_U) / m.s : u); }
function hillWall(cam) { cam += SIDE_D;
  if (levelNo() !== 1 || CS.yard || !UPT.cool || !ROW[0]) return; const c = ctx, pN = LEVELS.home.par, xw = wallEnd() - cam * pN, Z = 1154, zf = 1176, zb = 1212, X = (q, z) => gv() + (q - gv()) * Z / z; if (xw < -60) return; const x1 = lineUp(UP_END, pN) - cam * pN, M = hillMap(), base0 = LEVELS.home.base + 3, by = CT_AT[2][1][2] - 2, bh = CT_AT[2][1][4] + 1, wm = warm(clamp(xw / VW)), hz = mix(PAL.hazeC, PAL.hazeW, wm);
  { const Q = Math.min(DPR, 1.5), cw = Math.ceil((VW + 8) * Q), ch = Math.ceil(bh * Q), m = UP.bk || (UP.bk = document.createElement('canvas')), q = m.getContext('2d'), N = 36, y0 = 285 - by; if (m.width !== cw || m.height !== ch) { m.width = cw; m.height = ch; } q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, cw, ch); q.setTransform(Q, 0, 0, Q, 4 * Q, 0);
    const row = (a, b, p) => { const xu = u => M.v + (((u > HILL_U ? HILL_U + (u - HILL_U) * M.s : u) - M.v) / M.P0 - cam) * p, ya = Math.round(a * Q) / Q, yb = Math.round(b * Q) / Q; for (const [u0, u1] of [[0, HILL_U], [HILL_U, 1185]]) { const a0 = xu(u0), a1 = xu(u1); if (a1 < -4 || a0 > VW + 4) continue; upPart(q, 'bank', u0 / 1185, a / bh, u1 / 1185, b / bh, a0, ya, a1 - a0 + (u0 ? 0 : .7), yb - ya, 0); } };
    row(0, y0, M.P0); for (let i = 0; i < N; i++) row(lerp(y0, bh, i / N), lerp(y0, bh, (i + 1) / N), lerp(M.P0, M.P1, (i + .5) / N));
    q.globalCompositeOperation = 'source-atop'; const g = q.createLinearGradient(x1 - 330, 0, x1 + 60, 0); for (let i = 0; i <= 8; i++) { const t = i / 8; g.addColorStop(t, css(mix(mix(PAL.hazeC, hz, .25), [52, 60, 76], .5), .56 * t * t * (3 - 2 * t))); } q.fillStyle = g; q.fillRect(-4, 0, VW + 8, bh); c.drawImage(m, -4, by, cw / Q, ch / Q); }
  { const h = 62, xe = X(xw, zf), xs = -40, yf = gy(zf, h), yg = base0 - 2, yb = gy(zb, h), cc = upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, .72)), open = (al0, C) => { const g = c.createLinearGradient(x1 - 300, 0, x1 + 50, 0); for (let i = 0; i <= 6; i++) { const t = i / 6; g.addColorStop(t, css(C, al0 * t * t * (3 - 2 * t))); } return g; };
    { const g = c.createLinearGradient(0, yf - 9, 0, yf); g.addColorStop(0, 'rgba(6,8,13,0)'); g.addColorStop(1, 'rgba(6,8,13,.42)'); c.fillStyle = g; c.fillRect(xs, yf - 9, xe - xs - 8, 9); }      /* the earth's shade against its back */
    c.save(); c.beginPath(); c.rect(xs, yb - 2, xe - xs, yg - yb + 4); c.clip(); const L = 10 * 75 * GD / zf; for (let x = xe - L; x + L > xs; x -= L) upPart(c, 'wall', 0, 0, 1, 1, x, yf, L + .5, yg - yf, 200); c.fillStyle = open(.26, hz); c.fillRect(xs, yf, xe - xs, yg - yf);
    { const g = c.createLinearGradient(0, yf, 0, yg); g.addColorStop(0, 'rgba(6,8,13,0)'); g.addColorStop(.6, 'rgba(6,8,13,.08)'); g.addColorStop(1, 'rgba(6,8,13,.42)'); c.fillStyle = g; c.fillRect(xs, yf, xe - xs, yg - yf); } c.restore();
    const xk = X(xw, zb), top = () => { c.beginPath(); c.moveTo(xs, yf); c.lineTo(xe, yf); c.lineTo(xk, yb); c.lineTo(xs, yb); c.closePath(); c.fill(); }; c.fillStyle = css(mix(cc, [150, 164, 184], .2)); top(); c.fillStyle = open(.34, hz); top(); c.fillStyle = 'rgba(6,8,13,.5)'; c.fillRect(xs, yf - .2, xe - xs, .9);
    if (xk > xe + .3) { const yk = gy(zb) + 1; c.fillStyle = css(mix(mix(cc, hz, .5), [190, 200, 214], .1)); c.beginPath(); c.moveTo(xe, yf); c.lineTo(xk, yb); c.lineTo(xk, yk); c.lineTo(xe, yg); c.closePath(); c.fill(); }      /* its end, 48 cm thick, toward the dawn */
    { const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(6,8,13,.5)'); g.addColorStop(1, 'rgba(6,8,13,0)'); c.save(); c.translate(xe, yg); c.scale(26, 5); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); } } }
function underpass(cam, part) { cam += SIDE_D;
  const TOPY = -OYD / DPR, c = ctx, wm = warm(.25), col = d => css(mix(layerCol(d)[0], layerCol(d)[1], wm));
  const pN = LEVELS.home.par, x0 = UP.a - cam, x1 = lineUp(UP_END, pN) - cam * pN; UP.sx0 = x0; UP.sx1 = x1; if (x1 < -40 || x0 > VW + 40) { UP.sx1 = UP.sx0 = -1e9; return; }
  const DY = UP.dy;      // the deck's underside on the screen
  if (part === 'pool') {      // Dec 17 2026 (the reviewer: Phillip's legs faded away into the lamp's pool while the traveler's boots stood solid): the flat pool of lamplight on the road is laid BEFORE the figures, so it lights the ground they stand on and never washes through their feet
    const lx = UP.lamp - cam, fl = .9 + .1 * Math.sin(G.t * .07) * Math.sin(G.t * .013), on = upBlink() * pkLampK(); if (lx < -200 || lx > VW + 200) return;
    c.globalCompositeOperation = 'screen';
    c.save(); c.translate(lx, GY + 6); c.scale(190, 16); const pool = c.createRadialGradient(0, 0, 0, 0, 0, 1); pool.addColorStop(0, `rgba(255,196,122,${.88 * fl * on})`); pool.addColorStop(.35, `rgba(255,192,114,${.56 * fl * on})`); pool.addColorStop(.7, `rgba(255,190,110,${.16 * fl * on})`); pool.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = pool; c.fillRect(-1, -1, 2, 2); c.restore();
    c.globalCompositeOperation = 'source-over'; return;
  }
  // build 151 (owner: "make underpass supports more realistic esp how they interact with ground"): the far rows stand behind the
  // highway's embankment (SCN[2]) and are drawn before it ('far', from the layers' loop), so the bank hides their feet and the piers
  // rise out of it, each foot following the bank's ridge just inside it.
  // build 152 (owner's underpass photographs, sources/underpass-reference-1.webp, -2.png): ROUND columns, shaded as cylinders (lit a little
  // down the side toward the far light, dark on the other), straight up into the deck (no flare, no cap or crossbeam: nothing that
  // reads as a cross), three rows going back (the farthest paler and thinner); NO footing: a near column goes straight into the dirt,
  // a little earth heaped against its foot, a few weeds, and a darker band of grime low on it with a soft tide line
  if (part === 'far' || part === 'back') {
    const rows = part === 'far' ? [[.36, .45, 13, [160, 600, 1040]], [.5, .55, 15.4, [-60, 380, 820, 1260]]] : [[LEVELS.home.par, .86, 30, [-560, -140, 300, UP_LAST]]];
    const N2 = SCN[2], gyAt = sx => Math.min(GY, hillY(sx, cam) + 3), base0 = LEVELS.home.base + 3;
    /* build 574 (owner, with a sketch: "Overpass road needs to come down in distance to make it realistic ... dark shadow concrete grey should be color"): the deck's
       underside seen from below in perspective: the near edge high at the top of the picture, the far edge low toward eye height, so each row of columns
       going back is shorter (UP_DY); between them the soffit, one plane of dark shadowed concrete grey, paler and hazier toward the far edge */
    /* build 578 (owner: "It should slope to the left like in my pic"): the overpass runs off ASLANT, its near end on the right and the road going away
       to the left, so the soffit's far edge slopes down toward the left: thin at the right where the deck is near, deep at the left where it recedes;
       the columns under it shorter toward the left (lipY) */
    const HZ = GY - 96, P2 = .36, xa = lineUp(UP.a, P2) - cam * P2, xb = lineUp(UP_END, P2) - cam * P2, yL = DY + (HZ - DY) * UP_DIP, yR = DY + (HZ - DY) * UP_DIP_R,
      xA = lerp(xa, xb, UP_STRAIGHT), yB = DY - 4, sLip = (yL - yB) / Math.max(1, x1 - xA),      /* the edge through the low far left and the near deck's right end, so the near beam runs right over its last column */      /* build 615 (owner, with a third sketch, sources/underpass-sketch-owner-3.jpg, the far edge drawn in red: "Maybe we need to remove the S-curve. And that red edge is going to be the edge ... from that overpass road to the background sky"): the deck's far edge ONE STRAIGHT LINE rising to the right, on up past the near beam to the top of the picture; builds 581 to 593's S curve and its eased tail: do not bring back */
      lipY = x => Math.min(HZ - 6, yB + (x1 - x) * sLip), rowK = par => clamp((LEVELS.home.par - par) / (LEVELS.home.par - P2)),
      _upSet = (UP.lipY = lipY, UP.lipX = y => x1 - (y - yB) / sLip, UP.sl = sLip),
      lip = (k, q) => { const x = lerp(xb, xa, q), xn = lerp(x1, x0, q); return [lerp(xn, x, k), lerp(DY, lipY(x), k)]; },
      qEnd = Math.max(1, (xb + 80) / Math.max(1, xb - xa));      /* build 583 (owner: "The left side can go straight after curve - think about how supports are lined up"): the S takes only the right part of the deck (UP_STRAIGHT), and from there the far edge runs on straight and low out past the left edge of the picture (q beyond 1), no end rising back up; the supports stand in LINES under it: each of the far rows' columns at the same station along the road as a near column, at its row's depth across the deck (lip), so every line of supports runs back the way the girders do */
    if (part === 'far') {
      if (Math.max(x1, xb) > 0 && Math.min(x0, xa) < VW) { c.save(); c.beginPath(); c.moveTo(-80, HZ + 40); c.lineTo(-80, TOPY - 4); c.lineTo(UP.lipX(TOPY - 4), TOPY - 4); c.lineTo(UP.lipX(HZ + 40), HZ + 40); c.closePath(); c.clip();      /* build 615: nothing of the deck beyond its straight far edge */
        const sg = c.createLinearGradient(0, DY, 0, yL), cg = (k, a) => css(upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, k)), a);
        const cgN = (k, f) => css(mix(upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, k)), UP_NIGHT, f));      /* build 639 (owner: "it needs to be darker as it goes away from us"): the underside sinks into the night as it goes back */
        sg.addColorStop(0, cgN(.72, 0)); sg.addColorStop(.45, cgN(.66, .45)); sg.addColorStop(1, cgN(.6, .85));
        const curveTo = k => { for (let i = 0; i <= 60; i++) { const [px, py] = lip(k, i / 60 * qEnd); c.lineTo(px, py); } };      /* build 580 (owner: "Add some Curve please"); build 581 (owner: "S curve - look at my sketch carefully"): the far edge an S, as in the sketch: level and high at the right where the deck is near, sloping down through the middle, level and low again at the left */
        const le = lip(1, qEnd)[0] - 40; c.fillStyle = sg; c.beginPath(); c.moveTo(Math.min(x0, le), TOPY - 2); c.lineTo(VW + 400, TOPY - 2); c.lineTo(VW + 400, HZ + 40); c.lineTo(Math.min(x0, le), HZ + 40); c.closePath(); c.fill();      /* build 632 (owner: "the upper rightmost edge of the overpass ... just kind of cuts off. So we could have the overpass continuing on into the top of the frame"): no square end at the near deck's end; the deck carries on up its straight far edge out of the top of the picture (the clip above is that edge) */
        c.strokeStyle = cg(.35, .9); c.lineWidth = 3; c.beginPath(); c.moveTo(UP.lipX(TOPY - 4), TOPY - 4); c.lineTo(UP.lipX(HZ + 40), HZ + 40); c.stroke();      // the far edge's lip
        /* build 593 (owner: "the girders kind of in layers, spaced about the right distance going into the picture and also between each other ... some sort of support underneath each of the girders, like almost like a beam, concrete"): the girders are concrete beams hanging under the deck, evenly spaced across it and so closer together on the screen going back (in perspective, gk), each a shadowed face toward us with a lit underside, the nearer ones overlapping the farther; under them, at every line of supports, a concrete cap beam runs back across the deck from column to column (upCaps) */
        /* build 601 (owner, with photographs of an overpass from below: "we do need sort of a secondary set of beams going the length of the road ... it should all be pretty dark ... stick to these picture styles"): the GIRDERS run along the road, from over us back to the deck's far edge, evenly spaced across it like the photographs' ribs, narrowing as they go back; dark, a faintly lit underside, a shadow beside it; the level cap beams cross under them (upCaps); build 593's girders running across the picture with the deck's edge: do not bring back */
        /* build 612 (owner, with a second sketch, sources/underpass-sketch-owner-2.jpg: "More like this"): the girders are all PARALLEL, one steady slant rising to the right, over the whole underside of the deck, the level cap beams crossing under them; drawn here under the deck and again over us in the deck's top (upGirders); builds 601, 604, 606 and 609's girders: do not bring back */
        { const A = Math.atan(sLip), yM = lerp(DY, yL, rowK(.5)), BAYS = [[DY, yM, 31], [yM, yL, 63], [yL, HZ + 40, 17]];      /* build 618: one set of girders to each bay between the beams, the nearer bays a little steeper */
          for (const [t0, t1, ph] of BAYS) upGirders(c, cam, t0, () => t1, 'rgba(6,8,12,.6)', ph); } c.restore();
        /* build 599 (owner: "there's some sort of like lines now ... behind the beams ... those need to be removed. It just be a dark shadow of the underside of the road"): no girders drawn under the deck, only its dark shadowed underside; build 593's layered girders: do not bring back */ } }
    if (part === 'back') {      /* (the ground under the deck and its wall are hillWall's own, just before this) */
      { const lx = UP.lamp - cam, on = pkLampK(); if (lx > -340 && lx < VW + 340) { c.save(); c.globalCompositeOperation = 'screen'; c.translate(lx, GY - 62); c.scale(270, 118); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); for (const [q, e] of [[0, 1], [.3, .8], [.6, .36], [.82, .1], [1, 0]]) g.addColorStop(q, `rgba(134,124,110,${.38 * e * on})`); c.fillStyle = g; c.beginPath(); c.rect(-1, -1, 2, 1 + (base0 - GY + 62) / 118); c.fill(); c.restore(); } } }      /* the lamp's own light falls soft on the wall and the bank behind the two of them, so they read dark against it */
    if (part === 'back' && ROW.length) { const lb = LEVELS.home.base, p = LEVELS.home.par, xe = Math.min(VW, ROW[0].x - WALL_GAP + 170 - cam * p); if (xe > 0) { c.save(); c.beginPath(); c.rect(0, lb, xe, GY - lb + 1); c.clip(); stoneRun(c, 'dirt', 0, xe, -cam * p, lb, 236, GY - lb + 2, 1); c.restore(); } }
    for (const [par, d, w0, xs0] of rows) { const far = part === 'far', rk = rowK(par), xs = far ? UP_STATIONS : xs0, yRow = far ? lerp(DY, yL, rk) : DY + 2, w = far ? UP_PERSP * (HZ - yRow) : w0, xeR = upBeamEnd(lipY, yRow), pts = [];      /* build 620: a far column's width in perspective, as its beam */
      for (const a of xs) { const q = (x1 - (lineUp(a, LEVELS.home.par) - cam * LEVELS.home.par)) / Math.max(1, x1 - x0); if (far && (q < -.05 || q > qEnd)) continue; const x = far ? lip(rk, q)[0] : lineUp(a, par) - cam * par; pts.push([a, x, 1]); }
      if (far) { const eX = xeR - w * .9; for (const p of pts) p[2] = clamp((eX - p[1] - w * 1.4) / (w * 5)); pts.push([null, eX, 1]); }      /* build 620 (the owner's third sketch): a column just inside each far beam's end, so no beam runs on unheld; build 632 (owner: "there's flickering of the pillars"): that end column is always there, and a row's other columns fade out smoothly as they come up to it, where they had popped in and out at the far edge */
      for (const [a, x, al] of pts) { const RY = far ? Math.min(yRow, lipY(x)) : DY; if (x < -60 || x > VW + 60 || al <= .01) continue; c.globalAlpha = al;      /* build 615: no far column out beyond the deck's straight edge */      // build 599: a far row's columns all rise to its level beam, or to the deck's far edge where the deck has turned away above it
        const bl = far ? gyAt(x - w * .5) : base0, br = far ? gyAt(x + w * .5) : base0, base = Math.max(bl, br);
        c.fillStyle = col(d); c.beginPath(); c.moveTo(x - w * .5, bl); c.lineTo(x - w * .5, RY - 2); c.lineTo(x + w * .5, RY - 2); c.lineTo(x + w * .5, br); c.fill();
        const cy = c.createLinearGradient(x - w * .5, 0, x + w * .5, 0), sa = far ? .5 : 1;      // the round of the column
        cy.addColorStop(0, `rgba(8,10,16,${.22 * sa})`); cy.addColorStop(.3, 'rgba(8,10,16,0)'); cy.addColorStop(.68, `rgba(225,232,242,${.075 * sa})`); cy.addColorStop(.86, 'rgba(225,232,242,0)'); cy.addColorStop(1, `rgba(8,10,16,${.18 * sa})`);
        c.fillStyle = cy; c.beginPath(); c.moveTo(x - w * .5, bl); c.lineTo(x - w * .5, RY - 2); c.lineTo(x + w * .5, RY - 2); c.lineTo(x + w * .5, br); c.fill();
        stone(c, 'col', x - w * .5, RY - 2, w, base - RY + 2, 1, Math.abs(Math.round((a || 77) / 20)) % 4);
        if (far) { c.beginPath(); c.moveTo(x - w * .5, bl); c.lineTo(x - w * .5, RY - 2); c.lineTo(x + w * .5, RY - 2); c.lineTo(x + w * .5, br); c.fillStyle = `rgba(${UP_NIGHT},${(.3 + .5 * rk).toFixed(3)})`; c.fill(); }      /* build 639: a farther row's columns darker, into the night */
        const sd = mix(upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, .8)), [0, 0, 0], .25), tL = far ? 60 : 160, tg = c.createLinearGradient(0, RY - 2, 0, RY + tL); tg.addColorStop(0, css(sd, 1)); tg.addColorStop(.4, css(sd, .75));      /* build 619: the tops darker and the shade further down */ tg.addColorStop(1, css(sd, 0)); c.fillStyle = tg; c.fillRect(x - w * .5 - .5, RY - 2, w + 1, tL + 2);      // build 599 (owner: "shadow the tops of the columns so you don't see that harsh line, we just sort of see it blurring into the road above"): the top of each column in the deck's shadow, deep at the top and easing out down it      // in the deck's shadow at the top
        pkBox((far ? 'fc' : 'nc') + Math.round(far ? a || x : a) + '_' + par, 'knock', x - w * .5 - 2, RY, x + w * .5 + 2, base, { floor: base });      /* build 661: a column, touched: a hollow knock, a little grit off its top */
        if (RY >= yRow - 1) upHaunch(c, x, w, yRow + UP_PERSP * (HZ - yRow), UP_PERSP * (HZ - yRow), upBeamCol(wm, far ? rk : .035), (far ? xeR : upNearEnd(cam)) - UP_PERSP * (HZ - yRow) * .65);      /* build 655: a soft flare where it meets its beam */
        if (far) continue;
        const r = n => { const v = Math.sin(a * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v); };
        const tide = base - 58 - r(1) * 16, gr = c.createLinearGradient(0, tide - 6, 0, base);      // grime and splash, darkest at the foot, below a soft tide line
        gr.addColorStop(0, 'rgba(10,12,18,0)'); gr.addColorStop(.1, 'rgba(10,12,18,.2)'); gr.addColorStop(.6, 'rgba(10,12,18,.24)'); gr.addColorStop(1, 'rgba(10,12,18,.4)');
        c.fillStyle = gr; c.fillRect(x - w * .5, tide - 6, w, base - tide + 6);
        const st = c.createLinearGradient(0, DY + 26, 0, DY + 130); st.addColorStop(0, 'rgba(10,12,18,.12)'); st.addColorStop(1, 'rgba(10,12,18,0)'); c.fillStyle = st; c.fillRect(x - w * (.1 + r(2) * .2), DY + 26, w * .16, 104);      // a water stain down from the deck
        c.save(); c.translate(x, base + 1); c.scale(w * 1.5, 6); const sh = c.createRadialGradient(0, 0, 0, 0, 0, 1); sh.addColorStop(0, 'rgba(6,8,12,.45)'); sh.addColorStop(1, 'rgba(6,8,12,0)'); c.fillStyle = sh; c.fillRect(-1, -1, 2, 2); c.restore();      // its shadow on the ground
        const mh = 9 + r(3) * 4, mw = w * (1.7 + r(4) * .6), mA = x - w * .5 - mw * .55, mB = x + w * .5 + mw * .45;      // the earth heaped against its foot: a broad low mound, a little lopsided
        pkBox('mound' + a, 'trickle', mA, base - mh - 4, mB, base + 4, { floor: base + 3 });      /* build 661: the heaped earth, touched: a little dirt runs down */
        /* (the heaps of earth and grass at each foot are out: build 920) */
      }
      c.globalAlpha = 1; upCaps(c, lipY, far ? lerp(DY, yL, rk) : DY + 2, far ? rk : .035, TOPY, wm, far ? undefined : upNearEnd(cam));      // each row's beam drawn with its own columns, so a nearer row's columns stand in front of a farther row's beam
    }
    return;
  }
  // the shade under the deck, soft at both ends
  const g = c.createLinearGradient(x0 - 60, 0, x1 + 60, 0), e = 120 / Math.max(1, x1 - x0 + 120);
  g.addColorStop(0, 'rgba(8,10,16,0)'); g.addColorStop(Math.min(.5, e), 'rgba(8,10,16,.34)'); g.addColorStop(Math.max(.5, 1 - e), 'rgba(8,10,16,.34)'); g.addColorStop(1, 'rgba(8,10,16,0)');
  c.fillStyle = g; c.fillRect(x0 - 60, DY, x1 - x0 + 120, VH - DY + 4);      /* build 891: down to the foot of the picture (it stopped in a hard line across the road) */
  // the deck itself: a deep dark slab across the top of the picture, the girders' ends along its lip, a lighter edge where it ends
  c.save(); if (UP.lipX) { const lx = UP.lipX; c.beginPath(); c.moveTo(x0 - 10, TOPY - 4); c.lineTo(lx(TOPY - 4), TOPY - 4); c.lineTo(lx(DY + 8), DY + 8); c.lineTo(x0 - 10, DY + 8); c.closePath(); c.clip(); }      // build 615: over us too the deck ends on its straight far edge, sky beyond
  const dk = css(upDk(mix(mix(layerCol(1)[0], layerCol(1)[1], wm), UP_GREY, .72))); c.fillStyle = dk; c.fillRect(x0, TOPY - 2, VW + 400 - x0, DY - TOPY + 6);
  { const cgT = 'rgba(6,8,12,.6)';      /* build 667 (owner: "A tiny lift is fine"): the girders a touch stronger (.6, was .5) so the bays read again */ c.save(); c.beginPath(); c.rect(x0, TOPY - 2, VW + 400 - x0, DY - TOPY + 6); c.clip(); upGirders(c, cam, TOPY, () => DY + 4, cgT, 0); c.restore(); } c.restore();      // build 612: the girders carry on over us      // build 599 (owner: "a gap between the very top ... the very closest beam, and the sky that needs to be filled in, where the road continues on toward us, above us"): the road's underside carried on over us to the top of the picture in the soffit's own dark, down into the near beam; the lighter lip strip and its row of girder ends taken out
  c.fillStyle = col(.8); c.fillRect(x0, TOPY - 2, 5, DY - TOPY + 2);      /* build 655 (owner: "where you repaired the overpass on the very right side ... There's like a blue line there"): no light end strip at x1, the deck carries on past it now */
  // the one lamp still working, and its light on the wet road
  const lx = UP.lamp - cam, fl = .9 + .1 * Math.sin(G.t * .07) * Math.sin(G.t * .013), on = upBlink() * pkLampK();      // it hums and, now and then, blinks
  pkBox('deck', 'drips', Math.max(-20, x0), DY - 6, Math.min(VW + 20, UP.lipX ? UP.lipX(DY + 20) : x1), DY + 22, { floor: GY + 2 });      /* build 661: touched, the deck lets a run of drips fall */
  if (lx > -200 && lx < VW + 200) { pkBox('uplamp', 'buzz', lx - 20, DY - 2, lx + 24, DY + 32);
    // build 262 (owner: "The light above phillip should have more detail"): a real under-deck fixture seen side on, hung off-centre from
    // an L bracket (never a symmetric T): a conduit along the deck's underside to a junction box, the bracket down and across, a low
    // cast housing with a sloped top, the glass bowl under it glowing with its hot core, a wire guard over the bowl;
    // its light warms the deck's underside round it. Drawn small: it hangs from a great slab.
    const fx = lx + 2, fy = DY + 14, a = .42 * fl * on;
    { c.save(); c.globalCompositeOperation = 'screen'; c.translate(fx, fy - 2); c.scale(1, .5); const sp = c.createRadialGradient(0, 0, 0, 0, 0, 150); sp.addColorStop(0, `rgba(255,196,124,${.3 * a})`); sp.addColorStop(.45, `rgba(255,196,124,${.1 * a})`); sp.addColorStop(1, 'rgba(255,196,124,0)'); c.fillStyle = sp; c.fillRect(-150, -150, 300, 300); c.restore(); }      /* build 574: the lamp lights the dark soffit behind it in a soft warm pool, so its fixture shows dark against it */
    c.fillStyle = col(.98); c.fillRect(lx - 150, DY + .5, 136, 2.4); c.fillRect(lx - 150, DY - 1, 3, 5);      // the conduit along the soffit, and its strap
    c.fillStyle = col(1.08); c.fillRect(lx - 17, DY - .5, 11, 8); c.fillStyle = col(.9); c.fillRect(lx - 17, DY + 6.5, 11, 1);      // the junction box
    c.fillStyle = col(1.12); c.fillRect(lx - 13, DY + 7, 3.2, 9); c.fillRect(lx - 13, DY + 13.5, 9, 3);      // the bracket, down then across
    c.beginPath(); c.moveTo(fx - 8, fy - 1); c.lineTo(fx + 9, fy - 3.5); c.lineTo(fx + 13, fy + 3); c.lineTo(fx + 12, fy + 5.5); c.lineTo(fx - 9, fy + 5.5); c.lineTo(fx - 10, fy + 2); c.closePath(); c.fill();      // the housing, its top sloping to the street
    c.fillStyle = col(.86); c.fillRect(fx - 9, fy + 4.5, 21, 1.2);      // the housing's lit lower lip
    c.fillStyle = `rgba(255,210,140,${(.35 + .6 * fl * on).toFixed(3)})`; c.beginPath(); c.ellipse(fx + 1.5, fy + 5.6, 9.5, 4.2, 0, 0, Math.PI); c.fill();      // the glass bowl, glowing
    c.fillStyle = `rgba(255,244,214,${(.5 + .5 * fl * on).toFixed(3)})`; c.beginPath(); c.ellipse(fx + 1.5, fy + 6.6, 3.6, 1.6, 0, 0, 7); c.fill();      // its hot core
    c.strokeStyle = col(1.1); c.lineWidth = .7; c.globalAlpha = .7; c.beginPath(); for (const k of [-3.5, 6.5]) { c.moveTo(fx + k, fy + 5.5); c.quadraticCurveTo(fx + k + .3, fy + 10.5, fx + 1.5 + (k - 1.5) * .35, fy + 10.8); } c.stroke(); c.globalAlpha = 1;      // the wire guard over the bowl
    c.globalCompositeOperation = 'screen';
    { c.save(); c.beginPath(); c.rect(lx - 140, DY - 40, 280, 40); c.clip(); c.translate(fx, DY); c.scale(1, .3); const w = c.createRadialGradient(0, 0, 0, 0, 0, 115); w.addColorStop(0, `rgba(255,190,110,${.3 * a})`); w.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = w; c.fillRect(-140, -134, 280, 134); c.restore(); }      // the deck's underside warmed round it; Dec 17 2026 (the reviewer: it showed as a box with hard sides and top): a flat oval that is gone before any edge
    const h1 = c.createRadialGradient(fx + 1.5, fy + 7, 0, fx + 1.5, fy + 7, 60); h1.addColorStop(0, `rgba(255,196,120,${a})`); h1.addColorStop(1, 'rgba(255,196,120,0)'); c.fillStyle = h1; c.fillRect(fx - 60, fy - 53, 120, 120);
    // (no beam in the air: light lies flat on the ground)
    // (the pool on the road is drawn before the figures, part 'pool')
    c.globalCompositeOperation = 'source-over';
  }
}
// THE DARK STREET (build 888): an unlit pane, the light a lit one throws on the woodwork round it, and how far lit it is (it stutters on)
function darkPane(c, x, y, w, h, wm, al = 1) { const g = c.createLinearGradient(x, y, x + w * .5, y + h); g.addColorStop(0, css(mix([45, 51, 66], [92, 80, 62], wm), al)); g.addColorStop(.55, css(mix([57, 63, 79], [108, 95, 74], wm), al)); g.addColorStop(1, css(mix([49, 55, 70], [98, 86, 67], wm), al)); c.fillStyle = g; c.fillRect(x, y, w, h); }
// THE WINDOWS ARE SET BACK IN THE WALL (build 913, owner: "the interiors look like stickers in how their boundary interacts with the shops around it. would 3d inset window frame be good"): the fronts are whole pictures
// now; each window that can be lit is an opening INSET (18 cm) deep: at its back the pane (the painted glass, and once lit the room), and round it, on whichever sides face us, its painted jamb, its head in shade and its
// sill, all drawn toward the vanishing point, so they open and close as he passes. A home's window keeps its level bar.
const INSET = 1154 / 1168;
const AJAR = { c12: [.36, .28] };      /* build 950: a curtain that stands partly open untouched, [how dark a veil over its dim room, how far open]: the restaurant's middle window, the old man at his supper (the couple's table is wider than its window) */
function paneIn(c, M, i, y, k, wm, u, fn, cov) {      /* v: the window in the front's own units; u: how far it is lit; fn draws the room */
  const v = M.wins[i], B = M.pic, x0 = v[0] * k, y0 = y + v[1] * k, w = v[2] * k, h = v[3] * k, t = c.getTransform(), s = Math.sign(t.a), sx = q => (t.a * q + t.e) / DPR, dx = q => (gv() - sx(q)) * (1 - INSET) * s, dy = q => (HORIZON - q) * (1 - INSET), X0 = x0 + dx(x0), X1 = x0 + w + dx(x0 + w), Y0 = y0 + dy(y0), Y1 = y0 + h + dy(y0 + h); if (!B) return; { const l = sx(x0), r = sx(x0 + w); if (Math.min(l, r) > VW + 2 || Math.max(l, r) < -2) return; }
  c.save(); c.beginPath(); c.rect(x0, y0, w, h); c.clip(); if (u > 0) fn(x0, y0, w, h); if (u >= 1 && cov) cov(X0, Y0, X1 - X0, Y1 - Y0); if (u < 1) { const p = M.pad || 0, q = B.cool.width / (M.w + 2 * p), ga = c.globalAlpha, S = 3; for (const [im, al, z] of [[B.cool, 1, 1], [B.warm, wm, B.warm.width / B.cool.width]]) if (al > .01) { c.globalAlpha = ga * al * (1 - u); c.drawImage(im, (v[0] + p + S) * q * z, (v[1] + S) * q * z, (v[2] - 2 * S) * q * z, (v[3] - 2 * S) * q * z, X0 - .5, Y0 - .5, X1 - X0 + 1, Y1 - Y0 + 1); } c.globalAlpha = ga; if (cov) cov(X0, Y0, X1 - X0, Y1 - Y0);
    { const g = c.createLinearGradient(X0, Y0, X0 + (X1 - X0) * .22, Y1), C = mix([150, 170, 200], [236, 214, 170], wm), q = (1 - u) * (v[1] > M.h - 210 ? 1 : .6); g.addColorStop(0, css(C, .17 * q)); g.addColorStop(.42, css(C, .22 * q)); g.addColorStop(.8, css(C, .1 * q)); g.addColorStop(1, css(C, .04 * q)); c.fillStyle = g; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0); } }      /* build 920: dark glass gives back the dusk sky, so he stands against it */
  const col = mix(M.fr[0], M.fr[1], wm), up = v[1] + v[3] < M.h - 60, tone = f => css(col.map(q => clamp(q * f, 0, 255))), quad = (f, ...P) => { c.fillStyle = tone(f); c.beginPath(); P.forEach(([a, b], n) => n ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.fill(); };
  { const g = c.createLinearGradient(0, Y0, 0, Y0 + 15); g.addColorStop(0, 'rgba(7,9,14,.5)'); g.addColorStop(1, 'rgba(7,9,14,0)'); c.fillStyle = g; c.fillRect(x0, Y0, w, 15); const l = c.createLinearGradient(X0, 0, X0 + 9, 0); l.addColorStop(0, 'rgba(7,9,14,.34)'); l.addColorStop(1, 'rgba(7,9,14,0)'); c.fillStyle = l; c.fillRect(X0, y0, 9, h); }      /* the wall's own shadow on the glass */
  const fw = 1.7; c.strokeStyle = tone(.62); c.lineWidth = fw; c.strokeRect(X0 + fw / 2, Y0 + fw / 2, X1 - X0 - fw, Y1 - Y0 - fw); if (up && v[3] < 140) { const m = (v[1] > M.h - 210 ? .485 : .487) * (Y1 - Y0) + Y0; c.fillStyle = tone(.9); c.fillRect(X0, m - 1.4, X1 - X0, 2.8); c.fillStyle = tone(.5); c.fillRect(X0, m + 1.4, X1 - X0, .9); }      /* the pane's bead, and a home window's one level bar */
  const lt = 1 + .5 * u; if (Y0 > y0) quad(.5, [x0, y0], [x0 + w, y0], [X1, Y0], [X0, Y0]); if (X0 > x0) quad(.8 * lt, [x0, y0], [X0, Y0], [X0, Y1], [x0, y0 + h]); if (X1 < x0 + w) quad(.66 * lt, [x0 + w, y0], [X1, Y0], [X1, Y1], [x0 + w, y0 + h]); if (Y1 < y0 + h) quad(1.3 * lt, [x0, y0 + h], [X0, Y1], [X1, Y1], [x0 + w, y0 + h]);      /* head, jambs, sill */
  c.restore(); }
// THE AWNING IS A SOLID (build 913, owner: "we need to 3d the awning for that one shop"): the painted cloth laid on a true slope, from the wall under the sign board out and down to its bar 1.2 m over the pavement, its scalloped
// edge hanging from the bar, a closed end in shade on the side that faces us, and its shadow on the shop. AW: [height on the wall, height of the bar (road units), how far out, the edge's drop]
const AW = [234, 200, 88, 20], BITS = {"oars":[2,2,46,164],"bike":[52,2,206,121],"cart":[262,2,134,105],"menu":[400,2,79,101],"planter":[483,2,146,100],"bench":[2,170,197,94],"crate":[203,170,79,94],"awntop":[2,268,730,62],"awnval":[2,334,735,31],"ring":[2,369,85,86],"postbox":[91,369,115,56]}, BITW = {"bike":136,"cart":88,"menu":52,"oars":30,"ring":56,"crate":52,"postbox":76,"bench":130,"planter":96};
function bit(c, n, x, y, w, h, wm, sx = 0, sy = 0, sw = 1, sh = 1) { const B = CT.bits; if (!B) return; const [a, b, W, H] = BITS[n], ga = c.globalAlpha; for (const [im, al, z] of [[B.cool, 1, 1], [B.warm, wm, .5]]) if (al > .01) { c.globalAlpha = ga * al; c.drawImage(im, (a + sx * W) * z, (b + sy * H) * z, Math.max(.5, sw * W * z), Math.max(.5, sh * H * z), x, y, w, h); } c.globalAlpha = ga; }
function awning(c, xa, xb, wm) {      /* xa, xb: its two ends on the wall, on the screen */
  if (!CT.bits) return; const Z = 1154, [h1, h2, out, dr] = AW, z2 = Z - out, X = (x, z) => gv() + (x - gv()) * Z / z, N = 16;
  { const y0 = gy(Z, h2 - dr) - 4, g = c.createLinearGradient(0, y0, 0, y0 + 62); g.addColorStop(0, 'rgba(7,9,14,.55)'); g.addColorStop(.5, 'rgba(7,9,14,.3)'); g.addColorStop(1, 'rgba(7,9,14,0)'); c.fillStyle = g; c.fillRect(xa, y0, xb - xa, 62); }
  const end = (x, sh) => { const p = [[X(x, Z), gy(Z, h1)], [X(x, z2), gy(z2, h2)], [X(x, z2), gy(z2, h2 - dr)], [X(x, Z), gy(Z, h2 - dr)]]; c.save(); c.beginPath(); p.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.clip(); const l = Math.min(p[0][0], p[1][0]), r = Math.max(p[0][0], p[1][0]); bit(c, 'awntop', l, p[0][1], r - l, p[2][1] - p[0][1], wm, .42, 0, .05, 1); c.fillStyle = `rgba(7,9,14,${sh})`; c.fillRect(l, p[0][1], r - l, p[2][1] - p[0][1]); c.restore(); };
  if (xa > gv()) end(xa, .5); if (xb < gv()) end(xb, .34);
  for (let i = 0; i < N; i++) { const t0 = i / N, t1 = (i + 1) / N, sag = t => -5 * Math.sin(Math.PI * t), za = Z - out * t0, zb = Z - out * t1, ya = gy(za, lerp(h1, h2, t0) + sag(t0)), yb = gy(zb, lerp(h1, h2, t1) + sag(t1)), zm = (za + zb) / 2, l = X(xa, zm), r = X(xb, zm); bit(c, 'awntop', l, ya, r - l, yb - ya + .4, wm, 0, t0, 1, 1 / N); }      /* the cloth, sagging a little */
  const l = X(xa, z2), r = X(xb, z2), y = gy(z2, h2), g = c.createLinearGradient(0, gy(Z, h1), 0, y); g.addColorStop(0, 'rgba(7,9,14,.3)'); g.addColorStop(.3, 'rgba(7,9,14,0)'); c.fillStyle = g; c.fillRect(X(xa, Z), gy(Z, h1), X(xb, Z) - X(xa, Z), y - gy(Z, h1)); const vh = gy(z2, h2 - dr) - y; for (const [a, b] of [[0, .5], [.5, 1]]) bit(c, 'awnval', lerp(l, r, a), y - .3, (r - l) / 2, vh, wm, 0, 0, 1, 1); c.fillStyle = 'rgba(7,9,14,.28)'; c.fillRect(l, y - .6, r - l, 1.4); }
// WHAT THE TENANTS LEAVE OUTSIDE (build 913, owner: "building is built first then shop buys / rents the space"): the buildings say nothing of their shops; one small thing by a few of the doors does. [thing, its left end on the
// front (its units), how high its foot hangs above the pavement]
const CANS = { c1: 566, c2: 602 };      /* build 917 (owner: "just in alley is fine, on street we need waste receptacles"): the wheeled carts stay in the alleys; on the street stand two of Seattle's round slatted steel litter cans, near the kerb: by the restaurant, by the bus stop */
const LEFT = { c1: [['menu', 470, 0]] };      /* only the restaurant's sandwich board (owner, build 913: "sandwich board is fine, but a lot of the other objects in street read as clutter"): do not bring back on the pavement the bicycle, book cart, crate, oars, life ring, bins, newspaper box, mailbox, delivery cart or dead information post */
// SOMEONE IS HOME (build 891; owner: "is there a way to make clickable things slightly noticible"): as he comes near, a dim warmth behind the glass that can be lit and a thread of light under the
// door that can be opened. Steady, never blinking, no outline; gone once it is lit or open.
const TOUCHK = .66;      /* build 1019 (owner, of these signs: "slightly less but not nothing"): two thirds of what they were */
const nearHim = sx => TOUCHK * smooth(330, 120, Math.abs(sx - (P.x - (G.camDraw ?? G.cam))));
function hintPane(c, x, y, w, h, k) { if (k < .02) return; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x + w * .5, y + h * .72); c.scale(w * .62, h * .62); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(196,122,54,${(.30 * k).toFixed(3)})`); g.addColorStop(.5, `rgba(196,122,54,${(.14 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(196,122,54,0)'); c.fillStyle = g; c.fillRect(-2, -2, 4, 4); c.restore(); }
function hintDoor(c, x, yb, w, k) { if (k < .02) return; c.save(); c.globalCompositeOperation = 'lighter'; const l = c.createLinearGradient(x, 0, x + w, 0); l.addColorStop(0, 'rgba(255,196,116,0)'); l.addColorStop(.2, `rgba(255,196,116,${(.62 * k).toFixed(3)})`); l.addColorStop(.8, `rgba(255,196,116,${(.62 * k).toFixed(3)})`); l.addColorStop(1, 'rgba(255,196,116,0)'); c.fillStyle = l; c.fillRect(x, yb - 2.2, w, 1.5);
  for (const [sy, a] of [[9, .2], [-7, .12]]) { c.save(); c.translate(x + w / 2, yb - 1.4); c.scale(w * .62, Math.abs(sy)); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(230,150,74,${(a * k).toFixed(3)})`); g.addColorStop(1, 'rgba(230,150,74,0)'); c.fillStyle = g; c.fillRect(-1, sy > 0 ? 0 : -1, 2, 1); c.restore(); } c.restore(); }
const litU = t => { const a = G.t - (t ?? -1e9); return a > 26 ? 1 : a < 3 ? .5 : a < 7 ? .15 : a < 11 ? .7 : a < 14 ? .35 : clamp(a / 26); };
function litSpill(c, x, y, w, h, u, wm, tv) { if (u < .02) return; const R = 46, X = x + w / 2, Y = y + h / 2, sx = w / 2 + R, sy = h / 2 + R; c.save(); c.beginPath(); c.rect(x - R, y - R, w + 2 * R, h + 2 * R); c.rect(x + 2, y + 2, w - 4, h - 4); c.clip('evenodd'); c.translate(X, Y); c.scale(sx, sy); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, .3, 0, 0, 1), k = u * (tv ? .35 : 1) * lerp(1, .5, wm), C = tv ? [70, 96, 124] : [116, 70, 30]; g.addColorStop(0, css(C, .42 * k)); g.addColorStop(.55, css(C, .27 * k)); g.addColorStop(1, css(C, 0)); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
function doorEase(o, to) { return Math.abs(to - o) < .01 ? to : o + (to - o) * .09; }
// THE SOLAR PANELS ON THE LOW ROOF (build 892, owner: "the solar panels on top of roof also don't have perspective right"): each broken panel, laid flat from the painting (assets/roof-panels.webp), stands
// behind the roof's edge leaning back from us, drawn row by row at each row's own depth and height; so it narrows upward and shifts as he passes. Do not bring back the side-on rack.
function roofPanels(c, X, u, ry, wm) {
  const T = CT.panels; if (!T) return; const Z = 1154, H = 140 + (HORIZON - ry) * Z / GD, W = 88, N = 64, PW = 170, PH = 250, xs = (a, z) => gv() + (X + a * GD / Z - gv()) * Z / z - X, u0 = u * Z / GD;
  for (let i = 0; i < 3; i++) { const a = u0 + i * (W + 9), R = t => [Z + 62 + t * 96, H + 16 + t * 86];     for (let j = N; j--;) { const [z0, h0] = R(j / N), [z1, h1] = R((j + 1) / N), zm = (z0 + z1) / 2, x0 = xs(a, zm), w = W * GD / zm, y1 = gy(z1, h1), y0 = gy(z0, h0), ga = c.globalAlpha; for (const [im, al] of [[T[0], 1], [T[1], wm]]) if (al > .01) { c.globalAlpha = ga * al; c.drawImage(im, i * (PW + 4) + .5, PH * (1 - (j + 1) / N), PW - 1, PH / N, x0, y1, w, y0 - y1 + .35); } c.globalAlpha = ga; } }
}
// What stands on the pavement by the doors (the bins, the newspaper box, the mailbox) is kept back and drawn after the lane's mist and the pavement (build 892, owner: "a lot of objects on sidewalk in
// front of shops have faded bases ... let's remove that fade"), a hand out from the wall, with its own shadow at its foot.
const STOOP = []; function stoop(c, x, w, y, fn) { const m = c.getTransform(); STOOP.push(() => { const q = ctx; q.save(); q.setTransform(m); const g = q.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(6,8,14,.5)'); g.addColorStop(1, 'rgba(6,8,14,0)'); q.save(); q.translate(x + w / 2, y); q.scale(w * .75, 4.5); q.fillStyle = g; q.fillRect(-1, -1, 2, 2); q.restore(); fn(q); q.restore(); }); }
function drawStoop() { for (const f of STOOP) f(); STOOP.length = 0; }
function drawRow(cam) {
  STOOP.length = 0;
  LITX = []; GLOWS = []; const keepTV = TVR; TVR2 = null;      // build 51: only his own building's set is touched; the one on the run keeps TVR as it was
  const L = LEVELS.home, p = L.par, k = p * HOUSE_K, c = ctx;
  // Between two houses the pale far mist showed as a hard bright slot (owner, build 62: "too high contrast here"): a soft
  // shade now stands in each space, the houses' own tone, strongest at the ground and gone by the eaves.
  for (const [g0, g1] of ROW.gaps || []) {
    const x0 = g0 - cam * p - 14, x1 = g1 - cam * p + 14, y1 = L.base + 3, y0 = y1 - 700 * k; if (x1 < 0 || x0 > VW) continue;      /* build 176: the fronts are taller, so the shade goes up with them */
    const wm = warm((x0 + x1) / 2 / VW), tone = mix(mix(PAL.hazeC, PAL.nearC, HOUSE_DEPTH), mix(PAL.hazeW, PAL.nearW, HOUSE_DEPTH), wm).map(v => v * FLAT_GREY), g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, css(tone, 0)); g.addColorStop(.45, css(tone, .5)); g.addColorStop(1, css(tone, .85)); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  rowFog(cam); rowSides(cam); alleyThings(cam);
  for (const it of ROW) {
    const B = rowPic(it.key), M = rowMeta(it.key), x = it.x - cam * p, w = M.w * k, h = M.h * k, y = L.base + 3 - h; if (!B || x > VW + 20 || x + w < -20) continue;
    const wm = nearWarm((x + w / 2) / VW), dark = css(mix(layerCol(.9)[0], layerCol(.9)[1], wm));
    ROOMX = [x + 2, x + w - 2]; c.save(); if (it.flip) { c.translate(x + w, 0); c.scale(-1, 1); } else c.translate(x, 0);
    if (CT.pr) { const ry = y + (M.solid + 5) * k; if (it.key === 'c3') { ptSolid(c, 'heat', 60 * k, ry, k, 1190, 34); pt(c, 'heat', 60 * k, ry, k, 1, x + w / 2); roofPanels(c, x, 318 * k, ry, wm); } if (it.key === 'c1') pt(c, 'tank', 40 * k, ry, k * .9, 1, x + 60); M.wins.forEach((v, i) => { if (it.lit[i] && v[1] > M.h - 200) LITX.push([it.flip ? x + w - (v[0] + v[2] / 2) * k : x + (v[0] + v[2] / 2) * k, v[2] * k]); }); }      /* build 852: on the low roofs, the dead machines of a newer city */
    frontPic(c, B, M, 0, y, k, wm);
    it.ct = it.ct || []; const OW = M.wins.map((v, i) => { const A = AJAR[it.key + i], q = A ? [1, A[1], 0] : [0, 0, 0]; if (!it.lit[i]) return q; if (it.tv === i) return [1, 1, 1]; const r = opAt(it.key, i, it.lt[i], it.ct[i]); if (r[2]) { it.lit[i] = 0; it.ct[i] = null; return q; } return [Math.max(q[0], r[0]), Math.max(q[1], r[1]), opCov(it.key, i) === 'x-shutter' ? r[0] * r[1] : r[0]]; });      /* the third: how lit by a touch */
    M.pic = B; M.wins.forEach((v, i) => { const wx = v[0] * k, wy = y + v[1] * k, ww = v[2] * k, wh = v[3] * k, shop = v[1] > M.h - 200, [u, op] = OW[i]; paneIn(c, M, i, y, k, wm, u, (x0, y0, w0, h0) => { ROOMK = it.key + i; room(c, x0, y0, w0, h0, lerp(.8, .45, wm), dark, it.x * .37 + i * 5, it.tv === i ? 11 : shop ? it.st : 7 + (it.st + i) % 3, i && M.wins[i][1] === M.wins[0][1] ? 1 : 0, (ROOMN[it.key] || [])[i]); }, it.tv === i ? null : (X, Y, W, H) => { const A = AJAR[it.key + i]; if (A && OW[i][2] < 1) { c.fillStyle = `rgba(8,10,17,${A[0] * (1 - OW[i][2])})`; c.fillRect(X - 2, Y - 2, W + 4, H + 4); } covering(c, it.key, i, X, Y, W, H, A ? OW[i][2] : u, op, wm, A ? 1 - OW[i][2] : 0); }); const near = !it.lit[i] && !AJAR[it.key + i] ? (shop ? 1 : .45) * nearHim(it.flip ? x + w - wx - ww / 2 : x + wx + ww / 2) : 0; if (near && opCov(it.key, i) !== 'x-shutter') hintPane(c, wx, wy, ww, wh, near); });
    if (it.tv != null && it.tv >= 0 && TVR && TVR !== keepTV) { const r = TVR; TVR2 = { x: it.flip ? x + w - (r.x + r.w) : x + r.x, y: r.y, w: r.w, h: r.h }; TVR = keepTV; }      /* build 413: the upstairs TV's place on the screen, for a touch */
    M.wins.forEach((v, i) => { if (it.lit[i] && it.tv !== i && v[1] > M.h - 210) GLOWS.push([it.flip ? x + w - (v[0] + v[2] / 2) * k : x + (v[0] + v[2] / 2) * k, v[2] * k / 2, OW[i][2] * lerp(.3, 1, OW[i][1])]); });
    M.wins.forEach((v, i) => { if (it.lit[i]) litSpill(c, v[0] * k, y + v[1] * k, v[2] * k, v[3] * k, OW[i][2] * lerp(.45, 1, OW[i][1]), wm, it.tv === i); });
    M.wins.forEach((v, i) => { const wx = v[0] * k, ww = v[2] * k; if (v[1] > M.h - 200) outside(c, it.key, i, wx, y + v[1] * k, ww, v[3] * k, k, OW[i][1] * (it.lit[i] ? 1 : 0), wm, it.lit[i] ? 0 : nearHim(it.flip ? x + w - wx - ww / 2 : x + wx + ww / 2)); });      /* build 1020: the shutter and the gate, outside the glass */
    it.open = doorEase(it.open || 0, it.dr ?? (it === ROW[0] && P.x - cam < x + w + 190 ? 1 : 0));      /* his friend's door shuts behind him as he goes */
    const o = it.open || 0, e = o * o * (3 - 2 * o); 
    { const id = 'r' + Math.round(it.x), toS = (bx, bw) => it.flip ? x + w - (bx + bw) * k : x + bx * k, gnd = L.base + 3, mU = SF.dh / 2.4;      /* build 661: the touchables on each front */
      const [dx, dy, dw, dh] = M.door; if (e < .05) { pkBox(id + 'd', 'rattle', toS(dx, dw), y + dy * k, toS(dx, dw) + dw * k, y + (dy + dh) * k);
        const fl = pkEnv(id + 'd', 26); if (fl > 0) { c.fillStyle = css(PAL.light, .18 * fl * (Math.sin(pkAge(id + 'd') * 1.9) > 0 ? 1 : .3)); c.fillRect((dx + dw * .14) * k, y + (dy + dh * .08) * k, dw * .72 * k, dh * .55 * k); } }
      (M.signs || []).forEach((sg, j) => pkBox(id + 's' + j, 'creak', toS(sg[0], sg[2]), y + sg[1] * k, toS(sg[0], sg[2]) + sg[2] * k, y + (sg[1] + sg[3]) * k, { drip: 1, floor: gnd, par: p }));
      { const px = M.w - 6, pt = 150, pw = 4.5; c.fillStyle = dark; c.fillRect(px * k, y + pt * k, pw * k, h - pt * k - 2 * k); for (let by = pt + 60; by < M.h - 40; by += 150) c.fillRect((px - 1.5) * k, y + by * k, (pw + 3) * k, 3 * k); c.fillRect((px - 9) * k, y + h - 7 * k, (pw + 9) * k, 5 * k);      /* a cast-iron downpipe at the corner, a shoe at its foot */
        pkBox(id + 'p', 'gurgle', toS(px - 10, pw + 14), y + pt * k, toS(px - 10, pw + 14) + (pw + 14) * k, y + h, { floor: gnd, par: p }); }
      if (CANS[it.key]) { const u = CANS[it.key], z = 990, sx = it.flip ? x + w - (u + 48) * k : x + u * k; if (sx > -80 && sx < VW + 80) STOOP.push(() => ld3Draw(ctx, gv() + cam + (sx - gv()) / .78, z, cam, wm, mix(PAL.hazeC, PAL.hazeW, wm), .06, 'litter')); }
      for (const [n, u, up] of LEFT[it.key] || []) { const bw = BITW[n] * k, bh = bw * BITS[n][3] / BITS[n][2], bx = u * k; stoop(c, bx, bw, gnd + 6, c => { bit(c, n, bx, gnd + 6 - up * k - bh, bw, bh, wm); }); }
      if (0) { const bw = .58 * mU, bh = .95 * mU, bx = dx + dw + 70, lid = pkEnv(id + 'b', 40), ang = Math.sin(Math.min(1, pkAge(id + 'b') / 22) * Math.PI) * .5 * (lid > 0 ? 1 : 0);      /* a street bin on the pavement beside the door; touched, its lid lifts and drops back */
        if (CT.things) stoop(c, bx * k, bw * k, gnd + 7, c => { const [sx, sy, sw, sh] = CT_TH.bin, q = k / 2.4, LH = 31, X = bx * k, Y = gnd + 7 - (sh - 7) * q; { const N = 26, x0 = 4, W = sw - 8, B0 = sh - 4, R = W * q / 2, eB = R * .3, eT = eB * .42; for (let i = 0; i < N; i++) { const u = (i + .5) / N * 2 - 1, s = Math.sqrt(1 - u * u), t = Y + LH * q + eT * s, b = Y + B0 * q + eB * (s - .6); c.drawImage(CT.things.cool, sx + x0 + W * i / N, sy + LH, W / N, B0 - LH, X + (x0 + W * i / N) * q, t, W / N * q + .3, b - t); } }      /* build 892 (owner: "the trash can base need that vanishing point"): a round can seen from his eye height: its foot and its rim curve toward us, the foot more, being further below the eye */ c.save(); c.translate(X + 4 * q, Y + LH * q); c.rotate(-ang); { const N = 26, W = sw * q, eT = (sw - 8) * q / 2 * .126; for (let i = 0; i < N; i++) { const u = (i + .5) / N * 2 - 1; c.drawImage(CT.things.cool, sx + sw * i / N, sy, sw / N, LH + 1, -4 * q + W * i / N, -LH * q + eT * Math.sqrt(1 - u * u), W / N + .3, (LH + 1) * q); } } c.restore(); });
        pkBox(id + 'b', 'lid', toS(bx, bw), gnd - bh * k, toS(bx, bw) + bw * k, gnd); } }
    { const n = null; if (n) { const id = 't' + n, tw = CT_TH[n][2] / 2.4, tx = M.door[0] - 64, th = CT_TH[n][3] / 2.4, gnd = L.base + 3; { const X0 = tx * k + pkSway(id, 26, .9) * 1.2; stoop(c, X0, tw * k, gnd + 6, c => { const T = CT.things; if (T) { const [sx, sy, sw, sh] = CT_TH[n], q = k / 2.4, Y = gnd + 7 - (sh - 7.2) * q, D = propDk(n, T.cool, sx, sy, sw, sh); solidT(c, 1070, n === 'mail' ? 40 : 34, X0, Y, sw * q, sh * q, () => c.drawImage(D, X0, Y, sw * q, sh * q)); } thing(c, n, X0, gnd + 7, k); }); } const X = it.flip ? x + w - (tx + tw) * k : x + tx * k; pkBox(id, 'clank', X, gnd - th * k, X + tw * k, gnd); } }      /* a blank newspaper box, a mailbox: a tinny knock */
    { const [dx, dy, dw, dh] = M.door.map(v => v * k); openDoor(c, it.key, M, y, k, wm, e, DOORN[it.key]); if (e > 0) doorSpill(c, dx + 3, y + dy + dh, dw - 6, e); }
    { const [dx, dy, dw, dh] = M.door; hintDoor(c, dx * k + 3, y + (dy + dh) * k, dw * k - 6, (1 - e) * nearHim(it.flip ? x + w - (dx + dw / 2) * k : x + (dx + dw / 2) * k)); }
    c.restore(); if (it.key === 'c3') awning(c, x + 6, x + w - 6, wm);
    if (e > .3 && it.on) {                            // and a neighbour in it, turning to keep facing him, mocking (the video loop, or the still breathing)
      const sx = lineUp(it.a, p) - cam * p, K = CHR_K * DOOR_FIG * k, fy = L.base + 2 - FEET_SINK, al = smooth(.3, 1, e);
      it.f += ((P.x - cam > sx ? 1 : -1) - it.f) * .2; const u = (it.f + 1) / 2, vp = WATCH_PACK[it.who], vm = WATCH_VMETA[it.who];
      const [im, meta, sy] = it.who === 'obs' ? [obsSet()[2], obsSet()[3], BMW.ready ? 1 : breath(it.a)] : it.who === 'pli' ? [pliSet()[2], pliSet()[3], YMW.ready ? 1 : breath(it.a)] : vp && vp.ready && vm ? [vp[Math.floor(G.t * .2 + it.a) % vp.length], vm, 1] : [WATCH_IM[it.who], WATCH_META[it.who], breath(it.a)];
      if (im && meta) { if (u < .99) drawFrame(im, meta, sx, fy, -1, al * (u < .5 ? 1 : 2 * (1 - u)), K, sy); if (u > .01) drawFrame(im, meta, sx, fy, 1, al * (u < .5 ? 2 * u : 1), K, sy); }
    }
  }
  TVR = keepTV;
}
// The neighbours who come out to see him run ({19}: "some mocked, others threatened, and some cried after him to
// return"; owner, build 58: "i need neighbors teasing him"). They stand in the lane (the 'mid' level) beyond his row,
// painted like the other people: one laughing and pointing, one calling after him, one shaking his fist; and with them
// Obstinate and Pliable (their standing pictures), who in the book are two of these neighbours. Each turns to keep
// facing Christian as he runs by (the picture is mirrored, with a short dissolve).
// [picture, where on the road Christian is when he is level with them]
const WATCHERS = [].map(([key, a]) => ({ key, a, f: -1 }));      // only these two stand out in the lane now (they are the two who set off after him); the other three are in their doorways: see buildRow, drawRow
const WATCH_META = { a: {"ax": 67, "ground": 302}, b: {"ax": 73, "ground": 270}, c: {"ax": 76, "ground": 290} };
const WATCH_IM = {};
// their movement: a short loop each from a video (assets/neighbor-a/b/c.pack, build 68), 12 pictures a second; until a
// pack has loaded (or if it is missing) the still picture stands in, breathing
const WATCH_PACK = { a: [], b: [], c: [] }, WATCH_VMETA = { a: {"ax": 67, "ground": 302}, b: {"ax": 73, "ground": 270}, c: {"ax": 76, "ground": 290} };
// Still pictures of people are given a slow breath in code, each in its own time (owner, build 65: "should people be
// animated?"): enough that nobody stands frozen, without a video for every figure.
const breath = k => 1 + .011 * Math.sin(G.t / 34 + k * 2.4) + .004 * Math.sin(G.t / 13 + k);
function drawWatchers(cam) {
  const L = LEVELS.home, p = L.par, y = L.base + 2 - FEET_SINK, K = CHR_K * DOOR_FIG * HOUSE_K * L.k;      // on the houses' level, at the doorway people's size (build 78)
  for (const w of WATCHERS) {
    if (!ROW.some(it => it.who === 'obs' && it.open > .3)) continue;      // Pliable comes out when Obstinate's door opens
    const im = w.key === 'obs' ? obsSet()[2] : w.key === 'pli' ? pliSet()[2] : WATCH_IM[w.key], meta = w.key === 'obs' ? obsSet()[3] : w.key === 'pli' ? pliSet()[3] : WATCH_META[w.key];
    const x = lineUp(w.a, p) - cam * p; if (!im || !meta || x < -120 || x > VW + 120) continue;
    w.f += ((P.x - cam > x ? 1 : -1) - w.f) * .2; const u = (w.f + 1) / 2;      // 0 = facing left, 1 = facing right
    const vp = WATCH_PACK[w.key], vm = WATCH_VMETA[w.key];
    if (vp && vp.ready && vm) { const fr = vp[Math.floor(G.t * .2 + w.a) % vp.length]; if (u < .99) drawFrame(fr, vm, x, y, -1, u < .5 ? 1 : 2 * (1 - u), K); if (u > .01) drawFrame(fr, vm, x, y, 1, u < .5 ? 2 * u : 1, K); continue; }
    const sy = breath(w.a);
    if (u < .99) drawFrame(im, meta, x, y, -1, u < .5 ? 1 : 2 * (1 - u), K, sy);
    if (u > .01) drawFrame(im, meta, x, y, 1, u < .5 ? 2 * u : 1, K, sy);
  }
}
// A window looks INTO the house (owner, build 51: "windows should look into interior of house in some way"; build 56, of
// a little furnished room repeated in every window: "don't like same scene inside each window - please make it more
// generic and less copy paste (or different in simple ways)"). So: just lamplight on a wall, seen through the window's
// bars. Each window differs in plain ways only: where the light sits, how bright it is, and at most ONE simple thing
// (a curtain drawn to one side, or the dark of a sill or table along the bottom). v = any number; it picks them.
// Build 97 (owner: "windows in house should be consistent within that house (between houses style should vary and can
// vary quite a bit); curtain on one house should not look anything like curtain on another house"): every house has ONE
// window style (st, from WIN_STYLES), the same in all its windows (mirrored on the house's other side where it has a
// side); only the lamp's place and brightness differ a little from window to window (v). No two houses seen together
// share a style. Styles: 0 two curtains tied back in curves, 1 one long straight curtain down the left with a tie,
// 2 a half-curtain across the lower part, 3 small diamond leaded panes, 4 wooden shutters half closed, 5 a short
// frilled cloth across the top and a jug on the sill, 6 plain cross bars and a candle on the sill.
const WIN_STYLES = 7;
// TOUCHABLES (owner, build 399: "more low token usage items ... things that are touchable in the different levels ... lights, or
// maybe things you can pick up, or little reactions"; chose a curtain drawn in a lit upstairs window and a loose chain on the port fence).
// A lit upstairs window, touched: someone unseen draws the curtains. Two panels close from the sides over about a second, lamplight
// glowing through the cloth, a thin bright line left where they meet; the room behind goes dim. It stays drawn.
function curtain(c, x, y, w, h, t, wm) {
  const u = Math.min(1, t / 55), e = u * u * (3 - 2 * u), half = w / 2 * e, warmC = mix(PAL.win, [60, 34, 16], .45);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = `rgba(10,8,6,${.35 * e})`; c.fillRect(x, y, w, h);      // the room dims as the cloth comes across
  for (const side of [0, 1]) {
    const x0 = side ? x + w - half : x; if (half < .5) continue;
    c.fillStyle = css(warmC, .88); c.fillRect(x0, y, half, h);
    const g = c.createLinearGradient(x0, 0, x0 + half, 0), n = 9;      // soft, uneven folds: a shade that rises and falls across the cloth
    for (let j = 0; j <= n; j++) { const f = j / n, sh = .5 + .5 * Math.sin(f * (5.2 + side) * Math.PI + side * 1.7 + Math.sin(f * 7.1) * .8); g.addColorStop(f, `rgba(28,14,4,${.04 + .17 * sh * sh})`); }
    c.fillStyle = g; c.fillRect(x0, y, half, h);
  }
  { const gl = c.createRadialGradient(x + w / 2, y + h * .45, 0, x + w / 2, y + h * .45, Math.max(w, h) * .6); gl.addColorStop(0, css(PAL.light, .22 * e)); gl.addColorStop(1, css(PAL.light, 0)); c.fillStyle = gl; c.fillRect(x, y, w, h); }      // the lamp behind, glowing through
  if (e > .9) { c.fillStyle = css(PAL.light, .35 * (e - .9) * 10); c.fillRect(x + w / 2 - .6, y, 1.2, h); }      // the gap where they meet
  c.restore();
}
function curtainSound() { hiss(1600, .8, .011, .9, 'bandpass'); for (let i = 0; i < 4; i++) sweep(3400 + i * 140, 3300 + i * 140, .05, .0025, true, .05 + i * .14); }
// A loose length of chain hangs from a post of the port's lane fence. Touched, it swings (a damped pendulum, never scripted) and clinks
// against the post each time it comes back to it, softer each time, and settles in a few seconds.
const CHAIN = { th: .03, w: 0, lt: -1, post: 7 }; let CHAINR = null;
function chainClink(v) { const f = 2700 + Math.random() * 700; sweep(f, f * .997, .3, .009 * v, true); sweep(f * 2.21, f * 2.2, .12, .004 * v, true, .004); hiss(6500, 2, .005 * v, .03); }
function chainTick() {
  if (CHAIN.lt === G.t) return; const n = CHAIN.lt < 0 ? 1 : Math.max(0, Math.min(4, G.t - CHAIN.lt)); CHAIN.lt = G.t;
  for (let s = 0; s < n; s++) { const prev = CHAIN.th; CHAIN.w += -.008 * Math.sin(CHAIN.th) - .009 * CHAIN.w; CHAIN.th += CHAIN.w;
    if (prev > 0 && CHAIN.th <= 0 && CHAIN.w < -.004) chainClink(Math.min(1, -CHAIN.w * 14)); }
}
function drawChain(c, hx, hy, k, col) {
  chainTick(); const L = 36 * k, N = 10, bend = -CHAIN.w * 7; let px = hx, py = hy;
  c.save(); c.strokeStyle = css(col, .9); c.lineWidth = Math.max(.9, 1.1 * k);
  for (let j = 0; j < N; j++) { const f = (j + .5) / N, a = CHAIN.th + bend * f, qx = hx + Math.sin(a) * L * f, qy = hy + Math.cos(a) * L * f;
    c.beginPath(); if (j % 2) { c.moveTo(qx - Math.sin(a) * 2.6 * k, qy - Math.cos(a) * 2.6 * k); c.lineTo(qx + Math.sin(a) * 2.6 * k, qy + Math.cos(a) * 2.6 * k); }
    else c.ellipse(qx, qy, 1.9 * k, 3.2 * k, -a, 0, Math.PI * 2); c.stroke(); px = qx; py = qy; }
  c.restore(); CHAINR = { x: hx, y: hy, h: L };
}
function chainTouch(sx, sy) {
  if (!CHAINR || Math.abs(sx - CHAINR.x) > 28 || sy < CHAINR.y - 14 || sy > CHAINR.y + CHAINR.h + 18) return false;
  CHAIN.w += sx < CHAINR.x ? .055 : -.055; return true;
}
// THE ROOMS BEHIND THE GLASS AND THE DOORS ARE TRUE BOXES (build 897; owner: "the scenes behind clickable things should always be painted and have same vanishing pt"; "Some of the interiors are not Seattle
// 2100"; "are they all following vanishing pt - deep dive this"). A flat picture of a room keeps its own vanishing point wherever he stands (measured: only one of twenty-one met near the eye's height), so each room is
// flat painted pieces (assets/st-rooms.webp, sources/loader-rooms), a far wall, two sides, a floor and a ceiling, set up behind its window at its true size and drawn by the street's own sums: every line runs to the
// street's one point on the horizon, and turns as he passes; upstairs we look up at the ceiling. Do not bring back whole pictures of rooms, nor the 1900s ones (barber, piano, copper bath, wood stove, cellar).
const ROOM_AT = {"restaurant":[2,2,918,291],"outfitter":[924,2,918,291],"screens":[2,297,620,291],"bike":[626,297,474,291],"repair":[1104,297,474,291],"books":[2,592,474,291],"bakery":[480,592,474,291],"kitchen":[958,592,325,291],"parlor":[1287,592,325,291],"bedroom":[2,887,325,291],"hall":[331,887,213,291],"sideA":[548,887,158,187],"sideB":[710,887,158,187],"floor":[872,887,173,173],"ceil":[1049,887,173,173],"wains":[1226,887,90,90]}, SOLID_AT = {"rope2":[2,871,110,237],"rope":[116,871,89,236],"back2":[209,871,79,231],"reader":[292,871,83,229],"back":[379,871,83,229],"reader2":[466,871,84,229],"folded":[554,871,67,228],"folded2":[625,871,67,228],"leaving":[696,871,87,226],"hood":[787,871,86,225],"couple2":[877,871,109,224],"couple":[2,1112,110,223],"mechanic":[116,1112,91,220],"mechanic3":[211,1112,92,219],"boat":[307,1112,109,216],"baby":[420,1112,83,216],"baby2":[507,1112,84,216],"cup":[595,1112,60,214],"mechanic2":[659,1112,76,213],"cup2":[739,1112,56,213],"boat2":[799,1112,117,201],"diners":[2,1339,263,182],"diners2":[269,1339,263,182],"oncase":[536,1339,133,181],"bowed":[673,1339,159,175],"pack":[2,1525,192,173],"alone":[198,1525,177,172],"alone2":[379,1525,175,171],"alone3":[558,1525,175,169],"boots2":[737,1525,122,164],"low2":[863,1525,105,157],"low":[2,1702,106,156],"boots":[112,1702,122,145],"achair":[238,1702,61,119],"keeper":[303,1702,74,111],"baker":[381,1702,90,109],"baker2":[475,1702,90,109],"mender":[569,1702,82,108],"mender2":[655,1702,83,107],"cook":[742,1702,79,106],"cook2":[825,1702,79,106],"cat3":[908,1702,58,73],"cat2":[2,1862,74,51],"cat1":[80,1862,74,43],"rail":[2,2,222,214],"sets":[228,2,176,181],"till":[408,2,202,173],"counter":[614,2,298,169],"bench":[2,220,277,167],"trunks":[283,220,156,167],"stand":[443,220,203,161],"dinghy":[650,220,355,159],"desk":[2,391,249,157],"bar":[255,391,398,149],"armchair":[657,391,144,149],"chest":[2,552,315,146],"booktable":[321,552,208,145],"laid":[533,552,257,136],"ktable":[2,702,258,135],"barrel":[264,702,101,130],"cafetable":[369,702,107,108],"crates":[480,702,129,103],"cases":[613,702,164,100],"boxes":[781,702,189,88],"tread":[2,841,124,26],"step":[130,841,124,20]};
// THE EIGHT TENANTS (build 913, owner: "building is built first then shop buys / rents the space"; "each shop needs a point, a relevance to story"; "repaint interior with types in mind and also correct sizing (again
// vanishing pt and calculated proportions)"; sources/rooms3): each building's ground floor is ONE room as wide as the building (ROOMX, its two ends on the screen) and 4.4 m deep, its far wall painted at that very width and
// 2.6 m high, all goods at their real sizes, the softness in the paint (never a blur by code). 1 b4 bicycles (one hook empty: someone has gone already), 2 h screens, all dark but the one with the news, 3 c1 a restaurant (their people repainted in the clothes of 2100, and people in the other shops and homes, build 951: sources/side-street/folk) (build 946,
// owner: "need figures seating at table in restaurant": two friends at supper, a third chair drawn up and empty, "We saved you a seat"; an old man alone; the cook behind the counter), 4 b2 a mender (a lantern like the one he will find), 5 c2 an apartment house (packed cases at the stair's foot and in the rooms: they know, and stay), 6 b3 second-hand books
// (one gap on the shelf: where his came from), 7 b1 a bakery (a few loaves left), 8 c3 an outfitter (oars, a boat: the flood to come). WHAT HAS DEPTH IS A SOLID: S, the furniture: [its picture, metres from the room's
// left end, metres from the far wall to its front, its depth]; its width and height are the painting's own (SZ).
const SZ = {"diners":[2.06,1.42],"achair":[0.48,0.93],"alone":[1.39,1.34],"cook":[0.62,0.83],"mender":[0.64,0.84],"baker":[0.7,0.85],"keeper":[0.58,0.87],"oncase":[1.04,1.41],"mechanic":[0.71,1.72],"reader":[0.65,1.79],"boat":[0.85,1.69],"rope":[0.7,1.84],"folded":[0.53,1.78],"couple":[0.86,1.74],"cup":[0.47,1.67],"back":[0.65,1.79],"pack":[1.5,1.35],"baby":[0.65,1.69],"bowed":[1.24,1.37],"boots":[0.95,1.13],"leaving":[0.68,1.76],"hood":[0.67,1.76],"low":[0.83,1.22],"alone2":[1.37,1.34,0.007,0.004],"diners2":[2.05,1.42,0.0,0.0],"reader2":[0.66,1.79,0.0,0.0],"mechanic2":[0.59,1.67,0.026,0.0],"boat2":[0.91,1.57,-0.052,0.004],"rope2":[0.86,1.85,-0.107,-0.007],"folded2":[0.53,1.78,0.004,0.0],"couple2":[0.85,1.75,0.007,0.0],"cup2":[0.44,1.67,-0.004,0.0],"back2":[0.61,1.8,0.015,0.0],"baby2":[0.66,1.69,0.0,0.0],"low2":[0.82,1.23,0.004,0.0],"mender2":[0.65,0.83,0.004,0.004],"baker2":[0.7,0.85,0.004,0.0],"alone3":[1.37,1.32,0.004,0.004],"boots2":[0.95,1.28,0.0,-0.004],"cook2":[0.61,0.83,0.0,0.0],"mechanic3":[0.72,1.71,0.0,0.0],"cat1":[0.58,0.33],"cat2":[0.58,0.4],"cat3":[0.46,0.57],"stand":[1.59,1.26],"till":[1.58,1.35],"desk":[1.95,1.22],"sets":[1.38,1.41],"laid":[2.0,1.06],"bar":[3.11,1.16],"bench":[2.16,1.31],"booktable":[1.63,1.13],"armchair":[1.13,1.16],"counter":[2.33,1.32],"cafetable":[0.83,0.84],"rail":[1.74,1.67],"dinghy":[2.77,1.25],"barrel":[0.79,1.01],"cases":[1.28,0.78],"ktable":[2.02,1.05],"trunks":[1.22,1.31],"crates":[1.01,0.81],"chest":[2.46,1.14],"boxes":[1.48,0.69]}, shop = (B, L, R, S) => ({ B: [B], L: [L, 2], R: [R, 2], F: 'floor', C: 'ceil', w: 3, d: 4.4, S, shop: 1 }), flat = (B, S) => ({ B: [B], L: ['sideB'], R: ['sideB'], F: 'floor', C: 'ceil', w: 2.9, d: 3, S, home: 1 });
const ROOMS = { bike: shop('bike', 'sideA', 'sideB', [['stand', 2.3, 2.7, .1], ['mechanic', 2.2, 2.2, .04], ['till', 2.65, 1, .5]]), screens: shop('screens', 'sideB', 'sideB', [['sets', 3.55, 2.9, .45], ['back', 4.6, 2.3, .04], ['desk', 2.6, 1.2, .6]]), repair: shop('repair', 'sideA', 'sideA', [['bench', .1, 2.4, .6], ['mender', .95, 1.7, .04, .82], ['crates', 3.05, 1.5, .4]]),
  books: shop('books', 'sideB', 'sideB', [['booktable', 2.35, 2.5, .6], ['reader', 2.75, 1.8, .04], ['low', 1.05, 2.4, .04], ['armchair', .12, 1.5, .7], ['cat', .42, 1.56, .04, .47]]), bakery: shop('bakery', 'sideA', 'sideA', [['counter', .1, 2.1, .7], ['baker', .75, 1.35, .04, .95], ['hood', 1.5, 2.95, .04], ['cafetable', 3.3, 2.9, .6]]),
  restaurant: shop('restaurant', 'sideA', 'sideA', [['diners', .3, 2.5, .05], ['achair', .95, 3.2, .3], ['alone', 3.25, 2.1, .05], ['bar', 4.9, 1.2, .6], ['cook', 6.35, .5, .03, .82]]), outfitter: shop('outfitter', 'sideA', 'sideB', [['rail', .35, 2.8, .3], ['boots', .7, 3.0, .04], ['boat', 3.1, 1.7, .04], ['dinghy', 2.2, 2.3, .8], ['rope', 7.46, 1.2, .04], ['barrel', 6.2, 2.5, .6], ['boxes', 6.7, 1.6, .4]]),
  kitchen: flat('kitchen', [['ktable', .5, 1.6, .7]]), parlor: flat('parlor', [['armchair', 1.6, 1, .7], ['trunks', .45, 1.9, .3]]), bedroom: flat('bedroom', [['cases', 1.5, 1.6, .4]]),
  dHall: { B: ['hall'], L: ['sideB', 2], R: ['sideB', 2], F: 'floor', C: 'ceil', w: 1.75, d: 4.6, stair: 1, S: [['pack', .06, 4.2, .04]] } };
// THE PEOPLE MOVE BY PAINTED POSES (build 954, owner: "animate some of the people"; sources/side-street/moves): each has a round of [pose, how long], a pose being its picture's name and number; one melts into the next in XPOSE ticks. SZ of a further pose: how far it lies right of the first one's left end, and above its foot
const XPOSE = 11, FOLKMOVE = { alone: [[1, 95], [3, 13], [2, 62], [3, 13], [1, 150], [3, 13], [2, 70], [3, 13]], diners: [[1, 170], [2, 330]], reader: [[1, 560], [2, 46]], mechanic: [[1, 210], [3, 60], [1, 90], [2, 260]], boat: [[1, 70], [2, 70], [1, 60], [2, 80], [1, 240]], rope: [[1, 200], [2, 90]], folded: [[1, 420], [2, 300]], couple: [[1, 380], [2, 460]], cup: [[1, 300], [2, 95]], back: [[1, 520], [2, 150]], baby: [[1, 300], [2, 420]], low: [[1, 480], [2, 120]], mender: [[1, 260], [2, 200]], baker: [[1, 340], [2, 190]], boots: [[1, 230], [2, 130]], cook: [[1, 320], [2, 150]], cat: [[1, 1500], [2, 260], [3, 420], [2, 200]] };
function folkPose(n, seed) {      /* [the pose now, the pose it melts from or 0, how far] */
  const R = FOLKMOVE[n], T = R.reduce((a, r) => a + r[1], 0); let t = (G.t + seed) % T, i = 0; while (t >= R[i][1]) t -= R[i++][1]; const nm = q => q === 1 && n !== 'cat' ? n : n + q; return [nm(R[i][0]), t < XPOSE ? nm(R[(i + R.length - 1) % R.length][0]) : 0, t / XPOSE]; }
const HOMES = { c20: [['armchair', .6, .3, .7], ['baby', 1.5, .5]], c21: [['ktable', 1.5, .25, .7]], c22: [['trunks', .95, 1.1, .3]], c23: [['bowed', .95, 1.4]], b42: [['armchair', .4, .3, .7], ['couple', 1.15, 1.4]], b31: [['trunks', 1.2, .5, .3]], b11: [['ktable', 1.3, .4, .7]] };      /* build 1002 (owner: "People are in similar places in frames... lessen people and have them in more natural places in room"): seven people became three, each at another depth: by the far wall, at a table, across the room; the rest are rooms just left. */      /* build 994 (owner: "People in windows don't have to be at window but doing something further back"): each home its own small scene, half way into the room: rocking a baby, drinking by the table, waiting on her case, writing, side by side, about to go, thinking. Nobody stands at the glass (build 951's: do not bring back). By the building and its window; [its picture, metres from the room's left end, from the far wall, its depth, how high it stands] */
let ROOMK = '';      /* the building and window being drawn */
const ROOMN = { h: ['screens', 'screens'], b4: ['bike', 'bike', 'parlor'], c1: ['restaurant', 'restaurant', 'restaurant'], b2: ['repair', 'repair'], c2: ['parlor', 'kitchen', 'bedroom', 'kitchen', 'bedroom'], b3: ['books', 'bedroom', 'books'], b1: ['bakery', 'kitchen', 'bakery'], c3: ['outfitter', 'outfitter', 'outfitter'] },
  DOORN = { h: 'screens', b4: 'bike', c1: 'restaurant', b2: 'repair', c2: 'dHall', b3: 'books', b1: 'bakery', c3: 'outfitter' };
let ROOMX = null;      /* the two ends of the building being drawn, on the screen */
function solidDark(p) { if (p.dk) return [p.dk, p.dk.width / p.w]; const c = mk(Math.ceil(p.w * .5), Math.ceil(p.h * .5)), q = c.getContext('2d'); q.drawImage(p.im, 0, 0, c.width, c.height); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(16,12,12,.5)'; q.fillRect(0, 0, c.width, c.height); p.dk = c; return [c, c.width / p.w]; }      /* the pieces in shade, at half size: their sides */
// A SOLID from one painted piece: its front at the distance z, and behind it the same outline in shade, step by step back to z + d, each drawn toward the vanishing point; so its side, its top or its underside comes into
// sight as he passes, whichever faces us. X, Y, W, H: its front as it would lie on the shops' own plane Z0 (scene units); dk: [the dark sheet, its scale to the sheet].
function solid3(c, im, dk, r, X, Y, W, H, z, d, Z0) {
  const k0 = Z0 / z, P = (k, x) => gv() + (x - gv()) * k, Q = (k, y) => HORIZON + (y - HORIZON) * k, [sx, sy, sw, sh] = r; if (P(k0, X) > VW + 60 && P(k0, X + W) > VW + 60) return;
  if (d > 0 && dk) { const k1 = Z0 / (z + d), mv = Math.max(Math.abs(P(k1, X) - P(k0, X)), Math.abs(P(k1, X + W) - P(k0, X + W)), Math.abs(Q(k1, Y) - Q(k0, Y)), Math.abs(Q(k1, Y + H) - Q(k0, Y + H))), N = Math.max(1, Math.min(26, Math.ceil(mv * DPR / 1.6))), [D, s] = dk; for (let i = N; i > 0; i--) { const k = Z0 / (z + d * i / N); c.drawImage(D, sx * s, sy * s, sw * s, sh * s, P(k, X), Q(k, Y), W * k, H * k); } }
  c.drawImage(im, sx, sy, sw, sh, P(k0, X), Q(k0, Y), W * k0, H * k0); }
function roomBox(c, x, y, w, h, n, floor) {      /* x, y, w, h: the opening, in the caller's units (a mirrored front too); floor: where the room's floor meets the shop's front */
  const T = CT.rooms, D = ROOMS[n]; if (!T || !D) return false; const t = c.getTransform(), Z = 1154, M = 75 * GD / Z, a_ = (t.a * x + t.e) / DPR, b_ = (t.a * (x + w) + t.e) / DPR, x0 = Math.min(a_, b_), x1 = Math.max(a_, b_), flip = t.a < 0;
  const xc = (x0 + x1) / 2, own = D.shop && ROOMX, RW = own ? ROOMX[1] - ROOMX[0] : Math.max(D.w * M, w + 6), XL = own ? ROOMX[0] : xc - RW / 2, XR = XL + RW, FR = D.shop ? Math.max(1, Math.round(RW / M / 2.4)) : 1, YF = D.home ? y + h + .84 * M : floor, YC = YF - 2.62 * M, YB = YF, zb = Z + D.d * 75, X = (v, z) => gv() + (v - gv()) * Z / z, Y = (v, z) => HORIZON + (v - HORIZON) * Z / z;
  const img = (nm, rep, u0, v0, u1, v1, dx, dy, dw, dh, mir) => { const pc = PCS['r:' + nm]; if (!pc) return; const T = pc.im, ax = 0, ay = 0, aw = pc.w, ah = pc.h; for (let r = Math.floor(u0 * rep + 1e-6); r < u1 * rep - 1e-6; r++) { const p0 = Math.max(u0 * rep, r) - r, p1 = Math.min(u1 * rep, r + 1) - r, f0 = (r + p0 - u0 * rep) / ((u1 - u0) * rep), f1 = (r + p1 - u0 * rep) / ((u1 - u0) * rep), sx = ax + 1 + (mir ? 1 - p1 : p0) * (aw - 2), sw = Math.max(.6, (p1 - p0) * (aw - 2));
      const X0 = dx + dw * f0, W = dw * (f1 - f0); if (mir) { c.save(); c.translate(2 * X0 + W, 0); c.scale(-1, 1); } c.drawImage(T, sx, ay + 1 + v0 * (ah - 2), sw, Math.max(.6, (v1 - v0) * (ah - 2)), X0 - .15, dy - .15, W + .3, dh + .3); if (mir) c.restore(); } };
  c.save(); c.setTransform(DPR, 0, 0, DPR, 0, t.f); c.beginPath(); c.rect(x0, y, x1 - x0, h); c.clip(); c.fillStyle = 'rgb(30,22,18)'; c.fillRect(x0, y, x1 - x0, h); 
  const NS = D.shop ? 20 : 14, zAt = i => Z + (zb - Z) * i / NS, shade = (z, al) => { c.fillStyle = D.mist ? `rgba(20,26,30,${(al * .8).toFixed(3)})` : `rgba(16,10,8,${al.toFixed(3)})`; };
  for (let i = 0; i < NS; i++) { const z0 = zAt(i), z1 = zAt(i + 1), dk = .5 * (1 - i / NS) ** 1.3;
    for (const [nm, V, al] of [[D.C, YC, .22], [D.F, YF, .05]]) { const ya = Y(V, z0), yb = Y(V, z1), top = Math.min(ya, yb), hh = Math.abs(ya - yb); if (hh < .05 || (V === YC ? yb < ya : yb > ya) || top > y + h || top + hh < y) continue; const zm = (z0 + z1) / 2, l = X(XL, zm), r = X(XR, zm), q = D.shop ? 10 : 14, iq = i % q, v0 = V === YC ? iq / q : 1 - (iq + 1) / q, v1 = V === YC ? (iq + 1) / q : 1 - iq / q; img(nm, FR, 0, v0, 1, v1, l, top, r - l, hh, false); shade(zm, dk + al); c.fillRect(l, top, r - l, hh + .3); }
    for (const [[nm, rep = 1], V, sd] of [[D.L, XL, 0], [D.R, XR, 1]]) { const rd = v => Math.round(v * DPR) / DPR, xa = rd(X(V, z0)), xb = rd(X(V, z1)); if (sd ? xb >= xa - .02 : xb <= xa + .02) continue; const l = Math.min(xa, xb), ww = Math.abs(xa - xb), zm = (z0 + z1) / 2, u0 = sd ? 1 - (i + 1) / NS : i / NS, u1 = sd ? 1 - i / NS : (i + 1) / NS; img(nm, rep, u0, 0, u1, 1, l, Y(YC, zm), ww, Y(YF, zm) - Y(YC, zm), false); shade(zm, dk + .16); c.fillRect(l, y - 2, ww, h + 4); }      /* on whole pixels, so no seam shows */ }
  { const l = X(XL, zb), r = X(XR, zb), yt = Y(YC, zb), yb = Y(YB, zb); img(D.B[0], 1, 0, 0, 1, 1, l, yt, r - l, yb - yt, false); if (D.stair) { c.fillStyle = 'rgba(14,10,10,.5)'; c.fillRect(l, yt, r - l, yb - yt); } }
  if (CT.solid) { const put = (n, X0, Y0, W, H, z, d) => { const p = PCS['s:' + n]; if (p) solid3(c, p.im, d > 0 && solidDark(p), [0, 0, p.w, p.h], X0, Y0, W, H, z, d, Z); };
    if (D.stair && PCS['s:tread'] && PCS['s:step'] && PCS['r:wains']) { const TR = PCS['s:tread'], SP = PCS['s:step'], WN = PCS['r:wains'], n = 14, ri = .185 * M, tr = .27 * 75, z0 = Z + 1.0 * 75, xs = XL + RW * .1, ws = XR - xs; for (let i = n; i--;) { const zi = z0 + i * tr, yt = floor - (i + 1) * ri; if (Y(yt, zi) > HORIZON + 1) { const a = Y(yt, zi + tr), b = Y(yt, zi), m = zi + tr / 2; c.drawImage(TR.im, 1, 1, TR.w - 2, TR.h - 2, X(xs, m), a, X(xs + ws, m) - X(xs, m), b - a + .3); }      /* its tread, while it lies below the eye */
        { const xa = X(xs, zi), xb = X(xs + ws, zi), ya = Y(yt, zi), yb = Y(floor, zi); c.drawImage(SP.im, 1, 1, SP.w - 2, SP.h - 2, xa, ya, xb - xa, Y(yt + ri, zi) - ya + .4); c.fillStyle = `rgba(14,9,7,${(.16 + .5 * i / n).toFixed(3)})`; c.fillRect(xa, ya, xb - xa, yb - ya);
          const xk = X(xs, zi + tr), l = Math.min(xa, xk), ww = Math.abs(xk - xa); if (xk > xa) { const Rw = [0, 0, WN.w, WN.h], ym = Y(yt, zi + tr / 2); c.drawImage(WN.im, Rw[0] + 1 + (Rw[2] - 2) * (i % 4) / 4, Rw[1] + 1, (Rw[2] - 2) / 4, Rw[3] - 2, l, ym, ww + .4, Y(floor, zi + tr / 2) - ym); c.fillStyle = `rgba(14,9,7,${(.3 + .4 * i / n).toFixed(3)})`; c.fillRect(l, ym, ww + .4, Y(floor, zi) - ym); } } } }      /* its riser, and the stair's own boarded side */
    if (D.S) for (const [n, xm, out, dp = .04, up = 0] of [...(D.home && HOMES[ROOMK] || D.S)].sort((p, q) => p[2] - q[2])) { const one = q => { const [wm, hm, dx = 0, dy = 0] = SZ[q]; put(q, XL + (xm + dx) * M, YB - (hm + up + dy) * M, wm * M, hm * M, zb - out * 75, dp * 75); }; if (!FOLKMOVE[n]) { one(n); continue; }
      const [q, was, f] = folkPose(n, xm * 700 + (D.home ? ROOMK.charCodeAt(2) : 0) * 130 | 0), ga = c.globalAlpha; if (!was) one(q); else if (f < .5) { one(was); c.globalAlpha = ga * f * 2; one(q); } else { c.globalAlpha = ga * (2 - 2 * f); one(was); c.globalAlpha = ga; one(q); } c.globalAlpha = ga; }
  }
  if (!D.mist) { const zl = lerp(Z, zb, .6), lx = X(xc, zl), ly = Y(YC + .5 * M, zl), R = 1.9 * M, g = c.createRadialGradient(lx, ly, 0, lx, ly, R); c.globalCompositeOperation = 'lighter'; g.addColorStop(0, `rgba(255,190,112,${D.out ? .1 : .3})`); g.addColorStop(.4, `rgba(220,140,70,${D.out ? .05 : .13})`); g.addColorStop(1, 'rgba(160,90,40,0)'); c.fillStyle = g; c.fillRect(x0, y, x1 - x0, h); c.globalCompositeOperation = 'source-over'; } if (D.cool) { c.fillStyle = 'rgba(150,180,210,.08)'; c.fillRect(x0, y, x1 - x0, h); }      /* the lamp's warmth, from the middle of the room */
  { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(8,8,12,.34)'); g.addColorStop(.14, 'rgba(8,8,12,0)'); c.fillStyle = g; c.fillRect(x0, y, x1 - x0, h); }
  if (!D.stair) { const wm = warm(xc / VW), v = mix(mix(PAL.hazeC, PAL.hazeW, wm), [58, 60, 70], .5), g = c.createLinearGradient(x0, y, x0 + (x1 - x0) * .6, y + h); g.addColorStop(0, css(v, .34)); g.addColorStop(.45, css(v, .17)); g.addColorStop(1, css(v, .24)); c.fillStyle = g; c.fillRect(x0, y, x1 - x0, h); }      /* the wet glass: the dusk lying thinly on it */
  c.restore(); return true; }
const STEP_H = 10 * GD / 1154;      /* build 936 (owner: "the door way view into room is misaligned with window view"): the rooms' floor is the threshold's top, the same through the door and through the windows */
function room(c, x, y, w, h, a, dark, v, st = 0, side = 0, name) {
  const boxed = name && st <= 10 && roomBox(c, x, y, w, h, name, LEVELS.home.base + 3 - STEP_H); if (boxed && st < 10) return;
  const r = n => { const t = Math.sin(v * 127.1 + n * 311.7) * 43758.5453; return t - Math.floor(t); };
  const fx = x + w * (.3 + .4 * r(1)), fy = y + h * (.5 + .3 * r(2)), br = a * (.75 + .25 * r(3)), g = c.createRadialGradient(fx, fy, 0, fx, fy, Math.max(w, h) * (.9 + .3 * r(4)));
  g.addColorStop(0, css(PAL.light, br)); g.addColorStop(.35, css(PAL.win, .85 * br)); g.addColorStop(1, css(mix(PAL.win, [40, 22, 10], .6), .75 * br));
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  if (boxed) { c.fillStyle = dark; c.globalAlpha = .78; c.fillRect(x, y, w, h); c.globalAlpha = 1; } else { c.fillStyle = dark; c.fillRect(x, y, w, h); c.fillStyle = g; c.fillRect(x, y, w, h); }      /* the set glows in its own dark shop (build 907) */
  const pn = !ptIn() || st > 8 ? 0 : st === 7 ? 'shelves' : st === 8 ? 'counter' : 'room'; if (pn) { const ar = pn === 'counter' ? .75 : .917, W2 = Math.max(w, h * ar), H2 = W2 / ar; c.save(); if (side) { c.translate(2 * x + w, 0); c.scale(-1, 1); } ptPic(c, pn, x + (w - W2) * (st < 7 ? 0 : .5), y + h - H2, W2, H2, .9, 'multiply'); c.restore(); }      /* build 849: the painted room, its light still the game's */
  c.fillStyle = dark; c.strokeStyle = dark; const L = side ? -1 : 1, X = u => side ? x + w - u * w : x + u * w;      // side: mirror it on the other side of the house
  if (st === 0) {                 // two curtains, each tied back in a curve
    c.globalAlpha = .8; for (const s of [0, 1]) { const ex = s ? x + w : x, d = s ? -1 : 1; c.beginPath(); c.moveTo(ex, y); c.lineTo(ex + d * w * .3, y); c.quadraticCurveTo(ex + d * w * .08, y + h * .45, ex + d * w * .16, y + h * .62); c.lineTo(ex + d * w * .22, y + h); c.lineTo(ex, y + h); c.fill(); }
  } else if (st === 1) {          // one long straight curtain, gathered by a tie
    c.globalAlpha = .82; c.beginPath(); c.moveTo(X(0), y); c.lineTo(X(.42), y); c.lineTo(X(.2), y + h * .55); c.lineTo(X(.26), y + h); c.lineTo(X(0), y + h); c.fill();
    c.globalAlpha = 1; c.fillRect(Math.min(X(.12), X(.28)), y + h * .53, w * .16, 1.6);
  } else if (st === 2) {          // a half-curtain across the lower part, lamplight glowing through it
    c.globalAlpha = .55; c.fillRect(x, y + h * .55, w, h * .45); c.globalAlpha = .8; c.fillRect(x, y + h * .55 - 1, w, 2);
  } else if (st === 3) {          // small diamond panes of leaded glass
    c.globalAlpha = .7; c.lineWidth = .9; c.beginPath(); const d = w / 3.2;
    for (let k = -4; k < 8; k++) { c.moveTo(x + k * d, y); c.lineTo(x + k * d + h, y + h); c.moveTo(x + k * d + h, y); c.lineTo(x + k * d, y + h); }
    c.stroke();
  } else if (st === 4) {          // wooden shutters, half closed, with plank lines
    c.globalAlpha = .92; c.fillRect(x, y, w * .3, h); c.fillRect(x + w * .7, y, w * .3, h);
    c.globalAlpha = .5; c.fillStyle = css(PAL.win, .25 * a); for (const u of [.1, .2, .8, .9]) c.fillRect(x + w * u, y, .8, h);
  } else if (st === 5) {          // a short frilled cloth across the top, and a jug on the sill
    c.globalAlpha = .8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w, y + h * .2); for (let k = 6; k >= 0; k--) c.quadraticCurveTo(x + w * (k + .5) / 6, y + h * .27, x + w * k / 6, y + h * .2); c.fill();
    c.globalAlpha = .9; const jx = X(.7); c.beginPath(); c.ellipse(jx, y + h - h * .1, w * .09, h * .1, 0, 0, 7); c.fill(); c.fillRect(jx - w * .04, y + h - h * .26, w * .08, h * .08);
  } else if (st === 10 || st === 11) { if (st === 10 && w > h * .7) { const w2 = h * .47; x += (w - w2) * .32; w = w2; }         // build 46: a TV left on in a dark shop, the news on it: a cool screen on a stand, its glow, a newsreader's head and shoulders (build 151: 11, the same in a dark upstairs room)
    const on = SPK && SPK.who === (st === 11 ? RD2 : RD), fl = .62 + .1 * Math.sin(G.t / 6.3) + .06 * Math.sin(G.t / 2.1 + v) + (on ? .1 * Math.sin(G.t / 1.7) : 0);
    // build 300 (owner, through the planning chat: "can you make tv's in window slightly different"): the upstairs set (11) is an older, smaller
    // box set: a 4:3 screen with rounded corners in a dark bezel, off to the left on a low cabinet, a warmer grey-green glow, the
    // newsreader to one side with a pale panel behind him; the shop's (10) stays the wide cool flat screen on its stand
    const old = st === 11, sw = w * (old ? .44 : .62), sh = sw * (old ? .78 : .62), sx = old ? x + w * .2 : x + (w - sw) / 2, sy = y + h * (old ? .56 : .2), tint = old ? [196, 206, 186] : [190, 212, 235], glo = old ? [170, 182, 150] : [150, 180, 215];
    if (!boxed) { c.fillStyle = dark; c.fillRect(x, y, w, h); }
    const gl = c.createRadialGradient(sx + sw / 2, sy + sh / 2, 0, sx + sw / 2, sy + sh / 2, w * (old ? .6 : .75)); gl.addColorStop(0, `rgba(${glo},${(.32 * fl).toFixed(3)})`); gl.addColorStop(1, `rgba(${glo},0)`);
    c.fillStyle = gl; c.fillRect(x, y, w, h);
    const scr = () => { c.beginPath(); if (old && c.roundRect) c.roundRect(sx, sy, sw, sh, sw * .1); else c.rect(sx, sy, sw, sh); };
    if (ptIn()) {      /* build 849: the painted set, and the news painted on its glass, its light still flickering */
      const q = old ? sw / 392 : sw / 608, bx = sx - (old ? 44 : 16) * q, by = sy - (old ? 40 : 16) * q, sH = (old ? 294 : 340) * q; pt(c, old ? 'tvOld' : 'tvFlat', bx, by + (old ? 420 : 430) * q, q); c.save(); c.beginPath(); if (old && c.roundRect) c.roundRect(sx, sy, sw, sH, sw * .1); else c.rect(sx, sy, sw, sH); c.clip(); c.fillStyle = `rgba(${tint},${(fl * .5).toFixed(3)})`; c.fillRect(sx, sy, sw, sH); const nw = sH * (old ? 1.348 : 1.82), nod = on ? Math.sin(G.t / 9) * .5 : 0; ptPic(c, old ? 'newsM' : 'newsW', sx + (sw - nw) / 2 - 1, sy + nod - .6, nw + 2, sH + 1.6, Math.min(.94, fl * 1.15)); c.fillStyle = `rgba(${tint},${(.1 + .12 * (fl - .5)).toFixed(3)})`; c.fillRect(sx, sy, sw, sH); c.restore();
      c.fillStyle = dark; if (old) c.fillRect(x, by + 418 * q, w * .8, h); else c.fillRect(x, by + 428 * q, w, h); TVR = { x, y, w, h }; c.restore(); return; }
    if (old) { c.fillStyle = 'rgba(24,26,30,.95)'; const bz = sw * .09; if (c.roundRect) { c.beginPath(); c.roundRect(sx - bz, sy - bz, sw + 2 * bz, sh + 2 * bz * 1.6, bz); c.fill(); } else c.fillRect(sx - bz, sy - bz, sw + 2 * bz, sh + 2 * bz * 1.6); }      // the set's box, deeper below the screen
    c.fillStyle = `rgba(${tint},${fl.toFixed(3)})`; scr(); c.fill();
    c.save(); scr(); c.clip();
    if (old) { c.fillStyle = 'rgba(232,236,222,.32)'; c.fillRect(sx + sw * .58, sy + sh * .14, sw * .32, sh * .3); c.translate(-sw * .14, 0); }      // a pale panel behind him; he sits to the left      // a dim newsreader behind a desk, soft (no icon): head and shoulders in one shape, a darker desk across the foot
    const hg = c.createRadialGradient(sx + sw * .5, sy + sh * .62, 0, sx + sw * .5, sy + sh * .62, sh * .55); hg.addColorStop(0, 'rgba(70,84,104,.5)'); hg.addColorStop(1, 'rgba(70,84,104,0)');
    c.fillStyle = hg; c.fillRect(sx, sy, sw, sh);
    c.fillStyle = 'rgba(62,76,96,.42)'; c.beginPath(); c.moveTo(sx + sw * .18, sy + sh); c.bezierCurveTo(sx + sw * .22, sy + sh * .66, sx + sw * .38, sy + sh * .64, sx + sw * .44, sy + sh * .56);
    c.bezierCurveTo(sx + sw * .38, sy + sh * .3, sx + sw * .62, sy + sh * .3, sx + sw * .56, sy + sh * .56); c.bezierCurveTo(sx + sw * .62, sy + sh * .64, sx + sw * .78, sy + sh * .66, sx + sw * .82, sy + sh); c.fill();
    c.fillStyle = 'rgba(50,60,78,.5)'; c.fillRect(sx, sy + sh * .84, sw, sh * .16); c.restore();
    c.fillStyle = dark; if (old) c.fillRect(x, y + h * .81, w * .8, h * .19); else { c.fillRect(sx + sw * .44, sy + sh, sw * .12, h * .12); c.fillRect(x, y + h * .86, w, h * .14); }      // the older set sits on a low cabinet
    if (0) c.fillRect(x + w / 2 - .7, y, 1.4, sy - y);      // the plate glass's upright, above the set (a shop window only)
    TVR = { x, y, w, h };
    c.restore(); return;
  } else if (st >= 7) {           // build 31: a shop window lit from inside (st 7: shelves along the back; 8: a lamp hanging over a counter; 9: blinds half down)
    c.globalAlpha = .75;
    if (pn && st === 7) { } else if (st === 7) for (const u of [.3, .55, .8]) { c.fillRect(x, y + h * u, w, 1.6); for (let i = 0; i < 5; i++) if (r(10 + i + u * 7) < .7) c.fillRect(x + w * (.08 + .18 * i), y + h * u - h * .09, w * .1, h * .09); }
    else if (st === 8) { const lx = X(.5); c.fillRect(lx - .5, y, 1, h * .28); c.fillStyle = css(PAL.light, Math.min(1, br * 1.3)); c.beginPath(); c.ellipse(lx, y + h * .31, w * .1, h * .04, 0, 0, 7); c.fill(); if (!pn) { c.fillStyle = dark; c.fillRect(x, y + h * .72, w, h * .28); } }
    else { for (let yy = y; yy < y + h * .5; yy += 3) c.fillRect(x, yy, w, 1.6); c.fillRect(x, y + h * .5, w, 1.4); }
    c.globalAlpha = 1;
    c.restore(); return;
  } else {                        // plain bars and a candle burning on the sill
    const cx = X(.3); c.globalAlpha = 1; c.fillStyle = css(PAL.light, Math.min(1, br * 1.2)); c.beginPath(); c.ellipse(cx, y + h * .8, 1.6, 3, 0, 0, 7); c.fill();
    c.fillStyle = css([250, 235, 205], .9 * a); c.fillRect(cx - 1.5, y + h * .84, 3, h * .16); c.fillStyle = dark;
  }
  c.globalAlpha = 1; c.fillStyle = dark;
  /* (the window's bars are the painting's own since build 845: none drawn here, so no upright crosses the sash) */
  c.restore();
}
// FEET IN A LIT DOORWAY (owner, build 76: "feet fix for neighbors"): with lamplight all round them right down to the
// threshold, the people in doorways seemed to hover. The floor inside a door is darker than the lamplit wall behind,
// so the bottom of every lit doorway now darkens into a floor, and the feet stand on it.
// THE OPEN DOOR (build 176, owner: "in open door at beginning can you put some texture and realistic shadows"; before, one flat glow):
// a narrow hall seen straight in, lit by one lamp hung under its ceiling a little way back. Its back wall takes the most light, a
// pool round the lamp; the left wall is lit along its length, the right wall lies in the shadow of the door leaf, which stands
// swung in against it, its edge catching the lamp; the ceiling and the corners fall dark; boards on the floor run back to the
// far wall, a pool of light on them under the lamp; plaster and boards have a grain. The frame's head and jambs throw a soft
// shadow in. Baked once per size at three times the picture's resolution (a still picture, nothing in it moves).
const DOORIN = {};
function doorPic(c, x, y, w, h, n) { if (!roomBox(c, x, y, w, h, n, y + h)) c.drawImage(doorInside(w, h), x, y, w, h); }      /* what is seen through an open door: a true box of a room (roomBox) */
function doorInside(w, h) {
  const key = Math.round(w) + 'x' + Math.round(h); if (DOORIN[key]) return DOORIN[key];
  const S = 3, W = Math.max(8, Math.round(w * S)), H = Math.max(8, Math.round(h * S)), m = mk(W, H), c = m.getContext('2d'), R = rng(W * 7 + H), L = PAL.light, Wn = PAL.win;
  const col = (a, b, t, al = 1) => css(mix(a, b, t), al), poly = (pts, f) => { c.fillStyle = f; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); };
  // the vanishing point is near the floor (owner: "vanishing point has to be ground level so we don't see much floor"): the far wall is
  // drawn about it, so the floor is a thin strip and the ceiling runs back over the hall
  const vx = W * .52, vy = H * .86, f = .88,      /* build 424 (owner: "the angle of the ceiling feels a little steep too"): the vanishing point a little higher (.86, was .92) and the far wall nearer (.88, was .84), so the ceiling slopes more gently */ bx0 = vx - vx * f, bx1 = vx + (W - vx) * f, by0 = vy - vy * f, by1 = vy + (H - vy) * f, deep = [24, 20, 18];      // the far wall; deep = the dark of the corners
  poly([[0, 0], [W, 0], [bx1, by0], [bx0, by0]], col(deep, Wn, .35));                                        // the ceiling, dark
  let g = c.createLinearGradient(0, 0, bx0, 0); g.addColorStop(0, col(Wn, L, .35)); g.addColorStop(1, col(Wn, L, .75));
  poly([[0, 0], [bx0, by0], [bx0, by1], [0, H]], g);                                                          // the left wall, lit along its length
  g = c.createLinearGradient(W, 0, bx1, 0); g.addColorStop(0, col(deep, Wn, .42)); g.addColorStop(1, col(deep, Wn, .68));      /* build 424: the right wall's shadow lighter (was .25 to .55) */
  poly([[W, 0], [bx1, by0], [bx1, by1], [W, H]], g);                                                          // the right wall, in shadow
  g = c.createRadialGradient(W * .5, by0 + (by1 - by0) * .18, 0, W * .5, by0 + (by1 - by0) * .3, (bx1 - bx0) * .85); g.addColorStop(0, css(L)); g.addColorStop(.5, col(Wn, L, .45)); g.addColorStop(1, col(Wn, deep, .45));
  c.fillStyle = g; c.fillRect(bx0, by0, bx1 - bx0, by1 - by0);                                                // the far wall, the lamp's pool on it
  g = c.createLinearGradient(0, by1, 0, H); g.addColorStop(0, col(Wn, deep, .2)); g.addColorStop(1, col(Wn, deep, .55));
  poly([[bx0, by1], [bx1, by1], [W, H], [0, H]], g);                                                          // the floor, darker toward us
  c.save(); c.beginPath(); c.moveTo(bx0, by1); c.lineTo(bx1, by1); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.clip();
  g = c.createRadialGradient(W * .5, by1 + (H - by1) * .25, 0, W * .5, by1 + (H - by1) * .25, W * .55); g.addColorStop(0, css(L, .5)); g.addColorStop(1, css(L, 0)); c.fillStyle = g; c.fillRect(0, by1, W, H - by1);      // light on the boards under the lamp
  c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = S * .45; for (let i = 1; i < 7; i++) { const u = i / 7; c.beginPath(); c.moveTo(bx0 + (bx1 - bx0) * u, by1); c.lineTo(W * u, H); c.stroke(); }      // the boards, running back
  c.restore();
  c.strokeStyle = css(deep, .32); c.lineWidth = S * .6; for (const [a, b] of [[[0, 0], [bx0, by0]], [[W, 0], [bx1, by0]], [[bx0, by1], [0, H]], [[bx1, by1], [W, H]]]) { c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); }      // the corners
  c.fillStyle = css(deep, .55); c.fillRect(bx0, by1 - S * 1.2, bx1 - bx0, S * 1.2);                           // a skirting's shadow along the far wall
  // the lamp: a small shade hung on a cord, its underside bright
  const lx = W * .5, ly = by0 + (by1 - by0) * .1; c.fillStyle = css(deep, .8); c.fillRect(lx - S * .3, 0, S * .6, ly - S * 2); poly([[lx - S * 3.2, ly], [lx + S * 3.2, ly], [lx + S * 1.6, ly - S * 2.4], [lx - S * 1.6, ly - S * 2.4]], css(deep, .85));
  c.fillStyle = css([255, 246, 225], .95); c.beginPath(); c.ellipse(lx, ly, S * 3, S * .9, 0, 0, 7); c.fill();
  // the door leaf, swung in against the right wall: a dark slab, its edge toward us caught by the lamp
  const dl0 = W * .86, dl1 = bx1 + (W - bx1) * .15, t0 = H * .02, t1 = by0 + (H * .02 - by0) * .15;
  poly([[W, t0], [dl1, t1 + (by0 - t1) * .5], [dl1, by1 + (H - by1) * .2], [W, H * .985]], css(deep, .92)); c.fillStyle = col(Wn, L, .5); c.fillRect(dl1 - S * .4, t1 + (by0 - t1) * .5, S * .9, by1 + (H - by1) * .2 - t1 - (by0 - t1) * .5);
  // the grain: plaster mottle and fine speckle over all, a little more in the dark
  for (let i = 0; i < W * H / 14; i++) {      /* build 424 (owner: "a little less textured, maybe a little less shadow"): the grain and mottle less than half as strong */ const x = R() * W, y = R() * H, dk = R() < .55; c.fillStyle = dk ? `rgba(30,20,10,${.012 + R() * .02})` : `rgba(255,240,215,${.008 + R() * .015})`; c.fillRect(x, y, 1 + R() * 1.5, 1 + R()); }      // fine, faint grain
  for (let i = 0; i < 40; i++) { const x = R() * W, y = R() * by1, r = S * (3 + R() * 7), gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, `rgba(60,40,20,${.015 + R() * .02})`); gg.addColorStop(1, 'rgba(60,40,20,0)'); c.fillStyle = gg; c.fillRect(x - r, y - r, r * 2, r * 2); }
  // the frame's head and jambs throw a soft shadow in (the lamp is inside, a little back, so the shadow lies along the top and both sides)
  g = c.createLinearGradient(0, 0, 0, H * .14); g.addColorStop(0, 'rgba(10,8,6,.45)'); g.addColorStop(1, 'rgba(10,8,6,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H * .14);      /* build 424: the frame's shadows softer (were .75 and .6) */
  for (const [x0, x1] of [[0, W * .1], [W, W * .9]]) { g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(10,8,6,.35)'); g.addColorStop(1, 'rgba(10,8,6,0)'); c.fillStyle = g; c.fillRect(Math.min(x0, x1), 0, W * .1, H); }
  return DOORIN[key] = m;
}
// the light from the open door laid on the step and the pavement in front: a soft fan, widening and fading as it comes out
function doorSpill(c, x, yb, w, e) {
  const r = w * 1.15; c.save(); c.translate(x + w / 2, yb); c.scale(1, .22); const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, css(PAL.light, .3 * e)); g.addColorStop(.45, css(PAL.light, .12 * e)); g.addColorStop(1, css(PAL.light, 0)); c.fillStyle = g; c.fillRect(-r, 0, r * 2, r); c.restore();
}
function doorFloor(c, x, yb, w, dh, e, dark) {
  const h = dh * .24, g = c.createLinearGradient(0, yb - h, 0, yb);
  g.addColorStop(0, 'rgba(0,0,0,0)'); const al = v => dark.replace(/,[\d.]+\)$/, ',' + (v * e).toFixed(3) + ')'); g.addColorStop(.5, al(.7)); g.addColorStop(1, al(1));
  c.fillStyle = g; c.fillRect(x, yb - h, w, h);
}
function home(cam) {                       // drawn in screen units, before the road
  if (!HOUSE) return;
  const c = ctx, M = HOUSE_META, L = LEVELS.home, k = L.k * HOUSE_K, [dx, dy, dw, dh] = M.door.map(v => v * k);
  const x = doorX(cam) - dx - dw / 2, y = L.base + 3 - M.h * k; G.hdo = doorEase(G.hdo || 0, G.hdr || 0); const o = Math.max(G.door, G.hdo), e = o * o * (3 - 2 * o);
  if (x > VW + 20 || x + M.w * k < -20) return;
  const wm = nearWarm(doorX(cam) / VW), dark = css(mix(layerCol(.9)[0], layerCol(.9)[1], wm)), cy = y + dy + dh * .5;
  // behind the painting: dim light in the windows, and the doorway (dark, then warm light as the door swings back to the left)
  TVR = null; const tvi = M.wins.findIndex(w => w[1] > M.h - 200);      // build 46: his building's first shop window holds the TV
  ROOMX = [x + 2, x + M.w * k - 2]; const hl = G.hlit || (G.hlit = {}), hc = G.hct || (G.hct = {}); M.pic = HOUSE; const OW = M.wins.map((w, i) => { if (i === tvi) return [1, 1]; if (hl[i] == null) return [0, 0]; const r = opAt('h', i, hl[i], hc[i]); if (r[2]) { hl[i] = null; hc[i] = null; return [0, 0]; } return r; });
  c.fillStyle = dark; c.fillRect(x + dx - 2, y + dy - 2, dw + 4, dh + 4);
  if (e > 0) {
    const g = c.createRadialGradient(x + dx + dw * .55, cy, 0, x + dx + dw * .55, cy, 110); g.addColorStop(0, css(PAL.light, .95 * e)); g.addColorStop(1, css(PAL.win, .8 * e));
    c.fillStyle = g; c.fillRect(x + dx - 2, y + dy - 2, dw + 4, dh + 4);
    c.fillStyle = dark; c.fillRect(x + dx - 2, y + dy - 2, (dw + 4) * (1 - .86 * e), dh + 4);
    doorFloor(c, x + dx - 2 + (dw + 4) * (1 - .86 * e), y + dy + dh + 2, (dw + 4) * .86 * e, dh, e, dark);
  }
  if (e > .2) { pkBox('hall', 'flick', x + dx, y + dy, x + dx + dw, y + dy + dh); const a = pkAge('hall'); if (a < 34) { c.fillStyle = dark; c.globalAlpha = (a < 5 || (a > 12 && a < 17) || (a > 21 && a < 24)) ? .75 : 0; c.fillRect(x + dx - 2, y + dy - 2, dw + 4, dh + 4); c.globalAlpha = 1; } }      /* build 661: touched, the hall light stutters */
  frontPic(c, HOUSE, M, x, y, k, wm); c.save(); c.translate(x, 0); M.wins.forEach((w, i) => { const [u, op] = OW[i]; paneIn(c, M, i, y, k, wm, u, (x0, y0, w0, h0) => room(c, x0, y0, w0, h0, lerp(1, .55, wm), dark, 3 + i * 4, i === tvi ? 10 : 7 + i % 3, i, ROOMN.h[i]), i === tvi ? null : (X, Y, W, H) => covering(c, 'h', i, X, Y, W, H, u, op, wm)); if (u < 1) hintPane(c, w[0] * k, y + w[1] * k, w[2] * k, w[3] * k, (w[1] > M.h - 210 ? 1 : .45) * (1 - u) * nearHim(x + (w[0] + w[2] / 2) * k)); }); c.restore(); if (TVR) TVR.x += x;      /* build 31: his ground floor is a shop too */
  M.wins.forEach((w, i) => { if (i !== tvi && hl[i] != null && w[1] > M.h - 210) GLOWS.push([x + (w[0] + w[2] / 2) * k, w[2] * k / 2, OW[i][0] * lerp(.3, 1, OW[i][1])]); });
  M.wins.forEach((w, i) => { if (i === tvi || hl[i] != null) litSpill(c, x + w[0] * k, y + w[1] * k, w[2] * k, w[3] * k * .78, i === tvi ? 1 : OW[i][0] * lerp(.45, 1, OW[i][1]), wm, i === tvi); });      /* its glass is lower than the rows' */
  { c.save(); c.translate(x, 0); openDoor(c, 'h', M, y, k, wm, e, DOORN.h); c.restore(); if (e > 0) doorSpill(c, x + dx + 3, y + dy + dh, dw - 6, e); }
  hintDoor(c, x + dx + 3, y + dy + dh, dw - 6, (1 - e) * nearHim(x + dx + dw / 2));
  const stepY = L.base;      // the top of the doorstep: whoever is in the door stands on it
  // (build 13: nobody stands in his door now: he has no family)
  TALKM = null;
}
// THE GATE IS PAINTED (owner, build 74, asked "does gate look good enough?": it was the last code-drawn block beside
// painted cottages and trees). assets/gate.webp is a stone gatehouse seen flat from the front with its gateway left as a
// see-through hole; assets/wall.webp is a stretch of the city wall, laid side by side with every other piece mirrored.
// Both are baked like the houses (bakeTint). The gatehouse is sized and placed so that its hole sits exactly on the
// doorway the game already uses (DOOR0 to DOOR1); the doors and the light are drawn behind it (doors()).
// hole = [left, top, right] of the gateway in the picture's pixels; solid = the wall's height below its battlements.
const GATE_META = {"w": 646, "h": 700, "hole": [234, 429, 420]}, WALL_META = {"w": 1047, "h": 400, "solid": 292};
let GATE_P = null, WALL_P = null;
// BUILD 106 (owner: "remove blocks from top of city wall - they look ok on gate, but too big on wall - maybe just clean
// top (especially for that height)"): the wall's battlements are cut away, so the wall ends in a plain straight top.
// Rows above WALL_TOP of the picture (merlons and the gaps between them) are dropped from both baked copies.
const WALL_TOP = 112;
// THE BARRICADE (build 15; owner, with a photograph of a street barricade in a winter city: "How about this gate"): the city
// gate and its wall are a barricade across the street now, drawn in code in the shapes of the old paintings, so the doorway,
// the doors behind it and the push that opens them work as before. The wall: packed snow and earth, rows of sandbags, tyres,
// sheets of corrugated metal, long banners hung along it (blank: no words, no country's colours). The gate: the same
// barricade on either side of an opening framed by two scaffold poles with a banner strung across above it, and flags on
// poles standing up out of the barricade. Grey pictures; baked like the paintings (bakeTint).
// BUILD 135 (owner: "Can flags flap slightly (without video generating)"): the two flags' cloth stirs a little in the wind: a slow wave
// runs out from the pole along it, stronger toward the free end (A, a twentieth of its width). FLAG_N shapes of one loop are baked once,
// tinted like the barricade (bakeTint), and drawn over the gate's picture in turn (gatePainted), one loop in about 3.5 s.
const FLAGS = [[150, 250, 62, -1], [500, 190, 70, 1]], FLAG_N = 24;      // [pole x, top, width, sag] in the gate picture's units
let FLAG_P = null;
function flagCloth(c, x, top, w, wave, ph) {
  const A = w * .05, off = (px, py) => { const u = clamp((px - x) / w); return [px - A * .25 * u * (1 - Math.cos(u * 6.6 - ph)), py + A * u * Math.sin(u * 6.6 - ph)]; };
  const Q = (a, b, d) => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12, s = 1 - t; pts.push(off(s * s * a[0] + 2 * s * t * b[0] + t * t * d[0], s * s * a[1] + 2 * s * t * b[1] + t * t * d[1])); } return pts; };
  const fillPts = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); c.fill(); };
  fillPts([...Q([x + 2, top + 4], [x + w * .5, top + 4 + 10 * wave], [x + w, top + 10]), ...Q([x + w, top + 10], [x + w * .8, top + w * .45], [x + w * .9, top + w * .72]), ...Q([x + w * .9, top + w * .72], [x + w * .45, top + w * .62 + 10 * wave], [x + 2, top + w * .66])], '#6e6e6e');
  fillPts([...Q([x + 2, top + w * .33], [x + w * .5, top + w * .3 + 8 * wave], [x + w * .86, top + w * .4]), ...Q([x + w * .85, top + w * .52], [x + w * .45, top + w * .45 + 8 * wave], [x + 2, top + w * .5])], '#8a8a8a');      // a band of a second tone
}
function bakeFlags() {
  FLAG_P = FLAGS.map(([x, top, w, wave]) => { const ox = x - 4, oy = top - 12, cw = Math.ceil(w + 16), ch = Math.ceil(w * .9 + 24);
    return { ox, oy, cw, ch, f: Array.from({ length: FLAG_N }, (_, k) => { const cv = mk(cw, ch), g = cv.getContext('2d'); g.translate(-ox, -oy); flagCloth(g, x, top, w, wave, k / FLAG_N * 6.2832); return bakeTint(cv, .42, .4); }) }; });
}
// BUILD 561 (owner: "Can you put flag on flagpole - can you think of good ensigna to put on it", chose 3, a ring): the back heap's empty
// pole flies a flag: a dark field with one pale open ring, like a unit or civil-defence mark, heavy with rain, torn at its free end, flying
// LEFT with the wind the rain shows, stirring slowly. Drawn in code, baked once (RING_N pictures of one loop), toned like the back heap.
const RING = { px: 1091, py: 93, w: 150, h: 96 }, RING_N = 24; let RING_P = null;
function ringCloth(g, w, h, ph) {      // the pole at x = 0, the cloth out to the right (drawn mirrored)
  const off = (u, v) => [u * w - w * .05 * u * (1 - Math.cos(u * 5.6 - ph)), v * h + h * .1 * u * Math.sin(u * 5.6 - ph + v * .8) + h * .07 * u * u];
  const tear = v => 1 - .07 * Math.max(0, Math.sin(v * 9.4 + 1.3)) - .05 * (v > .62 && v < .8 ? 1 : 0) - .03 * Math.max(0, Math.sin(v * 23));
  const pts = []; for (let i = 0; i <= 16; i++) pts.push(off(i / 16, 0));
  for (let i = 1; i <= 24; i++) pts.push(off(tear(i / 24), i / 24));
  for (let i = 16; i >= 0; i--) pts.push(off(i / 16, 1));
  g.fillStyle = '#4a4a4a'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill();
  g.save(); g.clip(); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(-10, h * .78, w + 20, h * .5); g.restore();      // its foot darker, wet
  const ring = r => { const q = []; for (let i = 0; i <= 48; i++) { const t = i / 48 * 6.2832; q.push(off(.4 + r * .62 * Math.cos(t), .5 + r * Math.sin(t))); } return q; };
  g.strokeStyle = '#9c9c9c'; g.lineWidth = h * .085; g.lineJoin = 'round'; g.beginPath(); ring(.27).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
}
function bakeRing() {
  const ox = 6, oy = 8, cw = RING.w + 16, ch = Math.ceil(RING.h * 1.32) + 12;
  RING_P = { ox, oy, cw, ch, f: Array.from({ length: RING_N }, (_, k) => { const cv = mk(cw, ch), g = cv.getContext('2d'); g.translate(ox, oy); ringCloth(g, RING.w, RING.h, k / RING_N * 6.2832); return bakeTint(cv, .3, .55); }) };
}
function drawRingFlag(c, cam) {
  if (!RING_P) bakeRing(); const u = BB.w / 1813, x = BB.x + RING.px * u, y = GY + 1 + FEET_SINK + BB.y + RING.py * u;
  if (x < cam - 200 || x > cam + VW + 200) return;
  pkBox('ring', 'flap', x - cam - RING_P.cw * u * .9, y - RING_P.oy * u, x - cam + RING_P.cw * u * .1, y - RING_P.oy * u + RING_P.ch * u);      /* build 661: touched, a gust: it flaps hard a moment */
  const fa = pkAge('ring'), fq = fa < 70 ? (1 - fa / 70) : 0; G.ringPh = (G.ringPh || 0) + 1 + 2.2 * fq;
  const B = RING_P.f[Math.floor(G.ringPh / 7.5) % RING_N], w = RING_P.cw * u, h = RING_P.ch * u, wm = warm((x - cam) / VW), a = c.globalAlpha;
  c.save(); c.translate(x, y); c.scale(-1, 1); c.drawImage(B.cool, -RING_P.ox * u, -RING_P.oy * u, w, h);
  if (wm > .01) { c.globalAlpha = a * wm; c.drawImage(B.warm, -RING_P.ox * u, -RING_P.oy * u, w, h); } c.restore(); c.globalAlpha = a;
}
function barricade() {
  const Rb = rng(1500), r = (a, b) => a + (b - a) * Rb();
  // build 171 (owner, with three photographs of street barricades: "barracade need to be more haphazard"): no rows. A lumpy top; sandbags
  // thrown on in heaps, every one at its own angle and size; stacks of tyres, some leaning, some standing up above the rest, and a few tyres
  // on end; long planks and poles shoved in, all leaning the same way (none crossing, so nothing reads as a cross); the old sheets and banners;
  // razor wire only along some stretches of the top, the same coils as on the fence (11 by 12.5 here, 11.5 by 13 on the road)
  const body = (c, x0, x1, top, bot, seed, wire = true, hump = 0) => {      // a stretch of barricade from x0 to x1, its top near 'top', standing on 'bot'
    const H = bot - top, prof = []; for (let x = x0; x <= x1 + 8; x += 8) prof.push([Math.min(x, x1), top - hump * Math.sin(Math.PI * clamp((x - x0) / (x1 - x0))) ** 1.5 + (hump ? 75 * (1 - smooth(0, 110, Math.min(x - x0, x1 - x))) : 0) + 22 * Math.sin(x * .011 + seed) + 12 * Math.sin(x * .037 + seed * 3) + 7 * Math.sin(x * .09 + seed * 5) + r(-6, 6)]);
    if (seed === 1) for (const q of prof) { const e = smooth(0, 90, Math.min(q[0] - x0, x1 - q[0])); q[1] = top + 30 + (q[1] - top - 30) * e; }      // build 175: the wall piece's two ends exactly the same height, so its copies join with no step (they show, now there is no gap)
    const topAt = x => prof[Math.min(prof.length - 1, Math.max(0, Math.round((x - x0) / 8)))][1];
    c.save(); c.beginPath(); c.moveTo(x0, bot); for (const [x, y] of prof) c.lineTo(x, y); c.lineTo(x1, bot); c.closePath(); c.fillStyle = '#8a8a8a'; c.fill(); c.clip();
    for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(${Rb() < .5 ? '255,255,255' : '0,0,0'},${r(.03, .08)})`; c.beginPath(); c.ellipse(r(x0, x1), r(top - 20, bot), r(6, 22), r(3, 8), r(-.3, .3), 0, 7); c.fill(); }      // snow and earth packed in
    const sandbag = (x, y, w, h, a, t) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = t; c.beginPath(); if (c.roundRect) c.roundRect(-w / 2, -h / 2, w, h, h * .45); else c.rect(-w / 2, -h / 2, w, h); c.fill();
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-w / 2 + 4, -h / 2 + 1.5, w - 10, 2.2); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(w / 2 - 7, -h / 2 + 2, 1.6, h - 4); c.restore(); };
    for (let i = 0; i < (x1 - x0) * H / 700; i++) { const x = r(x0 - 20, x1 + 20), y = bot - H * Math.pow(Rb(), 1.25) * .95;      // the heap, thickest low down
      if (y < topAt(x) + 4) continue; sandbag(x, y, r(40, 58), r(12, 17), r(-.55, .55), ['#6a6a6a', '#727272', '#646464', '#7a7a7a'][Rb() * 4 | 0]); }
    c.restore();
    // tyre stacks (seen side on: a column of flat dark bands), here and there leaning, the odd one standing above the pile
    for (let i = 0; i < (x1 - x0) / 95; i++) { const x = r(x0 + 30, x1 - 30), n = 2 + (Rb() * 6 | 0), lean = r(-.1, .1), y0 = bot - r(0, 3), w = r(50, 58), h = r(15, 18);      // more stacks (build 174); build 177 (owner: "no floating stacks"): every stack stands on the ground
      for (let k = 0; k < n; k++) tyreSide(c, x + lean * k * h + r(-2.5, 2.5), y0 - k * (h - .5), w + r(-2, 2), h, ['#363636', '#3c3c3c', '#333333'][Rb() * 3 | 0]); }
    for (let i = 0; i < (x1 - x0) / 170; i++) tyreEnd(c, r(x0 + 30, x1 - 30), bot - r(10, H * .55), r(22, 28), r(-.5, .5), r(.45, 1), '#393939', '#7d7d7d');      // tyres on end, leaning, turned
    // planks and poles shoved in, all leaning the same way, poking up past the top
    for (let i = 0; i < (x1 - x0) / 170; i++) { const x = r(x0 + 10, x1 - 10), len = r(90, 210), ang = r(1.1, 1.38), w = r(4, 8), y = bot - r(5, H * .5);
      c.save(); c.translate(x, y); c.rotate(-ang); c.fillStyle = Rb() < .5 ? '#5c5c5c' : '#686868'; c.fillRect(0, -w / 2, len, w); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, -w / 2, len, 1.2); c.restore(); }
    // a sheet or two of corrugated metal, and the blank banners (as before)
    for (let i = 0; i < (x1 - x0) / 330; i++) { const x = r(x0, x1 - 90), w = r(60, 110), y = r(top + 10, top + 50), h = r(70, 120), sk = r(-14, 14); c.fillStyle = '#757575'; c.beginPath(); c.moveTo(x + sk, y); c.lineTo(x + w + sk, y + r(-10, 10)); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; for (let k = x + 4; k < x + w; k += 7) c.fillRect(k + sk * .5, y + 2, 2, h - 4); }
    for (let i = 0; i < (x1 - x0) / 520; i++) { const x = r(x0, x1 - 220), w = r(160, 260), y = r(top + 40, top + 80), h = r(38, 56), tw = r(-10, 10); c.fillStyle = '#a8a8a8'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y + 9, x + w, y + tw); c.lineTo(x + w, y + h + tw); c.quadraticCurveTo(x + w / 2, y + h + 7, x, y + h); c.fill(); }
    // razor wire: only along some stretches of the top (owner: "maybe razor wire just on some parts")
    c.canvas.top = prof;      // build 175: its top line, for heapTop()
    if (wire) { c.save(); const W = c.canvas.wire || (c.canvas.wire = []); let on = Rb() < .5;
      for (let sx = x0 + 6; sx < x1 - 6;) { const L = r(120, 320);
        if (on) { for (let x = sx; x < Math.min(x1 - 6, sx + L); x += 8.5) W.push([x, topAt(x) - 9]);      /* recorded: drawn in the world by gatePainted's both(), one coil (COIL) */
          c.globalAlpha = 1; c.fillStyle = '#4c4c4c'; for (let x = sx + 30; x < Math.min(x1 - 20, sx + L - 10); x += 150 + 40 * Rb()) c.fillRect(x - 1.5, topAt(x) - 24, 3, 22); }      // the stakes
        sx += L; on = !on; }
      c.restore(); }
  };
  const wall = mk(1047, 288); body(wall.getContext('2d'), 0, 1047, 70, 288, 1);
  const gate = mk(646, 700), c = gate.getContext('2d'), [h0, ht, h1] = GATE_META.hole;
  // build 172 (owner: "how about no gate too just more heaped garbage"): no way through: the gate's stretch is the same heap, a little higher
  body(c, 0, 646, 462, 700, 2, true, 45);      // its ends at the wall's height, a hump in the middle
  if (NO_GATE) {
  for (const [x, top] of FLAGS) { c.fillStyle = '#545454'; c.fillRect(x - 2.5, top, 5, 480 - top); }
  return { gate, wall }; }
  c.fillStyle = '#5a5a5a';
  for (const x of [h0 - 12, h1]) { c.fillRect(x, 330, 12, 370); c.fillRect(x - 3, 326, 18, 6); }      // two scaffold poles framing the way through
  c.fillStyle = '#a4a4a4'; c.beginPath(); c.moveTo(h0 - 6, 352); c.quadraticCurveTo((h0 + h1) / 2, 362, h1 + 6, 352); c.lineTo(h1 + 6, 412); c.quadraticCurveTo((h0 + h1) / 2, 420, h0 - 6, 412); c.fill();      // the banner across, blank
  c.fillStyle = '#808080'; c.fillRect(h0 + 10, 380, h1 - h0 - 20, 3);
  for (const [x, top] of FLAGS) { c.fillStyle = '#545454'; c.fillRect(x - 2.5, top, 5, 480 - top); }      // flags on poles (build 128: two, was four); build 135: the cloth is drawn apart, so it can stir (flagCloth)
  return { gate, wall };
}
function wallTop(B) {
  // build 110 (owner: "wall top is a bit plain"): the top is no longer a ruled line but old worn coping: it dips and rises a
  // little along the wall, with here and there a stone gone (a small square notch), the same in both baked copies
  const R = rng(41), prof = []; { let x = 0; while (x < 1100) { const w = 26 + R() * 60; prof.push([x, w, R() < .22 ? 10 + R() * 9 : R() * 5]); x += w; } }
  const cut = cv0 => { const y0 = Math.round(cv0.height * WALL_TOP / WALL_META.h), k = cv0.width / WALL_META.w, c = document.createElement('canvas'); c.width = cv0.width; c.height = cv0.height - y0;
    const g = c.getContext('2d'); g.beginPath(); g.moveTo(0, c.height); for (const [x, w, d] of prof) { g.lineTo(x * k, d * k); g.lineTo((x + w) * k, d * k); } g.lineTo(c.width, c.height); g.closePath(); g.clip(); g.drawImage(cv0, 0, -y0); return c; };
  return Object.assign({}, B, { cool: cut(B.cool), warm: cut(B.warm) });
}
const gateFit = () => { const k = (DOOR1 - DOOR0) / (GATE_META.hole[2] - GATE_META.hole[0]); return { k, x: DOOR0 - GATE_META.hole[0] * k, y: GY + 2 - GATE_META.h * k, w: GATE_META.w * k, h: GATE_META.h * k }; };
// build 164: the barricade's two ends at the fence, ragged: from its top down to the sandbags at its foot the cut wanders back and
// forth (more near the top, where it has slumped), never past its old straight line into the fence's gap
const RAG = (() => { const R = rng(1601), e = (x0, dir, up) => { const pts = []; for (let y = GY - 330; y <= GY + 10; y += 7) { const top = Math.max(0, (GY - 120 - y) / 210); pts.push([x0 - dir * (R() * 5 + top * (6 + R() * 16)), y]); } return up ? pts.reverse() : pts; };
  return [e(FENCE_A + 2, 1, false), e(FENCE_B - 2, -1, true)]; })();
function gatePainted() {
  if (!(BF_P && BB_P)) { PIECES.length = 0; return; }      /* until the two paintings are in, no barricade at all is drawn (never the old one) */
  const c = ctx, f = gateFit(), cam = G.cam; PIECES.length = 0; const both = (B, x, y, w, h, flip) => {
    PIECES.push({ B, x, y, w, h, flip });      // build 175: where each piece is, so its top can be found (heapTop)
    if (x < cam + VW + 40 && x + w > cam - 40) pkBox('heap' + Math.round(x), 'heap', x - cam, y, x - cam + w, y + h, { B, x, y, w, h, flip, floor: GY + 2 });      /* build 661: the painted heap answers by what is under the finger (heapKind) */
    // the golden copy goes on in thin strips, each as golden as the weather where it stands, so no seam shows between pieces
    c.save(); if (flip) { c.translate(x + w, 0); c.scale(-1, 1); } else c.translate(x, 0);
    c.drawImage(B.cool, 0, y, w, h);
    const N = Math.max(6, Math.round(w / 40)), sw = B.warm.width / N, a = c.globalAlpha;      /* build 455 (owner: lag): strips twice as wide (40, was 20) and only those on the screen drawn */      /* build 210: narrow strips, so a wide painting shows no bands */
    for (let i = 0; i < N; i++) { const lx = i * w / N, sx = flip ? x + w - lx - w / N : x + lx; if (sx + w / N < cam - 4 || sx > cam + VW + 4) continue; const wm = warm((sx + w / N / 2 - cam) / VW); if (wm > .01) { c.globalAlpha = a * wm; c.drawImage(B.warm, i * sw, 0, sw, B.warm.height, lx - .3, y, w / N + .6, h); } }
    c.globalAlpha = a; c.restore();
    if (B.wire && B.wire.length) { const sx = w / B.cool.width, sy = h / B.cool.height; c.strokeStyle = SETC; c.lineWidth = COIL.w;      // build 173: its razor wire, the one coil
      let last = -1e9; for (const [ix, iy] of B.wire) { const wx = flip ? x + w - ix * sx : x + ix * sx; if (wx < cam - 30 || wx > cam + VW + 30 || Math.abs(wx - last) < COIL.step * .8 || Math.abs(wx - X_CL) < 150) continue;      /* (none where he climbs) */ last = wx; coil(c, wx, y + iy * sy, Math.round(ix)); pkBox('coil' + Math.round(wx), 'shiver', wx - cam - COIL.rx, y + iy * sy - COIL.ry, wx - cam + COIL.rx, y + iy * sy + COIL.ry); }      /* build 661: razor wire, touched: a thin shiver of steel */
      c.globalAlpha = a; }
  };
  // the wall: one unbroken line from far to the left (it thins into the mist there), through the gate, and off the right
  // build 100: 3.5 m of wall to the walkway (308 units), the battlements above
  const kw = 308 / WALL_META.solid, ww = WALL_META.w * kw, wh = (WALL_META.h - WALL_TOP) * kw, W0 = FENCE_A - 260;      // build 134: the slope of rubble rises to the fence (was GATE - 760)
  let n = 0;
  // Build 90 (owner: "the walls of city gate are transparent"): every piece is solid. Build 92 (owner: "why is left end
  // of wall faded? shouldn't it just start"): no fade at the far end either; the wall simply begins.
  // build 112 (owner: "the wall flickers there and then disappears"): the last piece on the left reached up to a whole
  // piece further left than W0, and was only drawn while the gate was near the screen, so it came and went as the
  // camera moved. Now the wall is cut off cleanly at W0, and drawn whenever any of it is on the screen (see draw()).
  // build 175 (owner: "you patched over the fence instead of just removing it and making the whole barricade like what's on the left"): no gap: one heap from its slope at W0 on
  const painted = true;      /* build 406: the old code barricade is NEVER drawn, not even while the paintings load (owner: "don't show something old"); until they are in there is no heap, and the veil waits for them */ if (painted) { c.save(); c.beginPath(); c.rect(0, 0, 0, 0); c.clip(); }      // build 210: the old code barricade no longer drawn (kept only while the paintings load)
  c.save(); c.beginPath(); c.moveTo(W0, GY + 10); c.quadraticCurveTo(W0 + 90, GY - 200, W0 + 260, GY - 420); c.lineTo(W0 + 260, -5000); c.lineTo(1e5, -5000); c.lineTo(1e5, 5000); c.lineTo(W0, 5000); c.closePath(); c.clip();      // build 164: the ends ragged (RAG)      // build 134: the fence stands in a gap in it      // build 15: the barricade begins in a slope of rubble, not a cut
  for (let x = f.x + 14 - ww; x + ww > W0; x -= ww - 1, n++) if (x < cam + VW + 40 && x + ww > cam - 40) both(WALL_P, x, GY + 2 - wh, ww, wh, n % 2);
  c.restore();
  n = 0;
  c.save(); c.beginPath(); c.rect(-1e5, -5000, WALL_END + 1e5, 10000); c.clip();      // build 96: the barricade ends against the embankment (railPortal)
  for (let x = f.x + f.w - 14; x < LEVEL_W + 80; x += ww - 1, n++) if (x < cam + VW + 40 && x + ww > cam - 40) both(WALL_P, x, GY + 2 - wh, ww, wh, n % 2);
  c.restore();
  both(GATE_P, f.x, f.y, f.w, f.h, false);
  if (CW_P && !painted) both(CW_P, CW.x, GY + 1 + FEET_SINK + CW.y, CW.w, CW.h, false);      // build 188: the painted stretch where he climbs
  if (FLAG_P) FLAG_P.forEach((F, j) => {      // build 135: the cloth, stirring (each flag at its own place in the loop)
    const k = Math.floor(G.t / 8.75 + j * 9) % FLAG_N, B = F.f[k], x = f.x + F.ox * f.k, y = f.y + F.oy * f.k, w = F.cw * f.k, h = F.ch * f.k, wm = warm((x + w / 2 - cam) / VW), a = c.globalAlpha;
    c.drawImage(B.cool, x, y, w, h); if (wm > .01) { c.globalAlpha = a * wm; c.drawImage(B.warm, x, y, w, h); c.globalAlpha = a; } });
  if (painted) { c.restore(); const n = PIECES.length;      // build 210: the back heap, then the front over it (the front first in PIECES, for heapTop)
    const far = climbFar(), him = k => { if (k <= 0) return; c.save(); c.translate(cam, 0); const np = NO_PATCH; NO_PATCH = true; CLIMB_A = k; drawClimber(cam); CLIMB_A = 1; NO_PATCH = np; c.restore(); };
    if (fenceBehind() && far > 0) him(1);      /* build 247 (owner: "After about halfway can his hands and torso go behind the fence layer"): from halfway down he is behind the back painting too, so its leaning fence panels hide his arms and body and he shows only in the gap between them */
    both(BB_P, BB.x, GY + 1 + FEET_SINK + BB.y, BB.w, BB.h, false); drawRingFlag(c, cam); if (fenceBehind()) him(1 - far);
    { const t = heapTop(X_CL), mx = X_CL + 30, my = (t == null ? GY - 330 : t) + 46, wm = warm((mx - cam) / VW), mc = mix(PAL.hazeC, PAL.hazeW, wm);      /* build 328 (owner: "put a little mist up there so he sort of fades into the mist as he descends"): a soft bank of mist in the gap behind the heap's crest, thickest just under the crest and thinning upward and to the sides, over him and the fence panels and under the front heap: as he goes down he sinks into it */
      c.save(); c.translate(mx, my); c.scale(1.5, 1); const g = c.createRadialGradient(0, 0, 8, 0, 0, 150); g.addColorStop(0, css(mc, .9)); g.addColorStop(.3, css(mc, .76)); g.addColorStop(.62, css(mc, .36)); g.addColorStop(1, css(mc, 0)); c.fillStyle = g; c.fillRect(-150, -150, 300, 300); c.restore(); }      /* build 417 (owner: "I kind of like the old mist ... have him fade into it a little bit more"): the bank a little thicker and taller */      /* (he fades from the nearer place to the further over a third of a second, so nothing pops; build 247's two thirds showed his arm see-through over the fence) */      /* build 244: over the top he is between the two paintings */ both(BF_P, BF.x, GY + 1 + FEET_SINK + BF.y, BF.w, BF.h, false); PIECES.unshift(...PIECES.splice(n).reverse()); }
}
function gate() {                          // the city gate: two towers and an arch, a little paler than the road so Christian shows against it
  if (GATE_P && WALL_P && GATE_META && WALL_META) { gatePainted(); return; }
  const c = ctx; c.fillStyle = SETC;
  for (const gx of [GATE - 90, GATE + 80]) { c.fillRect(gx, GY - 300, 56, 302); for (let k = 0; k < 3; k++) c.fillRect(gx - 4 + k * 24, GY - 314, 16, 16); }
  c.beginPath(); c.moveTo(GATE - 34, GY - 300); c.lineTo(GATE - 34, GY - 236); c.quadraticCurveTo(GATE + 23, GY - 292, GATE + 80, GY - 236); c.lineTo(GATE + 80, GY - 300);
  c.lineTo(GATE + 60, GY - 300); c.lineTo(GATE + 23, GY - 348); c.lineTo(GATE - 14, GY - 300); c.closePath(); c.fill();
  // The gate stands in the city wall, and the wall is one unbroken line (owner, build 48: the gate "doesn't block off left
  // from right, it should be part of a continuous wall"): from a corner tower far to the left, through the gate, and on
  // off the right of the picture. Nobody could walk round it; the only way on is through.
  const W0 = GATE - 760, W1 = LEVEL_W + 80;
  c.fillRect(W0, GY - 150, GATE - 90 - W0, 152); c.fillRect(GATE + 136, GY - 150, W1 - GATE - 136, 152);
  for (let x = W0 + 6; x < W1; x += 24) if (x < GATE - 104 || x > GATE + 136) c.fillRect(x, GY - 162, 14, 14);
  c.fillRect(W0 - 34, GY - 196, 52, 198); for (let k = 0; k < 3; k++) c.fillRect(W0 - 38 + k * 22, GY - 209, 16, 15);      // the corner tower
}
// the gate's two doors: shut, with a thread of light between them; as they are pushed they swing away and light pours through
function doors() {
  if (NO_GATE) return;      // build 172: no gate
  const c = ctx, o = G.gateOpen, e = o * o * (3 - 2 * o), top = GY - 236, w = (DOORM - DOOR0) * (1 - .88 * e);
  c.save();
  c.beginPath();
  if (GATE_P && GATE_META) { const f = gateFit(); c.rect(DOOR0 - 3, f.y + GATE_META.hole[1] * f.k - 3, DOOR1 - DOOR0 + 6, GY + 5 - f.y - GATE_META.hole[1] * f.k); }      // behind the painted gateway: the picture's own arch frames the doors
  else { c.moveTo(DOOR0, GY + 2); c.lineTo(DOOR0, top); c.quadraticCurveTo(DOORM, GY - 292, DOOR1, top); c.lineTo(DOOR1, GY + 2); c.closePath(); }
  c.clip();
  if (o > 0) { const g = c.createRadialGradient(DOORM, GY - 110, 0, DOORM, GY - 110, 190); g.addColorStop(0, css(PAL.light, .97 * e)); g.addColorStop(1, css(mix(PAL.light, PAL.hazeW, .4), .9 * e)); c.fillStyle = g; c.fillRect(DOOR0, GY - 420, DOOR1 - DOOR0, 422); }      // build 100: nearly opaque, so the town's far rows never show through the open gate
  c.fillStyle = DOORC; c.fillRect(DOOR0, GY - 420, w, 422); c.fillRect(DOOR1 - w, GY - 420, w, 422);
  c.strokeStyle = HINT; c.lineWidth = 1.2; c.beginPath();
  for (let k = 1; k < 4; k++) { const dx = w * k / 4; c.moveTo(DOOR0 + dx, GY - 420); c.lineTo(DOOR0 + dx, GY); c.moveTo(DOOR1 - dx, GY - 420); c.lineTo(DOOR1 - dx, GY); }
  for (const yy of [GY - 190, GY - 60]) { c.moveTo(DOOR0, yy); c.lineTo(DOOR0 + w, yy); c.moveTo(DOOR1 - w, yy); c.lineTo(DOOR1, yy); }
  c.stroke();
  if (o < 1) { c.fillStyle = css(PAL.light, (.4 + .2 * Math.sin(G.t / 40)) * (1 - e) + .4 * e); c.fillRect(DOORM - .9 - e * 2, GY - 420, 1.8 + e * 4, 422); }
  c.restore();
}

// THE THUNDERSTORM (build 263; owner, Dec 8 2026: "I'd like most (if not all) levels to have a force of nature ... rain and maybe
// thunder and lightning would be first level"; "you can use the lightning we developed in pilgrims progress mt scene"; the plan
// "yes build it"). Four strikes, each at a moment of the story, never constant: "I've wasted enough time..." (far, behind the
// skyline), "Flee from the wrath to come." (the strongest, behind the far city, to the left of Phillip), "Don't look back." (a
// flash only, its thunder under the run), the last bus-stop whisper (fainter, further off); after that the storm has passed and
// the dawn takes the right. The strikes are the mountain scene's (hill.js BOLTS, traced from public-domain NOAA photographs;
// copied here as L1_BOLTS, hill.js left as it is): only vertical ones, each coming down from the top of the picture (the storm
// deck over the dark left side) and ending exactly on the farthest ridge (each line is cut at it; a line that does not reach it
// is trimmed back to its last fork that does; a fragment not rooted up in the cloud is dropped: builds 213 and 306 of the old
// game); drawn behind every layer, so the far hills and the city stand dark against it. Always on the LEFT, dark side, left of
// him and never over his head. It flickers as real strikes do (a stroke, a dim moment, often a second stroke) and lights the sky
// for that moment from behind. The thunder comes 3 to 5 s after (a mile or so off), on the effects rule (sweep/hiss, SFXG).
const L1_BOLTS = {big:[[0.134,0.032,1,0.141,0.043,1,0.141,0.055,1,0.136,0.062,1,0.136,0.071,1,0.139,0.076,1,0.156,0.089,1,0.168,0.094,1,0.177,0.103,1,0.182,0.113,1,0.181,0.12,1,0.184,0.139,1,0.181,0.147,1,0.181,0.154,1,0.189,0.163,1,0.196,0.175,1,0.194,0.181,1,0.188,0.188,1,0.188,0.201,1,0.193,0.215,1,0.204,0.22,1,0.207,0.224,1,0.209,0.234,1,0.208,0.252,1,0.215,0.27,1,0.215,0.289,1,0.221,0.308,1,0.215,0.319,1,0.215,0.347,1,0.219,0.349,1,0.23,0.349,1,0.24,0.358,1,0.239,0.398,1,0.237,0.41,1,0.223,0.429,1,0.221,0.439,1,0.222,0.45,1,0.229,0.461,1,0.23,0.47,1],[-0.073,0.73,1,-0.076,0.735,1,-0.08,0.753,1,-0.088,0.758,1,-0.089,0.768,1,-0.1,0.78,1,-0.101,0.788,0.9,-0.105,0.792,1,-0.11,0.79,1,-0.111,0.781,1,-0.122,0.773,1,-0.126,0.75,1,-0.131,0.745,1,-0.141,0.722,1,-0.139,0.713,1,-0.141,0.699,1,-0.139,0.676,1,-0.147,0.663,1,-0.147,0.655,1,-0.142,0.646,1,-0.142,0.63,1,-0.146,0.619,1,-0.146,0.6,1,-0.143,0.59,1,-0.146,0.585,1],[-0.028,0.19,1,-0.033,0.194,1,-0.044,0.194,1,-0.049,0.196,1,-0.055,0.196,1,-0.073,0.19,1,-0.081,0.19,1,-0.094,0.2,1,-0.116,0.201,1,-0.137,0.193,1,-0.15,0.183,1,-0.165,0.181,1,-0.172,0.176,1,-0.182,0.174,1,-0.188,0.169,1,-0.197,0.169,1,-0.206,0.163,1,-0.213,0.163,1,-0.218,0.159,1,-0.232,0.162,1,-0.24,0.168,1,-0.253,0.168,1,-0.258,0.171,0.9,-0.263,0.17,0.7],[-0.084,0.477,1,-0.081,0.488,1,-0.067,0.502,1,-0.061,0.515,1,-0.06,0.52,1,-0.067,0.534,1,-0.067,0.54,1,-0.059,0.559,1,-0.059,0.589,1,-0.054,0.598,1,-0.047,0.603,1,-0.045,0.609,1,-0.047,0.616,1,-0.054,0.631,1,-0.054,0.636,1,-0.068,0.658,1,-0.069,0.667,1,-0.076,0.684,1,-0.079,0.709,1,-0.071,0.728,1,-0.074,0.73,1],[0.283,0.287,1,0.284,0.296,1,0.295,0.307,1,0.301,0.308,1,0.305,0.312,1,0.325,0.312,1,0.337,0.304,1,0.346,0.303,1,0.351,0.298,1,0.367,0.301,1,0.374,0.307,1,0.387,0.328,1,0.397,0.337,1,0.399,0.342,1,0.404,0.344,1,0.414,0.343,1,0.424,0.335,1,0.434,0.335,0.6],[-0.027,0.383,1,-0.023,0.384,1,-0.012,0.396,1,-0.004,0.399,1,0.006,0.422,1,0.027,0.433,1,0.033,0.442,1,0.045,0.446,1,0.065,0.447,1,0.074,0.461,1,0.088,0.47,1,0.091,0.483,1,0.101,0.497,1,0.101,0.501,1,0.107,0.509,1,0.107,0.514,1,0.115,0.52,0.9,0.117,0.528,0.8],[-0.176,0.561,1,-0.184,0.565,1,-0.192,0.574,1,-0.192,0.598,1,-0.196,0.601,1,-0.204,0.604,1,-0.207,0.614,1,-0.215,0.624,1,-0.229,0.627,1,-0.257,0.653,1,-0.262,0.656,1,-0.281,0.653,1,-0.289,0.657,1,-0.321,0.66,1,-0.353,0.673,0.9,-0.362,0.673,0.7,-0.365,0.676,0.6],[-0.321,0.839,0.3,-0.324,0.848,1,-0.332,0.858,1,-0.341,0.858,1,-0.348,0.862,1,-0.365,0.876,1,-0.367,0.882,1,-0.374,0.889,1,-0.378,0.889,1,-0.385,0.896,1,-0.397,0.897,1,-0.403,0.904,1,-0.403,0.925,1,-0.407,0.932,1,-0.42,0.942,1,-0.422,0.952,1],[0.23,0.468,1,0.242,0.478,1,0.243,0.487,1,0.247,0.492,1,0.257,0.492,1,0.262,0.496,1,0.271,0.498,1,0.278,0.509,1,0.299,0.523,1,0.302,0.53,1,0.304,0.544,1,0.309,0.558,1,0.312,0.561,1,0.32,0.563,0.7],[-0.033,0.194,1,-0.03,0.206,1,-0.032,0.227,1,-0.029,0.23,1,-0.011,0.222,1,-0.001,0.231,1,0.002,0.236,1,0.019,0.241,1,0.027,0.247,1,0.023,0.261,1,0.017,0.26,1,0.009,0.25,0.9,-0.002,0.25,0.9,-0.006,0.253,0.6],[-0.194,0.77,1,-0.192,0.773,1,-0.192,0.785,1,-0.183,0.792,1,-0.182,0.799,1,-0.177,0.805,1,-0.177,0.831,1,-0.173,0.837,1,-0.179,0.863,1,-0.179,0.875,1,-0.183,0.879,1,-0.178,0.891,1,-0.178,0.896,1,-0.181,0.897,1],[0.227,0.229,1,0.238,0.235,1,0.244,0.248,1,0.244,0.255,1,0.238,0.265,1,0.24,0.27,1,0.247,0.271,1,0.253,0.276,1,0.275,0.278,1,0.283,0.287,1,0.296,0.284,1,0.301,0.286,1,0.309,0.276,1],[-0.073,0.321,1,-0.076,0.322,1,-0.081,0.329,0.9,-0.094,0.339,1,-0.101,0.355,1,-0.119,0.37,1,-0.136,0.369,1,-0.145,0.373,1,-0.153,0.373,1,-0.17,0.384,1,-0.196,0.383,1,-0.204,0.389,0.7,-0.209,0.399,0.9],[-0.032,0.227,1,-0.044,0.243,1,-0.052,0.258,1,-0.052,0.284,1,-0.061,0.289,1,-0.063,0.297,1,-0.071,0.308,1,-0.073,0.321,1,-0.069,0.327,1,-0.069,0.34,1,-0.08,0.35,1,-0.083,0.359,1],[-0.023,0.306,1,-0.008,0.322,1,-0.012,0.338,1,-0.017,0.345,1,-0.03,0.356,1,-0.03,0.363,1,-0.027,0.368,1,-0.027,0.383,1,-0.04,0.388,1,-0.052,0.398,1,-0.055,0.414,1,-0.06,0.419,1],[-0.109,0.791,1,-0.115,0.799,1,-0.114,0.807,1,-0.116,0.836,1,-0.114,0.841,1,-0.114,0.865,1,-0.12,0.876,1,-0.122,0.918,1,-0.121,0.929,1,-0.116,0.937,1,-0.117,0.944,0.8,-0.114,0.95,0.5],[-0.045,0.609,1,-0.027,0.61,1,-0.003,0.627,1,0.001,0.632,1,0.002,0.651,1,0.027,0.677,1,0.032,0.689,1,0.039,0.697,1,0.043,0.708,1,0.048,0.713,1,0.05,0.726,1,0.058,0.735,1],[0.033,0.442,1,0.032,0.452,1,0.037,0.471,1,0.05,0.474,1,0.057,0.481,1,0.069,0.486,1,0.08,0.496,1,0.083,0.506,1,0.092,0.512,1,0.119,0.539,1,0.124,0.565,1],[-0.201,0.753,1,-0.197,0.756,1,-0.194,0.77,1,-0.208,0.78,1,-0.207,0.789,1,-0.209,0.794,1,-0.209,0.81,1,-0.213,0.827,1,-0.209,0.835,1,-0.197,0.847,1,-0.194,0.853,0.6],[-0.332,0.858,1,-0.334,0.873,1,-0.344,0.883,1,-0.344,0.903,1,-0.355,0.918,1,-0.357,0.927,1,-0.357,0.932,1,-0.351,0.942,1,-0.351,0.953,1,-0.337,0.965,1,-0.337,0.968,1],[0.068,0.05,0.6,0.069,0.056,0.9,0.057,0.065,1,0.053,0.08,1,0.04,0.087,1,0.027,0.088,1,0.022,0.092,1,0.006,0.112,1,-0.007,0.117,1,-0.009,0.128,1],[-0.13,0.481,1,-0.137,0.492,1,-0.153,0.506,1,-0.157,0.529,1,-0.172,0.543,1,-0.174,0.548,1,-0.174,0.556,1,-0.171,0.56,1,-0.174,0.563,1,-0.176,0.559,1],[0.221,0.309,1,0.223,0.312,1,0.249,0.316,1,0.262,0.327,1,0.264,0.332,1,0.264,0.358,1,0.273,0.363,1,0.288,0.364,1,0.302,0.375,0.8],[-0.142,0.631,1,-0.135,0.626,0.8,-0.132,0.614,1,-0.129,0.608,1,-0.127,0.593,1,-0.122,0.58,1,-0.126,0.573,1,-0.137,0.567,0.4],[-0.071,0.728,1,-0.067,0.732,1,-0.064,0.744,1,-0.057,0.752,1,-0.052,0.753,1,-0.038,0.769,1,-0.034,0.783,1,-0.038,0.822,1],[0.276,0.508,1,0.275,0.517,0.9,0.283,0.524,1,0.284,0.53,1,0.283,0.545,1,0.285,0.56,1,0.28,0.57,0.9],[0.283,0.528,1,0.274,0.53,1,0.264,0.527,1,0.263,0.508,1,0.253,0.507,1,0.249,0.503,1,0.247,0.494,1],[0.124,0.564,1,0.129,0.568,1,0.129,0.579,1,0.122,0.59,1,0.122,0.604,1,0.129,0.604,1,0.134,0.596,1],[-0.09,0.371,1,-0.086,0.381,1,-0.086,0.403,1,-0.092,0.426,1,-0.102,0.45,1,-0.101,0.46,1,-0.096,0.461,0.7],[-0.081,0.774,1,-0.084,0.785,1,-0.081,0.791,1,-0.083,0.809,1,-0.079,0.821,1,-0.071,0.832,1,-0.069,0.85,0.6],[-0.274,0.829,0.9,-0.265,0.84,1,-0.265,0.867,1,-0.26,0.876,1,-0.26,0.882,1,-0.254,0.888,1,-0.253,0.907,0.3],[0.194,0.216,1,0.188,0.224,1,0.188,0.234,1,0.182,0.247,1,0.181,0.258,1,0.174,0.265,1],[0.189,0.191,1,0.213,0.194,1,0.219,0.19,0.9,0.226,0.19,1,0.242,0.194,1,0.259,0.203,0.9],[-0.009,0.127,1,-0.018,0.135,1,-0.018,0.164,1,-0.021,0.17,1,-0.028,0.176,1,-0.028,0.191,1],[-0.059,0.419,1,-0.067,0.426,1,-0.067,0.458,1,-0.071,0.463,1,-0.078,0.463,1,-0.086,0.47,0.6],[-0.319,0.873,0.9,-0.321,0.882,1,-0.32,0.894,1,-0.325,0.908,1,-0.324,0.929,1,-0.327,0.934,1],[0.151,0.0,1,0.152,0.006,1,0.147,0.022,1,0.134,0.032,1,0.12,0.036,0.4],[0.206,0.221,1,0.213,0.217,1,0.221,0.217,1,0.227,0.222,1,0.227,0.23,1],[0.182,0.113,1,0.186,0.114,1,0.194,0.108,1,0.197,0.098,1,0.193,0.094,1],[0.183,0.085,1,0.178,0.085,1,0.161,0.07,1,0.15,0.067,1,0.141,0.062,1],[0.124,0.605,1,0.12,0.612,1,0.13,0.631,0.9,0.13,0.637,0.8,0.127,0.641,0.8],[-0.102,0.451,1,-0.111,0.453,1,-0.121,0.461,1,-0.127,0.477,1,-0.131,0.481,1],[-0.09,0.77,1,-0.081,0.774,1,-0.08,0.773,1,-0.076,0.766,1,-0.079,0.755,1],[-0.183,0.616,1,-0.184,0.626,1,-0.182,0.633,1,-0.184,0.635,1,-0.186,0.631,1],[-0.198,0.658,0.5,-0.212,0.668,1,-0.219,0.668,0.9,-0.224,0.673,1,-0.229,0.684,0.7],[-0.417,0.938,1,-0.418,0.927,1,-0.415,0.918,1,-0.409,0.909,1,-0.406,0.909,1],[0.309,0.277,1,0.312,0.275,1,0.322,0.275,1,0.358,0.257,0.5],[0.194,0.094,1,0.191,0.091,1,0.184,0.089,1,0.182,0.076,1],[-0.203,0.603,1,-0.215,0.594,1,-0.247,0.594,0.7,-0.255,0.596,0.5],[-0.173,0.563,1,-0.176,0.57,1,-0.183,0.578,1,-0.186,0.586,0.6],[-0.089,0.412,1,-0.081,0.412,1,-0.081,0.407,1,-0.084,0.405,1],[-0.142,0.646,1,-0.14,0.647,1,-0.134,0.643,0.9,-0.134,0.636,0.6],[-0.116,0.501,0.5,-0.121,0.511,0.7,-0.132,0.524,1,-0.139,0.538,0.7],[-0.199,0.728,0.6,-0.198,0.734,1,-0.193,0.738,0.8,-0.193,0.748,0.3],[-0.178,0.893,1,-0.173,0.897,1,-0.171,0.906,1,-0.153,0.927,1],[-0.325,0.825,1,-0.342,0.836,1,-0.352,0.836,1,-0.357,0.834,1],[0.286,0.561,1,0.297,0.58,1,0.299,0.589,0.5],[0.139,0.057,1,0.125,0.05,1,0.114,0.052,1],[-0.13,0.369,1,-0.127,0.363,1,-0.117,0.364,1],[-0.052,0.284,1,-0.027,0.296,1,-0.023,0.307,1],[-0.171,0.559,1,-0.157,0.559,1,-0.152,0.561,0.6],[-0.114,0.807,1,-0.106,0.802,0.9,-0.105,0.795,1],[-0.101,0.52,0.3,-0.104,0.532,1,-0.112,0.55,0.2],[-0.181,0.66,0.5,-0.184,0.667,0.7,-0.187,0.684,0.3],[0.018,0.678,0.5,0.018,0.686,0.8,0.022,0.692,0.5],[-0.198,0.734,1,-0.203,0.744,0.7,-0.201,0.754,1],[-0.153,0.925,1,-0.14,0.942,1,-0.141,0.948,0.7],[-0.189,0.754,0.6,-0.182,0.759,1,-0.178,0.779,0.5],[-0.253,0.786,0.5,-0.248,0.797,0.6,-0.248,0.815,0.2],[-0.398,0.901,1,-0.394,0.903,1,-0.388,0.899,1],[-0.351,0.953,1,-0.353,0.958,1,-0.355,0.979,0.8],[-0.239,0.988,1,-0.238,0.995,1,-0.243,1.0,1],[0.132,0.032,1,0.112,0.014,1],[-0.115,0.822,1,-0.095,0.835,0.7],[-0.178,0.637,0.7,-0.179,0.651,0.6],[-0.422,0.95,1,-0.417,0.964,0.4],[-0.422,0.95,1,-0.434,0.962,0.8]],side:[[0.994,0.464,0.6,0.988,0.482,0.6,0.929,0.53,1,0.923,0.607,1,0.893,0.667,1,0.798,0.756,1,0.75,0.762,1,0.667,0.804,1,0.559,0.804,1,0.494,0.845,1,0.434,0.845,1,0.393,0.827,1,0.309,0.821,1,0.262,0.78,1,0.137,0.726,1,0.077,0.679,1,0.0,0.673,1,-0.066,0.637,1,-0.149,0.637,1,-0.202,0.613,1,-0.292,0.619,1,-0.316,0.649,1,-0.405,0.643,1,-0.452,0.667,1,-0.589,0.661,1,-0.625,0.684,1,-0.696,0.679,1,-0.732,0.655,0.9,-0.816,0.643,1,-0.893,0.714,1],[-1.101,0.905,1,-1.101,0.964,1,-1.173,1.0,1,-1.226,0.994,1,-1.256,0.958,1,-1.304,0.941,1,-1.339,0.952,1],[-0.887,0.714,1,-0.929,0.762,1,-0.982,0.768,1,-1.018,0.809,1,-1.054,0.792,1],[-1.018,0.809,1,-1.036,0.893,1,-1.054,0.911,1,-1.107,0.905,1],[1.339,0.0,0.9,1.28,0.048,0.9]],a:[[0.046,0.0,1,0.072,0.118,1,0.103,0.162,1,0.133,0.319,1,0.159,0.389,1,0.151,0.467,1,0.159,0.52,1,0.142,0.55,1,0.124,0.651,1,0.146,0.734,1,0.164,0.76,1,0.164,0.786,1,0.138,0.812,1,0.129,0.865,1,0.133,0.939,1,0.124,0.978,1,0.116,0.983,1],[-0.042,0.904,0.6,-0.063,0.917,1,-0.164,0.921,0.4],[0.015,0.991,0.9,0.068,0.996,0.2],[0.015,0.991,0.9,-0.046,1.0,0.5]],b:[[0.162,0.0,0.9,0.1,0.062,1,0.093,0.117,1,0.045,0.2,1,-0.093,0.303,1,-0.128,0.352,1,-0.162,0.441,1,-0.128,0.49,1,-0.093,0.579,1,-0.093,0.655,1,-0.114,0.71,1,-0.114,0.738,1,-0.1,0.752,1,-0.114,0.807,1,-0.107,0.862,1],[-0.038,0.883,1,-0.031,0.903,1,-0.066,1.0,1]]};
const STORM_AT = {
  "I've wasted enough time. What should I do? Who should I go to?": { k: .8, sx: .2, delay: 3.6 },
  'Who should I go to?': { k: .8, sx: .2, delay: 3.6 },      // build 367: the first strike now comes with his one line in the street
  'Flee from the wrath to come.': { k: 1, sx: .08, delay: 2.9, big: true },
  "Don't look back.": { k: .65, sx: .14, delay: 3.3, noBolt: true },
  "...Unless he knows something we don't.": { k: .5, sx: .18, delay: 4.8 }
};
const ST = { bolt: null, t: 99, twice: false, flash: 0, lx: 0, k: 1 };
function l1Storm(txt) {      // called as each line is shown or whispered (words())
  if (SL.on || HL.on || CR.on || G.state === 'title' || !SCN[0] || !SCN[0].gy) return; const s = STORM_AT[txt]; if (!s) return;
  ST.k = s.k; ST.flash = Math.max(ST.flash, s.k); ST.t = 0; ST.twice = Math.random() < .6; ST.bolt = null;
  const L0 = SCN[0], TOPY = -OYD / DPR, vw = VW0 / (G.zoom || 1), sx = s.sx * vw; ST.lx = sx + G.cam * L0.par;
  if (!s.noBolt) {
    const pick = s.big ? 0 : Math.random(), name = pick < .5 ? 'big' : pick < .75 ? 'a' : 'b', src = L1_BOLTS[name], fl = Math.random() < .5 ? -1 : 1;
    const top = TOPY - 30, ridge = px => L0.gy(ST.lx + px), drop = ridge(0) - top, H = name === 'big' ? drop / .62 : drop * 1.05;
    let lines = src.map(l => { const pts = [], w = []; for (let i = 0; i < l.length; i += 3) { pts.push([fl * (l[i] - .15) * H, top + l[i + 1] * H]); w.push(l[i + 2]); } pts.w = w.reduce((a, b) => a + b, 0) / w.length; return pts; });
    if (name !== 'big') { let lo = null; for (const l of lines) for (const p of l) if (!lo || p[1] > lo[1]) lo = p; const dy = ridge(lo[0]) + 2 - lo[1]; for (const l of lines) for (const p of l) p[1] += dy; }
    const cuts = []; for (const l of lines) { const cut = []; for (const p of l) { const g = ridge(p[0]) + 2; if (p[1] > g) { if (cut.length) cut.push([p[0], g]); break; } cut.push(p); } cut.w = l.w; cuts.push(cut); }
    const onG = l => { const e = l[l.length - 1]; return e[1] >= ridge(e[0]) - 6; };
    const par = cuts.map((l, i) => { if (l.length < 2) return null; let best = null, bd = H * .03; const [fx, fy] = l[0];
      cuts.forEach((m, j) => { if (j === i || m.length < 2) return; m.forEach((p, q) => { const d = Math.abs(p[0] - fx) + Math.abs(p[1] - fy); if (d < bd) { bd = d; best = [j, q]; } }); }); return best; });
    const keepTo = cuts.map(l => l.length >= 2 && onG(l) ? l.length - 1 : -1);
    for (let pass = 0; pass < 6; pass++) cuts.forEach((l, i) => { if (keepTo[i] >= 0 && par[i]) { const [j, q] = par[i]; if (keepTo[j] < q) keepTo[j] = q; } });
    const topY = Math.min(...cuts.filter(l => l.length).map(l => l[0][1])), rootOK = i => { let r = i, n = 0; while (par[r] && n++ < 20) r = par[r][0]; return cuts[r].length > 1 && cuts[r][0][1] < topY + H * .12; };
    ST.bolt = []; cuts.forEach((l, i) => { if (l.length < 2) return; const k2 = keepTo[i] >= 0 && rootOK(i) ? keepTo[i] : -1; if (k2 >= 1) { const t = l.slice(0, k2 + 1); t.w = l.w; ST.bolt.push(t); } });
  }
  if (audio()) { const d = s.delay, k = s.k; sweep(64, 30, 1.8, .07 * k, false, d); sweep(48, 26, 3.2, .05 * k, false, d + .35); hiss(190, .7, .09 * k, 2.4, 'lowpass', d); hiss(120, .6, .06 * k, 3.4, 'lowpass', d + .5); hiss(900, 1, .02 * k, .6, 'bandpass', d + .04); }      // the thunder: its crack softened by the distance, then the long roll
}
function stormTick() { ST.flash *= .93; ST.t++; if (ST.t === 8 && ST.twice) ST.flash = Math.max(ST.flash, .55 * ST.k); }
function stormDraw(cam) {      // in scene units (DPR transform), after the sky and before the far layers
  const fl = ST.flash; if (fl < .01 && !(ST.bolt && ST.t < 40)) return;
  const c = ctx, TOPY = -OYD / DPR, x = ST.lx - cam * SCN[0].par;
  if (fl > .01) { c.save(); c.globalCompositeOperation = 'screen'; const g = c.createRadialGradient(x, TOPY + 40, 0, x, TOPY + 40, VW * .75);
    g.addColorStop(0, `rgba(214,216,236,${(.8 * fl).toFixed(3)})`); g.addColorStop(.4, `rgba(176,182,210,${(.4 * fl).toFixed(3)})`); g.addColorStop(1, 'rgba(150,156,190,0)');
    c.fillStyle = g; c.fillRect(0, TOPY, VW, GY + 2 - TOPY); c.restore(); }      // the sky lit from behind for a moment
  if (ST.bolt && ST.t < 40) { const t = ST.t, vis = t < 4 ? 1 : t < 8 ? .18 : ST.twice && t < 13 ? .85 : ST.twice && t < 18 ? .35 : Math.max(0, .25 - (t - 18) * .02);
    if (vis > .02) { c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = c.lineJoin = 'round';
      for (const [w, al, col] of [[9, .06, [200, 170, 255]], [3.4, .16, [230, 210, 255]], [1.1, .9, [255, 252, 245]]]) for (const ln of ST.bolt) { const lw = .35 + .65 * ln.w; c.strokeStyle = css(col, Math.min(1, al * vis * ST.k * (.45 + .55 * ln.w))); c.lineWidth = Math.max(.6, w * lw); c.beginPath(); ln.forEach(([bx, by], j) => j ? c.lineTo(x + bx, by) : c.moveTo(x + bx, by)); c.stroke(); }
      c.restore(); } }
}
// TOUCHABLES, ALL OF THEM (build 661; owner: "Is it realistic to have basically everything react to touch or not? Very simple reactions",
// then, of a list of 27: "Let's do em all"). Each thing marks where it is as it is drawn (pkBox, screen units, cleared every frame);
// a touch on it sets its clock (PK.t) and the drawing code plays a short reaction from that clock (pkEnv); falling bits (drips, grit,
// dust, vapour) are a few particles (PK.p). Every sound is made in code once and kept (pkBuf): small, real, quiet, never a ding.
// Touches reach here only while he walks freely (touchAt), never while someone speaks or a choice is open.
const PK = { box: [], t: {}, at: {}, p: [] }, PK_REST = { bin: 100, wood: 30, scuff: 50, react: 20, trav: 20 };
function pkBox(id, kind, x0, y0, x1, y1, ref) { PK.box.push([Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1), id, kind, ref]); }
function pkAge(id) { const t = PK.t[id]; return t == null ? 1e9 : G.t - t; }
function pkEnv(id, d = 60) { const a = pkAge(id); return a < d ? 1 - a / d : 0; }
function pkSway(id, d = 90, f = .2) { const a = pkAge(id); return a < d ? Math.sin(a * f) * (1 - a / d) * (1 - a / d) : 0; }      // a swing that dies away
function pkTouch(sx, sy) {
  let best = null, ba = 1e12;
  for (const b of PK.box) if (sx >= b[0] - 6 && sx <= b[2] + 6 && sy >= b[1] - 6 && sy <= b[3] + 6) { const a = b[6] && b[6].pri ? 0 : (b[2] - b[0] + 4) * (b[3] - b[1] + 4); if (a < ba) { ba = a; best = b; } }
  if (!best) return false;
  const [x0, y0, x1, y1, id, kind0, ref] = best; let kind = kind0;
  if (kind === 'heap') { kind = heapKind(ref, sx, sy); if (!kind) return false; }
  if (pkAge(id) < (kind === 'bin' && ref.has ? 292 : PK_REST[kind] || 45)) return true;
  PK.t[id] = G.t; PK.at[id] = [sx, sy]; pkReact(kind, sx, sy, best); touched(); return true;
}
// what part of the painted barricade is under the finger, by its colour: dark rubber, pale sacking, brown wood, grey metal
function heapKind(r, sx, sy) {
  const B = r.B; if (!B || !B.cool) return null;
  if (!B.pkSm) { const s = 4, cv = mk(Math.ceil(B.cool.width / s), Math.ceil(B.cool.height / s)), g = cv.getContext('2d'); g.drawImage(B.cool, 0, 0, cv.width, cv.height); try { B.pkSm = { d: g.getImageData(0, 0, cv.width, cv.height), w: cv.width, h: cv.height }; } catch (e) { return 'thud'; } }
  const S = B.pkSm, wx = sx + G.cam + (ZCAM || 0), u = (r.flip ? r.x + r.w - wx : wx - r.x) / r.w, v = (sy - r.y) / r.h;
  if (u < 0 || u > 1 || v < 0 || v > 1) return null;
  let R = 0, Gc = 0, Bc = 0, A = 0, n = 0;
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const px = Math.min(S.w - 1, Math.max(0, Math.round(u * S.w) + dx)), py = Math.min(S.h - 1, Math.max(0, Math.round(v * S.h) + dy)), i = (py * S.w + px) * 4; if (S.d.data[i + 3] > 60) { R += S.d.data[i]; Gc += S.d.data[i + 1]; Bc += S.d.data[i + 2]; n++; } A += S.d.data[i + 3]; }
  if (n < 6) return null;      // the sky between: nothing there
  R /= n; Gc /= n; Bc /= n; const L = (R + Gc + Bc) / 3, sat = Math.max(R, Gc, Bc) - Math.min(R, Gc, Bc);
  if (B === BB_P) return L < 82 ? 'rubber' : 'rattle';      /* the back heap: tyre stacks and broken fence panels */
  return L < 65 ? 'rubber' : L < 75 ? 'wood' : 'thud';      /* the front heap, grey watercolour toned dark (about 50 to 80 of 255): the darkest is rubber, the middle wood, the lightest sacking */
}
function pkReact(kind, sx, sy, b) {
  const [x0, y0, x1, y1, id, , ref] = b, par = (ref && ref.par) || 1, cx = (x0 + x1) / 2;
  if (kind === 'react') { const w = ref.w; if (!w.rx) w.rx = rxStart('crowd-react-' + (CROWD.indexOf(w) + 1) + PHC, (w.rxN = (w.rxN || 0) + 1) - 1); return; }      /* build 662: the onlooker's own painted move, no sound */
  if (kind === 'bin') { pkSnd('hinge'); if (audio()) { const e = (ref.has ? 276 + 13 : 84 + 13) / 60; if (ref.has) for (const w of [.3, .95, 2.3, 3.6]) fxPlay(pkBuf('rustle', Math.random() * 2 | 0), w, .3, .12); fxPlay(pkBuf('binlid', 0), e, .5, .2); } return; }      /* build 946: the hinge, a rustle inside, the lid's plastic clap */
  if (kind === 'backwin') { const q = BWS[id]; if (q && G.t - q.t < 40) return; BWS[id] = { on: !(q && q.on), t: G.t }; pkSnd('flick'); return; }      /* build 994: a window across the back street */
  if (kind === 'csfence') { if (!csFence()) pkSnd('rattle'); else if (CS.gates[0].open < 1) G.wayIn = true; return; }      /* the torn gap in the fence: in to the yard */
  if (kind === 'tower') { towerTouch(sx, sy, ref.off); return; }
  if (kind === 'passer') { ref.w.boost = 1.6; sfxPlay('step-gravel', 4, .35); return; }      /* Dec 20 2026: touched, a passer-by hurries on faster */
  if (kind === 'trav') { if (!P.rx && P.stand) { P.rx = rxStart('pilgrim-idle' + TCOL, (P.rxN = (P.rxN || 0) + 1)); P.stillT = -300; } return; }
  if (kind === 'wood') knockWood(0, .55); else if (kind === 'scuff') sfxPlay('step-gravel', 4, .5); else if (id === 'fence' && sfxPlay('fence-shake', 1, .5)) {} else pkSnd(kind);
  const P = (x, y, vx, vy, o) => PK.p.push(Object.assign({ x: x + (G.cam + (ZCAM || 0)) * par, y, vx, vy, par, g: .18, life: 60, n: 60, r: 1.2, col: [20, 22, 26], a: .8, floor: GY + 2 }, o));
  if (kind === 'creak' && ref && ref.drip) for (let i = 0; i < 4; i++) P(x0 + Math.random() * (x1 - x0), y1, 0, 0, { g: .22, r: 1, col: [190, 200, 215], a: .6, drip: 1, delay: i * 9 + Math.random() * 6, floor: ref.floor || GY + 2 });
  if (kind === 'gurgle' || kind === 'drips') for (let i = 0; i < (kind === 'drips' ? 5 : 3); i++) P(kind === 'drips' ? sx + (Math.random() - .5) * 10 : cx, kind === 'drips' ? y0 + 8 : y1 - 4, 0, 0, { g: .25, r: 1.1, col: [190, 200, 215], a: .65, drip: 1, delay: i * (kind === 'drips' ? 13 : 7) + Math.random() * 5, floor: ref && ref.floor || GY + 2 });
  if (kind === 'knock' || kind === 'trickle' || kind === 'thud') { const n = kind === 'knock' ? 6 : 10, yy = kind === 'knock' ? y0 + 4 : sy; for (let i = 0; i < n; i++) P((kind === 'knock' ? x0 + Math.random() * (x1 - x0) : sx + (Math.random() - .5) * 12), yy, (Math.random() - .5) * .4, Math.random() * .5, { g: .15, r: kind === 'knock' ? .9 : 1.1, col: kind === 'thud' ? [120, 104, 84] : [70, 66, 62], a: .7, delay: Math.random() * 10, floor: ref && ref.floor || GY + 2 }); }
  if (kind === 'rubber') for (let i = 0; i < 5; i++) P(sx, sy, (Math.random() - .5) * .8, -.3 - Math.random() * .4, { g: -.004, r: 4 + Math.random() * 3, col: [150, 150, 156], a: .12, life: 70, n: 70, soft: 1 });
  if (kind === 'hiss') for (let i = 0; i < 14; i++) P(x0 + (x1 - x0) * (.2 + Math.random() * .6), y1 - 2, (Math.random() - .5) * 1.1, -.15 - Math.random() * .35, { g: -.006, r: 5 + Math.random() * 6, col: [215, 220, 228], a: .16, life: 110, n: 110, soft: 1, delay: Math.random() * 12 });
  if (kind === 'boom') for (let i = 0; i < 6; i++) P(x0 + Math.random() * (x1 - x0), y0 + 1, 0, 0, { g: .2, r: .9, col: [190, 200, 215], a: .55, delay: 4 + Math.random() * 14, floor: ref && ref.floor || y1 });
}
function pkTick() {
  if (G.t % 60 === 0) rxFree(); travTick(); psTick(); csTick();
  if (!PK.p.length) return;
  for (const p of PK.p) { if (p.delay > 0) { p.delay--; continue; } p.vy += p.g; p.x += p.vx; p.y += p.vy; p.life--;
    if (p.y >= p.floor && !p.soft) { p.life = 0; if (p.drip) { G.ripples.push({ x: p.x - (G.cam + (ZCAM || 0)) * p.par + G.cam, y: p.floor + 1, t: 0, a: .7, r: (p.floor - HORIZON) / 149 }); if (Math.random() < .7) sfx.plink(); } } }
  PK.p = PK.p.filter(p => p.life > 0);
}
function pkDraw(cam) {
  if (!PK.p.length) return; const c = ctx;
  for (const p of PK.p) { if (p.delay > 0) continue; const x = p.x - cam * p.par, a = p.a * Math.min(1, p.life / 20);
    if (p.soft) { const g = c.createRadialGradient(x, p.y, 0, x, p.y, p.r * (1.6 - p.life / p.n)); g.addColorStop(0, css(p.col, a)); g.addColorStop(1, css(p.col, 0)); c.fillStyle = g; c.fillRect(x - p.r * 2, p.y - p.r * 2, p.r * 4, p.r * 4); }
    else { c.fillStyle = css(p.col, a); c.fillRect(x - p.r / 2, p.y - p.r * (p.drip ? 1.6 : .5), p.r, p.r * (p.drip ? 2.2 : 1)); } }
}
// the sounds, each made once from a little model of the thing (modes: [frequency, loudness, seconds to die away])
const PKB = {};
function pkModes(d, sr, M, t0 = 0, k = 1, R) { for (const [f, a, dec] of M) { const ph = R ? R() * 6.28 : 0, s0 = Math.floor(t0 * sr); for (let i = s0; i < d.length; i++) { const t = (i - s0) / sr, e = Math.exp(-t / dec * 4.6); if (e < .001) break; d[i] += k * a * e * Math.sin(6.2832 * f * t + ph); } } }
function pkNoise(d, sr, t0, dur, k, lp, R, shape) { let y = 0; const a = Math.exp(-6.2832 * lp / sr), s0 = Math.floor(t0 * sr), n = Math.floor(dur * sr); for (let i = 0; i < n && s0 + i < d.length; i++) { y = a * y + (1 - a) * (R() * 2 - 1); d[s0 + i] += k * y * (shape ? shape(i / n) : 1 - i / n); } }
function pkHi(d, sr, t0, dur, k, R, shape) { let p = 0; const s0 = Math.floor(t0 * sr), n = Math.floor(dur * sr); for (let i = 0; i < n && s0 + i < d.length; i++) { const w = R() * 2 - 1; d[s0 + i] += k * (w - p) * (shape ? shape(i / n) : 1 - i / n); p = w; } }      // bright noise (a first difference)
const PK_SND = {
  hum: [1.3, (d, sr, R) => { for (let i = 0; i < d.length; i++) { const t = i / sr, e = Math.min(1, t / .15) * Math.exp(-t * 2.4); let v = 0; for (const [h, a] of [[2, .5], [3, .8], [4, .45], [5, .3], [7, .15]]) v += a * Math.sin(6.2832 * 60 * h * t * (1 + .002 * Math.sin(t * 9))); d[i] = v * e; } }, .3],
  creak: [.9, (d, sr, R) => { let t = .02; while (t < .8) { const f = 34 + 40 * Math.sin(t * 5) ** 2 + R() * 8; pkModes(d, sr, [[640 + R() * 60, 1, .016], [1150, .6, .012], [1900, .3, .008]], t, .6 + .4 * Math.sin(t * 4) ** 2, R); t += 1 / f; } }, .32],
  rattle: [.7, (d, sr, R) => { let t = 0; while (t < .6) { pkModes(d, sr, [[1700 + R() * 1600, 1, .006], [3400 + R() * 1500, .5, .004]], t, (1 - t / .6) ** 1.5, R); t += .008 + R() * .03 * (1 + t * 3); } }, .3],
  gurgle: [1.1, (d, sr, R) => { let f = 400, y1 = 0, y2 = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; if (i % 400 === 0) f = Math.max(220, Math.min(800, f + (R() - .5) * 160)); const w = 6.2832 * f / sr, r = .985, x = (R() * 2 - 1) * (.5 + .5 * Math.sin(t * 23 + Math.sin(t * 7) * 3)) ** 2; const y = x + 2 * r * Math.cos(w) * y1 - r * r * y2; y2 = y1; y1 = y; d[i] = y * Math.min(1, t * 8) * Math.max(0, 1 - t / 1.1); } }, .3],
  clank: [.6, (d, sr, R) => { pkModes(d, sr, [[380, 1, .2], [617, .7, .14], [1170, .5, .1], [2050, .35, .07], [3300, .2, .04]], 0, 1, R); pkHi(d, sr, 0, .006, .8, R); }, .35],
  lid: [.9, (d, sr, R) => { pkModes(d, sr, [[520, .5, .12], [1340, .3, .07], [2600, .2, .04]], 0, .5, R); pkModes(d, sr, [[440, 1, .25], [710, .7, .18], [1290, .5, .12], [2210, .35, .08]], .36, 1, R); pkHi(d, sr, .36, .006, .9, R); }, .38],
  flick: [.5, (d, sr, R) => { pkHi(d, sr, 0, .004, 1, R); for (let i = Math.floor(.01 * sr); i < Math.floor(.22 * sr); i++) { const t = i / sr; d[i] += .25 * Math.sign(Math.sin(6.2832 * 120 * t)) * Math.exp(-(t - .01) * 12) * (Math.sin(t * 90) > -.3 ? 1 : 0); } pkHi(d, sr, .2, .004, .6, R); }, .2],
  knock: [1.2, (d, sr, R) => { pkModes(d, sr, [[92, 1, .42], [176, .55, .3], [403, .35, .14], [880, .25, .06], [1700, .12, .03]], 0, 1, R); pkNoise(d, sr, 0, .05, .5, 900, R); }, .45],
  buzz: [1.2, (d, sr, R) => { for (let i = 0; i < d.length; i++) { const t = i / sr, gate = (t < .9 && ((t * 13) % 1 > .25 || t > .55)) ? 1 : 0, e = Math.min(1, t * 30) * Math.max(0, 1 - t / 1.2); let v = 0; for (const [h, a] of [[1, .3], [2, .6], [3, .5], [5, .35], [8, .2]]) v += a * Math.sin(6.2832 * 120 * h * t); d[i] = v * gate * e; } }, .22],
  trickle: [.9, (d, sr, R) => { let t = 0; while (t < .8) { pkModes(d, sr, [[2200 + R() * 4000, 1, .004]], t, (1 - t / .8) * (.4 + R() * .6), R); t += .006 + R() * .025 * (1 + t * 4); } }, .22],
  boom: [2, (d, sr, R) => { pkModes(d, sr, [[55, 1, 1.5], [87, .8, 1.3], [131, .65, 1.1], [198, .5, .9], [311, .42, .7], [489, .32, .5], [760, .26, .35], [1210, .18, .22], [1870, .1, .14]], 0, 1, R); pkNoise(d, sr, 0, .04, .6, 1400, R); }, .5],
  hiss: [1.3, (d, sr, R) => pkHi(d, sr, 0, 1.25, .7, R, u => Math.min(1, u * 25) * (u < .3 ? 1 : Math.max(0, 1 - (u - .3) / .7) ** 1.5)), .26],
  thud: [.7, (d, sr, R) => { for (let i = 0; i < Math.floor(.25 * sr); i++) { const t = i / sr; d[i] += Math.sin(6.2832 * (72 - 90 * t) * t) * Math.exp(-t * 18); } pkNoise(d, sr, 0, .12, .6, 500, R); let t = .12; while (t < .6) { pkModes(d, sr, [[2500 + R() * 3000, .15, .004]], t, 1 - t / .6, R); t += .02 + R() * .05; } }, .42],
  rubber: [.7, (d, sr, R) => { for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] = (Math.sin(6.2832 * 112 * t + 1.2 * Math.sin(6.2832 * 7 * t)) + .5 * Math.sin(6.2832 * 178 * t)) * Math.exp(-t * 7); } pkNoise(d, sr, 0, .05, .5, 400, R); }, .38],
  twang: [1.1, (d, sr, R) => { const N = Math.round(sr / 1320), buf = new Float32Array(N); for (let i = 0; i < N; i++) buf[i] = R() * 2 - 1; let j = 0; for (let i = 0; i < d.length; i++) { const v = buf[j], nx = buf[(j + 1) % N]; d[i] = v; buf[j] = .4985 * (v + nx); j = (j + 1) % N; } }, .22],
  shiver: [.8, (d, sr, R) => { pkModes(d, sr, [[3100, .6, .5], [4370, .5, .4], [5600, .4, .3], [6900, .3, .25]], 0, 1, R); for (let i = 0; i < d.length; i++) d[i] *= .6 + .4 * Math.sin(6.2832 * 17 * i / sr); }, .14],
  flap: [.7, (d, sr, R) => { for (const t of [0, .13, .27]) pkNoise(d, sr, t, .11, 1, 1100, R, u => Math.sin(Math.PI * u)); }, .3],
  drips: [.1, d => {}, 0],
  hinge: [.5, (d, sr, R) => { let t = .01; while (t < .34) { pkModes(d, sr, [[820 + R() * 90 + t * 500, 1, .012], [1650, .5, .009]], t, .35 + .4 * Math.sin(t * 9) ** 2, R); t += .017 + R() * .008; } pkNoise(d, sr, .3, .09, .5, 1500, R); }, .22],
  rustle: [.5, (d, sr, R) => { let t = 0; while (t < .42) { pkHi(d, sr, t, .02 + R() * .05, .25 + R() * .5, R, u => Math.sin(Math.PI * u)); pkNoise(d, sr, t, .05, .3, 1800, R); t += .05 + R() * .08; } }, .16],
  binlid: [.5, (d, sr, R) => { pkModes(d, sr, [[240, 1, .09], [430, .8, .07], [910, .5, .04], [1700, .3, .02]], 0, 1, R); pkNoise(d, sr, 0, .07, .9, 2200, R); pkModes(d, sr, [[430, .5, .05], [910, .3, .03]], .085, .5, R); pkNoise(d, sr, .085, .04, .35, 2000, R); }, .34],
};
const PK_V = { hum: .5, creak: .6, rattle: .55, gurgle: .5, clank: .6, lid: .6, flick: .45, knock: .8, buzz: .35, trickle: .45, boom: .75, hiss: .45, thud: .7, rubber: .6, twang: .4, shiver: .3, flap: .5, drips: 0, hinge: .4, rustle: .3, binlid: .5 }, PK_ECHO = { knock: .7, boom: .5, clank: .3, twang: .3 };
function pkBuf(kind, n) { const key = kind + n; if (PKB[key]) return PKB[key]; const S = PK_SND[kind]; if (!S || !AC) return null; const sr = AC.sampleRate, b = AC.createBuffer(1, Math.floor(sr * S[0]), sr), d = b.getChannelData(0); S[1](d, sr, fxRand(n * 7919 + kind.charCodeAt(0) * 31 + kind.length)); fxNorm(d, .9); return PKB[key] = b; }
function pkSnd(kind) { if (!audio() || !PK_V[kind]) return; fxPlay(pkBuf(kind, Math.random() * 2 | 0), 0, PK_V[kind] * (.85 + Math.random() * .3), PK_ECHO[kind] || .15); }
// THE REACTIONS CLIP (build 662; owner: "Can you make a .56 animation of all the reactions you'd like bundled into one", "Let's do 1-2 and the
// rest"): one paid clip of six figures (sources/reactions/), cut into six packs. Each is fetched only when it is wanted and let go about
// 15 s after its last use (rxPack, rxFree), so nothing stays in memory. Each move starts and ends in the figure's own standing picture.
// The onlookers: a touch plays his next small move (two each, the hooded one a single longer one), dissolving in and out of his loop.
// The traveler: standing still a while (or touched), he looks up into the rain, or hitches his pack. Phillip, waiting under the lamp,
// now and then shows an open hand to the cold and looks off into the distance.
const RX_META = { 'crowd-react-1': { m: [0, 40, 82], ax: 84, ground: 293 }, 'crowd-react-2': { m: [0, 44, 79], ax: 84, ground: 297 }, 'crowd-react-3': { m: [0, 82], ax: 85, ground: 295 }, 'crowd-react-4': { m: [0, 45, 68], ax: 84, ground: 293 }, 'pilgrim-idle': { m: [0, 45, 81], ax: 84, ground: 294 }, 'pilgrim-idle-i': { m: [0, 45, 81], ax: 84, ground: 294, s: 1 }, 'phillip-idle': { m: [0, 64], ax: 86, ground: 314 }, 'phillip-idle-c': { m: [0, 64], ax: 86, ground: 314, s: 1, lift: .2 } };
if (PHC) for (const i of [1, 2, 3, 4]) RX_META['crowd-react-' + i + '-c'] = { ...RX_META['crowd-react-' + i], s: 1 };  if (PHC) for (const w of CROWD) w.meta.s = 1;
const RX = {};
function rxPack(name) { let p = RX[name]; if (!p) { p = RX[name] = []; loadPack(name, p).catch(() => {}); } p.used = G.t; return p.ready ? p : null; }
const rxDrop = n => { const p = RX[n]; if (!p || !p.ready) return; for (const im of p) if (im && im.close) im.close(); delete RX[n]; };      /* build 903: let go at once, when it will not be needed again */
function rxFree() { for (const n in RX) if (G.t - (RX[n].used || 0) > 900 && RX[n].ready) { for (const im of RX[n]) if (im && im.close) im.close(); delete RX[n]; } }
// a move: { name, k (which move), s (start tick, set when the pack is in), asked }; returns [picture, meta, alpha of the move] or null
function rxFrame(mv) {
  if (!mv) return null; const p = rxPack(mv.name); if (!p) return (G.t - mv.asked > 240) ? (mv.dead = 1, null) : null;
  if (mv.s == null) mv.s = G.t; const M = RX_META[mv.name], a = M.m[mv.k], b = M.m[mv.k + 1], i = a + Math.floor((G.t - mv.s) * .2);
  if (i >= b) { mv.dead = 1; return null; } const meta = M.meta || (M.meta = { ax: M.ax, ground: M.ground, frames: p.length, s: M.s, lift: M.lift });
  return [p[i], meta, Math.min(1, (G.t - mv.s) / 6, (b - i) / 1.4)];
}
function rxStart(name, n) { return { name, k: n % (RX_META[name].m.length - 1), asked: G.t }; }
// the traveler's idle: after about 7 s standing still in free play, or a touch on him while he stands
function travTick() {      // (in the update, so the waiting is counted once a tick)
  if (levelNo() !== 1 || !P.stand || P.run || P.climb || G.state !== 'play') { P.rx = null; P.stillT = 0; return; }
  if (!P.rx) { P.stillT = (P.stillT || 0) + 1; if (P.stillT > 420 && !saying()) { P.rx = rxStart('pilgrim-idle' + TCOL, (P.rxN = (P.rxN || 0) + 1)); P.stillT = -300; } }
}
function travIdle() {
  if (levelNo() !== 1) return null;
  if (P.stand && !P.run && G.state === 'play') { const H = 288 * CHR_K, sx = P.x - G.cam; pkBox('trav', 'trav', sx - H * .14, GY - H, sx + H * .14, GY); }
  if (!P.rx) return null; const f = rxFrame(P.rx); if (P.rx.dead) P.rx = null; return f && [f[0], f[1]];
}
function philIdle() {
  if (G.evan.pt || !PHN()) { G.evan.rx = null; return null; }
  if (!G.evan.rx) { if (!G.evan.warmed && !saying() && Math.floor(G.evan.st) % 48 === 0 && Math.abs(G.evan.x - G.cam - VW / 2) < VW / 2 - 40) { G.evan.warmed = true; G.evan.rx = rxStart('phillip-idle' + PHC, 0); } return null; }      /* once only, as he first comes into the picture (owner, Dec 22 2026: "phillip can warm hands when he first appear but not again after that... mostly still") */
  const f = rxFrame(G.evan.rx); if (G.evan.rx.dead) { G.evan.rx = null; G.evan.st = Math.ceil(G.evan.st / 48) * 48; } return f && [f[0], f[1]];
}
// THE PASSER-BY (Dec 20 2026, owner: "animate a few people rushing past (no kids though)"; Dec 22 2026, owner: "the one person rushing past at
// beginning can be in layer in front of him instead of behind... the person should not appear later when he's going back"): the knit-cap man with
// his duffel hurries by ONCE, near the start, nearer to us than the traveler. A touch: he hurries on a little faster, with a scuff of his steps.
// THREE MORE (build 1018, owner: "yes get extra passer bye in there , but check memory loads and minimize"): the other three of the clip, coloured (sources/townsfolk/colour), each met ONCE on the street as he goes on, never on the way back: a hooded woman with
// her sack comes toward him along the pavement; a bearded man with a pack comes by on the road, nearer than him; an old man with a suitcase comes toward him on the pavement (build 1024: he had gone the traveler's way, on into the two men's talk). Only one is held at a time: its pictures are fetched a little before
// it is met and let go the moment it is gone (about 4 to 5 MB, for some seconds, never at the wall).
const PS_META = [{ ax: 111, ground: 302, vpx: 5.3 }, { ax: 111, ground: 299, vpx: 5.4 }, { ax: 111, ground: 299, vpx: 5.4 }, { ax: 111, ground: 299, vpx: 5.5 }]; if (PHC) for (const m of PS_META) m.s = 1;
const PS_LV = { par: 1.3, k: 1.19, base: HORIZON + 140 * 1.3 };      /* build 892 (owner: "can be closer to us (down on road) to justify his size"): well out on the road, a third nearer than the traveler (he was at 1.12) */
const PS_GO = [{ n: 0, a: 1150, b: 2100, wait: 130, road: 1, dir: 1, v: .6 }, { n: 1, a: 2650, b: 3500, dir: -1, v: .56 }, { n: 3, a: 5020, b: 5350, road: 1, dir: -1, v: .6 }, { n: 2, a: 5650, b: 6050, dir: -1, v: .36 }];      /* build 1024 (owner: "we shouldn't have person walk by scene where conversation is happening"): none sets out while anyone speaks, and each is met on a stretch with no talk: past the onlookers, well before the two men. *//* who, between which two places on the road he sets out, how long after, on the road or the pavement, which way, his pace */
const PS = { list: [], did: 0, wait: 0 }, psName = n => 'passer-' + (n + 1) + PHC, psLv = g => g.road ? PS_LV : LEVELS.mid;
function psTick() {
  if (levelNo() !== 1) { PS.list.length = 0; return; }
  if (G.t < 5) { PS.did = 0; PS.wait = 0; PS.list.length = 0; }      /* the level begun again */
  for (const w of PS.list) { const pk = rxPack(psName(w.n)); if (!pk) { if (G.t - w.born > 300) w.dead = 1; continue; }
    w.f += w.v * w.boost; const L = w.L, K = CHR_K * L.k; w.a += w.dir * PS_META[w.n].vpx * K * w.v * w.boost / L.par; w.boost += (1 - w.boost) * .01;
    const x = lineUp(w.a, L.par) - G.cam * L.par; if (x > VW + 130 || x < -130) w.dead = 1; }
  for (let i = PS.list.length - 1; i >= 0; i--) if (PS.list[i].dead) { rxDrop(psName(PS.list[i].n)); PS.list.splice(i, 1); }
  while (PS.did < PS_GO.length && P.x > PS_GO[PS.did].b) { if (!PS.list.some(w => w.n === PS_GO[PS.did].n)) rxDrop(psName(PS_GO[PS.did].n)); PS.did++; PS.wait = 0; }      /* gone by too soon to be met: never fetched later */
  const g = PS_GO[PS.did]; if (!g || PS.list.length || G.evanDone && !g.n || G.state !== 'play' || P.x < g.a - 260) return;
  const pk = rxPack(psName(g.n)); if (P.x < g.a || ++PS.wait < (g.wait || 0) || !pk || P.face < 0 || saying()) return;
  PS.did++; PS.wait = 0; const L = psLv(g), px = g.n === 0 ? -110 : VW + 110; PS.list.push({ n: g.n, L, road: g.road, v: g.v, dir: g.dir, a: 325 + (px + G.cam * L.par - 325) / L.par, f: 0, boost: 1, born: G.t });
}
function drawPassers(cam, pave) {      /* those on the pavement behind him (index.html, before drawCrowd), the one on the road over him (after drawClimber) */
  for (const w of PS.list) { if (!w.road !== !!pave) continue; const L = w.L, pk = rxPack(psName(w.n)); if (!pk) continue;
    const x = lineUp(w.a, L.par) - cam * L.par, y = L.base + 2 - FEET_SINK, K = CHR_K * L.k; if (x < -140 || x > VW + 140) continue;
    const fr = pk[Math.floor(w.f) % pk.length]; drawFrame(fr, PS_META[w.n], x, y, w.dir, 1, K);
    { const H = 270 * K; pkBox('pass' + w.born, 'passer', x - H * .18, y - H, x + H * .18, y, { w }); } }
}
// THE WAY THROUGH THE YARD (Dec 20 2026, owner: "how can we make this level longer, more engaging and interactive", chose the way through the
// port; Dec 22 2026: "feels pretty disjoint... i wonder if it should just be an option and not a required go thru (remove blocks and just have
// single gate)"; "Remove the crane"): A CHOICE. Nothing blocks the road. One bay of the lane fence stands open (csGate), a low warm light far
// down the lane behind it. He slows from his run to a walk as he passes it; a touch on it takes him in, and he comes out on the road further
// along, the same warm light fading behind the fence; or he walks on by, and runs again.
const CS = { FG: 7110, after: 7600, yard: false, st: null, t0: 0, fade: 1, ran: false, out: -1e9 };
{ const p = .88, X0 = lineUp(PORT_A - FENCE_LEFT, p), i = Math.round((lineUp(CS.FG, p) - X0) / 132 - .5); CS.L = X0 + i * 132 + 3; CS.R = X0 + (i + 1) * 132; CS.FG = 325 + ((CS.L + CS.R) / 2 - 325) / p; CS.gates = [{ L: CS.L, R: CS.R, sd: 0, open: 0 }]; CS.after = ((CS.L + CS.R) / 2 - 12 - .12 * 325) / p;
  /* THE FAR GATE (build 1134, owner: "option 1 going into yard and then exit a gate further on past two friends and then option 2 go on and talk with friends"; this puts the second gate back, which build 824 had taken out): the same gate again, six hundred past the two men, shut from the road; the one way out of the camp. */
  const j = Math.round((lineUp(8650, p) - X0) / 132 - .5), L = X0 + j * 132 + 3, R = X0 + (j + 1) * 132; CS.gates.push({ L, R, sd: 0, open: 0, out: true }); CS.far = ((L + R) / 2 - 12 - .12 * 325) / p; CS.og = CS.gates[0]; }      /* one gate, in and out (owner, Dec 23 2026: "Can he come out same gate? How do we make this believable?"; the second gate, build 824: do not bring back) */      /* the open bay, between two of the fence's own posts */
function csYard() { return levelNo() === 1 && CS.yard; }
function csLim() { return csYard() ? P.x : 1e9; }
function csLo() { return csYard() ? P.x : -1e9; }
function csA() { return CS.yard || CS.in || CS.walk ? 0 : CS.fade; }
function csTick() {
  shopTick();
  if (levelNo() !== 1) return;
  if (CS.yard) { rxDrop('pilgrim-in' + TCOL); rxPack('pilgrim-out' + TCOL); mzTick(); return; }
  if (P.x < 5000) { CS.wayAsked = 0; CS.skip = false; G.wayIn = false; CS.gates[1].open = 0; CS.og = CS.gates[0]; } if (CS.skip && G.autoRun > 1 && P.x >= G.autoRun) G.autoRun = 0;
  if (P.x < 5000 && (CS.push || CS.ran)) { CS.st = null; CS.in = null; CS.walk = false; CS.fade = 1; CS.ran = false; CS.push = 0; CS.then = 0; CS.out = 0; CS.gates[0].open = 0; }
  if (CS.push && CS.gates[0].open < 1) { CS.gates[0].open = smooth(6, 92, G.t - CS.push); if (G.t - CS.push > 92) CS.gates[0].open = 1; }
  const near = P.x > CS.FG - 620 && P.x < CS.FG + 700; if (near) { if (!CS.out) rxPack('pilgrim-in' + TCOL); } else if (MZP.roofs && !CS.st) mzPicsFree();      /* the yard's own pictures are fetched only when the gate is pushed (build 899: csFence), let go once he has walked by */
  if (P.x > CS.FG - 520 && P.x < CS.FG + (CS.skip ? 60 : 200)) { if (G.runZone) { G.runZone = false; G.autoRun = false; CS.ran = true; } } else if (CS.ran && P.x >= CS.FG + (CS.skip ? 60 : 200) && P.x < RUN_END && G.state === 'play') { CS.ran = false; G.runZone = true; }      /* he walks by the gate, and runs again after */
  CS.atPile = G.state === 'play' && !CS.st && CS.R - G.cam * .88 > 24 && CS.L - G.cam * .88 < VW - 40;      /* build 984 (owner: "why can't i click open gate to container till i'm up to it?"): the gate answers from the moment it is in the picture (was within 300 of it); he goes up to it himself */
  if (CS.then && CS.atPile && CS.gates[0].open >= 1) { CS.then = 0; csFence(); } else if (!CS.push) CS.then = 0;      /* touched while it was still swinging: he goes in once it is open */
  if (CS.atPile && !(CS.out > 0) && !CS.skip && CS.wayAsked && !G.wayHold && !G.wayIn) { const g = CS.gates[0], k = !CS.push ? 'yard1' : g.open >= 1 && G.t - CS.push > 170 ? 'yard2' : ''; if (k && G.hint !== k && CS.told !== k && !saying()) { hint(k, k === 'yard1' ? 'Touch the gate.' : 'Touch the open gate to go in.'); if (G.hint === k) CS.told = k; } if (CS.push && G.hint === 'yard1') clearHint('yard1'); }
  else if (G.hint === 'yard1' || G.hint === 'yard2') clearHint(G.hint); if (P.x < CS.FG - 700) CS.told = '';      /* build 948 (owner: "Make a note to touch gate when he passes - he can run all the way to friends"): a small side note as he walks by it, and again once it stands open; it goes when he has passed (from Dec 23 to here there had been none, for the player to find out) */
  if (CS.aim && G.state === 'auto') { const A = CS.aim, mv = Math.abs(P.x - A.x) / PW_STEP, left = Math.max(0, (A.at - P.x) * A.d) / PW_STEP; A.x = P.x; if (!P.run) {      /* he can only stop on one picture of his stride, so his stride is fitted, a little longer or shorter, to end on the spot */
    if (P.sp != null) { if (left < 13 - P.sp + 16) P.sp = Math.min(PST_END - .2, P.sp + mv * (Math.max(.2, PST_END - .4 - P.sp) / Math.max(1, left) - 1)); }
    else if (left > .5) { let r = ((PST_JOIN + .3 - P.anim) % PW.length + PW.length) % PW.length; while (r + PW.length / 2 < left) r += PW.length; P.anim += mv * (clamp(r / left, .5, 1.7) - 1); } } }
  if (CS.st === 'out' && CS.hold) { const v = document.getElementById('veil'); if (v && v.style.pointerEvents === 'none' || G.t - CS.out > 3600) CS.hold = false; else CS.t0 = CS.t1 = G.t; }      /* build 899: the street is being set up again behind the dark: he walks out once it lifts */
  if (CS.st === 'out') { const t = G.t - CS.t0, pk = CS.walk && rxPack('pilgrim-out' + TCOL), T = pk ? 2 * pk.length : 0; if (CS.walk) { if (pk && t % 36 === 20 && t < T - 16) sfxPlay('step-gravel', 4, .16 + t * .0014); if (pk ? t >= T + 10 : t > 90) { CS.walk = false; CS.t1 = G.t; if (PTN.ready) { P.turnV = { t: CSO, n: 1 }; poseChange(6, true); } } }
    else { if (P.turnV && G.t - CS.t1 < 8) P.turnV.t = CSO; if (!P.turnV) { rxDrop('pilgrim-out' + TCOL); if (G.lantern && !G.lantern.up) { G.lantern.up = 1; CS.st = 'raise'; CS.t0 = G.t; if (!P.stand) P.stand = { t: QUIET[0] }; trickAsk('lantern'); } else { CS.st = null; G.state = 'play'; G.idle = 0; } } } }
  if (CS.st === 'raise') { const T = P.trick; if (T && T.k === 'lantern') CS.up = T.i; if (T ? T.i > 62 : (CS.up || 0) > 40 || G.t - CS.t0 > 620) { CS.st = null; CS.up = 0; G.state = 'play'; G.idle = 0; } }      /* build 1033 (owner: "When he comes out from finding lamp he should take it out and raise it"): the first time, he takes the lantern out on the road and holds it up; as he puts it away the child may walk on */      /* he walks out to the road, stands, and turns to the way on */
  if (CS.st === 'enter') { const go = () => veil(() => { CS.st = null; CS.in = null; CS.walk = false; CS.yard = true; CS.fade = 0; G.state = 'maze'; mzStart(); }, 420, 600), t = G.t - CS.t0;
    if (!CS.in && !CS.old) { if (!rxPack('pilgrim-in' + TCOL)) CS.old = t > 30; else if (P.stand && !(P.stand.st > 0) || t > 50) CS.in = { t: 0, f: P.face < 0 ? -1 : 1 }; }      /* he comes to a stand first */
    if (CS.in) { const I = CS.in, w = ++I.t - CSI.turn; if (w > 0 && w % 36 === 14) sfxPlay('step-gravel', 4, .34 - w * .0014); CS.fade = 1 - clamp(w / 90); if (w === 74) go(); }
    else if (CS.old) { CS.fade = Math.max(0, 1 - (t - 30) / 40); if (t === 71) { CS.old = false; go(); } } }
  else if (CS.fade < 1) CS.fade = Math.min(1, CS.fade + 1 / 45);      /* back on the road, he comes in softly */
}
function csWalk(to, then) { if (Math.abs(P.x - to) < 6) then(); else { G.state = 'auto'; G.auto = { dir: to > P.x ? 1 : -1, to, wait: true, then }; } }
function csFence() { if (!CS.atPile) return false; const Q = CS.gates[0], shut = Q.open < 1; if (shut && CS.push) { CS.then = 1; return true; } if (P.x < CS.FG - 420 && G.runZone) G.autoRun = true;      /* far off he runs up to it, and walks the last steps (csTick) */ /* SHUT at first (owner, Dec 23 2026: "make gate closed and you click on it then you see light and can follow it"): the first touch, he goes up beside it and it swings in, and there is the light; the next, he goes in to it */ const aim = f => ((CS.L + CS.R) / 2 - 12 - CSI.off * f - .12 * (f > 0 ? 325 : 404)) / .88, d = [P.face, -P.face].find(f => (aim(f) - (shut ? f * 66 : 0) - P.x) * f > 5) || P.face, at = aim(d) - (shut ? d * 66 : 0);      /* the very spot from which his back lines up with the opening, wherever the camera rests (he stands 325 from the left of the picture facing right, 404 facing left) */
  CS.aim = (at - P.x) * d <= 5 ? null : { at, d, x: P.x };
  csWalk(CS.aim ? at - d * 3 : P.x, () => { mzPics(); if (shut) { CS.aim = null; CS.push = G.t; if (!sfxPlay('gate-swing', 1, .6)) pkSnd('creak'); return; }      /* build 898 (owner: "Gate sound can be this chain link sound"): the owner's recording, shaking as it swings */ G.state = 'wait'; CS.st = 'enter'; CS.t0 = G.t; CS.aim = null; CS.in = null; CS.old = false; }); return true; }
// THE YARD FROM ABOVE, A MAZE (owner, Dec 20 2026: "what if we did a top down view of container yard and made it a maze with sun hints on
// ground"; "you don't see maze all at once just a few containers and then you move thru it (it's large) and discover"; then, with
// aerial photographs of real yards: "I'd like organization of containers to be more typical but then a few pieces that turn it to
// maze"): a real yard seen straight down at night in the rain, close over him and following him: BLOCKS of containers side by side
// (each block six across and two deep, 20-foot boxes, stacks of 1 to 4, now and then a box missing), wide lanes two cells wide in a
// grid between the blocks, a fence round it. What makes it a maze: a few containers fallen ACROSS lanes (10), chosen from a fixed
// seed (mzGen: a spanning tree of the lane crossings, 5 loops added back; the rest blocked). In at the left, out at the right. A touch
// sends him along the lane toward the touch until something stops him. At each crossing on the way out the children have chalked
// their sun on the ground in the lane to take; at every third, a plain ring with no rays down a wrong lane. 25 s without getting
// further: the suns show a little more. Out at the right: a dark veil and he is on the road past the fallen boxes.
const MZ = { Z: 80, NI: 3, NJ: 3, PX: 8, PY: 7, Si: 2, Ei: 1, map: null, W: 0, H: 0, boxes: null, falls: null, route: null, pos: null, path: [], dir: [0, 1], cx: 0, cy: 0, since: 0, best: 0, bestT: 0, h2: false, out: false, walkF: 0, told: false };
function mzGen() {      /* the lane graph from the seed, then the map: '#' a container, '.' the ground */
  const NI = MZ.NI, NJ = MZ.NJ, id = (i, j) => i * 10 + j, key = (a, b) => a < b ? a + '|' + b : b + '|' + a, open = new Set(), closed = [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 2], [1, 2]], [[1, 2], [2, 2]]], shut = new Set(closed.map(([u, v]) => key(id(...u), id(...v))));      /* laid by hand: in along the bottom lane, up the middle, right to the camp; wrong ways: up from the gate, on past the turn, up at the top */
  for (let i = 0; i < NI; i++) for (let j = 0; j < NJ; j++) for (const v of [[i, j + 1], [i + 1, j]]) if (v[0] < NI && v[1] < NJ && !shut.has(key(id(i, j), id(...v)))) open.add(key(id(i, j), id(...v)));
  const PX = MZ.PX, PY = MZ.PY, W = MZ.W = (NJ - 1) * PX + 2, H = MZ.H = (NI - 1) * PY + 2, g = Array.from({ length: H }, (_, r) => Array.from({ length: W }, (_, c) => (r % PY < 2 || c % PX < 2) ? '.' : '#'));
  MZ.falls = []; for (const [u, v] of closed) { if (u[0] === v[0]) { const r = u[0] * PY, c = u[1] * PX + 4; for (const rr of [r, r + 1]) for (const cc of [c, c + 1]) g[rr][cc] = '#'; MZ.falls.push({ x: (c + 1) * MZ.Z, y: (r + 1) * MZ.Z, vert: true }); }
    else { const r = u[0] * PY + 4, c = u[1] * PX; for (const rr of [r - 1, r, r + 1]) g[rr][c] = g[rr][c + 1] = '#'; MZ.falls.push({ x: (c + 1) * MZ.Z, y: (r + .5) * MZ.Z, vert: false }); } }
  MZ.map = g.map(r => r.join('')); MZ.open = (u, v) => open.has(key(id(...u), id(...v)));
}
const mzOpen = (r, c) => { const sr = MZ.Si * MZ.PY, er = MZ.Ei * MZ.PY; if ((r === sr || r === sr + 1) && c < 0 && c > -7) return true; if ((r === er || r === er + 1) && c === MZ.W) return true; return r >= 0 && r < MZ.H && c >= 0 && c < MZ.W && MZ.map[r][c] !== '#'; };
const mzX = c => (c + .5) * MZ.Z, mzY = r => (r + .5) * MZ.Z;
function mzSolve() {      /* the way out over the lane crossings, and where the chalk goes */
  const NI = MZ.NI, NJ = MZ.NJ, id = (i, j) => i * 10 + j, S = [MZ.Si, 0], E = [MZ.Ei, NJ - 1], prev = { [id(...S)]: null }, q = [S], D = [[0, 1], [1, 0], [0, -1], [-1, 0]], ok = ([i, j]) => i >= 0 && i < NI && j >= 0 && j < NJ;
  while (q.length) { const u = q.shift(); for (const [a, b] of D) { const v = [u[0] + a, u[1] + b]; if (ok(v) && MZ.open(u, v) && !(id(...v) in prev)) { prev[id(...v)] = u; q.push(v); } } }
  const R = []; for (let u = E; u; u = prev[id(...u)]) R.unshift(u); MZ.route = R;
  const k = (r, c) => r * 1000 + c, fill = X => { const F = { [k(...X)]: 0 }, Q = [X];      /* how far every bit of ground is from the way out, in steps */
  while (Q.length) { const [r, c] = Q.shift(); for (const [a, b] of D) { const v = [r + a, c + b]; if (v[1] > -8 && mzOpen(...v) && !(k(...v) in F)) { F[k(...v)] = F[k(r, c)] + 1; Q.push(v); } } } return F; }; MZ.farIn = fill([MZ.Ei * MZ.PY, MZ.W]); MZ.farOut = fill([MZ.Si * MZ.PY, -6]); MZ.far = MZ.farIn;      /* to the camp; and back to the gate */
}
function mzGlow(c, Z, al) {      /* THE LIGHT THAT GUIDES HIM, always a little ahead and never in the picture itself (owner, Dec 22 2026: "the light is always kind of ahead of him on the path that he should choose. And make it super subtle so that there's multiple paths and it's not immediately clear which one to take ... glow at the edge of the frame"): the way out is followed from where he stands to where it leaves the frame, and there, at the frame's edge, in that lane alone, a breath of warm light comes in. When the way turns, the one glow dies and the next comes up; nothing slides about */
  if (!MZ.pos) return; { const F = G.lantern ? MZ.farOut : MZ.farIn; if (MZ.far !== F) { MZ.far = F; } } const V = mzView(), hw = V.w / 2, hh = V.h / 2, D = [[0, 1], [1, 0], [0, -1], [-1, 0]], A = MZ.edges || (MZ.edges = {});
  if (MZ.edgeT !== G.t) { const dt = Math.min(5, G.t - (MZ.edgeT || G.t)); MZ.edgeT = G.t; let r = Math.round(MZ.pos[0]), q = Math.round(MZ.pos[1]), at = null;
    for (let n = 0; n < 40 && MZ.far[r * 1000 + q] > 0; n++) { const f = MZ.far[r * 1000 + q], d = D.find(([a, b]) => MZ.far[(r + a) * 1000 + q + b] === f - 1); if (!d) break; r += d[0]; q += d[1];
      const x = (q + .5) * Z - MZ.cx, y = (r + .5) * Z - MZ.cy; if (Math.abs(x) > hw) { at = { v: 0, s: Math.sign(x), k: Math.floor(r / MZ.PY) }; break; } if (Math.abs(y) > hh) { at = { v: 1, s: Math.sign(y), k: Math.floor(q / MZ.PX) }; break; } }
    const key = at ? at.v + '|' + at.s + '|' + at.k : ''; if (at && !A[key]) A[key] = { ...at, a: 0 };
    for (const k in A) { A[k].a += ((k === key ? 1 : 0) - A[k].a) * (1 - Math.pow(k === key ? .975 : .95, dt)); if (k !== key && A[k].a < .01) delete A[k]; } }
  c.globalCompositeOperation = 'lighter';
  const C1 = MZ.far === MZ.farOut ? '176,196,226' : '255,170,88';      /* warm on the way in, toward the lantern; once he has it, a cool breath of the road's own light on the way back */
  for (const k in A) { const e = A[k], w = e.a * al, x = e.v ? (e.k * MZ.PX + 1) * Z : MZ.cx + e.s * (hw + .3 * Z), y = e.v ? MZ.cy + e.s * (hh + .3 * Z) : (e.k * MZ.PY + 1) * Z, L = (e.v ? 2.3 : 2.9) * Z, B = 1.35 * Z; if (w < .01) continue;
    c.save(); c.translate(x, y); c.scale(e.v ? B : L, e.v ? L : B); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${C1},${(.42 * w).toFixed(3)})`); g.addColorStop(.35, `rgba(${C1},${(.2 * w).toFixed(3)})`); g.addColorStop(.7, `rgba(${C1},${(.05 * w).toFixed(3)})`); g.addColorStop(1, `rgba(${C1},0)`); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  c.globalCompositeOperation = 'source-over'; }
const MZ_REAL = { tr20green: 1.1, tank: 1.1, bowser: 1.25, tractor: 1.15, sweeper: 1.1, fork: 1.05, handler: 1.05, pickup: 1.04, pickup2: 1.04 };      /* the vehicles at their true size beside a 2.44 m container (owner, Dec 23 2026: "Trucks need to be a little bigger if we want them to be realistic"): what each model needs to be so (a 20-foot rig 11 m, a 40-foot rig 16, a fuel truck 7.4, a pickup 5.6); do not shrink one to fit its place */
function mzBuild() {      /* the yard once: blocks of different kinds, the fallen boxes, machines, more yard beyond the fence (owner, Dec 20 2026: "You can have different designs across yard to make it cool and crane too, forklift") */
  MZ.nFork = 0; const Z = MZ.Z, L = 2.5 * Z, B = [], PR = [], H = (a, b) => portHash(a * 17.1 + b * 5.3 + 7), PX = MZ.PX, PY = MZ.PY;
  const colr = (a, b, k) => mix(mix(portCol(.82, VW / 2, .1), BOXC[Math.floor(H(a, b) * BOXC.length)], .22), [8, 10, 16], .34 - k * .06);
  const KIND = ['c', 'e', 'b', 'b'], OUT = { '1,-1': 's', '-1,1': 'd', '2,0': 'g', '2,1': 'h', '-1,0': 'f' };      /* HALF THE YARD IT WAS (owner, Dec 23 2026, after "Is having a top view so soon in game a good idea?": "How about cut to 1/2 and include moments"): the four blocks inside, left to right, top to bottom, and three kinds set outside its lanes. a 20-foot boxes two deep, b 40-foot boxes, c refrigerated boxes, d trucks parked aslant, e boxes under a gantry crane, f an empty pad with a container handler, g a depot pad (site office, guard hut, fuel truck, sweeper), h two 40-foot rigs, s by the way in, a reach stacker */
  const gone = (bi, bj, k, e) => { const r0 = bi * PY + 2 + (e ? 3 : 0); for (const r of [r0, r0 + 1]) { const row = MZ.map[r].split(''); row[bj * PX + 2 + k] = '.'; MZ.map[r] = row.join(''); } };
  for (let bi = -2; bi < MZ.NI + 1; bi++) for (let bj = -1; bj < MZ.NJ; bj++) {      /* one row of blocks past the maze each side, then the roads */
    const inside = bi >= 0 && bi < MZ.NI - 1 && bj >= 0 && bj < MZ.NJ - 1, x0 = (bj * PX + 2) * Z, y0 = (bi * PY + 2) * Z, kind = inside ? KIND[bi * (MZ.NJ - 1) + bj] : OUT[bi + ',' + bj] || 'abbcb'[Math.floor(H(bi, bj + 40) * 5)];      /* s: by the way in, a reach stacker parked */
    if (kind === 'd' || kind === 'f' || kind === 'g' || kind === 'h' || kind === 's') {      /* an open lot, no fence round it (owner, build 754: "don't need fence around vehicles"; do not bring back): trucks with their chassis parked aslant, or one forklift by a few pallets */
      const P2 = (n, dx, dy, r = 0) => PR.push({ t: 'pic', n, x: x0 + dx * Z, y: y0 + dy * Z, r, s: MZ_REAL[n] || 1 });
      if (kind === 'd') ['tank', 'tr20green'].forEach((n, k) => P2(n, 1.8 + k * 2.4, 2.5, Math.PI / 2 - .2));      /* the bare yard truck with the yellow cab taken out (owner, build 750): do not bring back */
      else if (kind === 'h') { PR.push({ t: 'pic', n: 'tr40blue', x: x0 + 2.9 * Z, y: y0 + 1.6 * Z, r: .28, s: 1 }); PR.push({ t: 'pic', n: 'tr40orange', x: x0 + 2.9 * Z, y: y0 + 3.4 * Z, r: .28, s: 1 }); }
      else if (kind === 's') PR.push({ t: 'pic', n: 'stacker', x: x0 + 2.2 * Z, y: y0 + 2.6 * Z, r: Math.PI / 2, s: .8 });      /* different trucks (owner: "the trucks should be different") */
      else if (kind === 'g') { P2('office', 1.7, 1.1); P2('hut', 4.7, 1.1); P2('bowser', 1.75, 3.2); P2('van', 4.5, 2.65, Math.PI); P2('tractor', 5.3, 4.2, -Math.PI / 2); P2('sweeper', 2.2, 4.3); }
      else { P2('handler', 1.9, 2.4, -.3); P2('pallets', 4.3, 1.1); P2('pallets', 5.15, 1.15, .2); P2('drums', 4.5, 2.6); P2('reel', 3.4, 4.0); P2('tyres', 4.9, 4.1, .1); }
      continue; }
    const forty = kind === 'b' || kind === 'c';
    for (let k = 0; k < 6; k++) for (let e = 0; e < (forty ? 1 : 2); e++) {
      if (inside && !forty && H(bi * 31 + k, bj * 7 + e) < .05) { gone(bi, bj, k, e); if (H(k, bi + bj) < .6 && (MZ.nFork = (MZ.nFork || 0) + 1) <= 2) PR.push({ t: 'pic', n: 'fork', x: x0 + (k + .5) * Z, y: y0 + (e ? 3.75 : 1.25) * Z, r: e ? -Math.PI / 2 : Math.PI / 2, s: MZ_REAL.fork }); continue; }
      const kk = [1, 2, 3, 3, 4, 4, 4][Math.floor(H(bi * 13 + k, bj * 3 + e) * 7)], reefer = kind === 'c';
      const sd = k * 7 + e * 3 + bi * 5 + bj * 11;      /* the roof and its tint, never the same as the box beside, above or below (owner: "Adjacent things should not use same image ... you can tint other containers to get different colors") */
      B.push({ x: x0 + k * Z + 3, y: y0 + e * L + 2, w: Z - 6, h: (forty ? 5 * Z : L) - 4, k: kk, reefer, sd, ri: reefer ? 3 + (k % 2) : sd, ti: reefer ? (k % 2 ? 0 : 2) : sd * 3 + 1, col: reefer ? mix([196, 200, 202], [8, 10, 16], .42 - kk * .05) : colr(bi * 6 + k, bj + e, kk) }); }
    if (kind === 'e') PR.push({ t: 'crane', x: x0 + 3 * Z, y: y0 + (2.1 + H(bi, bj) * .8) * Z, tx: (H(bj, bi) - .5) * 260 });      /* a rubber-tyred gantry crane standing over the block */
  }
  { const y = (MZ.Ei * PY + 1) * Z, x = (MZ.W + 1.35) * Z; B.push({ x, y: y - 37, w: 2.5 * Z, h: 74, k: 1, reefer: false, sd: 5, ri: 5, ti: 2, col: colr(3, 9, 1) }); MZ.camp = { x, y, r: MZ.Ei * PY + .5, c: MZ.W + .05 }; }      /* THE CAMP (mzCamp), at the end of the way in: a container with its doors open where a family has slept, their lantern still burning: it is the light he saw from the road */
  { let bd = 1e9; const tx = (1 * PX + 3) * Z, ty = (1 * PY + 3) * Z; for (const b of B) { const d = Math.hypot(b.x + b.w / 2 - tx, b.y + b.h / 2 - ty) - (b.k === 4 ? 400 : 0); if (d < bd && b.h > b.w && b.k > 2) { bd = d; MZ.tarp = b; } } }
  MZ.boxes = B; MZ.tall = B.filter(b => b.k * MZ_TIER > MZ_HL); MZ.props = PR;
  { const D = [], Zc = Z, R = (n) => H(n, 77);      /* the asphalt's marks, along the lanes */
    for (let i = 0; i < MZ.NI; i++) for (let j = 0; j < MZ.NJ - 1; j++) { const y = (i * PY + 1) * Zc, xa = (j * PX + 3.2) * Zc, xb = ((j + 1) * PX - 1.2) * Zc;
      D.push({ t: 'track', x: xa - Zc, y: y - 34, w: xb - xa + 2 * Zc, h: 9 }, { t: 'track', x: xa - Zc, y: y + 25, w: xb - xa + 2 * Zc, h: 9 }); }
    for (let j = 0; j < MZ.NJ; j++) for (let i = 0; i < MZ.NI - 1; i++) { const x = (j * PX + 1) * Zc, ya = (i * PY + 3.2) * Zc, yb = ((i + 1) * PY - 1.2) * Zc;
      D.push({ t: 'track', x: x - 34, y: ya - Zc, w: 9, h: yb - ya + 2 * Zc }, { t: 'track', x: x + 25, y: ya - Zc, w: 9, h: yb - ya + 2 * Zc }); }
    for (let i = 0; i < MZ.NI - 1; i++) for (let j = 0; j < MZ.NJ - 1; j++) { const x0 = (j * PX + 2) * Zc - 13, y0 = (i * PY + 2) * Zc - 13, w = 6 * Zc + 26, h = 5 * Zc + 26; for (const [a, b, c, d] of [[x0, y0, w, 3], [x0, y0 + h - 3, w, 3], [x0, y0, 3, h], [x0 + w - 3, y0, 3, h]]) for (let u = 0, L = Math.max(c, d); u < L; u += 40) if (H(a + u, b) > .07) D.push({ t: 'line', x: c > d ? a + u : a, y: c > d ? b : b + u, w: c > d ? Math.min(40, L - u) : 3, h: c > d ? 3 : Math.min(40, L - u), al: .045 + H(b + u, a) * .04 }); }      /* a worn painted line round each block, where the stacks may stand; no dashed centre line, that is a road's (owner, build 754: "do container yards have road markings like these?"): do not bring back */
    for (let n = 0; n < 60; n++) { const x = (R(n) * (MZ.W + 6) - 3) * Zc, y = (H(n, 91) * (MZ.H + 6) - 3) * Zc; if (n % 3) D.push({ t: 'oil', x, y, rr: 9 + H(n, 5) * 18 }); else D.push({ t: 'patch', x, y, w: 60 + H(n, 6) * 160, h: 40 + H(n, 8) * 120, r: (H(n, 9) - .5) * .2, dark: H(n, 10) < .5 }); }
    MZ.decor = D; }
  { const W = MZ.W * Z, sr = MZ.Si * PY * Z, er = MZ.Ei * PY * Z; MZ.gate = { gl: -6.6 * Z, gr: W + 6.6 * Z }; }      /* the two gates on the two roads, the warm lamp by the way out */
MZ.towers = [[1, 1], [2, 0], [0, 0], [0, 1]].map(([j, i]) => [(j * PX + 2) * Z - 30, (i * PY + 2) * Z - 30]); for (const b of B) for (const [tx, ty] of MZ.towers) if (Math.hypot(Math.max(b.x - tx, 0, tx - b.x - b.w), Math.max(b.y - ty, 0, ty - b.y - b.h)) < 190) b.k = Math.min(b.k, 3); for (const [tx, ty] of MZ.towers) { const r = Math.floor(ty / Z), q = Math.floor(tx / Z), row = MZ.map[r].split(''); row[q] = '#'; MZ.map[r] = row.join(''); } MZ.tall = B.filter(b => b.k * MZ_TIER > MZ_HL);      /* the posts stand clear of the stacks, and no stack beside one is taller than its lamps, so no container ever covers a light post (owner, Dec 23 2026: "Containers should not overlap light posts") */ MZ.light = MZ.towers[0];      /* four towers, the first still lit */
  MZ.shade = B.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h, H: b.k * MZ_TIER }));
  let nv = 0, nh = 0; for (const f of MZ.falls) { f.kind = f.vert ? ['box2', 'van', 'box2', 'handler', 'box2', 'box2', 'box2'][nv++] || 'box2' : ['box', 'pickup', 'box', 'box', 'pickup2', 'box'][nh++] || 'box';      /* one or two of each vehicle in the whole yard (owner: "don't need quite as many vehicles - maybe one or two of each"); the rest boxes */      /* only things about a lane's width close a lane; the long rigs stand on their own pad */ f.flip = H(f.y, f.x) < .5 ? Math.PI : 0; f.col = colr(f.x, f.y, 2); }      /* what closes a lane (owner: "Don't like tilted container being block"): boxes set square in it, or a machine parked there */
  for (const f of MZ.falls) { f.boxes = f.kind.startsWith('box') ? [-.5, .5].map((d, n) => { const w = (f.vert ? 2.5 : .94) * Z, h = (f.vert ? .94 : 2.5) * Z; return { x: f.x + (f.vert ? 0 : d * Z) - w / 2, y: f.y + (f.vert ? d * Z : 0) - h / 2, w, h, k: 2 - n, col: f.col, ri: Math.floor(f.x / 5) + n * 3, ti: n * 2 + 1 }; }) : [];      /* two boxes side by side, lying along the lane, so they close it from stack to stack and touch neither (build 738) */
    f.ang = (f.kind === 'handler' ? 0 : f.vert ? Math.PI / 2 : 0) + f.flip; f.s = 1; for (const b of f.boxes) MZ.shade.push({ x: b.x, y: b.y, w: b.w, h: b.h, H: b.k * MZ_TIER }); }
  for (const o of PR) if (o.t === 'crane') { const { X, Y } = MZC, S = (x, y, w, h, H, H0) => MZ.shade.push({ x, y, w, h, H, H0 }); for (const sx of [-X, X]) { S(o.x + sx - 7, o.y - Y - 26, 14, 2 * Y + 52, 56, 0); for (const sy of [-Y, Y]) S(o.x + sx - 7, o.y + sy - 10, 14, 20, 470, 0); } for (const sy of [-Y, Y]) S(o.x - X - 10, o.y + sy - 11, 2 * X + 20, 22, 505, 470); }      /* the crane's shadow: its legs, its girders */
  MZ.cars = PR.filter(o => o.t === 'pic').map(o => ({ n: o.n, x: o.x, y: o.y, r: o.r, s: o.s })).concat(MZ.falls.filter(f => !f.boxes.length).flatMap(f => f.kind === 'handler' ? [{ n: f.kind, x: f.x, y: f.y, r: f.ang, s: f.s }] : [[f.kind, -1], ['pickup2', 1]].map(([n, q]) => { const a = .51 * q * Z, l = 15 * q; return { n, x: f.x + (f.vert ? l : a), y: f.y + (f.vert ? a : l), r: (f.vert ? 0 : Math.PI / 2) + (q > 0 ? Math.PI : 0) + .02 * q, s: MZ_REAL[n] || 1 }; })));      /* at its true size a van or a pickup is longer than a lane is wide: two stand side by side along it and close it */ MZ.carShade = false;
}
const MZP = {};      /* the painted machines (sources/yard-maze: one 15-cent sheet, cut by cut-props.py), drawn by mzCar with their height */
async function campLoad() { if (CP3.gl || CP3.busy || CP3.bad && MZP.camp) return; CP3.busy = true; const im = await loadImg('camp3d.webp'); CP3.busy = false; if (CS.yard) cp3Init(im); if (im && im.close) im.close(); if (!CP3.gl && CS.yard) for (const n of ['camp', 'camp-out', 'camp-gl', 'camp-go']) if (!MZP[n]) { const q = new Image(); q.src = 'assets/yard-' + n + '.webp?v=' + PACK_V; MZP[n] = q; } }
function mzPics() { y3Load(); for (const n of ['stacker', 'pickup', 'fork', 'handler', 'hut', 'pallets', 'reel', 'drums', 'tyres', 'office', 'bowser', 'sweeper', 'tr20green', 'tank', 'van', 'pickup2', 'tr40blue', 'tr40orange', 'tractor', 'roofs', 'roofs40', 'walk', 'steel', 'camp-walls', 'camp3-gl', 'camp3-go']) if (!MZP[n]) { const im = new Image(); im.src = 'assets/' + (n.startsWith('camp3') ? n.replace('camp3', 'camp3d') : 'yard-' + n) + '.webp?v=' + PACK_V; MZP[n] = im; } }
function mzPicsFree() { y3Free(); cp3Free(); for (const n in MZP) delete MZP[n]; for (const k of ['leg', 'gir', 'gir2', 'end', 'hou', 'rail']) delete MZC[k]; }
function mzRain(c, V) {      /* rain seen from above falls AWAY from us (owner: "rain should descend away from viewer cause we are looking down"): each drop runs in toward the middle of the picture and shrinks as it falls, then lands */
  const D = MZ.drops || (MZ.drops = Array.from({ length: 220 }, () => ({ gx: (Math.random() - .5) * V.w * 1.1, gy: (Math.random() - .5) * V.h * 1.1, h: Math.random() }))), cx = V.w / 2, cy = V.top + V.h / 2, dt = Math.min(3, G.t - (MZ.rainT || G.t)); MZ.rainT = G.t;
  c.lineCap = 'round';
  for (const d of D) { d.h -= .022 * dt; if (d.h <= 0) { d.h = 1; d.gx = (Math.random() - .5) * V.w * 1.1; d.gy = (Math.random() - .5) * V.h * 1.1; continue; }
    const s0 = 1 / (1 - d.h * .82), s1 = 1 / (1 - Math.min(.99, d.h + .07) * .82), x0 = cx + d.gx * s0, y0 = cy + d.gy * s0, x1 = cx + d.gx * s1, y1 = cy + d.gy * s1;
    c.strokeStyle = `rgba(190,200,220,${(.08 + .26 * (1 - d.h)).toFixed(3)})`; c.lineWidth = .6 + 1.4 * d.h; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x0, y0); c.stroke(); }
}

function mzStart() { if (!MZ.map) { mzGen(); mzBuild(); mzSolve(); } const r = MZ.Si * MZ.PY; MZ.pos = [r + .5, -6.4]; MZ.path = [[r + .5, -2.5]]; MZ.ang = 0; MZ.spd = 0; MZ.cx = mzX(-6.4); MZ.cy = mzY(r + .5);      /* he comes in by the gate, the road behind him */  MZ.since = MZ.bestT = G.t; MZ.best = 0; MZ.h2 = false; MZ.out = false; MZ.edges = null; MZ.lampT = null; MZ.inn = false; if (MZ.camp) MZ.camp.seen = MZ.camp.open = MZ.camp.shut = MZ.camp.take = 0; MZ.walkF = 5.3; MZ.told = false; }
function mzSay(key, txt) { G.hint = key; words('', txt, 'cap hint'); document.body.classList.add('capped'); }
function mzView() { const TOPY = -OYD / DPR; return { w: VW, top: TOPY, h: VH - TOPY }; }
function mzTick() {
  if (!MZ.pos) return;
  if (!MZ.told && G.t - MZ.since > 50) { MZ.told = true; mzSay('mz', 'Touch where to go.'); }
  MZ.route.forEach((u, n) => { if (n > MZ.best && Math.hypot(MZ.pos[0] - (u[0] * MZ.PY + .5), MZ.pos[1] - (u[1] * MZ.PX + .5)) < 1.6) { MZ.best = n; MZ.bestT = G.t; MZ.h2 = false; clearHint('mz'); } });      /* how far along the way out he has come */
  if (!MZ.h2 && G.t - MZ.bestT > 1500) { MZ.h2 = true; }
  if (MZ.path.length) {      /* he walks at a man's pace (owner: "he moves a little unrealistically - too fast and jerky"): easing in and out, along a smoothed way, turning gradually, his steps by the ground covered */
    let left = 0, q = MZ.pos; for (const w of MZ.path) { left += Math.hypot(w[0] - q[0], w[1] - q[1]); q = w; }
    const vmax = G.lantern ? 1 / 64 : 1 / 78, want = Math.min(vmax, .004 + left * .02); MZ.spd += (want - MZ.spd) * .08;
    const [tr, tc] = MZ.path[0], dr = tr - MZ.pos[0], dc = tc - MZ.pos[1], d = Math.hypot(dr, dc), v = Math.min(MZ.spd, d);
    if (d > 1e-4) { const want2 = Math.atan2(dr, dc); let da = want2 - MZ.ang; da = Math.atan2(Math.sin(da), Math.cos(da)); MZ.ang += da * .16; }
    if (MZ.path.length > 1 && d < .45 && mzClear(MZ.pos, MZ.path[1])) { MZ.path.shift(); }      /* he rounds a corner instead of stepping onto it */
    else if (d <= MZ.spd) { MZ.pos = [tr, tc]; MZ.path.shift(); } else MZ.pos = [MZ.pos[0] + dr / d * v, MZ.pos[1] + dc / d * v];
    const was = MZ.walkF; MZ.walkF += v * MZ.Z * (19.2 / 58); if (Math.floor(MZ.walkF / 9.6) !== Math.floor(was / 9.6)) sfxPlay('step-gravel', 4, .2); }
  else { MZ.spd = 0; const h = (MZ.walkF / 9.6 % 1 + 1) % 1; if (Math.abs(h - .55) > .04) MZ.walkF += .16; }      /* standing: his arms and boots come on to the middle of the step and rest there */
  { const tx = mzX(MZ.pos[1]), ty = mzY(MZ.pos[0]); MZ.cx += (tx - MZ.cx) * .06; MZ.cy += (ty - MZ.cy) * .06; }      /* the view follows him, softly */
  if (MZ.pos[1] > -3.6) MZ.inn = true;
  if (!MZ.out && MZ.inn && MZ.pos[1] <= -5.2) mzLeave();      /* out by the gate he came in at */
}
function mzLeave(far) { if (G.lantern && !G.lantern.up) trickPack('lantern');      /* out to the road: by the gate, or straight from the camp once he has the lantern (build 899, owner: "when you get lattern you are transported outside gate (don't have to wander way back)") */
  if (MZ.out) return; MZ.out = true; clearHint('mz'); clearHint('lan');
  veil(() => { CS.yard = false; if (!SCN.length) streetUp(); CS.out = G.t; CS.hold = true; MZ.pos = null; mzPicsFree(); CS.og = CS.gates[far ? 1 : 0]; P.x = far ? CS.far : CS.after; if (far) { CS.gates[1].open = 1; G.neigh = G.nchose = G.alone = true; G.obst = G.pli = null; G.runZone = CS.ran = false; } CS.skip = true; P.face = 1; camSet(); P.stand = { t: QUIET[0] }; CS.fade = 1; G.state = 'wait'; CS.st = 'out'; CS.t0 = CS.t1 = G.t; CS.walk = true;      /* back on the road, further along (csTick brings him in, and he runs again) */  G.idle = 0; }, 420, 600); }
function mzW(sx, sy) { const V = mzView(); return [sx - V.w / 2 + MZ.cx, sy - (V.top + V.h / 2) + MZ.cy]; }      /* a point on the screen, in the yard */
function mzCells(from, to) {      /* the shortest way over the cells, from one to another (the way in counts) */
  const k = (r, c) => r * 1000 + c, prev = { [k(...from)]: null }, q = [from];
  while (q.length) { const [r, c] = q.shift(); if (r === to[0] && c === to[1]) break; for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const v = [r + a, c + b]; if (mzOpen(...v) && v[1] > -7 && !(k(...v) in prev)) { prev[k(...v)] = [r, c]; q.push(v); } } }
  if (!(k(...to) in prev)) return null; const p = []; for (let u = to; u; u = prev[k(...u)]) p.unshift(u); return p.slice(1); }
function mzClear(a, b) {      /* can he walk straight from a to b (his width kept clear of the stacks)? */
  const dr = b[0] - a[0], dc = b[1] - a[1], d = Math.hypot(dr, dc); if (d < 1e-3) return true; const n = Math.ceil(d * 5), pr = -dc / d * .32, pc = dr / d * .32;
  for (let i = 0; i <= n; i++) { const t = i / n, r = a[0] + dr * t, c = a[1] + dc * t; for (const o of [-1, 0, 1]) if (!mzOpen(Math.round(r + pr * o), Math.round(c + pc * o))) return false; } return true; }
function mzGoTo(cell) {      /* walk there by the shortest way, smoothed: straight wherever he can see straight */
  const from = [Math.round(MZ.pos[0]), Math.round(MZ.pos[1])], cells = mzCells(from, cell); if (!cells) return false;
  const out = []; let cur = MZ.pos, i = 0; while (i < cells.length) { let j = i; while (j + 1 < cells.length && mzClear(cur, cells[j + 1])) j++; out.push(cells[j]); cur = cells[j]; i = j + 1; }
  MZ.path = out; return true; }
function mzTouch(sx, sy) {      /* a touch on the ground: he walks to that spot, however far, by the way the lanes allow (owner: "I like being able to click on a spot on ground and he walks to that spot no matter how far") */
  if (!csYard() || !MZ.pos || MZ.out || G.state !== 'maze') return false;
  { const K = MZ.camp; if (K && K.open) { if (!K.shut && G.t - K.open > 40) { if (!G.lantern) { K.take = G.t; clearHint('lan'); giveLantern(K.lx, K.ly - mzView().top); MZ.bestT = G.t; MZ.h2 = false; } else if (!K.take || G.t - K.take > 100) mzLeave(true); } touched(); return true; }
    if (K && K.seen && Math.hypot(MZ.pos[0] - K.r, MZ.pos[1] - K.c) < 1.6) { const [wx, wy] = mzW(sx, sy); if (Math.abs(wx - K.x + 20) < 70 && Math.abs(wy - K.y) < 50) { K.open = G.t; K.shut = 0; touched(); return true; } } }
  const [wx, wy] = mzW(sx, sy); let t = [Math.round(wy / MZ.Z - .5), Math.round(wx / MZ.Z - .5)];
  if (!mzOpen(...t)) { let best = null, bd = 1e9; for (let dr = -3; dr <= 3; dr++) for (let dc = -3; dc <= 3; dc++) { const v = [t[0] + dr, t[1] + dc], dd = dr * dr + dc * dc; if (mzOpen(...v) && dd < bd) { bd = dd; best = v; } } t = best; }      /* a touch on a stack: the open ground nearest it */
  if (t && t[1] >= MZ.W - 1 && (t[0] === MZ.Ei * MZ.PY || t[0] === MZ.Ei * MZ.PY + 1)) t = [t[0], MZ.W];      /* a touch by the camp takes him right up to it */
  if (!t || !mzGoTo(t)) pkSnd('knock');
  touched(); return true;
}
function mzTest() { if (!CS.skip && CS.atPile && !CS.st && !CS.tried) { if (CS.gates[0].open >= 1) CS.tried = true; if (!CS.push || CS.tried) csFence(); } if (csYard() && MZ.pos && !MZ.out) { const K = MZ.camp; if (K.open) { if (!K.shut && G.t - K.open > 60 && !K.take) mzTouch(VW / 2, VH / 2); } else if (!MZ.path.length) mzGoTo(G.lantern ? [MZ.Si * MZ.PY, -6] : [MZ.Ei * MZ.PY, MZ.W]); } }      /* the playtests: in at the gate once (CS.skip: walk by), to the camp, the lantern, and out again */
// one container seen end on: its doors, the four locking bars, the rails and corner castings
// WHAT IS SEEN THROUGH THE GATE (build 892, owner: "the background to the gate should match what it looks like when he goes in gate"): the yard he comes into, at its true size and in the same
// perspective as the street: on the left of the way in the big blue-grey loader with its yellow arm, on the right the stacks, their ends along the lane in the yard's own order of colours (blue, red,
// yellow, teal, green, purple), and a stack across the far end. (assets/gate-yard.webp, sources/street-close/build.py). In place of the open rail yard seen there before.
const GY_AT = { sblue: [2, 0, 470, 200], steal: [476, 0, 470, 200], eblue: [2, 206, 190, 200], ered: [196, 206, 190, 200], eyellow: [390, 206, 190, 200], eteal: [584, 206, 190, 200], egreen: [778, 206, 190, 200], epurple: [972, 206, 190, 200] };
function sceneLit2(im) { return [0, 1].map(i => { const c = mk(im.width, im.height), q = c.getContext('2d'); q.drawImage(im, 0, 0); sceneLit(q, im, i, im.width, im.height); return c; }); }
function gateYard(cam, GT) {
  if (!CT.gate) return; const c = ctx, a0 = (GT.L - gv()) / .88 + gv(), a1 = (GT.R - gv()) / .88 + gv(), X = (a, z) => gx(a, z, cam), H = 195, D = 183, Z1 = 1190, AR = a1 + 34, WD = 458, E0 = 6; if (X(AR + WD, Z1) < -20 || X(a0 - 760, Z1) > VW + 20) return;
  const mist = z => clamp((z - 900) / 2300), wmAt = x => warm(clamp(x / VW)), put = (n, u0, u1, x, y, w, h) => { const [sx, sy, sw, sh] = GY_AT[n], q = wmAt(x + w / 2), ga = c.globalAlpha; c.drawImage(CT.gate[0], sx + u0 * sw, sy, Math.max(.5, (u1 - u0) * sw), sh, x, y, w, h); if (q > .01) { c.globalAlpha = ga * q; c.drawImage(CT.gate[1], sx + u0 * sw, sy, Math.max(.5, (u1 - u0) * sw), sh, x, y, w, h); c.globalAlpha = ga; } },
    veilQ = (P, z) => { const x = P.reduce((t, q) => t + q[0], 0) / P.length; c.fillStyle = css(mix(PAL.hazeC, PAL.hazeW, wmAt(x)), .12 + .62 * mist(z)); c.beginPath(); P.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.fill(); };
  c.save();
  { const k = mix(portCol(.7, VW / 2, 0), [18, 22, 32], .5), y0 = gy(2560), y1 = gy(1024), N = 24; for (let i = 0; i < N; i++) { const y = y0 + (y1 - y0) * i / N, z = GD * GE / (y - GY + GE), al = .1 + .6 * i / N, l = X(a0 - 1150, z), r = X(AR + WD + 500, z), g = c.createLinearGradient(l, 0, r, 0); g.addColorStop(0, css(k, 0)); g.addColorStop(.25, css(k, al)); g.addColorStop(.75, css(k, al)); g.addColorStop(1, css(k, 0)); c.fillStyle = g; c.fillRect(l, y, r - l, (y1 - y0) / N + .3); } }      /* the wet lane */
  { const z = 2560, s = GD / z; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const x = X(a0 - 330 + i * WD, z), y = gy(z, (j + 1) * H); put((i + j) % 2 ? 'steal' : 'sblue', 0, 1, x, y, WD * s, H * s); } const x = X(a0 - 330, z); veilQ([[x, gy(z, 2 * H)], [x + 2 * WD * s, gy(z, 2 * H)], [x + 2 * WD * s, gy(z)], [x, gy(z)]], z);
    /* THE LIGHT ROUND THE CORNER (build 934, owner: "light at foot of opening gate (into container yeard) looks nto right"): the old light had been painted for the short lane that stood here before, and hung over this one with a hard top and nothing it came from (do not bring back). Now it is a lamp never seen, past the end of the near row on the right: it warms the end stack's face, strongest at that corner, lies on the wet ground before it, and is mirrored toward the gate, broken by the wet; the row and the loader stand in front of it */
    const on = !GT.out && CS.st === 'enter' ? 1 - CS.fade : 0, L = (G.lantern ? 0 : smooth(.12, 1, GT.open)) * (.86 + .14 * on) * (.97 + .03 * Math.sin(G.t / 41)); GT.on = L; if (L > .01) { const zc = Z1 + E0 * (D + 14) - 14, xc = X(AR, zc) + 6, yf = gy(z), blob = (bx, by, rx, ry, a, C = '255,178,98') => { c.save(); c.translate(bx, by); c.scale(rx, ry); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${C},${(a * L).toFixed(3)})`); g.addColorStop(.3, `rgba(${C},${(a * L * .58).toFixed(3)})`); g.addColorStop(.65, `rgba(${C},${(a * L * .16).toFixed(3)})`); g.addColorStop(1, `rgba(${C},0)`); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); };
      c.save(); c.globalCompositeOperation = 'lighter'; c.save(); c.beginPath(); c.rect(x, gy(z, 2 * H), 2 * WD * s, 2 * H * s); c.clip(); blob(xc, gy(z, .5 * H), 215, 100, .72); c.restore();
      c.save(); c.beginPath(); c.rect(x - 60, yf, 2 * WD * s + 200, 200); c.clip(); blob(xc - 10, yf + 3, 215, 17, .7); blob(xc - 48, yf, 78, gy(1060) - yf, .4);
      for (let i = 0; i < 11; i++) { const u = (i + .5) / 11, y = lerp(yf + 6, gy(1120), u * u * .4 + u * .6), r = 16 + 20 * u; blob(xc - 46 + Math.sin(i * 2.3) * 16 + Math.sin(G.t / 37 + i * 1.9) * 1.2, y, r, 1.1 + 1.5 * u, .34 * (1 - u * .72), '255,196,124'); } c.restore(); c.restore(); } }      /* across the far end */
  { const E = GT.out ? ['ered', 'egreen', 'eteal', 'eblue', 'epurple', 'eyellow'] : ['eblue', 'ered', 'eyellow', 'eteal', 'egreen', 'epurple'], N = 5, tall = i => GT.out ? 1 : 2;      /* the far gate (build 1134): another corner of the yard, so it is not taken for the first: one box high, no loader */ for (let i = E.length - 1; i >= 0; i--) { const z = Z1 + i * (D + 14); if (X(AR, z) <= X(AR, z + D) + .4) continue;      /* seen only while the lane lies right of the middle of the picture: its side turns away after */
      for (let j = 0; j < tall(i); j++) for (let q = 0; q < N; q++) { const za = z + D * q / N, zb = z + D * (q + 1) / N, xa = X(AR, za), xb = X(AR, zb), y0 = gy((za + zb) / 2, (j + 1) * H), y1 = gy((za + zb) / 2, j * H); put(E[(i + j * 2) % 6], 1 - (q + 1) / N, 1 - q / N, Math.min(xa, xb), y0, Math.abs(xa - xb) + .5, y1 - y0); }
      veilQ([[X(AR, z), gy(z, tall(i) * H)], [X(AR, z + D), gy(z + D, tall(i) * H)], [X(AR, z + D), gy(z + D)], [X(AR, z), gy(z)]], z - 40); } }
  { const s = GD / Z1, x = X(AR, Z1), hi = GT.out ? 1 : 2; for (let j = 0; j < hi; j++) put(j || GT.out ? 'steal' : 'sblue', 0, 1, x, gy(Z1, (j + 1) * H), WD * s, H * s); veilQ([[x, gy(Z1, hi * H)], [x + WD * s, gy(Z1, hi * H)], [x + WD * s, gy(Z1)], [x, gy(Z1)]], Z1 + 420); c.fillStyle = 'rgba(6,8,14,.4)'; c.fillRect(x, gy(Z1) - 2, WD * s, 4); }      /* the near stack, its long side to us */
  if (!GT.out) { const z = 1400, x = X(a0 - 640, z), wm = wmAt(x + 150); ld3Draw(c, a0 - 40 - 8 * 75, z, cam, wm, mix(PAL.hazeC, PAL.hazeW, wm), .2); }      /* the loader, a true model (loader3d.js) */
  c.restore(); }
/* (the gate's own baked picture and light, builds 700 to 933, are gone: nothing stands behind the gate but the yard itself, gateYard, which has its own light; two hidden canvases, 9 MB, with them) */
function csGate(cam) { if (levelNo() !== 1 || CS.yard) return; for (const q of CS.gates) csGate1(cam, q); }
function csGate1(cam, GT) {      /* over the fence: the leaf ajar, swung in, a faint veil of mesh; the thread of light out over the threshold; the same warm light behind the fence for a moment where he comes back to the road */
  if (levelNo() !== 1 || CS.yard) return; const c = ctx, p = .88, x = GT.L - cam * p, xr = GT.R - cam * p, base = HORIZON + 140 * p, h = LANE_H * p;
  if (x < -260 || x > VW + 160) return; const col = portCol(.82, VW / 2, 0), dk = mix(col, [8, 11, 18], .26), lt = mix(col, [190, 200, 214], .22), a = x + 25, b = xr - 21, H = 178, top = base - H, fy = base - h;      /* THE WORKERS' GATE (owner, Dec 22 2026: "Realistic gate for shipyard workers"): a walk-through gate as at a real terminal, wide enough for one man and taller than he is: a frame of steel tube set in the fence, a chain-link door standing in, a badge reader on its post, two faded safety signs. a, b: its two posts */
  const bar = (X, Y, w, hh, q = dk) => { c.fillStyle = css(q); c.fillRect(X, Y, w, hh); };
  if (!ptGate(c, GT, x, xr, a, b, base, cam, p)) {
  for (const [u, v] of [[x - 1, a], [b, xr + 1]]) { c.fillStyle = css(col, .16); c.fillRect(u, fy, v - u, h); c.fillStyle = css(col, .9); c.fillRect(u, fy, v - u, 2); }      /* the fence made good to its posts */
  { const T0 = 1.309 * GT.open, k = 757 / (757 + 93.2 * Math.sin(T0)), mx = (GT.L + GT.R) / 2 - cam * p, e = T0 < .02 ? a + 1 : mx + ((b - mx) / .88 - 93.2 * Math.cos(T0)) * .88 * k, P = Y => HORIZON + (Y - HORIZON) * k, y0 = top + 9, y1 = base - 5, ym = base - 62, L = (Y, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(b, Y); c.lineTo(e, P(Y)); c.stroke(); };      /* the door, swung in till it stands nearly along the lane, so its lines fall in with the lane's (owner: "Perspective on door is slightly off-draw lines?": at two-thirds open they met the horizon far to the left of it); k and e go together: a door as wide as the gap, turned 75 degrees, seen from about 9 m */
    c.fillStyle = css(col, .2); c.beginPath(); c.moveTo(b, y0); c.lineTo(e, P(y0)); c.lineTo(e, P(y1)); c.lineTo(b, y1); c.closePath(); c.fill();
    c.save(); c.clip(); c.strokeStyle = css(dk, .3); c.lineWidth = .7; c.beginPath(); { const st = Math.max(3.4, (b - e) / 12), sl = Math.min(130, 50 * st / 3.4); for (let u = -sl - 4; u < b - e + 4; u += st) { c.moveTo(e + u, y1 + 4); c.lineTo(e + u + sl, y0 - 4); } } c.stroke(); c.restore();      /* its wire, seen slanting one way only */
    c.fillStyle = css(dk, .82); c.beginPath(); c.moveTo(b, y1 - 17); c.lineTo(e, P(y1 - 17)); c.lineTo(e, P(y1)); c.lineTo(b, y1); c.closePath(); c.fill();      /* the kick plate */
    c.strokeStyle = css(dk); L(y0, 3); L(y1, 3); L(ym, 2); bar(e - 1.6, P(y0) - 1.5, 3.2, P(y1) - P(y0) + 3); bar(e - 2.4, P(ym) - 10, 6, 19, mix(dk, [8, 11, 18], .4)); bar(e - 1.2, P(ym) - 3, 3, 1.5, lt);      /* the latch box and its handle */
    for (const Y of [y0 + 14, y1 - 26]) bar(b - 4, Y, 6, 7); }      /* its hinges */
  for (const X of [a - 5, b]) { bar(X, top, 5, H + 2); bar(X + 1, top + 4, 1, H - 6, lt); bar(X - 3, base - 2, 11, 5, mix(dk, [8, 11, 18], .3)); }      /* the posts, a foot plate under each */
  bar(a - 5, top, b - a + 10, 4.6); bar(a - 5, top, b - a + 10, 1, lt);      /* the head of the frame, square to the posts */
  { const q = css(mix(col, [0, 0, 0], .28), .42); c.strokeStyle = q; c.lineWidth = .8; c.beginPath(); for (let i = 1; i <= 3; i++) { const Y = top - 1 - i * 5; c.moveTo(a - 5 + i, Y); c.quadraticCurveTo((a + b) / 2, Y + 1.6, b + 4 + i, Y); for (let X = a + 4 + i * 4; X < b; X += 17) { c.moveTo(X, Y + 1); c.lineTo(X + 1.2, Y - .8); } } c.stroke(); c.strokeStyle = css(dk, .8); c.lineWidth = 1.6; c.beginPath(); for (const X of [a - 3, b + 2]) { c.moveTo(X, top); c.lineTo(X + 3, top - 17); } c.stroke(); }      /* the barbed wire carried over it, as along the fence */
  }
  if (!pt(c, 'reader', x + 7, base + 4, 1)) { const X = x + 7, y = base + 4; bar(X - 1.6, y - 70, 3.4, 70); bar(X - 5, y - 1, 10, 3); bar(X - 6, y - 88, 12, 19, mix(dk, [8, 11, 18], .25)); bar(X - 8, y - 91, 16, 3.4); bar(X - 3.6, y - 84, 7.2, 5, mix(col, [120, 140, 160], .35)); }      /* the badge reader, dead, under its little hood */
  if (CT.pr) { pt(c, 'sign0', xr + 24, base - 54, 1); pt(c, 'sign1', xr + 56, base - 58, 1); } else { const sg = (X, Y, w, hh, q) => { bar(X, Y, w, hh, mix(col, q, .3)); bar(X, Y + hh - 1.4, w, 1.4, mix(col, q, .2)); }, X = xr + 24, Y = base - 86; sg(X, Y, 25, 32, [206, 208, 204]); bar(X, Y, 25, 8, mix(col, [196, 158, 72], .4)); c.fillStyle = css(mix(col, [60, 98, 150], .38)); c.beginPath(); c.arc(X + 12.5, Y + 19, 6.4, 0, 7); c.fill(); c.fillStyle = css(mix(col, [214, 216, 212], .42)); c.beginPath(); c.arc(X + 12.5, Y + 20.4, 3.7, Math.PI, 0); c.fill(); c.fillRect(X + 7.6, Y + 20.2, 9.8, 1.3); for (const t of [27.4, 29.4]) bar(X + 4, Y + t, t < 28 ? 17 : 12, .9, mix(col, [40, 44, 52], .5));      /* "hard hats": a white helmet on a blue disc, a yellow head to the board */
    sg(X + 32, Y + 3, 19, 25, [206, 208, 204]); for (let i = 0; i < 5; i++) bar(X + 35, Y + 8 + i * 3.6, 13 - (i * 5) % 6, 1, mix(col, [40, 44, 52], .45)); }      /* the terminal's rules, too worn to read */
  pkBox(GT.out ? 'csout' : 'csfence', GT.out ? 'rattle' : 'csfence', x - 6, base - 198, xr + 8, base + 16, { par: p, pri: !GT.out && CS.atPile });
}
// HIM GOING IN (owner, Dec 22 2026: "Can have a generated animation of him turning and walking in"): assets/pilgrim-in.pack (sources/walk-in): he turns his back
// to us (29 pictures, half a picture a tick, a second), then walks away, a step of each boot by turns. How small he grows is worked out, not guessed: from
// about 8 m off he walks at a metre a second, his feet on the ground that runs up to the horizon, his way running to the lane's own point.
const CSO = 15;      /* where in his turn (PTN, played last to first) he faces us */
const CSI = { turn: 58, off: 10, meta: TCOL ? { ax: 120, ground: 300, s: 1 } : { ax: 120, ground: 300 } };
function csIn(cam) {      /* drawn where he is drawn (index.html) */
  const I = CS.in, pk = I && rxPack('pilgrim-in' + TCOL); if (!pk || CS.yard) return; const w = Math.max(0, I.t - CSI.turn), n = w ? Math.min(pk.length - 1, 29 + Math.floor(w * .5)) : Math.min(28, Math.floor(I.t * .5)), k = 1 / (1 + .0023 * w), m = (CS.L + CS.R) / 2 - cam * .88;
  const x0 = P.x - cam, x1 = m + (-12 - CSI.off * I.f) * k, u = smooth(0, 60, w), x = lerp(x0, x1, u), y = HORIZON + 140 * k, a = 1, c = ctx; if (a <= 0) return;
  csFoot(x + CSI.off * I.f * (.4 + .6 * smooth(0, 16, I.t)) * k, y + 8 * k, k);
  const np = NO_PATCH; NO_PATCH = true; drawFrame(pk[n], CSI.meta, x, y + 1 - 9 * (1 - k), I.f, a, CHR_K * k); NO_PATCH = np; }      /* (his own shadow, above, under his boots) */
function csFoot(x, y, k) { const c = ctx, g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(6,8,14,.6)'); g.addColorStop(.55, 'rgba(6,8,14,.32)'); g.addColorStop(1, 'rgba(6,8,14,0)'); c.save(); c.translate(x, y); c.scale(36 * k, 6 * k); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }      /* his soft shadow, under his boots */
function csSink() { return CS.st === 'out' && P.turnV ? 3.5 * (1 - smooth(CSO, CSO + 7, P.turnV.t)) : 0; }      /* the turn's front-facing pictures stand 3 px higher than the walk's last one: he must not hop */
function csOut(cam) {      /* AND COMING OUT (owner, Dec 23 2026: "Now animate him walking out of the yard"): assets/pilgrim-out.pack, from the same clip, seen from the front: out through the gate toward us, growing as he comes, to a stand on the road; then he turns to the way on (CSO) */
  if (CS.st === 'out' && !CS.walk) csFoot(P.x - cam - 2, P.y + 8, 1);
  const pk = CS.st === 'out' && CS.walk ? rxPack('pilgrim-out' + TCOL) : null; if (!pk) return; const t = G.t - CS.t0, n = Math.min(pk.length - 1, Math.floor(t * .5)), end = 2 * pk.length - 14, u = Math.min(1, t / end), W = end * (1 - u - .06 * Math.sin(Math.PI * u) * u), k = 1 / (1 + .0021 * Math.max(0, W)), m = (CS.og.L + CS.og.R) / 2 - cam * .88, x = m + (P.x - cam - 3 - m) * k, y = HORIZON + 140 * k;
  csFoot(x, y + 8 * k, k); const np = NO_PATCH; NO_PATCH = true; drawFrame(pk[n], CSI.meta, x, y + 1 - 9 * (1 - k), 1, 1, CHR_K * k); NO_PATCH = np; }
const MZ_TINT = [null, [240, 222, 214], [216, 224, 242], [222, 236, 218], [240, 234, 214], [230, 222, 240]];      /* tints laid over a painted roof to give it a new colour */
const MZ_GREY = .2;      /* on top of the colour already held back in the paintings (cut-*.py) */
function mzRoof(c, x, y, w, h, col, k, ri, ti) {      /* one container seen from straight above: its shadow by the stack's height, the roof, ribs across, rails */
  const along = w >= h, sh = 4 + k * 6;
  if (!MZ_NOSH) { c.fillStyle = 'rgba(2,3,6,.28)'; c.fillRect(x + sh * .5, y + sh * .7, w, h); c.fillStyle = 'rgba(2,3,6,.22)'; c.fillRect(x + sh, y + sh * 1.3, w, h); }
  c.fillStyle = css(col); c.fillRect(x, y, w, h);
  const dk = mix(col, [0, 0, 0], .3), lt = mix(col, [200, 210, 225], .14); c.fillStyle = css(dk, .32);
  if (along) for (let u = x + 3; u < x + w - 2; u += 3.4) c.fillRect(u, y + 2, .9, h - 4); else for (let v = y + 3; v < y + h - 2; v += 3.4) c.fillRect(x + 2, v, w - 4, .9);      /* the ribs, one way only */
  c.fillStyle = css(dk, .8); c.fillRect(x, y, w, 1.6); c.fillRect(x, y + h - 1.6, w, 1.6); c.fillRect(x, y, 1.6, h); c.fillRect(x + w - 1.6, y, 1.6, h);
  c.fillStyle = css(lt, .18); if (along) c.fillRect(x + 2, y + h * .2, w - 4, h * .14); else c.fillRect(x + w * .2, y + 2, w * .14, h - 4);      /* a wet sheen along it */
  const forty = Math.max(w, h) / Math.min(w, h) > 3.6, R = forty && MZP.roofs40 && MZP.roofs40.naturalWidth ? MZP.roofs40 : MZP.roofs; if (R && R.complete && R.naturalWidth) {      /* a 40-foot box wears a 40-foot roof */      /* the painted roof over it (owner: "Can we get like 10 varieties of top of container"; one 15-cent sheet, cut-roofs.py): one of eleven, by its place */
    const n = R.naturalHeight / 160, i = ri != null ? ((ri % n) + n) % n : Math.floor(portHash(x * .37 + y * .11) * n), RW = R.naturalWidth; c.save(); c.translate(x + w / 2, y + h / 2); if (!along) c.rotate(Math.PI / 2); const L = along ? w : h, S = along ? h : w;
    c.drawImage(R, 0, i * 160, RW, 160, -L / 2, -S / 2, L, S); const T = ti != null ? MZ_TINT[((ti % MZ_TINT.length) + MZ_TINT.length) % MZ_TINT.length] : null; if (T) { c.globalCompositeOperation = 'multiply'; c.fillStyle = css(T); c.fillRect(-L / 2, -S / 2, L, S); c.globalCompositeOperation = 'source-over'; }
    c.fillStyle = `rgba(4,6,10,${(.2 - k * .045).toFixed(3)})`; c.fillRect(-L / 2, -S / 2, L, S); c.restore(); }      /* lower stacks a little darker */
}
// VOLUME AND LIGHT FROM ABOVE (owner, Dec 21 2026: "heights on stacks - good idea - make thing have some volume that the perspective shifts as we
// move - think of a two touching parallelograms one for each perspective face and the two dark parallelograms for shadows merged together to make
// one shadow"; and "less like looking down at toys"): the camera hangs MZ_CAM above the middle of the picture; a stack of k boxes (a box 2.59 m
// = MZ_TIER) has its top drawn where it truly falls, a little out from the middle and a little larger, and the two walls that face the camera
// drawn between the top and the foot (two touching parallelograms, each box's seam marked); as the view follows him, the stacks lean and shift.
// One floodlight still works on its tower (the power is patchy, as in the street); every stack casts its shadow away from it, and all the
// shadows are laid down as ONE shape, so where they meet they merge, darker near the light and fading with distance.
const MZ_CAM = 1400, MZ_TIER = 95, MZ_HL = 300, MZ_SH = 1900;      /* build 754 (owner: "they should feel much taller and should extend past any light poles if they are stacked four deep"): the camera 43 m up, so heights lean more; a box the tall 2.9 m kind; the lamp poles 9 m, under a stack of four (real yards' masts stand 30 m and more: the owner's choice); MZ_SH the height the shadows are cast from, high, so they stay short */
let MZ_NOSH = false;
function mzProj(x, y, h) { const s = MZ_CAM / (MZ_CAM - h); return [MZ.cx + (x - MZ.cx) * s, MZ.cy + (y - MZ.cy) * s]; }
function mzAvg(im) { const n = im.naturalHeight / 160, cv = document.createElement('canvas'); cv.width = 8; cv.height = n; const g = cv.getContext('2d'); g.drawImage(im, 0, 0, 8, n); const d = g.getImageData(0, 0, 8, n).data, out = [];
  for (let i = 0; i < n; i++) { let r = 0, gg = 0, b = 0; for (let x = 0; x < 8; x++) { const o = (i * 8 + x) * 4; r += d[o]; gg += d[o + 1]; b += d[o + 2]; } out.push([r / 8, gg / 8, b / 8]); } return out; }
function mzWallCol(b) {      /* a wall the colour of its own roof, darker */
  const forty = Math.max(b.w, b.h) / Math.min(b.w, b.h) > 3.6, R = forty ? MZP.roofs40 : MZP.roofs; let col = b.col;
  if (R && R.naturalWidth) { R.avg = R.avg || mzAvg(R); const n = R.avg.length; col = R.avg[((b.ri % n) + n) % n]; const T = MZ_TINT[((b.ti % MZ_TINT.length) + MZ_TINT.length) % MZ_TINT.length]; if (T) col = col.map((v, j) => v * T[j] / 255); }
  return col; }
function mzBox(c, b) {      /* a stack with its height: the two walls toward the camera, then its top where it truly falls */
  const H = b.k * MZ_TIER, x0 = b.x, y0 = b.y, x1 = b.x + b.w, y1 = b.y + b.h, [X0, Y0] = mzProj(x0, y0, H), [X1, Y1] = mzProj(x1, y1, H), col = mzWallCol(b);
  const quad = (pts, f) => { c.fillStyle = css(mix(col, [4, 5, 8], f)); c.beginPath(); c.moveTo(...pts[0]); for (const q of pts.slice(1)) c.lineTo(...q); c.closePath(); c.fill(); };
  const seams = (ax, ay, bx, by, side) => { c.strokeStyle = 'rgba(4,5,8,.45)'; c.lineWidth = 1; c.beginPath(); for (let j = 1; j < b.k; j++) { const [p0x, p0y] = mzProj(ax, ay, j * MZ_TIER), [p1x, p1y] = mzProj(bx, by, j * MZ_TIER); c.moveTo(p0x, p0y); c.lineTo(p1x, p1y); } c.stroke(); };
  if (X1 < x1 - .5) { quad([[X1, Y0], [x1, y0], [x1, y1], [X1, Y1]], .52); seams(x1, y0, x1, y1); }      /* the right wall (the stack left of the middle) */
  if (X0 > x0 + .5) { quad([[x0, y0], [X0, Y0], [X0, Y1], [x0, y1]], .52); seams(x0, y0, x0, y1); }      /* the left wall */
  if (Y1 < y1 - .5) { quad([[X0, Y1], [X1, Y1], [x1, y1], [x0, y1]], .38); seams(x0, y1, x1, y1); }      /* the near wall */
  if (Y0 > y0 + .5) { quad([[x0, y0], [x1, y0], [X1, Y0], [X0, Y0]], .38); seams(x0, y0, x1, y0); }      /* the far wall */
  MZ_NOSH = true; mzRoof(c, X0, Y0, X1 - X0, Y1 - Y0, b.col, b.k, b.ri, b.ti); MZ_NOSH = false;
  if (b.reefer) { c.fillStyle = 'rgba(20,24,30,.45)'; c.fillRect(X0 + 3, Y0 + 3, X1 - X0 - 6, 14); }
}
// EVERYTHING IN THE YARD HAS HEIGHT (build 738, owner: "the base of one 3D object overlaps the top of the other"; "the vehicles, they are still
// flat"; the crane "so low resolution"). mzOrder: one drawing order for all, by which thing stands between the camera and the other. mzCar: a
// vehicle is its painted top cut into parts (cab, bonnet, box), each lifted to its own height in metres, its sides filled in by slices of its own
// outline, dark glass in the upper sides. mzCrane: legs, wheels, girders, trolley, cables and spreader as solid parts, so it is sharp at any size.
const MZ_M = 40;      /* game units in a metre of a vehicle's height (32.8 is true; a fifth more, so their sides show) */
const MZ_CAR = {      /* [left, top, right, bottom of the part in the picture (0 to 1), its foot and its top in metres, 1 if it has windows] */
  tr20green: [[0, .06, .2, .94, .5, 2.9, 1], [.385, 0, 1, 1, 1, 3.7]], tank: [[0, .06, .2, .94, .5, 2.9, 1], [.39, 0, 1, 1, 1, 3.5]],
  tr40blue: [[0, .06, .125, .94, .5, 2.9, 1], [.245, 0, 1, 1, 1, 3.7]], tr40orange: [[0, .06, .125, .94, .5, 2.9, 1], [.245, 0, 1, 1, 1, 3.7]],
  tractor: [[0, .08, .51, .92, .5, 2.9, 1]],
  van: [[0, .1, .12, .9, .4, 1.2], [.12, .08, .25, .92, .4, 1.8, 1], [.25, .06, 1, .94, .4, 2.4, 1]],
  pickup: [[0, .05, .5, .95, .4, 1.2], [.8, .08, 1, .92, .4, 1.1], [.5, .08, .7, .92, .4, 1.85, 1], [.7, .1, .8, .9, .4, 1.5, 1]],
  pickup2: [[.48, .05, 1, .95, .4, 1.2], [0, .08, .2, .92, .4, 1.1], [.32, .08, .48, .92, .4, 1.85, 1], [.2, .1, .32, .9, .4, 1.5, 1]],
  office: [[0, .04, 1, .96, 0, 2.8, 1]], hut: [[0, 0, 1, 1, 0, 2.6, 1]],
  bowser: [[0, .2, .17, .8, .4, 1.4], [.17, .15, .34, .85, .4, 2.2, 1], [.4, .1, 1, .9, .6, 2.3]], sweeper: [[0, .1, .53, .9, .4, 2.2], [.55, .1, .87, .9, .4, 2.3, 1]],
  fork: [[0, .05, .2, .95, .2, 1.3], [.2, .05, .56, .95, .2, 1.2], [.18, .1, .55, .9, 1.9, 2.1], [.58, .02, .68, .98, .2, 2.3]],
  handler: [[0, .12, .84, .88, .4, 1.7], [.27, .33, .5, .67, 1.7, 3, 1], [.85, 0, 1, 1, 2.2, 2.7]],
  stacker: [[0, .08, .77, .92, .5, 2, 0], [.08, .33, .95, .67, 2.6, 3.4], [.84, 0, 1, 1, 2.8, 3.2]],
  pallets: [[0, 0, 1, 1, 0, .8]], reel: [[0, 0, 1, 1, 0, 1.1]], drums: [[0, 0, 1, 1, 0, .9]], tyres: [[0, 0, 1, 1, 0, .5]] };
const MZ_BASE = { office: 0, hut: 0, pallets: 0, reel: 0, drums: 0, tyres: 0, fork: .4, pickup: .4, pickup2: .4, van: .4, sweeper: .4, bowser: .5 };      /* the height the rest of the picture lies at (chassis, bed): 1 m unless given */
function mzCarParts(n, im) {      /* once: each part's outline in its own dark colour, and one in dark glass, at half size */
  const W = im.naturalWidth, H = im.naturalHeight, w = Math.ceil(W / 2), h = Math.ceil(H / 2);
  const cut = (r, col) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.save(); g.beginPath(); g.rect(r[0] * w, r[1] * h, (r[2] - r[0]) * w, (r[3] - r[1]) * h); g.clip(); g.drawImage(im, 0, 0, w, h); g.restore(); g.globalCompositeOperation = 'source-in'; g.fillStyle = css(col); g.fillRect(0, 0, w, h); return cv; };
  const avg = r => { const cv = document.createElement('canvas'); cv.width = cv.height = 8; const g = cv.getContext('2d'); g.drawImage(im, r[0] * W, r[1] * H, (r[2] - r[0]) * W, (r[3] - r[1]) * H, 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data; let R = 0, G2 = 0, B = 0, A = 0; for (let i = 0; i < 256; i += 4) { const a = d[i + 3]; R += d[i] * a; G2 += d[i + 1] * a; B += d[i + 2] * a; A += a; } return A ? [R / A, G2 / A, B / A] : [60, 60, 64]; };
  im.under = cut([0, .03, 1, .97], [18, 19, 23]);
  im.parts = (MZ_CAR[n] || []).map(r => ({ r, side: cut(r, mix(avg(r), [4, 5, 8], .3)), glass: r[6] ? cut(r, [20, 25, 33]) : null })); }
function mzCar(c, n, x, y, ang, s = 1) {
  const im = MZP[n]; if (!im || !im.complete || !im.naturalWidth) return; { const V = mzView(), m = im.naturalWidth / 4 * s * 1.1; if (Math.abs(x - MZ.cx) - m > V.w / 2 || Math.abs(y - MZ.cy) - m > V.h / 2) return; } if (!im.parts) mzCarParts(n, im);
  const W = im.naturalWidth / 2 * s, H = im.naturalHeight / 2 * s, d = Math.hypot(x - MZ.cx, y - MZ.cy) + W / 2, base = MZ_BASE[n] != null ? MZ_BASE[n] : 1;
  const lay = (pic, hm, r) => { const k = MZ_CAM / (MZ_CAM - hm * MZ_M * s), [px, py] = mzProj(x, y, hm * MZ_M * s); c.save(); c.translate(px, py); c.rotate(ang); c.scale(k, k); if (r) { const iw = pic.naturalWidth || pic.width, ih = pic.naturalHeight || pic.height; c.drawImage(pic, r[0] * iw, r[1] * ih, (r[2] - r[0]) * iw, (r[3] - r[1]) * ih, (r[0] - .5) * W, (r[1] - .5) * H, (r[2] - r[0]) * W, (r[3] - r[1]) * H); } else c.drawImage(pic, -W / 2, -H / 2, W, H); c.restore(); };
  const steps = (a, b) => Math.max(1, Math.min(26, Math.ceil(d * (b - a) * MZ_M * s / MZ_CAM / 1.5)));      /* slices about a unit apart on the screen, so a side is solid */
  if (base) { const N = Math.min(4, steps(0, base)); for (let i = 0; i < N; i++) lay(im.under, base * i / N); lay(im, base); }
  const S = []; for (const p of im.parts) { const [, , , , a, b, gl] = p.r, N = steps(a, b); for (let i = 0; i < N; i++) { const t = i / N; S.push([a + (b - a) * t, gl && t > .56 && t < .88 ? p.glass : p.side, p.r]); } S.push([b, im, p.r]); }
  S.sort((p, q) => p[0] - q[0]); for (const [h, pic, r] of S) lay(pic, h, r); }      /* from the ground up: a higher slice is always nearer the camera */
function mzFoot(n, x, y, ang, s = 1) {      /* the ground a vehicle covers: its corners */
  const im = MZP[n], w = (im && im.naturalWidth || 200) / 4 * s * .95, h = (im && im.naturalHeight || 100) / 4 * s * (n === 'van' ? .74 : .84), ca = Math.cos(ang), sa = Math.sin(ang); return [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => [x + a * ca - b * sa, y + a * sa + b * ca]); }
function mzItem(P, draw) { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), draw }; }
function mzOrder(L) {      /* who is drawn first: of two things standing apart, the one on the camera's side of the gap can cover the other, never the other way; with no gap to tell by, the farther first */
  const cx = MZ.cx, cy = MZ.cy, n = L.length; for (const a of L) { const dx = Math.max(a.x0 - cx, 0, cx - a.x1), dy = Math.max(a.y0 - cy, 0, cy - a.y1); a.d = Math.hypot(dx, dy); a.wait = 0; a.then = []; a.done = false; }
  const near = (a0, a1, b0, b1, m) => a1 <= b0 + 1 ? (m <= a1 ? 1 : m >= b0 ? -1 : 0) : b1 <= a0 + 1 ? (m <= b1 ? -1 : m >= a0 ? 1 : 0) : null;      /* 1: a is on the camera's side; 0: the camera is over the gap, neither covers; null: no gap this way */
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = L[i], b = L[j], u = near(a.x0, a.x1, b.x0, b.x1, cx), v = near(a.y0, a.y1, b.y0, b.y1, cy); let w = 0;
    if (u === null && v === null) continue; if (u === null) w = v; else if (v === null) w = u; else w = u === v ? u : 0;
    if (w > 0) { b.then.push(a); a.wait++; } else if (w < 0) { a.then.push(b); b.wait++; } }
  const out = [], q = L.slice().sort((a, b) => b.d - a.d);
  while (out.length < n) { let p = q.find(a => !a.done && a.wait <= 0) || q.find(a => !a.done); p.done = true; out.push(p); for (const t of p.then) t.wait--; }
  return out; }
function mzSkin(seed, col, L, S) {      /* a length of painted, rusting steel: washes, rust, a soft pencil edge (three pixels to a unit, so it stays sharp on a phone) */
  const cv = document.createElement('canvas'); cv.width = L * 3; cv.height = S * 3; const g = cv.getContext('2d'), R = i => portHash(seed * 13.7 + i * 3.31), W = cv.width, H = cv.height; g.fillStyle = css(col); g.fillRect(0, 0, W, H);
  for (let i = 0; i < L / 6; i++) { const x = R(i) * W, y = R(i + 300) * H, r = 20 + R(i + 600) * 60; g.fillStyle = R(i + 40) < .5 ? 'rgba(40,42,48,.07)' : 'rgba(205,205,196,.08)'; g.beginPath(); g.ellipse(x, y, r * 1.6, r * .5, (R(i + 70) - .5) * .4, 0, 7); g.fill(); }      /* washes, laid along it */
  for (let i = 0; i < L / 45; i++) { const x = R(i + 900) * W, top = R(i + 950) < .5, len = 30 + R(i + 990) * 130; for (let j = 0; j < 34; j++) { const q = R(i * 41 + j + 2000), v = R(i * 37 + j + 4000), xx = x + (q - .5) * len, dep = v * v * H * .75 * (1 - Math.abs(q - .5) * 1.4); g.fillStyle = `rgba(${84 + v * 24},${56 + v * 14},44,.17)`; g.beginPath(); g.ellipse(xx, top ? dep : H - dep, 5 + R(j + i * 9 + 5000) * 13, 3 + R(j + i * 7 + 6000) * 6, 0, 0, 7); g.fill(); } }      /* rust, creeping in from the edges */
  g.strokeStyle = 'rgba(16,18,24,.6)'; g.lineWidth = 2.4; g.beginPath(); for (const y of [2, H - 2]) for (let x = 0; x <= W; x += 24) g[x ? 'lineTo' : 'moveTo'](x, y + (R(x + y) - .5) * 1.6); g.stroke(); g.strokeStyle = 'rgba(16,18,24,.18)'; g.lineWidth = 1.4; g.beginPath(); for (let x = 90; x < W; x += 150) { g.moveTo(x, 4); g.lineTo(x, H - 4); } g.stroke();
  return cv; }
function mzPrism(c, x0, y0, x1, y1, h0, h1, col, skin) {      /* one solid part between two heights: the sides that face the camera, then its top */
  const [a0, b0] = mzProj(x0, y0, h0), [a1, b1] = mzProj(x1, y1, h0), [X0, Y0] = mzProj(x0, y0, h1), [X1, Y1] = mzProj(x1, y1, h1);
  const quad = (p, f) => { c.fillStyle = css(mix(col, [4, 5, 8], f)); c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < 8; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); };
  if (X1 < a1) quad([X1, Y0, a1, b0, a1, b1, X1, Y1], .58); if (X0 > a0) quad([a0, b0, X0, Y0, X0, Y1, a0, b1], .58); if (Y1 < b1) quad([X0, Y1, X1, Y1, a1, b1, a0, b1], .44); if (Y0 > b0) quad([a0, b0, a1, b0, X1, Y0, X0, Y0], .44);
  if (skin) { const w = X1 - X0, h = Y1 - Y0; c.save(); c.translate((X0 + X1) / 2, (Y0 + Y1) / 2); if (h > w) { c.rotate(Math.PI / 2); c.drawImage(skin, -h / 2, -w / 2, h, w); } else c.drawImage(skin, -w / 2, -h / 2, w, h); c.restore(); }
  else { c.fillStyle = css(col); c.fillRect(X0, Y0, X1 - X0, Y1 - Y0); c.strokeStyle = 'rgba(12,14,20,.55)'; c.lineWidth = 1; c.strokeRect(X0 + .5, Y0 + .5, X1 - X0 - 1, Y1 - Y0 - 1); } }
const MZC = { X: 253, Y: 150, yel: [140, 133, 106], blu: [78, 88, 112], drk: [44, 46, 52] };      /* the crane: half its span, half its depth, its colours */
function mzCraneSide(c, o, sd) {      /* one side of the crane on the ground: its wheels, the sill along them, two legs (drawn in among the stacks) */
  const x = o.x + sd * MZC.X, y = o.y, { yel, drk, Y } = MZC, sk = MZC.leg || (MZC.leg = mzSkin(5, yel, 300, 14));
  for (const v of [-Y, Y]) for (const w of [-15, 15]) mzPrism(c, x - 7, y + v + w - 12, x + 7, y + v + w + 12, 0, 34, drk);
  mzPrism(c, x - 7, y - Y - 14, x + 7, y + Y + 14, 34, 56, yel, sk);
  for (const v of (MZ.cy < y ? [Y, -Y] : [-Y, Y])) mzPrism(c, x - 7, y + v - 10, x + 7, y + v + 10, 56, 470, yel); }
function mzSteel(k, u, L, S, seed, col) {      /* a length of the painted girder (assets/yard-steel.webp, off the 4K sheet), from u (0 to 1) on; the drawn skin until it is in */
  const im = MZP.steel; if (!im || !im.naturalWidth) return mzSkin(seed, col, L, S); if (!MZC[k]) { const cv = document.createElement('canvas'); cv.width = L * 2; cv.height = S * 2; const w = Math.min(1080 * (1 - u), L * 2.2); cv.getContext('2d').drawImage(im, 1080 * u, 0, w, 76, 0, 0, cv.width, cv.height); MZC[k] = cv; } return MZC[k]; }
function mzCraneTop(c, o) {      /* above the stacks: the spreader on its cables, the girders, the trolley and its house */
  const { X, Y, yel, blu, drk } = MZC, x = o.x, y = o.y, tx = x + o.tx, ty = y + 18, gs = mzSteel('gir', 0, 540, 22, 1, yel), g2 = mzSteel('gir2', .1, 540, 22, 2, yel), e = mzSteel('end', .3, 300, 16, 3, yel), hs = MZC.hou || (MZC.hou = mzSkin(9, blu, 76, 56)), rl = MZC.rail || (MZC.rail = mzSkin(12, [104, 100, 84], 324, 8)), S = mzPrism;
  const sx = tx + Math.sin(G.t / 84) * 13 + Math.sin(G.t / 31) * 1.5, tw = ty + Math.sin(G.t / 97 + 1) * 6;      /* the spreader swings a little in the wind, slow, from the trolley (build with the moments) */
  for (const v of [-96, 86]) S(c, sx - 36, tw + v, sx + 36, tw + v + 10, 392, 404, yel); for (const u of [-36, 27]) S(c, sx + u, tw - 96, sx + u + 9, tw + 96, 392, 406, yel); S(c, sx - 27, tw - 20, sx + 27, tw + 20, 398, 420, blu);      /* the spreader, hanging empty: a plain frame the size of a box, a winch block across its middle (no middle beam: that read as a cross) */
  c.strokeStyle = 'rgba(14,15,20,.8)'; c.lineWidth = 1.2; c.beginPath(); for (const a of [-16, 16]) for (const b of [-14, 14]) { c.moveTo(...mzProj(sx + a, tw + b, 420)); c.lineTo(...mzProj(tx + a, ty + b, 490)); } c.stroke();
  S(c, tx + 30, y + 72, tx + 58, y + 104, 425, 470, drk);      /* the driver's cab under the trolley */
  for (const sd of (MZ.cx < x ? [1, -1] : [-1, 1])) S(c, x + sd * X - 8, y - Y, x + sd * X + 8, y + Y, 474, 496, yel, e);
  for (const v of (MZ.cy < y ? [Y, -Y] : [-Y, Y])) S(c, x - X - 10, y + v - 11, x + X + 10, y + v + 11, 470, 505, yel, v < 0 ? gs : g2);
  for (const a of (MZ.cx < tx ? [36, -44] : [-44, 36])) S(c, tx + a, y - Y - 12, tx + a + 8, y + Y + 12, 505, 516, [104, 100, 84], rl);      /* the trolley's two rails */
  S(c, tx - 38, y - 104, tx + 38, y - 48, 516, 575, blu, hs); S(c, tx - 22, y - 8, tx + 22, y + 34, 516, 538, drk); }      /* the machinery house, the winch */
function mzHull(P) { P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
function mzShadows(c, list, see) {      /* every stack's shadow from the one light, laid down as ONE shape (where they meet they merge) */
  const L = MZ.light; if (!L) return; c.beginPath();
  if (!MZ.carShade && MZ.cars.every(o => MZP[o.n] && MZP[o.n].naturalWidth)) { MZ.carShade = true; MZ.shade = MZ.shade.filter(b => !b.P || b.G);      /* the vehicles' shadows, once their pictures are in: short, close under them, each part its own (owner, build 750: "the shadows from the trucks don't look good (too big)") */
    for (const o of MZ.cars) { const im = MZP[o.n], w = im.naturalWidth / 2 * o.s, h = im.naturalHeight / 2 * o.s, ca = Math.cos(o.r), sa = Math.sin(o.r), dx = o.x - L[0], dy = o.y - L[1], d = Math.hypot(dx, dy) || 1, R = (MZ_CAR[o.n] || [[0, 0, 1, 1, 0, 1]]).slice(); if (!['stacker', 'handler', 'fork'].includes(o.n)) R.push([.02, .14, .98, .86, 0, 1]);
      for (const r of R) { const P = [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]].map(([u, v]) => { const a = (u - .5) * w * .98, b = (v - .5) * h * .92; return [o.x + a * ca - b * sa, o.y + a * sa + b * ca]; }), len = 4 + r[5] * 5; MZ.shade.push({ x: o.x - 60, y: o.y - 60, w: 120, h: 120, P, D: [dx / d * len, dy / d * len], H: 100 }); } } list = MZ.shade; }
  for (const b of list) { { const m = b.H > 400 ? 1600 : 400; if (!see(b.x - m, b.y - m, b.w + 2 * m, b.h + 2 * m)) continue; } const H = b.H, f = MZ_SH / (MZ_SH - H), f0 = MZ_SH / (MZ_SH - (b.H0 || 0)), C = b.P || [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]];
    const at = k => C.map(([x, y]) => [L[0] + (x - L[0]) * k, L[1] + (y - L[1]) * k]), hull = mzHull(b.D ? C.concat(C.map(([x, y]) => [x + b.D[0], y + b.D[1]])) : at(f0).concat(at(f))); c.moveTo(...hull[0]); for (const q of hull.slice(1)) c.lineTo(...q); c.closePath(); }
  const g = c.createRadialGradient(L[0], L[1], 0, L[0], L[1], 16 * MZ.Z); g.addColorStop(0, 'rgba(2,3,6,.55)'); g.addColorStop(.5, 'rgba(2,3,6,.34)'); g.addColorStop(1, 'rgba(2,3,6,.2)'); c.fillStyle = g; c.fill('nonzero');
}
function mzTower(c, t, lit, head) {      /* a floodlight tower seen from above: its mast runs out from its foot toward the head, which hangs where it truly falls */
  const [hx, hy] = mzProj(t[0], t[1], MZ_HL), dx = hx - t[0], dy = hy - t[1], d = Math.hypot(dx, dy) || 1, px = -dy / d, py = dx / d;
  if (!head) { c.fillStyle = 'rgb(38,40,44)'; c.beginPath(); c.moveTo(t[0] + px * 6, t[1] + py * 6); c.lineTo(hx + px * 4, hy + py * 4); c.lineTo(hx - px * 4, hy - py * 4); c.lineTo(t[0] - px * 6, t[1] - py * 6); c.closePath(); c.fill(); }
  if (head) for (const b of MZ.tall) { if (Math.abs(b.x - t[0]) > 560 || Math.abs(b.y - t[1]) > 560) continue; for (let z = MZ_HL + 8; z < b.k * MZ_TIER; z += 12) { const q = (MZ_CAM - z) / (MZ_CAM - MZ_HL), x = MZ.cx + (t[0] - MZ.cx) * q, y = MZ.cy + (t[1] - MZ.cy) * q; if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) return; } }      /* hidden behind a taller stack */
  c.save(); c.translate(hx, hy); c.fillStyle = 'rgb(46,48,53)'; c.beginPath(); c.arc(0, 0, 19, 0, 7); c.fill(); c.fillStyle = 'rgb(30,31,35)'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();      /* a high mast's round crown of lamps: it does not turn as the view moves (owner, build 750: "the light post tops rotate in a weird way") */
  for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7, u = Math.cos(a) * 14, v = Math.sin(a) * 14; c.fillStyle = lit ? 'rgb(214,224,240)' : 'rgb(74,77,84)'; c.beginPath(); c.arc(u, v, 3.6, 0, 7); c.fill(); }
  if (lit) { c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, 4, 0, 0, 46); g.addColorStop(0, 'rgba(190,206,232,.34)'); g.addColorStop(.4, 'rgba(180,198,228,.15)'); g.addColorStop(1, 'rgba(180,198,228,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over'; }
  c.restore(); }
function csYardDraw(cam) {      /* the yard from above, close over him, following him; over the whole street, in place of him */
  const c = ctx, Z = MZ.Z, V = mzView(), ox = V.w / 2 - MZ.cx, oy = V.top + V.h / 2 - MZ.cy, H = (a, b) => portHash(a * 17.1 + b * 5.3 + 7), vx0 = -ox - 60, vx1 = -ox + V.w + 60, vy0 = V.top - oy - 60, vy1 = V.top - oy + V.h + 60, see = (x, y, w, h) => x + w + 40 > vx0 && x < vx1 && y + h + 40 > vy0 && y < vy1;
  PK.box.length = 0; { const K = MZ.camp; if (K && K.open && !K.shut && G.t - K.open > 50) { mzCampLook(c, V); return; } }      /* the camp's close look covers it all: nothing of the maze is drawn beneath */
  c.fillStyle = css(mix(portCol(1, VW / 2, .12), [6, 8, 12], .38)); c.fillRect(0, V.top, V.w, V.h);      /* wet concrete */
  c.save(); c.translate(ox, oy);
  for (let gy = Math.floor(vy0 / 200); gy <= vy1 / 200; gy++) for (let gx = Math.floor(vx0 / 200); gx <= vx1 / 200; gx++) { if (H(gx, gy) > .13) continue; const px = (gx + H(gy, gx)) * 200, py = (gy + H(gx + 1, gy)) * 200, rw = 14 + H(gx, gy + 2) * 26;
    c.fillStyle = 'rgba(4,6,10,.13)'; c.beginPath(); c.ellipse(px, py, rw, rw * .55, H(gx, gy) * 9, 0, 7); c.fill(); c.fillStyle = 'rgba(150,162,184,.05)'; c.beginPath(); c.ellipse(px - rw * .2, py - rw * .1, rw * .5, rw * .12, H(gx, gy) * 9, 0, 7); c.fill(); }      /* puddles, the sky faint in them */
  for (const d of MZ.decor) { if (!see(d.x - 20, d.y - 20, (d.w || 0) + 40, (d.h || 0) + 40)) continue;      /* the asphalt: patches, oil, tyre tracks, the faded lane lines */
    if (d.t === 'patch') { c.fillStyle = d.dark ? 'rgba(4,5,8,.12)' : 'rgba(150,160,175,.05)'; c.save(); c.translate(d.x + d.w / 2, d.y + d.h / 2); c.rotate(d.r); c.fillRect(-d.w / 2, -d.h / 2, d.w, d.h); c.restore(); }
    else if (d.t === 'oil') { const g = c.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.rr); g.addColorStop(0, 'rgba(2,3,5,.2)'); g.addColorStop(1, 'rgba(2,3,5,0)'); c.fillStyle = g; c.fillRect(d.x - d.rr, d.y - d.rr, d.rr * 2, d.rr * 2); }
    else if (d.t === 'track') { c.fillStyle = 'rgba(2,3,5,.05)'; c.fillRect(d.x, d.y, d.w, d.h); }
    else if (d.t === 'line') { c.fillStyle = `rgba(196,196,186,${d.al.toFixed(3)})`; c.fillRect(d.x, d.y, d.w, d.h); } }
  if (MZ.light) { const [lx, ly] = MZ.light, g = c.createRadialGradient(lx, ly, 0, lx, ly, 11 * Z); g.addColorStop(0, 'rgba(190,204,226,.17)'); g.addColorStop(.6, 'rgba(180,196,222,.055)'); g.addColorStop(1, 'rgba(180,196,222,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(lx - 11 * Z, ly - 11 * Z, 22 * Z, 22 * Z); c.globalCompositeOperation = 'source-over'; }      /* the one working floodlight's pool */
  { const { gl, gr } = MZ.gate, Hh = (MZ.H + 8) * Z; for (const [x, d] of [[gl, -1], [gr, 1]]) { const a = d > 0 ? x + 14 : x - 14 - 6 * Z, k = d > 0 ? a : a + 6 * Z - 5; if (!see(a, -8 * Z, 6 * Z, Hh + 8 * Z)) continue; c.fillStyle = 'rgba(96,104,120,.13)'; c.fillRect(a, -8 * Z, 6 * Z, Hh + 8 * Z); c.fillStyle = 'rgba(170,176,186,.2)'; { const y = (d < 0 ? MZ.Si : MZ.Ei) * MZ.PY * Z; c.fillRect(k, -8 * Z, 5, 8 * Z + y); c.fillRect(k, y + 2 * Z, 5, Hh - y - 2 * Z); } c.fillStyle = 'rgba(200,200,190,.13)'; c.fillRect(x + d * 6 * Z, -8 * Z, 3, Hh + 8 * Z); } }      /* the two roads outside: smoother, a kerb, a worn edge line */
  if (!G.lantern) { const lx = MZ.camp.x - 24, ly = MZ.camp.y - 26, R = 4.6 * Z, fl = .95 + .05 * Math.sin(G.t / 13) * Math.sin(G.t / 5.3), g = c.createRadialGradient(lx, ly, 0, lx, ly, R); g.addColorStop(0, `rgba(255,190,108,${(.5 * fl).toFixed(3)})`); g.addColorStop(.22, `rgba(255,176,96,${(.25 * fl).toFixed(3)})`); g.addColorStop(.6, 'rgba(255,170,92,.07)'); g.addColorStop(1, 'rgba(255,170,92,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; if (see(lx - R, ly - R, 2 * R, 2 * R)) c.fillRect(lx - R, ly - R, 2 * R, 2 * R);      /* the one warm light in the yard: the family's lantern, burning by the open container, till he takes it */
    c.globalCompositeOperation = 'source-over'; }
  { const h = MZ.hs = (MZ.hs || 0) + ((MZ.h2 ? 1 : 0) - (MZ.hs || 0)) * .02; mzGlow(c, Z, .8 + .6 * h); }
  mzShadows(c, MZ.shade, see);
  { const t = G.t; for (let i = 0; i < 90; i++) { const T = t * .012 + H(i, 7), ph = T % 1, k = Math.floor(T), x = vx0 + H(i, k) * (vx1 - vx0), y = vy0 + H(k, i) * (vy1 - vy0); if (!mzOpen(Math.floor(y / Z), Math.floor(x / Z))) continue;
    c.strokeStyle = `rgba(180,190,210,${(.22 * (1 - ph)).toFixed(3)})`; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 1.5 + ph * 9, 0, 7); c.stroke(); } }      /* rain landing on the ground */
  if (Y3.bad || !Y3.yard) { const { gl, gr } = MZ.gate, Hh = (MZ.H + 6) * Z, sr = MZ.Si * MZ.PY * Z, er = MZ.Ei * MZ.PY * Z; c.strokeStyle = 'rgba(150,160,178,.4)'; c.lineWidth = 2; c.beginPath(); for (const [x, y] of [[gl, sr], [gr, er]]) { c.moveTo(x, -6 * Z); c.lineTo(x, y); c.moveTo(x, y + 2 * Z); c.lineTo(x, Hh); } c.stroke(); }      /* the fences as flat shapes, where there is no 3D picture */
  { const t = G.t; for (const b of MZ.boxes) { if (!see(b.x - 20, b.y - 20, b.w + 40, b.h + 40)) continue; const n = b.h > 300 ? 5 : 3; for (let i = 0; i < n; i++) { const T = t * .021 + H(b.x + i * 3, b.y), ph = T % 1, k = Math.floor(T), u = H(k, i + b.x), s = H(i, k + b.y) < .5, x = s ? (H(k, b.y) < .5 ? b.x - 6 : b.x + b.w + 6) : b.x + u * b.w, y = s ? b.y + u * b.h : (H(k, b.x) < .5 ? b.y - 6 : b.y + b.h + 6); c.strokeStyle = `rgba(186,198,218,${(.34 * (1 - ph)).toFixed(3)})`; c.lineWidth = 1; c.beginPath(); c.arc(x, y, 1 + ph * 7, 0, 7); c.stroke(); } } }      /* rain running off the stacks' edges, ringing where it lands */
  mzLamps(c, Z); mzCamp(c);
  if (MZ.pos) mzMan(c, mzX(MZ.pos[1]), mzY(MZ.pos[0]), MZ.ang, MZ.path.length > 0 || MZ.spd > .002);
  const small = MZ.cars.filter(o => !Y3CAR.has(o.n) && see(o.x - 100, o.y - 100, 200, 200)); if (!Y3.bad) for (const o of small) mzCar(c, o.n, o.x, o.y, o.r, o.s);      /* pallets, drums, the reel, tyres */
  if (Y3.draw(c, MZ.cars.filter(o => see(o.x - 280, o.y - 280, 560, 560)), MZ.cx, MZ.cy)) { if (MZ.tarp && see(MZ.tarp.x - 60, MZ.tarp.y - 60, MZ.tarp.w + 120, MZ.tarp.h + 120)) mzTarp(c); for (const t of MZ.towers) if (see(t[0] - 60, t[1] - 60, 120, 120)) mzTower(c, t, t === MZ.towers[0], true); }      /* the stacks and vehicles as one 3D picture (yard3d.js) */
  else { const L = [], box = b => { if (see(b.x - 40, b.y - 40, b.w + 80, b.h + 80)) L.push({ x0: b.x, x1: b.x + b.w, y0: b.y, y1: b.y + b.h, draw: () => mzBox(c, b) }); };      /* everything that stands, in one order (mzOrder) */
    MZ.boxes.forEach(box); for (const f of MZ.falls) f.boxes.forEach(box);
    for (const o of MZ.cars) if (see(o.x - 280, o.y - 280, 560, 560)) L.push(mzItem(mzFoot(o.n, o.x, o.y, o.r, o.s), () => mzCar(c, o.n, o.x, o.y, o.r, o.s)));
    for (const o of MZ.props) if (o.t === 'crane' && see(o.x - 280, o.y - 200, 560, 400)) for (const sd of [-1, 1]) L.push({ x0: o.x + sd * MZC.X - 7, x1: o.x + sd * MZC.X + 7, y0: o.y - MZC.Y - 27, y1: o.y + MZC.Y + 27, draw: () => mzCraneSide(c, o, sd) });
    for (const t of MZ.towers) if (see(t[0] - 60, t[1] - 60, 120, 120)) L.push({ x0: t[0] - 4, x1: t[0] + 4, y0: t[1] - 4, y1: t[1] + 4, draw: () => mzTower(c, t, t === MZ.towers[0]) });
    for (const o of mzOrder(L)) o.draw(); }
  if (MZ.light) { const [lx, ly] = MZ.light, g = c.createRadialGradient(lx, ly, 0, lx, ly, 9 * Z); g.addColorStop(0, 'rgba(190,204,226,.08)'); g.addColorStop(1, 'rgba(190,204,226,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(lx - 9 * Z, ly - 9 * Z, 18 * Z, 18 * Z); c.globalCompositeOperation = 'source-over'; }      /* its light on the tops near it */
  if (MZ.camp && see(MZ.camp.x - 100, MZ.camp.y - 80, 160, 160)) mzCampDoors(c);
  for (const o of MZ.props) if (o.t === 'crane' && see(o.x - 300, o.y - 200, 600, 400)) mzCraneTop(c, o);      /* the gantry cranes' tops, over the boxes */
  mzGlow(c, Z, .25);      /* and a breath of it in the rain over the lane */
  if (!G.lantern && see(MZ.camp.x - 160, MZ.camp.y - 160, 320, 320)) { const hx = MZ.camp.x - 24, hy = MZ.camp.y - 26, g = c.createRadialGradient(hx, hy, 1, hx, hy, 54); g.addColorStop(0, 'rgba(255,216,150,.62)'); g.addColorStop(.2, 'rgba(255,190,110,.2)'); g.addColorStop(1, 'rgba(255,180,100,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(hx - 54, hy - 54, 108, 108); c.globalCompositeOperation = 'source-over'; }
  c.restore();
  c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${MZ_GREY})`; c.fillRect(0, V.top, V.w, V.h); c.globalCompositeOperation = 'source-over';      /* colour held back (owner: "More rain, less color"): MZ_GREY of the way to grey */
  mzRain(c, V);
  { const cx = V.w / 2, cy = V.top + V.h / 2, g = c.createRadialGradient(cx, cy, V.h * .25, cx, cy, V.w * .62); g.addColorStop(0, 'rgba(120,130,150,0)'); g.addColorStop(.7, 'rgba(120,130,150,.12)'); g.addColorStop(1, 'rgba(110,120,140,.26)'); c.fillStyle = g; c.fillRect(0, V.top, V.w, V.h);      /* rain haze, thicker toward the edges */
    const g2 = c.createRadialGradient(cx, cy, V.h * .45, cx, cy, V.w * .7); g2.addColorStop(0, 'rgba(4,5,9,0)'); g2.addColorStop(1, 'rgba(4,5,9,.35)'); c.fillStyle = g2; c.fillRect(0, V.top, V.w, V.h); }      /* and the night beyond it */
  mzCampLook(c, V);
}
function mzCamp(c) {      /* what they left, seen from above: the open doors, a blanket and a pillow, a tin cup, a man's worn boots, a lantern that is out. Nobody there, no light (owner, Dec 23 2026: "include moments") */
  const K = MZ.camp; if (!K) return; const { x, y } = K;
  if (!K.im) { const cv = K.im = document.createElement('canvas'); cv.width = 440; cv.height = 352; const g = cv.getContext('2d'); g.scale(4, 4); g.translate(4, 44); const h = n => portHash(n * 7.31 + 3), wob = (P, n, amt) => { g.beginPath(); P.forEach(([a, b], q) => { const [e, f] = P[(q + 1) % P.length], m = Math.max(2, Math.round(Math.hypot(e - a, f - b) / 5)); for (let u = 0; u < m; u++) { const t = u / m, X = a + (e - a) * t + (h(n + q * 13 + u) - .5) * amt, Y2 = b + (f - b) * t + (h(n + q * 17 + u + 90) - .5) * amt; q || u ? g.lineTo(X, Y2) : g.moveTo(X, Y2); } }); g.closePath(); };
    const cloth = (P, n, col, amt, wash) => { wob(P, n, amt); g.fillStyle = css(col); g.fill(); g.save(); wob(P, n, amt); g.clip(); for (let q = 0; q < wash; q++) { const xs = P.map(v => v[0]), ys = P.map(v => v[1]), X = lerp(Math.min(...xs), Math.max(...xs), h(n + q)), Y2 = lerp(Math.min(...ys), Math.max(...ys), h(n + q + 200)); g.fillStyle = h(n + q + 400) < .6 ? 'rgba(22,16,18,.13)' : 'rgba(214,190,166,.1)'; g.beginPath(); g.ellipse(X, Y2, 2 + h(n + q + 500) * 9, 1 + h(n + q + 600) * 3.4, h(n + q + 700) * 3, 0, 7); g.fill(); } g.restore(); wob(P, n, amt); g.strokeStyle = 'rgba(24,18,20,.5)'; g.lineWidth = .7; g.stroke(); };
    cloth([[2, -33], [58, -30], [60, 22], [30, 25], [0, 21]], 3, [86, 78, 66], 2.2, 34); g.strokeStyle = 'rgba(40,34,28,.4)'; g.lineWidth = .7; g.beginPath(); g.moveTo(29, -31); g.lineTo(30, 24); g.stroke();      /* flattened cardboard, its crease */
    g.fillStyle = 'rgba(10,8,10,.4)'; g.beginPath(); g.ellipse(35, -1, 27, 17, .1, 0, 7); g.fill();
    cloth([[14, -22], [30, -26], [52, -21], [58, -6], [54, 13], [36, 15], [22, 10], [15, -2]], 11, [102, 70, 58], 3.4, 60);      /* the blanket, thrown back */
    for (const [a, b, e, f, m, n2, w] of [[20, -18, 30, -6, 27, 12, 2.6], [33, -24, 36, -8, 50, 2, 2.2], [46, -20, 44, -6, 34, 13, 2], [54, -8, 44, 0, 40, 13, 1.8], [18, -4, 28, -2, 34, 9, 1.8]]) { g.strokeStyle = 'rgba(38,22,20,.42)'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(e, f, m, n2); g.stroke(); g.strokeStyle = 'rgba(190,146,122,.26)'; g.lineWidth = w * .5; g.beginPath(); g.moveTo(a + 1.6, b - .8); g.quadraticCurveTo(e + 1.8, f - 1, m + 1.6, n2 - .8); g.stroke(); }      /* its folds, light on one side */
    cloth([[4, 3], [15, 1], [18, 17], [7, 20]], 29, [132, 126, 112], 1.8, 16); g.fillStyle = 'rgba(60,54,48,.3)'; g.beginPath(); g.ellipse(11, 11, 4.4, 3, .4, 0, 7); g.fill();      /* the pillow, a head's hollow in it */
    for (const [a, b, r] of [[54, 26, .3], [61, 27.5, .12]]) { g.save(); g.translate(a, b); g.rotate(r); g.scale(1.15, 1.25); g.fillStyle = 'rgba(4,4,8,.4)'; g.beginPath(); g.ellipse(1, 1, 3, 5.6, 0, 0, 7); g.fill(); g.fillStyle = 'rgb(98,70,54)'; g.beginPath(); g.ellipse(0, 0, 2.6, 5.2, 0, 0, 7); g.fill(); g.fillStyle = 'rgb(28,22,20)'; g.beginPath(); g.ellipse(0, 1.9, 1.6, 2.6, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(196,164,136,.3)'; g.beginPath(); g.ellipse(-.7, -2.8, .8, 1.5, 0, 0, 7); g.fill(); g.restore(); }      /* a man's boots, side by side (owner, Dec 23 2026: not a child's) */
    for (const [a, b, r, q] of [[41.5, 28.5, 4.4, 'rgba(4,4,8,.4)'], [40.5, 27.5, 3.9, 'rgb(118,124,132)'], [40.5, 27.5, 3, 'rgb(40,44,52)'], [24.5, 28.5, 7, 'rgba(4,4,8,.42)'], [23, 27, 6, 'rgb(82,86,80)'], [23, 27, 4.1, 'rgb(58,62,60)'], [23, 27, 1.7, 'rgb(112,116,108)']]) { g.fillStyle = q; g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } g.strokeStyle = 'rgb(118,124,132)'; g.lineWidth = 1; g.beginPath(); g.arc(44.8, 27.5, 1.9, -1.4, 1.4); g.stroke(); g.strokeStyle = 'rgba(120,124,116,.8)'; g.beginPath(); g.arc(23, 27, 7.4, 2.6, 5.4); g.stroke(); }      /* the tin cup, the lantern and its wire */
  c.save(); c.translate(x, y); c.rotate(Math.PI); c.fillStyle = 'rgba(2,3,6,.34)'; c.fillRect(-2, -36, 24, 72); c.drawImage(K.im, -27, -44, 110, 88); c.restore(); }      /* most of it in under the roof, as in the close look: the blanket's edge, the cup and the shoes show */
function mzCampLook(c, V) {      /* THE CLOSE LOOK (assets/yard-camp.webp and yard-camp-out.webp, sources/yard-camp): as he comes to the camp, what he sees from his own height: they have only just gone, the lantern still burns. A touch and he takes it (owner, Dec 23 2026: "Yes take Lantern - goes as icon with pic"): the light goes from the place, the lantern goes up to the tray (index.html, giveLantern). A touch on the camp later shows it again, dark */
  campLoad(); const K = MZ.camp, im = MZP.camp, im2 = MZP['camp-out'], iw = MZP['camp-walls'], gl = MZP[CP3.gl ? 'camp3-gl' : 'camp-gl'], go = MZP[CP3.gl ? 'camp3-go' : 'camp-go']; if (!K || !MZ.pos) return; const near = Math.hypot((MZ.pos[0] - K.r) * .8, MZ.pos[1] - K.c) < .66,      /* only when he is right by it, at the shoes (owner, Dec 23 2026: "should not show ... still till we're little bit closer") */ ok = q => q && q.complete !== false && q.naturalWidth;
  if (!K.open && !K.seen && near && [iw, gl, go].every(ok) && (CP3.gl || ok(im) && ok(im2))) { K.open = G.t; K.seen = 1; MZ.path = []; clearHint('mz'); }
  if (!K.open) return; const t = G.t - K.open; if (K.take) { if (G.t - K.take > 170) mzLeave(true); } else if (!K.shut && G.lantern && t > 300) mzLeave(true);
  if (!G.lantern && t > 130 && !K.told) { K.told = 1; mzSay('lan', 'Touch the lantern.'); }
  const a = smooth(0, 46, t) * (K.shut ? 1 - smooth(0, 40, G.t - K.shut) : 1); if (K.shut && G.t - K.shut >= 40) { K.open = K.shut = K.take = 0; K.told = 0; return; }
  if (![iw, gl, go].every(ok) || !CP3.gl && !(ok(im) && ok(im2))) return; const R3 = !!CP3.gl; const u = K.take ? smooth(8, 60, G.t - K.take) : G.lantern ? 1 : 0;
  /* A REAL PLACE IN 3D (owner, Dec 23 2026: "D and we can have falling rain now and flickering light"; sources/yard-camp/bake-camp3d.py): the stacks' walls, the wet ground and the container each move as the plane they are while he leans in, so the stacks slide by. All below in the bake's own pixels (2080 x 1080, the outer 80 at each side spare) */
  const m = Math.max(V.w / 1920, V.h / 1080), VX = 957.7 + 80, VY = 502.4, F = 2256, E = 1.3, e = 1 - Math.pow(1 - Math.min(1, t / 560), 3), dz = (R3 ? .62 : .52) * e, ex = (R3 ? -.24 : -.13) * (1 - e), q = .8;      /* he comes half a metre nearer, from a hand's breadth to the left */
  c.save(); c.globalAlpha = a; c.beginPath(); c.rect(0, V.top, V.w, V.h); c.clip(); c.translate(V.w / 2 - 1040 * m, V.top + V.h / 2 - 540 * m); c.scale(m, m); const A = c.globalAlpha;
  { const s = 27 / (27 - dz), sh = -F * ex / (27 - dz), x0 = VX - 460, x1 = VX + 350; c.drawImage(iw, x0 * q, 0, (x1 - x0) * q, 864, VX + (x0 - VX) * s + sh, VY - VY * s, (x1 - x0) * s, 1080 * s); }      /* the sky and the far stack */
  for (const [w0, x0, x1] of [[3.05, 0, VX - 444], [2.75, VX + 327, 2080]]) for (let x = x0; x < x1; x += 10) { const w = Math.min(10, x1 - x), z = F * w0 / Math.abs(x + w / 2 - VX), s = z / (z - dz), at = X => { const Z = F * w0 / Math.abs(X - VX); return VX + ((X - VX) * Z - F * ex) / (Z - dz); }, X = at(x), W = at(x + w) - X; c.drawImage(iw, x * q, 0, w * q, 864, X - .5, VY - VY * s, W + 1, 1080 * s); }
  const fl = 1 - .13 * (.5 + .5 * Math.sin(G.t / 5.3) * Math.sin(G.t / 13.7 + 1)) - .10 * Math.max(0, Math.sin(G.t / 2.9) * Math.sin(G.t / 31)) - .24 * Math.pow(Math.max(0, Math.sin(G.t / 47) * Math.sin(G.t / 19.3 + 2)), 6), on = (1 - u) * fl;      /* the flame: a soft unrest, and now and then it sinks for a moment */
  const rows = (im, al) => { c.globalAlpha = A * al; for (let y = 560; y < 1080; y += 10) { const z = F * E / (y + 5 - VY), s = z / (z - dz), at = Y => { const Z = F * E / (Y - VY); return VY + (Y - VY) * Z / (Z - dz); }, Y = at(y); if (Y > 1080) break; c.drawImage(im, 0, (y - 500) * q, 1664, 10 * q, VX - VX * s - F * ex / (z - dz), Y - .3, 2080 * s, at(y + 10) - Y + .6); } };
  rows(go, 1); if (on > .01) rows(gl, on); c.globalAlpha = A; mzCampRain(c, V, A, on, dz, ex, 0);
  let lx, ly; if (R3) { c.globalAlpha = A; const T = c.getTransform(); cp3Draw(c, T.a, dz, ex, on, K.take ? smooth(4, 26, G.t - K.take) : G.lantern ? 1 : 0); lx = VX + F * (CP3.L[0] - ex) / (CP3.L[2] - dz); ly = VY + F * (E - CP3.L[1]) / (CP3.L[2] - dz); }      /* build 1033: a true room, lit by the lantern where it stands (camp3d.js) */
  else {  const s = 6.8 / (6.8 - dz), bx = VX + (80 + 150.1 + 190 * 1.157 - VX) * s - F * ex / (6.8 - dz), by = VY + (-46 + 40 * 1.157 - VY) * s, bw = 1004 * 1.157 * s, bh = 840 * 1.157 * s; c.globalAlpha = A; c.drawImage(im2, bx, by, bw, bh); if (on > .01) { c.globalAlpha = A * on; c.drawImage(im, bx, by, bw, bh); }
  lx = bx + bw * (437 - 190) / 1004, ly = by + bh * (733 - 40) / 840; } K.lx = V.w / 2 + (lx - 1040) * m; K.ly = V.top + V.h / 2 + (ly - 540) * m;
  if (on > .01) { const g = c.createRadialGradient(lx, ly, 6, lx, ly, 330); g.addColorStop(0, `rgba(255,140,64,${((R3 ? .30 : .42) * on * fl).toFixed(3)})`); g.addColorStop(.3, `rgba(255,160,76,${(.12 * on).toFixed(3)})`); g.addColorStop(1, 'rgba(255,160,70,0)'); c.globalAlpha = A; c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(lx - 330, ly - 330, 660, 660); c.globalCompositeOperation = 'source-over'; }
  mzCampRain(c, V, A, on, dz, ex, 1); c.restore(); }
function mzCampRain(c, V, A, on, dz, ex, front) {      /* the rain there: drops at true places in the lane, far ones behind the container, near ones before it; each lands on the wet ground with a small ring; and drips let go of the container's top edge */
  const VX = 1037.7, VY = 502.4, F = 2256, E = 1.3, h = q => portHash(q * 3.17 + 11), P = (x, y, z) => [VX + F * (x - ex) / (z - dz), VY + F * (E - y) / (z - dz)]; c.lineCap = 'round';
  for (let i = front ? 0 : 110; i < (front ? 110 : 250); i++) { const T = 62 + h(i) * 26, r = G.t / T + h(i + 300), n = Math.floor(r), v = r - n, z = front ? 2.3 + h(i + n * 7.3) * 4.2 : 7 + h(i + n * 7.3) * 8, x = (h(i + n * 3.1 + 90) - .5) * 5.4, fall = Math.max(E + 1.3 * z * .24 + .6, 2.6), y = fall * (1 - v / .84);
    if (y > 0) { const [X, Y] = P(x + y * .05, y, z), [X2, Y2] = P(x + (y + .3) * .05, y + .3, z), wm = on * Math.exp(-(((x + 1) / 1.1) ** 2) - ((z - 6.2) / 1.3) ** 2 - (y - .5) ** 2); c.globalAlpha = A * (front ? .30 + .16 * h(i + 40) : .26) + A * .3 * wm; c.strokeStyle = wm > .35 ? 'rgb(255,206,140)' : 'rgb(178,198,224)'; c.lineWidth = Math.max(.9, 8.5 / z); c.beginPath(); c.moveTo(X, Y); c.lineTo(X2, Y2); c.stroke(); }
    else { const k = (v - .84) / .16, [X, Y] = P(x, 0, z), R = 190 / z * (.25 + .75 * k); if (Y > 1090) continue; c.globalAlpha = A * .38 * (1 - k); c.strokeStyle = 'rgb(186,206,232)'; c.lineWidth = Math.max(.8, 6 / z); c.beginPath(); c.ellipse(X, Y, R, R * E / z * 1.1, 0, 0, 7); c.stroke(); } }
  if (front) for (let i = 0; i < 7; i++) { const T = 96 + h(i + 500) * 90, r = G.t / T + h(i + 510), n = Math.floor(r), v = (r - n) * T, x = -1.15 + 2.3 * h(i + n * 5.7 + 520), y = 2.58 - Math.max(0, v - 30) ** 2 * .00136 * 1.6, [X, Y] = P(x, y, 6.7), l = Math.max(3, Math.min(26, (v - 30) * .75)); if (y < .02) { const k = (v - 30 - Math.sqrt(2.56 / .002176)) / 14; if (k > 0 && k < 1) { const [X0, Y0] = P(x, 0, 6.7); c.globalAlpha = A * .4 * (1 - k); c.strokeStyle = 'rgb(190,208,232)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(X0, Y0, 6 + 20 * k, 1.4 + 4 * k, 0, 0, 7); c.stroke(); } continue; }
    c.globalAlpha = A * .5; c.strokeStyle = on > .3 && x < -.3 && y < 1.4 ? 'rgb(255,214,156)' : 'rgb(196,212,234)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X, Y - l); c.lineTo(X, Y); c.stroke(); } }
function mzCampDoors(c) { const K = MZ.camp; if (!K) return; for (const d of [-1, 1]) mzPrism(c, K.x - 37, K.y + d * 37 - 2.5, K.x, K.y + d * 37 + 2.5, 2, MZ_TIER - 4, [74, 86, 98]); }      /* its doors, swung wide */
function mzTarp(c) {      /* a tarpaulin half tied over a stack's top, its loose end lifting in the wind */
  const b = MZ.tarp; if (!b) return; const z = b.k * MZ_TIER + 1, n = 15, x0 = b.x - 4, x1 = b.x + b.w + 4, ya = b.y + b.h * .46, yb = b.y - 9, gust = .55 + .45 * Math.sin(G.t / 130) * Math.sin(G.t / 47), P = [];
  for (let i = 0; i <= n; i++) { const u = i / n, f = u * u, w = f * (7 + 15 * gust) * (1 + Math.sin(u * 9 - G.t / 9)), y = ya + (yb - ya) * u + f * 12 * gust; P.push([mzProj(x0 + 2 * f * Math.sin(G.t / 23), y, z + w), mzProj(x1 - 7 * f * gust, y + 3 * f, z + w * 1.35), w]); }
  c.fillStyle = 'rgba(2,3,6,.3)'; { const q = [mzProj(x0 + 7, ya + 9, z), mzProj(x1 + 9, ya + 9, z), mzProj(x1 + 9, yb, z), mzProj(x0 + 7, yb, z)]; c.beginPath(); q.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.save(); const t = [mzProj(b.x, b.y, z), mzProj(b.x + b.w, b.y + b.h, z)]; c.beginPath(); c.rect(t[0][0], t[0][1], t[1][0] - t[0][0], t[1][1] - t[0][1]); c.clip(); c.beginPath(); q.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); c.restore(); }
  if (!MZ.tarpIm) { const cv = MZ.tarpIm = document.createElement('canvas'); cv.width = 300; cv.height = 750; const g = cv.getContext('2d'), h = q => portHash(q * 5.77 + 8); g.fillStyle = 'rgb(74,92,96)'; g.fillRect(0, 0, 300, 750); for (let q = 0; q < 150; q++) { g.fillStyle = h(q) < .5 ? 'rgba(18,26,32,.09)' : 'rgba(176,190,188,.07)'; g.beginPath(); g.ellipse(h(q + 200) * 300, h(q + 400) * 750, 14 + h(q + 600) * 60, 8 + h(q + 800) * 34, h(q + 900) * 3, 0, 7); g.fill(); }
    for (let q = 0; q < 13; q++) { const X = 12 + h(q + 50) * 60, Y2 = 14 + q * 56, l = 90 + h(q + 70) * 130; for (const [o, k, w] of [[0, 'rgba(14,20,26,.2)', 9], [2, 'rgba(14,20,26,.16)', 4], [8, 'rgba(186,202,202,.13)', 6]]) { g.strokeStyle = k; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(X, Y2 + o); g.quadraticCurveTo(X + l * .5, Y2 + 6 + o, X + l, Y2 + 20 + h(q + 90) * 14 + o); g.stroke(); } }      /* soft creases, all lying one way: never crossing */
    for (let q = 0; q < 9; q++) { g.fillStyle = 'rgba(96,72,54,.13)'; g.beginPath(); g.ellipse(h(q + 11) * 300, h(q + 31) * 750, 20 + h(q) * 30, 6 + h(q + 2) * 12, h(q + 5), 0, 7); g.fill(); } g.strokeStyle = 'rgba(20,28,34,.55)'; g.lineWidth = 3; g.strokeRect(9, 9, 282, 732); g.fillStyle = 'rgba(190,190,176,.6)'; for (let y2 = 20; y2 < 740; y2 += 88) for (const x2 of [16, 284]) { g.beginPath(); g.arc(x2, y2, 4.5, 0, 7); g.fill(); } }      /* its hem, its eyelets, rust off the box */
  for (let i = 0; i < n; i++) { const [a, d, w0] = P[i], [e, g, w1] = P[i + 1], sl = clamp((w1 - w0) / 9, -1, 1), sh = (d[1] - a[1]) / (d[0] - a[0]), H = e[1] - a[1]; c.save(); c.transform((d[0] - a[0]) / 300, sh * (d[0] - a[0]) / 300, (e[0] - a[0]) / 50, (H - .8) / 50, a[0], a[1]); c.drawImage(MZ.tarpIm, 0, i * 50, 300, 50, 0, 0, 300, 50); c.fillStyle = sl > 0 ? `rgba(176,196,206,${(sl * .3).toFixed(3)})` : `rgba(6,9,14,${(-sl * .5).toFixed(3)})`; c.fillRect(0, 0, 300, 50.5); c.restore(); }      /* its painting, laid over the waves strip by strip, lighter on the side that faces the lamp */
  { const q = P[n], r = P[n - 4], u = .3 + .55 * gust * gust, A = [lerp(q[1][0], q[0][0], .52 * u), lerp(q[1][1], q[0][1], .52 * u)], B2 = [lerp(q[1][0], r[1][0], u), lerp(q[1][1], r[1][1], u)], T2 = [A[0] + B2[0] - q[1][0] - 6 * u, A[1] + B2[1] - q[1][1] + 5 * u]; c.fillStyle = 'rgba(4,6,10,.35)'; c.beginPath(); c.moveTo(...A); c.lineTo(T2[0] - 4, T2[1] + 5); c.lineTo(...B2); c.closePath(); c.fill(); const G2 = c.createLinearGradient(...T2, ...[(A[0] + B2[0]) / 2, (A[1] + B2[1]) / 2]); G2.addColorStop(0, 'rgb(112,122,120)'); G2.addColorStop(1, 'rgb(70,80,82)'); c.fillStyle = G2; c.beginPath(); c.moveTo(...A); c.quadraticCurveTo(...T2, ...B2); c.closePath(); c.fill(); c.strokeStyle = 'rgba(16,20,26,.6)'; c.lineWidth = 1; c.stroke(); }      /* one corner, its tie gone, turned back by the wind, the paler underside showing */
  c.strokeStyle = 'rgba(16,20,26,.8)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(...P[0][0]); c.lineTo(...P[0][1]); c.stroke(); c.lineWidth = 1; c.beginPath(); for (const s of [0, 1]) P.forEach((p, i) => i ? c.lineTo(...p[s]) : c.moveTo(...p[s])); c.stroke();
  c.strokeStyle = 'rgba(170,166,150,.5)'; c.lineWidth = 1.2; c.beginPath(); for (const [i, s, d] of [[0, 0, -9], [0, 1, 9], [5, 0, -8]]) { const p = P[i][s]; c.moveTo(...p); c.lineTo(p[0] + d, p[1] + 3); } c.stroke(); }      /* its ties */
function mzLamps(c, Z) {      /* the first rig's headlights, as he comes by: they flicker up, cold, and die; once */
  const o = MZ.cars.find(q => q.n === 'tr40blue'); if (!o || !MZ.pos) return; const d = Math.hypot(mzX(MZ.pos[1]) - o.x + 220, mzY(MZ.pos[0]) - o.y + 60); if (MZ.lampT == null) { if (d < 4.2 * Z && G.t - MZ.since > 120) { MZ.lampT = G.t; pkSnd('knock'); } else return; }
  const t = G.t - MZ.lampT; if (t > 190) return; const on = [[8, 13, .5], [22, 25, .3], [34, 118, 1], [124, 127, .5], [134, 150, .75], [158, 162, .35]].find(q => t >= q[0] && t < q[1]); if (!on) return; const a = on[2] * (t < 118 ? .9 + .1 * Math.sin(t * 1.7) : .8);
  c.save(); c.translate(o.x, o.y); c.rotate(o.r); c.globalCompositeOperation = 'lighter'; for (const y of [-29, 29]) { const X = -262 * o.s, L = 250, g = c.createRadialGradient(X, y, 2, X, y, L); g.addColorStop(0, `rgba(214,224,236,${(.5 * a).toFixed(3)})`); g.addColorStop(.12, `rgba(200,212,230,${(.24 * a).toFixed(3)})`); g.addColorStop(1, 'rgba(190,204,226,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(X, y - 5); c.lineTo(X - L, y - 74); c.lineTo(X - L, y + 74); c.lineTo(X, y + 5); c.closePath(); c.fill(); } c.restore(); }
function mzMan(c, x, y, ang, walking) {      /* him from above: his walk, a free Wan clip between two of his painted top-down poses, and its mirror (wan-walk2.py, cut-wan-walk2.py: 20 frames in assets/yard-walk.webp, his arms swinging opposite his boots, build 738; owner: "i want the walk to look more natural and less toy like"), turned to the way he goes; the code figure below only if it is not in */
  const Wk = MZP.walk; if (Wk && Wk.complete && Wk.naturalWidth) { const NF = Math.max(1, Math.round(Wk.naturalWidth / 200)), f = Math.floor(MZ.walkF / 19.2 * NF) % NF, S = 46, L = MZ.light, dl = L ? Math.hypot(x - L[0], y - L[1]) || 1 : 1, sx = L ? (x - L[0]) / dl * 9 : 4, sy = L ? (y - L[1]) / dl * 9 : 5;
    c.fillStyle = 'rgba(2,3,6,.3)'; c.beginPath(); c.ellipse(x + sx, y + sy, 14, 11, Math.atan2(sy, sx), 0, 7); c.fill();      /* his shadow, cast away from the floodlight */
    c.save(); c.translate(x, y); c.rotate(ang); c.drawImage(Wk, f * 200, 0, 200, 200, -S * .5, -S * .5, S, S); c.restore(); return; }
  mzManCode(c, x, y, ang, walking);
}
function mzManCode(c, x, y, ang, walking) {      /* him from above, drawn in code (owner, Dec 20 2026: "let's get it live and use a simple code generated sprite"): forward is +x before turning */
  const ph = walking ? Math.sin(MZ.walkF * .45) : 0, k = 1.3;
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k);
  c.fillStyle = 'rgba(2,3,6,.32)'; c.beginPath(); c.ellipse(3, 4, 17, 12, 0, 0, 7); c.fill();      /* his shadow */
  c.fillStyle = '#23262b'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(ph * sd * 7 + 2, sd * 4.2, 4.6, 2.6, 0, 0, 7); c.fill(); }      /* his boots, one ahead then the other */
  c.fillStyle = '#4c5047'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(-ph * sd * 5, sd * 9.5, 5.2, 2.9, 0, 0, 7); c.fill(); }      /* his arms, swinging */
  c.fillStyle = '#5a5e55'; c.beginPath(); c.ellipse(0, 0, 6.5, 10.5, 0, 0, 7); c.fill();      /* his shoulders, the jacket */
  c.fillStyle = '#6b6c60'; c.beginPath(); c.roundRect ? c.roundRect(-12.5, -7.5, 9.5, 15, 3.5) : c.rect(-12.5, -7.5, 9.5, 15); c.fill();      /* the pack on his back */
  c.fillStyle = 'rgba(30,32,30,.35)'; c.fillRect(-11, -6, 1.2, 12); c.fillStyle = 'rgba(200,200,190,.12)'; c.fillRect(-12, -6.5, 7, 2);
  c.fillStyle = '#26221f'; c.beginPath(); c.arc(1.8, 0, 4.6, 0, 7); c.fill();      /* his head, short dark hair */
  c.fillStyle = 'rgba(190,180,165,.35)'; c.beginPath(); c.arc(5.2, 0, 1.6, 0, 7); c.fill();      /* a glimpse of his face's edge */
  c.restore();
}
