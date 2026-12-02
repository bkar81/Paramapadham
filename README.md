# பரமபதம் · Paramapadham

The traditional Tamil Paramapadham (snakes and ladders) board game, as an installable web app (PWA) that works offline.

**Play:** https://bkar81.github.io/Paramapadham/

- 2–7 players on one device (4 by default); any player can be the computer (🤖)
- 10 gem pawns to choose from — Red, Blue, Green, Amber, Diamond, Pearl, Black, Violet, Pink, Lavender — tap a pawn on the setup screen to change it (no two players the same); each has a matching velvet dice mat
- Brass dhayakattai that tumble in 3D (same dice and sound as Dhayam)
- Two move modes, chosen at the start and locked: **Move for each roll** or **Move on final count**
- Coins hop square by square; ladder climbs with a happy tune, snake bites with a sad one
- Auto-pass to the next player can be turned on or off
- 🎲 Random game: starts from a random mid-game position (nobody has finished; nobody stands on a snake head or ladder foot)
- 🔍 Board zoom for small phones (the moving coin is followed)
- 💾 Save / 📂 load games, ⏺ record games and ▶ play recordings
- 📜 Paramapadham history and 📜 Dhayakattai history pages
- Full screen by default (☰ menu to turn off), screen kept awake, phone Back button asks before leaving

## Rules
- Two dhayakattai, 0–3 each; two blanks = 12. **1, 5, 6, 12** roll again; **2, 3, 4** end the turn.
- A coin enters only with a **1** (onto square 1). Rolls before the 1 are not used; all rolls after it count.
- Ladder foot → climb. Snake head → slide to the tail. No cutting.
- Must land on **122 exactly**. A roll that would go past 122 wastes the **whole round** (both modes) and the turn passes at once; in each-roll mode the coin goes back to where the round started, cancelling any ladder or snake taken in that round.
- **122–132:** only 1s count. 5/6/12 give another roll without moving; 2/3/4 end the turn. After a 1 (or arriving on 122) the next roll must be a 1, otherwise the turn ends.
- First to 132 wins; play continues for the other places. When one player is left (or only computers), the game asks whether to continue.

Snakes: 17→6, 26→3, 43→21, 47→25, 55→33, 59→8, 75→10, 97→73, 106→1, 111→88, 113→109, 119→95, 121→100
Ladders: 16→28, 19→39, 30→50, 41→61, 52→72, 63→83, 65→105, 74→94, 79→117, 87→115

## Saved games and recordings
☰ menu → **💾 Save game to file** downloads `paramapadham-YYYY-MM-DD-HHMM.json`; **📂 Load saved game** (menu or start screen) continues from it.
**⏺ Start recording** / **Stop recording & save** (or tick "Record this game from the start") downloads `paramapadham-recording-….json` — it also stops and downloads by itself when the game ends. **▶ Play a recording** replays it (0.5 s between steps) with ⏸ pause and ⏹ stop, for screen-recording.

### Editing a saved game for testing
`game.players[]`: each player has `name`, `color` (`red`, `blue`, `green`, `honey` (Amber), `diamond`, `pearl`, `black`, `violet`, `pink`, `lavender`; older files with `gold`/`purple` load as violet), `auto` (computer), `pos` (`0` = not on the board yet, `1`–`132`), `rank` (finishing place or `null`).
Game level: `mode` (`each` = move for each roll, `total` = move on final count), `autoPass`, `turn` (index into players), `phase` (`roll`, `next`, `ask`, `over`), `ask` (`last`, `cpu`, `cpuLast` when phase is `ask`), `series` (the turn in progress, or `null`).
A test file can add `"test": {"title", "expect", "rolls": [6, 1, 5]}` — the pop-up shows what should happen and the dice show those values first, then random.
A recording holds a `start` game plus `events`: `roll {a,b,v}`, `next`, `answer {yes}`, `autoPass {on}`.

## Test scenarios
The `tests/` folder holds saved games for the tricky rules: entering with 1, ladder then snake, going past 122 (round wasted), the 121 snake, 1,1,1,3 from 120 in final-count mode, a wasted round, the 1s-only zone, the "continue for the last player?" and "only computers left" questions. Load one with **📂 Load saved game**; a pop-up says what will happen. Regenerate them with `node src/mktests.js`.

## Files
- `index.html` — the whole game in one file (images embedded)
- `manifest.json`, `sw.js`, icons — install + offline support
- `src/` — editable source: `engine.js` (rules), `index.src.html` (UI), `assets/`, `build.py` (rebuilds `index.html`), `test.js` (`node src/test.js`), `mktests.js` (test scenarios)
