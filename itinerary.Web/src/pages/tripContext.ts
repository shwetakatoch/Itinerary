import { useOutletContext } from 'react-router'
import type { Trip } from '@/features/trips'

/** The trip loaded by TripLayoutPage, for the tab pages under it. */
export const useCurrentTrip = () => useOutletContext<Trip>()
