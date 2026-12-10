// Données fictives de la maquette. Aucune valeur n'est réelle. Import à adapter : '../types'.
import type {
  Board,
  BoardRecommendation,
  ForecastDay,
  Quality,
  SpotDetail,
  SpotSummary,
  BestChoice,
  BoardRanking,
  Progress,
  UserProfile,
} from '../types'

export const spots: SpotSummary[] = [
  {
    id: 'la-sauzaie',
    name: 'La Sauzaie',
    town: 'Brétignolles-sur-Mer',
    score: 8.1,
    quality: 'great',
    waveMin: 1.4,
    waveMax: 1.8,
    wind: 'offshore',
    beginnerFriendly: false,
    aboveLevel: true,
    favorite: false,
    driveMinutes: 32,
  },
  {
    id: 'sauveterre',
    name: 'Sauveterre',
    town: 'Olonne-sur-Mer',
    score: 7.4,
    quality: 'good',
    waveMin: 1.0,
    waveMax: 1.4,
    wind: 'offshore',
    beginnerFriendly: true,
    aboveLevel: false,
    favorite: true,
    driveMinutes: 18,
  },
  {
    id: 'l-aubraie',
    name: "L'Aubraie",
    town: "Les Sables-d'Olonne",
    score: 6.8,
    quality: 'good',
    waveMin: 1.2,
    waveMax: 1.6,
    wind: 'offshore',
    beginnerFriendly: false,
    aboveLevel: false,
    favorite: true,
    driveMinutes: 15,
  },
  {
    id: 'les-dunes',
    name: 'Les Dunes',
    town: 'Brétignolles-sur-Mer',
    score: 6.5,
    quality: 'good',
    waveMin: 1.0,
    waveMax: 1.4,
    wind: 'side',
    beginnerFriendly: true,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 28,
  },
  {
    id: 'tanchet',
    name: 'Tanchet',
    town: "Les Sables-d'Olonne",
    score: 6.1,
    quality: 'ok',
    waveMin: 0.8,
    waveMax: 1.2,
    wind: 'side',
    beginnerFriendly: false,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 14,
  },
  {
    id: 'les-conches',
    name: 'Les Conches',
    town: 'Longeville-sur-Mer',
    score: 5.8,
    quality: 'ok',
    waveMin: 0.8,
    waveMax: 1.0,
    wind: 'side',
    beginnerFriendly: true,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 35,
  },
  {
    id: 'grande-plage-st-gilles',
    name: 'Grande Plage',
    town: 'Saint-Gilles-Croix-de-Vie',
    score: 5.2,
    quality: 'ok',
    waveMin: 0.6,
    waveMax: 1.0,
    wind: 'offshore',
    beginnerFriendly: true,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 38,
  },
  {
    id: 'bud-bud',
    name: 'Bud-Bud',
    town: 'Longeville-sur-Mer',
    score: 4.0,
    quality: 'poor',
    waveMin: 0.5,
    waveMax: 0.8,
    wind: 'side',
    beginnerFriendly: false,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 36,
  },
  {
    id: 'la-terriere',
    name: 'La Terrière',
    town: 'La Tranche-sur-Mer',
    score: 3.6,
    quality: 'poor',
    waveMin: 0.4,
    waveMax: 0.6,
    wind: 'onshore',
    beginnerFriendly: true,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 45,
  },
  {
    id: 'grande-plage-sables',
    name: 'Grande Plage',
    town: "Les Sables-d'Olonne",
    score: 2.4,
    quality: 'poor',
    waveMin: 0.2,
    waveMax: 0.4,
    wind: 'offshore',
    beginnerFriendly: true,
    aboveLevel: false,
    favorite: false,
    driveMinutes: 12,
  },
]

export const boards: Board[] = [
  {
    id: 'mid-72',
    name: "Mid-length 7'2",
    type: 'mid-length',
    volumeL: 48,
    dimensions: '21 ¾ × 2 ¾',
    fins: '2+1',
  },
  {
    id: 'fish-510',
    name: "Fish 5'10",
    type: 'fish',
    volumeL: 34,
    dimensions: '21 × 2 ½',
    fins: 'Twin',
  },
  {
    id: 'short-60',
    name: "Shortboard 6'0",
    type: 'shortboard',
    volumeL: 29,
    dimensions: '19 ¼ × 2 ⅜',
    fins: 'Thruster',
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

export function getSpot(id: string): SpotDetail | undefined {
  const s = spots.find((x) => x.id === id)
  if (!s) return undefined
  return {
    ...s,
    breakType: s.id === 'la-sauzaie' ? 'Reef' : 'Beach break',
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
    swellHeight: 1.6,
    swellPeriod: 11,
    swellDirection: 'Ouest',
    swellDegrees: 270,
    windSpeed: 12,
    windDirection: 'Est',
    windDegrees: 90,
    waterTemp: 15,
    wetsuit: 'Combi 4/3 mm',
    waveSizeLabel: 'Taille épaule à tête',
    forecast: sampleForecast,
    tide: {
      lowTime: '08:12',
      lowHeight: 1.1,
      highTime: '14:26',
      highHeight: 5.4,
      coefficient: 78,
      idealWindow: 'mi-marée montante',
      idealStart: '10:00',
      idealEnd: '13:00',
    },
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
  preferences: { homeArea: 'Vendée', maxDriveMinutes: 45, notifications: false },
}

export const bestChoice: BestChoice = {
  spot: spots[1],
  windSpeed: 12,
  windDirection: 'Est',
  tideState: 'rising',
  boardName: "Mid-length 7'2",
  boardHint: 'vagues molles, de la rame',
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
