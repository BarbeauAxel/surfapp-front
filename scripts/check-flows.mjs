import { chromium } from 'playwright'
const b = await chromium.launch()
// Android/PC : événement simulé
let ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => localStorage.setItem('houle:onboarding-done', '1'))
let p = await ctx.newPage()
await p.goto('http://127.0.0.1:5173/profil', { waitUntil: 'networkidle' })
await p.evaluate(() => {
  const e = new Event('beforeinstallprompt')
  e.prompt = async () => {}
  e.userChoice = Promise.resolve({ outcome: 'accepted' })
  window.dispatchEvent(e)
})
await p.waitForTimeout(500)
console.log(
  'bouton Installer visible :',
  await p.getByRole('button', { name: /Installer/ }).count(),
)
await p.screenshot({ path: 'docs/captures/profil/install-android.png', fullPage: true })
await ctx.close()
// iOS
ctx = await b.newContext({
  viewport: { width: 390, height: 844 },
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
})
await ctx.addInitScript(() => localStorage.setItem('houle:onboarding-done', '1'))
p = await ctx.newPage()
await p.goto('http://127.0.0.1:5173/profil', { waitUntil: 'networkidle' })
await p.waitForTimeout(600)
console.log('aide iOS visible :', await p.getByText('Sur l’écran d’accueil').count())
await p.screenshot({ path: 'docs/captures/profil/install-ios.png', fullPage: true })
// premier lancement : redirection
ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
p = await ctx.newPage()
await p.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
console.log('premier lancement ->', new URL(p.url()).pathname)
await p.goto('http://127.0.0.1:5173/spots/inconnu', { waitUntil: 'networkidle' })
await p.waitForTimeout(600)
console.log('spot inconnu :', await p.getByText('Spot introuvable').count(), ' ; 404 :')
await p.goto('http://127.0.0.1:5173/nimporte', { waitUntil: 'networkidle' })
console.log(await p.getByText('Cette page n’existe pas').count())
await b.close()
