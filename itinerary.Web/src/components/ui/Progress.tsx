import { cn } from '@/lib/cn'

export function Progress({
  value,
  max,
  label,
  tone = 'primary',
}: {
  value: number
  max: number
  label: string
  tone?: 'primary' | 'danger'
}) {
  const percent = max > 0 ? Math.min((value / max) * 100, 100) : 0

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className="h-2.5 overflow-hidden rounded-full bg-tint"
    >
      <div
        className={cn('h-full rounded-full', tone === 'danger' ? 'bg-danger' : 'bg-primary')}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
