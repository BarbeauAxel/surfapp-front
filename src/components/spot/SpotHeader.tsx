import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { cn } from '../../lib/cn'
import { fr1 } from '../../lib/format'
import type { SpotDetail } from '../../types'
import { BackIcon, StarFilledIcon, StarIcon } from '../ui/icons'
import { DarkHeader } from '../layout/PageContainer'
import { QualityPill, Kicker } from '../ui/primitives'

const iconButton =
  'flex size-11 items-center justify-center rounded-xl bg-ink-2 text-white transition-[transform,background-color] hover:bg-ink-3 active:scale-95'

export function SpotHeader({ spot }: { spot: SpotDetail }) {
  // État d'interface local, non persisté.
  const [favorite, setFavorite] = useState(spot.favorite)

  return (
    <DarkHeader>
      <div className="flex items-center justify-between">
        <Link to="/" aria-label="Retour aux spots" className={iconButton}>
          <BackIcon size={20} />
        </Link>
        <button
          type="button"
          aria-pressed={favorite}
          aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          onClick={() => setFavorite((f) => !f)}
          className={cn(iconButton, favorite ? 'text-sun' : 'text-white')}
        >
          {favorite ? <StarFilledIcon size={20} /> : <StarIcon size={20} />}
        </button>
      </div>

      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[1fr_minmax(360px,480px)] lg:items-end lg:gap-10">
        <div className="flex items-end justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="text-[28px] font-extrabold tracking-tight lg:text-4xl">
              {spot.name}
            </h1>
            <p className="text-[13px] text-mist">
              {spot.town} · {spot.breakType} · {spot.levelLabel}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span
              className="text-[40px] leading-none font-extrabold"
              aria-label={`Score ${fr1(spot.score)} sur 10`}
            >
              {fr1(spot.score)}
            </span>
            <QualityPill quality={spot.quality} />
          </div>
        </div>

        <section
          aria-labelledby="why-title"
          className="flex flex-col gap-2 rounded-[14px] bg-ink-2 px-3.5 py-3 text-[13px] leading-snug"
        >
          <Kicker id="why-title" tone="dark">
            Pourquoi ce score
          </Kicker>
          <ul className="flex flex-col gap-2">
            {spot.reasons.map((r) => (
              <li key={r.text} className="flex gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    'w-3 shrink-0 text-center font-extrabold',
                    r.positive ? 'text-mint' : 'text-sun',
                  )}
                >
                  {r.positive ? '+' : '–'}
                </span>
                <span className="sr-only">
                  {r.positive ? 'Point positif : ' : 'Point négatif : '}
                </span>
                {r.text}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </DarkHeader>
  )
}
