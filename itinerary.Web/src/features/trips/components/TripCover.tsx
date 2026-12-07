import { cn } from '@/lib/cn'

const gradients = [
  'from-[#0b7f5d] to-[#5ee9bd]',
  'from-[#0f3e4a] to-[#3aa6b9]',
  'from-[#6b5bd2] to-[#8fd3c8]',
  'from-[#c2556f] to-[#f6b58b]',
]

/** Generated artwork, so trips look distinct without needing photos. */
export function TripCover({ seed, className }: { seed: string; className?: string }) {
  const hash = [...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0)

  return (
    <div className={cn('bg-linear-to-br', gradients[hash % gradients.length], className)}>
      <svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid meet" className="size-full" aria-hidden>
        <path
          d="M20 95 C 80 20, 130 130, 190 62 S 270 40, 300 28"
          fill="none"
          stroke="white"
          strokeOpacity="0.8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="2 9"
        />
        <circle cx="20" cy="95" r="6" fill="white" />
        <circle cx="190" cy="62" r="5" fill="white" fillOpacity="0.85" />
        <circle cx="300" cy="28" r="7" fill="white" />
      </svg>
    </div>
  )
}
