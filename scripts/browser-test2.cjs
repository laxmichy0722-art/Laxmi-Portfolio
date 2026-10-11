const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // deep link test
  await page.goto("http://localhost:3000/#about", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 2500));
  const deep = await page.evaluate(() => {
    const el = document.getElementById("about");
    const hidden = [...el.querySelectorAll("div")].filter((d) => {
      const s = getComputedStyle(d);
      return parseFloat(s.opacity) < 0.9;
    }).length;
    const scrollY = Math.round(window.scrollY);
    return { hiddenWithOpacityLt09: hidden, scrollY };
  });
  await page.screenshot({ path: "C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\deep-about.png" });

  // nav active state after scrolling to portfolio
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1200));
  await page.evaluate(() => document.getElementById("portfolio")?.scrollIntoView());
  await new Promise((r) => setTimeout(r, 1500));
  const navState = await page.evaluate(() => {
    return [...document.querySelectorAll("header nav ul a")].map((a) => ({
      label: a.textContent,
      color: getComputedStyle(a).color,
      underlineW: a.querySelector("span") ? a.querySelector("span").getBoundingClientRect().width : 0,
    }));
  });

  console.log(JSON.stringify({ deep, navState }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });