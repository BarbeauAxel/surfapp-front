import { useId } from 'react'
import { useRegions } from '../../api/hooks'
import { cn } from '../../lib/cn'
import { facadeLabel } from '../../lib/labels'
import { ALL_REGIONS } from '../../lib/zoneStore'
import { ChoiceCard } from '../ui/ChoiceCard'
import { Skeleton } from '../ui/primitives'

/** Liste de choix d'une région (boutons radio). `withAll` ajoute « Toute la France ». */
export function RegionList({
  value,
  onChange,
  withAll = false,
  className,
}: {
  value: string
  onChange: (regionId: string) => void
  withAll?: boolean
  className?: string
}) {
  const { data: regions } = useRegions()
  const name = useId()

  if (!regions) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-14" />
        ))}
      </div>
    )
  }

  const total = regions.reduce((n, r) => n + r.spotCount, 0)
  const rows = [
    ...(withAll
      ? [{ id: ALL_REGIONS, name: 'Toute la France', sub: `${total} spots` }]
      : []),
    ...regions.map((r) => ({
      id: r.id,
      name: r.name,
      sub: `${facadeLabel[r.facade]} · ${r.spotCount} spots`,
    })),
  ]

  return (
    <fieldset className={cn('flex flex-col gap-2', className)}>
      <legend className="sr-only">Région</legend>
      {rows.map((r) => (
        <ChoiceCard
          key={r.id}
          name={name}
          checked={value === r.id}
          onChange={() => onChange(r.id)}
          className="min-h-14 py-2"
        >
          <span className="flex flex-col gap-0.5">
            <span className="text-[15px] font-extrabold">{r.name}</span>
            <span className="text-xs text-slate">{r.sub}</span>
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'size-5 shrink-0 rounded-full bg-white',
              value === r.id ? 'border-[6px] border-sea' : 'border-2 border-control',
            )}
          />
        </ChoiceCard>
      ))}
    </fieldset>
  )
}
