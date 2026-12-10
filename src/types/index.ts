// Types du domaine. Ils décrivent ce que le front attend :
// ils serviront de point de départ au contrat de l'API C#.

export type Quality = 'poor' | 'ok' | 'good' | 'great'

export type WindRelation = 'offshore' | 'side' | 'onshore'

/** Façade maritime */
export type Facade = 'manche' | 'atlantique' | 'mediterranee'

export interface Region {
  id: string
  name: string
  facade: Facade
  /** Centre approximatif de la région (sert d'origine aux distances en maquette) */
  latitude: number
  longitude: number
  spotCount: number
}

export type SpotSort = 'score' | 'distance'

/** Paramètres de GET /api/spots */
export interface SpotsQuery {
  regionId?: string
  /** Recherche sur le nom du spot ou de la ville */
  query?: string
  sort: SpotSort
}

export type SkillLevel = 'debutant' | 'intermediaire' | 'confirme' | 'expert'

export interface SpotSummary {
  id: string
  name: string
  town: string
  regionId: string
  latitude: number
  longitude: number
  /** Score 0–10, déjà calculé côté serveur */
  score: number
  quality: Quality
  waveMin: number
  waveMax: number
  wind: WindRelation
  beginnerFriendly: boolean
  /** Le spot dépasse le niveau du surfeur connecté */
  aboveLevel: boolean
  favorite: boolean
  /** Distance à la zone habituelle de l'utilisateur, en km (calculée côté serveur) */
  distanceKm: number
}

export interface ScoreReason {
  positive: boolean
  text: string
}

export interface ForecastSlot {
  hour: string
  waveHeight: number
  quality: Quality
}

export interface ForecastDay {
  label: string
  slots: ForecastSlot[]
}

export interface TideInfo {
  lowTime: string
  lowHeight: number
  highTime: string
  highHeight: number
  coefficient: number
  /** Marée quasi nulle (Méditerranée) : pas de courbe à afficher */
  negligible: boolean
  /** ex. « mi-marée montante » */
  idealWindow: string
  /** Fenêtre idéale, au format HH:mm (calculée côté serveur) */
  idealStart: string
  idealEnd: string
}

export interface SpotDetail extends SpotSummary {
  breakType: string
  levelLabel: string
  reasons: ScoreReason[]
  swellHeight: number
  swellPeriod: number
  swellDirection: string
  swellDegrees: number
  windSpeed: number
  windDirection: string
  windDegrees: number
  waterTemp: number
  wetsuit: string
  waveSizeLabel: string
  forecast: ForecastDay[]
  tide: TideInfo
  bestBoard: BoardRecommendation
}

export type BoardType =
  'mousse' | 'longboard' | 'mid-length' | 'fish' | 'shortboard' | 'gun'

export interface Board {
  id: string
  name: string
  type: BoardType
  volumeL: number
  dimensions: string
  fins: string
  /** Planche principale (exactement une par utilisateur) */
  isMain: boolean
}

export interface BoardRecommendation {
  boardId: string
  boardName: string
  volumeL: number
  matchPct: number
  why: string
}

export interface Quest {
  id: string
  title: string
  subtitle: string
  xp: number
  done: boolean
}

export type WeekState = 'done' | 'frozen' | 'pending'

export interface Badge {
  id: string
  name: string
  short: string
  unlocked: boolean
}

/** Ancienneté de pratique, choisie à l'onboarding */
export type SurfingSince = 'jamais' | 'moins-1-an' | '1-3-ans' | 'plus-3-ans'

export interface UserPreferences {
  /** Zone habituelle : origine des distances */
  homeRegionId: string
  maxDistanceKm: number
  notifications: boolean
}

export interface UserProfile {
  firstName: string
  level: SkillLevel
  age: number
  heightCm: number
  weightKg: number
  surfingSince: SurfingSince
  streakWeeks: number
  preferences: UserPreferences
}

export type TideState = 'rising' | 'falling' | 'high' | 'low'

/** Meilleur spot du moment pour le surfeur, déjà choisi par le serveur */
export interface BestChoice {
  spot: SpotSummary
  windSpeed: number
  windDirection: string
  tideState: TideState
  boardName: string
  boardHint: string
}

export interface BoardRankingContext {
  /** ex. « Aujourd'hui · 10h–13h » */
  periodLabel: string
  spotName: string
  waveMin: number
  waveMax: number
  swellPeriod: number
}

export interface BoardRanking {
  context: BoardRankingContext
  items: BoardRecommendation[]
}

export interface WeekStatus {
  label: string
  state: WeekState
}

export interface Lesson {
  id: string
  title: string
  minutes: number
}

export interface Progress {
  rank: number
  rankTitle: string
  xp: number
  xpNextLevel: number
  streakWeeks: number
  streakRecord: number
  weeks: WeekStatus[]
  questsDaysLeft: number
  quests: Quest[]
  badges: Badge[]
  dailyLesson: Lesson
}
