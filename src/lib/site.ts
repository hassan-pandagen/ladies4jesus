export const siteConfig = {
  name: "Ladies 4 Jesus",
  tagline:
    "A community where ladies can encourage one another by sharing their testimonies.",
  description:
    "Ladies 4 Jesus is a welcoming community where women share their testimonies, find daily encouragement, read devotionals, ask faith questions, and grow closer to Jesus together.",
  email: "admin@ladies4jesus.com",
  reportEmail: "reportpost@ladies4jesus.com",
  // Canonical host is www — the apex 308-redirects here, so metadata, og:url,
  // canonicals, sitemap, and robots must all point at www to match.
  url: "https://www.ladies4jesus.com",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const navItems: NavItem[] = [
  { label: "Stories", href: "/stories", description: "Real testimonies of God's work in everyday lives." },
  { label: "Devotionals", href: "/thoughts", description: "Short devotionals and encouragement for your day." },
  { label: "Q&A", href: "/qa", description: "Honest, Bible-based answers to faith questions." },
  { label: "Blog", href: "/blog", description: "News and updates from our fellowship." },
  { label: "Paint & Praise", href: "/paint-praise", description: "Worship through creativity — art and praise." },
  { label: "Got Jesus?", href: "/got-jesus", description: "Curious about a relationship with Jesus? Start here." },
  { label: "About", href: "/about", description: "Our heart, faith, and story." },
  { label: "Contact", href: "/contact", description: "We'd love to hear from you." },
];
