import { Link } from '@tanstack/react-router'
import { cn } from '../../lib/cn'
import { navItems } from './nav'

/** Barre d'onglets mobile, au-dessus de la safe area. */
export function TabBar({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Navigation principale"
      className="vt-nav fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-4">
        {navItems.map(({ to, label, Icon, match }) => {
          const active = match(pathname)
          return (
            <li key={to}>
              <Link
                to={to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-[68px] flex-col items-center justify-center gap-1 text-[11px] transition-colors active:scale-[0.97]',
                  active ? 'font-extrabold text-sea' : 'font-bold text-slate',
                )}
              >
                <Icon />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
