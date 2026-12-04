import { chromium } from 'playwright-core'
const url = 'https://www.inburgeringonline.nl/en/q/5006-b-grammatica-writing-a2-sentence-structure-related-video-nbsp-order-of-the-39-rest-39'
const ctx = await chromium.launchPersistentContext('/tmp/vocab-verify/chrome-profile', {
  channel: 'chrome', headless: true, viewport: { width: 1280, height: 900 },
})
const page = ctx.pages()[0] ?? (await ctx.newPage())
await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
await page.waitForTimeout(2500)
const frames = page.frames().map((f) => f.url())
console.log('frames:', frames.filter(Boolean))
const links = await page.$$eval('a', (as) => as.map((a) => `${a.innerText.slice(0, 40)} → ${a.href}`).filter((t) => t.length > 20))
console.log('links with text:', JSON.stringify(links.slice(0, 12), null, 1))
const videos = await page.$$eval('video, iframe, [class*="player"], [class*="video"]', (els) =>
  els.map((e) => `${e.tagName}.${e.className} src=${e.src || '(none)'}`).slice(0, 8),
)
console.log('video elements:', JSON.stringify(videos, null, 1))
await ctx.close()
