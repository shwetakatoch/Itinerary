import { cn } from '@/lib/cn'

// Decorative artwork behind the hero. Everything here is hidden from screen readers.

function Cloud({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 50" className={cn('absolute fill-surface', className)} aria-hidden>
      <path d="M20 46a18 18 0 0 1 2-36 26 26 0 0 1 48-2 20 20 0 0 1 30 14 12 12 0 0 1 0 24Z" />
    </svg>
  )
}

export function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-b-[3rem]">
      {/* Soft colour glows */}
      <div className="absolute -top-24 -left-24 size-96 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute top-10 right-0 size-[28rem] rounded-full bg-[#f6b58b]/30 blur-3xl dark:bg-[#f6b58b]/15" />
      <div className="absolute bottom-0 left-1/2 size-80 rounded-full bg-[#8b6fe8]/15 blur-3xl" />

      <Cloud className="top-24 left-[44%] w-28 opacity-80 dark:opacity-10" />
      <Cloud className="top-52 right-[3%] w-20 opacity-70 dark:opacity-10" />

      {/* Plane and its trail */}
      <svg
        viewBox="0 0 260 90"
        className="absolute top-20 left-[40%] w-64 text-primary max-lg:hidden"
        aria-hidden
      >
        <path
          d="M4 80C70 84 90 20 150 34s50 4 72-12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="2 9"
          opacity="0.6"
        />
        <path
          transform="translate(222 4) rotate(45 14 14)"
          fill="currentColor"
          d="M14 0c2 0 3 2 3 5v6l11 7v3l-11-3v6l3 3v2l-6-2-6 2v-2l3-3v-6L0 21v-3l11-7V5c0-3 1-5 3-5Z"
        />
      </svg>

      {/* Hills along the bottom edge */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-28 w-full"
        aria-hidden
      >
        <path
          d="M0 100L150 40L260 90L420 20L580 100L760 60L900 105L1100 30L1250 90L1360 55L1440 80V140H0Z"
          className="fill-accent opacity-15"
        />
        <path d="M0 120Q220 70 460 115T920 110T1440 100V140H0Z" className="fill-accent opacity-25" />
      </svg>
    </div>
  )
}

/** A hot-air balloon, as seen over Rajasthan. */
export function Balloon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 80 110" className={cn('absolute animate-float', className)} aria-hidden>
      <path d="M40 2C18 2 4 18 4 38c0 22 22 34 28 46h16c6-12 28-24 28-46C76 18 62 2 40 2Z" fill="#f6b58b" />
      <path d="M40 2C28 2 22 18 22 38c0 22 9 34 13 46h10c4-12 13-24 13-46C58 18 52 2 40 2Z" fill="#c2556f" />
      <path d="M33 84l3 12M47 84l-3 12" className="stroke-scene" strokeWidth="1.5" />
      <rect x="32" y="95" width="16" height="12" rx="3" className="fill-scene" />
    </svg>
  )
}
