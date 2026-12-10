import { useSyncExternalStore } from 'react'
import { useSpots } from '../../api/hooks'
import { WifiOffIcon } from '../ui/icons'

const subscribe = (cb: () => void) => {
  window.addEventListener('online', cb)
  window.addEventListener('offline', cb)
  return () => {
    window.removeEventListener('online', cb)
    window.removeEventListener('offline', cb)
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Bandeau affiché hors connexion : « Prévisions du jj/mm à hh:mm ». */
export function OfflineBanner() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine)
  // Date de la dernière donnée reçue (la maquette n'a pas de vrai horodatage serveur).
  const { dataUpdatedAt } = useSpots({ sort: 'score' })

  if (online) return null
  const d = new Date(dataUpdatedAt || Date.now())

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 bg-sun px-4 py-2 text-center text-[13px] font-bold text-[#3D2300]"
    >
      <WifiOffIcon size={16} />
      Hors ligne · Prévisions du {pad(d.getDate())}/{pad(d.getMonth() + 1)} à{' '}
      {pad(d.getHours())}h{pad(d.getMinutes())}
    </div>
  )
}
