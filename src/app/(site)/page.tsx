import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Welcome } from "@/components/sections/welcome";
import { Featured } from "@/components/sections/featured";
import { LatestPosts } from "@/components/sections/latest-posts";
import { StoryCta } from "@/components/sections/story-cta";

// Homepage keeps the default title/openGraph from the root layout; it only
// needs a self-canonical to its own root URL.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <Featured />
      <LatestPosts />
      <StoryCta />
    </>
  );
}
