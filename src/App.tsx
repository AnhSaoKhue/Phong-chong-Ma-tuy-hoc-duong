import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import {
  DurationPreset,
  GeneratedVideoItem,
  SchoolBroadcastSettings,
} from './types/clip';
import { ClipPlayerView } from './components/ClipPlayerView';
import { AiVideoStudioView } from './components/AiVideoStudioView';
import { QuizView } from './components/QuizView';
import { MemoryAndDocsView } from './components/MemoryAndDocsView';
import { audioEngine } from './utils/audioEngine';

type AppTab = 'player' | 'video-studio' | 'quiz' | 'docs';

const STORAGE_SETTINGS_KEY = 'thcs_tan_dinh_settings_v1';
const STORAGE_CHECKLIST_KEY = 'thcs_tan_dinh_checklist_v1';

const DEFAULT_SETTINGS: SchoolBroadcastSettings = {
  schoolName: 'Trường THCS Tân Dĩnh',
  communeCity: 'Xã Tân Dĩnh, TP. Bắc Ninh',
  eventDate: 'Thứ Hai, 28/12/2026',
  schoolHotline: '0222.xxx.xxx (cập nhật)',
  communePolicePhone: '0222.xxx.xxx (cập nhật)',
  reportEmail: 'ddthien@bacninh.edu.vn',
  showSubtitles: true,
  showCorrectedGatePlaque: true,
  bgmEnabled: true,
  bgmVolume: 0.22,
  voiceMode: 'auto',
  useAiVideoWhenAvailable: true,
};

function loadInitialSettings(): SchoolBroadcastSettings {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SETTINGS;
}

function loadInitialChecklist(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map(String);
    }
  } catch {
    // ignore
  }
  return ['gate-fix'];
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('player');
  const [durationPreset, setDurationPreset] = useState<DurationPreset>('12.5');
  const [settings, setSettings] = useState<SchoolBroadcastSettings>(loadInitialSettings);
  const [checkedIds, setCheckedIds] = useState<string[]>(loadInitialChecklist);
  const [generatedVideos, setGeneratedVideos] = useState<GeneratedVideoItem[]>([]);
  const [selectedStudioSceneId, setSelectedStudioSceneId] = useState('scene-1');
  const [focusScene, setFocusScene] = useState<{ sceneId: string; nonce: number } | null>(null);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);

  // Sync settings & checklist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore
    }
  }, [checkedIds]);

  // Load any generated AI videos from the server runtime
  useEffect(() => {
    fetch('/api/video/list')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.videos && Array.isArray(data.videos)) {
          setGeneratedVideos(data.videos);
        }
      })
      .catch(() => {});
  }, []);

  const handleUpdateSettings = (patch: Partial<SchoolBroadcastSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleChecklist = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenVideoStudio = (sceneId: string) => {
    setSelectedStudioSceneId(sceneId);
    setActiveTab('video-studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlayAll = () => {
    audioEngine.unlock();
    setActiveTab('player');
    setAutoPlaySignal((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{ id: AppTab; label: string }> = [
    { id: 'player', label: 'Trình chiếu' },
    { id: 'video-studio', label: 'Xuất video' },
    { id: 'quiz', label: 'Kiểm tra' },
    { id: 'docs', label: 'Ghi nhớ' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#0A1A36]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#DCE4F0]">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => setActiveTab('player')}
            className="font-display text-lg font-extrabold tracking-tight text-[#071633] whitespace-nowrap shrink-0"
          >
            THCS Tân Dĩnh
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Điều hướng chính"
            className="flex items-center gap-4 sm:gap-7 text-sm font-semibold overflow-x-auto"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#0B57D0] text-[#0B57D0]'
                      : 'border-transparent text-slate-600 hover:text-[#0A1A36]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0 hidden sm:block">
            <button
              type="button"
              onClick={handlePlayAll}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B57D0] px-4 py-2 text-xs font-bold text-white hover:bg-[#0946AC] transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              Phát toàn bộ
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'player' && (
          <ClipPlayerView
            durationPreset={durationPreset}
            onChangeDuration={setDurationPreset}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            generatedVideos={generatedVideos}
            onOpenVideoStudio={handleOpenVideoStudio}
            autoPlaySignal={autoPlaySignal}
            focusScene={focusScene}
          />
        )}

        {activeTab === 'video-studio' && (
          <AiVideoStudioView
            selectedSceneId={selectedStudioSceneId}
            onSelectScene={setSelectedStudioSceneId}
            generatedVideos={generatedVideos}
            onVideoCreated={(video) => setGeneratedVideos((prev) => [video, ...prev])}
            onVideoDeleted={(id) => setGeneratedVideos((prev) => prev.filter((v) => v.id !== id))}
            durationPreset={durationPreset}
            settings={settings}
            onJumpToPlayer={(sceneId) => {
              setSelectedStudioSceneId(sceneId);
              setFocusScene({ sceneId, nonce: Date.now() });
              setActiveTab('player');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'quiz' && <QuizView />}

        {activeTab === 'docs' && (
          <MemoryAndDocsView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            checkedIds={checkedIds}
            onToggleChecklist={handleToggleChecklist}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-[#DCE4F0] bg-white py-5">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {settings.schoolName} · {settings.communeCity} · Năm học 2026–2027
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-[#0B57D0]">
              Hiểu đúng — Nói không — Báo ngay · Tổng đài 111 · 113 · 115
            </span>
            <a
              href="/kich-ban-clip-thcs-tan-dinh.pdf"
              download="kich-ban-clip-thcs-tan-dinh.pdf"
              className="font-semibold text-slate-600 hover:text-[#0B57D0] underline underline-offset-2 whitespace-nowrap shrink-0"
            >
              Kịch bản (.PDF)
            </a>
            <a
              href="/kich-ban-clip-thcs-tan-dinh.docx"
              download="kich-ban-clip-thcs-tan-dinh.docx"
              className="font-semibold text-slate-600 hover:text-[#0B57D0] underline underline-offset-2 whitespace-nowrap shrink-0"
            >
              Kịch bản (.DOCX)
            </a>
            <a
              href="/thcs-tan-dinh-source-full.zip"
              download="thcs-tan-dinh-source-full.zip"
              className="font-semibold text-slate-600 hover:text-[#0B57D0] underline underline-offset-2 whitespace-nowrap shrink-0"
            >
              Tải mã nguồn (.ZIP)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
