import { Link } from '@tanstack/react-router'
import { cn } from '../../lib/cn'
import { kmLabel, waveRange } from '../../lib/format'
import { qualityLabel, windLabel } from '../../lib/labels'
import type { SpotSummary } from '../../types'
import { StarFilledIcon } from '../ui/icons'
import { ScoreTile } from '../ui/primitives'
import { qualityStyles } from '../ui/quality'

/** `regionName` n'est fourni que si la région ne ressort pas déjà du contexte (liste à plat, toute la France). */
export function SpotRow({
  spot,
  regionName,
}: {
  spot: SpotSummary
  regionName?: string
}) {
  return (
    <Link
      to="/spots/$spotId"
      params={{ spotId: spot.id }}
      className="flex h-full min-h-[68px] items-center gap-3 rounded-[14px] bg-white px-3.5 py-3 transition-transform duration-150 active:scale-[0.99]"
    >
      <ScoreTile score={spot.score} quality={spot.quality} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-1.5 text-[15px] font-extrabold">
          {spot.name}
          {spot.favorite && (
            <StarFilledIcon
              size={13}
              className="shrink-0 text-sun"
              aria-label="Favori"
              role="img"
            />
          )}
        </span>
        <span className="text-xs text-slate">
          {spot.town} · {kmLabel(spot.distanceKm)}
        </span>
        <span className="text-xs text-slate">
          {waveRange(spot.waveMin, spot.waveMax)} · {windLabel[spot.wind]}
          {regionName && ` · ${regionName}`}
        </span>
        {spot.aboveLevel && (
          <span className="text-xs font-bold text-q-faible-fg">
            Au-dessus de ton niveau
          </span>
        )}
      </div>
      <span
        className={cn(
          'shrink-0 text-xs font-extrabold',
          qualityStyles[spot.quality].text,
        )}
      >
        {qualityLabel[spot.quality]}
      </span>
    </Link>
  )
}
