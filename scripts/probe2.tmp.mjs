import { chromium } from 'playwright-core'
const url = 'https://www.inburgeringonline.nl/en/q/5006-b-grammatica-writing-a2-sentence-structure-related-video-nbsp-order-of-the-39-rest-39'
const ctx = await chromium.launchPersistentContext('/tmp/vocab-verify/chrome-profile', {
  channel: 'chrome', headless: true, viewport: { width: 1280, height: 900 },
})
const page = ctx.pages()[0] ?? (await ctx.newPage())
await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
await page.waitForTimeout(2500)
const buttons = await page.$$eval('button', (bs) =>
  bs.map((b) => `${b.className.slice(0, 60)} :: ${b.innerText.slice(0, 40) || b.getAttribute('aria-label') || b.title || ''}`),
)
console.log(JSON.stringify(buttons, null, 1))
const transcriptish = await page.evaluate(() => {
  const hits = []
  for (const el of document.querySelectorAll('[class*="transcript" i], [id*="transcript" i], [data-*="transcript" i], [aria-label*="transcript" i]')) hits.push(`${el.tagName}:${el.className}`)
  return hits
})
console.log('transcript-ish elements:', JSON.stringify(transcriptish))
await ctx.close()
