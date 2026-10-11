const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 140)); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 140)));
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));

  const data = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("article.panel")].map((a) => {
      const foot = a.querySelector("span.mt-auto");
      return {
        title: a.querySelector("h3")?.textContent?.trim(),
        cardH: Math.round(a.getBoundingClientRect().height),
        footY: foot ? Math.round(foot.getBoundingClientRect().top) : null,
        imgH: Math.round(a.querySelector(".aspect-\\[16\\/10\\]")?.getBoundingClientRect().height || 0),
      };
    });
    // group rows by rounded card top
    const rows = {};
    [...document.querySelectorAll("article.panel")].forEach((a, i) => {
      const top = Math.round(a.getBoundingClientRect().top + window.scrollY);
      (rows[top] = rows[top] || []).push(cards[i]);
    });
    const rowReport = Object.values(rows).map((r) => ({
      titles: r.map((c) => c.title),
      cardHeights: r.map((c) => c.cardH),
      footAligned: new Set(r.map((c) => c.footY)).size === 1,
      imgAligned: new Set(r.map((c) => c.imgH)).size === 1,
    }));
    return { count: cards.length, rowReport };
  });
  console.log(JSON.stringify({ data, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });