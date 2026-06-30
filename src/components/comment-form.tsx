"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

export function CommentForm({ postId }: { postId: string }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus("submitting");
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    data.set("postId", postId);
    try {
      const res = await fetch("/api/comments/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Something went wrong.");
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
      <div className="flex items-center gap-3 rounded-xl border border-blush bg-blush-tint p-5 text-sm text-plum">
        <CheckCircle2 size={20} className="shrink-0 text-rose" />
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
        <input
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
        />
        <input
          name="email"
          type="email"
          placeholder="Email (private, optional)"
          className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
        />
      </div>
      <textarea
        name="body"
        rows={4}
        required
        placeholder="Share a word of encouragement..."
        className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
      />
      {error && <p className="text-sm text-rose-deep">{error}</p>}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-deep disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Posting...
          </>
        ) : (
          "Post Comment"
        )}
      </button>
      <p className="text-xs text-foreground/50">Comments are reviewed before they appear.</p>
    </form>
  );
}
