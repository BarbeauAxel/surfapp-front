import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { CloseIcon } from './icons'

const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches

interface SheetProps {
  open: boolean
  onClose: () => void
  title: string
  /**
   * `sheet` : feuille modale en bas sur mobile, fenêtre centrée sur PC.
   * `popover` : feuille modale sur mobile, menu déroulant ancré au parent `relative` sur PC.
   */
  variant?: 'sheet' | 'popover'
  children: ReactNode
}

/** Feuille basée sur l'élément <dialog> natif : focus, Échap et inertie du fond gérés par le navigateur. */
export function Sheet({ open, onClose, title, variant = 'sheet', children }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const openerRef = useRef<HTMLElement | null>(null)
  const popover = variant === 'popover'
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const dlg = ref.current
    if (!dlg) return
    if (!open) {
      setShown(false)
      if (dlg.open) dlg.close()
      openerRef.current?.focus?.()
      return
    }
    openerRef.current = document.activeElement as HTMLElement | null
    const nonModal = popover && isDesktop()
    if (!dlg.open) nonModal ? dlg.show() : dlg.showModal()
    setShown(true)

    const handleClose = () => {
      setShown(false)
      openerRef.current?.focus?.()
      onClose()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && nonModal) {
        e.preventDefault()
        dlg.close()
      }
    }
    // Menu non modal : un clic en dehors le ferme (le parent contient aussi le bouton déclencheur).
    const onOutside = (e: PointerEvent) => {
      if (nonModal && !dlg.parentElement?.contains(e.target as Node)) dlg.close()
    }
    dlg.addEventListener('close', handleClose)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    return () => {
      dlg.removeEventListener('close', handleClose)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [open, popover, onClose])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // Clic sur le fond (le dialog lui-même) : fermeture.
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className={cn(
        'm-0 w-full max-w-none flex-col overflow-hidden bg-white p-0 text-ink open:flex',
        'fixed inset-x-0 top-auto bottom-0 max-h-[85dvh] rounded-t-3xl backdrop:bg-ink/50',
        'animate-sheet-up lg:animate-sheet-in',
        popover
          ? 'lg:absolute lg:z-40 lg:inset-x-auto lg:top-full lg:bottom-auto lg:left-0 lg:mt-2 lg:max-h-[min(70dvh,480px)] lg:w-80 lg:rounded-2xl lg:border lg:border-line lg:shadow-[0_12px_40px_rgba(11,31,51,0.18)]'
          : 'lg:top-0 lg:bottom-0 lg:m-auto lg:h-fit lg:max-w-[440px] lg:rounded-3xl lg:shadow-[0_12px_40px_rgba(11,31,51,0.18)]',
      )}
    >
      <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2">
        <h2 id={titleId} className="text-lg font-extrabold">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => ref.current?.close()}
          className="flex size-11 items-center justify-center rounded-xl bg-foam transition-transform active:scale-95"
        >
          <CloseIcon size={18} />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-[calc(env(safe-area-inset-bottom)+20px)]">
        {shown && children}
      </div>
    </dialog>
  )
}
