import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";

export const runtime = "nodejs";

// Hard server-side cap. The client compresses images before upload, so anything
// arriving much larger than this is rejected rather than ballooning storage.
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  if (!hasWriteToken()) {
    return NextResponse.json(
      { ok: false, error: "Submissions are not configured yet. Please email admin@ladies4jesus.com." },
      { status: 503 }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot — bots fill hidden fields; humans never see this one.
  if ((form.get("website") as string)?.trim()) {
    return NextResponse.json({ ok: true }); // silently accept + drop
  }

  const name = ((form.get("name") as string) || "").trim();
  const email = ((form.get("email") as string) || "").trim();
  const title = ((form.get("title") as string) || "").trim();
  const story = ((form.get("story") as string) || "").trim();
  const videoUrl = ((form.get("videoUrl") as string) || "").trim();
  const anonymous = form.get("anonymous") === "on" || form.get("anonymous") === "true";
  const consent = form.get("consent") === "on" || form.get("consent") === "true";
  // Author's choice to allow comments — defaults to true unless they opted out.
  const allowComments = form.get("allowComments") !== "false";
  const photo = form.get("photo");

  if (story.length < 50) {
    return NextResponse.json(
      { ok: false, error: "Please share a bit more of your story (at least 50 characters)." },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      { ok: false, error: "Please give permission to publish before submitting." },
      { status: 400 }
    );
  }
  if (videoUrl && !/^https?:\/\//i.test(videoUrl)) {
    return NextResponse.json({ ok: false, error: "Video link must be a valid URL." }, { status: 400 });
  }

  try {
    // Optional photo upload (already compressed client-side).
    let photoRef: { _type: "image"; asset: { _type: "reference"; _ref: string } } | undefined;
    if (photo && photo instanceof File && photo.size > 0) {
      if (!ALLOWED_IMAGE_TYPES.includes(photo.type)) {
        return NextResponse.json({ ok: false, error: "Photo must be a JPG, PNG, or WebP image." }, { status: 400 });
      }
      if (photo.size > MAX_IMAGE_BYTES) {
        return NextResponse.json({ ok: false, error: "Photo is too large. Please use an image under 8 MB." }, { status: 400 });
      }
      const buffer = Buffer.from(await photo.arrayBuffer());
      const asset = await writeClient.assets.upload("image", buffer, {
        filename: photo.name || "testimony-photo",
        contentType: photo.type,
      });
      photoRef = { _type: "image", asset: { _type: "reference", _ref: asset._id } };
    }

    await writeClient.create({
      _type: "testimony",
      name: name || "Anonymous",
      displayName: anonymous ? "Anonymous" : name || "Anonymous",
      email: email || undefined,
      title: title || undefined,
      story,
      videoUrl: videoUrl || undefined,
      photo: photoRef,
      allowComments,
      status: "pending",
      featured: false,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to save testimony submission:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong saving your story. Please try again." },
      { status: 500 }
    );
  }
}
