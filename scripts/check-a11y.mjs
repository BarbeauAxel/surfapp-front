// Contrôles d'accessibilité automatisés (sans dépendance) sur toutes les routes.
import { chromium } from 'playwright'
const routes = [
  '/',
  '/spots/sauveterre',
  '/planches',
  '/planches/nouvelle',
  '/progression',
  '/profil',
  '/bienvenue',
]
const b = await chromium.launch()
let problems = 0
for (const r of routes) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
  await ctx.addInitScript(() => {
    if (!location.pathname.startsWith('/bienvenue'))
      localStorage.setItem('houle:onboarding-done', '1')
  })
  const p = await ctx.newPage()
  await p.goto('http://127.0.0.1:5173' + r, { waitUntil: 'networkidle' })
  await p.waitForTimeout(700)
  const issues = await p.evaluate(() => {
    const out = []
    const visible = (el) =>
      !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length) &&
      getComputedStyle(el).visibility !== 'hidden'
    const name = (el) =>
      (
        el.getAttribute('aria-label') ||
        el.getAttribute('aria-labelledby') ||
        el.textContent ||
        el.labels?.[0]?.textContent ||
        el.getAttribute('title') ||
        ''
      ).trim()
    document
      .querySelectorAll(
        'button, a[href], input, select, textarea, [role=button], [role=tab], [role=switch]',
      )
      .forEach((el) => {
        if (!name(el)) out.push('sans nom accessible : ' + el.outerHTML.slice(0, 90))
      })
    document.querySelectorAll('img:not([alt])').forEach((el) => out.push('img sans alt'))
    const h1 = document.querySelectorAll('h1')
    if (h1.length !== 1) out.push(`${h1.length} balises h1`)
    // zones tactiles ≥ 44 px (éléments interactifs visibles, hors cases masquées sr-only)
    document.querySelectorAll('button, a[href], select').forEach((el) => {
      if (!visible(el)) return
      const r = el.getBoundingClientRect()
      if (r.height < 43.5 && !el.closest('.sr-only')) {
        // pseudo-élément ::before étend la zone des chips : on tolère 36 px de hauteur visuelle
        if (!(r.height >= 35.5 && /before:/.test(el.className)))
          out.push(
            `cible tactile ${Math.round(r.width)}×${Math.round(r.height)} : ${name(el).slice(0, 30)}`,
          )
      }
    })
    document
      .querySelectorAll('input:not([type=radio]):not([type=checkbox]), select')
      .forEach((el) => {
        if (parseFloat(getComputedStyle(el).fontSize) < 16)
          out.push('police < 16px : ' + el.id)
      })
    return out
  })
  console.log(r, issues.length ? '\n  - ' + issues.join('\n  - ') : 'OK')
  problems += issues.length
  await ctx.close()
}
await b.close()
process.exit(problems ? 1 : 0)
