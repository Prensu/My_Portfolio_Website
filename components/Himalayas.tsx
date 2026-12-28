// A continuous ridgeline across the footer. The foreground uses a repeating stand of firs.
export function Himalayas() {
  return (
    <svg className="range" viewBox="0 0 1600 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id="rock" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <path d="M0 0V5" stroke="currentColor" strokeWidth="1.4" />
        </pattern>
        <path id="fir" d="M0 0l-5 15 3-1-6 11 4-1-8 12 5-1-8 13h30L7 35l5 1-8-12 4 1-6-11 3 1Z" />
        <pattern id="forest" width="113" height="68" patternUnits="userSpaceOnUse">
          <g fill="currentColor">
            <use href="#fir" transform="translate(8 19)" />
            <use href="#fir" transform="translate(22 31) scale(.7)" />
            <use href="#fir" transform="translate(40 4) scale(1.4)" />
            <use href="#fir" transform="translate(60 25) scale(.9)" />
            <use href="#fir" transform="translate(76 13) scale(1.2)" />
            <use href="#fir" transform="translate(96 28) scale(.85)" />
            <use href="#fir" transform="translate(107 16) scale(1.1)" />
          </g>
        </pattern>
      </defs>
      <circle cx="876" cy="110" r="65" fill="var(--accent)" />
      <g stroke="currentColor" strokeLinejoin="round">
        <path fill="var(--snow)" d="M0 162l96-46 34 13 80-42 69 47 140-54 115 57 82-30 156 46 102-44 28 7 94-36 163 69 136-50 86 36 97-64 63 40 59-17V250H0Z" />
        <path fill="var(--snow)" strokeWidth="1.8" d="M0 152l78-20 50 14 39-3 93-39 33 6 54-43 32 19 12-3 43 30 26-4 42 22 56-30 13 3 46-45 14 4 56-48 25 26 11 2 33 42 22-3 24 25 18-2 45 36 38-14 20 5 53-26 37 10 45-32 29 1 47-40 40 30 16 1 28 32 42 15 51-26 10 3 50-28 110 61 48-10 81 24 70 0V250H0Z" />
        <g fill="url(#rock)">
          <path d="M347 67l32 19 12-3 43 30 26-4 42 22-41 25-67-27-26-37 3 19Z" />
          <path d="M687 15l25 26 11 2 33 42 22-3 24 25 18-2 45 36-94 33-22-46-27-16 7-10-23-41-1 26-16-38Z" />
          <path d="M617 59l14 4-11 32 3 17-35 34 17-48Z" />
          <path d="M1134 46l40 30 16 1 28 32 42 15-28 33-47-32-25-42 4 20-27-35Z" />
          <path d="M1371 73l110 61-36 36-43-77Z" />
        </g>
        <path fill="none" d="M687 15l-17 45-17 15-11 28-39 47m67-90-8 30 6-2-25 51m-21-60-26 12-18 24m126-46 6 41 24 35m15-63 8 22 22 22M1134 46l-15 42-36 38m36-38-8 32-27 24M347 67l-11 35-32 21m129 4-33-15m-96 4-24 20" />
      </g>
      <path fill="currentColor" opacity=".23" d="M0 124l47-12 82 39 83-24 126 28 115-17 61 22 48-20 45 7 63-35 51 26 50 4 78 35 172-56 61 7 32-21 97 39 65-6 109 28 106-53 86 20 123-47v162H0Z" />
      <path fill="currentColor" opacity=".46" d="M0 148l76-11 127 31 102-31 71 16 93-3 193 49 108-9 120-32 45 7 99-26 195 56 137-43 99 12 135-49v135H0Z" />
      <path fill="var(--ridge)" d="M0 145q160 14 238 39t175-3q106-30 256 15t349-3q136-45 213-17t168-3l201-41v118H0Z" />
      <path fill="url(#forest)" d="M0 135l324 36 180-13 127 46H0ZM979 204l144-48 176 18 301-39v69Z" />
      <path fill="currentColor" d="M0 175l140 5 156 22 172-22 119 15 163 34 179-15 230-36 155 26 137-17 149-19v82H0Z" />
      <path d="M885 28q9-1 15 6 3-9 13-10m15 22q6 0 10 4 3-6 10-7m-84-27q5 0 9 4 2-5 8-6" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  )
}
