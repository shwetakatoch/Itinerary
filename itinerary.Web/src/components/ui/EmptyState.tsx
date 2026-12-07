import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon: LucideIcon
  title: string
  children?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="grid justify-items-center gap-3 rounded-card border border-dashed border-control bg-surface px-6 py-10 text-center">
      <span className="grid size-12 place-items-center rounded-control bg-tint text-primary">
        <Icon className="size-6" aria-hidden />
      </span>
      <h3 className="text-lg">{title}</h3>
      {children && <p className="max-w-sm text-muted">{children}</p>}
      {action}
    </div>
  )
}
