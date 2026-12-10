import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
const file = 'src/components/spots/SpotList.tsx'
const orig = readFileSync(file, 'utf8')
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => localStorage.setItem('houle:onboarding-done', '1'))
const p = await ctx.newPage()
await p.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
await p.evaluate(() => navigator.serviceWorker.ready)
await p.waitForTimeout(1500)
console.log(
  'avant   :',
  await p
    .getByText(/^Maintenant/)
    .first()
    .textContent(),
  '| contrôlé par le SW :',
  await p.evaluate(() => !!navigator.serviceWorker.controller),
)
try {
  writeFileSync(file, orig.replace('>Maintenant<', '>Maintenant v2<'))
  execSync('npm run build', { stdio: 'ignore' })
  await p.reload({ waitUntil: 'networkidle' })
  await p.waitForTimeout(4000) // installation + activation du nouveau SW, rechargement automatique
  const txt = await p
    .getByText(/^Maintenant/)
    .first()
    .textContent()
  console.log('après 1 rechargement + attente :', txt)
  if (!txt.includes('v2')) {
    await p.reload({ waitUntil: 'networkidle' })
    await p.waitForTimeout(1500)
    console.log(
      'après un 2e rechargement :',
      await p
        .getByText(/^Maintenant/)
        .first()
        .textContent(),
    )
  }
} finally {
  writeFileSync(file, orig)
  execSync('npm run build', { stdio: 'ignore' })
}
await b.close()
