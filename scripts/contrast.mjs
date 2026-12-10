// Rapport de contraste WCAG des couples texte/fond utilisés (seuil 4,5:1 texte, 3:1 composants).
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const pairs = [
  ['slate sur foam', '#5B6B7C', '#F2F5F8'],
  ['slate sur blanc', '#5B6B7C', '#FFFFFF'],
  ['mist sur ink', '#A9BCD0', '#0B1F33'],
  ['mist sur ink-2', '#A9BCD0', '#17344F'],
  ['sea sur blanc', '#1667C4', '#FFFFFF'],
  ['blanc sur sea', '#FFFFFF', '#1667C4'],
  ['sea sur sea-soft', '#1667C4', '#E3EEFA'],
  ['q-tres-bon sur sea-soft', '#0F4C9A', '#E3EEFA'],
  ['faible', '#9A3A0E', '#FDE8DD'],
  ['correct', '#6B4F00', '#FFF3C7'],
  ['bon', '#0E6B43', '#D9F2E6'],
  ['très bon', '#0F4C9A', '#D6E8FF'],
  ['q-faible-fg sur blanc', '#9A3A0E', '#FFFFFF'],
  ['q-bon-fg sur blanc', '#0E6B43', '#FFFFFF'],
  ['q-correct-fg sur blanc', '#6B4F00', '#FFFFFF'],
  ['q-tres-bon-fg sur blanc', '#0F4C9A', '#FFFFFF'],
  ['sky sur ink', '#8EC5FF', '#0B1F33'],
  ['mint sur ink', '#5FD39B', '#0B1F33'],
  ['sun sur ink-2', '#FFB547', '#17344F'],
  ['ink sur mint', '#0B1F33', '#5FD39B'],
  ['texte 3D2300 sur sun', '#3D2300', '#FFB547'],
  ['C9D6E3 sur ink-2', '#C9D6E3', '#17344F'],
  ['slate sur sea-soft', '#5B6B7C', '#E3EEFA'],
  ['slate sur line', '#5B6B7C', '#E3E9EF'],
  ['bordure C3CED9 sur blanc (composant)', '#C3CED9', '#FFFFFF'],
  ['sea sur blanc (focus)', '#1667C4', '#FFFFFF'],
  ['sky sur ink (focus)', '#8EC5FF', '#0B1F33'],
]
for (const [n, f, b] of pairs) console.log(ratio(f, b).toFixed(2).padStart(6), n)
