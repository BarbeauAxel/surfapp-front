import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
mkdirSync('docs/captures/onboarding', { recursive: true })
const b = await chromium.launch()
for (const w of [360, 390, 768, 1024, 1440]) {
  const ctx = await b.newContext({
    viewport: { width: w, height: w < 768 ? 844 : 900 },
    reducedMotion: 'reduce',
  })
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push(e.message))
  await p.goto('http://127.0.0.1:5173/bienvenue', { waitUntil: 'networkidle' })
  for (let s = 1; s <= 4; s++) {
    await p.waitForTimeout(250)
    const m = await p.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      iw: innerWidth,
    }))
    console.log(
      `onboarding étape ${s} ${w}px scrollWidth=${m.sw} ${m.sw <= m.iw ? 'OK' : 'DÉBORDEMENT'}${errs.length ? ' ERR ' + errs : ''}`,
    )
    if (w === 390 || w === 1024 || w === 360)
      await p.screenshot({
        path: `docs/captures/onboarding/${w}-etape${s}.png`,
        fullPage: true,
      })
    if (s < 4) await p.getByRole('button', { name: /Commencer|Continuer/ }).click()
  }
  await ctx.close()
}
await b.close()
