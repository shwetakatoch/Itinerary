import type { SyntheticEvent } from 'react'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { useCreateTrip } from '../hooks/useTrips'

export function CreateTripForm() {
  const createTrip = useCreateTrip()

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    createTrip.mutate(
      {
        title: String(data.get('title')),
        destination: String(data.get('destination')),
        startDate: String(data.get('startDate')),
        endDate: String(data.get('endDate')),
      },
      { onSuccess: () => form.reset() },
    )
  }

  return (
    <form className="trip-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input name="title" required maxLength={100} />
      </label>
      <label>
        Destination
        <input name="destination" required maxLength={100} />
      </label>
      <label>
        Start date
        <input name="startDate" type="date" required />
      </label>
      <label>
        End date
        <input name="endDate" type="date" required />
      </label>
      <button type="submit" disabled={createTrip.isPending}>
        Add trip
      </button>
      {createTrip.error && <ErrorMessage error={createTrip.error} />}
    </form>
  )
}
