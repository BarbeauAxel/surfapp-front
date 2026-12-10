import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { fr1 } from '../../lib/format'
import { qualityLabel } from '../../lib/labels'
import type { Quality } from '../../types'
import { qualityStyles } from './quality'

/** Petit libellé en capitales espacées. */
export function Kicker({
  className,
  tone = 'light',
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: 'light' | 'dark' }) {
  return (
    <div
      className={cn(
        'text-[11px] font-extrabold tracking-[1px] uppercase',
        tone === 'light' ? 'text-slate' : 'text-mist',
        className,
      )}
      {...rest}
    />
  )
}

export function Card({
  className,
  tone = 'light',
  ...rest
}: HTMLAttributes<HTMLDivElement> & { tone?: 'light' | 'dark' }) {
  return (
    <div
      className={cn(
        'rounded-card p-3.5',
        tone === 'light' ? 'bg-white' : 'bg-ink text-white',
        className,
      )}
      {...rest}
    />
  )
}

/** Libellé de qualité : toujours couleur + texte. */
export function QualityPill({
  quality,
  className,
}: {
  quality: Quality
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-block rounded-md px-2 py-[3px] text-xs font-extrabold',
        qualityStyles[quality].pill,
        className,
      )}
    >
      {qualityLabel[quality]}
    </span>
  )
}

/** Pastille de score avec liseré de qualité. */
export function ScoreTile({
  score,
  quality,
  className,
}: {
  score: number
  quality: Quality
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex size-11 shrink-0 items-center justify-center rounded-xl border-b-[3px] text-base font-extrabold',
        qualityStyles[quality].pill,
        qualityStyles[quality].border,
        className,
      )}
      aria-label={`Score ${fr1(score)} sur 10, ${qualityLabel[quality].toLowerCase()}`}
    >
      {fr1(score)}
    </div>
  )
}

type Variant = 'primary' | 'dark' | 'mint' | 'soft' | 'ghost-dark'
type Size = 'md' | 'lg' | 'sm'

const variants: Record<Variant, string> = {
  primary: 'bg-sea text-white hover:bg-[#1259AB]',
  dark: 'bg-ink text-white hover:bg-ink-2',
  mint: 'bg-mint text-ink hover:brightness-95',
  soft: 'bg-white text-ink border border-edge hover:bg-foam',
  'ghost-dark': 'bg-ink-2 text-white hover:bg-ink-3',
}
const sizes: Record<Size, string> = {
  sm: 'min-h-11 px-3.5 text-[13px] rounded-full',
  md: 'min-h-11 px-4 text-sm rounded-[14px]',
  lg: 'min-h-[52px] px-5 text-[15px] rounded-[14px]',
}

/** Classes d'un bouton, utilisables aussi sur un <Link>. */
export function buttonClass(
  variant: Variant = 'primary',
  size: Size = 'md',
  extra?: string,
) {
  return cn(
    'inline-flex items-center justify-center gap-2 font-extrabold transition-[transform,background-color,filter] duration-150 active:scale-[0.98] disabled:opacity-50',
    variants[variant],
    sizes[size],
    extra,
  )
}

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest} />
  )
}

/** Filtre en pilule. Zone tactile étendue à 44 px sans changer le visuel. */
export function Chip({
  selected,
  children,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'relative inline-flex h-9 items-center rounded-full border px-3.5 text-[13px] font-bold whitespace-nowrap transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-1 before:content-[""] active:scale-[0.98]',
        selected
          ? 'border-ink bg-ink text-white'
          : 'border-edge bg-white text-ink hover:bg-foam',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
  onFoam = false,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
  className?: string
  /** Fond de page (et non de carte) : les boutons inactifs deviennent blancs pour rester visibles */
  onFoam?: boolean
}) {
  return (
    <div role="group" aria-label={label} className={cn('flex gap-1.5', className)}>
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={cn(
              'relative h-9 flex-1 rounded-[10px] text-[13px] font-extrabold transition-colors duration-150 before:absolute before:inset-x-0 before:-inset-y-1 before:content-[""]',
              on
                ? 'bg-ink text-white'
                : onFoam
                  ? 'border border-edge bg-white text-ink hover:bg-foam'
                  : 'bg-foam text-ink hover:bg-line',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-xl bg-line', className)}
    />
  )
}
