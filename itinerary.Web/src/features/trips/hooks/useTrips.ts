import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { tripsApi } from '../api/tripsApi'

const tripKeys = {
  all: ['trips'] as const,
}

export function useTrips() {
  return useQuery({
    queryKey: tripKeys.all,
    // No abort signal: React's StrictMode remounts in development, which would cancel the
    // first request mid-query and make the Visual Studio debugger break in the API.
    queryFn: () => tripsApi.list(),
  })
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
