import express from "express";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.use(express.json({ limit: "25mb" }));

// Dedicated directory for server-generated MP4 videos (persisted during runtime)
const GENERATED_VIDEO_DIR = path.resolve("/tmp/tan_dinh_videos");
fs.mkdirSync(GENERATED_VIDEO_DIR, { recursive: true });

// Shared v1beta client for Omni Flash video generation (requires v1beta + high timeout)
const mediaBetaAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    timeout: 300_000,
    headers: { "User-Agent": "aistudio-build" },
  },
});

// Shared v1beta client for Gemini 3.8 TTS (requires v1beta)
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    timeout: 120_000,
    headers: { "User-Agent": "aistudio-build" },
  },
});

interface StoredVideoMeta {
  id: string;
  sceneId: string;
  title: string;
  prompt: string;
  aspectRatio: "16:9" | "9:16";
  duration: string;
  resolution: string;
  interactionId?: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
  url: string;
}

const videoRegistry = new Map<string, StoredVideoMeta>();

const SAFE_REFERENCE_IMAGES: Record<string, { file: string; mimeType: string }> = {
  gate: {
    file: path.resolve(process.cwd(), "public/assets/aistudio/Gemini_Generated_Image__df595e93.png"),
    mimeType: "image/png",
  },
  emblem: {
    file: path.resolve(
      process.cwd(),
      "public/assets/aistudio/1798088853018_1793956406614138047_1778058256498480630_84301a0ef941e297e837ceb2d32a1b93_05f92618.jpg"
    ),
    mimeType: "image/jpeg",
  },
};

function sanitizeErrorMessage(err: unknown): { status: number; message: string; code?: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const maybeStatus =
    typeof err === "object" && err !== null && "status" in err
      ? Number((err as { status?: number }).status)
      : 500;

  if (/RESOURCE_EXHAUSTED|429|quota/i.test(raw)) {
    return {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
      message:
        "Khóa API hiện tại đã hết hạn mức hoặc cần nâng cấp gói trả phí để dùng model tạo video gemini-omni-1.2-flash.",
    };
  }
  if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(raw)) {
    return {
      status: 403,
      code: "API_KEY_INVALID",
      message:
        "Khóa API chưa được cấu hình hoặc không đủ quyền truy cập. Vui lòng kiểm tra mục Settings > Secrets.",
    };
  }
  if (/NOT_FOUND|404/i.test(raw)) {
    return {
      status: 404,
      code: "NOT_FOUND",
      message: "Không tìm thấy endpoint/model tương ứng trên v1beta. Chi tiết: " + raw.slice(0, 220),
    };
  }
  return {
    status: maybeStatus >= 400 && maybeStatus < 600 ? maybeStatus : 500,
    message: raw.slice(0, 400) || "Đã xảy ra lỗi khi gọi dịch vụ Gemini.",
  };
}

// Health check (exposes only boolean availability, never secrets)
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    videoModel: "gemini-omni-1.2-flash",
    ttsModel: "gemini-3.8-flash-tts",
  });
});

// List all generated videos from the current server runtime
app.get("/api/video/list", (_req, res) => {
  const items = Array.from(videoRegistry.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json({ videos: items });
});

// Serve generated MP4 with HTTP Range support for smooth video scrubbing
app.get("/api/video/file/:id", (req, res) => {
  const rawId = String(req.params.id || "");
  if (!/^[a-f0-9-]{8,64}$/i.test(rawId)) {
    res.status(400).json({ error: "Invalid video id" });
    return;
  }
  const meta = videoRegistry.get(rawId);
  const filePath = path.join(GENERATED_VIDEO_DIR, `${rawId}.mp4`);
  if (!meta || !fs.existsSync(filePath)) {
    res.status(404).json({ error: "Video not found" });
    return;
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const range = req.headers.range;

  res.setHeader("Content-Type", meta.mimeType || "video/mp4");
  res.setHeader("Accept-Ranges", "bytes");

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    if (Number.isNaN(start) || Number.isNaN(end) || start >= fileSize || end >= fileSize) {
      res.status(416).setHeader("Content-Range", `bytes */${fileSize}`).end();
      return;
    }
    const chunkSize = end - start + 1;
    res.status(206);
    res.setHeader("Content-Range", `bytes ${start}-${end}/${fileSize}`);
    res.setHeader("Content-Length", chunkSize);
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.setHeader("Content-Length", fileSize);
    fs.createReadStream(filePath).pipe(res);
  }
});

// Delete a generated video
app.delete("/api/video/:id", (req, res) => {
  const rawId = String(req.params.id || "");
  if (!/^[a-f0-9-]{8,64}$/i.test(rawId)) {
    res.status(400).json({ error: "Invalid video id" });
    return;
  }
  const filePath = path.join(GENERATED_VIDEO_DIR, `${rawId}.mp4`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
  videoRegistry.delete(rawId);
  res.json({ ok: true });
});

// Generate or extend video with gemini-omni-1.2-flash via Interactions API (v1beta)
app.post("/api/video/generate", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        code: "API_KEY_INVALID",
        error: "Chưa có GEMINI_API_KEY trên máy chủ. Vui lòng chọn khóa API trong mục Settings > Secrets.",
      });
      return;
    }

    const {
      sceneId = "scene-1",
      title = "Phân cảnh tuyên truyền THCS Tân Dĩnh",
      prompt,
      aspectRatio = "16:9",
      duration = "10s",
      resolution = "1080p",
      referenceKey,
      previousInteractionId,
    } = req.body ?? {};

    if (!prompt || typeof prompt !== "string" || prompt.trim().length < 5) {
      res.status(400).json({ error: "Vui lòng nhập mô tả hình ảnh video rõ ràng." });
      return;
    }

    const validAspectRatio: "16:9" | "9:16" = aspectRatio === "9:16" ? "9:16" : "16:9";
    const allowedResolutions = ["360p", "720p", "1080p", "4k"];
    const validResolution = allowedResolutions.includes(resolution) ? resolution : "1080p";
    const durNum = Math.max(3, Math.min(15, parseInt(String(duration).replace(/s$/i, ""), 10) || 10));
    const validDuration = `${previousInteractionId ? Math.min(durNum, 10) : durNum}s`;

    let inputPayload:
      | string
      | Array<
          | { type: "text"; text: string }
          | { type: "image"; mime_type: string; data: string }
        > = prompt.trim();

    if (!previousInteractionId && referenceKey && typeof referenceKey === "string") {
      const refAsset = SAFE_REFERENCE_IMAGES[referenceKey];
      if (refAsset && fs.existsSync(refAsset.file)) {
        const base64Data = fs.readFileSync(refAsset.file).toString("base64");
        inputPayload = [
          {
            type: "image",
            mime_type: refAsset.mimeType,
            data: base64Data,
          },
          {
            type: "text",
            text: prompt.trim(),
          },
        ];
      }
    }

    const rawInteraction = await mediaBetaAi.interactions.create(
      {
        model: "gemini-omni-1.2-flash",
        input: inputPayload,
        background: false,
        store: true,
        stream: false,
        response_format: {
          type: "video",
          aspect_ratio: validAspectRatio,
          duration: validDuration,
          resolution: validResolution,
        },
        ...(previousInteractionId && typeof previousInteractionId === "string"
          ? { previous_interaction_id: previousInteractionId }
          : {}),
      } as unknown as Parameters<typeof mediaBetaAi.interactions.create>[0] & { stream: false },
      { timeout: 300_000 }
    );

    const interaction = rawInteraction as {
      id?: string;
      status?: string;
      output_video?: { data?: string; uri?: string; mime_type?: string };
      steps?: Array<{
        type?: string;
        content?: Array<{ type?: string; data?: string; mime_type?: string }>;
      }>;
    };

    const videoPart = interaction.output_video;
    let videoBuffer: Buffer | null = null;
    let mimeType = "video/mp4";

    if (videoPart?.data) {
      videoBuffer = Buffer.from(videoPart.data, "base64");
      mimeType = videoPart.mime_type || "video/mp4";
    } else if (videoPart?.uri) {
      const downloadResp = await fetch(videoPart.uri);
      if (!downloadResp.ok) {
        throw new Error(`Không thể tải tệp video từ URI (${downloadResp.status}).`);
      }
      const arr = await downloadResp.arrayBuffer();
      videoBuffer = Buffer.from(arr);
      mimeType = videoPart.mime_type || downloadResp.headers.get("content-type") || "video/mp4";
    } else {
      // Fallback: inspect steps array for video content
      for (const step of interaction.steps ?? []) {
        if (step.type === "model_output") {
          for (const block of step.content ?? []) {
            if (block.type === "video" && "data" in block && block.data) {
              videoBuffer = Buffer.from(String(block.data), "base64");
              mimeType = ("mime_type" in block && block.mime_type) || "video/mp4";
              break;
            }
          }
        }
        if (videoBuffer) break;
      }
    }

    if (!videoBuffer || videoBuffer.length === 0) {
      res.status(502).json({
        error: `Model không trả về dữ liệu video (status: ${interaction.status || "unknown"}).`,
      });
      return;
    }

    const id = crypto.randomUUID();
    const outPath = path.join(GENERATED_VIDEO_DIR, `${id}.mp4`);
    fs.writeFileSync(outPath, videoBuffer);

    const meta: StoredVideoMeta = {
      id,
      sceneId: String(sceneId),
      title: String(title),
      prompt: prompt.trim(),
      aspectRatio: validAspectRatio,
      duration: validDuration,
      resolution: validResolution,
      interactionId: interaction.id,
      mimeType,
      sizeBytes: videoBuffer.length,
      createdAt: new Date().toISOString(),
      url: `/api/video/file/${id}`,
    };

    videoRegistry.set(id, meta);
    res.json({ video: meta });
  } catch (err) {
    const info = sanitizeErrorMessage(err);
    console.error("[/api/video/generate] error:", err);
    res.status(info.status).json({ error: info.message, code: info.code });
  }
});

// Synthesize natural Vietnamese MC voiceover (single or dual-speaker screenplay) via gemini-3.8-flash-tts
app.post("/api/tts", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(403).json({
        code: "API_KEY_INVALID",
        error: "Chưa có GEMINI_API_KEY trên máy chủ.",
      });
      return;
    }

    const { lines } = req.body ?? {};
    if (!Array.isArray(lines) || lines.length === 0) {
      res.status(400).json({ error: "Thiếu nội dung lời đọc (lines)." });
      return;
    }

    const sanitizedLines = lines
      .slice(0, 8)
      .map((l: { speaker?: string; text?: string }) => ({
        speaker: l.speaker === "MC_NAM" ? "MC_NAM" : "MC_NU",
        text: String(l.text || "").trim().slice(0, 1200),
      }))
      .filter((l: { text: string }) => l.text.length > 0);

    if (sanitizedLines.length === 0) {
      res.status(400).json({ error: "Lời đọc trống." });
      return;
    }

    const uniqueSpeakers = new Set(sanitizedLines.map((l) => l.speaker));

    let interaction;
    if (uniqueSpeakers.size > 1) {
      interaction = await audioAi.interactions.create({
        model: "gemini-3.8-flash-tts",
        input: sanitizedLines.map((line) => ({
          type: "text" as const,
          text: `${line.speaker === "MC_NAM" ? "Minh" : "Lan"}: ${line.text}`,
          annotations: [
            {
              type: "speech_metadata" as const,
              speaker: line.speaker === "MC_NAM" ? "Minh" : "Lan",
              style:
                line.speaker === "MC_NAM"
                  ? "Warm, encouraging, clear Vietnamese middle-school male host voice, natural Northern Vietnamese pronunciation, energetic and positive"
                  : "Bright, friendly, articulate Vietnamese middle-school female host voice, natural Northern Vietnamese pronunciation, clear and inspiring",
            },
          ],
        })),
        response_format: { type: "audio" },
        generation_config: {
          speech_config: {
            speakers: [
              { speaker: "Minh", voice: "Puck" },
              { speaker: "Lan", voice: "Kore" },
            ],
          },
        },
      });
    } else {
      const onlySpeaker = sanitizedLines[0].speaker;
      const combined = sanitizedLines.map((l) => l.text).join(" ");
      interaction = await audioAi.interactions.create({
        model: "gemini-3.8-flash-lite-tts",
        input: [
          {
            type: "text" as const,
            text: combined,
            annotations: [
              {
                type: "speech_metadata" as const,
                style:
                  onlySpeaker === "MC_NAM"
                    ? "Clear, warm, upbeat Vietnamese male student narrator, natural Northern accent"
                    : "Clear, bright, friendly Vietnamese female student narrator, natural Northern accent",
              },
            ],
          },
        ],
        response_format: { type: "audio" },
        generation_config: {
          speech_config: [
            {
              language: "vi-VN",
              voice: onlySpeaker === "MC_NAM" ? "Puck" : "Kore",
            },
          ],
        },
      });
    }

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({
        error: `Không tạo được âm thanh giọng đọc (status: ${interaction.status || "unknown"}).`,
      });
      return;
    }

    const wavBuffer = Buffer.from(audio.data, "base64");
    res.setHeader("Content-Type", audio.mime_type || "audio/wav");
    res.setHeader("Content-Length", wavBuffer.length);
    res.send(wavBuffer);
  } catch (err) {
    const info = sanitizeErrorMessage(err);
    console.error("[/api/tts] error:", err);
    res.status(info.status).json({ error: info.message, code: info.code });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`THCS Tân Dĩnh Clip Studio listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
