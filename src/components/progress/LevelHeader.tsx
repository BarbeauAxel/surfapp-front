import { useProgress } from '../../api/hooks'
import { fr0 } from '../../lib/format'
import { DarkHeader } from '../layout/PageContainer'
import { Meter } from '../ui/Meter'
import { Skeleton } from '../ui/primitives'

export function LevelHeader() {
  const { data } = useProgress()

  return (
    <DarkHeader>
      <h1 className="text-[26px] font-extrabold tracking-tight lg:text-3xl">
        Progression
      </h1>
      {!data ? (
        <Skeleton className="h-[76px] bg-ink-2" />
      ) : (
        <div className="flex items-center gap-4">
          <div
            className="flex size-[76px] shrink-0 flex-col items-center justify-center rounded-full border-4 border-mint bg-ink-2"
            aria-hidden="true"
          >
            <span className="text-[10px] font-extrabold tracking-[1px] text-mist">
              NIV.
            </span>
            <span className="text-[26px] leading-none font-extrabold">{data.rank}</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 lg:max-w-md">
            <p className="text-lg font-extrabold">
              <span className="sr-only">Niveau {data.rank} : </span>
              {data.rankTitle}
            </p>
            <Meter
              value={(data.xp / data.xpNextLevel) * 100}
              height={10}
              trackClassName="bg-ink-3"
              fillClassName="bg-mint"
              label={`${fr0(data.xp)} XP sur ${fr0(data.xpNextLevel)}`}
            />
            <p className="text-xs font-semibold text-mist">
              {fr0(data.xp)} / {fr0(data.xpNextLevel)} XP · niveau {data.rank + 1} dans{' '}
              {fr0(data.xpNextLevel - data.xp)} XP
            </p>
          </div>
        </div>
      )}
    </DarkHeader>
  )
}
