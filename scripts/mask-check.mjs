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

const data = await page.evaluate(() => {
  const lines = [...document.querySelectorAll('h1 > span.overflow-hidden')].map((outer) => {
    const inner = outer.firstElementChild
    const or = outer.getBoundingClientRect()
    const ir = inner.getBoundingClientRect()
    const cs = getComputedStyle(outer)
    return {
      text: outer.textContent.trim(),
      outerClientH: outer.clientHeight,
      outerScrollH: outer.scrollHeight,
      outerH: Math.round(or.height),
      innerH: Math.round(ir.height),
      padBottom: cs.paddingBottom,
      fontSize: getComputedStyle(inner).fontSize,
      lineHeight: getComputedStyle(inner).lineHeight,
      clippedBy: outer.scrollHeight - outer.clientHeight,
    }
  })

  // Measure how far ink actually extends below the line box using a Range on the text.
  const h1 = document.querySelector('h1')
  const rangeRects = []
  const walk = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT)
  let node
  while ((node = walk.nextNode())) {
    if (!node.textContent.trim()) continue
    const r = document.createRange()
    r.selectNodeContents(node)
    for (const rect of r.getClientRects()) {
      rangeRects.push({ text: node.textContent.trim().slice(0, 12), top: Math.round(rect.top), bottom: Math.round(rect.bottom), height: Math.round(rect.height) })
    }
  }

  return { lines, rangeRects, h1Rect: h1.getBoundingClientRect().toJSON() }
})

console.log(JSON.stringify(data, null, 2))
await browser.close()