import { GoogleGenAI } from "@google/genai";
import type { IncomingMessage, ServerResponse } from "http";

interface VercelReq extends IncomingMessage {
  method?: string;
  body?: unknown;
}

interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (data: unknown) => VercelRes;
  send: (body: Buffer | string) => VercelRes;
}

const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    timeout: 55_000,
    headers: { "User-Agent": "aistudio-build" },
  },
});

function sanitizeNarrationText(raw: string): string {
  return raw
    .replace(/Trường\s+THCS\s+Tân\s+Dĩnh/gi, "Trường trung học cơ sở Tân Dĩnh")
    .replace(/\bTHCS\b/gi, "trung học cơ sở")
    .replace(/\bTHPT\b/gi, "trung học phổ thông")
    .replace(/\bTP\.\s*/gi, "thành phố ")
    .replace(/\bUBND\b/gi, "Ủy ban nhân dân")
    .replace(/\bSGDĐT\b/gi, "Sở Giáo dục và Đào tạo")
    .replace(/\bGD&ĐT\b/gi, "Giáo dục và Đào tạo")
    .replace(/\bHSSV\b/gi, "học sinh sinh viên")
    .replace(/\bGDCT\b/gi, "Giáo dục chính trị")
    .replace(/\bCA\b/g, "Công an")
    .replace(/\bPTV\b/gi, "phát thanh viên")
    .replace(/\bMC\b/gi, "người dẫn chương trình")
    .replace(/(?:ngày\s+)?01\/01\/2025/gi, "ngày mùng một tháng một năm hai nghìn không trăm hai mươi lăm")
    .replace(/(?:ngày\s+)?01\/7\/2026/gi, "ngày mùng một tháng bảy năm hai nghìn không trăm hai mươi sáu")
    .replace(/(?:ngày\s+)?28\/12\/2026/gi, "ngày hai mươi tám tháng mười hai năm hai nghìn không trăm hai mươi sáu")
    .replace(/115/g, "một một năm")
    .replace(/113/g, "một một ba")
    .replace(/111/g, "một một một")
    .replace(/[—–]+/g, ", ")
    .replace(/[·•]+/g, ", ")
    .replace(/[“”"]/g, "")
    .replace(/\.{2,}/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeWavBuffer(wavBuffer: Buffer): Buffer {
  if (wavBuffer.length < 46) return wavBuffer;
  if (wavBuffer.toString("ascii", 0, 4) !== "RIFF" || wavBuffer.toString("ascii", 8, 12) !== "WAVE") {
    return wavBuffer;
  }

  let dataOffset = 44;
  let dataSize = wavBuffer.length - 44;
  let sampleRate = 24000;
  let offset = 12;
  while (offset + 8 <= wavBuffer.length) {
    const chunkId = wavBuffer.toString("ascii", offset, offset + 4);
    const chunkSize = wavBuffer.readUInt32LE(offset + 4);
    if (chunkId === "fmt " && chunkSize >= 12 && offset + 16 <= wavBuffer.length) {
      sampleRate = wavBuffer.readUInt32LE(offset + 12) || 24000;
    } else if (chunkId === "data") {
      dataOffset = offset + 8;
      dataSize = Math.min(chunkSize, wavBuffer.length - dataOffset);
      break;
    }
    offset += 8 + chunkSize + (chunkSize & 1);
  }

  if (dataSize < 4 || dataOffset + dataSize > wavBuffer.length) return wavBuffer;

  const sampleCount = Math.floor(dataSize / 2);
  let sum = 0;
  for (let i = 0; i < sampleCount; i++) {
    sum += wavBuffer.readInt16LE(dataOffset + i * 2);
  }
  const dcOffset = sum / sampleCount;

  let maxAbs = 0;
  for (let i = 0; i < sampleCount; i++) {
    const centered = Math.abs(wavBuffer.readInt16LE(dataOffset + i * 2) - dcOffset);
    if (centered > maxAbs) maxAbs = centered;
  }

  if (maxAbs < 200) return wavBuffer;
  const peakNorm = maxAbs / 32767;
  let gain = 1.0;
  if (peakNorm > 0.90) {
    gain = 0.86 / peakNorm;
  } else if (peakNorm < 0.55) {
    gain = Math.min(1.35, 0.80 / peakNorm);
  }

  const fadeInSamples = Math.min(sampleCount >> 2, Math.floor(sampleRate * 0.006));
  const fadeOutSamples = Math.min(sampleCount >> 2, Math.floor(sampleRate * 0.008));

  const out = Buffer.from(wavBuffer);
  for (let i = 0; i < sampleCount; i++) {
    const pos = dataOffset + i * 2;
    let val = (out.readInt16LE(pos) - dcOffset) * gain;
    if (i < fadeInSamples) {
      val *= i / Math.max(1, fadeInSamples);
    } else if (i >= sampleCount - fadeOutSamples) {
      val *= (sampleCount - 1 - i) / Math.max(1, fadeOutSamples);
    }
    const scaled = Math.max(-32767, Math.min(32767, Math.round(val)));
    out.writeInt16LE(scaled, pos);
  }
  return out;
}

async function readJsonBody(req: VercelReq): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === "object") {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === "string") {
    return JSON.parse(req.body || "{}");
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(403).json({
        code: "API_KEY_INVALID",
        error: "Chưa cấu hình GEMINI_API_KEY trên Vercel Environment Variables.",
      });
    }

    const body = await readJsonBody(req);
    const lines = body?.lines;
    if (!Array.isArray(lines) || lines.length === 0) {
      return res.status(400).json({ error: "Thiếu nội dung lời đọc (lines)." });
    }

    const combinedText = lines
      .slice(0, 8)
      .map((l: { text?: string }) => sanitizeNarrationText(String(l?.text || "")))
      .filter((t: string) => t.length > 0)
      .join(" ")
      .slice(0, 2400);

    if (!combinedText) {
      return res.status(400).json({ error: "Lời đọc trống." });
    }

    const broadcasterStyle =
      "Middle-aged Vietnamese male national radio and television news anchor from Hanoi (age 40 to 48, authentic standard Northern Hanoi accent). Crisp condenser studio broadcast tone: crystal-clear, loud, resonant, bright, lively and punchy articulation (trong, to, rõ, giòn, nẩy, tròn vành rõ chữ). Warm, confident, dignified delivery suitable for middle school students with crisp natural pauses. Zero vocal fry, zero huskiness, zero raspiness, zero breathiness, zero sibilance hiss, zero static, zero distortion.";

    const requestPayload = {
      model: "gemini-3.8-flash-lite-tts",
      input: [
        {
          type: "text" as const,
          text: combinedText,
          annotations: [
            {
              type: "speech_metadata" as const,
              style: broadcasterStyle,
            },
          ],
        },
      ],
      response_format: { type: "audio" as const },
      generation_config: {
        speech_config: [
          {
            language: "vi-VN",
            voice: "Fenrir",
          },
        ],
      },
    };

    let interaction;
    try {
      interaction = await audioAi.interactions.create(requestPayload);
    } catch (firstErr) {
      const firstRaw = firstErr instanceof Error ? firstErr.message : String(firstErr);
      if (/RESOURCE_EXHAUSTED|429|quota|API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(firstRaw)) {
        throw firstErr;
      }
      interaction = await audioAi.interactions.create({
        ...requestPayload,
        model: "gemini-3.8-flash-tts",
      });
    }

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return res.status(502).json({
        error: `Không tạo được âm thanh giọng đọc (status: ${interaction.status || "unknown"}).`,
      });
    }

    const cleanWav = normalizeWavBuffer(Buffer.from(audio.data, "base64"));
    res.setHeader("Content-Type", audio.mime_type || "audio/wav");
    res.setHeader("Content-Length", String(cleanWav.length));
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(cleanWav);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const status = /RESOURCE_EXHAUSTED|429|quota/i.test(message)
      ? 429
      : /API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(message)
      ? 403
      : 500;
    console.error("[vercel /api/tts] error:", status, message.slice(0, 220));
    return res.status(status).json({
      code: status === 429 ? "RESOURCE_EXHAUSTED" : status === 403 ? "API_KEY_INVALID" : undefined,
      error:
        status === 429
          ? "Khóa API giọng đọc AI tạm thời hết hạn mức (429). Ứng dụng sẽ tự động chuyển sang giọng đọc Tiếng Việt của trình duyệt."
          : message.slice(0, 400),
    });
  }
}
