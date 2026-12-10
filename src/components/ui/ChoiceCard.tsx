import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Choix unique en carte, avec un vrai bouton radio (clavier et lecteurs d'écran). */
export function ChoiceCard({
  name,
  checked,
  onChange,
  children,
  className,
}: {
  name: string
  checked: boolean
  onChange: () => void
  children: ReactNode
  className?: string
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center justify-between gap-3 rounded-xl border-[1.5px] px-3.5 text-left transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sea',
        checked ? 'border-sea bg-sea-soft' : 'border-edge bg-white',
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      {children}
    </label>
  )
}
