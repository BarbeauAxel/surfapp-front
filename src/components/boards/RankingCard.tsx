import { Link } from '@tanstack/react-router'
import { useId, useState } from 'react'
import { useBoardRanking } from '../../api/hooks'
import { cn } from '../../lib/cn'
import { waveRange } from '../../lib/format'
import { ChevronDownIcon } from '../ui/icons'
import { Meter } from '../ui/Meter'
import { Card, Kicker, Skeleton } from '../ui/primitives'

// Couleur de la jauge selon le rang (présentation).
const fills = ['bg-mint', 'bg-sky', 'bg-sun']

/** Classement des planches pour les conditions du jour (lignes dépliables). */
export function RankingCard() {
  const { data } = useBoardRanking()
  const [openId, setOpenId] = useState<string | null>(null)
  const baseId = useId()

  if (!data) return <Skeleton className="h-72 rounded-[18px] bg-ink" />

  const { context, items } = data
  // Par défaut, la première ligne est ouverte (comme sur la maquette).
  const current = openId ?? items[0]?.boardId

  return (
    <Card tone="dark" className="flex flex-col gap-3 rounded-[18px] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Kicker tone="dark">{context.periodLabel}</Kicker>
          <h2 className="text-[17px] font-extrabold">
            {context.spotName} · {waveRange(context.waveMin, context.waveMax)} ·{' '}
            {context.swellPeriod} s
          </h2>
        </div>
        <Link
          to="/"
          className="flex min-h-11 shrink-0 items-center text-[13px] font-bold text-sky"
        >
          Changer
        </Link>
      </div>
      <ol className="flex flex-col gap-1">
        {items.map((b, i) => {
          const open = current === b.boardId
          const panelId = `${baseId}-${b.boardId}`
          return (
            <li
              key={b.boardId}
              className={cn(
                'rounded-xl border transition-colors',
                open ? 'border-[#3E6A93] bg-ink-2' : 'border-transparent',
              )}
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? '' : b.boardId)}
                className="flex w-full min-h-11 flex-col gap-2 rounded-xl px-3 py-2.5 text-left"
              >
                <span className="flex items-center justify-between gap-2 text-[15px] font-extrabold">
                  <span className="min-w-0">
                    {i + 1}. {b.boardName}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    {b.matchPct} %
                    <ChevronDownIcon
                      size={16}
                      className={cn(
                        'text-mist transition-transform duration-200',
                        open && 'rotate-180',
                      )}
                    />
                  </span>
                </span>
                <Meter
                  value={b.matchPct}
                  trackClassName="bg-ink-3"
                  fillClassName={fills[i] ?? 'bg-sky'}
                  label={`Adéquation : ${b.matchPct} %`}
                />
              </button>
              {open && (
                <p
                  id={panelId}
                  className="animate-sheet-in px-3 pb-3 text-[13px] leading-relaxed text-[#C9D6E3]"
                >
                  {b.why}
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </Card>
  )
}
