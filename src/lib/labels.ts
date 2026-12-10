import type {
  BoardType,
  Facade,
  Quality,
  SkillLevel,
  SurfingSince,
  TideState,
  WindRelation,
} from '../types'

// Libellés d'interface (présentation uniquement, pas de logique métier).

export const qualityLabel: Record<Quality, string> = {
  poor: 'Faible',
  ok: 'Correct',
  good: 'Bon',
  great: 'Très bon',
}

export const windLabel: Record<WindRelation, string> = {
  offshore: 'offshore',
  side: 'side',
  onshore: 'onshore',
}

export const tideStateLabel: Record<TideState, string> = {
  rising: 'Montante',
  falling: 'Descendante',
  high: 'Pleine mer',
  low: 'Basse mer',
}

export const skillLevels: { value: SkillLevel; label: string; hint: string }[] = [
  { value: 'debutant', label: 'Débutant', hint: 'Je mousse, je me lève dans la mousse' },
  {
    value: 'intermediaire',
    label: 'Intermédiaire',
    hint: 'Je prends des vagues au pic, je fais des virages',
  },
  { value: 'confirme', label: 'Confirmé', hint: 'Je surfe à l’aise jusqu’à 2 m' },
  { value: 'expert', label: 'Expert', hint: 'Gros jours, reefs, je gère tout' },
]

export const skillLabel = (level: SkillLevel) =>
  skillLevels.find((l) => l.value === level)?.label ?? level

export const surfingSinceOptions: { value: SurfingSince; label: string }[] = [
  { value: 'jamais', label: 'Jamais' },
  { value: 'moins-1-an', label: '< 1 an' },
  { value: '1-3-ans', label: '1–3 ans' },
  { value: 'plus-3-ans', label: '3 ans +' },
]

export const surfingSinceLabel = (v: SurfingSince) =>
  surfingSinceOptions.find((o) => o.value === v)?.label ?? v

export const boardTypeLabel: Record<BoardType, string> = {
  mousse: 'Mousse',
  longboard: 'Longboard',
  'mid-length': 'Mid-length',
  fish: 'Fish',
  shortboard: 'Shortboard',
  gun: 'Gun',
}

export const boardTypes: BoardType[] = [
  'mousse',
  'longboard',
  'mid-length',
  'fish',
  'shortboard',
  'gun',
]

export const facadeLabel: Record<Facade, string> = {
  manche: 'Manche',
  atlantique: 'Atlantique',
  mediterranee: 'Méditerranée',
}
