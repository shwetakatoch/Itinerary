/**
 * Decorative skyline: hills, palace domes, palms and a backwater houseboat.
 * Key shapes sit near the middle, so they stay visible when phones crop the sides.
 */
export function FooterScene() {
  return (
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMidYMax slice"
      className="block h-40 w-full sm:h-52 lg:h-64"
      aria-hidden
    >
      <circle cx="930" cy="82" r="42" fill="#f6b58b" />

      {/* Far and near hills */}
      <path
        d="M0 200 L130 112 L210 160 L330 70 L450 170 L560 120 L700 200 L880 130 L990 175 L1130 80 L1250 165 L1340 120 L1440 180 V260 H0Z"
        className="fill-accent opacity-20"
      />
      <path
        d="M0 225 Q180 150 380 205 T760 205 T1120 200 T1440 190 V260 H0Z"
        className="fill-accent opacity-35"
      />

      {/* Route with stops */}
      <path
        d="M150 150 C 300 40, 420 130, 540 78 S 760 20, 860 90 S 1130 160, 1290 70"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 11"
        className="stroke-primary"
      />
      {[
        [150, 150],
        [540, 78],
        [860, 90],
        [1290, 70],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" strokeWidth="4" className="fill-surface stroke-primary" />
      ))}

      {/* Palace with domes and minarets */}
      <g className="fill-scene">
        <path d="M588 230V150h14v-14q0-14 12-22 12 8 12 22v14h14v80Z" />
        <path d="M800 230V150h14v-14q0-14 12-22 12 8 12 22v14h14v80Z" />
        <path d="M640 230v-62h20v-14q-8-34 53-78 61 44 53 78v14h20v62Z" />
        <path d="M711 78V56h4v22Z" />
        <circle cx="713" cy="54" r="5" />
      </g>
      <g className="fill-footer-muted opacity-60">
        <path d="M693 230v-32q0-22 20-34 20 12 20 34v32Z" />
        <path d="M652 230v-22q0-11 10-17 10 6 10 17v22Z" />
        <path d="M754 230v-22q0-11 10-17 10 6 10 17v22Z" />
      </g>

      {/* Palms */}
      <g className="stroke-scene" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M455 232 Q462 185 478 150" />
        <path d="M478 150q-30-14-48 6M478 150q-12-30-40-28M478 150q16-28 42-22M478 150q30-6 40 20" />
        <path d="M1090 232 Q1082 195 1068 170" />
        <path d="M1068 170q-26-10-40 6M1068 170q-4-26-30-28M1068 170q18-22 40-14M1068 170q28 0 34 22" />
      </g>

      {/* Houseboat */}
      <g className="fill-scene">
        <path d="M900 214h118q-6 20-26 20h-70q-18-4-22-20Z" />
        <path d="M918 214q4-30 40-30t44 30Z" />
      </g>
      <path d="M936 214v-14h12v14ZM964 214v-14h12v14Z" fill="#f6b58b" />

      {/* Water, merging into the footer below */}
      <path
        d="M0 232 q60-10 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V260 H0Z"
        className="fill-footer"
      />
    </svg>
  )
}
