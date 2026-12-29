/**
 * UMRITZ identity. One monoline system: 7-unit stroke, round terminals,
 * semicircular arcs. Inline so both marks inherit currentColor and follow the
 * theme; the same geometry ships as standalone files in public/brand/.
 */

const SYMBOL = 'M9.5 54V30a19 19 0 0 1 38 0v6l7.5 18 M20.5 54V30a8 8 0 0 1 16 0v24'

const WORDMARK =
  'M3.5 10V45a15 15 0 0 0 30 0V10 M56.5 60V10l18 27L92.5 10v50 M115.5 60V10h11a12 12 0 0 1 0 24H115.5m9 0L135.3 60 M163.5 10V60 M187.5 10h30M202.5 10V60 M239.5 10h28L239.5 60h28'

export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg
      class="logo__symbol"
      viewBox="4.25 4.5 56 56"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      stroke-width="7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d={SYMBOL} />
    </svg>
  )
}

/** Wordmark alone; height comes from CSS so it tracks the surrounding type. */
export function Wordmark() {
  return (
    <svg
      class="logo__wordmark"
      viewBox="0 0 271.0 70"
      fill="none"
      stroke="currentColor"
      stroke-width="7"
      stroke-linecap="round"
      stroke-linejoin="round"
      role="img"
      aria-label="UMRITZ"
    >
      <g transform="translate(0 -3.5)">
        <path d={WORDMARK} />
      </g>
    </svg>
  )
}
