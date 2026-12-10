// Types de la maquette. Ils décrivent ce que le front attend :
// ils serviront de point de départ au contrat de l'API C#.

export type Quality = 'poor' | 'ok' | 'good' | 'great'

export type WindRelation = 'offshore' | 'side' | 'onshore'

export type SkillLevel = 'debutant' | 'intermediaire' | 'confirme' | 'expert'

export interface SpotSummary {
  id: string
  name: string
  town: string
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
  driveMinutes: number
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
  idealWindow: string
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

export type BoardType = 'mousse' | 'longboard' | 'mid-length' | 'fish' | 'shortboard' | 'gun'

export interface Board {
  id: string
  name: string
  type: BoardType
  volumeL: number
  dimensions: string
  fins: string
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
