import { useState } from 'react'
import { getRouteApi, Link } from '@tanstack/react-router'
import { useSpot } from '../api/hooks'
import { NotFoundError } from '../api/simulate'
import { PageContainer } from '../components/layout/PageContainer'
import { BestBoardCard } from '../components/spot/BestBoardCard'
import { ConditionTiles } from '../components/spot/ConditionTiles'
import { ForecastChart } from '../components/spot/ForecastChart'
import { SessionBar, SessionButton } from '../components/spot/SessionAction'
import { SpotHeader } from '../components/spot/SpotHeader'
import { TideChart } from '../components/spot/TideChart'
import { buttonClass, Skeleton } from '../components/ui/primitives'

const route = getRouteApi('/spots/$spotId')

function SpotSkeleton() {
  return (
    <div aria-busy="true" aria-label="Chargement du spot">
      <div className="bg-ink px-5 pt-[calc(env(safe-area-inset-top)+20px)] pb-5 lg:pt-8">
        <PageContainer className="flex flex-col gap-4 px-0 lg:px-8">
          <Skeleton className="size-11 bg-ink-2" />
          <Skeleton className="h-10 w-48 bg-ink-2" />
          <Skeleton className="h-28 bg-ink-2" />
        </PageContainer>
      </div>
      <PageContainer className="grid grid-cols-2 gap-2 py-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-24 bg-white" />
        ))}
      </PageContainer>
    </div>
  )
}

export default function SpotPage() {
  const { spotId } = route.useParams()
  const { data: spot, error } = useSpot(spotId)
  const [saved, setSaved] = useState(false) // état d'interface local, non persisté

  if (error instanceof NotFoundError) {
    return (
      <PageContainer className="flex min-h-[70dvh] flex-col items-center justify-center gap-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold">Spot introuvable</h1>
        <p className="max-w-sm text-slate">Ce spot n’existe pas ou n’est plus suivi.</p>
        <Link to="/" className={buttonClass('primary', 'lg')}>
          Retour aux spots
        </Link>
      </PageContainer>
    )
  }
  if (!spot) return <SpotSkeleton />

  return (
    <>
      <SpotHeader spot={spot} />
      <PageContainer className="flex flex-col gap-4 py-4 pb-32 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:py-6 lg:pb-10">
        {/* Colonne gauche sur PC : conditions et prévisions ; `contents` = pile simple sur mobile */}
        <div className="contents lg:flex lg:flex-col lg:gap-4">
          <ConditionTiles spot={spot} />
          <ForecastChart forecast={spot.forecast} />
        </div>
        {/* Colonne droite sur PC : marée, planche, bouton de session */}
        <div className="contents lg:flex lg:flex-col lg:gap-4">
          <TideChart tide={spot.tide} />
          <BestBoardCard board={spot.bestBoard} />
          <div className="hidden lg:block">
            <SessionButton saved={saved} onSave={() => setSaved(true)} />
          </div>
        </div>
      </PageContainer>
      <SessionBar saved={saved} onSave={() => setSaved(true)} />
    </>
  )
}
