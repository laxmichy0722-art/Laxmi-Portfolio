const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 140)); });
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto("http://localhost:3000/portfolio", { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1200));

  // open the 9th card (Portfolio Template)
  const cards = await page.$$("article.panel");
  await cards[8].click();
  await new Promise((r) => setTimeout(r, 900));

  const single = await page.evaluate(() => {
    const dlg = document.querySelector("[role='dialog']");
    const img = dlg?.querySelector("img");
    return {
      open: !!dlg,
      title: dlg?.querySelector("h3")?.textContent?.trim(),
      imgSrc: img?.getAttribute("src"),
      imgLoaded: img ? img.complete && img.naturalWidth > 0 : false,
      arrows: dlg?.querySelectorAll("button[aria-label='Previous image'],button[aria-label='Next image']").length,
      counter: !!dlg?.querySelector("span.absolute.bottom-4"),
      thumbs: dlg?.querySelectorAll("button[aria-label^='Show image']").length,
    };
  });

  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 500));
  const closed = await page.evaluate(() => !document.querySelector("[role='dialog']"));

  // now open a multi-image project (first card) to confirm controls still show
  await cards[0].click();
  await new Promise((r) => setTimeout(r, 700));
  const multi = await page.evaluate(() => {
    const dlg = document.querySelector("[role='dialog']");
    return {
      arrows: dlg?.querySelectorAll("button[aria-label='Previous image'],button[aria-label='Next image']").length,
      thumbs: dlg?.querySelectorAll("button[aria-label^='Show image']").length,
      counter: !!dlg?.querySelector("span.absolute.bottom-4"),
    };
  });

  console.log(JSON.stringify({ single, closedAfterEsc: closed, multi, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });