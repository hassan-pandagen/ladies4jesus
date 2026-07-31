import { del, list } from "@vercel/blob";
import { NextResponse } from "next/server";
import { client } from "@/sanity/client";

export const runtime = "nodejs";

const VIDEO_PREFIX = "testimony-videos/";
const ORPHAN_AGE_MS = 24 * 60 * 60 * 1000;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Cleanup is not configured." }, { status: 503 });
  }
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const claimedUrls = new Set<string>(
      (await client.fetch<string[]>(
        `*[_type == "testimony" && defined(videoUrl)].videoUrl`
      )) ?? []
    );
    const cutoff = Date.now() - ORPHAN_AGE_MS;
    const orphanUrls: string[] = [];
    let cursor: string | undefined;

    do {
      const page = await list({ prefix: VIDEO_PREFIX, cursor, limit: 1000 });
      for (const blob of page.blobs) {
        if (!claimedUrls.has(blob.url) && blob.uploadedAt.getTime() < cutoff) {
          orphanUrls.push(blob.url);
        }
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);

    if (orphanUrls.length > 0) await del(orphanUrls);
    return NextResponse.json({ ok: true, deleted: orphanUrls.length });
  } catch (err) {
    console.error("Video orphan cleanup failed:", err);
    return NextResponse.json({ error: "Cleanup failed." }, { status: 500 });
  }
}
