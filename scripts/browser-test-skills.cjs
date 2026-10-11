const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1200 });
  await page.goto("http://localhost:3000/skills", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 2000));

  const cols = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#skills .grid > div")];
    return cards.map((c) => {
      const r = c.getBoundingClientRect();
      const bars = [...c.querySelectorAll('[role="progressbar"]')].map((b) => {
        const br = b.getBoundingClientRect();
        return { y: Math.round(br.top), bottom: Math.round(br.bottom), width: Math.round(br.width) };
      });
      return { title: c.querySelector("h3")?.textContent, count: bars.length, cardH: Math.round(r.height), firstBarY: bars[0]?.y, lastBarBottom: bars[bars.length - 1]?.bottom };
    });
  });

  const mobile = await (async () => {
    await page.setViewport({ width: 390, height: 844 });
    await page.goto("http://localhost:3000/skills", { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1500));
    return await page.evaluate(() => {
      const vw = innerWidth;
      const collisions = [];
      document.querySelectorAll("#skills li").forEach((li) => {
        const name = li.querySelector("span");
        const pct = li.querySelectorAll("span")[1];
        if (name && pct) {
          const nr = name.getBoundingClientRect();
          const pr = pct.getBoundingClientRect();
          if (nr.right > pr.left) collisions.push((name.textContent + " overlaps " + pct.textContent));
          if (pr.right > vw - 10) collisions.push(pct.textContent + " too close to edge");
        }
      });
      return { collisions, scrollW: document.documentElement.scrollWidth, vw };
    });
  })();

  console.log(JSON.stringify({ cols, mobile }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });