import { ChecklistItem, ClipScene, DurationPreset } from '../types/clip';

export const SCHOOL_GATE_ASSET = '/assets/aistudio/Gemini_Generated_Image__df595e93.png';
export const BAC_NINH_EMBLEM_ASSET =
  '/assets/aistudio/1798088853018_1793956406614138047_1778058256498480630_84301a0ef941e297e837ceb2d32a1b93_05f92618.jpg';

export const CORE_MESSAGE = 'HIỂU ĐÚNG — NÓI KHÔNG — BÁO NGAY';

export const DURATION_PRESETS: Record<
  DurationPreset,
  { label: string; targetSeconds: number; description: string }
> = {
  '10': { label: '10:00 phút', targetSeconds: 600, description: 'Bản gọn sinh hoạt dưới cờ' },
  '12.5': { label: '12:30 phút', targetSeconds: 750, description: 'Bản chuẩn khuyên dùng' },
  '15': { label: '15:00 phút', targetSeconds: 900, description: 'Bản đầy đủ có dừng tương tác' },
};

export const MEMORY_CARDS: Array<{ topic: string; slogan: string; tip: string; color: string }> = [
  {
    topic: 'Thông điệp chính',
    slogan: 'Hiểu đúng — Nói không — Báo ngay',
    tip: 'Kim chỉ nam bảo vệ bản thân và bạn bè Trường THCS Tân Dĩnh.',
    color: 'from-[#0B57D0] to-[#0284C7]',
  },
  {
    topic: 'Đồ lạ được cho / nhờ cầm hộ',
    slogan: 'Không nhận — Không nếm — Không mang hộ',
    tip: 'Kể cả bánh kẹo bắt mắt, trà sữa, nước đóng gói không rõ nguồn gốc.',
    color: 'from-[#D97706] to-[#F59E0B]',
  },
  {
    topic: 'Khi bị rủ rê, ép thử',
    slogan: 'Dừng — Không — Đi — Kể',
    tip: 'Bình tĩnh dừng lại, từ chối rõ ràng, rời nơi nguy hiểm và kể ngay cho người lớn.',
    color: 'from-[#059669] to-[#10B981]',
  },
  {
    topic: 'Bí mật đáng ngờ trên mạng',
    slogan: 'Ai bảo giấu, mình càng phải nói',
    tip: 'Chụp màn hình, chặn tài khoản lạ, không trả lời và báo cha mẹ, thầy cô.',
    color: 'from-[#DC2626] to-[#EF4444]',
  },
  {
    topic: 'Suy nghĩ “thử một lần cho biết”',
    slogan: 'Không có lần thử nào là an toàn',
    tip: 'Chỉ một lần thử cũng có thể gây ngộ độc nặng, co giật, ảnh hưởng não bộ.',
    color: 'from-[#4F46E5] to-[#0B57D0]',
  },
  {
    topic: 'Khẩn cấp & bảo vệ trẻ em',
    slogan: '113 · 115 · 111',
    tip: '113: Công an · 115: Cấp cứu y tế · 111: Tổng đài quốc gia bảo vệ trẻ em.',
    color: 'from-[#0F766E] to-[#0284C7]',
  },
];

export const PRE_SCREENING_CHECKLIST: ChecklistItem[] = [
  {
    id: 'gate-fix',
    text: 'Kiểm tra biển cổng trường: đã sửa lỗi chữ bằng lớp phủ chuẩn “UBND XÃ TÂN DĨNH · TRƯỜNG THCS TÂN DĨNH”.',
    note: 'Cấp Phòng GD&ĐT huyện không còn từ tháng 7/2025. Có thể thay bằng ảnh chụp thật mới nhất nếu có.',
  },
  {
    id: 'hotlines',
    text: 'Điền số Đường dây nóng nhà trường và Công an xã Tân Dĩnh tại mục Cài đặt phát sóng (Cảnh 7).',
  },
  {
    id: 'rehearse',
    text: 'Chạy thử chế độ Toàn màn hình 16:9, kiểm tra âm thanh loa sân trường hoặc máy chiếu lớp học.',
  },
  {
    id: 'schedule',
    text: 'Tổ chức đồng loạt ngày Thứ Hai 28/12/2026 (dự phòng 29/12/2026 nếu lý do bất khả kháng).',
  },
  {
    id: 'privacy',
    text: 'Xin phép phụ huynh nếu quay phim/chụp ảnh rõ mặt học sinh trong buổi sinh hoạt.',
  },
  {
    id: 'report',
    text: 'Gửi báo cáo kèm hình ảnh minh họa về Sở GD&ĐT (ddthien@bacninh.edu.vn) trước ngày 30/12/2026.',
  },
];

export const CLIP_SCENES: ClipScene[] = [
  // =========================================================================
  // CẢNH 1: MỞ ĐẦU - TƯƠNG LAI LÀ CỦA EM
  // =========================================================================
  {
    id: 'scene-1',
    number: 1,
    shortTitle: 'Tương lai là của em',
    titleCardHeading: 'CẢNH 1 · TƯƠNG LAI LÀ CỦA EM',
    summaryPoints: [
      'Em có ước mơ rực rỡ',
      'Ma túy cướp đi ước mơ',
      'Em đủ sức tự bảo vệ mình',
    ],
    mood: 'bright',
    accentHex: '#F59E0B',
    accentBgClass: 'bg-amber-500',
    defaultReferenceKey: 'gate',
    defaultVideoPrompt:
      'Cinematic bright morning drone shot moving gently toward the cheerful Vietnamese middle school gate of THCS Tan Dinh in Bac Ninh, warm golden sunlight shining through lush green trees, happy Vietnamese students in white shirts and red scarves walking into campus smiling, crisp 4K broadcast educational film aesthetic, uplifting optimistic tone, smooth camera glide.',
    segments: [
      {
        id: 's1-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'TƯƠNG LAI LÀ CỦA EM',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 1',
        highlights: ['Em có ước mơ', 'Ma túy cướp đi ước mơ', 'Em đủ sức bảo vệ mình'],
        lines: [],
      },
      {
        id: 's1-gate',
        baseDurationSec: 16,
        visualType: 'school-gate',
        headline: 'Ngôi trường xanh của chúng mình',
        subHeadline: 'Trường THCS Tân Dĩnh · xã Tân Dĩnh · TP. Bắc Ninh',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Chào các bạn học sinh Trường THCS Tân Dĩnh! Mỗi sáng bước qua cổng trường rợp bóng cây xanh, chúng mình mang theo một chiếc cặp, vài bài chưa thuộc, và rất nhiều ước mơ thật lớn.',
          },
        ],
      },
      {
        id: 's1-dreams',
        baseDurationSec: 18,
        visualType: 'dreams-montage',
        headline: 'Ước mơ của bạn là gì?',
        subHeadline: 'Hãy nhắm mắt nghĩ trong 5 giây nhé!',
        hasCountdown: 5,
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Có bạn mơ thành bác sĩ chữa bệnh cho mọi người. Có bạn mơ làm kỹ sư, cầu thủ, ca sĩ hay cô giáo. Còn bạn, bạn đang ấp ủ ước mơ nào? Hãy nghĩ trong 5 giây nhé!',
          },
        ],
      },
      {
        id: 's1-crossed',
        baseDurationSec: 13,
        visualType: 'dreams-crossed',
        headline: 'Đừng để MA TÚY lấy mất ước mơ',
        subHeadline: 'Nó cướp sức khỏe, việc học và tương lai',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Thế nhưng, có một thứ nguy hiểm có thể lấy đi sức khỏe, việc học và cả ước mơ tươi đẹp ấy. Đó chính là ma túy.',
          },
        ],
      },
      {
        id: 's1-pillars',
        baseDurationSec: 14,
        visualType: 'three-pillars',
        headline: 'HIỂU ĐÚNG · NÓI KHÔNG · BÁO NGAY',
        subHeadline: 'Ba chìa khóa vàng bảo vệ tuổi học trò',
        highlights: ['HIỂU ĐÚNG', 'NÓI KHÔNG', 'BÁO NGAY'],
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Tin vui là chúng mình hoàn toàn phòng tránh được! Chỉ cần ghi nhớ 3 điều vàng này:',
          },
          {
            speaker: 'BOTH',
            label: 'MC nam & nữ',
            text: 'HIỂU ĐÚNG — NÓI KHÔNG — BÁO NGAY!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 2: KẺ ĐÁNH LỪA BỘ NÃO
  // =========================================================================
  {
    id: 'scene-2',
    number: 2,
    shortTitle: 'Kẻ đánh lừa bộ não',
    titleCardHeading: 'CẢNH 2 · KẺ ĐÁNH LỪA BỘ NÃO',
    summaryPoints: [
      'Ma túy là chất gì theo luật',
      'Não tuổi THCS đang lớn, dễ tổn thương',
      'Bốn thứ quý giá bị đánh mất',
    ],
    mood: 'science',
    accentHex: '#38BDF8',
    accentBgClass: 'bg-sky-500',
    defaultVideoPrompt:
      'Clean vibrant 3D scientific educational animation showing a glowing stylized human brain with a golden dopamine reward bell lighting up gently during happy study and sports moments, then a sudden harsh warning flash disrupting the neural pathways, royal navy background, crisp modern science documentary style, 16:9 widescreen, zero text.',
    segments: [
      {
        id: 's2-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'KẺ ĐÁNH LỪA BỘ NÃO',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 2',
        highlights: ['Ma túy là gì?', 'Não đang lớn rất dễ tổn thương', 'Bốn thứ quý giá bị mất'],
        lines: [],
      },
      {
        id: 's2-def',
        baseDurationSec: 20,
        visualType: 'law-definition',
        headline: 'Ma túy là gì?',
        subHeadline: 'Theo Luật Phòng, chống ma túy',
        highlights: ['Chất gây nghiện', 'Chất hướng thần', 'Trong danh mục Chính phủ'],
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Theo Luật Phòng, chống ma túy, ma túy gồm chất gây nghiện và chất hướng thần nằm trong danh mục do Chính phủ quy định. Nói dễ hiểu, đó là chất tác động thẳng vào thần kinh, gây hưng phấn, tê liệt, ảo giác và khiến cơ thể bị lệ thuộc.',
          },
        ],
      },
      {
        id: 's2-dopamine',
        baseDurationSec: 26,
        visualType: 'brain-dopamine',
        headline: 'Chiếc chuông giả mang tên Dopamine',
        subHeadline: 'Hệ thống phần thưởng tự nhiên bị đánh lừa',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Trong não có hệ thống phần thưởng. Khi em đạt điểm cao, ghi bàn hay được mẹ khen, não tiết ra dopamine làm em thấy vui thật tự nhiên. Ma túy giống kẻ gian bấm chuông phần thưởng to bất thường. Dần dần, não quen chuông giả, niềm vui bình thường trở nên nhạt nhẽo, khiến người dùng cứ bị cuốn theo.',
          },
        ],
      },
      {
        id: 's2-car',
        baseDurationSec: 24,
        visualType: 'brain-car',
        headline: 'Não tuổi THCS: Chân ga đã nhạy, chân phanh đang hoàn thiện',
        subHeadline: 'Khoa học thần kinh về độ tuổi 11–15',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Hãy tưởng tượng não bộ như một chiếc xe. Ở tuổi chúng mình, phần cảm xúc thích khám phá giống “chân ga” đã rất nhạy. Còn phần suy nghĩ, tự kiểm soát giống “chân phanh”, phải đến khoảng 25 tuổi mới hoàn thiện. Vì thế, chất gây nghiện đặc biệt nguy hiểm với tuổi học trò!',
          },
        ],
      },
      {
        id: 's2-losses',
        baseDurationSec: 20,
        visualType: 'four-losses',
        headline: 'Bốn thứ quý giá có thể bị mất',
        subHeadline: 'Sức khỏe · Trí não · Gia đình · Tương lai',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Dùng ma túy có thể đánh mất 4 điều: Một, sức khỏe: tim đập loạn, co giật, ngộ độc, thậm chí tử vong. Hai, trí não: hay quên, hoang tưởng, mất kiểm soát hành vi. Ba, gia đình: cha mẹ đau lòng, mất niềm tin. Bốn, tương lai: việc học dang dở, dễ vi phạm pháp luật.',
          },
        ],
      },
      {
        id: 's2-nosafe',
        baseDurationSec: 12,
        visualType: 'no-safe-try',
        headline: 'KHÔNG CÓ LẦN THỬ NÀO LÀ AN TOÀN',
        subHeadline: 'Cả trường cùng đọc thật to và ghi nhớ!',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Đừng bao giờ tin câu “thử một lần cho biết”. Chỉ một lần cũng có thể gây ngộ độc nặng. Cả nhà mình đọc to nhé: KHÔNG CÓ LẦN THỬ NÀO LÀ AN TOÀN!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 3: MẶT NẠ NGỌT NGÀO (Ma túy núp bóng & thuốc lá điện tử)
  // =========================================================================
  {
    id: 'scene-3',
    number: 3,
    shortTitle: 'Mặt nạ ngọt ngào',
    titleCardHeading: 'CẢNH 3 · MẶT NẠ NGỌT NGÀO',
    summaryPoints: [
      'Ma túy giả làm bánh kẹo, nước uống',
      'Ẩn trong thuốc lá điện tử (cấm từ 2025)',
      'Quy tắc 3 KHÔNG & cấp cứu 115',
    ],
    mood: 'mystery',
    accentHex: '#FB7185',
    accentBgClass: 'bg-rose-500',
    defaultVideoPrompt:
      'Clean educational motion graphics illustration on a deep navy background showing colorful harmless-looking candy wrapper, packaged juice pouch, and sleek e-cigarette device lifting off smiling paper masks to reveal bold red warning triangles underneath, friendly clear middle-school safety campaign animation, 16:9 widescreen, zero readable words.',
    segments: [
      {
        id: 's3-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'MẶT NẠ NGỌT NGÀO',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 3',
        highlights: ['Ma túy giả làm bánh kẹo, đồ uống', 'Ẩn trong thuốc lá điện tử', 'Quy tắc 3 KHÔNG'],
        lines: [],
      },
      {
        id: 's3-quiz',
        baseDurationSec: 19,
        visualType: 'disguised-quiz',
        headline: 'Đố nhanh: Món nào có thể chứa ma túy?',
        subHeadline: 'Kẹo dẻo · Gói bột pha nước · Lọ tinh dầu',
        hasCountdown: 5,
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Đố các bạn! Trong ba món này: kẹo dẻo, gói bột pha nước và lọ tinh dầu — món nào có thể chứa ma túy? Đếm ngược 5 giây... Đáp án là: CẢ BA! Và điều đáng sợ là nhìn bằng mắt thường, ta không thể phân biệt chắc chắn.',
          },
        ],
      },
      {
        id: 's3-reveal',
        baseDurationSec: 23,
        visualType: 'disguised-reveal',
        headline: 'Những “mặt nạ” bắt mắt đánh lừa học sinh',
        subHeadline: '“Kẹo vui”, “nước vui”, bánh, sô-cô-la, trà sữa gói',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Ma túy thế hệ mới không còn là gói bột trắng dễ thấy. Kẻ xấu trộn nó vào kẹo, bánh, sô-cô-la, bột pha nước, đặt tên vui tai như “kẹo vui”, “nước vui” và đóng gói bắt mắt. Thực tế đã có nhiều học sinh phải đi cấp cứu sau khi ăn kẹo lạ.',
          },
        ],
      },
      {
        id: 's3-vape',
        baseDurationSec: 26,
        visualType: 'vape-ban-2025',
        headline: 'Thuốc lá điện tử & nung nóng: ĐÃ BỊ CẤM TỪ 01/01/2025',
        subHeadline: 'Không có loại “vape lành” nào dành cho học sinh',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Một mặt nạ cực kỳ nguy hiểm khác là tinh dầu thuốc lá điện tử. Mùi trái cây thơm ngọt nhưng bên trong có thể pha ma túy tổng hợp gây co giật, ảo giác, hôn mê. Nhớ nhé: từ ngày 01/01/2025, Việt Nam đã cấm thuốc lá điện tử và thuốc lá nung nóng — kể cả hành vi sử dụng lẫn cất giữ!',
          },
        ],
      },
      {
        id: 's3-flags',
        baseDurationSec: 18,
        visualType: 'four-red-flags',
        headline: '4 dấu hiệu cảnh báo cần dừng lại ngay',
        subHeadline: 'Chỉ cần 1 dấu hiệu thôi là tuyệt đối tránh xa!',
        highlights: ['Không nhãn mác rõ ràng', 'Không rõ nguồn gốc', 'Bỗng được cho miễn phí', 'Rủ dùng lén lút'],
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Hãy bật đèn đỏ khi thấy 4 dấu hiệu: một, không nhãn mác; hai, không rõ nguồn gốc; ba, bỗng dưng được cho miễn phí; bốn, bị rủ dùng lén lút. Chỉ cần một dấu hiệu, hãy dừng lại ngay!',
          },
        ],
      },
      {
        id: 's3-115',
        baseDurationSec: 18,
        visualType: 'emergency-115',
        headline: 'Nếu bạn có dấu hiệu ngộ độc sau khi ăn/uống đồ lạ',
        subHeadline: 'Bình tĩnh · Không giấu giếm · Gọi ngay 115',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Nếu thấy bạn choáng váng, buồn nôn, nói lảm nhảm hay co giật sau khi dùng thứ lạ — tuyệt đối đừng giấu! Hãy ở bên bạn, báo ngay thầy cô, người lớn, gọi cấp cứu 115 và giữ lại vỏ bao bì cho bác sĩ kiểm tra.',
          },
        ],
      },
      {
        id: 's3-3nos',
        baseDurationSec: 14,
        visualType: 'three-nos',
        headline: 'QUY TẮC 3 KHÔNG',
        subHeadline: 'Ghi nhớ cho mọi đồ lạ từ người lạ lẫn người quen',
        highlights: ['KHÔNG NHẬN', 'KHÔNG NẾM', 'KHÔNG MANG HỘ'],
        lines: [
          {
            speaker: 'BOTH',
            label: 'MC nam & nữ',
            text: 'Đồ lạ người quen hay người lạ đưa, chúng mình nhớ 3 KHÔNG: KHÔNG NHẬN — KHÔNG NẾM — KHÔNG MANG HỘ!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 4: BẪY SAU MÀN HÌNH
  // =========================================================================
  {
    id: 'scene-4',
    number: 4,
    shortTitle: 'Bẫy sau màn hình',
    titleCardHeading: 'CẢNH 4 · BẪY SAU MÀN HÌNH',
    summaryPoints: [
      'Lời rủ rê vào nhóm kín, tặng quà',
      'Bẫy việc nhẹ tiền nhiều (giao hàng hộ)',
      '4 câu nói bẫy & quy tắc báo người lớn',
    ],
    mood: 'alert',
    accentHex: '#F97316',
    accentBgClass: 'bg-orange-500',
    defaultVideoPrompt:
      'Stylized educational 2D/3D animation of a thoughtful Vietnamese middle school student looking at a glowing tablet screen inside a bright study room, suspicious anonymous chat bubbles floating out with tiny red alert icons, then the student confidently putting the tablet down and turning toward smiling supportive parents, safe positive storytelling, 16:9 widescreen, zero readable text.',
    segments: [
      {
        id: 's4-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'BẪY SAU MÀN HÌNH',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 4',
        highlights: ['Lời rủ rê trên mạng xã hội', '“Việc nhẹ tiền nhiều”', '4 câu nói bẫy quen thuộc'],
        lines: [],
      },
      {
        id: 's4-chat',
        baseDurationSec: 26,
        visualType: 'chat-trap',
        headline: 'Tình huống 1: Tài khoản lạ rủ vào “nhóm kín”',
        subHeadline: 'Theo em, Minh nên xử lý thế nào?',
        hasCountdown: 5,
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Tối nay, Minh nhận tin nhắn từ người lạ: “Em ơi, vào nhóm kín này đi, có quà cho người mới.” Vài hôm sau lại nhắn: “Anh tặng đồ chơi vị trái cây, đừng nói với bố mẹ nhé!” Theo bạn, Minh nên làm gì? Nghĩ 5 giây nhé!',
          },
        ],
      },
      {
        id: 's4-chat-ans',
        baseDurationSec: 18,
        visualType: 'chat-answer',
        headline: '4 bước chuẩn khi gặp tin nhắn rủ rê',
        subHeadline: 'Không trả lời · Chụp màn hình · Chặn · Báo người lớn',
        highlights: ['KHÔNG TRẢ LỜI', 'CHỤP MÀN HÌNH', 'CHẶN TÀI KHOẢN', 'BÁO NGƯỜI LỚN'],
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Cách làm đúng là: không trả lời, chụp lại màn hình làm bằng chứng, chặn tài khoản và báo ngay cho bố mẹ hoặc thầy cô. Câu “đừng nói với ai” chính là tiếng còi báo động lớn nhất!',
          },
        ],
      },
      {
        id: 's4-delivery',
        baseDurationSec: 24,
        visualType: 'delivery-200k',
        headline: 'Tình huống 2: “Giao hộ gói hàng, trả công 200 nghìn”',
        subHeadline: 'Cẩn thận kẻo bị lợi dụng vận chuyển chất cấm!',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Một người quen trên mạng nhờ Lan: “Giao giúp anh gói này ra đầu ngõ, anh trả 200 nghìn.” Nghe thì dễ, nhưng nếu bên trong là ma túy, Lan sẽ vô tình tiếp tay cho tội phạm! Lan dứt khoát từ chối và kể ngay với mẹ.',
          },
        ],
      },
      {
        id: 's4-phrases',
        baseDurationSec: 21,
        visualType: 'four-trap-phrases',
        headline: 'Giải mã 4 “câu bẫy” thường gặp',
        subHeadline: 'Đừng mắc bẫy vì cả nể hay sĩ diện',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: '“Thử đi, không nghiện đâu” — sai! “Sợ à, nhát gan thế?” — sai, tránh nguy hiểm là thông minh! “Dùng cho tỉnh táo học bài” — sai, ngủ đủ mới nhớ bài! “Bạn bè thì phải chơi cùng” — bạn tốt không bao giờ ép mình làm điều có hại.',
          },
        ],
      },
      {
        id: 's4-rule',
        baseDurationSec: 12,
        visualType: 'secret-rule',
        headline: 'AI BẢO GIẤU — MÌNH CÀNG PHẢI NÓI',
        subHeadline: 'Người lớn luôn sẵn sàng lắng nghe và bảo vệ em',
        lines: [
          {
            speaker: 'BOTH',
            label: 'MC nam & nữ',
            text: 'Ghi nhớ thật kỹ câu này: AI BẢO GIẤU, MÌNH CÀNG PHẢI NÓI!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 5: LÁ CHẮN CỦA EM (Kỹ năng từ chối & sống khỏe)
  // =========================================================================
  {
    id: 'scene-5',
    number: 5,
    shortTitle: 'Lá chắn của em',
    titleCardHeading: 'CẢNH 5 · LÁ CHẮN CỦA EM',
    summaryPoints: [
      '4 bước từ chối: DỪNG — KHÔNG — ĐI — KỂ',
      'Thực hành qua 2 tiểu phẩm gần gũi',
      'Lối sống lành mạnh & Tổng đài 111',
    ],
    mood: 'shield',
    accentHex: '#10B981',
    accentBgClass: 'bg-emerald-500',
    defaultVideoPrompt:
      'Energetic inspiring 3D/2D educational animation of joyful Vietnamese middle schoolers playing soccer, reading books in a bright sunlit library, and cycling together through green park paths with a subtle glowing emerald protective shield emblem, healthy positive youth lifestyle, vibrant colors, crisp 4K 16:9.',
    segments: [
      {
        id: 's5-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'LÁ CHẮN CỦA EM',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 5',
        highlights: ['4 bước DỪNG · KHÔNG · ĐI · KỂ', 'Luyện phản xạ qua tiểu phẩm', 'Sống khỏe để vững vàng'],
        lines: [],
      },
      {
        id: 's5-4steps',
        baseDurationSec: 26,
        visualType: 'four-shield-steps',
        headline: '4 chữ vàng tự vệ: DỪNG — KHÔNG — ĐI — KỂ',
        subHeadline: 'Cả lớp cùng giơ tay tập động tác theo nhịp!',
        highlights: ['DỪNG', 'KHÔNG', 'ĐI', 'KỂ'],
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Chúng mình cùng học 4 chữ vàng nhé! DỪNG: hít một hơi, không vội nhận. KHÔNG: nhìn thẳng, nói dứt khoát. ĐI: rời khỏi đó đến chỗ đông người. KỂ: nói ngay với người lớn em tin cậy. Nào, giơ tay làm cùng mình: DỪNG — KHÔNG — ĐI — KỂ!',
          },
        ],
      },
      {
        id: 's5-rp1',
        baseDurationSec: 21,
        visualType: 'roleplay-candy',
        headline: 'Tiểu phẩm 1: Bạn mời kẹo lạ ở cổng trường',
        subHeadline: 'Bản lĩnh là dám nói KHÔNG với điều nguy hại',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Tình huống: Bạn mời “Kẹo này ngon lắm, ăn đi! Có một viên thôi, sợ à?” Câu trả lời bản lĩnh: “Mình không ăn đồ không rõ nguồn gốc. Cậu cũng đừng ăn nhé. Mình đi báo cô đây!”',
          },
        ],
      },
      {
        id: 's5-rp2',
        baseDurationSec: 21,
        visualType: 'roleplay-vape',
        headline: 'Tiểu phẩm 2: Rủ hút thử vape sau giờ học',
        subHeadline: 'Vừa từ chối, vừa kéo bạn sang hoạt động vui',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Tình huống: “Hút thử đi, mùi dâu thơm lắm.” Câu trả lời siêu khéo: “Không, cái này bị cấm và có thể pha chất độc. Ra sân đá bóng không? Tớ đợi nhé!” Vừa giữ mình an toàn, vừa giúp bạn đổi hướng tích cực.',
          },
        ],
      },
      {
        id: 's5-lines',
        baseDurationSec: 18,
        visualType: 'three-refusal-lines',
        headline: 'Bỏ túi 3 câu từ chối ngắn gọn, cực dễ nói',
        subHeadline: 'Không cần giải thích dài · Không cần xin lỗi',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Ghi nhớ 3 câu mẫu: Một, “Không, mình không dùng.” Hai, “Mẹ mình đang đợi, mình về đây.” Ba, “Mình còn đá bóng, không đụng mấy thứ đó.” Nói gọn, giọng vững, không cần xin lỗi!',
          },
        ],
      },
      {
        id: 's5-life',
        baseDurationSec: 22,
        visualType: 'healthy-life-111',
        headline: 'Lá chắn bền vững nhất: Một cuộc sống lành mạnh',
        subHeadline: 'Ngủ đủ · Thể thao · Bạn tốt · Tâm sự & Tổng đài 111',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Hãy ngủ đủ, chơi thể thao, đọc sách và chọn bạn tốt. Khi buồn hay áp lực, đừng tìm đến chất lạ — hãy chia sẻ với cha mẹ, thầy cô hoặc gọi Tổng đài quốc gia bảo vệ trẻ em 111. Nhờ giúp đỡ là hành động dũng cảm!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 6: HIỂU LUẬT ĐỂ AN TOÀN
  // =========================================================================
  {
    id: 'scene-6',
    number: 6,
    shortTitle: 'Hiểu luật để an toàn',
    titleCardHeading: 'CẢNH 6 · HIỂU LUẬT ĐỂ AN TOÀN',
    summaryPoints: [
      'Luật Phòng, chống ma túy 2025 (01/7/2026)',
      'Hành vi bị nghiêm cấm & tuổi chịu trách nhiệm',
      'Trách nhiệm: Học sinh · Gia đình · Nhà trường',
    ],
    mood: 'law',
    accentHex: '#FBBF24',
    accentBgClass: 'bg-yellow-500',
    defaultVideoPrompt:
      'Dignified bright educational motion graphic of golden scales of justice balancing cleanly beside a modern Vietnamese civic law book and protective shield icons on a crisp royal blue studio backdrop, subtle warm gold light rays, trustworthy civic education aesthetic, 16:9 widescreen, zero text.',
    segments: [
      {
        id: 's6-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'HIỂU LUẬT ĐỂ AN TOÀN',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 6',
        highlights: ['Luật mới có hiệu lực từ 01/7/2026', 'Hành vi bị nghiêm cấm', 'Trách nhiệm 3 bên cùng chung tay'],
        lines: [],
      },
      {
        id: 's6-newlaw',
        baseDurationSec: 26,
        visualType: 'law-2025-new',
        headline: 'Luật Phòng, chống ma túy năm 2025',
        subHeadline: 'Hiệu lực từ ngày 01/7/2026 · 3 điểm mới nổi bật',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Luật Phòng, chống ma túy năm 2025 có hiệu lực từ ngày 01/7/2026 — tính đến buổi tuyên truyền 28/12/2026 là gần 6 tháng. Ba điểm mới đáng nhớ: giám sát người cai nghiện bằng thiết bị điện tử; thời hạn cai nghiện lần đầu 24 tháng, từ lần hai 36 tháng; và người từ đủ 12 đến dưới 18 tuổi nghiện ma túy trong trường hợp luật định có thể phải đi cai nghiện bắt buộc.',
          },
        ],
      },
      {
        id: 's6-prohibited',
        baseDurationSec: 22,
        visualType: 'prohibited-acts',
        headline: 'Những hành vi bị pháp luật nghiêm cấm',
        subHeadline: 'Cả ngoài đời lẫn trên không gian mạng',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Pháp luật nghiêm cấm: trồng cây có chất ma túy; sản xuất, cất giữ, vận chuyển, mua bán trái phép; sử dụng, tổ chức sử dụng; lôi kéo, chứa chấp người khác; hướng dẫn, quảng cáo ma túy kể cả trên mạng. Đừng chia sẻ hay cổ vũ những nội dung đó nhé!',
          },
        ],
      },
      {
        id: 's6-age14',
        baseDurationSec: 17,
        visualType: 'criminal-age-14',
        headline: 'Đủ 14 tuổi: Đã có thể chịu trách nhiệm hình sự!',
        subHeadline: '“Tuổi nhỏ không phải là tấm bùa”',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Đừng nghĩ còn nhỏ thì không sao. Người từ đủ 14 tuổi đã có thể chịu trách nhiệm hình sự nếu phạm tội rất nghiêm trọng hoặc đặc biệt nghiêm trọng về ma túy. Vì thế, tuyệt đối không cầm hộ, không giao hộ gói hàng lạ!',
          },
        ],
      },
      {
        id: 's6-3party',
        baseDurationSec: 23,
        visualType: 'three-party-duty',
        headline: 'Ai cũng có vai trò trong phòng, chống ma túy',
        subHeadline: 'Học sinh · Gia đình · Nhà trường · Cơ quan Công an',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Học sinh được học, được bảo vệ và có nghĩa vụ chấp hành pháp luật, nội quy, báo tin khi phát hiện. Gia đình quan tâm, giáo dục, quản lý con em. Nhà trường tuyên truyền, phối hợp gia đình và Công an địa phương để giữ trường học luôn an toàn.',
          },
        ],
      },
      {
        id: 's6-nostigma',
        baseDurationSec: 13,
        visualType: 'no-stigma',
        headline: 'KHÔNG KỲ THỊ — HÃY GIÚP ĐỠ',
        subHeadline: 'Lòng nhân ái giúp bạn bè quay lại con đường đúng',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Luật cũng nghiêm cấm kỳ thị người sử dụng và người cai nghiện. Nếu ai đó lỡ lầm, đừng trêu chọc hay xa lánh — hãy báo người lớn để giúp bạn kịp thời.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 7: BÁO TIN LÀ BẢO VỆ BẠN
  // =========================================================================
  {
    id: 'scene-7',
    number: 7,
    shortTitle: 'Báo tin an toàn',
    titleCardHeading: 'CẢNH 7 · BÁO TIN LÀ BẢO VỆ BẠN',
    summaryPoints: [
      'Dấu hiệu cần chú ý (không tự kết luận)',
      'Kênh báo tin chính thức của trường & xã',
      'Giữ an toàn: không tự điều tra, không cầm vật lạ',
    ],
    mood: 'care',
    accentHex: '#22D3EE',
    accentBgClass: 'bg-cyan-500',
    defaultVideoPrompt:
      'Warm hopeful educational illustration in motion showing a bright school hallway with a clean blue suggestion feedback box, supportive friendly Vietnamese teacher listening kindly to a student, glowing safety helpline icons softly radiating calm turquoise light, 16:9 widescreen modern motion design, zero text.',
    segments: [
      {
        id: 's7-intro',
        baseDurationSec: 9,
        visualType: 'title-intro',
        headline: 'BÁO TIN LÀ BẢO VỆ BẠN',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 7',
        highlights: ['Dấu hiệu cần chú ý', 'Kênh báo tin an toàn, chính thức', 'Giữ an toàn tuyệt đối cho em'],
        lines: [],
      },
      {
        id: 's7-signs',
        baseDurationSec: 17,
        visualType: 'warning-signs',
        headline: 'Dấu hiệu cần chú ý — Không vội tự kết luận',
        subHeadline: 'Tránh đồn đoán hay đăng lên mạng xã hội',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Nếu thấy bạn bỗng hay buồn ngủ bất thường, kích động, học sút nhanh, hay xin tiền hoặc giấu vật lạ — đó chỉ là dấu hiệu cần quan tâm, không phải bằng chứng. Đừng chụp ảnh đăng mạng hay đồn đoán, hãy báo người lớn để bạn được giúp đỡ.',
          },
        ],
      },
      {
        id: 's7-channels',
        baseDurationSec: 21,
        visualType: 'report-channels',
        headline: 'Kênh báo tin chính thức & an toàn',
        subHeadline: 'Hòm thư tố giác · Đường dây nóng · Công an xã · 113 · 111',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Em có thể báo ngay cho thầy cô chủ nhiệm, cha mẹ, bỏ thư vào Hòm thư tố giác của trường, gọi đường dây nóng nhà trường, Công an xã Tân Dĩnh hoặc số 113. Cần tư vấn bảo vệ trẻ em, hãy gọi Tổng đài 111 miễn phí!',
          },
        ],
      },
      {
        id: 's7-safety',
        baseDurationSec: 15,
        visualType: 'stay-safe-rules',
        headline: 'KHÔNG TỰ ĐIỀU TRA · KHÔNG CẦM VẬT LẠ · KHÔNG ĐỐI ĐẦU',
        subHeadline: 'Việc của em là BÁO — việc xử lý để người lớn lo!',
        lines: [
          {
            speaker: 'MC_NAM',
            label: 'MC nam (Minh)',
            text: 'Phát hiện vật nghi là ma túy, tuyệt đối không chạm vào, không tự đem vứt, không tự theo dõi hay đối đầu người xấu. Việc của em là BÁO — việc xử lý an toàn để người lớn lo!',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CẢNH 8: LỜI HỨA CỦA EM (Ôn nhanh & Cam kết toàn trường)
  // =========================================================================
  {
    id: 'scene-8',
    number: 8,
    shortTitle: 'Lời hứa của em',
    titleCardHeading: 'CẢNH 8 · LỜI HỨA CỦA EM',
    summaryPoints: [
      'Ôn nhanh 3 câu hỏi phản xạ',
      'Cùng hô vang lời cam kết toàn trường',
      'THCS Tân Dĩnh — Trường học an toàn, không ma túy',
    ],
    mood: 'finale',
    accentHex: '#FACC15',
    accentBgClass: 'bg-yellow-400',
    defaultReferenceKey: 'gate',
    defaultVideoPrompt:
      'Uplifting celebratory finale drone pull-back from the bright sunny courtyard of THCS Tan Dinh middle school in Bac Ninh, joyful Vietnamese students in white uniforms waving happily together under blue sky and lush green trees, golden sunbeams, warm inspiring school pride broadcast ending, crisp 4K 16:9 widescreen.',
    segments: [
      {
        id: 's8-intro',
        baseDurationSec: 8,
        visualType: 'title-intro',
        headline: 'LỜI HỨA CỦA EM',
        subHeadline: 'Màn hình giới thiệu tóm tắt Cảnh 8',
        highlights: ['Ôn nhanh 3 câu phản xạ', 'Đọc cam kết toàn trường', 'Lan tỏa trường học an toàn'],
        lines: [],
      },
      {
        id: 's8-quiz',
        baseDurationSec: 15,
        visualType: 'quick-quiz',
        headline: 'Ôn nhanh 3 giây — Cả trường đồng thanh đáp!',
        subHeadline: 'Kiểm tra ngay trí nhớ sau buổi tuyên truyền',
        lines: [
          {
            speaker: 'MC_NU',
            label: 'MC nữ (Lan)',
            text: 'Đồ lạ được cho? — KHÔNG NHẬN! Ai bảo giấu? — CÀNG PHẢI NÓI! Gặp lời rủ rê? — DỪNG, KHÔNG, ĐI, KỂ! Các bạn thật xuất sắc!',
          },
        ],
      },
      {
        id: 's8-pledge',
        baseDurationSec: 14,
        visualType: 'school-pledge',
        headline: 'Lời hứa của học sinh Trường THCS Tân Dĩnh',
        subHeadline: 'Đứng dậy, giơ cao tay và đồng thanh cam kết!',
        lines: [
          {
            speaker: 'BOTH',
            label: 'Cả trường đồng thanh',
            text: 'Em hứa không thử, không tàng trữ, không mua bán ma túy; tránh xa thuốc lá điện tử; và báo ngay khi phát hiện nguy hiểm!',
          },
        ],
      },
      {
        id: 's8-close',
        baseDurationSec: 13,
        visualType: 'closing-gate',
        headline: 'THCS TÂN DĨNH — NÓI KHÔNG VỚI MA TÚY!',
        subHeadline: 'Thành phố Bắc Ninh xanh, văn minh, hiện đại, giàu bản sắc',
        highlights: ['HIỂU ĐÚNG', 'NÓI KHÔNG', 'BÁO NGAY'],
        lines: [
          {
            speaker: 'BOTH',
            label: 'MC nam & nữ',
            text: 'Vì một trường học an toàn và tương lai tươi sáng: HIỂU ĐÚNG — NÓI KHÔNG — BÁO NGAY! Chúc các bạn học tốt và luôn bình an!',
          },
        ],
      },
    ],
  },
];

export interface FlattenedSegment {
  sceneIndex: number;
  segmentIndex: number;
  scene: ClipScene;
  segment: ClipScene['segments'][number];
  scaledDurationSec: number;
  startSec: number;
  endSec: number;
}

/**
 * Computes exact segment timeline scaled smoothly to 10:00 (600s), 12:30 (750s), or 15:00 (900s).
 * Title intro screens stay crisp and readable (8s - 12s) while detailed segments scale proportionally.
 */
export function buildScaledTimeline(preset: DurationPreset): {
  items: FlattenedSegment[];
  totalSeconds: number;
  sceneStarts: Record<string, number>;
} {
  const target = DURATION_PRESETS[preset].targetSeconds;
  const allBase = CLIP_SCENES.flatMap((scene) => scene.segments.map((seg) => seg));
  const introTotal = allBase
    .filter((s) => s.visualType === 'title-intro')
    .reduce((sum, s) => sum + s.baseDurationSec, 0);
  const contentBaseTotal = allBase
    .filter((s) => s.visualType !== 'title-intro')
    .reduce((sum, s) => sum + s.baseDurationSec, 0);

  const introMultiplier = preset === '10' ? 0.88 : preset === '15' ? 1.15 : 1.0;
  const desiredIntroTotal = Math.round(introTotal * introMultiplier);
  const contentTarget = Math.max(240, target - desiredIntroTotal);
  const contentRatio = contentTarget / contentBaseTotal;

  const items: FlattenedSegment[] = [];
  const sceneStarts: Record<string, number> = {};
  let cursor = 0;

  CLIP_SCENES.forEach((scene, sceneIndex) => {
    sceneStarts[scene.id] = cursor;
    scene.segments.forEach((segment, segmentIndex) => {
      const scaled =
        segment.visualType === 'title-intro'
          ? Math.round(segment.baseDurationSec * introMultiplier)
          : Math.max(8, Math.round(segment.baseDurationSec * contentRatio));
      const startSec = cursor;
      const endSec = cursor + scaled;
      items.push({
        sceneIndex,
        segmentIndex,
        scene,
        segment,
        scaledDurationSec: scaled,
        startSec,
        endSec,
      });
      cursor = endSec;
    });
  });

  // Absorb rounding delta on final segment so totalSeconds matches target cleanly
  if (items.length > 0 && cursor !== target) {
    const diff = target - cursor;
    const last = items[items.length - 1];
    last.scaledDurationSec = Math.max(8, last.scaledDurationSec + diff);
    last.endSec = last.startSec + last.scaledDurationSec;
    cursor = last.endSec;
  }

  return { items, totalSeconds: cursor, sceneStarts };
}

export function formatTimecode(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
