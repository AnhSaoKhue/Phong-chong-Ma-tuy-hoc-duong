import { SceneMood, ScriptLine } from '../types/clip';

/**
 * Clean broadcast audio engine:
 * - Soft low-pass filtered sine-wave BGM so there is ZERO buzz/static/crackling
 * - Prioritizes studio-grade Gemini TTS Hanoi middle-aged male broadcaster voice (Charon)
 * - Clean browser Web Speech fallback strictly at pitch=1.0 (never pitch-shifted, eliminating distortion)
 */
function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/Trường\s+THCS\s+Tân\s+Dĩnh/gi, 'Trường trung học cơ sở Tân Dĩnh')
    .replace(/\bTHCS\b/gi, 'trung học cơ sở')
    .replace(/\bTHPT\b/gi, 'trung học phổ thông')
    .replace(/\bTP\.\s*/gi, 'thành phố ')
    .replace(/\bUBND\b/gi, 'Ủy ban nhân dân')
    .replace(/\bSGDĐT\b/gi, 'Sở Giáo dục và Đào tạo')
    .replace(/\bGD&ĐT\b/gi, 'Giáo dục và Đào tạo')
    .replace(/\bHSSV\b/gi, 'học sinh sinh viên')
    .replace(/\bGDCT\b/gi, 'Giáo dục chính trị')
    .replace(/\bCA\b/g, 'Công an')
    .replace(/\bPTV\b/gi, 'phát thanh viên')
    .replace(/\bMC\b/gi, 'người dẫn chương trình')
    .replace(/(?:ngày\s+)?01\/01\/2025/gi, 'ngày mùng một tháng một năm hai nghìn không trăm hai mươi lăm')
    .replace(/(?:ngày\s+)?01\/7\/2026/gi, 'ngày mùng một tháng bảy năm hai nghìn không trăm hai mươi sáu')
    .replace(/(?:ngày\s+)?28\/12\/2026/gi, 'ngày hai mươi tám tháng mười hai năm hai nghìn không trăm hai mươi sáu')
    .replace(/115/g, 'một một năm')
    .replace(/113/g, 'một một ba')
    .replace(/111/g, 'một một một')
    .replace(/[—–]+/g, ', ')
    .replace(/[·•]+/g, ', ')
    .replace(/[“”"]/g, '')
    .replace(/\.{2,}/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

class BroadcastAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmFilter: BiquadFilterNode | null = null;
  private bgmGain: GainNode | null = null;
  private intervalId: number | null = null;
  private stepIdx = 0;
  private currentMood: SceneMood = 'bright';
  private baseVolume = 0.22;
  private isPlaying = false;
  private isDucking = false;
  private activeSpeechAudio: HTMLAudioElement | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private speechSessionId = 0;
  private ttsCache = new Map<string, string>();
  private ttsInFlight = new Map<string, Promise<string | null>>();
  private ttsUnavailableUntil = 0;

  /**
   * Synchronously unlocks Web Audio & warms up speechSynthesis voices inside a user click
   * so audio is never blocked by browser autoplay restrictions after async TTS checks.
   */
  public unlock() {
    this.ensureContext();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch {
        // ignore
      }
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;

      // Soft dynamics limiter prevents any speaker clipping / digital crackle (dè/rè/xẹt)
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 20;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.15;
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);

      // Keep BGM warmly below the human vocal clarity band (1.2 kHz - 4 kHz)
      // so the Hanoi male broadcaster voice sounds crystal-clear, loud, crisp & punchy
      this.bgmFilter = this.ctx.createBiquadFilter();
      this.bgmFilter.type = 'lowpass';
      this.bgmFilter.frequency.value = 820;
      this.bgmFilter.Q.value = 0.4;
      this.bgmFilter.connect(this.masterGain);

      this.bgmGain = this.ctx.createGain();
      this.bgmGain.gain.value = this.baseVolume;
      this.bgmGain.connect(this.bgmFilter);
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
          [261.63, 329.63, 392.0], // C
          [196.0, 246.94, 293.66], // G
          [220.0, 261.63, 329.63], // Am
          [174.61, 220.0, 261.63], // F
        ];
      case 'science':
        return [
          [220.0, 261.63, 329.63], // Am
          [174.61, 220.0, 261.63], // F
          [261.63, 329.63, 392.0], // C
          [196.0, 246.94, 293.66], // G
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
          [261.63, 329.63, 392.0], // C
          [174.61, 220.0, 261.63], // F
          [196.0, 246.94, 293.66], // G
          [261.63, 329.63, 392.0], // C
        ];
    }
  }

  public setVolume(vol: number) {
    this.baseVolume = Math.max(0, Math.min(0.6, vol));
    this.applyBgmGain();
  }

  public setDucking(ducking: boolean) {
    this.isDucking = ducking;
    this.applyBgmGain();
  }

  private applyBgmGain() {
    if (!this.ctx || !this.bgmGain) return;
    // Duck cleanly down to 4% while speaking so the voice is completely clean, loud & crisp
    const target = this.isPlaying ? (this.isDucking ? this.baseVolume * 0.04 : this.baseVolume * 0.55) : 0;
    this.bgmGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.18);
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
        // Pure gentle sine pad chord — minimal overlap, zero harmonic buzz
        chord.forEach((freq) => {
          if (!this.ctx || !this.bgmGain) return;
          const osc = this.ctx.createOscillator();
          const env = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.036, now + 0.35);
          env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);
          osc.connect(env);
          env.connect(this.bgmGain);
          osc.start(now);
          osc.stop(now + 2.15);
        });
      }

      // Clean soft sine chime note on beat
      const noteFreq = chord[beatInBar % chord.length] * 2;
      const pluck = this.ctx.createOscillator();
      const pEnv = this.ctx.createGain();
      pluck.type = 'sine';
      pluck.frequency.setValueAtTime(noteFreq, now);
      pEnv.gain.setValueAtTime(0.0001, now);
      pEnv.gain.exponentialRampToValueAtTime(0.028, now + 0.04);
      pEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      pluck.connect(pEnv);
      pEnv.connect(this.bgmGain);
      pluck.start(now);
      pluck.stop(now + 0.45);

      this.stepIdx = (this.stepIdx + 1) % 16;
    }, 660);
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

    const tone = (freq: number, offset: number, dur: number, vol = 0.09) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(vol, now + offset + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.03);
    };

    if (kind === 'title') {
      tone(523.25, 0, 0.4, 0.09);
      tone(659.25, 0.12, 0.45, 0.085);
      tone(783.99, 0.24, 0.58, 0.08);
    } else if (kind === 'tick') {
      tone(880, 0, 0.07, 0.055);
    } else if (kind === 'success') {
      tone(523.25, 0, 0.3, 0.09);
      tone(659.25, 0.09, 0.3, 0.085);
      tone(783.99, 0.18, 0.4, 0.085);
      tone(1046.5, 0.27, 0.55, 0.08);
    } else if (kind === 'alert') {
      tone(440, 0, 0.15, 0.07);
      tone(392, 0.17, 0.2, 0.07);
    }
  }

  public stopSpeech() {
    this.speechSessionId += 1;
    if (this.activeSpeechAudio) {
      this.activeSpeechAudio.onended = null;
      this.activeSpeechAudio.onerror = null;
      this.activeSpeechAudio.pause();
      this.activeSpeechAudio.currentTime = 0;
      this.activeSpeechAudio = null;
    }
    this.activeUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.setDucking(false);
  }

  public hasCachedGeminiAudio(segmentId: string): boolean {
    return this.ttsCache.has(segmentId);
  }

  public async fetchGeminiTts(
    segmentId: string,
    lines: ScriptLine[],
    options?: { allowCooldownBypass?: boolean; timeoutMs?: number }
  ): Promise<string | null> {
    if (this.ttsCache.has(segmentId)) {
      return this.ttsCache.get(segmentId)!;
    }
    if (!options?.allowCooldownBypass && Date.now() < this.ttsUnavailableUntil) {
      throw new Error('Khóa API giọng đọc AI tạm thời hết hạn mức (429). Đang dùng giọng đọc Tiếng Việt chuẩn.');
    }
    if (this.ttsInFlight.has(segmentId)) {
      return this.ttsInFlight.get(segmentId)!;
    }

    const speakable = lines.filter((l) => l.text.trim().length > 0 && l.speaker !== 'SFX');
    if (speakable.length === 0) return null;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), options?.timeoutMs ?? 12000);

    const promise = (async () => {
      try {
        const resp = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            lines: speakable.map((l) => ({
              speaker: 'MC_NAM',
              text: cleanTextForSpeech(l.text),
            })),
          }),
        });

        if (!resp.ok) {
          const errJson = await resp.json().catch(() => ({}));
          if (resp.status === 429 || resp.status === 403) {
            this.ttsUnavailableUntil = Date.now() + 5 * 60 * 1000;
          }
          throw new Error(errJson.error || `Không tạo được giọng phát thanh viên (${resp.status})`);
        }
        const blob = await resp.blob();
        const url = URL.createObjectURL(blob);
        this.ttsCache.set(segmentId, url);
        this.ttsUnavailableUntil = 0;
        return url;
      } finally {
        clearTimeout(timeoutId);
      }
    })();

    this.ttsInFlight.set(segmentId, promise);
    try {
      return await promise;
    } finally {
      this.ttsInFlight.delete(segmentId);
    }
  }

  public async playNarration(
    segmentId: string,
    lines: ScriptLine[],
    mode: 'auto' | 'browser' | 'gemini',
    onEnd?: () => void
  ): Promise<'gemini' | 'browser' | 'none'> {
    this.stopSpeech();
    const mySession = this.speechSessionId;

    const speakable = lines.filter((l) => l.text.trim().length > 0 && l.speaker !== 'SFX');
    if (speakable.length === 0) {
      onEnd?.();
      return 'none';
    }

    // Prioritize studio-grade Hanoi middle-aged male broadcaster voice (Gemini TTS Charon)
    if (mode === 'auto' || mode === 'gemini') {
      try {
        const url = await this.fetchGeminiTts(segmentId, speakable, {
          allowCooldownBypass: mode === 'gemini',
          timeoutMs: mode === 'auto' ? 7500 : 16000,
        });
        if (mySession !== this.speechSessionId) return 'none';
        if (url) {
          this.setDucking(true);
          const audio = new Audio(url);
          audio.preload = 'auto';
          audio.volume = 1.0;
          this.activeSpeechAudio = audio;
          audio.onended = () => {
            if (mySession !== this.speechSessionId) return;
            this.setDucking(false);
            this.activeSpeechAudio = null;
            onEnd?.();
          };
          audio.onerror = () => {
            if (mySession !== this.speechSessionId) return;
            this.setDucking(false);
            this.activeSpeechAudio = null;
            onEnd?.();
          };
          await audio.play();
          return 'gemini';
        }
      } catch (err) {
        if (mySession !== this.speechSessionId) return 'none';
        if (mode === 'gemini') {
          this.setDucking(false);
          throw err instanceof Error ? err : new Error('Chưa thể phát giọng phát thanh viên AI cho phân đoạn này.');
        }
      }
    }

    // Clean browser Web Speech fallback: STRICTLY pitch=1.0 (no distortion/static/crackling!)
    if (mySession !== this.speechSessionId) return 'none';
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      let voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) {
        voices = await new Promise<SpeechSynthesisVoice[]>((resolve) => {
          const done = () => resolve(window.speechSynthesis.getVoices());
          const timer = window.setTimeout(done, 350);
          window.speechSynthesis.addEventListener(
            'voiceschanged',
            () => {
              clearTimeout(timer);
              done();
            },
            { once: true }
          );
        });
      }
      if (mySession !== this.speechSessionId) return 'none';

      this.setDucking(true);
      const viVoices = voices.filter((v) => /vi|vietnam/i.test(v.lang) || /vietnam|tiếng việt/i.test(v.name));
      const scoreVoice = (v: SpeechSynthesisVoice): number => {
        const name = v.name.toLowerCase();
        let score = 0;
        if (/natural|online|neural|wavenet|studio/.test(name)) score += 60;
        if (/microsoft/.test(name) && /namminh|nam minh/.test(name)) score += 50;
        if (/namminh|nam minh|male|man|bac|hanoi/.test(name)) score += 35;
        if (/google/.test(name)) score += 20;
        if (/hoaimy|hoai my|female|linh|nu|nữ/.test(name)) score -= 30;
        if (/espeak|compact|pico|flite/.test(name)) score -= 50;
        return score;
      };
      const bestVoice = [...viVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];

      const fullText = speakable.map((l) => cleanTextForSpeech(l.text)).join(' ');
      const utter = new SpeechSynthesisUtterance(fullText);
      this.activeUtterance = utter;
      utter.lang = 'vi-VN';
      // Strictly native 1.0 rate & 1.0 pitch: eliminates ALL time-stretch & pitch-shift crackling (dè sè xẹt)
      utter.rate = 1.0;
      utter.pitch = 1.0;
      utter.volume = 1.0;
      if (bestVoice) {
        utter.voice = bestVoice;
      }
      utter.onend = () => {
        if (mySession !== this.speechSessionId) return;
        this.activeUtterance = null;
        this.setDucking(false);
        onEnd?.();
      };
      utter.onerror = () => {
        if (mySession !== this.speechSessionId) return;
        this.activeUtterance = null;
        this.setDucking(false);
        onEnd?.();
      };
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utter);
        return 'browser';
      } catch {
        this.activeUtterance = null;
        this.setDucking(false);
      }
    }

    onEnd?.();
    return 'none';
  }
}

export const audioEngine = new BroadcastAudioEngine();
