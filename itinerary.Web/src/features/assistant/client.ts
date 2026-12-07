import { env } from '@/config/env'
import { ApiError } from '@/lib/apiClient'
import { readEvents } from './readEvents'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  /** An error notice. It is shown in the chat but never sent to the model. */
  failed?: boolean
}

export interface AssistantClient {
  /** Calls onText for each piece of the reply as it arrives. Throws if the reply fails. */
  reply(history: ChatMessage[], onText: (piece: string) => void): Promise<void>
}

// These match the limits the API enforces (ChatRequestValidator).
const MAX_MESSAGES = 20
export const MAX_QUESTION_LENGTH = 2000
const MAX_ANSWER_LENGTH = 8000

const toRequest = (history: ChatMessage[]) => ({
  messages: history
    .filter((message) => !message.failed)
    .slice(-MAX_MESSAGES)
    .map(({ role, text }) => ({
      role,
      text: text.slice(0, role === 'user' ? MAX_QUESTION_LENGTH : MAX_ANSWER_LENGTH),
    })),
})

/** Talks to our own API. The AI key stays on the server. */
export const assistantClient: AssistantClient = {
  async reply(history, onText) {
    const response = await fetch(`${env.apiBaseUrl}/assistant/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toRequest(history)),
    })

    if (!response.ok || !response.body) {
      const problem = await response.json().catch(() => ({
        title: 'Could not reach the assistant. Check that the API is running.',
      }))
      throw new ApiError(response.status, problem)
    }

    for await (const { event, data } of readEvents(response.body)) {
      const { text } = JSON.parse(data) as { text: string }
      if (event === 'error') throw new ApiError(503, { title: text })
      onText(text)
    }
  },
}
