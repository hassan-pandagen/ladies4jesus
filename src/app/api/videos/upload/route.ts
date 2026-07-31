import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { protectPublicPost } from "@/lib/submission-security";

export const runtime = "nodejs";

// Testimony videos are phone clips, not movies — this keeps storage and
// moderation load sane. The client also enforces a duration cap before
// upload starts (see story-submit-form.tsx).
const MAX_VIDEO_BYTES = 120 * 1024 * 1024; // 120 MB
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm", "video/x-m4v"];

export async function POST(req: Request) {
  let body: HandleUploadBody;
  try {
    body = (await req.json()) as HandleUploadBody;
  } catch {
    return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  }

  // Vercel also calls this route after an upload completes. Only rate-limit
  // browser requests that mint a new upload token, not Vercel's callbacks.
  if (body.type === "blob.generate-client-token") {
    const blocked = protectPublicPost(req, {
      key: "video-upload",
      limit: 3,
      windowMs: 60 * 60 * 1000,
      maxBytes: 64 * 1024,
    });
    if (blocked) return blocked;
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        void clientPayload;
        if (!pathname.startsWith("testimony-videos/")) {
          throw new Error("Invalid upload path.");
        }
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
