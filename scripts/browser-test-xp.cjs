const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();

  for (const vp of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await page.setViewport(vp);
    await page.goto("http://localhost:3000/experience", { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 900));
    const data = await page.evaluate(() => {
      const vw = innerWidth;
      const items = [...document.querySelectorAll("#experience li, #experience .timeline li, #experience article, #experience div")].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.left < vw && el.textContent.length > 3;
      }).map((el) => {
        const r = el.getBoundingClientRect();
        return { tag: el.tagName, cls: (el.className + "").slice(0, 55), text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 32), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) };
      }).filter((d) => d.right > vw - 1 || d.left < 1).slice(0, 12);
      const timeline = document.querySelector("#experience main, #experience [class*=timeline]") || document.querySelector("#experience");
      return { vw, scrollW: document.documentElement.scrollWidth, items, timelineRect: timeline ? (() => { const r = timeline.getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) }; })() : null };
    });
    console.log(JSON.stringify(data, null, 2));
  }

  await page.screenshot({ path: "C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\xp-mobile.png" });
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });