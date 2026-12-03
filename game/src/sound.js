// Tiny WebAudio bleeps: a click for picking a tile, a rising chime for a good word, a
// low buzz for a miss, and a slide whistle-ish sweep for the alphabet shift. Sound is
// optional and lazy: nothing is created until the first user gesture, and every call is
// safe to make before that (or where audio is unavailable).

export function createSound() {
  let context = null;

  function ensure() {
    if (context !== null) return context;
    try {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    } catch {
      return null;
    }
    return context;
  }

  function tone(frequency, seconds, type, gain, when = 0) {
    const audio = ensure();
    if (audio === null) return;
    try {
      const oscillator = audio.createOscillator();
      const envelope = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      envelope.gain.setValueAtTime(0, audio.currentTime + when);
      envelope.gain.linearRampToValueAtTime(gain, audio.currentTime + when + 0.01);
      envelope.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + when + seconds);
      oscillator.connect(envelope);
      envelope.connect(audio.destination);
      oscillator.start(audio.currentTime + when);
      oscillator.stop(audio.currentTime + when + seconds + 0.05);
    } catch {
      // Audio is decoration: a failure here never breaks the game.
    }
  }

  function sweep(from, to, seconds) {
    const audio = ensure();
    if (audio === null) return;
    try {
      const oscillator = audio.createOscillator();
      const envelope = audio.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(from, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(to, audio.currentTime + seconds);
      envelope.gain.setValueAtTime(0.08, audio.currentTime);
      envelope.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + seconds);
      oscillator.connect(envelope);
      envelope.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + seconds + 0.05);
    } catch {
      // Audio is decoration: a failure here never breaks the game.
    }
  }

  return {
    /** Unlock audio on a user gesture (browsers block sound before one). */
    unlock() {
      ensure();
    },
    pick() {
      tone(660, 0.07, 'triangle', 0.08);
    },
    unpick() {
      tone(440, 0.06, 'triangle', 0.06);
    },
    good() {
      tone(523, 0.1, 'sine', 0.1);
      tone(659, 0.1, 'sine', 0.1, 0.08);
      tone(784, 0.16, 'sine', 0.1, 0.16);
    },
    miss() {
      tone(160, 0.18, 'sawtooth', 0.05);
    },
    shift() {
      sweep(300, 720, 0.22);
    },
    over() {
      tone(392, 0.14, 'sine', 0.1);
      tone(311, 0.14, 'sine', 0.1, 0.12);
      tone(262, 0.26, 'sine', 0.1, 0.24);
    },
  };
}
