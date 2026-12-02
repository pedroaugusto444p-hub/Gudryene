import {CUSTOM_PIANO_AUDIO_URL} from '../config/giftConfig';

// Gentle instrumental piano audio player.
// Uses CUSTOM_PIANO_AUDIO_URL if provided, otherwise synthesizes a soft
// felt-piano progression natively via Web Audio API (no external dependencies).

class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private isPlaying = false;
  private step = 0;

  // Gentle felt-piano arpeggio: Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7
  private readonly chords: number[][] = [
    [349.23, 440.0, 523.25, 659.25, 523.25, 440.0],
    [261.63, 329.63, 392.0, 493.88, 392.0, 329.63],
    [293.66, 349.23, 440.0, 523.25, 440.0, 349.23],
    [233.08, 293.66, 349.23, 440.0, 349.23, 293.66],
  ];

  public start(): boolean {
    if (this.isPlaying) return true;

    if (CUSTOM_PIANO_AUDIO_URL.trim()) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(CUSTOM_PIANO_AUDIO_URL.trim());
          this.audioEl.loop = true;
          this.audioEl.volume = 0.25;
        }
        void this.audioEl.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Fall back to synthesized piano if custom audio cannot play
      }
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext: typeof AudioContext})
        .webkitAudioContext;

    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(
      0.14,
      this.ctx.currentTime + 1.2,
    );

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1450, this.ctx.currentTime);

    this.masterGain.connect(lowpass);
    lowpass.connect(this.ctx.destination);

    this.isPlaying = true;
    this.step = 0;
    this.scheduleNextNote();
    return true;
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const chordIndex = Math.floor(this.step / 6) % this.chords.length;
    const noteIndex = this.step % 6;
    const freq = this.chords[chordIndex][noteIndex];

    if (noteIndex === 0) {
      this.playWarmBassNote(freq / 2, 4.0, 0.14);
    }

    this.playFeltPianoNote(freq, 2.7, 0.2);

    this.step += 1;
    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, 680);
  }

  private playFeltPianoNote(
    freq: number,
    duration: number,
    peakGain: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const harmEnv = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.028);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    harmEnv.gain.setValueAtTime(0.0001, now);
    harmEnv.gain.linearRampToValueAtTime(peakGain * 0.18, now + 0.02);
    harmEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.35);

    osc.connect(env);
    harmonic.connect(harmEnv);
    env.connect(this.masterGain);
    harmEnv.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  private playWarmBassNote(
    freq: number,
    duration: number,
    peakGain: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(
          Math.max(this.masterGain.gain.value, 0.0001),
          now,
        );
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore ramp errors on closed context
      }
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();
