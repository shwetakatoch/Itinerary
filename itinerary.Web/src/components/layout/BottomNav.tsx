import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import { navItems } from './navItems'

/** Primary navigation on phones. */
export function BottomNav() {
  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-[1100] grid grid-cols-3 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              'grid h-16 place-content-center justify-items-center gap-1 text-xs font-medium',
              isActive ? 'text-primary' : 'text-muted',
            )
          }
        >
          <Icon className="size-5" aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
