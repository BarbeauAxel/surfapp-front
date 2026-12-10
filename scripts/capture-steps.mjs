// Captures de chaque étape de l'onboarding aux 4 largeurs, avec contrôle du défilement horizontal.
// Usage : node scripts/capture-steps.mjs   (serveur de dev sur 127.0.0.1:5173)
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const out = 'docs/captures/onboarding'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
let bad = 0
for (const w of [360, 390, 768, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  await page.goto('http://127.0.0.1:5173/bienvenue')
  for (let step = 1; step <= 5; step++) {
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${out}/etape-${step}-${w}.png`, fullPage: true })
    const ok = await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    )
    if (!ok) bad++
    console.log(`étape ${step} @${w} ${ok ? 'OK' : 'DÉBORDEMENT'}`)
    if (step < 5) await page.getByRole('button', { name: /Commencer|Continuer/ }).click()
  }
  await page.close()
}
await browser.close()
process.exit(bad ? 1 : 0)
