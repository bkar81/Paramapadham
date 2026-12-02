// node src/mktests.js — writes the saved-game test scenarios into ../tests
const E = require('./engine.js'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'tests'); fs.mkdirSync(dir, { recursive: true });
const names = { honey: 'Amber', violet: 'Violet', pink: 'Pink', lavender: 'Lavender', blue: 'Blue', red: 'Red', green: 'Green' };
function base(mode, n = 2, autos = []) {
  return E.newGame(E.COLORS.slice(0, n).map((c, k) => ({ name: names[c], color: c, auto: !!autos[k] })), { mode, autoPass: true });
}
function out(file, title, expect, rolls, g) {
  const d = { app: 'paramapadham', type: 'save', version: 1, test: { title, expect, rolls }, savedAt: new Date().toISOString(), game: g };
  const err = E.validate(E.clone(g)); if (err) throw new Error(file + ': ' + err);
  fs.writeFileSync(path.join(dir, file), JSON.stringify(d, null, 1));
}
let g;
g = base('each'); g.players[1].pos = 30;
out('01-enter-with-1.json', 'Test 1: entering the board', 'Red is waiting. The 6 is not used (needs a 1 first), the 1 puts Red on square 1, then 5 and 3 take it to 6 and then 9. The 3 ends the turn.', [6, 1, 5, 3], g);

g = base('each'); g.players[0].pos = 40; g.players[1].pos = 30;
out('02-ladder-then-snake.json', 'Test 2: ladder, then snake (Move for each roll)', 'Red hops 40 → 45 → 51 → 52, climbs the ladder to 72, then the 3 lands on 75 — a snake — and Red slides down to 10.', [5, 6, 1, 3], g);

g = base('each'); g.players[0].pos = 115; g.players[1].pos = 30;
out('03-past-122-each-roll.json', 'Test 3: going past 122 (Move for each roll)', 'Red is on 115. The 5 takes it to 120 (roll again). The 6 would go past 122, so the whole round is wasted: a funny sound plays, Red goes back to 115 and the turn passes to Blue.', [5, 6], g);

g = base('each'); g.players[0].pos = 120; g.players[1].pos = 30;
out('04-120-snake-121.json', 'Test 4: the snake on 121', 'Red is on 120 and rolls a 1: it lands on 121, the snake, and slides to 100. The 1 gives another roll; the 2 takes Red to 102 and ends the turn.', [1, 2], g);

g = base('total'); g.players[0].pos = 120; g.players[1].pos = 30;
out('05-final-count-120.json', 'Test 5: 1, 1, 1, 3 from 120 (Move on final count)', 'The first two 1s reach 122 exactly, the third 1 counts in the 1s-only zone, so Red moves once to 123. The 3 is shown as not used and ends the turn.', [1, 1, 1, 3], g);

g = base('total'); g.players[0].pos = 118; g.players[1].pos = 30;
out('06-wasted-round.json', 'Test 6: a wasted round (Move on final count)', 'Red is on 118 and rolls 1 then 5: 124 is past 122, so the whole round is wasted. Red stays on 118 and the turn passes to Blue.', [1, 5], g);

g = base('each'); g.players[0].pos = 122; g.players[1].pos = 30;
out('07-ones-only-zone.json', 'Test 7: the 1s-only zone', 'Red is on 122. The 6 and 5 do not move it (roll again). The 1 and 1 move it to 124. The 5 that comes right after a 1 ends the turn at once.', [6, 5, 1, 1, 5], g);

g = base('each', 3); g.players[0].pos = 131; g.players[1].pos = 131; g.players[2].pos = 50;
out('08-continue-last-player.json', 'Test 8: one player left', 'Red rolls 1 and reaches 132 — 1st. Blue rolls 1 and reaches 132 — 2nd. Then the game asks whether to continue for Red, the last player.', [1, 1], g);

g = base('each', 3, [false, true, true]); g.players[0].pos = 131; g.players[1].pos = 60; g.players[2].pos = 70;
out('09-only-computers-left.json', 'Test 9: only computers left', 'Red (the only real player) rolls 1 and finishes 1st. Blue and Red are computers, so the game asks whether you want to watch the computers play.', [1], g);

console.log(fs.readdirSync(dir).join('\n'));
