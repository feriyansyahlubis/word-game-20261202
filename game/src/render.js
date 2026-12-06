// Drawing only: the world's state and the current screen in, pixels out. The 1280x720
// playfield is scaled to fit the window and centred, the margin filled with the backdrop
// colour. Rounded letter tiles, canvas text for the HUD and the panels, and one alphabet
// rail along the bottom that keeps the twist — every letter shifts +1 — in view.
import { FIELD, FONT, HINT_COST, PALETTE, RACK_SIZE, ROUND_SECONDS, SHIFT_COST } from './config.js';
import { LETTER_VALUE } from './config.js';
import { shiftLetter } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** Geometry of the left column (x 24..880) and the right panel, in field pixels. */
const LEFT = { x: 24, width: 856, center: 452 };
const RACK = { y: 392, size: 76, gap: 10 };
const WORD = { y: 192, size: 64, gap: 8 };
const BUTTONS = { y: 542, height: 56, gap: 16 };
const RIGHT = { x: 912, width: 344, y: 84, height: 556 };
const TWIST = { y: 84, height: 44 };

function rackX(index) {
  const total = RACK_SIZE * RACK.size + (RACK_SIZE - 1) * RACK.gap;
  return LEFT.center - total / 2 + index * (RACK.size + RACK.gap);
}

function wordX(index) {
  const total = RACK_SIZE * WORD.size + (RACK_SIZE - 1) * WORD.gap;
  return LEFT.center - total / 2 + index * (WORD.size + WORD.gap);
}

function buttonRects() {
  const widths = [170, 110, 210, 110];
  const total = widths[0] + widths[1] + widths[2] + widths[3] + 3 * BUTTONS.gap;
  let x = LEFT.center - total / 2;
  return widths.map((width) => {
    const rect = { x, y: BUTTONS.y, width, height: BUTTONS.height };
    x += width + BUTTONS.gap;
    return rect;
  });
}

export function createRenderer(canvas) {
  const context = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };
  const fonts = new Map();

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.scale = Math.min(width / FIELD.width, height / FIELD.height);
    view.x = (width - FIELD.width * view.scale) / 2;
    view.y = (height - FIELD.height * view.scale) / 2;
  }

  function font(size, weight = '') {
    const key = `${weight}${size}`;
    if (!fonts.has(key)) fonts.set(key, `${weight} ${size}px ${FONT}`);
    return fonts.get(key);
  }

  function text(value, x, y, size, color, align = 'left', weight = '') {
    context.font = font(size, weight);
    context.fillStyle = color;
    context.textAlign = align;
    context.textBaseline = 'alphabetic';
    context.fillText(value, x, y);
  }

  function roundRect(x, y, width, height, radius) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + width, y, x + width, y + height, radius);
    context.arcTo(x + width, y + height, x, y + height, radius);
    context.arcTo(x, y + height, x, y, radius);
    context.arcTo(x, y, x + width, y, radius);
    context.closePath();
  }

  function tile(x, y, size, letter, fill, edge, textColor, lift = 0) {
    roundRect(x, y - lift, size, size, 10);
    context.fillStyle = fill;
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = edge;
    context.stroke();
    if (letter !== '') {
      text(letter, x + size / 2, y - lift + size / 2 + 15, 34, textColor, 'center', '700');
      const value = LETTER_VALUE[letter] ?? 1;
      text(String(value), x + size - 10, y - lift + size - 8, 13, textColor, 'right', '700');
    }
  }

  function drawBoard() {
    context.fillStyle = PALETTE.board;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    context.strokeStyle = PALETTE.boardEdge;
    context.lineWidth = 2;
    for (let x = 0; x < FIELD.width; x += 64) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, FIELD.height);
      context.stroke();
    }
    // The alphabet rail: the twist, always in view — a bold band, not a faint line,
    // so it still reads as a deliberate strip when the frame is shrunk to a thumbnail.
    context.fillStyle = PALETTE.panel;
    context.fillRect(0, FIELD.height - 40, FIELD.width, 40);
    context.fillStyle = PALETTE.panelEdge;
    context.fillRect(0, FIELD.height - 40, FIELD.width, 2);
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    context.font = font(20, '800');
    context.fillStyle = PALETTE.shift;
    context.textAlign = 'center';
    context.textBaseline = 'alphabetic';
    for (let index = 0; index < alphabet.length; index += 1) {
      context.fillText(alphabet[index], 40 + index * 46, FIELD.height - 12);
    }
  }

  function drawHud(state, best) {
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, FIELD.width, 64);
    text('SHIFTSPELL', 24, 42, 26, PALETTE.accent, 'left', '800');
    const seconds = Math.ceil(state.timeLeft);
    const timer = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    const timerColor = seconds <= 15 ? PALETTE.bad : PALETTE.text;
    text(timer, FIELD.width / 2, 44, 32, timerColor, 'center', '800');
    // Timer bar under the time.
    const barWidth = 220;
    const barX = FIELD.width / 2 - barWidth / 2;
    context.fillStyle = PALETTE.panelEdge;
    context.fillRect(barX, 54, barWidth, 5);
    context.fillStyle = seconds <= 15 ? PALETTE.bad : PALETTE.accent;
    context.fillRect(barX, 54, barWidth * (state.timeLeft / ROUND_SECONDS), 5);
    text(`SCORE ${state.score}`, FIELD.width - 24, 30, 24, PALETTE.text, 'right', '700');
    text(`BEST ${best}`, FIELD.width - 24, 56, 16, PALETTE.muted, 'right');
  }

  function drawTwistBanner() {
    roundRect(LEFT.x, TWIST.y, LEFT.width, TWIST.height, 10);
    context.fillStyle = PALETTE.panel;
    context.fill();
    context.lineWidth = 2;
    context.strokeStyle = PALETTE.panelEdge;
    context.stroke();
    text('THE TWIST:', LEFT.x + 18, TWIST.y + 29, 18, PALETTE.shift, 'left', '800');
    text('after every word, ALL letters shift +1  (A→B→C … Z→A)', LEFT.x + 132, TWIST.y + 29, 18, PALETTE.text, 'left');
  }

  function drawCurrentWord(state) {
    // One label for the word row — the instructions live in the banner and the
    // title screen, so this screen keeps only the feedback line below it.
    text('YOUR WORD', LEFT.center, WORD.y - 16, 16, PALETTE.muted, 'center', '700');
    for (let index = 0; index < RACK_SIZE; index += 1) {
      const letter = index < state.picked.length ? state.rack[state.picked[index]].letter : '';
      const x = wordX(index);
      if (letter === '') {
        roundRect(x, WORD.y, WORD.size, WORD.size, 10);
        context.fillStyle = PALETTE.panel;
        context.fill();
        context.setLineDash([6, 6]);
        context.lineWidth = 2;
        context.strokeStyle = PALETTE.dim;
        context.stroke();
        context.setLineDash([]);
      } else {
        tile(x, WORD.y, WORD.size, letter, PALETTE.currentTile, PALETTE.currentTileEdge, PALETTE.tileText);
      }
    }
    // Feedback only when there is feedback: the idle hints ("spell a word, then
    // ENTER…", "keep going…") were grey texture at thumbnail scale and the title
    // screen already teaches the controls.
    if (state.feedback.text !== '') {
      const color = state.feedback.kind === 'good' ? PALETTE.good : state.feedback.kind === 'bad' ? PALETTE.bad : PALETTE.shift;
      text(state.feedback.text, LEFT.center, WORD.y + 118, 26, color, 'center', '700');
    }
  }

  function drawRack(state) {
    text('YOUR RACK', LEFT.center, RACK.y - 42, 16, PALETTE.muted, 'center', '700');
    for (let index = 0; index < RACK_SIZE; index += 1) {
      const tileState = state.rack[index];
      const picked = state.picked.includes(index);
      const x = rackX(index);
      if (picked) {
        tile(x, RACK.y, RACK.size, tileState.letter, PALETTE.tilePicked, PALETTE.tilePickedEdge, PALETTE.tileText, 12);
        context.fillStyle = PALETTE.tilePicked;
        context.beginPath();
        context.moveTo(x + RACK.size / 2 - 8, RACK.y - 20);
        context.lineTo(x + RACK.size / 2 + 8, RACK.y - 20);
        context.lineTo(x + RACK.size / 2, RACK.y - 32);
        context.closePath();
        context.fill();
      } else {
        tile(x, RACK.y, RACK.size, tileState.letter, PALETTE.tile, PALETTE.tileEdge, PALETTE.tileText);
      }
      if (state.shiftFlash > 0) {
        // The +1 sits inside the tile's top-left corner, so it never crowds the labels.
        context.globalAlpha = Math.min(1, state.shiftFlash / 0.4);
        const lift = picked ? 12 : 0;
        text('+1', x + 9, RACK.y - lift + 19, 18, PALETTE.shift, 'left', '800');
        context.globalAlpha = 1;
      }
    }
    // SHIFT PREVIEW: a row of small tiles under the rack showing what every tile
    // becomes after the next +1 shift, so the player can plan the word after next.
    // Honest limit: it is exact for a manual SHIFT and for tiles the next word
    // does not use — but tiles a word uses are replaced by fresh random letters
    // first, so their preview letters never appear after a word is played.
    const previewSize = 44;
    const previewGap = 6;
    const previewTotal = RACK_SIZE * previewSize + (RACK_SIZE - 1) * previewGap;
    const previewX0 = LEFT.center - previewTotal / 2;
    const previewY = RACK.y + RACK.size + 14;
    text('NEXT SHIFT →', previewX0 - 16, previewY + previewSize / 2 + 5, 14, PALETTE.shift, 'right', '800');
    for (let index = 0; index < RACK_SIZE; index += 1) {
      const px = previewX0 + index * (previewSize + previewGap);
      roundRect(px, previewY, previewSize, previewSize, 8);
      context.fillStyle = PALETTE.panel;
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = PALETTE.shift;
      context.stroke();
      text(shiftLetter(state.rack[index].letter), px + previewSize / 2, previewY + previewSize / 2 + 8, 24, PALETTE.shift, 'center', '700');
    }
  }

  function drawButtons() {
    const rects = buttonRects();
    const labels = [
      { text: 'SUBMIT  (Enter)', fill: '#2e7d32', edge: '#57a75a', color: '#ffffff' },
      { text: 'CLEAR  (Del)', fill: PALETTE.panel, edge: PALETTE.panelEdge, color: PALETTE.text },
      { text: `SHIFT +1  (Space)  −${SHIFT_COST}`, fill: '#8a4b12', edge: PALETTE.shift, color: '#ffffff' },
      { text: `HINT  (−${HINT_COST})`, fill: '#5b3a8e', edge: PALETTE.accent2, color: '#ffffff' },
    ];
    for (let index = 0; index < rects.length; index += 1) {
      const rect = rects[index];
      const label = labels[index];
      roundRect(rect.x, rect.y, rect.width, rect.height, 12);
      context.fillStyle = label.fill;
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = label.edge;
      context.stroke();
      text(label.text, rect.x + rect.width / 2, rect.y + 36, 18, label.color, 'center', '700');
    }
    // No hint line under the buttons: the banner already says what SHIFT does,
    // and the HINT button labels itself — a fourth grey sentence was only noise
    // at thumbnail scale.
  }

  function drawSidePanel(state) {
    roundRect(RIGHT.x, RIGHT.y, RIGHT.width, RIGHT.height, 14);
    context.fillStyle = PALETTE.panel;
    context.fill();
    context.lineWidth = 2;
    context.strokeStyle = PALETTE.panelEdge;
    context.stroke();
    text('WORDS PLAYED', RIGHT.x + 20, RIGHT.y + 34, 18, PALETTE.accent, 'left', '800');
    text(`STREAK ×${state.streak}`, RIGHT.x + RIGHT.width - 20, RIGHT.y + 34, 18, PALETTE.good, 'right', '800');
    context.fillStyle = PALETTE.panelEdge;
    context.fillRect(RIGHT.x + 20, RIGHT.y + 48, RIGHT.width - 40, 2);
    if (state.words.length === 0) {
      text('No words yet —', RIGHT.x + RIGHT.width / 2, RIGHT.y + 110, 18, PALETTE.muted, 'center');
      text('your first word starts the streak.', RIGHT.x + RIGHT.width / 2, RIGHT.y + 138, 18, PALETTE.muted, 'center');
    } else {
      const shown = state.words.slice(-12);
      for (let index = 0; index < shown.length; index += 1) {
        const entry = shown[index];
        const y = RIGHT.y + 84 + index * 30;
        text(`${state.words.length - shown.length + index + 1}. ${entry.word}`, RIGHT.x + 20, y, 19, PALETTE.text, 'left', '600');
        text(`+${entry.points}`, RIGHT.x + RIGHT.width - 20, y, 19, PALETTE.good, 'right', '700');
      }
    }
    context.fillStyle = PALETTE.panelEdge;
    context.fillRect(RIGHT.x + 20, RIGHT.y + RIGHT.height - 86, RIGHT.width - 40, 2);
    text(`SHIFTS SO FAR: ${state.shifts}`, RIGHT.x + 20, RIGHT.y + RIGHT.height - 52, 17, PALETTE.shift, 'left', '700');
    text(`WORDS: ${state.words.length}`, RIGHT.x + RIGHT.width - 20, RIGHT.y + RIGHT.height - 52, 17, PALETTE.muted, 'right', '700');
    // No footer tip line: the scoring is already visible in the points column,
    // and one more grey sentence only added thumbnail noise.
  }

  function drawPanel(title, lines, prompt, titleColor = PALETTE.text, options = {}) {
    const width = options.width ?? 760;
    const height = options.height ?? (150 + lines.length * 36 + 70);
    const x = options.x ?? (FIELD.width - width) / 2;
    const y = options.y ?? (FIELD.height - height) / 2;
    const center = x + width / 2;
    context.fillStyle = `rgba(10, 7, 20, ${options.dim ?? 0.72})`;
    context.fillRect(0, 0, FIELD.width, FIELD.height);
    roundRect(x, y, width, height, 18);
    context.fillStyle = PALETTE.panel;
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = PALETTE.panelEdge;
    context.stroke();
    text(title, center, y + 72, 52, titleColor, 'center', '800');
    for (let index = 0; index < lines.length; index += 1) {
      const line = lines[index];
      text(line.text, center, y + 128 + index * 36, line.size ?? 21, line.color ?? PALETTE.muted, 'center', line.weight ?? '');
    }
    text(prompt, center, y + height - 34, 23, PALETTE.accent, 'center', '700');
  }

  const TITLE_LINES = [
    { text: 'The word game where your letters move.', size: 26, color: PALETTE.text, weight: '700' },
    { text: 'THE TWIST: after every word, EVERY letter shifts +1 (A→B, Z→A).', size: 22, color: PALETTE.shift, weight: '700' },
    { text: 'Plan ahead — the next shift may spell the word you want.  •  90 seconds.', size: 20 },
    { text: 'Click tiles or type letters  •  ENTER submit  •  BKSP undo  •  SPACE shift  •  HINT names the best word (−5)', size: 19, color: PALETTE.text },
  ];

  /** Paint one frame: the board, then the HUD or a panel for the screen the game is on. */
  function draw(state, screen, best) {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.fillStyle = PALETTE.backdrop;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    drawBoard();
    if (screen === SCREEN_TITLE) {
      drawRack(state);
      const lines = [...TITLE_LINES];
      lines.push({ text: `Best score: ${best}`, size: 20, color: PALETTE.accent, weight: '700' });
      // The title panel sits at the top with a light dim, so the rack and its SHIFT
      // PREVIEW stay fully visible below it instead of hiding behind the modal.
      drawPanel('SHIFTSPELL', lines, 'Press SPACE or click to play', PALETTE.text, { width: 880, height: 330, y: 56, dim: 0.45 });
      return;
    }
    drawHud(state, best);
    drawTwistBanner();
    drawCurrentWord(state);
    drawRack(state);
    drawButtons();
    drawSidePanel(state);
    if (screen === SCREEN_PAUSED) {
      drawPanel('Paused', [
        { text: 'The letters will wait for you.', size: 22 },
        { text: `Score so far: ${state.score}`, size: 22, color: PALETTE.text, weight: '700' },
      ], 'Press ESC to resume');
    } else if (screen === SCREEN_OVER) {
      const lines = [
        { text: `FINAL SCORE  ${state.score}`, size: 30, color: PALETTE.accent, weight: '800' },
        { text: `Best: ${best}   •   Words played: ${state.words.length}   •   Best streak: ×${state.bestStreak}`, size: 21, color: PALETTE.text },
        { text: state.longestWord === '' ? 'No words played this round.' : `Longest word: ${state.longestWord}   •   Best word: ${state.bestWord} (+${state.bestWordPoints})`, size: 21 },
        { text: `The rack shifted ${state.shifts} times.`, size: 21 },
      ];
      drawPanel("TIME'S UP!", lines, 'Press SPACE or click to play again', PALETTE.accent, { width: 700, x: 100, dim: 0.85 });
    }
  }

  /** Convert canvas CSS-pixel coordinates to field coordinates. */
  function toField(clientX, clientY) {
    const ratio = window.devicePixelRatio || 1;
    return {
      x: (clientX * ratio - view.x) / view.scale,
      y: (clientY * ratio - view.y) / view.scale,
    };
  }

  /** What a click at field coordinates hits, if anything: a rack tile or a button. */
  function hitTest(x, y) {
    for (let index = 0; index < RACK_SIZE; index += 1) {
      if (x >= rackX(index) && x <= rackX(index) + RACK.size && y >= RACK.y && y <= RACK.y + RACK.size) {
        return { kind: 'tile', index };
      }
    }
    const rects = buttonRects();
    const ids = ['submit', 'clear', 'shift', 'hint'];
    for (let index = 0; index < rects.length; index += 1) {
      const rect = rects[index];
      if (x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height) {
        return { kind: 'button', id: ids[index] };
      }
    }
    return null;
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, toField, hitTest };
}
