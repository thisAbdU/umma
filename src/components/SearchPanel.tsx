import { useMemo, useState } from 'preact/hooks'
import { OFFERINGS, type Offering } from '../data'
import { Icon } from './Icon'

export function search(query: string): Offering[] {
  const q = query.trim().toLowerCase()
  if (!q) return OFFERINGS
  return OFFERINGS.filter((o) =>
    `${o.title} ${o.summary} ${o.detail}`.toLowerCase().includes(q),
  )
}

export function SearchPanel({ onOpen }: { onOpen: (o: Offering) => void }) {
  const [q, setQ] = useState('')
  const results = useMemo(() => search(q), [q])

  return (
    <>
      <div class="search">
        <Icon name="search" size={18} />
        <input
          type="search"
          autofocus
          value={q}
          placeholder="Try restaurant, WhatsApp or construction"
          aria-label="Search services and industries"
          onInput={(e) => setQ((e.target as HTMLInputElement).value)}
          // Chrome lets type="search" swallow the first Escape to clear the field;
          // forward it to the dialog so one press always closes the modal.
          onKeyDown={(e) => {
            if (e.key === 'Escape') (e.currentTarget as HTMLElement).closest('dialog')?.close()
          }}
        />
      </div>

      <p class="muted search__count" role="status">
        {results.length} {results.length === 1 ? 'result' : 'results'}
      </p>

      <div class="search__results">
        {results.map((o) => (
          <button key={o.id} class="menu__item" onClick={() => onOpen(o)}>
            <span class="menu__icon"><Icon name={o.icon} size={18} /></span>
            <span>
              <strong>{o.title}</strong>
              <small>{o.summary}</small>
            </span>
          </button>
        ))}
        {!results.length && <p class="muted">No matches. Try another service.</p>}
      </div>
    </>
  )
}
