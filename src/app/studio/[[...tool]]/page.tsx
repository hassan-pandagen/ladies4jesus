"use client";

import { Suspense } from "react";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

// Sanity 7 asks for a Suspense boundary wherever the Studio is server-rendered.
export default function StudioPage() {
  return (
    <Suspense>
      <NextStudio config={config} />
    </Suspense>
  );
}
