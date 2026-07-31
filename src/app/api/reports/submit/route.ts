import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";
import {
  FormValidationError,
  formText,
  protectPublicPost,
} from "@/lib/submission-security";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const blocked = protectPublicPost(req, {
    key: "reports",
    limit: 20,
    windowMs: 60 * 60 * 1000,
    maxBytes: 16 * 1024,
  });
  if (blocked) return blocked;

  if (!hasWriteToken()) {
    return NextResponse.json(
      { ok: false, error: "Reporting is not configured yet. Please email reportpost@ladies4jesus.com." },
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

  let targetTypeRaw: string;
  let storyId: string;
  let targetLabel: string;
  let reason: string;
  try {
    targetTypeRaw = formText(form, "targetType", 20, "Target type");
    storyId = formText(form, "storyId", 200, "Story reference");
    targetLabel = formText(form, "targetLabel", 200, "Target label");
    reason = formText(form, "reason", 2000, "Reason");
  } catch (err) {
    const error = err instanceof FormValidationError ? err.message : "Invalid form data.";
    return NextResponse.json({ ok: false, error }, { status: 400 });
  }
  const targetType = targetTypeRaw === "comment" ? "comment" : "story";

  if (!storyId) {
    return NextResponse.json({ ok: false, error: "Missing reference." }, { status: 400 });
  }

  try {
    await writeClient.create({
      _type: "report",
      targetType,
      targetLabel: targetLabel || (targetType === "comment" ? "A comment" : "A story"),
      reason: reason || undefined,
      story: { _type: "reference", _ref: storyId, _weak: true },
      status: "new",
      submittedAt: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to save report:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
