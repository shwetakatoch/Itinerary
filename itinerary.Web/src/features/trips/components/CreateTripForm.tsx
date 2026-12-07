import type { SyntheticEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Field, Input } from '@/components/ui/Field'
import { useCreateTrip } from '../hooks/useTrips'

export function CreateTripForm({ onCreated }: { onCreated?: () => void }) {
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
      {
        onSuccess: () => {
          form.reset()
          onCreated?.()
        },
      },
    )
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <Field label="Trip name">
        <Input name="title" required maxLength={100} placeholder="Monsoon in Munnar" />
      </Field>
      <Field label="Destination">
        <Input name="destination" required maxLength={100} placeholder="Udaipur, Rajasthan" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Start date">
          <Input name="startDate" type="date" required />
        </Field>
        <Field label="End date">
          <Input name="endDate" type="date" required />
        </Field>
      </div>
      {createTrip.error && <ErrorMessage error={createTrip.error} />}
      <Button type="submit" size="lg" disabled={createTrip.isPending}>
        {createTrip.isPending ? 'Creating…' : 'Create trip'}
      </Button>
    </form>
  )
}
