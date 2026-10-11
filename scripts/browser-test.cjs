const puppeteer = require("puppeteer-core");
const fs = require("fs");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = "C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1500));

  const sections = ["home", "about", "services", "skills", "portfolio", "experience", "process", "contact"];
  const report = {};

  for (const id of sections) {
    await page.evaluate((sid) => {
      document.getElementById(sid)?.scrollIntoView({ behavior: "instant", block: "start" });
    }, id);
    await new Promise((r) => setTimeout(r, 1400));
    await page.screenshot({ path: `${OUT}\\pp-${id}.png` });

    const info = await page.evaluate((sid) => {
      const el = document.getElementById(sid);
      const rect = el.getBoundingClientRect();
      // check visible (non-hidden) text density inside section
      const hidden = el.querySelectorAll('[style*="opacity: 0"], [style*="opacity:0"]').length;
      const total = el.querySelectorAll("div,span,h1,h2,h3,p").length;
      return {
        top: Math.round(rect.top),
        hiddenNodes: hidden,
        totalNodes: total,
        heading: (el.querySelector("h1,h2")?.textContent || "").slice(0, 60),
      };
    }, id);
    report[id] = info;
  }

  // horizontal scroll check
  const hscroll = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  }));

  // nav active state check after scrolling to contact
  const navActive = await page.evaluate(() => {
    const active = document.querySelector("header .nav-link.active, header a.active");
    return active ? active.textContent : "(none)";
  });

  // portfolio filter test
  await page.evaluate(() => document.getElementById("portfolio")?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  const filterCounts = {};
  const filterBtns = await page.$$eval("#portfolio [role=tab]", (els) =>
    els.map((e) => e.textContent)
  );
  for (const label of filterBtns) {
    await page.evaluate((t) => {
      const btns = [...document.querySelectorAll("#portfolio [role=tab]")];
      btns.find((b) => b.textContent === t)?.click();
    }, label);
    await new Promise((r) => setTimeout(r, 700));
    filterCounts[label] = await page.$$eval("#portfolio article", (els) => els.length);
  }
  await page.screenshot({ path: `${OUT}\\pp-filter.png` });

  // contact form validation test
  await page.evaluate(() => document.getElementById("contact")?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 800));
  await page.evaluate(() => {
    document.querySelector("#contact form button[type=submit]")?.click();
  });
  await new Promise((r) => setTimeout(r, 500));
  const formErrors = await page.$$eval("#contact form [role=alert]", (els) =>
    els.map((e) => e.textContent)
  );
  await page.screenshot({ path: `${OUT}\\pp-form-errors.png` });

  // fill and submit
  await page.type("#name", "Test Client");
  await page.type("#email", "client@example.com");
  await page.select("#projectType", "Website");
  await page.select("#budget", "$1,000–$2,500");
  await page.type("#message", "I need a full website with branding for my new business.");
  await page.evaluate(() => {
    document.querySelector("#contact form button[type=submit]")?.click();
  });
  await new Promise((r) => setTimeout(r, 1800));
  const success = await page.evaluate(
    () => document.querySelector("#contact [role=status]")?.textContent || "(no success state)"
  );
  await page.screenshot({ path: `${OUT}\\pp-form-success.png` });

  // mobile viewport
  await page.setViewport({ width: 390, height: 844 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: `${OUT}\\pp-mobile-hero.png` });
  const mobileScroll = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  }));
  // open hamburger
  await page.evaluate(() => document.querySelector("header button")?.click());
  await new Promise((r) => setTimeout(r, 700));
  await page.screenshot({ path: `${OUT}\\pp-mobile-menu.png` });
  const menuVisible = await page.evaluate(
    () => !!document.querySelector("header ul.active, header .fixed")
  );

  console.log(JSON.stringify({ report, hscroll, navActive, filterCounts, formErrors, success, mobileScroll, menuVisible, errors }, null, 2));
  await browser.close();
})().catch((e) => {
  console.error("FATAL:", e);
  process.exit(1);
});