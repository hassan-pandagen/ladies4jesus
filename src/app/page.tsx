import { Hero } from "@/components/sections/hero";
import { Welcome } from "@/components/sections/welcome";
import { Featured } from "@/components/sections/featured";
import { StoryCta } from "@/components/sections/story-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <Featured />
      <StoryCta />
    </>
  );
}
