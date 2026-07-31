"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, HelpCircle } from "lucide-react";

const categories = [
  { value: "faith", label: "Faith & Salvation" },
  { value: "family", label: "Marriage & Family" },
  { value: "prayer", label: "Prayer" },
  { value: "bible", label: "Bible Study" },
  { value: "general", label: "General" },
];

export function QuestionForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus("submitting");
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    try {
      const res = await fetch("/api/questions/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      formEl.reset();
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="mx-auto max-w-2xl rounded-2xl border border-blush bg-blush-tint p-10 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-rose" size={44} />
        <h3 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
          Question received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-foreground/75 leading-relaxed">
          Thank you for your question. It will be reviewed and answered, and may appear on this page to encourage others.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-rose px-6 py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose hover:text-white"
        >
          Ask another question
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-sm">
      <h3 className="flex items-center gap-2 text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
        <HelpCircle size={22} className="text-rose" /> Ask a question
      </h3>
      <p className="mt-2 text-sm text-foreground/70">
        No question is too small. Ask honestly — your name and email stay private.
      </p>
      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <div>
          <label htmlFor="question" className="mb-1.5 block text-sm font-medium text-plum">
            Your Question <span className="text-rose">*</span>
          </label>
          <textarea
            id="question"
            name="question"
            rows={4}
            required
            placeholder="e.g. How do I forgive someone who isn't sorry?"
            className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-plum">
              Topic <span className="text-foreground/40">(optional)</span>
            </label>
            <select
              id="category"
              name="category"
              defaultValue=""
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
            >
              <option value="">Choose a topic</option>
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="askedBy" className="mb-1.5 block text-sm font-medium text-plum">
              Your Name <span className="text-foreground/40">(optional)</span>
            </label>
            <input
              id="askedBy"
              name="askedBy"
              type="text"
              placeholder="First name or leave blank"
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
            />
          </div>
        </div>
        <div>
          <label htmlFor="q-email" className="mb-1.5 block text-sm font-medium text-plum">
            Email <span className="text-foreground/40">(private — so we can reply)</span>
          </label>
          <input
            id="q-email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
        {error && (
          <p role="alert" className="rounded-xl border border-rose/30 bg-rose/5 px-4 py-3 text-sm text-rose-deep">{error}</p>
        )}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-rose py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-deep hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Submitting...
            </>
          ) : (
            "Submit Question"
          )}
        </button>
      </form>
    </div>
  );
}
