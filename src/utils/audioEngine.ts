import { SceneMood, ScriptLine } from '../types/clip';

/**
 * Positive Web Audio instrumental soundtrack + subtle SFX engine.
 * Synthesizes gentle chords matching each scene mood so audio works immediately
 * without external broken MP3 dependencies, and automatically ducks to ~12%
 * during MC narration (matching CapCut script guidance).
 */
class BroadcastAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private intervalId: number | null = null;
  private stepIdx = 0;
  private currentMood: SceneMood = 'bright';
  private baseVolume = 0.25;
  private isPlaying = false;
  private isDucking = false;
  private activeSpeechAudio: HTMLAudioElement | null = null;
  private ttsCache = new Map<string, string>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.9;
      this.masterGain.connect(this.ctx.destination);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.baseVolume;
      this.bgmGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getChordProgressions(mood: SceneMood): number[][] {
    switch (mood) {
      case 'bright':
        return [
          [261.63, 329.63, 392.0, 523.25], // C
          [196.0, 246.94, 293.66, 392.0], // G
          [220.0, 261.63, 329.63, 440.0], // Am
          [174.61, 220.0, 261.63, 349.23], // F
        ];
      case 'science':
        return [
          [220.0, 261.63, 329.63, 392.0], // Am7
          [174.61, 220.0, 261.63, 329.63], // Fmaj7
          [261.63, 329.63, 392.0, 493.88], // Cmaj7
          [196.0, 246.94, 293.66, 392.0], // G
        ];
      case 'mystery':
      case 'alert':
        return [
          [220.0, 261.63, 329.63], // Am
          [196.0, 246.94, 293.66], // G
          [174.61, 220.0, 261.63], // F
          [164.81, 196.0, 246.94], // Em
        ];
      case 'shield':
      case 'care':
        return [
          [293.66, 369.99, 440.0], // D
          [220.0, 277.18, 329.63], // A
          [246.94, 293.66, 369.99], // Bm
          [196.0, 246.94, 293.66], // G
        ];
      case 'law':
        return [
          [261.63, 329.63, 392.0], // C
          [174.61, 220.0, 261.63], // F
          [196.0, 246.94, 293.66], // G
          [261.63, 329.63, 392.0], // C
        ];
      case 'finale':
      default:
        return [
          [261.63, 329.63, 392.0, 523.25], // C
          [174.61, 220.0, 261.63, 349.23], // F
          [196.0, 246.94, 293.66, 392.0], // G
          [261.63, 329.63, 392.0, 523.25], // C
        ];
    }
  }

  public setVolume(vol: number) {
    this.baseVolume = Math.max(0, Math.min(1, vol));
    this.applyBgmGain();
  }

  public setDucking(ducking: boolean) {
    this.isDucking = ducking;
    this.applyBgmGain();
  }

  private applyBgmGain() {
    if (!this.ctx || !this.bgmGain) return;
    const target = this.isPlaying ? (this.isDucking ? this.baseVolume * 0.25 : this.baseVolume) : 0;
    this.bgmGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.15);
  }

  public startBgm(mood: SceneMood) {
    this.currentMood = mood;
    const ctx = this.ensureContext();
    if (!ctx || !this.bgmGain) return;
    this.isPlaying = true;
    this.applyBgmGain();

    if (this.intervalId !== null) return;
    this.intervalId = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.bgmGain) return;
      const now = this.ctx.currentTime;
      const chords = this.getChordProgressions(this.currentMood);
      const chord = chords[Math.floor(this.stepIdx / 4) % chords.length];
      const beatInBar = this.stepIdx % 4;

      if (beatInBar === 0) {
        // Warm soft pad chord
        chord.forEach((freq) => {
          if (!this.ctx || !this.bgmGain) return;
          const osc = this.ctx.createOscillator();
          const env = this.ctx.createGain();
          osc.type = this.currentMood === 'mystery' || this.currentMood === 'alert' ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq, now);
          env.gain.setValueAtTime(0.001, now);
          env.gain.exponentialRampToValueAtTime(0.09, now + 0.35);
          env.gain.exponentialRampToValueAtTime(0.001, now + 2.3);
          osc.connect(env);
          env.connect(this.bgmGain);
          osc.start(now);
          osc.stop(now + 2.35);
        });
      }

      // Gentle pluck melody note on each beat
      const noteFreq = chord[beatInBar % chord.length] * 2;
      const pluck = this.ctx.createOscillator();
      const pEnv = this.ctx.createGain();
      pluck.type = 'triangle';
      pluck.frequency.setValueAtTime(noteFreq, now);
      pEnv.gain.setValueAtTime(0.001, now);
      pEnv.gain.exponentialRampToValueAtTime(0.075, now + 0.03);
      pEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      pluck.connect(pEnv);
      pEnv.connect(this.bgmGain);
      pluck.start(now);
      pluck.stop(now + 0.48);

      this.stepIdx = (this.stepIdx + 1) % 16;
    }, 620);
  }

  public setMood(mood: SceneMood) {
    this.currentMood = mood;
  }

  public stopBgm() {
    this.isPlaying = false;
    this.applyBgmGain();
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public playSfx(kind: 'title' | 'tick' | 'success' | 'alert') {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const tone = (freq: number, offset: number, dur: number, vol = 0.14, type: OscillatorType = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.exponentialRampToValueAtTime(vol, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    };

    if (kind === 'title') {
      tone(523.25, 0, 0.45, 0.12);
      tone(659.25, 0.11, 0.5, 0.11);
      tone(783.99, 0.22, 0.65, 0.1);
    } else if (kind === 'tick') {
      tone(880, 0, 0.08, 0.08, 'triangle');
    } else if (kind === 'success') {
      tone(523.25, 0, 0.35, 0.12);
      tone(659.25, 0.08, 0.35, 0.12);
      tone(783.99, 0.16, 0.45, 0.12);
      tone(1046.5, 0.24, 0.65, 0.11);
    } else if (kind === 'alert') {
      tone(440, 0, 0.16, 0.1, 'triangle');
      tone(392, 0.18, 0.22, 0.1, 'triangle');
    }
  }

  public stopSpeech() {
    if (this.activeSpeechAudio) {
      this.activeSpeechAudio.pause();
      this.activeSpeechAudio.currentTime = 0;
      this.activeSpeechAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.setDucking(false);
  }

  public hasCachedGeminiAudio(segmentId: string): boolean {
    return this.ttsCache.has(segmentId);
  }

  public async fetchGeminiTts(segmentId: string, lines: ScriptLine[]): Promise<string | null> {
    if (this.ttsCache.has(segmentId)) {
      return this.ttsCache.get(segmentId)!;
    }
    const speakable = lines.filter((l) => l.text.trim().length > 0 && l.speaker !== 'SFX');
    if (speakable.length === 0) return null;

    const resp = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        lines: speakable.map((l) => ({
          speaker: l.speaker === 'MC_NAM' ? 'MC_NAM' : 'MC_NU',
          text: l.text,
        })),
      }),
    });

    if (!resp.ok) {
      const errJson = await resp.json().catch(() => ({}));
      throw new Error(errJson.error || `Không tạo được giọng đọc AI (${resp.status})`);
    }
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    this.ttsCache.set(segmentId, url);
    return url;
  }

  public async playNarration(
    segmentId: string,
    lines: ScriptLine[],
    mode: 'auto' | 'browser' | 'gemini',
    onEnd?: () => void
  ): Promise<'gemini' | 'browser' | 'none'> {
    this.stopSpeech();
    const speakable = lines.filter((l) => l.text.trim().length > 0 && l.speaker !== 'SFX');
    if (speakable.length === 0) {
      onEnd?.();
      return 'none';
    }

    // Try cached Gemini WAV first (or fetch if mode === 'gemini')
    if (this.ttsCache.has(segmentId) || mode === 'gemini') {
      try {
        const url = await this.fetchGeminiTts(segmentId, speakable);
        if (url) {
          this.setDucking(true);
          const audio = new Audio(url);
          this.activeSpeechAudio = audio;
          audio.onended = () => {
            this.setDucking(false);
            this.activeSpeechAudio = null;
            onEnd?.();
          };
          audio.onerror = () => {
            this.setDucking(false);
            this.activeSpeechAudio = null;
            onEnd?.();
          };
          await audio.play();
          return 'gemini';
        }
      } catch {
        // Fallback gracefully to browser Vietnamese SpeechSynthesis in auto mode
        if (mode === 'gemini') {
          this.setDucking(false);
          throw new Error('Chưa thể phát giọng đọc AI cho phân đoạn này.');
        }
      }
    }

    // Browser Web Speech API Vietnamese fallback (instant, zero latency)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.setDucking(true);
      const voices = window.speechSynthesis.getVoices();
      const viVoices = voices.filter((v) => /vi|vietnam/i.test(v.lang) || /vietnam/i.test(v.name));

      const queue = [...speakable];
      const speakNext = () => {
        const current = queue.shift();
        if (!current) {
          this.setDucking(false);
          onEnd?.();
          return;
        }
        const utter = new SpeechSynthesisUtterance(current.text);
        utter.lang = 'vi-VN';
        utter.rate = 1.0;
        utter.pitch = current.speaker === 'MC_NAM' ? 0.92 : 1.08;
        if (viVoices.length > 0) {
          const picked =
            current.speaker === 'MC_NAM'
              ? viVoices.find((v) => /nam|male|an|minh/i.test(v.name)) || viVoices[0]
              : viVoices.find((v) => /nu|nữ|female|hoaimy|linh/i.test(v.name)) || viVoices[0];
          utter.voice = picked;
        }
        utter.onend = () => speakNext();
        utter.onerror = () => {
          this.setDucking(false);
          onEnd?.();
        };
        window.speechSynthesis.speak(utter);
      };
      speakNext();
      return 'browser';
    }

    onEnd?.();
    return 'none';
  }
}

export const audioEngine = new BroadcastAudioEngine();
