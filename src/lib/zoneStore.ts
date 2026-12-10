import { useSyncExternalStore } from 'react'

// État d'interface partagé (non persisté) : zone habituelle choisie et région affichée.
// `null` = on suit la valeur du profil (zone) ou la zone (région affichée).

export const ALL_REGIONS = 'all'

interface ZoneState {
  home: string | null
  view: string | null
}

let state: ZoneState = { home: null, view: null }
const listeners = new Set<() => void>()

function set(next: ZoneState) {
  state = next
  listeners.forEach((l) => l())
}

export const zoneActions = {
  /** Change la zone habituelle (origine des distances) ; la liste suit cette zone. */
  setHome: (regionId: string) => set({ home: regionId, view: null }),
  /** Change seulement la région affichée sur l'écran Spots (ou « all »). */
  setView: (regionId: string) => set({ ...state, view: regionId }),
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useZoneStore(): ZoneState {
  return useSyncExternalStore(subscribe, () => state)
}
