// Profil : édition des mesures par roue et de la zone, captures aux 4 largeurs.
// Prérequis : serveur de dev sur 127.0.0.1:5173.
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const out = 'docs/captures/profil'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
let fails = 0
const check = (name, ok, info = '') => {
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name} ${info}`)
  if (!ok) fails++
}
for (const w of [360, 390, 768, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto('http://127.0.0.1:5173/profil')
  await page.getByRole('button', { name: 'Modifier : Poids' }).waitFor()
  await page.screenshot({ path: `${out}/profil-${w}.png`, fullPage: true })

  await page.getByRole('button', { name: 'Modifier : Poids' }).click()
  const spin = page.getByRole('spinbutton', { name: 'Poids' })
  await spin.waitFor()
  await page.waitForTimeout(500)
  const start = Number(await spin.getAttribute('aria-valuenow'))
  await page.screenshot({ path: `${out}/profil-poids-${w}.png` })
  await spin.focus()
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('ArrowUp')
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: 'Valider' }).click()
  await page.waitForTimeout(300)
  const shown = await page.getByRole('button', { name: 'Modifier : Poids' }).innerText()
  check(
    `@${w} poids ${start} → ${start + 2}`,
    shown.includes(String(start + 2)),
    shown.trim(),
  )

  await page.getByRole('button', { name: 'Modifier : Zone habituelle' }).click()
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${out}/profil-zone-${w}.png` })
  await page.getByRole('radio', { name: /Bretagne/ }).click({ force: true })
  await page.waitForTimeout(300)
  const zone = await page
    .getByRole('button', { name: 'Modifier : Zone habituelle' })
    .innerText()
  check(`@${w} zone → Bretagne`, zone.includes('Bretagne'), zone.trim())

  check(
    `@${w} pas de défilement horizontal`,
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  )
  check(`@${w} aucune erreur console`, errors.length === 0, errors.join(' | '))
  await page.close()
}
await browser.close()
process.exit(fails ? 1 : 0)
