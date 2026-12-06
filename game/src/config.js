// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Seconds in one round; the round ends when the timer reaches zero. */
export const ROUND_SECONDS = 90;

/** Tiles in the rack. */
export const RACK_SIZE = 7;

/** Shortest word the game accepts. */
export const MIN_WORD = 3;

/** Points a voluntary shift costs (the SHIFT button / Space key). */
export const SHIFT_COST = 10;

/** Points a hint costs (the HINT button): it names the best word the rack can spell. */
export const HINT_COST = 5;

/** How long a feedback message stays on screen, in seconds. */
export const FEEDBACK_SECONDS = 1.8;

/** Letter values, Scrabble-style: common letters are cheap, rare ones pay. */
export const LETTER_VALUE = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

/**
 * The bag fresh rack letters are drawn from: each letter appears as often as it is common
 * in English, so racks usually hold vowels and common consonants, rarely a Q or Z.
 */
export const LETTER_BAG =
  'AAAAAAAAA' + 'BB' + 'CC' + 'DDDD' + 'EEEEEEEEEEEE' + 'FF' + 'GGG' + 'HH' + 'IIIIIIIII' +
  'J' + 'K' + 'LLLL' + 'MM' + 'NNNNNN' + 'OOOOOOOO' + 'PP' + 'Q' + 'RRRRRR' + 'SSSS' +
  'TTTTTT' + 'UUUU' + 'VV' + 'WW' + 'X' + 'YY' + 'Z';

/**
 * Points for a word of a given length, on top of its letters' values.
 * Long words pay far more than short-word spam: 10 points per letter past the
 * minimum, plus a bonus that makes a 6- or 7-letter word the round's big moment.
 * (A 3-letter word gets 0 here; a 7-letter word gets 55 — before the streak.)
 */
export function lengthBonus(length) {
  return 10 * (length - MIN_WORD) + (length >= 6 ? 15 : 0);
}

export const PALETTE = {
  backdrop: '#141021',
  board: '#1d1830',
  boardEdge: '#2c2450',
  panel: '#241d3d',
  panelEdge: '#3a2f66',
  tile: '#f7c948',
  tileEdge: '#c99a1e',
  tilePicked: '#7ee081',
  tilePickedEdge: '#3da648',
  tileText: '#241a05',
  currentTile: '#8ecae6',
  currentTileEdge: '#4a90b8',
  text: '#f4f1ff',
  muted: '#a49cc9',
  good: '#7ee081',
  bad: '#ff6b6b',
  accent: '#f7c948',
  accent2: '#c77dff',
  shift: '#ff9f5a',
  dim: '#6f6794',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'shiftspell.best';
