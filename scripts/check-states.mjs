import { chromium } from 'playwright'
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => localStorage.setItem('houle:onboarding-done', '1'))
const p = await ctx.newPage()
await p.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await p.waitForTimeout(600)
await ctx.setOffline(true)
await p.waitForTimeout(300)
console.log(
  'bandeau hors ligne :',
  await p.getByText(/Hors ligne · Prévisions du/).textContent(),
)
await p.screenshot({ path: 'docs/captures/accueil/hors-ligne-390.png' })
await ctx.setOffline(false)
await p.getByRole('button', { name: 'Favoris' }).click()
await p
  .getByRole('button', { name: 'Favoris' })
  .click()
  .catch(() => {})
console.log('favoris :', await p.locator('li').count(), 'spots')
await b.close()
