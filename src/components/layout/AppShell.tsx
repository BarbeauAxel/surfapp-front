import { Outlet, useRouterState } from '@tanstack/react-router'
import { cn } from '../../lib/cn'
import { OfflineBanner } from './OfflineBanner'
import { UpdateBanner } from './UpdateBanner'
import { Sidebar } from './Sidebar'
import { TabBar } from './TabBar'

/** Pages qui ont leur propre barre d'action fixe : pas d'onglets en bas sur mobile. */
const hasOwnBottomBar = (p: string) =>
  p.startsWith('/spots/') || p === '/planches/nouvelle'

function Shell({ pathname }: { pathname: string }) {
  // Onboarding : pas de navigation.
  if (pathname === '/bienvenue') {
    return (
      <main id="contenu" className="min-h-dvh">
        <Outlet />
      </main>
    )
  }

  const tabs = !hasOwnBottomBar(pathname)

  return (
    <div className="min-h-dvh lg:pl-60">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
      >
        Aller au contenu
      </a>
      <Sidebar pathname={pathname} />
      <main
        id="contenu"
        tabIndex={-1}
        className={cn(
          'min-h-dvh outline-none',
          tabs && 'pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0',
        )}
      >
        <OfflineBanner />
        <Outlet />
      </main>
      {tabs && <TabBar pathname={pathname} />}
    </div>
  )
}

export function AppShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  return (
    <>
      <Shell pathname={pathname} />
      {/* Toujours monté : l'état de mise à jour survit à la navigation, l'affichage est différé. */}
      <UpdateBanner pathname={pathname} />
    </>
  )
}
