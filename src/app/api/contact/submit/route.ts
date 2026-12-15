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
    key: "contact",
    limit: 10,
    windowMs: 60 * 60 * 1000,
    maxBytes: 64 * 1024,
  });
  if (blocked) return blocked;

  if (!hasWriteToken()) {
    return NextResponse.json(
      { ok: false, error: "Messaging is not configured yet. Please email admin@ladies4jesus.com." },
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
  let subject: string;
  let body: string;
  try {
    name = formText(form, "name", 100, "Name");
    email = formText(form, "email", 254, "Email");
    subject = formText(form, "subject", 100, "Subject");
    body = formText(form, "message", 5000, "Message");
  } catch (err) {
    const error = err instanceof FormValidationError ? err.message : "Invalid form data.";
    return NextResponse.json({ ok: false, error }, { status: 400 });
  }

  if (body.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Please write a little more so we can help.", field: "message" },
      { status: 400 }
    );
  }
  if (!validEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address.", field: "email" }, { status: 400 });
  }

  try {
    await writeClient.create({
      _type: "message",
      name: name || undefined,
      email: email || undefined,
      subject: subject || undefined,
      body,
      status: "new",
      submittedAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to save contact message:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your message. Please try again." },
      { status: 500 }
    );
  }
}
