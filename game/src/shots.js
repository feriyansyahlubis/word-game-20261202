// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh world, steered by a simple autopilot (take the best word the rack
// can spell, letter by letter; shift when no word fits), so the frame is what a short
// game really looks like and the same seed always gives the same frame.
import { STEP } from './config.js';
import { EVENT_OVER } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const PLAY_SECONDS = 28;
const END_LIMIT_SECONDS = 600;
/** Steps between autopilot decisions: one tile pick or submit per 0.4 s, a human pace. */
const DECIDE_EVERY_STEPS = 24;

/**
 * One autopilot decision: finish the word being built, start the best word the rack
 * can spell, or shift the rack when no word fits.
 */
function autopilot(world) {
  const current = world.currentWord();
  const hint = world.hintWord();
  if (hint === null) {
    world.manualShift();
    return;
  }
  const target = hint.toUpperCase();
  if (current !== '' && !target.startsWith(current)) {
    world.clearWord();
    return;
  }
  if (current === target) {
    world.submitWord();
    return;
  }
  world.typeLetter(target[current.length]);
}

/** A word the rack can spell, shifting the rack (up to 5 times) until one fits. */
function ensureHint(world) {
  let hint = world.hintWord();
  for (let attempt = 0; hint === null && attempt < 5; attempt += 1) {
    world.manualShift();
    hint = world.hintWord();
  }
  return hint;
}
/**
 * Play the autopilot forward `seconds`: one decision every 0.4 s, a human pace.
 */
function playForward(world, seconds) {
  let steps = 0;
  const limit = Math.ceil(seconds / STEP);
  while (world.state.elapsed < seconds && steps < limit) {
    if (steps % DECIDE_EVERY_STEPS === 0) autopilot(world);
    if (world.step(STEP) & EVENT_OVER) break;
    steps += 1;
  }
}

/**
 * Set `world` to the named scene (start, play, end or big; any other name is start)
 * and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name === 'big') {
    // The showcase moment: a real game in progress (20 s of autopilot, so the
    // score, streak and words list are genuine), then one staged rack spelling a
    // real 7-letter word under the real rules — the long word + big bonus the
    // ordinary mid-game frame almost never shows, because the +1 twist thins
    // vowels out of the rack. The frame stays honest: a legal rack, a dictionary
    // word, a score the rules themselves computed.
    playForward(world, 20);
    const showcase = 'CAPTAIN';
    world.state.rack = [...showcase].map((letter, index) => ({ letter, id: index }));
    world.clearWord();
    for (const letter of showcase) world.typeLetter(letter);
    world.submitWord();
    // The long word's feedback must stay visible; stage a second 7-letter word
    // fully typed — the word row 7/7 filled and the whole rack picked and lifted —
    // so this frame reads as a different MOMENT from the ordinary mid-game shot
    // at contact-sheet scale, not just different text. (The first version typed
    // only 4 letters of the next word, which left the frame one template with
    // shot 2.) The rack is a legal rack spelling a real dictionary word through
    // the real typeLetter path; it is not submitted, so the +86 CAPTAIN feedback
    // stays genuine.
    const second = 'NETWORK';
    world.state.rack = [...second].map((letter, index) => ({ letter, id: index }));
    world.clearWord();
    for (const letter of second) world.typeLetter(letter);
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    playForward(world, PLAY_SECONDS);
    // A fresh finish: play one more word so the feedback is on screen, then start the
    // next word so the frame shows a word in progress too.
    world.clearWord();
    const target = ensureHint(world);
    if (target !== null) {
      for (const letter of target) world.typeLetter(letter);
      world.submitWord();
      // The shift that finds the next word overwrites the feedback with its own note;
      // put the good-word feedback back so the frame shows the word that just scored.
      const scored = world.state.feedback;
      const next = ensureHint(world);
      if (world.state.feedback.kind === 'info') world.state.feedback = scored;
      if (next !== null) {
        world.typeLetter(next[0]);
        if (next.length > 1) world.typeLetter(next[1]);
      }
    }
    return { screen: SCREEN_PLAY, best: world.state.score };
  }
  playForward(world, END_LIMIT_SECONDS);
  return { screen: SCREEN_OVER, best: world.state.score };
}
