import { useMemo, useState, type ReactNode } from 'react'
import { useRegions, useSpots, useZone } from '../../api/hooks'
import { useDebounced } from '../../lib/useDebounced'
import type { SpotSort, SpotSummary } from '../../types'
import { SearchIcon } from '../ui/icons'
import { Chip, SegmentedControl, Skeleton } from '../ui/primitives'
import { SpotRow } from './SpotRow'

type Filter = 'all' | 'favorites' | 'beginner'

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'favorites', label: 'Favoris' },
  { value: 'beginner', label: 'Débutant OK' },
]

const sorts: { value: SpotSort; label: string }[] = [
  { value: 'score', label: 'Meilleur score' },
  { value: 'distance', label: 'Plus proches' },
]

// Rendu différé des lignes hors écran : fluide avec des centaines de spots, sans dépendance.
const lazyRow = '[content-visibility:auto] [contain-intrinsic-size:auto_92px]'

function Empty({
  title,
  text,
  action,
}: {
  title: string
  text: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl border border-dashed border-edge px-6 py-10 text-center">
      <p className="text-[15px] font-extrabold">{title}</p>
      <p className="max-w-xs text-[13px] text-slate">{text}</p>
      {action}
    </div>
  )
}

export function SpotList() {
  const { viewRegionId, isAll } = useZone()
  const { data: regions } = useRegions()
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<SpotSort>('score')
  const [text, setText] = useState('')
  const query = useDebounced(text.trim(), 200)

  const { data: spots } = useSpots({
    regionId: isAll ? undefined : viewRegionId,
    query: query || undefined,
    sort,
  })

  const regionName = useMemo(
    () => new Map(regions?.map((r) => [r.id, r.name]) ?? []),
    [regions],
  )

  const visible = useMemo(
    () =>
      spots?.filter((s) =>
        filter === 'favorites'
          ? s.favorite
          : filter === 'beginner'
            ? s.beginnerFriendly
            : true,
      ),
    [spots, filter],
  )

  // Toute la France sans recherche : groupes par région, dans l'ordre d'apparition du tri.
  const grouped = isAll && !query
  const groups = useMemo(() => {
    if (!visible || !grouped) return []
    const map = new Map<string, SpotSummary[]>()
    for (const s of visible) map.set(s.regionId, [...(map.get(s.regionId) ?? []), s])
    return [...map.entries()]
  }, [visible, grouped])

  const showRegion = isAll && !grouped

  return (
    <section aria-labelledby="spots-title" className="flex flex-col gap-3 pt-4">
      <div className="flex items-baseline justify-between">
        <h2 id="spots-title" className="text-lg font-extrabold">
          {isAll ? 'Spots de France' : `Spots · ${regionName.get(viewRegionId) ?? ''}`}
        </h2>
        <span className="text-[13px] text-slate">Maintenant</span>
      </div>

      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="relative">
          <label htmlFor="spot-search" className="sr-only">
            Rechercher un spot ou une ville
          </label>
          <SearchIcon
            size={18}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate"
          />
          <input
            id="spot-search"
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Rechercher un spot ou une ville"
            autoComplete="off"
            enterKeyHint="search"
            className="h-12 w-full rounded-xl border-[1.5px] border-edge bg-white pr-3 pl-10 text-base font-semibold outline-none placeholder:font-medium placeholder:text-slate focus:border-sea"
          />
        </div>
        <SegmentedControl
          label="Trier les spots"
          value={sort}
          onChange={setSort}
          options={sorts}
          onFoam
          className="lg:w-72"
        />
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
            <Skeleton key={i} className="h-[84px] rounded-[14px] bg-white" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        query ? (
          <Empty
            title={`Aucun spot pour « ${query} »`}
            text="Vérifie l’orthographe ou cherche une ville voisine."
            action={
              <button
                type="button"
                onClick={() => setText('')}
                className="mt-2 min-h-11 rounded-full px-4 text-[13px] font-extrabold text-sea"
              >
                Effacer la recherche
              </button>
            }
          />
        ) : filter === 'favorites' ? (
          <Empty
            title="Aucun favori ici pour l’instant"
            text="Touche l’étoile sur la fiche d’un spot pour le retrouver ici."
          />
        ) : (
          <Empty
            title="Aucun spot ne correspond"
            text="Essaie un autre filtre ou une autre région."
          />
        )
      ) : grouped ? (
        <div className="flex flex-col gap-1 pb-6">
          {groups.map(([regionId, list]) => (
            <section key={regionId} aria-label={regionName.get(regionId)}>
              <h3 className="sticky top-0 z-10 flex items-baseline justify-between bg-foam/95 py-2 text-[13px] font-extrabold backdrop-blur">
                {regionName.get(regionId) ?? regionId}
                <span className="font-semibold text-slate">{list.length} spots</span>
              </h3>
              <ul className="grid gap-2 lg:grid-cols-2">
                {list.map((s) => (
                  <li key={s.id} className={lazyRow}>
                    <SpotRow spot={s} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <ul className="grid gap-2 pb-6 lg:grid-cols-2">
          {visible.map((s) => (
            <li key={s.id} className={lazyRow}>
              <SpotRow
                spot={s}
                regionName={showRegion ? regionName.get(s.regionId) : undefined}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
