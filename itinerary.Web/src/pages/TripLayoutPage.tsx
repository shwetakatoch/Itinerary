import { ArrowLeft, CalendarDays, Info, ListChecks, MapPin, Route, Wallet } from 'lucide-react'
import { Link, Outlet, useParams } from 'react-router'
import { Page } from '@/components/layout/Page'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Spinner } from '@/components/ui/Spinner'
import { Tabs } from '@/components/ui/Tabs'
import { TripCover, useTrip } from '@/features/trips'
import { formatRange } from '@/lib/format'

export function TripLayoutPage() {
  const { tripId = '' } = useParams()
  const { trip, error, isPending } = useTrip(tripId)
  const back = (
    <Link to="/trips" className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
      <ArrowLeft className="size-4" aria-hidden />
      All trips
    </Link>
  )

  if (isPending) return <Spinner label="Loading trip…" />

  if (!trip) {
    return (
      <Page className="grid gap-4">
        {error ? (
          <>
            <ErrorMessage error={error} />
            <div>{back}</div>
          </>
        ) : (
          <EmptyState icon={MapPin} title="Trip not found" action={back}>
            It may have been deleted.
          </EmptyState>
        )}
      </Page>
    )
  }

  const base = `/trips/${trip.id}`

  return (
    <Page className="grid grid-cols-1 gap-6">
      <div>{back}</div>
      <Card className="overflow-hidden">
        <TripCover seed={trip.destination} className="h-20 md:h-24" />
        <div className="p-5 md:p-6">
          <h1 className="text-title">{trip.title}</h1>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-muted">
            <span className="flex items-center gap-2">
              <MapPin className="size-4" aria-hidden />
              {trip.destination}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden />
              {formatRange(trip.startDate, trip.endDate)}
            </span>
          </p>
        </div>
      </Card>

      <Tabs
        label="Trip sections"
        tabs={[
          { to: base, label: 'Itinerary', icon: Route, end: true },
          { to: `${base}/budget`, label: 'Budget', icon: Wallet },
          { to: `${base}/packing`, label: 'Packing', icon: ListChecks },
        ]}
      />
      <p className="flex items-center gap-2 text-sm text-muted">
        <Info className="size-4 shrink-0" aria-hidden />
        Preview: changes on these tabs are not saved and reset when you reload.
      </p>

      {/* Keyed so that per-tab state resets when switching trips. */}
      <div key={trip.id}>
        <Outlet context={trip} />
      </div>
    </Page>
  )
}
