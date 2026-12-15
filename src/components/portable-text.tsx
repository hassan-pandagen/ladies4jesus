import type { ReactNode } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/image";

/**
 * Minimal Portable Text renderer for blog posts. Handles paragraph/heading/
 * quote blocks, inline images, basic decorators, and links.
 *
 * Link policy: any EXTERNAL link (off-site http/https) is rendered with
 * `rel="nofollow"` — so gifted/editorial outbound links comply with Google's
 * guidance without the author having to think about it. Internal links get no
 * rel. `noopener` is kept for security; the referrer is intentionally left
 * intact so the destination still sees the referral traffic.
 */

type Span = { _key: string; _type: "span"; text?: string; marks?: string[] };
type MarkDef = { _key: string; _type: string; href?: string };
type Block = {
  _key: string;
  _type: string;
  style?: string;
  children?: Span[];
  markDefs?: MarkDef[];
  alt?: string;
};

const DECORATORS = new Set(["strong", "em", "underline", "code"]);

function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href) && !/(^|\/\/|\.)ladies4jesus\.com/i.test(href);
}

function renderSpan(span: Span, markDefs: MarkDef[]): ReactNode {
  let node: ReactNode = span.text ?? "";
  const marks = span.marks ?? [];

  if (marks.includes("strong")) node = <strong>{node}</strong>;
  if (marks.includes("em")) node = <em>{node}</em>;
  if (marks.includes("underline")) node = <span className="underline">{node}</span>;

  const linkKey = marks.find((m) => !DECORATORS.has(m));
  if (linkKey) {
    const def = markDefs.find((d) => d._key === linkKey);
    if (def?.href) {
      const external = isExternal(def.href);
      node = (
        <a
          href={def.href}
          className="font-medium text-rose-deep underline underline-offset-2 hover:text-rose-darker"
          {...(external ? { target: "_blank", rel: "nofollow noopener" } : {})}
        >
          {node}
        </a>
      );
    }
  }

  return <span key={span._key}>{node}</span>;
}

export function PortableText({ value }: { value: unknown[] }) {
  const blocks = (value ?? []) as Block[];

  return (
    <>
      {blocks.map((block) => {
        if (block._type === "image") {
          const url = urlFor(block).width(1200).height(800).fit("max").auto("format").quality(80).url();
          return (
            <figure key={block._key} className="my-8 overflow-hidden rounded-2xl shadow-sm">
              <div className="relative aspect-[3/2] w-full">
                <Image src={url} alt={block.alt || ""} fill className="object-cover" sizes="(min-width: 768px) 768px, 100vw" />
              </div>
            </figure>
          );
        }

        if (block._type !== "block") return null;

        const children = (block.children ?? []).map((s) => renderSpan(s, block.markDefs ?? []));
        const style = block.style ?? "normal";

        if (style === "h2") {
          return (
            <h2 key={block._key} className="mt-8 text-2xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              {children}
            </h2>
          );
        }
        if (style === "h3") {
          return (
            <h3 key={block._key} className="mt-6 text-xl font-semibold text-plum" style={{ fontFamily: "var(--font-heading)" }}>
              {children}
            </h3>
          );
        }
        if (style === "blockquote") {
          return (
            <blockquote key={block._key} className="my-6 border-l-4 border-rose/50 pl-5 italic text-foreground/75">
              {children}
            </blockquote>
          );
        }
        return <p key={block._key}>{children}</p>;
      })}
    </>
  );
}
