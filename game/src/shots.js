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
 * Set `world` to the named scene (start, play or end; any other name is start) and return
 * the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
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
