import type { ComponentType } from 'react'
import type { IconProps } from '../ui/icons'
import { BoardIcon, TrophyIcon, UserIcon, WavesIcon } from '../ui/icons'

export interface NavItem {
  to: '/' | '/planches' | '/progression' | '/profil'
  label: string
  Icon: ComponentType<IconProps>
  /** Le chemin appartient-il à cet onglet ? */
  match: (pathname: string) => boolean
}

export const navItems: NavItem[] = [
  {
    to: '/',
    label: 'Spots',
    Icon: WavesIcon,
    match: (p) => p === '/' || p.startsWith('/spots'),
  },
  {
    to: '/planches',
    label: 'Planches',
    Icon: BoardIcon,
    match: (p) => p.startsWith('/planches'),
  },
  {
    to: '/progression',
    label: 'Progrès',
    Icon: TrophyIcon,
    match: (p) => p.startsWith('/progression'),
  },
  {
    to: '/profil',
    label: 'Profil',
    Icon: UserIcon,
    match: (p) => p.startsWith('/profil'),
  },
]
