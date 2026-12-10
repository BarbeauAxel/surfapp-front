import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { ALL_REGIONS, useZoneStore } from '../lib/zoneStore'
import {
  boardRankingResult,
  boards,
  getBestChoice,
  getSpot,
  listRegions,
  listSpots,
  locateNearestRegion,
  progress,
  user,
} from '../mocks/data'
import type { SpotsQuery } from '../types'
import { NotFoundError, simulate } from './simulate'

// Seul ce fichier lit src/mocks. Chaque queryFn est le futur appel HTTP (voir JOURNAL.md).
// Le serveur connaît la zone habituelle de l'utilisateur par son profil ; en maquette, elle est
// passée aux fonctions de mock et fait partie des clés de requête.

export const queryKeys = {
  user: ['user'] as const,
  regions: ['regions'] as const,
  spots: (q: SpotsQuery, home: string) => ['spots', q, home] as const,
  spot: (id: string, home: string) => ['spot', id, home] as const,
  bestChoice: (home: string) => ['best-choice', home] as const,
  boards: ['boards'] as const,
  boardRanking: ['boards', 'ranking'] as const,
  progress: ['progress'] as const,
}

/** GET /api/me */
export function useUser() {
  return useQuery({ queryKey: queryKeys.user, queryFn: () => simulate(user) })
}

/** Zone habituelle (origine des distances) et région affichée (« all » = toute la France). */
export function useZone() {
  const { data: me } = useUser()
  const store = useZoneStore()
  const homeRegionId =
    store.home ?? me?.preferences.homeRegionId ?? user.preferences.homeRegionId
  return {
    homeRegionId,
    viewRegionId: store.view ?? homeRegionId,
    isAll: (store.view ?? '') === ALL_REGIONS,
  }
}

/** GET /api/regions */
export function useRegions() {
  return useQuery({ queryKey: queryKeys.regions, queryFn: () => simulate(listRegions()) })
}

/** GET /api/regions/nearest?lat=&lon= : « Utiliser ma position » (position fictive en maquette). */
export function useLocateRegion() {
  return useMutation({ mutationFn: () => simulate(locateNearestRegion(), 700) })
}

/** GET /api/spots?regionId=&query=&sort=score|distance */
export function useSpots(params: SpotsQuery) {
  const { homeRegionId } = useZone()
  return useQuery({
    queryKey: queryKeys.spots(params, homeRegionId),
    queryFn: () => simulate(listSpots(params, homeRegionId)),
    placeholderData: keepPreviousData,
  })
}

/** GET /api/spots/{id} */
export function useSpot(id: string) {
  const { homeRegionId } = useZone()
  return useQuery({
    queryKey: queryKeys.spot(id, homeRegionId),
    queryFn: async () => {
      const spot = await simulate(getSpot(id, homeRegionId))
      if (!spot) throw new NotFoundError('Spot')
      return spot
    },
    retry: false,
  })
}

/** GET /api/spots/best */
export function useBestChoice() {
  const { homeRegionId } = useZone()
  return useQuery({
    queryKey: queryKeys.bestChoice(homeRegionId),
    queryFn: () => simulate(getBestChoice(homeRegionId)),
  })
}

/** GET /api/boards */
export function useBoards() {
  return useQuery({ queryKey: queryKeys.boards, queryFn: () => simulate(boards) })
}

/** GET /api/boards/ranking */
export function useBoardRanking() {
  return useQuery({
    queryKey: queryKeys.boardRanking,
    queryFn: () => simulate(boardRankingResult),
  })
}

/** GET /api/progress */
export function useProgress() {
  return useQuery({ queryKey: queryKeys.progress, queryFn: () => simulate(progress) })
}
