// Données fictives. Aucune valeur n'est réelle.
// Ce fichier n'est lu QUE par les queryFn de src/api/ : il joue le rôle du serveur.
import type {
  BestChoice,
  Board,
  BoardRanking,
  BoardRecommendation,
  ForecastDay,
  Progress,
  Quality,
  Region,
  SpotDetail,
  SpotSummary,
  SpotsQuery,
  TideInfo,
  UserProfile,
} from '../types'
import { distanceKm } from './geo'
import { regionsBase } from './regions'
import { rawSpots, type RawSpot } from './spots'

// ───────── Régions et spots (avec distance à la zone de l'utilisateur) ─────────

export function listRegions(): Region[] {
  return regionsBase.map((r) => ({
    ...r,
    spotCount: rawSpots.filter((s) => s.regionId === r.id).length,
  }))
}

const regionOf = (id: string) => regionsBase.find((r) => r.id === id) ?? regionsBase[2]

function withDistance(s: RawSpot, homeRegionId: string): SpotSummary {
  const home = regionOf(homeRegionId)
  return {
    ...s,
    distanceKm: distanceKm(home.latitude, home.longitude, s.latitude, s.longitude),
  }
}

const normalize = (v: string) =>
  v
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** GET /api/regions/nearest : région la plus proche d'une position fictive (Nantes). */
export function locateNearestRegion(): Region {
  const here = { latitude: 47.22, longitude: -1.55 }
  const nearest = [...regionsBase].sort(
    (a, b) =>
      distanceKm(here.latitude, here.longitude, a.latitude, a.longitude) -
      distanceKm(here.latitude, here.longitude, b.latitude, b.longitude),
  )[0]
  return listRegions().find((r) => r.id === nearest.id) ?? listRegions()[0]
}

/** GET /api/spots : filtre par région et par recherche, trié par score ou par distance. */
export function listSpots(
  { regionId, query, sort }: SpotsQuery,
  homeRegionId: string,
): SpotSummary[] {
  const q = normalize((query ?? '').trim())
  return rawSpots
    .filter((s) => !regionId || s.regionId === regionId)
    .filter((s) => !q || normalize(`${s.name} ${s.town}`).includes(q))
    .map((s) => withDistance(s, homeRegionId))
    .sort((a, b) =>
      sort === 'distance'
        ? a.distanceKm - b.distanceKm || b.score - a.score
        : b.score - a.score || a.distanceKm - b.distanceKm,
    )
}
export const boards: Board[] = [
  {
    id: 'mid-72',
    name: "Mid-length 7'2",
    type: 'mid-length',
    volumeL: 48,
    dimensions: '21 ¾ × 2 ¾',
    fins: '2+1',
    isMain: true,
  },
  {
    id: 'fish-510',
    name: "Fish 5'10",
    type: 'fish',
    volumeL: 34,
    dimensions: '21 × 2 ½',
    fins: 'Twin',
    isMain: false,
  },
  {
    id: 'short-60',
    name: "Shortboard 6'0",
    type: 'shortboard',
    volumeL: 29,
    dimensions: '19 ¼ × 2 ⅜',
    fins: 'Thruster',
    isMain: false,
  },
]

export const boardRanking: BoardRecommendation[] = [
  {
    boardId: 'mid-72',
    boardName: "Mid-length 7'2",
    volumeL: 48,
    matchPct: 92,
    why: 'Vagues molles à mi-taille : son volume (48 L) te fait partir tôt sur la vague et garder de la vitesse dans les sections plates.',
  },
  {
    boardId: 'fish-510',
    boardName: "Fish 5'10",
    volumeL: 34,
    matchPct: 71,
    why: "Joueuse et rapide, mais 34 L pour ton gabarit : la rame devient difficile quand la houle mollit l'après-midi.",
  },
  {
    boardId: 'short-60',
    boardName: "Shortboard 6'0",
    volumeL: 29,
    matchPct: 48,
    why: "Taillée pour des vagues plus creuses et puissantes. Aujourd'hui, tu risques de manquer beaucoup de vagues.",
  },
]

const hours = ['6h', '9h', '12h', '15h', '18h', '21h']
const q = (v: string): Quality => (v === 'b' ? 'good' : v === 'c' ? 'ok' : 'poor')
function day(label: string, values: [number, string][]): ForecastDay {
  return {
    label,
    slots: values.map(([h, c], i) => ({ hour: hours[i], waveHeight: h, quality: q(c) })),
  }
}

const sampleForecast: ForecastDay[] = [
  day('Auj.', [
    [1.0, 'b'],
    [1.2, 'b'],
    [1.4, 'b'],
    [1.3, 'c'],
    [1.1, 'c'],
    [0.9, 'f'],
  ]),
  day('Ven.', [
    [1.5, 'b'],
    [1.7, 'b'],
    [1.8, 'c'],
    [1.6, 'c'],
    [1.4, 'f'],
    [1.2, 'f'],
  ]),
  day('Sam.', [
    [0.8, 'c'],
    [0.9, 'c'],
    [1.0, 'b'],
    [1.0, 'b'],
    [0.9, 'c'],
    [0.7, 'f'],
  ]),
  day('Dim.', [
    [0.5, 'f'],
    [0.6, 'f'],
    [0.6, 'c'],
    [0.7, 'c'],
    [0.6, 'f'],
    [0.5, 'f'],
  ]),
  day('Lun.', [
    [1.9, 'c'],
    [2.1, 'b'],
    [2.2, 'b'],
    [2.0, 'b'],
    [1.8, 'c'],
    [1.6, 'c'],
  ]),
]

const waterTempByRegion: Record<string, number> = {
  manche: 11,
  bretagne: 12,
  'pays-de-la-loire': 15,
  charente: 15,
  gironde: 14,
  landes: 14,
  'pays-basque': 15,
  mediterranee: 14,
}

const reefs = new Set(['la-sauzaie', 'la-palue'])

/** Mêmes créneaux pour tous les spots, mis à l'échelle de la taille moyenne du spot. */
function scaledForecast(spot: RawSpot): ForecastDay[] {
  const factor = (spot.waveMin + spot.waveMax) / 2 / 1.2
  return sampleForecast.map((d) => ({
    ...d,
    slots: d.slots.map((sl) => ({
      ...sl,
      waveHeight: Math.max(0.1, Math.round(sl.waveHeight * factor * 10) / 10),
    })),
  }))
}

function tideFor(spot: RawSpot): TideInfo {
  const region = regionOf(spot.regionId)
  if (region.facade === 'mediterranee') {
    // Marée quasi nulle : le front affiche un message plutôt qu'une courbe.
    return {
      lowTime: '04:30',
      lowHeight: 0.1,
      highTime: '10:50',
      highHeight: 0.3,
      coefficient: 0,
      idealWindow: 'sans objet',
      idealStart: '00:00',
      idealEnd: '00:00',
      negligible: true,
    }
  }
  const big = region.facade === 'manche'
  return {
    lowTime: '08:12',
    lowHeight: big ? 1.4 : 1.1,
    highTime: '14:26',
    highHeight: big ? 8.6 : 5.4,
    coefficient: big ? 88 : 78,
    idealWindow: 'mi-marée montante',
    idealStart: '10:00',
    idealEnd: '13:00',
    negligible: false,
  }
}

/** GET /api/spots/{id} */
export function getSpot(id: string, homeRegionId: string): SpotDetail | undefined {
  const raw = rawSpots.find((x) => x.id === id)
  if (!raw) return undefined
  const s = withDistance(raw, homeRegionId)
  const temp = waterTempByRegion[s.regionId] ?? 14
  const avg = (s.waveMin + s.waveMax) / 2
  return {
    ...s,
    breakType: reefs.has(s.id) ? 'Reef' : 'Beach break',
    levelLabel: s.aboveLevel
      ? 'Confirmés'
      : s.beginnerFriendly
        ? 'Tous niveaux'
        : 'Intermédiaires',
    reasons: [
      { positive: true, text: "Houle d'ouest bien orientée pour le spot" },
      {
        positive: s.wind === 'offshore',
        text:
          s.wind === 'offshore'
            ? "Vent d'est léger, offshore jusqu'à 13 h"
            : 'Vent side-shore, surface un peu ridée',
      },
      { positive: false, text: "Vent qui tourne side-shore en fin d'après-midi" },
    ],
    swellHeight: Math.round(avg * 1.3 * 10) / 10,
    swellPeriod: 11,
    swellDirection: 'Ouest',
    swellDegrees: 270,
    windSpeed: 12,
    windDirection: 'Est',
    windDegrees: 90,
    waterTemp: temp,
    wetsuit: temp <= 12 ? 'Combi 5/4 mm, cagoule' : 'Combi 4/3 mm',
    waveSizeLabel:
      avg >= 1.7
        ? 'Taille tête à surcote'
        : avg >= 1.1
          ? 'Taille épaule à tête'
          : 'Taille genou à taille',
    forecast: scaledForecast(raw),
    tide: tideFor(raw),
    bestBoard: boardRanking[0],
  }
}

export const user: UserProfile = {
  firstName: 'Camille',
  level: 'intermediaire',
  age: 28,
  heightCm: 178,
  weightKg: 74,
  surfingSince: '1-3-ans',
  streakWeeks: 3,
  preferences: {
    homeRegionId: 'pays-de-la-loire',
    maxDistanceKm: 100,
    notifications: false,
  },
}

/** GET /api/spots/best : meilleur score parmi les spots à ta portée et à ton niveau. */
export function getBestChoice(homeRegionId: string): BestChoice {
  const candidates = rawSpots
    .map((s) => withDistance(s, homeRegionId))
    .filter((s) => !s.aboveLevel && s.distanceKm <= user.preferences.maxDistanceKm)
  const best =
    candidates.sort((a, b) => b.score - a.score)[0] ??
    withDistance(rawSpots[1], homeRegionId)
  const main = boards.find((b) => b.isMain) ?? boards[0]
  return {
    spot: best,
    windSpeed: 12,
    windDirection: 'Est',
    tideState: 'rising',
    boardName: main.name,
    boardHint: 'vagues molles, de la rame',
  }
}
export const boardRankingResult: BoardRanking = {
  context: {
    periodLabel: "Aujourd'hui · 10h–13h",
    spotName: 'Sauveterre',
    waveMin: 1.0,
    waveMax: 1.4,
    swellPeriod: 11,
  },
  items: boardRanking,
}

export const progress: Progress = {
  rank: 7,
  rankTitle: 'Glisseur confirmé',
  xp: 1240,
  xpNextLevel: 1500,
  streakWeeks: 3,
  streakRecord: 7,
  weeks: [
    { label: 'S45', state: 'done' },
    { label: 'S46', state: 'frozen' },
    { label: 'S47', state: 'done' },
    { label: 'S48', state: 'done' },
    { label: 'S49', state: 'done' },
    { label: 'S50', state: 'pending' },
  ],
  questsDaysLeft: 4,
  quests: [
    {
      id: 'q1',
      title: 'Surfer à marée montante',
      subtitle: 'Sur un spot adapté à ton niveau',
      xp: 60,
      done: true,
    },
    {
      id: 'q2',
      title: 'Tester une autre planche',
      subtitle: 'Note ton ressenti après la session',
      xp: 40,
      done: false,
    },
    {
      id: 'q3',
      title: 'Lire la leçon « vent offshore »',
      subtitle: '2 minutes, sans sortir de chez toi',
      xp: 30,
      done: false,
    },
  ],
  badges: [
    { id: 'b1', name: 'Première session', short: '1', unlocked: true },
    { id: 'b2', name: 'Lève-tôt', short: '6h', unlocked: true },
    { id: 'b3', name: 'Lecteur de houle', short: 'Hs', unlocked: true },
    { id: 'b4', name: '5 spots', short: '5', unlocked: true },
    { id: 'b5', name: 'Hiver au large', short: '4/3', unlocked: true },
    { id: 'b6', name: 'Quiver ×3', short: '×3', unlocked: true },
    { id: 'b7', name: '10 spots', short: '10', unlocked: false },
    { id: 'b8', name: '50 sessions', short: '50', unlocked: false },
  ],
  dailyLesson: { id: 'l1', title: 'Pourquoi la période de houle compte', minutes: 2 },
}
