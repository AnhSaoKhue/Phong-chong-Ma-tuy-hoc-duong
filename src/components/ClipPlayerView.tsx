import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Film,
  Maximize2,
  Mic,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  DurationPreset,
  GeneratedVideoItem,
  SchoolBroadcastSettings,
} from '../types/clip';
import {
  CLIP_SCENES,
  DURATION_PRESETS,
  buildScaledTimeline,
  formatTimecode,
} from '../data/scriptData';
import { StageVisual } from './StageVisual';
import { audioEngine } from '../utils/audioEngine';
import { exportCapCutSrt, exportScriptText } from '../utils/exportTools';

interface ClipPlayerViewProps {
  durationPreset: DurationPreset;
  onChangeDuration: (preset: DurationPreset) => void;
  settings: SchoolBroadcastSettings;
  onUpdateSettings: (patch: Partial<SchoolBroadcastSettings>) => void;
  generatedVideos: GeneratedVideoItem[];
  onOpenVideoStudio: (sceneId: string) => void;
  autoPlaySignal: number;
  focusScene?: { sceneId: string; nonce: number } | null;
}

export function ClipPlayerView({
  durationPreset,
  onChangeDuration,
  settings,
  onUpdateSettings,
  generatedVideos,
  onOpenVideoStudio,
  autoPlaySignal,
  focusScene,
}: ClipPlayerViewProps) {
  const { items: timeline, totalSeconds, sceneStarts } = useMemo(
    () => buildScaledTimeline(durationPreset),
    [durationPreset]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [elapsedInSegment, setElapsedInSegment] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [countdownValue, setCountdownValue] = useState<number | null>(null);
  const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceSource, setVoiceSource] = useState<'none' | 'browser' | 'gemini'>('none');

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const lastSpokenSegRef = useRef<string>('');
  const lastCountdownRef = useRef<number | null>(null);

  const safeIdx = Math.min(currentIdx, Math.max(0, timeline.length - 1));
  const currentItem = timeline[safeIdx];
  const overallElapsed = (currentItem?.startSec ?? 0) + elapsedInSegment;
  const segmentProgressPct = currentItem
    ? Math.min(100, (elapsedInSegment / Math.max(1, currentItem.scaledDurationSec)) * 100)
    : 0;

  const activeSceneVideo = useMemo(() => {
    if (!currentItem) return null;
    return generatedVideos.find((v) => v.sceneId === currentItem.scene.id) || null;
  }, [generatedVideos, currentItem]);

  // Respond to top-bar "Phát toàn bộ" button
  useEffect(() => {
    if (autoPlaySignal > 0) {
      setCurrentIdx(0);
      setElapsedInSegment(0);
      lastSpokenSegRef.current = '';
      setIsPlaying(true);
    }
  }, [autoPlaySignal]);

  // Jump directly to a specific scene requested from AI Video Studio
  useEffect(() => {
    if (!focusScene) return;
    const idx = timeline.findIndex((it) => it.scene.id === focusScene.sceneId);
    if (idx >= 0) {
      setCurrentIdx(idx);
      setElapsedInSegment(0);
      lastSpokenSegRef.current = '';
    }
  }, [focusScene, timeline]);

  // Keep BGM volume synced
  useEffect(() => {
    audioEngine.setVolume(settings.bgmVolume);
    if (isPlaying && settings.bgmEnabled && currentItem) {
      audioEngine.startBgm(currentItem.scene.mood);
    } else if (!settings.bgmEnabled || !isPlaying) {
      audioEngine.stopBgm();
    }
  }, [isPlaying, settings.bgmEnabled, settings.bgmVolume, currentItem]);

  // Play title chime or narration when entering a new segment while playing
  useEffect(() => {
    if (!currentItem) return;
    audioEngine.setMood(currentItem.scene.mood);

    if (!isPlaying) {
      audioEngine.stopSpeech();
      setVoiceSource('none');
      return;
    }

    if (lastSpokenSegRef.current !== currentItem.segment.id) {
      lastSpokenSegRef.current = currentItem.segment.id;
      setVoiceError(null);
      if (currentItem.segment.visualType === 'title-intro') {
        audioEngine.stopSpeech();
        audioEngine.playSfx('title');
        setVoiceSource('none');
      } else {
        audioEngine
          .playNarration(currentItem.segment.id, currentItem.segment.lines, settings.voiceMode)
          .then((src) => setVoiceSource(src))
          .catch(() => setVoiceSource('none'));
      }
    }
  }, [currentItem, isPlaying, settings.voiceMode]);

  // Playback tick loop (250ms accuracy)
  useEffect(() => {
    if (!isPlaying || !currentItem) return;
    const timer = window.setInterval(() => {
      setElapsedInSegment((prev) => {
        const next = prev + 0.25;
        if (next >= currentItem.scaledDurationSec) {
          if (safeIdx < timeline.length - 1) {
            setCurrentIdx((i) => i + 1);
            return 0;
          }
          setIsPlaying(false);
          audioEngine.playSfx('success');
          audioEngine.stopBgm();
          audioEngine.stopSpeech();
          return currentItem.scaledDurationSec;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [isPlaying, currentItem, safeIdx, timeline.length]);

  // Live 5-second countdown cue inside interactive quiz segments
  useEffect(() => {
    if (!currentItem?.segment.hasCountdown) {
      setCountdownValue(null);
      lastCountdownRef.current = null;
      return;
    }
    const maxCount = currentItem.segment.hasCountdown;
    const startAt = 3;
    const rel = elapsedInSegment - startAt;
    if (rel >= 0 && rel < maxCount) {
      const val = maxCount - Math.floor(rel);
      setCountdownValue(val);
      if (isPlaying && lastCountdownRef.current !== val) {
        lastCountdownRef.current = val;
        audioEngine.playSfx('tick');
      }
    } else if (rel >= maxCount) {
      setCountdownValue(0);
    } else {
      setCountdownValue(maxCount);
    }
  }, [elapsedInSegment, currentItem, isPlaying]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.stopBgm();
      audioEngine.stopSpeech();
    };
  }, []);

  const jumpToSegment = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(timeline.length - 1, idx));
      setCurrentIdx(clamped);
      setElapsedInSegment(0);
      lastSpokenSegRef.current = '';
    },
    [timeline.length]
  );

  const jumpToScene = useCallback(
    (sceneId: string) => {
      const idx = timeline.findIndex((it) => it.scene.id === sceneId);
      if (idx >= 0) jumpToSegment(idx);
    },
    [timeline, jumpToSegment]
  );

  const togglePlay = () => {
    audioEngine.unlock();
    if (!isPlaying && safeIdx === timeline.length - 1 && elapsedInSegment >= currentItem.scaledDurationSec - 0.5) {
      jumpToSegment(0);
    }
    setIsPlaying((p) => !p);
  };

  const handleFullscreen = () => {
    const el = stageWrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleScrub = (valSec: number) => {
    const target = timeline.find((it) => valSec >= it.startSec && valSec < it.endSec) || timeline[timeline.length - 1];
    const targetIdx = timeline.indexOf(target);
    if (targetIdx >= 0) {
      setCurrentIdx(targetIdx);
      setElapsedInSegment(Math.max(0, valSec - target.startSec));
      lastSpokenSegRef.current = '';
    }
  };

  const handleGenerateGeminiVoice = async () => {
    if (!currentItem || currentItem.segment.lines.length === 0) return;
    audioEngine.unlock();
    setIsGeneratingVoice(true);
    setVoiceError(null);
    try {
      await audioEngine.fetchGeminiTts(currentItem.segment.id, currentItem.segment.lines, {
        allowCooldownBypass: true,
        timeoutMs: 12000,
      });
      const src = await audioEngine.playNarration(
        currentItem.segment.id,
        currentItem.segment.lines,
        'gemini'
      );
      setVoiceSource(src);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Không thể tạo giọng đọc AI.';
      setVoiceError(msg);
      // Immediately play clean built-in Vietnamese narration so the user always hears audio
      const fallbackSrc = await audioEngine
        .playNarration(currentItem.segment.id, currentItem.segment.lines, 'browser')
        .catch(() => 'none' as const);
      setVoiceSource(fallbackSrc);
    } finally {
      setIsGeneratingVoice(false);
    }
  };

  if (!currentItem) return null;

  return (
    <div className="space-y-6">
      {/* Duration preset & quick broadcast meta bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1A36] tracking-tight text-balance">
            Trình chiếu 16:9 · Tuyên truyền phòng, chống ma túy
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            {settings.schoolName} · {settings.communeCity} · Căn cứ Công văn 4350 ngày 24/12/2026
          </p>
        </div>

        {/* Interactive duration segmented control */}
        <div className="inline-flex items-center gap-1 rounded-xl bg-slate-200/75 p-1 self-start">
          {(Object.keys(DURATION_PRESETS) as DurationPreset[]).map((key) => {
            const active = durationPreset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  onChangeDuration(key);
                  setElapsedInSegment(0);
                }}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#0B57D0] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title={DURATION_PRESETS[key].description}
              >
                {DURATION_PRESETS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Zone Education Sandbox Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left/Top Zone (8/12): Crisp 16:9 Video Stage & Transport Controls */}
        <div className="xl:col-span-8 space-y-4">
          <div
            ref={stageWrapperRef}
            className="clip-stage-wrapper rounded-2xl overflow-hidden bg-[#040D21] shadow-2xl border border-[#DCE4F0]"
          >
            <div className="clip-stage-canvas relative aspect-video w-full">
              <StageVisual
                scene={currentItem.scene}
                segment={currentItem.segment}
                settings={settings}
                countdownValue={countdownValue}
                activeVideo={activeSceneVideo}
                segmentProgressPct={segmentProgressPct}
                isPlaying={isPlaying}
              />
            </div>
          </div>

          {/* Transport Bar */}
          <div className="rounded-2xl bg-white border border-[#DCE4F0] p-4 shadow-sm space-y-3">
            {/* Scrubber slider */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#0A1A36] tabular-nums w-11">
                {formatTimecode(overallElapsed)}
              </span>
              <input
                type="range"
                min={0}
                max={totalSeconds}
                step={0.5}
                value={Math.min(totalSeconds, overallElapsed)}
                onChange={(e) => handleScrub(Number(e.target.value))}
                aria-label="Thanh thời gian phát clip"
                className="flex-1 h-2 rounded-lg appearance-none bg-slate-200 accent-[#0B57D0] cursor-pointer"
              />
              <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums w-11 text-right">
                {formatTimecode(totalSeconds)}
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B57D0] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0946AC] transition-colors whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isPlaying ? 'Tạm dừng' : 'Phát clip'}
                </button>
                <button
                  type="button"
                  onClick={() => jumpToSegment(safeIdx - 1)}
                  disabled={safeIdx === 0}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4F0] text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  aria-label="Phân đoạn trước"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToSegment(safeIdx + 1)}
                  disabled={safeIdx === timeline.length - 1}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4F0] text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors"
                  aria-label="Phân đoạn tiếp theo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    jumpToSegment(0);
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE4F0] text-slate-700 hover:bg-slate-100 transition-colors"
                  aria-label="Phát lại từ đầu"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ bgmEnabled: !settings.bgmEnabled })}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                    settings.bgmEnabled
                      ? 'bg-sky-50 border-sky-200 text-[#0B57D0]'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  {settings.bgmEnabled ? <Music className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  Nhạc nền
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ showSubtitles: !settings.showSubtitles })}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                    settings.showSubtitles
                      ? 'bg-amber-50 border-amber-200 text-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <Subtitles className="h-3.5 w-3.5" />
                  Phụ đề
                </button>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#071633] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#112A58] transition-colors whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Toàn màn hình
                </button>
              </div>
            </div>

            {/* Active segment voiceover & AI tools row */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3 text-slate-600">
                <Volume2 className="h-4 w-4 text-slate-400 shrink-0" />
                <label className="flex items-center gap-2 font-semibold">
                  Âm lượng nhạc
                  <input
                    type="range"
                    min={0}
                    max={0.6}
                    step={0.02}
                    value={settings.bgmVolume}
                    onChange={(e) => onUpdateSettings({ bgmVolume: Number(e.target.value) })}
                    className="w-24 accent-[#0B57D0]"
                  />
                </label>
                {voiceSource !== 'none' && (
                  <span className="text-emerald-700 font-semibold">
                    Đang đọc: {voiceSource === 'gemini' ? 'Nam phát thanh viên Hà Nội' : 'Giọng đọc thiết bị (chuẩn)'}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {currentItem.segment.lines.length > 0 && (
                  <button
                    type="button"
                    onClick={handleGenerateGeminiVoice}
                    disabled={isGeneratingVoice}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mic className="h-3.5 w-3.5" />
                    {isGeneratingVoice
                      ? 'Đang tạo giọng PTV...'
                      : audioEngine.hasCachedGeminiAudio(currentItem.segment.id)
                      ? 'Nghe lại giọng PTV'
                      : 'Tạo giọng PTV Hà Nội'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenVideoStudio(currentItem.scene.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Xuất video Cảnh {currentItem.scene.number}
                </button>
              </div>
            </div>

            {voiceError && (
              <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {voiceError}
              </p>
            )}
          </div>

          {/* Current Segment Script Detail Card */}
          <div className="rounded-2xl bg-white border border-[#DCE4F0] p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Cảnh {currentItem.scene.number} · {currentItem.segment.visualType === 'title-intro' ? 'Màn hình mở đầu giới thiệu chung' : `Nội dung chi tiết`} ·{' '}
                  <span className="font-mono tabular-nums">
                    {formatTimecode(currentItem.startSec)} – {formatTimecode(currentItem.endSec)}
                  </span>
                </p>
                <h3 className="font-display text-lg font-extrabold text-[#0A1A36]">
                  {currentItem.segment.headline}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => exportCapCutSrt(durationPreset, settings)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4F0] px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  Xuất phụ đề .SRT
                </button>
                <button
                  type="button"
                  onClick={() => exportScriptText(durationPreset, settings)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE4F0] px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Tải kịch bản .TXT
                </button>
              </div>
            </div>

            {currentItem.segment.visualType === 'title-intro' ? (
              <p className="text-sm text-slate-600 leading-relaxed">
                Màn hình giới thiệu tóm tắt chung trước khi vào nội dung chi tiết Cảnh {currentItem.scene.number}:{' '}
                <strong className="text-[#0A1A36]">{currentItem.scene.summaryPoints.join(' · ')}</strong>.
              </p>
            ) : (
              <div className="space-y-2.5">
                {currentItem.segment.lines.map((line, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="shrink-0 font-bold text-[#0B57D0] min-w-[105px]">
                      {line.label}:
                    </span>
                    <p className="text-slate-700">{line.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Zone (4/12): 8-Scene Chapter List */}
        <aside className="xl:col-span-4 rounded-2xl bg-white border border-[#DCE4F0] p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-base font-extrabold text-[#0A1A36]">
              8 phân cảnh ({formatTimecode(totalSeconds)})
            </h2>
            {generatedVideos.length > 0 && (
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.useAiVideoWhenAvailable}
                  onChange={(e) => onUpdateSettings({ useAiVideoWhenAvailable: e.target.checked })}
                  className="accent-[#0B57D0]"
                />
                Hiện video AI
              </label>
            )}
          </div>

          <div className="space-y-2">
            {CLIP_SCENES.map((scene) => {
              const isCurrentScene = currentItem.scene.id === scene.id;
              const hasAiVideo = generatedVideos.some((v) => v.sceneId === scene.id);
              const sceneStart = sceneStarts[scene.id] ?? 0;
              return (
                <div
                  key={scene.id}
                  className={`rounded-xl border transition-colors ${
                    isCurrentScene
                      ? 'border-[#0B57D0] bg-[#EEF4FF]'
                      : 'border-slate-200/80 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => jumpToScene(scene.id)}
                    className="w-full text-left px-3.5 py-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <span className="font-mono font-bold text-[#0B57D0] tabular-nums">
                          Cảnh {scene.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{formatTimecode(sceneStart)}</span>
                        {hasAiVideo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                              <Film className="h-3 w-3" /> AI
                            </span>
                          </>
                        )}
                      </div>
                      <p className="font-display text-sm font-bold text-[#0A1A36] mt-0.5 truncate">
                        {scene.shortTitle}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {scene.summaryPoints.join(' · ')}
                      </p>
                    </div>
                  </button>

                  {/* Expanded segments for active scene */}
                  {isCurrentScene && (
                    <div className="px-3 pb-3 space-y-1">
                      {timeline
                        .map((item, globalIdx) => ({ item, globalIdx }))
                        .filter(({ item }) => item.scene.id === scene.id)
                        .map(({ item, globalIdx }) => {
                          const activeSeg = globalIdx === safeIdx;
                          return (
                            <button
                              key={item.segment.id}
                              type="button"
                              onClick={() => jumpToSegment(globalIdx)}
                              className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                                activeSeg
                                  ? 'bg-[#0B57D0] text-white font-bold'
                                  : 'text-slate-700 hover:bg-blue-100/60 font-medium'
                              }`}
                            >
                              <span className="truncate">
                                {item.segment.visualType === 'title-intro'
                                  ? '★ Màn hình giới thiệu chung'
                                  : item.segment.headline}
                              </span>
                              <span className={`font-mono tabular-nums shrink-0 ${activeSeg ? 'text-sky-100' : 'text-slate-400'}`}>
                                {item.scaledDurationSec}s
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
