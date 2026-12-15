import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";
import {
  FormValidationError,
  formText,
  protectPublicPost,
  validEmail,
  validPublicVideoUrl,
} from "@/lib/submission-security";

export const runtime = "nodejs";

// Hard server-side cap. The client compresses images before upload, so anything
// arriving much larger than this is rejected rather than ballooning storage.
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  const blocked = protectPublicPost(req, {
    key: "stories",
    limit: 5,
    windowMs: 60 * 60 * 1000,
    maxBytes: 10 * 1024 * 1024,
  });
  if (blocked) return blocked;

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

  let name: string;
  let email: string;
  let title: string;
  let story: string;
  let videoUrl: string;
  try {
    name = formText(form, "name", 100, "Name");
    email = formText(form, "email", 254, "Email");
    title = formText(form, "title", 160, "Title");
    story = formText(form, "story", 15000, "Story");
    videoUrl = formText(form, "videoUrl", 1000, "Video URL");
  } catch (err) {
    const error = err instanceof FormValidationError ? err.message : "Invalid form data.";
    return NextResponse.json({ ok: false, error }, { status: 400 });
  }
  const anonymous = form.get("anonymous") === "on" || form.get("anonymous") === "true";
  const consent = form.get("consent") === "on" || form.get("consent") === "true";
  // Author's choice to allow comments — defaults to true unless they opted out.
  const allowComments = form.get("allowComments") !== "false";
  const photo = form.get("photo");

  if (story.length < 50) {
    return NextResponse.json(
      { ok: false, error: "Please share a bit more of your story (at least 50 characters).", field: "story" },
      { status: 400 }
    );
  }
  if (!consent) {
    return NextResponse.json(
      { ok: false, error: "Please give permission to publish before submitting.", field: "consent" },
      { status: 400 }
    );
  }
  if (!validEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address.", field: "email" }, { status: 400 });
  }
  if (!validPublicVideoUrl(videoUrl)) {
    return NextResponse.json({ ok: false, error: "Video must be a YouTube, Vimeo, or uploaded testimony video.", field: "videoUrl" }, { status: 400 });
  }

  try {
    // Optional photo upload (already compressed client-side).
    let photoRef: { _type: "image"; asset: { _type: "reference"; _ref: string } } | undefined;
    if (photo && photo instanceof File && photo.size > 0) {
      if (!ALLOWED_IMAGE_TYPES.includes(photo.type)) {
        return NextResponse.json({ ok: false, error: "Photo must be a JPG, PNG, or WebP image.", field: "photo" }, { status: 400 });
      }
      if (photo.size > MAX_IMAGE_BYTES) {
        return NextResponse.json({ ok: false, error: "Photo is too large. Please use an image under 8 MB.", field: "photo" }, { status: 400 });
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
