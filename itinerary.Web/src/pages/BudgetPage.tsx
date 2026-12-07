import { BudgetOverview } from '@/features/budget'
import { useCurrentTrip } from './tripContext'

export function BudgetPage() {
  return <BudgetOverview tripId={useCurrentTrip().id} />
}
