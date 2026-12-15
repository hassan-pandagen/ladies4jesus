"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { SearchBox } from "@/components/ui/search-box";

export type StoryItem = {
  _id: string;
  name: string;
  title: string | null;
  excerpt: string;
  imageUrl: string | null;
  imageAlt: string | null;
};

export function StoriesBrowser({ items }: { items: StoryItem[] }) {
  const [query, setQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);
  const q = query.trim();

  const scrollToResults = () =>
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        (i.title ?? "").toLowerCase().includes(q) ||
        i.excerpt.toLowerCase().includes(q) ||
        i.name.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div>
      {/* Search */}
      <div className="mx-auto mb-4 max-w-xl">
        <SearchBox
          value={query}
          onChange={setQuery}
          placeholder="Search testimonies..."
          onSubmit={scrollToResults}
        />
      </div>

      {q && items.length > 0 && (
        <p className="mb-8 text-center text-sm text-foreground/75">
          {filtered.length} {filtered.length === 1 ? "result" : "results"} for &ldquo;{q}&rdquo;
        </p>
      )}

      <div ref={resultsRef} className="scroll-mt-24">
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
          <p className="text-lg font-medium text-plum">No stories have been shared yet.</p>
          <p className="mt-2 text-foreground/75">Be the first to share what God has done in your life.</p>
        </div>
      ) : filtered.length === 0 ? (
        <p className="py-12 text-center text-foreground/75">No stories match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Link
              key={s._id}
              href={`/stories/${s._id}`}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex items-center gap-2">
                {s.imageUrl ? (
                  <span className="relative h-9 w-9 overflow-hidden rounded-full">
                    <Image src={s.imageUrl} alt={s.imageAlt || s.name} fill className="object-cover" sizes="36px" />
                  </span>
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-soft">
                    <Heart size={16} className="text-rose" />
                  </span>
                )}
                <span className="text-sm font-medium text-plum">{s.name}</span>
              </div>
              {s.title && (
                <h3 className="mb-2 text-lg font-semibold text-plum group-hover:text-rose-deep" style={{ fontFamily: "var(--font-heading)" }}>
                  {s.title}
                </h3>
              )}
              <p className="flex-1 text-sm leading-relaxed text-foreground/70">
                {s.excerpt.length > 180 ? `${s.excerpt.slice(0, 180)}…` : s.excerpt}
              </p>
              <span className="mt-4 text-sm font-medium text-rose-deep group-hover:underline">
                Read full story →
              </span>
            </Link>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
