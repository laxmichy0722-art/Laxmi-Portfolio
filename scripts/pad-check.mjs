import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173'

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto(BASE, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2500))

const out = await page.evaluate(() => {
  const outer = document.querySelector('h1 > span')
  const cs = getComputedStyle(outer)
  return {
    className: outer.className,
    paddingBottom: cs.paddingBottom,
    clientHeight: outer.clientHeight,
    scrollHeight: outer.scrollHeight,
    fontSize: getComputedStyle(outer).fontSize,
    overflow: cs.overflow,
    lineHeight: cs.lineHeight,
    height: cs.height,
    rectH: Math.round(outer.getBoundingClientRect().height),
  }
})
console.log(JSON.stringify(out, null, 2))
await browser.close()