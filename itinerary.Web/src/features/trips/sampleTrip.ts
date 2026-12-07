import type { Trip } from './types'

export const SAMPLE_TRIP_ID = 'sample'

/** A filled demo trip that works without the backend. */
export const sampleTrip: Trip = {
  id: SAMPLE_TRIP_ID,
  title: 'Winter in Jaipur',
  destination: 'Jaipur, Rajasthan',
  startDate: '2027-01-15',
  endDate: '2027-01-18',
}
