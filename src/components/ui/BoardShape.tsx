import type { BoardType } from '../../types'

// Silhouettes simplifiées (viewBox 28 × 72), trait 2 px.
const outlines: Record<BoardType, { d: string; axis: string }> = {
  mousse: {
    d: 'M14 4C23 12 25 28 24 46c-1 12-5 22-10 24-5-2-9-12-10-24C3 28 5 12 14 4z',
    axis: 'M14 10v54',
  },
  longboard: {
    d: 'M14 1C22 12 24 30 23 48c-1 12-4 22-9 23-5-1-8-11-9-23C4 30 6 12 14 1z',
    axis: 'M14 6v60',
  },
  'mid-length': {
    d: 'M14 2C22 14 24 30 23 48c-1 12-4 20-9 22-5-2-8-10-9-22C4 30 6 14 14 2z',
    axis: 'M14 8v56',
  },
  fish: {
    d: 'M14 8C22 18 24 32 23 50c0 8-2 14-4 16l-5-6-5 6c-2-2-4-8-4-16C4 32 6 18 14 8z',
    axis: 'M14 12v48',
  },
  shortboard: {
    d: 'M14 2C20 16 21 32 20 48c-1 10-3 18-6 20-3-2-5-10-6-20C7 32 8 16 14 2z',
    axis: 'M14 8v56',
  },
  gun: {
    d: 'M14 0C19 14 20 32 19 50c-1 10-3 18-5 21-2-3-4-11-5-21C8 32 9 14 14 0z',
    axis: 'M14 6v60',
  },
}

export function BoardShape({
  type,
  className,
  height = 72,
}: {
  type: BoardType
  className?: string
  height?: number
}) {
  const o = outlines[type]
  return (
    <svg
      width={(28 * height) / 72}
      height={height}
      viewBox="0 0 28 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={o.d}
        fill="#E3EEFA"
        stroke="#1667C4"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d={o.axis} stroke="#1667C4" />
    </svg>
  )
}
