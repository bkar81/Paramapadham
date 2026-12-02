// node src/test.js — checks the Paramapadham rules
const E = require('./engine.js');
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.log('FAIL:', m); } }
function game(mode, pos = 0, opt = {}) {
  const g = E.newGame([{ name: 'A', color: 'red' }, { name: 'B', color: 'blue' }, ...(opt.third ? [{ name: 'C', color: 'red', auto: opt.thirdAuto }] : [])], { mode, autoPass: true });
  g.players[0].pos = pos; if (opt.bAuto) g.players[1].auto = true; return g;
}
function rolls(g, list) { const ev = []; for (const v of list) ev.push(...E.applyRoll(g, v)); return ev; }

// ---- entering ----
{ const g = game('each'); rolls(g, [6, 5, 3]); ok(g.players[0].pos === 0 && g.turn === 1, 'no 1: stays out, turn passes'); }
{ const g = game('each'); rolls(g, [6, 1, 5, 3]); ok(g.players[0].pos === 9, 'each: 6 dropped, 1 enters, 5+3 -> 9 got ' + g.players[0].pos); }
{ const g = game('total'); rolls(g, [6, 1, 5, 3]); ok(g.players[0].pos === 9, 'total: 6 dropped, 1 enters, +8 -> 9'); }
{ const g = game('each'); rolls(g, [1, 1, 2]); ok(g.players[0].pos === 4, 'each: enter then 1,2 -> 4 got ' + g.players[0].pos); }

// ---- snakes & ladders ----
{ const g = game('each', 109); rolls(g, [2]); ok(g.players[0].pos === 88, 'snake 111->88'); }
{ const g = game('each', 14); rolls(g, [2]); ok(g.players[0].pos === 28, 'ladder 16->28'); }
{ const g = game('each', 95); rolls(g, [2]); ok(g.players[0].pos === 73, 'snake 97->73'); }
{ const g = game('each', 40); rolls(g, [5, 6, 1, 3]); ok(g.players[0].pos === 10, 'each: chain ends at 75 snake -> 10'); }
{ const g = game('total', 40); rolls(g, [5, 6, 1, 4]); ok(g.players[0].pos === 56, 'total: 40+16 = 56 (no ladder on the way)'); }
{ const g = game('total', 89); rolls(g, [5, 1, 2]); ok(g.players[0].pos === 73, 'total: 89+8 = 97 snake -> 73'); }
{ const g = game('total', 40); const ev = rolls(g, [12]); ok(g.players[0].pos === 40 && g.turn === 0 && ev.length === 0, 'total: 12 rolls again, no move yet'); rolls(g, [2]); ok(g.players[0].pos === 54, 'total: 40+14 = 54, 52 ladder skipped'); }

// ---- exact landing on 122 ----
{ const g = game('total', 118); rolls(g, [4]); ok(g.players[0].pos === 122, 'total 118+4 = 122'); }
{ const g = game('total', 118); rolls(g, [1, 3]); ok(g.players[0].pos === 122, 'total 118+1+3 = 122'); }
{ const g = game('total', 118); rolls(g, [1, 2]); ok(g.players[0].pos === 100, 'total 118+3 = 121 snake -> 100'); }
{ const g = game('total', 118); rolls(g, [6]); ok(g.players[0].pos === 118 && g.turn === 1 && g.last.wasted, 'total 118+6 wasted, turn passes'); }
{ const g = game('total', 118); rolls(g, [1, 5]); ok(g.players[0].pos === 118 && g.turn === 1, 'total 118+1+5 wasted'); }
{ const g = game('each', 118); rolls(g, [6]); ok(g.players[0].pos === 118 && g.turn === 1 && g.last.wasted, 'each 118: 6 goes past 122 -> round wasted, turn passes at once'); }
{ const g = game('each', 118); rolls(g, [4]); ok(g.players[0].pos === 122, 'each 118: 4 -> 122'); }
{ const g = game('each', 115); rolls(g, [5, 6]); ok(g.players[0].pos === 115 && g.turn === 1, 'each 115: 5 -> 120, then 6 past 122 -> back to 115'); }
{ const g = game('each', 73); const ev = rolls(g, [6, 6]); ok(g.players[0].pos === 73 && ev.some(e => e.t === 'waste' && e.from === 117 && e.to === 73), 'each 73: 6 -> 79 ladder 117, 6 past 122 -> ladder cancelled, back to 73'); }
{ const g = game('each', 0); rolls(g, [1]); g.players[0].pos = 120; g.series.vpos = 120; rolls(g, [6]); ok(g.players[0].pos === 0 && g.turn === 1, 'entered this round then wasted -> back off the board'); }
{ const g = game('each', 120); rolls(g, [1]); ok(g.players[0].pos === 100, 'each 120: 1 -> 121 snake -> 100'); }
{ const g = game('each', 120); rolls(g, [5]); ok(g.players[0].pos === 120 && g.turn === 1, 'each 120: 5 past 122 -> wasted'); }

// ---- 122 to 132: only 1s ----
{ const g = game('total', 120); rolls(g, [1, 1, 1, 3]); ok(g.players[0].pos === 123 && g.last.rolls[3].st === 'unused', 'total 120: 1,1,1,3 -> 123, 3 not used'); }
{ const g = game('each', 120); rolls(g, [2]); ok(g.players[0].pos === 122 && g.turn === 1, 'each: 2 lands 122, turn ends'); }
{ const g = game('each', 120); rolls(g, [1]); ok(g.players[0].pos === 100, 'each 120 roll 1 -> snake'); }
{ const g = game('each', 122); rolls(g, [6, 5, 1, 1, 5]); ok(g.players[0].pos === 124 && g.turn === 1, 'zone: 6,5 ignored, 1,1 move, 5 after 1 passes turn'); }
{ const g = game('total', 122); rolls(g, [6, 5, 1, 1, 5]); ok(g.players[0].pos === 124 && g.turn === 1, 'zone total: same'); }
{ const g = game('each', 122); rolls(g, [3]); ok(g.players[0].pos === 122 && g.turn === 1, 'zone: 3 ends turn'); }
{ const g = game('each', 122); rolls(g, [12, 1, 12]); ok(g.players[0].pos === 123 && g.turn === 1, 'zone: 12 ok before a 1, not after'); }
{ const g = game('total', 118); rolls(g, [1, 1, 1, 1, 1, 6]); ok(g.players[0].pos === 123 && g.turn === 1, 'total 118: four 1s reach 122, fifth 1 ->123, 6 ends'); }
{ const g = game('each', 120); rolls(g, [2]); ok(g.players[0].pos === 122 && g.turn === 1, 'each 120: 2 -> 122'); }

// ---- finishing, ranks and prompts ----
{ const g = game('each', 131, { third: true }); rolls(g, [1]); ok(g.players[0].rank === 1 && g.turn === 1 && g.phase === 'roll', 'finish 1st, game continues with 3 players');
  g.players[1].pos = 131; rolls(g, [1]); ok(g.phase === 'ask' && g.ask === 'last', 'two done, one left -> ask continue for last'); E.answer(g, true); ok(g.turn === 2 && g.phase === 'roll', 'continue for last player'); }
{ const g = game('each', 131, { third: true }); rolls(g, [1]); g.players[1].pos = 131; rolls(g, [1]); E.answer(g, false); ok(g.over, 'no -> game over'); }
{ const g = game('each', 131, { bAuto: true, third: true, thirdAuto: true }); rolls(g, [1]); ok(g.phase === 'ask' && g.ask === 'cpu', 'only human finished -> ask watch computers'); E.answer(g, true); ok(g.phase === 'roll' && g.turn === 1, 'watching computers');
  g.players[1].pos = 131; rolls(g, [1]); ok(g.phase === 'roll' && g.turn === 2, 'after agreeing to watch, no second prompt'); }
{ const g = game('each', 131); rolls(g, [1]); ok(g.phase === 'ask' && g.ask === 'last', '2 players: winner then ask about last'); }
{ const g = game('each', 5); g.autoPass = false; rolls(g, [3]); ok(g.phase === 'next' && g.turn === 0, 'auto-pass off waits for Next'); E.next(g); ok(g.turn === 1 && g.phase === 'roll', 'Next passes'); }

// ---- random full games never break ----
for (const mode of ['each', 'total']) {
  for (let s = 0; s < 300; s++) {
    const g = E.newGame([{ name: 'A', color: 'red' }, { name: 'B', color: 'blue' }, { name: 'C', color: 'red' }, { name: 'D', color: 'green' }], { mode });
    let n = 0;
    while (!g.over && n < 20000) { n++; if (g.phase === 'ask') E.answer(g, true); else E.applyRoll(g, E.rollValue());
      g.players.forEach(q => { if (q.pos < 0 || q.pos > 132) throw new Error('bad pos ' + q.pos); }); }
    if (!g.over) { fail++; console.log('FAIL: game did not end', mode); break; }
    const ranks = g.players.map(q => q.rank).sort().join(); if (ranks !== '1,2,3,4') { fail++; console.log('FAIL ranks', ranks); break; }
  }
}
// ---- random start and file checks ----
for (let s = 0; s < 500; s++) { const g = E.randomGame([{ name: 'A', color: 'red' }, { name: 'B', color: 'blue' }, { name: 'C', color: 'red' }], { mode: 'each' });
  if (g.players.some(q => E.SNAKES[q.pos] || E.LADDERS[q.pos] || q.pos > 127 || q.pos === 1 || q.rank)) { fail++; console.log('FAIL random start', g.players.map(q => q.pos)); break; } }
pass++;
{ const g = game('total', 50); rolls(g, [5]); const c = E.clone(g); ok(E.validate(c) === null && c.players[0].pos === 50, 'mid-turn save validates'); }
{ const c = E.clone(game('each')); c.players[0].pos = 140; ok(E.validate(c) !== null, 'bad square rejected'); }
{ const c = E.clone(game('each')); c.mode = 'x'; ok(E.validate(c) !== null, 'bad mode rejected'); }
{ const c = E.clone(game('each')); c.players[1].color = 'red'; ok(E.validate(c) !== null, 'duplicate colour rejected'); }
{ const c = E.clone(game('each')); c.players[0].color = 'gold'; c.players[0].name = 'Gold'; ok(E.validate(c) === null && c.players[0].color === 'violet' && c.players[0].name === 'Violet', 'old gold file loads as purple'); }
for (const mode of ['each', 'total']) for (let s = 0; s < 100; s++) {
  const g = E.newGame(E.COLORS.slice(3, 10).map(c => ({ name: c, color: c })), { mode }); let n = 0;
  while (!g.over && n < 50000) { n++; if (g.phase === 'ask') E.answer(g, true); else E.applyRoll(g, E.rollValue()); }
  ok(g.over && g.players.map(q => q.rank).sort().join() === '1,2,3,4,5,6,7', '7-player game ends with ranks 1-7');
}
{ const c = E.clone(E.newGame(E.COLORS.slice(0, 7).map(c => ({ name: c, color: c })))); ok(E.validate(c) === null, '7-player save validates'); }
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
