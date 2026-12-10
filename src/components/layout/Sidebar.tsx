import { Link } from '@tanstack/react-router'
import { cn } from '../../lib/cn'
import { InstallPrompt } from './InstallPrompt'
import { navItems } from './nav'

/** Barre latérale fixe pour les écrans ≥ 1024 px. */
export function Sidebar({ pathname }: { pathname: string }) {
  return (
    <aside className="vt-nav fixed inset-y-0 left-0 z-30 hidden w-60 flex-col gap-8 border-r border-line bg-white p-5 lg:flex">
      <Link to="/" className="flex items-center gap-3 px-1 pt-1">
        <img src="/icon.svg" alt="" width={36} height={36} className="rounded-[10px]" />
        <span className="text-xl font-extrabold tracking-tight">Houle</span>
      </Link>
      <nav aria-label="Navigation principale">
        <ul className="flex flex-col gap-1">
          {navItems.map(({ to, label, Icon, match }) => {
            const active = match(pathname)
            return (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex h-11 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors',
                    active
                      ? 'bg-sea-soft font-extrabold text-sea'
                      : 'font-bold text-slate hover:bg-foam hover:text-ink',
                  )}
                >
                  <Icon size={20} />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="mt-auto">
        <InstallPrompt compact />
      </div>
    </aside>
  )
}
