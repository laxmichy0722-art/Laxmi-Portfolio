import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173'
const OUT = 'C:\\Users\\BISHAL\\AppData\\Local\\Temp\\opencode\\routes'
mkdirSync(OUT, { recursive: true })

const width = Number(process.env.W || 1440)
const height = Number(process.env.H || 900)
const routes = (process.env.ROUTES || '/,/about,/services,/work,/skills,/journey,/contact,/work/aurora-branding,/nope').split(',')

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage()
await page.setViewport({ width, height, deviceScaleFactor: 1 })

const problems = []
page.on('console', (m) => {
  if (m.type() === 'error') problems.push(`[console] ${m.text()}`)
})
page.on('pageerror', (e) => problems.push(`[pageerror] ${e.message}`))
page.on('requestfailed', (r) => problems.push(`[reqfail] ${r.url()} ${r.failure()?.errorText}`))

for (const route of routes) {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle0' })
  await new Promise((r) => setTimeout(r, 2600))
  const info = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.textContent.trim().slice(0, 60),
    sections: [...document.querySelectorAll('main section')].map((s) => s.id).filter(Boolean),
    scrollH: document.documentElement.scrollHeight,
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
  }))
  const name = route === '/' ? 'home' : route.replace(/\//g, '-').replace(/^-/, '')
  await page.screenshot({ path: `${OUT}\\${width}-${name}.png`, fullPage: false })
  console.log(
    `${route.padEnd(26)} title="${info.title.slice(0, 46)}" h1="${info.h1}" sections=[${info.sections.join(', ')}] height=${info.scrollH} overflowX=${info.overflowX}`,
  )
}

console.log(problems.length ? `\nPROBLEMS:\n${problems.join('\n')}` : '\nno console/network errors')
await browser.close()