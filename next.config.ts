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
  "connect-src 'self' https://*.sanity.io https://*.api.sanity.io https://*.apicdn.sanity.io https://*.public.blob.vercel-storage.com",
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
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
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
