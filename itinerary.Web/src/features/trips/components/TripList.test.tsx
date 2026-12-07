import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { TripList } from './TripList'

function renderWithClient() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })

  render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <TripList />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('TripList', () => {
  it('shows trips returned by the API', async () => {
    const trip = {
      id: '1',
      title: 'Monsoon break',
      destination: 'Munnar',
      startDate: '2027-04-02',
      endDate: '2027-04-09',
    }
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json([trip])))

    renderWithClient()

    expect(await screen.findByText('Monsoon break')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Monsoon break' })).toHaveAttribute('href', '/trips/1')
  })

  it('shows the problem title when the request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(Response.json({ title: 'Database offline' }, { status: 500 })),
    )

    renderWithClient()

    expect(await screen.findByRole('alert')).toHaveTextContent('Database offline')
  })
})
