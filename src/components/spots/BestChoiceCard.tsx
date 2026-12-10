import { Link } from '@tanstack/react-router'
import { useBestChoice } from '../../api/hooks'
import { cardinalShort, driveLabel, fr1, waveRange } from '../../lib/format'
import { tideStateLabel } from '../../lib/labels'
import { QualityPill, Kicker, Skeleton } from '../ui/primitives'
import { cn } from '../../lib/cn'

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5 rounded-[10px] bg-foam p-2">
      <span className="text-[11px] font-semibold text-slate">{label}</span>
      <span className="text-[15px] font-extrabold">{value}</span>
    </div>
  )
}

/** Carte « Meilleur choix pour toi » (choisi par le serveur). */
export function BestChoiceCard({ className }: { className?: string }) {
  const { data } = useBestChoice()

  if (!data) {
    return <Skeleton className={cn('h-[236px] rounded-[18px] bg-white/90', className)} />
  }

  const { spot } = data
  return (
    <Link
      to="/spots/$spotId"
      params={{ spotId: spot.id }}
      className={cn(
        'flex flex-col gap-3 rounded-[18px] bg-white p-4 text-ink transition-transform active:scale-[0.99]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <Kicker>Meilleur choix pour toi</Kicker>
          <span className="text-xl font-extrabold">{spot.name}</span>
          <span className="text-[13px] text-slate">
            {spot.town} · {driveLabel(spot.driveMinutes)}
          </span>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span
            className="text-[32px] leading-none font-extrabold"
            aria-label={`Score ${fr1(spot.score)} sur 10`}
          >
            {fr1(spot.score)}
          </span>
          <QualityPill quality={spot.quality} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Fact label="Vagues" value={waveRange(spot.waveMin, spot.waveMax)} />
        <Fact
          label="Vent"
          value={`${cardinalShort(data.windDirection)} ${data.windSpeed} km/h`}
        />
        <Fact label="Marée" value={tideStateLabel[data.tideState]} />
      </div>
      <div className="flex items-center gap-2.5 border-t border-line pt-3 text-[13px]">
        <svg
          width="34"
          height="14"
          viewBox="0 0 34 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M2 7c6-6 24-6 30 0-6 6-24 6-30 0z" stroke="#1667C4" strokeWidth="2" />
          <path d="M6 7h22" stroke="#1667C4" strokeWidth="1.5" />
        </svg>
        <span>
          <strong>Sors ta {data.boardName}</strong> · {data.boardHint}
        </span>
      </div>
    </Link>
  )
}
