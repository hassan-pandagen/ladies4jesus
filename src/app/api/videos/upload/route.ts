import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

export const runtime = "nodejs";

// Testimony videos are phone clips, not movies — this keeps storage and
// moderation load sane. The client also enforces a duration cap before
// upload starts (see story-submit-form.tsx).
const MAX_VIDEO_BYTES = 120 * 1024 * 1024; // 120 MB
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"];

export async function POST(req: Request) {
  const body = (await req.json()) as HandleUploadBody;

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        void pathname;
        void clientPayload;
        return {
          allowedContentTypes: ALLOWED_VIDEO_TYPES,
          maximumSizeInBytes: MAX_VIDEO_BYTES,
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ purpose: "testimony-video" }),
        };
      },
      onUploadCompleted: async () => {
        // No server-side action needed — the client attaches the resulting
        // blob URL to the story submission, which is created as "pending".
      },
    });
    return NextResponse.json(jsonResponse);
  } catch (err) {
    console.error("Video upload token error:", err);
    return NextResponse.json(
      { error: (err as Error).message || "Video upload failed." },
      { status: 400 }
    );
  }
}
