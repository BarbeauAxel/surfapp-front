import { useProgress } from '../api/hooks'
import { PageContainer } from '../components/layout/PageContainer'
import { LevelHeader } from '../components/progress/LevelHeader'
import { StreakCard } from '../components/progress/StreakCard'
import { Skeleton } from '../components/ui/primitives'

export default function ProgressPage() {
  const { data } = useProgress()

  return (
    <>
      <LevelHeader />
      <PageContainer className="flex flex-col gap-4 py-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:py-6">
        {!data ? (
          <Skeleton className="h-40 bg-white" />
        ) : (
          <div className="contents lg:flex lg:flex-col lg:gap-4">
            <StreakCard progress={data} />
          </div>
        )}
      </PageContainer>
    </>
  )
}
