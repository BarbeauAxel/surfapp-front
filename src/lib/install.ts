import { useSyncExternalStore } from 'react'

// Invite d'installation de la PWA : `beforeinstallprompt` (Chromium) ou aide manuelle (iOS).

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

interface InstallState {
  deferred: BeforeInstallPromptEvent | null
  installed: boolean
}

let state: InstallState = { deferred: null, installed: isStandalone() }
const listeners = new Set<() => void>()

function set(next: InstallState) {
  state = next
  listeners.forEach((l) => l())
}

function isStandalone() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

/** À appeler une fois au démarrage : l'événement peut partir avant le premier rendu. */
export function initInstallListener() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    set({ ...state, deferred: e as BeforeInstallPromptEvent })
  })
  window.addEventListener('appinstalled', () => set({ deferred: null, installed: true }))
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  // iPadOS se présente comme un Mac
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export function useInstall() {
  const s = useSyncExternalStore(subscribe, () => state)
  return {
    installed: s.installed,
    canPrompt: s.deferred !== null,
    showIosHelp: !s.installed && s.deferred === null && isIos(),
    async install() {
      if (!s.deferred) return
      await s.deferred.prompt()
      const { outcome } = await s.deferred.userChoice
      if (outcome === 'accepted') set({ deferred: null, installed: true })
      else set({ ...state, deferred: null })
    },
  }
}
