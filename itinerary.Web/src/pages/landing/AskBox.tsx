import { ArrowUp, Sparkles } from 'lucide-react'
import type { SyntheticEvent } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/Button'
import { sendMessage } from '@/features/assistant'

/** The hero prompt: hands the question to the assistant. */
export function AskBox() {
  const navigate = useNavigate()

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = String(new FormData(event.currentTarget).get('prompt')).trim()
    if (text) void sendMessage(text)
    void navigate('/assistant')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg rounded-full bg-linear-to-r from-accent to-[#8b6fe8] p-0.5 shadow-float"
    >
      <div className="flex items-center gap-3 rounded-full bg-surface p-2.5 pl-4">
        <Sparkles className="size-6 shrink-0 text-primary" aria-hidden />
        <input
          name="prompt"
          aria-label="Describe your trip"
          autoComplete="off"
          placeholder="5 days in Kerala…"
          className="h-11 min-w-0 flex-1 bg-transparent text-lg placeholder:text-muted"
        />
        <Button type="submit" size="icon" className="size-12" aria-label="Ask the assistant">
          <ArrowUp className="size-5" />
        </Button>
      </div>
    </form>
  )
}
