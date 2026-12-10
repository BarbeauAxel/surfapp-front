import type { Lesson } from '../../types'
import { WavesIcon } from '../ui/icons'
import { Button, Card, Kicker } from '../ui/primitives'

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Card tone="dark" className="flex items-center gap-3.5">
      <span
        className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ink-2 text-sky"
        aria-hidden="true"
      >
        <WavesIcon size={26} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Kicker tone="dark">Leçon du jour · {lesson.minutes} min</Kicker>
        <p className="text-[15px] font-extrabold">{lesson.title}</p>
      </div>
      <Button
        variant="mint"
        size="sm"
        className="rounded-[10px]"
        aria-label={`Lire la leçon : ${lesson.title}`}
      >
        Go
      </Button>
    </Card>
  )
}
