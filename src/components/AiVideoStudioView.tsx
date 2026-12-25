import { useState } from 'react';
import {
  AlertCircle,
  Download,
  FileText,
  Film,
  Loader2,
  PlayCircle,
  Video,
} from 'lucide-react';
import {
  DurationPreset,
  GeneratedVideoItem,
  SchoolBroadcastSettings,
} from '../types/clip';
import { CLIP_SCENES } from '../data/scriptData';
import { ExportProgress, exportCanvasVideoWebm } from '../utils/canvasVideoExporter';
import { exportCapCutSrt, exportScriptText } from '../utils/exportTools';

interface AiVideoStudioViewProps {
  selectedSceneId: string;
  onSelectScene: (sceneId: string) => void;
  generatedVideos: GeneratedVideoItem[];
  onVideoCreated: (video: GeneratedVideoItem) => void;
  onVideoDeleted: (id: string) => void;
  onJumpToPlayer: (sceneId: string) => void;
  durationPreset: DurationPreset;
  settings: SchoolBroadcastSettings;
}

export function AiVideoStudioView({
  selectedSceneId,
  onSelectScene,
  generatedVideos,
  onVideoCreated,
  onJumpToPlayer,
  durationPreset,
  settings,
}: AiVideoStudioViewProps) {
  const [exportScope, setExportScope] = useState<'scene' | 'all'>('scene');
  const [resolution, setResolution] = useState<'1080p' | '720p'>('1080p');
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localFilename, setLocalFilename] = useState<string>('');

  const activeScene = CLIP_SCENES.find((s) => s.id === selectedSceneId) || CLIP_SCENES[0];

  const handleBrowserExport = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setErrorMsg(null);
    setProgress({ pct: 1, label: 'Đang chuẩn bị bộ kết xuất video 16:9...' });

    try {
      const width = resolution === '1080p' ? 1920 : 1280;
      const height = resolution === '1080p' ? 1080 : 720;
      const { blob, filename } = await exportCanvasVideoWebm({
        sceneId: exportScope === 'all' ? 'all' : activeScene.id,
        preset: durationPreset,
        settings,
        width,
        height,
        secondsPerSegmentOverride: exportScope === 'all' ? 3 : 5,
        onProgress: setProgress,
      });

      const url = URL.createObjectURL(blob);
      setLocalVideoUrl(url);
      setLocalFilename(filename);

      // Also attach scene video preview inside the player list
      if (exportScope === 'scene') {
        onVideoCreated({
          id: `local-${Date.now()}`,
          sceneId: activeScene.id,
          title: `Cảnh ${activeScene.number}: ${activeScene.shortTitle} (${resolution})`,
          prompt: activeScene.summaryPoints.join(' · '),
          aspectRatio: '16:9',
          duration: `${activeScene.segments.length * 5}s`,
          resolution,
          mimeType: blob.type || 'video/webm',
          sizeBytes: blob.size,
          createdAt: new Date().toISOString(),
          url,
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Không thể xuất video trên trình duyệt này.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1A36] tracking-tight">
          Xuất video 16:9 Full HD & phụ đề CapCut
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Kết xuất trực tiếp tệp video 16:9 sắc nét ngay trên trình duyệt (kèm màn hình giới thiệu tóm tắt từng cảnh, ảnh cổng trường đã sửa biển hiệu và phụ đề tiếng Việt) — hoàn toàn miễn phí, không cần khóa API trả phí.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#DCE4F0] p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Video className="h-5 w-5 text-[#0B57D0]" />
            <h2 className="font-display text-base font-extrabold text-[#0A1A36]">
              Cấu hình xuất video
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setExportScope('scene')}
              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                exportScope === 'scene'
                  ? 'border-[#0B57D0] bg-[#EEF4FF] text-[#0B57D0]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Xuất 1 phân cảnh
            </button>
            <button
              type="button"
              onClick={() => setExportScope('all')}
              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                exportScope === 'all'
                  ? 'border-[#0B57D0] bg-[#EEF4FF] text-[#0B57D0]'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Xuất bản tóm tắt 8 cảnh
            </button>
          </div>

          {exportScope === 'scene' && (
            <div className="grid grid-cols-2 gap-2">
              {CLIP_SCENES.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onSelectScene(sc.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition-colors truncate ${
                    sc.id === activeScene.id
                      ? 'border-[#0B57D0] bg-[#EEF4FF] text-[#0B57D0]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Cảnh {sc.number}: {sc.shortTitle}
                </button>
              ))}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Chất lượng khung hình 16:9
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setResolution('1080p')}
                className={`rounded-lg border px-3 py-2 text-xs font-bold ${
                  resolution === '1080p'
                    ? 'border-[#0B57D0] bg-[#0B57D0] text-white'
                    : 'border-slate-200 text-slate-700'
                }`}
              >
                Full HD 1920×1080
              </button>
              <button
                type="button"
                onClick={() => setResolution('720p')}
                className={`rounded-lg border px-3 py-2 text-xs font-bold ${
                  resolution === '720p'
                    ? 'border-[#0B57D0] bg-[#0B57D0] text-white'
                    : 'border-slate-200 text-slate-700'
                }`}
              >
                HD 1280×720 (Nhanh)
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-800">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isExporting && progress && (
            <div className="space-y-1.5 rounded-xl bg-[#EEF4FF] border border-blue-200 p-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#0B57D0]">
                <span className="truncate pr-2">{progress.label}</span>
                <span className="font-mono tabular-nums">{progress.pct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-blue-100 overflow-hidden">
                <div
                  className="h-full bg-[#0B57D0] transition-all duration-200"
                  style={{ width: `${progress.pct}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleBrowserExport}
            disabled={isExporting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B57D0] px-5 py-3 text-sm font-bold text-white hover:bg-[#0946AC] disabled:opacity-60 transition-colors"
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Đang kết xuất video 16:9...
              </>
            ) : (
              <>
                <Film className="h-4 w-4" />
                Xuất file video .WEBM ({resolution})
              </>
            )}
          </button>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => exportCapCutSrt(durationPreset, settings)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              Phụ đề .SRT
            </button>
            <button
              type="button"
              onClick={() => exportScriptText(durationPreset, settings)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <FileText className="h-3.5 w-3.5" />
              Kịch bản .TXT
            </button>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-[#040D21] border border-[#DCE4F0] overflow-hidden shadow-lg">
            {localVideoUrl ? (
              <div>
                <div className="aspect-video w-full bg-black">
                  <video
                    key={localVideoUrl}
                    src={localVideoUrl}
                    controls
                    playsInline
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 border-t border-slate-200">
                  <div>
                    <p className="font-display font-extrabold text-sm text-[#0A1A36]">
                      {localFilename}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Đã kết xuất trực tiếp · Tỉ lệ 16:9 · {resolution}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToPlayer(activeScene.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B57D0] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0946AC]"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      Mở bài trình chiếu
                    </button>
                    <a
                      href={localVideoUrl}
                      download={localFilename}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Tải video về máy
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-video w-full flex flex-col items-center justify-center p-8 text-center text-sky-100">
                <Film className="h-12 w-12 text-[#FACC15] mb-3 opacity-85" />
                <p className="font-display text-lg font-bold text-white">
                  Sẵn sàng xuất tệp video 16:9 Full HD trực tiếp
                </p>
                <p className="text-sm text-sky-200/80 mt-1.5 max-w-md">
                  Chọn 1 phân cảnh (hoặc bản tóm tắt cả 8 cảnh) bên trái rồi bấm xuất — video sẽ tải trực tiếp về máy tính để chiếu bằng máy chiếu hoặc ghép thêm giọng thu âm thật trên CapCut.
                </p>
              </div>
            )}
          </div>

          {generatedVideos.length > 0 && (
            <div className="rounded-2xl bg-white border border-[#DCE4F0] p-4 shadow-sm">
              <h3 className="font-display text-sm font-extrabold text-[#0A1A36] mb-3">
                Video đã xuất trong phiên ({generatedVideos.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {generatedVideos.map((vid) => (
                  <div
                    key={vid.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-3"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-bold text-[#0A1A36] truncate">{vid.title}</p>
                      <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                        {vid.resolution} · {(vid.sizeBytes / (1024 * 1024)).toFixed(1)} MB
                      </p>
                    </div>
                    <a
                      href={vid.url}
                      download={`${vid.sceneId}-${vid.resolution}.webm`}
                      className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-[#0B57D0] hover:bg-blue-50 shrink-0"
                    >
                      Tải
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
