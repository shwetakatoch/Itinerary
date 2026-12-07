import { apiClient } from '@/lib/apiClient'
import type { CreateTripInput, Trip } from '../types'

export const tripsApi = {
  list: (signal?: AbortSignal) => apiClient.get<Trip[]>('/trips', signal),
  create: (input: CreateTripInput) => apiClient.post<Trip>('/trips', input),
  remove: (id: string) => apiClient.delete(`/trips/${id}`),
}
