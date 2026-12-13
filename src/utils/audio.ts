// Web Audio API synthesized sound effects, rich country-adaptive background music engine, and Indonesian narration
import { MusicThemeId } from '../types/game';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export type SoundEffectType =
  | 'click'
  | 'correct'
  | 'wrong'
  | 'coin'
  | 'travel'
  | 'levelup'
  | 'unlock';

export function playSound(type: SoundEffectType, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    wave: OscillatorType = 'sine',
    gainPeak = 0.12
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  switch (type) {
    case 'click':
      playTone(540, 0, 0.08, 'sine', 0.08);
      break;
    case 'correct':
      playTone(523.25, 0, 0.12, 'triangle', 0.14);
      playTone(659.25, 0.09, 0.14, 'triangle', 0.14);
      playTone(783.99, 0.18, 0.22, 'triangle', 0.14);
      break;
    case 'wrong':
      playTone(300, 0, 0.14, 'sine', 0.1);
      playTone(230, 0.12, 0.2, 'sine', 0.1);
      break;
    case 'coin':
      playTone(987.77, 0, 0.09, 'sine', 0.12);
      playTone(1318.51, 0.08, 0.18, 'sine', 0.12);
      break;
    case 'travel':
      playTone(392, 0, 0.16, 'sine', 0.08);
      playTone(493.88, 0.14, 0.16, 'sine', 0.09);
      playTone(587.33, 0.28, 0.28, 'sine', 0.1);
      break;
    case 'unlock':
    case 'levelup':
      playTone(523.25, 0, 0.12, 'triangle', 0.14);
      playTone(659.25, 0.11, 0.12, 'triangle', 0.14);
      playTone(783.99, 0.22, 0.12, 'triangle', 0.14);
      playTone(1046.5, 0.33, 0.35, 'triangle', 0.16);
      break;
  }
}

/* =========================================================
   RICH COUNTRY-ADAPTIVE MUSIC SEQUENCER
   Each region/country has its own authentic scale, tempo,
   instrument timbre, bassline, and soft rhythmic pulse!
   ========================================================= */

const FREQ: Record<string, number> = {
  C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.30, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, Db5: 554.37, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, Ab5: 830.61, A5: 880.0, Bb5: 932.33, C6: 1046.5,
};

interface ThemeScore {
  label: string;
  stepMs: number;
  leadWave: OscillatorType;
  harmonyWave: OscillatorType;
  filterHz: number;
  percussionStyle: 'soft' | 'samba' | 'gamelan' | 'march' | 'waltz';
  melody: (string | null)[];
  harmony: (string | null)[];
  bass: (string | null)[];
}

const MUSIC_THEMES: Record<MusicThemeId, ThemeScore> = {
  adventure: {
    label: 'Tema Petualangan Dunia',
    stepMs: 215,
    leadWave: 'triangle',
    harmonyWave: 'sine',
    filterHz: 1850,
    percussionStyle: 'soft',
    melody: [
      'G4', 'C5', 'E5', 'G5',  'E5', null, 'D5', 'E5',
      'F5', 'E5', 'D5', 'C5',  'D5', null, 'G4', null,
      'G4', 'C5', 'E5', 'G5',  'A5', 'G5', 'E5', 'C5',
      'D5', 'F5', 'E5', 'D5',  'C5', null, null, null,
    ],
    harmony: [
      'E4', null, 'G4', null,  'C5', null, 'B4', null,
      'A4', null, 'F4', null,  'G4', null, 'D4', null,
      'E4', null, 'G4', null,  'C5', null, 'G4', null,
      'F4', null, 'G4', null,  'E4', null, null, null,
    ],
    bass: [
      'C3', null, 'G3', null,  'C3', null, 'G3', null,
      'F3', null, 'C3', null,  'G3', null, 'D3', null,
      'C3', null, 'G3', null,  'A3', null, 'E3', null,
      'F3', null, 'G3', null,  'C3', null, 'G3', null,
    ],
  },
  gamelan: {
    label: 'Nuansa Gamelan Nusantara',
    stepMs: 240,
    leadWave: 'sine',
    harmonyWave: 'triangle',
    filterHz: 2200,
    percussionStyle: 'gamelan',
    // Pelog-inspired bright Indonesian chimes
    melody: [
      'E5', 'F5', 'B4', 'C5',  'E5', null, 'F5', 'E5',
      'C5', 'B4', 'F4', 'E4',  'B4', null, 'C5', null,
      'E5', 'F5', 'A5', 'F5',  'E5', 'C5', 'B4', 'C5',
      'E5', 'B4', 'F4', 'B4',  'E4', null, null, null,
    ],
    harmony: [
      'B4', null, 'E4', null,  'C5', null, 'B4', null,
      'E4', null, 'B3', null,  'F4', null, 'E4', null,
      'B4', null, 'C5', null,  'B4', null, 'E4', null,
      'B4', null, 'E4', null,  'B3', null, null, null,
    ],
    bass: [
      'E3', null, null, null,  'B3', null, null, null,
      'E3', null, null, null,  'B3', null, null, null,
      'C3', null, null, null,  'E3', null, null, null,
      'B3', null, null, null,  'E3', null, null, null,
    ],
  },
  east_asia: {
    label: 'Melodi Pentatonik Asia Timur',
    stepMs: 250,
    leadWave: 'triangle',
    harmonyWave: 'sine',
    filterHz: 1650,
    percussionStyle: 'soft',
    // Yo/Gong pentatonic (D E G A B)
    melody: [
      'D5', 'E5', 'G5', null,  'A5', 'G5', 'E5', 'D5',
      'E5', 'G5', 'B4', 'A4',  'G4', null, null, null,
      'A4', 'B4', 'D5', 'E5',  'G5', 'E5', 'D5', 'B4',
      'A4', 'G4', 'E4', 'G4',  'D4', null, null, null,
    ],
    harmony: [
      'G4', null, 'B4', null,  'D5', null, 'B4', null,
      'G4', null, 'E4', null,  'D4', null, null, null,
      'D4', null, 'G4', null,  'B4', null, 'G4', null,
      'E4', null, 'D4', null,  'G4', null, null, null,
    ],
    bass: [
      'D3', null, null, null,  'G3', null, null, null,
      'E3', null, null, null,  'G3', null, null, null,
      'D3', null, null, null,  'G3', null, null, null,
      'A3', null, null, null,  'D3', null, null, null,
    ],
  },
  middle_east: {
    label: 'Irama Padang Pasir & Oud',
    stepMs: 215,
    leadWave: 'triangle',
    harmonyWave: 'sine',
    filterHz: 1700,
    percussionStyle: 'march',
    // Hijaz scale (D Eb Fs G A Bb C)
    melody: [
      'D5', 'Eb5', 'Fs5', 'G5',  'Fs5', 'Eb5', 'D5', null,
      'A4', 'Bb4', 'C5', 'Bb4',  'A4', 'G4', 'Fs4', null,
      'D4', 'Fs4', 'G4', 'A4',   'Bb4', 'A4', 'G4', 'Fs4',
      'Eb4', 'Fs4', 'G4', 'Eb4', 'D4', null, null, null,
    ],
    harmony: [
      'A4', null, 'D4', null,  'A4', null, 'D4', null,
      'D4', null, 'G4', null,  'D4', null, 'A4', null,
      'Fs4', null, 'D4', null, 'G4', null, 'D4', null,
      'Eb4', null, 'D4', null, 'A3', null, null, null,
    ],
    bass: [
      'D3', null, 'A3', null,  'D3', null, 'A3', null,
      'G3', null, 'D3', null,  'D3', null, 'A3', null,
      'D3', null, 'A3', null,  'G3', null, 'D3', null,
      'Eb3', null, 'A3', null, 'D3', null, null, null,
    ],
  },
  latin_samba: {
    label: 'Samba & Bossa Nova Ceria',
    stepMs: 185,
    leadWave: 'triangle',
    harmonyWave: 'triangle',
    filterHz: 2000,
    percussionStyle: 'samba',
    melody: [
      'E5', null, 'G5', 'A5',  null, 'G5', 'E5', 'D5',
      'C5', 'D5', 'E5', null,  'G4', 'A4', 'C5', null,
      'F5', null, 'E5', 'D5',  null, 'C5', 'A4', 'C5',
      'D5', 'G5', 'E5', null,  'C5', null, null, null,
    ],
    harmony: [
      null, 'C5', null, 'E5',  null, 'C5', null, 'G4',
      null, 'A4', null, 'C5',  null, 'E4', null, 'G4',
      null, 'A4', null, 'C5',  null, 'F4', null, 'A4',
      null, 'B4', null, 'G4',  null, 'E4', null, null,
    ],
    bass: [
      'C3', null, null, 'G3',  'C3', null, 'G3', null,
      'A3', null, null, 'E3',  'A3', null, 'E3', null,
      'F3', null, null, 'C3',  'F3', null, 'C3', null,
      'G3', null, null, 'D3',  'C3', null, null, null,
    ],
  },
  mediterranean: {
    label: 'Gitar Klasik Mediterania',
    stepMs: 205,
    leadWave: 'triangle',
    harmonyWave: 'sine',
    filterHz: 1950,
    percussionStyle: 'soft',
    melody: [
      'E5', 'F5', 'E5', 'D5',  'C5', 'B4', 'A4', null,
      'A4', 'B4', 'C5', 'D5',  'E5', 'C5', 'B4', null,
      'E5', 'G5', 'F5', 'E5',  'D5', 'C5', 'B4', 'A4',
      'B4', 'C5', 'D5', 'B4',  'A4', null, null, null,
    ],
    harmony: [
      'C5', null, 'A4', null,  'E4', null, 'C4', null,
      'E4', null, 'A4', null,  'G4', null, 'E4', null,
      'C5', null, 'A4', null,  'F4', null, 'D4', null,
      'E4', null, 'G4', null,  'C4', null, null, null,
    ],
    bass: [
      'A3', null, 'E3', null,  'A3', null, 'E3', null,
      'F3', null, 'C3', null,  'E3', null, 'B3', null,
      'A3', null, 'E3', null,  'D3', null, 'A3', null,
      'E3', null, 'B3', null,  'A3', null, null, null,
    ],
  },
  slavic_folk: {
    label: 'Balalaika & Tari Rakyat Timur',
    stepMs: 190,
    leadWave: 'triangle',
    harmonyWave: 'triangle',
    filterHz: 1800,
    percussionStyle: 'march',
    melody: [
      'A4', 'C5', 'E5', 'A5',  'G5', 'F5', 'E5', null,
      'D5', 'F5', 'E5', 'D5',  'C5', 'B4', 'A4', null,
      'E4', 'A4', 'C5', 'E5',  'F5', 'E5', 'D5', 'C5',
      'B4', 'C5', 'D5', 'B4',  'A4', null, null, null,
    ],
    harmony: [
      null, 'E4', null, 'C5',  null, 'E4', null, 'C5',
      null, 'F4', null, 'D5',  null, 'E4', null, 'C5',
      null, 'E4', null, 'A4',  null, 'F4', null, 'D4',
      null, 'E4', null, 'G4',  null, 'C4', null, null,
    ],
    bass: [
      'A3', null, 'E3', null,  'A3', null, 'E3', null,
      'D3', null, 'A3', null,  'A3', null, 'E3', null,
      'A3', null, 'E3', null,  'D3', null, 'A3', null,
      'E3', null, 'B3', null,  'A3', null, null, null,
    ],
  },
  south_asia: {
    label: 'Sitar & Raga Asia Selatan',
    stepMs: 225,
    leadWave: 'sine',
    harmonyWave: 'triangle',
    filterHz: 1750,
    percussionStyle: 'soft',
    melody: [
      'C5', 'Db5', 'E5', 'F5',  'G5', 'F5', 'E5', 'Db5',
      'C5', 'E5', 'G5', 'Ab5',  'G5', 'F5', 'E5', null,
      'C5', 'B4', 'Ab4', 'G4',  'F4', 'E4', 'Db4', 'C4',
      'E4', 'G4', 'F4', 'Db4',  'C4', null, null, null,
    ],
    harmony: [
      'G4', null, 'C4', null,  'G4', null, 'C4', null,
      'G4', null, 'C4', null,  'G4', null, 'C4', null,
      'G4', null, 'C4', null,  'G4', null, 'C4', null,
      'G4', null, 'C4', null,  'G4', null, null, null,
    ],
    bass: [
      'C3', null, null, null,  'G3', null, null, null,
      'C3', null, null, null,  'G3', null, null, null,
      'C3', null, null, null,  'G3', null, null, null,
      'C3', null, 'G3', null,  'C3', null, null, null,
    ],
  },
  western_upbeat: {
    label: 'Jazz & Folk Petualang Barat',
    stepMs: 195,
    leadWave: 'triangle',
    harmonyWave: 'sine',
    filterHz: 2050,
    percussionStyle: 'samba',
    melody: [
      'C5', 'E5', 'G5', 'A5',  'G5', 'E5', 'D5', 'C5',
      'D5', 'F5', 'A5', 'G5',  'E5', null, 'C5', null,
      'G5', 'E5', 'C5', 'D5',  'E5', 'G5', 'A5', 'G5',
      'F5', 'D5', 'B4', 'D5',  'C5', null, null, null,
    ],
    harmony: [
      'E4', null, 'G4', null,  'E4', null, 'G4', null,
      'F4', null, 'A4', null,  'G4', null, 'E4', null,
      'E4', null, 'G4', null,  'C5', null, 'A4', null,
      'F4', null, 'G4', null,  'E4', null, null, null,
    ],
    bass: [
      'C3', null, 'E3', null,  'G3', null, 'A3', null,
      'F3', null, 'D3', null,  'G3', null, 'C3', null,
      'C3', null, 'E3', null,  'A3', null, 'E3', null,
      'F3', null, 'G3', null,  'C3', null, null, null,
    ],
  },
  africa_kalimba: {
    label: 'Kalimba & Marimba Afrika',
    stepMs: 200,
    leadWave: 'sine',
    harmonyWave: 'triangle',
    filterHz: 2100,
    percussionStyle: 'samba',
    melody: [
      'G5', 'E5', 'C5', 'G5',  'A5', 'G5', 'E5', 'D5',
      'E5', 'G5', 'A5', 'G5',  'E5', 'D5', 'C5', null,
      'C5', 'D5', 'E5', 'G5',  'A5', 'G5', 'E5', 'C5',
      'D5', 'E5', 'G5', 'D5',  'C5', null, null, null,
    ],
    harmony: [
      'C5', null, 'G4', 'C5',  null, 'E5', 'G4', null,
      'C5', null, 'F4', 'A4',  null, 'G4', 'E4', null,
      'G4', null, 'C5', 'E5',  null, 'D5', 'G4', null,
      'F4', null, 'G4', 'B4',  'E4', null, null, null,
    ],
    bass: [
      'C3', null, 'C3', null,  'F3', null, 'G3', null,
      'C3', null, 'F3', null,  'G3', null, 'C3', null,
      'A3', null, 'C3', null,  'F3', null, 'G3', null,
      'F3', null, 'G3', null,  'C3', null, null, null,
    ],
  },
  european_waltz: {
    label: 'Waltz & Harpa Klasik Eropa',
    stepMs: 245,
    leadWave: 'triangle',
    harmonyWave: 'sine',
    filterHz: 1750,
    percussionStyle: 'waltz',
    melody: [
      'G4', 'C5', 'E5',  'G5', 'E5', 'C5',
      'F4', 'A4', 'D5',  'F5', 'D5', 'B4',
      'G4', 'C5', 'E5',  'A5', 'G5', 'E5',
      'D5', 'F5', 'D5',  'C5', null, null,
    ],
    harmony: [
      null, 'E4', 'G4',  null, 'E4', 'G4',
      null, 'D4', 'A4',  null, 'F4', 'G4',
      null, 'E4', 'G4',  null, 'E4', 'C5',
      null, 'F4', 'B4',  null, 'E4', null,
    ],
    bass: [
      'C3', null, null,  'C3', null, null,
      'F3', null, null,  'G3', null, null,
      'C3', null, null,  'A3', null, null,
      'G3', null, null,  'C3', null, null,
    ],
  },
};

export function getMusicThemeLabel(theme: MusicThemeId): string {
  return MUSIC_THEMES[theme]?.label || MUSIC_THEMES.adventure.label;
}

class BackgroundMusicEngine {
  private timerId: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private currentTheme: MusicThemeId = 'adventure';
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;

  private ensureNodes(ctx: AudioContext) {
    if (!this.masterGain || !this.filterNode) {
      this.filterNode = ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = MUSIC_THEMES[this.currentTheme].filterHz;

      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = 0.065;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    attack = 0.018
  ) {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    this.ensureNodes(ctx);
    if (!this.filterNode) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.filterNode);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  private playPercussion(style: ThemeScore['percussionStyle'], step: number) {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== 'running' || !this.masterGain) return;

    const isDownbeat = step % 4 === 0;
    const isOffbeat = step % 2 === 1;

    if (style === 'samba' && (isDownbeat || step % 4 === 3)) {
      this.playTone(isDownbeat ? 95 : 155, 0.08, 'sine', isDownbeat ? 0.28 : 0.16, 0.005);
    } else if (style === 'march' && (step % 2 === 0)) {
      this.playTone(isDownbeat ? 105 : 140, 0.09, 'triangle', isDownbeat ? 0.24 : 0.14, 0.006);
    } else if (style === 'gamelan' && step % 8 === 0) {
      this.playTone(110, 0.45, 'sine', 0.35, 0.01);
    } else if (style === 'soft' && isOffbeat && step % 4 === 2) {
      this.playTone(180, 0.06, 'sine', 0.1, 0.005);
    } else if (style === 'waltz' && step % 3 === 0) {
      this.playTone(98, 0.12, 'sine', 0.22, 0.008);
    }
  }

  public setTheme(theme: MusicThemeId) {
    if (this.currentTheme === theme) return;
    this.currentTheme = theme;
    this.stepIndex = 0;
    const ctx = getAudioContext();
    if (ctx && this.filterNode) {
      this.filterNode.frequency.setTargetAtTime(
        MUSIC_THEMES[theme].filterHz,
        ctx.currentTime,
        0.15
      );
    }
    if (this.isPlaying) {
      this.stop();
      this.start();
    }
  }

  public getTheme(): MusicThemeId {
    return this.currentTheme;
  }

  public start() {
    if (this.isPlaying) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    this.isPlaying = true;

    const tick = () => {
      if (!this.isPlaying) return;
      const score = MUSIC_THEMES[this.currentTheme];
      const len = score.melody.length;
      const idx = this.stepIndex % len;

      const mel = score.melody[idx];
      const harm = score.harmony[idx];
      const bass = score.bass[idx];

      if (mel && FREQ[mel]) {
        this.playTone(FREQ[mel], (score.stepMs / 1000) * 1.15, score.leadWave, 0.55);
      }
      if (harm && FREQ[harm]) {
        this.playTone(FREQ[harm], (score.stepMs / 1000) * 1.4, score.harmonyWave, 0.28);
      }
      if (bass && FREQ[bass]) {
        this.playTone(FREQ[bass], (score.stepMs / 1000) * 1.9, 'sine', 0.45);
      }

      this.playPercussion(score.percussionStyle, idx);

      this.stepIndex = (this.stepIndex + 1) % len;
      this.timerId = window.setTimeout(tick, score.stepMs);
    };

    tick();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public setDucking(ducked: boolean) {
    const ctx = getAudioContext();
    if (!ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(ducked ? 0.015 : 0.065, ctx.currentTime, 0.15);
  }
}

export const bgMusic = new BackgroundMusicEngine();

export function speakIndonesian(text: string, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.96;
    utterance.pitch = 1.05;
    bgMusic.setDucking(true);
    utterance.onend = () => bgMusic.setDucking(false);
    utterance.onerror = () => bgMusic.setDucking(false);
    window.speechSynthesis.speak(utterance);
  } catch {
    bgMusic.setDucking(false);
  }
}

export function stopSpeech(): void {
  bgMusic.setDucking(false);
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
