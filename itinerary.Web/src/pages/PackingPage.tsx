import { PackingChecklist } from '@/features/packing'
import { useCurrentTrip } from './tripContext'

export function PackingPage() {
  return <PackingChecklist tripId={useCurrentTrip().id} />
}
