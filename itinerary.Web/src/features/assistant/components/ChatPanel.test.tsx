import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { chatStore } from '../chatStore'
import { ChatPanel } from './ChatPanel'

describe('ChatPanel', () => {
  beforeEach(() => chatStore.clear())

  it('shows the question and then a reply', async () => {
    render(<ChatPanel />)

    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'What should I pack?' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))

    expect(screen.getByText('What should I pack?', { selector: 'li' })).toBeInTheDocument()
    expect(await screen.findByText(/Carry a photo ID/, {}, { timeout: 2000 })).toBeInTheDocument()
  })
})
