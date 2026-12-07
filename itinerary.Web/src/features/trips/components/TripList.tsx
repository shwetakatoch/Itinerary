import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { useDeleteTrip, useTrips } from '../hooks/useTrips'

export function TripList() {
  const { data: trips, error, isPending } = useTrips()
  const deleteTrip = useDeleteTrip()

  if (isPending) return <p>Loading trips…</p>
  if (error) return <ErrorMessage error={error} />
  if (trips.length === 0) return <p>No trips yet.</p>

  return (
    <>
      {deleteTrip.error && <ErrorMessage error={deleteTrip.error} />}
      <ul className="trip-list">
        {trips.map((trip) => (
          <li key={trip.id}>
            <span>
              <strong>{trip.title}</strong> · {trip.destination} · {trip.startDate} to{' '}
              {trip.endDate}
            </span>
            <button
              type="button"
              onClick={() => deleteTrip.mutate(trip.id)}
              disabled={deleteTrip.isPending}
              aria-label={`Delete ${trip.title}`}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
