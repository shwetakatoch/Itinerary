import { Camera, Check, TrainFront, Utensils } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Progress } from '@/components/ui/Progress'
import { TripCover } from '@/features/trips'
import { cn } from '@/lib/cn'
import { formatMoney } from '@/lib/format'

// Small illustrations of the product, built from the same components as the app.

const stops = [
  { icon: TrainFront, title: 'Arrive by train', meta: '11:00 · Jaipur Junction' },
  { icon: Utensils, title: 'Lunch in the old city', meta: '13:00 · Johari Bazaar' },
  { icon: Camera, title: 'Museum at dusk', meta: '17:30 · Albert Hall Museum' },
]

export function ItineraryPreview() {
  return (
    <Card className="overflow-hidden shadow-float">
      <TripCover seed="Jaipur, Rajasthan" className="h-32" />
      <div className="grid gap-3 p-5">
        <p className="font-display font-semibold">Day 1 · Winter in Jaipur</p>
        {stops.map(({ icon: Icon, title, meta }) => (
          <div key={title} className="flex items-center gap-3 rounded-control border border-line p-3">
            <span className="grid size-10 place-items-center rounded-control bg-tint text-primary">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-muted">{meta}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export function BudgetPreview() {
  return (
    <Card className="grid gap-3 p-6 shadow-float">
      <p className="text-sm text-muted">Spent so far</p>
      <p className="font-display text-4xl font-semibold">{formatMoney(21249)}</p>
      <Progress value={21249} max={40000} label="Example budget used" />
      <p className="text-sm text-muted">
        {formatMoney(18751)} left of {formatMoney(40000)}
      </p>
    </Card>
  )
}

export function PackingPreview() {
  const items = [
    ['Aadhaar card', true],
    ['Walking shoes', true],
    ['Power bank', false],
    ['Sunscreen', false],
  ] as const

  return (
    <Card className="grid gap-3 p-6 shadow-float">
      {items.map(([name, packed]) => (
        <p key={name} className="flex items-center gap-3">
          <span
            className={cn(
              'grid size-6 place-items-center rounded-md border',
              packed ? 'border-primary bg-primary text-on-primary' : 'border-control',
            )}
          >
            {packed && <Check className="size-4" aria-hidden />}
          </span>
          <span className={cn(packed && 'text-muted line-through')}>{name}</span>
        </p>
      ))}
    </Card>
  )
}
