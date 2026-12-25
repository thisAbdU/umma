const PATHS = {
  map: 'M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13 M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  mail: 'M2 5h20v14H2z M2 5l10 8L22 5',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
  box: 'M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 5l10 5',
  chart: 'M2 3h20v15H2zM7 14v-3m5 3V7m5 7V9M8 22h8m-4-4v4',
  code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M15 2L9 22',
  flow: 'M8 2h8v6H8zM2 16h7v6H2zM15 16h7v6h-7zM12 8v4M5 16v-4h14v4',
  school: 'M1 8l11-5 11 5-11 5zM5 10v7q7 5 14 0v-7M22 9v8',
  help: 'M3 14v-3a9 9 0 0 1 18 0v6q0 5-9 5M3 11h4v7H3zM21 11h-4v7h4z',
  health: 'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z',
  people: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 22v-3a8 6 0 0 1 16 0v3z',
  web: 'M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1M6 13h12M6 16h7',
  bag: 'M4 7h16l1 15H3zM8 10V6a4 4 0 0 1 8 0v4',
  food: 'M4 2v6q0 3 3 3t3-3V2M7 2v20M19 22V2q-5 3-5 12h5',
  chat: 'M3 3h14v11H9l-5 4v-4H3zM17 8h5v11h-2v3l-5-3h-4v-5M7 8h6',
  build: 'M2 22h20M5 22V3h10v19M15 10h5v12M8 7h4M8 11h4M8 15h4M9 22v-3h2v3',
  truck: 'M2 17V5h12v12H9M2 17h2M14 9h4l4 5v3h-2M14 17h2M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M21 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  sun: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M6 6L4.5 4.5M19.5 19.5L18 18M6 18l-1.5 1.5M19.5 4.5L18 6M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  moon: 'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',
  arrow: 'M4 12h16M14 6l6 6-6 6',
  close: 'M5 5l14 14M19 5L5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  check: 'M4 12.5l5.5 5.5L20 7',
  shield: 'M12 2l9 4v6q0 7-9 10-9-3-9-10V6zM8.5 12l2.5 2.5 4.5-5',
} as const

export type IconName = keyof typeof PATHS

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linejoin="round"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
