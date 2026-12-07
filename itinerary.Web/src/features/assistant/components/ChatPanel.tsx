import { ArrowUp, Sparkles } from 'lucide-react'
import { useEffect, useRef, type SyntheticEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'
import { sendMessage, useConversation } from '../chatStore'

const suggestions = ['Plan a day in Jaipur', 'What should I pack for Ladakh?', 'Help me set a budget']

export function ChatPanel() {
  const { messages, typing } = useConversation()
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [messages, typing])

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const text = String(new FormData(form).get('message')).trim()
    if (!text || typing) return

    form.reset()
    void sendMessage(text)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        ref={logRef}
        role="log"
        aria-label="Conversation"
        className="min-h-0 flex-1 overflow-y-auto p-4"
      >
        {messages.length === 0 ? (
          <div className="grid min-h-full content-center justify-items-center gap-4 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-tint text-primary">
              <Sparkles className="size-7" aria-hidden />
            </span>
            <h2 className="text-xl">Where are you off to?</h2>
            <p className="text-sm text-muted">Demo answers for now. Nothing leaves your browser.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  size="sm"
                  variant="secondary"
                  onClick={() => void sendMessage(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <ul className="grid gap-3">
            {messages.map(({ id, role, text }) => (
              <li
                key={id}
                className={cn(
                  'max-w-[85%] rounded-card px-4 py-2.5',
                  role === 'user'
                    ? 'justify-self-end rounded-br-sm bg-primary text-on-primary'
                    : 'justify-self-start rounded-bl-sm bg-tint',
                )}
              >
                <span className="sr-only">{role === 'user' ? 'You: ' : 'Assistant: '}</span>
                {text}
              </li>
            ))}
            {typing && (
              <li className="justify-self-start rounded-card rounded-bl-sm bg-tint px-4 py-2.5 text-muted">
                <span className="animate-pulse">Thinking…</span>
              </li>
            )}
          </ul>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-3">
        <input
          name="message"
          aria-label="Message"
          autoComplete="off"
          placeholder="Ask about your trip…"
          className="h-11 min-w-0 flex-1 rounded-full border border-control bg-surface px-4 placeholder:text-muted"
        />
        <Button type="submit" size="icon" className="size-11" disabled={typing} aria-label="Send">
          <ArrowUp className="size-5" />
        </Button>
      </form>
    </div>
  )
}
