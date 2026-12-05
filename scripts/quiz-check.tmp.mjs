import { chromium } from 'playwright-core'
const BASE = 'https://dutch-flashcards-2c5.pages.dev'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 375, height: 667 } })
await page.goto(BASE + '/login', { waitUntil: 'networkidle' })
await page.getByPlaceholder('Email').fill('dineshkota3@gmail.com')
await page.getByPlaceholder('Password').fill('qwertyuiop')
await page.getByRole('button', { name: 'Sign in' }).click()
await page.waitForURL(`${BASE}/`, { timeout: 15000 })
await page.goto(BASE + '/quiz/nl_en', { waitUntil: 'networkidle' })
await page.waitForSelector('text=Check', { timeout: 20000 })
await page.waitForTimeout(1500)
await page.screenshot({ path: '/tmp/vocab-verify/12-quiz.png' })
const btn = await page.getByRole('button', { name: 'Check' }).evaluate((el) => {
  const r = el.getBoundingClientRect()
  return { top: Math.round(r.top), bottom: Math.round(r.bottom) }
})
const vh = await page.evaluate(() => window.innerHeight)
console.log('Check button:', btn, '| viewport height:', vh, '| within viewport:', btn.bottom <= vh)
await browser.close()
