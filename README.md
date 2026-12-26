# THCS Tân Dĩnh — Hiểu đúng, Nói không, Báo ngay

Ứng dụng trình chiếu clip tuyên truyền phòng, chống ma túy **16:9** (tùy chọn **10:00 / 12:30 / 15:00 phút**) dành cho học sinh **Trường trung học cơ sở Tân Dĩnh, xã Tân Dĩnh, thành phố Bắc Ninh** (theo Công văn 4350/SGDĐT-GDCT&HSSV ngày 24/12/2026).

## Tính năng chính
- **8 phân cảnh** sinh động, mỗi phân cảnh đều mở đầu bằng **màn hình tiêu đề giới thiệu tóm tắt chung**.
- **Giọng đọc chuẩn nam phát thanh viên trung tuổi Hà Nội** (`Charon`, `vi-VN`), chống rè/vỡ tiếng (chuẩn hóa WAV 16-bit), **không đọc tắt** — luôn đọc đầy đủ **“Trường trung học cơ sở Tân Dĩnh”**, `TP.`, `UBND`, `GD&ĐT`, ngày tháng và các số `111 / 113 / 115`.
- **Nhạc nền tích cực** lọc mềm sóng sin, tự động giảm âm lượng khi phát thanh viên đọc.
- **Xuất video 16:9 `.WEBM`** (1080p / 720p) trực tiếp trên trình duyệt, xuất phụ đề **`.SRT`** & kịch bản **`.TXT`** cho CapCut.
- **Bộ 3 đề kiểm tra (30 câu hỏi kèm đáp án và giải thích)**, thẻ ghi nhớ và mẫu báo cáo gửi Sở GD&ĐT Bắc Ninh.

## Đưa lên GitHub
```bash
git init
git add .
git commit -m "Complete THCS Tan Dinh app with standard Hanoi male broadcaster voice"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
git push -u origin main
```

## Triển khai lên Vercel (chạy sẵn `/api/tts`)
1. Đăng nhập [Vercel](https://vercel.com), chọn **Add New → Project** và import kho GitHub vừa tạo.
2. Trong phần **Build Settings**, Vercel tự nhận `vercel.json`:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Vào **Settings → Environment Variables**, thêm biến:
   - Key: `GEMINI_API_KEY`
   - Value: *(khóa Gemini API của bạn)*
4. Bấm **Deploy** (hoặc **Redeploy**). Sau khi hoàn tất, giọng nam phát thanh viên Hà Nội chuẩn sẽ hoạt động trực tiếp qua serverless route `/api/tts`.

## Chạy thử tại máy (Local)
```bash
npm install
cp .env.example .env
# Điền GEMINI_API_KEY vào file .env
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.
