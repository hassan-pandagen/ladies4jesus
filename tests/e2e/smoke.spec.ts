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
