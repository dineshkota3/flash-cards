import { chromium } from 'playwright-core'
import fs from 'node:fs'
const urls = []
for (const f of fs.readdirSync('/tmp/vocab-verify/grammatica')) {
  const text = fs.readFileSync('/tmp/vocab-verify/grammatica/' + f, 'utf8')
  const url = text.match(/^URL: (.*)$/m)?.[1]
  if (url && url.includes('/q/')) urls.push({ slug: url.split('?')[0].split('/').filter(Boolean).pop().slice(0, 4), url })
}
const ctx = await chromium.launchPersistentContext('/tmp/vocab-verify/chrome-profile', {
  channel: 'chrome', headless: true, viewport: { width: 1280, height: 900 },
})
const page = ctx.pages()[0] ?? (await ctx.newPage())
const out = []
for (const { slug, url } of urls) {
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 })
    await page.waitForTimeout(1500)
    const ids = await page.evaluate(() => {
      const ids = new Set()
      for (const el of document.querySelectorAll('iframe[src*="youtube"], iframe[src*="youtu.be"]')) {
        const m = el.src.match(/embed\/([A-Za-z0-9_-]+)/)
        if (m) ids.add(m[1])
      }
      return [...ids]
    })
    out.push({ slug, ids })
    console.log(slug, ids.length ? ids : '(no youtube video)')
  } catch (e) {
    console.log(slug, 'ERROR', String(e).slice(0, 80))
  }
}
fs.writeFileSync('/tmp/vocab-verify/yt-ids.json', JSON.stringify(out, null, 1))
await ctx.close()
