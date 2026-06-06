import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const URL = "http://localhost:3000";
const OUT = "C:/Users/hassa/ladies4jesus/screenshots";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

// Desktop — full page
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop-full.png`, fullPage: true });
  await page.screenshot({ path: `${OUT}/desktop-hero.png`, fullPage: false });
  await page.close();
}

// Mobile — full page
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/mobile-full.png`, fullPage: true });

  // Open the mobile menu
  await page.click('button[aria-controls="mobile-menu"]');
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/mobile-menu.png`, fullPage: false });
  await page.close();
}

await browser.close();
console.log("screenshots done");
