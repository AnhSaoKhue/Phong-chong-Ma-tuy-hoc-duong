import {
  Activity,
  AlertTriangle,
  Ban,
  BookOpen,
  CheckCircle2,
  EyeOff,
  Hand,
  HeartHandshake,
  Home,
  Mail,
  MessageCircle,
  Moon,
  PhoneCall,
  Scale,
  School,
  Shield,
  ShieldCheck,
  Smile,
  UserCheck,
  Users,
} from 'lucide-react';
import { ClipScene, SceneSegment, SchoolBroadcastSettings } from '../types/clip';
import { BAC_NINH_EMBLEM_ASSET, CORE_MESSAGE } from '../data/scriptData';
import { SchoolGateBackdrop } from './StageVisualScenes1To4';

interface VisualProps {
  scene: ClipScene;
  segment: SceneSegment;
  settings: SchoolBroadcastSettings;
  countdownValue: number | null;
}

export function renderScenes5To8({ segment, settings }: VisualProps) {
  switch (segment.visualType) {
    case 'four-shield-steps':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_20%,#065F46_0%,#071633_75%)]">
          <div className="text-center mb-7">
            <p className="text-xs font-bold tracking-[0.2em] text-[#FACC15] uppercase">Kỹ năng tự vệ</p>
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mt-1">
              DỪNG — KHÔNG — ĐI — KỂ
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
            {[
              { icon: Hand, word: 'DỪNG', desc: 'Hít một hơi, không vội nhận' },
              { icon: Ban, word: 'KHÔNG', desc: 'Nhìn thẳng, nói rõ ràng' },
              { icon: Activity, word: 'ĐI', desc: 'Rời đến chỗ đông người' },
              { icon: MessageCircle, word: 'KỂ', desc: 'Báo ngay người lớn tin cậy' },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.word}
                  className={`rounded-2xl bg-[#0A3D36] border-2 border-emerald-400/70 p-6 text-center text-white shadow-2xl animate-slide-up-${i + 1}`}
                >
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg">
                    <Icon className="h-8 w-8" />
                  </div>
                  <p className="font-display text-3xl font-extrabold text-[#FACC15]">{s.word}</p>
                  <p className="mt-2 text-xs md:text-sm font-medium text-emerald-50">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'roleplay-candy':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_20%_20%,#0F4F48_0%,#071633_75%)]">
          <div className="max-w-4xl mx-auto w-full">
            <p className="text-xs font-bold tracking-[0.2em] text-emerald-300 uppercase mb-2">Tiểu phẩm thực hành 1</p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white mb-6">{segment.headline}</h2>
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#3A1B27] border border-rose-400/60 p-5 text-white animate-slide-up-1">
                <span className="text-xs font-bold text-rose-300 uppercase">Bạn rủ rê</span>
                <p className="font-display text-lg md:text-2xl font-bold mt-1">
                  “Kẹo này ngon lắm, ăn đi! Có một viên thôi mà, sợ à?”
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-600/95 border-2 border-[#FACC15] p-6 text-white shadow-2xl animate-slide-up-2">
                <span className="text-xs font-bold text-[#FEF08A] uppercase">Câu trả lời bản lĩnh</span>
                <p className="font-display text-xl md:text-2xl font-extrabold mt-1">
                  “Mình không ăn đồ không rõ nguồn gốc. Cậu cũng đừng ăn. Mình đi báo cô đây!”
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'roleplay-vape':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_80%_20%,#0F4F48_0%,#071633_75%)]">
          <div className="max-w-4xl mx-auto w-full">
            <p className="text-xs font-bold tracking-[0.2em] text-emerald-300 uppercase mb-2">Tiểu phẩm thực hành 2</p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white mb-6">{segment.headline}</h2>
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#3A1B27] border border-rose-400/60 p-5 text-white animate-slide-up-1">
                <span className="text-xs font-bold text-rose-300 uppercase">Lời rủ sau giờ học</span>
                <p className="font-display text-lg md:text-2xl font-bold mt-1">
                  “Hút thử vape đi, mùi dâu thơm lắm!”
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-600/95 border-2 border-[#FACC15] p-6 text-white shadow-2xl animate-slide-up-2">
                <span className="text-xs font-bold text-[#FEF08A] uppercase">Vừa từ chối, vừa kéo bạn làm việc vui</span>
                <p className="font-display text-xl md:text-2xl font-extrabold mt-1">
                  “Không, cái này bị cấm và có thể pha chất độc. Ra sân đá bóng không? Tớ đợi ngoài sân!”
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'three-refusal-lines':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_20%,#0B4D3E_0%,#071633_72%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-2">
            {segment.headline}
          </h2>
          <p className="text-center text-base md:text-lg text-[#FACC15] font-semibold mb-7">
            {segment.subHeadline}
          </p>
          <div className="max-w-4xl mx-auto w-full space-y-4">
            {[
              '“Không, mình không dùng.”',
              '“Mẹ mình đang đợi, mình về đây.”',
              '“Mình còn đá bóng, không đụng mấy thứ đó.”',
            ].map((line, i) => (
              <div
                key={line}
                className={`flex items-center gap-5 rounded-2xl bg-[#0B2D48] border-2 border-emerald-400/70 px-7 py-5 shadow-xl animate-slide-up-${i + 1}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FACC15] font-mono text-2xl font-extrabold text-[#071633] tabular-nums">
                  {i + 1}
                </span>
                <p className="font-display text-xl md:text-3xl font-extrabold text-white">{line}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'healthy-life-111':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_30%_30%,#065F46_0%,#071633_75%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-7">
            {segment.headline}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
            {[
              { icon: Moon, title: 'Ngủ đủ giấc', desc: 'Tinh thần minh mẫn' },
              { icon: Activity, title: 'Chơi thể thao', desc: 'Cơ thể khỏe mạnh' },
              { icon: BookOpen, title: 'Đọc sách & sở thích', desc: 'Nuôi dưỡng ước mơ' },
              { icon: Smile, title: 'Bạn tốt & chia sẻ', desc: 'Tâm sự với người lớn' },
            ].map((h, i) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className={`rounded-2xl bg-[#0E3F4A] border border-emerald-400/50 p-5 text-center animate-slide-up-${i + 1}`}>
                  <Icon className="h-10 w-10 text-[#FACC15] mx-auto mb-2.5" />
                  <p className="font-display text-lg font-extrabold text-white">{h.title}</p>
                  <p className="text-xs md:text-sm text-emerald-100 mt-1">{h.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="mx-auto mt-6 inline-flex items-center gap-4 rounded-2xl bg-[#0284C7] px-7 py-3.5 text-white shadow-xl border border-white/25">
            <PhoneCall className="h-7 w-7 text-[#FACC15]" />
            <span className="font-display font-bold text-base md:text-lg">
              Tổng đài quốc gia bảo vệ trẻ em (miễn phí 24/7):
            </span>
            <span className="font-mono text-3xl font-extrabold text-[#FACC15] tabular-nums">111</span>
          </div>
        </div>
      );

    case 'law-2025-new':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_15%,#1E3A8A_0%,#071633_72%)]">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-1 text-[#071633] font-display font-extrabold text-sm mb-2">
              <Scale className="h-4 w-4" />
              <span>Hiệu lực từ ngày 01/7/2026</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Luật Phòng, chống ma túy năm 2025
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto w-full">
            {[
              { num: 'Điểm mới 1', title: 'Giám sát điện tử', desc: 'Người cai nghiện có thể bị giám sát bằng thiết bị điện tử.' },
              { num: 'Điểm mới 2', title: '24 — 36 tháng', desc: 'Thời hạn cai nghiện: lần đầu 24 tháng, từ lần thứ hai 36 tháng.' },
              { num: 'Điểm mới 3', title: 'Từ đủ 12 đến dưới 18 tuổi', desc: 'Trong trường hợp luật định có thể bị Tòa án quyết định cai nghiện bắt buộc.' },
            ].map((p, i) => (
              <div key={p.num} className={`rounded-2xl bg-[#0F2C5C] border-2 border-[#FACC15]/70 p-6 shadow-xl animate-slide-up-${i + 1}`}>
                <p className="font-mono text-xs font-bold text-[#FACC15] uppercase tracking-wider">{p.num}</p>
                <h3 className="font-display text-2xl font-extrabold text-white mt-2">{p.title}</h3>
                <p className="mt-2 text-sm md:text-base text-sky-100 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'prohibited-acts':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_30%_20%,#3B1424_0%,#071633_72%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-6">
            {segment.headline}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 max-w-5xl mx-auto w-full">
            {[
              'Trồng cây có chất ma túy',
              'Sản xuất · Cất giữ',
              'Vận chuyển · Mua bán',
              'Sử dụng trái phép',
              'Tổ chức sử dụng',
              'Lôi kéo · Chứa chấp',
              'Hướng dẫn sử dụng',
              'Quảng cáo (kể cả trên mạng)',
            ].map((act) => (
              <div key={act} className="flex items-center gap-3 rounded-xl bg-[#271529] border border-rose-400/60 px-4 py-4">
                <Ban className="h-6 w-6 text-rose-400 shrink-0" />
                <span className="font-display text-sm md:text-base font-bold text-white leading-snug">{act}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-5 text-base md:text-lg font-bold text-[#FACC15]">
            Không chia sẻ, không bình luận cổ vũ nội dung liên quan đến ma túy trên mạng!
          </p>
        </div>
      );

    case 'criminal-age-14':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_40%,#6B1D1D_0%,#071633_75%)] text-center">
          <div className="font-mono text-7xl md:text-9xl font-extrabold text-[#FACC15] tracking-tight tabular-nums drop-shadow-lg">
            14+
          </div>
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mt-2 max-w-4xl leading-tight">
            Từ đủ 14 tuổi có thể chịu trách nhiệm hình sự!
          </h2>
          <p className="mt-3 text-lg sm:text-2xl font-bold text-rose-200 max-w-3xl">
            “Tuổi nhỏ không phải là tấm bùa” — Tuyệt đối không cầm hộ, giao hộ gói hàng lạ!
          </p>
        </div>
      );

    case 'three-party-duty':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_15%,#163B7A_0%,#071633_72%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-7">
            Trách nhiệm chung của cả 3 lực lượng
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto w-full">
            {[
              { icon: Users, title: 'HỌC SINH', desc: 'Được học, được bảo vệ; có nghĩa vụ chấp hành pháp luật, nội quy và báo tin kịp thời.' },
              { icon: Home, title: 'GIA ĐÌNH', desc: 'Giáo dục, quan tâm, quản lý con em và phối hợp chặt chẽ với nhà trường, Công an.' },
              { icon: School, title: 'NHÀ TRƯỜNG', desc: 'Tuyên truyền, quản lý, phối hợp gia đình, địa phương và xét nghiệm khi cần thiết.' },
            ].map((col, i) => {
              const Icon = col.icon;
              return (
                <div key={col.title} className={`rounded-2xl bg-[#0F2C5C] border border-sky-400/50 p-6 shadow-xl animate-slide-up-${i + 1}`}>
                  <Icon className="h-10 w-10 text-[#FACC15] mb-3" />
                  <h3 className="font-display text-2xl font-extrabold text-white">{col.title}</h3>
                  <p className="mt-2 text-sm md:text-base text-sky-100 leading-relaxed">{col.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'no-stigma':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 pb-20 pt-10 bg-gradient-to-br from-[#0F766E] via-[#0B57D0] to-[#071633] text-center">
          <HeartHandshake className="h-20 w-20 text-[#FACC15] mb-4" />
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            KHÔNG KỲ THỊ — HÃY GIÚP ĐỠ
          </h2>
          <p className="mt-4 text-lg sm:text-2xl text-sky-100 max-w-3xl font-medium">
            Luật nghiêm cấm kỳ thị người sử dụng và người cai nghiện. Nếu ai đó lỡ lầm, đừng trêu chọc — hãy giúp bạn tìm người lớn!
          </p>
        </div>
      );

    case 'warning-signs':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_20%_20%,#0E4B63_0%,#071633_75%)]">
          <div className="text-center mb-6">
            <p className="text-xs font-bold tracking-[0.2em] text-cyan-300 uppercase">Chỉ là dấu hiệu — Không tự kết luận</p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white mt-1">{segment.headline}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto w-full">
            {['Buồn ngủ hoặc kích động bất thường', 'Học lực giảm sút đột ngột', 'Hay xin tiền không rõ lý do', 'Giấu đồ lạ, tách nhóm'].map((s, i) => (
              <div key={s} className={`rounded-2xl bg-[#0E2F4C] border border-cyan-400/50 p-5 text-center animate-slide-up-${i + 1}`}>
                <AlertTriangle className="h-8 w-8 text-[#FACC15] mx-auto mb-2.5" />
                <p className="font-display text-base md:text-lg font-bold text-white leading-snug">{s}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'report-channels':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_20%,#0B4F6C_0%,#071633_75%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-6">
            Kênh báo tin chính thức & an toàn
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto w-full">
            {[
              { icon: UserCheck, title: 'Thầy cô · Cha mẹ', val: 'Báo trực tiếp tin cậy' },
              { icon: Mail, title: 'Hòm thư tố giác', val: 'Đặt tại nhà trường' },
              { icon: PhoneCall, title: 'Đường dây nóng trường', val: settings.schoolHotline, mono: true },
              { icon: ShieldCheck, title: 'Công an xã Tân Dĩnh', val: settings.communePolicePhone, mono: true },
              { icon: Shield, title: 'Công an khẩn cấp', val: '113', mono: true },
              { icon: HeartHandshake, title: 'Bảo vệ trẻ em', val: '111 (Miễn phí)', mono: true },
            ].map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.title} className="rounded-2xl bg-[#0C2F52] border border-cyan-400/60 p-5 shadow-xl">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Icon className="h-6 w-6 text-[#FACC15] shrink-0" />
                    <span className="font-display text-sm md:text-base font-bold text-cyan-100">{ch.title}</span>
                  </div>
                  <p className={`${ch.mono ? 'font-mono text-2xl md:text-3xl tabular-nums text-[#FACC15]' : 'font-display text-lg text-white'} font-extrabold`}>
                    {ch.val}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'stay-safe-rules':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_30%,#14396B_0%,#071633_72%)] text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl w-full mb-7">
            {[
              { icon: EyeOff, text: 'KHÔNG TỰ ĐIỀU TRA' },
              { icon: Ban, text: 'KHÔNG CẦM VẬT LẠ' },
              { icon: Shield, text: 'KHÔNG ĐỐI ĐẦU' },
            ].map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.text} className="rounded-2xl bg-[#DC2626] p-6 shadow-2xl border-2 border-white/25 text-white">
                  <Icon className="h-12 w-12 mx-auto mb-3 text-[#FACC15]" />
                  <p className="font-display text-xl md:text-2xl font-extrabold">{r.text}</p>
                </div>
              );
            })}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#FACC15]">
            Việc của em là BÁO — việc xử lý để người lớn lo!
          </h2>
        </div>
      );

    case 'quick-quiz':
      return (
        <div className="relative flex h-full w-full flex-col justify-center px-8 md:px-14 pb-20 pt-10 bg-[radial-gradient(circle_at_50%_15%,#164E63_0%,#071633_72%)]">
          <h2 className="text-center font-display text-2xl sm:text-4xl font-extrabold text-white mb-7">
            Ôn nhanh 3 giây — Cả trường đồng thanh!
          </h2>
          <div className="max-w-4xl mx-auto w-full space-y-4">
            {[
              { q: 'Đồ lạ được cho?', a: 'KHÔNG NHẬN!' },
              { q: 'Ai bảo giấu?', a: 'CÀNG PHẢI NÓI!' },
              { q: 'Gặp lời rủ rê?', a: 'DỪNG — KHÔNG — ĐI — KỂ!' },
            ].map((item, i) => (
              <div
                key={item.q}
                className={`flex items-center justify-between gap-4 rounded-2xl bg-[#0F2C5C] border-2 border-[#FACC15]/70 px-7 py-5 shadow-xl animate-slide-up-${i + 1}`}
              >
                <span className="font-display text-xl md:text-3xl font-bold text-white">{item.q}</span>
                <span className="font-display text-xl md:text-3xl font-extrabold text-[#FACC15] text-right">
                  {item.a}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'school-pledge':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center px-8 md:px-14 pb-20 pt-10 bg-gradient-to-br from-[#0B57D0] via-[#0E3F8F] to-[#071633] text-center">
          <CheckCircle2 className="h-14 w-14 text-[#FACC15] mb-3" />
          <p className="text-xs md:text-sm font-bold tracking-[0.22em] text-[#FEF08A] uppercase">
            Lời hứa của học sinh {settings.schoolName}
          </p>
          <blockquote className="mt-4 max-w-4xl font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-snug text-balance">
            “Em hứa không thử, không tàng trữ, không mua bán ma túy; tránh xa thuốc lá điện tử; và báo ngay khi phát hiện nguy hiểm!”
          </blockquote>
        </div>
      );

    case 'closing-gate':
      return (
        <div className="relative h-full w-full">
          <SchoolGateBackdrop
            showCorrectedPlaque={settings.showCorrectedGatePlaque}
            schoolName={settings.schoolName}
            communeCity={settings.communeCity}
            dimmed
          />
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-8 pb-20 pt-10 text-center">
            <div className="mb-5 flex items-center gap-4">
              <img
                src={BAC_NINH_EMBLEM_ASSET}
                alt="Chào mừng thành phố Bắc Ninh xanh, văn minh, hiện đại, giàu bản sắc"
                referrerPolicy="no-referrer"
                className="h-20 w-20 md:h-24 md:w-24 rounded-full object-cover border-4 border-[#FACC15] shadow-2xl"
              />
              <div className="text-left">
                <p className="text-xs font-bold tracking-[0.18em] text-[#FEF08A] uppercase">
                  {settings.communeCity}
                </p>
                <p className="font-display text-xl md:text-2xl font-extrabold text-white">
                  {settings.schoolName}
                </p>
              </div>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-xl text-balance">
              NÓI KHÔNG VỚI MA TÚY!
            </h2>
            <p className="mt-4 inline-block rounded-xl bg-[#FACC15] px-7 py-2.5 font-display text-xl sm:text-3xl font-extrabold text-[#071633] shadow-2xl">
              {CORE_MESSAGE}
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
}
