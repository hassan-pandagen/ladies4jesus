"use client";

import { useState } from "react";
import { useFieldError } from "@/lib/use-field-error";
import { Loader2, CheckCircle2 } from "lucide-react";

const subjects = [
  "General message",
  "Prayer request",
  "Faith question",
  "Submit a testimony",
  "Something else",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const { fieldProps, showFieldError, clearFieldError } = useFieldError("contact-error");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    clearFieldError();
    setStatus("submitting");
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    try {
      const res = await fetch("/api/contact/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Something went wrong. Please try again.");
        showFieldError(formEl, json.field);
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
      <div role="status" aria-live="polite" className="rounded-2xl border border-blush bg-blush-tint p-10 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-rose" size={44} />
        <h3 className="text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
          Message sent
        </h3>
        <p className="mx-auto mt-3 max-w-md text-foreground/75 leading-relaxed">
          Thank you for reaching out. We&apos;ve received your message and will respond at the earliest convenience.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-rose px-6 py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
      <h3 className="mb-6 text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
        Send a message
      </h3>
      <form className="space-y-5" onSubmit={handleSubmit}>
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
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-plum">
            Your Name
          </label>
          <input
            id="name"
            name="name" {...fieldProps("name")}
            autoComplete="name"
            type="text"
            placeholder="Jane Smith"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-plum">
            Email Address
          </label>
          <input
            id="email"
            name="email" {...fieldProps("email")}
            autoComplete="email"
            type="email"
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
        <div>
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-plum">
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            defaultValue=""
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          >
            <option value="">Select a subject</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-plum">
            Message
          </label>
          <textarea
            id="message"
            name="message" {...fieldProps("message")}
            rows={5}
            required
            placeholder="Type your message here..."
            className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground/70 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
        {error && (
          <p id="contact-error" role="alert" className="rounded-xl border border-rose/30 bg-rose/5 px-4 py-3 text-sm text-rose-deep">{error}</p>
        )}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-deep py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-darker hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Sending...
            </>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </div>
  );
}
