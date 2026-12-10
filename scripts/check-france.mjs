import { chromium } from 'playwright'
const b = await chromium.launch()
for (const [w, h] of [
  [390, 844],
  [1440, 900],
]) {
  const ctx = await b.newContext({
    viewport: { width: w, height: h },
    reducedMotion: 'reduce',
  })
  await ctx.addInitScript(() => localStorage.setItem('houle:onboarding-done', '1'))
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push(e.message))
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  await p.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
  await p.waitForTimeout(800)
  await p.screenshot({
    path: `docs/captures/accueil/france-region-${w}.png`,
    fullPage: true,
  })
  await p
    .getByRole('button', { name: /Pays de la Loire/ })
    .first()
    .click()
  await p.waitForTimeout(400)
  await p.screenshot({ path: `docs/captures/accueil/france-selecteur-${w}.png` })
  await p
    .getByLabel('Toute la France')
    .check({ force: true })
    .catch(async () => {
      await p.getByText('Toute la France').first().click()
    })
  await p.waitForTimeout(900)
  console.log(
    w,
    'dialog ouvert après choix :',
    await p.locator('dialog[open]').count(),
    '| groupes :',
    await p.locator('h3').count(),
  )
  await p.screenshot({
    path: `docs/captures/accueil/france-tout-${w}.png`,
    fullPage: false,
  })
  await p.getByRole('searchbox').fill('hossegor')
  await p.waitForTimeout(900)
  console.log(
    w,
    'recherche hossegor ->',
    await p.locator('main li a').count(),
    'résultat(s)',
    errs.length ? errs : '',
  )
  await p.getByRole('searchbox').fill('zzzz')
  await p.waitForTimeout(900)
  console.log(w, 'vide :', await p.getByText(/Aucun spot pour/).count())
  const m = await p.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: innerWidth,
  }))
  console.log(w, 'overflow', m.sw <= m.iw ? 'OK' : 'KO')
  await ctx.close()
}
await b.close()
