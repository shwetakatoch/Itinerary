import { ItineraryPlanner } from '@/features/itinerary'
import { useCurrentTrip } from './tripContext'

export function ItineraryPage() {
  const trip = useCurrentTrip()

  return <ItineraryPlanner tripId={trip.id} startDate={trip.startDate} endDate={trip.endDate} />
}
