import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("@playwright/test");

const base = process.env.SMOKE_BASE_URL ?? "http://127.0.0.1:5173";
const shots = {
  desktop: `${process.env.TEMP}\\doting-home-desktop.png`,
  activity: `${process.env.TEMP}\\doting-activity.png`,
  photobooth: `${process.env.TEMP}\\doting-photobooth-download.png`,
  date: `${process.env.TEMP}\\doting-date-player.png`,
  mobile: `${process.env.TEMP}\\doting-home-mobile.png`
};

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
const logs = [];

page.on("console", (message) => {
  if (["error", "warning"].includes(message.type())) logs.push(`${message.type()}: ${message.text()}`);
});
page.on("pageerror", (error) => logs.push(`pageerror: ${error.message}`));

const result = { checks: {}, logs, screenshots: shots };

await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
result.checks.title = await page.title();
result.checks.homeHeading = await page.getByRole("heading", { name: /Fun Dates for/i }).isVisible();
result.checks.photostripVisible = await page.locator(".strip .frame.lit .frame-photo").first().isVisible();
await page.screenshot({ path: shots.desktop, fullPage: false });

await page.getByRole("button", { name: /Browse activities/i }).first().click();
result.checks.activityHeading = await page.getByRole("heading", { name: /Pick an activity/i }).isVisible();
await page.screenshot({ path: shots.activity, fullPage: false });

await page.getByRole("link", { name: /FAQ/i }).click();
result.checks.faqAnchor = page.url().endsWith("/#faq") && await page.getByRole("heading", { name: /Questions long distance couples ask/i }).isVisible();

await page.goto(`${base}/photobooth?room=ab-123`, { waitUntil: "networkidle" });
const inviteLobby = page.locator(".room-card");
result.checks.inviteLinkLobby = await inviteLobby.getByText(/room ready/i).isVisible();
result.checks.inviteLinkCode = (await inviteLobby.locator(".joincode").textContent())?.includes("AB123") ?? false;

await page.goto(`${base}/photobooth`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /create a room/i }).click();
await page.getByRole("button", { name: /partner joined/i }).click();
await page.getByRole("button", { name: /start setup/i }).click();
await page.getByRole("button", { name: /next/i }).click();
await page.getByRole("button", { name: /enter booth/i }).click();
for (let frame = 0; frame < 4; frame += 1) {
  await page.getByRole("button", { name: /Capture frame/i }).click();
}
await page.getByRole("button", { name: /edit strip/i }).click();
await page.getByRole("button", { name: /choose filter/i }).click();
await page.getByRole("button", { name: /download/i }).click();
result.checks.photoboothDownload = await page.getByRole("button", { name: /Download PNG/i }).isVisible();
await page.screenshot({ path: shots.photobooth, fullPage: false });

await page.goto(`${base}/date`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Continue as guest/i }).click();
await page.getByRole("button", { name: /Friday Distance Date/i }).click();
await page.getByRole("button", { name: /Play together/i }).click();
result.checks.datePlayer = await page.getByText(/date room/i).isVisible();
await page.screenshot({ path: shots.date, fullPage: false });
await page.getByRole("button", { name: /Next slide/i }).click();
await page.locator(".activity-launch .btn").click();
result.checks.dateLaunchesActivity = page.url().endsWith("/quiz") && await page.getByRole("heading", { name: /How Well Do You Know Me/i }).isVisible();

await page.goto(`${base}/draw?room=DR123`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: /partner joined/i }).click();
await page.getByRole("button", { name: /start setup/i }).click();
await page.getByRole("button", { name: /Food/i }).click();
result.checks.drawPackSelection = await page.getByRole("button", { name: /Food/i }).evaluate((node) => node.classList.contains("selected-card"))
  && !await page.getByRole("button", { name: /Visits/i }).evaluate((node) => node.classList.contains("selected-card"));

const mobile = await browser.newPage({ viewport: { width: 390, height: 900 }, isMobile: true });
await mobile.goto(`${base}/`, { waitUntil: "networkidle" });
await mobile.waitForTimeout(1200);
result.checks.mobileHeading = await mobile.getByRole("heading", { name: /Fun Dates for/i }).isVisible();
await mobile.screenshot({ path: shots.mobile, fullPage: false });

await browser.close();

const failed = Object.entries(result.checks).filter(([, value]) => value === false);
console.log(JSON.stringify(result, null, 2));
if (failed.length || logs.length) {
  process.exitCode = 1;
}
