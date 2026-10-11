import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173'
const OUT = 'C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\shots'
mkdirSync(OUT, { recursive: true })

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812, dsf: 2 },
  { name: 'mobile-390', width: 390, height: 844, dsf: 2 },
  { name: 'mobile-430', width: 430, height: 932, dsf: 2 },
  { name: 'tablet-768', width: 768, height: 1024, dsf: 2 },
  { name: 'laptop-1024', width: 1024, height: 768, dsf: 1 },
  { name: 'desktop-1280', width: 1280, height: 800, dsf: 1 },
  { name: 'desktop-1440', width: 1440, height: 900, dsf: 1 },
  { name: 'desktop-1920', width: 1920, height: 1080, dsf: 1 },
]

const problems = []

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
})

const page = await browser.newPage()

page.on('console', (msg) => {
  const type = msg.type()
  if (type === 'error' || type === 'warning') {
    const text = msg.text()
    if (text.includes('Download the React DevTools')) return
    problems.push({ kind: `console.${type}`, text })
  }
})
page.on('pageerror', (err) => problems.push({ kind: 'pageerror', text: String(err) }))
page.on('requestfailed', (req) =>
  problems.push({ kind: 'requestfailed', text: `${req.url()} — ${req.failure()?.errorText}` }),
)
page.on('response', (res) => {
  if (res.status() >= 400) problems.push({ kind: 'http', text: `${res.status()} ${res.url()}` })
})

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 60000 })
await new Promise((r) => setTimeout(r, 2500))

// ---- structural audit -------------------------------------------------
const audit = await page.evaluate(() => {
  const out = {}
  out.title = document.title
  out.h1 = [...document.querySelectorAll('h1')].map((h) => h.textContent.replace(/\s+/g, ' ').trim())
  out.headings = [...document.querySelectorAll('h1,h2,h3')].map((h) => h.tagName)
  out.imgsNoAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length
  out.brokenImgs = [...document.querySelectorAll('img')]
    .filter((i) => i.complete && i.naturalWidth === 0)
    .map((i) => i.currentSrc || i.src)
  out.emptyLinks = [...document.querySelectorAll('a')]
    .filter((a) => !a.getAttribute('href') || a.getAttribute('href') === '#' || a.getAttribute('href') === '')
    .map((a) => a.textContent.trim().slice(0, 40))
  out.buttonsNoName = [...document.querySelectorAll('button')].filter(
    (b) => !b.textContent.trim() && !b.getAttribute('aria-label') && !b.getAttribute('aria-labelledby'),
  ).length
  out.inputsNoLabel = [...document.querySelectorAll('input,select,textarea')].filter((el) => {
    if (el.type === 'hidden') return false
    const id = el.id
    return !(id && document.querySelector(`label[for="${CSS.escape(id)}"]`))
  }).map((el) => el.name || el.id || el.type)
  out.sectionIds = [...document.querySelectorAll('section[id], div[id]')]
    .map((el) => el.id)
    .filter(Boolean)
  const ids = [...document.querySelectorAll('[id]')].map((el) => el.id)
  out.duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i)
  out.ariaLabelledbyMissing = [...document.querySelectorAll('[aria-labelledby]')]
    .map((el) => el.getAttribute('aria-labelledby'))
    .filter((ref) => !document.getElementById(ref))
  out.h2Texts = [...document.querySelectorAll('h2')].map((h) => h.textContent.replace(/\s+/g, ' ').trim())
  out.docHeight = document.documentElement.scrollHeight
  return out
})

console.log('=== AUDIT ===')
console.log(JSON.stringify(audit, null, 2))

// ---- overflow check at every breakpoint -------------------------------
console.log('\n=== OVERFLOW ===')
for (const vp of VIEWPORTS) {
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: vp.dsf })
  await new Promise((r) => setTimeout(r, 900))

  const res = await page.evaluate(() => {
    const de = document.documentElement
    const scrollW = de.scrollWidth
    const clientW = de.clientWidth
    const offenders = []
    if (scrollW > clientW + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.width === 0 || r.height === 0) continue
        if (r.right > clientW + 1.5 || r.left < -1.5) {
          const cs = getComputedStyle(el)
          if (cs.position === 'fixed') continue
          offenders.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className?.baseVal ?? el.className ?? '').toString().slice(0, 90),
            left: Math.round(r.left),
            right: Math.round(r.right),
          })
        }
        if (offenders.length > 8) break
      }
    }
    return { scrollW, clientW, overflowing: scrollW > clientW + 1, offenders }
  })

  const flag = res.overflowing ? 'OVERFLOW' : 'ok'
  console.log(`${vp.name} (${vp.width}px): ${flag} scrollW=${res.scrollW} clientW=${res.clientW}`)
  if (res.offenders.length) console.log('   offenders:', JSON.stringify(res.offenders, null, 2))
}

// ---- full page screenshots -------------------------------------------
console.log('\n=== SCREENSHOTS ===')
for (const vp of VIEWPORTS) {
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 })
  await new Promise((r) => setTimeout(r, 800))
  await page.screenshot({ path: `${OUT}\\${vp.name}.png`, fullPage: true })
  console.log(`saved ${vp.name}.png`)
}

// ---- reduced motion pass ---------------------------------------------
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
await page.reload({ waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2000))
const rm = await page.evaluate(() => ({
  curtainVisible: !!document.querySelector('.z-\\[200\\]')?.offsetHeight,
  heroText: document.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim(),
  bodyVisible: document.body.innerText.includes('Laxmi Chaudhary'),
}))
console.log('\n=== REDUCED MOTION ===')
console.log(JSON.stringify(rm, null, 2))
await page.screenshot({ path: `${OUT}\\reduced-motion-1440.png`, fullPage: true })

console.log('\n=== CONSOLE / NETWORK PROBLEMS ===')
if (problems.length === 0) console.log('none')
else problems.forEach((p) => console.log(`[${p.kind}] ${p.text}`))

await browser.close()