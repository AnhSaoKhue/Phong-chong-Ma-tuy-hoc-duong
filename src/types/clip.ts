export type SpeakerRole = 'MC_NU' | 'MC_NAM' | 'BOTH' | 'NARRATOR' | 'SFX';

export type DurationPreset = '10' | '12.5' | '15';

export type SceneMood = 'bright' | 'science' | 'mystery' | 'alert' | 'shield' | 'law' | 'care' | 'finale';

export interface ScriptLine {
  speaker: SpeakerRole;
  label: string;
  text: string;
}

export type SegmentVisualType =
  | 'title-intro'
  | 'school-gate'
  | 'dreams-montage'
  | 'dreams-crossed'
  | 'three-pillars'
  | 'law-definition'
  | 'brain-dopamine'
  | 'brain-car'
  | 'four-losses'
  | 'no-safe-try'
  | 'disguised-quiz'
  | 'disguised-reveal'
  | 'vape-ban-2025'
  | 'four-red-flags'
  | 'emergency-115'
  | 'three-nos'
  | 'chat-trap'
  | 'chat-answer'
  | 'delivery-200k'
  | 'four-trap-phrases'
  | 'secret-rule'
  | 'four-shield-steps'
  | 'roleplay-candy'
  | 'roleplay-vape'
  | 'three-refusal-lines'
  | 'healthy-life-111'
  | 'law-2025-new'
  | 'prohibited-acts'
  | 'criminal-age-14'
  | 'three-party-duty'
  | 'no-stigma'
  | 'warning-signs'
  | 'report-channels'
  | 'stay-safe-rules'
  | 'quick-quiz'
  | 'school-pledge'
  | 'closing-gate';

export interface SceneSegment {
  id: string;
  /** Duration in seconds at the 12:30 standard pacing */
  baseDurationSec: number;
  visualType: SegmentVisualType;
  headline: string;
  subHeadline?: string;
  badgeText?: string;
  highlights?: string[];
  hasCountdown?: number;
  lines: ScriptLine[];
}

export interface ClipScene {
  id: string;
  number: number;
  shortTitle: string;
  titleCardHeading: string;
  summaryPoints: [string, string, string];
  mood: SceneMood;
  accentHex: string;
  accentBgClass: string;
  defaultVideoPrompt: string;
  defaultReferenceKey?: 'gate' | 'emblem';
  segments: SceneSegment[];
}

export interface QuizQuestion {
  id: number;
  examSet: 1 | 2 | 3;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface GeneratedVideoItem {
  id: string;
  sceneId: string;
  title: string;
  prompt: string;
  aspectRatio: '16:9' | '9:16';
  duration: string;
  resolution: string;
  interactionId?: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
  url: string;
}

export interface SchoolBroadcastSettings {
  schoolName: string;
  communeCity: string;
  eventDate: string;
  schoolHotline: string;
  communePolicePhone: string;
  reportEmail: string;
  showSubtitles: boolean;
  showCorrectedGatePlaque: boolean;
  bgmEnabled: boolean;
  bgmVolume: number;
  voiceMode: 'auto' | 'browser' | 'gemini';
  useAiVideoWhenAvailable: boolean;
}

export interface ChecklistItem {
  id: string;
  text: string;
  note?: string;
}
