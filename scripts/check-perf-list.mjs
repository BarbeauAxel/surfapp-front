// Test de charge : 44 → ~528 lignes (DOM dupliqué) pour vérifier que content-visibility garde le rendu rapide.
import { chromium } from 'playwright'
const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => {
  localStorage.setItem('houle:onboarding-done', '1')
})
const p = await ctx.newPage()
await p.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
await p.getByRole('button', { name: /Pays de la Loire/ }).click()
await p.getByText('Toute la France').first().click()
await p.waitForTimeout(1000)
const res = await p.evaluate(async () => {
  const host = document.querySelector(
    'main section[aria-labelledby=spots-title] > div.flex.flex-col.gap-1',
  )
  const base = [...host.children]
  for (let i = 0; i < 11; i++) base.forEach((n) => host.appendChild(n.cloneNode(true)))
  const rows = document.querySelectorAll('main li').length
  const t0 = performance.now()
  document.body.offsetHeight
  const layout = performance.now() - t0
  // défilement : mesure des images perdues
  let frames = 0,
    long = 0,
    last = performance.now()
  await new Promise((resolve) => {
    const end = performance.now() + 2000
    const step = () => {
      const n = performance.now()
      if (n - last > 24) long++
      last = n
      frames++
      window.scrollBy(0, 60)
      if (n < end) requestAnimationFrame(step)
      else resolve()
    }
    requestAnimationFrame(step)
  })
  return { rows, layout: Math.round(layout), frames, longFrames: long }
})
console.log(res)
await b.close()
