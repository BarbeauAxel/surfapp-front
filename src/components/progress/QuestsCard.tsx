import { useState } from 'react'
import { cn } from '../../lib/cn'
import type { Progress } from '../../types'
import { CheckIcon } from '../ui/icons'
import { Card } from '../ui/primitives'

/** Quêtes de la semaine, cochables (état local, non persisté). */
export function QuestsCard({ progress }: { progress: Progress }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({})

  return (
    <Card className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-base font-extrabold">Quêtes de la semaine</h2>
        <span className="text-xs text-slate">Reste {progress.questsDaysLeft} j</span>
      </div>
      <ul className="flex flex-col gap-2">
        {progress.quests.map((q) => {
          const done = checked[q.id] ?? q.done
          return (
            <li key={q.id}>
              <label
                className={cn(
                  'flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border border-line px-2.5 py-2 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sea',
                  done && 'bg-q-bon-bg/40',
                )}
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={done}
                  onChange={(e) =>
                    setChecked((c) => ({ ...c, [q.id]: e.target.checked }))
                  }
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-[7px] border-2 text-white transition-[background-color,border-color]',
                    done ? 'border-q-bon-bar bg-q-bon-bar' : 'border-[#C3CED9]',
                  )}
                >
                  {done && <CheckIcon size={14} className="animate-sheet-in" />}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-bold">{q.title}</span>
                  <span className="text-xs text-slate">{q.subtitle}</span>
                </span>
                <span className="shrink-0 text-[13px] font-extrabold text-sea">
                  +{q.xp}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
