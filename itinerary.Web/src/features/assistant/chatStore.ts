import { createMemoryStore } from '@/lib/memoryStore'
import { ApiError } from '@/lib/apiClient'
import { assistantClient, type ChatMessage } from './client'

interface Conversation {
  messages: ChatMessage[]
  /** True from sending until the reply has finished. */
  busy: boolean
}

const KEY = 'main'

/** One conversation, shared by the assistant page and the floating panel. */
export const chatStore = createMemoryStore<Conversation>(() => ({ messages: [], busy: false }))

const message = (role: ChatMessage['role'], text: string, failed?: boolean): ChatMessage => ({
  id: crypto.randomUUID(),
  role,
  text,
  failed,
})

export async function sendMessage(text: string) {
  let history: ChatMessage[] | undefined
  chatStore.set(KEY, (current) => {
    if (current.busy) return current // one question at a time
    history = [...current.messages, message('user', text)]
    return { messages: history, busy: true }
  })
  if (!history) return

  // The reply starts empty and grows as pieces arrive.
  const reply = message('assistant', '')
  const append = (piece: string) => {
    reply.text += piece
    chatStore.set(KEY, ({ busy }) => ({ messages: [...history!, { ...reply }], busy }))
  }

  try {
    await assistantClient.reply(history, append)
    chatStore.set(KEY, ({ messages }) => ({ messages, busy: false }))
  } catch (error) {
    const reason =
      error instanceof ApiError
        ? error.messages.join(' ')
        : 'Could not reach the assistant. Check your connection and try again.'

    chatStore.set(KEY, ({ messages }) => ({
      messages: [...messages, message('assistant', reason, true)],
      busy: false,
    }))
  }
}

export const useConversation = () => chatStore.useStore(KEY)[0]
