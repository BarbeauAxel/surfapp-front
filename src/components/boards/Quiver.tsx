import { useBoards } from '../../api/hooks'
import { boardTypeLabel } from '../../lib/labels'
import type { Board } from '../../types'
import { BoardShape } from '../ui/BoardShape'
import { Card, Skeleton } from '../ui/primitives'

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 flex-col rounded-lg bg-foam p-1.5">
      <span className="text-[10px] font-bold tracking-wide text-slate uppercase">
        {label}
      </span>
      <span className="text-[13px] font-extrabold">{value}</span>
    </div>
  )
}

function BoardCard({ board }: { board: Board }) {
  return (
    <Card className="flex items-center gap-3.5">
      <BoardShape type={board.type} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-base font-extrabold">{board.name}</h3>
          <span className="shrink-0 text-xs font-bold text-slate">
            {boardTypeLabel[board.type]}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <Spec label="Volume" value={`${board.volumeL} L`} />
          <Spec label="Dimensions" value={board.dimensions} />
          <Spec label="Ailerons" value={board.fins} />
        </div>
      </div>
    </Card>
  )
}

export function Quiver() {
  const { data: boards } = useBoards()

  return (
    <section aria-labelledby="quiver-title" className="flex flex-col gap-2">
      <h2 id="quiver-title" className="text-base font-extrabold">
        {boards
          ? `Mon quiver · ${boards.length} ${boards.length > 1 ? 'planches' : 'planche'}`
          : 'Mon quiver'}
      </h2>
      {!boards ? (
        Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-[104px] rounded-2xl bg-white" />
        ))
      ) : boards.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-edge px-5 py-8 text-center text-[13px] text-slate">
          Ton quiver est vide. Ajoute ta première planche pour obtenir un classement.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {boards.map((b) => (
            <li key={b.id}>
              <BoardCard board={b} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
