// Zero-dependency Web Audio API synthesized mechanical micro-acoustics (< 80 lines)

let audioCtx: AudioContext | null = null;
let sfxEnabledState = false;

function getContext(): AudioContext | null {
  if (typeof window === "undefined" || !sfxEnabledState) return null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  peakGain: number,
  type: OscillatorType = "triangle"
) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.01);
}

export const acoustics = {
  setEnabled(enabled: boolean) {
    sfxEnabledState = enabled;
    if (enabled) {
      playTone(680, 320, 0.032, 0.035, "sine");
    }
  },
  playClick() {
    playTone(540, 210, 0.024, 0.032, "triangle");
  },
  playDetent() {
    playTone(920, 480, 0.018, 0.038, "sine");
  },
  playModeSwitch() {
    playTone(340, 620, 0.042, 0.036, "sine");
  },
  playConfirm() {
    playTone(440, 660, 0.05, 0.035, "sine");
    setTimeout(() => playTone(660, 880, 0.06, 0.03, "sine"), 55);
  },
};
