import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";

export const runtime = "nodejs";

export async function POST(req: Request) {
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

  const name = ((form.get("name") as string) || "").trim();
  const email = ((form.get("email") as string) || "").trim();
  const body = ((form.get("body") as string) || "").trim();
  const postId = ((form.get("postId") as string) || "").trim();

  if (!name) {
    return NextResponse.json({ ok: false, error: "Please add your name." }, { status: 400 });
  }
  if (body.length < 2) {
    return NextResponse.json({ ok: false, error: "Please write a comment." }, { status: 400 });
  }
  if (!postId) {
    return NextResponse.json({ ok: false, error: "Missing post reference." }, { status: 400 });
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
