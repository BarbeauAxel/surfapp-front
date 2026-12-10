// Planches : planche principale (badge, ordre, action) et formulaire d'ajout, captures aux 4 largeurs.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
const out = 'docs/captures/planches'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
let fails = 0
const check = (n, ok, i = '') => {
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${n} ${i}`)
  if (!ok) fails++
}
for (const w of [360, 390, 768, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto('http://127.0.0.1:5173/planches')
  await page.getByText('Principale', { exact: true }).waitFor()
  await page.screenshot({ path: `${out}/planches-${w}.png`, fullPage: true })
  const firstTitle = await page
    .locator('#quiver-title')
    .locator('xpath=following::h3[1]')
    .innerText()
  const mainTitle = await page
    .locator('li:has(span:text-is("Principale")) h3')
    .innerText()
  check(`@${w} la principale est en premier`, firstTitle === mainTitle, firstTitle)
  const btn = page.getByRole('button', { name: 'Définir comme principale' }).first()
  const bb = await btn.boundingBox()
  check(`@${w} zone tactile ≥ 44 px`, bb.height >= 44, String(bb.height))
  await btn.click()
  const newFirst = await page
    .locator('#quiver-title')
    .locator('xpath=following::h3[1]')
    .innerText()
  check(`@${w} définir comme principale réordonne`, newFirst !== mainTitle, newFirst)
  check(
    `@${w} une seule principale`,
    (await page.getByText('Principale', { exact: true }).count()) === 1,
  )
  check(
    `@${w} pas de défilement horizontal`,
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  )
  await page.getByRole('link', { name: 'Ajouter une planche' }).click()
  await page.getByRole('checkbox', { name: 'Définir comme planche principale' }).check()
  await page.screenshot({ path: `${out}/nouvelle-${w}.png`, fullPage: true })
  check(
    `@${w} formulaire sans défilement horizontal`,
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  )
  check(`@${w} aucune erreur console`, errors.length === 0, errors.join(' | '))
  await page.close()
}
await browser.close()
process.exit(fails ? 1 : 0)
