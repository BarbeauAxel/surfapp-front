// Test de mise à jour du service worker (mode « prompt »).
// Prérequis : `npm run build` puis `npm run preview -- --port 4173 --host 127.0.0.1`.
// Le script modifie temporairement un texte, rebuild, puis restaure la source et rebuild.
import { chromium } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import assert from 'node:assert/strict'

const BASE = 'http://127.0.0.1:4173'
const file = 'src/components/spots/SpotList.tsx'
const orig = readFileSync(file, 'utf8')
const banner = (p) => p.getByText('Nouvelle version disponible')
const label = (p) =>
  p
    .getByText(/^Maintenant/)
    .first()
    .textContent()

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => localStorage.setItem('houle:onboarding-done', '1'))
const p = await ctx.newPage()
try {
  await p.goto(BASE + '/', { waitUntil: 'networkidle' })
  await p.evaluate(() => navigator.serviceWorker.ready)
  await p.waitForTimeout(1500)
  assert.equal(await label(p), 'Maintenant')
  assert.equal(await banner(p).count(), 0)
  console.log('1. version initiale installée, pas de bandeau : OK')

  writeFileSync(file, orig.replace('>Maintenant<', '>Maintenant v2<'))
  execSync('npm run build', { stdio: 'ignore' })

  // Onboarding : le bandeau ne doit pas apparaître
  await p.goto(BASE + '/bienvenue', { waitUntil: 'networkidle' })
  await p.waitForTimeout(4000)
  assert.equal(await banner(p).count(), 0)
  console.log("2. aucun bandeau pendant l'onboarding : OK")

  // Formulaire d'ajout : idem
  await p.goto(BASE + '/planches/nouvelle', { waitUntil: 'networkidle' })
  await p.waitForTimeout(2000)
  assert.equal(await banner(p).count(), 0)
  console.log("3. aucun bandeau sur le formulaire d'ajout : OK")

  // Sortie de l'écran : le bandeau apparaît, sans rechargement forcé
  await p.getByRole('link', { name: 'Retour à mes planches' }).click()
  await banner(p).waitFor({ timeout: 5000 })
  console.log('4. bandeau affiché dès la sortie du formulaire : OK')

  await p.getByRole('link', { name: 'Spots' }).first().click()
  await p.waitForTimeout(800)
  assert.equal(await label(p), 'Maintenant', 'pas de rechargement forcé')
  console.log("5. ancienne version toujours affichée tant qu'on ne confirme pas : OK")

  await p.getByRole('button', { name: 'Mettre à jour' }).click()
  await p.waitForFunction(() => document.body.innerText.includes('Maintenant v2'), null, {
    timeout: 8000,
  })
  assert.equal(await banner(p).count(), 0)
  console.log('6. « Mettre à jour » applique la nouvelle version : OK')
} finally {
  writeFileSync(file, orig)
  execSync('npm run build', { stdio: 'ignore' })
  await b.close()
}
