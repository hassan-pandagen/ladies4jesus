import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";

export const runtime = "nodejs";

export async function POST(req: Request) {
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

  const name = ((form.get("name") as string) || "").trim();
  const email = ((form.get("email") as string) || "").trim();
  const subject = ((form.get("subject") as string) || "").trim();
  const body = ((form.get("message") as string) || "").trim();

  if (body.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Please write a little more so we can help." },
      { status: 400 }
    );
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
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
