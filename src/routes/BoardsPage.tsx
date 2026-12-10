import { Link } from '@tanstack/react-router'
import { PageContainer } from '../components/layout/PageContainer'
import { Quiver } from '../components/boards/Quiver'
import { RankingCard } from '../components/boards/RankingCard'
import { RentalTip } from '../components/boards/RentalTip'
import { PlusIcon } from '../components/ui/icons'
import { buttonClass } from '../components/ui/primitives'

export default function BoardsPage() {
  return (
    <PageContainer className="flex flex-col gap-4 pb-6 pt-[calc(env(safe-area-inset-top)+20px)] lg:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h1 className="text-[26px] font-extrabold tracking-tight lg:text-3xl">
          Mes planches
        </h1>
        <Link to="/planches/nouvelle" className={buttonClass('dark', 'sm')}>
          <PlusIcon size={16} />
          Ajouter une planche
        </Link>
      </div>
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5">
        <RankingCard />
        <div className="flex flex-col gap-4">
          <Quiver />
          <RentalTip />
        </div>
      </div>
    </PageContainer>
  )
}
