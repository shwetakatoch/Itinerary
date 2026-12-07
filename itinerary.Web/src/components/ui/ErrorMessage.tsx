import { ApiError } from '@/lib/apiClient'

export function ErrorMessage({ error }: { error: Error }) {
  const messages = error instanceof ApiError ? error.messages : [error.message]

  return (
    <ul className="error" role="alert">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  )
}
