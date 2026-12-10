const nf1 = new Intl.NumberFormat('fr-FR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})
const nf0 = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0,
  useGrouping: 'always',
})
const nfAuto = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

/** 1.4 → « 1,4 » (une décimale fixe) */
export const fr1 = (n: number) => nf1.format(n)

/** 1240 → « 1 240 » (espace insécable fine) */
export const fr0 = (n: number) => nf0.format(n)

/** 1 → « 1 », 1.2 → « 1,2 » (décimale seulement si utile) */
export const frAuto = (n: number) => nfAuto.format(n)

/** « 1,0–1,4 m » */
export const waveRange = (min: number, max: number) => `${fr1(min)}–${fr1(max)} m`

/** « 32 min » ou « 1 h 05 » */
export function driveLabel(minutes: number) {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = String(minutes % 60).padStart(2, '0')
  return `${h} h ${m}`
}

const dateFmt = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

/** « Jeudi 10 décembre » */
export function longDate(d: Date = new Date()) {
  const s = dateFmt.format(d)
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** « Nord-Est » → « NE », « Ouest » → « O » */
export function cardinalShort(direction: string) {
  return direction
    .split(/[-\s]/)
    .map((w) => w.charAt(0).toUpperCase())
    .join('')
}
