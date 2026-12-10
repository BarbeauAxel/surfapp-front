import { useState } from 'react'
import { fr1, frAuto } from '../../lib/format'
import { qualityLabel } from '../../lib/labels'
import type { ForecastDay, Quality } from '../../types'
import { qualityStyles } from '../ui/quality'
import { Card, SegmentedControl } from '../ui/primitives'

const CHART_HEIGHT = 96 // px, hauteur de la barre la plus haute

const legend: Quality[] = ['great', 'good', 'ok', 'poor']

/** Barres de prévision par créneau, en CSS (pas de librairie de graphiques). */
export function ForecastChart({ forecast }: { forecast: ForecastDay[] }) {
  const [dayLabel, setDayLabel] = useState(forecast[0]?.label ?? '')
  const day = forecast.find((d) => d.label === dayLabel) ?? forecast[0]
  if (!day) return null

  // Échelle commune à tous les jours : les barres restent comparables d'un onglet à l'autre.
  const max = Math.max(...forecast.flatMap((d) => d.slots.map((s) => s.waveHeight)))
  const used = new Set(day.slots.map((s) => s.quality))

  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-base font-extrabold">Prévisions</h2>
        <span className="text-xs text-slate">Hauteur des vagues (m)</span>
      </div>
      <SegmentedControl
        label="Jour des prévisions"
        value={day.label}
        onChange={setDayLabel}
        options={forecast.map((d) => ({ value: d.label, label: d.label }))}
      />
      {/* key : relance l'animation d'apparition à chaque changement de jour */}
      <div
        key={day.label}
        className="flex items-end gap-1.5 border-b border-line"
        role="list"
        aria-label={`Prévisions ${day.label}`}
      >
        {day.slots.map((s) => (
          <div
            key={s.hour}
            role="listitem"
            aria-label={`${s.hour} : ${fr1(s.waveHeight)} m, ${qualityLabel[s.quality].toLowerCase()}`}
            className="flex flex-1 flex-col items-center gap-1"
            style={{ height: CHART_HEIGHT + 20 }}
          >
            <span className="mt-auto text-[11px] font-extrabold">
              {frAuto(s.waveHeight)}
            </span>
            <div
              className={`animate-bar-in w-full origin-bottom rounded-t-md rounded-b-[2px] ${qualityStyles[s.quality].bar}`}
              style={{ height: Math.max(4, (s.waveHeight / max) * CHART_HEIGHT) }}
            />
          </div>
        ))}
      </div>
      <div
        className="flex gap-1.5 text-[11px] font-semibold text-slate"
        aria-hidden="true"
      >
        {day.slots.map((s) => (
          <span key={s.hour} className="flex-1 text-center">
            {s.hour}
          </span>
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-slate">
        {legend
          .filter((q) => used.has(q))
          .map((q) => (
            <li key={q} className="flex items-center gap-1.5">
              <span
                className={`size-2.5 rounded-[3px] ${qualityStyles[q].bar}`}
                aria-hidden="true"
              />
              {qualityLabel[q]}
            </li>
          ))}
      </ul>
    </Card>
  )
}
