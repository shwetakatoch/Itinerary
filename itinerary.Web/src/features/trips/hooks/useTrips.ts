import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { tripsApi } from '../api/tripsApi'
import { SAMPLE_TRIP_ID, sampleTrip } from '../sampleTrip'

const tripKeys = {
  all: ['trips'] as const,
}

const listQuery = {
  queryKey: tripKeys.all,
  // No abort signal: React's StrictMode remounts in development, which would cancel the
  // first request mid-query and make the Visual Studio debugger break in the API.
  queryFn: () => tripsApi.list(),
}

export function useTrips() {
  return useQuery(listQuery)
}

/** One trip, taken from the list. The sample trip never calls the API. */
export function useTrip(id: string) {
  const isSample = id === SAMPLE_TRIP_ID
  const query = useQuery({
    ...listQuery,
    enabled: !isSample,
    select: (trips) => trips.find((trip) => trip.id === id) ?? null,
  })

  return isSample
    ? { trip: sampleTrip, error: null, isPending: false }
    : { trip: query.data ?? null, error: query.error, isPending: query.isPending }
}

export function useCreateTrip() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: tripsApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripKeys.all }),
  })
}

export function useDeleteTrip() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: tripsApi.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: tripKeys.all }),
  })
}
