# பரமபதம் · Paramapadham

The traditional Tamil Paramapadham (snakes and ladders) board game, as an installable web app (PWA) that works offline.

**Play:** https://bkar81.github.io/Paramapadham/

- 2–4 players on one device; any player can be the computer (🤖)
- Brass dhayakattai that tumble in 3D (same dice and sound as Dhayam)
- Two move modes, chosen at the start and locked: **Move for each roll** or **Move on final count**
- Coins hop square by square; ladder climbs with a happy tune, snake bites with a sad one
- Auto-pass to the next player can be turned on or off

## Rules
- Two dhayakattai, 0–3 each; two blanks = 12. **1, 5, 6, 12** roll again; **2, 3, 4** end the turn.
- A coin enters only with a **1** (onto square 1). Rolls before the 1 are not used; all rolls after it count.
- Ladder foot → climb. Snake head → slide to the tail. No cutting.
- Must land on **122 exactly**. Each-roll mode: a roll that goes past 122 is skipped. Final-count mode: going past 122 wastes the whole round.
- **122–132:** only 1s count. 5/6/12 give another roll without moving; 2/3/4 end the turn. After a 1 (or arriving on 122) the next roll must be a 1, otherwise the turn ends.
- First to 132 wins; play continues for the other places. When one player is left (or only computers), the game asks whether to continue.

Snakes: 17→6, 26→3, 43→21, 47→25, 55→33, 59→8, 75→10, 97→73, 106→1, 111→88, 113→109, 119→95, 121→100
Ladders: 16→28, 19→39, 30→50, 41→61, 52→72, 63→83, 65→105, 74→94, 79→117, 87→115

## Files
- `index.html` — the whole game in one file (images embedded)
- `manifest.json`, `sw.js`, icons — install + offline support
- `src/` — editable source: `engine.js` (rules), `index.src.html` (UI), `assets/`, `build.py` (rebuilds `index.html`), `test.js` (`node src/test.js`)
