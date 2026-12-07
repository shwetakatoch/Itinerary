const LOCALE = 'en-IN'
const DAY_MS = 86_400_000

/** Parses a yyyy-MM-dd string as UTC, so the local time zone never shifts the day. */
const toUtc = (isoDate: string) => new Date(`${isoDate}T00:00:00Z`)

export function formatDate(isoDate: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(LOCALE, {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
    ...options,
  }).format(toUtc(isoDate))
}

export const formatRange = (start: string, end: string) =>
  `${formatDate(start)} – ${formatDate(end, { year: 'numeric' })}`

/** Every date from start to end inclusive, capped to keep very long ranges usable. */
export function datesBetween(start: string, end: string, max = 90): string[] {
  const first = toUtc(start).getTime()
  const count = Math.min(Math.round((toUtc(end).getTime() - first) / DAY_MS) + 1, max)

  return Array.from({ length: Math.max(count, 0) }, (_, index) =>
    new Date(first + index * DAY_MS).toISOString().slice(0, 10),
  )
}

export const formatMoney = (amount: number) =>
  new Intl.NumberFormat(LOCALE, {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`
