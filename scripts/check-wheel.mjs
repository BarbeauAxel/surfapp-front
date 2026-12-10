// Teste le composant WheelPicker via l'onboarding (étape 2) : molette, glisser, clic, clavier, aria.
// Prérequis : serveur de dev sur 127.0.0.1:5173.
import { chromium } from 'playwright'

const base = 'http://127.0.0.1:5173'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
const errors = []
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('pageerror', (e) => errors.push(String(e)))
let fails = 0
const check = (name, ok, info = '') => {
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name} ${info}`)
  if (!ok) fails++
}

await page.goto(`${base}/bienvenue`)
await page.getByRole('button', { name: 'Commencer' }).click()
const spin = (label) => page.getByRole('spinbutton', { name: label })
const val = async (label) => Number(await spin(label).getAttribute('aria-valuenow'))

check('âge par défaut 25', (await val('Âge')) === 25)
check('taille par défaut 175', (await val('Taille')) === 175)
check('poids par défaut 70', (await val('Poids')) === 70)
check(
  'bornes aria',
  (await spin('Poids').getAttribute('aria-valuemin')) === '30' &&
    (await spin('Poids').getAttribute('aria-valuemax')) === '150',
)
check(
  'valuetext',
  (await spin('Poids').getAttribute('aria-valuetext')) === '70 kilogrammes',
)

// clavier
await spin('Poids').focus()
await page.keyboard.press('ArrowUp')
await page.waitForTimeout(400)
check('ArrowUp +1', (await val('Poids')) === 71, String(await val('Poids')))
await page.keyboard.press('PageDown')
await page.waitForTimeout(400)
check('PageDown -10', (await val('Poids')) === 61, String(await val('Poids')))
await page.keyboard.press('Home')
await page.waitForTimeout(500)
check('Home = min', (await val('Poids')) === 30, String(await val('Poids')))
await page.keyboard.press('End')
await page.waitForTimeout(800)
check('End = max', (await val('Poids')) === 150, String(await val('Poids')))
check(
  'valuetext maj',
  (await spin('Poids').getAttribute('aria-valuetext')) === '150 kilogrammes',
)

// molette souris
const box = await spin('Âge').boundingBox()
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
await page.mouse.wheel(0, 200)
await page.waitForTimeout(800)
const afterWheel = await val('Âge')
check('molette change la valeur', afterWheel > 25, String(afterWheel))

// glisser à la souris (vers le haut = valeurs plus grandes)
const tb = await spin('Taille').boundingBox()
const cx = tb.x + tb.width / 2
const cy = tb.y + tb.height / 2
await page.mouse.move(cx, cy)
await page.mouse.down()
await page.mouse.move(cx, cy - 40, { steps: 6 })
await page.mouse.move(cx, cy - 80, { steps: 6 })
await page.mouse.up()
await page.waitForTimeout(800)
const afterDrag = await val('Taille')
check('glisser change la valeur (+2)', afterDrag === 177, String(afterDrag))

// clic sur une valeur visible (2 lignes sous le centre = valeur +2)
const before = await val('Taille')
await page.mouse.click(cx, cy + 80)
await page.waitForTimeout(800)
const afterClick = await val('Taille')
check('clic recentre la valeur', afterClick === before + 2, `${before} -> ${afterClick}`)

check(
  'pas de défilement horizontal',
  await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
)
check('aucune erreur console', errors.length === 0, errors.join(' | '))
await browser.close()
process.exit(fails ? 1 : 0)
