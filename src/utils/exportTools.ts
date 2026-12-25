import { DurationPreset, SchoolBroadcastSettings } from '../types/clip';
import { buildScaledTimeline, formatTimecode } from '../data/scriptData';

function toSrtTimestamp(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = Math.floor(s % 60);
  const ms = Math.floor((s - Math.floor(s)) * 1000);
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportCapCutSrt(preset: DurationPreset, settings: SchoolBroadcastSettings) {
  const { items } = buildScaledTimeline(preset);
  let idx = 1;
  const blocks: string[] = [];

  for (const item of items) {
    const start = item.startSec;
    const end = item.endSec;

    if (item.segment.visualType === 'title-intro') {
      const text = `${item.scene.titleCardHeading}\n${item.scene.summaryPoints.join(' · ')}`;
      blocks.push(`${idx++}\n${toSrtTimestamp(start)} --> ${toSrtTimestamp(end)}\n${text}\n`);
      continue;
    }

    const lines = item.segment.lines;
    if (lines.length === 0) {
      blocks.push(`${idx++}\n${toSrtTimestamp(start)} --> ${toSrtTimestamp(end)}\n${item.segment.headline}\n`);
      continue;
    }

    const totalChars = lines.reduce((sum, l) => sum + l.text.length, 0) || 1;
    let cursor = start;
    for (const line of lines) {
      const share = (line.text.length / totalChars) * (end - start);
      const lineEnd = Math.min(end, cursor + share);
      const replaced = line.text
        .replace('đường dây nóng nhà trường', `đường dây nóng nhà trường (${settings.schoolHotline})`)
        .replace('Công an xã Tân Dĩnh', `Công an xã Tân Dĩnh (${settings.communePolicePhone})`);
      blocks.push(
        `${idx++}\n${toSrtTimestamp(cursor)} --> ${toSrtTimestamp(lineEnd)}\n[${line.label}] ${replaced}\n`
      );
      cursor = lineEnd;
    }
  }

  triggerDownload(
    `phu-de-capcut-thcs-tan-dinh-${preset}phut.srt`,
    blocks.join('\n'),
    'text/plain;charset=utf-8'
  );
}

export function exportScriptText(preset: DurationPreset, settings: SchoolBroadcastSettings) {
  const { items, totalSeconds } = buildScaledTimeline(preset);
  const lines: string[] = [
    `KỊCH BẢN CLIP TUYÊN TRUYỀN PHÒNG, CHỐNG MA TÚY (16:9 FULL HD / 4K)`,
    `Đơn vị: ${settings.schoolName} — ${settings.communeCity}`,
    `Ngày tổ chức: ${settings.eventDate} (Theo Công văn 4350/SGDĐT-GDCT&HSSV ngày 24/12/2026)`,
    `Thời lượng: ${formatTimecode(totalSeconds)} | Thông điệp: HIỂU ĐÚNG — NÓI KHÔNG — BÁO NGAY`,
    `Đường dây nóng nhà trường: ${settings.schoolHotline} | Công an xã Tân Dĩnh: ${settings.communePolicePhone}`,
    `Báo cáo gửi về: ${settings.reportEmail}`,
    '='.repeat(72),
    '',
  ];

  let lastSceneId = '';
  for (const item of items) {
    if (item.scene.id !== lastSceneId) {
      lastSceneId = item.scene.id;
      lines.push(`\n${item.scene.titleCardHeading}`);
      lines.push(`Tóm tắt màn hình đầu: ${item.scene.summaryPoints.join(' · ')}`);
      lines.push('-'.repeat(60));
    }
    lines.push(
      `[${formatTimecode(item.startSec)} – ${formatTimecode(item.endSec)}] ${item.segment.headline}`
    );
    if (item.segment.lines.length === 0) {
      lines.push(`  (Nhạc chuyển cảnh & hiển thị 3 ý tóm tắt)`);
    } else {
      for (const l of item.segment.lines) {
        lines.push(`  ${l.label}: ${l.text}`);
      }
    }
  }

  triggerDownload(
    `kich-ban-thcs-tan-dinh-${preset}phut.txt`,
    lines.join('\n'),
    'text/plain;charset=utf-8'
  );
}
