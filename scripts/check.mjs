import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(400);

const info = await page.evaluate(() => {
  const el = document.querySelector(".reveal");
  if (!el) return { found: false };
  const cs = getComputedStyle(el);
  return {
    found: true,
    opacity: cs.opacity,
    animationName: cs.animationName,
    animationTimeline: cs.animationTimeline,
    rectTop: Math.round(el.getBoundingClientRect().top),
    text: el.textContent?.slice(0, 40),
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
