import { useQuery } from '@tanstack/react-query'
import {
  bestChoice,
  boardRankingResult,
  boards,
  getSpot,
  progress,
  spots,
  user,
} from '../mocks/data'
import { NotFoundError, simulate } from './simulate'

// Seul ce fichier lit src/mocks. Chaque queryFn est le futur appel HTTP (voir JOURNAL.md).

export const queryKeys = {
  user: ['user'] as const,
  spots: ['spots'] as const,
  spot: (id: string) => ['spots', id] as const,
  bestChoice: ['best-choice'] as const,
  boards: ['boards'] as const,
  boardRanking: ['boards', 'ranking'] as const,
  progress: ['progress'] as const,
}

/** GET /api/me */
export function useUser() {
  return useQuery({ queryKey: queryKeys.user, queryFn: () => simulate(user) })
}

/** GET /api/spots */
export function useSpots() {
  return useQuery({ queryKey: queryKeys.spots, queryFn: () => simulate(spots) })
}

/** GET /api/spots/{id} */
export function useSpot(id: string) {
  return useQuery({
    queryKey: queryKeys.spot(id),
    queryFn: async () => {
      const spot = await simulate(getSpot(id))
      if (!spot) throw new NotFoundError('Spot')
      return spot
    },
    retry: false,
  })
}

/** GET /api/spots/best */
export function useBestChoice() {
  return useQuery({ queryKey: queryKeys.bestChoice, queryFn: () => simulate(bestChoice) })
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
