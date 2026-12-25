import { Film, Mic, Sparkles } from 'lucide-react';
import { ClipScene, GeneratedVideoItem, SceneSegment, SchoolBroadcastSettings } from '../types/clip';
import { renderScenes1To4 } from './StageVisualScenes1To4';
import { renderScenes5To8 } from './StageVisualScenes5To8';

interface StageVisualProps {
  scene: ClipScene;
  segment: SceneSegment;
  settings: SchoolBroadcastSettings;
  countdownValue: number | null;
  activeVideo?: GeneratedVideoItem | null;
  segmentProgressPct: number;
  isPlaying: boolean;
}

export function StageVisual({
  scene,
  segment,
  settings,
  countdownValue,
  activeVideo,
  segmentProgressPct,
  isPlaying,
}: StageVisualProps) {
  // Mandatory opening Title Card before every scene's detailed content
  if (segment.visualType === 'title-intro') {
    return (
      <div className="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[radial-gradient(circle_at_80%_20%,#15458F_0%,#06132A_68%)] px-8 sm:px-14 md:px-20">
        {/* Accent sweep bar at top */}
        <div
          className="absolute top-0 inset-x-0 h-2"
          style={{ backgroundColor: scene.accentHex }}
        />
        <div className="relative z-10 max-w-5xl animate-stage-in">
          <div className="flex items-center gap-4 mb-4">
            <span
              className="font-mono text-sm sm:text-base font-extrabold px-3.5 py-1 rounded-md text-[#071633] tabular-nums"
              style={{ backgroundColor: scene.accentHex }}
            >
              PHÂN CẢNH 0{scene.number} / 08
            </span>
            <span className="text-xs sm:text-sm font-semibold text-sky-200 tracking-wide">
              Tóm tắt nội dung chính
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
            {segment.headline}
          </h2>

          <div className="mt-7 sm:mt-9 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
            {scene.summaryPoints.map((pt, i) => (
              <div
                key={pt}
                className={`rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-4 animate-slide-up-${i + 1}`}
              >
                <span
                  className="font-mono text-xs font-extrabold tabular-nums"
                  style={{ color: scene.accentHex }}
                >
                  0{i + 1}
                </span>
                <p className="mt-1 font-display text-base sm:text-lg font-bold text-white leading-snug">
                  {pt}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom brand line inside title card */}
        <div className="absolute bottom-6 left-8 sm:left-14 md:left-20 right-8 sm:right-14 flex items-center justify-between text-xs text-sky-200/80 font-medium">
          <span>{settings.schoolName} · {settings.communeCity}</span>
          <span>HIỂU ĐÚNG — NÓI KHÔNG — BÁO NGAY</span>
        </div>

        {/* Progress bar showing title screen sweep */}
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-white/15">
          <div
            className="h-full transition-all duration-300 ease-linear"
            style={{ width: `${segmentProgressPct}%`, backgroundColor: scene.accentHex }}
          />
        </div>
      </div>
    );
  }

  // Regular content segment: show AI video background if attached & enabled, else rich bespoke animated scene
  const showAiVideo = Boolean(activeVideo && settings.useAiVideoWhenAvailable);
  const renderedContent =
    scene.number <= 4
      ? renderScenes1To4({ scene, segment, settings, countdownValue })
      : renderScenes5To8({ scene, segment, settings, countdownValue });

  const activeLine = segment.lines[0];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#071633]">
      {showAiVideo && activeVideo ? (
        <div className="relative h-full w-full">
          <video
            key={activeVideo.id}
            src={activeVideo.url}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040D21]/92 via-[#071633]/25 to-[#040D21]/55" />
          <div className="absolute top-14 left-6 right-6 max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FACC15] uppercase tracking-wider mb-1.5 drop-shadow">
              <Film className="h-3.5 w-3.5" />
              Video AI 16:9 · {activeVideo.resolution}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white drop-shadow-lg leading-tight text-balance">
              {segment.headline}
            </h2>
          </div>
        </div>
      ) : (
        <div key={segment.id} className="h-full w-full animate-stage-in">
          {renderedContent}
        </div>
      )}

      {/* Subtle top-left scene watermark (clean, legible, unboxed) */}
      <div className="pointer-events-none absolute top-3.5 left-5 right-5 flex items-center justify-between text-[11px] sm:text-xs font-semibold text-white/85 drop-shadow">
        <div className="flex items-center gap-2">
          <span style={{ color: scene.accentHex }} className="font-extrabold">
            Cảnh {scene.number}/8
          </span>
          <span aria-hidden="true">·</span>
          <span>{scene.shortTitle}</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          {showAiVideo && (
            <span className="inline-flex items-center gap-1 text-[#FACC15]">
              <Sparkles className="h-3 w-3" /> Video AI
            </span>
          )}
          <span className="opacity-80">{settings.schoolName}</span>
        </div>
      </div>

      {/* Crisp bottom-aligned Vietnamese Subtitle bar (CapCut style: large, readable, bottom edge) */}
      {settings.showSubtitles && activeLine && (
        <div className="pointer-events-none absolute bottom-3 inset-x-4 sm:inset-x-10 z-20 flex justify-center">
          <div className="max-w-4xl rounded-xl bg-[#040D21]/88 backdrop-blur-md border border-white/15 px-4 sm:px-6 py-2.5 sm:py-3 shadow-2xl">
            <div className="flex items-start gap-2.5">
              <span
                className={`mt-0.5 inline-flex items-center gap-1 shrink-0 rounded px-2 py-0.5 text-[11px] font-bold ${
                  activeLine.speaker === 'MC_NAM'
                    ? 'bg-sky-500 text-white'
                    : activeLine.speaker === 'BOTH'
                    ? 'bg-[#FACC15] text-[#071633]'
                    : 'bg-rose-500 text-white'
                }`}
              >
                <Mic className="h-3 w-3" />
                {activeLine.label}
              </span>
              <p className="text-xs sm:text-base md:text-lg font-semibold text-white leading-snug">
                {segment.lines.map((l) => l.text).join(' ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Subtle segment progress sweep line along the bottom */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15 z-30">
        <div
          className={`h-full ${isPlaying ? 'transition-all duration-300 ease-linear' : ''}`}
          style={{ width: `${segmentProgressPct}%`, backgroundColor: scene.accentHex }}
        />
      </div>
    </div>
  );
}
