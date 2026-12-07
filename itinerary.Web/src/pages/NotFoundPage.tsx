import { Compass } from 'lucide-react'
import { Link } from 'react-router'
import { Page } from '@/components/layout/Page'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { EmptyState } from '@/components/ui/EmptyState'

export function NotFoundPage() {
  return (
    <Page>
      <EmptyState
        icon={Compass}
        title="Page not found"
        action={
          <Link to="/trips" className={buttonStyles()}>
            Back to trips
          </Link>
        }
      >
        That route is not on the map.
      </EmptyState>
    </Page>
  )
}
