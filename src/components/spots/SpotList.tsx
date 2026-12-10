import { useState } from 'react'
import { useSpots } from '../../api/hooks'
import { Chip, Skeleton } from '../ui/primitives'
import { SpotRow } from './SpotRow'

type Filter = 'all' | 'favorites' | 'beginner'

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'favorites', label: 'Favoris' },
  { value: 'beginner', label: 'Débutant OK' },
]

export function SpotList() {
  const { data: spots } = useSpots()
  const [filter, setFilter] = useState<Filter>('all')

  const visible = spots?.filter((s) =>
    filter === 'favorites'
      ? s.favorite
      : filter === 'beginner'
        ? s.beginnerFriendly
        : true,
  )

  return (
    <section aria-labelledby="spots-title" className="flex flex-col gap-3 pt-4">
      <div className="flex items-baseline justify-between">
        <h2 id="spots-title" className="text-lg font-extrabold">
          Spots de Vendée
        </h2>
        <span className="text-[13px] text-slate">Maintenant</span>
      </div>
      <div
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:px-0"
        role="group"
        aria-label="Filtrer les spots"
      >
        {filters.map((f) => (
          <Chip
            key={f.value}
            selected={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </Chip>
        ))}
      </div>
      <p className="sr-only" role="status">
        {visible ? `${visible.length} spots affichés` : 'Chargement des spots'}
      </p>
      {!visible ? (
        <div className="grid gap-2 pb-6 lg:grid-cols-2">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-[68px] rounded-[14px] bg-white" />
          ))}
        </div>
      ) : (
        <ul className="grid gap-2 pb-6 lg:grid-cols-2">
          {visible.map((s) => (
            <li key={s.id}>
              <SpotRow spot={s} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
