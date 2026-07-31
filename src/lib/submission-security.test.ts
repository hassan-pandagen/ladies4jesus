import { beforeEach, describe, expect, it } from "vitest";
import {
  FormValidationError,
  formText,
  protectPublicPost,
  resetRateLimitsForTests,
  sameOrigin,
  takeRateLimit,
  validPublicVideoUrl,
} from "./submission-security";

beforeEach(() => resetRateLimitsForTests());

describe("submission protection", () => {
  it("allows a modest number of requests and then limits the caller", () => {
    expect(takeRateLimit("comments:1", 2, 60_000, 1).allowed).toBe(true);
    expect(takeRateLimit("comments:1", 2, 60_000, 2).allowed).toBe(true);
    expect(takeRateLimit("comments:1", 2, 60_000, 3).allowed).toBe(false);
    expect(takeRateLimit("comments:1", 2, 60_000, 60_002).allowed).toBe(true);
  });

  it("rejects cross-site posts and oversized requests", async () => {
    const crossSite = new Request("https://www.ladies4jesus.com/api/contact/submit", {
      method: "POST",
      headers: { origin: "https://attacker.example" },
    });
    expect(sameOrigin(crossSite)).toBe(false);
    expect(protectPublicPost(crossSite, { key: "test", limit: 2, windowMs: 60_000, maxBytes: 100 })?.status).toBe(403);

    const oversized = new Request("https://www.ladies4jesus.com/api/contact/submit", {
      method: "POST",
      headers: { origin: "https://www.ladies4jesus.com", "content-length": "101" },
    });
    expect(protectPublicPost(oversized, { key: "test", limit: 2, windowMs: 60_000, maxBytes: 100 })?.status).toBe(413);
  });

  it("enforces field limits", () => {
    const form = new FormData();
    form.set("message", "x".repeat(6));
    expect(() => formText(form, "message", 5, "Message")).toThrow(FormValidationError);
  });

  it("only accepts supported public video locations", () => {
    expect(validPublicVideoUrl("https://youtu.be/example")).toBe(true);
    expect(validPublicVideoUrl("https://store.public.blob.vercel-storage.com/testimony-videos/example.mp4")).toBe(true);
    expect(validPublicVideoUrl("https://store.public.blob.vercel-storage.com/unrelated/example.mp4")).toBe(false);
    expect(validPublicVideoUrl("http://youtube.com/watch?v=example")).toBe(false);
  });
});
