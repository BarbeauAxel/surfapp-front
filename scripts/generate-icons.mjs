// Génère les icônes PWA depuis public/icon.svg. Usage : npm run icons
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const svg = await readFile('public/icon.svg')
const out = (name, size, inner = size) =>
  sharp(svg, { density: 384 })
    .resize(inner, inner)
    .extend({
      top: (size - inner) / 2,
      bottom: (size - inner) / 2,
      left: (size - inner) / 2,
      right: (size - inner) / 2,
      background: '#0B1F33',
    })
    .png()
    .toFile(`public/${name}`)

await out('pwa-192x192.png', 192)
await out('pwa-512x512.png', 512)
// Maskable : le motif reste dans la zone sûre (80 %)
await out('pwa-maskable-512x512.png', 512, 410)
await out('apple-touch-icon.png', 180)
console.log('Icônes générées dans public/')
