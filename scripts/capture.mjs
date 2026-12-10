// Captures d'un écran à plusieurs largeurs + test d'absence de défilement horizontal.
// Usage : node scripts/capture.mjs <nom> <chemin> [--actions=js] [--base=http://127.0.0.1:5173]
//   ex. : node scripts/capture.mjs accueil /
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const [name, path = '/'] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const opt = (k, d) =>
  process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d
const base = opt('base', 'http://127.0.0.1:5173')
const widths = opt('widths', '360,390,768,1024,1440').split(',').map(Number)
const actions = opt('actions', '')
const dir = `docs/captures/${name}`
mkdirSync(dir, { recursive: true })

const browser = await chromium.launch()
let failed = false
for (const w of widths) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: w < 768 ? 844 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  await ctx.addInitScript(() => {
    if (!location.pathname.startsWith('/bienvenue'))
      localStorage.setItem('houle:onboarding-done', '1')
  })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(700) // délai simulé des queryFn
  if (actions) {
    await page.evaluate(actions)
    await page.waitForTimeout(300)
  }
  const m = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    iw: window.innerWidth,
  }))
  const ok = m.sw <= m.iw
  if (!ok) failed = true
  await page.screenshot({ path: `${dir}/${w}.png`, fullPage: true })
  console.log(
    `${name} ${w}px  scrollWidth=${m.sw} innerWidth=${m.iw}  ${ok ? 'OK' : 'DÉBORDEMENT'}${errors.length ? '  erreurs: ' + errors.join(' | ') : ''}`,
  )
  await ctx.close()
}
await browser.close()
process.exit(failed ? 1 : 0)
