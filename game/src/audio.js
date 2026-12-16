// audio.js — tiny synthesised theatre sounds. No audio files, no network:
// every chime is a few WebAudio oscillators shaped like a music box.

let ctx = null;
let enabled = true;

export function setSound(on) { enabled = on; }
export function soundOn() { return enabled; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function note(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure(); if (!ac || !enabled) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(gain, t + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

// A find: a rising music-box arpeggio that climbs with the streak.
export function playFind(streak = 0) {
  const base = 660 * Math.pow(2, Math.min(streak, 6) / 12);
  note(base, 0, 0.35, 'sine', 0.18);
  note(base * 1.25, 0.07, 0.35, 'sine', 0.16);
  note(base * 1.5, 0.14, 0.5, 'triangle', 0.15);
}
// A wrong click: a soft wooden thud, never a buzzer.
export function playMiss() {
  note(165, 0, 0.22, 'triangle', 0.20);
  note(124, 0.05, 0.28, 'sine', 0.16);
}
export function playHint() {
  note(1175, 0, 0.4, 'sine', 0.10);
  note(1568, 0.12, 0.55, 'sine', 0.09);
}
export function playTick() { note(880, 0, 0.08, 'square', 0.035); }
export function playWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
    note(f, i * 0.13, 0.55, i % 2 ? 'triangle' : 'sine', 0.16));
}
export function playLose() {
  [392, 330, 262].forEach((f, i) => note(f, i * 0.2, 0.5, 'triangle', 0.14));
}
export function playClick() { note(740, 0, 0.09, 'sine', 0.07); }
