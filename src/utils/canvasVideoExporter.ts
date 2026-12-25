import { ClipScene, DurationPreset, SchoolBroadcastSettings } from '../types/clip';
import {
  BAC_NINH_EMBLEM_ASSET,
  CORE_MESSAGE,
  SCHOOL_GATE_ASSET,
  buildScaledTimeline,
} from '../data/scriptData';

export interface ExportProgress {
  pct: number;
  label: string;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  scene: ClipScene,
  headline: string,
  subHeadline: string | undefined,
  summaryPoints: string[],
  subtitleText: string,
  speakerLabel: string,
  isTitleIntro: boolean,
  visualType: string,
  progressInSeg: number,
  settings: SchoolBroadcastSettings,
  gateImg: HTMLImageElement | null,
  emblemImg: HTMLImageElement | null
) {
  // Base background gradient
  const grad = ctx.createRadialGradient(w * 0.78, h * 0.22, w * 0.05, w * 0.5, h * 0.5, w * 0.9);
  if (visualType === 'no-safe-try') {
    grad.addColorStop(0, '#DC2626');
    grad.addColorStop(1, '#7F1D1D');
  } else if (visualType === 'secret-rule') {
    grad.addColorStop(0, '#EA580C');
    grad.addColorStop(1, '#9A3412');
  } else if (visualType === 'no-stigma' || visualType === 'four-shield-steps') {
    grad.addColorStop(0, '#047857');
    grad.addColorStop(1, '#071633');
  } else {
    grad.addColorStop(0, '#15458F');
    grad.addColorStop(1, '#06132A');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // School gate background for opening/closing scenes
  if ((visualType === 'school-gate' || visualType === 'closing-gate') && gateImg) {
    const scale = 1 + progressInSeg * 0.05;
    const dw = w * scale;
    const dh = h * scale;
    ctx.save();
    ctx.globalAlpha = visualType === 'closing-gate' ? 0.42 : 0.92;
    ctx.drawImage(gateImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
    ctx.restore();

    if (settings.showCorrectedGatePlaque && visualType === 'school-gate') {
      const pw = w * 0.54;
      const ph = h * 0.135;
      const px = (w - pw) / 2;
      const py = h * 0.11;
      roundRect(ctx, px, py, pw, ph, 12);
      ctx.fillStyle = '#9E141B';
      ctx.fill();
      ctx.lineWidth = Math.max(2, w * 0.0025);
      ctx.strokeStyle = '#FACC15';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FEF08A';
      ctx.font = `700 ${Math.round(w * 0.012)}px "Be Vietnam Pro", sans-serif`;
      ctx.fillText(`UBND ${settings.communeCity.toUpperCase()}`, w / 2, py + ph * 0.34);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `800 ${Math.round(w * 0.026)}px "Be Vietnam Pro", sans-serif`;
      ctx.fillText(settings.schoolName.toUpperCase(), w / 2, py + ph * 0.74);
    }

    const overlay = ctx.createLinearGradient(0, h * 0.3, 0, h);
    overlay.addColorStop(0, 'rgba(4,13,33,0.18)');
    overlay.addColorStop(1, 'rgba(4,13,33,0.88)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, w, h);
  }

  // Top accent bar
  ctx.fillStyle = scene.accentHex;
  ctx.fillRect(0, 0, w, Math.max(6, h * 0.01));

  const fadeAlpha = Math.min(1, progressInSeg * 5.5);
  ctx.save();
  ctx.globalAlpha = fadeAlpha;

  if (isTitleIntro) {
    const padX = w * 0.08;
    const badgeW = w * 0.22;
    const badgeH = h * 0.058;
    roundRect(ctx, padX, h * 0.21, badgeW, badgeH, 10);
    ctx.fillStyle = scene.accentHex;
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#071633';
    ctx.font = `800 ${Math.round(w * 0.016)}px "JetBrains Mono", monospace`;
    ctx.fillText(`PHÂN CẢNH 0${scene.number} / 08`, padX + badgeW * 0.1, h * 0.249);

    ctx.fillStyle = '#BAE6FD';
    ctx.font = `600 ${Math.round(w * 0.015)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText('Tóm tắt nội dung chính', padX + badgeW + 24, h * 0.249);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${Math.round(w * 0.05)}px "Be Vietnam Pro", sans-serif`;
    const titleLines = wrapText(ctx, headline, w - padX * 2).slice(0, 2);
    titleLines.forEach((ln, idx) => {
      ctx.fillText(ln, padX, h * 0.36 + idx * h * 0.105);
    });

    // 3 Summary cards
    const gap = w * 0.025;
    const cardW = (w - padX * 2 - gap * 2) / 3;
    const cardH = h * 0.2;
    const cardY = h * 0.56;
    summaryPoints.slice(0, 3).forEach((pt, i) => {
      const cx = padX + i * (cardW + gap);
      roundRect(ctx, cx, cardY, cardW, cardH, 16);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = scene.accentHex;
      ctx.font = `800 ${Math.round(w * 0.016)}px "JetBrains Mono", monospace`;
      ctx.fillText(`0${i + 1}`, cx + 24, cardY + 42);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${Math.round(w * 0.02)}px "Be Vietnam Pro", sans-serif`;
      const ptLines = wrapText(ctx, pt, cardW - 48).slice(0, 2);
      ptLines.forEach((ln, li) => {
        ctx.fillText(ln, cx + 24, cardY + 86 + li * h * 0.045);
      });
    });

    // Footer school info
    ctx.fillStyle = 'rgba(186,230,253,0.85)';
    ctx.font = `600 ${Math.round(w * 0.013)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText(`${settings.schoolName} · ${settings.communeCity}`, padX, h * 0.91);
    ctx.textAlign = 'right';
    ctx.fillText(CORE_MESSAGE, w - padX, h * 0.91);
  } else {
    // Top metadata line
    ctx.textAlign = 'left';
    ctx.fillStyle = scene.accentHex;
    ctx.font = `800 ${Math.round(w * 0.014)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText(`Cảnh ${scene.number}/8 · ${scene.shortTitle}`, w * 0.05, h * 0.075);

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = `600 ${Math.round(w * 0.013)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText(settings.schoolName, w * 0.95, h * 0.075);

    if (visualType === 'closing-gate' && emblemImg) {
      const r = h * 0.11;
      const cx = w / 2;
      const cy = h * 0.28;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(emblemImg, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.lineWidth = Math.max(4, w * 0.004);
      ctx.strokeStyle = '#FACC15';
      ctx.stroke();
    }

    // Center bold headline
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${Math.round(w * 0.04)}px "Be Vietnam Pro", sans-serif`;
    const headY = visualType === 'closing-gate' ? h * 0.5 : visualType === 'school-gate' ? h * 0.62 : h * 0.36;
    const hLines = wrapText(ctx, headline, w * 0.84).slice(0, 3);
    hLines.forEach((ln, i) => {
      ctx.fillText(ln, w / 2, headY + i * h * 0.088);
    });

    if (subHeadline) {
      ctx.fillStyle = '#FACC15';
      ctx.font = `700 ${Math.round(w * 0.02)}px "Be Vietnam Pro", sans-serif`;
      const sLines = wrapText(ctx, subHeadline, w * 0.78).slice(0, 2);
      sLines.forEach((ln, i) => {
        ctx.fillText(ln, w / 2, headY + hLines.length * h * 0.088 + 20 + i * h * 0.046);
      });
    }

    if (visualType === 'report-channels') {
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      const boxW = w * 0.76;
      const boxH = h * 0.12;
      roundRect(ctx, (w - boxW) / 2, h * 0.58, boxW, boxH, 16);
      ctx.fill();
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.font = `800 ${Math.round(w * 0.021)}px "JetBrains Mono", monospace`;
      ctx.fillText(
        `Trường: ${settings.schoolHotline}  ·  CA xã: ${settings.communePolicePhone}  ·  113 / 111 / 115`,
        w / 2,
        h * 0.652
      );
    }

    // Crisp bottom subtitle bar (CapCut style)
    if (settings.showSubtitles && subtitleText) {
      const subMaxW = w * 0.86;
      ctx.font = `600 ${Math.round(w * 0.018)}px "Be Vietnam Pro", sans-serif`;
      const subLines = wrapText(ctx, `${speakerLabel}: ${subtitleText}`, subMaxW - 60).slice(0, 3);
      const lineH = h * 0.042;
      const boxH = Math.max(h * 0.1, subLines.length * lineH + 34);
      const boxY = h - boxH - h * 0.04;
      const boxX = (w - subMaxW) / 2;

      roundRect(ctx, boxX, boxY, subMaxW, boxH, 16);
      ctx.fillStyle = 'rgba(4,13,33,0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      subLines.forEach((ln, li) => {
        ctx.fillText(ln, w / 2, boxY + 34 + li * lineH);
      });
    }
  }

  ctx.restore();

  // Bottom progress sweep line
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fillRect(0, h - 8, w, 8);
  ctx.fillStyle = scene.accentHex;
  ctx.fillRect(0, h - 8, w * progressInSeg, 8);
}

/**
 * Exports a crisp 16:9 Full HD (1920x1080) or 720p .webm video file directly in the browser
 * for one scene (fast preview/CapCut clip) or a quick full-clip highlight reel — zero API key needed!
 */
export async function exportCanvasVideoWebm(options: {
  sceneId: string | 'all';
  preset: DurationPreset;
  settings: SchoolBroadcastSettings;
  width: number;
  height: number;
  secondsPerSegmentOverride?: number;
  onProgress: (p: ExportProgress) => void;
}): Promise<{ blob: Blob; filename: string }> {
  const { sceneId, preset, settings, width, height, secondsPerSegmentOverride, onProgress } = options;

  const { items } = buildScaledTimeline(preset);
  const selectedItems =
    sceneId === 'all' ? items : items.filter((it) => it.scene.id === sceneId);

  if (selectedItems.length === 0) {
    throw new Error('Không tìm thấy phân cảnh để xuất video.');
  }

  onProgress({ pct: 2, label: 'Đang nạp hình ảnh trường học...' });
  const [gateImg, emblemImg] = await Promise.all([
    loadImage(SCHOOL_GATE_ASSET),
    loadImage(BAC_NINH_EMBLEM_ASSET),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ xuất video qua Canvas.');
  }

  const stream = canvas.captureStream(30);
  const mimeTypes = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  const chosenMime = mimeTypes.find((m) => MediaRecorder.isTypeSupported(m)) || 'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType: chosenMime,
    videoBitsPerSecond: width >= 1920 ? 6_000_000 : 3_000_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const stoppedPromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: chosenMime }));
    };
    recorder.onerror = () => reject(new Error('Lỗi khi ghi hình video trên trình duyệt.'));
  });

  recorder.start(250);

  const fps = 24;
  const frameIntervalMs = Math.round(1000 / fps);
  const segDurations = selectedItems.map((it) =>
    secondsPerSegmentOverride ?? Math.min(8, Math.max(3, Math.round(it.scaledDurationSec * 0.45)))
  );
  const totalSec = segDurations.reduce((a, b) => a + b, 0);
  let elapsedTotal = 0;

  for (let i = 0; i < selectedItems.length; i++) {
    const it = selectedItems[i];
    const segDur = segDurations[i];
    const frameCount = Math.max(1, Math.round(segDur * fps));
    const subtitleText = it.segment.lines.map((l) => l.text).join(' ');
    const speakerLabel = it.segment.lines[0]?.label || 'MC';

    for (let f = 0; f < frameCount; f++) {
      const pSeg = f / Math.max(1, frameCount - 1);
      drawFrame(
        ctx,
        width,
        height,
        it.scene,
        it.segment.headline,
        it.segment.subHeadline,
        it.scene.summaryPoints,
        subtitleText,
        speakerLabel,
        it.segment.visualType === 'title-intro',
        it.segment.visualType,
        pSeg,
        settings,
        gateImg,
        emblemImg
      );
      elapsedTotal += 1 / fps;
      if (f % 4 === 0) {
        onProgress({
          pct: Math.min(98, Math.round((elapsedTotal / Math.max(1, totalSec)) * 100)),
          label: `Đang kết xuất Cảnh ${it.scene.number}: ${it.segment.headline}`,
        });
      }
      await new Promise((r) => setTimeout(r, frameIntervalMs));
    }
  }

  recorder.stop();
  const blob = await stoppedPromise;
  onProgress({ pct: 100, label: 'Hoàn tất! Video đã sẵn sàng tải về.' });

  const suffix = sceneId === 'all' ? 'toan-bo-8-canh' : sceneId;
  return {
    blob,
    filename: `thcs-tan-dinh-${suffix}-${width}x${height}.webm`,
  };
}
