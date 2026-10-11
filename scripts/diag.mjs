import puppeteer from 'puppeteer-core'
const b = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'shell', args: ['--no-sandbox'] })
const p = await b.newPage()
await p.setViewport({ width: 1440, height: 900 })
for (const route of ['/', '/about', '/services', '/work', '/work/brand-identity', '/skills', '/journey', '/contact']) {
  await p.goto('http://localhost:4173' + route, { waitUntil: 'networkidle0' })
  await new Promise((r) => setTimeout(r, 2000))
  // walk the page so lazy images enter the viewport, then settle
  await p.evaluate(async () => {
    const step = window.innerHeight * 0.8
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 180))
    }
    window.scrollTo(0, 0)
  })
  await new Promise((r) => setTimeout(r, 2500))
  const d = await p.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')]
    return {
      total: imgs.length,
      broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      pending: imgs.filter((i) => !i.complete).length,
    }
  })
  console.log(route.padEnd(24), `imgs=${d.total} broken=${d.broken.length} pending=${d.pending}`, d.broken.length ? d.broken : '')
}
await b.close()
