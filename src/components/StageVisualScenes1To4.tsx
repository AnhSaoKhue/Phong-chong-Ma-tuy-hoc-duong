import {
  AlertTriangle,
  Ban,
  BellRing,
  BookOpen,
  Brain,
  CheckCircle2,
  Cpu,
  HeartPulse,
  Home,
  MessageSquareWarning,
  Microscope,
  Music,
  PackageX,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  Trophy,
  Users,
  XCircle,
} from 'lucide-react';
import { ClipScene, SceneSegment, SchoolBroadcastSettings } from '../types/clip';
import { SCHOOL_GATE_ASSET } from '../data/scriptData';

interface VisualProps {
  scene: ClipScene;
  segment: SceneSegment;
  settings: SchoolBroadcastSettings;
  countdownValue: number | null;
}

export function SchoolGateBackdrop({
  showCorrectedPlaque,
  schoolName,
  communeCity,
  dimmed = false,
}: {
  showCorrectedPlaque: boolean;
  schoolName: string;
  communeCity: string;
  dimmed?: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#071633]">
      <img
        src={SCHOOL_GATE_ASSET}
        alt="Cổng Trường THCS Tân Dĩnh, xã Tân Dĩnh, thành phố Bắc Ninh"
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover animate-ken-burns ${dimmed ? 'opacity-45' : 'opacity-95'}`}
      />
      {/* Corrected crisp crimson-gold school sign overlay (fixes AI typo in original image) */}
      {showCorrectedPlaque && (
        <div className="pointer-events-none absolute top-[11%] left-1/2 -translate-x-1/2 w-[57%] max-w-[680px]">
          <div className="rounded-md bg-[#9E141B] px-5 py-3 shadow-2xl border-2 border-[#FACC15]/80 text-center">
            <p className="text-[clamp(8px,0.9vw,12px)] font-bold tracking-[0.14em] text-[#FEF08A] uppercase leading-tight">
              UBND {communeCity.toUpperCase()}
            </p>
            <p className="font-display text-[clamp(14px,2.2vw,28px)] font-extrabold tracking-wide text-white leading-tight mt-0.5 drop-shadow">
              {schoolName.toUpperCase()}
            </p>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#040D21]/90 via-[#071633]/25 to-[#040D21]/35" />
    </div>
  );
}

export function renderScenes1To4({ scene, segment, settings, countdownValue }: VisualProps) {
  switch (segment.visualType) {
    case 'school-gate':
      return (
        <div className="relative h-full w-full">
          <SchoolGateBackdrop
            showCorrectedPlaque={settings.showCorrectedGatePlaque}
            schoolName={settings.schoolName}
            communeCity={settings.communeCity}
          />
          <div className="absolute inset-x-0 bottom-[18%] px-8 md:px-14 animate-stage-in">
            <div className="max-w-3xl">
              <p className="text-xs md:text-sm font-bold tracking-[0.18em] text-[#FACC15] uppercase mb-2">
                {settings.eventDate} · Chương trình tuyên truyền toàn trường
              </p>
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg text-balance">
                {segment.headline}
              </h2>
              <p className="mt-2 text-sm sm:text-lg text-sky-100 font-medium drop-shadow">
                {segment.subHeadline}
              </p>
            </div>
          </div>
        </div>
      );

    case 'dreams-montage': {
      const dreams = [
        { icon: Stethoscope, label: 'Bác sĩ', color: 'from-sky-500 to-blue-600' },
        { icon: Cpu, label: 'Kỹ sư', color: 'from-indigo-500 to-blue-700' },
        { icon: Trophy, label: 'Cầu thủ', color: 'from-emerald-500 to-teal-600' },
        { icon: BookOpen, label: 'Cô giáo / Thầy giáo', color: 'from-amber-500 to-orange-600' },
        { icon: Music, label: 'Nghệ sĩ', color: 'from-pink-500 to-rose-600' },
        { icon: Microscope, label: 'Nhà khoa học', color: 'from-cyan-500 to-sky-600' },
      ];
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-16 pb-20 pt-10 bg-[radial-gradient(circle_at_20%_20%,#153A75_0%,#071633_65%)]">
          <div className="flex items-end justify-between gap-4 mb-6 md:mb-8">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FACC15] uppercase">Câu hỏi mở đầu</p>
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mt-1 text-balance">
                {segment.headline}
              </h2>
            </div>
            {countdownValue !== null && (
              <div className="relative flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-[#071633] font-mono text-3xl md:text-4xl font-extrabold shadow-xl tabular-nums">
                <span className="absolute inset-0 rounded-full border-4 border-[#FACC15] animate-pulse-ring" />
                {countdownValue}
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {dreams.map((d, i) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.label}
                  className={`flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${d.color} p-4 md:p-5 text-white shadow-xl border border-white/20 animate-slide-up-${(i % 4) + 1}`}
                >
                  <Icon className="h-8 w-8 md:h-11 md:w-11 mb-2.5 drop-shadow" strokeWidth={2} />
                  <span className="text-xs md:text-sm font-bold text-center leading-tight">{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 'dreams-crossed':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_40%,#3F0F1C_0%,#091224_70%)] text-center">
          <div className="relative mb-6 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 opacity-30 grayscale scale-95">
              {[Stethoscope, Trophy, BookOpen].map((Icon, i) => (
                <div key={i} className="rounded-xl bg-white/15 p-5">
                  <Icon className="h-10 w-10 text-white" />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center gap-4 rounded-2xl bg-[#DC2626] px-8 py-4 shadow-[0_0_50px_rgba(220,38,38,0.55)] border-2 border-white/30">
                <Ban className="h-12 w-12 md:h-14 md:w-14 text-white" strokeWidth={2.5} />
                <span className="font-display text-4xl md:text-6xl font-extrabold tracking-wide text-white">
                  MA TÚY
                </span>
              </div>
            </div>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-2 text-balance">
            {segment.headline}
          </h2>
          <p className="mt-2 text-base sm:text-xl text-rose-200 font-medium">{segment.subHeadline}</p>
        </div>
      );

    case 'three-pillars':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_20%,#113D80_0%,#071633_70%)]">
          <p className="text-center text-xs md:text-sm font-bold tracking-[0.22em] text-[#FACC15] uppercase mb-2">
            Thông điệp xuyên suốt
          </p>
          <h2 className="text-center font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-7 text-balance">
            {segment.subHeadline}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto w-full">
            {[
              { icon: Brain, num: '01', title: 'HIỂU ĐÚNG', desc: 'Nhận rõ tác hại & thủ đoạn ngụy trang', bg: 'from-sky-500 to-blue-700' },
              { icon: ShieldCheck, num: '02', title: 'NÓI KHÔNG', desc: 'Từ chối dứt khoát mọi lời rủ rê, đồ lạ', bg: 'from-emerald-500 to-teal-700' },
              { icon: PhoneCall, num: '03', title: 'BÁO NGAY', desc: 'Thầy cô · Cha mẹ · Hòm thư · 113 / 111', bg: 'from-amber-500 to-orange-600' },
            ].map((p, i) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className={`rounded-2xl bg-gradient-to-br ${p.bg} p-6 md:p-7 text-white shadow-2xl border border-white/25 animate-slide-up-${i + 1}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="h-10 w-10 md:h-12 md:w-12 text-white" strokeWidth={2} />
                    <span className="font-mono text-2xl font-bold text-white/60 tabular-nums">{p.num}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-sm md:text-base text-white/90 font-medium">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'law-definition':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_80%_20%,#0C4A6E_0%,#071633_70%)]">
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <p className="text-xs font-bold tracking-[0.2em] text-sky-300 uppercase">Kiến thức khoa học & pháp luật</p>
              <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-2 leading-tight">
                {segment.headline}
              </h2>
              <p className="mt-3 text-base md:text-lg text-sky-100">{segment.subHeadline}</p>
            </div>
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="flex items-center justify-center gap-3 md:gap-4">
                <div className="flex-1 rounded-2xl bg-[#0F2C5C] border border-sky-400/50 p-5 text-center shadow-lg">
                  <p className="font-display text-xl md:text-2xl font-extrabold text-[#FACC15]">Chất gây nghiện</p>
                  <p className="text-xs md:text-sm text-sky-100 mt-1">Gây lệ thuộc thể chất & tâm lý</p>
                </div>
                <span className="font-display text-3xl font-extrabold text-white">+</span>
                <div className="flex-1 rounded-2xl bg-[#0F2C5C] border border-sky-400/50 p-5 text-center shadow-lg">
                  <p className="font-display text-xl md:text-2xl font-extrabold text-[#38BDF8]">Chất hướng thần</p>
                  <p className="text-xs md:text-sm text-sky-100 mt-1">Rối loạn cảm xúc, ảo giác</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#FACC15] px-6 py-4 text-center shadow-xl">
                <p className="font-display text-lg md:text-xl font-extrabold text-[#071633]">
                  Thuộc danh mục do Chính phủ quy định
                </p>
                <p className="text-sm font-semibold text-[#071633]/80 mt-0.5">
                  Tác động trực tiếp hệ thần kinh → Hưng phấn · Tê liệt · Ảo giác · Lệ thuộc
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'brain-dopamine':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_30%_30%,#0D3A6E_0%,#061329_75%)]">
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Natural Reward */}
            <div className="rounded-2xl bg-[#0A2B4C] border border-emerald-400/50 p-6 md:p-7 shadow-xl animate-slide-up-1">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-lg font-extrabold text-emerald-300 uppercase tracking-wide">
                  Niềm vui tự nhiên
                </span>
                <Sparkles className="h-8 w-8 text-emerald-400" />
              </div>
              <svg viewBox="0 0 360 120" className="w-full h-24 md:h-28 mb-3">
                <line x1="16" y1="96" x2="344" y2="96" stroke="#334155" strokeWidth="2" />
                <path
                  d="M 16 86 Q 70 84, 100 58 T 180 56 T 260 60 T 344 54"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="58" r="7" fill="#34D399" />
                <circle cx="180" cy="56" r="7" fill="#34D399" />
                <circle cx="260" cy="60" r="7" fill="#34D399" />
              </svg>
              <p className="text-sm md:text-base text-emerald-50 font-semibold">
                Điểm tốt · Ghi bàn · Lời khen từ cha mẹ → tiết Dopamine vừa đủ, bền vững!
              </p>
            </div>
            {/* Fake Bell */}
            <div className="rounded-2xl bg-[#34121D] border border-rose-500/60 p-6 md:p-7 shadow-xl animate-slide-up-2">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-lg font-extrabold text-rose-300 uppercase tracking-wide">
                  “Chuông giả” từ ma túy
                </span>
                <BellRing className="h-8 w-8 text-rose-400 animate-float-gentle" />
              </div>
              <svg viewBox="0 0 360 120" className="w-full h-24 md:h-28 mb-3">
                <line x1="16" y1="96" x2="344" y2="96" stroke="#475569" strokeWidth="2" />
                <path
                  d="M 16 86 L 65 86 L 92 14 L 122 92 L 200 94 L 222 24 L 248 96 L 344 96"
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="92" cy="14" r="8" fill="#FACC15" />
                <text x="108" y="20" fill="#FACC15" fontSize="13" fontWeight="800">
                  Dopamine vọt giả tạo!
                </text>
              </svg>
              <p className="text-sm md:text-base text-rose-100 font-semibold">
                Sốc thần kinh → tụt dốc mạnh → niềm vui đời thường trở nên nhạt nhẽo, gây lệ thuộc!
              </p>
            </div>
          </div>
          <h2 className="text-center font-display text-xl sm:text-3xl font-extrabold text-[#FACC15] mt-6">
            {segment.headline}
          </h2>
        </div>
      );

    case 'brain-car':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_20%,#113061_0%,#061126_75%)]">
          <div className="text-center mb-6">
            <p className="text-xs font-bold tracking-[0.2em] text-sky-300 uppercase">Khoa học về tuổi 11–15</p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-1 text-balance">
              {segment.headline}
            </h2>
          </div>
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#3B1D0B] border-2 border-amber-400/70 p-6 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300">Phần cảm xúc</p>
              <h3 className="font-display text-3xl font-extrabold text-white mt-1">CHÂN GA RẤT NHẠY</h3>
              <div className="mt-4 h-5 w-full rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-amber-400 to-rose-500" />
              </div>
              <div className="flex justify-between mt-2 text-xs font-mono font-bold text-amber-200 tabular-nums">
                <span>Đang tăng tốc mạnh</span>
                <span>~92%</span>
              </div>
              <p className="mt-3 text-sm md:text-base text-amber-50">
                Thích khám phá, tò mò điều mới, dễ bị ảnh hưởng bởi lời rủ rê từ bạn bè.
              </p>
            </div>
            <div className="rounded-2xl bg-[#0B2D48] border-2 border-sky-400/70 p-6 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-sky-300">Phần suy nghĩ · tự kiểm soát</p>
              <h3 className="font-display text-3xl font-extrabold text-white mt-1">CHÂN PHANH ĐANG LỚN</h3>
              <div className="mt-4 h-5 w-full rounded-full bg-white/15 overflow-hidden">
                <div className="h-full w-[52%] rounded-full bg-gradient-to-r from-sky-400 to-cyan-300" />
              </div>
              <div className="flex justify-between mt-2 text-xs font-mono font-bold text-sky-200 tabular-nums">
                <span>Hoàn thiện khoảng 25 tuổi</span>
                <span>~52%</span>
              </div>
              <p className="mt-3 text-sm md:text-base text-sky-50">
                Đang xây dựng khả năng cân nhắc hậu quả → vì thế cần lá chắn kiến thức sớm!
              </p>
            </div>
          </div>
        </div>
      );

    case 'four-losses':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_0%,#3B1424_0%,#071633_70%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-7">
            {segment.headline}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
            {[
              { icon: HeartPulse, title: 'SỨC KHỎE', desc: 'Tim đập loạn, co giật, ngộ độc, thậm chí tử vong' },
              { icon: Brain, title: 'TRÍ NÃO', desc: 'Hay quên, mất tập trung, hoang tưởng, rối loạn hành vi' },
              { icon: Home, title: 'GIA ĐÌNH', desc: 'Cha mẹ đau lòng, mất niềm tin, nhà cửa bất hòa' },
              { icon: BookOpen, title: 'TƯƠNG LAI', desc: 'Việc học dang dở, dễ vi phạm pháp luật' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl bg-[#1E1430] border border-rose-400/50 p-5 md:p-6 text-center shadow-xl animate-slide-up-${i + 1}`}
                >
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-lg">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-extrabold text-[#FACC15]">{item.title}</h3>
                  <p className="mt-2 text-xs md:text-sm text-white/90 font-medium leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'no-safe-try':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 pb-20 pt-10 bg-gradient-to-br from-[#991B1B] via-[#DC2626] to-[#7F1D1D] text-center">
          <ShieldAlert className="h-16 w-16 md:h-20 md:w-20 text-[#FACC15] mb-4 drop-shadow-xl" />
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-tight text-balance drop-shadow-lg">
            KHÔNG CÓ LẦN THỬ NÀO LÀ AN TOÀN!
          </h2>
          <p className="mt-4 text-lg sm:text-2xl font-semibold text-[#FEF08A]">
            Chỉ một lần thử cũng có thể gây ngộ độc nặng và nguy hiểm tính mạng
          </p>
        </div>
      );

    case 'disguised-quiz':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_30%,#2A174B_0%,#071633_70%)]">
          <div className="flex items-center justify-between max-w-5xl mx-auto w-full mb-6">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FACC15] uppercase">Đố vui nhận diện</p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-1 text-balance">
                {segment.headline}
              </h2>
            </div>
            {countdownValue !== null && (
              <div className="flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-[#071633] font-mono text-3xl md:text-4xl font-extrabold shadow-xl tabular-nums">
                {countdownValue}
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto w-full">
            {[
              { emoji: '🍬', name: 'Kẹo dẻo bắt mắt' },
              { emoji: '🥤', name: 'Gói bột pha nước' },
              { emoji: '💧', name: 'Lọ tinh dầu thơm' },
            ].map((item, i) => (
              <div
                key={item.name}
                className={`rounded-2xl bg-[#132952] border-2 border-amber-400/60 p-6 md:p-8 text-center shadow-xl animate-slide-up-${i + 1}`}
              >
                <div className="text-5xl md:text-6xl mb-3">{item.emoji}</div>
                <p className="font-display text-base md:text-xl font-extrabold text-white">{item.name}</p>
                <p className="mt-2 text-xs md:text-sm font-bold text-[#FACC15]">? Có thể chứa ma túy ?</p>
              </div>
            ))}
          </div>
          <p className="text-center font-display text-xl md:text-2xl font-extrabold text-rose-300 mt-6">
            Đáp án: CẢ BA! Nhìn bằng mắt thường không thể phân biệt chắc chắn.
          </p>
        </div>
      );

    case 'disguised-reveal':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_30%_20%,#4B122A_0%,#071633_70%)]">
          <p className="text-center text-xs font-bold tracking-[0.2em] text-rose-300 uppercase mb-1">
            Cảnh giác ma túy thế hệ mới
          </p>
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-6 text-balance">
            {segment.headline}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
            {[
              { title: '“Kẹo vui” · Bánh', tag: 'Trộn trong đồ ngọt' },
              { title: '“Nước vui”', tag: 'Bột pha nước đóng gói' },
              { title: 'Trà sữa · Sô-cô-la', tag: 'Bao bì rất bắt mắt' },
              { title: 'Tinh dầu thơm', tag: 'Pha chất tổng hợp' },
            ].map((m, i) => (
              <div
                key={m.title}
                className={`rounded-2xl bg-[#1A2240] border-2 border-rose-500/70 p-5 text-center shadow-xl animate-slide-up-${i + 1}`}
              >
                <AlertTriangle className="h-9 w-9 text-[#FACC15] mx-auto mb-3" />
                <p className="font-display text-lg md:text-xl font-extrabold text-white">{m.title}</p>
                <p className="mt-1.5 text-xs md:text-sm text-rose-200 font-medium">{m.tag}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'vape-ban-2025':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_30%,#5C1018_0%,#091224_72%)] text-center">
          <div className="inline-flex items-center gap-3 rounded-xl bg-[#DC2626] px-6 py-2.5 text-white font-display font-extrabold text-lg md:text-xl shadow-xl mb-5 border border-white/25">
            <Ban className="h-6 w-6" />
            <span>VIỆT NAM CẤM TỪ NGÀY 01/01/2025</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white max-w-4xl leading-tight text-balance">
            Thuốc lá điện tử & Thuốc lá nung nóng
          </h2>
          <p className="mt-3 text-lg sm:text-2xl font-bold text-[#FACC15]">
            Cấm cả việc SỬ DỤNG lẫn CẤT GIỮ — Không có loại “vape lành”!
          </p>
          <div className="grid grid-cols-3 gap-3 md:gap-5 max-w-3xl w-full mt-7">
            {['Co giật', 'Ảo giác', 'Hôn mê cấp cứu'].map((risk) => (
              <div key={risk} className="rounded-xl bg-white/10 border border-rose-400/50 py-3 px-4 font-display font-bold text-white text-sm md:text-lg">
                ▲ {risk}
              </div>
            ))}
          </div>
        </div>
      );

    case 'four-red-flags':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_10%,#3B141A_0%,#071633_70%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-2">
            {segment.headline}
          </h2>
          <p className="text-center text-base md:text-lg text-[#FACC15] font-semibold mb-7">
            {segment.subHeadline}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto w-full">
            {(segment.highlights || []).map((flag, i) => (
              <div
                key={flag}
                className={`flex items-center gap-4 rounded-2xl bg-[#271222] border border-rose-400/60 p-5 shadow-xl animate-slide-up-${i + 1}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#DC2626] font-mono text-2xl font-extrabold text-white tabular-nums">
                  {i + 1}
                </div>
                <p className="font-display text-xl md:text-2xl font-extrabold text-white">{flag}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'emergency-115':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_80%_20%,#7F1D1D_0%,#071633_65%)]">
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 text-center rounded-3xl bg-[#DC2626] p-8 shadow-2xl border-2 border-white/30">
              <PhoneCall className="h-14 w-14 text-white mx-auto mb-3" />
              <p className="text-sm font-bold tracking-[0.2em] text-rose-100 uppercase">Cấp cứu y tế</p>
              <p className="font-mono text-7xl md:text-8xl font-extrabold text-[#FACC15] tracking-tight tabular-nums">
                115
              </p>
            </div>
            <div className="md:col-span-7 space-y-3.5">
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white mb-4">
                {segment.headline}
              </h2>
              {[
                'Ở bên bạn, không để bạn nằm một mình',
                'Báo ngay thầy cô, người lớn gần nhất và gọi 115',
                'Giữ lại vỏ bao bì cho bác sĩ kiểm tra (không nếm thử!)',
              ].map((step, i) => (
                <div key={step} className="flex items-center gap-3.5 rounded-xl bg-white/10 border border-white/15 px-5 py-3.5">
                  <CheckCircle2 className="h-6 w-6 text-[#FACC15] shrink-0" />
                  <p className="font-display text-base md:text-lg font-bold text-white">
                    {i + 1}. {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'three-nos':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_40%,#0F3A7A_0%,#06132B_75%)]">
          <p className="text-sm font-bold tracking-[0.22em] text-[#FACC15] uppercase mb-2">Khẩu quyết Cảnh 3</p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white mb-8">QUY TẮC 3 KHÔNG</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl w-full">
            {[
              { icon: XCircle, text: 'KHÔNG NHẬN' },
              { icon: Ban, text: 'KHÔNG NẾM' },
              { icon: PackageX, text: 'KHÔNG MANG HỘ' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className={`rounded-2xl bg-[#DC2626] p-7 text-center text-white shadow-2xl border-2 border-[#FACC15]/80 animate-slide-up-${i + 1}`}
                >
                  <Icon className="h-12 w-12 md:h-14 md:w-14 mx-auto mb-3 text-[#FACC15]" strokeWidth={2.3} />
                  <p className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'chat-trap':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_20%_20%,#1F2F63_0%,#071329_75%)]">
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <div className="rounded-3xl bg-[#0D1E3D] border-2 border-white/20 p-5 shadow-2xl">
                <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-white/10">
                  <Smartphone className="h-5 w-5 text-orange-400" />
                  <span className="font-display font-bold text-white text-sm">Tài khoản lạ (Chưa kết bạn)</span>
                </div>
                <div className="space-y-3">
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/15 px-4 py-3 text-sm md:text-base text-white">
                    “Em ơi, vào nhóm kín này đi, có quà cho người mới!”
                  </div>
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#DC2626]/90 px-4 py-3 text-sm md:text-base font-semibold text-white">
                    “Anh tặng đồ chơi vị trái cây. <span className="text-[#FACC15] underline">Đừng nói với bố mẹ nhé!</span>”
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-6">
              <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">Tình huống không gian mạng</p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-2 text-balance">
                Theo em, Minh nên xử lý thế nào?
              </h2>
              {countdownValue !== null && (
                <div className="mt-5 inline-flex items-center gap-4 rounded-2xl bg-[#FACC15] px-6 py-3 text-[#071633] shadow-xl">
                  <span className="font-mono text-4xl font-extrabold tabular-nums">{countdownValue}s</span>
                  <span className="font-display font-bold text-base">suy nghĩ nhanh!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      );

    case 'chat-answer':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_15%,#0F4073_0%,#071633_72%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-7">
            {segment.headline}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
            {['KHÔNG TRẢ LỜI', 'CHỤP MÀN HÌNH', 'CHẶN TÀI KHOẢN', 'BÁO NGƯỜI LỚN'].map((step, i) => (
              <div
                key={step}
                className={`rounded-2xl bg-[#102F61] border-2 border-emerald-400/70 p-6 text-center shadow-xl animate-slide-up-${i + 1}`}
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 font-mono text-2xl font-extrabold text-white tabular-nums">
                  {i + 1}
                </div>
                <p className="font-display text-lg md:text-xl font-extrabold text-white">{step}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-6 font-display text-lg md:text-xl font-bold text-[#FACC15]">
            Câu “đừng nói với ai” chính là tiếng còi báo động lớn nhất!
          </p>
        </div>
      );

    case 'delivery-200k':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_70%_30%,#4A200B_0%,#071633_72%)]">
          <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-[#271711] border-2 border-orange-400/70 p-8 text-center shadow-2xl">
              <PackageX className="h-16 w-16 text-orange-400 mb-3" />
              <p className="font-display text-2xl font-extrabold text-white">“Giao hộ gói hàng”</p>
              <p className="font-mono text-4xl font-extrabold text-[#FACC15] mt-2 tabular-nums">+ 200.000đ</p>
            </div>
            <div className="md:col-span-7">
              <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">Bẫy việc nhẹ tiền nhiều</p>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white mt-2">
                Cẩn thận kẻo bị lợi dụng vận chuyển chất cấm!
              </h2>
              <div className="mt-5 rounded-2xl bg-emerald-600/90 p-5 text-white shadow-xl border border-emerald-300/40">
                <p className="font-display text-lg md:text-xl font-extrabold">
                  Cách xử lý đúng của Lan: “Em không nhận đâu!” → Kể ngay với mẹ!
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'four-trap-phrases':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_20%,#2C1740_0%,#071633_72%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-6">
            {segment.headline}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto w-full">
            {[
              { trap: '“Thử đi, không nghiện đâu”', truth: 'SAI! Một lần cũng có thể ngộ độc nặng.' },
              { trap: '“Sợ à? Nhát gan thế?”', truth: 'SAI! Tránh điều nguy hiểm mới là bản lĩnh.' },
              { trap: '“Dùng cho tỉnh táo học bài”', truth: 'SAI! Ngủ đủ & vận động mới nhớ bài lâu.' },
              { trap: '“Bạn bè thì phải chơi cùng”', truth: 'SAI! Bạn tốt không bao giờ ép điều hại.' },
            ].map((row, i) => (
              <div
                key={row.trap}
                className={`rounded-2xl bg-[#132245] border border-white/15 p-5 shadow-xl animate-slide-up-${i + 1}`}
              >
                <div className="flex items-center gap-2 text-rose-300 font-display font-bold text-base md:text-lg">
                  <MessageSquareWarning className="h-5 w-5 shrink-0" />
                  <span>{row.trap}</span>
                </div>
                <p className="mt-2 font-display text-sm md:text-base font-extrabold text-emerald-300">
                  → {row.truth}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'secret-rule':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 pb-20 pt-10 bg-gradient-to-br from-[#C2410C] via-[#EA580C] to-[#9A3412] text-center">
          <Users className="h-16 w-16 text-[#FEF08A] mb-4" />
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white max-w-4xl leading-tight text-balance">
            AI BẢO GIẤU — MÌNH CÀNG PHẢI NÓI!
          </h2>
          <p className="mt-4 text-lg sm:text-2xl font-semibold text-[#FEF08A]">
            Bố mẹ và thầy cô luôn sẵn sàng lắng nghe, bảo vệ em
          </p>
        </div>
      );

    default:
      return null;
  }
}
