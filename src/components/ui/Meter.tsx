import { cn } from '../../lib/cn'

/**
 * Jauge horizontale. Remplissage animé par `transform: scaleX` (pas de `width`).
 * `value` entre 0 et 100.
 */
export function Meter({
  value,
  trackClassName = 'bg-line',
  fillClassName = 'bg-sea',
  height = 6,
  label,
}: {
  value: number
  trackClassName?: string
  fillClassName?: string
  height?: number
  label?: string
}) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label}
      className={cn('overflow-hidden rounded-full', trackClassName)}
      style={{ height }}
    >
      <div
        className={cn('animate-meter-in h-full origin-left rounded-full', fillClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
