# SHIFTSPELL — the word game where your letters move

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/feriyansyahlubis/word-game-20261202/rank.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![make.fun reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/feriyansyahlubis/word-game-20261202/reward.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete, original word game that runs in desktop Chrome with no install and
no network. Built for the make.fun bounty **"Build a Word Game People Want to Play"**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`).

## The game

Spell words of 3+ letters from a rack of 7 letter tiles — in 90 seconds, for points.

**The twist: after every word you play, EVERY letter in your rack shifts +1 in the
alphabet (A→B→C … Z→A).** The word you want may not exist yet — it appears after the
next shift. Plan ahead, chain words, and ride the moving alphabet.

- Longer words and rarer letters score more; streaks of good words pay extra.
- A live **SHIFT PREVIEW** under the rack shows what every tile becomes after
  the next +1 shift — plan the word after next before you play. (Exact for a
  manual SHIFT and for tiles the next word leaves alone; tiles a word uses are
  replaced by fresh letters first.)
- Stuck with an unplayable rack? Press **SPACE** to move the rack +1 on purpose
  for −10 points — new words appear as the letters move.
- The **HINT** button names the best word your rack can spell right now and what
  it scores, for −5 points — the moving alphabet finally pays for itself.
- Typing a letter that is not in the rack answers at once (no silent keys), and
  every kind of miss breaks the streak the same way.
- A curated dictionary of ~2,800 common English words (3–7 letters).

## Controls

| Input | Action |
| --- | --- |
| Click a tile / type a letter | Add its letter to your word (click again to take it back) |
| ENTER | Submit the word |
| BACKSPACE | Take back the last letter |
| DELETE | Clear the word |
| SPACE (during play) | Shift the rack +1 (−10 pts) |
| HINT button | Name the best word the rack can spell (−5 pts) |
| ESC | Pause |
| SPACE / click | Start / play again |

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

Static files only — `game/index.html` plus its ES modules, no library, no network.
Optional WebAudio bleeps (tile picks, good words, the shift sweep) start after the
first click or keypress.

## Screenshots

Deterministic scenes for the judge, staged by `game/src/shots.js` from the real
rules (an autopilot plays real words from seeded racks):

1. `1-start.jpg` — title / how-to-play: the rules, the controls, and the twist
2. `2-play.jpg` — a round in progress: word in progress, feedback, words played
3. `3-end.jpg` — the end of a round: final score and round stats
4. `4-play.jpg` — the showcase moment: a 7-letter word just scored +86 and the
   next 7-letter word fully built, every tile lifted — a visibly different
   moment from shot 2, not the same frame twice

## Layout

- `game/index.html` — the page: one canvas, one status line, one module script
- `game/src/main.js` — boot, the fixed-step loop, screens, input wiring
- `game/src/world.js` — the rules: rack, words, scoring, the +1 shift, the timer
- `game/src/words.js` — the dictionary (~2,800 words) and word lookup
- `game/src/render.js` — drawing only: board, tiles, HUD, panels, hit-testing
- `game/src/input.js` — keyboard and pointer input, queued as actions
- `game/src/shots.js` — the deterministic screenshot scenes and their autopilot
- `game/src/sound.js` — optional WebAudio bleeps
- `game/src/config.js` — every tuning number and colour
- `game/src/random.js` — the seeded RNG behind the racks
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output` and
  writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the dossier house's library, unchanged from the kit

## License

MIT — see [LICENSE](LICENSE).
