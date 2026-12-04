// Opens InburgeringOnline in a visible Chrome (persistent profile). The user
// logs in and clicks through the Grammatica sections; every visited page's
// text is saved to /tmp/vocab-verify/grammatica/<slug>.txt. Ends on browser close.
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const START = 'https://www.inburgeringonline.nl/en'
const OUT = '/tmp/vocab-verify/grammatica'
fs.mkdirSync(OUT, { recursive: true })

const ctx = await chromium.launchPersistentContext('/tmp/vocab-verify/chrome-profile', {
  channel: 'chrome',
  headless: false,
  viewport: null,
})
const page = ctx.pages()[0] ?? (await ctx.newPage())
await page.goto(START, { waitUntil: 'domcontentloaded' }).catch(() => {})

const seen = new Set()
console.log('Waiting for you to log in and browse the Grammatica sections... (close the browser window when done)')

ctx.on('close', () => {
  console.log('Browser closed — capture finished.')
  process.exit(0)
})

const tick = async () => {
  for (const p of ctx.pages()) {
    const url = p.url()
    if (!url.includes('inburgeringonline.nl') || seen.has(url)) continue
    seen.add(url)
    if (/register|login|signin/i.test(url) || /Complete your order|I agree to the Terms/.test(await p.evaluate(() => document.body.innerText).catch(() => ''))) {
      console.log('skip (auth page):', url)
      continue
    }
    await p.waitForTimeout(2500)
    const text = await p.evaluate(() => document.body.innerText).catch(() => '')
    if (text.length < 300) continue
    const slug = url.split('?')[0].split('/').filter(Boolean).pop() || 'page'
    fs.writeFileSync(`${OUT}/${slug}.txt`, `URL: ${url}\n\n${text}`)
    console.log(`saved ${slug}.txt (${text.length} chars)`)
  }
}
const loop = setInterval(() => void tick(), 2000)
ctx.on('close', () => clearInterval(loop))
