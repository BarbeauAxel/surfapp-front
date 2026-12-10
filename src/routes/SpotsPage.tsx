import { Link } from '@tanstack/react-router'
import { useUser } from '../api/hooks'
import { DarkHeader, PageContainer } from '../components/layout/PageContainer'
import { BestChoiceCard } from '../components/spots/BestChoiceCard'
import { SpotList } from '../components/spots/SpotList'
import { FlameIcon } from '../components/ui/icons'
import { RegionSelect } from '../components/spots/RegionSelect'
import { Skeleton } from '../components/ui/primitives'
import { longDate } from '../lib/format'

function Greeting() {
  const { data: user } = useUser()
  return (
    <div className="flex items-start justify-between gap-3 lg:flex-col lg:gap-6">
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-[13px] font-semibold text-mist">{longDate()}</p>
        {user ? (
          <h1 className="text-[26px] font-extrabold tracking-tight lg:text-4xl">
            Salut {user.firstName}
          </h1>
        ) : (
          <Skeleton className="mt-1 h-8 w-40 bg-ink-2" />
        )}
        <p className="mt-2 hidden max-w-sm text-[15px] text-mist lg:block">
          Voici les conditions du moment sur les côtes françaises, classées pour ton
          niveau.
        </p>
        <div className="mt-2.5">
          <RegionSelect />
        </div>
      </div>
      {user && (
        <Link
          to="/progression"
          aria-label={`Série de ${user.streakWeeks} semaines`}
          className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-ink-2 px-3 text-[13px] font-bold"
        >
          <FlameIcon size={16} className="text-sun" />
          {user.streakWeeks} sem.
        </Link>
      )}
    </div>
  )
}

export default function SpotsPage() {
  return (
    <>
      <DarkHeader className="lg:grid lg:grid-cols-[1fr_minmax(380px,440px)] lg:items-start lg:gap-10">
        <Greeting />
        <BestChoiceCard />
      </DarkHeader>
      <PageContainer>
        <SpotList />
      </PageContainer>
    </>
  )
}
