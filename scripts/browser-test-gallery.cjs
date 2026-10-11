const puppeteer = require("puppeteer-core");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));

  const resp = await page.goto("http://127.0.0.1:3000/gallery", { waitUntil: "networkidle0", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1500));

  const tiles = await page.$$('[aria-label^="Open design"]');
  console.log("tile count:", tiles.length);

  const loaded = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    return { total: imgs.length, broken: imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src) };
  });
  console.log("images:", JSON.stringify(loaded));

  await tiles[0].click();
  await new Promise((r) => setTimeout(r, 800));
  const modalOpen = await page.$('[role="dialog"]');
  console.log("modal open:", !!modalOpen);
  const counter = await page.evaluate(() => document.body.innerText.includes("1 / 10"));

  await page.click('[aria-label="Next design"]');
  await new Promise((r) => setTimeout(r, 600));
  const counter2 = await page.evaluate(() => document.body.innerText.includes("2 / 10"));

  await page.keyboard.press("ArrowRight");
  await new Promise((r) => setTimeout(r, 600));
  const counter3 = await page.evaluate(() => document.body.innerText.includes("3 / 10"));

  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 600));
  const modalClosed = !(await page.$('[role="dialog"]'));

  console.log("counter1:", counter, "counter2:", counter2, "counter3:", counter3, "esc closes:", modalClosed);
  console.log("console/page errors:", errors.length ? errors : "none");
  console.log("status:", resp.status());
  await browser.close();
})().catch((e) => { console.error("FAIL:", e.message); process.exit(1); });