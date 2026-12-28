"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  const formId = useId();
  const reasonId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);
  const restoreFocusRef = useRef(false);

  useEffect(() => {
    if (open) reasonRef.current?.focus();
    else if (restoreFocusRef.current) {
      triggerRef.current?.focus();
      restoreFocusRef.current = false;
    }
  }, [open]);

  function closeForm() {
    restoreFocusRef.current = true;
    setOpen(false);
  }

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
      <span role="status" aria-live="polite" className="inline-flex items-center gap-1.5 text-xs text-foreground/75">
        <Check size={13} aria-hidden="true" className="text-rose" /> Reported — thank you
      </span>
    );
  }

  if (!open) {
    return (
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={
          compact
            ? "text-foreground/75 hover:text-rose-deep"
            : "inline-flex items-center gap-1.5 text-xs text-foreground/75 hover:text-rose-deep"
        }
        aria-label={`Report this ${targetType}`}
        aria-expanded="false"
        aria-controls={formId}
      >
        <Flag size={compact ? 13 : 13} />
        {!compact && "Report this story"}
      </button>
    );
  }

  return (
    <form id={formId} onSubmit={handleSubmit} aria-labelledby={`${formId}-heading`} className="mt-2 rounded-xl border border-border bg-card p-4 text-left shadow-sm">
      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      <p id={`${formId}-heading`} className="mb-2 text-sm font-medium text-plum">Report this {targetType} to the administrator</p>
      <label htmlFor={reasonId} className="mb-1.5 block text-xs font-medium text-plum">
        Reason <span className="text-foreground/75">(optional)</span>
      </label>
      <textarea
        ref={reasonRef}
        id={reasonId}
        name="reason"
        rows={3}
        maxLength={2000}
        placeholder="Reason (optional)"
        className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
      />
      {error && <p role="alert" className="mt-2 text-xs text-rose-deep">{error}</p>}
      <div className="mt-3 flex items-center gap-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-deep px-4 py-1.5 text-xs font-semibold text-white hover:bg-rose-darker disabled:opacity-60"
        >
          {status === "submitting" ? <><Loader2 size={13} className="animate-spin" /> Sending…</> : "Send report"}
        </button>
        <button
          type="button"
          onClick={closeForm}
          className="text-xs text-foreground/75 hover:text-foreground/80"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
