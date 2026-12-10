import type { Quality } from '../../types'

// Classes complètes (et non construites dynamiquement) pour que Tailwind les détecte.
export const qualityStyles: Record<
  Quality,
  { pill: string; text: string; border: string; bar: string; fill: string }
> = {
  poor: {
    pill: 'bg-q-faible-bg text-q-faible-fg',
    text: 'text-q-faible-fg',
    border: 'border-q-faible-bar',
    bar: 'bg-q-faible-bar',
    fill: '#E8743B',
  },
  ok: {
    pill: 'bg-q-correct-bg text-q-correct-fg',
    text: 'text-q-correct-fg',
    border: 'border-q-correct-bar',
    bar: 'bg-q-correct-bar',
    fill: '#E0B21A',
  },
  good: {
    pill: 'bg-q-bon-bg text-q-bon-fg',
    text: 'text-q-bon-fg',
    border: 'border-q-bon-bar',
    bar: 'bg-q-bon-bar',
    fill: '#1E9E63',
  },
  great: {
    pill: 'bg-q-tres-bon-bg text-q-tres-bon-fg',
    text: 'text-q-tres-bon-fg',
    border: 'border-q-tres-bon-bar',
    bar: 'bg-q-tres-bon-bar',
    fill: '#1667C4',
  },
}
