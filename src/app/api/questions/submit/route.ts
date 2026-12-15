import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";
import {
  FormValidationError,
  formText,
  protectPublicPost,
  validEmail,
} from "@/lib/submission-security";

export const runtime = "nodejs";

const CATEGORIES = ["faith", "family", "prayer", "bible", "general"];

export async function POST(req: Request) {
  const blocked = protectPublicPost(req, {
    key: "questions",
    limit: 10,
    windowMs: 60 * 60 * 1000,
    maxBytes: 32 * 1024,
  });
  if (blocked) return blocked;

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

  let question: string;
  let askedBy: string;
  let email: string;
  let categoryRaw: string;
  try {
    question = formText(form, "question", 3000, "Question");
    askedBy = formText(form, "askedBy", 100, "Name");
    email = formText(form, "email", 254, "Email");
    categoryRaw = formText(form, "category", 30, "Category");
  } catch (err) {
    const error = err instanceof FormValidationError ? err.message : "Invalid form data.";
    return NextResponse.json({ ok: false, error }, { status: 400 });
  }
  const category = CATEGORIES.includes(categoryRaw) ? categoryRaw : undefined;

  if (question.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share a bit more detail in your question.", field: "question" },
      { status: 400 }
    );
  }
  if (!validEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address.", field: "email" }, { status: 400 });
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
