import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";

export const runtime = "nodejs";

const CATEGORIES = ["faith", "family", "prayer", "bible", "general"];

export async function POST(req: Request) {
  if (!hasWriteToken()) {
    return NextResponse.json(
      { ok: false, error: "Question submissions are not configured yet. Please email admin@ladies4jesus.com." },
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

  const question = ((form.get("question") as string) || "").trim();
  const askedBy = ((form.get("askedBy") as string) || "").trim();
  const email = ((form.get("email") as string) || "").trim();
  const categoryRaw = ((form.get("category") as string) || "").trim();
  const category = CATEGORIES.includes(categoryRaw) ? categoryRaw : undefined;

  if (question.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share a bit more detail in your question." },
      { status: 400 }
    );
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  try {
    // Created without an answer, so it stays out of the public Q&A list until
    // an admin answers it in the Studio (the public query requires a non-empty answer).
    await writeClient.create({
      _type: "qa",
      question,
      askedBy: askedBy || undefined,
      email: email || undefined,
      category,
      featured: false,
      submittedAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to save question:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong submitting your question. Please try again." },
      { status: 500 }
    );
  }
}
