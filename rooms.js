// Stand-ins for levels that are not in the game (build 630; owner: "you can remove all 1678 stuff entirely"). The engine still asks
// after these by name (RM: the 1678 game's Level 4, never brought over; HL: the old Level 3, hill.js; CR: the old Level 5, cross.js):
// each is a level that is never on. Level 3 is level3.js, Level 4 level4.js; Level 5 (the Cross) waits for the owner's design.
const RM = { on: false, HOLDS: [], stop() {}, start() {}, update() {}, draw() {}, touch() {}, key() {}, preload() {}, peek() { return {}; }, seen: {} };
const HL = { on: false, show: false, stop() {}, start() {}, update() {}, draw() {}, touch() {}, key() {}, peek() { return { ph: '' }; } };
const CR = { on: false, show: false, stop() {}, start() {}, update() {}, draw() {}, touch() {}, key() {}, choir() { return false; }, peek() { return { ph: '' }; } };
