import { useProgress } from '../api/hooks'
import { PageContainer } from '../components/layout/PageContainer'
import { BadgesCard } from '../components/progress/BadgesCard'
import { LessonCard } from '../components/progress/LessonCard'
import { LevelHeader } from '../components/progress/LevelHeader'
import { QuestsCard } from '../components/progress/QuestsCard'
import { StreakCard } from '../components/progress/StreakCard'
import { Skeleton } from '../components/ui/primitives'

export default function ProgressPage() {
  const { data } = useProgress()

  return (
    <>
      <LevelHeader />
      <PageContainer className="flex flex-col gap-4 py-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:py-6">
        {!data ? (
          <>
            <Skeleton className="h-40 bg-white" />
            <Skeleton className="h-56 bg-white" />
          </>
        ) : (
          <>
            {/* `contents` : pile simple sur mobile, deux colonnes sur PC */}
            <div className="contents lg:flex lg:flex-col lg:gap-4">
              <StreakCard progress={data} />
              <QuestsCard progress={data} />
            </div>
            <div className="contents lg:flex lg:flex-col lg:gap-4">
              <LessonCard lesson={data.dailyLesson} />
              <BadgesCard badges={data.badges} />
            </div>
          </>
        )}
      </PageContainer>
    </>
  )
}
