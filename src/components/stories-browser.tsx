"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Search } from "lucide-react";

export type StoryItem = {
  _id: string;
  name: string;
  title: string | null;
  excerpt: string;
  imageUrl: string | null;
};

export function StoriesBrowser({ items }: { items: StoryItem[] }) {
  const [query, setQuery] = useState("");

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
      <div className="mx-auto mb-10 max-w-xl">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search testimonies..."
            aria-label="Search testimonies"
            className="w-full rounded-full border border-border bg-card py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-rose/50 focus:outline-none focus:ring-2 focus:ring-rose/20"
          />
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center">
          <p className="text-lg font-medium text-plum">No stories have been shared yet.</p>
          <p className="mt-2 text-foreground/60">Be the first to share what God has done in your life.</p>
        </div>
      ) : filtered.length === 0 ? (
        <p className="py-12 text-center text-foreground/60">No stories match your search.</p>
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
                    <Image src={s.imageUrl} alt={s.name} fill className="object-cover" sizes="36px" />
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
  );
}
