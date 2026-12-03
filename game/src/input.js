// Keyboard and pointer input. Held keys are not used here: letters are one-shot (each
// press picks a tile), and the action keys (start, submit, shift, pause) are queued as
// bit flags and taken once by the loop, so a press between two frames is never lost and
// never counted twice. Pointer clicks are queued with their canvas coordinates.

export const ACTION_CONFIRM = 1;
export const ACTION_SUBMIT = 2;
export const ACTION_BACKSPACE = 4;
export const ACTION_PAUSE = 8;
export const ACTION_CLEAR = 16;

// Space is the confirm key on the title and game-over screens — and, during play,
// the shift key: it is not a letter, so it never collides with typing a word.
const CONFIRM = new Set(['Space']);
const SUBMIT = new Set(['Enter']);
const BACKSPACE = new Set(['Backspace']);
const PAUSE = new Set(['Escape']);
const CLEAR = new Set(['Delete']);

export function createInput(target) {
  let actions = 0;
  let letters = '';
  const clicks = [];

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
    } else if (SUBMIT.has(event.code)) {
      if (!event.repeat) actions |= ACTION_SUBMIT;
    } else if (BACKSPACE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_BACKSPACE;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (CLEAR.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CLEAR;
    } else if (/^Key[A-Z]$/.test(event.code)) {
      if (!event.repeat) letters += event.code.slice(3);
    } else return;
    event.preventDefault();
  });
  target.addEventListener('pointerdown', (event) => {
    const rect = target.getBoundingClientRect();
    clicks.push({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  });

  return {
    /** The one-shot action presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** Letters typed since the last call, in order. */
    takeLetters() {
      const taken = letters;
      letters = '';
      return taken;
    },
    /** Pointer clicks since the last call, in canvas CSS pixels. */
    takeClicks() {
      return clicks.splice(0, clicks.length);
    },
  };
}
