"use client";

import { usePagePath } from "@/lib/use-page-path";

/** Agency credit for the footer. Homepage only; renders nothing elsewhere. */
export function SiteCredit() {
  if (usePagePath() !== "/") return null;
  return (
    <p>
      Website by{" "}
      <a
        href="https://www.pandacodegen.com/"
        target="_blank"
        rel="nofollow noopener"
        className="font-medium text-foreground/80 underline underline-offset-4 transition-colors hover:text-rose-deep"
      >
        PandaCodeGen
      </a>
    </p>
  );
}
