import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "media-src 'self' blob: https://*.public.blob.vercel-storage.com",
  "frame-src https://www.youtube.com https://player.vimeo.com",
  // Story videos go from the browser straight to Vercel Blob's upload address.
  "connect-src 'self' https://vercel.com/api/blob/ https://*.sanity.io https://*.api.sanity.io https://*.apicdn.sanity.io https://*.public.blob.vercel-storage.com",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  images: {
    // AVIF optimization is intentionally NOT enabled (WebP only). The Aug 2026
    // Next.js security release (GHSA-2xp9-vwfh-vxw4) disables AVIF optimization
    // because of an unauthenticated RCE in libheif/sharp triggered by an
    // attacker-controlled AVIF *input*. Making the output format explicit keeps
    // this safe even if Next is ever downgraded.
    formats: ["image/webp"],
    // Optimizer inputs are restricted to this site's own Sanity project — no other
    // project or remote host can be passed to /_next/image.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/yhnrn8rr/**",
      },
    ],
  },
  async headers() {
    return [
      {
        // Sanity Studio loads its own authenticated assets and connections.
        // Keep the public-site CSP from breaking the Studio application.
        source: "/((?!studio(?:/|$)).*)",
        headers: securityHeaders,
      },
      {
        source: "/studio/:path*",
        headers: securityHeaders.filter(
          ({ key }) => key !== "Content-Security-Policy"
        ),
      },
    ];
  },
};

export default nextConfig;
