import { cn } from '../../lib/cn'
import type { Badge } from '../../types'
import { Card } from '../ui/primitives'

export function BadgesCard({ badges }: { badges: Badge[] }) {
  const unlocked = badges.filter((b) => b.unlocked).length

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-base font-extrabold">Badges</h2>
        <span className="text-xs text-slate">
          {unlocked} / {badges.length} débloqués
        </span>
      </div>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-3">
        {badges.map((b) => (
          <li key={b.id} className="flex flex-col items-center gap-1.5 text-center">
            <span
              aria-hidden="true"
              className={cn(
                'flex size-14 items-center justify-center rounded-2xl text-base font-extrabold',
                b.unlocked
                  ? 'bg-sea-soft text-q-tres-bon-fg ring-2 ring-sea/30'
                  : 'border-2 border-dashed border-[#C3CED9] text-slate',
              )}
            >
              {b.short}
            </span>
            <span
              className={cn(
                'text-[11px] leading-tight font-semibold',
                b.unlocked ? 'text-ink' : 'text-slate',
              )}
            >
              {b.name}
              <span className="sr-only">
                {b.unlocked ? ' (débloqué)' : ' (verrouillé)'}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
