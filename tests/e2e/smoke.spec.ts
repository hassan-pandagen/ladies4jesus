import { expect, test } from "@playwright/test";

test("public pages render with the security policy", async ({ page }) => {
  const response = await page.goto("/");
  expect(response).not.toBeNull();
  expect(response?.headers()["content-security-policy"]).toContain("frame-ancestors 'self'");
  await expect(page.getByRole("main")).toBeVisible();
  await expect(page.getByRole("link", { name: /skip to content/i })).toBeAttached();
});

test("contact form has programmatic labels", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByLabel("Your Name")).toBeVisible();
  await expect(page.getByLabel("Email Address")).toBeVisible();
  await expect(page.getByLabel("Message")).toBeVisible();
});

test("a story video can upload under the security policy", async ({ page }) => {
  // Both the token route and Vercel Blob are faked, so nothing is uploaded.
  await page.route("**/api/videos/upload", (route) =>
    route.fulfill({ json: { type: "blob.generate-client-token", clientToken: "vercel_blob_client_fake_token" } })
  );
  await page.route("https://vercel.com/api/blob/**", (route) => {
    const headers = {
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "*",
      "access-control-allow-methods": "*",
    };
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 200, headers });
    const url = "https://fake.public.blob.vercel-storage.com/testimony-videos/clip.mp4";
    return route.fulfill({
      headers,
      json: { url, downloadUrl: url, pathname: "testimony-videos/clip.mp4", contentType: "video/mp4", contentDisposition: "inline", etag: "x" },
    });
  });

  await page.goto("/stories/submit");
  await page.locator('input[type="file"][accept*="video"]').setInputFiles({
    name: "clip.mp4",
    mimeType: "video/mp4",
    buffer: Buffer.alloc(1000, 1),
  });
  await expect(page.getByText("Ready to upload with your story")).toBeVisible();
});
