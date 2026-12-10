import type { Region } from '../types'

// Latitude / longitude = point de référence de la région (ville-pivot), origine des distances.
export const regionsBase: Omit<Region, 'spotCount'>[] = [
  {
    id: 'manche',
    name: 'Manche – Normandie',
    facade: 'manche',
    latitude: 49.18,
    longitude: -0.37,
  },
  {
    id: 'bretagne',
    name: 'Bretagne',
    facade: 'atlantique',
    latitude: 47.99,
    longitude: -4.1,
  },
  {
    id: 'pays-de-la-loire',
    name: 'Pays de la Loire',
    facade: 'atlantique',
    latitude: 46.5,
    longitude: -1.79,
  },
  {
    id: 'charente',
    name: 'Charente-Maritime',
    facade: 'atlantique',
    latitude: 46.16,
    longitude: -1.15,
  },
  {
    id: 'gironde',
    name: 'Gironde',
    facade: 'atlantique',
    latitude: 44.66,
    longitude: -1.17,
  },
  {
    id: 'landes',
    name: 'Landes',
    facade: 'atlantique',
    latitude: 43.64,
    longitude: -1.43,
  },
  {
    id: 'pays-basque',
    name: 'Pays basque',
    facade: 'atlantique',
    latitude: 43.49,
    longitude: -1.47,
  },
  {
    id: 'mediterranee',
    name: 'Méditerranée',
    facade: 'mediterranee',
    latitude: 43.61,
    longitude: 3.88,
  },
]
