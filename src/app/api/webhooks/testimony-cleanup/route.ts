import { NextResponse } from "next/server";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { del } from "@vercel/blob";
import { writeClient } from "@/sanity/serverClient";
import { isUploadedVideoUrl } from "@/lib/video";

export const runtime = "nodejs";

// Payload shape produced by the Sanity webhook's GROQ projection — see the
// setup instructions in README/ROADMAP for the exact projection to configure
// in the Studio (Settings → API → Webhooks).
type WebhookPayload = {
  op: "create" | "update" | "delete";
  _id?: string;
  status?: string;
  videoUrl?: string | null; // before() value — used for deletes
  newVideoUrl?: string | null; // after() value — used for rejections
};

/**
 * Keeps Vercel Blob storage clean: when a video testimony is rejected or the
 * document itself is deleted, the underlying video file is removed too — so
 * a rejected (possibly inappropriate) video's file stops being publicly
 * reachable by its direct URL, and storage doesn't grow with content nobody
 * approved. Once a video is deleted this way it cannot be recovered by
 * flipping the status back — Toy would need the submitter to resend it.
 */
export async function POST(req: Request) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("SANITY_WEBHOOK_SECRET is not set — refusing webhook request.");
    return NextResponse.json({ error: "Not configured." }, { status: 500 });
  }

  const body = await req.text();
  const signature = req.headers.get(SIGNATURE_HEADER_NAME);

  if (!signature || !(await isValidSignature(body, signature, secret))) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let payload: WebhookPayload;
  try {
    payload = JSON.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  try {
    if (payload.op === "delete" && payload.videoUrl && isUploadedVideoUrl(payload.videoUrl)) {
      await del(payload.videoUrl);
    }

    if (payload.op === "update" && payload.status === "rejected" && payload.newVideoUrl && isUploadedVideoUrl(payload.newVideoUrl)) {
      // Delete the file first. Only clear the field on the document once the
      // file is actually gone — if the delete fails, leave videoUrl in place
      // so it stays visible (rather than silently pretending it's cleaned up
      // while the file may still be live), and return an error so Sanity
      // retries the webhook.
      await del(payload.newVideoUrl);
      if (payload._id) {
        await writeClient.patch(payload._id).unset(["videoUrl"]).commit();
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Testimony cleanup webhook error:", err);
    return NextResponse.json({ error: "Cleanup failed." }, { status: 500 });
  }
}
