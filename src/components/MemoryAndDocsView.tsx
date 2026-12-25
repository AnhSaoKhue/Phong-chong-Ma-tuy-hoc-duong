import { useState } from 'react';
import {
  CheckSquare,
  Copy,
  FileCheck,
  Mail,
  Phone,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { SchoolBroadcastSettings } from '../types/clip';
import {
  BAC_NINH_EMBLEM_ASSET,
  MEMORY_CARDS,
  PRE_SCREENING_CHECKLIST,
  SCHOOL_GATE_ASSET,
} from '../data/scriptData';

interface MemoryAndDocsViewProps {
  settings: SchoolBroadcastSettings;
  onUpdateSettings: (patch: Partial<SchoolBroadcastSettings>) => void;
  checkedIds: string[];
  onToggleChecklist: (id: string) => void;
}

export function MemoryAndDocsView({
  settings,
  onUpdateSettings,
  checkedIds,
  onToggleChecklist,
}: MemoryAndDocsViewProps) {
  const [copiedReport, setCopiedReport] = useState(false);

  const reportTemplate = `Kính gửi: Sở Giáo dục và Đào tạo thành phố Bắc Ninh (Phòng GDCT&HSSV)
Email: ${settings.reportEmail}

BÁO CÁO KẾT QUẢ TỔ CHỨC TUYÊN TRUYỀN PHÒNG, CHỐNG MA TÚY
NĂM HỌC 2026–2027 (Theo Công văn 4350/SGDĐT-GDCT&HSSV ngày 24/12/2026)

1. Đơn vị: ${settings.schoolName} — ${settings.communeCity}
2. Thời gian tổ chức: ${settings.eventDate}
3. Hình thức: Sinh hoạt chuyên đề toàn trường kết hợp trình chiếu clip 16:9 (8 phân cảnh) và kiểm tra trắc nghiệm kiến thức (Đề 01, 02, 03).
4. Thông điệp xuyên suốt: HIỂU ĐÚNG — NÓI KHÔNG — BÁO NGAY.
5. Đầu mối hỗ trợ học sinh: Đường dây nóng trường ${settings.schoolHotline}; Công an xã Tân Dĩnh ${settings.communePolicePhone}; Tổng đài 111 / 113 / 115.
6. Đính kèm: Hình ảnh minh họa buổi tuyên truyền.`;

  const handleCopyReport = () => {
    navigator.clipboard?.writeText(reportTemplate).then(() => {
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2200);
    });
  };

  return (
    <div className="space-y-8">
      {/* Memory Flashcards */}
      <section className="space-y-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0A1A36] tracking-tight">
            Thẻ ghi nhớ nhanh · Dễ thuộc, dễ làm theo
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tổng hợp 6 câu khẩu quyết cốt lõi dành cho học sinh {settings.schoolName}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MEMORY_CARDS.map((card) => (
            <div
              key={card.topic}
              className={`rounded-2xl bg-gradient-to-br ${card.color} p-6 text-white shadow-md`}
            >
              <p className="text-xs font-semibold text-white/85 uppercase tracking-wider">
                {card.topic}
              </p>
              <h2 className="font-display text-xl font-extrabold mt-2 leading-snug">
                {card.slogan}
              </h2>
              <p className="text-xs sm:text-sm text-white/90 mt-2 leading-relaxed">{card.tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Broadcast Settings + School Gate Correction + Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 rounded-2xl bg-white border border-[#DCE4F0] p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <Phone className="h-5 w-5 text-[#0B57D0]" />
            <h2 className="font-display text-lg font-extrabold text-[#0A1A36]">
              Cài đặt thông tin phát sóng trước ngày 28/12/2026
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Mọi thay đổi được lưu tự động và cập nhật ngay lên màn hình Cảnh 1, Cảnh 7 và Cảnh 8 của bài trình chiếu.
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tên trường</label>
              <input
                type="text"
                value={settings.schoolName}
                onChange={(e) => onUpdateSettings({ schoolName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0A1A36] focus:border-[#0B57D0] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Địa phương</label>
              <input
                type="text"
                value={settings.communeCity}
                onChange={(e) => onUpdateSettings({ communeCity: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0A1A36] focus:border-[#0B57D0] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Đường dây nóng nhà trường
                </label>
                <input
                  type="text"
                  value={settings.schoolHotline}
                  onChange={(e) => onUpdateSettings({ schoolHotline: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono font-bold text-[#0A1A36] focus:border-[#0B57D0] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Số Công an xã Tân Dĩnh
                </label>
                <input
                  type="text"
                  value={settings.communePolicePhone}
                  onChange={(e) => onUpdateSettings({ communePolicePhone: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono font-bold text-[#0A1A36] focus:border-[#0B57D0] focus:outline-none"
                />
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200 p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.showCorrectedGatePlaque}
                onChange={(e) =>
                  onUpdateSettings({ showCorrectedGatePlaque: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 accent-[#0B57D0]"
              />
              <div className="text-xs text-slate-700">
                <span className="font-bold block">Tự động phủ biển cổng trường đã sửa chính tả</span>
                <span className="text-slate-500">
                  Sửa lỗi chữ “TRƯƠNG” và bỏ dòng “Phòng GD&ĐT” trên ảnh cổng trường gốc trong bài trình chiếu.
                </span>
              </div>
            </label>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <img
                src={SCHOOL_GATE_ASSET}
                alt="Cổng Trường THCS Tân Dĩnh"
                className="h-24 w-full rounded-xl object-cover border border-slate-200"
              />
              <img
                src={BAC_NINH_EMBLEM_ASSET}
                alt="Chào mừng thành phố Bắc Ninh"
                className="h-24 w-full rounded-xl object-cover border border-slate-200"
              />
            </div>
          </div>
        </section>

        {/* Checklist & Official Document */}
        <section className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl bg-white border border-[#DCE4F0] p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-emerald-600" />
                <h2 className="font-display text-lg font-extrabold text-[#0A1A36]">
                  Danh sách kiểm tra trước khi phát
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                {checkedIds.length}/{PRE_SCREENING_CHECKLIST.length} hoàn thành
              </span>
            </div>

            <div className="space-y-2">
              {PRE_SCREENING_CHECKLIST.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleChecklist(item.id)}
                    className={`w-full text-left flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/70'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="text-xs leading-relaxed">
                      <p className={checked ? 'line-through text-slate-500 font-medium' : 'text-[#0A1A36] font-semibold'}>
                        {item.text}
                      </p>
                      {item.note && <p className="text-slate-500 mt-0.5">{item.note}</p>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#071633] text-white p-6 shadow-md space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#FACC15]" />
                <h3 className="font-display text-base font-extrabold">
                  Công văn 4350/SGDĐT-GDCT&HSSV (24/12/2026)
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopyReport}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold text-[#071633] hover:bg-yellow-300 whitespace-nowrap shrink-0"
              >
                <Copy className="h-3.5 w-3.5" />
                {copiedReport ? 'Đã sao chép!' : 'Sao chép mẫu báo cáo'}
              </button>
            </div>
            <div className="text-xs text-sky-100 leading-relaxed space-y-1.5">
              <p>• Tổ chức đồng loạt vào Thứ Hai ngày <strong>28/12/2026</strong> (dự phòng 29/12/2026).</p>
              <p>• Phổ biến điểm mới Luật Phòng, chống ma túy năm 2025 (hiệu lực 01/7/2026), tác hại ma túy thế hệ mới, ma túy “núp bóng”, thuốc lá điện tử và kỹ năng tự bảo vệ.</p>
              <p className="flex items-center gap-1.5 pt-1 text-[#FEF08A]">
                <Mail className="h-3.5 w-3.5" />
                Gửi báo cáo kèm ảnh về: <strong>{settings.reportEmail}</strong> trước 30/12/2026 (LH: Đinh Đức Thiện — 0902.486.200).
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
