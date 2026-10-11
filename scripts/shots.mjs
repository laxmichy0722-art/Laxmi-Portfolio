import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173'
const OUT = 'C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\sections'
mkdirSync(OUT, { recursive: true })

const width = Number(process.env.W || 1440)
const height = Number(process.env.H || 900)
const tag = process.env.TAG || `${width}`

const SECTIONS = [
  'home',
  'about',
  'services',
  'work',
  'gallery',
  'websites',
  'skills',
  'process',
  'journey',
  'contact',
]

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage()
await page.setViewport({ width, height, deviceScaleFactor: 1 })
await page.goto(BASE, { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 2500))

for (const id of SECTIONS) {
  const box = await page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId)
    if (!el) return null
    el.scrollIntoView({ behavior: 'instant', block: 'start' })
    window.scrollBy(0, -70)
    return true
  }, id)
  if (!box) {
    console.log(`missing #${id}`)
    continue
  }
  await new Promise((r) => setTimeout(r, 1400))
  await page.screenshot({ path: `${OUT}\\${tag}-${id}.png` })
  console.log(`saved ${tag}-${id}.png`)
}

// footer
await page.evaluate(() => {
  document.querySelector('footer')?.scrollIntoView({ behavior: 'instant', block: 'start' })
})
await new Promise((r) => setTimeout(r, 1200))
await page.screenshot({ path: `${OUT}\\${tag}-footer.png` })
console.log(`saved ${tag}-footer.png`)

await browser.close()