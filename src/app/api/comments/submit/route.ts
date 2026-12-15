import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";
import {
  FormValidationError,
  formText,
  protectPublicPost,
  validEmail,
} from "@/lib/submission-security";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const blocked = protectPublicPost(req, {
    key: "comments",
    limit: 20,
    windowMs: 60 * 60 * 1000,
    maxBytes: 32 * 1024,
  });
  if (blocked) return blocked;

  if (!hasWriteToken()) {
    return NextResponse.json(
      { ok: false, error: "Comments are not configured yet." },
      { status: 503 }
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot
  if ((form.get("website") as string)?.trim()) {
    return NextResponse.json({ ok: true });
  }

  let name: string;
  let email: string;
  let body: string;
  let postId: string;
  try {
    name = formText(form, "name", 100, "Name");
    email = formText(form, "email", 254, "Email");
    body = formText(form, "body", 2000, "Comment");
    postId = formText(form, "postId", 200, "Post reference");
  } catch (err) {
    const error = err instanceof FormValidationError ? err.message : "Invalid form data.";
    return NextResponse.json({ ok: false, error }, { status: 400 });
  }

  if (!name) {
    return NextResponse.json({ ok: false, error: "Please add your name.", field: "name" }, { status: 400 });
  }
  if (body.length < 2) {
    return NextResponse.json({ ok: false, error: "Please write a comment.", field: "body" }, { status: 400 });
  }
  if (!postId) {
    return NextResponse.json({ ok: false, error: "Missing post reference." }, { status: 400 });
  }
  if (!validEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address.", field: "email" }, { status: 400 });
  }

  try {
    // Confirm the target story exists and still allows comments.
    const post = await writeClient.fetch(
      `*[_id == $postId && _type == "testimony"][0]{ _id, allowComments, status }`,
      { postId }
    );
    if (!post || post.status !== "approved" || post.allowComments === false) {
      return NextResponse.json({ ok: false, error: "Comments are closed for this story." }, { status: 403 });
    }

    await writeClient.create({
      _type: "comment",
      name,
      email: email || undefined,
      body,
      post: { _type: "reference", _ref: postId },
      status: "pending",
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to save comment:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
