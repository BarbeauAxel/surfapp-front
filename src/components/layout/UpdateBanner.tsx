import { useRegisterSW } from 'virtual:pwa-register/react'

/** Écrans où l'on ne doit jamais interrompre l'utilisateur : le bandeau attend la sortie. */
export const isUpdateBlocked = (pathname: string) =>
  pathname === '/bienvenue' || pathname === '/planches/nouvelle'

/**
 * Bandeau « Nouvelle version disponible ». Le service worker reste en attente
 * jusqu'à ce que l'utilisateur choisisse de mettre à jour.
 */
export function UpdateBanner({ pathname }: { pathname: string }) {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh || isUpdateBlocked(pathname)) return null

  return (
    <div
      role="status"
      className="fixed top-[calc(env(safe-area-inset-top)+12px)] left-1/2 z-50 flex w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-2xl bg-ink py-2 pr-2 pl-4 text-sm text-white shadow-[0_8px_24px_rgba(11,31,51,0.25)]"
    >
      <span className="font-semibold">Nouvelle version disponible</span>
      <button
        type="button"
        onClick={() => void updateServiceWorker(true)}
        className="min-h-11 shrink-0 rounded-xl bg-mint px-3.5 text-[13px] font-extrabold text-ink transition-transform active:scale-[0.98]"
      >
        Mettre à jour
      </button>
    </div>
  )
}
