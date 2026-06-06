import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/**
 * Custom "cross rising from a heart" emblem + wordmark.
 * A clean placeholder brand mark in the Soft & Sacred palette — easily
 * swapped for the client's official logo when supplied.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-hidden="true"
      className={cn("h-10 w-10", className)}
    >
      {/* soft disc */}
      <circle cx="24" cy="24" r="22.5" fill="#fdeef3" />
      <circle
        cx="24"
        cy="24"
        r="22.5"
        fill="none"
        stroke="#e8b4c4"
        strokeWidth="1.5"
      />
      {/* heart */}
      <path
        d="M24 36.5c-3.4-2.3-6.3-4.6-6.3-7.7 0-2 1.6-3.5 3.6-3.5 1.4 0 2.2.8 2.7 1.5.5-.7 1.3-1.5 2.7-1.5 2 0 3.6 1.5 3.6 3.5 0 3.1-2.9 5.4-6.3 7.7Z"
        fill="#c16a89"
      />
      {/* cross rising from the heart */}
      <rect x="22.1" y="9" width="3.8" height="18" rx="1.9" fill="#c99a4e" />
      <rect x="16.5" y="15" width="15" height="3.8" rx="1.9" fill="#c99a4e" />
    </svg>
  );
}

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      {showText && (
        <span className="font-display text-2xl font-semibold leading-none text-plum">
          Ladies <span className="text-rose-deep">4</span> Jesus
        </span>
      )}
      <span className="sr-only">{siteConfig.name} — home</span>
    </span>
  );
}
