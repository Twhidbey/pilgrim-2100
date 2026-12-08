// Level 3, the 2100 telling (the script app's Level 3 tab, scenes s13 to s19, approved by the owner Dec 8 2026): the stranger's
// offer on the road east, south in his car to the steel door under the blown mountain, Phillip, the ride down; or the straight road.
// For now only the WORDS live here (tools/make-voice.py reads this file to record them); the level itself is still to be built.
// Not yet loaded by index.html. Every name in this file starts L3 or is the stranger's code ST (one global scope, build 229).
const ST = 'Stranger';      // the book's Mr. Worldly Wiseman, never named; voice strangerC (owner, Dec 8: "C")
const L3_WORDS = {
  // Scene 1: the road east
  meet: [[ST, 'Evening. You are a long way from anywhere.'], [ST, 'That\'s a heavy pack.']],
  ask1: [[[PG, 'Where does this road go?'], [ST, 'East. Rough country, and worse past it.']],
         [[PG, 'I\'m going to the light.'], [ST, 'The light. Yes, I\'ve heard of it. A long, hard road.']],
         [[ST, 'Not a talker. That\'s all right.']]],
  // Scene 2: the stranger's offer
  offer: [[ST, 'There is a shelter at the foot of that mountain. Power. Food. A bed.'], [ST, 'And a man there who can take that pack off your back. Today.'],
          [PG, 'Off my back?'], [ST, 'I\'m going that way. Get in. You\'ll be there before dark.']],
  ask2: [[[PG, 'Show me the way.']], [[PG, 'I\'ll keep to the road.'], [ST, 'Suit yourself. It\'s your back.']], [[ST, 'The door\'s open.']]],
  // Scene 3: south, off the road
  drive: [[ST, 'Comfortable, isn\'t it? Most people never walk anywhere now.'], [ST, 'The man at the shelter is very good. He has helped a great many people.']],
  drop: [[ST, 'This is as far as I go. Just up the track. You can\'t miss the door.']],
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
  kept: [[PH, 'You kept to the road.'], [PG, 'A man said there was an easier way.'], [PH, 'There always is. It never takes the pack off.'], [PH, 'Go on. You\'re nearly at the gate.']],
};
