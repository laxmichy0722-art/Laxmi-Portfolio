const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 160)); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 160)));
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1200));

  // open first project
  await page.evaluate(() => document.querySelector("#portfolio article")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  await new Promise((r) => setTimeout(r, 900));
  const modal = await page.evaluate(() => ({
    open: !!document.querySelector('[role="dialog"]'),
    title: document.querySelector('[role="dialog"] h3')?.textContent,
    counter: document.querySelector('[role="dialog"] [aria-label*="gallery"] + div span')?.textContent ||
      document.querySelector('[role="dialog"]')?.textContent?.match(/\d+ \/ \d+/)?.join(" ") || "",
  }));

  // thumbnails present?
  const thumbs = await page.$$eval('[role="dialog"] button[aria-label^="Show image"]', (els) => els.length);

  // click thumbnail 3
  await page.evaluate(() => document.querySelectorAll('[role="dialog"] button[aria-label^="Show image"]')[2]?.click());
  await new Promise((r) => setTimeout(r, 500));
  const afterThumb = await page.evaluate(() => document.querySelector('[role="dialog"]')?.textContent?.match(/\d+ \/ 4/)?.[0] || "(none)");

  // next arrow
  await page.evaluate(() => document.querySelector('[role="dialog"] button[aria-label="Next image"]')?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
  await new Promise((r) => setTimeout(r, 500));
  const afterNext = await page.evaluate(() => document.querySelector('[role="dialog"]')?.textContent?.match(/\d+ \/ 4/)?.[0] || "(none)");

  const mainImgs = await page.$$eval('[role="dialog"] .relative > img, [role="dialog"] img', (els) =>
    els.filter((i) => i.complete && i.naturalWidth > 0).map((i) => i.getAttribute("src"))
  );

  // close via Escape
  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 500));
  const closed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));

  await page.screenshot({ path: "C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\lightbox.png" });
  console.log(JSON.stringify({ modal, thumbs, afterThumb, afterNext, mainImgCount: mainImgs.length, closed, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });