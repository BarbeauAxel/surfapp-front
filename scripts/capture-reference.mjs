// Captures de la maquette de référence : un PNG par écran dans docs/captures/reference/
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'

const names = ['onboarding', 'accueil', 'fiche-spot', 'planches', 'progression']
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 2400, height: 1100 } })
await page.goto(pathToFileURL('docs/maquette/maquette.html').href)
await page.evaluate(() => document.fonts.ready)
const screens = await page.locator('.screen').all()
for (const [i, s] of screens.entries()) {
  await s.screenshot({ path: `docs/captures/reference/${i + 1}-${names[i]}.png` })
}
await browser.close()
console.log('ok')
