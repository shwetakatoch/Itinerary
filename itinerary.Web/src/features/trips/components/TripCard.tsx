import { CalendarDays, MapPin, Trash2 } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { datesBetween, formatRange, plural } from '@/lib/format'
import type { Trip } from '../types'
import { TripCover } from './TripCover'

export function TripCard({
  trip,
  tag,
  onDelete,
  deleting,
}: {
  trip: Trip
  tag?: string
  onDelete?: () => void
  deleting?: boolean
}) {
  return (
    <Card className="relative flex flex-col overflow-hidden transition-shadow hover:shadow-float">
      <TripCover seed={trip.destination} className="h-32" />
      <div className="grid gap-2 p-5">
        <h3 className="text-lg">
          {/* The stretched link makes the whole card clickable. */}
          <Link to={`/trips/${trip.id}`} className="after:absolute after:inset-0">
            {trip.title}
          </Link>
        </h3>
        <p className="flex items-center gap-2 text-sm text-muted">
          <MapPin className="size-4" aria-hidden />
          {trip.destination}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays className="size-4" aria-hidden />
          {formatRange(trip.startDate, trip.endDate)}
        </p>
        <div className="mt-2 flex min-h-10 items-center justify-between">
          <Badge className="bg-tint">
            {tag ?? plural(datesBetween(trip.startDate, trip.endDate).length, 'day')}
          </Badge>
          {onDelete && (
            <Button
              variant="danger"
              size="icon"
              onClick={onDelete}
              disabled={deleting}
              aria-label={`Delete ${trip.title}`}
              className="relative"
            >
              <Trash2 className="size-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
