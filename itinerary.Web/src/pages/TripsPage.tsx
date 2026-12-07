import { CreateTripForm, TripList } from '@/features/trips'

export function TripsPage() {
  return (
    <>
      <h1>Trips</h1>
      <CreateTripForm />
      <TripList />
    </>
  )
}
