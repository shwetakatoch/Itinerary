import { createMemoryStore } from '@/lib/memoryStore'
import { assistantClient, type ChatMessage } from './client'

interface Conversation {
  messages: ChatMessage[]
  typing: boolean
}

const KEY = 'main'

/** One conversation, shared by the assistant page and the floating panel. */
export const chatStore = createMemoryStore<Conversation>(() => ({ messages: [], typing: false }))

const message = (role: ChatMessage['role'], text: string): ChatMessage => ({
  id: crypto.randomUUID(),
  role,
  text,
})

export async function sendMessage(text: string) {
  let history: ChatMessage[] = []
  chatStore.set(KEY, ({ messages }) => {
    history = [...messages, message('user', text)]
    return { messages: history, typing: true }
  })

  const answer = await assistantClient
    .reply(history)
    .catch(() => 'Something went wrong. Please try again.')

  chatStore.set(KEY, ({ messages }) => ({
    messages: [...messages, message('assistant', answer)],
    typing: false,
  }))
}

export const useConversation = () => chatStore.useStore(KEY)[0]
