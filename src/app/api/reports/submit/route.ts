import { NextResponse } from "next/server";
import { writeClient, hasWriteToken } from "@/sanity/serverClient";

export const runtime = "nodejs";

export async function POST(req: Request) {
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

  const targetType = ((form.get("targetType") as string) || "").trim() === "comment" ? "comment" : "story";
  const storyId = ((form.get("storyId") as string) || "").trim();
  const targetLabel = ((form.get("targetLabel") as string) || "").trim().slice(0, 200);
  const reason = ((form.get("reason") as string) || "").trim().slice(0, 2000);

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
