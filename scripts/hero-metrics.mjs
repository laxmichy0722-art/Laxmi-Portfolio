import puppeteer from 'puppeteer-core'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = process.env.BASE_URL || 'http://localhost:4173'
const widths = (process.env.WIDTHS || '375,390,430,768,1024,1280,1440,1920')
  .split(',')
  .map(Number)

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const page = await browser.newPage()

for (const w of widths) {
  await page.setViewport({ width: w, height: w < 500 ? 800 : 900, deviceScaleFactor: 1 })
  await page.goto(BASE, { waitUntil: 'networkidle0' })
  await new Promise((r) => setTimeout(r, 2200))

  const data = await page.evaluate(() => {
    const hero = document.getElementById('home')
    const shell = hero.querySelector('.shell')
    const kids = [...shell.children]
    const main = shell.children[1]
    const parts = [...main.children].map((el) => ({
      cls: String(el.className).slice(0, 28),
      h: Math.round(el.getBoundingClientRect().height),
      w: Math.round(el.getBoundingClientRect().width),
    }))
    return {
      hero: Math.round(hero.getBoundingClientRect().height),
      vh: window.innerHeight,
      sectionKids: [...hero.children].map((el) => ({
        cls: String(el.className).slice(0, 24),
        h: Math.round(el.getBoundingClientRect().height),
      })),
      shellH: Math.round(shell.getBoundingClientRect().height),
      shellPad: getComputedStyle(shell).paddingTop,
      mainPad: getComputedStyle(main).paddingTop,
      strips: kids
        .filter((el) => el !== main)
        .map((el) => Math.round(el.getBoundingClientRect().height)),
      cols: parts,
    }
  })

  const ratio = (data.hero / data.vh).toFixed(2)
  console.log(
    `${w}px  hero=${data.hero} (${ratio}x vh)  shell=${data.shellH}  sectionKids=[${data.sectionKids
      .map((k) => `${k.h}:${k.cls}`)
      .join(' | ')}]  strips=[${data.strips.join(', ')}]  cols=${data.cols
      .map((c) => `${c.h}h@${c.w}w`)
      .join(' | ')}`,
  )
}

await browser.close()