import { Link } from '@tanstack/react-router'
import { useBoards } from '../../api/hooks'
import type { BoardRecommendation } from '../../types'
import { BoardShape } from '../ui/BoardShape'
import { ChevronRightIcon } from '../ui/icons'
import { Meter } from '../ui/Meter'
import { Card, Kicker } from '../ui/primitives'

export function BestBoardCard({ board }: { board: BoardRecommendation }) {
  const { data: boards } = useBoards()
  const type = boards?.find((b) => b.id === board.boardId)?.type ?? 'mid-length'

  return (
    <Card className="flex flex-col gap-3">
      <Kicker>Ta planche idéale ici</Kicker>
      <div className="flex items-center gap-3.5">
        <BoardShape type={type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base font-extrabold">{board.boardName}</span>
            <span className="text-sm font-extrabold text-q-bon-fg">
              {board.matchPct} %
            </span>
          </div>
          <Meter
            value={board.matchPct}
            fillClassName="bg-q-bon-bar"
            label={`Adéquation de ${board.boardName} : ${board.matchPct} %`}
          />
          <span className="text-xs font-semibold text-slate">{board.volumeL} L</span>
        </div>
      </div>
      <p className="text-[13px] leading-relaxed text-slate">{board.why}</p>
      <Link
        to="/planches"
        className="flex min-h-11 items-center gap-1 self-start text-[13px] font-extrabold text-sea"
      >
        Voir mon classement de planches
        <ChevronRightIcon size={16} />
      </Link>
    </Card>
  )
}
