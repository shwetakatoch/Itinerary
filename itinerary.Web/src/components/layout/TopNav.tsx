import { Link, NavLink } from 'react-router'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { cn } from '@/lib/cn'
import { HeaderScene } from './HeaderScene'
import { Logo } from './Logo'
import { navItems } from './navItems'
import { ThemeToggle } from './ThemeToggle'

export function TopNav() {
  return (
    <header className="sticky top-0 z-[1100] px-3 pt-3">
      {/* The 2px padding shows the gradient as a border. */}
      <div className="mx-auto max-w-6xl rounded-full bg-linear-to-r from-accent via-[#8b6fe8] to-[#f6b58b] p-0.5 shadow-card">
        <div className="relative isolate flex h-15 items-center justify-between gap-4 overflow-hidden rounded-full bg-surface pr-2 pl-5">
          <HeaderScene />
          <Logo />
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 rounded-full px-4 py-2 text-[0.9375rem] font-medium hover:bg-tint',
                    isActive && 'bg-tint',
                  )
                }
              >
                <Icon className="size-4 text-primary" aria-hidden />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Link to="/trips" className={buttonStyles({ size: 'sm' })}>
              Plan a trip
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
