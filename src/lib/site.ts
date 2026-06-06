/**
 * Central site configuration + navigation.
 * Phase 1 (homepage) uses in-page anchors so navigation works on a single
 * page with no broken links. When the real routes are built (Phase 2+),
 * swap the `#anchor` hrefs for `/route` paths.
 */

export const siteConfig = {
  name: "Ladies 4 Jesus",
  tagline:
    "A community where ladies can encourage one another by sharing their testimonies.",
  description:
    "Ladies 4 Jesus is a welcoming community where women share their testimonies, find daily encouragement, read devotionals, ask faith questions, and grow closer to Jesus together.",
  email: "question@ladies4jesus.com",
  url: "https://ladies4jesus.com",
} as const;

export type NavItem = {
  label: string;
  href: string;
  /** Optional short description used in menus / cards. */
  description?: string;
};

export const navItems: NavItem[] = [
  {
    label: "Stories",
    href: "#stories",
    description: "Real testimonies of God's work in everyday lives.",
  },
  {
    label: "Thoughts to Ponder",
    href: "#thoughts",
    description: "Short devotionals and encouragement for your day.",
  },
  {
    label: "Q&A",
    href: "#questions",
    description: "Honest, Bible-based answers to faith questions.",
  },
  {
    label: "Got Jesus?",
    href: "#got-jesus",
    description: "Curious about a relationship with Jesus? Start here.",
  },
  { label: "About", href: "#about", description: "Our heart, faith, and story." },
  { label: "Contact", href: "#contact", description: "We'd love to hear from you." },
];
