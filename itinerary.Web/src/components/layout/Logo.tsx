import { Link } from 'react-router'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold">
      <img src="/favicon.svg" alt="" className="size-8" />
      itinerary
    </Link>
  )
}
