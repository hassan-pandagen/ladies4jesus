"use client";

import { useState } from "react";
import { useFieldError } from "@/lib/use-field-error";
import { Loader2, CheckCircle2 } from "lucide-react";

export function CommentForm({ postId }: { postId: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const { fieldProps, showFieldError, clearFieldError } = useFieldError("comment-error");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    clearFieldError();
    setStatus("submitting");
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    data.set("postId", postId);
    try {
      const res = await fetch("/api/comments/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Something went wrong.");
        showFieldError(formEl, json.field);
        setStatus("error");
        return;
      }
      setStatus("success");
      formEl.reset();
    } catch {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-xl border border-blush bg-blush-tint p-5 text-sm text-plum">
        <CheckCircle2 size={20} aria-hidden="true" className="shrink-0 text-rose" />
        Thank you! Your comment has been submitted and will appear after it&apos;s reviewed.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
        Leave an encouraging word
      </h3>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="comment-name" className="mb-1.5 block text-sm font-medium text-plum">Your name</label>
          <input id="comment-name" name="name" {...fieldProps("name")} type="text" required maxLength={100} autoComplete="name" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20" />
        </div>
        <div>
          <label htmlFor="comment-email" className="mb-1.5 block text-sm font-medium text-plum">Email <span className="text-foreground/75">(private, optional)</span></label>
          <input id="comment-email" name="email" {...fieldProps("email")} type="email" maxLength={254} autoComplete="email" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20" />
        </div>
      </div>
      <div>
        <label htmlFor="comment-body" className="mb-1.5 block text-sm font-medium text-plum">Encouraging word</label>
        <textarea id="comment-body" name="body" {...fieldProps("body", "comment-help")} rows={4} required maxLength={2000} placeholder="Share a word of encouragement..." className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20" />
      </div>
      {error && <p id="comment-error" role="alert" className="text-sm text-rose-deep">{error}</p>}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-deep px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-darker disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Posting...
          </>
        ) : (
          "Post Comment"
        )}
      </button>
      <p id="comment-help" className="text-xs text-foreground/75">Comments are reviewed before they appear.</p>
    </form>
  );
}
