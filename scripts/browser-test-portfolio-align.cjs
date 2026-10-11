const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1200 });
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));

  const cards = await page.evaluate(() => {
    return [...document.querySelectorAll("#portfolio article")].map((a) => {
      const r = a.getBoundingClientRect();
      const imgFrame = a.querySelector(".aspect-\\[16\\/10\\]");
      const ifr = imgFrame ? imgFrame.getBoundingClientRect() : null;
      const kicker = a.querySelector("p");
      const h3 = a.querySelector("h3");
      const desc = a.querySelectorAll("p")[1];
      const view = a.querySelector("span.inline-flex");
      const k = kicker.getBoundingClientRect();
      const t = h3.getBoundingClientRect();
      d = desc.getBoundingClientRect();
      v = view.getBoundingClientRect();
      return {
        title: h3.textContent,
        cardY: Math.round(r.top), cardH: Math.round(r.height), cardBottom: Math.round(r.bottom),
        imgH: ifr ? Math.round(ifr.height) : null,
        kickerY: Math.round(k.top),
        titleY: Math.round(t.top),
        descY: Math.round(d.top), descLines: Math.round(d.height / parseFloat(getComputedStyle(desc).lineHeight)),
        viewY: Math.round(v.top), viewBottom: Math.round(v.bottom),
        cardEndPad: Math.round(r.bottom - v.bottom),
      };
    });
  });
  console.log(JSON.stringify(cards, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });