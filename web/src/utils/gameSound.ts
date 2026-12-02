/**
 * Pure Web Audio API sound synthesizer for MoneyCare Academy mini-games.
 * - Zero external MP3/WAV files (0 KB asset overhead, 100% offline PWA safe).
 * - Gracefully handles iOS/Android autoplay policies without ever throwing.
 */

export type GameSoundEffect = 'swipe' | 'coin' | 'spend' | 'warning' | 'win' | 'lose';

const SOUND_MUTE_STORAGE_KEY = 'moneycare_academy_game_sound_muted_v1';

let sharedAudioCtx: AudioContext | null = null;
let cachedMuted: boolean | null = null;
const muteListeners = new Set<(muted: boolean) => void>();

export function isGameSoundMuted(): boolean {
  if (cachedMuted !== null) return cachedMuted;
  if (typeof localStorage === 'undefined') {
    cachedMuted = false;
    return false;
  }
  try {
    cachedMuted = localStorage.getItem(SOUND_MUTE_STORAGE_KEY) === 'true';
  } catch {
    cachedMuted = false;
  }
  return cachedMuted;
}

export function setGameSoundMuted(muted: boolean): void {
  cachedMuted = muted;
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(SOUND_MUTE_STORAGE_KEY, muted ? 'true' : 'false');
    } catch {
      // Ignore quota / privacy mode errors
    }
  }
  muteListeners.forEach((fn) => fn(muted));
}

export function toggleGameSoundMuted(): boolean {
  const next = !isGameSoundMuted();
  setGameSoundMuted(next);
  if (!next) {
    playGameSound('swipe');
  }
  return next;
}

export function subscribeGameSoundMute(listener: (muted: boolean) => void): () => void {
  muteListeners.add(listener);
  return () => {
    muteListeners.delete(listener);
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {
        // Blocked by autoplay policy until next user gesture — safe to ignore
      });
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function scheduleTone(
  ctx: AudioContext,
  startTime: number,
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine'
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, startTime);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + Math.min(0.015, durationSec * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + durationSec + 0.02);
}

/**
 * Play a gentle synthesized arcade feedback sound.
 * Never throws under any browser, SSR, or Node test environment.
 */
export function playGameSound(effect: GameSoundEffect): void {
  if (isGameSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    switch (effect) {
      case 'swipe':
        scheduleTone(ctx, now, 340, 520, 0.08, 0.05, 'triangle');
        break;
      case 'coin':
        scheduleTone(ctx, now, 880, 1175, 0.09, 0.06, 'sine');
        scheduleTone(ctx, now + 0.06, 1318, 1568, 0.12, 0.055, 'sine');
        break;
      case 'spend':
        scheduleTone(ctx, now, 420, 260, 0.12, 0.055, 'triangle');
        break;
      case 'warning':
        scheduleTone(ctx, now, 280, 220, 0.12, 0.065, 'sawtooth');
        scheduleTone(ctx, now + 0.13, 240, 190, 0.14, 0.055, 'sawtooth');
        break;
      case 'win':
        scheduleTone(ctx, now, 523, 523, 0.1, 0.06, 'triangle');
        scheduleTone(ctx, now + 0.09, 659, 659, 0.1, 0.06, 'triangle');
        scheduleTone(ctx, now + 0.18, 784, 784, 0.12, 0.065, 'triangle');
        scheduleTone(ctx, now + 0.28, 1046, 1046, 0.22, 0.07, 'sine');
        break;
      case 'lose':
        scheduleTone(ctx, now, 392, 349, 0.14, 0.06, 'triangle');
        scheduleTone(ctx, now + 0.14, 330, 262, 0.22, 0.06, 'triangle');
        break;
    }
  } catch {
    // Strictly swallow audio synthesis exceptions
  }
}
