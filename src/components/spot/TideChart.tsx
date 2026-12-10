import { fr1 } from '../../lib/format'
import type { TideInfo } from '../../types'
import { Card } from '../ui/primitives'

const W = 320
const H = 72
const PAD = 8
const DAY = 24 * 60
const TIDE_PERIOD = 12 * 60 + 25 // marée semi-diurne, en minutes

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const toX = (minutes: number) => (minutes / DAY) * W
/** « 10:00 » → « 10h », « 08:12 » → « 8h12 » */
const shortTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':')
  return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`
}

/**
 * Courbe de marée tracée depuis les extrema fournis (interpolation cosinus).
 * Le back pourra plus tard fournir directement la série de points.
 */
function buildCurve(tide: TideInfo) {
  const mean = (tide.highHeight + tide.lowHeight) / 2
  const amp = (tide.highHeight - tide.lowHeight) / 2
  const tHigh = toMinutes(tide.highTime)
  const pts: string[] = []
  for (let t = 0; t <= DAY; t += 10) {
    const h = mean + amp * Math.cos((2 * Math.PI * (t - tHigh)) / TIDE_PERIOD)
    const y =
      PAD +
      (1 - (h - tide.lowHeight) / (tide.highHeight - tide.lowHeight)) * (H - 2 * PAD)
    pts.push(`${t === 0 ? 'M' : 'L'}${toX(t).toFixed(1)} ${y.toFixed(1)}`)
  }
  return pts.join(' ')
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-slate">{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export function TideChart({ tide }: { tide: TideInfo }) {
  if (tide.negligible) {
    return (
      <Card className="flex flex-col gap-1">
        <h2 className="text-base font-extrabold">Marée</h2>
        <p className="text-[13px] leading-relaxed text-slate">
          Marée quasi nulle ici (marnage inférieur à 40 cm) : l’horaire de la marée
          n’influence pas les vagues en Méditerranée. Ce sont le vent et la houle qui
          comptent.
        </p>
      </Card>
    )
  }
  const now = new Date()
  const nowMin = now.getHours() * 60 + now.getMinutes()
  const winStart = toX(toMinutes(tide.idealStart))
  const winEnd = toX(toMinutes(tide.idealEnd))

  return (
    <Card className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="text-base font-extrabold">Marée</h2>
        <span className="text-xs font-bold text-q-bon-fg">
          Idéale : {tide.idealWindow}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="h-[72px] w-full"
        role="img"
        aria-label={`Courbe de marée sur 24 h. Fenêtre idéale de ${shortTime(tide.idealStart)} à ${shortTime(tide.idealEnd)}.`}
      >
        <rect x={winStart} y={0} width={winEnd - winStart} height={H} fill="#E7F4EE" />
        <path
          d={buildCurve(tide)}
          fill="none"
          stroke="#1667C4"
          strokeWidth={2.5}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <line
          x1={toX(nowMin)}
          x2={toX(nowMin)}
          y1={0}
          y2={H}
          stroke="#0B1F33"
          strokeWidth={1.5}
          strokeDasharray="3 3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div
        className="flex justify-between text-[11px] font-semibold text-slate"
        aria-hidden="true"
      >
        {['0h', '6h', '12h', '18h', '24h'].map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <p className="flex items-center gap-2 text-xs text-slate">
        <span className="size-2.5 rounded-[3px] bg-[#CFE9DC]" aria-hidden="true" />
        Fenêtre idéale {shortTime(tide.idealStart)}–{shortTime(tide.idealEnd)}
        <span
          className="ml-2 h-3 border-l-[1.5px] border-dashed border-ink"
          aria-hidden="true"
        />
        Maintenant
      </p>
      <div className="grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-xs">
        <Stat label="Basse mer" value={`${tide.lowTime} · ${fr1(tide.lowHeight)} m`} />
        <Stat label="Pleine mer" value={`${tide.highTime} · ${fr1(tide.highHeight)} m`} />
        <Stat label="Coefficient" value={String(tide.coefficient)} />
      </div>
    </Card>
  )
}
