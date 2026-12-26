import type { IncomingMessage, ServerResponse } from "http";

interface VercelRes extends ServerResponse {
  status: (code: number) => VercelRes;
  json: (data: unknown) => VercelRes;
}

export default function handler(_req: IncomingMessage, res: VercelRes) {
  return res.status(200).json({ videos: [] });
}
