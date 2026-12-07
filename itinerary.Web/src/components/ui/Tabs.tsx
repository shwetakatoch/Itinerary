import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'

export interface Tab {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

/** Segmented navigation between sibling routes. */
export function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  return (
    <nav aria-label={label} className="flex w-full gap-1 rounded-full bg-tint p-1 sm:w-fit">
      {tabs.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              'flex h-10 flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium sm:flex-none',
              isActive ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink',
            )
          }
        >
          <Icon className="size-4" aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
