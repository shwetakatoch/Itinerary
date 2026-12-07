import { Luggage } from 'lucide-react'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Spinner } from '@/components/ui/Spinner'
import { useDeleteTrip, useTrips } from '../hooks/useTrips'
import { sampleTrip } from '../sampleTrip'
import { TripCard } from './TripCard'

/** The saved trips, followed by the sample trip, which is always available. */
export function TripList() {
  const { data: trips, error, isPending } = useTrips()
  const deleteTrip = useDeleteTrip()

  return (
    <div className="grid gap-6">
      {isPending && <Spinner label="Loading trips…" />}
      {error && <ErrorMessage error={error} />}
      {deleteTrip.error && <ErrorMessage error={deleteTrip.error} />}
      {trips?.length === 0 && (
        <EmptyState icon={Luggage} title="No trips yet">
          Create your first trip, or explore the sample below to see how planning works.
        </EmptyState>
      )}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {trips?.map((trip) => (
          <li key={trip.id} className="grid">
            <TripCard
              trip={trip}
              onDelete={() => {
                if (window.confirm(`Delete "${trip.title}"?`)) deleteTrip.mutate(trip.id)
              }}
              deleting={deleteTrip.isPending}
            />
          </li>
        ))}
        <li className="grid">
          <TripCard trip={sampleTrip} tag="Sample" />
        </li>
      </ul>
    </div>
  )
}
