// Gentle romantic music-box arpeggio synthesized via Web Audio API
// Requires zero external audio assets and stops cleanly on toggle.

let audioCtx: AudioContext | null = null;
let loopTimer: number | null = null;
let isPlayingState = false;

const MELODY_NOTES = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  987.77, // B5
  880.0,  // A5
  659.25, // E5
  587.33, // D5
  698.46, // F5
  880.0,  // A5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
];

function playSoftNote(ctx: AudioContext, freq: number, delaySec: number, durationSec: number) {
  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.05);
}

function scheduleBar(ctx: AudioContext) {
  const step = 0.55;
  MELODY_NOTES.forEach((freq, idx) => {
    playSoftNote(ctx, freq, idx * step, 1.4);
  });
}

export function startInstrumental(): boolean {
  if (typeof window === 'undefined') return false;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!AudioContextClass) return false;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }

  stopInstrumental();
  isPlayingState = true;
  scheduleBar(audioCtx);

  const barDurationMs = MELODY_NOTES.length * 0.55 * 1000;
  loopTimer = window.setInterval(() => {
    if (audioCtx && isPlayingState) {
      scheduleBar(audioCtx);
    }
  }, barDurationMs);

  return true;
}

export function stopInstrumental(): void {
  isPlayingState = false;
  if (loopTimer !== null) {
    window.clearInterval(loopTimer);
    loopTimer = null;
  }
}
