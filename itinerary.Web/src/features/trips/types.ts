export interface Trip {
  id: string
  title: string
  destination: string
  /** ISO date, yyyy-MM-dd */
  startDate: string
  /** ISO date, yyyy-MM-dd */
  endDate: string
}

export type CreateTripInput = Omit<Trip, 'id'>
