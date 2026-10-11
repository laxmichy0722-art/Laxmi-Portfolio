import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173'

const widths = (process.env.WIDTHS || '375,768,1024,1440,1920').split(',').map(Number)

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage()

const report = {}

for (const w of widths) {
  await page.setViewport({ width: w, height: w < 500 ? 800 : 900, deviceScaleFactor: 1 })
  await page.goto(BASE, { waitUntil: 'networkidle0' })
  await new Promise((r) => setTimeout(r, 2200))

  const data = await page.evaluate(() => {
    const out = { clipped: [], spill: [], overlaps: [], typography: {}, layout: {} }

    // 1. Clipped / zero-height content
    for (const el of document.querySelectorAll('main *, footer *, header *')) {
      if (el.tagName === 'IMG' || el.tagName === 'svg') continue
      const r = el.getBoundingClientRect()
      const cs = getComputedStyle(el)
      if (cs.display === 'none' || cs.visibility === 'hidden') continue
      const hasText = [...el.childNodes].some(
        (n) => n.nodeType === 3 && n.textContent.trim().length > 0,
      )
      if (hasText && r.height < 6 && r.width > 0) {
        out.clipped.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 70),
          h: Math.round(r.height),
          text: el.textContent.trim().slice(0, 40),
        })
      }
      if (!hasText) continue

      // real clipping: content taller than a box that actually hides overflow
      const clipsY = /hidden|clip|auto|scroll/.test(cs.overflowY)
      if (clipsY && el.scrollHeight > el.clientHeight + 1) {
        out.clipped.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 70),
          scrollH: el.scrollHeight,
          clientH: el.clientHeight,
          text: el.textContent.trim().slice(0, 40),
        })
      }

      // ink overflow from tight leading, visible by design — informational only
      if (
        cs.overflow === 'visible' &&
        el.scrollHeight > el.clientHeight + 4 &&
        cs.height !== 'auto'
      ) {
        out.spill.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 70),
          scrollH: el.scrollHeight,
          clientH: el.clientHeight,
        })
      }
    }

    // 2. Overlapping siblings in key grids (portfolio cards, gallery tiles)
    const gridSelectors = [
      'main ul li article', // project cards
      'main ul.columns-1 > li', // gallery tiles
      'main ul li article', // services rows
    ]
    const boxesOf = (sel) => [...document.querySelectorAll(sel)]
    const cards = [...document.querySelectorAll('main button[aria-label^="Open case study"]')]
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        const a = cards[i].getBoundingClientRect()
        const b = cards[j].getBoundingClientRect()
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left)
        const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
        if (ox > 2 && oy > 2) {
          out.overlaps.push({ i, j, ox: Math.round(ox), oy: Math.round(oy) })
        }
      }
    }
    void gridSelectors

    // 3. Typography scale of real headings
    const fontOf = (el) => (el ? Math.round(parseFloat(getComputedStyle(el).fontSize)) : null)
    const h1 = document.querySelector('h1')
    out.typography.h1 = fontOf(h1)
    out.typography.h2s = [...document.querySelectorAll('h2')]
      .slice(0, 9)
      .map((h) => `${fontOf(h)}px`)
    out.typography.body = fontOf(document.querySelector('main p.body-lg'))

    // 4. Key layout metrics
    const hero = document.getElementById('home')
    out.layout.heroHeight = Math.round(hero.getBoundingClientRect().height)
    out.layout.viewportH = window.innerHeight

    // contact form columns
    const form = document.querySelector('form')
    if (form) {
      const inputs = [...form.querySelectorAll('input,select,textarea')]
      const tops = inputs.map((el) => Math.round(el.getBoundingClientRect().top))
      const rows = new Set(tops).size
      out.layout.formFields = inputs.length
      out.layout.formRows = rows
    }

    // services accordion
    const svc = document.querySelector('[id^="service-panel-"]')
    out.layout.servicePanelOpen = !!svc

    // process rail scrollability
    const rail = document.querySelector('[role="region"][aria-label*="Creative process"]')
    if (rail) {
      out.layout.processRail = {
        clientW: rail.clientWidth,
        scrollW: rail.scrollWidth,
        scrollable: rail.scrollWidth > rail.clientWidth + 4,
      }
    }

    // gallery columns
    const gal = document.querySelector('ul.columns-1')
    if (gal) {
      const cs = getComputedStyle(gal)
      out.layout.galleryColumns = cs.columnCount
      out.layout.galleryItems = gal.children.length
    }

    // portfolio grid spans
    const pGrid = document.querySelector('main ul.grid.grid-cols-12, main ul.sm\\:grid-cols-2')
    out.layout.portfolioCards = document.querySelectorAll('[aria-label^="Open case study"]').length

    // footer nav columns
    out.layout.footerCols = document.querySelectorAll('footer nav').length

    // footer wordmark overflow
    const wordmark = [...document.querySelectorAll('footer p')].find((p) =>
      /CHAUDHARY/i.test(p.textContent),
    )
    if (wordmark) {
      const r = wordmark.getBoundingClientRect()
      out.layout.footerWordmark = { w: Math.round(r.width), right: Math.round(r.right) }
    }

    // tap target sizes — WCAG 2.2 SC 2.5.8 (24px) fails, SC 2.5.5 (44px) is enhanced
    const small = []
    for (const el of document.querySelectorAll('button,a[href]')) {
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      if (String(el.className).includes('sr-only-focusable')) continue
      if (r.height < 44 || r.width < 44) {
        small.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className).slice(0, 55),
          w: Math.round(r.width),
          h: Math.round(r.height),
          level: r.height < 24 || r.width < 24 ? 'fail' : 'enhanced',
          label: (el.getAttribute('aria-label') || el.textContent.trim()).slice(0, 32),
        })
      }
    }
    out.smallTapTargets = small.slice(0, 12)

    return out
  })

  report[w] = data
}

console.log(JSON.stringify(report, null, 2))
await browser.close()