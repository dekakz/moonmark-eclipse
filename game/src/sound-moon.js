// sound-moon.js — tiny WebAudio bleeps: card snap, stamp chime, eclipse boom, win fanfare.

let audioContext = null;

function tone(frequency, seconds, type = 'sine', volume = 0.12, delay = 0) {
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    const start = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds);
  } catch {
    // Sound is decoration; a blocked AudioContext never stops the duel.
  }
}

export const playCardSnap = () => { tone(520, 0.09, 'triangle', 0.14); tone(780, 0.07, 'triangle', 0.1, 0.05); };
export const playStampChime = (stamps) => tone(660 + stamps * 220, 0.28, 'sine', 0.18);
export const playEclipseBoom = () => { tone(98, 0.7, 'sawtooth', 0.2); tone(1318, 0.5, 'sine', 0.16, 0.08); tone(1760, 0.6, 'sine', 0.14, 0.18); };
export const playHurtThud = () => tone(160, 0.22, 'square', 0.1);
export const playWinFanfare = () => [523, 659, 784, 1046].forEach((note, i) => tone(note, 0.35, 'triangle', 0.16, i * 0.13));
export const playLoseDrone = () => [392, 330, 262].forEach((note, i) => tone(note, 0.4, 'sine', 0.14, i * 0.16));
