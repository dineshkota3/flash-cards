// Re-opens each captured Grammatica section (persistent profile = still logged
// in), clicks any transcript toggle, and saves the full text incl. transcript.
import { chromium } from 'playwright-core'
import fs from 'node:fs'

const OUT = '/tmp/vocab-verify/grammatica-t'
fs.mkdirSync(OUT, { recursive: true })

const urls = []
for (const f of fs.readdirSync('/tmp/vocab-verify/grammatica')) {
  const text = fs.readFileSync('/tmp/vocab-verify/grammatica/' + f, 'utf8')
  const url = text.match(/^URL: (.*)$/m)?.[1]
  if (url && url.includes('/q/')) urls.push(url)
}

const ctx = await chromium.launchPersistentContext('/tmp/vocab-verify/chrome-profile', {
  channel: 'chrome',
  headless: false,
  viewport: null,
})
const page = ctx.pages()[0] ?? (await ctx.newPage())
console.log('processing', urls.length, 'sections...')
ctx.on('close', () => process.exit(0))

for (const url of urls) {
  const slug = url.split('?')[0].split('/').filter(Boolean).pop().slice(0, 4)
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
    await page.waitForTimeout(2000)
    // open any transcript toggle (tab, button, link)
    for (const label of ['Transcript', 'transcript', 'Show transcript']) {
      const el = page.getByText(label, { exact: false }).first()
      if (await el.isVisible().catch(() => false)) {
        await el.click().catch(() => {})
        await page.waitForTimeout(1500)
        break
      }
    }
    // scroll through to force lazy content
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 200))
      }
    })
    await page.waitForTimeout(800)
    const text = await page.evaluate(() => document.body.innerText)
    fs.writeFileSync(`${OUT}/${slug}.txt`, `URL: ${url}\n\n${text}`)
    console.log(`saved ${slug}.txt (${text.length} chars)`)
  } catch (err) {
    console.log(`ERROR ${slug}:`, String(err).slice(0, 120))
  }
}
console.log('done — browser stays open; close it when you like.')
