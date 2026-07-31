import { NextResponse } from "next/server";

type RateLimitEntry = { count: number; resetAt: number };

type RateLimitStore = Map<string, RateLimitEntry>;

const globalRateLimit = globalThis as typeof globalThis & {
  ladies4JesusRateLimits?: RateLimitStore;
};

const store =
  globalRateLimit.ladies4JesusRateLimits ??
  (globalRateLimit.ladies4JesusRateLimits = new Map<string, RateLimitEntry>());

export type PublicPostPolicy = {
  key: string;
  limit: number;
  windowMs: number;
  maxBytes: number;
};

export function clientIp(req: Request): string {
  return (
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown"
  );
}

export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).origin === new URL(req.url).origin;
  } catch {
    return false;
  }
}

export function takeRateLimit(
  id: string,
  limit: number,
  windowMs: number,
  now = Date.now()
): { allowed: boolean; remaining: number; resetAt: number } {
  const current = store.get(id);
  if (!current || current.resetAt <= now) {
    const resetAt = now + windowMs;
    store.set(id, { count: 1, resetAt });
    return { allowed: true, remaining: Math.max(0, limit - 1), resetAt };
  }

  if (current.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: current.resetAt };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - current.count),
    resetAt: current.resetAt,
  };
}

/**
 * Lightweight protection for a low-traffic site. The warm-instance store keeps
 * ordinary bots from hammering a single deployment instance. If traffic grows,
 * this interface can be backed by Vercel Firewall or Redis without changing the
 * route handlers.
 */
export function protectPublicPost(
  req: Request,
  policy: PublicPostPolicy
): NextResponse | null {
  if (!sameOrigin(req)) {
    return NextResponse.json(
      { ok: false, error: "This request must come from this website." },
      { status: 403 }
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > policy.maxBytes) {
    return NextResponse.json(
      { ok: false, error: "This submission is too large." },
      { status: 413 }
    );
  }

  const rate = takeRateLimit(
    `${policy.key}:${clientIp(req)}`,
    policy.limit,
    policy.windowMs
  );
  if (!rate.allowed) {
    const retryAfter = Math.max(1, Math.ceil((rate.resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please wait a little and try again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "X-RateLimit-Limit": String(policy.limit),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  return null;
}

export class FormValidationError extends Error {}

export function formText(
  form: FormData,
  name: string,
  maxLength: number,
  label = name
): string {
  const raw = form.get(name);
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value.length > maxLength) {
    throw new FormValidationError(`${label} is too long.`);
  }
  return value;
}

export function validEmail(value: string): boolean {
  return !value || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
}

export function validPublicVideoUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    return (
      host === "youtu.be" ||
      host === "youtube.com" ||
      host.endsWith(".youtube.com") ||
      host === "vimeo.com" ||
      host.endsWith(".vimeo.com") ||
      (host.endsWith(".public.blob.vercel-storage.com") &&
        url.pathname.startsWith("/testimony-videos/"))
    );
  } catch {
    return false;
  }
}

export function resetRateLimitsForTests(): void {
  store.clear();
}
