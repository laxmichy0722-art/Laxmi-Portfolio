const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 200)));
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));

  const imgs = await page.$$eval("#portfolio article img", (els) =>
    els.map((i) => ({ src: i.src.split("/").pop(), loaded: i.complete && i.naturalWidth > 0 }))
  );

  const counts = {};
  const btns = await page.$$eval("#portfolio [role=tab]", (els) => els.map((e) => e.textContent));
  for (const label of btns) {
    await page.evaluate((t) => {
      [...document.querySelectorAll("#portfolio [role=tab]")].find((b) => b.textContent === t)?.click();
    }, label);
    await new Promise((r) => setTimeout(r, 600));
    counts[label] = await page.$$eval("#portfolio article", (els) => els.length);
  }
  await page.screenshot({ path: "C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\portfolio-all.png" });

  const titles = await page.evaluate(() => [...document.querySelectorAll("#portfolio article h3")].map((h) => h.textContent));
  console.log(JSON.stringify({ images: imgs, counts, allTitles: titles, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });