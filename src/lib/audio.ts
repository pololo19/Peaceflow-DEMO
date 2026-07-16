// Synthesized tones via WebAudio so the demo needs no audio assets.
// The AudioContext is created lazily and resumed on the very first user
// interaction, which is what actually bypasses iOS Safari's autoplay block —
// creating it in advance does not.
let ctx: AudioContext | null = null;

export function primeAudio() {
  if (typeof window === "undefined") return;
  if (!ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") {
    void ctx.resume();
  }
}

function tone(freq: number, durationMs: number, delayMs = 0, type: OscillatorType = "sine", peakGain = 0.08) {
  if (!ctx) return;
  const startAt = ctx.currentTime + delayMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startAt);
  gain.gain.setValueAtTime(0, startAt);
  gain.gain.linearRampToValueAtTime(peakGain, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startAt + durationMs / 1000);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + durationMs / 1000 + 0.05);
}

export function playStart() {
  tone(660, 220, 0, "sine", 0.06);
}

export function playStop() {
  tone(330, 260, 0, "sine", 0.07);
}

export function playSecondTick() {
  tone(880, 90, 0, "sine", 0.035);
}

export function playCooldownEnd() {
  tone(523.25, 180, 0, "sine", 0.07);
  tone(659.25, 220, 160, "sine", 0.07);
  tone(783.99, 320, 340, "sine", 0.08);
}
