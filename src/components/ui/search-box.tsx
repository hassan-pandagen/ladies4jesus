"use client";

import { useRef } from "react";
import { Search } from "lucide-react";

type SearchBoxProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  /** Called when the user "submits" the search (Enter or the search button).
   *  Results still filter live as they type — this is the extra confirmation
   *  step people expect from Amazon/eBay-style search: jump to the results. */
  onSubmit?: () => void;
};

/**
 * Shared search field. Filters live as you type, but also behaves like a
 * conventional search: pressing Enter (or clicking the magnifier) blurs the
 * field — so the cursor stops blinking — and fires onSubmit, which the page
 * uses to scroll the results into view.
 */
export function SearchBox({ value, onChange, placeholder, ariaLabel, onSubmit }: SearchBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    inputRef.current?.blur();
    onSubmit?.();
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative">
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        enterKeyHint="search"
        className="w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-foreground/40 transition-colors hover:bg-blush-soft hover:text-rose-deep"
      >
        <Search size={18} />
      </button>
    </form>
  );
}
