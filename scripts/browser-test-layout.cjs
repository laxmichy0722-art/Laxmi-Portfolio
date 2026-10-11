const puppeteer = require("puppeteer-core");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 120)); });
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 120)));

  const routes = ["/", "/about", "/services", "/skills", "/portfolio", "/experience", "/process", "/contact"];
  const report = {};

  for (const route of routes) {
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto("http://localhost:3000" + route, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1000));
    await page.screenshot({ path: `C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\audit-${route === "/" ? "home" : route.slice(1)}.png` });

    const desktop = await page.evaluate(() => {
      const bad = [];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const msg = (el, why) => {
        const r = el.getBoundingClientRect();
        return { tag: el.tagName.toLowerCase(), cls: (el.className + "").toString().slice(0, 60), text: (el.childNodes[0]?.textContent || el.textContent || "").trim().slice(0, 35), why, rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] };
      };
      // horizontal overflow of any element
      document.querySelectorAll("body *").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > vw + 2 || r.left < -2)) {
          const s = getComputedStyle(el);
          if (s.position !== "fixed" && s.position !== "absolute") bad.push(msg(el, "overflows-viewport"));
        }
      });
      // content hidden under the fixed navbar (first 84px) that isn't the navbar or its children
      const navEl = document.querySelector("header");
      document.querySelectorAll("main *").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > 50 && r.top < 84 && r.height > 0 && el.textContent.trim().length > 2) {
          bad.push(msg(el, "sits-under-navbar"));
        }
      });
      // centered text containers that fall off-center horizontally
      const h = document.querySelector("main h1, main h2");
      if (h) {
        const r = h.getBoundingClientRect();
        const leftGap = r.left;
        const rightGap = vw - r.right;
        if (Math.abs(leftGap - rightGap) > 60) bad.push(msg(h, `off-center left=${Math.round(leftGap)} right=${Math.round(rightGap)}`));
      }
      return { overflowCount: document.documentElement.scrollWidth > vw, bad };
    });

    // left/right edge of grid items consistency on md screens
    const xGaps = await page.evaluate(() => {
      const grids = document.querySelectorAll("main .grid");
      const out = [];
      grids.forEach((g, gi) => {
        const items = [...g.children].filter((c) => c.getBoundingClientRect().width > 0);
        if (items.length < 2) return;
        const lefts = items.map((c) => Math.round(c.getBoundingClientRect().left));
        const uniq = [...new Set(lefts)];
        out.push({ grid: gi, cols: uniq.length, lefts: uniq.slice(0, 4) });
      });
      return out;
    });

    report[route] = { ...desktop, xGaps };
  }

  // mobile sweep
  await page.setViewport({ width: 390, height: 844 });
  const mobile = {};
  for (const route of ["/", "/about", "/services", "/skills", "/portfolio", "/experience", "/process", "/contact"]) {
    await page.goto("http://localhost:3000" + route, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 900));
    mobile[route] = await page.evaluate(() => {
      const vw = window.innerWidth;
      const issues = [];
      document.querySelectorAll("main *").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > vw + 2 || r.left < -2)) {
          const s = getComputedStyle(el);
          if (s.position !== "fixed" && s.position !== "absolute" && r.height > 0) {
            issues.push(el.tagName.toLowerCase() + " " + (el.textContent || "").trim().slice(0, 30));
          }
        }
      });
      const h = document.querySelector("main h1, main h2");
      let center = null;
      if (h) {
        const r = h.getBoundingClientRect();
        center = Math.round(vw - r.right - r.left);
      }
      return { overflow: document.documentElement.scrollWidth > vw, issues: issues.slice(0, 10), headingCenterGap: center };
    });
  }

  console.log(JSON.stringify({ report, mobile, errors }, null, 2));
  await browser.close();
})().catch((e) => { console.error("FATAL:", e); process.exit(1); });