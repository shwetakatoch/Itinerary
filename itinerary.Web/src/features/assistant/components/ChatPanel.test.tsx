import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { chatStore } from '../chatStore'
import { ChatPanel } from './ChatPanel'

/** A fake API response that delivers the stream in the given network chunks. */
const stream = (...chunks: string[]) =>
  new Response(
    new ReadableStream({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(new TextEncoder().encode(chunk))
        controller.close()
      },
    }),
  )

function ask(question: string) {
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: question } })
  fireEvent.click(screen.getByRole('button', { name: 'Send' }))
}

describe('ChatPanel', () => {
  const fetchMock = vi.fn<typeof fetch>()

  beforeEach(() => {
    chatStore.clear()
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })
  afterEach(() => vi.unstubAllGlobals())

  it('joins the streamed pieces and formats them', async () => {
    // The second event is split across two chunks, as can happen on a real network.
    fetchMock.mockResolvedValue(
      stream(
        'event: message\ndata: {"text":"Visit **Amber "}\n\nevent: mess',
        'age\ndata: {"text":"Fort** early."}\n\n',
      ),
    )
    render(<ChatPanel />)

    ask('What should I see?')

    expect(screen.getByText('What should I see?', { selector: 'li' })).toBeInTheDocument()
    expect(await screen.findByText('Amber Fort', { selector: 'strong' })).toBeInTheDocument()
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body))).toEqual({
      messages: [{ role: 'user', text: 'What should I see?' }],
    })
  })

  it('shows why the assistant could not answer', async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ title: 'The free limit is used up for now.' }), { status: 429 }),
    )
    render(<ChatPanel />)

    ask('Hello')

    expect(await screen.findByText(/free limit is used up/)).toBeInTheDocument()
  })
})
