let audioCtx: AudioContext | null = null;
let muted = false;

export function setMuted(value: boolean) {
  muted = value;
}

export function isMuted(): boolean {
  return muted;
}

function getContext(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playInspect() {
  tone(520, 0.07, 'triangle', 0.045);
  tone(680, 0.09, 'sine', 0.03, 0.03);
}

export function playClick() {
  tone(420, 0.045, 'triangle', 0.04);
}

export function playFlapClack() {
  tone(190, 0.045, 'square', 0.035);
  tone(120, 0.06, 'triangle', 0.03, 0.015);
}

export function playWrong() {
  tone(175, 0.16, 'sawtooth', 0.045);
  tone(140, 0.22, 'sawtooth', 0.04, 0.09);
}

export function playPickup() {
  tone(523.25, 0.12, 'triangle', 0.07, 0);
  tone(659.25, 0.14, 'triangle', 0.07, 0.07);
  tone(783.99, 0.22, 'sine', 0.065, 0.14);
}

export function playUnlock() {
  // Heavy bolt latch + warm chord
  tone(110, 0.12, 'square', 0.06, 0);
  tone(155, 0.1, 'triangle', 0.07, 0.05);
  tone(293.66, 0.35, 'triangle', 0.06, 0.12);
  tone(440, 0.42, 'sine', 0.055, 0.18);
  tone(587.33, 0.5, 'sine', 0.05, 0.25);
}

export function playVictory() {
  const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
  notes.forEach((n, idx) => {
    tone(n, 0.55, idx % 2 === 0 ? 'triangle' : 'sine', 0.065, idx * 0.11);
  });
}

export function playDTMF(key: string) {
  const rowFreqs: Record<string, number> = {
    '1': 697,
    '2': 697,
    '3': 697,
    '4': 770,
    '5': 770,
    '6': 770,
    '7': 852,
    '8': 852,
    '9': 852,
    '*': 941,
    '0': 941,
    '#': 941,
  };
  const colFreqs: Record<string, number> = {
    '1': 1209,
    '4': 1209,
    '7': 1209,
    '*': 1209,
    '2': 1336,
    '5': 1336,
    '8': 1336,
    '0': 1336,
    '3': 1477,
    '6': 1477,
    '9': 1477,
    '#': 1477,
  };
  const f1 = rowFreqs[key] ?? 770;
  const f2 = colFreqs[key] ?? 1336;
  tone(f1, 0.09, 'sine', 0.035);
  tone(f2, 0.09, 'sine', 0.035);
}

export function playPhoneBoot() {
  const notes = [587.33, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => {
    tone(f, 0.11, 'square', 0.025, i * 0.09);
  });
}

export function playRadioTick(proximity: number) {
  // proximity 0..1 where 1 = dead on 1963 kHz
  if (proximity > 0.94) {
    tone(880, 0.14, 'sine', 0.05);
    tone(660, 0.14, 'sine', 0.04, 0.06);
  } else {
    tone(240 + proximity * 320, 0.035, 'sawtooth', 0.015 * (1 - proximity * 0.5));
  }
}

export function playStadiumChime() {
  tone(523.25, 0.2, 'triangle', 0.065, 0);
  tone(659.25, 0.2, 'triangle', 0.065, 0.12);
  tone(783.99, 0.2, 'triangle', 0.065, 0.24);
  tone(1046.5, 0.55, 'sine', 0.075, 0.36);
}
