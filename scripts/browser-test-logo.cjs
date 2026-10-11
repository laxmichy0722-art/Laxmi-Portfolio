const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 120)); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 120)));
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1200));

  const res = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img[src*='logo.png']")].map((i) => ({ src: i.src.split("/").pop(), loaded: i.complete && i.naturalWidth > 0, w: i.naturalWidth, h: i.naturalHeight }));
    const icon = document.querySelector("link[rel='icon'], link[rel='apple-touch-icon']");
    return { imgs, iconHref: icon ? icon.getAttribute("href") : "(none)", navLogoCount: document.querySelectorAll("header img[src*='logo.png']").length, footerLogoCount: document.querySelectorAll("footer img[src*='logo.png']").length };
  });
  console.log(JSON.stringify({ res, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });