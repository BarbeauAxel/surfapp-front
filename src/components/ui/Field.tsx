import { useId, type ReactNode } from 'react'

export const inputClass =
  'h-[52px] w-full rounded-xl border-[1.5px] border-edge bg-white px-3 text-lg font-extrabold outline-none focus:border-sea'

export function Field({
  label,
  unit,
  children,
}: {
  label: string
  unit?: string
  children: (id: string) => ReactNode
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-bold text-slate">
        {label}
      </label>
      <div className="relative">
        {children(id)}
        {unit && (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[13px] text-slate">
            {unit}
          </span>
        )}
      </div>
    </div>
  )
}
