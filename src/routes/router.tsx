import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
  redirect,
} from '@tanstack/react-router'
import { AppShell } from '../components/layout/AppShell'
import { RouteError } from './RouteError'
import { NotFoundPage } from './NotFoundPage'
import { hasCompletedOnboarding } from '../lib/onboarding'

const rootRoute = createRootRoute({
  component: AppShell,
  notFoundComponent: NotFoundPage,
  errorComponent: RouteError,
})

const spotsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  // Premier lancement : on passe d'abord par l'onboarding.
  beforeLoad: () => {
    if (!hasCompletedOnboarding()) throw redirect({ to: '/bienvenue' })
  },
  component: lazyRouteComponent(() => import('./SpotsPage')),
})

const spotRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/spots/$spotId',
  component: lazyRouteComponent(() => import('./SpotPage')),
})

const boardsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/planches',
  component: lazyRouteComponent(() => import('./BoardsPage')),
})

const newBoardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/planches/nouvelle',
  component: lazyRouteComponent(() => import('./NewBoardPage')),
})

const progressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/progression',
  component: lazyRouteComponent(() => import('./ProgressPage')),
})

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profil',
  component: lazyRouteComponent(() => import('./ProfilePage')),
})

const welcomeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bienvenue',
  component: lazyRouteComponent(() => import('./OnboardingPage')),
})

const routeTree = rootRoute.addChildren([
  spotsRoute,
  spotRoute,
  boardsRoute,
  newBoardRoute,
  progressRoute,
  profileRoute,
  welcomeRoute,
])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPreloadDelay: 30,
  defaultViewTransition: true,
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
