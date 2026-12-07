import { createBrowserRouter } from 'react-router'
import { AssistantPage } from '@/pages/AssistantPage'
import { BudgetPage } from '@/pages/BudgetPage'
import { ItineraryPage } from '@/pages/ItineraryPage'
import { LandingPage } from '@/pages/LandingPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PackingPage } from '@/pages/PackingPage'
import { TripLayoutPage } from '@/pages/TripLayoutPage'
import { TripsPage } from '@/pages/TripsPage'
import { AppLayout } from './AppLayout'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, Component: LandingPage },
      { path: 'trips', Component: TripsPage },
      {
        path: 'trips/:tripId',
        Component: TripLayoutPage,
        children: [
          { index: true, Component: ItineraryPage },
          { path: 'budget', Component: BudgetPage },
          { path: 'packing', Component: PackingPage },
        ],
      },
      { path: 'assistant', Component: AssistantPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
