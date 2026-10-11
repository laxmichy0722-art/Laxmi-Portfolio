const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
  await page.setViewport({ width: 1440, height: 900 });

  const routes = ["/", "/about", "/services", "/skills", "/portfolio", "/experience", "/process", "/contact"];
  const report = {};

  for (const route of routes) {
    const resp = await page.goto("http://localhost:3000" + route, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1200));
    const active = await page.evaluate(() => {
      const link = [...document.querySelectorAll("header nav ul a")].find((a) => getComputedStyle(a).color === "rgb(255, 101, 0)");
      return link ? link.textContent : "(none)";
    });
    const h1 = await page.evaluate(() => document.querySelector("h1, h2")?.textContent?.replace(/\s+/g, " ").slice(0, 60));
    const data = await page.evaluate(() => ({
      h1: document.querySelector("h1, h2")?.textContent?.replace(/\s+/g, " ").slice(0, 60),
      hidden: [...document.querySelectorAll("main [style*='opacity']")].filter((d) => parseFloat(getComputedStyle(d).opacity) < 0.9).length,
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
    }));
    report[route] = { status: resp.status(), active, h1: data.h1, hidden: data.hidden, scrollW: data.scrollW, innerW: data.innerW };
  }

  // test clicks: nav link navigation works between pages
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 800));
  await page.evaluate(() => document.querySelector("header nav ul a[href='/portfolio']")?.click());
  await new Promise((r) => setTimeout(r, 1500));
  const afterNav = await page.evaluate(() => ({ url: location.pathname, active: [...document.querySelectorAll("header nav ul a")].find((a) => getComputedStyle(a).color === "rgb(255, 101, 0)")?.textContent }));

  // hero CTA click test
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 800));
  await page.evaluate(() => document.querySelector("main a[href='/contact']")?.click());
  await new Promise((r) => setTimeout(r, 1500));
  const heroCta = await page.evaluate(() => location.pathname);

  // mobile menu route test
  await page.setViewport({ width: 390, height: 844 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1000));
  await page.evaluate(() => document.querySelector("header button[aria-label='Open menu']")?.click());
  await new Promise((r) => setTimeout(r, 600));
  const menuLinkCount = await page.$$eval("header ul a", (els) => els.length);
  await page.evaluate(() => document.querySelector("header ul a[href='/services']")?.click());
  await new Promise((r) => setTimeout(r, 1500));
  const mobileRoute = await page.evaluate(() => location.pathname);

  console.log(JSON.stringify({ report, afterNav, heroCta, mobile: { menuLinkCount, mobileRoute }, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });