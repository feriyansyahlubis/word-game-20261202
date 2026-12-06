// The game's rules and state, with no drawing and no browser in it: the rack of letter
// tiles, the word being built, the timer, the score, the streak, and the twist — after
// every word is played, every tile shifts one step forward in the alphabet (A becomes B,
// Z wraps back to A). step() advances one fixed step and returns what happened as bit
// flags, so the caller can react without the world knowing about screens or sound.
import {
  FEEDBACK_SECONDS, HINT_COST, LETTER_BAG, LETTER_VALUE, MIN_WORD, RACK_SIZE,
  ROUND_SECONDS, SHIFT_COST, lengthBonus,
} from './config.js';
import { canSpell, findBestWord, isWord } from './words.js';
import { pickOne } from './random.js';

export const EVENT_WORD = 1;
export const EVENT_MISS = 2;
export const EVENT_SHIFT = 4;
export const EVENT_OVER = 8;

function nextLetter(letter) {
  return letter === 'Z' ? 'A' : String.fromCharCode(letter.charCodeAt(0) + 1);
}

/** What `letter` becomes after the next +1 shift — the SHIFT PREVIEW, in one place. */
export function shiftLetter(letter) {
  return nextLetter(letter);
}

export function scoreWord(word, streak) {
  let points = 0;
  for (const letter of word) points += LETTER_VALUE[letter.toUpperCase()] ?? 1;
  points += lengthBonus(word.length);
  // The streak pays a little extra, capped so a long run cannot run away with the score.
  points += Math.min(streak, 10) * 2;
  return points;
}

export function createWorld(random) {
  const state = {
    rack: [],
    picked: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    timeLeft: ROUND_SECONDS,
    elapsed: 0,
    words: [],
    feedback: { text: '', kind: '', until: 0 },
    shifts: 0,
    over: false,
    shiftFlash: 0,
    longestWord: '',
    bestWord: '',
    bestWordPoints: 0,
  };

  function drawLetter() {
    return pickOne(random, LETTER_BAG);
  }

  function dealRack() {
    state.rack = [];
    for (let index = 0; index < RACK_SIZE; index += 1) {
      state.rack.push({ letter: drawLetter(), id: index });
    }
  }

  function reset() {
    dealRack();
    state.picked = [];
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.timeLeft = ROUND_SECONDS;
    state.elapsed = 0;
    state.words = [];
    state.feedback = { text: '', kind: '', until: 0 };
    state.shifts = 0;
    state.over = false;
    state.shiftFlash = 0;
    state.longestWord = '';
    state.bestWord = '';
    state.bestWordPoints = 0;
  }

  /** The word the player has built from the picked tiles, as a string. */
  function currentWord() {
    return state.picked.map((index) => state.rack[index].letter).join('');
  }

  function setFeedback(text, kind) {
    state.feedback = { text, kind, until: state.elapsed + FEEDBACK_SECONDS };
  }

  function clearFeedbackIfStale() {
    if (state.feedback.text !== '' && state.elapsed >= state.feedback.until) {
      state.feedback = { text: '', kind: '', until: 0 };
    }
  }

  /** Shift every tile one step forward in the alphabet; the twist, in one place. */
  function shiftAll() {
    for (const tile of state.rack) tile.letter = nextLetter(tile.letter);
    state.shifts += 1;
    state.shiftFlash = 1.2;
  }

  /**
   * Pick (or unpick) the rack tile at `index`. Picking the same tile twice takes it back
   * out of the word; picking another tile appends its letter.
   */
  function pickTile(index) {
    if (state.over) return;
    const at = state.picked.indexOf(index);
    if (at !== -1) state.picked.splice(at, 1);
    else state.picked.push(index);
  }

  /**
   * Type a letter from the keyboard: pick the first unpicked tile holding it.
   * Returns true when a tile was picked; when the letter is not in the rack the
   * game answers instead of staying silent, so a wrong key never feels dead.
   */
  function typeLetter(letter) {
    if (state.over) return false;
    const wanted = letter.toUpperCase();
    for (let index = 0; index < state.rack.length; index += 1) {
      if (state.rack[index].letter === wanted && !state.picked.includes(index)) {
        state.picked.push(index);
        return true;
      }
    }
    setFeedback(`No '${wanted}' in your rack — SHIFT (Space) moves the letters!`, 'bad');
    return false;
  }

  function unpickLast() {
    state.picked.pop();
  }

  function clearWord() {
    state.picked = [];
  }

  /**
   * Submit the word being built. A real word scores, its tiles are replaced by fresh
   * letters, and then the whole rack shifts +1. Anything else is a miss: the streak
   * breaks and the word stays on screen to fix. Returns the event flags.
   */
  function submitWord() {
    if (state.over) return 0;
    const word = currentWord();
    if (word.length < MIN_WORD) {
      // A miss like any other: the streak breaks, so a too-short submit and a
      // not-a-word submit are judged the same way.
      state.streak = 0;
      setFeedback(`Need ${MIN_WORD}+ letters — keep building!`, 'bad');
      return EVENT_MISS;
    }
    if (!canSpell(word.toLowerCase(), state.rack.map((tile) => tile.letter))) {
      state.streak = 0;
      setFeedback('Those letters are not in your rack.', 'bad');
      return EVENT_MISS;
    }
    if (!isWord(word.toLowerCase())) {
      state.streak = 0;
      setFeedback(`"${word}" is not a word — try another!`, 'bad');
      return EVENT_MISS;
    }
    const points = scoreWord(word, state.streak);
    state.score += points;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.words.push({ word, points });
    if (word.length > state.longestWord.length) state.longestWord = word;
    if (points > state.bestWordPoints) {
      state.bestWordPoints = points;
      state.bestWord = word;
    }
    setFeedback(`+${points}  ${word} — and every letter shifts +1!`, 'good');
    const used = new Set(state.picked);
    state.picked = [];
    for (let index = 0; index < state.rack.length; index += 1) {
      if (used.has(index)) state.rack[index] = { letter: drawLetter(), id: state.rack[index].id };
    }
    shiftAll();
    return EVENT_WORD | EVENT_SHIFT;
  }

  /**
   * Shift the rack on purpose (the SHIFT button / Space key): the same +1 twist, without
   * playing a word, for a few points — the escape when no word fits the rack.
   */
  function manualShift() {
    if (state.over) return 0;
    state.score = Math.max(0, state.score - SHIFT_COST);
    state.picked = [];
    shiftAll();
    setFeedback(`Shifted +1  (−${SHIFT_COST} pts)`, 'info');
    return EVENT_SHIFT;
  }

  /**
   * Hint (the HINT button): name the best word this rack can spell right now and what
   * it scores, for a few points. The twist finally pays for itself — a hint turns the
   * moving alphabet into a plan instead of a tax. Returns the word, or null when no
   * word fits the rack at all.
   */
  function hint() {
    if (state.over) return null;
    const word = hintWord();
    if (word === null) {
      setFeedback('No word fits this rack — SHIFT (Space) moves the letters!', 'bad');
      return null;
    }
    const points = scoreWord(word, state.streak);
    state.score = Math.max(0, state.score - HINT_COST);
    setFeedback(`Hint: ${word.toUpperCase()} scores +${points}  (−${HINT_COST} pts)`, 'info');
    return word;
  }

  /** The best word the rack can spell right now, for the autopilot (and hints). */
  function hintWord() {
    return findBestWord(state.rack.map((tile) => tile.letter), (word) => scoreWord(word, state.streak));
  }

  function step(dt) {
    if (state.over) return 0;
    state.elapsed += dt;
    state.timeLeft = Math.max(0, ROUND_SECONDS - state.elapsed);
    if (state.shiftFlash > 0) state.shiftFlash = Math.max(0, state.shiftFlash - dt);
    clearFeedbackIfStale();
    if (state.timeLeft <= 0) {
      state.over = true;
      state.picked = [];
      return EVENT_OVER;
    }
    return 0;
  }

  reset();
  return {
    state, reset, step, pickTile, typeLetter, unpickLast, clearWord, submitWord,
    manualShift, hint, currentWord, hintWord, scoreWord, shiftLetter,
  };
}
