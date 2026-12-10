import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { fr1, waveRange } from '../../lib/format'
import { windLabel } from '../../lib/labels'
import type { SpotDetail } from '../../types'
import { ArrowIcon } from '../ui/icons'

function Tile({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children: ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-[14px] bg-white p-3">
      <span className="text-xs font-semibold text-slate">{label}</span>
      <span className="text-xl font-extrabold">{value}</span>
      <span className="flex items-center gap-1 text-xs">{children}</span>
    </div>
  )
}

/** Flèche orientée selon le cap de déplacement (une flèche vers la droite = vers l'est). */
function Heading({ travelDegrees }: { travelDegrees: number }) {
  return (
    <ArrowIcon
      size={14}
      className="shrink-0"
      style={{ transform: `rotate(${travelDegrees - 90}deg)` }}
    />
  )
}

export function ConditionTiles({ spot }: { spot: SpotDetail }) {
  // Les degrés indiquent d'où viennent houle et vent ; la flèche montre où ils vont.
  const swellTravel = (spot.swellDegrees + 180) % 360
  const windTravel = (spot.windDegrees + 180) % 360
  const windTone =
    spot.wind === 'offshore'
      ? 'text-q-bon-fg font-bold'
      : spot.wind === 'onshore'
        ? 'text-q-faible-fg font-bold'
        : 'text-slate'

  return (
    <section aria-label="Conditions" className="grid grid-cols-2 gap-2">
      <Tile label="Vagues" value={waveRange(spot.waveMin, spot.waveMax)}>
        <span className="text-slate">{spot.waveSizeLabel}</span>
      </Tile>
      <Tile label="Houle" value={`${fr1(spot.swellHeight)} m · ${spot.swellPeriod} s`}>
        <span className="flex items-center gap-1 text-slate">
          <Heading travelDegrees={swellTravel} />
          <span>
            {spot.swellDirection} ({spot.swellDegrees}°)
          </span>
        </span>
      </Tile>
      <Tile label="Vent" value={`${spot.windSpeed} km/h`}>
        <span className={cn('flex items-center gap-1', windTone)}>
          <Heading travelDegrees={windTravel} />
          <span>
            {spot.windDirection} · {windLabel[spot.wind]}
          </span>
        </span>
      </Tile>
      <Tile label="Eau" value={`${spot.waterTemp} °C`}>
        <span className="text-slate">{spot.wetsuit}</span>
      </Tile>
    </section>
  )
}
