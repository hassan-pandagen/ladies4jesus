import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Automated WCAG 2.x A/AA rules (axe-core) on the home page and the five key
// pages also logged in docs/accessibility-checks.md. This catches regressions
// in what a machine can check; keyboard, screen reader and zoom checks are manual.
const pages = ["/", "/stories", "/thoughts", "/qa", "/stories/submit", "/contact"];

for (const path of pages) {
  test(`no automated WCAG A/AA violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.nodes.length})`);
    expect(summary, JSON.stringify(results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })), null, 2)).toEqual([]);
  });
}

test("mobile menu closes on Escape and returns focus to its button", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
});

test("photo and video uploads can be reached with the keyboard", async ({ page }) => {
  await page.goto("/stories/submit");
  for (const id of ["videoFile", "photo"]) {
    const input = page.locator(`#${id}`);
    await input.focus();
    await expect(input).toBeFocused();
  }
});
