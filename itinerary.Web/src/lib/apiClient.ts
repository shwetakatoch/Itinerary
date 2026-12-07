import { env } from '@/config/env'

/** The subset of ASP.NET Core's ProblemDetails that the UI reads. */
interface ProblemDetails {
  title?: string
  errors?: Record<string, string[]>
}

export class ApiError extends Error {
  readonly status: number
  readonly messages: string[]

  constructor(status: number, problem: ProblemDetails) {
    const title = problem.title ?? `Request failed (${status})`
    super(title)
    this.name = 'ApiError'
    this.status = status

    const fieldMessages = Object.values(problem.errors ?? {}).flat()
    this.messages = fieldMessages.length > 0 ? fieldMessages : [title]
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    ...init,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...init.headers },
  })

  if (!response.ok) {
    const problem: ProblemDetails = await response.json().catch(() => ({}))
    throw new ApiError(response.status, problem)
  }

  return (response.status === 204 ? undefined : await response.json()) as T
}

export const apiClient = {
  get: <T>(path: string, signal?: AbortSignal) => request<T>(path, { signal }),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  delete: (path: string) => request<void>(path, { method: 'DELETE' }),
}
