import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Page } from '@/components/layout/Page'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { PageHeader } from '@/components/ui/PageHeader'
import { CreateTripForm, TripList } from '@/features/trips'

export function TripsPage() {
  const [creating, setCreating] = useState(false)

  return (
    <Page>
      <PageHeader
        title="My trips"
        description="Everything you have planned, in one place."
        actions={
          <Button onClick={() => setCreating(true)}>
            <Plus className="size-4" aria-hidden />
            New trip
          </Button>
        }
      />
      <TripList />
      <Dialog open={creating} onClose={() => setCreating(false)} title="Plan a new trip">
        <CreateTripForm onCreated={() => setCreating(false)} />
      </Dialog>
    </Page>
  )
}
