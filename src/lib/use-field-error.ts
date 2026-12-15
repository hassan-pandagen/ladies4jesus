"use client";

import { useState } from "react";

/**
 * Ties a form's single error message to the field it is about, so screen
 * readers hear which field is wrong: that field gets aria-invalid, is linked
 * to the message with aria-describedby, and receives focus.
 *
 * The API routes name the field in their error JSON (`{ error, field }`).
 */
export function useFieldError(errorId: string) {
  const [field, setField] = useState<string | null>(null);

  function fieldProps(name: string, describedBy?: string) {
    const invalid = field === name;
    const ids = [describedBy, invalid ? errorId : null].filter(Boolean).join(" ");
    return {
      "aria-invalid": invalid ? (true as const) : undefined,
      "aria-describedby": ids || undefined,
    };
  }

  function showFieldError(form: HTMLFormElement, name?: string | null) {
    setField(name ?? null);
    if (!name) return;
    const el = form.elements.namedItem(name);
    if (el instanceof HTMLElement) el.focus();
  }

  return { fieldProps, showFieldError, clearFieldError: () => setField(null) };
}
