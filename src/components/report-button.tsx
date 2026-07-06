"use client";

import { useState } from "react";
import { Flag, Loader2, Check } from "lucide-react";

type ReportButtonProps = {
  targetType: "story" | "comment";
  storyId: string;
  targetLabel: string;
  /** Compact icon-only trigger (used on comments). */
  compact?: boolean;
};

export function ReportButton({ targetType, storyId, targetLabel, compact = false }: ReportButtonProps) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);
    const data = new FormData(e.currentTarget);
    data.set("targetType", targetType);
    data.set("storyId", storyId);
    data.set("targetLabel", targetLabel);
    try {
      const res = await fetch("/api/reports/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-foreground/50">
        <Check size={13} className="text-rose" /> Reported — thank you
      </span>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          compact
            ? "text-foreground/30 hover:text-rose-deep"
            : "inline-flex items-center gap-1.5 text-xs text-foreground/50 hover:text-rose-deep"
        }
        aria-label="Report this"
      >
        <Flag size={compact ? 13 : 13} />
        {!compact && "Report this story"}
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 rounded-xl border border-border bg-card p-4 text-left shadow-sm">
      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      <p className="mb-2 text-sm font-medium text-plum">Report this {targetType} to the administrator</p>
      <textarea
        name="reason"
        rows={3}
        placeholder="Reason (optional)"
        className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
      />
      {error && <p className="mt-2 text-xs text-rose-deep">{error}</p>}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose px-4 py-1.5 text-xs font-semibold text-white hover:bg-rose-deep disabled:opacity-60"
        >
          {status === "submitting" ? <><Loader2 size={13} className="animate-spin" /> Sending…</> : "Send report"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs text-foreground/50 hover:text-foreground/80"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
