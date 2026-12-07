import { CircleAlert } from 'lucide-react'
import { ApiError } from '@/lib/apiClient'

export function ErrorMessage({ error }: { error: Error }) {
  const messages = error instanceof ApiError ? error.messages : [error.message]

  return (
    <div role="alert" className="flex gap-3 rounded-control bg-rose p-4 text-sm text-danger">
      <CircleAlert className="size-5 shrink-0" aria-hidden />
      <ul>
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </div>
  )
}
