import { cn } from '../../lib/cn'
import type { Progress, WeekState } from '../../types'
import { CheckIcon, FlameIcon, SnowIcon } from '../ui/icons'
import { Card } from '../ui/primitives'

const weekStyle: Record<WeekState, { box: string; label: string }> = {
  done: { box: 'bg-sun text-[#3D2300]', label: 'session faite' },
  frozen: { box: 'bg-q-tres-bon-bg text-q-tres-bon-fg', label: 'série gelée' },
  pending: {
    box: 'border-2 border-dashed border-[#C3CED9] text-slate',
    label: 'en attente',
  },
}

function WeekIcon({ state }: { state: WeekState }) {
  if (state === 'done') return <CheckIcon size={18} />
  if (state === 'frozen') return <SnowIcon size={18} />
  return <span aria-hidden="true">?</span>
}

/** Série hebdomadaire : une session par semaine suffit. */
export function StreakCard({ progress }: { progress: Progress }) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-base font-extrabold">
          <FlameIcon size={22} className="text-[#C26A00]" />
          Série : {progress.streakWeeks} semaines
        </h2>
        <span className="text-xs font-semibold text-slate">
          Record : {progress.streakRecord}
        </span>
      </div>
      <ol className="flex justify-between gap-1">
        {progress.weeks.map((w) => (
          <li key={w.label} className="flex flex-col items-center gap-1">
            <span
              className={cn(
                'flex size-9 items-center justify-center rounded-[10px] text-sm font-extrabold',
                weekStyle[w.state].box,
              )}
            >
              <WeekIcon state={w.state} />
            </span>
            <span className="text-[11px] font-semibold text-slate">
              {w.label}
              <span className="sr-only"> : {weekStyle[w.state].label}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="text-xs leading-relaxed text-slate">
        Une session par semaine suffit. Pas de mer adaptée ? Ta série est gelée, pas
        perdue.
      </p>
    </Card>
  )
}
