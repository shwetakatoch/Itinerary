import { BedDouble, CalendarPlus, Camera, Plus, TrainFront, Trash2, Utensils } from 'lucide-react'
import { lazy, Suspense, useMemo, useState, type SyntheticEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Dialog } from '@/components/ui/Dialog'
import { EmptyState } from '@/components/ui/EmptyState'
import { Field, Input, Select } from '@/components/ui/Field'
import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/cn'
import { datesBetween, formatDate, plural } from '@/lib/format'
import { itineraryStore, type ActivityKind } from '../data'

// Leaflet is large, so it loads only when a map is shown.
const RouteMap = lazy(() => import('./RouteMap'))

const kinds = {
  sight: { label: 'Sight', icon: Camera },
  food: { label: 'Food', icon: Utensils },
  transport: { label: 'Transport', icon: TrainFront },
  stay: { label: 'Stay', icon: BedDouble },
}

export function ItineraryPlanner({
  tripId,
  startDate,
  endDate,
}: {
  tripId: string
  startDate: string
  endDate: string
}) {
  const [activities, setActivities] = itineraryStore.useStore(tripId)
  const [day, setDay] = useState(0)
  const [view, setView] = useState<'plan' | 'map'>('plan')
  const [adding, setAdding] = useState(false)
  const dates = datesBetween(startDate, endDate)

  const stops = useMemo(
    () =>
      activities
        .filter((activity) => activity.day === day)
        .toSorted((a, b) => a.time.localeCompare(b.time)),
    [activities, day],
  )
  const points = useMemo(
    () => stops.flatMap((stop) => (stop.position ? [stop.position] : [])),
    [stops],
  )

  function addActivity(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    setActivities((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        day,
        time: String(data.get('time')),
        title: String(data.get('title')),
        place: String(data.get('place')),
        kind: String(data.get('kind')) as ActivityKind,
      },
    ])
    setAdding(false)
  }

  return (
    <div className="grid gap-4">
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Trip days">
        {dates.map((date, index) => (
          <button
            key={date}
            type="button"
            aria-pressed={index === day}
            onClick={() => setDay(index)}
            className={cn(
              'shrink-0 rounded-control border px-4 py-2 text-left',
              index === day
                ? 'border-primary bg-primary text-on-primary'
                : 'border-line bg-surface hover:bg-tint',
            )}
          >
            <span className="block font-display text-sm font-semibold">Day {index + 1}</span>
            <span className="block text-xs">{formatDate(date, { weekday: 'short' })}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-2 lg:hidden">
        {(['plan', 'map'] as const).map((option) => (
          <Button
            key={option}
            size="sm"
            variant={view === option ? 'primary' : 'secondary'}
            aria-pressed={view === option}
            onClick={() => setView(option)}
          >
            {option === 'plan' ? 'Timeline' : 'Map'}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <section className={cn('grid gap-3', view === 'map' && 'max-lg:hidden')}>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg">
              Day {day + 1} · {plural(stops.length, 'stop')}
            </h2>
            <Button size="sm" variant="secondary" onClick={() => setAdding(true)}>
              <Plus className="size-4" aria-hidden />
              Add activity
            </Button>
          </div>

          {stops.length === 0 ? (
            <EmptyState icon={CalendarPlus} title="Nothing planned yet">
              Add the first activity for this day.
            </EmptyState>
          ) : (
            <ol className="grid gap-3">
              {stops.map((stop, index) => {
                const { label, icon: Icon } = kinds[stop.kind]
                return (
                  <li key={stop.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-primary font-display text-sm font-semibold">
                        {index + 1}
                      </span>
                      {index < stops.length - 1 && (
                        <span className="mt-1 w-0 grow border-l-2 border-dotted border-control" />
                      )}
                    </div>
                    <Card className="flex min-w-0 flex-1 items-center gap-3 p-4">
                      <span
                        className="grid size-11 shrink-0 place-items-center rounded-control bg-tint text-primary"
                        title={label}
                      >
                        <Icon className="size-5" aria-label={label} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[0.9375rem]">{stop.title}</h3>
                        <p className="truncate text-sm text-muted">
                          {stop.time} · {stop.place}
                        </p>
                      </div>
                      <Button
                        variant="danger"
                        size="icon"
                        aria-label={`Remove ${stop.title}`}
                        onClick={() =>
                          setActivities((current) => current.filter((item) => item.id !== stop.id))
                        }
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </Card>
                  </li>
                )
              })}
            </ol>
          )}
        </section>

        <Card
          className={cn(
            'isolate h-[28rem] overflow-hidden lg:sticky lg:top-24 lg:h-[34rem]',
            view === 'plan' && 'max-lg:hidden',
          )}
        >
          <Suspense fallback={<Spinner label="Loading map…" />}>
            {/* Remounting on view change makes Leaflet measure the visible container. */}
            <RouteMap key={view} stops={stops} points={points} />
          </Suspense>
        </Card>
      </div>

      <Dialog open={adding} onClose={() => setAdding(false)} title={`Add to day ${day + 1}`}>
        <form className="grid gap-4" onSubmit={addActivity}>
          <Field label="Activity">
            <Input name="title" required placeholder="Rajasthani dinner" />
          </Field>
          <Field label="Place">
            <Input name="place" required placeholder="Chokhi Dhani" />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Time">
              <Input name="time" type="time" required defaultValue="12:00" />
            </Field>
            <Field label="Type">
              <Select name="kind">
                {Object.entries(kinds).map(([value, { label }]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
          <Button type="submit" size="lg">
            Add activity
          </Button>
        </form>
      </Dialog>
    </div>
  )
}
