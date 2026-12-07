/** Faint skyline behind the top bar. Decorative only, and kept low so text stays readable. */
export function HeaderScene() {
  return (
    <svg
      viewBox="0 0 1152 64"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
      aria-hidden
    >
      {/* Hills */}
      <path
        d="M0 64V50L70 34L120 48L200 28L280 52L360 44Q480 30 600 52T840 46L920 30L990 48L1070 26L1152 46V64Z"
        className="fill-accent opacity-15"
      />
      {/* Palace and palm silhouettes, placed in the gaps around the menu */}
      <g className="fill-scene opacity-20 max-lg:hidden dark:opacity-45">
        <path d="M292 64V50h6v-6q6-10 6-10t6 10v6h4V46q-4-14 14-26 18 12 14 26v4h4v-6q6-10 6-10t6 10v6h6v14Z" />
        <path d="M827 64q1-16 5-27-10-4-16 3 3-11 16-8-4-10-14-9 11-7 17 5 5-11 16-8-10 1-13 10 11-3 16 7-9-5-17-1-5 12-5 28Z" />
      </g>
      {/* Route */}
      <path
        d="M205 22C260 4 270 40 300 26M345 24C380 10 390 20 410 14M742 16C780 30 800 8 815 20M850 24C890 40 905 6 945 16"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 7"
        className="stroke-primary opacity-60 max-lg:hidden"
      />
      <circle cx="945" cy="16" r="4" fill="#f6b58b" className="max-lg:hidden" />
      <circle cx="205" cy="22" r="3" className="fill-primary opacity-60 max-lg:hidden" />
    </svg>
  )
}
